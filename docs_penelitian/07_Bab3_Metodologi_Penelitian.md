# BAB III
# METODOLOGI PENELITIAN

---

## 3.1 Jenis dan Pendekatan Penelitian

Penelitian ini merupakan penelitian perancangan berbasis bukti (*evidence-based UI/UX design research*) dalam bidang *Human-Computer Interaction* (HCI) dengan pendekatan kualitatif-deskriptif dan analitis-komparatif. Proses perancangan mengikuti kerangka ***Human-Centred Design* (HCD)** yang mengacu pada standar internasional **ISO 9241-210:2019** (*Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems*), dipadukan dengan definisi *usability* **ISO 9241-11:2018**, kerangka hambatan penuaan **MOLD-US** (Wildenbos et al., 2018), *Cognitive Load Theory* (Baxter et al., 2025), standar aksesibilitas **WCAG 2.2** (World Wide Web Consortium [W3C], 2023), serta kepatuhan regulasi kesehatan digital Indonesia (Republik Indonesia, 2022; Kementerian Kesehatan RI, 2022).

Untuk menjaga **integritas metodologis dan transparansi akademik**, ruang lingkup eksekusi penelitian ini dibatasi secara tegas pada:
1. Pemahaman konteks penggunaan dan identifikasi kebutuhan berbasis **data sekunder (*secondary research*)** melalui kajian literatur ilmiah terstruktur dan evaluasi komparatif produk *benchmark* nyata.
2. Perumusan spesifikasi kebutuhan yang dapat ditelusuri (*evidence traceability*) serta perancangan artefak UI/UX sistem reservasi dan antrean loket klinik ramah lansia.
3. **Verifikasi desain berbasis standar dan inspeksi analitis** (*WCAG 2.2 accessibility checklist*, inspeksi heuristik ramah lansia, dan *cognitive walkthrough*).

> [!IMPORTANT]
> **Batasan Pelaksanaan Evaluasi Pengguna:** Pengumpulan data primer melalui wawancara/observasi lapangan maupun pengujian pengguna secara empiris (*empirical user testing* langsung dengan partisipan lansia dan petugas loket) **tidak dilaksanakan dalam ruang lingkup penelitian ini**. Sebagai gantinya, penelitian ini menyusun **Rancangan Protokol Evaluasi Pengguna (*Usability Evaluation Plan*)** yang terstruktur dan siap dieksekusi pada tahap validasi lanjutan, sehingga tidak ada klaim pengujian pengguna atau data responden fiktif yang disajikan dalam laporan.

---

## 3.2 Tahapan Penelitian

Seluruh rangkaian kegiatan penelitian disusun dalam lima tahapan sistematis yang selaras dengan siklus *Human-Centred Design* (ISO, 2019), sebagaimana diilustrasikan pada alur berikut:

```mermaid
flowchart TD
    T1["Tahap 1: Kajian Literatur Terstruktur<br/>(Kurasi 31 Sumber Tervalidasi, Matriks 14 Elemen,<br/>Perumusan 4 Research Gap)"]
    T2["Tahap 2: Analisis Komparatif 4 Produk Benchmark<br/>(Mobile JKN, SATUSEHAT, Halodoc, APM Faskes;<br/>6 Indikator Produksi + 11 Dimensi UX)"]
    T3["Tahap 3: Identifikasi Kebutuhan Pengguna & Sistem<br/>(Evidence-Based Proto-Persona, User Journey,<br/>Evidence Traceability Matrix: 33 Requirements)"]
    T4["Tahap 4: Perancangan UI/UX Sistem Hibrida<br/>(Design Principles, IA, User Flow, Wireframe,<br/>Design System WCAG 2.2, High-Fidelity UI & Prototipe)"]
    T5["Tahap 5: Verifikasi Analitis & Protokol Evaluasi Lanjutan<br/>(Audit Kepatuhan WCAG 2.2, Inspeksi Heuristik Lansia,<br/>Traceability Check, & Usability Testing Plan)"]

    T1 --> T2
    T1 --> T3
    T2 --> T3
    T3 --> T4
    T4 --> T5
    T5 -. "Iterasi perbaikan desain<br/>berdasarkan temuan inspeksi" .-> T4
```

Penjelasan masing-masing tahapan adalah sebagai berikut:
1. **Tahap 1 — Kajian Literatur Terstruktur:** Menghimpun, menyeleksi, dan memvalidasi literatur ilmiah *peer-reviewed*, standar internasional, regulasi nasional, serta statistik demografi resmi BPS untuk membangun landasan teori dan merumuskan *research gap* terverifikasi.
2. **Tahap 2 — Analisis Komparatif Produk *Benchmark*:** Mengevaluasi bukti implementasi produksi dan kualitas pengalaman pengguna pada empat produk layanan kesehatan yang beroperasi secara nyata di Indonesia guna mengidentifikasi praktik baik dan peluang perbaikan yang terjustifikasi.
3. **Tahap 3 — Identifikasi Kebutuhan Pengguna dan Spesifikasi Sistem:** Menerjemahkan temuan Tahap 1 dan Tahap 2 menjadi profil kebutuhan pengguna (*pasien lanjut usia, pendamping/caregiver,* dan *petugas loket*) serta menyusun *Evidence Traceability Matrix* yang mencakup enam kategori *requirements*.
4. **Tahap 4 — Perancangan UI/UX Berbasis HCD:** Menurunkan seluruh *requirements* menjadi arsitektur informasi, alur interaksi (*user flow*), *wireframe*, *design system* aksesibel, tampilan *high-fidelity*, dan rancangan prototipe interaktif dua peran (pasien lansia dan portal petugas loket).
5. **Tahap 5 — Verifikasi Desain Berbasis Standar dan Penyusunan Protokol Evaluasi Lanjutan:** Memeriksa kesesuaian rancangan terhadap seluruh 33 *requirements*, kriteria objektif WCAG 2.2, dan daftar periksa heuristik ramah lansia, kemudian merumuskan protokol evaluasi pengguna yang siap digunakan pada tahap penelitian selanjutnya.

---

## 3.3 Metode Pengumpulan Data

Pengumpulan data dalam penelitian ini sepenuhnya menggunakan pendekatan **studi dokumentasi dan data sekunder terverifikasi (*secondary research*)** yang bersumber dari lima jenis dokumen primer/institusional:

1. **Publikasi Ilmiah *Peer-Reviewed*:** Artikel jurnal dan prosiding konferensi internasional maupun nasional pada bidang HCI, *gerontechnology*, *mHealth*, sistem reservasi/antrean rawat jalan, evaluasi *benchmark* Indonesia, autentikasi lansia, dan evaluasi *usability*.
2. **Data Statistik Resmi Negara:** Publikasi resmi Badan Pusat Statistik (*Statistik Penduduk Lanjut Usia 2025* hasil Susenas Maret 2025) untuk memperoleh angka terverifikasi mengenai proporsi lansia, tingkat pendidikan, penggunaan telepon seluler, akses internet, keluhan kesehatan, rawat jalan, dan pemanfaatan jaminan kesehatan (BPS, 2025).
3. **Standar Internasional Resmi:** Spesifikasi teknis **W3C WCAG 2.2** (*W3C Recommendation*, 5 Oktober 2023), **ISO 9241-11:2018**, dan **ISO 9241-210:2019**.
4. **Regulasi Nasional Resmi:** Naskah resmi **Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi** dan **Peraturan Menteri Kesehatan Republik Indonesia Nomor 24 Tahun 2022 tentang Rekam Medis** dari Jaringan Dokumentasi dan Informasi Hukum (JDIH).
5. **Bukti Empiris dan Dokumentasi Produk *Benchmark*:** Publikasi evaluasi independen (SUS, UEQ, *Heuristic Evaluation*, *Usability Testing*, dan evaluasi lapangan APM) serta dokumentasi fitur resmi penyelenggara layanan (BPJS Kesehatan, Kementerian Kesehatan RI, dan Halodoc).

---

## 3.4 Metode Kajian Literatur

Kajian literatur dilaksanakan secara terstruktur (*structured literature review*) melalui empat langkah terkendali:

1. **Penentuan Sumber Database:** Pencarian literatur internasional diprioritaskan pada PubMed/MEDLINE, ACM Digital Library, IEEE Xplore, ScienceDirect, SpringerLink, Taylor & Francis, SAGE Journals, MDPI, dan JMIR Publications; pencarian literatur nasional difokuskan pada Garuda dan portal jurnal terakreditasi di Indonesia; sedangkan standar dan regulasi diperoleh langsung dari situs resmi W3C, ISO, BPS, dan JDIH.
2. **Strategi Pencarian Berbasis Klaster dan *Boolean Search*:** Pencarian dibagi ke dalam lima klaster kebutuhan (*Klaster 1:* reservasi/antrean klinik, *perceived waiting time*, dan kios/APM lansia; *Klaster 2:* evaluasi empiris Mobile JKN, SATUSEHAT Mobile, dan Halodoc; *Klaster 3:* *elderly-centered UX*, MOLD-US, beban kognitif, dan ergonomi layar sentuh; *Klaster 4:* privasi, autentikasi lansia, dan regulasi RI; *Klaster 5:* standar WCAG/ISO, metodologi evaluasi lansia, dan demografi BPS) menggunakan operator Boolean (`AND`, `OR`) lintas bahasa Inggris dan Bahasa Indonesia.
3. **Kriteria Inklusi dan Eksklusi:**
   - **Kriteria Inklusi:** Publikasi *peer-reviewed* terbit 2017–2026 untuk studi empiris dan *benchmark* (serta karya fundamental seperti Brooke, 1996; Jin et al., 2007; Bangor et al., 2009), memiliki metodologi jelas, relevan langsung dengan pengguna lanjut usia atau alur reservasi/antrean kesehatan, dan mengungkapkan hambatan/kegagalan UX maupun rekomendasi terukur.
   - **Kriteria Eksklusi:** Sumber non-ilmiah (blog, Scribd, publikasi promosi vendor), studi di luar domain (VR/AR/XR, *smart home* non-klinis, atau aplikasi darurat pediatrik/obstetri tanpa relevansi langsung dengan lansia/antrean), serta *study protocol* tanpa hasil empiris.
4. **Protokol Validasi dan Pencatatan 14 Elemen:** Setiap literatur terpilih diekstraksi ke dalam matriks baku berisi 14 elemen (Judul, Penulis, Tahun, Jurnal/Prosiding, Penerbit, DOI, URL resmi, Database & status akses, Metode, Subjek/Sampel, Temuan utama, Keterbatasan penulis, Relevansi, dan Implikasi desain UI/UX). Setiap artikel ditandai secara jujur berdasarkan ketersediaan teks (`[Full-Text Verified]` pada berkas PDF yang dibaca utuh di direktori kerja, atau `[Abstract/Summary Verified]` apabila hanya ringkasan resmi penerbit yang diverifikasi).

---

## 3.5 Metode Analisis Produk *Benchmark*

Evaluasi komparatif dilakukan terhadap empat produk layanan kesehatan yang telah beroperasi secara nyata di Indonesia: **Mobile JKN**, **SATUSEHAT Mobile**, **Halodoc**, dan **Anjungan Pendaftaran Mandiri (APM) fasilitas kesehatan**. Metode analisis dibagi menjadi dua lapis penilaian yang terpisah:

1. **Penilaian Kematangan Implementasi Produksi (6 Indikator Terpisah):**  
   Untuk menghindari kekeliruan metodologis dalam pemberian label tingkat kematangan proses organisasi CMMI tanpa asesmen formal, setiap produk *benchmark* dievaluasi secara objektif berdasarkan enam indikator berbasis bukti: (a) *Production Deployment*, (b) *Adoption Evidence*, (c) *Operational Continuity*, (d) *Institutional Integration*, (e) *Quality and Governance*, dan (f) *Quantitative UX Evidence*.
2. **Evaluasi Pengalaman Pengguna pada 11 Dimensi Minimum:**  
   Setiap produk dibandingkan pada 11 dimensi UX: *Navigation*, *Information Architecture*, *Readability*, *Accessibility*, *Interaction*, *Error Prevention*, *Feedback*, *Queue Transparency*, *Reservation Flow*, *Elderly Support*, dan *Trust and Privacy*. Evaluasi dilakukan secara adil sesuai ruang lingkup produk (misalnya tidak menilai SATUSEHAT Mobile gagal hanya karena fokus utamanya adalah integrasi RME, bukan antrean klinik) dan dirangkum dalam format lima poin per produk: (1) kekuatan terbukti, (2) kelemahan dari sumber kredibel, (3) masalah relevan bagi lansia, (4) hal yang belum dapat dibuktikan, serta (5) peluang perbaikan untuk rancangan sistem usulan.

---

## 3.6 Metode Identifikasi Kebutuhan Pengguna dan Spesifikasi Sistem

Kebutuhan pengguna diidentifikasi melalui sintesis terstruktur (*secondary user research*) yang menggabungkan profil demografi dan literasi digital lansia Indonesia (BPS, 2025), empat dimensi hambatan penuaan MOLD-US (Wildenbos et al., 2018), temuan kolaborasi *caregiver* (Wang et al., 2026; Ha et al., 2023), serta kebutuhan operasional staf klinik (Abbasi et al., 2024; Djuhaeni & Rohaeni, 2026).

Seluruh temuan dari kajian literatur dan analisis *benchmark* diterjemahkan menjadi spesifikasi kebutuhan menggunakan prinsip ***Evidence Traceability*** dengan rantai keterlacakan delapan tautan:

$$\text{Sumber Ilmiah/Benchmark} \rightarrow \text{Temuan} \rightarrow \text{Permasalahan UX} \rightarrow \text{Kebutuhan Pengguna} \rightarrow \text{Prinsip Desain} \rightarrow \text{Requirement UI/UX} \rightarrow \text{Komponen/Halaman} \rightarrow \text{Kriteria Penerimaan}$$

Spesifikasi kebutuhan diklasifikasikan ke dalam enam kategori terstruktur:
1. ***Functional Requirements* (`FR`):** Kemampuan fungsional inti bagi pasien lansia, pendamping, dan petugas loket.
2. ***Usability Requirements* (`UR`):** Persyaratan efektivitas, efisiensi, *learnability*, *memorability*, dan pencegahan kesalahan.
3. ***Accessibility Requirements* (`AR`):** Persyaratan keterbacaan, kontras warna, ergonomi target sentuh, gestur ketukan tunggal, redundansi non-warna, dan autentikasi aksesibel sesuai WCAG 2.2.
4. ***UX Requirements* (`UXR`):** Persyaratan ketenangan visual (*clutter-free*), umpan balik multimodal, panduan pra-kunjungan, dan kerapatan data khusus peran petugas.
5. ***Security and Privacy Requirements* (`SPR`):** Persyaratan persetujuan data berbahasa sederhana, minimasi data pada tiket/berbagi keluarga, kontrol akses berbasis peran, *audit logging*, dan transmisi aman sesuai UU PDP No. 27/2022 serta Permenkes No. 24/2022.
6. ***Operational Requirements* (`OR`):** Persyaratan layanan hibrida (*daring + walk-in*), *assisted first-time onboarding*, kesiapan interoperabilitas SIM-Klinik/SATUSEHAT, dan ketahanan tiket saat luring (*offline-resilient*).

---

## 3.7 Metode Perancangan UI/UX

Perancangan antarmuka dan pengalaman pengguna dijalankan secara bertahap mengikuti aktivitas *Produce Design Solutions* pada **ISO 9241-210:2019**, dengan setiap artefak terhubung langsung ke kode *requirements* (`FR`, `UR`, `AR`, `UXR`, `SPR`, `OR`):

1. ***Evidence-Based Proto-Persona* dan *User Journey Map*:** Menyusun profil representatif tiga aktor utama—(a) Pasien Lansia pengguna ponsel, (b) Pasien Lansia non-digital/dibantu Pendamping (*Caregiver*), dan (c) Petugas Administrasi Loket—berdasarkan data BPS (2025) dan literatur empiris *(secara eksplisit ditandai sebagai proto-persona berbasis data sekunder, bukan hasil wawancara lapangan)*. *User journey* memetakan pengalaman utuh dari rumah (*pra-kunjungan asinkron*), tiba di loket (*check-in QR/walk-in sinkron*), hingga ruang tunggu dan pemanggilan poli.
2. ***Task Analysis*, *Information Architecture* (IA), dan *User Flow*:** Memecah tugas utama reservasi menjadi struktur navigasi datar (*flat hierarchy*) dengan alur linier tiga langkah tanpa *dropdown* bertingkat (Baxter et al., 2025; Ha et al., 2023) serta alur operasional terpisah bagi portal petugas loket.
3. **Perumusan *Design Principles* dan *Design System* (Token Aksesibilitas):** Menetapkan prinsip desain serta spesifikasi token visual terukur—palet warna kontras tinggi WCAG 2.2 AAA ($\ge 7{:}1$ teks utama), tipografi *sans-serif* legibilitas tinggi ($\ge 16$–$18$ sp teks isi; dukungan perbesaran 200%), target sentuh ergonomis ($\ge 48$–$56$ dp dengan jarak $\ge 16$ dp; Jin et al., 2007; Yeh, 2025), serta komponen status non-warna.
4. ***Low-Fidelity Wireframe* dan *High-Fidelity UI*:** Merancang kerangka tata letak kasar terlebih dahulu untuk memvalidasi hierarki informasi dan alur *single-task focus*, kemudian meningkatkannya menjadi antarmuka *high-fidelity* dan rancangan alur interaksi (*interactive prototype specification*) untuk mode Pasien Lansia serta Portal Petugas Loket.

---

## 3.8 Metode Verifikasi Desain dan Rancangan Evaluasi *Usability* serta Aksesibilitas

Selaras dengan batasan penelitian pada Subbab 3.1, evaluasi dibagi secara tegas menjadi dua lapisan: **(1) verifikasi analitis berbasis standar yang dilaksanakan pada penelitian ini**, dan **(2) rancangan protokol evaluasi pengguna empiris yang disiapkan untuk tahap validasi lanjutan**.

### 3.8.1 Verifikasi Desain yang Dilaksanakan pada Penelitian Ini (Verifikasi Analitis & Standar)

Agar klaim kualitas aksesibilitas dan *usability* rancangan tidak sekadar didasarkan pada penilaian visual subjektif, verifikasi dilakukan menggunakan tiga metode inspeksi terstruktur:

1. **Audit Kepatuhan Aksesibilitas WCAG 2.2 (Objektif):** Pemeriksaan sistematis terhadap setiap layar dan token desain menggunakan daftar periksa kriteria WCAG 2.2 (W3C, 2023), meliputi perhitungan matematis rasio kontras warna (*luminance contrast ratio* $\ge 7{:}1$ untuk teks utama dan $\ge 4{,}5{:}1$ untuk elemen besar/sekunder), pemeriksaan ukuran target sentuh ($\ge 48$–$56$ dp) dan jarak antar-elemen ($\ge 16$ dp), simulasi perbesaran teks 200% (*reflow / no clipping*), pemeriksaan ketiadaan penanda warna tunggal (*SC 1.4.1*), kepatuhan ketukan tunggal (*SC 2.5.1/2.5.7*), serta *accessible authentication* (*SC 3.3.8*).
2. **Inspeksi Heuristik Ramah Lansia dan *Cognitive Walkthrough*:** Evaluasi terstruktur terhadap seluruh layar dan alur tugas inti (reservasi kunjungan, pemeriksaan status antrean, pencarian bantuan, berbagi tiket aman privasi, serta *check-in* QR dan pendaftaran *walk-in* di loket) menggunakan gabungan empat kategori hambatan **MOLD-US** (Wildenbos et al., 2018), prinsip *checklist* seluler ramah lansia (Petrovčič et al., 2018; Morey et al., 2019), serta *Error Prevention* dan *Help & Documentation* (Septarina et al., 2025).
3. **Verifikasi Keterlacakan Kebutuhan (*Requirements Traceability Audit*):** Pemeriksaan 1-ke-1 untuk memastikan seluruh 33 spesifikasi kebutuhan (`FR-01` hingga `OR-04`) terwujud secara konkret pada komponen antarmuka yang dirancang.

### 3.8.2 Rancangan Protokol Evaluasi Pengguna untuk Tahap Validasi Lanjutan (*Usability Evaluation Plan* — Tidak Dieksekusi pada Penelitian Ini)

Mengacu pada temuan *scoping review* Wang et al. (2022) mengenai adaptasi evaluasi *mHealth* bagi lanjut usia serta pilar *effectiveness, efficiency, dan satisfaction* pada ISO 9241-11:2018, disusun rancangan protokol pengujian pengguna yang siap dilaksanakan pada tahap penelitian lanjutan setelah prototipe siap diuji di lapangan:

1. **Rancangan Partisipan Target:**
   - **Kelompok Pasien Lansia:** 15–20 partisipan berusia $\ge 60$ tahun dengan keragaman rentang usia (lansia muda 60–69 tahun dan lansia madya 70–79 tahun) serta variasi tingkat literasi digital (rendah hingga menengah), termasuk beberapa pasangan lansia–pendamping (*caregiver*).
   - **Kelompok Petugas Loket:** 2–5 petugas administrasi pendaftaran klinik/puskesmas untuk menguji alur *Clinical Desk*.
2. **Skenario Tugas Inti (*Task Scenarios*):**
   - *Pasien Lansia:* (T1) Membuka aplikasi dan memulai pendaftaran poliklinik, (T2) Memilih hari dan blok sesi kunjungan hingga konfirmasi tiket, (T3) Membaca nomor antrean, sisa antrean di depan, dan instruksi dokumen yang harus dibawa, (T4) Menemukan tombol bantuan panggilan loket, dan (T5) Menyimpan/membagikan tiket secara aman.
   - *Petugas Loket:* (A1) Memverifikasi kedatangan pasien via kode QR/nomor tiket, (A2) Mendaftarkan pasien lansia *walk-in* baru dengan *duplicate check*, dan (A3) Memanggil serta menyelesaikan antrean.
3. **Metrik dan Instrumen Tervalidasi:**
   - **Kinerja Objektif (ISO 9241-11 — *Effectiveness* & *Efficiency*):** *Task Completion Rate* (TCR, target $\ge 85\%$ mandiri), waktu penyelesaian tugas (*Time on Task*), *Error Rate* (target *critical error* $< 10\%$), dan frekuensi permintaan bantuan.
   - **Kepuasan dan *Usability* Subjektif (ISO 9241-11 — *Satisfaction*):** ***System Usability Scale* (SUS)** (Brooke, 1996; Bangor et al., 2009; target $\ge 75$ kategori *Good/Acceptable*) dan ***mHealth App Usability Questionnaire* (MAUQ)** versi pasien serta penyedia layanan kesehatan (Zhou et al., 2019; target $\ge 4{,}0/5{,}0$).
   - **Beban Kerja Kognitif:** **NASA-TLX** untuk mengukur beban mental dan tingkat frustrasi lansia (Pan & Dong, 2026).
4. **Adaptasi Protokol dan Etika Pengujian Lansia:** Sesuai rekomendasi Wang et al. (2022), durasi sesi dibatasi maksimal 30–40 menit untuk mencegah kelelahan; wawancara singkat dilakukan pasca-tugas (*retrospective probing*) alih-alih mewajibkan *concurrent think-aloud* terus-menerus yang menambah beban kognitif; butir kuesioner SUS/MAUQ dibacakan dengan tempo tenang bila diperlukan; serta seluruh partisipan menerima lembar persetujuan (*informed consent*) berbahasa sederhana dengan jaminan anonimitas data.

---

## 3.9 Instrumen Penelitian

Tabel berikut memetakan secara tegas instrumen yang **benar-benar digunakan dalam penelitian ini** dan instrumen yang disiapkan sebagai **rancangan protokol lanjutan**:

| No | Nama Instrumen | Status Penggunaan | Acuan Ilmiah / Standar | Tujuan / Keluaran |
|---:|---|---|---|---|
| 1 | Matriks Ekstraksi Literatur 14 Elemen | **Digunakan pada Penelitian Ini** | Protokol Kajian Literatur Terstruktur | Memvalidasi metadata, metode, sampel, temuan, keterbatasan, dan implikasi desain dari 31 sumber. |
| 2 | Matriks Evaluasi *Benchmark* (6 Indikator Produksi & 11 Dimensi UX) | **Digunakan pada Penelitian Ini** | Evaluasi Komparatif Berbasis Bukti | Membandingkan Mobile JKN, SATUSEHAT, Halodoc, dan APM secara objektif tanpa klaim CMMI spekulatif. |
| 3 | *Evidence Traceability Matrix* (8 Rantai Keterlacakan) | **Digunakan pada Penelitian Ini** | ISO 9241-210:2019; *Evidence-Based Design* | Menurunkan temuan menjadi 33 spesifikasi kebutuhan (`FR`, `UR`, `AR`, `UXR`, `SPR`, `OR`). |
| 4 | Daftar Periksa Audit WCAG 2.2 & Inspeksi Heuristik Lansia | **Digunakan pada Penelitian Ini** | W3C (2023); Wildenbos et al. (2018); Petrovčič et al. (2018) | Memverifikasi kepatuhan kontras, ukuran target, skalabilitas, *single-tap*, privasi, & *cognitive walkthrough*. |
| 5 | Lembar Skenario Tugas & Pencatatan Kinerja (TCR, Waktu, *Error*) | **Rancangan Protokol Lanjutan** *(Belum Dieksekusi)* | ISO 9241-11:2018; Wang et al. (2022) | Mengukur efektivitas dan efisiensi secara objektif apabila uji pengguna lapangan dilakukan. |
| 6 | Kuesioner SUS, MAUQ (Pasien & Penyedia), & NASA-TLX | **Rancangan Protokol Lanjutan** *(Belum Dieksekusi)* | Brooke (1996); Bangor et al. (2009); Zhou et al. (2019); Pan & Dong (2026) | Mengukur *usability* subjektif dan beban kerja kognitif pada tahap validasi lapangan lanjutan. |

---

## 3.10 Teknik Analisis Data

Data dan artefak yang diperoleh pada setiap tahapan dianalisis menggunakan teknik berikut:

1. **Analisis Tematik dan Sintesis Komparatif (Tahap 1–2):** Temuan dari 31 sumber literatur dan empat produk *benchmark* dikelompokkan menurut kesamaan pola hambatan (kognitif, persepsi, motorik, motivasi, antrean, privasi, dan operasional loket) untuk mengidentifikasi kesenjangan penelitian (*research gap*) dan praktik desain terbaik yang konsisten lintas studi.
2. **Analisis Keterlacakan Kebutuhan (*Traceability Analysis*, Tahap 3–4):** Setiap komponen antarmuka yang dirancang diperiksa pemetaannya terhadap 33 kode *requirements* (`FR`–`OR`) untuk memastikan tidak ada fitur yang muncul tanpa dasar ilmiah (*unjustified feature*) dan tidak ada kebutuhan kritis yang terlewat (*unaddressed requirement*).
3. **Analisis Kepatuhan Standar Objektif (*Pass/Fail Compliance Verification*, Tahap 5):** Kriteria teknis aksesibilitas WCAG 2.2 dievaluasi secara biner (*Memenuhi / Perlu Perbaikan*) berdasarkan tolok ukur kuantitatif (misalnya rasio kontras $\ge 7{:}1$ untuk teks utama, target sentuh $\ge 48$–$56$ dp, jarak $\ge 16$ dp, dan ketiadaan NIK utuh pada tiket berbagi).
4. **Rancangan Teknik Analisis Kuantitatif untuk Protokol Lanjutan:** Apabila protokol evaluasi pengguna pada Subbab 3.8.2 dijalankan pada studi lanjutan, analisis kuantitatif direncanakan mencakup:
   - **Perhitungan *Task Completion Rate* (TCR):**
     $$\text{TCR} = \frac{\text{Jumlah tugas berhasil diselesaikan}}{\text{Total percobaan tugas}} \times 100\%$$
   - **Perhitungan Skor SUS (Brooke, 1996):** Untuk butir ganjil ($1, 3, 5, 7, 9$) kontribusi skor adalah $(\text{skor item} - 1)$, sedangkan untuk butir genap ($2, 4, 6, 8, 10$) kontribusi skor adalah $(5 - \text{skor item})$; jumlah keseluruhan dikalikan $2{,}5$ sehingga menghasilkan rentang $0$–$100$:
     $$\text{SUS} = 2{,}5 \times \left[ \sum_{i \in \{1,3,5,7,9\}} (x_i - 1) + \sum_{j \in \{2,4,6,8,10\}} (5 - x_j) \right]$$
     Hasil rata-rata skor SUS selanjutnya diinterpretasikan berdasarkan skala *Adjective Rating* dan *Acceptability Ranges* (Bangor et al., 2009), didampingi statistik deskriptif (*mean* dan *standard deviation*) untuk tiga subskala MAUQ (Zhou et al., 2019) serta skor beban kerja NASA-TLX (Pan & Dong, 2026).

---

## Daftar Referensi yang Dikutip pada Bab III (Format APA Edisi ke-7)

- Abbasi, M., Khera, S., Dabravolskaj, J., Aissiou, A., & Abbasi-Dezfouly, R. (2024). Family physicians' feedback on the feature design of a digital health platform to streamline the care of older adults. *Geriatrics*, *9*(6), 154. https://doi.org/10.3390/geriatrics9060154
- Badan Pusat Statistik. (2025). *Statistik penduduk lanjut usia 2025*. Badan Pusat Statistik Republik Indonesia. https://www.bps.go.id
- Bangor, A., Kortum, P. T., & Miller, J. T. (2009). Determining what individual SUS scores mean: Adding an adjective rating scale. *Journal of Usability Studies*, *4*(3), 114–123.
- Baxter, K. A., Sachdeva, N., & Baker, S. (2025). The application of cognitive load theory to the design of health and behavior change programs: Principles and recommendations. *Health Education & Behavior*, *52*(4), 469–477. https://doi.org/10.1177/10901981251327185
- Brooke, J. (1996). SUS: A "quick and dirty" usability scale. Dalam P. W. Jordan, B. Thomas, B. A. Weerdmeester, & A. L. McClelland (Eds.), *Usability evaluation in industry* (hlm. 189–194). Taylor & Francis.
- Djuhaeni, S., & Rohaeni, N. (2026). Tinjauan efektifitas penggunaan Anjungan Pendaftaran Mandiri (APM) pada pelayanan pasien rawat jalan di Rumkit TK II Dustira Cimahi tahun 2026. *Indo Green Journal*, *4*(4), 559–566. https://doi.org/10.31004/green.v4i4.1009
- Ha, S., Ho, S. H., Bae, Y.-H., Lee, M., Kim, J. H., Kim, J. H., & Lee, J. (2023). Digital health equity and tailored health care service for people with disability: User-centered design and usability study. *Journal of Medical Internet Research*, *25*, e50029. https://doi.org/10.2196/50029
- International Organization for Standardization. (2018). *Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts* (ISO Standard No. 9241-11:2018). https://www.iso.org/standard/63500.html
- International Organization for Standardization. (2019). *Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems* (ISO Standard No. 9241-210:2019). https://www.iso.org/standard/77520.html
- Jin, Z. X., Plocher, T., & Kiff, L. M. (2007). Touch screen user interfaces for older adults: Button size and spacing. Dalam C. Stephanidis (Ed.), *Universal access in human-computer interaction: Coping with diversity* (LNCS, Vol. 4554, hlm. 933–941). Springer. https://doi.org/10.1007/978-3-540-73279-2_104
- Kementerian Kesehatan Republik Indonesia. (2022). *Peraturan Menteri Kesehatan Republik Indonesia Nomor 24 Tahun 2022 tentang Rekam Medis*. JDIH Kementerian Kesehatan RI. https://jdih.kemkes.go.id/
- Morey, S. A., Stuck, R. E., Chong, A. W., Barg-Walkow, L. H., Mitzner, T. L., & Rogers, W. A. (2019). Mobile health apps: Improving usability for older adult users. *Ergonomics in Design*, *27*(4), 4–13. https://doi.org/10.1177/1064804619840731
- Pan, W., & Dong, C. (2026). Optimizing human–AI interaction for older adults: A user interface experience study on accessible medical diagnostic interfaces. *IEEE Access*. https://doi.org/10.1109/ACCESS.2026.3718379
- Petrovčič, A., Taipale, S., Rogelj, A., & Dolničar, V. (2018). Design of mobile phones for older adults: An empirical analysis of design guidelines and checklists for feature phones and smartphones. *International Journal of Human-Computer Interaction*, *34*(3), 251–264. https://doi.org/10.1080/10447318.2017.1345142
- Republik Indonesia. (2022). *Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi*. Database Peraturan BPK RI. https://peraturan.bpk.go.id/Details/229240/uu-no-27-tahun-2022
- Septarina, A. A., Arifiyanto, A. A., Usman, & Farikhin, M. I. (2025). Usability evaluation Satu Sehat application using heuristic evaluation method. *G-Tech: Jurnal Teknologi Terapan*, *9*(1), 563–569. https://doi.org/10.70609/gtech.v9i1.6332
- Wang, Q., Liu, J., Zhou, L., Tian, J., Chen, X., Zhang, W., Wang, H., Zhou, W., & Gao, Y. (2022). Usability evaluation of mHealth apps for elderly individuals: A scoping review. *BMC Medical Informatics and Decision Making*, *22*, 317. https://doi.org/10.1186/s12911-022-02064-5
- Wang, W., Grundy, J., Khalajzadeh, H., Madugalla, A., & Obie, H. O. (2026). Designing adaptive user interfaces for mHealth applications targeting chronic disease: A user-centered approach. *ACM Transactions on Software Engineering and Methodology*, *35*(2), Article 54, 1–57. https://doi.org/10.1145/3731750
- Wildenbos, G. A., Peute, L. W. P., & Jaspers, M. W. M. (2018). Aging barriers influencing mobile health usability for older adults: A literature based framework (MOLD-US). *International Journal of Medical Informatics*, *114*, 66–75. https://doi.org/10.1016/j.ijmedinf.2018.03.012
- World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2* (W3C Recommendation, 5 October 2023). https://www.w3.org/TR/WCAG22/
- Yeh, P. (2025). Exploring touchscreen interface design for home health management products: Effects of button size and position on elderly users. *Perceptual and Motor Skills*. https://doi.org/10.1177/00315125251345594
- Zhou, L., Bao, J., Setiawan, I. M. A., Saptono, A., & Parmanto, B. (2019). The mHealth App Usability Questionnaire (MAUQ): Development and validation study. *JMIR mHealth and uHealth*, *7*(4), e11500. https://doi.org/10.2196/11500
