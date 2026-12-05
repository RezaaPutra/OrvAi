# Orv AI — Asisten Troubleshooting Teknologi Digital

Tanggal: 5 Desember 2026

Proyek UAS Kecerdasan Buatan, Kategori D: Chatbot / Virtual Assistant. Aplikasi berjalan di browser dan menggunakan mesin pengenalan intent berbasis TF-IDF serta Cosine Similarity yang diimplementasikan secara lokal. Tidak ada layanan API AI generatif yang dipanggil saat aplikasi menjawab pertanyaan.

## 1. Identitas dan tujuan

Orv AI adalah prototipe chatbot untuk membantu pengguna melakukan pemeriksaan awal terhadap masalah komputer/laptop, ponsel Android, Windows, Wi-Fi, koneksi internet, penyimpanan, aplikasi, browser, printer, file, pembaruan sistem, audio, kamera, Bluetooth, USB/flashdisk, baterai, overheating, malware, phishing, dan keamanan akun. Orv AI juga dapat menjawab pertanyaan tentang kemampuan, cara penggunaan, metode, sumber pengetahuan, dan batasan aplikasinya.

Aplikasi memberikan panduan umum yang bersumber dari dokumentasi resmi. Hasilnya bukan diagnosis pasti dan bukan pengganti dukungan teknis atau pusat servis. Langkah teknis dapat berbeda menurut merek, model, versi sistem operasi, dan konfigurasi perangkat.

## 2 Persyaratan Sistem dan Dependensi

### Kebutuhan Menjalankan Aplikasi
- Sistem operasi Windows 10/11 atau sistem operasi lain yang mendukung Python.
- Browser modern seperti Google Chrome atau Microsoft Edge.
- Python 3 untuk menjalankan server HTTP lokal.

### Komponen Pendukung
- HTML5, CSS, dan JavaScript untuk pengembangan aplikasi.
- PDF.js 3.11.174 untuk ekstraksi teks PDF, sudah disertakan secara lokal pada folder `vendor/`.
- DecompressionStream API untuk mendukung ekstraksi dokumen DOCX pada browser yang kompatibel.
- localStorage untuk menyimpan pengetahuan tambahan dan dokumen pada browser lokal.

### Kebutuhan Pengujian
- Node.js untuk menjalankan pengujian otomatis.
- Pengujian dapat dijalankan dengan `node tests/run.js` atau `npm test`.

### Catatan
Aplikasi tidak memerlukan database server, API key, maupun instalasi dependensi melalui `npm install` untuk penggunaan normal. Library pendukung PDF sudah disediakan di dalam repository.

## 3. Fitur

- 23 topik troubleshooting, 6 topik tanya-jawab tentang Orv AI, serta intent sapaan dan terima kasih (31 intent bawaan seluruhnya).
- Memahami variasi bahasa formal, bahasa sehari-hari, singkatan, sinonim, typo ringan, dan kalimat singkat yang belum lengkap.
- Normalisasi istilah dan slang, mempertahankan kata negasi penting, koreksi ejaan berbasis Levenshtein, stopword removal, dan stemming sederhana.
- Representasi TF-IDF dan pengukuran Cosine Similarity untuk memilih intent; aturan pengarah khusus dipakai untuk FAQ Orv AI dan pertanyaan umum tertentu tanpa memalsukan skor Cosine.
- Penanganan fallback yang memberi contoh pertanyaan, ambiguitas yang tetap menyertakan pemeriksaan awal aman dan satu pertanyaan klarifikasi, multi-topik, serta pertanyaan lanjutan berbasis konteks satu sesi.
- Prioritas konteks diperbaiki: topik teknis baru (misalnya “laptop/komputer lambat itu karena apa”) tidak lagi dianggap sebagai lanjutan FAQ Orv AI hanya karena memakai kata “itu”. Balasan pendek seperti “masih sama” dan “RAM-nya 95%” tetap dapat memakai konteks.
- Panel penjelasan proses yang menampilkan kandidat intent, skor kemiripan, token, koreksi ejaan, entitas, dan status keputusan. Skor kemiripan bukan probabilitas atau jaminan kebenaran jawaban.
- Jawaban intent dilengkapi tautan sumber dan cakupan berlakunya.
- Tambah/ubah/hapus pengetahuan manual, beserta judul dan URL sumber HTTPS.
- Unggah PDF, DOCX, TXT, MD, dan CSV untuk pencarian passage lokal. Jawaban dokumen menunjukkan nama file dan halaman/bagian.
- Cadangan/pemulihan JSON untuk pengetahuan manual.
- Antarmuka responsif untuk desktop dan ponsel.

## 4. Topik Knowledge Base

| ID | Topik | Sumber utama |
|---|---|---|
| `pc_lambat` | Komputer/laptop lambat | Microsoft Support |
| `ponsel_lambat` | Ponsel Android lambat | Android Help / Google |
| `koneksi_umum` | Wi-Fi atau internet umum bermasalah | Microsoft Support dan Android Help |
| `diagnosis_umum` | Bantuan mengidentifikasi masalah perangkat yang belum spesifik | Panduan pemeriksaan umum |
| `wifi_windows` | Wi-Fi Windows bermasalah | Microsoft Support |
| `internet_android` | Internet Android bermasalah | Android Help / Google |
| `storage_penuh` | Penyimpanan Windows penuh | Microsoft Support |
| `aplikasi_windows` | Aplikasi Windows error | Microsoft Support |
| `browser_error` | Browser tidak bisa membuka situs | Google Chrome Help |
| `printer_error` | Printer tidak bisa mencetak | Microsoft Support |
| `file_hilang` | File terhapus/hilang | Microsoft Support |
| `windows_update` | Windows Update gagal | Microsoft Support |
| `startup_error` | Windows gagal menyala/boot | Microsoft Support |
| `stop_code` | Blue screen/stop code | Microsoft Support |
| `camera_error` | Kamera Windows tidak berfungsi | Microsoft Support |
| `usb_error` | Perangkat USB/flashdisk tidak dikenali | Microsoft Support |
| `audio_error` | Audio/mikrofon tidak berfungsi | Microsoft Support |
| `bluetooth_error` | Bluetooth tidak bisa terhubung | Microsoft Support |
| `overheat` | Laptop terlalu panas | Dell Support (cakupan perangkat Dell) |
| `baterai_cepat_habis` | Baterai laptop cepat habis | Microsoft Support (Windows) |
| `malware` | Pemeriksaan virus/malware | Microsoft Support |
| `phishing` | Mengenali pesan phishing | CISA dan BPT Komdigi |
| `akun_diretas` | Akun Google diretas/diambil alih | Google Account Help |
| `orv_fitur` | Kemampuan dan fitur Orv AI | Dokumentasi implementasi proyek |
| `orv_tentang` | Identitas dan tujuan Orv AI | Dokumentasi implementasi proyek |
| `orv_cara_pakai` | Cara menggunakan Orv AI | README dan antarmuka aplikasi |
| `orv_metode` | Metode dan cara kerja AI Orv AI | Source code dan referensi ilmiah |
| `orv_sumber` | Sumber pengetahuan Orv AI | Master Reference Orv AI |
| `orv_batasan` | Batasan Orv AI | Dokumentasi implementasi proyek |

Cakupan sumber bersifat spesifik. Contohnya, panduan overheating Dell tidak boleh dianggap sebagai prosedur resmi untuk semua merek; artikel baterai Microsoft berlaku untuk Windows. Rincian URL, penerbit, ruang lingkup, dan referensi ilmiah kandidat ada di `REFERENSI.md`.

## 5. Struktur proyek

```text
index.html
css/style.css
js/knowledge.js          # basis pengetahuan dan sumber jawaban
js/engine.js             # preprocessing, TF-IDF, cosine, klasifikasi, retrieval dokumen
js/app.js                # antarmuka, riwayat, knowledge manager, unggah dokumen
vendor/                  # pdf.js 3.11.174 dan lisensi
assets/icon.webp         # ikon Orv AI
contoh-dokumen/          # dokumen contoh troubleshooting (TXT, DOCX, dan PDF berteks)
tests/run.js             # pengujian otomatis (regresi A-G dan J, evaluasi generalisasi H, I, dan K)
tests/hasil-pengujian.md # hasil aktual dari pengujian otomatis
tests/screenshots/       # tangkapan layar pemeriksaan antarmuka
tests/ui-smoke-check.md # catatan pemeriksaan antarmuka Chromium
REFERENSI.md             # daftar pustaka dan dokumentasi sumber
```

## 6. Perbaikan berdasarkan pengujian dan audit

- Konteks percakapan: pertanyaan teknis baru tidak lagi ditimpa konteks FAQ Orv AI sebelumnya. Sistem memeriksa penanda topik teknis sebelum memakai konteks, sedangkan balasan singkat seperti "masih sama" dan "RAM-nya 95%" tetap memakai konteks.
- Gaya bahasa: contoh pertanyaan awal dan saran fallback memakai bahasa Indonesia formal; jawaban menyesuaikan gaya formal/informal pengguna, atau mengikuti instruksi eksplisit.
- Gerbang kata kunci diperluas untuk sinonim umum pada topik file, USB, phishing, akun Google, dan performa (misalnya folder, pendrive, SMS, hadiah/undian, login mencurigakan, tidak merespons).
- Koreksi ejaan Levenshtein mensyaratkan huruf pertama yang sama, sehingga kata benar seperti "retak" tidak berubah menjadi "cetak". Masalah pengisian daya diarahkan ke fallback, bukan panduan penghematan baterai.
- Aturan pengarah FAQ Orv AI mewajibkan subjek Orv AI/chatbot/asisten/aplikasi ini; sebelumnya "cara kerja printer", "algoritma sorting", dan "cara menggunakan Excel" salah dijawab sebagai FAQ Orv AI.
- Gerbang phishing tidak lagi cocok hanya dengan kata "password"; "cara reset password Windows" kini fallback.
- Pencarian dokumen: isyarat seperti "pada panduan" atau "menurut dokumen" memprioritaskan dokumen, passage dipecah per judul bagian (PDF memakai pemisah baris asli), dokumen bernama sama tidak dapat dimuat dua kali, dan pengujian memakai berkas contoh yang sebenarnya.
- Tombol "Keluar" diberi label "Mulai ulang sesi" karena hanya mereset sesi.
- Pengujian: tiga set evaluasi generalisasi (H, I, K), metrik per kelas, analisis sensitivitas ambang, dan pengukuran tumpang tindih uji regresi dengan contoh latih.

## 7. Cara menjalankan

Kebutuhan: browser modern dan Python 3 (untuk server lokal) atau server statis lain. Tidak diperlukan database dan tidak ada API key.

1. Ekstrak ZIP.
2. Buka terminal pada folder proyek.
3. Jalankan:

```powershell
py -m http.server 8000
```

Jika perintah `py` tidak tersedia, coba `python -m http.server 8000`. Pada macOS/Linux, gunakan `python3 -m http.server 8000`.

4. Buka `http://localhost:8000` pada browser.

Jangan menjalankan lewat `file://` jika fitur PDF worker tidak berfungsi; gunakan server lokal seperti di atas.

## 8. Cara kerja metode AI

```mermaid
flowchart TD
 A[Input pengguna] --> B[Validasi input]
 B --> C[Normalisasi dan sinonim]
 C --> D[Koreksi ejaan Levenshtein]
 D --> E[Stopword removal dan stemming]
 E --> F[Bobot TF-IDF pertanyaan]
 F --> G[Cosine Similarity terhadap contoh intent]
 F --> H[Retrieval passage dokumen]
 G --> I{Keputusan intent}
 H --> J{Passage cukup relevan?}
 I -->|Satu intent cukup cocok| K[Jawaban Knowledge Base]
 I -->|Skor berdekatan| L[Panduan awal aman + klarifikasi terarah]
 I -->|Dua intent dan kata hubung| M[Jawab multi-topik]
 I -->|Skor/bukti tidak cukup| N[Fallback atau follow-up]
 J -->|Ya| O[Jawaban dokumen + halaman/bagian]
 J -->|Tidak| I
```

### Pengenalan intent

1. Contoh pertanyaan dalam `js/knowledge.js` diperlakukan sebagai dokumen latih.
2. Pertanyaan pengguna dinormalisasi, dikoreksi ejaannya, dibuang stopword, dan distemming.
3. TF-IDF memberi bobot pada istilah berdasarkan frekuensi dan kelangkaannya dalam kumpulan contoh.
4. Cosine Similarity mengukur kemiripan vektor pertanyaan dengan contoh latih. Skor intent diambil dari kecocokan terbaik dalam setiap intent.
5. Untuk FAQ tentang Orv AI dan beberapa pertanyaan umum, aturan pengarah digunakan agar maksud yang jelas tidak kalah oleh skor kemiripan yang rendah. Panel proses menandai saat aturan ini aktif.
6. Mesin memutuskan jawaban, panduan awal plus klarifikasi, multi-topik, fallback, atau follow-up sesuai ambang dan bukti kata yang cocok.

Parameter pada `js/engine.js`:

| Parameter | Nilai | Fungsi |
|---|---:|---|
| `TH` | 0,30 | Ambang awal skor intent |
| `RATIO` | 0,80 | Rasio kandidat kedua terhadap pertama untuk indikasi ambigu |
| Rasio multi-topik | 0,45 | Kandidat kedua dapat dijawab bersama jika input memiliki kata hubung |
| Bukti satu token | 0,42 dan hanya satu pemilik intent | Mencegah satu istilah umum memicu klasifikasi yang terlalu luas |
| `DOC_TH` | 0,16 | Ambang dasar passage dokumen; keputusan akhir juga memeriksa cakupan kata |
| Override dokumen | 0,27 | Passage yang lebih kuat dapat diprioritaskan terhadap intent |

Skor Cosine bukan probabilitas. Ambang adalah parameter heuristik yang harus dievaluasi pada pertanyaan uji yang berbeda dari contoh latih.

### Pencarian dari dokumen

Teks dari PDF/DOCX/TXT/MD/CSV diekstrak dan dipecah menjadi passage. Passage diberi vektor TF-IDF dan dibandingkan dengan pertanyaan pengguna. Sistem menampilkan passage terpilih, nama dokumen, dan nomor halaman atau bagian. Dokumen yang diunggah diproses di browser dan disimpan pada localStorage perangkat yang sama. Sistem tidak otomatis memverifikasi isi dokumen.

## 9. Pengujian

Jalankan:

```bash
node tests/run.js
```

Pengujian terdiri atas tiga jenis yang tidak boleh dicampur dalam laporan.

**Uji regresi (kelompok A sampai G dan J, 110 skenario).** Memastikan perilaku yang sudah ditetapkan tetap terjaga: pengenalan intent formal/informal, FAQ Orv AI, typo dan singkatan, ambiguitas, multi-topik, konteks, pencarian dokumen (memakai berkas contoh yang dikirim), perbaikan aturan pengarah, dan 22 uji fungsi gaya bahasa. Hasil: 110/110 lulus. Angka ini **bukan akurasi**: 26 dari 64 input kelompok A sampai D (41%) memiliki token identik dengan contoh latih, dan 22 skenario adalah uji fungsi gaya bahasa. Pengukuran ini dicetak otomatis pada `tests/hasil-pengujian.md` bagian N.

**Evaluasi generalisasi (kelompok H, I, dan K, 77 kalimat).** Kalimat ditulis di luar contoh latih untuk melihat penanganan parafrase dan pertanyaan di luar cakupan. Hasil dilaporkan apa adanya.

| Set | Ukuran | Hasil | Status independensi |
|---|---:|---|---|
| H | 24 | 22/24; dalam cakupan 17/19; 0 jawaban yakin salah | Dipakai menemukan celah pada tahap sebelumnya. Tidak independen. |
| I | 24 | 23/24; dalam cakupan 19/20; 0 jawaban yakin salah | Hasil sebelum perbaikan adalah 20/24. Kenaikan berasal dari perbaikan yang dibuat dari kegagalan set ini, sehingga tidak independen. |
| K | 29 | **25/29**; dalam cakupan 20/23; **2 jawaban yakin salah** | Ditulis setelah perbaikan terakhir dan dijalankan sekali pada kode final tanpa penyesuaian. Perkiraan generalisasi paling bersih, tetapi kecil dan tetap ditulis oleh pengembang/asisten AI. |
| Gabungan H+I+K | 77 | 70/77 (90,9%); 2 jawaban yakin salah | Dipengaruhi H dan I yang sudah disetel, sehingga cenderung optimistis. Angka Set K lebih jujur: 25/29 (86,2%). |

Kegagalan Set K: (1) "Foto-foto di laptop terhapus tidak sengaja, bisa dikembalikan?" fallback karena gerbang file hilang tidak memuat kata "foto"; (2) "Seseorang masuk ke akun Google saya tanpa izin" fallback karena frasa tidak ada pada gerbang akun; (3) "Apa Orv AI bisa memperbaiki laptop saya langsung?" dijawab `orv_fitur`, seharusnya `orv_batasan` (jawaban yakin salah); (4) "Layar laptop saya hitam tetapi lampu menyala" dijawab `startup_error`; topik layar hitam belum tercakup (jawaban yakin salah). Kegagalan ini **sengaja tidak diperbaiki** agar Set K tetap jujur sebagai bukti keterbatasan; perbaikan sebaiknya divalidasi dengan set baru.

**Metrik dan sensitivitas.** `tests/hasil-pengujian.md` bagian L memuat presisi dan recall per kelas, dan bagian M memuat analisis sensitivitas ambang TH (0,20 sampai 0,40) dan RATIO (0,70 sampai 0,90). Ambang bawaan 0,30 dan 0,80 berada di wilayah yang stabil; TH 0,40 menurunkan kecocokan dari 70/77 menjadi 67/77.

**Pengujian antarmuka.** Antarmuka dijalankan di Chromium headless (Playwright) pada lingkungan pengembangan: beranda, validasi input, pergantian gaya bahasa, ambiguitas, panel proses AI, unggah dan pencarian TXT/DOCX/PDF, penolakan dokumen ganda, penyimpanan setelah muat ulang, dan tampilan 390 px tanpa gulir horizontal. Tangkapan layar ada di `tests/screenshots/`, hasil ringkas di `tests/ui-smoke-check.md`. Pengujian ini tidak menggantikan pencobaan langsung Anda di Chrome/Edge sebelum demonstrasi.

## 10. Pengelolaan pengetahuan dan data

- Pengetahuan bawaan ada di `js/knowledge.js`. Ubah jawaban hanya setelah memeriksa sumber dan cakupan perangkatnya.
- Untuk menambah pengetahuan manual, buka tombol Pengaturan → Tambah manual. Masukkan setidaknya satu contoh pertanyaan; untuk fakta/langkah teknis, sertakan judul dan URL sumber HTTPS.
- Untuk dokumen, buka Pengaturan → Tambah dari dokumen. Batas aplikasi: 5 dokumen, 10 MB per dokumen, maksimum 100 halaman pertama PDF, dan 800 passage per dokumen. PDF hasil scan berupa gambar belum didukung (tidak ada OCR).
- Pengetahuan manual dan dokumen disimpan di localStorage browser pada perangkat yang sama. Hapus data situs/browser dapat menghapusnya. Gunakan fitur cadangan JSON untuk pengetahuan manual; file unggahan perlu disimpan ulang jika pindah perangkat.
- Data uji dan variasi contoh disusun manual oleh pengembang; bukan kumpulan data pribadi pengguna.

## 11. Batasan dan keselamatan

- Klasifikasi berbasis kemiripan teks dan aturan pengarah terbatas; sistem tidak memahami makna seperti model bahasa generatif. Kalimat yang jauh dari contoh dapat memicu fallback atau panduan awal yang perlu diperjelas.
- Jawaban adalah panduan awal, dapat berbeda menurut perangkat/versi, dan tidak memeriksa perangkat secara langsung.
- Untuk panas ekstrem, baterai menggembung, bau terbakar/kimia, kerusakan fisik, dugaan peretasan, atau risiko kehilangan data, hentikan tindakan berisiko dan hubungi produsen/teknisi/penyedia layanan resmi.
- Jangan unggah file rahasia, dokumen pribadi, kata sandi, OTP, kode pemulihan, atau data sensitif.
- PDF scan/gambar tidak dibaca; DOCX mengambil teks utama dari `word/document.xml` dan tidak menjamin ekstraksi sempurna untuk tabel, header, footer, atau gambar.
- Konteks percakapan hanya satu topik terakhir per sesi; percakapan tidak disimpan di server.
- Cakupan topik terbatas pada 23 topik troubleshooting dan 6 topik FAQ (31 intent termasuk sapaan dan terima kasih). Masalah pengisian daya (laptop tidak mengisi), kertas macet pada printer, keyboard/mouse, layar hitam, dan platform akun selain Google belum punya topik; pertanyaan tersebut diarahkan ke fallback atau, pada kasus tertentu (misalnya layar hitam dengan lampu menyala), dapat salah diarahkan ke topik terdekat.
- Gerbang kata kunci wajib per topik (`REQUIRED_TERMS`) membuat kalimat yang tidak memuat satu pun kata kunci topik jatuh ke fallback walau maknanya jelas bagi manusia.
- Pada evaluasi generalisasi Set K masih ada 2 jawaban yakin yang salah (lihat bagian 8). Contoh: "Apa Orv AI bisa memperbaiki laptop saya langsung?" dijawab sebagai kemampuan, bukan batasan.

## 12. Dependensi dan atribusi

- **PDF.js 3.11.174** (Mozilla) untuk ekstraksi teks PDF; lisensi Apache-2.0 disertakan pada `vendor/LICENSE-pdfjs.txt`.
- **Plus Jakarta Sans** dari Google Fonts (opsional; fallback ke font sistem jika offline).
- Selain itu, mesin NLP dibuat dalam JavaScript proyek dan tidak memanggil API AI eksternal.

## 13. Pengungkapan bantuan AI generatif

> ChatGPT (OpenAI) digunakan sebagai alat bantu audit kode, pembahasan rancangan, debugging, penyusunan beberapa perubahan program, pembuatan skenario pengujian, dan pemeriksaan dokumentasi pada tahap awal pengembangan.
>
> Claude (Anthropic) digunakan pada tahap perbaikan berikutnya sebagai alat bantu peninjauan kesesuaian proyek dengan lembar penugasan, penulisan dan penjalanan uji generalisasi (kelompok H dan I), perbaikan gerbang kata kunci dan koreksi ejaan pada `js/engine.js`, penambahan contoh latih pada `js/knowledge.js`, pembuatan contoh dokumen DOCX/PDF, serta penyusunan ulang dokumentasi.
>
> Claude (Anthropic) juga digunakan pada tahap audit akhir untuk mengaudit kesesuaian proyek dengan lembar penugasan, memperbaiki aturan pengarah, gerbang kata kunci, pemecahan passage dokumen, berkas dokumen contoh, skrip pengujian (regresi J, Set K, metrik, sensitivitas), dan dokumentasi, serta menjalankan pemeriksaan antarmuka di browser headless.
>
> Penulis tetap bertanggung jawab meninjau, memahami, menjalankan, serta mampu menjelaskan seluruh kode dan hasilnya.

## 14. Identitas akademik

Nama, NIM, kelas, program studi, dosen pengampu, dan tahun akademik tercantum pada sampul laporan UAS.

## Adaptasi gaya bahasa

- Contoh pertanyaan awal, saran topik, dan label kata kunci menggunakan bahasa Indonesia formal.
- Tanpa preferensi khusus, Orv AI mendeteksi penanda bahasa sehari-hari dan menyesuaikan gaya respons pada pesan tersebut.
- Pengguna dapat meminta, misalnya, "Gunakan bahasa santai" atau "Gunakan bahasa formal". Preferensi berlaku selama percakapan aktif dan dapat diubah kapan saja.
- Jawaban berasal dari templat Knowledge Base yang disesuaikan dengan aturan gaya bahasa; sistem ini bukan model generatif dan tidak memiliki fleksibilitas bahasa bebas seperti ChatGPT.
- Jika pengguna menggunakan bahasa formal, respons tetap formal. Jika pengguna menggunakan bahasa santai, respons dibuat lebih santai tanpa mengubah istilah teknis, langkah keselamatan, atau isi sumber.
