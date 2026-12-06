import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Lock,
  LogOut,
  Moon,
  QrCode,
  Search,
  Settings2,
  ShieldAlert,
  Sun,
  UserPlus,
  Volume2,
} from 'lucide-react';
import { POLI_LIST } from '../../data/seedData';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type {
  DemoUiState,
  PoliId,
  SessionId,
  ThemeMode,
  TicketStatus,
} from '../../types/clinic';
import { speakIndonesian } from '../../utils/accessibility';
import { AlertBanner } from '../AlertBanner';
import { StatusBadge } from '../StatusBadge';
import { WalkInModalP2 } from './WalkInModalP2';

interface ClinicalDeskAppProps {
  demoUiState: DemoUiState;
  theme: ThemeMode;
  onToggleTheme: () => void;
  timeoutSimTrigger?: number;
  embeddedHeading?: boolean;
  onResetDemoUiState: () => void;
}

type DeskTab = 'queue' | 'quota' | 'audit';

const IDLE_TIMEOUT_SECONDS = 300; // 5 menit idle auto-lock (SPR-03)
const IDLE_WARNING_THRESHOLD = 60; // Peringatan tampil pada 60 detik terakhir

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ClinicalDeskApp: React.FC<ClinicalDeskAppProps> = ({
  demoUiState,
  theme,
  onToggleTheme,
  timeoutSimTrigger = 0,
  embeddedHeading = false,
  onResetDemoUiState,
}) => {
  const {
    state,
    getSessionAvailability,
    loginStaff,
    logoutStaff,
    lockStaffByTimeout,
    checkInByQuery,
    checkInTicketById,
    callNextPatient,
    callSpecificTicket,
    recallActiveTicket,
    completeTicket,
    cancelTicket,
    updateQuotaRule,
  } = useClinicStore();

  const [activeTab, setActiveTab] = useState<DeskTab>('queue');
  const [statusFilter, setStatusFilter] = useState<'all' | TicketStatus>('all');
  const [poliFilter, setPoliFilter] = useState<'all' | PoliId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [scanInput, setScanInput] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState<{ ok: boolean; text: string } | null>(null);
  const [walkInOpen, setWalkInOpen] = useState(false);

  const [staffIdInput, setStaffIdInput] = useState('STF-01');
  const [staffPinInput, setStaffPinInput] = useState('2026');
  const [loginError, setLoginError] = useState<string | null>(null);

  // SPR-03: Auto-timeout sesi loket
  const [remainingIdleSeconds, setRemainingIdleSeconds] = useState<number>(IDLE_TIMEOUT_SECONDS);
  const [wasAutoLocked, setWasAutoLocked] = useState(false);

  const lastCallClickRef = useRef<number>(0);
  const prevSimTriggerRef = useRef<number>(timeoutSimTrigger);

  const resetIdleTimer = useCallback(() => {
    setRemainingIdleSeconds(IDLE_TIMEOUT_SECONDS);
  }, []);

  // Hitung mundur 1 detik saat petugas masuk
  useEffect(() => {
    if (!state.staffAuthenticated) return;
    const timer = window.setInterval(() => {
      setRemainingIdleSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.staffAuthenticated]);

  // Eksekusi auto-lock saat timer mencapai 0 detik
  useEffect(() => {
    if (state.staffAuthenticated && remainingIdleSeconds === 0) {
      setWasAutoLocked(true);
      lockStaffByTimeout(
        'Sesi loket dikunci otomatis setelah batas waktu tanpa aktivitas (SPR-03)'
      );
    }
  }, [state.staffAuthenticated, remainingIdleSeconds, lockStaffByTimeout]);

  // Reset idle timer saat petugas baru login kembali
  useEffect(() => {
    if (state.staffAuthenticated) {
      setRemainingIdleSeconds(IDLE_TIMEOUT_SECONDS);
    }
  }, [state.staffAuthenticated]);

  // Pemicu simulasi cepat dari drawer evaluasi (15 detik hitung mundur)
  useEffect(() => {
    if (timeoutSimTrigger !== prevSimTriggerRef.current) {
      prevSimTriggerRef.current = timeoutSimTrigger;
      if (state.staffAuthenticated) {
        setRemainingIdleSeconds(15);
      }
    }
  }, [timeoutSimTrigger, state.staffAuthenticated]);

  const handleDeskInteraction = () => {
    // Jika belum masuk fase peringatan, aktivitas memperpanjang timer secara senyap
    if (remainingIdleSeconds > IDLE_WARNING_THRESHOLD) {
      setRemainingIdleSeconds(IDLE_TIMEOUT_SECONDS);
    }
  };

  const showResultBanner = (res: { ok: boolean; message: string }) => {
    setFeedbackBanner({ ok: res.ok, text: res.message });
  };

  if (!state.staffAuthenticated) {
    return (
      <section aria-label="Portal Petugas Loket Terkunci" className="desk-shell">
        <header className="desk-header">
          <div>
            {embeddedHeading ? (
              <h2 className="desk-header__title">Meja Pelayanan Loket · Terkunci</h2>
            ) : (
              <h1 className="desk-header__title">Meja Pelayanan Loket · Terkunci</h1>
            )}
            <p className="desk-header__sub">
              Masuk kembali untuk mengelola antrean pasien secara aman
            </p>
          </div>
          <div className="desk-header__meta">
            <button
              type="button"
              className="desk-btn"
              onClick={onToggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
            >
              {theme === 'dark' ? (
                <Sun size={15} aria-hidden="true" />
              ) : (
                <Moon size={15} aria-hidden="true" />
              )}
              <span>{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
            </button>
          </div>
        </header>

        <div className="desk-locked-shell">
          {wasAutoLocked && (
            <AlertBanner variant="warning" compact title="Sesi Dikunci Otomatis (SPR-03)">
              Tidak terdeteksi aktivitas pada meja loket. Aktivitas penguncian telah dicatat pada
              log audit. Silakan masuk kembali untuk melanjutkan.
            </AlertBanner>
          )}

          <form
            className="desk-panel"
            onSubmit={(e) => {
              e.preventDefault();
              const res = loginStaff(staffIdInput, staffPinInput);
              if (!res.ok) {
                setLoginError(res.message);
              } else {
                setLoginError(null);
                setWasAutoLocked(false);
                resetIdleTimer();
              }
            }}
          >
            <h2 className="row-inline" style={{ margin: 0, fontSize: 17 }}>
              <Lock size={18} className="text-accent-primary" aria-hidden="true" />
              <span>Masuk Petugas Loket</span>
            </h2>
            <p className="desk-header__sub" style={{ margin: 0 }}>
              Akun petugas: ID <code className="mono-code">STF-01</code>, PIN{' '}
              <code className="mono-code">2026</code>
            </p>
            <div>
              <label htmlFor="staff-id" className="desk-field-label">
                ID Petugas
              </label>
              <input
                id="staff-id"
                className="desk-input"
                value={staffIdInput}
                onChange={(e) => setStaffIdInput(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="staff-pin" className="desk-field-label">
                PIN Petugas
              </label>
              <input
                id="staff-pin"
                type="password"
                className="desk-input"
                value={staffPinInput}
                onChange={(e) => setStaffPinInput(e.target.value)}
              />
            </div>
            {loginError && (
              <AlertBanner variant="danger" compact>
                {loginError}
              </AlertBanner>
            )}
            <button type="submit" className="desk-btn desk-btn--primary">
              <span>Buka Meja Loket</span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  const todayTickets = state.tickets.filter(
    (t) => t.dateISO === state.referenceTodayISO && t.status !== 'dibatalkan'
  );
  const kpiTotal = todayTickets.length;
  const kpiElderly = todayTickets.filter((t) => t.patientAge >= 60).length;
  const kpiWaiting = todayTickets.filter((t) => t.status === 'terdaftar').length;
  const kpiCheckedIn = todayTickets.filter((t) => t.status === 'checkin').length;
  const kpiCompleted = todayTickets.filter((t) => t.status === 'selesai').length;

  const activeCalledTicket =
    todayTickets.find((t) => t.id === state.activeLoketTicketId && t.status === 'dipanggil') ??
    todayTickets.find((t) => t.status === 'dipanggil') ??
    null;

  const filteredTickets = todayTickets.filter((t) => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (poliFilter !== 'all' && t.poliId !== poliFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        t.queueNumber.toLowerCase().includes(q) ||
        t.patientName.toLowerCase().includes(q) ||
        t.bookingCode.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleDebouncedAction = (fn: () => { ok: boolean; message: string }) => {
    const now = Date.now();
    if (now - lastCallClickRef.current < 1500) {
      setFeedbackBanner({
        ok: true,
        text: 'Menunggu jeda 1,5 detik agar pasien tidak terpanggil ganda.',
      });
      return;
    }
    lastCallClickRef.current = now;
    const res = fn();
    setFeedbackBanner({ ok: res.ok, text: res.message });
  };

  const handleScanCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkInByQuery(scanInput);
    setFeedbackBanner({ ok: res.ok, text: res.message });
    if (res.ok) setScanInput('');
  };

  const isTimeoutWarningVisible = remainingIdleSeconds <= IDLE_WARNING_THRESHOLD;

  return (
    <section
      aria-label="Meja Pelayanan Petugas Loket Klinik"
      className="desk-shell"
      onPointerDown={handleDeskInteraction}
      onKeyDown={handleDeskInteraction}
    >
      {/* Header Bersih & Senada dengan Aplikasi Pasien */}
      <header className="desk-header">
        <div>
          {embeddedHeading ? (
            <h2 className="desk-header__title">Meja Pelayanan Loket</h2>
          ) : (
            <h1 className="desk-header__title">Meja Pelayanan Loket</h1>
          )}
          <p className="desk-header__sub">
            {state.staffName} ({state.staffId}) · {state.referenceTodayISO}
          </p>
        </div>

        <div className="desk-header__meta">
          <StatusBadge variant="success" icon="check" label="Sinkron otomatis" />
          <button
            type="button"
            className="desk-btn"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'}
          >
            {theme === 'dark' ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
            <span>{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
          </button>
          <button
            type="button"
            className="desk-btn"
            onClick={() => {
              setWasAutoLocked(false);
              logoutStaff();
            }}
            title="Kunci sesi petugas saat meninggalkan meja"
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Kunci Sesi</span>
          </button>
        </div>
      </header>

      {/* Peringatan Auto-Timeout Sesi Loket (SPR-03) */}
      {isTimeoutWarningVisible && (
        <div role="alert" aria-live="assertive" className="desk-timeout-bar">
          <div className="row-inline">
            <Clock size={18} aria-hidden="true" />
            <span style={{ fontSize: 13, fontWeight: 700 }}>
              Sesi loket akan dikunci otomatis dalam{' '}
              <span className="mono-code">{formatCountdown(remainingIdleSeconds)}</span> demi
              keamanan data pasien.
            </span>
          </div>
          <button
            type="button"
            className="desk-btn desk-btn--primary"
            style={{ minHeight: 34 }}
            onClick={resetIdleTimer}
          >
            Tetap Masuk
          </button>
        </div>
      )}

      {/* Strip Metrik Terpadu */}
      <div className="desk-metric-strip" aria-label="Ringkasan antrean hari ini">
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Total</span>
          <span className="desk-metric-item__value">{kpiTotal}</span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Lansia 60+</span>
          <span className="desk-metric-item__value text-accent-primary">{kpiElderly}</span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Terdaftar</span>
          <span
            className="desk-metric-item__value"
            style={{ color: 'var(--color-status-warning-fg)' }}
          >
            {kpiWaiting}
          </span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Siap</span>
          <span
            className="desk-metric-item__value"
            style={{ color: 'var(--color-status-success-fg)' }}
          >
            {kpiCheckedIn}
          </span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Selesai</span>
          <span className="desk-metric-item__value">{kpiCompleted}</span>
        </div>
      </div>

      {feedbackBanner && (
        <div style={{ margin: '14px 20px 0' }}>
          <AlertBanner
            variant={feedbackBanner.ok ? 'success' : 'danger'}
            compact
            action={
              <button
                type="button"
                className="desk-btn"
                style={{ minHeight: 32, padding: '2px 10px' }}
                onClick={() => setFeedbackBanner(null)}
              >
                Tutup
              </button>
            }
          >
            <strong>{feedbackBanner.text}</strong>
          </AlertBanner>
        </div>
      )}

      {/* Dua Panel Operasional Ringkas */}
      <div className="desk-panels">
        <div className="desk-panel">
          <h2 className="desk-panel__heading">Sedang dipanggil · Loket 1</h2>
          {activeCalledTicket ? (
            <div className="stack-sm">
              <div className="desk-active-card">
                <div className="row-inline-md" style={{ alignItems: 'baseline' }}>
                  <span className="queue-number-hero" style={{ fontSize: 30 }}>
                    {activeCalledTicket.queueNumber}
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 700 }} className="text-primary-color">
                    {activeCalledTicket.patientName} ({activeCalledTicket.patientAge} thn)
                  </span>
                </div>
                <StatusBadge variant="teal" icon="check" label={activeCalledTicket.guarantor} />
              </div>
              <p className="desk-header__sub" style={{ margin: 0 }}>
                {activeCalledTicket.poliName} · {activeCalledTicket.sessionLabel}
              </p>
              <div className="row-actions-desk">
                <button
                  type="button"
                  className="desk-btn"
                  onClick={() =>
                    handleDebouncedAction(() => {
                      speakIndonesian(
                        `Nomor antrean ${activeCalledTicket.queueNumber}, atas nama ${activeCalledTicket.patientName}, silakan menuju ${activeCalledTicket.poliName}.`
                      );
                      return recallActiveTicket(activeCalledTicket.id);
                    })
                  }
                >
                  <Volume2 size={16} aria-hidden="true" />
                  <span>Panggil Ulang</span>
                </button>
                <button
                  type="button"
                  className="desk-btn desk-btn--success"
                  onClick={() => showResultBanner(completeTicket(activeCalledTicket.id))}
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Selesai</span>
                </button>
                <button
                  type="button"
                  className="desk-btn desk-btn--primary"
                  onClick={() =>
                    handleDebouncedAction(() => {
                      const res = callNextPatient(poliFilter);
                      if (res.ok && res.data) {
                        speakIndonesian(
                          `Nomor antrean ${res.data.queueNumber}, atas nama ${res.data.patientName}, silakan menuju ${res.data.poliName}.`
                        );
                      }
                      return res;
                    })
                  }
                >
                  <span>Panggil Berikutnya</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="stack-sm">
              <div className="desk-active-empty">
                Belum ada antrean yang dipanggil saat ini.
              </div>
              <button
                type="button"
                className="desk-btn desk-btn--primary"
                style={{ alignSelf: 'flex-start' }}
                onClick={() =>
                  handleDebouncedAction(() => {
                    const res = callNextPatient(poliFilter);
                    if (res.ok && res.data) {
                      speakIndonesian(
                        `Nomor antrean ${res.data.queueNumber}, atas nama ${res.data.patientName}, silakan menuju ${res.data.poliName}.`
                      );
                    }
                    return res;
                  })
                }
              >
                <span>Panggil Antrean Berikutnya</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="desk-panel">
          <h2 className="desk-panel__heading">Verifikasi kedatangan</h2>
          <form onSubmit={handleScanCheckIn} className="row-inline" style={{ flexWrap: 'nowrap' }}>
            <label htmlFor="desk-qr-input" className="sr-only">
              Scan QR Code atau ketik kode tiket, nomor antrean, nama, atau 4 digit terakhir NIK
            </label>
            <input
              id="desk-qr-input"
              type="text"
              className="desk-input"
              style={{ flex: 1 }}
              placeholder="Kode tiket, nomor, atau nama"
              value={scanInput}
              onChange={(e) => setScanInput(e.target.value)}
            />
            <button
              type="submit"
              className="desk-btn desk-btn--primary"
              style={{ whiteSpace: 'nowrap' }}
            >
              <QrCode size={16} aria-hidden="true" />
              <span>Check-in</span>
            </button>
          </form>

          <div className="row-actions-desk">
            <button
              type="button"
              className="desk-btn"
              onClick={() => {
                const pendingOnline = todayTickets.find((t) => t.status === 'terdaftar');
                if (pendingOnline) {
                  const res = checkInTicketById(pendingOnline.id);
                  setFeedbackBanner({ ok: res.ok, text: res.message });
                } else {
                  setFeedbackBanner({
                    ok: false,
                    text: 'Semua tiket terdaftar hari ini sudah check-in.',
                  });
                }
              }}
            >
              <QrCode size={15} aria-hidden="true" />
              <span>Simulasi Scan QR Tiba</span>
            </button>
            <button
              type="button"
              className="desk-btn desk-btn--primary"
              onClick={() => setWalkInOpen(true)}
            >
              <UserPlus size={16} aria-hidden="true" />
              <span>Pasien Baru / Walk-in</span>
            </button>
          </div>
        </div>
      </div>

      {/* Underline Tab Navigasi */}
      <div role="tablist" aria-label="Menu loket" className="desk-tabs">
        <button
          id="tab-btn-queue"
          type="button"
          role="tab"
          aria-selected={activeTab === 'queue'}
          aria-controls="panel-desk-tab"
          className="desk-tab-btn"
          onClick={() => setActiveTab('queue')}
        >
          <ClipboardList size={16} aria-hidden="true" />
          <span>Daftar Antrean ({todayTickets.length})</span>
        </button>

        <button
          id="tab-btn-quota"
          type="button"
          role="tab"
          aria-selected={activeTab === 'quota'}
          aria-controls="panel-desk-tab"
          className="desk-tab-btn"
          onClick={() => setActiveTab('quota')}
        >
          <Settings2 size={16} aria-hidden="true" />
          <span>Kuota &amp; Tutup Darurat</span>
        </button>

        <button
          id="tab-btn-audit"
          type="button"
          role="tab"
          aria-selected={activeTab === 'audit'}
          aria-controls="panel-desk-tab"
          className="desk-tab-btn"
          onClick={() => setActiveTab('audit')}
        >
          <ShieldAlert size={16} aria-hidden="true" />
          <span>Catatan Aktivitas ({state.auditLogs.length})</span>
        </button>
      </div>

      <div
        id="panel-desk-tab"
        role="tabpanel"
        aria-labelledby={`tab-btn-${activeTab}`}
        style={{ padding: '16px 20px 24px' }}
      >
        {activeTab === 'queue' && (
          <div className="stack-sm">
            <div className="row-between">
              <div className="segmented-control" role="group" aria-label="Filter status antrean">
                {(
                  [
                    ['all', 'Semua'],
                    ['terdaftar', 'Terdaftar'],
                    ['checkin', 'Check-in'],
                    ['dipanggil', 'Dipanggil'],
                    ['selesai', 'Selesai'],
                  ] as Array<['all' | TicketStatus, string]>
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className="segmented-btn"
                    aria-pressed={statusFilter === val}
                    onClick={() => setStatusFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="row-inline">
                <select
                  aria-label="Filter poliklinik"
                  className="desk-select"
                  style={{ width: 'auto', minHeight: 38 }}
                  value={poliFilter}
                  onChange={(e) => setPoliFilter(e.target.value as 'all' | PoliId)}
                >
                  <option value="all">Semua Poli</option>
                  {POLI_LIST.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <div className="desk-search-wrap">
                  <Search size={15} aria-hidden="true" className="desk-search-icon" />
                  <input
                    type="search"
                    aria-label="Cari nomor atau nama pasien"
                    className="desk-input desk-search-input"
                    style={{ width: 200, minHeight: 38 }}
                    placeholder="Cari nama / nomor"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {demoUiState === 'loading' ? (
              <div className="stack-xs">
                <div className="skeleton-block" style={{ height: 42 }} />
                <div className="skeleton-block" style={{ height: 42 }} />
                <div className="skeleton-block" style={{ height: 42 }} />
              </div>
            ) : demoUiState === 'error' ? (
              <AlertBanner
                variant="danger"
                compact
                title="Gagal memuat daftar antrean."
                action={
                  <button
                    type="button"
                    className="desk-btn desk-btn--primary"
                    onClick={onResetDemoUiState}
                  >
                    Muat Ulang Data
                  </button>
                }
              >
                Periksa koneksi jaringan loket lalu muat ulang data antrean.
              </AlertBanner>
            ) : demoUiState === 'empty' || filteredTickets.length === 0 ? (
              <div className="pt-surface--dashed">
                <p style={{ margin: 0, fontWeight: 700 }}>
                  Tidak ada antrean yang cocok dengan filter ini.
                </p>
                <button
                  type="button"
                  className="desk-btn"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => {
                    setStatusFilter('all');
                    setPoliFilter('all');
                    setSearchQuery('');
                    onResetDemoUiState();
                  }}
                >
                  Tampilkan Semua Antrean
                </button>
              </div>
            ) : (
              <div className="desk-table-wrap">
                <table className="desk-table">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Pasien</th>
                      <th>Usia</th>
                      <th>Poliklinik</th>
                      <th>Sesi</th>
                      <th>Jalur</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTickets.map((t) => (
                      <tr
                        key={t.id}
                        className={t.status === 'dipanggil' ? 'desk-row--called' : undefined}
                      >
                        <td className="mono-code" style={{ fontWeight: 700, fontSize: 15 }}>
                          {t.queueNumber}
                        </td>
                        <td>
                          <div style={{ fontWeight: 700 }} className="text-primary-color">
                            {t.patientName}
                          </div>
                          <div style={{ fontSize: 12 }} className="text-secondary-color">
                            {t.bookingCode} · {t.guarantor}
                          </div>
                        </td>
                        <td style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                          {t.patientAge} thn
                          {t.patientAge >= 60 && (
                            <div
                              style={{ fontSize: 11, fontWeight: 700 }}
                              className="text-accent-primary"
                            >
                              Prioritas
                            </div>
                          )}
                        </td>
                        <td>{t.poliName}</td>
                        <td>{t.sessionId === 'pagi' ? 'Pagi' : 'Siang'}</td>
                        <td style={{ fontWeight: 700, fontSize: 13 }}>
                          {t.pathway === 'walk-in' ? 'Walk-in' : 'Daring'}
                        </td>
                        <td>
                          <StatusBadge
                            variant={
                              t.status === 'dipanggil'
                                ? 'danger-solid'
                                : t.status === 'checkin' || t.status === 'selesai'
                                  ? 'success'
                                  : 'warning'
                            }
                            icon={
                              t.status === 'dipanggil'
                                ? 'bell'
                                : t.status === 'terdaftar'
                                  ? 'clock'
                                  : 'check'
                            }
                            label={
                              t.status === 'dipanggil'
                                ? 'Dipanggil'
                                : t.status === 'checkin'
                                  ? 'Check-in'
                                  : t.status === 'selesai'
                                    ? 'Selesai'
                                    : 'Terdaftar'
                            }
                          />
                        </td>
                        <td>
                          <div className="row-actions-desk">
                            {t.status === 'terdaftar' && (
                              <button
                                type="button"
                                className="desk-btn desk-btn--primary"
                                style={{ minHeight: 34, padding: '2px 10px' }}
                                onClick={() => showResultBanner(checkInTicketById(t.id))}
                              >
                                Check-in
                              </button>
                            )}
                            {(t.status === 'checkin' || t.status === 'terdaftar') && (
                              <button
                                type="button"
                                className="desk-btn"
                                style={{ minHeight: 34, padding: '2px 10px' }}
                                onClick={() =>
                                  handleDebouncedAction(() => {
                                    const res = callSpecificTicket(t.id);
                                    if (res.ok && res.data) {
                                      speakIndonesian(
                                        `Nomor antrean ${res.data.queueNumber}, atas nama ${res.data.patientName}, silakan menuju ${res.data.poliName}.`
                                      );
                                    }
                                    return res;
                                  })
                                }
                              >
                                Panggil
                              </button>
                            )}
                            {t.status === 'dipanggil' && (
                              <button
                                type="button"
                                className="desk-btn desk-btn--success"
                                style={{ minHeight: 34, padding: '2px 10px' }}
                                onClick={() => showResultBanner(completeTicket(t.id))}
                              >
                                Selesai
                              </button>
                            )}
                            {(t.status === 'terdaftar' || t.status === 'checkin') && (
                              <button
                                type="button"
                                className="desk-btn desk-btn--danger-outline"
                                style={{ minHeight: 34, padding: '2px 10px' }}
                                onClick={() => showResultBanner(cancelTicket(t.id, 'loket'))}
                              >
                                Batal
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quota' && (
          <div className="stack-sm">
            <p className="desk-header__sub" style={{ margin: 0 }}>
              Perubahan kuota atau penutupan darurat di sini langsung memperbarui ketersediaan sesi
              di aplikasi pasien secara real-time.
            </p>
            <div className="desk-table-wrap">
              <table className="desk-table">
                <thead>
                  <tr>
                    <th>Poliklinik</th>
                    <th>Tanggal</th>
                    <th>Sesi</th>
                    <th>Terisi / Maks</th>
                    <th>Status</th>
                    <th>Pengaturan</th>
                  </tr>
                </thead>
                <tbody>
                  {POLI_LIST.flatMap((poli) =>
                    (['pagi', 'siang'] as SessionId[]).map((sessionId) => {
                      const avail = getSessionAvailability(
                        poli.id,
                        state.referenceTodayISO,
                        sessionId
                      );
                      return (
                        <tr key={`${poli.id}-${sessionId}`}>
                          <td style={{ fontWeight: 700 }}>{poli.name}</td>
                          <td>Hari Ini</td>
                          <td>{sessionId === 'pagi' ? 'Pagi' : 'Siang'}</td>
                          <td className="mono-code" style={{ fontWeight: 700 }}>
                            {avail.usedCount} / {avail.maxQuota}
                          </td>
                          <td>
                            {avail.emergencyClosed ? (
                              <StatusBadge variant="danger" icon="alert" label="Tutup Darurat" />
                            ) : avail.remaining === 0 ? (
                              <StatusBadge variant="danger" icon="cross" label="Penuh" />
                            ) : (
                              <StatusBadge
                                variant="success"
                                icon="check"
                                label={`Sisa ${avail.remaining}`}
                              />
                            )}
                          </td>
                          <td>
                            <div className="row-actions-desk">
                              <button
                                type="button"
                                className="desk-btn"
                                style={{ minHeight: 34 }}
                                onClick={() =>
                                  updateQuotaRule(
                                    poli.id,
                                    state.referenceTodayISO,
                                    sessionId,
                                    Math.max(avail.usedCount, avail.maxQuota - 1),
                                    avail.emergencyClosed
                                  )
                                }
                              >
                                -1
                              </button>
                              <button
                                type="button"
                                className="desk-btn"
                                style={{ minHeight: 34 }}
                                onClick={() =>
                                  updateQuotaRule(
                                    poli.id,
                                    state.referenceTodayISO,
                                    sessionId,
                                    avail.maxQuota + 2,
                                    avail.emergencyClosed
                                  )
                                }
                              >
                                +2
                              </button>
                              <button
                                type="button"
                                className={`desk-btn ${
                                  avail.emergencyClosed ? 'desk-btn--success' : 'desk-btn--danger'
                                }`}
                                style={{ minHeight: 34 }}
                                onClick={() =>
                                  updateQuotaRule(
                                    poli.id,
                                    state.referenceTodayISO,
                                    sessionId,
                                    avail.maxQuota,
                                    !avail.emergencyClosed
                                  )
                                }
                              >
                                {avail.emergencyClosed ? 'Buka' : 'Tutup Darurat'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="stack-sm">
            <p className="desk-header__sub" style={{ margin: 0 }}>
              Catatan aktivitas loket tersimpan otomatis dengan waktu dan identitas petugas (tidak
              dapat dihapus manual).
            </p>
            <div className="desk-table-wrap">
              <table className="desk-table">
                <thead>
                  <tr>
                    <th>Waktu</th>
                    <th>Petugas</th>
                    <th>Aksi</th>
                    <th>Target</th>
                    <th>Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {state.auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="mono-code" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>
                        {log.timestamp.slice(0, 19).replace('T', ' ')}
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {log.staffName} (<code className="mono-code">{log.staffId}</code>)
                      </td>
                      <td>
                        <span
                          className="mono-code text-accent-primary"
                          style={{ fontSize: 12, fontWeight: 700 }}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700 }}>{log.targetLabel}</td>
                      <td>{log.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <footer className="desk-footer-note">
        <span>
          Keamanan Sesi (SPR-03): kunci otomatis setelah 5 menit tanpa aktivitas · Sisa{' '}
          <strong className="mono-code">{formatCountdown(remainingIdleSeconds)}</strong>
        </span>
        <span>Sinkronisasi real-time antar tab aktif</span>
      </footer>

      <WalkInModalP2
        open={walkInOpen}
        onClose={() => setWalkInOpen(false)}
        onRegistered={(msg) => setFeedbackBanner({ ok: true, text: msg })}
      />
    </section>
  );
};
