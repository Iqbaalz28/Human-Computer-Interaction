import React, { useEffect, useRef, useState } from 'react';
import {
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
import { AlertBanner } from '../AlertBanner';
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
  const [issuedResult, setIssuedResult] = useState<{
    ticket: QueueTicket;
    issuedPin?: string;
  } | null>(null);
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
            <h2 id="walkin-modal-title" className="desk-header__title">
              Daftarkan Pasien Baru / Walk-in
            </h2>
            <p className="desk-header__sub">
              Pendaftaran langsung di loket untuk pasien tanpa ponsel atau kunjungan pertama
            </p>
          </div>
          <button
            type="button"
            className="desk-btn"
            onClick={onClose}
            aria-label="Tutup form pendaftaran"
          >
            <X size={16} aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        {issuedResult ? (
          <div className="stack-md">
            <AlertBanner variant="success" title="Nomor Antrean Walk-in Diterbitkan">
              <div className="stack-xs" style={{ marginTop: 6 }}>
                <div className="queue-number-hero" style={{ fontSize: 36, color: 'inherit' }}>
                  {issuedResult.ticket.queueNumber}
                </div>
                <p style={{ margin: 0 }}>
                  <strong>{issuedResult.ticket.patientName}</strong> (
                  {issuedResult.ticket.patientAge} thn) · {issuedResult.ticket.poliName} ·{' '}
                  {issuedResult.ticket.sessionLabel}
                </p>
                <p style={{ margin: 0 }}>
                  Kode Tiket:{' '}
                  <code className="mono-code">{issuedResult.ticket.bookingCode}</code> · Status:{' '}
                  <strong>Sudah Check-in</strong>
                </p>
                {issuedResult.issuedPin && (
                  <div className="pt-surface--subtle" style={{ marginTop: 6 }}>
                    <span className="text-primary-color" style={{ fontSize: 14 }}>
                      <strong>PIN Aktivasi Pasien:</strong>{' '}
                      <code className="mono-code" style={{ fontSize: 17, fontWeight: 700 }}>
                        {issuedResult.issuedPin}
                      </code>{' '}
                      (berikan kepada pasien atau keluarga untuk kunjungan berikutnya).
                    </span>
                  </div>
                )}
              </div>
            </AlertBanner>

            <div className="row-actions-desk" style={{ justifyContent: 'flex-end' }}>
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
          <form onSubmit={handleSubmit} className="stack-md">
            <div>
              <label htmlFor="walkin-nik" className="desk-field-label">
                NIK (16 Digit) *
              </label>
              <div className="row-inline" style={{ flexWrap: 'nowrap' }}>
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
                <p
                  className="text-accent-primary"
                  style={{ margin: '6px 0 0', fontSize: 13, fontWeight: 700 }}
                >
                  {dupNotice}
                </p>
              )}
            </div>

            <div className="desk-form-grid-2">
              <div>
                <label htmlFor="walkin-name" className="desk-field-label">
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
                <label htmlFor="walkin-dob" className="desk-field-label">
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
                <label htmlFor="walkin-guarantor" className="desk-field-label">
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
                <label htmlFor="walkin-contact" className="desk-field-label">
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
                <label htmlFor="walkin-poli" className="desk-field-label">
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
                <label htmlFor="walkin-session" className="desk-field-label">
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

            <label
              className="row-inline"
              style={{ fontSize: 13, fontWeight: 700, cursor: 'pointer', flexWrap: 'nowrap' }}
            >
              <input
                type="checkbox"
                checked={issuePortalPin}
                onChange={(e) => setIssuePortalPin(e.target.checked)}
                style={{ width: 20, height: 20, flexShrink: 0 }}
              />
              <span>Terbitkan PIN 4-digit untuk pendaftaran mandiri kunjungan berikutnya</span>
            </label>

            <label
              className="alert-banner alert-banner--info alert-banner--compact"
              style={{ cursor: 'pointer', alignItems: 'center' }}
            >
              <input
                type="checkbox"
                checked={consentAccepted}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                style={{ width: 20, height: 20, flexShrink: 0 }}
              />
              <span className="row-inline" style={{ fontSize: 13, fontWeight: 700 }}>
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Pasien menyetujui ringkasan privasi penggunaan data antrean klinik *</span>
              </span>
            </label>

            {errorText && (
              <AlertBanner variant="danger" compact>
                {errorText}
              </AlertBanner>
            )}

            <div className="row-actions-desk" style={{ justifyContent: 'flex-end', marginTop: 4 }}>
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
