export type PoliId = 'poli-lansia' | 'poli-umum' | 'poli-gigi' | 'poli-mata';

export type SessionId = 'pagi' | 'siang';

export type TicketStatus = 'terdaftar' | 'checkin' | 'dipanggil' | 'selesai' | 'dibatalkan';

export type PathwayType = 'daring' | 'walk-in';

export type GuarantorType = 'BPJS Kesehatan' | 'Umum / Mandiri';

export type PatientScreen = 'L0' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5';

export type DemoViewMode = 'split' | 'patient' | 'desk';

export type DemoUiState = 'normal' | 'loading' | 'empty' | 'error';

export type FontScaleMode = 'normal' | 'aplus' | 'zoom200';

export type ThemeMode = 'light' | 'dark';

export interface PoliInfo {
  id: PoliId;
  prefix: string;
  name: string;
  shortDesc: string;
  iconName: 'heart-pulse' | 'stethoscope' | 'smile' | 'eye';
  roomName: string;
}

export interface PatientRecord {
  id: string;
  nik: string;
  name: string;
  dob: string; // YYYY-MM-DD
  guarantor: GuarantorType;
  bpjsActive: boolean;
  familyContact: string;
  caregiverName?: string;
  pin: string; // 4-digit numeric PIN (AR-06)
  consentAccepted: boolean;
  consentTimestamp?: string;
}

export interface SessionQuotaRule {
  poliId: PoliId;
  dateISO: string;
  sessionId: SessionId;
  maxQuota: number;
  emergencyClosed: boolean;
}

export interface QueueTicket {
  id: string;
  bookingCode: string;
  queueNumber: string; // e.g., L-10
  patientId: string;
  patientName: string;
  patientAge: number;
  nikMasked: string; // e.g., 3273********0004 (SPR-02)
  guarantor: GuarantorType;
  poliId: PoliId;
  poliName: string;
  dateISO: string;
  sessionId: SessionId;
  sessionLabel: string;
  pathway: PathwayType;
  status: TicketStatus;
  bookedBy: 'pasien' | 'caregiver' | 'loket';
  bookedByLabel: string;
  createdAt: string;
  checkedInAt?: string;
  calledAt?: string;
  completedAt?: string;
  recallCount: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  staffId: string;
  staffName: string;
  action:
    | 'CHECK_IN'
    | 'WALK_IN_REGISTER'
    | 'CALL_PATIENT'
    | 'RECALL_PATIENT'
    | 'COMPLETE_PATIENT'
    | 'QUOTA_UPDATE'
    | 'CANCEL_TICKET'
    | 'AUTO_TIMEOUT_LOCK';
  targetLabel: string;
  detail: string;
}

export interface ClinicStoreState {
  referenceTodayISO: string;
  patients: PatientRecord[];
  tickets: QueueTicket[];
  quotaRules: SessionQuotaRule[];
  auditLogs: AuditLogEntry[];
  activePatientId: string | null;
  actingAsCaregiver: boolean;
  staffAuthenticated: boolean;
  staffName: string;
  staffId: string;
  activeLoketTicketId: string | null;
  lastUpdatedAt: string;
}
