import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarPlus,
  LogOut,
  Mic,
  RefreshCw,
  Ticket,
  Users,
  WifiOff,
} from 'lucide-react';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type { DemoUiState, QueueTicket } from '../../types/clinic';
import { formatDateIndo } from '../../utils/privacy';
import { StatusBadge } from '../StatusBadge';

interface PatientHomeL1Props {
  demoUiState: DemoUiState;
  offlineMode: boolean;
  onResetDemoUiState: () => void;
  onStartBooking: () => void;
  onOpenTicket: (ticketId: string) => void;
  onOpenVoice: () => void;
  onSwitchAccountL0: () => void;
}

export const PatientHomeL1: React.FC<PatientHomeL1Props> = ({
  demoUiState,
  offlineMode,
  onResetDemoUiState,
  onStartBooking,
  onOpenTicket,
  onOpenVoice,
  onSwitchAccountL0,
}) => {
  const {
    state,
    activePatient,
    offlineCachedTickets,
    getQueueProgress,
    setCaregiverMode,
  } = useClinicStore();

  // 4-State UI: 1. LOADING (Skeleton tanpa geser tata letak)
  if (demoUiState === 'loading') {
    return (
      <div aria-busy="true" aria-label="Sedang memuat jadwal pasien" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="skeleton-block" style={{ height: 56, width: '75%' }} />
        <div className="skeleton-block" style={{ height: 184, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 60, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 54, width: '100%' }} />
      </div>
    );
  }

  // 4-State UI: 3. ERROR
  if (demoUiState === 'error') {
    return (
      <div className="pt-surface" role="alert" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
        <h1 className="pt-subtitle" style={{ color: '#7F1D1D', display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={22} aria-hidden="true" />
          <span>Gagal Mengambil Data Antrean</span>
        </h1>
        <p className="pt-body" style={{ color: '#7F1D1D' }}>
          Sambungan ke server klinik sedang terganggu. Tiket yang tersimpan di HP tetap dapat dibuka.
        </p>
        <button type="button" className="btn-pt-primary" onClick={onResetDemoUiState}>
          <RefreshCw size={20} aria-hidden="true" />
          <span>Muat Ulang Halaman</span>
        </button>
      </div>
    );
  }

  const sourceTickets: QueueTicket[] = offlineMode ? offlineCachedTickets : state.tickets;
  const patientTickets = activePatient
    ? sourceTickets.filter(
        (t) =>
          t.patientId === activePatient.id &&
          t.status !== 'dibatalkan' &&
          t.status !== 'selesai'
      )
    : [];

  const primaryTicket = patientTickets[0] ?? null;
  const primaryProgress = primaryTicket ? getQueueProgress(primaryTicket) : null;
  const showEmpty = demoUiState === 'empty' || !primaryTicket;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Identitas Pasien Ringkas & Tenang (Tanpa kotak border bertumpuk) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ minWidth: 0 }}>
          <h1 className="pt-title">{activePatient?.name ?? 'Pasien Klinik'}</h1>
          <p className="pt-caption" style={{ marginTop: 2 }}>
            {activePatient?.bpjsActive ? 'Peserta BPJS Kesehatan Aktif' : 'Pasien Umum'}
            {state.actingAsCaregiver ? ' · Mode Pendamping' : ''}
          </p>
        </div>

        <button
          type="button"
          className="tool-pill-btn"
          onClick={onSwitchAccountL0}
          aria-label="Ganti akun pasien atau buka layar masuk PIN"
        >
          <LogOut size={16} aria-hidden="true" />
          <span>Ganti akun</span>
        </button>
      </div>

      {/* Mode Pendamping (1 baris ringkas jika aktif, atau tombol ringan bila belum) */}
      {state.actingAsCaregiver ? (
        <div
          style={{
            backgroundColor: '#EFF6FF',
            border: '1px solid #93C5FD',
            borderRadius: '10px',
            padding: '10px 12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span className="pt-caption" style={{ color: '#0B3D91', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Users size={16} aria-hidden="true" />
            <span>Mendaftarkan sebagai pendamping keluarga</span>
          </span>
          <button
            type="button"
            className="desk-btn"
            style={{ minHeight: 48 }}
            onClick={() => setCaregiverMode(false)}
          >
            Mode Pasien
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setCaregiverMode(true)}
          style={{
            minHeight: 48,
            alignSelf: 'flex-start',
            padding: '8px 12px',
            borderRadius: '10px',
            border: '1px solid #CBD5E1',
            backgroundColor: '#FFFFFF',
            color: '#111827',
            fontWeight: 700,
            fontSize: 14,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Users size={16} color="#0B3D91" aria-hidden="true" />
          <span>Daftarkan untuk orang tua (Pendamping)</span>
        </button>
      )}

      {offlineMode && (
        <div
          role="status"
          className="pt-surface"
          style={{ backgroundColor: '#FEF3C7', borderColor: '#D97706', padding: '10px 14px' }}
        >
          <p className="pt-caption" style={{ color: '#78350F', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <WifiOff size={18} aria-hidden="true" />
            <span>Tersimpan di HP (Bisa dipakai tanpa internet)</span>
          </p>
        </div>
      )}

      {/* Aksi Utama Langsung Terlihat Above-the-Fold */}
      <button
        type="button"
        className="btn-pt-primary"
        onClick={onStartBooking}
        disabled={offlineMode}
      >
        <CalendarPlus size={22} aria-hidden="true" />
        <span>Daftar Periksa Baru</span>
      </button>

      {offlineMode && (
        <p className="pt-caption" style={{ color: '#78350F', fontWeight: 700, textAlign: 'center' }}>
          Pendaftaran baru membutuhkan internet. Tiket yang sudah terbit tetap tersimpan di bawah.
        </p>
      )}

      {/* Momen Utama: Kartu Tiket Aktif Bergaya Kertas Antrean Klinik */}
      {!showEmpty && primaryTicket ? (
        <section aria-label="Tiket antrean aktif Anda" className="pt-ticket-card">
          <div
            style={{
              padding: '14px 16px 12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'wrap',
              borderBottom: '1px solid #E2E8F0',
              backgroundColor: '#FFFFFF',
            }}
          >
            <span className="pt-caption" style={{ fontWeight: 700, color: '#111827' }}>
              Tiket aktif hari ini
            </span>
            <StatusBadge
              variant={
                primaryTicket.status === 'dipanggil'
                  ? 'danger-solid'
                  : primaryTicket.status === 'checkin'
                    ? 'success'
                    : 'warning'
              }
              icon={primaryTicket.status === 'dipanggil' ? 'bell' : primaryTicket.status === 'checkin' ? 'check' : 'clock'}
              label={
                primaryTicket.status === 'dipanggil'
                  ? 'Giliran dipanggil'
                  : primaryTicket.status === 'checkin'
                    ? 'Sudah check-in'
                    : 'Terdaftar'
              }
            />
          </div>

          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <p className="pt-caption">Nomor antrean</p>
                <div className="queue-number-hero">{primaryTicket.queueNumber}</div>
              </div>
              <div style={{ flex: '1 1 180px' }}>
                <p className="pt-body pt-body--strong">{primaryTicket.poliName}</p>
                <p className="pt-caption">{formatDateIndo(primaryTicket.dateISO, state.referenceTodayISO)}</p>
                <p className="pt-caption">{primaryTicket.sessionLabel}</p>
              </div>
            </div>

            <div className="pt-ticket-perforation" style={{ paddingTop: 12, display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
              <span className="pt-caption">
                Sedang dilayani: <strong style={{ color: '#0B3D91', fontFamily: 'var(--font-mono)' }}>{primaryProgress?.currentlyServingNumber}</strong>
              </span>
              <span className="pt-caption">
                {primaryTicket.status === 'dipanggil' ? (
                  <strong style={{ color: '#991B1B' }}>Menuju ruang periksa sekarang</strong>
                ) : (
                  <>
                    Di depan Anda: <strong style={{ color: '#111827' }}>{primaryProgress?.aheadCount ?? 0} orang</strong>
                  </>
                )}
              </span>
            </div>

            <button
              type="button"
              className="btn-pt-secondary"
              style={{ borderColor: '#0B3D91', color: '#0B3D91' }}
              onClick={() => onOpenTicket(primaryTicket.id)}
            >
              <Ticket size={20} aria-hidden="true" />
              <span>Buka Tiket &amp; Kode QR</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>

            {patientTickets.length > 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 4 }}>
                <p className="pt-caption" style={{ fontWeight: 700 }}>
                  Jadwal lain ({patientTickets.length - 1}):
                </p>
                {patientTickets.slice(1).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className="btn-pt-secondary"
                    style={{ minHeight: 48, justifyContent: 'space-between' }}
                    onClick={() => onOpenTicket(t.id)}
                  >
                    <span>
                      {t.queueNumber} · {t.poliName}
                    </span>
                    <span>Buka</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <section aria-label="Belum ada tiket aktif" className="pt-surface">
          <p className="pt-subtitle">Belum ada jadwal periksa aktif</p>
          <p className="pt-body">
            Ketuk tombol biru di atas untuk memilih poliklinik dan jadwal kunjungan.
          </p>
        </section>
      )}

      {/* Opsi Suara Opsional */}
      <button
        type="button"
        className="btn-pt-secondary"
        onClick={onOpenVoice}
        disabled={offlineMode}
      >
        <Mic size={20} aria-hidden="true" />
        <span>Daftar dengan Suara (Opsional)</span>
      </button>
    </div>
  );
};
