import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Copy, MessageSquareShare, X } from 'lucide-react';
import { POLI_LIST } from '../data/seedData';
import type { QueueTicket } from '../types/clinic';
import { restoreFocusOnDialogClose } from '../utils/accessibility';
import { buildSafeShareText } from '../utils/privacy';
import { AlertBanner } from './AlertBanner';

interface ShareTicketModalProps {
  open: boolean;
  ticket: QueueTicket | null;
  onClose: () => void;
}

export const ShareTicketModal: React.FC<ShareTicketModalProps> = ({ open, ticket, onClose }) => {
  const [copied, setCopied] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    restoreFocusOnDialogClose(open, openerRef, dialogRef);
    if (!open) {
      setCopied(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !ticket) return null;

  const poli = POLI_LIST.find((p) => p.id === ticket.poliId);
  const shareText = buildSafeShareText(ticket, poli);
  const waHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
    } catch {
      setCopied(true);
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
        aria-labelledby="share-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="share-modal-title" className="pt-subtitle">
            Kirim Tiket ke Keluarga
          </h2>
          <button
            type="button"
            className="tool-pill-btn"
            onClick={onClose}
            aria-label="Tutup jendela berbagi"
          >
            <X size={20} aria-hidden="true" />
            <span>Tutup</span>
          </button>
        </div>

        <AlertBanner variant="success" title="Privasi Terjaga">
          Ringkasan ini menyamarkan NIK (<code className="mono-code">{ticket.nikMasked}</code>)
          dan tidak mencantumkan diagnosis medis.
        </AlertBanner>

        <pre className="share-preview-box">{shareText}</pre>

        <button type="button" className="btn-pt-primary" onClick={handleCopy}>
          {copied ? (
            <CheckCircle2 size={20} aria-hidden="true" />
          ) : (
            <Copy size={20} aria-hidden="true" />
          )}
          <span>{copied ? 'Ringkasan Tersalin' : 'Salin Ringkasan Aman'}</span>
        </button>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pt-secondary"
          style={{ textDecoration: 'none' }}
        >
          <MessageSquareShare size={20} aria-hidden="true" />
          <span>Buka WhatsApp Keluarga</span>
        </a>
      </div>
    </div>
  );
};
