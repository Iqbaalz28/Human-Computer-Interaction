# BAB IV
# HASIL DAN PEMBAHASAN

---

## 4.1 Hasil Kajian Literatur Terstruktur

Kajian literatur terstruktur yang dilaksanakan berdasarkan protokol pada Subbab 3.4 menghasilkan korpus tervalidasi sebanyak **31 kelompok sumber ilmiah dan institusional (38 entri bibliografi APA edisi ke-7)** yang tersebar pada lima klaster penelitian, sekaligus mengeliminasi referensi non-ilmiah serta studi di luar domain yang sebelumnya tercampur pada draf awal. Ringkasan distribusi dan sintesis temuan utama per klaster disajikan pada Tabel 4.1.

**Tabel 4.1 Ringkasan Hasil Sintesis Kajian Literatur Terstruktur**

| Klaster Literatur | Jumlah Sumber | Sumber Kunci Terverifikasi | Sintesis Temuan Utama untuk Perancangan |
|---|---:|---|---|
| **1. Reservasi Klinik, Antrean, Waktu Tunggu & Kios/APM** | 8 | Zhao et al. (2017); Toga-Sato et al. (2021); Utami et al. (2026); Wu et al. (2023); Shih & Chiu (2023); Abbasi et al. (2024); Djuhaeni & Rohaeni (2026); Fadlilah et al. (2026) | Reservasi daring menekan waktu tunggu dan beban staf, tetapi kepuasan lebih ditentukan oleh *perceived waiting time* yang dimediasi transparansi antrean. Kualitas UI memengaruhi penerimaan terminal medis lansia ($\beta=0{,}89$ pada PE; $\beta=0{,}81$ pada EE), namun absennya panduan dan bantuan petugas memicu *avoidance*. |
| **2. Bukti Empiris *Benchmark* Kesehatan Indonesia** | 6 | Handasari et al. (2024); Hawini et al. (2022); Aziza & Ristriani (2023); Septarina et al. (2025); Kushendriawan et al. (2021); Prihatni et al. (2024) | Mobile JKN meraih SUS $60{,}9 \pm 13{,}47$ (*Low Marginal*/Grade F) dan UEQ *Below Average*; redesain khusus lansia menaikkan SUS +46%. SATUSEHAT memiliki 2 isu *Error Prevention* dan 1 isu *Help & Documentation*. Halodoc meraih SUS $78{,}8$ (*Good*) tetapi tetap menyisakan friksi tugas dan transaksi pembayaran. |
| **3. *Elderly-Centered UX*, MOLD-US, CLT & Ergonomi Sentuh** | 13 | Wildenbos et al. (2018); Baxter et al. (2025); Jin et al. (2007); Yeh (2025); Petrovčič et al. (2018); Morey et al. (2019); Pan & Dong (2026); Wang et al. (2026); Arslan et al. (2026); Ha et al. (2023); Park et al. (2024); Yang et al. (2024); James et al. (2026) | Empat hambatan MOLD-US (*Cognition, Perception, Physical Ability, Motivation*) menuntut eliminasi *extraneous cognitive load*, *single-task focus*, tombol besar (~16 mm optimal pada Yeh, 2025) berjarak renggang, ikon wajib berlabel teks, menu beranda terbatas ($\le 5$), peran *caregiver*, serta *assisted onboarding*. |
| **4. Privasi, Autentikasi Lansia & Regulasi RI** | 3 | Grindrod et al. (2018); UU No. 27/2022 (Republik Indonesia, 2022); Permenkes No. 24/2022 (Kementerian Kesehatan RI, 2022) | Lansia menghargai privasi tetapi rentan gagal pada sensor biometrik geser; PIN mencatat kesalahan terendah ($0{,}02$/percobaan). UU PDP mewajibkan persetujuan eksplisit (Pasal 20) atas Data Pribadi Spesifik kesehatan & biometrik (Pasal 4); Permenkes 24/2022 mewajibkan kerahasiaan, integritas, ketersediaan (Pasal 29) & hak akses berbasis peran (Pasal 30). |
| **5. Standar Resmi, Evaluasi *Usability* & Demografi BPS** | 8 | W3C WCAG 2.2 (2023); ISO 9241-11 (2018); ISO 9241-210 (2019); Wang et al. (2022); Brooke (1996); Bangor et al. (2009); Zhou et al. (2019); BPS (2025) | BPS 2025 mencatat 11,93% lansia, 46,96% rawat jalan (97,78% jaminan BPJS), 61,41% pendidikan $\le$ SD, dan 65,87% belum mengakses internet. WCAG 2.2 menetapkan SC 1.4.6 (7:1 AAA), SC 2.5.8/2.5.5 (*Target Size*), dan SC 3.3.8 (*Accessible Authentication*). Evaluasi lansia perlu mengombinasikan metrik kinerja + SUS/MAUQ/NASA-TLX adaptif. |

---

## 4.2 Hasil Analisis Komparatif Produk *Benchmark*

Evaluasi dilakukan terhadap empat produk operasional di Indonesia (**Mobile JKN**, **SATUSEHAT Mobile**, **Halodoc**, dan **APM/Kios Rawat Jalan Faskes**) dengan memisahkan secara tegas bukti kematangan implementasi produksi (tanpa mengklaim tingkat kematangan organisasi CMMI karena tidak tersedia asesmen formal publik) dari hasil evaluasi 11 dimensi UX.

### 4.2.1 Ringkasan Kematangan Implementasi Produksi (6 Indikator Terpisah)

Keempat sistem *benchmark* telah melampaui tahap prototipe dan terbukti beroperasi pada lingkungan produksi nyata (*production deployment*) dengan basis pengguna luas serta integrasi institusional (Mobile JKN pada *bridging* Antrean Online FKTP/FKRTL; SATUSEHAT Mobile pada ekosistem RME/FHIR nasional berdasarkan Permenkes No. 24/2022; Halodoc pada jaringan RS/klinik swasta; dan APM pada SIMRS/BPJS rumah sakit). Namun demikian, **kematangan produksi tidak berkorelasi otomatis dengan *usability* maupun aksesibilitas bagi lanjut usia**: tidak ditemukan bukti audit kepatuhan WCAG 2.2 publik pada keempat produk, dan data kuantitatif menunjukkan masih adanya kesenjangan pengalaman pengguna yang signifikan pada kelompok lansia.

### 4.2.2 Ringkasan Matriks Komparatif 11 Dimensi UX dan Peluang Perbaikan

**Tabel 4.2 Sintesis Perbandingan Empat Produk *Benchmark* dan Implikasi Desain**

| Produk *Benchmark* | Kekuatan Terbukti | Kelemahan Berbasis Bukti Kredibel | Relevansi bagi Lansia | Peluang Perbaikan yang Diterapkan pada Rancangan |
|---|---|---|---|---|
| **Mobile JKN** | Integrasi *bridging* Antrean Online nasional & transparansi nomor/sisa kuota *real-time*. | SUS $60{,}9 \pm 13{,}47$ (*Low Marginal*/Grade F), UEQ *Below Average* ($N=370$; Handasari et al., 2024); menu kompleks, huruf/ikon kecil, navigasi dalam (Hawini et al., 2022; Aziza & Ristriani, 2023). | Beban kognitif tinggi, istilah birokratis (FKTP/FKRTL/SEP), dan kendala verifikasi/login. | Pertahankan transparansi status antrean, tetapi isolasi ke beranda berdedikasi (3–4 aksi utama), bahasa sehari-hari, huruf $\ge 16$–$18$ sp, dan autentikasi non-biometrik. |
| **SATUSEHAT Mobile** | Tata kelola RME resmi Kemenkes berbasis NIK & standar FHIR (Permenkes 24/2022). | Evaluasi heuristik 5 pakar mengungkap **2 isu *Error Prevention*** dan **1 isu *Help & Documentation*** (Septarina et al., 2025). *(Bukan sistem antrean langsung—dievaluasi sesuai perannya).* | Kurangnya pencegahan kesalahan & panduan bantuan meningkatkan rasa cemas saat kendala muncul. | Terapkan integritas identitas NIK & kontrol akses berbasis peran, ditambah layar konfirmasi eksplisit serta tombol bantuan loket persisten di seluruh halaman. |
| **Halodoc** | UX umum baik (SUS $78{,}8$, Prihatni et al., 2024; UEQ baik, Kushendriawan et al., 2021) & *Buat Janji Offline* responsif. | *Usability testing* menemukan friksi alur tugas (Kushendriawan et al., 2021) serta catatan perbaikan pada fitur rekam medis & **alur pembayaran** (Prihatni et al., 2024). | Katalog layanan komersial & langkah transaksi/asuransi menambah *extraneous cognitive load*. | Adopsi kejelasan visual dan umpan balik cepat, tetapi eliminasi 100% iklan, promosi, dan transaksi pembayaran komersial dari alur reservasi klinik. |
| **APM / Kios Faskes Indonesia** | Beroperasi nyata di banyak RS, terintegrasi SIMRS/BPJS, & memangkas antrean loket konvensional (Djuhaeni & Rohaeni, 2026). | Ketidaksesuaian UI dengan literasi baca, **absennya media panduan pada mesin** (Fadlilah et al., 2026), **kegagalan biometrik lansia**, serta butuh petugas pendamping (Djuhaeni & Rohaeni, 2026; Shih & Chiu, 2023). | Tekanan antrean belakang di lobi RS memicu kepanikan dan perilaku menghindar (*avoidance*). | Pindahkan reservasi ke rumah (asinkron, tanpa tekanan waktu), percepat *check-in* loket via pemindaian QR oleh petugas, dan sediakan jalur *walk-in* resmi. |

*Catatan Transparansi Bukti:* Pengukuran teknis presisi seperti rasio kontras piksel dan jumlah ketukan pada rilis terbaru tahun 2026 dari ketiga aplikasi seluler *benchmark* dicatat sebagai aspek yang belum dapat dibuktikan dari literatur sekunder semata dan memerlukan observasi langsung perangkat uji apabila dilakukan audit versi mutakhir.

---

## 4.3 Hasil Identifikasi Kebutuhan Pengguna

### 4.3.1 *Evidence-Based Proto-Persona*

Selaras dengan metodologi *secondary research* pada Bab III, disusun tiga ***Evidence-Based Proto-Persona*** yang dibangun murni dari data statistik resmi BPS (2025) dan temuan literatur empiris (*bukan hasil wawancara lapangan*):

**Tabel 4.3 *Evidence-Based Proto-Persona* Tiga Aktor Sistem**

| Atribut | Proto-Persona 1: Pasien Lansia Mandiri/Semi-Mandiri | Proto-Persona 2: Pasien Lansia Terbatas & Pendamping (*Caregiver*) | Proto-Persona 3: Petugas Administrasi Loket Klinik |
|---|---|---|---|
| **Basis Bukti** | BPS (2025: lansia muda 60–69 thn, 60,07% pengguna HP, rata-rata sekolah 6,03 thn, 97,78% jaminan BPJS); Wildenbos et al. (2018) | BPS (2025: 65,87% tak akses internet, 47,77% tak pakai HP, lansia 80+ hanya 12,17% internet, disabilitas 60,30% keluhan kesehatan); Wang et al. (2026); Ha et al. (2023) | Abbasi et al. (2024); Djuhaeni & Rohaeni (2026); Fadlilah et al. (2026); Permenkes No. 24/2022 |
| **Profil Singkat** | Usia 63–69 tahun, rutin kontrol rawat jalan bulanan, memakai ponsel Android untuk WhatsApp, mengalami presbiopia dan akurasi sentuh menurun. | Pasien usia $\ge 75$ tahun atau berliterasi digital sangat rendah/tanpa ponsel, didampingi anak/keluarga usia produktif saat mendaftar atau mengantar ke klinik. | Staf front-desk klinik/puskesmas yang melayani puluhan pasien pagi hari sekaligus menangani verifikasi identitas, pemanggilan antrean, dan pasien *walk-in*. |
| **Tujuan Utama** | Mendaftar poliklinik dari rumah secara mandiri tanpa salah tekan, mengetahui posisi antrean, dan tidak menunggu terlalu lama di klinik. | Mendaftarkan orang tua dari jauh dengan cepat, menyimpan/mengirim bukti antrean secara aman, atau tetap terlayani di loket tanpa ponsel. | Memverifikasi kedatangan pasien dalam hitungan detik, menghindari entri data ganda, dan menjaga ketertiban antrean daring maupun *walk-in*. |
| **Hambatan Kritis (*Pain Points*)** | Takut salah tombol, bingung dengan menu padat & istilah birokratis (FKTP/SEP), gagal verifikasi biometrik/sandi rumit, panik jika harus mengetik panjang. | Khawatir data pribadi orang tua (NIK/medis) tersebar bila dibagikan; lansia tanpa ponsel kerap bingung di mesin APM tanpa bantuan petugas. | Beban entri manual berulang di jam sibuk, kebingungan pasien yang belum *check-in*, dan *portal fatigue* jika antarmuka loket terpecah-pecah. |

### 4.3.2 *User Journey Map* Sistem Reservasi dan Antrean Klinik (*End-to-End*)

**Tabel 4.4 Pemetaan *User Journey* Lintas Tahap Pelayanan**

| Tahap Perjalanan | Aktivitas Pasien Lansia / *Caregiver* | Aktivitas Petugas Loket | Titik Risiko / Friksi Kritis | Solusi Desain Terlacak |
|---|---|---|---|---|
| **1. Pra-Kunjungan (Aktivasi Pertama di Klinik)** | Datang pertama kali membawa KTP & Kartu BPJS; dibantu pendaftaran akun. | Input data terstruktur (NIK, nama, tgl lahir, kontak keluarga) + *duplicate check* (`OR-02`). | Lansia enggan mengetik 16 digit NIK & membuat sandi rumit. | *Assisted first-time onboarding* di loket + login aksesibel PIN/sesi persisten (`AR-06`, `SPR-01`). |
| **2. Reservasi Mandiri dari Rumah (Asinkron)** | Membuka aplikasi (atau dibantu anak), memilih poliklinik, hari & sesi, lalu konfirmasi. | Memantau daftar reservasi masuk & kapasitas kuota sesi di *Clinical Desk*. | *Visual clutter*, *dropdown* bertingkat, kecemasan slot menit sempit, salah tekan. | Alur linier 3 langkah berbasis kartu visual besar, blok sesi Pagi/Siang, layar ringkasan konfirmasi (`FR-01`, `FR-02`, `UXR-02`). |
| **3. Persiapan & Perjalanan ke Klinik** | Mengecek tiket digital, membaca daftar dokumen wajib, & memantau status antrean. | Mengelola jadwal darurat (jika dokter berhalangan) dan pembaruan status antrean. | Lupa membawa KTP/BPJS, sinyal internet lemah di perjalanan, tiket hilang saat aplikasi tertutup. | Kotak panduan 3 poin wajib bawa (`UXR-04`), simpan galeri/bagikan aman tanpa NIK utuh (`FR-05`, `SPR-02`), & *offline cache* tiket (`OR-04`). |
| **4. Kedatangan & *Check-in* Loket (Sinkron)** | Menunjukkan layar tiket QR/nomor besar ke Loket (atau mendaftar *walk-in* bila tanpa HP). | Memindai QR Code (`\le 15` detik) atau input pasien *walk-in* ke antrean terpadu (`FR-04`, `FR-07`, `OR-01`). | Gagal pindai biometrik seperti di APM, antrean menumpuk, panik di depan mesin. | *Check-in* berbantuan petugas via QR/nomor tiket (tanpa biometrik wajib) + jalur *walk-in* resmi (`FR-04`, `OR-01`). |
| **5. Ruang Tunggu & Pemanggilan Poli** | Menunggu di ruang tunggu sambil memantau nomor sedang dilayani & menerima notifikasi panggil. | Menekan aksi *Panggil Berikutnya* / *Panggil Ulang* / *Selesai* pada tabel antrean. | Kecemasan ketidakpastian tunggu (*perceived waiting time*), terlewat panggilan karena gangguan dengar/lihat. | Status antrean *real-time* transparan + notifikasi multimodal visual besar, teks, haptik/suara opsional (`FR-03`, `AR-05`, `UXR-03`). |

---

## 4.4 Hasil Analisis Kebutuhan Sistem (*Evidence Traceability Matrix*)

Berdasarkan sintesis literatur (Subbab 4.1), analisis *benchmark* (Subbab 4.2), dan kebutuhan pengguna (Subbab 4.3), ditetapkan **33 spesifikasi kebutuhan sistem** dalam enam kategori yang memiliki keterlacakan penuh (rincian lengkap delapan rantai keterlacakan terdokumentasi pada berkas kerja Fase 5). Ringkasan seluruh 33 *requirements* disajikan pada Tabel 4.5.

**Tabel 4.5 Ringkasan 33 Spesifikasi Kebutuhan Sistem Berbasis Bukti**

| Kategori | Kode & Ringkasan Spesifikasi Kebutuhan | Sumber Utama |
|---|---|---|
| ***Functional* (`FR`, 8 item)** | **`FR-01`** Beranda datar maks. 3–4 aksi inti tanpa *drawer*; **`FR-02`** Wizard reservasi linier 3 langkah berbasis kartu visual (tanpa *dropdown* bertingkat & teks bebas); **`FR-03`** Kartu status antrean aktif & transparansi sisa antrean *real-time*; **`FR-04`** Tiket digital bernomor besar + QR Code + cadangan pencarian loket; **`FR-05`** Simpan ke galeri & berbagi ringkasan tiket aman ke keluarga/*caregiver*; **`FR-06`** Tombol persisten *"Butuh Bantuan? Hubungi Loket"* (panduan + telepon langsung); **`FR-07`** Portal Petugas Loket (*walk-in*, *duplicate check*, filter antrean *real-time*, *check-in*, manajemen kuota); **`FR-08`** Opsi bantuan suara (*read-aloud* / *voice input* *opt-in*) dengan pratinjau konfirmasi visual. | Zhao et al. (2017); Toga-Sato et al. (2021); Utami et al. (2026); Djuhaeni & Rohaeni (2026); Wang et al. (2026); Septarina et al. (2025); Abbasi et al. (2024); Yang et al. (2024) |
| ***Usability* (`UR`, 5 item)** | **`UR-01`** Target efektivitas kemandirian reservasi (TCR $\ge 85\%$ pada uji lanjutan); **`UR-02`** Target *usability* subjektif (SUS $\ge 75$, MAUQ $\ge 4{,}0/5{,}0$); **`UR-03`** Pencegahan kesalahan proaktif (ringkasan konfirmasi, validasi *inline*, cegah *double-booking/double-tap*, tombol *Kembali/Ubah Jadwal*); **`UR-04`** Ikon wajib berlabel teks bahasa sehari-hari (tanpa akronim birokratis); **`UR-05`** Konsistensi posisi navigasi & tombol primer lintas layar untuk mendukung *memorability*. | ISO 9241-11 (2018); Wang et al. (2022); Brooke (1996); Bangor et al. (2009); Zhou et al. (2019); Pan & Dong (2026); Morey et al. (2019); Petrovčič et al. (2018) |
| ***Accessibility* (`AR`, 6 item)** | **`AR-01`** Kontras warna WCAG 2.2 AAA ($\ge 7{:}1$ teks utama; $\ge 4{,}5{:}1$ teks besar/sekunder); **`AR-02`** Target sentuh $\ge 48$–$56$ dp dengan jarak antar-elemen $\ge 16$ dp; **`AR-03`** Tipografi *sans-serif* legibilitas tinggi ($\ge 16$–$18$ sp isi, $\ge 28$–$36$ sp nomor antrean), sakelar **A/A+**, & *scaling* 200% tanpa *clipping*; **`AR-04`** Operasi ketukan tunggal (*single-tap only*, tanpa wajib *swipe/long-press/pinch*); **`AR-05`** Penanda status non-warna (warna + ikon + teks + haptik/suara opsional); **`AR-06`** Autentikasi aksesibel tanpa CAPTCHA/sandi rumit (PIN besar / verifikasi loket / sesi persisten aman). | W3C WCAG 2.2 (2023); Wildenbos et al. (2018); Jin et al. (2007); Yeh (2025); Hawini et al. (2022); Grindrod et al. (2018) |
| ***User Experience* (`UXR`, 5 item)** | **`UXR-01`** 100% bebas iklan, spanduk promosi, dan fitur komersial; **`UXR-02`** Blok sesi realistis (Pagi/Siang) + indikator progres (*Langkah 1 dari 3*) untuk meredam kecemasan waktu; **`UXR-03`** Umpan balik visual instan ($< 150$ ms) & *loading* stabil tanpa pergeseran tata letak; **`UXR-04`** Kotak panduan *"Yang Perlu Dibawa & Dilakukan"* maks. 3 poin pada tiket; **`UXR-05`** Kerapatan data rapi, pintasan *keyboard/Tab*, & dukungan *QR scanner* pada Portal Petugas. | Baxter et al. (2025); Wu et al. (2023); Shih & Chiu (2023); Pan & Dong (2026); Abbasi et al. (2024); Prihatni et al. (2024) |
| ***Security & Privacy* (`SPR`, 5 item)** | **`SPR-01`** Ringkasan persetujuan data berbahasa sederhana (*plain-language opt-in consent*); **`SPR-02`** Minimasi data & masking NIK (tanpa NIK utuh/diagnosis) pada tiket dan berbagi WhatsApp; **`SPR-03`** Kontrol akses berbasis peran (*Role-Based Access Control*) & *auto-timeout* akun petugas; **`SPR-04`** Pencatatan jejak audit (*audit trail*) otomatis atas setiap perubahan data di loket; **`SPR-05`** Enkripsi transmisi (HTTPS/TLS) dan penyimpanan token aman. | UU PDP No. 27/2022 (Pasal 4, 16, 20); Permenkes No. 24/2022 (Pasal 29, 30, 32); Grindrod et al. (2018) |
| ***Operational* (`OR`, 4 item)** | **`OR-01`** Antrean terpadu daring + *walk-in* bagi lansia tanpa ponsel; **`OR-02`** Pendaftaran awal dibantu petugas (*assisted first-time onboarding*) + *auto-fill* kunjungan berikutnya; **`OR-03`** Struktur data siap interoperabilitas API (SIM-Klinik, *bridging* BPJS, SATUSEHAT FHIR); **`OR-04`** Penyimpanan lokal (*offline cache*) tiket aktif agar tetap dapat dipindai saat sinyal lemah. | BPS (2025); James et al. (2026); Shih & Chiu (2023); Permenkes No. 24/2022; Utami et al. (2026) |

---

## 4.5 Perumusan Prinsip Desain (*Design Principles*)

Dari 33 spesifikasi kebutuhan tersebut dirumuskan **tujuh Prinsip Desain** yang menjadi pedoman mutlak dalam penyusunan arsitektur informasi, *wireframe*, *design system*, dan antarmuka *high-fidelity*:

1. **P1 — Fokus Satu Tugas dan Bebas Distraksi (*Clutter-Free & Single-Task Focus*):** Setiap layar pasien hanya menuntut satu keputusan inti dengan maksimal 3–4 aksi utama di beranda serta nol elemen promosi komersial (`FR-01`, `FR-02`, `UXR-01`; Baxter et al., 2025; Ha et al., 2023).
2. **P2 — Ergonomi Sensorik dan Motorik Melampaui Standar Minimal (*Perceptual & Motor Tolerance*):** Mengompensasi presbiopia dan tremor melalui rasio kontras $\ge 7{:}1$, tipografi besar terskala 200%, target sentuh $\ge 48$–$56$ dp berjarak $\ge 16$ dp, dan operasi ketukan tunggal (`AR-01`–`AR-04`; W3C, 2023; Jin et al., 2007; Yeh, 2025).
3. **P3 — Pengenalan Bahasa Sehari-hari (*Plain-Language Recognition Over Recall*):** Seluruh ikon disertai label teks lugas tanpa jargon birokratis medis, dengan tata letak tombol yang konsisten di setiap layar (`UR-04`, `UR-05`, `AR-05`; Morey et al., 2019; Wang et al., 2022).
4. **P4 — Transparansi Antrean dan Manajemen Ekspektasi Tenang (*Calm Queue Transparency*):** Menyajikan blok sesi kunjungan yang manusiawi, status antrean *real-time*, dan instruksi praktis tiga poin untuk menurunkan *perceived waiting time* (`FR-03`, `UXR-02`, `UXR-04`; Toga-Sato et al., 2021; Utami et al., 2026).
5. **P5 — Toleransi Kesalahan dan Eskalasi Bantuan Manusia (*Fault-Tolerant & Human Escalation*):** Mencegah kesalahan fatal melalui ringkasan konfirmasi eksplisit, tombol kembali yang jelas, serta tombol hubungi petugas loket yang selalu terlihat (`FR-06`, `UR-03`, `UXR-03`; Septarina et al., 2025; Shih & Chiu, 2023).
6. **P6 — Inklusi Layanan Hibrida Lintas Peran (*Hybrid Multi-Role Ecosystem*):** Menyatukan kemandirian pasien lansia, dukungan aman *caregiver*, dan efisiensi *Clinical Desk* petugas loket (termasuk *walk-in* dan *assisted onboarding*) dalam satu alur data (`FR-04`, `FR-05`, `FR-07`, `OR-01`, `OR-02`; BPS, 2025; Abbasi et al., 2024).
7. **P7 — Privasi Sejak Rancangan dan Autentikasi Aksesibel (*Privacy-by-Design & Accessible Auth*):** Mematuhi UU PDP No. 27/2022 dan Permenkes No. 24/2022 tanpa membebani lansia dengan autentikasi rumit/biometrik wajib (`AR-06`, `SPR-01`–`SPR-05`; Grindrod et al., 2018; W3C, 2023).

---

## 4.6 Arsitektur Informasi, *Task Analysis*, dan Alur Interaksi (*User Flow*)

### 4.6.1 Arsitektur Informasi (*Information Architecture*) Dua Peran

Untuk menjaga kedalaman navigasi maksimum hanya **2 tingkat** pada mode pasien (mengatasi kritik kedalaman menu pada Mobile JKN; Hawini et al., 2022) sekaligus memberi efisiensi tinggi bagi petugas loket (Abbasi et al., 2024), struktur arsitektur informasi dirancang terpisah secara tegas menurut peran pengguna:

```mermaid
flowchart TD
    Root["Sistem Reservasi & Antrean Klinik Ramah Lansia"]
    Root --> PMode["Mode 1: Aplikasi Pasien Lansia & Pendamping<br/>(Mobile — Hirarki Datar, Maks. 2 Tingkat)"]
    Root --> SMode["Mode 2: Portal Petugas Loket / Clinical Desk<br/>(Desktop/Tablet — Kerapatan Data Terstruktur)"]

    PMode --> P0["Akses Masuk Aksesibel<br/>(PIN Besar / Aktivasi Loket / Persetujuan Data)"]
    PMode --> P1["Beranda Pasien<br/>(Ringkasan Tiket Aktif + 3 Aksi Utama + Sakelar A/A+)"]
    P1 --> P1a["Daftar Kunjungan<br/>(Langkah 1: Pilih Poli -> Langkah 2: Hari & Sesi -> Langkah 3: Konfirmasi)"]
    P1 --> P1b["Tiket & Status Antrean Saya<br/>(Nomor Besar, QR, Posisi Antrean, Panduan Bawa, Simpan/Bagikan Aman)"]
    P1 --> P1c["Bantuan & Hubungi Loket<br/>(Panduan Singkat + Panggilan Telepon Langsung)"]

    SMode --> S0["Login Staf Terverifikasi + Auto-Timeout"]
    SMode --> S1["Meja Antrean Real-Time<br/>(Filter Poli/Sesi/Status, Panggil, Panggil Ulang, Selesai)"]
    SMode --> S2["Verifikasi Check-in Loket<br/>(Scan QR Code / Cari Nomor Tiket & Nama)"]
    SMode --> S3["Pendaftaran Pasien Baru & Walk-in<br/>(Formulir Terstruktur + Duplicate Check NIK)"]
    SMode --> S4["Manajemen Kuota & Log Aktivitas<br/>(Atur Kuota Sesi, Tutup Darurat, Audit Trail)"]
```

### 4.6.2 *Hierarchical Task Analysis* (HTA) Tugas Inti

1. **Tugas 1 — Pasien Lansia Melakukan Reservasi Kunjungan Mandiri:**
   - `1.0` Buka Aplikasi $\rightarrow$ `1.1` Verifikasi sesi aktif (atau masukkan PIN numerik besar) $\rightarrow$ `1.2` Ketuk tombol utama *"Daftar Periksa"* di Beranda.
   - `2.0` Pilih Layanan Poliklinik $\rightarrow$ `2.1` Baca kartu poli berlabel + ikon (mis. *Poli Umum*, *Poli Lansia*, *Poli Gigi*) $\rightarrow$ `2.2` Ketuk 1 kartu pilihan (langsung lanjut atau ketuk tombol *"Lanjut"*).
   - `3.0` Pilih Waktu Kunjungan $\rightarrow$ `3.1` Ketuk pilihan hari (*Hari Ini*, *Besok*, atau *Pilih Hari Lain*) $\rightarrow$ `3.2` Ketuk blok sesi tersedia (*Pagi 08.00–11.00* atau *Siang 13.00–15.00* bertanda teks *"Tersedia"*).
   - `4.0` Konfirmasi & Terima Tiket $\rightarrow$ `4.1` Periksa kartu ringkasan satu layar $\rightarrow$ `4.2` Ketuk *"Ya, Pesan Jadwal Ini"* (atau *"Ubah Pilihan"* bila ingin mengoreksi) $\rightarrow$ `4.3` Simpan/bagikan tiket aman ke keluarga bila perlu.
2. **Tugas 2 — Petugas Loket Memverifikasi Kedatangan (*Check-in*) & Menangani *Walk-in*:**
   - `1.0` Terima Pasien di Loket $\rightarrow$ `1.1` Jika punya tiket daring: pindai QR Code (atau cari nomor tiket) $\rightarrow$ `1.2` Konfirmasi identitas $\rightarrow$ `1.3` Ubah status menjadi *Sudah Tiba / Menunggu Poli*.
   - `2.0` Jika Pasien Lansia *Walk-in* (Tanpa Ponsel/Belum Daftar) $\rightarrow$ `2.1` Buka modal *"Tambah Pasien Walk-in"* $\rightarrow$ `2.2` Masukkan NIK (validasi otomatis & *duplicate check*), nama, poli, sesi $\rightarrow$ `2.3` Terbitkan nomor antrean ke antrean terpadu & serahkan nomor fisik.

### 4.6.3 Alur Interaksi (*User Flow*) Sistem Hibrida *End-to-End*

```mermaid
flowchart LR
    Start(["Pasien Lansia / Pendamping"]) --> Auth{"Sudah Terdaftar &<br/>Sesi Aktif?"}
    Auth -- "Belum (Kunjungan Pertama)" --> LoketReg["Pendaftaran Awal di Loket<br/>+ Persetujuan Data (SPR-01, OR-02)"]
    Auth -- "Ya" --> Home["Beranda Pasien<br/>(FR-01)"]
    LoketReg --> Home

    Home --> Step1["Langkah 1/3:<br/>Pilih Poliklinik via Kartu Besar<br/>(FR-02, Tanpa Dropdown)"]
    Step1 --> Step2["Langkah 2/3:<br/>Pilih Hari & Blok Sesi Pagi/Siang<br/>(UXR-02)"]
    Step2 --> Step3["Langkah 3/3:<br/>Ringkasan & Konfirmasi Mandiri<br/>(UR-03)"]
    Step3 -- "Ketuk 'Ubah Pilihan'" --> Step1
    Step3 -- "Ketuk 'Ya, Pesan Jadwal'" --> Validate{"Validasi Kuota &<br/>Cegah Duplikasi"}
    Validate -- "Kuota Penuh / Ganda" --> ErrMsg["Pesan Ramah + Saran Sesi Lain<br/>+ Opsi Hubungi Loket (FR-06)"]
    ErrMsg --> Step2
    Validate -- "Berhasil" --> Ticket["Tiket Antrean Digital + QR<br/>+ Cache Luring (FR-04, OR-04)"]

    Ticket --> Share["Opsional: Simpan Galeri /<br/>Bagikan Keluarga Tanpa NIK Utuh<br/>(FR-05, SPR-02)"]
    Ticket --> Arrive["Hari Kunjungan:<br/>Tunjukkan QR di Loket Klinik"]

    Walkin(["Lansia Tanpa Ponsel<br/>(Walk-in)"]) --> DeskWalk["Petugas: Input Walk-in<br/>(FR-07, OR-01)"]
    Arrive --> DeskScan["Petugas: Scan QR / Cari Tiket<br/>+ Catat Audit Log (SPR-04)"]
    DeskWalk --> QueueRT["Antrean Terpadu Real-Time<br/>(FR-03)"]
    DeskScan --> QueueRT
    QueueRT --> Call["Petugas Tekan 'Panggil'<br/>-> Notifikasi Visual+Audio/Haptik Pasien"]
```

---

## 4.7 *Design System* dan Spesifikasi Token Aksesibilitas

Seluruh parameter visual dalam *Design System* dirancang dan diverifikasi secara matematis berdasarkan standar **WCAG 2.2** (W3C, 2023) dan literatur ergonomi layar sentuh lansia (Jin et al., 2007; Yeh, 2025; Hawini et al., 2022).

### 4.7.1 Token Warna dengan Verifikasi Matematis Kontras WCAG 2.2

Rasio kontras luminansi relatif ($L_r$) pada Tabel 4.6 dihitung secara matematis mengikuti formula standar W3C WCAG 2.2:

$$\text{Contrast Ratio} = \frac{L_1 + 0{,}05}{L_2 + 0{,}05}$$

**Tabel 4.6 Spesifikasi Token Warna dan Hasil Verifikasi Matematis Rasio Kontras WCAG 2.2**

| Token / Peran Warna | Warna Teks / Depan (Hex) | Warna Latar (Hex) | Rasio Kontras Terhitung | Status Kepatuhan WCAG 2.2 | Keterangan Penggunaan |
|---|---|---|---:|---|---|
| `color.text.primary` | `#111827` | `#FFFFFF` | **17,74 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Seluruh teks utama, judul, nomor antrean pada latar putih. |
| `color.text.primary.soft` | `#111827` | `#F8FAFC` | **16,96 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Teks utama di atas permukaan kartu abu sangat lembut. |
| `color.text.secondary` | `#334155` | `#FFFFFF` | **10,35 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Teks pendukung, keterangan sesi, sub-label (bebas abu pudar). |
| `color.action.primary` | `#FFFFFF` | `#0B3D91` | **10,04 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Tombol aksi utama (*Daftar Periksa*, *Lanjut*, *Ya, Pesan*). |
| `color.action.primary.pressed` | `#FFFFFF` | `#082D6E` | **13,04 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Umpan balik visual instan (*pressed state*) saat tombol ditekan. |
| `color.status.success` | `#14532D` | `#DCFCE7` | **8,30 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Badge *"Masih Tersedia"* / *"Berhasil"* (+ ikon centang). |
| `color.status.warning` | `#78350F` | `#FEF3C7` | **8,15 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Badge *"Menunggu"* / *"Sisa Sedikit"* (+ ikon jam/tanda seru). |
| `color.status.danger` | `#FFFFFF` | `#991B1B` | **8,31 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Tombol darurat/bantuan loket & peringatan kesalahan (+ ikon). |
| `color.status.danger.soft` | `#7F1D1D` | `#FEE2E2` | **8,20 : 1** | **Lulus AAA ($\ge 7{:}1$)** | Pesan validasi error *inline* / *"Kuota Penuh"* (+ ikon silang). |
| `color.border.card` | `#64748B` | `#FFFFFF` | **4,76 : 1** | **Lulus SC 1.4.11 ($\ge 3{:}1$)** | Batas kartu pilihan & bidang input (kontras non-teks kuat). |
| `color.focus.ring` | `#1D4ED8` | `#FFFFFF` | **6,70 : 1** | **Lulus SC 1.4.11 ($\ge 3{:}1$)** | Cincin fokus navigasi *keyboard* / *screen reader* (tebal 3 dp). |

### 4.7.2 Token Tipografi, Ukuran Target Sentuh, dan Spasi

**Tabel 4.7 Spesifikasi Tipografi dan Ergonomi Sentuhan Ramah Lansia**

| Kategori Token | Spesifikasi Rancangan | Dasar Ilmiah / Standar |
|---|---|---|
| **Jenis Huruf (*Typeface*)** | *Sans-serif* humanis berlegibilitas tinggi (**Inter** / **Atkinson Hyperlegible** / **Roboto**) dengan *x-height* tinggi dan pembeda jelas karakter `1`, `I`, `l`, `0`, `O`. | Wildenbos et al. (2018); Morey et al. (2019); `AR-03` |
| **Skala Ukuran Teks (Mode Normal / Mode A+)** | Teks isi: **18 sp / 22 sp**; Label tombol: **18–20 sp (Bold)**; Subjudul: **22 sp / 26 sp**; Judul layar: **26 sp / 30 sp**; Nomor antrean tiket: **40–48 sp (Monospace Bold)**; *line-height* $\ge 1{,}5$. | W3C WCAG 2.2 SC 1.4.4 (200% *resize*); Hawini et al. (2022); Wang et al. (2026); `AR-03` |
| **Ukuran Target Sentuh (*Touch Target*)** | Tombol aksi utama & kartu poli: tinggi minimal **56–72 dp** (lebar penuh layar pada mobile); tombol sekunder/header: minimal **48 × 48 dp** (setara zona sentuh nyaman melampaui WCAG 2.2 AA 24 px & AAA 44 px). | W3C WCAG 2.2 SC 2.5.8 & 2.5.5; Jin et al. (2007); Yeh (2025); `AR-02` |
| **Jarak Antar-Elemen (*Touch Spacing*)** | Jarak antar-tombol/kartu interaktif minimal **16 dp** (*margin/gap*); *padding* dalam kartu minimal **16–20 dp** untuk mencegah salah pencet (*accidental tap*). | Jin et al. (2007); Wildenbos et al. (2018); `AR-02` |
| **Aturan Gestur & Umpan Balik** | 100% *single-tap* + gulir vertikal standar; larangan *swipe/long-press/pinch*; perubahan visual *pressed state* $< 150$ ms + *debounce* aksi kritis 1,5 detik + haptik/suara opsional. | W3C WCAG 2.2 SC 2.5.1/2.5.7; Pan & Dong (2026); `AR-04`, `UXR-03` |

---

## 4.8 Rancangan *Low-Fidelity Wireframe* dan Spesifikasi *High-Fidelity UI*

### 4.8.1 *Low-Fidelity Wireframe* Terstruktur

Berikut adalah cetak biru tata letak (*low-fidelity wireframe*) untuk lima layar inti Aplikasi Pasien Lansia (`L1`–`L5`) dan dua layar inti Portal Petugas Loket (`P1`–`P2`) yang seluruhnya bebas dari *dropdown* bertingkat dan distraksi komersial:

#### A. Mode Pasien Lansia (Mobile — Lebar Referensi 360–412 dp)

```text
+--------------------------------------+   +--------------------------------------+
|  [L1] BERANDA PASIEN                 |   |  [L2] LANGKAH 1 DARI 3: PILIH POLI   |
+--------------------------------------+   +--------------------------------------+
|  Klinik Sehat Lansia   [A] [A+] [🔊] |   |  [← Kembali]     Langkah 1 dari 3    |
|  ----------------------------------  |   |  [=========-----------] (Progres)    |
|  Selamat Pagi, Pak Budi (66 thn)     |   |                                      |
|  Status: BPJS Aktif (Layanan Gratis) |   |  Mau periksa di poli mana hari ini?  |
|                                      |   |  (Ketuk salah satu kotak di bawah)   |
|  +--------------------------------+  |   |                                      |
|  | TIKET AKTIF HARI INI  [MENUNGGU]| |   |  +--------------------------------+  |
|  | Nomor Anda:   L-10             |  |   |  | [🩺] POLI UMUM                 |  |
|  | Sedang dilayani: L-08 (2 lagi) |  |   |  |      Periksa keluhan umum      |  |
|  | [     Lihat Tiket Saya  →     ]|  |   |  +--------------------------------+  |
|  +--------------------------------+  |   |          (jarak 16 dp)               |
|                                      |   |  +--------------------------------+  |
|  +--------------------------------+  |   |  | [❤️] POLI LANSIA / PENY. DALAM |  |
|  |  [+] DAFTAR PERIKSA BARU       |  |   |  |      Kontrol rutin, tensi, gula|  |
|  |      (Tombol Primer 64 dp)     |  |   |  +--------------------------------+  |
|  +--------------------------------+  |   |          (jarak 16 dp)               |
|          (jarak 16 dp)               |   |  +--------------------------------+  |
|  +--------------------------------+  |   |  | [🦷] POLI GIGI                 |  |
|  |  [📞] BUTUH BANTUAN?           |  |   |  |      Pemeriksaan gigi & mulut  |  |
|  |       Hubungi Petugas Loket    |  |   |  +--------------------------------+  |
|  +--------------------------------+  |   |  [📞 Butuh Bantuan? Hubungi Loket]   |
+--------------------------------------+   +--------------------------------------+

+--------------------------------------+   +--------------------------------------+
|  [L3] LANGKAH 2 DARI 3: PILIH WAKTU  |   |  [L4] LANGKAH 3 DARI 3: KONFIRMASI   |
+--------------------------------------+   +--------------------------------------+
|  [← Kembali]     Langkah 2 dari 3    |   |  [← Kembali]     Langkah 3 dari 3    |
|  [=================-------]          |   |  [==========================]        |
|                                      |   |                                      |
|  1. Pilih Hari Kunjungan:            |   |  Periksa kembali jadwal Anda:        |
|  +---------------+ +---------------+ |   |  +--------------------------------+  |
|  |  [✓] HARI INI | |     BESOK     | |   |  | Nama   : Budi Hartono          |  |
|  |  Sen, 7 Des   | |  Sel, 8 Des   | |   |  | Poli   : Poli Lansia           |  |
|  +---------------+ +---------------+ |   |  | Hari   : Senin, 7 Des 2026     |  |
|  [      Pilih Tanggal Lain        ]  |   |  | Sesi   : Pagi (08.00 - 11.00)  |  |
|                                      |   |  | Penjamin: BPJS Kesehatan       |  |
|  2. Pilih Sesi Kedatangan:           |   |  +--------------------------------+  |
|  +--------------------------------+  |   |                                      |
|  | [☀️] SESI PAGI (08.00 - 11.00)  |  |   |  +--------------------------------+  |
|  |     [✓ Masih Tersedia]         |  |   |  |  [✓] YA, PESAN JADWAL SEKARANG |  |
|  +--------------------------------+  |   |  |      (Tombol Primer 64 dp)     |  |
|          (jarak 16 dp)               |   |  +--------------------------------+  |
|  +--------------------------------+  |   |          (jarak 16 dp)               |
|  | [🌤️] SESI SIANG (13.00 - 15.00) |  |   |  +--------------------------------+  |
|  |     [✓ Masih Tersedia]         |  |   |  |  [↺] UBAH PILIHAN JADWAL       |  |
|  +--------------------------------+  |   |  +--------------------------------+  |
|  [         Lanjut  →              ]  |   |  [📞 Butuh Bantuan? Hubungi Loket]   |
+--------------------------------------+   +--------------------------------------+

+--------------------------------------+
|  [L5] TIKET ANTREAN & STATUS REALTIME|
+--------------------------------------+
|  [← Beranda]     [A] [A+] [🔊 Baca]  |
|  +--------------------------------+  |
|  | [✓ TERDAFTAR]  LOKET PRIORITAS |  |
|  |     Nomor Antrean Anda:        |  |
|  |           L - 10               |  |  <-- 44 sp Monospace Bold (#111827)
|  |   Poli Lansia • Sesi Pagi      |  |
|  |   Senin, 7 Des (08.00 - 11.00) |  |
|  |   NIK: 3273********0004        |  |  <-- Masking NIK (SPR-02)
|  |   +------------------------+   |  |
|  |   |     [ QR CODE ]        |   |  |  <-- Kontras Tinggi + Cache Offline
|  |   |   Kode: JS-0712-L10    |   |  |
|  |   +------------------------+   |  |
|  |  Sedang dilayani: L-08         |  |  <-- Transparansi Antrean (FR-03)
|  |  Sisa antrean di depan: 2 org  |  |
|  +--------------------------------+  |
|  +--------------------------------+  |
|  | YANG PERLU DIBAWA & DILAKUKAN: |  |  <-- Panduan 3 Poin (UXR-04)
|  | 1. Bawa KTP asli & Kartu BPJS  |  |
|  | 2. Tunjukkan layar ini ke Loket|  |
|  | 3. Tunggu panggilan nomor L-10 |  |
|  +--------------------------------+  |
|  [💾 Simpan ke Galeri HP (56 dp)]    |
|  [📤 Kirim ke Keluarga (Aman) 56dp]  |  <-- Tanpa NIK utuh/diagnosis (SPR-02)
|  [📞 Butuh Bantuan? Hubungi Loket]   |
+--------------------------------------+
```

#### B. Mode Petugas Administrasi Loket (*Clinical Desk* — Desktop/Tablet)

```text
+---------------------------------------------------------------------------------+
| [P1] CLINICAL DESK — LOKET PENDAFTARAN KLINIK    [Status: Real-Time] [Logout]   |
+---------------------------------------------------------------------------------+
| [Total: 18]  [Lansia 60+: 12]  [Menunggu: 7]  [Check-in: 4]  [Selesai: 7]       |
+---------------------------------------+-----------------------------------------+
| SEDANG DIPANGGIL — LOKET 1            | VERIFIKASI CHECK-IN (SCAN QR / CARI)    |
| Nomor: L-08  |  Hj. Aminah (72 thn)   | [ Scan QR / Ketik Kode Tiket / Nama  ]  |
| Poli Lansia  |  [BPJS Aktif]          | [✓ Verifikasi Check-in] [+ Walk-in Baru]|
| [🔊 Panggil Ulang] [✓ Selesai] [→Next]|                                         |
+---------------------------------------+-----------------------------------------+
| DAFTAR ANTREAN HARI INI     Filter: [Semua] [Menunggu] [Check-in] [Dipanggil]   |
|---------------------------------------------------------------------------------|
| No   | Nama Pasien     | Usia | Poli        | Sesi | Jalur   | Status    | Aksi |
| L-09 | Sudirman T.     | 74   | Poli Lansia | Pagi | Daring  | Check-in  |[Pgl] |
| L-10 | Budi Hartono    | 66   | Poli Lansia | Pagi | Daring  | Terdaftar |[Chk] |
| L-11 | Kusuma Wardani  | 70   | Poli Umum   | Pagi | Walk-in | Check-in  |[Pgl] |
+---------------------------------------------------------------------------------+

+-----------------------------------------------------+
| [P2] MODAL: DAFTARKAN PASIEN BARU / WALK-IN         |
+-----------------------------------------------------+
| NIK (16 Digit)*  : [ 3273________________ ] [Cek]   | <-- Duplicate Check
| Nama Lengkap*    : [ ____________________________ ] |
| Tanggal Lahir*   : [ DD / MM / YYYY ] (Auto Usia)   |
| Kontak Keluarga  : [ 08__________________________ ] |
| Poli & Sesi*     : [Poli Lansia ▼] [Sesi Pagi ▼]    | <-- Keyboard/Tab friendly
| [✓] Pasien menyetujui ringkasan privasi (SPR-01)    |
| [ Batal ]            [ ✓ Terbitkan Nomor Antrean ]  |
+-----------------------------------------------------+
```

### 4.8.2 Spesifikasi *High-Fidelity UI* dan Pemetaan Keterlacakan Komponen

Tabel 4.8 mendokumentasikan spesifikasi antarmuka *high-fidelity*, perilaku *4-State UI* (*Loading, Empty, Error, Success*), serta pemetaan langsung ke kode *requirements* pada Subbab 4.4. *(Implementasi kode prototipe interaktif dijalankan pada Fase 7 setelah Bab V selesai dan disetujui).*

**Tabel 4.8 Spesifikasi Layar *High-Fidelity UI* dan Keterlacakan *Requirements***

| Layar | Spesifikasi Visual *High-Fidelity* & Interaksi | Penanganan *4-State UI* & Umpan Balik | *Requirements* yang Dipenuhi |
|---|---|---|---|
| **L0 — Aktivasi & Login Aksesibel** | Kartu persetujuan data 3 poin bahasa lugas (checkbox besar 48 dp, *unchecked by default*), keypad numerik besar (56 dp per angka) untuk PIN/aktivasi kode loket, tanpa CAPTCHA. | *Error:* pesan merah kontras 8,20:1 + teks spesifik *"PIN belum sesuai, coba lagi atau hubungi loket"*. *Success:* masuk otomatis dengan sesi persisten aman. | `AR-01`, `AR-02`, `AR-06`, `SPR-01`, `SPR-03`, `OR-02` |
| **L1 — Beranda Pasien** | Header bersih dengan sakelar cepat **A/A+** dan tombol baca suara opsional (`🔊`); kartu ringkasan tiket aktif (jika ada); tombol primer besar `#0B3D91` (*Daftar Periksa*); tombol bantuan `#991B1B`. | *Loading:* kerangka *skeleton* stabil (*zero layout shift*). *Empty:* pesan ramah *"Belum ada jadwal hari ini"* + panah ke tombol daftar. | `FR-01`, `FR-06`, `FR-08`, `AR-01`–`AR-04`, `UXR-01`, `UXR-03` |
| **L2 — Pilih Poliklinik (Langkah 1/3)** | Indikator progres visual + teks *"Langkah 1 dari 3"*; daftar kartu vertikal berukuran penuh (tinggi $\ge 72$ dp, jarak 16 dp) dengan ikon deskriptif + nama poli bahasa sehari-hari + deskripsi singkat 1 baris. **Tidak menggunakan *dropdown* maupun pencarian teks bebas.** | *Selected state:* batas biru pekat 3 dp + tanda centang + latar tint lembut. *Error jaringan:* tombol *"Muat Ulang"* besar + opsi telepon loket. | `FR-02`, `UR-04`, `UR-05`, `AR-02`, `AR-04`, `UXR-02` |
| **L3 — Pilih Hari & Sesi (Langkah 2/3)** | Dua kartu besar berdampingan (*Hari Ini*, *Besok*) + tombol opsi *Pilih Hari Lain*; dua kartu blok sesi (*Pagi 08.00–11.00*, *Siang 13.00–15.00*) dengan badge status kuota non-warna (`[✓ Masih Tersedia]` hijau 8,30:1 atau `[✕ Penuh]` merah 8,20:1). | *Kuota Penuh:* kartu dinonaktifkan secara jelas disertai pesan saran *"Sesi Pagi penuh. Silakan pilih Sesi Siang atau hari Besok."* | `FR-02`, `UR-03`, `AR-01`, `AR-05`, `UXR-02` |
| **L4 — Konfirmasi Mandiri (Langkah 3/3)** | Kartu ringkasan tunggal berbatas jelas `#64748B` menampilkan 5 baris data kunci; dua tombol besar terpisah 16 dp: *"Ya, Pesan Jadwal Sekarang"* (`#0B3D91`, 64 dp) dan *"Ubah Pilihan Jadwal"* (garis tepi jelas). | *Debounce* 1,5 detik mencegah pemesanan ganda; validasi duplikasi jadwal sebelum submit; umpan balik visual + haptik halus saat sukses. | `FR-02`, `UR-03`, `UXR-03`, `AR-02` |
| **L5 — Tiket Digital & Status Antrean** | Nomor antrean 44 sp monospace di tengah; status real-time (*Sedang dilayani* & *Sisa antrean*); NIK termasking (`3273********0004`); QR Code hitam pekat di atas putih murni; kotak 3 poin *"Yang Perlu Dibawa"*; tombol simpan galeri & bagikan aman ke keluarga. | *Offline mode:* menampilkan badge tenang *"Tersimpan di HP (Bisa dipakai tanpa internet)"* sambil tetap menampilkan nomor & QR utuh. *Dipanggil:* banner kontras tinggi + nada lembut opsional. | `FR-03`, `FR-04`, `FR-05`, `AR-05`, `UXR-04`, `SPR-02`, `OR-04` |
| **P1–P2 — Portal Petugas Loket (*Clinical Desk*)** | Dashboard desktop/tablet satu layar: ringkasan metrik antrean, panel panggil aktif, input fokus otomatis untuk *QR scanner*, tombol *Tambah Walk-in*, tabel terurut prioritas lansia, serta modal form *duplicate check* NIK dengan navigasi *Tab*. | Validasi *inline* 16 digit NIK & peringatan duplikasi langsung; *debounce* 1,5 detik pada tombol panggil; pencatatan *audit log* otomatis; *auto-timeout* sesi tidak aktif. | `FR-04`, `FR-07`, `UXR-05`, `SPR-03`, `SPR-04`, `SPR-05`, `OR-01`, `OR-02`, `OR-03` |

---

## 4.9 Hasil Verifikasi Desain Berbasis Standar dan Inspeksi Analitis

Sesuai Subbab 3.8.1, rancangan spesifikasi di atas diverifikasi menggunakan tiga metode inspeksi analitis objektif (*non-user verification*).

### 4.9.1 Hasil Audit Kepatuhan Aksesibilitas WCAG 2.2 (Tingkat Spesifikasi Desain)

**Tabel 4.9 Hasil Audit Spesifikasi Desain terhadap Kriteria W3C WCAG 2.2**

| Kriteria WCAG 2.2 | Level | Ambang Standar | Spesifikasi Rancangan | Status Verifikasi Desain | Catatan Validasi Tahap Lanjut (Fase 7) |
|---|---|---|---|---|---|
| **1.4.1 *Use of Color*** | A | Tidak hanya mengandalkan warna | Seluruh badge status menggunakan kombinasi warna + ikon + teks eksplisit (`AR-05`). | **Memenuhi (Pass)** | Uji simulasi *grayscale* pada prototipe jadi. |
| **1.4.4 *Resize Text*** | AA | Perbesaran hingga 200% tanpa hilang konten | Sakelar **A/A+** + aturan tata letak fleksibel 1 kolom pada mobile (`AR-03`). | **Memenuhi (Pass)** | Wajib diuji *browser zoom* 200% & *OS Font Scale* di Fase 7. |
| **1.4.6 *Contrast (Enhanced)*** | AAA | $\ge 7{:}1$ normal; $\ge 4{,}5{:}1$ besar | Seluruh 9 pasangan teks utama/badge terhitung matematis **8,15:1 s.d. 17,74:1** (Tabel 4.6). | **Memenuhi (Pass — Terverifikasi Matematis)** | Verifikasi ulang apabila ada penyesuaian warna saat implementasi. |
| **1.4.11 *Non-text Contrast*** | AA | $\ge 3{:}1$ komponen UI & fokus | Batas kartu **4,76:1** & cincin fokus **6,70:1** (Tabel 4.6). | **Memenuhi (Pass — Terverifikasi Matematis)** | Verifikasi *focus outline* pada seluruh elemen interaktif. |
| **2.5.1 & 2.5.7 *Pointer Gestures / Dragging*** | A / AA | Operasi tanpa gestur kompleks/seret | Seluruh aksi pasien 100% *single-tap* + tombol eksplisit (`AR-04`). | **Memenuhi (Pass)** | Pastikan komponen *date picker* alternatif tidak memakai *drag/wheel* kecil. |
| **2.5.8 & 2.5.5 *Target Size*** | AA / AAA | $\ge 24\times 24$ px (AA); $\ge 44\times 44$ px (AAA) | Minimum absolut **48 × 48 dp**, aksi primer **56–72 dp**, *spacing* **$\ge 16$ dp** (`AR-02`). | **Memenuhi (Pass)** | Audit *computed bounding box* pada prototipe Fase 7. |
| **3.3.1 & 3.3.3 *Error Identification & Suggestion*** | A / AA | Identifikasi & saran perbaikan jelas | Validasi *inline* bahasa lugas + saran sesi pengganti (`UR-03`). | **Memenuhi (Pass)** | Uji kejelasan redaksi pesan kesalahan pada lansia (studi lanjutan). |
| **3.3.4 *Error Prevention*** | AA | Dapat ditinjau/dikonfirmasi sebelum kirim | Layar `L4` khusus ringkasan & konfirmasi eksplisit + tombol *Ubah Pilihan* (`UR-03`). | **Memenuhi (Pass)** | Verifikasi pencegahan *double-submit* saat simulasi. |
| **3.3.8 *Accessible Authentication*** | AA | Tanpa tes kognitif wajib (CAPTCHA/sandi rumit) | Aktivasi dibantu loket + PIN numerik besar / sesi persisten aman (`AR-06`). | **Memenuhi (Pass)** | Validasi keseimbangan keamanan & kenyamanan pada uji pengguna lanjutan. |

### 4.9.2 Hasil Inspeksi Heuristik Ramah Lansia dan *Cognitive Walkthrough* (MOLD-US)

**Tabel 4.10 Hasil *Cognitive Walkthrough* & Inspeksi Mitigasi Hambatan MOLD-US**

| Skenario Tugas Kritis | Hambatan MOLD-US yang Diuji | Evaluasi Rancangan (*Walkthrough*) | Risiko Residu (Perlu Uji Empiris Lanjutan) |
|---|---|---|---|
| **S1. Memulai reservasi dari Beranda (`L1`)** | *Cognition* (orientasi menu) & *Perception* | Hanya 1 tombol aksi primer (*Daftar Periksa*, 64 dp, kontras 10,04:1) sehingga jalur tindakan langsung dikenali tanpa pencarian. | Lansia yang baru pertama kali memakai *smartphone* mungkin masih ragu membedakan kartu *Tiket Aktif* vs tombol *Daftar Baru* — perlu validasi *first-click*. |
| **S2. Memilih poli & sesi (`L2`–`L3`)** | *Cognition* (*working memory*) & *Physical Ability* (tremor) | Pemisahan 1 keputusan per layar tanpa *dropdown* bertingkat serta kartu besar berjarak 16 dp meminimalkan kesalahan tekan dan beban memori. | Jika klinik memiliki >5 poliklinik, gulir vertikal di `L2` dapat memanjang; perlu urutan prioritas poli tersering lansia di bagian atas. |
| **S3. Mencegah salah pesan (`L4`)** | *Motivation* (takut salah) & *Error Prevention* | Layar ringkasan tunggal dengan dua tombol tegas (*Ya, Pesan* vs *Ubah Pilihan*) memberi kendali penuh sebelum data dikirim. | Redaksi tombol harus dipastikan tidak menimbulkan keraguan pada responden berpendidikan rendah. |
| **S4. Membaca status antrean & dokumen bawaan (`L5`)** | *Perception* (presbiopia) & *Cognition* | Nomor antrean 44 sp, informasi sisa antrean konkret (*"2 orang lagi"*), dan daftar 3 poin lugas menurunkan ketidakpastian waktu tunggu. | Variasi persepsi mengenai apakah estimasi menit tambahan diperlukan atau justru memicu panik jika dokter terlambat perlu diuji langsung pada pasien. |
| **S5. Meminta bantuan & berbagi tiket (`L1`–`L5`)** | *Motivation* (*avoidance*) & Privasi (UU PDP) | Tombol telepon loket selalu tersedia dan tombol bagikan keluarga menyamarkan NIK secara otomatis (`SPR-02`). | Alur izin membuka aplikasi WhatsApp/telepon bawaan OS berbeda antar-merek Android dan dapat mengejutkan sebagian lansia. |
| **S6. *Check-in* QR & *Walk-in* Loket (`P1`–`P2`)** | Efisiensi staf & inklusi lansia non-digital | Pemindaian QR langsung mengubah status antrean *real-time*; modal *walk-in* memastikan lansia tanpa ponsel tetap masuk antrean prioritas yang sama. | Kecepatan *scan* QR sangat dipengaruhi tingkat kecerahan layar ponsel lansia; jalur cadangan pencarian nama/kode tiket di `P1` menjadi vital. |

### 4.9.3 Hasil *Requirements Traceability Audit*

Pemeriksaan keterlacakan terhadap seluruh **33 *requirements*** pada Subbab 4.4 menunjukkan:
- **31 dari 33 *requirements* (`93,9%`)** telah terwujud dan terverifikasi pada tingkat spesifikasi arsitektur, *wireframe*, *design system*, dan komponen *high-fidelity* (`FR-01`–`FR-08`, `UR-03`–`UR-05`, `AR-01`–`AR-06`, `UXR-01`–`UXR-05`, `SPR-01`–`SPR-05`, `OR-01`–`OR-04`).
- **2 dari 33 *requirements* (`6,1%` — yakni `UR-01` target TCR $\ge 85\%$ dan `UR-02` target SUS $\ge 75$ / MAUQ $\ge 4{,}0$)** secara metodologis **tidak dapat diklaim terpenuhi pada penelitian ini** karena merupakan kriteria keberhasilan empiris yang hanya dapat diverifikasi melalui pelaksanaan protokol *Usability Testing* kepada pengguna nyata pada studi lanjutan (Subbab 3.8.2).

---

## 4.10 Pembahasan

Hasil perancangan dan verifikasi analitis pada penelitian ini memperlihatkan kontribusi konkret sekaligus batas validitas ilmiah yang perlu ditafsirkan secara proporsional:

1. **Penyelarasan terhadap Teori MOLD-US dan *Cognitive Load Theory*:**  
   Berbeda dari kecenderungan desain ramah lansia yang kerap mereduksi aksesibilitas menjadi sekadar pembesaran huruf, rancangan ini menerjemahkan keempat domain hambatan MOLD-US (Wildenbos et al., 2018) dan prinsip *Cognitive Load Theory* (Baxter et al., 2025) secara simultan ke dalam arsitektur sistem. Penghapusan iklan komersial dan pemecahan reservasi menjadi tiga layar berfokus satu tugas (*single-task focus*; Ha et al., 2023) secara langsung menekan *extraneous cognitive load*; kombinasi kontras WCAG 2.2 AAA ($\ge 8{,}15{:}1$ hingga $17{,}74{:}1$) dan target sentuh $\ge 48$–$56$ dp berjarak 16 dp (Jin et al., 2007; Yeh, 2025) mengatasi penurunan persepsi dan tremor; sedangkan blok sesi Pagi/Siang, layar konfirmasi mandiri, dan tombol bantuan loket persisten memitigasi kecemasan teknologi (*motivation*).
2. **Jawaban Terukur atas Celah Empat Produk *Benchmark* Nasional:**  
   Rancangan secara langsung menjawab akar masalah terverifikasi pada empat *benchmark*: (a) mengatasi kepadatan menu, navigasi dalam, dan rendahnya skor *perspicuity* Mobile JKN (Handasari et al., 2024; Hawini et al., 2022) melalui struktur datar maksimum dua tingkat dan kartu pilihan visual tanpa *dropdown*; (b) menutup celah *Error Prevention* dan *Help & Documentation* yang teridentifikasi pada SATUSEHAT Mobile (Septarina et al., 2025) melalui layar konfirmasi `L4` dan tombol panggilan loket persisten; (c) memisahkan alur reservasi klinik dari distraksi komersial dan friksi pembayaran seperti pada Halodoc (Kushendriawan et al., 2021; Prihatni et al., 2024); serta (d) menyelesaikan kendala tekanan antrean, absennya panduan mesin, dan kegagalan biometrik pada APM rumah sakit (Djuhaeni & Rohaeni, 2026; Fadlilah et al., 2026; Shih & Chiu, 2023) melalui reservasi asinkron dari rumah, *check-in* QR berbantuan petugas, dan jalur *walk-in* terpadu.
3. **Keseimbangan Privasi Regulasi Indonesia dan *Accessible Authentication*:**  
   Integrasi temuan Grindrod et al. (2018) mengenai rendahnya tingkat kesalahan PIN ($0{,}02$/percobaan) dibanding sensor biometrik geser dengan WCAG 2.2 SC 3.3.8, UU PDP No. 27/2022 (Pasal 4 & Pasal 20), dan Permenkes No. 24/2022 (Pasal 29–30) membuktikan bahwa kepatuhan hukum tidak harus mengorbankan kemudahan pakai lansia. Masking NIK otomatis pada fitur berbagi tiket ke keluarga (`SPR-02`) dan ringkasan persetujuan data berbahasa sederhana (`SPR-01`) menjadi mekanisme perlindungan Data Pribadi Spesifik yang praktis diterapkan.
4. **Pemisahan Tegas antara Bukti Literatur, Hasil Analisis Peneliti, dan Asumsi yang Belum Divalidasi:**  
   Seluruh kesesuaian terhadap 31 *requirements* dan kriteria WCAG 2.2 di atas merupakan **hasil verifikasi analitis pada tingkat spesifikasi desain**. Keberhasilan empiris di dunia nyata—termasuk pencapaian aktual TCR $\ge 85\%$, skor SUS $\ge 75$, MAUQ $\ge 4{,}0$, penurunan beban kerja NASA-TLX, serta respons nyata lansia Indonesia berpendidikan $\le$ SD terhadap kartu visual dan tombol bantuan—masih berstatus **hipotesis desain yang wajib divalidasi melalui pengujian pengguna langsung** sesuai protokol pada Subbab 3.8.2.

---

## Daftar Referensi yang Dikutip pada Bab IV (Format APA Edisi ke-7)

- Abbasi, M., Khera, S., Dabravolskaj, J., Aissiou, A., & Abbasi-Dezfouly, R. (2024). Family physicians' feedback on the feature design of a digital health platform to streamline the care of older adults. *Geriatrics*, *9*(6), 154. https://doi.org/10.3390/geriatrics9060154
- Arslan, S. T. A., O'Connor, S., Karki, B., French, C., & Stanmore, E. (2026). Human-centred design of digital health dashboards in care of older adults: A scoping review. *BMJ Open*, *16*(7), e113525. https://doi.org/10.1136/bmjopen-2025-113525
- Aziza, R. F. A., & Ristriani, P. (2023). Measuring UX using usability and heuristic methods in JKN Mobile application. *Jurnal Ilmu Pengetahuan dan Teknologi Komputer (JITK)*, *9*(1), 96–105. https://doi.org/10.33480/jitk.v9i1.4070
- Badan Pusat Statistik. (2025). *Statistik penduduk lanjut usia 2025*. Badan Pusat Statistik Republik Indonesia. https://www.bps.go.id
- Bangor, A., Kortum, P. T., & Miller, J. T. (2009). Determining what individual SUS scores mean: Adding an adjective rating scale. *Journal of Usability Studies*, *4*(3), 114–123.
- Baxter, K. A., Sachdeva, N., & Baker, S. (2025). The application of cognitive load theory to the design of health and behavior change programs: Principles and recommendations. *Health Education & Behavior*, *52*(4), 469–477. https://doi.org/10.1177/10901981251327185
- Brooke, J. (1996). SUS: A "quick and dirty" usability scale. Dalam P. W. Jordan, B. Thomas, B. A. Weerdmeester, & A. L. McClelland (Eds.), *Usability evaluation in industry* (hlm. 189–194). Taylor & Francis.
- Djuhaeni, S., & Rohaeni, N. (2026). Tinjauan efektifitas penggunaan Anjungan Pendaftaran Mandiri (APM) pada pelayanan pasien rawat jalan di Rumkit TK II Dustira Cimahi tahun 2026. *Indo Green Journal*, *4*(4), 559–566. https://doi.org/10.31004/green.v4i4.1009
- Fadlilah, E. S., Marchamah, D. N. S., & Rahayu, S. (2026). Evaluation of self-registration kiosk implementation for National Health Insurance outpatient services at Hospital X Semarang Regency. *Media Gizi Kesmas*, *15*(2), 334–342. https://doi.org/10.20473/mgk.v15i2.2026.334-342
- Grindrod, K., Khan, H., Hengartner, U., Ong, S., Logan, A. G., Vogel, D., Gebotys, R., & Yang, J. (2018). Evaluating authentication options for mobile health applications in younger and older adults. *PLOS ONE*, *13*(1), e0189048. https://doi.org/10.1371/journal.pone.0189048
- Ha, S., Ho, S. H., Bae, Y.-H., Lee, M., Kim, J. H., Kim, J. H., & Lee, J. (2023). Digital health equity and tailored health care service for people with disability: User-centered design and usability study. *Journal of Medical Internet Research*, *25*, e50029. https://doi.org/10.2196/50029
- Handasari, S. P., Wulandari, R., & Haikal. (2024). Evaluation of the usability and user experience of the Jaminan Kesehatan Nasional mobile application in Indonesia. *Healthcare Informatics Research*, *30*(4), 324–333. https://doi.org/10.4258/hir.2024.30.4.324
- Hawini, A. H., Restyandito, & Sebastian, D. (2022). Evaluasi dan perancangan antarmuka aplikasi pelayanan kesehatan mobile bagi lansia. *Jurnal Terapan Teknologi Informasi (JUTEI)*, *6*(2), 111–119. https://doi.org/10.21460/jutei.2022.62.213
- International Organization for Standardization. (2018). *Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts* (ISO Standard No. 9241-11:2018). https://www.iso.org/standard/63500.html
- International Organization for Standardization. (2019). *Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems* (ISO Standard No. 9241-210:2019). https://www.iso.org/standard/77520.html
- James, C. A., Krein, S. L., Yon, S., Dorsch, M. P., Piette, J. D., & Nallamothu, B. K. (2026). Patient and clinician attitudes toward mobile health apps: Qualitative study. *JMIR mHealth and uHealth*, *14*, e77519. https://doi.org/10.2196/77519
- Jin, Z. X., Plocher, T., & Kiff, L. M. (2007). Touch screen user interfaces for older adults: Button size and spacing. Dalam C. Stephanidis (Ed.), *Universal access in human-computer interaction: Coping with diversity* (LNCS, Vol. 4554, hlm. 933–941). Springer. https://doi.org/10.1007/978-3-540-73279-2_104
- Kementerian Kesehatan Republik Indonesia. (2022). *Peraturan Menteri Kesehatan Republik Indonesia Nomor 24 Tahun 2022 tentang Rekam Medis*. JDIH Kementerian Kesehatan RI. https://jdih.kemkes.go.id/
- Kushendriawan, M. A., Santoso, H. B., Putra, P. O. H., & Schrepp, M. (2021). Evaluating user experience of a mobile health application "Halodoc" using User Experience Questionnaire and usability testing. *Jurnal Sistem Informasi*, *17*(1), 58–71. https://doi.org/10.21609/jsi.v17i1.1063
- Morey, S. A., Stuck, R. E., Chong, A. W., Barg-Walkow, L. H., Mitzner, T. L., & Rogers, W. A. (2019). Mobile health apps: Improving usability for older adult users. *Ergonomics in Design*, *27*(4), 4–13. https://doi.org/10.1177/1064804619840731
- Pan, W., & Dong, C. (2026). Optimizing human–AI interaction for older adults: A user interface experience study on accessible medical diagnostic interfaces. *IEEE Access*. https://doi.org/10.1109/ACCESS.2026.3718379
- Park, G. E., Park, Y.-H., Kim, K. G., Park, J. Y., Hwang, M., & Lee, S. (2024). Mobile application for digital health coaching in the self-management of older adults with multiple chronic conditions: A development and usability study. *Healthcare Informatics Research*, *30*(4), 344–354. https://doi.org/10.4258/hir.2024.30.4.344
- Petrovčič, A., Taipale, S., Rogelj, A., & Dolničar, V. (2018). Design of mobile phones for older adults: An empirical analysis of design guidelines and checklists for feature phones and smartphones. *International Journal of Human-Computer Interaction*, *34*(3), 251–264. https://doi.org/10.1080/10447318.2017.1345142
- Prihatni, R., Hastono, S. P., & Afrizal, S. H. (2024). Evaluasi kualitas aplikasi kesehatan menggunakan System Usability Scale. *Jurnal Manajemen Informasi Kesehatan*, *9*(1), 1–9. https://doi.org/10.51851/jmis.v9i1.492
- Republik Indonesia. (2022). *Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi*. Database Peraturan BPK RI. https://peraturan.bpk.go.id/Details/229240/uu-no-27-tahun-2022
- Septarina, A. A., Arifiyanto, A. A., Usman, & Farikhin, M. I. (2025). Usability evaluation Satu Sehat application using heuristic evaluation method. *G-Tech: Jurnal Teknologi Terapan*, *9*(1), 563–569. https://doi.org/10.70609/gtech.v9i1.6332
- Shih, C.-F., & Chiu, T.-P. (2023). Approach or avoid away from kiosks for the elderly? A study on acceptance and behavioral intention of self-service in hospitals. *Proceedings of IASDR 2023: Life-Changing Design*. Design Research Society. https://doi.org/10.21606/iasdr.2023.253
- Toga-Sato, S., Tosaki, T., Kondo, M., Tsunekawa, S., Kato, Y., Nakamura, J., & Kamiya, H. (2021). Impact of actual waiting time and perceived waiting time on treatment satisfaction in patients receiving outpatient diabetes care. *Diabetology International*, *12*(3), 293–300. https://doi.org/10.1007/s13340-020-00486-y
- Utami, N. M. S., Nopiyani, N. M. S., Putra, I. W. G. A. E., & Artawan, I. K. (2026). Online queue use, objective waiting time, and patient satisfaction: The mediating role of perceived waiting time in a specialized eye hospital. *Nursing and Health Sciences Journal (NHSJ)*, *6*(4), 619–632. https://doi.org/10.53713/nhsj.v6i4.754
- Wang, Q., Liu, J., Zhou, L., Tian, J., Chen, X., Zhang, W., Wang, H., Zhou, W., & Gao, Y. (2022). Usability evaluation of mHealth apps for elderly individuals: A scoping review. *BMC Medical Informatics and Decision Making*, *22*, 317. https://doi.org/10.1186/s12911-022-02064-5
- Wang, W., Grundy, J., Khalajzadeh, H., Madugalla, A., & Obie, H. O. (2026). Designing adaptive user interfaces for mHealth applications targeting chronic disease: A user-centered approach. *ACM Transactions on Software Engineering and Methodology*, *35*(2), Article 54, 1–57. https://doi.org/10.1145/3731750
- Wildenbos, G. A., Peute, L. W. P., & Jaspers, M. W. M. (2018). Aging barriers influencing mobile health usability for older adults: A literature based framework (MOLD-US). *International Journal of Medical Informatics*, *114*, 66–75. https://doi.org/10.1016/j.ijmedinf.2018.03.012
- World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2* (W3C Recommendation, 5 October 2023). https://www.w3.org/TR/WCAG22/
- Wu, Q., Huang, L., & Zong, J. (2023). User interface characteristics influencing medical self-service terminals behavioral intention and acceptance by Chinese elderly: An empirical examination based on an extended UTAUT model. *Sustainability*, *15*(19), 14252. https://doi.org/10.3390/su151914252
- Yang, Z., Xu, X., Yao, B., Rogers, E., Zhang, S., Intille, S., Shara, N., Gao, G. G., & Wang, D. (2024). Talk2Care: An LLM-based voice assistant for communication between healthcare providers and older adults. *Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies*, *8*(2), Article 73. https://doi.org/10.1145/3659625
- Yeh, P. (2025). Exploring touchscreen interface design for home health management products: Effects of button size and position on elderly users. *Perceptual and Motor Skills*. https://doi.org/10.1177/00315125251345594
- Zhao, P., Yoo, I., Lavoie, J., Lavoie, B. J., & Simoes, E. (2017). Web-based medical appointment systems: A systematic review. *Journal of Medical Internet Research*, *19*(4), e134. https://doi.org/10.2196/jmir.6747
- Zhou, L., Bao, J., Setiawan, I. M. A., Saptono, A., & Parmanto, B. (2019). The mHealth App Usability Questionnaire (MAUQ): Development and validation study. *JMIR mHealth and uHealth*, *7*(4), e11500. https://doi.org/10.2196/11500
