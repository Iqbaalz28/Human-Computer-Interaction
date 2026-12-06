import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { calculateContrastRatio, restoreFocusOnDialogClose } from '../utils/accessibility';
import { StatusBadge } from './StatusBadge';

interface RuntimeAuditPanelProps {
  open: boolean;
  onClose: () => void;
}

const TOKEN_PAIRS = [
  { token: 'color.text.primary', fg: '#111827', bg: '#FFFFFF', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.text.primary.soft', fg: '#111827', bg: '#F8FAFC', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.text.secondary', fg: '#334155', bg: '#FFFFFF', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.text.muted', fg: '#475569', bg: '#FFFFFF', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.action.primary', fg: '#FFFFFF', bg: '#0B3D91', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.action.quiet-dark', fg: '#FFFFFF', bg: '#1E293B', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.status.success', fg: '#14532D', bg: '#DCFCE7', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.status.warning', fg: '#78350F', bg: '#FEF3C7', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.status.danger', fg: '#FFFFFF', bg: '#991B1B', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.status.danger.soft', fg: '#7F1D1D', bg: '#FEE2E2', minReq: 7.0, level: 'WCAG AAA' },
  { token: 'color.border.interactive', fg: '#64748B', bg: '#FFFFFF', minReq: 3.0, level: 'SC 1.4.11' },
  { token: 'color.focus.ring', fg: '#1D4ED8', bg: '#FFFFFF', minReq: 3.0, level: 'SC 1.4.11' },
];

export const RuntimeAuditPanel: React.FC<RuntimeAuditPanelProps> = ({ open, onClose }) => {
  const [domStats, setDomStats] = useState<{
    totalTargets: number;
    pass44Targets: number;
    smallestHeight: number;
    horizontalOverflow: boolean;
  } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    restoreFocusOnDialogClose(open, openerRef, dialogRef);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    const patientRoot = document.querySelector('.patient-shell');
    if (patientRoot) {
      const buttons = Array.from(
        patientRoot.querySelectorAll('button, a, [role="checkbox"], input')
      );
      let pass44 = 0;
      let minH = Infinity;
      for (const el of buttons) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        if (rect.height < minH) minH = rect.height;
        if (rect.height >= 44 && rect.width >= 44) pass44 += 1;
      }
      setDomStats({
        totalTargets: buttons.length,
        pass44Targets: pass44,
        smallestHeight: Number.isFinite(minH) ? Math.round(minH) : 0,
        horizontalOverflow:
          patientRoot.scrollWidth > patientRoot.clientWidth + 1 ||
          document.documentElement.scrollWidth > window.innerWidth + 1,
      });
    } else {
      setDomStats(null);
    }

    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-dialog"
        style={{ maxWidth: 720 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="audit-modal-title" style={{ margin: 0, fontSize: 19, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={22} color="#0B3D91" aria-hidden="true" />
              <span>Audit Runtime WCAG 2.2 &amp; Ergonomi Sentuh</span>
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 14, color: '#334155' }}>
              Pengukuran langsung target sentuh DOM dan rasio kontras matematis seluruh token warna.
            </p>
          </div>
          <button type="button" className="desk-btn" onClick={onClose}>
            <X size={16} aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        <div className="pt-surface" style={{ backgroundColor: '#F8FAFC' }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>
            1. Pemeriksaan Target Sentuh &amp; Reflow (Mode Pasien Aktif)
          </h3>
          {domStats ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <StatusBadge
                variant={domStats.pass44Targets === domStats.totalTargets ? 'success' : 'warning'}
                icon="check"
                label={`${domStats.pass44Targets}/${domStats.totalTargets} kontrol >= 44px (Min aktual: ${domStats.smallestHeight}px)`}
              />
              <StatusBadge
                variant={domStats.horizontalOverflow ? 'danger' : 'success'}
                icon={domStats.horizontalOverflow ? 'alert' : 'check'}
                label={domStats.horizontalOverflow ? 'Ada Overflow Horizontal' : '0 Horizontal Overflow'}
              />
            </div>
          ) : (
            <p style={{ margin: 0, fontSize: 14, color: '#334155' }}>
              Aktifkan tampilan Pasien atau Split untuk memeriksa elemen sentuh pasien secara langsung.
            </p>
          )}
        </div>

        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700 }}>
            2. Rasio Kontras Matematis Token Warna
          </h3>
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
                {TOKEN_PAIRS.map((item) => {
                  const ratio = calculateContrastRatio(item.fg, item.bg);
                  const pass = ratio >= item.minReq;
                  return (
                    <tr key={item.token}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{item.token}</td>
                      <td>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '3px 8px',
                            borderRadius: 6,
                            backgroundColor: item.bg,
                            color: item.fg,
                            border: '1px solid #CBD5E1',
                            fontWeight: 700,
                            fontSize: 13,
                          }}
                        >
                          Aa ({item.fg})
                        </span>
                      </td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                        {ratio.toFixed(2)} : 1
                      </td>
                      <td>{item.level} (&ge; {item.minReq}:1)</td>
                      <td>
                        <span style={{ color: pass ? '#14532D' : '#991B1B', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          <CheckCircle2 size={16} aria-hidden="true" />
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
