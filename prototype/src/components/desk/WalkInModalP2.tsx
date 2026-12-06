import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Printer,
  SearchCheck,
  ShieldCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { POLI_LIST } from '../../data/seedData';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type { GuarantorType, PoliId, QueueTicket, SessionId } from '../../types/clinic';
import { restoreFocusOnDialogClose } from '../../utils/accessibility';
import { calculateAge } from '../../utils/privacy';
import { StatusBadge } from '../StatusBadge';

interface WalkInModalP2Props {
  open: boolean;
  onClose: () => void;
  onRegistered: (message: string) => void;
}

export const WalkInModalP2: React.FC<WalkInModalP2Props> = ({ open, onClose, onRegistered }) => {
  const { state, findPatientByNik, registerWalkIn } = useClinicStore();

  const [nik, setNik] = useState('');
  const [name, setName] = useState('');
  const [dob, setDob] = useState('1958-04-12');
  const [guarantor, setGuarantor] = useState<GuarantorType>('BPJS Kesehatan');
  const [familyContact, setFamilyContact] = useState('');
  const [poliId, setPoliId] = useState<PoliId>('poli-lansia');
  const [sessionId, setSessionId] = useState<SessionId>('pagi');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [issuePortalPin, setIssuePortalPin] = useState(true);

  const [dupNotice, setDupNotice] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [issuedResult, setIssuedResult] = useState<{ ticket: QueueTicket; issuedPin?: string } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    restoreFocusOnDialogClose(open, openerRef, dialogRef);
    if (!open) {
      setNik('');
      setName('');
      setDob('1958-04-12');
      setGuarantor('BPJS Kesehatan');
      setFamilyContact('');
      setPoliId('poli-lansia');
      setSessionId('pagi');
      setConsentAccepted(false);
      setIssuePortalPin(true);
      setDupNotice(null);
      setErrorText(null);
      setIssuedResult(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const computedAge = dob ? calculateAge(dob, state.referenceTodayISO) : 0;

  const handleCheckDuplicate = () => {
    setErrorText(null);
    const clean = nik.replace(/\D/g, '');
    if (clean.length !== 16) {
      setDupNotice(null);
      setErrorText('Masukkan 16 digit NIK terlebih dahulu untuk mengecek data pasien.');
      return;
    }
    const existing = findPatientByNik(clean);
    if (existing) {
      setName(existing.name);
      setDob(existing.dob);
      setGuarantor(existing.guarantor);
      setFamilyContact(existing.familyContact);
      setDupNotice(
        `Pasien lama ditemukan (${existing.name}). Profil diisi otomatis untuk mencegah data ganda.`
      );
    } else {
      setDupNotice('NIK belum terdaftar. Silakan lengkapi data pasien baru.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText(null);
    const res = registerWalkIn({
      nik,
      name,
      dob,
      guarantor,
      familyContact,
      poliId,
      dateISO: state.referenceTodayISO,
      sessionId,
      consentAccepted,
      issuePortalPin,
    });
    if (!res.ok || !res.data) {
      setErrorText(res.message);
      return;
    }
    setIssuedResult(res.data);
    onRegistered(res.message);
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="walkin-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="walkin-modal-title" style={{ margin: 0, fontSize: 19, fontWeight: 700, color: '#111827' }}>
              Daftarkan Pasien Baru / Walk-in
            </h2>
            <p style={{ margin: '3px 0 0', fontSize: 13, color: '#334155' }}>
              Pendaftaran langsung di loket untuk pasien tanpa ponsel atau kunjungan pertama
            </p>
          </div>
          <button type="button" className="desk-btn" onClick={onClose} aria-label="Tutup form pendaftaran">
            <X size={16} aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        {issuedResult ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="pt-surface" style={{ backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }}>
              <p style={{ margin: 0, fontWeight: 700, color: '#14532D', display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <span>Nomor Antrean Walk-in Diterbitkan</span>
              </p>
              <div className="queue-number-hero" style={{ fontSize: 36, marginTop: 4 }}>
                {issuedResult.ticket.queueNumber}
              </div>
              <p style={{ margin: 0, fontSize: 14, color: '#14532D' }}>
                <strong>{issuedResult.ticket.patientName}</strong> ({issuedResult.ticket.patientAge} thn) ·{' '}
                {issuedResult.ticket.poliName} · {issuedResult.ticket.sessionLabel}
              </p>
              <p style={{ margin: 0, fontSize: 13, color: '#14532D' }}>
                Kode Tiket: <code>{issuedResult.ticket.bookingCode}</code> · Status: <strong>Sudah Check-in</strong>
              </p>
              {issuedResult.issuedPin && (
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #86EFAC',
                    borderRadius: 8,
                    padding: '10px 12px',
                    color: '#111827',
                    fontSize: 14,
                  }}
                >
                  <strong>PIN Aktivasi Pasien:</strong>{' '}
                  <code style={{ fontSize: 17, fontWeight: 700 }}>{issuedResult.issuedPin}</code> (berikan kepada pasien atau keluarga untuk kunjungan berikutnya).
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <button type="button" className="desk-btn" onClick={() => window.print()}>
                <Printer size={16} aria-hidden="true" />
                <span>Cetak Nomor</span>
              </button>
              <button type="button" className="desk-btn desk-btn--primary" onClick={onClose}>
                <span>Selesai</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label htmlFor="walkin-nik" style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                NIK (16 Digit) *
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  id="walkin-nik"
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  className="desk-input"
                  placeholder="3273010405580012"
                  value={nik}
                  onChange={(e) => setNik(e.target.value.replace(/\D/g, ''))}
                  required
                />
                <button
                  type="button"
                  className="desk-btn"
                  onClick={handleCheckDuplicate}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  <SearchCheck size={16} aria-hidden="true" />
                  <span>Cek NIK</span>
                </button>
              </div>
              {dupNotice && (
                <p style={{ margin: '6px 0 0', fontSize: 13, fontWeight: 700, color: '#0B3D91' }}>
                  {dupNotice}
                </p>
              )}
            </div>

            <div className="desk-form-grid-2">
              <div>
                <label htmlFor="walkin-name" style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  Nama Lengkap *
                </label>
                <input
                  id="walkin-name"
                  type="text"
                  className="desk-input"
                  placeholder="Nama sesuai KTP"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor="walkin-dob" style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  Tanggal Lahir * ({computedAge} thn)
                </label>
                <input
                  id="walkin-dob"
                  type="date"
                  className="desk-input"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                />
                {computedAge >= 60 && (
                  <div style={{ marginTop: 6 }}>
                    <StatusBadge variant="info" icon="check" label="Prioritas Lansia 60+" />
                  </div>
                )}
              </div>
            </div>

            <div className="desk-form-grid-2">
              <div>
                <label htmlFor="walkin-guarantor" style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  Penjamin *
                </label>
                <select
                  id="walkin-guarantor"
                  className="desk-select"
                  value={guarantor}
                  onChange={(e) => setGuarantor(e.target.value as GuarantorType)}
                >
                  <option value="BPJS Kesehatan">BPJS Kesehatan</option>
                  <option value="Umum / Mandiri">Umum / Mandiri</option>
                </select>
              </div>
              <div>
                <label htmlFor="walkin-contact" style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  Kontak Keluarga / HP
                </label>
                <input
                  id="walkin-contact"
                  type="tel"
                  className="desk-input"
                  placeholder="0812-xxxx-xxxx"
                  value={familyContact}
                  onChange={(e) => setFamilyContact(e.target.value)}
                />
              </div>
            </div>

            <div className="desk-form-grid-2">
              <div>
                <label htmlFor="walkin-poli" style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  Poliklinik Tujuan *
                </label>
                <select
                  id="walkin-poli"
                  className="desk-select"
                  value={poliId}
                  onChange={(e) => setPoliId(e.target.value as PoliId)}
                >
                  {POLI_LIST.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="walkin-session" style={{ display: 'block', fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
                  Sesi Layanan *
                </label>
                <select
                  id="walkin-session"
                  className="desk-select"
                  value={sessionId}
                  onChange={(e) => setSessionId(e.target.value as SessionId)}
                >
                  <option value="pagi">Sesi Pagi (08.00 - 11.00)</option>
                  <option value="siang">Sesi Siang (13.00 - 15.00)</option>
                </select>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={issuePortalPin}
                onChange={(e) => setIssuePortalPin(e.target.checked)}
                style={{ width: 20, height: 20 }}
              />
              <span>Terbitkan PIN 4-digit untuk pendaftaran mandiri kunjungan berikutnya</span>
            </label>

            <label
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #93C5FD',
                backgroundColor: '#EFF6FF',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                style={{ width: 20, height: 20, marginTop: 2, flexShrink: 0 }}
              />
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <ShieldCheck size={16} color="#0B3D91" aria-hidden="true" />
                <span>Pasien menyetujui ringkasan privasi penggunaan data antrean klinik *</span>
              </span>
            </label>

            {errorText && (
              <div
                role="alert"
                style={{
                  backgroundColor: '#FEE2E2',
                  border: '1px solid #991B1B',
                  borderRadius: 8,
                  padding: '10px 12px',
                  color: '#7F1D1D',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <AlertCircle size={16} aria-hidden="true" />
                <span>{errorText}</span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
              <button type="button" className="desk-btn" onClick={onClose}>
                Batal
              </button>
              <button type="submit" className="desk-btn desk-btn--primary">
                <UserPlus size={16} aria-hidden="true" />
                <span>Terbitkan Nomor Antrean</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
