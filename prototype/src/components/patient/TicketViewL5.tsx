import React, { useState } from 'react';
import {
  ArrowLeft,
  BellRing,
  ClipboardList,
  Download,
  MessageSquareShare,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { POLI_LIST } from '../../data/seedData';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type { DemoUiState, QueueTicket } from '../../types/clinic';
import { formatDateIndo } from '../../utils/privacy';
import { downloadTicketAsPng } from '../../utils/ticketCanvas';
import { AlertBanner } from '../AlertBanner';
import { QrCodeSvg } from '../QrCodeSvg';
import { StatusBadge } from '../StatusBadge';

interface TicketViewL5Props {
  ticketId: string | null;
  demoUiState: DemoUiState;
  offlineMode: boolean;
  onResetDemoUiState: () => void;
  onBackHome: () => void;
  onShareTicket: (ticket: QueueTicket) => void;
}

export const TicketViewL5: React.FC<TicketViewL5Props> = ({
  ticketId,
  demoUiState,
  offlineMode,
  onResetDemoUiState,
  onBackHome,
  onShareTicket,
}) => {
  const { state, offlineCachedTickets, getQueueProgress, cancelTicket } = useClinicStore();
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  if (demoUiState === 'loading' && !offlineMode) {
    return (
      <div aria-busy="true" aria-label="Sedang memuat tiket antrean" className="pt-stack">
        <div className="skeleton-block" style={{ height: 48, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 340, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 140, width: '100%' }} />
      </div>
    );
  }

  if (demoUiState === 'error' && !offlineMode) {
    return (
      <div className="pt-stack">
        <AlertBanner variant="danger" title="Gagal Memperbarui Status Antrean">
          Koneksi terputus saat mengambil pembaruan antrean. Anda dapat memuat ulang atau melihat
          tiket tersimpan secara offline.
        </AlertBanner>
        <button type="button" className="btn-pt-primary" onClick={onResetDemoUiState}>
          <RefreshCw size={20} aria-hidden="true" />
          <span>Muat Ulang Tiket</span>
        </button>
      </div>
    );
  }

  const sourceList = offlineMode ? offlineCachedTickets : state.tickets;
  const ticket =
    sourceList.find((t) => t.id === ticketId) ??
    sourceList.find((t) => t.patientId === state.activePatientId && t.status !== 'dibatalkan') ??
    null;

  if (!ticket) {
    return (
      <div className="pt-surface pt-stack">
        <button
          type="button"
          className="btn-pt-back"
          onClick={onBackHome}
          style={{ alignSelf: 'flex-start' }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Beranda</span>
        </button>
        <h1 className="pt-subtitle">Tiket Tidak Ditemukan</h1>
        <p className="pt-body">Tiket antrean mungkin sudah dibatalkan atau belum dibuat.</p>
        <button type="button" className="btn-pt-primary" onClick={onBackHome}>
          <span>Kembali ke Beranda</span>
        </button>
      </div>
    );
  }

  const poli = POLI_LIST.find((p) => p.id === ticket.poliId);
  const progress = getQueueProgress(ticket);
  const qrPayload = `KSL|${ticket.bookingCode}|${ticket.queueNumber}`;

  const handleSavePng = async () => {
    await downloadTicketAsPng(ticket, qrPayload);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 3500);
  };

  const handleConfirmCancel = () => {
    cancelTicket(ticket.id, 'pasien');
    setConfirmCancel(false);
    onBackHome();
  };

  return (
    <div className="pt-stack">
      <div className="wizard-topbar">
        <button type="button" className="btn-pt-back" onClick={onBackHome}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Beranda</span>
        </button>
        <span className="pt-caption pt-body--strong text-accent-primary">
          Loket Prioritas Lansia
        </span>
      </div>

      {offlineMode && (
        <AlertBanner variant="offline" title="Tersimpan di HP (Bisa dipakai tanpa internet)">
          Tiket dan kode QR ini dibaca langsung dari penyimpanan lokal perangkat Anda.
        </AlertBanner>
      )}

      {ticket.status === 'dipanggil' && (
        <div role="alert" className="pt-called-banner">
          <p className="pt-subtitle row-inline" style={{ color: 'inherit' }}>
            <BellRing size={24} aria-hidden="true" />
            <span>Giliran Anda Dipanggil</span>
          </p>
          <p className="pt-body" style={{ color: 'inherit' }}>
            Silakan menuju <strong>{poli?.roomName ?? ticket.poliName}</strong>.
          </p>
        </div>
      )}

      {/* Momen Utama: Kartu Tiket Digital Klinik Bergaya Struk Resmi */}
      <section
        aria-label="Kartu tiket antrean digital"
        className={`pt-ticket-card${ticket.status === 'dipanggil' ? ' pt-ticket-card--called' : ''}`}
      >
        <div className="pt-ticket-header pt-ticket-header--brand">
          <span className="pt-caption" style={{ fontWeight: 700, color: 'inherit' }}>
            Tiket Antrean Klinik
          </span>
          <StatusBadge
            variant={
              ticket.status === 'dipanggil'
                ? 'danger-solid'
                : ticket.status === 'checkin' || ticket.status === 'selesai'
                  ? 'success'
                  : 'warning'
            }
            icon={
              ticket.status === 'dipanggil'
                ? 'bell'
                : ticket.status === 'terdaftar'
                  ? 'clock'
                  : 'check'
            }
            label={
              ticket.status === 'dipanggil'
                ? 'Dipanggil'
                : ticket.status === 'checkin'
                  ? 'Sudah check-in'
                  : ticket.status === 'selesai'
                    ? 'Selesai'
                    : 'Terdaftar'
            }
          />
        </div>

        <div className="pt-ticket-hero">
          <div>
            <h1 className="pt-caption pt-body--strong">Nomor antrean Anda</h1>
            <div className="queue-number-hero" style={{ marginTop: 4 }}>
              {ticket.queueNumber}
            </div>
          </div>

          <div className="stack-xs" style={{ alignItems: 'center' }}>
            <p className="pt-body pt-body--strong">{ticket.poliName}</p>
            <p className="pt-caption">
              {formatDateIndo(ticket.dateISO, state.referenceTodayISO)}
            </p>
            <p className="pt-caption">{ticket.sessionLabel}</p>
            <p className="pt-caption pt-body--strong" style={{ marginTop: 4 }}>
              {ticket.patientName} ({ticket.patientAge} thn) · NIK{' '}
              <code className="mono-code">{ticket.nikMasked}</code>
            </p>
          </div>

          <div className="pt-ticket-perforation pt-ticket-qr-panel" style={{ width: '100%' }}>
            <QrCodeSvg
              value={qrPayload}
              size={180}
              label={`Kode QR tiket ${ticket.bookingCode}`}
            />
            <p className="pt-caption pt-body--strong mono-code">Kode: {ticket.bookingCode}</p>
          </div>

          <div className="pt-progress-box" aria-live="polite">
            <div className="row-between">
              <span className="pt-caption">Sedang dilayani sekarang:</span>
              <strong className="pt-caption mono-code text-accent-primary">
                {progress.currentlyServingNumber}
              </strong>
            </div>
            <div className="row-between">
              <span className="pt-caption">Sisa antrean di depan:</span>
              <strong className="pt-caption text-primary-color">
                {ticket.status === 'dipanggil'
                  ? '0 orang (Giliran Anda)'
                  : ticket.status === 'selesai'
                    ? 'Selesai dilayani'
                    : `${progress.aheadCount} orang lagi`}
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* Panduan 3 Poin Pra-Kunjungan */}
      <section aria-label="Yang perlu dibawa dan dilakukan" className="pt-guide-card">
        <h2 className="pt-body pt-body--strong row-inline" style={{ color: 'inherit' }}>
          <ClipboardList size={20} aria-hidden="true" />
          <span>Yang perlu dibawa dan dilakukan</span>
        </h2>
        <ol className="pt-guide-list">
          <li className="pt-caption text-primary-color">
            Bawa <strong>KTP asli</strong> dan <strong>Kartu BPJS</strong> (bila ada).
          </li>
          <li className="pt-caption text-primary-color">
            Tunjukkan layar kode QR ini kepada petugas di Loket 1.
          </li>
          <li className="pt-caption text-primary-color">
            Tunggu panggilan nomor <strong>{ticket.queueNumber}</strong> di ruang tunggu.
          </li>
        </ol>
      </section>

      <button type="button" className="btn-pt-primary" onClick={handleSavePng}>
        <Download size={20} aria-hidden="true" />
        <span>Simpan Tiket ke Galeri HP</span>
      </button>

      {savedFeedback && (
        <AlertBanner variant="success" title="Gambar tiket berhasil diunduh.">
          Tiket dengan NIK tersamarkan telah disimpan ke galeri perangkat Anda.
        </AlertBanner>
      )}

      <button type="button" className="btn-pt-secondary" onClick={() => onShareTicket(ticket)}>
        <MessageSquareShare size={20} aria-hidden="true" />
        <span>Kirim ke Keluarga (Aman Privasi)</span>
      </button>

      {ticket.status === 'terdaftar' && !offlineMode && !confirmCancel && (
        <button
          type="button"
          className="btn-pt-danger-outline"
          onClick={() => setConfirmCancel(true)}
        >
          <Trash2 size={18} aria-hidden="true" />
          <span>Batalkan Jadwal Ini</span>
        </button>
      )}

      {confirmCancel && (
        <div className="pt-stack">
          <AlertBanner variant="danger" title="Konfirmasi Pembatalan">
            Yakin membatalkan antrean {ticket.queueNumber} ({ticket.poliName})?
          </AlertBanner>
          <button type="button" className="btn-pt-danger" onClick={handleConfirmCancel}>
            <span>Ya, Batalkan Jadwal</span>
          </button>
          <button
            type="button"
            className="btn-pt-secondary"
            onClick={() => setConfirmCancel(false)}
          >
            <span>Tidak, Simpan Jadwal</span>
          </button>
        </div>
      )}
    </div>
  );
};
