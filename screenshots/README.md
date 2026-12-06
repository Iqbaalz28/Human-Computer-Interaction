# Tangkapan Layar Prototipe — Klinik Sehat Lansia

Direktori ini berisi tangkapan layar resolusi tinggi (`2x`) seluruh antarmuka prototipe interaktif Fase 7 (pasca perbaikan 8 temuan audit aksesibilitas & penyelarasan visual minimalis klinis *Light/Dark Mode* terinspirasi prinsip desain Apple) yang terpisah dari kode sumber (`prototype/`) dan naskah laporan (`docs_penelitian/`).

## Daftar Tangkapan Layar

| No | File | Peran / Layar | Viewport | Keterangan |
|---:|---|---|---:|---|
| 1 | [01_desktop_split_sync.png](./01_desktop_split_sync.png) | Split Sync (`L1` + `P1`) | `1280×820` | Tampilan berdampingan Aplikasi Pasien dan Meja Pelayanan Loket tersinkron *real-time*. |
| 2 | [02_mobile_pasien_l0_login_pin.png](./02_mobile_pasien_l0_login_pin.png) | Mode Pasien `L0` (*Light*) | `412×880` (penuh) | Pemilihan peran Pasien/Pendamping, persetujuan data UU PDP, dan keypad PIN besar berjarak `16px`. |
| 3 | [03_mobile_pasien_l1_beranda.png](./03_mobile_pasien_l1_beranda.png) | Mode Pasien `L1` (*Light*) | `412×880` (penuh) | Beranda Pasien: tombol utama *Daftar Periksa Baru*, kartu tiket aktif `L-10`, dan akses cepat *Mode Gelap* / `A+` / *Baca*. |
| 4 | [04_mobile_pasien_l2_pilih_poli.png](./04_mobile_pasien_l2_pilih_poli.png) | Mode Pasien `L2` (*Light*) | `412×880` (penuh) | Langkah 1 dari 3: Pemilihan poliklinik tanpa *dropdown* (`0 <select>`) dengan ikon teal & status terpilih tegas. |
| 5 | [05_mobile_pasien_l3_pilih_jadwal.png](./05_mobile_pasien_l3_pilih_jadwal.png) | Mode Pasien `L3` (*Light*) | `412×880` (penuh) | Langkah 2 dari 3: Pilihan hari dan blok sesi (*Sisa sedikit* vs *Kuota penuh* non-warna). |
| 6 | [06_mobile_pasien_l4_konfirmasi.png](./06_mobile_pasien_l4_konfirmasi.png) | Mode Pasien `L4` (*Light*) | `412×880` (penuh) | Langkah 3 dari 3: Layar ringkasan dan konfirmasi mandiri sebelum pemesanan. |
| 7 | [07_mobile_pasien_l5_tiket_qr.png](./07_mobile_pasien_l5_tiket_qr.png) | Mode Pasien `L5` (*Light*) | `412×880` (penuh) | Kartu tiket digital antrean `G-01`, QR Code, NIK tersamar (`3273********0004`), status antrean, dan panduan bawaan. |
| 8 | [08_mobile_pasien_l5_offline_aplus.png](./08_mobile_pasien_l5_offline_aplus.png) | Mode Pasien `L5` (`A+` + Offline) | `412×880` (penuh) | Verifikasi pembesaran huruf **A+** (`22px`) dan akses tiket *offline cache* tanpa internet. |
| 9 | [09_mobile_pasien_modal_bantuan.png](./09_mobile_pasien_modal_bantuan.png) | Modal Bantuan Loket | `412×880` | Dialog panduan kontekstual, baca suara panduan, dan eskalasi telepon petugas loket. |
| 10 | [10_desktop_loket_p1_antrean.png](./10_desktop_loket_p1_antrean.png) | Meja Loket `P1` (Antrean) | `1280×820` (penuh) | Konsol petugas: strip metrik, pemanggilan aktif, verifikasi QR, dan tabel antrean terpadu. |
| 11 | [11_desktop_loket_kuota_darurat.png](./11_desktop_loket_kuota_darurat.png) | Meja Loket (Kuota) | `1280×820` (penuh) | Pengaturan kuota sesi harian dan tombol penutupan darurat poli. |
| 12 | [12_desktop_loket_catatan_audit.png](./12_desktop_loket_catatan_audit.png) | Meja Loket (Audit Log) | `1280×820` (penuh) | Jejak aktivitas loket otomatis (*timestamp* & ID petugas) yang tidak dapat dihapus manual. |
| 13 | [13_desktop_loket_p2_modal_walkin.png](./13_desktop_loket_p2_modal_walkin.png) | Meja Loket `P2` (Walk-in) | `1280×820` | Modal pendaftaran pasien baru/*walk-in* dengan pengecekan NIK dan penerbitan PIN aktivasi. |
| 14 | [14_desktop_audit_wcag_runtime.png](./14_desktop_audit_wcag_runtime.png) | Audit Runtime WCAG 2.2 | `1280×820` | Pemeriksaan *bounding box* target sentuh DOM, *reflow*, dan rasio kontras matematis token warna. |
| 15 | [15_mobile_pasien_modal_berbagi.png](./15_mobile_pasien_modal_berbagi.png) | Modal Berbagi Keluarga | `412×880` | Ringkasan pesan aman privasi (NIK tersamarkan, tanpa diagnosis medis) dengan tombol Salin & WhatsApp. |
| 16 | [16_mobile_pasien_modal_suara.png](./16_mobile_pasien_modal_suara.png) | Modal Daftar dengan Suara | `412×880` | Asisten suara opsional dengan pratinjau transkrip terstruktur sebelum lanjut ke ringkasan. |
| 17 | [17_mobile_pasien_l1_dark_mode.png](./17_mobile_pasien_l1_dark_mode.png) | Mode Pasien `L1` (*Dark Mode*) | `412×880` (penuh) | Verifikasi *Dark Mode* WCAG 2.2 AAA (`>= 9.01:1`) pada beranda pasien. |
| 18 | [18_mobile_pasien_l5_tiket_dark_mode.png](./18_mobile_pasien_l5_tiket_dark_mode.png) | Mode Pasien `L5` (*Dark Mode*) | `412×880` (penuh) | Verifikasi tiket digital *Dark Mode* dengan zona tenang putih murni (`#FFFFFF`) pada QR Code agar pemindai loket tetap andal. |
| 19 | [19_mobile_pasien_l1_zoom200.png](./19_mobile_pasien_l1_zoom200.png) | Mode Pasien `L1` (*Zoom 200%*) | `412×880` (penuh) | Verifikasi pembesaran teks 200% (`36px` body — WCAG SC 1.4.4) dengan `0` *horizontal overflow*. |
