import React, { useEffect, useState } from 'react';
import {
  Columns2,
  Eye,
  Monitor,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { ClinicalDeskApp } from './components/desk/ClinicalDeskApp';
import { PatientApp } from './components/patient/PatientApp';
import { RuntimeAuditPanel } from './components/RuntimeAuditPanel';
import { ClinicStoreProvider, useClinicStore } from './store/ClinicStoreContext';
import type { DemoUiState, DemoViewMode, FontScaleMode } from './types/clinic';

function readInitialQueryParams(): {
  viewMode: DemoViewMode;
  showHarness: boolean;
  offlineMode: boolean;
  fontScale: FontScaleMode;
} {
  if (typeof window === 'undefined') {
    return { viewMode: 'split', showHarness: false, offlineMode: false, fontScale: 'normal' };
  }
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');
  const viewMode: DemoViewMode =
    viewParam === 'patient' || viewParam === 'desk' || viewParam === 'split'
      ? viewParam
      : 'split';
  const showHarness = params.get('harness') === '1';
  const offlineMode = params.get('offline') === '1';
  const scaleParam = params.get('scale');
  const fontScale: FontScaleMode =
    scaleParam === 'aplus' || scaleParam === 'zoom200' ? scaleParam : 'normal';
  return { viewMode, showHarness, offlineMode, fontScale };
}

const PrototypeWorkspace: React.FC = () => {
  const { resetDemoData } = useClinicStore();
  const initial = readInitialQueryParams();

  const [viewMode, setViewMode] = useState<DemoViewMode>(initial.viewMode);
  const [showHarness, setShowHarness] = useState<boolean>(initial.showHarness);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [demoUiState, setDemoUiState] = useState<DemoUiState>('normal');
  const [offlineMode, setOfflineMode] = useState(initial.offlineMode);
  const [fontScale, setFontScale] = useState<FontScaleMode>(initial.fontScale);
  const [grayscaleSim, setGrayscaleSim] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);

  // Pintasan keyboard Alt+D atau Ctrl+Shift+D untuk menampilkan/menyembunyikan bar kontrol demo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && e.key.toLowerCase() === 'd') || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd')) {
        e.preventDefault();
        setShowHarness((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasActiveSimulation =
    demoUiState !== 'normal' || offlineMode || fontScale === 'zoom200' || grayscaleSim;

  return (
    <div className={`app-shell ${grayscaleSim ? 'sim-grayscale' : ''}`}>
      <a href="#main-workspace" className="skip-link">
        Lewati ke area utama
      </a>

      {/* Bar pengalih peran & pengujian tersembunyi secara default (tampil via ?harness=1 atau Alt+D) */}
      {showHarness && (
        <aside className="proto-bar" aria-label="Pengalih tampilan dan alat uji">
          <div className="proto-bar__inner">
            <div className="proto-bar__left">
              <span className="proto-bar__name">
                <span className="proto-bar__dot" aria-hidden="true" />
                <span>Klinik Sehat Lansia</span>
              </span>

              <div className="segmented-control" role="group" aria-label="Pilih tampilan layar">
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={viewMode === 'split'}
                  onClick={() => setViewMode('split')}
                >
                  <Columns2 size={14} aria-hidden="true" />
                  <span>Split</span>
                </button>
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={viewMode === 'patient'}
                  onClick={() => setViewMode('patient')}
                >
                  <Smartphone size={14} aria-hidden="true" />
                  <span>Pasien</span>
                </button>
                <button
                  type="button"
                  className="segmented-btn"
                  aria-pressed={viewMode === 'desk'}
                  onClick={() => setViewMode('desk')}
                >
                  <Monitor size={14} aria-hidden="true" />
                  <span>Loket</span>
                </button>
              </div>
            </div>

            <div className="proto-bar__right">
              <button
                type="button"
                className="proto-tool-btn"
                aria-expanded={drawerOpen}
                aria-pressed={hasActiveSimulation}
                onClick={() => setDrawerOpen((v) => !v)}
              >
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span>Simulasi &amp; Audit</span>
              </button>
              <button
                type="button"
                className="proto-tool-btn"
                onClick={() => setShowHarness(false)}
                aria-label="Sembunyikan bar pengalih"
              >
                <X size={14} aria-hidden="true" />
                <span>Sembunyikan</span>
              </button>
            </div>
          </div>

          {drawerOpen && (
            <div className="proto-drawer" role="region" aria-label="Alat simulasi kondisi dan audit WCAG">
              <div className="proto-drawer__group" role="group" aria-label="Simulasi status data">
                <span className="proto-drawer__label">Status layar:</span>
                {(['normal', 'loading', 'empty', 'error'] as DemoUiState[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    className="proto-tool-btn"
                    aria-pressed={demoUiState === st}
                    onClick={() => setDemoUiState(st)}
                  >
                    {st === 'normal'
                      ? 'Normal'
                      : st === 'loading'
                        ? 'Loading'
                        : st === 'empty'
                          ? 'Kosong'
                          : 'Error'}
                  </button>
                ))}
              </div>

              <div className="proto-drawer__group" role="group" aria-label="Simulasi aksesibilitas">
                <span className="proto-drawer__label">Kondisi:</span>
                <button
                  type="button"
                  className="proto-tool-btn"
                  aria-pressed={offlineMode}
                  onClick={() => setOfflineMode((v) => !v)}
                >
                  {offlineMode ? <WifiOff size={14} aria-hidden="true" /> : <Wifi size={14} aria-hidden="true" />}
                  <span>{offlineMode ? 'Offline' : 'Online'}</span>
                </button>
                <button
                  type="button"
                  className="proto-tool-btn"
                  aria-pressed={fontScale === 'zoom200'}
                  onClick={() => setFontScale(fontScale === 'zoom200' ? 'normal' : 'zoom200')}
                >
                  <span>Teks 200%</span>
                </button>
                <button
                  type="button"
                  className="proto-tool-btn"
                  aria-pressed={grayscaleSim}
                  onClick={() => setGrayscaleSim((v) => !v)}
                >
                  <Eye size={14} aria-hidden="true" />
                  <span>Grayscale</span>
                </button>
              </div>

              <div className="proto-drawer__group">
                <button
                  type="button"
                  className="proto-tool-btn"
                  onClick={() => setAuditOpen(true)}
                >
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>Audit WCAG</span>
                </button>
                <button
                  type="button"
                  className="proto-tool-btn"
                  onClick={() => {
                    resetDemoData();
                    setDemoUiState('normal');
                    setOfflineMode(false);
                    setFontScale('normal');
                    setGrayscaleSim(false);
                  }}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Reset Data</span>
                </button>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Area Kerja Utama */}
      <main id="main-workspace" className="workspace-stage">
        {viewMode === 'split' && (
          <div className="workspace-split">
            <PatientApp
              demoUiState={demoUiState}
              offlineMode={offlineMode}
              fontScale={fontScale}
              onChangeFontScale={setFontScale}
              onResetDemoUiState={() => setDemoUiState('normal')}
            />
            <ClinicalDeskApp
              demoUiState={demoUiState}
              embeddedHeading
              onResetDemoUiState={() => setDemoUiState('normal')}
            />
          </div>
        )}

        {viewMode === 'patient' && (
          <div className="workspace-single-patient">
            <PatientApp
              demoUiState={demoUiState}
              offlineMode={offlineMode}
              fontScale={fontScale}
              onChangeFontScale={setFontScale}
              onResetDemoUiState={() => setDemoUiState('normal')}
            />
          </div>
        )}

        {viewMode === 'desk' && (
          <div className="workspace-single-desk">
            <ClinicalDeskApp
              demoUiState={demoUiState}
              onResetDemoUiState={() => setDemoUiState('normal')}
            />
          </div>
        )}
      </main>

      <RuntimeAuditPanel open={auditOpen} onClose={() => setAuditOpen(false)} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ClinicStoreProvider>
      <PrototypeWorkspace />
    </ClinicStoreProvider>
  );
};

export default App;
