import React, { useEffect, useRef, useState } from 'react';
import { PhoneCall, Volume2, X } from 'lucide-react';
import type { PatientScreen } from '../types/clinic';
import { restoreFocusOnDialogClose, speakIndonesian } from '../utils/accessibility';
import { AlertBanner } from './AlertBanner';

interface HelpModalProps {
  open: boolean;
  currentScreen: PatientScreen;
  onClose: () => void;
}

const STEP_HELP_COPY: Record<PatientScreen, { title: string; steps: string[] }> = {
  L0: {
    title: 'Cara Masuk ke Aplikasi',
    steps: [
      'Ketuk 4 angka PIN Anda pada kotak angka besar (atau minta pendamping membantu).',
      'Centang kotak persetujuan penggunaan data antrean klinik.',
      'Jika belum pernah mendaftar atau lupa PIN, ketuk tombol Hubungi Loket atau datangi Loket 1 sambil membawa KTP.',
    ],
  },
  L1: {
    title: 'Panduan Beranda Pasien',
    steps: [
      'Ketuk tombol "Daftar Periksa Baru" jika ingin memesan antrean poliklinik.',
      'Jika sudah punya tiket hari ini, ketuk "Buka Tiket & Kode QR" untuk melihat nomor antrean dan kode QR.',
      'Gunakan tombol A / A+ di bagian atas untuk memperbesar huruf layar.',
    ],
  },
  L2: {
    title: 'Cara Memilih Poliklinik (Langkah 1 dari 3)',
    steps: [
      'Ketuk satu kotak poliklinik sesuai tujuan berobat Anda (misalnya Poli Lansia atau Poli Umum).',
      'Setelah kotak bertanda dipilih dan centang, ketuk tombol "Lanjut Pilih Jadwal" di bagian bawah.',
      'Jika ragu harus ke poli mana, hubungi petugas loket melalui tombol telepon di bawah.',
    ],
  },
  L3: {
    title: 'Cara Memilih Hari & Sesi (Langkah 2 dari 3)',
    steps: [
      'Pilih hari kunjungan: Hari Ini, Besok, atau Pilih tanggal lain.',
      'Pilih Sesi Pagi (08.00 - 11.00) atau Sesi Siang (13.00 - 15.00) yang bertanda "Masih tersedia".',
      'Ketuk tombol "Lanjut ke Ringkasan" untuk memeriksa ulang pesanan Anda.',
    ],
  },
  L4: {
    title: 'Cara Konfirmasi Jadwal (Langkah 3 dari 3)',
    steps: [
      'Periksa nama pasien, poliklinik, hari, dan sesi pada kotak ringkasan.',
      'Jika semua sudah benar, ketuk tombol "Ya, Pesan Jadwal Sekarang".',
      'Jika ada yang keliru, ketuk "Ubah Pilihan Jadwal" untuk mengganti pilihan.',
    ],
  },
  L5: {
    title: 'Cara Menggunakan Tiket Antrean di Klinik',
    steps: [
      'Bawa KTP asli dan Kartu BPJS (bila ada) saat berangkat ke klinik.',
      'Setibanya di klinik, tunjukkan layar kode QR ini kepada petugas di Loket 1.',
      'Tiket tetap tersimpan di HP Anda dan bisa dibuka meskipun sinyal internet lemah.',
    ],
  },
};

export const HelpModal: React.FC<HelpModalProps> = ({ open, currentScreen, onClose }) => {
  const [confirmingCall, setConfirmingCall] = useState(false);
  const [callSimulated, setCallSimulated] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    restoreFocusOnDialogClose(open, openerRef, dialogRef);
    if (!open) {
      setConfirmingCall(false);
      setCallSimulated(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const content = STEP_HELP_COPY[currentScreen];

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog modal-dialog--patient"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="help-modal-title" className="pt-subtitle">
            {content.title}
          </h2>
          <button
            type="button"
            className="tool-pill-btn"
            onClick={onClose}
            aria-label="Tutup jendela bantuan"
          >
            <X size={20} aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        <button
          type="button"
          className="btn-pt-secondary"
          onClick={() => speakIndonesian(`${content.title}. ${content.steps.join(' ')}`)}
        >
          <Volume2 size={20} aria-hidden="true" />
          <span>Bacakan Panduan Ini</span>
        </button>

        <ol className="pt-guide-list" style={{ paddingLeft: 24 }}>
          {content.steps.map((step, idx) => (
            <li key={idx} className="pt-body text-primary-color">
              {step}
            </li>
          ))}
        </ol>

        <div
          className="pt-stack"
          style={{ borderTop: '1px solid var(--color-hairline)', paddingTop: 16 }}
        >
          {!confirmingCall && !callSimulated && (
            <button
              type="button"
              className="btn-pt-primary"
              onClick={() => setConfirmingCall(true)}
            >
              <PhoneCall size={20} aria-hidden="true" />
              <span>Telepon Petugas Loket Klinik</span>
            </button>
          )}

          {confirmingCall && !callSimulated && (
            <div className="pt-stack">
              <AlertBanner variant="info" title="Konfirmasi Panggilan Loket">
                Hubungi Loket Klinik Sehat Lansia di nomor <strong>(022) 201-4500</strong>?
              </AlertBanner>
              <button
                type="button"
                className="btn-pt-primary"
                onClick={() => setCallSimulated(true)}
              >
                <PhoneCall size={20} aria-hidden="true" />
                <span>Ya, Hubungi Sekarang</span>
              </button>
              <button
                type="button"
                className="btn-pt-secondary"
                onClick={() => setConfirmingCall(false)}
              >
                <span>Batal</span>
              </button>
            </div>
          )}

          {callSimulated && (
            <div className="pt-stack">
              <AlertBanner
                variant="success"
                title="Menghubungkan ke Petugas Loket (022) 201-4500..."
              >
                Pada perangkat ponsel, tombol ini membuka panggilan telepon langsung ke nomor resmi
                loket klinik.
              </AlertBanner>
              <a
                href="tel:0222014500"
                className="btn-pt-secondary"
                style={{ textDecoration: 'none' }}
              >
                <PhoneCall size={18} aria-hidden="true" />
                <span>Buka Panggilan Perangkat</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
