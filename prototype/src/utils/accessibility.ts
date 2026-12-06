/**
 * Menghitung rasio kontras luminansi relatif sesuai W3C WCAG 2.2 (ambang sRGB 0.04045).
 */
function srgbToLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export interface TokenContrastSpec {
  id: string;
  label: string;
  fg: string;
  bg: string;
  target: number;
  category: 'text' | 'non-text';
}

export const LIGHT_TOKEN_PAIRS: TokenContrastSpec[] = [
  { id: 'l-text-primary-surface', label: 'text.primary / bg.surface', fg: '#111827', bg: '#FFFFFF', target: 7.0, category: 'text' },
  { id: 'l-text-primary-canvas', label: 'text.primary / bg.canvas', fg: '#111827', bg: '#F5F5F7', target: 7.0, category: 'text' },
  { id: 'l-text-secondary-surface', label: 'text.secondary / bg.surface', fg: '#424A57', bg: '#FFFFFF', target: 7.0, category: 'text' },
  { id: 'l-text-secondary-subtle', label: 'text.secondary / bg.subtle', fg: '#424A57', bg: '#EEF0F4', target: 7.0, category: 'text' },
  { id: 'l-action-primary', label: 'action.primary (fg / bg)', fg: '#FFFFFF', bg: '#0047AB', target: 7.0, category: 'text' },
  { id: 'l-accent-teal', label: 'accent.teal (soft fg / bg)', fg: '#0D524E', bg: '#E6F4F3', target: 7.0, category: 'text' },
  { id: 'l-status-info', label: 'status.info (fg / bg)', fg: '#00419E', bg: '#EBF3FF', target: 7.0, category: 'text' },
  { id: 'l-status-success', label: 'status.success (fg / bg)', fg: '#14532D', bg: '#ECFDF3', target: 7.0, category: 'text' },
  { id: 'l-status-warning', label: 'status.warning (fg / bg)', fg: '#78350F', bg: '#FEF7E0', target: 7.0, category: 'text' },
  { id: 'l-status-danger-soft', label: 'status.dangerSoft (fg / bg)', fg: '#991B1B', bg: '#FEF2F2', target: 7.0, category: 'text' },
  { id: 'l-status-danger-solid', label: 'status.dangerSolid (fg / bg)', fg: '#FFFFFF', bg: '#991B1B', target: 7.0, category: 'text' },
  { id: 'l-border-interactive', label: 'border.interactive / bg.surface (SC 1.4.11)', fg: '#6B7280', bg: '#FFFFFF', target: 3.0, category: 'non-text' },
  { id: 'l-border-danger', label: 'border.danger / bg.surface (SC 1.4.11)', fg: '#B91C1C', bg: '#FFFFFF', target: 3.0, category: 'non-text' },
  { id: 'l-focus-ring', label: 'focus.ring / bg.surface (SC 1.4.11)', fg: '#0047AB', bg: '#FFFFFF', target: 3.0, category: 'non-text' },
];

export const DARK_TOKEN_PAIRS: TokenContrastSpec[] = [
  { id: 'd-text-primary-surface', label: 'text.primary / bg.surface', fg: '#F5F7FA', bg: '#141A24', target: 7.0, category: 'text' },
  { id: 'd-text-primary-canvas', label: 'text.primary / bg.canvas', fg: '#F5F7FA', bg: '#0B0F17', target: 7.0, category: 'text' },
  { id: 'd-text-secondary-surface', label: 'text.secondary / bg.surface', fg: '#C3CDD9', bg: '#141A24', target: 7.0, category: 'text' },
  { id: 'd-text-secondary-subtle', label: 'text.secondary / bg.subtle', fg: '#C3CDD9', bg: '#1D2533', target: 7.0, category: 'text' },
  { id: 'd-action-primary', label: 'action.primary (fg / bg)', fg: '#07111F', bg: '#7CC0FF', target: 7.0, category: 'text' },
  { id: 'd-accent-teal', label: 'accent.teal (soft fg / bg)', fg: '#86F3E1', bg: '#0D2B2A', target: 7.0, category: 'text' },
  { id: 'd-status-info', label: 'status.info (fg / bg)', fg: '#A5D4FF', bg: '#0E223D', target: 7.0, category: 'text' },
  { id: 'd-status-success', label: 'status.success (fg / bg)', fg: '#86EFAC', bg: '#0E291A', target: 7.0, category: 'text' },
  { id: 'd-status-warning', label: 'status.warning (fg / bg)', fg: '#FCD34D', bg: '#2E2008', target: 7.0, category: 'text' },
  { id: 'd-status-danger-soft', label: 'status.dangerSoft (fg / bg)', fg: '#FCA5A5', bg: '#331215', target: 7.0, category: 'text' },
  { id: 'd-status-danger-solid', label: 'status.dangerSolid (fg / bg)', fg: '#FFFFFF', bg: '#991B1B', target: 7.0, category: 'text' },
  { id: 'd-border-interactive', label: 'border.interactive / bg.surface (SC 1.4.11)', fg: '#8E9BAE', bg: '#141A24', target: 3.0, category: 'non-text' },
  { id: 'd-border-danger', label: 'border.danger / bg.surface (SC 1.4.11)', fg: '#F87171', bg: '#141A24', target: 3.0, category: 'non-text' },
  { id: 'd-focus-ring', label: 'focus.ring / bg.surface (SC 1.4.11)', fg: '#7CC0FF', bg: '#141A24', target: 3.0, category: 'non-text' },
];

export function getRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

export function calculateContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = getRelativeLuminance(fgHex);
  const l2 = getRelativeLuminance(bgHex);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

/**
 * Fitur baca suara opsional (FR-08) berbasis Web Speech API Bahasa Indonesia.
 */
export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakIndonesian(text: string, onEnd?: () => void): boolean {
  if (!isSpeechSupported()) {
    onEnd?.();
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.9; // Tempo lebih tenang untuk pendengaran lansia
    utterance.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Notifikasi multimodal lembut (AR-05 / UXR-03): getar haptik halus + nada dua-ketuk Web Audio.
 */
export function triggerGentleQueueCue(): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    navigator.vibrate([120, 80, 140]);
  }
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const playTone = (freq: number, startOffset: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + startOffset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + startOffset);
      osc.stop(ctx.currentTime + startOffset + duration);
    };
    playTone(523.25, 0, 0.22); // C5
    playTone(659.25, 0.24, 0.32); // E5
  } catch {
    // Abaikan jika browser memblokir autoplay audio sebelum interaksi
  }
}

/**
 * Mengembalikan fokus ke tombol pemicu saat modal ditutup (WAI-ARIA APG dialog-focus).
 */
export function restoreFocusOnDialogClose(
  isOpen: boolean,
  openerRef: { current: HTMLElement | null },
  dialogRef: { current: HTMLDivElement | null }
): void {
  if (isOpen) {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });
  } else if (openerRef.current) {
    const target = openerRef.current;
    openerRef.current = null;
    window.requestAnimationFrame(() => {
      target.focus();
    });
  }
}
