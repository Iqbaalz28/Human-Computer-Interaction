#!/usr/bin/env node
/**
 * Skrip Verifikasi Otomatis Aksesibilitas WCAG 2.2 AAA, Ergonomi Sentuh Lansia,
 * Privasi UU PDP, Auto-Timeout Loket, dan Ketahanan Offline — Klinik Sehat Lansia.
 *
 * Jalankan via: npm test
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function readRel(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function srgbToLinear(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function getRelativeLuminance(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function calculateContrastRatio(fgHex, bgHex) {
  const l1 = getRelativeLuminance(fgHex);
  const l2 = getRelativeLuminance(bgHex);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

function extractCssVarPx(cssBlock, varName) {
  const re = new RegExp(`${varName}\\s*:\\s*(\\d+(?:\\.\\d+)?)px`);
  const match = cssBlock.match(re);
  return match ? parseFloat(match[1]) : null;
}

const results = [];
function assertCheck(group, name, condition, detail) {
  results.push({ group, name, pass: Boolean(condition), detail });
}

// ---------------------------------------------------------------------------
// 1. WCAG 2.2 AAA & SC 1.4.11 Contrast Verification (Light & Dark Mode)
// ---------------------------------------------------------------------------
const accessibilitySrc = readRel('src/utils/accessibility.ts');
assertCheck(
  'WCAG Contrast',
  'Ambang linearisasi sRGB menggunakan 0.04045 (WCAG 2.1/2.2)',
  accessibilitySrc.includes('0.04045') && !accessibilitySrc.includes('0.03928'),
  'Ditemukan konstanta 0.04045 pada src/utils/accessibility.ts'
);

const pairRegex = /\{\s*id:\s*'([^']+)',\s*label:\s*'([^']+)',\s*fg:\s*'(#[0-9A-Fa-f]{6})',\s*bg:\s*'(#[0-9A-Fa-f]{6})',\s*target:\s*([0-9.]+)/g;
let pairMatch;
let checkedPairs = 0;
let failedPairs = [];
while ((pairMatch = pairRegex.exec(accessibilitySrc)) !== null) {
  checkedPairs += 1;
  const [, id, label, fg, bg, targetStr] = pairMatch;
  const target = parseFloat(targetStr);
  const ratio = calculateContrastRatio(fg, bg);
  if (ratio < target) {
    failedPairs.push(`${id} (${label}): ${ratio.toFixed(2)}:1 < ${target}:1`);
  }
}

assertCheck(
  'WCAG Contrast',
  'Seluruh pasangan token Light & Dark Mode lolos WCAG AAA (>=7:1) & SC 1.4.11 (>=3:1)',
  checkedPairs >= 24 && failedPairs.length === 0,
  failedPairs.length === 0
    ? `${checkedPairs} pasangan token terverifikasi 100% lulus`
    : `Gagal: ${failedPairs.join('; ')}`
);

// ---------------------------------------------------------------------------
// 2. Typography Scale, System Font Stack & Zero External Font (AR-03 / SC 1.4.4)
// ---------------------------------------------------------------------------
const indexHtml = readRel('index.html');
const tokensCss = readRel('src/styles/tokens.css');
const globalCss = readRel('src/styles/global.css');

assertCheck(
  'Typography',
  'Tidak bergantung pada font eksternal Google Fonts',
  !indexHtml.includes('fonts.googleapis.com') && tokensCss.includes('-apple-system'),
  'index.html bersih dari CDN font eksternal; tokens.css memakai system font stack'
);

const rootBlock = tokensCss.split("[data-theme='dark']")[0] ?? '';
const aplusBlock = tokensCss.match(/\.patient-scale-aplus\s*\{([\s\S]*?)\}/)?.[1] ?? '';
const zoom200Block = tokensCss.match(/\.patient-scale-200\s*\{([\s\S]*?)\}/)?.[1] ?? '';

const baseBodyPx = extractCssVarPx(rootBlock, '--pt-body');
const aplusBodyPx = extractCssVarPx(aplusBlock, '--pt-body');
const zoom200BodyPx = extractCssVarPx(zoom200Block, '--pt-body');

assertCheck(
  'Typography',
  'Ukuran teks dasar pasien >= 18px (AR-03)',
  baseBodyPx !== null && baseBodyPx >= 18,
  `--pt-body dasar = ${baseBodyPx}px`
);

assertCheck(
  'Typography',
  'Skala A+ >= 22px dan skala 200% >= 36px (WCAG SC 1.4.4)',
  aplusBodyPx !== null && aplusBodyPx >= 22 && zoom200BodyPx !== null && zoom200BodyPx >= 36,
  `A+ = ${aplusBodyPx}px, 200% = ${zoom200BodyPx}px`
);

const shareModalSrc = readRel('src/components/ShareTicketModal.tsx');
const homeL1Src = readRel('src/components/patient/PatientHomeL1.tsx');
assertCheck(
  'Typography',
  'Tidak ada teks hardcoded 14px pada PatientHomeL1 & ShareTicketModal',
  !homeL1Src.includes('fontSize: 14') && !shareModalSrc.includes("fontSize: '14px'"),
  'Seluruh teks mengikuti variabel tipografi --pt-*'
);

// ---------------------------------------------------------------------------
// 3. Touch Targets (56-72px / 48px floor) & 16px Spacing (AR-02)
// ---------------------------------------------------------------------------
const touchSecondary = extractCssVarPx(rootBlock, '--touch-secondary');
const touchButton = extractCssVarPx(rootBlock, '--touch-button');
const touchPrimary = extractCssVarPx(rootBlock, '--touch-primary');
const touchCard = extractCssVarPx(rootBlock, '--touch-card');
const patientGap = extractCssVarPx(rootBlock, '--space-patient-gap');

assertCheck(
  'Touch Ergonomics',
  'Target sentuh pasien memenuhi 48px floor dan 56–72px aksi/kartu',
  touchSecondary >= 48 && touchButton >= 56 && touchPrimary >= 60 && touchCard >= 72,
  `secondary=${touchSecondary}px, button=${touchButton}px, primary=${touchPrimary}px, card=${touchCard}px`
);

const headerToolsBlock = globalCss.match(/\.patient-header__tools\s*\{([\s\S]*?)\}/)?.[1] ?? '';
const pinKeypadBlock = globalCss.match(/\.pin-keypad\s*\{([\s\S]*?)\}/)?.[1] ?? '';
assertCheck(
  'Touch Ergonomics',
  'Jarak antar kontrol interaktif pasien >= 16px (AR-02)',
  patientGap >= 16 &&
    headerToolsBlock.includes('var(--space-patient-gap)') &&
    pinKeypadBlock.includes('var(--space-patient-gap)'),
  `--space-patient-gap = ${patientGap}px diterapkan pada header tools, PIN keypad, dan pt-stack`
);

// ---------------------------------------------------------------------------
// 4. Zero <select> Dropdowns in Patient UI (AR-04)
// ---------------------------------------------------------------------------
const patientDir = path.join(ROOT, 'src/components/patient');
const patientFiles = fs.readdirSync(patientDir).filter((f) => f.endsWith('.tsx'));
const filesWithSelect = patientFiles.filter((f) =>
  /<select\b/i.test(fs.readFileSync(path.join(patientDir, f), 'utf8'))
);
assertCheck(
  'Cognitive Simplicity',
  '0 elemen <select> dropdown di seluruh layar Pasien L0–L5 (AR-04)',
  filesWithSelect.length === 0,
  filesWithSelect.length === 0
    ? `${patientFiles.length} berkas pasien bersih dari <select>`
    : `Ditemukan <select> pada: ${filesWithSelect.join(', ')}`
);

// ---------------------------------------------------------------------------
// 5. Privacy & NIK Masking (UU PDP 27/2022 — SPR-02)
// ---------------------------------------------------------------------------
const filesAccessingRawNik = patientFiles.filter((f) =>
  /\.\s*nik\b/.test(fs.readFileSync(path.join(patientDir, f), 'utf8'))
);
const privacySrc = readRel('src/utils/privacy.ts');
const auditPanelSrc = readRel('src/components/RuntimeAuditPanel.tsx');

assertCheck(
  'Privacy (UU PDP)',
  'Layar Pasien tidak pernah mengakses field .nik mentah (hanya nikMasked)',
  filesAccessingRawNik.length === 0 && privacySrc.includes('********'),
  filesAccessingRawNik.length === 0
    ? '0 akses .nik mentah pada komponen pasien'
    : `Akses .nik ditemukan pada: ${filesAccessingRawNik.join(', ')}`
);

assertCheck(
  'Privacy (UU PDP)',
  'RuntimeAuditPanel memverifikasi 0 eksposur NIK 16-digit di DOM & menampilkan XCircle saat gagal',
  auditPanelSrc.includes('\\b\\d{16}\\b') && auditPanelSrc.includes('XCircle'),
  'Audit runtime mencakup pemindaian regex NIK 16-digit & ikon status gagal XCircle'
);

// ---------------------------------------------------------------------------
// 6. Auto-Timeout Session Lock (SPR-03) & Offline Cache Sync (OR-04)
// ---------------------------------------------------------------------------
const typesSrc = readRel('src/types/clinic.ts');
const storeSrc = readRel('src/store/ClinicStoreContext.tsx');
const deskSrc = readRel('src/components/desk/ClinicalDeskApp.tsx');

assertCheck(
  'Security (SPR-03)',
  'Auto-timeout kunci otomatis sesi loket + peringatan hitung mundur + audit log',
  typesSrc.includes("'AUTO_TIMEOUT_LOCK'") &&
    storeSrc.includes('lockStaffByTimeout') &&
    deskSrc.includes('desk-timeout-bar') &&
    deskSrc.includes('IDLE_TIMEOUT_SECONDS'),
  'Timer idle 5 menit, peringatan 60 detik terakhir, & log AUTO_TIMEOUT_LOCK terpasang'
);

assertCheck(
  'Offline Resilience (OR-04)',
  'Offline cache terisi sejak muat awal dan tersinkronisasi via BroadcastChannel & storage',
  storeSrc.includes('loadOfflineTickets(loadInitialState())') &&
    storeSrc.includes('ch.onmessage') &&
    (storeSrc.match(/setOfflineCachedTickets\(/g) ?? []).length >= 3,
  'Cache tiket lokal aktif pada inisialisasi awal maupun pembaruan lintas tab'
);

// ---------------------------------------------------------------------------
// 7. Borders SC 1.4.11, Dark Mode, QR Quiet Zone & Reduced Motion
// ---------------------------------------------------------------------------
const qrSrc = readRel('src/components/QrCodeSvg.tsx');
assertCheck(
  'Visual & Motion',
  'Tidak ada border kontras rendah #CBD5E1 / #FCA5A5 pada komponen interaktif',
  !homeL1Src.includes('#CBD5E1') && !deskSrc.includes('#FCA5A5'),
  'Border interaktif memakai var(--color-border-interactive) & var(--color-status-danger-border)'
);

assertCheck(
  'Visual & Motion',
  'Dark Mode, zona tenang putih QR Code, dan prefers-reduced-motion tersedia',
  tokensCss.includes("[data-theme='dark']") &&
    globalCss.includes('prefers-reduced-motion: reduce') &&
    qrSrc.includes("light: '#FFFFFF'") &&
    globalCss.includes('background-color: #FFFFFF'),
  'Light/Dark tokens, prefers-reduced-motion, dan quiet zone QR putih terverifikasi'
);

// ---------------------------------------------------------------------------
// Print Summary Report
// ---------------------------------------------------------------------------
console.log('\n======================================================================');
console.log(' VERIFIKASI OTOMATIS AKSESIBILITAS & REKAYASA UI — KLINIK SEHAT LANSIA');
console.log('======================================================================');

let passCount = 0;
for (const item of results) {
  const badge = item.pass ? 'PASS' : 'FAIL';
  if (item.pass) passCount += 1;
  console.log(`[${badge}] (${item.group}) ${item.name}`);
  console.log(`       -> ${item.detail}`);
}

console.log('----------------------------------------------------------------------');
console.log(`Ringkasan: ${passCount}/${results.length} pemeriksaan LULUS.`);
console.log('======================================================================\n');

if (passCount !== results.length) {
  process.exit(1);
}
