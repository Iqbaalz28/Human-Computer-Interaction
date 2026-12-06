import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Edit3,
  Moon,
  RefreshCw,
  Sun,
} from 'lucide-react';
import { POLI_LIST } from '../../data/seedData';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type { DemoUiState, PoliId, SessionId } from '../../types/clinic';
import { addDaysISO, formatDateIndo, formatShortDateChip, getSessionLabel } from '../../utils/privacy';
import { PoliIcon } from '../PoliIcon';
import { StatusBadge } from '../StatusBadge';

interface BookingWizardL2toL4Props {
  step: 'L2' | 'L3' | 'L4';
  demoUiState: DemoUiState;
  offlineMode: boolean;
  selectedPoliId: PoliId | null;
  selectedDateISO: string;
  selectedSessionId: SessionId | null;
  onSelectPoli: (poliId: PoliId) => void;
  onSelectDate: (dateISO: string) => void;
  onSelectSession: (sessionId: SessionId | null) => void;
  onGoStep: (next: 'L1' | 'L2' | 'L3' | 'L4') => void;
  onBookedSuccess: (ticketId: string) => void;
  onResetDemoUiState: () => void;
}

export const BookingWizardL2toL4: React.FC<BookingWizardL2toL4Props> = ({
  step,
  demoUiState,
  offlineMode,
  selectedPoliId,
  selectedDateISO,
  selectedSessionId,
  onSelectPoli,
  onSelectDate,
  onSelectSession,
  onGoStep,
  onBookedSuccess,
  onResetDemoUiState,
}) => {
  const { state, activePatient, getSessionAvailability, bookReservation } = useClinicStore();

  const [showMoreDates, setShowMoreDates] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmitRef = useRef<number>(0);

  const today = state.referenceTodayISO;
  const tomorrow = addDaysISO(today, 1);
  const extraDates = [addDaysISO(today, 2), addDaysISO(today, 3), addDaysISO(today, 4)];
  const selectedPoli = POLI_LIST.find((p) => p.id === selectedPoliId) ?? null;

  const stepNumber = step === 'L2' ? 1 : step === 'L3' ? 2 : 3;
  const progressPct = step === 'L2' ? 33 : step === 'L3' ? 67 : 100;

  if (demoUiState === 'loading') {
    return (
      <div aria-busy="true" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="skeleton-block" style={{ height: 48, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 80, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 80, width: '100%' }} />
        <div className="skeleton-block" style={{ height: 80, width: '100%' }} />
      </div>
    );
  }

  if (demoUiState === 'error') {
    return (
      <div className="pt-surface" role="alert" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
        <p className="pt-subtitle" style={{ color: '#7F1D1D' }}>
          Gagal Memuat Daftar Jadwal
        </p>
        <p className="pt-body" style={{ color: '#7F1D1D' }}>
          Jaringan sedang tidak stabil. Silakan muat ulang atau hubungi petugas loket.
        </p>
        <button type="button" className="btn-pt-primary" onClick={onResetDemoUiState}>
          <RefreshCw size={20} aria-hidden="true" />
          <span>Muat Ulang</span>
        </button>
      </div>
    );
  }

  const handleBack = () => {
    setStepError(null);
    if (step === 'L2') onGoStep('L1');
    else if (step === 'L3') onGoStep('L2');
    else onGoStep('L3');
  };

  const handleContinueFromL2 = () => {
    if (!selectedPoliId) {
      setStepError('Silakan ketuk salah satu pilihan poliklinik di atas terlebih dahulu.');
      return;
    }
    setStepError(null);
    onGoStep('L3');
  };

  const handleContinueFromL3 = () => {
    if (!selectedSessionId) {
      setStepError('Silakan pilih Sesi Pagi atau Sesi Siang yang masih tersedia.');
      return;
    }
    const avail = getSessionAvailability(selectedPoliId ?? 'poli-lansia', selectedDateISO, selectedSessionId);
    if (avail.remaining <= 0 || avail.emergencyClosed) {
      setStepError('Sesi tersebut tidak tersedia. Silakan pilih sesi lain atau hari Besok.');
      return;
    }
    setStepError(null);
    onGoStep('L4');
  };

  const handleConfirmBooking = () => {
    if (!activePatient || !selectedPoliId || !selectedSessionId) return;
    if (offlineMode) {
      setStepError('Internet sedang mati. Sambungkan internet untuk memesan jadwal baru.');
      return;
    }

    const now = Date.now();
    if (isSubmitting || now - lastSubmitRef.current < 1500) {
      return;
    }
    lastSubmitRef.current = now;
    setIsSubmitting(true);
    setStepError(null);

    const res = bookReservation({
      patientId: activePatient.id,
      poliId: selectedPoliId,
      dateISO: selectedDateISO,
      sessionId: selectedSessionId,
      bookedBy: state.actingAsCaregiver ? 'caregiver' : 'pasien',
    });

    window.setTimeout(() => {
      setIsSubmitting(false);
      if (!res.ok || !res.data) {
        setStepError(res.message);
        return;
      }
      onBookedSuccess(res.data.id);
    }, 260);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="wizard-topbar">
        <button type="button" className="btn-pt-back" onClick={handleBack}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Kembali</span>
        </button>
        <span className="wizard-step-label">Langkah {stepNumber} dari 3</span>
      </div>

      <div
        className="wizard-progress-track"
        role="progressbar"
        aria-valuenow={stepNumber}
        aria-valuemin={1}
        aria-valuemax={3}
        aria-label={`Progres pendaftaran langkah ${stepNumber} dari 3`}
      >
        <div className="wizard-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {/* L2 — Pilih Poliklinik */}
      {step === 'L2' && (
        <>
          <div>
            <h1 className="pt-title">Mau periksa di poli mana hari ini?</h1>
            <p className="pt-body" style={{ marginTop: 4 }}>
              Ketuk satu pilihan di bawah ini.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {POLI_LIST.map((poli) => {
              const isSelected = selectedPoliId === poli.id;
              return (
                <button
                  key={poli.id}
                  type="button"
                  className="pt-select-card"
                  aria-pressed={isSelected}
                  onClick={() => {
                    onSelectPoli(poli.id);
                    setStepError(null);
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <PoliIcon iconName={poli.iconName} active={isSelected} />
                    <div style={{ minWidth: 0 }}>
                      <div className="pt-body pt-body--strong">{poli.name}</div>
                      <p className="pt-caption" style={{ marginTop: 2 }}>
                        {poli.shortDesc}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 size={24} color="#0B3D91" aria-label="Dipilih" style={{ flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </div>

          {stepError && (
            <div role="alert" className="pt-surface" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
              <p className="pt-body pt-body--strong" style={{ color: '#7F1D1D', display: 'flex', gap: 8, alignItems: 'center' }}>
                <AlertCircle size={20} aria-hidden="true" />
                <span>{stepError}</span>
              </p>
            </div>
          )}

          <button type="button" className="btn-pt-primary" onClick={handleContinueFromL2}>
            <span>Lanjut Pilih Jadwal</span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </>
      )}

      {/* L3 — Pilih Hari & Sesi */}
      {step === 'L3' && selectedPoli && (
        <>
          <div>
            <p className="pt-caption" style={{ fontWeight: 700, color: '#0B3D91' }}>
              {selectedPoli.name}
            </p>
            <h1 className="pt-title" style={{ marginTop: 2 }}>
              Pilih Hari dan Sesi Kedatangan
            </h1>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 className="pt-body pt-body--strong">1. Hari kunjungan</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <button
                type="button"
                className="pt-select-card"
                aria-pressed={selectedDateISO === today}
                onClick={() => {
                  onSelectDate(today);
                  onSelectSession(null);
                  setStepError(null);
                }}
                style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}
              >
                <span className="pt-body pt-body--strong">Hari Ini</span>
                <span className="pt-caption">{formatShortDateChip(today)}</span>
              </button>

              <button
                type="button"
                className="pt-select-card"
                aria-pressed={selectedDateISO === tomorrow}
                onClick={() => {
                  onSelectDate(tomorrow);
                  onSelectSession(null);
                  setStepError(null);
                }}
                style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}
              >
                <span className="pt-body pt-body--strong">Besok</span>
                <span className="pt-caption">{formatShortDateChip(tomorrow)}</span>
              </button>
            </div>

            <button
              type="button"
              className="btn-pt-secondary"
              onClick={() => setShowMoreDates((v) => !v)}
              aria-expanded={showMoreDates}
            >
              <Calendar size={18} aria-hidden="true" />
              <span>{showMoreDates ? 'Tutup tanggal lain' : 'Pilih tanggal lain'}</span>
            </button>

            {showMoreDates && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {extraDates.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className="pt-select-card"
                    aria-pressed={selectedDateISO === d}
                    onClick={() => {
                      onSelectDate(d);
                      onSelectSession(null);
                      setStepError(null);
                    }}
                  >
                    <span className="pt-body pt-body--strong">{formatDateIndo(d, today)}</span>
                    {selectedDateISO === d && <CheckCircle2 size={22} color="#0B3D91" aria-label="Dipilih" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 className="pt-body pt-body--strong">2. Sesi kedatangan</h2>

            {(['pagi', 'siang'] as SessionId[]).map((sessionId) => {
              const avail = getSessionAvailability(selectedPoli.id, selectedDateISO, sessionId);
              const disabled = avail.status === 'full' || avail.status === 'closed';
              const isSelected = selectedSessionId === sessionId && !disabled;

              return (
                <button
                  key={sessionId}
                  type="button"
                  className="pt-select-card"
                  disabled={disabled}
                  aria-pressed={isSelected}
                  onClick={() => {
                    onSelectSession(sessionId);
                    setStepError(null);
                  }}
                  style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}
                >
                  <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span className="pt-body pt-body--strong" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      {sessionId === 'pagi' ? (
                        <Sun size={20} color="#78350F" aria-hidden="true" />
                      ) : (
                        <Moon size={20} color="#0B3D91" aria-hidden="true" />
                      )}
                      <span>{getSessionLabel(sessionId)}</span>
                    </span>
                    {isSelected && <CheckCircle2 size={22} color="#0B3D91" aria-label="Dipilih" />}
                  </div>

                  <div>
                    {avail.status === 'available' && (
                      <StatusBadge variant="success" icon="check" label={`Masih tersedia · Sisa ${avail.remaining}`} />
                    )}
                    {avail.status === 'low' && (
                      <StatusBadge variant="warning" icon="clock" label={`Sisa sedikit · ${avail.remaining} lagi`} />
                    )}
                    {avail.status === 'full' && (
                      <StatusBadge variant="danger" icon="cross" label="Kuota penuh" />
                    )}
                    {avail.status === 'closed' && (
                      <StatusBadge variant="danger" icon="alert" label="Tutup sementara" />
                    )}
                  </div>

                  {disabled && (
                    <p className="pt-caption" style={{ color: '#7F1D1D', fontWeight: 700 }}>
                      {avail.status === 'closed'
                        ? 'Dokter berhalangan pada sesi ini. Silakan pilih sesi lain atau hari Besok.'
                        : 'Sesi ini penuh. Silakan pilih sesi satunya atau hari Besok.'}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {stepError && (
            <div role="alert" className="pt-surface" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
              <p className="pt-body pt-body--strong" style={{ color: '#7F1D1D', display: 'flex', gap: 8, alignItems: 'center' }}>
                <AlertCircle size={20} aria-hidden="true" />
                <span>{stepError}</span>
              </p>
            </div>
          )}

          <button type="button" className="btn-pt-primary" onClick={handleContinueFromL3}>
            <span>Lanjut ke Ringkasan</span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </>
      )}

      {/* L4 — Ringkasan & Konfirmasi */}
      {step === 'L4' && selectedPoli && selectedSessionId && (
        <>
          <div>
            <h1 className="pt-title">Periksa Kembali Jadwal Anda</h1>
            <p className="pt-body" style={{ marginTop: 4 }}>
              Pastikan pilihan di bawah sudah benar sebelum memesan.
            </p>
          </div>

          <div className="pt-surface" style={{ padding: '4px 16px' }}>
            {[
              ['Nama pasien', `${activePatient?.name ?? '-'} (${state.actingAsCaregiver ? 'Via pendamping' : 'Mandiri'})`],
              ['Poliklinik', selectedPoli.name],
              ['Hari dan tanggal', formatDateIndo(selectedDateISO, today)],
              ['Sesi kedatangan', getSessionLabel(selectedSessionId)],
              ['Penjamin', activePatient?.guarantor ?? 'BPJS Kesehatan'],
            ].map(([label, val], idx, arr) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  padding: '12px 0',
                  borderBottom: idx < arr.length - 1 ? '1px solid #E2E8F0' : 'none',
                }}
              >
                <span className="pt-caption">{label}</span>
                <span className="pt-body pt-body--strong">{val}</span>
              </div>
            ))}
          </div>

          {stepError && (
            <div role="alert" className="pt-surface" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
              <p className="pt-body pt-body--strong" style={{ color: '#7F1D1D', display: 'flex', gap: 8, alignItems: 'center' }}>
                <AlertCircle size={20} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{stepError}</span>
              </p>
            </div>
          )}

          <button
            type="button"
            className="btn-pt-primary"
            onClick={handleConfirmBooking}
            disabled={isSubmitting}
          >
            <CheckCircle2 size={22} aria-hidden="true" />
            <span>{isSubmitting ? 'Sedang Mendaftarkan...' : 'Ya, Pesan Jadwal Sekarang'}</span>
          </button>

          <button
            type="button"
            className="btn-pt-secondary"
            onClick={() => {
              setStepError(null);
              onGoStep('L2');
            }}
            disabled={isSubmitting}
          >
            <Edit3 size={18} aria-hidden="true" />
            <span>Ubah Pilihan Jadwal</span>
          </button>
        </>
      )}
    </div>
  );
};
