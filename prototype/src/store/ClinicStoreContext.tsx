import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { POLI_LIST, REFERENCE_TODAY_ISO, createInitialSeedState } from '../data/seedData';
import type {
  AuditLogEntry,
  ClinicStoreState,
  GuarantorType,
  PatientRecord,
  PoliId,
  QueueTicket,
  SessionId,
} from '../types/clinic';
import { triggerGentleQueueCue } from '../utils/accessibility';
import { calculateAge, getSessionLabel, maskNik } from '../utils/privacy';

const STORAGE_KEY = 'klinik_sehat_lansia_store_v1';
const OFFLINE_CACHE_KEY = 'klinik_sehat_lansia_offline_tickets_v1';
const CHANNEL_NAME = 'klinik_sehat_lansia_sync';

interface BookReservationInput {
  patientId: string;
  poliId: PoliId;
  dateISO: string;
  sessionId: SessionId;
  bookedBy: 'pasien' | 'caregiver';
}

interface WalkInRegistrationInput {
  nik: string;
  name: string;
  dob: string;
  guarantor: GuarantorType;
  familyContact: string;
  poliId: PoliId;
  dateISO: string;
  sessionId: SessionId;
  consentAccepted: boolean;
  issuePortalPin: boolean;
}

interface ActionResult<T = undefined> {
  ok: boolean;
  message: string;
  data?: T;
}

interface SessionAvailability {
  maxQuota: number;
  usedCount: number;
  remaining: number;
  emergencyClosed: boolean;
  status: 'available' | 'low' | 'full' | 'closed';
}

interface QueueProgressInfo {
  currentlyServingNumber: string | null;
  aheadCount: number;
}

interface ClinicContextValue {
  state: ClinicStoreState;
  activePatient: PatientRecord | null;
  offlineCachedTickets: QueueTicket[];
  findPatientByNik: (nik: string) => PatientRecord | undefined;
  loginWithPin: (pin: string, consentAccepted: boolean, asCaregiver: boolean) => ActionResult<PatientRecord>;
  loginPatientQuick: (patientId: string, asCaregiver: boolean) => void;
  logoutPatient: () => void;
  setCaregiverMode: (enabled: boolean) => void;
  loginStaff: (staffIdInput: string, pinInput: string) => ActionResult;
  logoutStaff: () => void;
  lockStaffByTimeout: (reasonDetail?: string) => void;
  getSessionAvailability: (poliId: PoliId, dateISO: string, sessionId: SessionId) => SessionAvailability;
  getQueueProgress: (ticket: QueueTicket) => QueueProgressInfo;
  bookReservation: (input: BookReservationInput) => ActionResult<QueueTicket>;
  cancelTicket: (ticketId: string, actor: 'pasien' | 'loket') => ActionResult;
  checkInByQuery: (query: string) => ActionResult<QueueTicket>;
  checkInTicketById: (ticketId: string) => ActionResult<QueueTicket>;
  callNextPatient: (poliFilter?: PoliId | 'all') => ActionResult<QueueTicket>;
  callSpecificTicket: (ticketId: string) => ActionResult<QueueTicket>;
  recallActiveTicket: (ticketId: string) => ActionResult<QueueTicket>;
  completeTicket: (ticketId: string) => ActionResult<QueueTicket>;
  registerWalkIn: (input: WalkInRegistrationInput) => ActionResult<{ ticket: QueueTicket; issuedPin?: string }>;
  updateQuotaRule: (
    poliId: PoliId,
    dateISO: string,
    sessionId: SessionId,
    maxQuota: number,
    emergencyClosed: boolean
  ) => ActionResult;
  resetDemoData: () => void;
}

const ClinicStoreContext = createContext<ClinicContextValue | null>(null);

function loadInitialState(): ClinicStoreState {
  if (typeof window === 'undefined') return createInitialSeedState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSeedState();
    const parsed = JSON.parse(raw) as ClinicStoreState;
    if (!parsed || !Array.isArray(parsed.patients) || !Array.isArray(parsed.tickets)) {
      return createInitialSeedState();
    }
    return parsed;
  } catch {
    return createInitialSeedState();
  }
}

function loadOfflineTickets(fallbackState: ClinicStoreState): QueueTicket[] {
  const fallbackActive = fallbackState.tickets.filter((t) => t.status !== 'dibatalkan');
  if (typeof window === 'undefined') return fallbackActive;
  try {
    const raw = window.localStorage.getItem(OFFLINE_CACHE_KEY);
    if (!raw) {
      window.localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(fallbackActive));
      return fallbackActive;
    }
    const parsed = JSON.parse(raw) as QueueTicket[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    window.localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(fallbackActive));
    return fallbackActive;
  } catch {
    return fallbackActive;
  }
}

function nowIsoLocal(): string {
  return new Date().toISOString();
}

function extractQueueOrder(queueNumber: string): number {
  const numPart = parseInt(queueNumber.split('-')[1] ?? '0', 10);
  return Number.isNaN(numPart) ? 0 : numPart;
}

export const ClinicStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ClinicStoreState>(loadInitialState);
  const [offlineCachedTickets, setOfflineCachedTickets] = useState<QueueTicket[]>(() =>
    loadOfflineTickets(loadInitialState())
  );
  const channelRef = useRef<BroadcastChannel | null>(null);
  const prevCalledTicketIdRef = useRef<string | null>(state.activeLoketTicketId);

  const persistAndBroadcast = useCallback((nextState: ClinicStoreState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      const activeTickets = nextState.tickets.filter((t) => t.status !== 'dibatalkan');
      window.localStorage.setItem(OFFLINE_CACHE_KEY, JSON.stringify(activeTickets));
      setOfflineCachedTickets(activeTickets);
    } catch {
      // Abaikan apabila storage penuh
    }
    channelRef.current?.postMessage({ type: 'SYNC_STATE', payload: nextState });
  }, []);

  const commitState = useCallback(
    (updater: (prev: ClinicStoreState) => ClinicStoreState) => {
      setState((prev) => {
        const next = updater(prev);
        persistAndBroadcast(next);
        return next;
      });
    },
    [persistAndBroadcast]
  );

  // Sinkronisasi real-time antar tab browser (Pasien tab <-> Loket tab)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('BroadcastChannel' in window) {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      channelRef.current = ch;
      ch.onmessage = (event: MessageEvent<{ type: string; payload: ClinicStoreState }>) => {
        if (event.data?.type === 'SYNC_STATE' && event.data.payload) {
          setState(event.data.payload);
          setOfflineCachedTickets(
            event.data.payload.tickets.filter((t) => t.status !== 'dibatalkan')
          );
        }
      };
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as ClinicStoreState;
          setState(parsed);
          setOfflineCachedTickets(parsed.tickets.filter((t) => t.status !== 'dibatalkan'));
        } catch {
          // ignore malformed payload
        }
      } else if (e.key === OFFLINE_CACHE_KEY && e.newValue) {
        try {
          const parsedCache = JSON.parse(e.newValue) as QueueTicket[];
          if (Array.isArray(parsedCache)) {
            setOfflineCachedTickets(parsedCache);
          }
        } catch {
          // ignore malformed cache payload
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      channelRef.current?.close();
    };
  }, []);

  // Bunyi lembut & haptik ketika tiket pasien aktif dipanggil
  useEffect(() => {
    if (!state.activePatientId) return;
    const calledForActive = state.tickets.find(
      (t) => t.patientId === state.activePatientId && t.status === 'dipanggil'
    );
    if (calledForActive && prevCalledTicketIdRef.current !== calledForActive.id) {
      triggerGentleQueueCue();
    }
    prevCalledTicketIdRef.current = calledForActive?.id ?? null;
  }, [state.tickets, state.activePatientId]);

  const activePatient = useMemo(
    () => state.patients.find((p) => p.id === state.activePatientId) ?? null,
    [state.patients, state.activePatientId]
  );

  const findPatientByNik = useCallback(
    (nik: string) => {
      const clean = nik.replace(/\D/g, '');
      return state.patients.find((p) => p.nik.replace(/\D/g, '') === clean);
    },
    [state.patients]
  );

  const loginWithPin = useCallback(
    (pin: string, consentAccepted: boolean, asCaregiver: boolean): ActionResult<PatientRecord> => {
      const found = state.patients.find((p) => p.pin === pin.trim());
      if (!found) {
        return {
          ok: false,
          message: 'PIN belum sesuai, silakan periksa kembali atau hubungi petugas loket.',
        };
      }
      if (!found.consentAccepted && !consentAccepted) {
        return {
          ok: false,
          message: 'Mohon centang persetujuan penggunaan data antrean terlebih dahulu.',
        };
      }
      commitState((prev) => ({
        ...prev,
        activePatientId: found.id,
        actingAsCaregiver: asCaregiver,
        patients: prev.patients.map((p) =>
          p.id === found.id && !p.consentAccepted
            ? { ...p, consentAccepted: true, consentTimestamp: nowIsoLocal() }
            : p
        ),
        lastUpdatedAt: nowIsoLocal(),
      }));
      return { ok: true, message: `Selamat datang, ${found.name}.`, data: found };
    },
    [state.patients, commitState]
  );

  const loginPatientQuick = useCallback(
    (patientId: string, asCaregiver: boolean) => {
      commitState((prev) => ({
        ...prev,
        activePatientId: patientId,
        actingAsCaregiver: asCaregiver,
        lastUpdatedAt: nowIsoLocal(),
      }));
    },
    [commitState]
  );

  const logoutPatient = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      activePatientId: null,
      actingAsCaregiver: false,
      lastUpdatedAt: nowIsoLocal(),
    }));
  }, [commitState]);

  const setCaregiverMode = useCallback(
    (enabled: boolean) => {
      commitState((prev) => ({
        ...prev,
        actingAsCaregiver: enabled,
        lastUpdatedAt: nowIsoLocal(),
      }));
    },
    [commitState]
  );

  const loginStaff = useCallback(
    (staffIdInput: string, pinInput: string): ActionResult => {
      if (staffIdInput.trim().toUpperCase() === 'STF-01' && pinInput.trim() === '2026') {
        commitState((prev) => ({
          ...prev,
          staffAuthenticated: true,
          lastUpdatedAt: nowIsoLocal(),
        }));
        return { ok: true, message: 'Login petugas loket berhasil.' };
      }
      return {
        ok: false,
        message: 'ID Petugas atau PIN tidak cocok (Demo: ID STF-01, PIN 2026).',
      };
    },
    [commitState]
  );

  const logoutStaff = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      staffAuthenticated: false,
      lastUpdatedAt: nowIsoLocal(),
    }));
  }, [commitState]);

  const lockStaffByTimeout = useCallback(
    (reasonDetail?: string) => {
      const ts = nowIsoLocal();
      commitState((prev) => {
        if (!prev.staffAuthenticated) return prev;
        return {
          ...prev,
          staffAuthenticated: false,
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: ts,
              staffId: prev.staffId,
              staffName: prev.staffName,
              action: 'AUTO_TIMEOUT_LOCK',
              targetLabel: `Sesi Loket • ${prev.staffId}`,
              detail:
                reasonDetail ??
                'Sesi loket dikunci otomatis karena tidak ada aktivitas (SPR-03)',
            },
            ...prev.auditLogs,
          ],
          lastUpdatedAt: ts,
        };
      });
    },
    [commitState]
  );

  const getSessionAvailability = useCallback(
    (poliId: PoliId, dateISO: string, sessionId: SessionId): SessionAvailability => {
      const rule = state.quotaRules.find(
        (r) => r.poliId === poliId && r.dateISO === dateISO && r.sessionId === sessionId
      );
      const maxQuota = rule?.maxQuota ?? 10;
      const emergencyClosed = rule?.emergencyClosed ?? false;
      const usedCount = state.tickets.filter(
        (t) =>
          t.poliId === poliId &&
          t.dateISO === dateISO &&
          t.sessionId === sessionId &&
          t.status !== 'dibatalkan'
      ).length;

      const remaining = Math.max(0, maxQuota - usedCount);
      let status: SessionAvailability['status'] = 'available';
      if (emergencyClosed) {
        status = 'closed';
      } else if (remaining === 0) {
        status = 'full';
      } else if (remaining <= 2) {
        status = 'low';
      }

      return { maxQuota, usedCount, remaining, emergencyClosed, status };
    },
    [state.quotaRules, state.tickets]
  );

  const getQueueProgress = useCallback(
    (ticket: QueueTicket): QueueProgressInfo => {
      const sameSession = state.tickets.filter(
        (t) =>
          t.poliId === ticket.poliId &&
          t.dateISO === ticket.dateISO &&
          t.sessionId === ticket.sessionId &&
          t.status !== 'dibatalkan'
      );

      const calling = sameSession.find((t) => t.status === 'dipanggil');
      const lastCompleted = [...sameSession]
        .filter((t) => t.status === 'selesai')
        .sort((a, b) => extractQueueOrder(b.queueNumber) - extractQueueOrder(a.queueNumber))[0];

      const currentlyServingNumber = calling?.queueNumber ?? lastCompleted?.queueNumber ?? 'Belum Mulai';

      if (ticket.status === 'dipanggil' || ticket.status === 'selesai' || ticket.status === 'dibatalkan') {
        return { currentlyServingNumber, aheadCount: 0 };
      }

      const myOrder = extractQueueOrder(ticket.queueNumber);
      const aheadCount = sameSession.filter(
        (t) =>
          t.id !== ticket.id &&
          (t.status === 'terdaftar' || t.status === 'checkin') &&
          extractQueueOrder(t.queueNumber) < myOrder
      ).length;

      return { currentlyServingNumber, aheadCount };
    },
    [state.tickets]
  );

  const bookReservation = useCallback(
    (input: BookReservationInput): ActionResult<QueueTicket> => {
      const patient = state.patients.find((p) => p.id === input.patientId);
      const poli = POLI_LIST.find((p) => p.id === input.poliId);
      if (!patient || !poli) {
        return { ok: false, message: 'Data pasien atau poliklinik tidak ditemukan.' };
      }

      // Cek pemesanan ganda (UR-03)
      const duplicate = state.tickets.find(
        (t) =>
          t.patientId === input.patientId &&
          t.poliId === input.poliId &&
          t.dateISO === input.dateISO &&
          t.status !== 'dibatalkan' &&
          t.status !== 'selesai'
      );
      if (duplicate) {
        return {
          ok: false,
          message: `Anda sudah memiliki tiket aktif (${duplicate.queueNumber}) di ${poli.name} untuk tanggal tersebut.`,
        };
      }

      // Cek kuota sesi
      const avail = getSessionAvailability(input.poliId, input.dateISO, input.sessionId);
      if (avail.emergencyClosed) {
        return {
          ok: false,
          message: 'Sesi layanan ditutup sementara oleh klinik. Silakan pilih sesi atau hari lain.',
        };
      }
      if (avail.remaining <= 0) {
        return {
          ok: false,
          message: 'Kuota sesi ini sudah penuh. Silakan pilih sesi lain atau hubungi loket.',
        };
      }

      const existingForPrefixDate = state.tickets.filter(
        (t) => t.poliId === input.poliId && t.dateISO === input.dateISO
      );
      const maxSeq = existingForPrefixDate.reduce(
        (acc, cur) => Math.max(acc, extractQueueOrder(cur.queueNumber)),
        poli.prefix === 'L' ? 6 : 0
      );
      const nextSeq = maxSeq + 1;
      const queueNumber = `${poli.prefix}-${String(nextSeq).padStart(2, '0')}`;
      const dayMonth = `${input.dateISO.slice(8, 10)}${input.dateISO.slice(5, 7)}`;
      const bookingCode = `JS-${dayMonth}-${poli.prefix}${String(nextSeq).padStart(2, '0')}`;

      const newTicket: QueueTicket = {
        id: `tkt-${Date.now()}`,
        bookingCode,
        queueNumber,
        patientId: patient.id,
        patientName: patient.name,
        patientAge: calculateAge(patient.dob, REFERENCE_TODAY_ISO),
        nikMasked: maskNik(patient.nik),
        guarantor: patient.guarantor,
        poliId: poli.id,
        poliName: poli.name,
        dateISO: input.dateISO,
        sessionId: input.sessionId,
        sessionLabel: getSessionLabel(input.sessionId),
        pathway: 'daring',
        status: 'terdaftar',
        bookedBy: input.bookedBy,
        bookedByLabel:
          input.bookedBy === 'caregiver'
            ? `Caregiver (${patient.caregiverName ?? 'Keluarga'})`
            : 'Mandiri',
        createdAt: nowIsoLocal(),
        recallCount: 0,
      };

      commitState((prev) => ({
        ...prev,
        tickets: [...prev.tickets, newTicket],
        lastUpdatedAt: nowIsoLocal(),
      }));

      return {
        ok: true,
        message: `Jadwal berhasil dipesan dengan nomor antrean ${newTicket.queueNumber}.`,
        data: newTicket,
      };
    },
    [state.patients, state.tickets, getSessionAvailability, commitState]
  );

  const cancelTicket = useCallback(
    (ticketId: string, actor: 'pasien' | 'loket'): ActionResult => {
      const target = state.tickets.find((t) => t.id === ticketId);
      if (!target) {
        return { ok: false, message: 'Tiket tidak ditemukan.' };
      }
      if (target.status === 'selesai') {
        return { ok: false, message: 'Tiket yang sudah selesai dilayani tidak dapat dibatalkan.' };
      }

      commitState((prev) => {
        const audit: AuditLogEntry | null =
          actor === 'loket'
            ? {
                id: `aud-${Date.now()}`,
                timestamp: nowIsoLocal(),
                staffId: prev.staffId,
                staffName: prev.staffName,
                action: 'CANCEL_TICKET',
                targetLabel: `${target.queueNumber} • ${target.patientName}`,
                detail: `Pembatalan tiket ${target.bookingCode} oleh loket`,
              }
            : null;
        return {
          ...prev,
          tickets: prev.tickets.map((t) => (t.id === ticketId ? { ...t, status: 'dibatalkan' } : t)),
          auditLogs: audit ? [audit, ...prev.auditLogs] : prev.auditLogs,
          lastUpdatedAt: nowIsoLocal(),
        };
      });

      return { ok: true, message: `Tiket ${target.queueNumber} telah dibatalkan.` };
    },
    [state.tickets, commitState]
  );

  const checkInTicketById = useCallback(
    (ticketId: string): ActionResult<QueueTicket> => {
      const target = state.tickets.find((t) => t.id === ticketId);
      if (!target) {
        return { ok: false, message: 'Tiket tidak ditemukan.' };
      }
      if (target.status === 'dibatalkan') {
        return { ok: false, message: 'Tiket ini sudah berstatus dibatalkan.' };
      }
      if (target.status === 'checkin' || target.status === 'dipanggil' || target.status === 'selesai') {
        return {
          ok: true,
          message: `Pasien ${target.patientName} (${target.queueNumber}) sudah berstatus ${target.status.toUpperCase()}.`,
          data: target,
        };
      }

      const updated: QueueTicket = {
        ...target,
        status: 'checkin',
        checkedInAt: nowIsoLocal(),
      };

      commitState((prev) => ({
        ...prev,
        tickets: prev.tickets.map((t) => (t.id === ticketId ? updated : t)),
        auditLogs: [
          {
            id: `aud-${Date.now()}`,
            timestamp: nowIsoLocal(),
            staffId: prev.staffId,
            staffName: prev.staffName,
            action: 'CHECK_IN',
            targetLabel: `${target.queueNumber} • ${target.patientName}`,
            detail: `Verifikasi check-in tiket ${target.bookingCode}`,
          },
          ...prev.auditLogs,
        ],
        lastUpdatedAt: nowIsoLocal(),
      }));

      return {
        ok: true,
        message: `Check-in berhasil: ${updated.queueNumber} — ${updated.patientName}.`,
        data: updated,
      };
    },
    [state.tickets, commitState]
  );

  const checkInByQuery = useCallback(
    (rawQuery: string): ActionResult<QueueTicket> => {
      const q = rawQuery.trim().toLowerCase();
      if (!q) {
        return { ok: false, message: 'Masukkan hasil scan QR, kode tiket, nomor antrean, atau nama pasien.' };
      }

      // Bisa menerima format QR payload "KSL|JS-0712-L10|L-10" atau teks biasa
      const parts = q.split('|');
      const codeToken = parts.length >= 2 ? parts[1] : q;

      const match = state.tickets.find((t) => {
        if (t.status === 'dibatalkan') return false;
        const patient = state.patients.find((p) => p.id === t.patientId);
        const last4Nik = patient ? patient.nik.slice(-4).toLowerCase() : '';
        return (
          t.bookingCode.toLowerCase() === codeToken ||
          t.queueNumber.toLowerCase() === codeToken ||
          t.patientName.toLowerCase().includes(q) ||
          (last4Nik !== '' && last4Nik === q)
        );
      });

      if (!match) {
        return {
          ok: false,
          message: `Tidak ditemukan tiket aktif untuk "${rawQuery}". Pastikan kode tiket atau nama pasien sesuai.`,
        };
      }

      return checkInTicketById(match.id);
    },
    [state.tickets, state.patients, checkInTicketById]
  );

  const callSpecificTicket = useCallback(
    (ticketId: string): ActionResult<QueueTicket> => {
      const target = state.tickets.find((t) => t.id === ticketId);
      if (!target) return { ok: false, message: 'Tiket tidak ditemukan.' };
      if (target.status === 'dibatalkan' || target.status === 'selesai') {
        return { ok: false, message: 'Tiket tidak aktif untuk dipanggil.' };
      }

      const calledAt = nowIsoLocal();
      const updated: QueueTicket = {
        ...target,
        status: 'dipanggil',
        checkedInAt: target.checkedInAt ?? calledAt,
        calledAt,
      };

      commitState((prev) => ({
        ...prev,
        activeLoketTicketId: target.id,
        tickets: prev.tickets.map((t) => {
          if (t.id === target.id) return updated;
          // Selesaikan otomatis pasien yang sebelumnya dipanggil di poli yang sama agar tidak ganda
          if (t.poliId === target.poliId && t.status === 'dipanggil') {
            return { ...t, status: 'selesai', completedAt: calledAt };
          }
          return t;
        }),
        auditLogs: [
          {
            id: `aud-${Date.now()}`,
            timestamp: calledAt,
            staffId: prev.staffId,
            staffName: prev.staffName,
            action: 'CALL_PATIENT',
            targetLabel: `${target.queueNumber} • ${target.patientName}`,
            detail: `Pemanggilan antrean ke ${target.poliName}`,
          },
          ...prev.auditLogs,
        ],
        lastUpdatedAt: calledAt,
      }));

      return {
        ok: true,
        message: `Memanggil ${target.queueNumber} — ${target.patientName} (${target.poliName}).`,
        data: updated,
      };
    },
    [state.tickets, commitState]
  );

  const callNextPatient = useCallback(
    (poliFilter: PoliId | 'all' = 'all'): ActionResult<QueueTicket> => {
      // Prioritaskan yang sudah Check-in di hari ini, urutan lansia/nomor terkecil
      const candidates = state.tickets
        .filter(
          (t) =>
            t.dateISO === state.referenceTodayISO &&
            t.status === 'checkin' &&
            (poliFilter === 'all' || t.poliId === poliFilter)
        )
        .sort((a, b) => {
          const aSenior = a.patientAge >= 60 ? 0 : 1;
          const bSenior = b.patientAge >= 60 ? 0 : 1;
          if (aSenior !== bSenior) return aSenior - bSenior;
          return extractQueueOrder(a.queueNumber) - extractQueueOrder(b.queueNumber);
        });

      if (candidates.length === 0) {
        return {
          ok: false,
          message: 'Tidak ada pasien berstatus Check-in yang menunggu untuk dipanggil saat ini.',
        };
      }
      return callSpecificTicket(candidates[0].id);
    },
    [state.tickets, state.referenceTodayISO, callSpecificTicket]
  );

  const recallActiveTicket = useCallback(
    (ticketId: string): ActionResult<QueueTicket> => {
      const target = state.tickets.find((t) => t.id === ticketId);
      if (!target) return { ok: false, message: 'Tiket tidak ditemukan.' };
      const updated: QueueTicket = {
        ...target,
        status: 'dipanggil',
        recallCount: target.recallCount + 1,
      };
      commitState((prev) => ({
        ...prev,
        activeLoketTicketId: target.id,
        tickets: prev.tickets.map((t) => (t.id === ticketId ? updated : t)),
        auditLogs: [
          {
            id: `aud-${Date.now()}`,
            timestamp: nowIsoLocal(),
            staffId: prev.staffId,
            staffName: prev.staffName,
            action: 'RECALL_PATIENT',
            targetLabel: `${target.queueNumber} • ${target.patientName}`,
            detail: `Panggil ulang ke-${updated.recallCount}`,
          },
          ...prev.auditLogs,
        ],
        lastUpdatedAt: nowIsoLocal(),
      }));
      return { ok: true, message: `Panggil ulang ${target.queueNumber} (${target.patientName}).`, data: updated };
    },
    [state.tickets, commitState]
  );

  const completeTicket = useCallback(
    (ticketId: string): ActionResult<QueueTicket> => {
      const target = state.tickets.find((t) => t.id === ticketId);
      if (!target) return { ok: false, message: 'Tiket tidak ditemukan.' };
      const doneAt = nowIsoLocal();
      const updated: QueueTicket = { ...target, status: 'selesai', completedAt: doneAt };
      commitState((prev) => ({
        ...prev,
        activeLoketTicketId: prev.activeLoketTicketId === ticketId ? null : prev.activeLoketTicketId,
        tickets: prev.tickets.map((t) => (t.id === ticketId ? updated : t)),
        auditLogs: [
          {
            id: `aud-${Date.now()}`,
            timestamp: doneAt,
            staffId: prev.staffId,
            staffName: prev.staffName,
            action: 'COMPLETE_PATIENT',
            targetLabel: `${target.queueNumber} • ${target.patientName}`,
            detail: `Pelayanan ${target.poliName} ditandai selesai`,
          },
          ...prev.auditLogs,
        ],
        lastUpdatedAt: doneAt,
      }));
      return { ok: true, message: `Antrean ${target.queueNumber} ditandai selesai.`, data: updated };
    },
    [state.tickets, commitState]
  );

  const registerWalkIn = useCallback(
    (input: WalkInRegistrationInput): ActionResult<{ ticket: QueueTicket; issuedPin?: string }> => {
      const cleanNik = input.nik.replace(/\D/g, '');
      if (cleanNik.length !== 16) {
        return { ok: false, message: 'NIK wajib berjumlah tepat 16 digit angka.' };
      }
      if (!input.name.trim() || !input.dob) {
        return { ok: false, message: 'Nama lengkap dan tanggal lahir wajib diisi.' };
      }
      if (!input.consentAccepted) {
        return { ok: false, message: 'Persetujuan privasi penggunaan data pasien wajib dicentang.' };
      }

      const poli = POLI_LIST.find((p) => p.id === input.poliId);
      if (!poli) return { ok: false, message: 'Poliklinik tidak valid.' };

      const existingPatient = state.patients.find((p) => p.nik.replace(/\D/g, '') === cleanNik);
      const patientId = existingPatient?.id ?? `pat-${Date.now()}`;
      const issuedPin =
        existingPatient?.pin ??
        (input.issuePortalPin ? String(Math.floor(1000 + Math.random() * 9000)) : '1122');

      const patientRecord: PatientRecord = existingPatient
        ? {
            ...existingPatient,
            name: input.name.trim(),
            dob: input.dob,
            guarantor: input.guarantor,
            bpjsActive: input.guarantor === 'BPJS Kesehatan',
            familyContact: input.familyContact.trim() || existingPatient.familyContact,
          }
        : {
            id: patientId,
            nik: cleanNik,
            name: input.name.trim(),
            dob: input.dob,
            guarantor: input.guarantor,
            bpjsActive: input.guarantor === 'BPJS Kesehatan',
            familyContact: input.familyContact.trim() || '-',
            pin: issuedPin,
            consentAccepted: true,
            consentTimestamp: nowIsoLocal(),
          };

      const existingForPrefixDate = state.tickets.filter(
        (t) => t.poliId === input.poliId && t.dateISO === input.dateISO
      );
      const maxSeq = existingForPrefixDate.reduce(
        (acc, cur) => Math.max(acc, extractQueueOrder(cur.queueNumber)),
        poli.prefix === 'L' ? 6 : 0
      );
      const nextSeq = maxSeq + 1;
      const queueNumber = `${poli.prefix}-${String(nextSeq).padStart(2, '0')}`;
      const dayMonth = `${input.dateISO.slice(8, 10)}${input.dateISO.slice(5, 7)}`;
      const bookingCode = `JS-${dayMonth}-${poli.prefix}${String(nextSeq).padStart(2, '0')}`;
      const ts = nowIsoLocal();

      const ticket: QueueTicket = {
        id: `tkt-${Date.now()}`,
        bookingCode,
        queueNumber,
        patientId: patientRecord.id,
        patientName: patientRecord.name,
        patientAge: calculateAge(patientRecord.dob, REFERENCE_TODAY_ISO),
        nikMasked: maskNik(patientRecord.nik),
        guarantor: patientRecord.guarantor,
        poliId: poli.id,
        poliName: poli.name,
        dateISO: input.dateISO,
        sessionId: input.sessionId,
        sessionLabel: getSessionLabel(input.sessionId),
        pathway: 'walk-in',
        status: 'checkin',
        bookedBy: 'loket',
        bookedByLabel: 'Loket Walk-in',
        createdAt: ts,
        checkedInAt: ts,
        recallCount: 0,
      };

      commitState((prev) => ({
        ...prev,
        patients: existingPatient
          ? prev.patients.map((p) => (p.id === patientRecord.id ? patientRecord : p))
          : [...prev.patients, patientRecord],
        tickets: [...prev.tickets, ticket],
        auditLogs: [
          {
            id: `aud-${Date.now()}`,
            timestamp: ts,
            staffId: prev.staffId,
            staffName: prev.staffName,
            action: 'WALK_IN_REGISTER',
            targetLabel: `${ticket.queueNumber} • ${ticket.patientName}`,
            detail: existingPatient
              ? `Walk-in pasien lama (NIK terverifikasi, tanpa duplikasi)`
              : `Pasien baru walk-in + assisted onboarding (PIN aktivasi: ${issuedPin})`,
          },
          ...prev.auditLogs,
        ],
        lastUpdatedAt: ts,
      }));

      return {
        ok: true,
        message: `Nomor antrean ${ticket.queueNumber} diterbitkan untuk ${ticket.patientName}.`,
        data: { ticket, issuedPin: !existingPatient && input.issuePortalPin ? issuedPin : undefined },
      };
    },
    [state.patients, state.tickets, commitState]
  );

  const updateQuotaRule = useCallback(
    (
      poliId: PoliId,
      dateISO: string,
      sessionId: SessionId,
      maxQuota: number,
      emergencyClosed: boolean
    ): ActionResult => {
      const poli = POLI_LIST.find((p) => p.id === poliId);
      const ts = nowIsoLocal();
      commitState((prev) => {
        const exists = prev.quotaRules.some(
          (r) => r.poliId === poliId && r.dateISO === dateISO && r.sessionId === sessionId
        );
        const nextRules = exists
          ? prev.quotaRules.map((r) =>
              r.poliId === poliId && r.dateISO === dateISO && r.sessionId === sessionId
                ? { ...r, maxQuota, emergencyClosed }
                : r
            )
          : [...prev.quotaRules, { poliId, dateISO, sessionId, maxQuota, emergencyClosed }];

        return {
          ...prev,
          quotaRules: nextRules,
          auditLogs: [
            {
              id: `aud-${Date.now()}`,
              timestamp: ts,
              staffId: prev.staffId,
              staffName: prev.staffName,
              action: 'QUOTA_UPDATE',
              targetLabel: `${poli?.name ?? poliId} (${sessionId})`,
              detail: emergencyClosed
                ? 'Penutupan darurat sesi diaktifkan oleh petugas loket'
                : `Kuota sesi diperbarui menjadi ${maxQuota}`,
            },
            ...prev.auditLogs,
          ],
          lastUpdatedAt: ts,
        };
      });
      return { ok: true, message: 'Pengaturan kuota sesi berhasil diperbarui.' };
    },
    [commitState]
  );

  const resetDemoData = useCallback(() => {
    const fresh = createInitialSeedState();
    setState(fresh);
    persistAndBroadcast(fresh);
  }, [persistAndBroadcast]);

  const value: ClinicContextValue = {
    state,
    activePatient,
    offlineCachedTickets,
    findPatientByNik,
    loginWithPin,
    loginPatientQuick,
    logoutPatient,
    setCaregiverMode,
    loginStaff,
    logoutStaff,
    lockStaffByTimeout,
    getSessionAvailability,
    getQueueProgress,
    bookReservation,
    cancelTicket,
    checkInByQuery,
    checkInTicketById,
    callNextPatient,
    callSpecificTicket,
    recallActiveTicket,
    completeTicket,
    registerWalkIn,
    updateQuotaRule,
    resetDemoData,
  };

  return <ClinicStoreContext.Provider value={value}>{children}</ClinicStoreContext.Provider>;
};

export function useClinicStore(): ClinicContextValue {
  const ctx = useContext(ClinicStoreContext);
  if (!ctx) {
    throw new Error('useClinicStore must be used inside ClinicStoreProvider');
  }
  return ctx;
}
