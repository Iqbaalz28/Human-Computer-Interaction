import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Moon, ShieldCheck, Sun, X, XCircle } from 'lucide-react';
import type { ThemeMode } from '../types/clinic';
import {
  DARK_TOKEN_PAIRS,
  LIGHT_TOKEN_PAIRS,
  calculateContrastRatio,
  restoreFocusOnDialogClose,
} from '../utils/accessibility';
import { StatusBadge } from './StatusBadge';

interface RuntimeAuditPanelProps {
  open: boolean;
  theme: ThemeMode;
  onClose: () => void;
}

interface DomAuditStats {
  totalTargets: number;
  pass48Targets: number;
  primaryButtonsTotal: number;
  primaryButtonsPass56: number;
  smallestHeight: number;
  minAdjacentGap: number | null;
  spacingViolations: number;
  selectCount: number;
  rawNikMatches: number;
  horizontalOverflow: boolean;
}

function measurePatientDom(): DomAuditStats | null {
  const patientRoot = document.querySelector('.patient-shell');
  if (!patientRoot) return null;

  const controls = Array.from(
    patientRoot.querySelectorAll('button, a, [role="checkbox"], input')
  ).filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });

  let pass48 = 0;
  let primaryTotal = 0;
  let primaryPass56 = 0;
  let minH = Infinity;

  const rects = controls.map((el) => ({ el, rect: el.getBoundingClientRect() }));

  for (const { el, rect } of rects) {
    if (rect.height < minH) minH = rect.height;
    if (rect.height >= 48 && rect.width >= 48) pass48 += 1;
    const isActionOrCard =
      el.classList.contains('btn-pt-primary') ||
      el.classList.contains('btn-pt-secondary') ||
      el.classList.contains('btn-pt-quiet-dark') ||
      el.classList.contains('btn-pt-danger') ||
      el.classList.contains('btn-pt-danger-outline') ||
      el.classList.contains('pt-select-card') ||
      el.classList.contains('pin-key-btn');
    if (isActionOrCard) {
      primaryTotal += 1;
      if (rect.height >= 56) primaryPass56 += 1;
    }
  }

  // Ukur jarak minimal antar kontrol interaktif yang berdekatan (AR-02: >= 16px)
  let minGap = Infinity;
  let spacingViolations = 0;
  for (let i = 0; i < rects.length; i += 1) {
    for (let j = i + 1; j < rects.length; j += 1) {
      const a = rects[i].rect;
      const b = rects[j].rect;
      // Abaikan pasangan induk-anak
      if (rects[i].el.contains(rects[j].el) || rects[j].el.contains(rects[i].el)) continue;

      const horizontalOverlap = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 4;
      const verticalOverlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4;

      if (horizontalOverlap) {
        const vGap = Math.max(b.top - a.bottom, a.top - b.bottom);
        if (vGap >= 0 && vGap < 40) {
          if (vGap < minGap) minGap = vGap;
          if (vGap < 15.5) spacingViolations += 1;
        }
      }
      if (verticalOverlap) {
        const hGap = Math.max(b.left - a.right, a.left - b.right);
        if (hGap >= 0 && hGap < 40) {
          if (hGap < minGap) minGap = hGap;
          if (hGap < 15.5) spacingViolations += 1;
        }
      }
    }
  }

  const selectCount = patientRoot.querySelectorAll('select').length;
  const textContent = patientRoot.textContent ?? '';
  const rawNikMatches = (textContent.match(/\b\d{16}\b/g) ?? []).length;

  return {
    totalTargets: controls.length,
    pass48Targets: pass48,
    primaryButtonsTotal: primaryTotal,
    primaryButtonsPass56: primaryPass56,
    smallestHeight: Number.isFinite(minH) ? Math.round(minH) : 0,
    minAdjacentGap: Number.isFinite(minGap) ? Math.round(minGap) : null,
    spacingViolations,
    selectCount,
    rawNikMatches,
    horizontalOverflow:
      patientRoot.scrollWidth > patientRoot.clientWidth + 1 ||
      document.documentElement.scrollWidth > window.innerWidth + 1,
  };
}

export const RuntimeAuditPanel: React.FC<RuntimeAuditPanelProps> = ({
  open,
  theme,
  onClose,
}) => {
  const [domStats, setDomStats] = useState<DomAuditStats | null>(null);
  const [inspectTheme, setInspectTheme] = useState<ThemeMode>(theme);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setInspectTheme(theme);
  }, [theme]);

  useEffect(() => {
    restoreFocusOnDialogClose(open, openerRef, dialogRef);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    setDomStats(measurePatientDom());
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activePairs = inspectTheme === 'dark' ? DARK_TOKEN_PAIRS : LIGHT_TOKEN_PAIRS;
  const allTokensPass = activePairs.every(
    (item) => calculateContrastRatio(item.fg, item.bg) >= item.target
  );

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog modal-dialog--wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="audit-modal-title" className="desk-header__title row-inline">
              <ShieldCheck size={22} className="text-accent-primary" aria-hidden="true" />
              <span>Audit Runtime WCAG 2.2 AAA &amp; Ergonomi Sentuh</span>
            </h2>
            <p className="desk-header__sub">
              Verifikasi langsung target sentuh 48–72px, jarak 16px, nol dropdown, privasi NIK, dan
              kontras Light/Dark Mode.
            </p>
          </div>
          <button type="button" className="desk-btn" onClick={onClose}>
            <X size={16} aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        {/* 1. Live DOM Audit */}
        <div className="desk-panel">
          <h3 className="desk-panel__heading">
            1. Pemeriksaan DOM Langsung (Mode Pasien Aktif)
          </h3>
          {domStats ? (
            <div className="row-actions-desk">
              <StatusBadge
                variant={domStats.pass48Targets === domStats.totalTargets ? 'success' : 'danger'}
                icon={domStats.pass48Targets === domStats.totalTargets ? 'check' : 'cross'}
                label={`Floor >= 48px: ${domStats.pass48Targets}/${domStats.totalTargets} (Min: ${domStats.smallestHeight}px)`}
              />
              <StatusBadge
                variant={
                  domStats.primaryButtonsPass56 === domStats.primaryButtonsTotal
                    ? 'success'
                    : 'warning'
                }
                icon={
                  domStats.primaryButtonsPass56 === domStats.primaryButtonsTotal ? 'check' : 'alert'
                }
                label={`Aksi/Kartu >= 56px: ${domStats.primaryButtonsPass56}/${domStats.primaryButtonsTotal}`}
              />
              <StatusBadge
                variant={domStats.spacingViolations === 0 ? 'success' : 'warning'}
                icon={domStats.spacingViolations === 0 ? 'check' : 'alert'}
                label={
                  domStats.minAdjacentGap !== null
                    ? `Jarak Sentuh Min: ${domStats.minAdjacentGap}px (${domStats.spacingViolations} pelanggaran)`
                    : 'Jarak Sentuh: Aman'
                }
              />
              <StatusBadge
                variant={domStats.selectCount === 0 ? 'success' : 'danger'}
                icon={domStats.selectCount === 0 ? 'check' : 'cross'}
                label={`Dropdown <select>: ${domStats.selectCount}`}
              />
              <StatusBadge
                variant={domStats.rawNikMatches === 0 ? 'success' : 'danger'}
                icon={domStats.rawNikMatches === 0 ? 'check' : 'cross'}
                label={`NIK Mentah 16-digit: ${domStats.rawNikMatches}`}
              />
              <StatusBadge
                variant={domStats.horizontalOverflow ? 'danger' : 'success'}
                icon={domStats.horizontalOverflow ? 'alert' : 'check'}
                label={
                  domStats.horizontalOverflow ? 'Ada Overflow Horizontal' : '0 Horizontal Overflow'
                }
              />
            </div>
          ) : (
            <p className="desk-header__sub" style={{ margin: 0 }}>
              Aktifkan tampilan Pasien atau Split untuk memeriksa elemen sentuh pasien secara
              langsung.
            </p>
          )}
        </div>

        {/* 2. Contrast Table for Light & Dark Mode */}
        <div className="stack-sm">
          <div className="row-between">
            <div className="row-inline">
              <h3 className="desk-panel__heading">
                2. Verifikasi Kontras Matematis (sRGB 0.04045)
              </h3>
              <StatusBadge
                variant={allTokensPass ? 'success' : 'danger'}
                icon={allTokensPass ? 'check' : 'cross'}
                label={allTokensPass ? '100% Lulus' : 'Ada Gagal'}
              />
            </div>
            <div className="segmented-control" role="group" aria-label="Pilih tema untuk diaudit">
              <button
                type="button"
                className="segmented-btn"
                aria-pressed={inspectTheme === 'light'}
                onClick={() => setInspectTheme('light')}
              >
                <Sun size={14} aria-hidden="true" />
                <span>Light Mode</span>
              </button>
              <button
                type="button"
                className="segmented-btn"
                aria-pressed={inspectTheme === 'dark'}
                onClick={() => setInspectTheme('dark')}
              >
                <Moon size={14} aria-hidden="true" />
                <span>Dark Mode</span>
              </button>
            </div>
          </div>

          <div className="desk-table-wrap">
            <table className="desk-table">
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Contoh</th>
                  <th>Rasio Aktual</th>
                  <th>Standar</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {activePairs.map((item) => {
                  const ratio = calculateContrastRatio(item.fg, item.bg);
                  const pass = ratio >= item.target;
                  return (
                    <tr key={item.id}>
                      <td className="mono-code" style={{ fontSize: 12 }}>
                        {item.label}
                      </td>
                      <td>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '3px 9px',
                            borderRadius: 6,
                            backgroundColor: item.bg,
                            color: item.fg,
                            border: '1px solid var(--color-border-interactive)',
                            fontWeight: 700,
                            fontSize: 12,
                          }}
                        >
                          Aa ({item.fg})
                        </span>
                      </td>
                      <td className="mono-code" style={{ fontWeight: 700 }}>
                        {ratio.toFixed(2)} : 1
                      </td>
                      <td>
                        {item.category === 'text' ? 'WCAG AAA' : 'SC 1.4.11'} (&ge;{' '}
                        {item.target.toFixed(1)}:1)
                      </td>
                      <td>
                        <span
                          style={{
                            color: pass
                              ? 'var(--color-status-success-fg)'
                              : 'var(--color-status-danger-soft-fg)',
                            fontWeight: 700,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                          }}
                        >
                          {pass ? (
                            <CheckCircle2 size={16} aria-hidden="true" />
                          ) : (
                            <XCircle size={16} aria-hidden="true" />
                          )}
                          <span>{pass ? 'Lulus' : 'Gagal'}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
