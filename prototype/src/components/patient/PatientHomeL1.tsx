import React from 'react';
import {
  ArrowRight,
  CalendarPlus,
  LogOut,
  Mic,
  RefreshCw,
  Ticket,
  Users,
} from 'lucide-react';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type { DemoUiState, QueueTicket } from '../../types/clinic';
import { formatDateIndo } from '../../utils/privacy';
import { AlertBanner } from '../AlertBanner';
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
      <div aria-busy="true" aria-label="Sedang memuat jadwal pasien" className="pt-stack">
        <div className="skeleton-block" style={{ height: 56, width: '75%' }} />
        <div className="skeleton-block" style={{ height: 196, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 60, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 56, width: '100%' }} />
      </div>
    );
  }

  // 4-State UI: 3. ERROR
  if (demoUiState === 'error') {
    return (
      <div className="pt-stack">
        <AlertBanner variant="danger" title="Gagal Mengambil Data Antrean">
          Sambungan ke server klinik sedang terganggu. Tiket yang tersimpan di HP tetap dapat dibuka.
        </AlertBanner>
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
    <div className="pt-stack">
      {/* Identitas Pasien Ringkas & Tenang */}
      <div className="pt-action-row" style={{ alignItems: 'flex-start' }}>
        <div style={{ minWidth: 0, flex: '1 1 180px' }}>
          <h1 className="pt-title">{activePatient?.name ?? 'Pasien Klinik'}</h1>
          <p className="pt-caption" style={{ marginTop: 4 }}>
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
          <LogOut size={18} aria-hidden="true" />
          <span>Ganti akun</span>
        </button>
      </div>

      {/* Mode Pendamping (SC 1.4.11 border tegas >= 3:1 & skala teks mengikuti token) */}
      {state.actingAsCaregiver ? (
        <AlertBanner
          variant="teal"
          title="Mode Pendamping Keluarga Aktif"
          action={
            <button
              type="button"
              className="tool-pill-btn"
              onClick={() => setCaregiverMode(false)}
            >
              Mode Pasien
            </button>
          }
        >
          Anda sedang membantu pendaftaran atas nama pasien.
        </AlertBanner>
      ) : (
        <button
          type="button"
          className="btn-pt-link-inline"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setCaregiverMode(true)}
        >
          <Users size={18} className="text-accent-teal" aria-hidden="true" />
          <span>Daftarkan untuk orang tua (Pendamping)</span>
        </button>
      )}

      {offlineMode && (
        <AlertBanner variant="offline" title="Mode Offline — Tiket Tersimpan di HP">
          Pendaftaran baru membutuhkan internet, namun tiket dan QR yang sudah terbit tetap dapat dibuka.
        </AlertBanner>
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

      {/* Momen Utama: Kartu Tiket Aktif Bergaya Kertas Antrean Klinik */}
      {!showEmpty && primaryTicket ? (
        <section
          aria-label="Tiket antrean aktif Anda"
          className={`pt-ticket-card${primaryTicket.status === 'dipanggil' ? ' pt-ticket-card--called' : ''}`}
        >
          <div className="pt-ticket-header">
            <span className="pt-caption pt-body--strong">Tiket aktif hari ini</span>
            <StatusBadge
              variant={
                primaryTicket.status === 'dipanggil'
                  ? 'danger-solid'
                  : primaryTicket.status === 'checkin'
                    ? 'success'
                    : 'warning'
              }
              icon={
                primaryTicket.status === 'dipanggil'
                  ? 'bell'
                  : primaryTicket.status === 'checkin'
                    ? 'check'
                    : 'clock'
              }
              label={
                primaryTicket.status === 'dipanggil'
                  ? 'Giliran dipanggil'
                  : primaryTicket.status === 'checkin'
                    ? 'Sudah check-in'
                    : 'Terdaftar'
              }
            />
          </div>

          <div className="pt-ticket-meta pt-stack">
            <div className="row-between" style={{ alignItems: 'flex-start' }}>
              <div>
                <p className="pt-caption">Nomor antrean</p>
                <div className="queue-number-hero">{primaryTicket.queueNumber}</div>
              </div>
              <div style={{ flex: '1 1 170px' }}>
                <p className="pt-body pt-body--strong">{primaryTicket.poliName}</p>
                <p className="pt-caption">
                  {formatDateIndo(primaryTicket.dateISO, state.referenceTodayISO)}
                </p>
                <p className="pt-caption">{primaryTicket.sessionLabel}</p>
              </div>
            </div>

            <div className="pt-ticket-perforation row-between" style={{ paddingTop: 12 }}>
              <span className="pt-caption">
                Sedang dilayani:{' '}
                <strong className="mono-code text-accent-primary">
                  {primaryProgress?.currentlyServingNumber}
                </strong>
              </span>
              <span className="pt-caption">
                {primaryTicket.status === 'dipanggil' ? (
                  <strong style={{ color: 'var(--color-status-danger-soft-fg)' }}>
                    Menuju ruang periksa sekarang
                  </strong>
                ) : (
                  <>
                    Di depan Anda:{' '}
                    <strong className="text-primary-color">
                      {primaryProgress?.aheadCount ?? 0} orang
                    </strong>
                  </>
                )}
              </span>
            </div>

            <button
              type="button"
              className="btn-pt-secondary"
              style={{
                borderColor: 'var(--color-action-primary)',
                color: 'var(--color-action-primary)',
              }}
              onClick={() => onOpenTicket(primaryTicket.id)}
            >
              <Ticket size={20} aria-hidden="true" />
              <span>Buka Tiket &amp; Kode QR</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>

            {patientTickets.length > 1 && (
              <div className="pt-stack" style={{ paddingTop: 4 }}>
                <p className="pt-caption pt-body--strong">
                  Jadwal lain ({patientTickets.length - 1}):
                </p>
                {patientTickets.slice(1).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className="btn-pt-secondary"
                    style={{ justifyContent: 'space-between' }}
                    onClick={() => onOpenTicket(t.id)}
                  >
                    <span>
                      {t.queueNumber} · {t.poliName}
                    </span>
                    <span className="text-accent-primary">Buka →</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <section aria-label="Belum ada tiket aktif" className="pt-surface--dashed">
          <p className="pt-subtitle">Belum ada jadwal periksa aktif</p>
          <p className="pt-body">
            Ketuk tombol <strong>Daftar Periksa Baru</strong> di atas untuk memilih poliklinik dan
            jadwal kunjungan.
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
