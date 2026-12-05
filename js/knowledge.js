/*
 * Orv AI – basis pengetahuan asisten troubleshooting teknologi digital.
 * Sumber jawaban berasal dari dokumentasi resmi yang ditautkan pada setiap intent.
 * Contoh pertanyaan disusun oleh penulis untuk demonstrasi dan pengujian klasifikasi,
 * bukan dataset publik atau hasil pengumpulan data pengguna.
 */
const KB = [
  {
    id: "sapaan",
    lab: "Sapaan",
    ex: ["halo", "hai", "selamat pagi", "selamat siang", "permisi", "hello", "assalamualaikum"],
    ans: "Halo! Saya **Orv AI**, asisten troubleshooting teknologi digital. Saya bisa membantu masalah Windows, Wi-Fi, Android, aplikasi, browser, printer, file, audio, Bluetooth, dan keamanan digital. Jelaskan kendala yang kamu alami.",
    more: "Ceritakan perangkat yang digunakan, sistem operasi atau versinya bila diketahui, gejala yang muncul, dan kapan masalah mulai terjadi.",
    sources: []
  },
  {
    id: "pc_lambat",
    lab: "Komputer/laptop lambat",
    ex: [
      "kenapa laptop jadi lemot", "komputer saya terasa berat", "startup pc lama sekali",
      "aplikasi lama terbuka di laptop", "performa windows menurun", "komputer lambat saat multitasking",
      "pc terasa lambat dipakai", "bagaimana mempercepat laptop yang lambat", "laptop gue lemot banget", "laptop gue ngelag parah", "komputer ngelag mulu", "laptop sering ngehang", "komputer sering freeze", "pc sering hang dan tidak merespons", "windows macet saat dipakai", "laptop tidak merespons setelah dinyalakan"
    ],
    ans: "Komputer Windows yang lambat dapat disebabkan ruang penyimpanan terbatas, terlalu banyak aplikasi startup, perangkat lunak usang, proses yang memakai banyak sumber daya, atau perangkat keras yang sudah terbatas.\n\n**Pemeriksaan awal:**\n1. Simpan pekerjaan lalu mulai ulang komputer.\n2. Buka Task Manager dengan **Ctrl + Shift + Esc** dan periksa penggunaan CPU, Memory, serta Disk.\n3. Periksa aplikasi startup dan nonaktifkan hanya aplikasi yang kamu kenali serta tidak diperlukan.\n4. Periksa ruang penyimpanan dan pembaruan Windows.\n5. Bila ada gejala mencurigakan, jalankan pemindaian keamanan.",
    more: "Lakukan satu perubahan setiap kali, kemudian periksa apakah kinerja membaik. Jangan menonaktifkan proses sistem yang tidak dikenal. PC lama dengan keterbatasan perangkat keras mungkin tidak mengalami peningkatan besar hanya melalui pengaturan perangkat lunak.",
    sources: [
      { title: "Tips untuk meningkatkan performa PC di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows", appliesTo: "Windows 10 dan Windows 11" }
    ]
  },
  {
    id: "wifi_windows",
    lab: "Wi-Fi Windows bermasalah",
    ex: [
      "laptop tidak dapat tersambung ke wifi", "wifi windows tersambung tapi internet tidak ada",
      "jaringan nirkabel putus putus di laptop", "wifi laptop saya tiba tiba putus", "laptop tersambung wifi tetapi internet putus", "ikon wifi hilang di windows",
      "komputer tidak mendeteksi jaringan wifi", "bagaimana memperbaiki wifi laptop",
      "pc tidak bisa connect ke jaringan rumah", "koneksi wireless laptop bermasalah", "wifi laptop saya tiba tiba putus", "laptop tersambung wifi tetapi internet putus",
      "laptop tidak bisa connect ke wifi windows", "windows tidak bisa tersambung ke wifi",
      "komputer gagal terhubung ke jaringan wifi", "wifi laptop putus saat dipakai", "wifi laptop gue gak konek", "wifi laptop nggak nyambung"
    ],
    ans: "Masalah Wi-Fi di Windows dapat berasal dari router, sinyal, adaptor jaringan, pengaturan perangkat, atau gangguan penyedia internet.\n\n**Pemeriksaan awal:**\n1. Pastikan Wi-Fi aktif dan Mode Pesawat nonaktif.\n2. Pastikan perangkat berada cukup dekat dengan router.\n3. Coba sambungkan perangkat lain ke jaringan yang sama untuk membedakan masalah laptop dan router.\n4. Mulai ulang router sesuai petunjuk produsennya.\n5. Di Windows, buka **Pengaturan → Jaringan & Internet → Pemecahan masalah jaringan** atau gunakan aplikasi Dapatkan Bantuan.",
    more: "Jika hanya satu laptop yang bermasalah, periksa adaptor Wi-Fi di Device Manager dan pembaruan driver dari produsen perangkat. Sebelum melakukan reset jaringan, pastikan kamu mengetahui kembali kata sandi Wi-Fi dan konfigurasi VPN/proxy yang diperlukan.",
    sources: [
      { title: "Memperbaiki masalah koneksi Wi-Fi di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows", appliesTo: "Windows 10 dan Windows 11" }
    ]
  },
  {
    id: "internet_android",
    lab: "Internet Android bermasalah",
    ex: [
      "hp android tidak bisa mengakses internet", "data seluler aktif tetapi tidak online",
      "google play terus memuat di hp", "browser ponsel tidak membuka halaman",
      "internet di android tiba tiba mati", "koneksi hp android bermasalah",
      "ponsel tidak bisa memakai wifi atau data", "sinyal ada tetapi internet tidak jalan", "hp gak bisa internetan", "internet android mati"
    ],
    ans: "Jika Android tidak dapat mengakses internet, periksa apakah kendalanya terjadi pada Wi-Fi, data seluler, atau keduanya.\n\n**Pemeriksaan awal:**\n1. Mulai ulang ponsel.\n2. Aktifkan Mode Pesawat sekitar 10 detik, lalu nonaktifkan kembali.\n3. Uji Wi-Fi dan data seluler secara bergantian.\n4. Pastikan data seluler aktif dan periksa indikator sinyal.\n5. Coba lokasi lain jika sinyal lemah.\n6. Jika hanya satu aplikasi yang bermasalah, periksa aplikasi tersebut secara terpisah.",
    more: "Nama menu dapat berbeda menurut merek dan versi Android. Jika masalah data seluler terus terjadi di beberapa lokasi, hubungi operator seluler. Jangan mengubah APN atau melakukan reset jaringan tanpa mengetahui konfigurasi operator.",
    sources: [
      { title: "Fix internet connection problems on Android devices", publisher: "Android Help / Google", url: "https://support.google.com/android/answer/2651367?hl=en", appliesTo: "Perangkat Android; nama menu dapat berbeda menurut produsen" }
    ]
  },
  {
    id: "storage_penuh",
    lab: "Penyimpanan Windows penuh",
    ex: [
      "drive c saya hampir penuh", "ruang penyimpanan windows habis", "bagaimana membersihkan file sementara",
      "disk laptop tidak cukup untuk update", "storage komputer penuh", "cara mengosongkan penyimpanan pc",
      "hard disk penuh padahal file sedikit", "muncul notifikasi low disk space"
    ],
    ans: "Penyimpanan yang hampir penuh dapat memperlambat komputer dan menghambat pemasangan pembaruan.\n\n**Langkah yang relatif aman:**\n1. Buka **Pengaturan → Sistem → Penyimpanan** untuk melihat penggunaan ruang.\n2. Periksa kategori file sementara sebelum menghapusnya.\n3. Gunakan Storage Sense atau Pembersihan Disk.\n4. Pindahkan file pribadi besar ke lokasi lain yang aman setelah memastikan salinannya berhasil.\n5. Kosongkan Recycle Bin hanya setelah memeriksa isinya.",
    more: "Jangan menghapus folder Windows, Program Files, atau folder sistem secara manual. Periksa setiap kategori sebelum memilih Hapus. Simpan salinan cadangan file penting sebelum melakukan pembersihan besar.",
    sources: [
      { title: "Mengosongkan ruang drive di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/storage-filemanagement/free-up-drive-space-in-windows", appliesTo: "Windows 10 dan Windows 11" }
    ]
  },
  {
    id: "aplikasi_windows",
    lab: "Aplikasi Windows error",
    ex: [
      "program windows berhenti merespons", "aplikasi pc tidak mau dibuka", "software menutup sendiri di windows",
      "aplikasi windows mengalami error", "bagaimana memperbaiki aplikasi yang rusak",
      "program crash saat dijalankan", "aplikasi tidak berjalan dengan benar", "aplikasi freeze di komputer"
    ],
    ans: "Aplikasi Windows yang tidak berjalan dengan benar dapat dicoba diperbaiki melalui pengaturan aplikasi, jika fitur tersebut tersedia.\n\n**Langkah awal:**\n1. Tutup aplikasi sepenuhnya, lalu buka kembali.\n2. Mulai ulang komputer dan periksa pembaruan aplikasi serta Windows.\n3. Buka **Pengaturan → Aplikasi → Aplikasi yang diinstal**.\n4. Pilih menu aplikasi → **Opsi lanjutan → Perbaiki**, jika tersedia.\n5. Gunakan **Atur ulang** hanya setelah memahami bahwa data atau pengaturan aplikasi dapat terpengaruh.",
    more: "Tidak semua aplikasi menyediakan tombol Perbaiki atau Atur ulang. Untuk aplikasi desktop klasik, opsi perbaikan mungkin tersedia melalui Control Panel. Jika aplikasi tetap bermasalah, gunakan installer resmi dari pengembangnya.",
    sources: [
      { title: "Memperbaiki aplikasi dan program di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/apps/repair-apps-and-programs-in-windows", appliesTo: "Windows 10 dan Windows 11; opsi bergantung pada aplikasi" }
    ]
  },
  {
    id: "browser_error",
    lab: "Browser tidak bisa membuka situs",
    ex: [
      "chrome tidak dapat membuka website", "halaman web gagal dimuat di browser",
      "muncul pesan aw snap di chrome", "browser tidak bisa memuat situs",
      "situs bisa dibuka di hp tapi tidak di chrome laptop", "chrome loading terus menerus",
      "browser menampilkan connection error", "website tidak bisa diakses melalui chrome", "google chrome crash terus", "chrome menutup sendiri saat dibuka", "browser sering keluar sendiri"
    ],
    ans: "Kesalahan pemuatan di Chrome dapat berasal dari alamat situs, koneksi internet, router, ekstensi, cache, penggunaan memori, firewall, atau server situs itu sendiri.\n\n**Pemeriksaan awal:**\n1. Pastikan alamat situs benar dan muat ulang halaman.\n2. Coba buka beberapa situs lain untuk memastikan apakah masalah hanya terjadi pada satu situs.\n3. Periksa koneksi Wi-Fi atau kabel jaringan.\n4. Perbarui Chrome, lalu tutup dan buka kembali.\n5. Nonaktifkan ekstensi satu per satu untuk mencari konflik.\n6. Jika diperlukan, hapus data penjelajahan dengan memahami bahwa cookie dapat membuat akun keluar dari situs.",
    more: "Jangan langsung menonaktifkan firewall atau antivirus. Jika hanya satu situs yang gagal dibuka, server situs mungkin sedang bermasalah. Coba periksa dari perangkat atau jaringan lain sebelum mengubah pengaturan keamanan.",
    sources: [
      { title: "Fix connection and loading errors in Chrome", publisher: "Google Chrome Help", url: "https://support.google.com/chrome/answer/6098869?hl=en", appliesTo: "Google Chrome pada komputer" }
    ]
  },
  {
    id: "printer_error",
    lab: "Printer tidak bisa mencetak",
    ex: [
      "printer terdeteksi offline", "dokumen tidak keluar dari printer", "antrean cetak macet",
      "komputer tidak menemukan printer", "printer usb tidak terhubung ke pc",
      "printer wifi tidak bisa mencetak", "hasil cetak tidak muncul", "windows gagal mengirim dokumen ke printer"
    ],
    ans: "Masalah printer dapat terkait daya, kertas, tinta/toner, kabel, jaringan, driver, atau antrean cetak.\n\n**Pemeriksaan awal:**\n1. Pastikan printer menyala dan tidak menampilkan pesan kertas macet atau tinta habis.\n2. Periksa kabel USB atau koneksi nirkabel.\n3. Untuk printer jaringan, pastikan komputer dan printer berada pada jaringan yang sesuai.\n4. Periksa apakah printer yang benar dipilih dan apakah antrean cetak tertahan.\n5. Mulai ulang printer dan komputer.\n6. Pada Windows 11, jalankan pemecah masalah printer melalui aplikasi Dapatkan Bantuan.",
    more: "Jika printer tetap tidak ditemukan, periksa petunjuk produsen untuk model tersebut dan gunakan driver dari situs resmi produsen. Jangan memasang driver dari situs unduhan tidak dikenal.",
    sources: [
      { title: "Perbaiki masalah koneksi printer dan pencetakan di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/hardware/printer/fix-printer-connection-and-printing-problems-in-windows", appliesTo: "Windows 10 dan Windows 11; bergantung pada model printer" }
    ]
  },
  {
    id: "file_hilang",
    lab: "File terhapus atau hilang",
    ex: [
      "dokumen terhapus permanen dari komputer", "file saya hilang dari drive", "bisakah mengembalikan berkas yang sudah dihapus",
      "file terhapus dari flashdisk", "saya ingin memulihkan dokumen yang hilang",
      "file tidak ada di recycle bin", "folder penting tidak sengaja terhapus", "cara recovery file windows", "tidak sengaja menghapus folder penting", "folder tugas terhapus dari laptop", "dokumen hilang setelah dihapus dari recycle bin", "folder dokumen kuliah saya tidak sengaja dihapus"
    ],
    ans: "Jika file terhapus, hentikan dulu aktivitas yang banyak menulis data ke drive tersebut agar peluang pemulihan tidak semakin berkurang.\n\n**Urutan pemeriksaan:**\n1. Periksa Recycle Bin.\n2. Jika menggunakan OneDrive atau layanan cloud, periksa Recycle Bin pada layanan tersebut dan riwayat versinya.\n3. Periksa apakah tersedia cadangan file.\n4. Untuk file lokal yang tidak ada di Recycle Bin atau cadangan, Microsoft menyediakan Windows File Recovery dari Microsoft Store untuk kasus yang didukung.",
    more: "Windows File Recovery adalah alat baris perintah dan tidak menjamin semua file dapat dipulihkan. Ikuti petunjuk resmi dan pulihkan ke drive tujuan yang berbeda jika memungkinkan. Jangan memasang aplikasi pemulihan ke drive yang sama dengan lokasi file hilang.",
    sources: [
      { title: "Pemulihan File Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/backup-recovery/windows-file-recovery", appliesTo: "Windows 10 dan Windows 11; file lokal pada media penyimpanan yang didukung" }
    ]
  },
  {
    id: "windows_update",
    lab: "Windows Update gagal",
    ex: [
      "windows update gagal dipasang", "pembaruan windows berhenti di tengah jalan",
      "muncul kode kesalahan saat update windows", "komputer gagal mengunduh pembaruan",
      "windows tidak dapat menyelesaikan update", "bagaimana memperbaiki update sistem",
      "update windows selalu gagal", "pembaruan sistem tidak bisa diinstal"
    ],
    ans: "Kegagalan Windows Update dapat disebabkan koneksi, ruang penyimpanan, layanan pembaruan, driver, atau kode kesalahan tertentu.\n\n**Pemeriksaan awal:**\n1. Catat kode kesalahan yang muncul.\n2. Pastikan koneksi internet stabil dan ruang penyimpanan cukup.\n3. Mulai ulang komputer.\n4. Jalankan pemecah masalah Windows Update melalui Pengaturan atau aplikasi Dapatkan Bantuan.\n5. Buka Windows Update dan coba periksa pembaruan kembali.",
    more: "Cadangkan file penting sebelum melakukan perbaikan sistem lanjutan. Jangan menghapus folder sistem atau mengubah registry berdasarkan instruksi acak. Jika ada kode kesalahan, cari panduan khusus untuk kode tersebut pada dokumentasi Microsoft.",
    sources: [
      { title: "Memecahkan masalah pembaruan Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/deployment/updates-lifecycle/troubleshoot-problems-updating-windows", appliesTo: "Windows 10 dan Windows 11; langkah berbeda menurut kode kesalahan" }
    ]
  },
  {
    id: "audio_error",
    lab: "Audio atau mikrofon tidak berfungsi",
    ex: [
      "laptop tidak mengeluarkan suara", "speaker komputer tidak berbunyi", "headset terhubung tapi tidak ada audio",
      "mikrofon windows tidak berfungsi", "speaker laptop mendadak tidak mengeluarkan suara", "audio pc pecah atau berdengung",
      "speaker windows tidak terdeteksi", "suara hanya keluar dari perangkat yang salah", "mic laptop tidak terdeteksi", "mikrofon tidak terbaca saat video call", "lawan bicara tidak mendengar suara saya saat rapat online", "suara headset tidak keluar di windows"
    ],
    ans: "Gangguan audio di Windows dapat disebabkan perangkat output yang salah, volume mute, kabel, pengaturan perangkat, driver, atau layanan audio.\n\n**Pemeriksaan awal:**\n1. Pastikan volume aplikasi dan Windows tidak mute.\n2. Pilih perangkat output yang benar pada pengaturan suara.\n3. Periksa kabel, port, headset, atau speaker.\n4. Uji perangkat audio lain jika tersedia.\n5. Jalankan pemecah masalah audio Windows.\n6. Periksa pembaruan driver melalui Windows Update atau situs resmi produsen.",
    more: "Untuk masalah mikrofon, periksa izin akses mikrofon pada pengaturan privasi Windows dan izin aplikasi yang digunakan. Jangan mengunduh driver dari situs pihak ketiga yang tidak dikenal.",
    sources: [
      { title: "Fix sound or audio problems in Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-us/windows/hardware/audio/fix-sound-or-audio-problems-in-windows", appliesTo: "Windows 10 dan Windows 11" }
    ]
  },
  {
    id: "bluetooth_error",
    lab: "Bluetooth tidak bisa terhubung",
    ex: [
      "bluetooth laptop gagal dipasangkan", "komputer tidak menemukan headset bluetooth",
      "bluetooth sudah aktif tetapi perangkat tidak terhubung", "mouse bluetooth tidak mau pairing",
      "bluetooth windows tidak bisa connect", "perangkat bluetooth terputus terus", "gagal pairing bluetooth dengan laptop", "headset bluetooth tidak terdeteksi untuk dipasangkan",
      "laptop tidak mendeteksi perangkat bluetooth", "gagal menyambungkan headphone nirkabel"
    ],
    ans: "Perangkat Bluetooth dapat gagal terhubung jika belum berada dalam mode pairing, berada di luar jangkauan, baterainya lemah, atau mengalami masalah driver/layanan.\n\n**Pemeriksaan awal:**\n1. Pastikan Bluetooth aktif pada PC.\n2. Pastikan aksesori berada dalam mode pairing sesuai panduan produsennya.\n3. Dekatkan perangkat dan pastikan baterainya cukup.\n4. Matikan lalu aktifkan kembali Bluetooth.\n5. Hapus pasangan lama hanya jika kamu tahu cara memasangkannya kembali, lalu lakukan pairing ulang.\n6. Jalankan pemecah masalah Bluetooth Windows jika tersedia.",
    more: "Nama tombol dan cara masuk mode pairing berbeda antarperangkat. Periksa panduan resmi produsen headset, mouse, keyboard, atau aksesori yang digunakan.",
    sources: [
      { title: "Troubleshoot Bluetooth not connecting in Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-us/windows/hardware/bluetooth/troubleshoot-bluetooth-not-connecting-in-windows", appliesTo: "Windows 10 dan Windows 11" }
    ]
  },
  {
    id: "startup_error",
    lab: "Windows gagal menyala atau boot",
    ex: [
      "komputer tidak mau menyala", "komputer tidak mau nyala", "laptop tidak mau hidup", "pc gagal menyala", "laptop hidup tetapi windows tidak masuk", "pc berhenti di logo saat booting",
      "windows gagal start setelah restart", "komputer masuk automatic repair terus", "laptop stuck di preparing automatic repair",
      "windows tidak bisa boot", "komputer menyala tetapi layar proses startup berhenti",
      "komputer sering mati sendiri", "laptop tiba tiba mati", "komputer mati mendadak"
    ],
    ans: "Jika Windows gagal memulai, penyebabnya dapat berkaitan dengan konfigurasi boot, file sistem, driver, atau perangkat keras. Mulailah dari pemeriksaan yang tidak mengubah data.\n\n**Pemeriksaan awal:**\n1. Pastikan adaptor daya, kabel, dan indikator perangkat berfungsi. Jika tidak ada daya sama sekali, periksa panduan produsen perangkat.\n2. Lepaskan perangkat eksternal yang baru dipasang (misalnya USB atau dock), lalu coba hidupkan kembali.\n3. Catat pesan atau kode kesalahan yang muncul.\n4. Jika Windows masuk ke Lingkungan Pemulihan Windows (WinRE), pilih **Pemecahan Masalah → Opsi lanjutan → Perbaikan Startup**.\n5. Ikuti hasil pemeriksaan dan jangan memilih reset/instal ulang sebelum memahami dampak pada file pribadi.",
    more: "Perbaikan Startup dapat meminta kunci pemulihan BitLocker jika perangkat dienkripsi. Pastikan kunci tersedia sebelum melanjutkan. Jika komputer sama sekali tidak menunjukkan tanda daya, mengeluarkan bunyi tidak normal, atau tetap gagal boot setelah perbaikan, hubungi dukungan resmi produsen/teknisi. Jangan memformat drive sebagai langkah awal.",
    sources: [
      { title: "Perbaikan Startup", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/startup-boot/startup-repair", appliesTo: "Windows 10 dan Windows 11; akses melalui Windows Recovery Environment" },
      { title: "Opsi pemulihan di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/backup-recovery/recovery-options-in-windows", appliesTo: "Windows 10 dan Windows 11; kunci BitLocker mungkin diperlukan" }
    ]
  },
  {
    id: "stop_code",
    lab: "Blue screen atau stop code Windows",
    ex: [
      "windows menampilkan blue screen", "laptop mengalami bluescreen", "komputer restart sendiri dan muncul stop code",
      "muncul blue screen of death", "windows error bsod", "layar biru muncul setelah update driver",
      "windows restart terus dengan kode kesalahan", "windows restart dengan page fault in nonpaged area", "muncul kode page fault in nonpaged area", "muncul pesan your device ran into a problem"
    ],
    ans: "Blue screen atau stop code menandakan Windows mengalami kesalahan serius. Penyebabnya dapat berkaitan dengan perangkat keras, driver, atau perangkat lunak.\n\n**Pemeriksaan awal:**\n1. Catat atau foto stop code yang tampil pada layar.\n2. Jika masalah mulai setelah perangkat keras baru dipasang, matikan PC dan lepaskan perangkat tambahan tersebut bila aman.\n3. Periksa apakah ada perangkat bertanda peringatan di Device Manager.\n4. Pastikan ruang penyimpanan cukup dan periksa Windows Update.\n5. Jika masalah terus berulang, gunakan Safe Mode atau opsi pemulihan Windows sesuai panduan resmi.",
    more: "Jangan menebak penyebab hanya dari warna layar. Stop code spesifik membantu mempersempit pemeriksaan. Hindari menghapus driver sistem atau melakukan reset tanpa cadangan data. Jika perangkat terus restart, mengalami panas ekstrem, atau data penting terancam, hentikan penggunaan dan hubungi teknisi.",
    sources: [
      { title: "Memecahkan masalah kesalahan mulai ulang dan stop code Windows yang tidak terduga", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/performance-optimization/troubleshooting-windows-unexpected-restarts-and-stop-code-errors", appliesTo: "Windows 10 dan Windows 11" }
    ]
  },
  {
    id: "camera_error",
    lab: "Kamera Windows tidak berfungsi",
    ex: [
      "kamera laptop tidak berfungsi", "webcam tidak terdeteksi di windows", "kamera laptop tidak bisa dipakai meeting",
      "kamera windows menampilkan layar hitam", "aplikasi kamera tidak bisa dibuka", "muncul error kamera 0xa00f4244",
      "kamera tidak muncul di device manager", "kamera laptop tidak menyala saat video call", "kamera ga bisa nyala pas zoom", "webcam gue gak berfungsi"
    ],
    ans: "Kamera Windows dapat gagal digunakan karena sakelar privasi, izin aplikasi, driver, perangkat lain yang sedang memakai kamera, atau masalah perangkat keras.\n\n**Pemeriksaan awal:**\n1. Pastikan penutup kamera atau tombol privasi fisik tidak dalam posisi tertutup.\n2. Buka aplikasi Kamera Windows untuk melihat apakah perangkat dapat menampilkan pratinjau.\n3. Periksa **Pengaturan → Privasi & keamanan → Kamera** dan pastikan akses kamera serta izin aplikasi yang diperlukan aktif.\n4. Tutup aplikasi lain yang mungkin sedang menggunakan kamera.\n5. Jalankan pemecah masalah kamera melalui aplikasi Dapatkan Bantuan; periksa pembaruan Windows/driver melalui kanal resmi.",
    more: "Jika kamera eksternal digunakan, periksa kabel dan coba port USB lain. Jangan menonaktifkan antivirus atau pengaturan keamanan secara permanen. Kode 0xA00F4244 dapat menunjukkan kamera tidak terdeteksi. Jika kamera tidak terdeteksi setelah langkah dasar, periksa dukungan produsen perangkat.",
    sources: [
      { title: "Kamera tidak berfungsi di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/hardware/camera/camera-doesn-t-work-in-windows", appliesTo: "Windows 10 dan Windows 11; menu dan fitur bergantung perangkat" }
    ]
  },
  {
    id: "usb_error",
    lab: "Perangkat USB atau flashdisk tidak terdeteksi",
    ex: [
      "flashdisk tidak terbaca di laptop", "usb tidak dikenali windows", "flash drive tidak muncul di file explorer",
      "perangkat usb tidak terdeteksi", "port usb laptop tidak membaca flashdisk", "hard disk eksternal tidak muncul",
      "muncul pesan usb device not recognized", "perangkat usb gagal dikenali komputer",
      "flashdisk minta format", "flashdisk minta format tapi file masih ada", "komputer meminta format usb", "stik usb tidak muncul di this pc", "usb drive tidak terbaca di komputer", "flashdisk tidak terdeteksi di file explorer", "pendrive tidak terdeteksi oleh laptop", "stik usb tidak dikenali komputer"
    ],
    ans: "Perangkat USB yang tidak terdeteksi dapat disebabkan konektor, kabel, port, daya, atau driver. Periksa secara bertahap agar tidak memperbesar risiko kehilangan data.\n\n**Pemeriksaan awal:**\n1. Lepaskan perangkat dengan aman jika masih dapat diakses, lalu sambungkan kembali.\n2. Coba port USB lain secara langsung tanpa hub/dock.\n3. Jika perangkat memakai kabel, periksa kabel dan konektornya.\n4. Uji perangkat di komputer lain untuk membedakan masalah perangkat dan komputer.\n5. Periksa Device Manager dan catat kode kesalahan jika muncul.",
    more: "Jika Windows meminta memformat flashdisk atau drive eksternal yang berisi data penting, jangan format terlebih dahulu. Hentikan percobaan tulis ke drive dan pertimbangkan bantuan pemulihan data. Panduan USB-C Microsoft hanya mencakup skenario dan perangkat USB-C tertentu; driver harus diperoleh dari produsen resmi.",
    sources: [
      { title: "Memperbaiki masalah USB-C di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/en-us/windows/hardware/usb/fix-usb-c-problems-in-windows", appliesTo: "Windows 10/11 dan perangkat USB-C; sebagian solusi khusus USB-C" }
    ]
  },
  {
    id: "malware",
    lab: "Pemeriksaan virus atau malware",
    ex: [
      "komputer saya terkena virus", "muncul iklan pop up mencurigakan", "takut laptop terkena malware",
      "bagaimana scan virus di windows", "pc tiba tiba lambat dan banyak iklan",
      "cara menjalankan microsoft defender", "windows mendeteksi ancaman berbahaya", "bagaimana memeriksa malware di komputer"
    ],
    ans: "Jika mencurigai malware, jangan klik pop-up, lampiran, atau tautan yang tidak dikenal. Windows menyediakan pemindaian melalui Microsoft Defender/Keamanan Windows.\n\n**Pemeriksaan awal:**\n1. Buka **Keamanan Windows → Perlindungan virus & ancaman**.\n2. Pilih **Pemindaian cepat** untuk pemeriksaan awal.\n3. Ikuti rekomendasi Keamanan Windows jika ancaman ditemukan.\n4. Untuk pemeriksaan lebih mendalam, tinjau opsi pemindaian yang tersedia pada aplikasi.",
    more: "Nama menu dapat berbeda menurut versi Windows dan produk keamanan yang digunakan. Jangan memasang antivirus dari iklan pop-up. Jika perangkat digunakan untuk transaksi penting atau diduga kompromi serius, hentikan aktivitas sensitif dan minta bantuan teknisi/administrator tepercaya.",
    sources: [
      { title: "Cara memulai pemindaian virus atau malware di Microsoft Defender", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/defender/how-to-start-a-scan-for-viruses-or-malware-in-microsoft-defender", appliesTo: "Microsoft Defender pada Windows, Android, dan macOS" }
    ]
  },
  {
    id: "phishing",
    lab: "Mengenali pesan phishing",
    ex: [
      "saya menerima tautan hadiah yang mencurigakan", "email meminta kata sandi dan otp", "ada orang minta kode otp lewat whatsapp", "pesan whatsapp meminta kode otp",
      "bagaimana mengenali pesan phishing", "ada pesan mengaku dari bank dan meminta data",
      "saya klik tautan tidak dikenal", "ada orang minta kode otp lewat whatsapp", "pesan whatsapp meminta kode otp", "pesan mendesak meminta informasi pribadi",
      "pesan palsu meminta nomor kartu", "bagaimana mengetahui email penipuan", "ada sms hadiah undian meminta klik tautan", "pesan berhadiah meminta transfer biaya admin", "tautan mencurigakan dari nomor tidak dikenal", "email palsu mengaku dari layanan resmi", "sms penipuan meminta saya klik link", "pesan mengaku petugas meminta data pribadi"
    ],
    ans: "Phishing adalah upaya menipu seseorang agar membuka tautan/lampiran berbahaya atau menyerahkan informasi pribadi. Waspadai pesan yang mendesak, menawarkan sesuatu yang terlalu bagus untuk dipercaya, atau meminta kata sandi, OTP, dan data keuangan.\n\n**Yang sebaiknya dilakukan:**\n1. Jangan klik tautan, mengunduh lampiran, membalas, atau menghubungi nomor yang tercantum pada pesan mencurigakan.\n2. Verifikasi pengirim melalui situs atau nomor resmi yang kamu cari sendiri.\n3. Laporkan pesan melalui fitur pada layanan email/aplikasi, lalu hapus.\n4. Jangan pernah membagikan kata sandi, OTP, atau kode pemulihan kepada siapa pun.",
    more: "Jika sudah memasukkan kata sandi pada situs yang dicurigai palsu, segera buka situs resmi layanan tersebut secara manual, ubah kata sandi, periksa aktivitas login, keluarkan sesi/perangkat yang tidak dikenal, dan aktifkan autentikasi multifaktor. Jika data keuangan terlibat, segera hubungi penyedia layanan keuangan melalui kanal resminya.",
    sources: [
      { title: "Secure Our World – 4 Easy Ways to Stay Safe Online", publisher: "Cybersecurity and Infrastructure Security Agency (CISA)", url: "https://www.cisa.gov/sites/default/files/2024-09/Secure-Our-World-4-Easy-Ways-Stay-Safe-Online-Tip-Sheet.pdf", appliesTo: "Panduan umum keamanan digital" },
      { title: "Lindungi Data Pribadimu, Jaga Privasimu", publisher: "BPTSDM Komdigi", url: "https://bpt.komdigi.go.id/Publikasi/detail/lindungi-data-pribadimu-jaga-privasimu", appliesTo: "Edukasi perlindungan data pribadi di Indonesia" }
    ]
  },
  {
    id: "overheat",
    lab: "Laptop terlalu panas",
    ex: [
      "laptop saya cepat panas saat dipakai", "kipas laptop berisik dan suhu tinggi", "hp gue panas parah", "laptop gue panas banget", "komputer panas lalu mati sendiri",
      "laptop panas walau hanya membuka sedikit aplikasi", "ventilasi laptop terasa sangat panas", "laptop sering mati mendadak karena panas",
      "bagaimana mengatasi laptop overheating", "kipas komputer berputar kencang terus menerus"
    ],
    ans: `Laptop yang terasa hangat saat menjalankan tugas berat belum tentu rusak. Namun, panas berlebihan, kipas sangat bising terus-menerus, macet, atau mati mendadak perlu diperiksa.

**Pemeriksaan awal yang aman:**
1. Letakkan laptop pada permukaan keras, datar, dan tidak menutup lubang ventilasi. Hindari kasur, bantal, atau kain.
2. Tutup aplikasi berat yang tidak diperlukan dan periksa penggunaan CPU melalui Task Manager.
3. Simpan pekerjaan lalu mulai ulang perangkat.
4. Pastikan lubang udara tidak tertutup debu; jangan membongkar perangkat jika tidak memiliki keahlian.
5. Jalankan diagnostik resmi dari produsen perangkat bila tersedia.`,
    more: "Panduan Dell yang ditautkan berlaku untuk perangkat Dell; tata letak ventilasi dan diagnostik berbeda pada merek lain. Jika casing/baterai menggembung, ada bau terbakar atau kimia, atau perangkat terlalu panas untuk disentuh, matikan, lepaskan adaptor daya bila aman, hentikan penggunaan, dan hubungi pusat servis. Jangan menekan atau mencoba melepas baterai yang menggembung.",
    sources: [
      { title: "How to Stop Computer and Laptop Overheating and Shut Down Issues", publisher: "Dell Support", url: "https://www.dell.com/support/kbdoc/en-us/000130867/how-to-troubleshoot-a-overheating-shutdown-or-thermal-issue-on-a-dell-pc", appliesTo: "Panduan teknis Dell; prinsip aliran udara umum, prosedur lanjutan spesifik model Dell" }
    ]
  },
  {
    id: "baterai_cepat_habis",
    lab: "Baterai laptop cepat habis",
    ex: [
      "baterai laptop cepat habis", "daya baterai laptop boros", "battery laptop turun sangat cepat", "laptop tidak tahan lama tanpa charger",
      "bagaimana menghemat baterai windows", "aplikasi menguras baterai laptop", "baterai laptop cepat drop", "laptop cepat kehabisan daya", "batre cepet drop", "batre hp cepet habis"
    ],
    ans: `Baterai laptop dapat lebih cepat habis karena kecerahan layar tinggi, aplikasi berjalan di latar belakang, aktivitas berat, pengaturan daya, atau usia baterai.

**Pemeriksaan awal pada Windows:**
1. Buka **Pengaturan → Sistem → Daya & baterai → Penggunaan baterai** dan periksa aplikasi yang paling banyak memakai daya.
2. Aktifkan Penghemat energi saat diperlukan.
3. Kurangi kecerahan layar dan atur waktu layar/tidur lebih singkat.
4. Tutup aplikasi latar belakang yang tidak diperlukan, jika pengaturannya tersedia.
5. Pilih mode daya yang lebih hemat ketika bekerja tanpa adaptor.`,
    more: "Kapasitas baterai lithium-ion berkurang secara alami seiring usia dan siklus penggunaan. Jika baterai menggembung, perangkat berubah bentuk, atau tercium bau kimia/terbakar, hentikan penggunaan dan hubungi pusat servis. Jangan membongkar baterai sendiri. Langkah menu dapat berbeda menurut perangkat dan versi Windows.",
    sources: [
      { title: "Tips menghemat baterai untuk Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/power-battery/battery-saving-tips-for-windows", appliesTo: "Windows 10 dan Windows 11" },
      { title: "Merawat baterai Anda di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/power-battery/caring-for-your-battery-in-windows", appliesTo: "Perangkat Windows dengan baterai lithium-ion" }
    ]
  },
  {
    id: "akun_diretas",
    lab: "Akun Google diretas atau diambil alih",
    ex: [
      "akun google saya sepertinya dibobol", "ada perangkat asing masuk ke gmail",
      "password google saya berubah sendiri", "saya tidak bisa masuk akun google setelah diretas",
      "nomor pemulihan akun diganti orang", "bagaimana mengamankan akun yang diretas",
      "ada aktivitas login google yang tidak saya kenal", "gmail saya diambil alih orang lain", "ada login mencurigakan di akun google saya", "akun gmail dipakai orang lain"
    ],
    ans: "Jika akun Google diduga diambil alih, lakukan pemulihan dan pengamanan melalui halaman resmi Google.\n\n**Langkah awal:**\n1. Jika masih bisa masuk, segera ubah kata sandi melalui pengaturan Akun Google.\n2. Periksa aktivitas keamanan, perangkat yang login, nomor telepon pemulihan, dan email pemulihan.\n3. Keluarkan perangkat atau sesi yang tidak dikenal.\n4. Tinjau aplikasi pihak ketiga yang memiliki akses ke akun.\n5. Aktifkan Verifikasi 2 Langkah.\n6. Jika tidak bisa masuk, gunakan halaman pemulihan akun resmi Google.",
    more: "Ubah juga kata sandi pada layanan lain yang memakai kata sandi sama. Jangan berikan kata sandi, OTP, atau kode pemulihan kepada siapa pun yang mengaku sebagai petugas dukungan. Orv AI tidak dapat memeriksa atau memulihkan akun secara langsung.",
    sources: [
      { title: "Secure a hacked or compromised Google Account", publisher: "Google Account Help", url: "https://support.google.com/accounts/answer/6294825?hl=en", appliesTo: "Akun Google dan layanan Google" }
    ]
  },
  {
    id: "ponsel_lambat",
    lab: "Ponsel Android berjalan lambat",
    ex: [
      "hp saya lemot", "ponsel saya lambat", "android lemot banget",
      "hp gue ngelag", "ponsel sering ngefreeze", "aplikasi lama dibuka di hp",
      "hp lambat saat membuka aplikasi", "android terasa berat dan macet",
      "bagaimana mempercepat hp android yang lemot"
    ],
    ans: "Ponsel Android yang terasa lambat dapat dipengaruhi ruang penyimpanan yang hampir penuh, aplikasi yang berjalan bermasalah, pembaruan, atau keterbatasan perangkat.\n\n**Pemeriksaan awal:**\n1. Mulai ulang ponsel.\n2. Periksa sisa ruang penyimpanan dan hapus hanya file yang memang tidak diperlukan atau sudah dicadangkan.\n3. Perbarui Android dan aplikasi melalui kanal resmi jika pembaruan tersedia.\n4. Periksa apakah hanya satu aplikasi yang lambat atau seluruh ponsel. Jika hanya satu aplikasi, perbarui atau tutup paksa aplikasi tersebut sesuai panduan Android.\n5. Jika masalah dimulai setelah memasang aplikasi tertentu, periksa apakah aplikasi itu menjadi penyebabnya.",
    more: "Menu berbeda menurut merek dan versi Android. Hindari memasang aplikasi pembersih/booster yang tidak dikenal atau melakukan reset pabrik sebelum mencadangkan data. Jika perangkat sangat panas, baterai menggembung, atau ponsel restart berulang, hentikan penggunaan dan hubungi pusat servis.",
    sources: [
      { title: "Speed up a slow Android device", publisher: "Android Help / Google", url: "https://support.google.com/android/answer/7667018?hl=en", appliesTo: "Panduan resmi performa perangkat Android; langkah berbeda menurut perangkat dan versi Android" }
    ]
  },
  {
    id: "koneksi_umum",
    lab: "Koneksi internet atau Wi-Fi umum",
    ex: [
      "wifi gue mati nih", "wifi tidak bisa dipakai", "wifi saya tidak tersambung",
      "ga bisa internetan", "gak bisa internetan", "internet saya bermasalah", "internet mati",
      "jaringan putus terus", "koneksi tiba tiba hilang", "internet tidak jalan",
      "nggak bisa konek internet", "wifi tidak mau nyambung", "koneksi saya error",
      "wifi gue mati nih", "ga bisa internetan", "wifi gw gk konek",
      "kenapa internet tidak bisa digunakan", "saya tidak bisa online"
    ],
    ans: "Kalau Wi-Fi atau internet tiba-tiba tidak bisa digunakan, penyebabnya bisa berasal dari perangkat, router, sinyal, atau penyedia layanan internet. Kita cek dari langkah yang paling sederhana dulu.\n\n**Pemeriksaan awal:**\n1. Matikan lalu nyalakan kembali Wi-Fi atau data seluler pada perangkat.\n2. Aktifkan Mode Pesawat sekitar 10 detik, lalu nonaktifkan kembali bila menggunakan ponsel.\n3. Coba buka lebih dari satu situs atau aplikasi untuk memastikan bukan hanya satu layanan yang bermasalah.\n4. Jika menggunakan Wi-Fi, coba sambungkan perangkat lain ke jaringan yang sama.\n5. Jika semua perangkat gagal, mulai ulang router sesuai petunjuk produsennya dan periksa informasi gangguan dari penyedia internet.\n6. Jika hanya satu perangkat yang gagal, fokuskan pemeriksaan pada pengaturan jaringan perangkat tersebut.",
    more: "Agar saya dapat memberikan langkah yang tepat, sebutkan apakah masalah terjadi pada HP, laptop Windows, atau semua perangkat. Beri tahu juga apakah Wi-Fi tidak bisa tersambung, tersambung tanpa internet, atau data seluler yang tidak berfungsi. Jangan melakukan reset jaringan atau router sebelum memahami konfigurasi yang mungkin diperlukan.",
    sources: [
      { title: "Memperbaiki masalah koneksi Wi-Fi di Windows", publisher: "Microsoft Support", url: "https://support.microsoft.com/id-id/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows", appliesTo: "Langkah khusus Windows 10 dan Windows 11" },
      { title: "Fix internet connection problems on Android devices", publisher: "Android Help / Google", url: "https://support.google.com/android/answer/2651367?hl=en", appliesTo: "Panduan koneksi pada perangkat Android" }
    ]
  },
  {
    id: "diagnosis_umum",
    lab: "Membantu mengidentifikasi masalah perangkat",
    ex: [
      "laptop saya bermasalah", "komputer saya kenapa ya", "hp saya error",
      "perangkat saya tidak bekerja normal", "ada masalah dengan perangkat saya",
      "tolong bantu cek masalah laptop", "saya mengalami kendala teknologi",
      "gadget saya bermasalah", "komputer tiba tiba bermasalah", "laptop tidak bisa digunakan",
      "komputer tidak bisa dipakai", "ponsel saya tidak berfungsi"
    ],
    ans: "Bisa, kita cari penyebabnya bertahap. Saat ini informasinya masih umum, jadi saya belum akan menebak penyebabnya.\n\n**Pilih gejala yang paling mendekati:**\n- Perangkat lambat, macet, atau tidak merespons.\n- Perangkat tidak mau menyala atau gagal masuk Windows.\n- Wi-Fi atau internet tidak berfungsi.\n- Aplikasi, browser, kamera, audio, atau printer bermasalah.\n- Perangkat cepat panas atau baterai cepat habis.\n- Ada pesan atau kode kesalahan tertentu.\n\nCeritakan perangkat yang digunakan dan apa yang terjadi. Satu atau dua kalimat sudah cukup untuk memulai pemeriksaan.",
    more: "Informasi yang paling membantu adalah jenis perangkat, sistem operasi atau versinya bila diketahui, gejala yang terlihat, kapan mulai terjadi, dan apakah ada pesan/kode kesalahan. Jika masalah muncul setelah memasang aplikasi, pembaruan, atau perangkat baru, sebutkan juga hal tersebut.",
    sources: []
  },
  {
    id: "orv_fitur",
    lab: "Kemampuan dan fitur Orv AI",
    ex: [
      "di orv ai ini bisa apa aja sih", "orv ai bisa apa", "kamu bisa bantu apa saja",
      "fitur orv ai apa saja", "apa yang bisa saya tanyakan ke orv ai",
      "apa saja yang bisa ditanyakan ke chatbot ini", "di sini bisa bantu apa",
      "bisa apa aja sih", "apa kemampuan orv ai", "orv bisa bantu masalah apa",
      "topik apa saja yang didukung", "apakah orv ai bisa memahami bahasa santai",
      "apakah bisa tanya pakai bahasa gaul atau typo", "orv ai bisa menjawab pertanyaan ambigu tidak", "apakah orv ai mengerti bahasa sehari-hari", "orv ai bisa membaca bahasa gaul"
    ],
    ans: "Orv AI adalah chatbot asisten troubleshooting teknologi digital. Kamu bisa bertanya dengan bahasa formal maupun santai untuk mencari panduan awal ketika perangkat atau layanan digital bermasalah.\n\n**Hal yang bisa dibantu Orv AI:**\n1. **Komputer dan laptop:** perangkat lambat, penyimpanan penuh, panas berlebih, baterai cepat habis, gagal startup, dan blue screen.\n2. **Koneksi:** Wi-Fi Windows, internet Android, koneksi umum, dan Bluetooth.\n3. **Perangkat dan aplikasi:** aplikasi Windows, browser Chrome, printer, kamera, audio, dan USB/flashdisk.\n4. **File dan sistem:** file terhapus serta masalah Windows Update.\n5. **Keamanan digital:** mengenali phishing, pemeriksaan awal malware, dan panduan pemulihan akun Google yang diduga diretas.\n\nKamu juga bisa bertanya tentang cara kerja Orv AI, sumber pengetahuannya, atau cara menggunakan fitur unggah dokumen. Orv AI dapat mencoba memahami singkatan, bahasa sehari-hari, salah ketik, dan pertanyaan yang belum lengkap. Jika maksudnya masih memiliki beberapa kemungkinan, Orv AI akan memberi pemeriksaan awal yang aman lalu menanyakan satu hal untuk memperjelas.",
    more: "Contoh pertanyaan: 'Mengapa laptop saya berjalan lambat?', 'Mengapa baterai ponsel cepat habis?', 'Mengapa Wi-Fi tidak dapat terhubung?', 'Mengapa Google Chrome tidak dapat membuka situs?', 'Mengapa flashdisk tidak terdeteksi?', atau 'Apa saja kemampuan Orv AI?'. Kamu juga dapat menambahkan dokumen panduan PDF, DOCX, TXT, MD, atau CSV melalui Pengaturan Pengetahuan untuk pencarian isi dokumen.",
    sources: []
  },
  {
    id: "orv_tentang",
    lab: "Tentang Orv AI",
    ex: [
      "apa itu orv ai", "orv ai itu apa", "siapa orv ai", "kamu siapa",
      "jelaskan tentang orv ai", "orv ai dibuat untuk apa", "ini chatbot apa",
      "apa fungsi utama orv ai", "orv ai merupakan aplikasi apa"
    ],
    ans: "Saya Orv AI, chatbot asisten troubleshooting teknologi digital. Saya dirancang sebagai prototipe akademik untuk membantu pengguna memahami kemungkinan penyebab masalah teknologi dan mengikuti langkah pemeriksaan awal berdasarkan basis pengetahuan yang tersedia.\n\nSaya tidak mengendalikan perangkat atau memperbaiki masalah secara langsung. Saya memberikan panduan, menjelaskan sumber rujukan, dan membantu menentukan informasi apa yang perlu diperiksa berikutnya.",
    more: "Orv AI berjalan secara lokal di browser dan menggunakan basis pengetahuan bawaan, pengetahuan tambahan yang dimasukkan pengguna, serta dokumen yang diunggah ke browser. Proyek ini menggunakan metode NLP berbasis TF-IDF dan Cosine Similarity untuk pengenalan intent dan pencarian informasi.",
    sources: []
  },
  {
    id: "orv_cara_pakai",
    lab: "Cara menggunakan Orv AI",
    ex: [
      "bagaimana cara menggunakan orv ai", "gimana cara pakai orv ai",
      "cara bertanya kepada orv", "bagaimana memulai percakapan", "cara memakai chatbot ini",
      "bagaimana agar orv memahami masalah saya", "cara unggah dokumen ke orv ai"
    ],
    ans: "Cara menggunakan Orv AI cukup sederhana:\n\n1. Ketik masalah dengan kalimat yang mudah dipahami, misalnya 'Laptop saya berjalan lambat'. Anda boleh menggunakan bahasa formal maupun bahasa sehari-hari.\n2. Sebutkan perangkat yang digunakan bila tahu, misalnya laptop Windows, HP Android, atau printer.\n3. Baca langkah pemeriksaan dan sumber rujukan yang ditampilkan.\n4. Jika langkah awal belum berhasil, lanjutkan di percakapan yang sama dengan menulis 'masih sama' atau menjelaskan hasil yang kamu dapat.\n5. Untuk mencari isi panduan sendiri, buka Pengaturan Pengetahuan lalu unggah PDF, DOCX, TXT, MD, atau CSV.",
    more: "Jika pertanyaan terlalu umum, Orv AI dapat memberikan pemeriksaan awal dan meminta satu informasi tambahan. Gunakan Percakapan Baru untuk memulai topik yang berbeda. Dokumen yang diunggah disimpan di penyimpanan browser lokal dan dapat dihapus melalui Pengaturan Pengetahuan.",
    sources: []
  },
  {
    id: "orv_metode",
    lab: "Metode dan cara kerja AI Orv AI",
    ex: [
      "metode ai apa yang digunakan orv ai", "bagaimana cara kerja orv ai",
      "algoritma apa yang dipakai chatbot ini", "apa itu tf idf di orv ai",
      "apa fungsi cosine similarity", "bagaimana orv mengenali intent",
      "apakah orv ai memakai chatgpt api", "apakah orv ai menggunakan machine learning generatif",
      "jelaskan proses nlp orv ai"
    ],
    ans: "Orv AI menggunakan pendekatan pemrosesan bahasa alami (NLP) berbasis pencocokan teks, bukan model bahasa generatif. Secara ringkas alurnya sebagai berikut:\n\n1. **Normalisasi:** menyamakan variasi penulisan, singkatan, dan istilah umum.\n2. **Preprocessing:** koreksi ejaan, tokenisasi, stopword removal, dan stemming.\n3. **TF-IDF:** mengubah pertanyaan dan contoh pertanyaan pada basis pengetahuan menjadi representasi vektor berbobot.\n4. **Cosine Similarity:** menghitung kemiripan antara pertanyaan pengguna dan contoh intent.\n5. **Keputusan:** memilih intent paling relevan, atau mengenali beberapa kemungkinan, pertanyaan lanjutan, maupun fallback.\n6. **Jawaban:** mengambil respons dari basis pengetahuan dan menampilkan sumber jika tersedia.",
    more: "Fitur unggah dokumen menggunakan pencarian passage berbasis TF-IDF dan Cosine Similarity. Skor kemiripan bukan probabilitas dan tidak menjamin jawaban benar. Orv AI tidak menggunakan API ChatGPT atau layanan AI generatif eksternal untuk menyusun jawaban percakapan.",
    sources: []
  },
  {
    id: "orv_sumber",
    lab: "Sumber pengetahuan Orv AI",
    ex: [
      "dari mana sumber jawaban orv ai", "sumber pengetahuan orv ai apa",
      "apakah jawaban orv ai punya referensi", "data chatbot ini diambil dari mana",
      "apakah sumber orv ai resmi", "bagaimana memeriksa sumber jawaban",
      "knowledge base orv ai berasal dari mana"
    ],
    ans: "Jawaban bawaan Orv AI disusun dari dokumentasi teknis resmi yang dicantumkan pada masing-masing topik, misalnya Microsoft Support, Android Help/Google, Google Chrome Help, serta dokumentasi keamanan digital yang relevan. Sumber dan cakupan penerapannya ditampilkan di bawah jawaban apabila tersedia.\n\nOrv AI juga dapat mencari informasi dari dokumen PDF, DOCX, TXT, MD, atau CSV yang kamu unggah, serta pengetahuan tambahan yang dimasukkan melalui Pengaturan Pengetahuan.",
    more: "Dokumen yang diunggah pengguna tidak otomatis diverifikasi kebenarannya. Periksa penerbit, tanggal, versi perangkat, dan ruang lingkup dokumen sebelum menjadikannya dasar keputusan. Artikel ilmiah tentang TF-IDF, Cosine Similarity, dan intent recognition digunakan sebagai landasan teori proyek, bukan otomatis menjadi sumber langkah troubleshooting.",
    sources: []
  },
  {
    id: "orv_batasan",
    lab: "Batasan Orv AI",
    ex: [
      "apa batasan orv ai", "apa kekurangan orv ai", "orv ai tidak bisa apa",
      "apakah orv bisa memperbaiki laptop langsung", "bisakah orv memeriksa perangkat saya",
      "apakah orv selalu benar", "apakah orv bisa menjawab semua pertanyaan",
      "batas kemampuan chatbot ini apa"
    ],
    ans: "Orv AI memiliki beberapa batasan yang perlu diketahui:\n\n1. Orv AI hanya memberi panduan awal berdasarkan topik dan dokumen yang tersedia; sistem tidak memeriksa perangkat keras atau menjalankan perbaikan secara langsung.\n2. Jawaban dapat kurang tepat jika pertanyaan sangat singkat, konteks perangkat tidak disebutkan, atau topiknya belum ada di basis pengetahuan.\n3. Panduan dapat berbeda menurut merek, model, versi sistem operasi, dan konfigurasi perangkat.\n4. Dokumen hasil scan berbentuk gambar belum didukung untuk ekstraksi teks.\n5. Isi dokumen yang diunggah atau pengetahuan tambahan pengguna tidak otomatis diverifikasi.\n6. Orv AI bukan pengganti teknisi, dukungan resmi produsen, atau layanan keamanan profesional.",
    more: "Jika jawaban belum sesuai, tambahkan jenis perangkat, sistem operasi, gejala, dan pesan kesalahan. Untuk risiko kehilangan data, perangkat terlalu panas, baterai menggembung, atau dugaan serangan akun yang masih berlangsung, hentikan langkah berisiko dan gunakan bantuan resmi yang sesuai.",
    sources: []
  },
  {
    id: "terima_kasih",
    lab: "Terima kasih",
    ex: ["terima kasih", "makasih", "thanks", "oke terima kasih banyak", "sip makasih"],
    ans: "Sama-sama! Semoga langkah pemeriksaannya membantu. Jika masalah masih terjadi, ceritakan hasil langkah yang sudah dicoba.",
    more: "Terima kasih telah menggunakan Orv AI.",
    sources: []
  }
];

const FALLBACK = "Saya belum menemukan topik yang cukup sesuai. Saya tetap dapat membantu memperjelas masalah tersebut. Sebutkan perangkat yang digunakan dan gejala yang terjadi, misalnya kinerja lambat, perangkat tidak menyala, koneksi terputus, suhu meningkat, atau pesan kesalahan muncul. Anda juga dapat memilih salah satu contoh pertanyaan di bawah ini.";

const KB_NOTICE = "Orv AI adalah prototipe akademik. Saran bersifat umum, dapat berbeda menurut merek, model, dan versi sistem, serta bukan pengganti dukungan teknis resmi.";
