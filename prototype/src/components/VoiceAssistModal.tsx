import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mic, MicOff, Volume2, X } from 'lucide-react';
import { POLI_LIST } from '../data/seedData';
import type { PoliId, SessionId } from '../types/clinic';
import { restoreFocusOnDialogClose, speakIndonesian } from '../utils/accessibility';

interface VoiceAssistModalProps {
  open: boolean;
  onClose: () => void;
  onConfirmVoiceBookingIntent: (poliId: PoliId, dayOffset: 0 | 1, sessionId: SessionId) => void;
}

interface ParsedVoiceIntent {
  transcript: string;
  poliId: PoliId;
  poliName: string;
  dayOffset: 0 | 1;
  dayLabel: string;
  sessionId: SessionId;
  sessionLabel: string;
}

function parseIndonesianVoiceTranscript(transcript: string): ParsedVoiceIntent {
  const lower = transcript.toLowerCase();
  let poliId: PoliId = 'poli-lansia';
  if (lower.includes('gigi')) poliId = 'poli-gigi';
  else if (lower.includes('mata')) poliId = 'poli-mata';
  else if (lower.includes('umum')) poliId = 'poli-umum';
  else poliId = 'poli-lansia';

  const poli = POLI_LIST.find((p) => p.id === poliId) ?? POLI_LIST[0];
  const dayOffset: 0 | 1 = lower.includes('besok') ? 1 : 0;
  const sessionId: SessionId = lower.includes('siang') ? 'siang' : 'pagi';

  return {
    transcript,
    poliId,
    poliName: poli.name,
    dayOffset,
    dayLabel: dayOffset === 1 ? 'Besok' : 'Hari Ini',
    sessionId,
    sessionLabel: sessionId === 'siang' ? 'Sesi Siang (13.00 - 15.00)' : 'Sesi Pagi (08.00 - 11.00)',
  };
}

export const VoiceAssistModal: React.FC<VoiceAssistModalProps> = ({
  open,
  onClose,
  onConfirmVoiceBookingIntent,
}) => {
  const [listening, setListening] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [parsed, setParsed] = useState<ParsedVoiceIntent | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    restoreFocusOnDialogClose(open, openerRef, dialogRef);
    if (!open) {
      setListening(false);
      setErrorText(null);
      setParsed(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const startVoiceCapture = () => {
    setErrorText(null);
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRec) {
      setErrorText(
        'Browser ini belum mendukung mikrofon suara langsung. Anda dapat memakai contoh perintah di bawah atau mengetuk kartu pilihan biasa.'
      );
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'id-ID';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setListening(true);
      rec.onresult = (event) => {
        const text = event.results[0]?.[0]?.transcript ?? '';
        if (text) {
          setParsed(parseIndonesianVoiceTranscript(text));
        }
        setListening(false);
      };
      rec.onerror = () => {
        setListening(false);
        setErrorText('Suara belum terdengar jelas. Silakan coba lagi atau pilih lewat sentuhan.');
      };
      rec.onend = () => {
        setListening(false);
      };
      rec.start();
    } catch {
      setListening(false);
      setErrorText('Gagal mengaktifkan mikrofon. Anda tetap bisa memilih jadwal dengan ketukan layar.');
    }
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog modal-dialog--patient"
        role="dialog"
        aria-modal="true"
        aria-labelledby="voice-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="voice-modal-title" className="pt-subtitle">
            Daftar dengan Suara
          </h2>
          <button type="button" className="tool-pill-btn" onClick={onClose} aria-label="Tutup bantuan suara">
            <X size={20} aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        <p className="pt-body">
          Ucapkan tujuan periksa Anda, lalu periksa kembali hasilnya di layar sebelum melanjutkan.
        </p>

        <button
          type="button"
          className="btn-pt-primary"
          onClick={startVoiceCapture}
          disabled={listening}
        >
          {listening ? <MicOff size={20} aria-hidden="true" /> : <Mic size={20} aria-hidden="true" />}
          <span>{listening ? 'Sedang Mendengarkan...' : 'Mulai Bicara'}</span>
        </button>

        {errorText && (
          <div className="pt-surface" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
            <p className="pt-caption" style={{ color: '#7F1D1D', fontWeight: 700 }}>
              {errorText}
            </p>
          </div>
        )}

        <div className="pt-surface" style={{ backgroundColor: '#F8FAFC' }}>
          <p className="pt-caption" style={{ fontWeight: 700, color: '#111827' }}>
            Contoh cepat (bila tidak memakai mikrofon):
          </p>
          <button
            type="button"
            className="btn-pt-secondary"
            onClick={() => setParsed(parseIndonesianVoiceTranscript('Saya mau daftar Poli Mata besok pagi'))}
          >
            <Volume2 size={18} aria-hidden="true" />
            <span>Daftar Poli Mata besok pagi</span>
          </button>
          <button
            type="button"
            className="btn-pt-secondary"
            onClick={() => setParsed(parseIndonesianVoiceTranscript('Mau periksa Poli Umum hari ini siang'))}
          >
            <Volume2 size={18} aria-hidden="true" />
            <span>Periksa Poli Umum hari ini siang</span>
          </button>
        </div>

        {parsed && (
          <div className="pt-surface" style={{ borderColor: '#0B3D91', backgroundColor: '#EFF6FF' }}>
            <p className="pt-caption" style={{ fontWeight: 700, color: '#0B3D91' }}>
              Periksa hasil sebelum melanjutkan:
            </p>
            <p className="pt-body">
              Terdengar: <strong>&ldquo;{parsed.transcript}&rdquo;</strong>
            </p>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <li className="pt-caption" style={{ color: '#111827' }}>Poliklinik: <strong>{parsed.poliName}</strong></li>
              <li className="pt-caption" style={{ color: '#111827' }}>Hari: <strong>{parsed.dayLabel}</strong></li>
              <li className="pt-caption" style={{ color: '#111827' }}>Sesi: <strong>{parsed.sessionLabel}</strong></li>
            </ul>
            <button
              type="button"
              className="btn-pt-primary"
              onClick={() => {
                speakIndonesian(
                  `Mengisi pilihan ${parsed.poliName} untuk ${parsed.dayLabel} ${parsed.sessionLabel}. Silakan periksa ringkasan.`
                );
                onConfirmVoiceBookingIntent(parsed.poliId, parsed.dayOffset, parsed.sessionId);
                onClose();
              }}
            >
              <CheckCircle2 size={20} aria-hidden="true" />
              <span>Ya, Lanjut ke Ringkasan</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
