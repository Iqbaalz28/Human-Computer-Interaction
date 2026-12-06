# BAGIAN AWAL LAPORAN PENELITIAN

---

## HALAMAN SAMPUL

<div align="center">

**PERANCANGAN ANTARMUKA DAN PENGALAMAN PENGGUNA (UI/UX)**  
**SISTEM RESERVASI DAN ANTREAN LOKET KLINIK RAMAH LANSIA**  
**BERBASIS *HUMAN-CENTRED DESIGN***

<br>

**LAPORAN PENELITIAN**  
Disusun untuk Memenuhi Tugas Akhir Mata Kuliah  
Multimedia dan Interaksi Manusia Komputer

<br>

**Dosen Pengampu:**  
Dr. Budi Laksono Putro, S.Si., M.T.

<br>

*(Logo Universitas Pendidikan Indonesia)*

<br>

**Disusun oleh:**

| Nama Mahasiswa | NIM |
|---|---|
| Iqbal Rizky Maulana | 2408622 |
| Nadzalla Diva Asmara Sutedja | 2408095 |
| Zharfan Faza Wibawa | 2403995 |

<br>

**PROGRAM STUDI ILMU KOMPUTER**  
**FAKULTAS PENDIDIKAN MATEMATIKA DAN ILMU PENGETAHUAN ALAM**  
**UNIVERSITAS PENDIDIKAN INDONESIA**  
**BANDUNG**  
**2026**

</div>

---

## HALAMAN JUDUL

<div align="center">

**PERANCANGAN ANTARMUKA DAN PENGALAMAN PENGGUNA (UI/UX)**  
**SISTEM RESERVASI DAN ANTREAN LOKET KLINIK RAMAH LANSIA**  
**BERBASIS *HUMAN-CENTRED DESIGN***

<br>

Diajukan sebagai Laporan Penelitian pada Mata Kuliah  
Multimedia dan Interaksi Manusia Komputer  
Semester 5 Tahun Akademik 2026

<br>

**Oleh:**  
Iqbal Rizky Maulana (2408622)  
Nadzalla Diva Asmara Sutedja (2408095)  
Zharfan Faza Wibawa (2403995)

<br>

**PROGRAM STUDI ILMU KOMPUTER**  
**FAKULTAS PENDIDIKAN MATEMATIKA DAN ILMU PENGETAHUAN ALAM**  
**UNIVERSITAS PENDIDIKAN INDONESIA**  
**2026**

</div>

---

## KATA PENGANTAR

Puji dan syukur penulis panjatkan ke hadirat Tuhan Yang Maha Esa atas rahmat, karunia, dan kemudahan yang diberikan sehingga laporan penelitian berjudul **"Perancangan Antarmuka dan Pengalaman Pengguna (UI/UX) Sistem Reservasi dan Antrean Loket Klinik Ramah Lansia Berbasis *Human-Centred Design*"** dapat disusun secara sistematis sebagai bagian dari pemenuhan tugas mata kuliah Multimedia dan Interaksi Manusia Komputer pada Program Studi Ilmu Komputer, Fakultas Pendidikan Matematika dan Ilmu Pengetahuan Alam, Universitas Pendidikan Indonesia.

Penelitian ini dilatarbelakangi oleh fenomena penuaan penduduk (*ageing population*) di Indonesia yang diiringi dengan meningkatnya kebutuhan pelayanan kesehatan rawat jalan bagi kelompok lanjut usia, sementara transformasi digital pada sistem pendaftaran dan antrean fasilitas kesehatan masih menyisakan berbagai hambatan *usability*, aksesibilitas, beban kognitif, dan kesenjangan literasi digital. Melalui pendekatan *Human-Centred Design* (HCD) yang dilandasi kajian literatur ilmiah, evaluasi komparatif terhadap produk layanan kesehatan digital yang beroperasi secara nyata di Indonesia, serta kepatuhan terhadap standar aksesibilitas dan regulasi perlindungan data kesehatan, penelitian ini berupaya membangun landasan teoritis, spesifikasi kebutuhan desain yang dapat ditelusuri (*evidence-based requirements*), serta rancangan antarmuka dan pengalaman pengguna yang inklusif bagi pasien lanjut usia, pendamping (*caregiver*), dan petugas loket klinik.

Dalam proses penyusunan penelitian ini, penulis menerima berbagai bimbingan, arahan, serta dukungan yang sangat berarti. Oleh karena itu, penulis menyampaikan ucapan terima kasih yang sebesar-besarnya kepada:

1. **Dr. Budi Laksono Putro, S.Si., M.T.**, selaku dosen pengampu mata kuliah Multimedia dan Interaksi Manusia Komputer, atas bimbingan keilmuan, masukan metodologis, dan arahan akademik selama proses perkuliahan serta penyusunan penelitian ini.
2. Seluruh dosen dan civitas akademika Program Studi Ilmu Komputer, Fakultas Pendidikan Matematika dan Ilmu Pengetahuan Alam, Universitas Pendidikan Indonesia, yang telah menyediakan lingkungan akademik dan akses sumber pustaka ilmiah.
3. Keluarga, rekan mahasiswa, serta seluruh pihak yang telah memberikan dukungan moral, diskusi konstruktif, dan bantuan selama proses pengumpulan referensi dan penyusunan laporan.

Penulis menyadari bahwa laporan penelitian ini masih memiliki keterbatasan dan ruang untuk penyempurnaan lebih lanjut, baik dari sisi kedalaman kajian maupun validasi implementasi di lapangan. Oleh sebab itu, penulis sangat mengharapkan kritik dan saran yang membangun demi peningkatan kualitas karya ilmiah ini. Semoga laporan penelitian ini dapat memberikan kontribusi akademis dalam pengembangan keilmuan *Human-Computer Interaction* (HCI) serta menjadi acuan praktis dalam merancang layanan kesehatan digital yang lebih ramah, aman, dan bermartabat bagi masyarakat lanjut usia.

Bandung, Desember 2026

**Tim Penulis**

---

## DAFTAR ISI

*(Nomor halaman akan dilengkapi saat penyusunan tata letak akhir dokumen)*

- **HALAMAN SAMPUL**
- **HALAMAN JUDUL**
- **KATA PENGANTAR**
- **DAFTAR ISI**
- **DAFTAR TABEL**
- **DAFTAR GAMBAR**
- **BAB I PENDAHULUAN**
  - 1.1 Latar Belakang
  - 1.2 Identifikasi Masalah
  - 1.3 Rumusan Masalah
  - 1.4 Batasan Penelitian
  - 1.5 Tujuan Penelitian
  - 1.6 Manfaat Penelitian
  - 1.7 Sistematika Penulisan
- **BAB II KAJIAN PUSTAKA DAN LANDASAN TEORI**
  - 2.1 *Human-Computer Interaction* (HCI), *Usability*, dan *User Experience*
  - 2.2 *Human-Centred Design* (ISO 9241-210:2019)
  - 2.3 *Gerontechnology*, *Elderly-Centered UX*, dan Kerangka MOLD-US
  - 2.4 *Cognitive Load Theory* pada Perancangan Aplikasi Kesehatan
  - 2.5 Aksesibilitas Digital (WCAG 2.2) dan Ergonomi Layar Sentuh Lansia
  - 2.6 Sistem Reservasi Rawat Jalan, Manajemen Antrean, dan Layanan Loket Hibrida
  - 2.7 Privasi, Kepercayaan, Autentikasi Aksesibel, dan Regulasi Kesehatan Digital Indonesia
  - 2.8 Metode Evaluasi *Usability* dan Aksesibilitas bagi Pengguna Lanjut Usia
  - 2.9 Penelitian Terdahulu dan Analisis Perbandingan
  - 2.10 *Research Gap* dan Kerangka Pemikiran Penelitian
- **BAB III METODOLOGI PENELITIAN**
  - 3.1 Jenis dan Pendekatan Penelitian
  - 3.2 Tahapan Penelitian
  - 3.3 Metode Pengumpulan Data
  - 3.4 Metode Kajian Literatur
  - 3.5 Metode Analisis Produk *Benchmark*
  - 3.6 Metode Identifikasi Kebutuhan Pengguna dan Spesifikasi Sistem
  - 3.7 Metode Perancangan UI/UX
  - 3.8 Metode Verifikasi Desain dan Rancangan Evaluasi *Usability* serta Aksesibilitas
  - 3.9 Instrumen Penelitian
  - 3.10 Teknik Analisis Data
- **BAB IV HASIL DAN PEMBAHASAN**
  - 4.1 Hasil Kajian Literatur Terstruktur
  - 4.2 Hasil Analisis Komparatif Produk *Benchmark*
  - 4.3 Hasil Identifikasi Kebutuhan Pengguna
  - 4.4 Hasil Analisis Kebutuhan Sistem (*Evidence Traceability Matrix*)
  - 4.5 Perumusan Prinsip Desain (*Design Principles*)
  - 4.6 Arsitektur Informasi, *Task Analysis*, dan Alur Interaksi (*User Flow*)
  - 4.7 *Design System* dan Spesifikasi Token Aksesibilitas
  - 4.8 Rancangan *Low-Fidelity Wireframe* dan Spesifikasi *High-Fidelity UI*
  - 4.9 Hasil Verifikasi Desain Berbasis Standar dan Inspeksi Analitis
  - 4.10 Pembahasan
- **BAB V PENUTUP**
  - 5.1 Kesimpulan
  - 5.2 Ketercapaian Tujuan Penelitian
  - 5.3 Keterbatasan Penelitian
  - 5.4 Saran Pengembangan Selanjutnya
- **DAFTAR PUSTAKA**

---

## DAFTAR TABEL

- **Tabel 2.1** Pemetaan Empat Kategori Hambatan Penuaan Kerangka MOLD-US terhadap Implikasi Desain UI/UX (Bab II, Subbab 2.3)
- **Tabel 2.2** Sintesis Perbandingan Penelitian Terdahulu Lintas Empat Klaster Utama (Bab II, Subbab 2.9)
- **Tabel 3.1** Pemetaan Instrumen Penelitian yang Digunakan dan Rancangan Protokol Lanjutan (Bab III, Subbab 3.9)
- **Tabel 4.1** Ringkasan Hasil Sintesis Kajian Literatur Terstruktur (Bab IV, Subbab 4.1)
- **Tabel 4.2** Sintesis Perbandingan Empat Produk *Benchmark* dan Implikasi Desain (Bab IV, Subbab 4.2)
- **Tabel 4.3** *Evidence-Based Proto-Persona* Tiga Aktor Sistem (Bab IV, Subbab 4.3)
- **Tabel 4.4** Pemetaan *User Journey* Lintas Tahap Pelayanan (Bab IV, Subbab 4.3)
- **Tabel 4.5** Ringkasan 33 Spesifikasi Kebutuhan Sistem Berbasis Bukti (Bab IV, Subbab 4.4)
- **Tabel 4.6** Spesifikasi Token Warna dan Hasil Verifikasi Matematis Rasio Kontras WCAG 2.2 (Bab IV, Subbab 4.7)
- **Tabel 4.7** Spesifikasi Tipografi dan Ergonomi Sentuhan Ramah Lansia (Bab IV, Subbab 4.7)
- **Tabel 4.8** Spesifikasi Layar *High-Fidelity UI* dan Keterlacakan *Requirements* (Bab IV, Subbab 4.8)
- **Tabel 4.9** Hasil Audit Spesifikasi Desain terhadap Kriteria W3C WCAG 2.2 (Bab IV, Subbab 4.9)
- **Tabel 4.10** Hasil *Cognitive Walkthrough* dan Inspeksi Mitigasi Hambatan MOLD-US (Bab IV, Subbab 4.9)
- **Tabel 5.1** Evaluasi Ketercapaian Tujuan Penelitian (Bab V, Subbab 5.2)

---

## DAFTAR GAMBAR

- **Gambar 2.1** Diagram Kerangka Pemikiran Penelitian (Bab II, Subbab 2.10)
- **Gambar 3.1** Diagram Alur Lima Tahapan Penelitian Berbasis *Human-Centred Design* (Bab III, Subbab 3.2)
- **Gambar 4.1** Diagram Arsitektur Informasi (*Information Architecture*) Dua Peran (Bab IV, Subbab 4.6)
- **Gambar 4.2** Diagram Alur Interaksi (*User Flow*) Sistem Hibrida *End-to-End* (Bab IV, Subbab 4.6)
- **Gambar 4.3** *Low-Fidelity Wireframe* Mode Pasien Lansia (`L1`–`L5`) (Bab IV, Subbab 4.8)
- **Gambar 4.4** *Low-Fidelity Wireframe* Portal Petugas Administrasi Loket (`P1`–`P2`) (Bab IV, Subbab 4.8)
