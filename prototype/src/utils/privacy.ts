import type { PoliInfo, QueueTicket, SessionId } from '../types/clinic';

/**
 * Menyamarkan 16 digit NIK sesuai prinsip minimasi data UU PDP No. 27/2022 (SPR-02).
 * Contoh: "3273010405600004" -> "3273********0004"
 */
export function maskNik(nik: string): string {
  const digits = nik.replace(/\D/g, '');
  if (digits.length < 8) {
    return '****';
  }
  const head = digits.slice(0, 4);
  const tail = digits.slice(-4);
  return `${head}********${tail}`;
}

/**
 * Menghitung usia pasien dalam tahun dari tanggal lahir YYYY-MM-DD.
 */
export function calculateAge(dobISO: string, referenceISO = '2026-12-07'): number {
  const birth = new Date(`${dobISO}T00:00:00`);
  const ref = new Date(`${referenceISO}T00:00:00`);
  if (Number.isNaN(birth.getTime()) || Number.isNaN(ref.getTime())) {
    return 65;
  }
  let age = ref.getFullYear() - birth.getFullYear();
  const monthDiff = ref.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && ref.getDate() < birth.getDate())) {
    age -= 1;
  }
  return Math.max(0, age);
}

const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function addDaysISO(baseISO: string, offsetDays: number): string {
  const date = new Date(`${baseISO}T00:00:00`);
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDateIndo(dateISO: string, referenceTodayISO?: string): string {
  const date = new Date(`${dateISO}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return dateISO;
  }
  const dayName = HARI_ID[date.getDay()];
  const dayNum = date.getDate();
  const monthName = BULAN_PENDEK[date.getMonth()];
  const year = date.getFullYear();
  const base = `${dayName}, ${dayNum} ${monthName} ${year}`;

  if (!referenceTodayISO) return base;
  if (dateISO === referenceTodayISO) return `Hari Ini • ${dayName}, ${dayNum} ${monthName}`;
  if (dateISO === addDaysISO(referenceTodayISO, 1)) return `Besok • ${dayName}, ${dayNum} ${monthName}`;
  return base;
}

export function formatShortDateChip(dateISO: string): string {
  const date = new Date(`${dateISO}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateISO;
  const dayShort = HARI_ID[date.getDay()].slice(0, 3);
  return `${dayShort}, ${date.getDate()} ${BULAN_PENDEK[date.getMonth()]}`;
}

export function getSessionLabel(sessionId: SessionId): string {
  return sessionId === 'pagi' ? 'Sesi Pagi (08.00 - 11.00)' : 'Sesi Siang (13.00 - 15.00)';
}

/**
 * Menyusun ringkasan pesan berbagi keluarga/WhatsApp yang aman privasi (SPR-02):
 * DILARANG memuat NIK 16 digit utuh maupun diagnosis medis.
 */
export function buildSafeShareText(ticket: QueueTicket, poli?: PoliInfo): string {
  const poliLabel = poli?.name ?? ticket.poliName;
  const room = poli?.roomName ?? 'Loket Prioritas Lansia';
  return [
    'TIKET ANTREAN KLINIK SEHAT LANSIA',
    `Nomor Antrean : ${ticket.queueNumber}`,
    `Nama Pasien   : ${ticket.patientName}`,
    `Poliklinik    : ${poliLabel} (${room})`,
    `Jadwal        : ${formatDateIndo(ticket.dateISO)}`,
    `Waktu Sesi    : ${ticket.sessionLabel}`,
    `Kode Tiket    : ${ticket.bookingCode}`,
    `Identitas     : NIK ${ticket.nikMasked} (disamarkan demi privasi)`,
    '',
    'Yang perlu dibawa: KTP asli & Kartu BPJS (bila ada), tunjukkan tiket ini ke petugas loket.',
  ].join('\n');
}
