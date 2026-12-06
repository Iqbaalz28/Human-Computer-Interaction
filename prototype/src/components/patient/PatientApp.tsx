import React, { useEffect, useRef, useState } from 'react';
import { HeartHandshake, Moon, PhoneCall, Sun, Volume2, VolumeX } from 'lucide-react';
import { POLI_LIST } from '../../data/seedData';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type {
  DemoUiState,
  FontScaleMode,
  PatientScreen,
  PoliId,
  QueueTicket,
  SessionId,
  ThemeMode,
} from '../../types/clinic';
import { speakIndonesian, stopSpeaking } from '../../utils/accessibility';
import { addDaysISO, formatDateIndo, getSessionLabel } from '../../utils/privacy';
import { HelpModal } from '../HelpModal';
import { ShareTicketModal } from '../ShareTicketModal';
import { VoiceAssistModal } from '../VoiceAssistModal';
import { BookingWizardL2toL4 } from './BookingWizardL2toL4';
import { PatientHomeL1 } from './PatientHomeL1';
import { PatientLoginL0 } from './PatientLoginL0';
import { TicketViewL5 } from './TicketViewL5';

interface PatientAppProps {
  demoUiState: DemoUiState;
  offlineMode: boolean;
  fontScale: FontScaleMode;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onChangeFontScale: (mode: FontScaleMode) => void;
  onResetDemoUiState: () => void;
}

export const PatientApp: React.FC<PatientAppProps> = ({
  demoUiState,
  offlineMode,
  fontScale,
  theme,
  onToggleTheme,
  onChangeFontScale,
  onResetDemoUiState,
}) => {
  const { state, activePatient, logoutPatient, getQueueProgress } = useClinicStore();

  const [screen, setScreen] = useState<PatientScreen>(state.activePatientId ? 'L1' : 'L0');
  const [selectedPoliId, setSelectedPoliId] = useState<PoliId | null>('poli-lansia');
  const [selectedDateISO, setSelectedDateISO] = useState<string>(state.referenceTodayISO);
  const [selectedSessionId, setSelectedSessionId] = useState<SessionId | null>('pagi');
  const [activeTicketId, setActiveTicketId] = useState<string | null>('tkt-10');

  const [helpOpen, setHelpOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [shareTicket, setShareTicket] = useState<QueueTicket | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const shellRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!state.activePatientId && screen !== 'L0') {
      setScreen('L0');
    }
  }, [state.activePatientId, screen]);

  useEffect(() => {
    shellRef.current?.scrollIntoView({ block: 'nearest' });
  }, [screen]);

  const scaleClass =
    fontScale === 'zoom200'
      ? 'patient-scale-200'
      : fontScale === 'aplus'
        ? 'patient-scale-aplus'
        : '';

  const handleReadAloudCurrentScreen = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    let text = 'Klinik Sehat Lansia.';
    if (screen === 'L0') {
      text =
        'Masuk layanan klinik. Pilih peran pasien atau pendamping, centang persetujuan data, lalu ketuk 4 angka PIN.';
    } else if (screen === 'L1') {
      const myTicket = state.tickets.find(
        (t) => t.patientId === activePatient?.id && t.status !== 'dibatalkan' && t.status !== 'selesai'
      );
      if (myTicket) {
        const prog = getQueueProgress(myTicket);
        text = `Halo ${activePatient?.name}. Nomor antrean Anda ${myTicket.queueNumber} di ${myTicket.poliName}. Sedang dilayani nomor ${prog.currentlyServingNumber}, tersisa ${prog.aheadCount} orang di depan Anda.`;
      } else {
        text = `Halo ${activePatient?.name}. Belum ada jadwal aktif. Ketuk tombol biru Daftar Periksa Baru untuk mendaftar.`;
      }
    } else if (screen === 'L2') {
      text = 'Langkah 1 dari 3. Pilih poliklinik tujuan Anda dengan mengetuk salah satu pilihan.';
    } else if (screen === 'L3') {
      text = 'Langkah 2 dari 3. Pilih hari kunjungan dan sesi pagi atau sesi siang.';
    } else if (screen === 'L4') {
      const poli = POLI_LIST.find((p) => p.id === selectedPoliId);
      text = `Langkah 3 dari 3. Periksa kembali jadwal Anda untuk ${poli?.name ?? ''}, ${formatDateIndo(selectedDateISO)}, ${selectedSessionId ? getSessionLabel(selectedSessionId) : ''}. Ketuk Ya Pesan Jadwal Sekarang jika sudah benar.`;
    } else if (screen === 'L5') {
      const t = state.tickets.find((item) => item.id === activeTicketId);
      if (t) {
        const prog = getQueueProgress(t);
        text = `Tiket antrean Anda nomor ${t.queueNumber} untuk ${t.poliName}. Sedang dilayani nomor ${prog.currentlyServingNumber}. Bawa KTP asli dan kartu BPJS ke loket 1.`;
      }
    }

    setIsSpeaking(true);
    speakIndonesian(text, () => setIsSpeaking(false));
  };

  const handleStartBooking = () => {
    setSelectedPoliId(null);
    setSelectedDateISO(state.referenceTodayISO);
    setSelectedSessionId(null);
    setScreen('L2');
  };

  const handleVoiceConfirmIntent = (poliId: PoliId, dayOffset: 0 | 1, sessionId: SessionId) => {
    setSelectedPoliId(poliId);
    setSelectedDateISO(addDaysISO(state.referenceTodayISO, dayOffset));
    setSelectedSessionId(sessionId);
    setScreen('L4');
  };

  return (
    <section
      ref={shellRef}
      aria-label="Aplikasi Pasien Lansia dan Pendamping"
      className={`patient-shell ${scaleClass}`}
    >
      {/* Header Tenang & Aksesibel */}
      <header className="patient-header">
        <div className="patient-header__top">
          <div className="patient-brand">
            <span className="patient-brand__icon" aria-hidden="true">
              <HeartHandshake size={20} strokeWidth={2} />
            </span>
            <span className="patient-brand__name">Klinik Sehat</span>
          </div>

          <div
            className="patient-header__tools"
            role="group"
            aria-label="Pengaturan ukuran huruf, tema, dan pembaca suara"
          >
            <button
              type="button"
              className="tool-pill-btn"
              aria-pressed={fontScale === 'normal'}
              onClick={() => onChangeFontScale('normal')}
              aria-label="Ukuran huruf normal 18 piksel"
            >
              A
            </button>
            <button
              type="button"
              className="tool-pill-btn"
              aria-pressed={fontScale === 'aplus' || fontScale === 'zoom200'}
              onClick={() => onChangeFontScale(fontScale === 'aplus' ? 'normal' : 'aplus')}
              aria-label="Perbesar huruf layar (Mode A+)"
            >
              A+
            </button>
            <button
              type="button"
              className="tool-pill-btn"
              aria-pressed={theme === 'dark'}
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Gunakan tampilan terang' : 'Gunakan tampilan gelap'}
            >
              {theme === 'dark' ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="tool-pill-btn"
              aria-pressed={isSpeaking}
              onClick={handleReadAloudCurrentScreen}
              aria-label={isSpeaking ? 'Hentikan suara pembaca layar' : 'Bacakan isi layar ini'}
            >
              {isSpeaking ? (
                <VolumeX size={18} aria-hidden="true" />
              ) : (
                <Volume2 size={18} aria-hidden="true" />
              )}
              <span>{isSpeaking ? 'Stop' : 'Baca'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main id="patient-main-content" className="patient-content">
        {screen === 'L0' && (
          <PatientLoginL0
            onSuccess={() => setScreen('L1')}
            onOpenHelp={() => setHelpOpen(true)}
          />
        )}

        {screen === 'L1' && (
          <PatientHomeL1
            demoUiState={demoUiState}
            offlineMode={offlineMode}
            onResetDemoUiState={onResetDemoUiState}
            onStartBooking={handleStartBooking}
            onOpenTicket={(tid) => {
              setActiveTicketId(tid);
              setScreen('L5');
            }}
            onOpenVoice={() => setVoiceOpen(true)}
            onSwitchAccountL0={() => {
              logoutPatient();
              setScreen('L0');
            }}
          />
        )}

        {(screen === 'L2' || screen === 'L3' || screen === 'L4') && (
          <BookingWizardL2toL4
            step={screen}
            demoUiState={demoUiState}
            offlineMode={offlineMode}
            selectedPoliId={selectedPoliId}
            selectedDateISO={selectedDateISO}
            selectedSessionId={selectedSessionId}
            onSelectPoli={setSelectedPoliId}
            onSelectDate={setSelectedDateISO}
            onSelectSession={setSelectedSessionId}
            onGoStep={(next) => setScreen(next)}
            onBookedSuccess={(newTicketId) => {
              setActiveTicketId(newTicketId);
              setScreen('L5');
            }}
            onResetDemoUiState={onResetDemoUiState}
          />
        )}

        {screen === 'L5' && (
          <TicketViewL5
            ticketId={activeTicketId}
            demoUiState={demoUiState}
            offlineMode={offlineMode}
            onResetDemoUiState={onResetDemoUiState}
            onBackHome={() => setScreen('L1')}
            onShareTicket={(t) => setShareTicket(t)}
          />
        )}
      </main>

      {/* Footer Bantuan Persisten (Kontras AAA tenang, selalu mudah ditemukan) */}
      <footer className="patient-footer-help">
        <button
          type="button"
          className="btn-pt-quiet-dark"
          onClick={() => setHelpOpen(true)}
        >
          <PhoneCall size={20} aria-hidden="true" />
          <span>Butuh Bantuan? Hubungi Loket</span>
        </button>
      </footer>

      <HelpModal open={helpOpen} currentScreen={screen} onClose={() => setHelpOpen(false)} />
      <VoiceAssistModal
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        onConfirmVoiceBookingIntent={handleVoiceConfirmIntent}
      />
      <ShareTicketModal
        open={Boolean(shareTicket)}
        ticket={shareTicket}
        onClose={() => setShareTicket(null)}
      />
    </section>
  );
};
