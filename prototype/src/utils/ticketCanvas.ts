import QRCode from 'qrcode';
import type { QueueTicket } from '../types/clinic';
import { formatDateIndo } from './privacy';

/**
 * Menghasilkan gambar PNG tiket beresolusi tinggi dan kontras AAA
 * untuk disimpan ke perangkat pasien ("Simpan ke Galeri HP", FR-05).
 */
export async function downloadTicketAsPng(ticket: QueueTicket, qrPayload: string): Promise<void> {
  const width = 760;
  const height = 1040;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Latar putih murni & tepi tegas
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Header biru klinik tenang (WCAG AAA 8.44:1 dengan putih)
  ctx.fillStyle = '#0047AB';
  ctx.fillRect(0, 0, width, 128);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 30px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('KLINIK SEHAT LANSIA', 40, 56);
  ctx.font = '22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('Tiket Antrean Resmi • Loket Prioritas', 40, 94);

  // Nomor antrean besar
  ctx.fillStyle = '#424A57';
  ctx.font = 'bold 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('NOMOR ANTREAN ANDA', 40, 185);
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 88px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(ticket.queueNumber, 40, 275);

  // Garis pemisah (SC 1.4.11 >= 3:1)
  ctx.strokeStyle = '#6B7280';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, 305);
  ctx.lineTo(width - 40, 305);
  ctx.stroke();

  // Detail pasien & jadwal (NIK disamarkan)
  const rows: Array<[string, string]> = [
    ['Nama Pasien', `${ticket.patientName} (${ticket.patientAge} thn)`],
    ['NIK (Disamarkan)', ticket.nikMasked],
    ['Poliklinik', ticket.poliName],
    ['Hari / Tanggal', formatDateIndo(ticket.dateISO)],
    ['Waktu Sesi', ticket.sessionLabel],
    ['Penjamin', ticket.guarantor],
    ['Kode Tiket', ticket.bookingCode],
  ];

  let y = 355;
  for (const [label, value] of rows) {
    ctx.fillStyle = '#424A57';
    ctx.font = '20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(label, 40, y);
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(value, 260, y);
    y += 44;
  }

  // QR Code kontras tinggi
  const qrCanvas = document.createElement('canvas');
  await QRCode.toCanvas(qrCanvas, qrPayload, {
    width: 240,
    margin: 2,
    color: { dark: '#111827', light: '#FFFFFF' },
  });
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 3;
  ctx.strokeRect(width / 2 - 135, 670, 270, 270);
  ctx.drawImage(qrCanvas, width / 2 - 120, 685, 240, 240);

  // Instruksi 3 poin ringkas
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('Yang Perlu Dibawa: KTP Asli & Kartu BPJS. Tunjukkan layar ini ke Loket.', 40, 990);

  const link = document.createElement('a');
  link.download = `Tiket-Antrean-${ticket.queueNumber}-${ticket.bookingCode}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
