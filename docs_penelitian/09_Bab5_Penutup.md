# BAB V
# PENUTUP

---

## 5.1 Kesimpulan

Berdasarkan rangkaian kajian literatur terstruktur, evaluasi komparatif produk *benchmark*, identifikasi kebutuhan berbasis bukti, perancangan UI/UX berbasis *Human-Centred Design* (ISO 9241-210:2019), serta verifikasi analitis terhadap standar aksesibilitas dan heuristik ramah lansia, kesimpulan penelitian yang menjawab kelima rumusan masalah pada Bab I adalah sebagai berikut:

1. **Karakteristik, Hambatan, dan Kebutuhan Lintas Peran:** Data nasional terbaru menunjukkan bahwa 11,93% penduduk Indonesia adalah lanjut usia, 46,96% di antara yang memiliki keluhan kesehatan menjalani rawat jalan (dengan 97,78% pemakai jaminan kesehatan menggunakan BPJS Kesehatan), namun 61,41% berpendidikan tamat SD ke bawah dan 65,87% belum mengakses internet secara rutin (BPS, 2025). Secara HCI, hambatan interaksi lansia mencakup empat dimensi **MOLD-US** (*Cognition, Perception, Physical Ability, Motivation*; Wildenbos et al., 2018) serta keterbatasan *working memory* (*Cognitive Load Theory*; Baxter et al., 2025). Oleh karena itu, sistem reservasi klinik tidak cukup hanya melayani pasien mandiri, tetapi juga wajib mendukung peran pendamping (*caregiver*) secara aman privasi serta efisiensi petugas loket klinik dalam menangani verifikasi kedatangan dan pasien *walk-in*.
2. **Evaluasi Komparatif Empat Produk *Benchmark*:** Keempat produk acuan (**Mobile JKN**, **SATUSEHAT Mobile**, **Halodoc**, dan **APM/Kios Faskes Indonesia**) telah terbukti beroperasi pada lingkungan produksi berskala nyata, namun kematangan implementasi produksi tersebut tidak otomatis menjamin *usability* bagi lansia (dan tidak satu pun diklaim memenuhi tingkat kematangan proses organisasi CMMI karena absennya asesmen formal publik). Bukti empiris mengungkap bahwa Mobile JKN masih berada pada kategori *Low Marginal* / Grade F ($\text{SUS} = 60{,}9 \pm 13{,}47$; UEQ *Below Average*; Handasari et al., 2024) dengan struktur menu kompleks bagi lansia (Hawini et al., 2022), SATUSEHAT Mobile memiliki isu *Error Prevention* dan *Help & Documentation* (Septarina et al., 2025), Halodoc meraih skor SUS baik ($78{,}8$; Prihatni et al., 2024) tetapi didominasi layanan komersial dan transaksi pembayaran, sedangkan mesin APM terkendala literasi baca, ketiadaan media panduan, kegagalan biometrik lansia, dan perilaku menghindar tanpa kehadiran petugas (Djuhaeni & Rohaeni, 2026; Fadlilah et al., 2026; Shih & Chiu, 2023).
3. **Prinsip Desain dan Spesifikasi Kebutuhan Berbasis Keterlacakan Bukti:** Seluruh temuan dari 31 kelompok sumber literatur (38 entri APA edisi ke-7), empat produk *benchmark*, standar **W3C WCAG 2.2**, **ISO 9241-11/210**, **UU PDP No. 27 Tahun 2022**, serta **Permenkes No. 24 Tahun 2022** berhasil diturunkan melalui *Evidence Traceability Matrix* menjadi **7 Prinsip Desain** dan **33 spesifikasi kebutuhan terukur** dalam enam kategori: 8 *Functional* (`FR`), 5 *Usability* (`UR`), 6 *Accessibility* (`AR`), 5 *UX* (`UXR`), 5 *Security & Privacy* (`SPR`), dan 4 *Operational Requirements* (`OR`).
4. **Rancangan UI/UX Sistem Hibrida Ramah Lansia:** Spesifikasi kebutuhan tersebut diwujudkan ke dalam rancangan arsitektur informasi datar (maksimum dua tingkat pada mode pasien), *user flow* hibrida *end-to-end*, *Design System* ramah lansia dengan rasio kontras warna terverifikasi matematis antara **8,15:1 hingga 17,74:1** (seluruh pasangan teks memenuhi **WCAG 2.2 Level AAA $\ge 7{:}1$**), target sentuh minimal **48–72 dp** berjarak **$\ge 16$ dp**, *low-fidelity wireframe*, dan spesifikasi *high-fidelity UI* untuk lima layar utama pasien (`L1`–`L5`, alur reservasi linier tiga langkah tanpa *dropdown* bertingkat, tiket QR *offline-resilient*, masking NIK pada berbagi keluarga, dan tombol panggilan loket persisten) serta dua layar utama Portal Petugas Loket (`P1`–`P2`).
5. **Verifikasi Analitis dan Protokol Evaluasi Lanjutan:** Melalui verifikasi analitis berbasis standar, seluruh 9 kelompok kriteria objektif WCAG 2.2 dan **31 dari 33 *requirements* (93,9%)** dinyatakan terpenuhi pada tingkat spesifikasi desain, sedangkan **2 *requirements* empiris (`UR-01` target TCR $\ge 85\%$ dan `UR-02` target SUS $\ge 75$ / MAUQ $\ge 4{,}0$)** secara transparan belum dapat diklaim terpenuhi sebelum pengujian pengguna dilaksanakan. Untuk itu, telah dirumuskan protokol evaluasi adaptif lansia siap pakai (mengacu ISO 9241-11:2018 dan Wang et al., 2022) yang memadukan skenario tugas objektif, SUS, MAUQ (pasien & penyedia), NASA-TLX, serta etika pengujian ramah lansia.

---

## 5.2 Ketercapaian Tujuan Penelitian

Evaluasi ketercapaian kelima tujuan penelitian yang ditetapkan pada Subbab 1.5 dirangkum secara objektif pada Tabel 5.1.

**Tabel 5.1 Evaluasi Ketercapaian Tujuan Penelitian**

| No | Tujuan Penelitian (Bab I) | Luaran / Bukti Ketercapaian pada Laporan | Status Ketercapaian |
|---:|---|---|---|
| 1 | Mengidentifikasi karakteristik, hambatan interaksi, dan kebutuhan pasien lansia, *caregiver*, dan petugas loket. | Sintesis 31 kelompok sumber literatur (Bab II & Subbab 4.1), data BPS 2025, 3 *Evidence-Based Proto-Persona*, dan *User Journey Map* *end-to-end* (Subbab 4.3). | **Tercapai** *(berbasis data sekunder terverifikasi)* |
| 2 | Menganalisis secara komparatif dan berbasis bukti empat produk *benchmark* nasional. | Evaluasi 6 indikator kematangan produksi (non-CMMI spekulatif) & 11 dimensi UX terhadap Mobile JKN, SATUSEHAT Mobile, Halodoc, dan APM Faskes (Subbab 4.2). | **Tercapai** *(dengan catatan audit piksel versi 2026 terbaru sebagai tindak lanjut)* |
| 3 | Merumuskan prinsip desain dan spesifikasi kebutuhan dengan keterlacakan bukti penuh. | 7 Prinsip Desain dan *Evidence Traceability Matrix* berisi **33 *Requirements*** (`FR`, `UR`, `AR`, `UXR`, `SPR`, `OR`; Subbab 4.4–4.5). | **Tercapai Sepenuhnya** |
| 4 | Menghasilkan rancangan UI/UX sistem reservasi dan antrean loket klinik ramah lansia berbasis HCD. | Arsitektur informasi dua peran, HTA, *User Flow*, *Design System* WCAG 2.2 AAA terhitung matematis, *Wireframe* (`L1`–`L5`, `P1`–`P2`), dan spesifikasi *High-Fidelity UI* (Subbab 4.6–4.8). | **Tercapai pada Tingkat Spesifikasi Desain** *(implementasi prototipe interaktif masuk tahap lanjutan/Fase 7)* |
| 5 | Menyusun protokol dan instrumen evaluasi *usability* serta aksesibilitas yang sesuai untuk lansia dan petugas loket. | Verifikasi analitis WCAG 2.2, *Cognitive Walkthrough* MOLD-US, *Traceability Audit* (Subbab 4.9), dan *Usability Evaluation Plan* lengkap (Subbab 3.8.2–3.10). | **Tercapai** *(eksekusi uji pengguna lapangan merupakan rekomendasi lanjutan)* |

---

## 5.3 Keterbatasan Penelitian

Sebagai bentuk integritas akademik, penelitian ini mencatat lima keterbatasan utama:

1. **Belum Dilaksanakannya Pengujian Pengguna Empiris (*Empirical User Testing*):** Pengumpulan data primer melalui wawancara/observasi klinik maupun uji coba langsung dengan partisipan lansia dan petugas loket tidak dieksekusi pada tahap penelitian ini. Akibatnya, pencapaian efektivitas aktual (TCR), kepuasan (SUS/MAUQ), beban kerja kognitif (NASA-TLX), dan respon nyata lansia berpendidikan rendah terhadap rancangan masih bersifat hipotesis desain yang memerlukan validasi lapangan.
2. **Batas Verifikasi Versi Terkini Produk *Benchmark*:** Evaluasi kelemahan Mobile JKN, SATUSEHAT Mobile, Halodoc, dan APM bersandar pada publikasi ilmiah (2021–2026) dan dokumentasi resmi yang tersedia. Perubahan antarmuka pada pembaruan aplikasi mutakhir di luar periode studi tersebut memerlukan inspeksi perangkat langsung.
3. **Ruang Lingkup Masih pada Spesifikasi Desain (Belum Sistem Produksi):** Rancangan belum mencakup implementasi *backend* produksi, sinkronisasi *bridging* Antrean Online BPJS Kesehatan, maupun pertukaran data FHIR langsung ke platform SATUSEHAT.
4. **Cakupan Variabilitas Disabilitas Lansia:** Fokus perancangan ditujukan bagi lansia dengan penurunan penglihatan, motorik halus, dan memori kerja ringan hingga sedang; kebutuhan khusus bagi lansia dengan demensia berat atau tunanetra total memerlukan adaptasi teknologi bantu (*assistive technology*) lanjutan.
5. **Keterbatasan Akses *Full-Text* pada Sebagian Kecil Literatur Pendukung:** Meskipun mayoritas korpus inti (termasuk BPS 2025, UU PDP, Permenkes 24/2022, WCAG 2.2, MOLD-US, Grindrod 2018, Jin 2007, MAUQ, dan studi benchmark Indonesia) telah diverifikasi langsung dari berkas teks penuh, beberapa rujukan tambahan pada tahap awal masih bersandar pada ringkasan resmi penerbit sehingga detail metodologis mendalamnya dapat terus diperkaya saat naskah utuhnya diakuisisi penuh.

---

## 5.4 Saran Pengembangan Selanjutnya

Berdasarkan temuan dan keterbatasan di atas, direkomendasikan empat langkah pengembangan lanjutan yang terarah:

1. **Implementasi Prototipe Interaktif *High-Fidelity* Berbasis Spesifikasi Bab IV (Fase 7):** Membangun prototipe interaktif dua peran (Aplikasi Pasien Lansia dan Portal Petugas Loket) yang mematuhi secara ketat seluruh token *Design System* WCAG 2.2 AAA, ukuran target sentuh 48–72 dp, alur tiga langkah tanpa *dropdown*, *4-State UI*, *offline cache* tiket, dan masking NIK, diikuti verifikasi *runtime* (uji *zoom* 200%, simulasi buta warna, dan *computed target size*).
2. **Pelaksanaan Uji *Usability* Lapangan dengan Protokol Adaptif Lansia:** Menjalankan protokol evaluasi pada Subbab 3.8.2 terhadap 15–20 lansia ($\ge 60$ tahun dengan variasi pendidikan dan literasi digital, termasuk pasangan *caregiver*) serta 2–5 petugas loket klinik menggunakan kombinasi metrik objektif (TCR, *Time on Task*, *Error Rate*) dan instrumen tervalidasi (SUS, MAUQ versi pasien & penyedia, serta NASA-TLX) dengan *retrospective probing* agar tidak membebani lansia.
3. **Observasi Langsung Fasilitas Kesehatan dan Audit Versi Mutakhir *Benchmark*:** Melakukan observasi alur loket pagi di puskesmas atau klinik pratama serta inspeksi teknis langsung (tangkapan layar, hitung langkah, dan uji kontras *WebAIM/CCA*) pada rilis terbaru Mobile JKN, SATUSEHAT Mobile, dan Halodoc untuk memperkaya pembandingan empiris.
4. **Integrasi Arsitektur Produksi dan Tata Kelola Keamanan:** Pada tahap pengembangan perangkat lunak produksi, sistem disarankan mengimplementasikan API terstandarisasi yang interoperabel dengan SIM-Klinik, *bridging* Antrean Online BPJS Kesehatan, dan SATUSEHAT (FHIR) sesuai Permenkes No. 24 Tahun 2022, disertai uji keamanan penetrasi serta kepatuhan menyeluruh terhadap UU PDP No. 27 Tahun 2022.

---

# DAFTAR PUSTAKA

*(Daftar Pustaka Gabungan Seluruh Bab I–V — Format APA Edisi ke-7, 38 Sumber Terverifikasi)*

Abbasi, M., Khera, S., Dabravolskaj, J., Aissiou, A., & Abbasi-Dezfouly, R. (2024). Family physicians' feedback on the feature design of a digital health platform to streamline the care of older adults. *Geriatrics*, *9*(6), 154. https://doi.org/10.3390/geriatrics9060154

Arslan, S. T. A., O'Connor, S., Karki, B., French, C., & Stanmore, E. (2026). Human-centred design of digital health dashboards in care of older adults: A scoping review. *BMJ Open*, *16*(7), e113525. https://doi.org/10.1136/bmjopen-2025-113525

Aziza, R. F. A., & Ristriani, P. (2023). Measuring UX using usability and heuristic methods in JKN Mobile application. *Jurnal Ilmu Pengetahuan dan Teknologi Komputer (JITK)*, *9*(1), 96–105. https://doi.org/10.33480/jitk.v9i1.4070

Badan Pusat Statistik. (2025). *Statistik penduduk lanjut usia 2025*. Badan Pusat Statistik Republik Indonesia. https://www.bps.go.id

Bangor, A., Kortum, P. T., & Miller, J. T. (2009). Determining what individual SUS scores mean: Adding an adjective rating scale. *Journal of Usability Studies*, *4*(3), 114–123.

Baxter, K. A., Sachdeva, N., & Baker, S. (2025). The application of cognitive load theory to the design of health and behavior change programs: Principles and recommendations. *Health Education & Behavior*, *52*(4), 469–477. https://doi.org/10.1177/10901981251327185

Brooke, J. (1996). SUS: A "quick and dirty" usability scale. Dalam P. W. Jordan, B. Thomas, B. A. Weerdmeester, & A. L. McClelland (Eds.), *Usability evaluation in industry* (hlm. 189–194). Taylor & Francis.

Djuhaeni, S., & Rohaeni, N. (2026). Tinjauan efektifitas penggunaan Anjungan Pendaftaran Mandiri (APM) pada pelayanan pasien rawat jalan di Rumkit TK II Dustira Cimahi tahun 2026. *Indo Green Journal*, *4*(4), 559–566. https://doi.org/10.31004/green.v4i4.1009

Fadlilah, E. S., Marchamah, D. N. S., & Rahayu, S. (2026). Evaluation of self-registration kiosk implementation for National Health Insurance outpatient services at Hospital X Semarang Regency. *Media Gizi Kesmas*, *15*(2), 334–342. https://doi.org/10.20473/mgk.v15i2.2026.334-342

Grindrod, K., Khan, H., Hengartner, U., Ong, S., Logan, A. G., Vogel, D., Gebotys, R., & Yang, J. (2018). Evaluating authentication options for mobile health applications in younger and older adults. *PLOS ONE*, *13*(1), e0189048. https://doi.org/10.1371/journal.pone.0189048

Ha, S., Ho, S. H., Bae, Y.-H., Lee, M., Kim, J. H., Kim, J. H., & Lee, J. (2023). Digital health equity and tailored health care service for people with disability: User-centered design and usability study. *Journal of Medical Internet Research*, *25*, e50029. https://doi.org/10.2196/50029

Handasari, S. P., Wulandari, R., & Haikal. (2024). Evaluation of the usability and user experience of the Jaminan Kesehatan Nasional mobile application in Indonesia. *Healthcare Informatics Research*, *30*(4), 324–333. https://doi.org/10.4258/hir.2024.30.4.324

Hawini, A. H., Restyandito, & Sebastian, D. (2022). Evaluasi dan perancangan antarmuka aplikasi pelayanan kesehatan mobile bagi lansia. *Jurnal Terapan Teknologi Informasi (JUTEI)*, *6*(2), 111–119. https://doi.org/10.21460/jutei.2022.62.213

International Organization for Standardization. (2018). *Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts* (ISO Standard No. 9241-11:2018). https://www.iso.org/standard/63500.html

International Organization for Standardization. (2019). *Ergonomics of human-system interaction — Part 210: Human-centred design for interactive systems* (ISO Standard No. 9241-210:2019). https://www.iso.org/standard/77520.html

James, C. A., Krein, S. L., Yon, S., Dorsch, M. P., Piette, J. D., & Nallamothu, B. K. (2026). Patient and clinician attitudes toward mobile health apps: Qualitative study. *JMIR mHealth and uHealth*, *14*, e77519. https://doi.org/10.2196/77519

Jin, Z. X., Plocher, T., & Kiff, L. M. (2007). Touch screen user interfaces for older adults: Button size and spacing. Dalam C. Stephanidis (Ed.), *Universal access in human-computer interaction: Coping with diversity* (LNCS, Vol. 4554, hlm. 933–941). Springer. https://doi.org/10.1007/978-3-540-73279-2_104

Kementerian Kesehatan Republik Indonesia. (2022). *Peraturan Menteri Kesehatan Republik Indonesia Nomor 24 Tahun 2022 tentang Rekam Medis*. JDIH Kementerian Kesehatan RI. https://jdih.kemkes.go.id/

Kushendriawan, M. A., Santoso, H. B., Putra, P. O. H., & Schrepp, M. (2021). Evaluating user experience of a mobile health application "Halodoc" using User Experience Questionnaire and usability testing. *Jurnal Sistem Informasi*, *17*(1), 58–71. https://doi.org/10.21609/jsi.v17i1.1063

Morey, S. A., Stuck, R. E., Chong, A. W., Barg-Walkow, L. H., Mitzner, T. L., & Rogers, W. A. (2019). Mobile health apps: Improving usability for older adult users. *Ergonomics in Design*, *27*(4), 4–13. https://doi.org/10.1177/1064804619840731

Pan, W., & Dong, C. (2026). Optimizing human–AI interaction for older adults: A user interface experience study on accessible medical diagnostic interfaces. *IEEE Access*. https://doi.org/10.1109/ACCESS.2026.3718379

Park, G. E., Park, Y.-H., Kim, K. G., Park, J. Y., Hwang, M., & Lee, S. (2024). Mobile application for digital health coaching in the self-management of older adults with multiple chronic conditions: A development and usability study. *Healthcare Informatics Research*, *30*(4), 344–354. https://doi.org/10.4258/hir.2024.30.4.344

Petrovčič, A., Taipale, S., Rogelj, A., & Dolničar, V. (2018). Design of mobile phones for older adults: An empirical analysis of design guidelines and checklists for feature phones and smartphones. *International Journal of Human-Computer Interaction*, *34*(3), 251–264. https://doi.org/10.1080/10447318.2017.1345142

Prihatni, R., Hastono, S. P., & Afrizal, S. H. (2024). Evaluasi kualitas aplikasi kesehatan menggunakan System Usability Scale. *Jurnal Manajemen Informasi Kesehatan*, *9*(1), 1–9. https://doi.org/10.51851/jmis.v9i1.492

Republik Indonesia. (2022). *Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi*. Database Peraturan BPK RI. https://peraturan.bpk.go.id/Details/229240/uu-no-27-tahun-2022

Septarina, A. A., Arifiyanto, A. A., Usman, & Farikhin, M. I. (2025). Usability evaluation Satu Sehat application using heuristic evaluation method. *G-Tech: Jurnal Teknologi Terapan*, *9*(1), 563–569. https://doi.org/10.70609/gtech.v9i1.6332

Shih, C.-F., & Chiu, T.-P. (2023). Approach or avoid away from kiosks for the elderly? A study on acceptance and behavioral intention of self-service in hospitals. *Proceedings of IASDR 2023: Life-Changing Design*. Design Research Society. https://doi.org/10.21606/iasdr.2023.253

Toga-Sato, S., Tosaki, T., Kondo, M., Tsunekawa, S., Kato, Y., Nakamura, J., & Kamiya, H. (2021). Impact of actual waiting time and perceived waiting time on treatment satisfaction in patients receiving outpatient diabetes care. *Diabetology International*, *12*(3), 293–300. https://doi.org/10.1007/s13340-020-00486-y

Utami, N. M. S., Nopiyani, N. M. S., Putra, I. W. G. A. E., & Artawan, I. K. (2026). Online queue use, objective waiting time, and patient satisfaction: The mediating role of perceived waiting time in a specialized eye hospital. *Nursing and Health Sciences Journal (NHSJ)*, *6*(4), 619–632. https://doi.org/10.53713/nhsj.v6i4.754

Wang, Q., Liu, J., Zhou, L., Tian, J., Chen, X., Zhang, W., Wang, H., Zhou, W., & Gao, Y. (2022). Usability evaluation of mHealth apps for elderly individuals: A scoping review. *BMC Medical Informatics and Decision Making*, *22*, 317. https://doi.org/10.1186/s12911-022-02064-5

Wang, W., Grundy, J., Khalajzadeh, H., Madugalla, A., & Obie, H. O. (2026). Designing adaptive user interfaces for mHealth applications targeting chronic disease: A user-centered approach. *ACM Transactions on Software Engineering and Methodology*, *35*(2), Article 54, 1–57. https://doi.org/10.1145/3731750

Wildenbos, G. A., Peute, L. W. P., & Jaspers, M. W. M. (2018). Aging barriers influencing mobile health usability for older adults: A literature based framework (MOLD-US). *International Journal of Medical Informatics*, *114*, 66–75. https://doi.org/10.1016/j.ijmedinf.2018.03.012

World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2* (W3C Recommendation, 5 October 2023). https://www.w3.org/TR/WCAG22/

Wu, Q., Huang, L., & Zong, J. (2023). User interface characteristics influencing medical self-service terminals behavioral intention and acceptance by Chinese elderly: An empirical examination based on an extended UTAUT model. *Sustainability*, *15*(19), 14252. https://doi.org/10.3390/su151914252

Yang, Z., Xu, X., Yao, B., Rogers, E., Zhang, S., Intille, S., Shara, N., Gao, G. G., & Wang, D. (2024). Talk2Care: An LLM-based voice assistant for communication between healthcare providers and older adults. *Proceedings of the ACM on Interactive, Mobile, Wearable and Ubiquitous Technologies*, *8*(2), Article 73. https://doi.org/10.1145/3659625

Yeh, P. (2025). Exploring touchscreen interface design for home health management products: Effects of button size and position on elderly users. *Perceptual and Motor Skills*. https://doi.org/10.1177/00315125251345594

Zhao, P., Yoo, I., Lavoie, J., Lavoie, B. J., & Simoes, E. (2017). Web-based medical appointment systems: A systematic review. *Journal of Medical Internet Research*, *19*(4), e134. https://doi.org/10.2196/jmir.6747

Zhou, L., Bao, J., Setiawan, I. M. A., Saptono, A., & Parmanto, B. (2019). The mHealth App Usability Questionnaire (MAUQ): Development and validation study. *JMIR mHealth and uHealth*, *7*(4), e11500. https://doi.org/10.2196/11500
