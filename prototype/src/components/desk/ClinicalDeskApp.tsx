import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Lock,
  LogOut,
  QrCode,
  Search,
  Settings2,
  ShieldAlert,
  UserPlus,
  Volume2,
} from 'lucide-react';
import { POLI_LIST } from '../../data/seedData';
import { useClinicStore } from '../../store/ClinicStoreContext';
import type { DemoUiState, PoliId, SessionId, TicketStatus } from '../../types/clinic';
import { speakIndonesian } from '../../utils/accessibility';
import { StatusBadge } from '../StatusBadge';
import { WalkInModalP2 } from './WalkInModalP2';

interface ClinicalDeskAppProps {
  demoUiState: DemoUiState;
  embeddedHeading?: boolean;
  onResetDemoUiState: () => void;
}

type DeskTab = 'queue' | 'quota' | 'audit';

export const ClinicalDeskApp: React.FC<ClinicalDeskAppProps> = ({
  demoUiState,
  embeddedHeading = false,
  onResetDemoUiState,
}) => {
  const {
    state,
    getSessionAvailability,
    loginStaff,
    logoutStaff,
    checkInByQuery,
    checkInTicketById,
    callNextPatient,
    callSpecificTicket,
    recallActiveTicket,
    completeTicket,
    cancelTicket,
    updateQuotaRule,
  } = useClinicStore();

  const [activeTab, setActiveTab] = useState<DeskTab>('queue');
  const [statusFilter, setStatusFilter] = useState<'all' | TicketStatus>('all');
  const [poliFilter, setPoliFilter] = useState<'all' | PoliId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [scanInput, setScanInput] = useState('');
  const [feedbackBanner, setFeedbackBanner] = useState<{ ok: boolean; text: string } | null>(null);
  const [walkInOpen, setWalkInOpen] = useState(false);

  const [staffIdInput, setStaffIdInput] = useState('STF-01');
  const [staffPinInput, setStaffPinInput] = useState('2026');
  const [loginError, setLoginError] = useState<string | null>(null);

  const lastCallClickRef = useRef<number>(0);

  const showResultBanner = (res: { ok: boolean; message: string }) => {
    setFeedbackBanner({ ok: res.ok, text: res.message });
  };

  if (!state.staffAuthenticated) {
    return (
      <section aria-label="Portal Petugas Loket Terkunci" className="desk-shell">
        <header className="desk-header">
          <div>
            {embeddedHeading ? (
              <h2 className="desk-header__title">Meja Pelayanan Loket · Terkunci</h2>
            ) : (
              <h1 className="desk-header__title">Meja Pelayanan Loket · Terkunci</h1>
            )}
            <p className="desk-header__sub">
              Masuk kembali untuk mengelola antrean pasien
            </p>
          </div>
        </header>
        <div style={{ padding: 24, maxWidth: 420, margin: '24px auto', width: '100%' }}>
          <form
            className="desk-panel"
            onSubmit={(e) => {
              e.preventDefault();
              const res = loginStaff(staffIdInput, staffPinInput);
              if (!res.ok) setLoginError(res.message);
              else setLoginError(null);
            }}
          >
            <h2 style={{ margin: 0, fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Lock size={18} color="#0B3D91" aria-hidden="true" />
              <span>Masuk Petugas Loket</span>
            </h2>
            <p style={{ margin: 0, fontSize: 13, color: '#334155' }}>
              Akun petugas: ID <code>STF-01</code>, PIN <code>2026</code>
            </p>
            <div>
              <label htmlFor="staff-id" style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>
                ID Petugas
              </label>
              <input
                id="staff-id"
                className="desk-input"
                value={staffIdInput}
                onChange={(e) => setStaffIdInput(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="staff-pin" style={{ display: 'block', fontSize: 13, fontWeight: 700, marginBottom: 4 }}>
                PIN Petugas
              </label>
              <input
                id="staff-pin"
                type="password"
                className="desk-input"
                value={staffPinInput}
                onChange={(e) => setStaffPinInput(e.target.value)}
              />
            </div>
            {loginError && (
              <p role="alert" style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#991B1B' }}>
                {loginError}
              </p>
            )}
            <button type="submit" className="desk-btn desk-btn--primary">
              <span>Buka Meja Loket</span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  const todayTickets = state.tickets.filter(
    (t) => t.dateISO === state.referenceTodayISO && t.status !== 'dibatalkan'
  );
  const kpiTotal = todayTickets.length;
  const kpiElderly = todayTickets.filter((t) => t.patientAge >= 60).length;
  const kpiWaiting = todayTickets.filter((t) => t.status === 'terdaftar').length;
  const kpiCheckedIn = todayTickets.filter((t) => t.status === 'checkin').length;
  const kpiCompleted = todayTickets.filter((t) => t.status === 'selesai').length;

  const activeCalledTicket =
    todayTickets.find((t) => t.id === state.activeLoketTicketId && t.status === 'dipanggil') ??
    todayTickets.find((t) => t.status === 'dipanggil') ??
    null;

  const filteredTickets = todayTickets.filter((t) => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (poliFilter !== 'all' && t.poliId !== poliFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        t.queueNumber.toLowerCase().includes(q) ||
        t.patientName.toLowerCase().includes(q) ||
        t.bookingCode.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleDebouncedAction = (fn: () => { ok: boolean; message: string }) => {
    const now = Date.now();
    if (now - lastCallClickRef.current < 1500) {
      setFeedbackBanner({ ok: true, text: 'Menunggu jeda 1,5 detik agar pasien tidak terpanggil ganda.' });
      return;
    }
    lastCallClickRef.current = now;
    const res = fn();
    setFeedbackBanner({ ok: res.ok, text: res.message });
  };

  const handleScanCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkInByQuery(scanInput);
    setFeedbackBanner({ ok: res.ok, text: res.message });
    if (res.ok) setScanInput('');
  };

  return (
    <section aria-label="Meja Pelayanan Petugas Loket Klinik" className="desk-shell">
      {/* Header Bersih & Senada dengan Aplikasi Pasien */}
      <header className="desk-header">
        <div>
          {embeddedHeading ? (
            <h2 className="desk-header__title">Meja Pelayanan Loket</h2>
          ) : (
            <h1 className="desk-header__title">Meja Pelayanan Loket</h1>
          )}
          <p className="desk-header__sub">
            {state.staffName} ({state.staffId}) · {state.referenceTodayISO}
          </p>
        </div>

        <div className="desk-header__meta">
          <StatusBadge variant="success" icon="check" label="Sinkron otomatis" />
          <button
            type="button"
            className="desk-btn"
            onClick={logoutStaff}
            title="Kunci sesi petugas saat meninggalkan meja"
          >
            <LogOut size={15} aria-hidden="true" />
            <span>Kunci Sesi</span>
          </button>
        </div>
      </header>

      {/* Strip Metrik Terpadu (Ringkas, memberi ruang penuh bagi antrean) */}
      <div className="desk-metric-strip" aria-label="Ringkasan antrean hari ini">
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Total</span>
          <span className="desk-metric-item__value">{kpiTotal}</span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Lansia 60+</span>
          <span className="desk-metric-item__value" style={{ color: '#0B3D91' }}>{kpiElderly}</span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Terdaftar</span>
          <span className="desk-metric-item__value" style={{ color: '#78350F' }}>{kpiWaiting}</span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Siap</span>
          <span className="desk-metric-item__value" style={{ color: '#14532D' }}>{kpiCheckedIn}</span>
        </div>
        <div className="desk-metric-item">
          <span className="desk-metric-item__label">Selesai</span>
          <span className="desk-metric-item__value">{kpiCompleted}</span>
        </div>
      </div>

      {feedbackBanner && (
        <div
          role="status"
          style={{
            margin: '12px 20px 0',
            padding: '10px 14px',
            borderRadius: 8,
            border: `1px solid ${feedbackBanner.ok ? '#86EFAC' : '#FCA5A5'}`,
            backgroundColor: feedbackBanner.ok ? '#DCFCE7' : '#FEE2E2',
            color: feedbackBanner.ok ? '#14532D' : '#7F1D1D',
            fontSize: 13,
            fontWeight: 700,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span>{feedbackBanner.text}</span>
          <button
            type="button"
            className="desk-btn"
            style={{ minHeight: 32, padding: '2px 10px' }}
            onClick={() => setFeedbackBanner(null)}
          >
            Tutup
          </button>
        </div>
      )}

      {/* Dua Panel Operasional Ringkas */}
      <div className="desk-panels">
        <div className="desk-panel">
          <h2 className="desk-panel__heading">Sedang dipanggil · Loket 1</h2>
          {activeCalledTicket ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <span className="queue-number-hero" style={{ fontSize: 30 }}>
                    {activeCalledTicket.queueNumber}
                  </span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#111827' }}>
                    {activeCalledTicket.patientName} ({activeCalledTicket.patientAge} thn)
                  </span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#14532D', backgroundColor: '#DCFCE7', padding: '3px 8px', borderRadius: 6 }}>
                  {activeCalledTicket.guarantor}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: '#334155' }}>
                {activeCalledTicket.poliName} · {activeCalledTicket.sessionLabel}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  className="desk-btn"
                  onClick={() =>
                    handleDebouncedAction(() => {
                      speakIndonesian(
                        `Nomor antrean ${activeCalledTicket.queueNumber}, atas nama ${activeCalledTicket.patientName}, silakan menuju ${activeCalledTicket.poliName}.`
                      );
                      return recallActiveTicket(activeCalledTicket.id);
                    })
                  }
                >
                  <Volume2 size={16} aria-hidden="true" />
                  <span>Panggil Ulang</span>
                </button>
                <button
                  type="button"
                  className="desk-btn desk-btn--success"
                  onClick={() => showResultBanner(completeTicket(activeCalledTicket.id))}
                >
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Selesai</span>
                </button>
                <button
                  type="button"
                  className="desk-btn desk-btn--primary"
                  onClick={() =>
                    handleDebouncedAction(() => {
                      const res = callNextPatient(poliFilter);
                      if (res.ok && res.data) {
                        speakIndonesian(
                          `Nomor antrean ${res.data.queueNumber}, atas nama ${res.data.patientName}, silakan menuju ${res.data.poliName}.`
                        );
                      }
                      return res;
                    })
                  }
                >
                  <span>Panggil Berikutnya</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ margin: 0, fontSize: 14, color: '#334155' }}>
                Belum ada antrean yang dipanggil saat ini.
              </p>
              <button
                type="button"
                className="desk-btn desk-btn--primary"
                style={{ alignSelf: 'flex-start' }}
                onClick={() =>
                  handleDebouncedAction(() => {
                    const res = callNextPatient(poliFilter);
                    if (res.ok && res.data) {
                      speakIndonesian(
                        `Nomor antrean ${res.data.queueNumber}, atas nama ${res.data.patientName}, silakan menuju ${res.data.poliName}.`
                      );
                    }
                    return res;
                  })
                }
              >
                <span>Panggil Antrean Berikutnya</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="desk-panel">
          <h2 className="desk-panel__heading">Verifikasi kedatangan</h2>
          <form onSubmit={handleScanCheckIn} style={{ display: 'flex', gap: 8 }}>
            <label htmlFor="desk-qr-input" className="sr-only">
              Scan QR Code atau ketik kode tiket, nomor antrean, nama, atau 4 digit terakhir NIK
            </label>
            <input
              id="desk-qr-input"
              type="text"
              className="desk-input"
              style={{ flex: 1 }}
              placeholder="Kode tiket, nomor, atau nama"
              value={scanInput}
              onChange={(e) => setScanInput(e.target.value)}
            />
            <button type="submit" className="desk-btn desk-btn--primary" style={{ whiteSpace: 'nowrap' }}>
              <QrCode size={16} aria-hidden="true" />
              <span>Check-in</span>
            </button>
          </form>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="desk-btn"
              onClick={() => {
                const pendingOnline = todayTickets.find((t) => t.status === 'terdaftar');
                if (pendingOnline) {
                  const res = checkInTicketById(pendingOnline.id);
                  setFeedbackBanner({ ok: res.ok, text: res.message });
                } else {
                  setFeedbackBanner({ ok: false, text: 'Semua tiket terdaftar hari ini sudah check-in.' });
                }
              }}
            >
              <QrCode size={15} aria-hidden="true" />
              <span>Simulasi Scan QR Tiba</span>
            </button>
            <button
              type="button"
              className="desk-btn desk-btn--primary"
              onClick={() => setWalkInOpen(true)}
            >
              <UserPlus size={16} aria-hidden="true" />
              <span>Pasien Baru / Walk-in</span>
            </button>
          </div>
        </div>
      </div>

      {/* Underline Tab Navigasi */}
      <div role="tablist" aria-label="Menu loket" className="desk-tabs">
        <button
          id="tab-btn-queue"
          type="button"
          role="tab"
          aria-selected={activeTab === 'queue'}
          aria-controls="panel-desk-tab"
          className="desk-tab-btn"
          onClick={() => setActiveTab('queue')}
        >
          <ClipboardList size={16} aria-hidden="true" />
          <span>Daftar Antrean ({todayTickets.length})</span>
        </button>

        <button
          id="tab-btn-quota"
          type="button"
          role="tab"
          aria-selected={activeTab === 'quota'}
          aria-controls="panel-desk-tab"
          className="desk-tab-btn"
          onClick={() => setActiveTab('quota')}
        >
          <Settings2 size={16} aria-hidden="true" />
          <span>Kuota &amp; Tutup Darurat</span>
        </button>

        <button
          id="tab-btn-audit"
          type="button"
          role="tab"
          aria-selected={activeTab === 'audit'}
          aria-controls="panel-desk-tab"
          className="desk-tab-btn"
          onClick={() => setActiveTab('audit')}
        >
          <ShieldAlert size={16} aria-hidden="true" />
          <span>Catatan Aktivitas ({state.auditLogs.length})</span>
        </button>
      </div>

      <div
        id="panel-desk-tab"
        role="tabpanel"
        aria-labelledby={`tab-btn-${activeTab}`}
        style={{ padding: '16px 20px 24px' }}
      >
        {activeTab === 'queue' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="segmented-control" role="group" aria-label="Filter status antrean">
                {(
                  [
                    ['all', 'Semua'],
                    ['terdaftar', 'Terdaftar'],
                    ['checkin', 'Check-in'],
                    ['dipanggil', 'Dipanggil'],
                    ['selesai', 'Selesai'],
                  ] as Array<['all' | TicketStatus, string]>
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className="segmented-btn"
                    aria-pressed={statusFilter === val}
                    onClick={() => setStatusFilter(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <select
                  aria-label="Filter poliklinik"
                  className="desk-select"
                  style={{ width: 'auto', minHeight: 38 }}
                  value={poliFilter}
                  onChange={(e) => setPoliFilter(e.target.value as 'all' | PoliId)}
                >
                  <option value="all">Semua Poli</option>
                  {POLI_LIST.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <Search size={15} aria-hidden="true" style={{ position: 'absolute', left: 10, color: '#475569' }} />
                  <input
                    type="search"
                    aria-label="Cari nomor atau nama pasien"
                    className="desk-input"
                    style={{ width: 190, minHeight: 38, paddingLeft: 32 }}
                    placeholder="Cari nama / nomor"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {demoUiState === 'loading' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div className="skeleton-block" style={{ height: 42 }} />
                <div className="skeleton-block" style={{ height: 42 }} />
                <div className="skeleton-block" style={{ height: 42 }} />
              </div>
            ) : demoUiState === 'error' ? (
              <div className="pt-surface" role="alert" style={{ backgroundColor: '#FEE2E2', borderColor: '#991B1B' }}>
                <p style={{ margin: 0, fontWeight: 700, color: '#7F1D1D' }}>
                  Gagal memuat daftar antrean.
                </p>
                <button type="button" className="desk-btn desk-btn--primary" onClick={onResetDemoUiState} style={{ alignSelf: 'flex-start' }}>
                  Muat Ulang Data
                </button>
              </div>
            ) : demoUiState === 'empty' || filteredTickets.length === 0 ? (
              <div className="pt-surface" style={{ backgroundColor: '#F8FAFC' }}>
                <p style={{ margin: 0, fontWeight: 700 }}>Tidak ada antrean yang cocok dengan filter ini.</p>
                <button
                  type="button"
                  className="desk-btn"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => {
                    setStatusFilter('all');
                    setPoliFilter('all');
                    setSearchQuery('');
                    onResetDemoUiState();
                  }}
                >
                  Tampilkan Semua Antrean
                </button>
              </div>
            ) : (
              <div className="desk-table-wrap">
                <table className="desk-table">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Pasien</th>
                      <th>Usia</th>
                      <th>Poliklinik</th>
                      <th>Sesi</th>
                      <th>Jalur</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTickets.map((t) => (
                      <tr key={t.id}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 15, whiteSpace: 'nowrap' }}>
                          {t.queueNumber}
                        </td>
                        <td>
                          <div style={{ fontWeight: 700, color: '#111827' }}>{t.patientName}</div>
                          <div style={{ fontSize: 12, color: '#475569' }}>
                            {t.bookingCode} · {t.guarantor}
                          </div>
                        </td>
                        <td style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                          {t.patientAge} thn
                          {t.patientAge >= 60 && (
                            <div style={{ fontSize: 11, fontWeight: 700, color: '#0B3D91' }}>Prioritas</div>
                          )}
                        </td>
                        <td>{t.poliName}</td>
                        <td>{t.sessionId === 'pagi' ? 'Pagi' : 'Siang'}</td>
                        <td style={{ fontWeight: 700, fontSize: 13 }}>
                          {t.pathway === 'walk-in' ? 'Walk-in' : 'Daring'}
                        </td>
                        <td>
                          <StatusBadge
                            variant={
                              t.status === 'dipanggil'
                                ? 'danger-solid'
                                : t.status === 'checkin' || t.status === 'selesai'
                                  ? 'success'
                                  : 'warning'
                            }
                            icon={t.status === 'dipanggil' ? 'bell' : t.status === 'terdaftar' ? 'clock' : 'check'}
                            label={
                              t.status === 'dipanggil'
                                ? 'Dipanggil'
                                : t.status === 'checkin'
                                  ? 'Check-in'
                                  : t.status === 'selesai'
                                    ? 'Selesai'
                                    : 'Terdaftar'
                            }
                          />
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            {t.status === 'terdaftar' && (
                              <button
                                type="button"
                                className="desk-btn desk-btn--primary"
                                style={{ minHeight: 34, padding: '2px 10px' }}
                                onClick={() => showResultBanner(checkInTicketById(t.id))}
                              >
                                Check-in
                              </button>
                            )}
                            {(t.status === 'checkin' || t.status === 'terdaftar') && (
                              <button
                                type="button"
                                className="desk-btn"
                                style={{ minHeight: 34, padding: '2px 10px' }}
                                onClick={() =>
                                  handleDebouncedAction(() => {
                                    const res = callSpecificTicket(t.id);
                                    if (res.ok && res.data) {
                                      speakIndonesian(
                                        `Nomor antrean ${res.data.queueNumber}, atas nama ${res.data.patientName}, silakan menuju ${res.data.poliName}.`
                                      );
                                    }
                                    return res;
                                  })
                                }
                              >
                                Panggil
                              </button>
                            )}
                            {t.status === 'dipanggil' && (
                              <button
                                type="button"
                                className="desk-btn desk-btn--success"
                                style={{ minHeight: 34, padding: '2px 10px' }}
                                onClick={() => showResultBanner(completeTicket(t.id))}
                              >
                                Selesai
                              </button>
                            )}
                            {(t.status === 'terdaftar' || t.status === 'checkin') && (
                              <button
                                type="button"
                                className="desk-btn"
                                style={{ minHeight: 34, padding: '2px 10px', color: '#991B1B', borderColor: '#FCA5A5' }}
                                onClick={() => showResultBanner(cancelTicket(t.id, 'loket'))}
                              >
                                Batal
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quota' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ margin: 0, fontSize: 13, color: '#334155' }}>
              Perubahan kuota atau penutupan darurat di sini langsung memperbarui ketersediaan sesi di aplikasi pasien.
            </p>
            <div className="desk-table-wrap">
              <table className="desk-table">
                <thead>
                  <tr>
                    <th>Poliklinik</th>
                    <th>Tanggal</th>
                    <th>Sesi</th>
                    <th>Terisi / Maks</th>
                    <th>Status</th>
                    <th>Pengaturan</th>
                  </tr>
                </thead>
                <tbody>
                  {POLI_LIST.flatMap((poli) =>
                    (['pagi', 'siang'] as SessionId[]).map((sessionId) => {
                      const avail = getSessionAvailability(poli.id, state.referenceTodayISO, sessionId);
                      return (
                        <tr key={`${poli.id}-${sessionId}`}>
                          <td style={{ fontWeight: 700 }}>{poli.name}</td>
                          <td>Hari Ini</td>
                          <td>{sessionId === 'pagi' ? 'Pagi' : 'Siang'}</td>
                          <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                            {avail.usedCount} / {avail.maxQuota}
                          </td>
                          <td>
                            {avail.emergencyClosed ? (
                              <StatusBadge variant="danger" icon="alert" label="Tutup Darurat" />
                            ) : avail.remaining === 0 ? (
                              <StatusBadge variant="danger" icon="cross" label="Penuh" />
                            ) : (
                              <StatusBadge variant="success" icon="check" label={`Sisa ${avail.remaining}`} />
                            )}
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className="desk-btn"
                                style={{ minHeight: 34 }}
                                onClick={() =>
                                  updateQuotaRule(
                                    poli.id,
                                    state.referenceTodayISO,
                                    sessionId,
                                    Math.max(avail.usedCount, avail.maxQuota - 1),
                                    avail.emergencyClosed
                                  )
                                }
                              >
                                -1
                              </button>
                              <button
                                type="button"
                                className="desk-btn"
                                style={{ minHeight: 34 }}
                                onClick={() =>
                                  updateQuotaRule(
                                    poli.id,
                                    state.referenceTodayISO,
                                    sessionId,
                                    avail.maxQuota + 2,
                                    avail.emergencyClosed
                                  )
                                }
                              >
                                +2
                              </button>
                              <button
                                type="button"
                                className={`desk-btn ${avail.emergencyClosed ? 'desk-btn--success' : 'desk-btn--danger'}`}
                                style={{ minHeight: 34 }}
                                onClick={() =>
                                  updateQuotaRule(
                                    poli.id,
                                    state.referenceTodayISO,
                                    sessionId,
                                    avail.maxQuota,
                                    !avail.emergencyClosed
                                  )
                                }
                              >
                                {avail.emergencyClosed ? 'Buka' : 'Tutup Darurat'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'audit' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ margin: 0, fontSize: 13, color: '#334155' }}>
              Catatan aktivitas loket tersimpan otomatis dengan waktu dan identitas petugas (tidak dapat dihapus manual).
            </p>
            <div className="desk-table-wrap">
              <table className="desk-table">
                <thead>
                  <tr>
                    <th>Waktu</th>
                    <th>Petugas</th>
                    <th>Aksi</th>
                    <th>Target</th>
                    <th>Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {state.auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, whiteSpace: 'nowrap' }}>
                        {log.timestamp.slice(0, 19).replace('T', ' ')}
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {log.staffName} (<code>{log.staffId}</code>)
                      </td>
                      <td>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: '#0B3D91' }}>
                          {log.action}
                        </span>
                      </td>
                      <td style={{ fontWeight: 700 }}>{log.targetLabel}</td>
                      <td>{log.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <WalkInModalP2
        open={walkInOpen}
        onClose={() => setWalkInOpen(false)}
        onRegistered={(msg) => setFeedbackBanner({ ok: true, text: msg })}
      />
    </section>
  );
};
