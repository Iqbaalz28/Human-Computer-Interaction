import React, { useState } from 'react';
import {
  AlertCircle,
  CheckSquare,
  Delete,
  KeyRound,
  ShieldCheck,
  Square,
  UserCheck,
  Users,
} from 'lucide-react';
import { useClinicStore } from '../../store/ClinicStoreContext';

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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h1 className="pt-title">Masuk Layanan Klinik</h1>
        <p className="pt-body" style={{ marginTop: 4 }}>
          Pilih peran, setujui penggunaan data antrean, lalu masukkan 4 angka PIN dari loket.
        </p>
      </div>

      {/* Pilihan Peran */}
      <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
        <legend className="pt-body pt-body--strong" style={{ marginBottom: 8 }}>
          1. Siapa yang menggunakan HP ini?
        </legend>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <button
            type="button"
            className="pt-select-card"
            aria-pressed={!asCaregiver}
            onClick={() => setAsCaregiver(false)}
            style={{ justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: 12 }}
          >
            <UserCheck size={24} aria-hidden="true" color={!asCaregiver ? '#0B3D91' : '#334155'} />
            <span className="pt-caption" style={{ fontWeight: 700, color: '#111827' }}>
              Saya Pasien
            </span>
          </button>
          <button
            type="button"
            className="pt-select-card"
            aria-pressed={asCaregiver}
            onClick={() => setAsCaregiver(true)}
            style={{ justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: 12 }}
          >
            <Users size={24} aria-hidden="true" color={asCaregiver ? '#0B3D91' : '#334155'} />
            <span className="pt-caption" style={{ fontWeight: 700, color: '#111827' }}>
              Pendamping
            </span>
          </button>
        </div>
      </fieldset>

      {/* Persetujuan Privasi Data Bahasa Sederhana */}
      <div className="pt-surface">
        <p className="pt-body pt-body--strong" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={20} color="#0B3D91" aria-hidden="true" />
          <span>2. Persetujuan Data Antrean</span>
        </p>
        <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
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
          className="pt-select-card"
          style={{
            minHeight: '54px',
            backgroundColor: consentChecked ? '#DCFCE7' : '#F8FAFC',
            borderColor: consentChecked ? '#166534' : '#64748B',
            justifyContent: 'flex-start',
          }}
        >
          {consentChecked ? (
            <CheckSquare size={24} color="#14532D" aria-hidden="true" style={{ flexShrink: 0 }} />
          ) : (
            <Square size={24} color="#111827" aria-hidden="true" style={{ flexShrink: 0 }} />
          )}
          <span className="pt-caption" style={{ fontWeight: 700, color: consentChecked ? '#14532D' : '#111827' }}>
            Saya setuju data dipakai untuk antrean klinik
          </span>
        </button>
      </div>

      {/* Input PIN Numerik Besar */}
      <div className="pt-surface">
        <p className="pt-body pt-body--strong" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <KeyRound size={20} color="#0B3D91" aria-hidden="true" />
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
          <div
            role="alert"
            className="pt-surface"
            style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B', padding: '10px 12px' }}
          >
            <p className="pt-caption" style={{ color: '#7F1D1D', fontWeight: 700, display: 'flex', gap: 8, alignItems: 'center' }}>
              <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </p>
          </div>
        )}

        <button type="button" className="btn-pt-primary" onClick={handleSubmit}>
          <span>Masuk ke Beranda</span>
        </button>
      </div>

      {/* Pilihan Akun Uji Terdaftar */}
      <div className="pt-surface" style={{ backgroundColor: '#FFFFFF' }}>
        <p className="pt-caption" style={{ fontWeight: 700, color: '#111827' }}>
          Akun terdaftar (pintasan uji coba):
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {state.patients.slice(0, 2).map((p) => (
            <button
              key={p.id}
              type="button"
              className="btn-pt-secondary"
              style={{ justifyContent: 'space-between', padding: '10px 14px', flexWrap: 'wrap' }}
              onClick={() => {
                setPin(p.pin);
                handleQuickDemo(p.id, p.id === 'pat-siti' ? true : asCaregiver);
              }}
            >
              <span>
                {p.name} (PIN <code>{p.pin}</code>)
              </span>
              <span style={{ color: '#0B3D91', fontSize: 14 }}>Masuk →</span>
            </button>
          ))}
        </div>
        <button type="button" className="btn-pt-secondary" onClick={onOpenHelp}>
          <span>Kunjungan pertama? Minta bantuan loket</span>
        </button>
      </div>
    </div>
  );
};
