# Pemeriksaan Antarmuka Orv AI

Tanggal pembaruan: 5 Desember 2026

## Perubahan yang perlu diuji langsung pada browser pengguna

1. Pertanyaan formal: “Mengapa laptop saya berjalan lambat?” harus dijawab dalam bahasa formal.
2. Pertanyaan santai: “Laptop gue lemot banget” harus dipahami dan dijawab dengan bahasa santai.
3. Perintah “Gunakan bahasa santai” mengubah preferensi gaya respons untuk percakapan aktif.
4. Perintah “Gunakan bahasa formal” mengembalikan preferensi ke bahasa formal.
5. Contoh pertanyaan awal, saran fallback, placeholder, dan contoh kata kunci yang ditampilkan harus tetap formal.
6. Jawaban ambigu, multi-topik, follow-up, dan pencarian dokumen harus mengikuti gaya respons yang aktif; kutipan isi dokumen dan judul sumber tetap dipertahankan.

## Batas pemeriksaan

Pemeriksaan otomatis di Chromium headless (tabel hasil di bawah) tidak menggantikan pencobaan langsung. Jalankan pemeriksaan pada Chrome/Edge setelah mengekstrak ZIP, termasuk unggah PDF/DOCX nyata dan penyimpanan localStorage, lalu catat hasilnya untuk Bab IV laporan.

## Pemeriksaan tambahan

7. Unggah `contoh-dokumen/panduan-troubleshooting-windows.docx` dan `.pdf`, lalu tanyakan "Apa langkah koneksi Wi-Fi Windows pada panduan?" Jawaban harus menampilkan nama berkas dan bagian/halaman.
8. Ketik "Laptop tidak mau mengisi daya". Sistem harus menampilkan fallback, bukan panduan penghematan baterai.
9. Ketik "Layar ponsel saya retak". Sistem harus menampilkan fallback, bukan jawaban printer.
10. Catat hasil setiap langkah beserta tangkapan layar untuk Bab IV laporan.

## Hasil pemeriksaan (Chromium headless, 5 Desember 2026)

Dijalankan dengan Playwright pada lingkungan pengembangan melalui server lokal. Font Google diblokir sehingga font cadangan dipakai. **Ulangi di Chrome/Edge Anda sebelum demonstrasi.**

| No. | Pemeriksaan | Hasil |
|---:|---|---|
| 1 | "Mengapa laptop saya berjalan lambat?" dijawab formal dengan sumber | Sesuai (02-jawaban-dan-proses-ai.png) |
| 2 | "Gunakan bahasa santai" lalu "wifi gue gk konek" dijawab santai | Sesuai |
| 3 | "Laptop hang atau panas" menampilkan klarifikasi dan tombol pilihan | Sesuai (03-ambigu.png) |
| 4 | Input kosong dan hanya simbol ditolak dengan pesan | Sesuai |
| 5 | Unggah TXT, DOCX, dan PDF contoh | Sesuai; 7, 7, dan 8 bagian teks (04-pengaturan-dokumen.png) |
| 6 | Unggah berkas bernama sama kedua kali | Ditolak dengan pesan |
| 7 | "Apa langkah koneksi Wi-Fi Windows pada panduan?" | Dijawab dari dokumen dengan nama berkas dan halaman/bagian, untuk ketiga format (05-jawaban-dokumen.png) |
| 8 | "Bagaimana memulihkan file dari Recycle Bin menurut panduan?" | Dijawab dari bagian pemulihan file, ketiga format |
| 9 | Muat ulang halaman lalu tanya isi dokumen | Dokumen tetap tersimpan dan dijawab |
| 10 | "Laptop tidak mau mengisi daya" dan "Layar ponsel saya retak" | Fallback (06-fallback.png) |
| 11 | "Bagaimana cara menggunakan Excel untuk rumus?" | Fallback |
| 12 | Lebar 390 px | Tidak ada gulir horizontal (07-ponsel.png) |
| 13 | Error JavaScript pada konsol | Tidak ada |
