import React, { useState } from 'react';
import {
  CheckSquare,
  Delete,
  KeyRound,
  ShieldCheck,
  Square,
  UserCheck,
  Users,
} from 'lucide-react';
import { useClinicStore } from '../../store/ClinicStoreContext';
import { AlertBanner } from '../AlertBanner';

interface PatientLoginL0Props {
  onSuccess: () => void;
  onOpenHelp: () => void;
}

export const PatientLoginL0: React.FC<PatientLoginL0Props> = ({ onSuccess, onOpenHelp }) => {
  const { state, loginWithPin, loginPatientQuick } = useClinicStore();
  const [pin, setPin] = useState('');
  const [asCaregiver, setAsCaregiver] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDigit = (digit: string) => {
    setErrorMsg(null);
    if (pin.length < 4) {
      setPin((prev) => prev + digit);
    }
  };

  const handleBackspace = () => {
    setErrorMsg(null);
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setErrorMsg(null);
    setPin('');
  };

  const handleSubmit = () => {
    if (!consentChecked) {
      setErrorMsg('Mohon centang persetujuan penggunaan data antrean terlebih dahulu.');
      return;
    }
    if (pin.length < 4) {
      setErrorMsg('Mohon masukkan 4 angka PIN Anda.');
      return;
    }
    const res = loginWithPin(pin, consentChecked, asCaregiver);
    if (!res.ok) {
      setErrorMsg(res.message);
      return;
    }
    onSuccess();
  };

  const handleQuickDemo = (patientId: string, caregiver: boolean) => {
    if (!consentChecked) {
      setErrorMsg('Centang dulu kotak persetujuan data sebelum masuk.');
      return;
    }
    loginPatientQuick(patientId, caregiver);
    onSuccess();
  };

  return (
    <div className="pt-stack">
      <div className="stack-xs">
        <h1 className="pt-title">Masuk Layanan Klinik</h1>
        <p className="pt-body">
          Pilih peran, setujui penggunaan data antrean, lalu masukkan 4 angka PIN dari loket.
        </p>
      </div>

      {/* 1. Pilihan Peran */}
      <fieldset className="pt-fieldset">
        <legend className="pt-body pt-body--strong" style={{ marginBottom: 10 }}>
          1. Siapa yang menggunakan HP ini?
        </legend>
        <div className="pt-grid-2">
          <button
            type="button"
            className="pt-select-card pt-role-card"
            aria-pressed={!asCaregiver}
            onClick={() => setAsCaregiver(false)}
          >
            <UserCheck
              size={24}
              aria-hidden="true"
              className={!asCaregiver ? 'text-accent-primary' : 'text-secondary-color'}
            />
            <span className="pt-caption pt-body--strong">Saya Pasien</span>
          </button>
          <button
            type="button"
            className="pt-select-card pt-role-card"
            aria-pressed={asCaregiver}
            onClick={() => setAsCaregiver(true)}
          >
            <Users
              size={24}
              aria-hidden="true"
              className={asCaregiver ? 'text-accent-primary' : 'text-secondary-color'}
            />
            <span className="pt-caption pt-body--strong">Pendamping</span>
          </button>
        </div>
      </fieldset>

      {/* 2. Persetujuan Privasi Data Bahasa Sederhana (UU PDP) */}
      <div className="pt-surface">
        <p className="pt-body pt-body--strong row-inline">
          <ShieldCheck size={20} className="text-accent-primary" aria-hidden="true" />
          <span>2. Persetujuan Data Antrean</span>
        </p>
        <ul className="pt-list-plain">
          <li className="pt-caption">Nama, NIK, dan jadwal hanya dipakai untuk antrean klinik.</li>
          <li className="pt-caption">NIK disamarkan otomatis saat tiket dikirim ke keluarga.</li>
          <li className="pt-caption">Anda dapat meminta bantuan atau penghapusan data di loket.</li>
        </ul>
        <button
          type="button"
          role="checkbox"
          aria-checked={consentChecked}
          onClick={() => {
            setConsentChecked((v) => !v);
            setErrorMsg(null);
          }}
          className={`pt-select-card pt-consent-btn${consentChecked ? ' pt-consent-btn--checked' : ''}`}
        >
          {consentChecked ? (
            <CheckSquare size={24} aria-hidden="true" style={{ flexShrink: 0 }} />
          ) : (
            <Square size={24} aria-hidden="true" style={{ flexShrink: 0 }} />
          )}
          <span className="pt-caption" style={{ fontWeight: 700, color: 'inherit' }}>
            Saya setuju data dipakai untuk antrean klinik
          </span>
        </button>
      </div>

      {/* 3. Input PIN Numerik Besar (AR-06 & AR-02 16px spacing) */}
      <div className="pt-surface">
        <p className="pt-body pt-body--strong row-inline">
          <KeyRound size={20} className="text-accent-primary" aria-hidden="true" />
          <span>3. Masukkan 4 Angka PIN Loket</span>
        </p>

        <div className="pin-dots" aria-label={`PIN terisi ${pin.length} dari 4 angka`}>
          {[0, 1, 2, 3].map((slot) => {
            const char = pin[slot];
            return (
              <div key={slot} className={`pin-slot ${char ? 'pin-slot--filled' : ''}`}>
                {char ? char : '•'}
              </div>
            );
          })}
        </div>

        <div className="pin-keypad" role="group" aria-label="Papan angka PIN besar">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              type="button"
              className="pin-key-btn"
              onClick={() => handleDigit(digit)}
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            className="pin-key-btn pin-key-btn--text"
            onClick={handleClear}
            aria-label="Hapus semua angka PIN"
          >
            Ulangi
          </button>
          <button type="button" className="pin-key-btn" onClick={() => handleDigit('0')}>
            0
          </button>
          <button
            type="button"
            className="pin-key-btn pin-key-btn--text"
            onClick={handleBackspace}
            aria-label="Hapus satu angka terakhir"
          >
            <Delete size={20} aria-hidden="true" />
          </button>
        </div>

        {errorMsg && (
          <AlertBanner variant="danger" title="Perlu Dilengkapi">
            {errorMsg}
          </AlertBanner>
        )}

        <button type="button" className="btn-pt-primary" onClick={handleSubmit}>
          <span>Masuk ke Beranda</span>
        </button>
      </div>

      {/* Pilihan Akun Uji Terdaftar */}
      <div className="pt-surface">
        <p className="pt-caption pt-body--strong">Akun terdaftar (pintasan uji coba):</p>
        <div className="pt-stack">
          {state.patients.slice(0, 2).map((p) => (
            <button
              key={p.id}
              type="button"
              className="btn-pt-secondary"
              style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}
              onClick={() => {
                setPin(p.pin);
                handleQuickDemo(p.id, p.id === 'pat-siti' ? true : asCaregiver);
              }}
            >
              <span>
                {p.name} (PIN <code className="mono-code">{p.pin}</code>)
              </span>
              <span className="text-accent-primary">Masuk →</span>
            </button>
          ))}
          <button type="button" className="btn-pt-secondary" onClick={onOpenHelp}>
            <span>Kunjungan pertama? Minta bantuan loket</span>
          </button>
        </div>
      </div>
    </div>
  );
};
