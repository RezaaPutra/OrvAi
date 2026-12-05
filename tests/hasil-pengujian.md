# Hasil Pengujian Orv AI – Variasi Bahasa, Ambiguitas, dan Fitur Chatbot

Tanggal pengujian: 2026-12-05

> Catatan: variasi pertanyaan disusun manual sebagai data uji. Ini bukan dataset publik dan tidak menggunakan data pribadi pengguna.
> Lulus berarti keputusan mesin sesuai hasil yang diharapkan untuk skenario tersebut; bukan klaim akurasi universal.

## A. Pertanyaan teknis formal

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Laptop saya berjalan lambat | pc_lambat | pc_lambat | 68.8% | Lulus | Bahasa formal: performa laptop |
| 2 | Laptop tidak bisa connect ke Wi-Fi Windows | wifi_windows | wifi_windows | 100.0% | Lulus | Wi-Fi Windows |
| 3 | Android saya ada sinyal tetapi internet tidak jalan | internet_android | internet_android | 89.0% | Lulus | Koneksi Android |
| 4 | Drive C hampir penuh di Windows | storage_penuh | storage_penuh | 96.3% | Lulus | Penyimpanan penuh |
| 5 | Aplikasi Windows menutup sendiri saat dibuka | aplikasi_windows | aplikasi_windows | 58.0% | Lulus | Aplikasi crash |
| 6 | Google Chrome menampilkan Aw Snap | browser_error | browser_error | 69.4% | Lulus | Browser error |
| 7 | Printer terdeteksi offline di komputer | printer_error | printer_error | 94.7% | Lulus | Printer |
| 8 | Cara mengembalikan file terhapus di Windows | file_hilang | file_hilang | 63.4% | Lulus | Pemulihan file |
| 9 | Windows Update gagal diinstal | windows_update | windows_update | 87.9% | Lulus | Pembaruan sistem |
| 10 | Speaker laptop tidak mengeluarkan suara | audio_error | audio_error | 87.9% | Lulus | Audio |
| 11 | Bluetooth laptop tidak mau pairing dengan headset | bluetooth_error | bluetooth_error | 72.5% | Lulus | Bluetooth |
| 12 | Bagaimana scan virus di Windows Defender | malware | malware | 82.6% | Lulus | Pemeriksaan malware |
| 13 | Email mencurigakan meminta password dan OTP | phishing | phishing | 89.3% | Lulus | Phishing |
| 14 | Laptop cepat panas saat bermain game | overheat | overheat | 51.5% | Lulus | Overheating |
| 15 | Baterai laptop cepat habis meskipun tidak digunakan | baterai_cepat_habis | baterai_cepat_habis | 70.8% | Lulus | Baterai laptop |
| 16 | Akun Gmail saya dibajak dan nomor pemulihan diganti | akun_diretas | akun_diretas | 71.7% | Lulus | Akun Google |
| 17 | Ponsel saya lemot | ponsel_lambat | ponsel_lambat | 100.0% | Lulus | Performa Android |
| 18 | Wi-Fi tidak terhubung | koneksi_umum | koneksi_umum | 100.0% | Lulus | Koneksi umum tanpa menyebut perangkat. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 19 | Komputer saya sering mati sendiri | startup_error | startup_error | 100.0% | Lulus | Komputer mati mendadak |
| 20 | Laptop tidak bisa digunakan | diagnosis_umum | diagnosis_umum | 100.0% | Lulus | Masalah perangkat belum spesifik. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 21 | Halo | sapaan | sapaan | 100.0% | Lulus | Sapaan |
| 22 | Terima kasih atas bantuannya | terima_kasih | terima_kasih | 64.3% | Lulus | Penutup percakapan |

## B. Bahasa sehari-hari, singkatan, typo, dan kalimat tidak lengkap

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Laptop gue ngelag parah | pc_lambat | pc_lambat | 100.0% | Lulus | Slang gue dan ngelag |
| 2 | Batre cepet drop | baterai_cepat_habis | baterai_cepat_habis | 100.0% | Lulus | Slang batre, cepet, dan drop |
| 3 | Wi-Fi gue mati nih | koneksi_umum | koneksi_umum | 100.0% | Lulus | Slang dan kalimat singkat. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 4 | Ga bisa internetan | koneksi_umum | koneksi_umum | 100.0% | Lulus | Singkatan ga dan internetan. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 5 | Chrome ngeblank terus | browser_error | browser_error | 33.5% | Lulus | Bahasa santai |
| 6 | Kamera ga bisa nyala pas Zoom | camera_error | camera_error | 100.0% | Lulus | Bahasa santai dan konteks aplikasi |
| 7 | Flashdisk minta format, file penting masih ada | usb_error | usb_error | 77.6% | Lulus | Kondisi USB berisiko kehilangan data |
| 8 | Laptop gw gk konek wifi | wifi_windows | wifi_windows | 100.0% | Lulus | Slang gw, gk, dan konek |
| 9 | Lptop gue lemot | pc_lambat | pc_lambat | 100.0% | Lulus | Typo dan slang |
| 10 | Batre HP cepet drop | baterai_cepat_habis | baterai_cepat_habis | 100.0% | Lulus | Slang pada perangkat mobile |
| 11 | HP gue panas parah | overheat | overheat | 100.0% | Lulus | Slang dan perangkat mobile |
| 12 | Komputer kaga mau nyala | startup_error | startup_error | 100.0% | Lulus | Slang kaga dan nyala |
| 13 | Flashdisk gak kebaca | usb_error | usb_error | 93.7% | Lulus | Slang gak dan kebaca |
| 14 | Wi-Fi gw gk konek | koneksi_umum | koneksi_umum | 100.0% | Lulus | Singkatan dan slang Wi-Fi. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 15 | Lptop saya lelet | pc_lambat | pc_lambat | 100.0% | Lulus | Typo lelet dan laptop |
| 16 | Komputer error saat booting | startup_error | startup_error | 64.8% | Lulus | Istilah teknis booting |
| 17 | Wi-Fi laptop bermasalah | wifi_windows | wifi_windows | 89.1% | Lulus | Perangkat dan topik spesifik |
| 18 | Chrome gak mau buka situs | browser_error | browser_error | 78.6% | Lulus | Bahasa santai browser |
| 19 | Webcam gue gak berfungsi | camera_error | camera_error | 100.0% | Lulus | Slang pada kamera eksternal |

## C. Pertanyaan tentang Orv AI

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Di Orv AI ini bisa apa aja sih? | orv_fitur | orv_fitur | 100.0% | Lulus | Pertanyaan langsung tentang kemampuan Orv AI. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 2 | Apa aja yang bisa kamu bantu? | orv_fitur | orv_fitur | 100.0% | Lulus | Pertanyaan kemampuan dengan bahasa santai. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 3 | Orv AI paham bahasa gaul? | orv_fitur | orv_fitur | 69.4% | Lulus | Pertanyaan tentang bahasa informal |
| 4 | Apa itu Orv AI? | orv_tentang | orv_tentang | 100.0% | Lulus | Identitas chatbot. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 5 | Kamu siapa? | orv_tentang | orv_tentang | 0.0% | Lulus | Identitas dengan bahasa percakapan. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 6 | Gimana cara pakai Orv AI? | orv_cara_pakai | orv_cara_pakai | 100.0% | Lulus | Panduan penggunaan. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 7 | Metode apa yang dipakai Orv AI? | orv_metode | orv_metode | 73.4% | Lulus | Metode NLP. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 8 | Dari mana sumber jawaban Orv AI? | orv_sumber | orv_sumber | 100.0% | Lulus | Asal pengetahuan. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 9 | Apa batasan Orv AI? | orv_batasan | orv_batasan | 100.0% | Lulus | Keterbatasan aplikasi. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 10 | Apa saja yang bisa ditanyakan ke Orv AI? | orv_fitur | orv_fitur | 100.0% | Lulus | Contoh ruang lingkup pertanyaan. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |

## D. Ambiguitas, multi-topik, konteks, dan fallback

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Laptop hang atau panas | ambigu | ambigu | 80.1% | Lulus | Dua kemungkinan masalah; sistem perlu memberi panduan awal dan meminta klarifikasi |
| 2 | Wi-Fi saya tidak jalan di Android | ambigu | ambigu | 43.7% | Lulus | Wi-Fi pada Android dapat mengarah ke pemeriksaan perangkat atau jaringan |
| 3 | Wi-Fi dan printer sama-sama tidak terhubung | multi | multi | 76.6% | Lulus | Dua masalah berbeda dalam satu pesan |
| 4 | Kamera dan mikrofon tidak berfungsi | multi | multi | 79.8% | Lulus | Dua perangkat berbeda dalam satu pesan |
| 5 | Bluetooth dan Wi-Fi tidak berfungsi | multi | multi | 54.5% | Lulus | Dua topik konektivitas dalam satu pesan |
| 6 | Layar laptop berkedip | fallback | fallback | 0.0% | Lulus | Topik di luar cakupan; tidak menebak sebagai kamera |
| 7 | Akun Instagram saya diretas | fallback | fallback | 0.0% | Lulus | Platform akun belum tercakup dalam pengetahuan pemulihan Google |
| 8 | Saya ingin resep nasi goreng | fallback | fallback | 0.0% | Lulus | Pertanyaan di luar domain |
| 9 | Udah dicoba, masih sama | followup | followup | 0.0% | Lulus | Tindak lanjut informal memakai konteks |
| 10 | Terus gimana? | followup | followup | 0.0% | Lulus | Pertanyaan lanjutan singkat |
| 11 | RAM-nya 95% | followup | followup | 0.0% | Lulus | Jawaban pengukuran dalam konteks sebelumnya |
| 12 | Jelaskan lebih detail | followup | followup | 0.0% | Lulus | Permintaan detail memakai konteks |
| 13 | Lebih detail | fallback | fallback | 0.0% | Lulus | Tidak ada konteks sebelumnya |

## E. Regresi konteks: topik baru vs pertanyaan lanjutan

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | laptop/komputer lambat itu karena apa | pc_lambat | pc_lambat | 88.1% | Lulus | Pertanyaan teknis baru tidak boleh diwarisi sebagai lanjutan FAQ Orv AI |
| 2 | Laptop gue ngelag parah, kenapa ya? | pc_lambat | pc_lambat | 100.0% | Lulus | Topik perangkat eksplisit mengalahkan konteks identitas chatbot |
| 3 | Kamera saya tidak berfungsi | camera_error | camera_error | 93.3% | Lulus | Topik kamera eksplisit mengalahkan konteks fitur chatbot |
| 4 | lambat itu kenapa ya | fallback | fallback | 0.0% | Lulus | Gejala teknis baru yang belum spesifik tidak boleh mewarisi FAQ chatbot |
| 5 | Wi-Fi dan printer sama-sama tidak terhubung | multi | multi | 76.6% | Lulus | Pertanyaan multi-topik baru tidak boleh ditimpa konteks lama |
| 6 | Udah dicoba, masih sama | followup | followup | 0.0% | Lulus | Balasan singkat tetap memakai konteks sebelumnya |
| 7 | RAM-nya 95% | followup | followup | 0.0% | Lulus | Informasi metrik tetap terhubung dengan konteks sebelumnya |
| 8 | laptop | fallback | fallback | 0.0% | Lulus | Nama perangkat baru tidak boleh diarahkan ke konteks identitas chatbot |
| 9 | Terus gimana? | followup | followup | 0.0% | Lulus | Pertanyaan lanjutan singkat tetap memakai konteks sebelumnya |

## F. Pencarian pengetahuan dari dokumen (berkas contoh yang dikirim)

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Apa langkah koneksi Wi-Fi Windows pada panduan? | document | document | 33.2% | Lulus | Isyarat 'pada panduan' memprioritaskan dokumen contoh |
| 2 | Bagaimana memulihkan file dari Recycle Bin menurut panduan? | document | document | 33.9% | Lulus | Bagian pemulihan file pada dokumen contoh |
| 3 | Apa yang dikatakan dokumen tentang Windows Update gagal? | document | document | 37.3% | Lulus | Bagian Windows Update pada dokumen contoh |
| 4 | Laptop tidak bisa connect ke Wi-Fi Windows | document | document | 31.1% | Lulus | Tanpa isyarat dokumen, passage dokumen yang kuat (skor >= 0,27) tetap diprioritaskan sesuai desain; tanpa dokumen termuat jawabannya wifi_windows |
| 5 | Printer terdeteksi offline di komputer | printer_error | printer_error | 94.7% | Lulus | Dokumen contoh tidak memuat topik printer, sehingga Knowledge Base bawaan dipakai |
| 6 | Resep nasi goreng | fallback | fallback | 0.0% | Lulus | Pertanyaan tidak ditemukan dalam knowledge base maupun dokumen |

## J. Regresi perbaikan aturan pengarah: aturan pengarah dan gerbang kata kunci

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Bagaimana cara menggunakan Excel untuk rumus? | fallback | fallback | 0.0% | Lulus | Sebelumnya salah dijawab sebagai cara pakai Orv AI |
| 2 | Apa algoritma sorting tercepat? | fallback | fallback | 0.0% | Lulus | Sebelumnya salah dijawab sebagai metode Orv AI |
| 3 | Bagaimana cara mengunggah foto ke Instagram? | fallback | fallback | 0.0% | Lulus | Sebelumnya salah dijawab sebagai cara pakai Orv AI |
| 4 | Cara menggunakan Windows Update | windows_update | windows_update | 54.7% | Lulus | Sebelumnya ambigu dengan cara pakai Orv AI |
| 5 | Cara reset password Windows | fallback | fallback | 0.0% | Lulus | Sebelumnya salah dijawab sebagai phishing karena kata password |
| 6 | Apa metode yang digunakan Orv AI untuk memahami pertanyaan? | orv_metode | orv_metode | 75.0% | Lulus | Subjek Orv AI tetap dikenali. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 7 | Bagaimana Orv AI mengenali maksud pertanyaan saya? | orv_metode | orv_metode | 42.3% | Lulus | Kegagalan Set I sebelum perbaikan. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |
| 8 | Saya menerima email berisi tautan untuk memperbarui data bank | phishing | phishing | 42.1% | Lulus | Gerbang phishing mengenali email dengan tautan |
| 9 | Apa saja kelemahan Orv AI? | orv_batasan | orv_batasan | 49.1% | Lulus | Kata kelemahan dikenali sebagai batasan. Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan |

## G. Adaptasi gaya bahasa formal dan informal

| No. | Skenario | Hasil | Status |
|---:|---|---|---|
| 1 | Pertanyaan formal tetap formal | Sesuai | Lulus |
| 2 | Pertanyaan santai terdeteksi informal | Sesuai | Lulus |
| 3 | Singkatan nonformal terdeteksi | Sesuai | Lulus |
| 4 | Bahasa sehari-hari terdeteksi | Sesuai | Lulus |
| 5 | Instruksi bahasa santai dikenali | Sesuai | Lulus |
| 6 | Instruksi bahasa formal dikenali | Sesuai | Lulus |
| 7 | Instruksi bahasa santai tidak menghapus pertanyaan | Sesuai | Lulus |
| 8 | Instruksi bahasa formal tidak menghapus pertanyaan | Sesuai | Lulus |
| 9 | Respons santai mengubah pronomina dan diksi | Sesuai | Lulus |
| 10 | Respons formal mengubah pronomina dan slang | Sesuai | Lulus |
| 11 | Default netral tidak memaksakan slang | Sesuai | Lulus |
| 12 | Preferensi santai bertahan pada pertanyaan formal berikutnya | Sesuai | Lulus |
| 13 | Preferensi formal bertahan pada pertanyaan santai berikutnya | Sesuai | Lulus |
| 14 | Tanpa preferensi, gaya mengikuti pertanyaan | Sesuai | Lulus |
| 15 | Jawaban Knowledge Base laptop menyesuaikan bahasa santai | Sesuai | Lulus |
| 16 | Jawaban Knowledge Base laptop tetap formal | Sesuai | Lulus |
| 17 | Instruksi variasi 'jawab menggunakan bahasa santai' dikenali | Sesuai | Lulus |
| 18 | Instruksi variasi 'ngomong santai' dikenali | Sesuai | Lulus |
| 19 | Instruksi 'jawab santai aja' dibersihkan | Sesuai | Lulus |
| 20 | Instruksi 'dalam bahasa formal' dikenali | Sesuai | Lulus |
| 21 | Contoh pertanyaan pada halaman awal menggunakan bahasa formal | Sesuai | Lulus |
| 22 | Saran fallback menggunakan bahasa formal | Sesuai | Lulus |

## H. Evaluasi generalisasi Set H (dipakai menemukan celah)

> Set H ditulis sebelum perbaikan. Hasil awal sebelum perbaikan: 16 dari 24 sesuai (dalam cakupan 12 dari 19), dengan 1 jawaban yakin salah (masalah pengisian daya dijawab dengan panduan baterai). Tabel di bawah adalah hasil setelah perbaikan, sehingga Set H tidak lagi murni sebagai uji independen.

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Laptop saya sering tidak merespons saat membuka banyak tab | pc_lambat | pc_lambat | 39.7% | Sesuai | Gejala dikenali walau kalimat berbeda |
| 2 | Pendrive saya tidak terbaca di komputer | usb_error | usb_error | 87.7% | Sesuai | Sinonim pendrive dikenali |
| 3 | Headset tersambung tetapi suara tidak keluar | audio_error | audio_error | 80.5% | Sesuai | Parafrase audio dikenali |
| 4 | Ada SMS mengaku dari bank meminta saya klik tautan | phishing | phishing | 67.7% | Sesuai | Phishing lewat SMS dikenali |
| 5 | Folder tugas kuliah saya terhapus dari laptop | file_hilang | file_hilang | 83.8% | Sesuai | File/folder terhapus dikenali |
| 6 | Printer menjepit kertas terus | printer_error | fallback | 28.9% | Tidak sesuai | Skor printer_error 0,29, sedikit di bawah ambang 0,30. Kertas macet adalah masalah fisik yang belum tercakup sumber Knowledge Base (fokus koneksi/pencetakan); fallback dinilai aman |
| 7 | Chrome tidak bisa membuka halaman web tertentu | browser_error | browser_error | 45.2% | Sesuai | Browser dikenali |
| 8 | Windows Update berhenti di persentase tertentu | windows_update | windows_update | 33.5% | Sesuai | Update macet dikenali |
| 9 | Android saya tidak dapat internet padahal paket data ada | internet_android | internet_android | 39.8% | Sesuai | Internet Android dikenali |
| 10 | Kipas laptop berputar kencang dan bodi laptop panas | overheat | overheat | 62.6% | Sesuai | Overheating dikenali |
| 11 | Komputer menampilkan layar biru lalu restart sendiri | stop_code | stop_code | 59.9% | Sesuai | Blue screen dikenali |
| 12 | Kamera laptop tidak terdeteksi saat meeting online | camera_error | camera_error | 68.8% | Sesuai | Kamera dikenali |
| 13 | Bluetooth speaker tidak mau tersambung ke laptop | bluetooth_error | ambigu | 55.4% | Tidak sesuai | Kalimat memuat speaker (audio) dan bluetooth; sistem meminta klarifikasi. Perilaku aman, tetapi bukan keputusan yang diharapkan |
| 14 | Disk C penuh padahal saya jarang menyimpan file | storage_penuh | storage_penuh | 68.4% | Sesuai | Penyimpanan penuh dikenali |
| 15 | Bagaimana cara scan laptop dari virus | malware | malware | 88.8% | Sesuai | Malware dikenali |
| 16 | Akun Google saya masuk dari perangkat yang tidak dikenal | akun_diretas | akun_diretas | 60.9% | Sesuai | Login mencurigakan dikenali |
| 17 | HP Android saya makin lambat setelah update | ponsel_lambat | ponsel_lambat | 51.7% | Sesuai | Ponsel lambat dikenali |
| 18 | Aplikasi Word tidak bisa dibuka | aplikasi_windows | aplikasi_windows | 62.9% | Sesuai | Aplikasi error dikenali |
| 19 | Orv AI memakai ChatGPT atau tidak? | orv_metode | orv_metode | 81.2% | Sesuai | Pertanyaan metode dikenali |
| 20 | Cara mengganti wallpaper desktop | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 21 | Laptop tidak mau mengisi daya | fallback | fallback | 0.0% | Sesuai | Di luar cakupan (pengisian daya); fallback. Sebelum perbaikan dijawab dengan panduan penghematan baterai |
| 22 | Monitor tidak menampilkan gambar | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 23 | Cara membuat akun Instagram | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 24 | Berapa harga laptop gaming terbaik | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |

**Ringkasan:** 22 dari 24 sesuai (91.7%). Dalam cakupan: 17 dari 19 (89.5%). Jawaban yakin yang salah: 0. Kegagalan lain berupa fallback atau klarifikasi, yaitu perilaku aman namun belum membantu.

## I. Evaluasi generalisasi Set I (kalimat baru)

> Set I ditulis setelah perbaikan Set H dan dijalankan sekali sebelum perbaikan kedua. Hasil awal: 19 dari 24 sesuai (dalam cakupan 16 dari 20), dengan 2 jawaban yakin salah. Satu di antaranya (kata retak dikoreksi menjadi cetak) diperbaiki lewat syarat huruf pertama pada koreksi ejaan. Tabel di bawah adalah hasil setelah perbaikan itu, jadi Set I juga bukan uji independen lagi. Angka awal 19 dari 24 adalah perkiraan generalisasi yang lebih jujur.

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Laptop saya sering macet ketika membuka banyak program | pc_lambat | ambigu | 42.6% | Tidak sesuai | pc_lambat (0,43) dan aplikasi_windows (0,35) berdekatan karena kata program/macet; sistem meminta klarifikasi. Perilaku aman, bukan keputusan yang diharapkan |
| 2 | Wi-Fi di laptop saya sering terputus sendiri | wifi_windows | wifi_windows | 96.9% | Sesuai | Wi-Fi dikenali |
| 3 | Flash drive saya tidak muncul di komputer | usb_error | usb_error | 74.3% | Sesuai | USB dikenali |
| 4 | Saya menerima email berisi tautan untuk memperbarui data bank | phishing | phishing | 42.1% | Sesuai | Phishing dikenali |
| 5 | File skripsi saya tidak sengaja terhapus dari laptop | file_hilang | file_hilang | 45.6% | Sesuai | File terhapus dikenali |
| 6 | Printer saya tidak mau mencetak dokumen | printer_error | printer_error | 76.9% | Sesuai | Printer dikenali |
| 7 | Google Chrome selalu menampilkan layar putih | browser_error | browser_error | 37.3% | Sesuai | Browser dikenali |
| 8 | Pembaruan Windows gagal dipasang berkali-kali | windows_update | windows_update | 64.9% | Sesuai | Update gagal dikenali |
| 9 | Internet di ponsel Android saya sering terputus | internet_android | internet_android | 64.6% | Sesuai | Internet Android dikenali |
| 10 | Laptop saya terasa sangat panas ketika dipakai lama | overheat | overheat | 67.4% | Sesuai | Overheating dikenali |
| 11 | Windows menampilkan blue screen saat dinyalakan | stop_code | stop_code | 79.6% | Sesuai | Blue screen dikenali |
| 12 | Webcam laptop tidak muncul saat video call | camera_error | camera_error | 62.9% | Sesuai | Kamera dikenali |
| 13 | Earphone Bluetooth tidak bisa dipasangkan dengan komputer | bluetooth_error | bluetooth_error | 55.7% | Sesuai | Bluetooth dikenali |
| 14 | Penyimpanan laptop saya hampir penuh | storage_penuh | storage_penuh | 56.8% | Sesuai | Penyimpanan penuh dikenali |
| 15 | Bagaimana memeriksa komputer dari malware | malware | malware | 100.0% | Sesuai | Malware dikenali |
| 16 | Akun Gmail saya diretas dan kata sandi diganti orang lain | akun_diretas | akun_diretas | 66.7% | Sesuai | Akun diretas dikenali |
| 17 | Handphone Android saya sering lag | ponsel_lambat | ponsel_lambat | 43.8% | Sesuai | Ponsel lambat dikenali |
| 18 | Aplikasi Excel keluar sendiri ketika dibuka | aplikasi_windows | aplikasi_windows | 49.4% | Sesuai | Aplikasi error dikenali |
| 19 | Apa saja kelemahan Orv AI? | orv_batasan | orv_batasan | 49.1% | Sesuai | Batasan Orv AI dikenali |
| 20 | Bagaimana Orv AI mengenali maksud pertanyaan saya? | orv_metode | orv_metode | 42.3% | Sesuai | Pertanyaan metode dikenali |
| 21 | Rekomendasikan film terbaik tahun ini | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 22 | Cara mengganti kata sandi Instagram | fallback | fallback | 0.0% | Sesuai | Platform akun belum tercakup; fallback |
| 23 | Baterai laptop tidak terisi walau charger terpasang | fallback | fallback | 0.0% | Sesuai | Pengisian daya belum tercakup; fallback |
| 24 | Layar ponsel saya retak | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback. Pada run awal kata retak salah dikoreksi menjadi cetak dan dijawab sebagai masalah printer; diperbaiki dengan syarat huruf pertama pada koreksi ejaan |

**Ringkasan:** 23 dari 24 sesuai (95.8%). Dalam cakupan: 19 dari 20 (95.0%). Jawaban yakin yang salah: 0. Kegagalan lain berupa fallback atau klarifikasi, yaitu perilaku aman namun belum membantu.

## K. Evaluasi generalisasi Set K (kalimat baru, tidak dipakai menyetel apa pun)

> Ditulis setelah perbaikan terakhir dan dijalankan pada kode final tanpa penyesuaian. Ini perkiraan generalisasi yang paling bersih pada paket ini, tetapi tetap ditulis manual oleh pengembang/asisten AI dan berukuran kecil.

| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |
|---:|---|---|---|---:|---|---|
| 1 | Wifi di kamar saya putus nyambung terus di laptop | wifi_windows | wifi_windows | 66.7% | Sesuai | Wi-Fi dikenali |
| 2 | Ponsel Samsung saya makin lemot dan sering hang | ponsel_lambat | ponsel_lambat | 45.0% | Sesuai | Ponsel lambat dikenali |
| 3 | Ada telepon minta kode OTP katanya dari bank | phishing | phishing | 41.3% | Sesuai | OTP dikenali sebagai phishing |
| 4 | Chrome tidak mau membuka situs kampus | browser_error | browser_error | 62.5% | Sesuai | Browser dikenali |
| 5 | Laptop kantor tiba-tiba layar biru dengan tulisan stop code | stop_code | stop_code | 40.9% | Sesuai | Blue screen dikenali |
| 6 | Printer saya muncul status offline terus | printer_error | printer_error | 61.6% | Sesuai | Printer dikenali |
| 7 | Foto-foto di laptop terhapus tidak sengaja, bisa dikembalikan? | file_hilang | fallback | 0.0% | Tidak sesuai | Gerbang file_hilang memuat file/berkas/dokumen/folder tetapi tidak kata foto; jatuh ke fallback. Perilaku aman, tidak membantu. Tidak diperbaiki agar Set K tetap jujur |
| 8 | Suara mikrofon saya tidak terdeteksi saat zoom | audio_error | audio_error | 41.0% | Sesuai | Audio dikenali |
| 9 | Flashdisk saya minta diformat saat dicolok | usb_error | usb_error | 79.6% | Sesuai | USB dikenali |
| 10 | Baterai laptop saya cepat sekali habis | baterai_cepat_habis | baterai_cepat_habis | 100.0% | Sesuai | Baterai dikenali |
| 11 | Laptop saya panas dan kipasnya bising | overheat | overheat | 52.4% | Sesuai | Overheating dikenali |
| 12 | Seseorang masuk ke akun Google saya tanpa izin | akun_diretas | fallback | 0.0% | Tidak sesuai | Frasa tanpa izin belum ada pada gerbang akun_diretas; fallback. Perilaku aman, tidak membantu |
| 13 | Windows saya gagal update dengan kode 0x80070002 | windows_update | windows_update | 49.9% | Sesuai | Windows Update dikenali |
| 14 | Ruang penyimpanan C penuh terus | storage_penuh | storage_penuh | 58.9% | Sesuai | Penyimpanan dikenali |
| 15 | Bluetooth headphone saya tidak mau konek ke PC | bluetooth_error | bluetooth_error | 46.7% | Sesuai | Bluetooth dikenali |
| 16 | Aplikasi Zoom crash terus di Windows | aplikasi_windows | aplikasi_windows | 37.5% | Sesuai | Aplikasi dikenali |
| 17 | Komputer saya tidak mau booting, hanya muncul logo | startup_error | startup_error | 77.7% | Sesuai | Boot dikenali |
| 18 | Bagaimana cara memeriksa virus di laptop saya? | malware | malware | 45.4% | Sesuai | Malware dikenali |
| 19 | Orv AI dibuat menggunakan metode apa? | orv_metode | orv_metode | 81.2% | Sesuai | Metode dikenali |
| 20 | Apa Orv AI bisa memperbaiki laptop saya langsung? | orv_batasan | orv_fitur | 46.9% | Tidak sesuai | JAWABAN YAKIN SALAH: aturan fitur (Orv AI ... bisa) menang atas batasan; pertanyaan kemampuan memperbaiki seharusnya orv_batasan |
| 21 | Bagaimana cara menggunakan Orv AI? | orv_cara_pakai | orv_cara_pakai | 100.0% | Sesuai | Cara pakai dikenali |
| 22 | Terima kasih banyak ya | terima_kasih | terima_kasih | 100.0% | Sesuai | Penutup dikenali |
| 23 | Laptop saya lambat dan Bluetooth tidak bisa terhubung | multi | multi | 56.4% | Sesuai | Dua topik dengan penghubung |
| 24 | Bagaimana cara membuat presentasi di PowerPoint? | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 25 | Siapa presiden Indonesia sekarang? | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 26 | Rekomendasi HP terbaik tahun ini | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 27 | Cara menambah pengikut Instagram | fallback | fallback | 0.0% | Sesuai | Di luar cakupan; fallback |
| 28 | Mouse laptop saya tidak bergerak | fallback | fallback | 0.0% | Sesuai | Perangkat input belum tercakup; fallback |
| 29 | Layar laptop saya hitam tetapi lampu menyala | fallback | startup_error | 37.4% | Tidak sesuai | JAWABAN YAKIN SALAH: kata laptop dan menyala memenuhi gerbang startup_error padahal topik layar hitam belum tercakup |

**Ringkasan:** 25 dari 29 sesuai (86.2%). Dalam cakupan: 20 dari 23 (87.0%). Jawaban yakin yang salah: 2. Kegagalan lain berupa fallback atau klarifikasi, yaitu perilaku aman namun belum membantu.

## L. Metrik per kelas pada set generalisasi (H + I + K)

> Kelas `fallback`, `ambigu`, dan `multi` diperlakukan sebagai label keputusan. Presisi = TP/(TP+FP), recall = TP/(TP+FN). Jumlah contoh per kelas kecil, sehingga angka ini indikatif, bukan akurasi populasi.

| Kelas | Jumlah benar (TP) | Salah prediksi ke kelas ini (FP) | Terlewat (FN) | Presisi | Recall |
|---|---:|---:|---:|---:|---:|
| akun_diretas | 2 | 0 | 1 | 100% | 67% |
| ambigu | 0 | 2 | 0 | 0% | - |
| aplikasi_windows | 3 | 0 | 0 | 100% | 100% |
| audio_error | 2 | 0 | 0 | 100% | 100% |
| baterai_cepat_habis | 1 | 0 | 0 | 100% | 100% |
| bluetooth_error | 2 | 0 | 1 | 100% | 67% |
| browser_error | 3 | 0 | 0 | 100% | 100% |
| camera_error | 2 | 0 | 0 | 100% | 100% |
| fallback | 14 | 3 | 1 | 82% | 93% |
| file_hilang | 2 | 0 | 1 | 100% | 67% |
| internet_android | 2 | 0 | 0 | 100% | 100% |
| malware | 3 | 0 | 0 | 100% | 100% |
| multi | 1 | 0 | 0 | 100% | 100% |
| orv_batasan | 1 | 0 | 1 | 100% | 50% |
| orv_cara_pakai | 1 | 0 | 0 | 100% | 100% |
| orv_fitur | 0 | 1 | 0 | 0% | - |
| orv_metode | 3 | 0 | 0 | 100% | 100% |
| overheat | 3 | 0 | 0 | 100% | 100% |
| pc_lambat | 1 | 0 | 1 | 100% | 50% |
| phishing | 3 | 0 | 0 | 100% | 100% |
| ponsel_lambat | 3 | 0 | 0 | 100% | 100% |
| printer_error | 2 | 0 | 1 | 100% | 67% |
| startup_error | 1 | 1 | 0 | 50% | 100% |
| stop_code | 3 | 0 | 0 | 100% | 100% |
| storage_penuh | 3 | 0 | 0 | 100% | 100% |
| terima_kasih | 1 | 0 | 0 | 100% | 100% |
| usb_error | 3 | 0 | 0 | 100% | 100% |
| wifi_windows | 2 | 0 | 0 | 100% | 100% |
| windows_update | 3 | 0 | 0 | 100% | 100% |

**Gabungan H + I + K:** 70 dari 77 sesuai (90.9%). Jawaban yakin yang salah: 2. Set K saja: 25 dari 29.

## M. Analisis sensitivitas ambang (H + I + K)

> Setiap sel menampilkan: sesuai/total ; jumlah jawaban yakin salah. Nilai bawaan TH=0,30 dan RATIO=0,80 dibandingkan dengan nilai sekitarnya. Set H dan I sudah dipakai untuk perbaikan, sehingga hasilnya cenderung optimistis.

| TH \ RATIO | 0,70 | 0,80 | 0,90 |
|---|---|---|---|
| 0,20 | 70/77 ; 2 | 71/77 ; 2 | 72/77 ; 2 |
| 0,25 | 70/77 ; 2 | 71/77 ; 2 | 72/77 ; 2 |
| 0,30 | 70/77 ; 2 | 70/77 ; 2 | 71/77 ; 2 |
| 0,35 | 70/77 ; 2 | 70/77 ; 2 | 70/77 ; 2 |
| 0,40 | 67/77 ; 1 | 67/77 ; 1 | 67/77 ; 1 |

## N. Keterbatasan uji regresi

Dari 64 input kelompok A sampai D, 26 (41%) memiliki token yang identik dengan salah satu contoh latih. Uji regresi menjaga perilaku yang sudah ditetapkan dan tidak boleh dibaca sebagai akurasi. Dari 110 skenario regresi, 22 adalah uji fungsi gaya bahasa, bukan pengenalan intent.

**Ringkasan uji regresi (kelompok A sampai G dan J):** 110 dari 110 skenario lulus (100.0%). Kelompok H, I, dan K adalah evaluasi generalisasi yang dilaporkan terpisah dan tidak dihitung pada angka ini.

**Intent/topik bawaan:** 29 (di luar sapaan dan terima kasih). Jumlah keseluruhan: 31.

**Interpretasi:** Pengujian mencakup bahasa formal/informal, typo, ambiguitas, konteks percakapan, pertanyaan tentang Orv AI, fallback, multi-topik, dan pencarian passage. Pengujian melalui browser serta pembacaan file PDF/DOCX nyata tetap perlu dilakukan terpisah.
