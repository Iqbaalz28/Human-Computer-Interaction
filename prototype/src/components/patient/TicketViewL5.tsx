import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BellRing,
  CheckCircle2,
  ClipboardList,
  Download,
  MessageSquareShare,
  RefreshCw,
  Trash2,
  WifiOff,
} from 'lucide-react';
import { POLI_LIST } from '../../data/seedData';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type { DemoUiState, QueueTicket } from '../../types/clinic';
import { formatDateIndo } from '../../utils/privacy';
import { downloadTicketAsPng } from '../../utils/ticketCanvas';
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
      <div aria-busy="true" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="skeleton-block" style={{ height: 48, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 340, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 140, width: '100%' }} />
      </div>
    );
  }

  if (demoUiState === 'error' && !offlineMode) {
    return (
      <div className="pt-surface" role="alert" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
        <h1 className="pt-subtitle" style={{ color: '#7F1D1D', display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={22} aria-hidden="true" />
          <span>Gagal Memperbarui Status Antrean</span>
        </h1>
        <p className="pt-body" style={{ color: '#7F1D1D' }}>
          Koneksi terputus saat mengambil pembaruan antrean. Anda dapat memuat ulang atau melihat tiket tersimpan secara offline.
        </p>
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
      <div className="pt-surface">
        <button type="button" className="btn-pt-back" onClick={onBackHome} style={{ alignSelf: 'flex-start' }}>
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="wizard-topbar">
        <button type="button" className="btn-pt-back" onClick={onBackHome}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Beranda</span>
        </button>
        <span className="pt-caption" style={{ fontWeight: 700, color: '#0B3D91' }}>
          Loket Prioritas Lansia
        </span>
      </div>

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

      {ticket.status === 'dipanggil' && (
        <div
          role="alert"
          className="pt-surface"
          style={{ backgroundColor: '#991B1B', borderColor: '#7F1D1D', color: '#FFFFFF' }}
        >
          <p className="pt-subtitle" style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 10 }}>
            <BellRing size={24} aria-hidden="true" />
            <span>Giliran Anda Dipanggil</span>
          </p>
          <p className="pt-body" style={{ color: '#FFFFFF' }}>
            Silakan menuju <strong>{poli?.roomName ?? ticket.poliName}</strong>.
          </p>
        </div>
      )}

      {/* Momen Utama: Kartu Tiket Digital Klinik Bergaya Struk Resmi */}
      <section aria-label="Kartu tiket antrean digital" className="pt-ticket-card">
        <div
          style={{
            backgroundColor: '#0B3D91',
            color: '#FFFFFF',
            padding: '12px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 700 }}>Tiket Antrean Klinik</span>
          <StatusBadge
            variant={
              ticket.status === 'dipanggil'
                ? 'danger-solid'
                : ticket.status === 'checkin' || ticket.status === 'selesai'
                  ? 'success'
                  : 'warning'
            }
            icon={ticket.status === 'dipanggil' ? 'bell' : ticket.status === 'terdaftar' ? 'clock' : 'check'}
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

        <div style={{ padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', textAlign: 'center' }}>
          <div>
            <h1 className="pt-caption" style={{ fontWeight: 700 }}>
              Nomor antrean Anda
            </h1>
            <div className="queue-number-hero" style={{ marginTop: 4 }}>
              {ticket.queueNumber}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <p className="pt-body pt-body--strong">{ticket.poliName}</p>
            <p className="pt-caption">{formatDateIndo(ticket.dateISO, state.referenceTodayISO)}</p>
            <p className="pt-caption">{ticket.sessionLabel}</p>
            <p className="pt-caption" style={{ fontWeight: 700, color: '#111827', marginTop: 4 }}>
              {ticket.patientName} ({ticket.patientAge} thn) · NIK <code>{ticket.nikMasked}</code>
            </p>
          </div>

          <div className="pt-ticket-perforation" style={{ width: '100%', paddingTop: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <QrCodeSvg value={qrPayload} size={176} label={`Kode QR tiket ${ticket.bookingCode}`} />
            <p className="pt-caption" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#111827' }}>
              Kode: {ticket.bookingCode}
            </p>
          </div>

          <div
            style={{
              width: '100%',
              backgroundColor: '#F8FAFC',
              borderRadius: '10px',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              textAlign: 'left',
            }}
            aria-live="polite"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
              <span className="pt-caption">Sedang dilayani sekarang:</span>
              <strong className="pt-caption" style={{ fontFamily: 'var(--font-mono)', color: '#0B3D91' }}>
                {progress.currentlyServingNumber}
              </strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
              <span className="pt-caption">Sisa antrean di depan:</span>
              <strong className="pt-caption" style={{ color: '#111827' }}>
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
      <section aria-label="Yang perlu dibawa dan dilakukan" className="pt-surface" style={{ backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }}>
        <h2 className="pt-body pt-body--strong" style={{ color: '#0B3D91', display: 'flex', alignItems: 'center', gap: 8 }}>
          <ClipboardList size={20} aria-hidden="true" />
          <span>Yang perlu dibawa dan dilakukan</span>
        </h2>
        <ol style={{ margin: 0, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <li className="pt-caption" style={{ color: '#111827' }}>
            Bawa <strong>KTP asli</strong> dan <strong>Kartu BPJS</strong> (bila ada).
          </li>
          <li className="pt-caption" style={{ color: '#111827' }}>
            Tunjukkan layar kode QR ini kepada petugas di Loket 1.
          </li>
          <li className="pt-caption" style={{ color: '#111827' }}>
            Tunggu panggilan nomor <strong>{ticket.queueNumber}</strong> di ruang tunggu.
          </li>
        </ol>
      </section>

      <button type="button" className="btn-pt-primary" onClick={handleSavePng}>
        <Download size={20} aria-hidden="true" />
        <span>Simpan Tiket ke Galeri HP</span>
      </button>

      {savedFeedback && (
        <div role="status" className="pt-surface" style={{ backgroundColor: '#DCFCE7', borderColor: '#166534', padding: '10px 14px' }}>
          <p className="pt-caption" style={{ color: '#14532D', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>Gambar tiket berhasil diunduh.</span>
          </p>
        </div>
      )}

      <button type="button" className="btn-pt-secondary" onClick={() => onShareTicket(ticket)}>
        <MessageSquareShare size={20} aria-hidden="true" />
        <span>Kirim ke Keluarga (Aman Privasi)</span>
      </button>

      {ticket.status === 'terdaftar' && !offlineMode && !confirmCancel && (
        <button
          type="button"
          className="btn-pt-secondary"
          style={{ borderColor: '#991B1B', color: '#7F1D1D' }}
          onClick={() => setConfirmCancel(true)}
        >
          <Trash2 size={18} aria-hidden="true" />
          <span>Batalkan Jadwal Ini</span>
        </button>
      )}

      {confirmCancel && (
        <div className="pt-surface" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
          <p className="pt-body pt-body--strong" style={{ color: '#7F1D1D' }}>
            Yakin membatalkan antrean {ticket.queueNumber} ({ticket.poliName})?
          </p>
          <button type="button" className="btn-pt-danger" onClick={handleConfirmCancel}>
            <span>Ya, Batalkan Jadwal</span>
          </button>
          <button type="button" className="btn-pt-secondary" onClick={() => setConfirmCancel(false)}>
            <span>Tidak, Simpan Jadwal</span>
          </button>
        </div>
      )}
    </div>
  );
};
