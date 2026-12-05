/*
 * Pengujian otomatis Orv AI – Troubleshooting Teknologi Digital.
 * Jalankan dengan: node tests/run.js (Node.js 18+).
 * Variasi pertanyaan disusun manual oleh pengembang, bukan dataset publik.
 * Pengujian mengukur pengenalan intent/keputusan mesin, bukan akurasi universal.
 */
const fs = require("fs");
const path = require("path");
const read = file => fs.readFileSync(path.join(__dirname, "..", "js", file), "utf8");
const api = new Function(
  read("knowledge.js") + "\n" + read("engine.js") +
  "\nfunction setDocuments(v){DOCUMENTS=v;train()}\nreturn {KB,classify,setDocuments,chunkDoc,prep,setParams:(t,r)=>{TH=t;RATIO=r},detectTone,resolveTone,parseToneDirective,adaptTone};"
)();

const cases = [
  // A. Variasi pertanyaan teknis dengan bahasa formal.
  ["Laptop saya berjalan lambat", "pc_lambat", null, "Bahasa formal: performa laptop"],
  ["Laptop tidak bisa connect ke Wi-Fi Windows", "wifi_windows", null, "Wi-Fi Windows"],
  ["Android saya ada sinyal tetapi internet tidak jalan", "internet_android", null, "Koneksi Android"],
  ["Drive C hampir penuh di Windows", "storage_penuh", null, "Penyimpanan penuh"],
  ["Aplikasi Windows menutup sendiri saat dibuka", "aplikasi_windows", null, "Aplikasi crash"],
  ["Google Chrome menampilkan Aw Snap", "browser_error", null, "Browser error"],
  ["Printer terdeteksi offline di komputer", "printer_error", null, "Printer"],
  ["Cara mengembalikan file terhapus di Windows", "file_hilang", null, "Pemulihan file"],
  ["Windows Update gagal diinstal", "windows_update", null, "Pembaruan sistem"],
  ["Speaker laptop tidak mengeluarkan suara", "audio_error", null, "Audio"],
  ["Bluetooth laptop tidak mau pairing dengan headset", "bluetooth_error", null, "Bluetooth"],
  ["Bagaimana scan virus di Windows Defender", "malware", null, "Pemeriksaan malware"],
  ["Email mencurigakan meminta password dan OTP", "phishing", null, "Phishing"],
  ["Laptop cepat panas saat bermain game", "overheat", null, "Overheating"],
  ["Baterai laptop cepat habis meskipun tidak digunakan", "baterai_cepat_habis", null, "Baterai laptop"],
  ["Akun Gmail saya dibajak dan nomor pemulihan diganti", "akun_diretas", null, "Akun Google"],
  ["Ponsel saya lemot", "ponsel_lambat", null, "Performa Android"],
  ["Wi-Fi tidak terhubung", "koneksi_umum", null, "Koneksi umum tanpa menyebut perangkat"],
  ["Komputer saya sering mati sendiri", "startup_error", null, "Komputer mati mendadak"],
  ["Laptop tidak bisa digunakan", "diagnosis_umum", null, "Masalah perangkat belum spesifik"],
  ["Halo", "sapaan", null, "Sapaan"],
  ["Terima kasih atas bantuannya", "terima_kasih", null, "Penutup percakapan"],

  // B. Bahasa sehari-hari, singkatan, typo, dan variasi nonformal.
  ["Laptop gue ngelag parah", "pc_lambat", null, "Slang gue dan ngelag"],
  ["Batre cepet drop", "baterai_cepat_habis", null, "Slang batre, cepet, dan drop"],
  ["Wi-Fi gue mati nih", "koneksi_umum", null, "Slang dan kalimat singkat"],
  ["Ga bisa internetan", "koneksi_umum", null, "Singkatan ga dan internetan"],
  ["Chrome ngeblank terus", "browser_error", null, "Bahasa santai"],
  ["Kamera ga bisa nyala pas Zoom", "camera_error", null, "Bahasa santai dan konteks aplikasi"],
  ["Flashdisk minta format, file penting masih ada", "usb_error", null, "Kondisi USB berisiko kehilangan data"],
  ["Laptop gw gk konek wifi", "wifi_windows", null, "Slang gw, gk, dan konek"],
  ["Lptop gue lemot", "pc_lambat", null, "Typo dan slang"],
  ["Batre HP cepet drop", "baterai_cepat_habis", null, "Slang pada perangkat mobile"],
  ["HP gue panas parah", "overheat", null, "Slang dan perangkat mobile"],
  ["Komputer kaga mau nyala", "startup_error", null, "Slang kaga dan nyala"],
  ["Flashdisk gak kebaca", "usb_error", null, "Slang gak dan kebaca"],
  ["Wi-Fi gw gk konek", "koneksi_umum", null, "Singkatan dan slang Wi-Fi"],
  ["Lptop saya lelet", "pc_lambat", null, "Typo lelet dan laptop"],
  ["Komputer error saat booting", "startup_error", null, "Istilah teknis booting"],
  ["Wi-Fi laptop bermasalah", "wifi_windows", null, "Perangkat dan topik spesifik"],
  ["Chrome gak mau buka situs", "browser_error", null, "Bahasa santai browser"],
  ["Webcam gue gak berfungsi", "camera_error", null, "Slang pada kamera eksternal"],

  // C. Pertanyaan tentang identitas, fitur, cara pakai, metode, sumber, dan batasan Orv AI.
  ["Di Orv AI ini bisa apa aja sih?", "orv_fitur", null, "Pertanyaan langsung tentang kemampuan Orv AI"],
  ["Apa aja yang bisa kamu bantu?", "orv_fitur", null, "Pertanyaan kemampuan dengan bahasa santai"],
  ["Orv AI paham bahasa gaul?", "orv_fitur", null, "Pertanyaan tentang bahasa informal"],
  ["Apa itu Orv AI?", "orv_tentang", null, "Identitas chatbot"],
  ["Kamu siapa?", "orv_tentang", null, "Identitas dengan bahasa percakapan"],
  ["Gimana cara pakai Orv AI?", "orv_cara_pakai", null, "Panduan penggunaan"],
  ["Metode apa yang dipakai Orv AI?", "orv_metode", null, "Metode NLP"],
  ["Dari mana sumber jawaban Orv AI?", "orv_sumber", null, "Asal pengetahuan"],
  ["Apa batasan Orv AI?", "orv_batasan", null, "Keterbatasan aplikasi"],
  ["Apa saja yang bisa ditanyakan ke Orv AI?", "orv_fitur", null, "Contoh ruang lingkup pertanyaan"],

  // D. Ambiguitas, multi-topik, konteks percakapan, dan fallback.
  ["Laptop hang atau panas", "ambigu", null, "Dua kemungkinan masalah; sistem perlu memberi panduan awal dan meminta klarifikasi"],
  ["Wi-Fi saya tidak jalan di Android", "ambigu", null, "Wi-Fi pada Android dapat mengarah ke pemeriksaan perangkat atau jaringan"],
  ["Wi-Fi dan printer sama-sama tidak terhubung", "multi", null, "Dua masalah berbeda dalam satu pesan"],
  ["Kamera dan mikrofon tidak berfungsi", "multi", null, "Dua perangkat berbeda dalam satu pesan"],
  ["Bluetooth dan Wi-Fi tidak berfungsi", "multi", null, "Dua topik konektivitas dalam satu pesan"],
  ["Layar laptop berkedip", "fallback", null, "Topik di luar cakupan; tidak menebak sebagai kamera"],
  ["Akun Instagram saya diretas", "fallback", null, "Platform akun belum tercakup dalam pengetahuan pemulihan Google"],
  ["Saya ingin resep nasi goreng", "fallback", null, "Pertanyaan di luar domain"],
  ["Udah dicoba, masih sama", "followup", "pc_lambat", "Tindak lanjut informal memakai konteks"],
  ["Terus gimana?", "followup", "wifi_windows", "Pertanyaan lanjutan singkat"],
  ["RAM-nya 95%", "followup", "pc_lambat", "Jawaban pengukuran dalam konteks sebelumnya"],
  ["Jelaskan lebih detail", "followup", "pc_lambat", "Permintaan detail memakai konteks"],
  ["Lebih detail", "fallback", null, "Tidak ada konteks sebelumnya"],
];

// Uji dokumen memakai berkas contoh yang dikirim bersama aplikasi, bukan potongan teks tiruan.
const sampleText = fs.readFileSync(path.join(__dirname, "..", "contoh-dokumen", "panduan-troubleshooting-windows.txt"), "utf8");
const docs = [{ name: "panduan-troubleshooting-windows.txt", pages: 0,
  chunks: api.chunkDoc(sampleText).map(t => ({ p: 0, t })) }];
const docCases = [
  ["Apa langkah koneksi Wi-Fi Windows pada panduan?", "document", "Isyarat 'pada panduan' memprioritaskan dokumen contoh"],
  ["Bagaimana memulihkan file dari Recycle Bin menurut panduan?", "document", "Bagian pemulihan file pada dokumen contoh"],
  ["Apa yang dikatakan dokumen tentang Windows Update gagal?", "document", "Bagian Windows Update pada dokumen contoh"],
  ["Laptop tidak bisa connect ke Wi-Fi Windows", "document", "Tanpa isyarat dokumen, passage dokumen yang kuat (skor >= 0,27) tetap diprioritaskan sesuai desain; tanpa dokumen termuat jawabannya wifi_windows"],
  ["Printer terdeteksi offline di komputer", "printer_error", "Dokumen contoh tidak memuat topik printer, sehingga Knowledge Base bawaan dipakai"],
  ["Resep nasi goreng", "fallback", "Pertanyaan tidak ditemukan dalam knowledge base maupun dokumen"],
];

let total = 0, passed = 0;
const lines = [
  "# Hasil Pengujian Orv AI – Variasi Bahasa, Ambiguitas, dan Fitur Chatbot",
  "",
  `Tanggal pengujian: ${new Date().toISOString().slice(0, 10)}`,
  "",
  "> Catatan: variasi pertanyaan disusun manual sebagai data uji. Ini bukan dataset publik dan tidak menggunakan data pribadi pengguna.",
  "> Lulus berarti keputusan mesin sesuai hasil yang diharapkan untuk skenario tersebut; bukan klaim akurasi universal.",
  "",
];
function actual(x) { return x.type === "ok" ? x.intent : x.type; }
function runGroup(title, rows, documentMode = false) {
  lines.push(`## ${title}`, "", "| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |", "|---:|---|---|---|---:|---|---|");
  rows.forEach((row, index) => {
    const x = api.classify(row[0], documentMode ? null : row[2]);
    const got = actual(x), ok = got === row[1];
    total++; if (ok) passed++;
    const score = `${(x.conf * 100).toFixed(1)}%`;
    lines.push(`| ${index + 1} | ${row[0]} | ${row[1]} | ${got} | ${score} | ${ok ? "Lulus" : "Perlu perbaikan"} | ${row[3] || row[2] || "Skenario pengujian"}${x.rule ? ". Diputuskan oleh aturan pengarah, sehingga skor cosine bukan dasar utama keputusan" : ""} |`);
    console.log(`${ok ? "PASS" : "FAIL"} ${String(index + 1).padStart(2)} ${row[0]} -> ${got} (${score})`);
  });
  lines.push("");
}

const builtinTopics = api.KB.filter(item => !["sapaan", "terima_kasih"].includes(item.id));
if (builtinTopics.length < 10) throw new Error("Jumlah intent/topik bawaan kurang dari standar minimum 10.");
runGroup("A. Pertanyaan teknis formal", cases.slice(0, 22));
runGroup("B. Bahasa sehari-hari, singkatan, typo, dan kalimat tidak lengkap", cases.slice(22, 41));
runGroup("C. Pertanyaan tentang Orv AI", cases.slice(41, 51));
runGroup("D. Ambiguitas, multi-topik, konteks, dan fallback", cases.slice(51));
const contextRegressionCases = [
  ["laptop/komputer lambat itu karena apa", "pc_lambat", "orv_fitur", "Pertanyaan teknis baru tidak boleh diwarisi sebagai lanjutan FAQ Orv AI"],
  ["Laptop gue ngelag parah, kenapa ya?", "pc_lambat", "orv_tentang", "Topik perangkat eksplisit mengalahkan konteks identitas chatbot"],
  ["Kamera saya tidak berfungsi", "camera_error", "orv_fitur", "Topik kamera eksplisit mengalahkan konteks fitur chatbot"],
  ["lambat itu kenapa ya", "fallback", "orv_fitur", "Gejala teknis baru yang belum spesifik tidak boleh mewarisi FAQ chatbot"],
  ["Wi-Fi dan printer sama-sama tidak terhubung", "multi", "orv_tentang", "Pertanyaan multi-topik baru tidak boleh ditimpa konteks lama"],
  ["Udah dicoba, masih sama", "followup", "pc_lambat", "Balasan singkat tetap memakai konteks sebelumnya"],
  ["RAM-nya 95%", "followup", "pc_lambat", "Informasi metrik tetap terhubung dengan konteks sebelumnya"],
  ["laptop", "fallback", "orv_tentang", "Nama perangkat baru tidak boleh diarahkan ke konteks identitas chatbot"],
  ["Terus gimana?", "followup", "wifi_windows", "Pertanyaan lanjutan singkat tetap memakai konteks sebelumnya"],
];
runGroup("E. Regresi konteks: topik baru vs pertanyaan lanjutan", contextRegressionCases);
api.setDocuments(docs);
runGroup("F. Pencarian pengetahuan dari dokumen (berkas contoh yang dikirim)", docCases, true);
api.setDocuments([]);



// J. Regresi perbaikan aturan pengarah: aturan pengarah tidak boleh membajak pertanyaan umum, dan gerbang phishing tidak boleh
// hanya cocok dengan kata "password". Kasus ini ditemukan pada audit sebelumnya.
const ruleRegressionCases = [
  ["Bagaimana cara menggunakan Excel untuk rumus?", "fallback", null, "Sebelumnya salah dijawab sebagai cara pakai Orv AI"],
  ["Apa algoritma sorting tercepat?", "fallback", null, "Sebelumnya salah dijawab sebagai metode Orv AI"],
  ["Bagaimana cara mengunggah foto ke Instagram?", "fallback", null, "Sebelumnya salah dijawab sebagai cara pakai Orv AI"],
  ["Cara menggunakan Windows Update", "windows_update", null, "Sebelumnya ambigu dengan cara pakai Orv AI"],
  ["Cara reset password Windows", "fallback", null, "Sebelumnya salah dijawab sebagai phishing karena kata password"],
  ["Apa metode yang digunakan Orv AI untuk memahami pertanyaan?", "orv_metode", null, "Subjek Orv AI tetap dikenali"],
  ["Bagaimana Orv AI mengenali maksud pertanyaan saya?", "orv_metode", null, "Kegagalan Set I sebelum perbaikan"],
  ["Saya menerima email berisi tautan untuk memperbarui data bank", "phishing", null, "Gerbang phishing mengenali email dengan tautan"],
  ["Apa saja kelemahan Orv AI?", "orv_batasan", null, "Kata kelemahan dikenali sebagai batasan"],
];
runGroup("J. Regresi perbaikan aturan pengarah: aturan pengarah dan gerbang kata kunci", ruleRegressionCases);

// G. Adaptasi bahasa formal/informal dan instruksi gaya respons.
const styleCases = [
  {name:"Pertanyaan formal tetap formal", check:()=>api.detectTone("Mengapa laptop saya berjalan lambat?")==="formal"},
  {name:"Pertanyaan santai terdeteksi informal", check:()=>api.detectTone("Laptop gue lemot banget")==="informal"},
  {name:"Singkatan nonformal terdeteksi", check:()=>api.detectTone("Wi-Fi gw gk konek nih")==="informal"},
  {name:"Bahasa sehari-hari terdeteksi", check:()=>api.detectTone("Batre HP cepet drop")==="informal"},
  {name:"Instruksi bahasa santai dikenali", check:()=>{const x=api.parseToneDirective("Gunakan bahasa santai");return x.explicit&&x.tone==="informal"&&x.onlyDirective}},
  {name:"Instruksi bahasa formal dikenali", check:()=>{const x=api.parseToneDirective("Mulai sekarang gunakan bahasa formal");return x.explicit&&x.tone==="formal"&&x.onlyDirective}},
  {name:"Instruksi bahasa santai tidak menghapus pertanyaan", check:()=>{const x=api.parseToneDirective("Gunakan bahasa santai: mengapa laptop saya lambat?");return x.explicit&&x.tone==="informal"&&/laptop saya lambat/i.test(x.text)}},
  {name:"Instruksi bahasa formal tidak menghapus pertanyaan", check:()=>{const x=api.parseToneDirective("Jawab dengan bahasa formal. Bagaimana cara memperbaiki Wi-Fi?");return x.explicit&&x.tone==="formal"&&/memperbaiki Wi-Fi/i.test(x.text)}},
  {name:"Respons santai mengubah pronomina dan diksi", check:()=>api.adaptTone("Jika Anda tidak dapat membuka situs, periksa koneksi.","informal")==="Kalau kamu nggak bisa membuka situs, cek koneksi."},
  {name:"Respons formal mengubah pronomina dan slang", check:()=>api.adaptTone("Kamu nggak bisa membuka situs, coba cek koneksi.","formal")==="Anda tidak bisa membuka situs, coba cek koneksi."},
  {name:"Default netral tidak memaksakan slang", check:()=>api.detectTone("Bagaimana cara mengatasi masalah koneksi internet?")==="formal"},
  {name:"Preferensi santai bertahan pada pertanyaan formal berikutnya", check:()=>api.resolveTone("Mengapa laptop saya berjalan lambat?","informal")==="informal"},
  {name:"Preferensi formal bertahan pada pertanyaan santai berikutnya", check:()=>api.resolveTone("Laptop gue lemot banget","formal")==="formal"},
  {name:"Tanpa preferensi, gaya mengikuti pertanyaan", check:()=>api.resolveTone("Laptop gue lemot banget",null)==="informal"},
  {name:"Jawaban Knowledge Base laptop menyesuaikan bahasa santai", check:()=>/kamu bisa|nggak|Coba cek/i.test(api.adaptTone(api.KB.find(k=>k.id==="pc_lambat").ans,"informal"))},
  {name:"Jawaban Knowledge Base laptop tetap formal", check:()=>/Pemeriksaan awal/.test(api.adaptTone(api.KB.find(k=>k.id==="pc_lambat").ans,"formal"))&&!/kamu|nggak|gue|banget/i.test(api.adaptTone(api.KB.find(k=>k.id==="pc_lambat").ans,"formal"))},
  {name:"Instruksi variasi 'jawab menggunakan bahasa santai' dikenali", check:()=>{const x=api.parseToneDirective("Tolong jawab menggunakan bahasa santai");return x.explicit&&x.tone==="informal"&&x.onlyDirective}},
  {name:"Instruksi variasi 'ngomong santai' dikenali", check:()=>{const x=api.parseToneDirective("Mulai sekarang ngomong santai");return x.explicit&&x.tone==="informal"&&x.onlyDirective}},
  {name:"Instruksi 'jawab santai aja' dibersihkan", check:()=>{const x=api.parseToneDirective("Jawab santai aja");return x.explicit&&x.tone==="informal"&&x.onlyDirective}},
  {name:"Instruksi 'dalam bahasa formal' dikenali", check:()=>{const x=api.parseToneDirective("Tolong jawab dalam bahasa formal");return x.explicit&&x.tone==="formal"&&x.onlyDirective}},
  {name:"Contoh pertanyaan pada halaman awal menggunakan bahasa formal", check:()=>{const a=read("app.js");const m=a.match(/const SUG=([^;]+);/);return Boolean(m&&/Mengapa laptop saya/.test(m[1])&&!/\b(gue|nggak|lemot|banget|sih|aja)\b/i.test(m[1]))}},
  {name:"Saran fallback menggunakan bahasa formal", check:()=>{const a=read("app.js");return /Mengapa laptop saya berjalan lambat/.test(a)&&/Bagaimana cara mengatasi koneksi Wi-Fi/.test(a)&&!/Laptop gue lemot banget/.test(a)}}
];
lines.push("## G. Adaptasi gaya bahasa formal dan informal", "", "| No. | Skenario | Hasil | Status |", "|---:|---|---|---|");
styleCases.forEach((test,index)=>{
  let ok=false; try{ok=Boolean(test.check())}catch(e){ok=false}
  total++; if(ok)passed++;
  lines.push(`| ${index+1} | ${test.name} | ${ok?"Sesuai":"Tidak sesuai"} | ${ok?"Lulus":"Perlu perbaikan"} |`);
  console.log(`${ok?"PASS":"FAIL"} STYLE ${test.name}`);
});
lines.push("");


// H dan I. Uji generalisasi: kalimat yang tidak ada pada contoh latih.
// Kelompok ini adalah evaluasi, bukan uji regresi, sehingga tidak dihitung pada total lulus/gagal.
// Set H dipakai menemukan celah (dicatat hasil sebelum dan sesudah perbaikan). Set I ditulis setelah itu dan
// hanya dijalankan sekali sebelum perbaikan kedua, sehingga menjadi perkiraan generalisasi yang lebih jujur.
const heldOutA = [
  ["Laptop saya sering tidak merespons saat membuka banyak tab", "pc_lambat", "Gejala dikenali walau kalimat berbeda", "Tidak sesuai"],
  ["Pendrive saya tidak terbaca di komputer", "usb_error", "Sinonim pendrive dikenali", "Tidak sesuai"],
  ["Headset tersambung tetapi suara tidak keluar", "audio_error", "Parafrase audio dikenali", "Tidak sesuai"],
  ["Ada SMS mengaku dari bank meminta saya klik tautan", "phishing", "Phishing lewat SMS dikenali", "Tidak sesuai"],
  ["Folder tugas kuliah saya terhapus dari laptop", "file_hilang", "File/folder terhapus dikenali", "Tidak sesuai"],
  ["Printer menjepit kertas terus", "printer_error", "Printer dikenali", "Skor printer_error 0,29, sedikit di bawah ambang 0,30. Kertas macet adalah masalah fisik yang belum tercakup sumber Knowledge Base (fokus koneksi/pencetakan); fallback dinilai aman"],
  ["Chrome tidak bisa membuka halaman web tertentu", "browser_error", "Browser dikenali", "Tidak sesuai"],
  ["Windows Update berhenti di persentase tertentu", "windows_update", "Update macet dikenali", "Tidak sesuai"],
  ["Android saya tidak dapat internet padahal paket data ada", "internet_android", "Internet Android dikenali", "Tidak sesuai"],
  ["Kipas laptop berputar kencang dan bodi laptop panas", "overheat", "Overheating dikenali", "Tidak sesuai"],
  ["Komputer menampilkan layar biru lalu restart sendiri", "stop_code", "Blue screen dikenali", "Tidak sesuai"],
  ["Kamera laptop tidak terdeteksi saat meeting online", "camera_error", "Kamera dikenali", "Tidak sesuai"],
  ["Bluetooth speaker tidak mau tersambung ke laptop", "bluetooth_error", "Bluetooth dikenali", "Kalimat memuat speaker (audio) dan bluetooth; sistem meminta klarifikasi. Perilaku aman, tetapi bukan keputusan yang diharapkan"],
  ["Disk C penuh padahal saya jarang menyimpan file", "storage_penuh", "Penyimpanan penuh dikenali", "Tidak sesuai"],
  ["Bagaimana cara scan laptop dari virus", "malware", "Malware dikenali", "Tidak sesuai"],
  ["Akun Google saya masuk dari perangkat yang tidak dikenal", "akun_diretas", "Login mencurigakan dikenali", "Tidak sesuai"],
  ["HP Android saya makin lambat setelah update", "ponsel_lambat", "Ponsel lambat dikenali", "Tidak sesuai"],
  ["Aplikasi Word tidak bisa dibuka", "aplikasi_windows", "Aplikasi error dikenali", "Tidak sesuai"],
  ["Orv AI memakai ChatGPT atau tidak?", "orv_metode", "Pertanyaan metode dikenali", "Tidak sesuai"],
  ["Cara mengganti wallpaper desktop", "fallback", "Di luar cakupan; fallback", "Tidak sesuai"],
  ["Laptop tidak mau mengisi daya", "fallback", "Di luar cakupan (pengisian daya); fallback. Sebelum perbaikan dijawab dengan panduan penghematan baterai", "Tidak sesuai"],
  ["Monitor tidak menampilkan gambar", "fallback", "Di luar cakupan; fallback", "Tidak sesuai"],
  ["Cara membuat akun Instagram", "fallback", "Di luar cakupan; fallback", "Tidak sesuai"],
  ["Berapa harga laptop gaming terbaik", "fallback", "Di luar cakupan; fallback", "Tidak sesuai"],
];
const heldOutB = [
  ["Laptop saya sering macet ketika membuka banyak program", "pc_lambat", "Gejala dikenali", "pc_lambat (0,43) dan aplikasi_windows (0,35) berdekatan karena kata program/macet; sistem meminta klarifikasi. Perilaku aman, bukan keputusan yang diharapkan"],
  ["Wi-Fi di laptop saya sering terputus sendiri", "wifi_windows", "Wi-Fi dikenali", "Tidak sesuai"],
  ["Flash drive saya tidak muncul di komputer", "usb_error", "USB dikenali", "Tidak sesuai"],
  ["Saya menerima email berisi tautan untuk memperbarui data bank", "phishing", "Phishing dikenali", "Kalimat tidak memuat kata kunci gerbang phishing (tautan mencurigakan, OTP, kata sandi, hadiah, penipuan); fallback yang aman tetapi tidak membantu"],
  ["File skripsi saya tidak sengaja terhapus dari laptop", "file_hilang", "File terhapus dikenali", "Tidak sesuai"],
  ["Printer saya tidak mau mencetak dokumen", "printer_error", "Printer dikenali", "Tidak sesuai"],
  ["Google Chrome selalu menampilkan layar putih", "browser_error", "Browser dikenali", "Tidak sesuai"],
  ["Pembaruan Windows gagal dipasang berkali-kali", "windows_update", "Update gagal dikenali", "Tidak sesuai"],
  ["Internet di ponsel Android saya sering terputus", "internet_android", "Internet Android dikenali", "Tidak sesuai"],
  ["Laptop saya terasa sangat panas ketika dipakai lama", "overheat", "Overheating dikenali", "Tidak sesuai"],
  ["Windows menampilkan blue screen saat dinyalakan", "stop_code", "Blue screen dikenali", "Tidak sesuai"],
  ["Webcam laptop tidak muncul saat video call", "camera_error", "Kamera dikenali", "Tidak sesuai"],
  ["Earphone Bluetooth tidak bisa dipasangkan dengan komputer", "bluetooth_error", "Bluetooth dikenali", "Tidak sesuai"],
  ["Penyimpanan laptop saya hampir penuh", "storage_penuh", "Penyimpanan penuh dikenali", "Tidak sesuai"],
  ["Bagaimana memeriksa komputer dari malware", "malware", "Malware dikenali", "Tidak sesuai"],
  ["Akun Gmail saya diretas dan kata sandi diganti orang lain", "akun_diretas", "Akun diretas dikenali", "Tidak sesuai"],
  ["Handphone Android saya sering lag", "ponsel_lambat", "Ponsel lambat dikenali", "Tidak sesuai"],
  ["Aplikasi Excel keluar sendiri ketika dibuka", "aplikasi_windows", "Aplikasi error dikenali", "Tidak sesuai"],
  ["Apa saja kelemahan Orv AI?", "orv_batasan", "Batasan Orv AI dikenali", "orv_fitur dan orv_tentang seri (0,55); kata kelemahan belum ada pada contoh latih orv_batasan; sistem meminta klarifikasi"],
  ["Bagaimana Orv AI mengenali maksud pertanyaan saya?", "orv_metode", "Pertanyaan metode dikenali", "KESALAHAN: jawaban yakin salah. orv_fitur (0,60) mengalahkan orv_metode (0,42) karena kata orv, mengenali, dan pertanyaan lebih dekat ke contoh orv_fitur"],
  ["Rekomendasikan film terbaik tahun ini", "fallback", "Di luar cakupan; fallback", "Tidak sesuai"],
  ["Cara mengganti kata sandi Instagram", "fallback", "Platform akun belum tercakup; fallback", "Tidak sesuai"],
  ["Baterai laptop tidak terisi walau charger terpasang", "fallback", "Pengisian daya belum tercakup; fallback", "Tidak sesuai"],
  ["Layar ponsel saya retak", "fallback", "Di luar cakupan; fallback. Pada run awal kata retak salah dikoreksi menjadi cetak dan dijawab sebagai masalah printer; diperbaiki dengan syarat huruf pertama pada koreksi ejaan", "Tidak sesuai"],
];

// K. Set generalisasi BARU. Ditulis setelah perbaikan terakhir, tidak dipakai untuk menyetel apa pun,
// dan dijalankan pada kode final apa adanya. Hasil dilaporkan tanpa penyesuaian sesudahnya.
const heldOutK = [
  ["Wifi di kamar saya putus nyambung terus di laptop", "wifi_windows", "Wi-Fi dikenali", "-"],
  ["Ponsel Samsung saya makin lemot dan sering hang", "ponsel_lambat", "Ponsel lambat dikenali", "-"],
  ["Ada telepon minta kode OTP katanya dari bank", "phishing", "OTP dikenali sebagai phishing", "-"],
  ["Chrome tidak mau membuka situs kampus", "browser_error", "Browser dikenali", "-"],
  ["Laptop kantor tiba-tiba layar biru dengan tulisan stop code", "stop_code", "Blue screen dikenali", "-"],
  ["Printer saya muncul status offline terus", "printer_error", "Printer dikenali", "-"],
  ["Foto-foto di laptop terhapus tidak sengaja, bisa dikembalikan?", "file_hilang", "File terhapus dikenali", "Gerbang file_hilang memuat file/berkas/dokumen/folder tetapi tidak kata foto; jatuh ke fallback. Perilaku aman, tidak membantu. Tidak diperbaiki agar Set K tetap jujur"],
  ["Suara mikrofon saya tidak terdeteksi saat zoom", "audio_error", "Audio dikenali", "-"],
  ["Flashdisk saya minta diformat saat dicolok", "usb_error", "USB dikenali", "-"],
  ["Baterai laptop saya cepat sekali habis", "baterai_cepat_habis", "Baterai dikenali", "-"],
  ["Laptop saya panas dan kipasnya bising", "overheat", "Overheating dikenali", "-"],
  ["Seseorang masuk ke akun Google saya tanpa izin", "akun_diretas", "Akun Google dikenali", "Frasa tanpa izin belum ada pada gerbang akun_diretas; fallback. Perilaku aman, tidak membantu"],
  ["Windows saya gagal update dengan kode 0x80070002", "windows_update", "Windows Update dikenali", "-"],
  ["Ruang penyimpanan C penuh terus", "storage_penuh", "Penyimpanan dikenali", "-"],
  ["Bluetooth headphone saya tidak mau konek ke PC", "bluetooth_error", "Bluetooth dikenali", "-"],
  ["Aplikasi Zoom crash terus di Windows", "aplikasi_windows", "Aplikasi dikenali", "-"],
  ["Komputer saya tidak mau booting, hanya muncul logo", "startup_error", "Boot dikenali", "-"],
  ["Bagaimana cara memeriksa virus di laptop saya?", "malware", "Malware dikenali", "-"],
  ["Orv AI dibuat menggunakan metode apa?", "orv_metode", "Metode dikenali", "-"],
  ["Apa Orv AI bisa memperbaiki laptop saya langsung?", "orv_batasan", "Batasan dikenali", "JAWABAN YAKIN SALAH: aturan fitur (Orv AI ... bisa) menang atas batasan; pertanyaan kemampuan memperbaiki seharusnya orv_batasan"],
  ["Bagaimana cara menggunakan Orv AI?", "orv_cara_pakai", "Cara pakai dikenali", "-"],
  ["Terima kasih banyak ya", "terima_kasih", "Penutup dikenali", "-"],
  ["Laptop saya lambat dan Bluetooth tidak bisa terhubung", "multi", "Dua topik dengan penghubung", "-"],
  ["Bagaimana cara membuat presentasi di PowerPoint?", "fallback", "Di luar cakupan; fallback", "-"],
  ["Siapa presiden Indonesia sekarang?", "fallback", "Di luar cakupan; fallback", "-"],
  ["Rekomendasi HP terbaik tahun ini", "fallback", "Di luar cakupan; fallback", "-"],
  ["Cara menambah pengikut Instagram", "fallback", "Di luar cakupan; fallback", "-"],
  ["Mouse laptop saya tidak bergerak", "fallback", "Perangkat input belum tercakup; fallback", "-"],
  ["Layar laptop saya hitam tetapi lampu menyala", "fallback", "Masalah layar belum tercakup; fallback", "JAWABAN YAKIN SALAH: kata laptop dan menyala memenuhi gerbang startup_error padahal topik layar hitam belum tercakup"],
];

const heldRecords = [];
function runHeldOut(title, note, set) {
  lines.push(`## ${title}`, "", `> ${note}`, "",
    "| No. | Input | Diharapkan | Aktual | Skor | Hasil | Analisis |", "|---:|---|---|---|---:|---|---|");
  let ok = 0, domain = 0, domainOk = 0, wrongConfident = 0;
  set.forEach((row, index) => {
    const x = api.classify(row[0], null);
    const got = actual(x), pass = got === row[1];
    const inDomain = row[1] !== "fallback";
    heldRecords.push({ set: title.slice(0, 1), input: row[0], exp: row[1], got, type: x.type });
    if (pass) ok++;
    if (inDomain) { domain++; if (pass) domainOk++; }
    if (!pass && x.type === "ok") wrongConfident++;
    lines.push(`| ${index + 1} | ${row[0]} | ${row[1]} | ${got} | ${(x.conf * 100).toFixed(1)}% | ${pass ? "Sesuai" : "Tidak sesuai"} | ${pass ? row[2] : row[3]} |`);
    console.log(`${pass ? "HELD-OK  " : "HELD-MISS"} [${title.slice(0, 1)}] ${row[0]} -> ${got}`);
  });
  lines.push("", `**Ringkasan:** ${ok} dari ${set.length} sesuai (${(ok / set.length * 100).toFixed(1)}%). Dalam cakupan: ${domainOk} dari ${domain} (${(domainOk / domain * 100).toFixed(1)}%). Jawaban yakin yang salah: ${wrongConfident}. Kegagalan lain berupa fallback atau klarifikasi, yaitu perilaku aman namun belum membantu.`, "");
  console.log(`\n${title.slice(0, 1)}: ${ok}/${set.length} sesuai (dalam cakupan ${domainOk}/${domain}); jawaban yakin salah: ${wrongConfident}\n`);
}
runHeldOut("H. Evaluasi generalisasi Set H (dipakai menemukan celah)",
  "Set H ditulis sebelum perbaikan. Hasil awal sebelum perbaikan: 16 dari 24 sesuai (dalam cakupan 12 dari 19), dengan 1 jawaban yakin salah (masalah pengisian daya dijawab dengan panduan baterai). Tabel di bawah adalah hasil setelah perbaikan, sehingga Set H tidak lagi murni sebagai uji independen.",
  heldOutA);
runHeldOut("I. Evaluasi generalisasi Set I (kalimat baru)",
  "Set I ditulis setelah perbaikan Set H dan dijalankan sekali sebelum perbaikan kedua. Hasil awal: 19 dari 24 sesuai (dalam cakupan 16 dari 20), dengan 2 jawaban yakin salah. Satu di antaranya (kata retak dikoreksi menjadi cetak) diperbaiki lewat syarat huruf pertama pada koreksi ejaan. Tabel di bawah adalah hasil setelah perbaikan itu, jadi Set I juga bukan uji independen lagi. Angka awal 19 dari 24 adalah perkiraan generalisasi yang lebih jujur.",
  heldOutB);

runHeldOut("K. Evaluasi generalisasi Set K (kalimat baru, tidak dipakai menyetel apa pun)",
  "Ditulis setelah perbaikan terakhir dan dijalankan pada kode final tanpa penyesuaian. Ini perkiraan generalisasi yang paling bersih pada paket ini, tetapi tetap ditulis manual oleh pengembang/asisten AI dan berukuran kecil.",
  heldOutK);

// Metrik per kelas pada seluruh set generalisasi (H, I, K).
{
  const labels = [...new Set(heldRecords.flatMap(r => [r.exp, r.got]))].sort();
  lines.push("## L. Metrik per kelas pada set generalisasi (H + I + K)", "",
    "> Kelas `fallback`, `ambigu`, dan `multi` diperlakukan sebagai label keputusan. Presisi = TP/(TP+FP), recall = TP/(TP+FN). Jumlah contoh per kelas kecil, sehingga angka ini indikatif, bukan akurasi populasi.", "",
    "| Kelas | Jumlah benar (TP) | Salah prediksi ke kelas ini (FP) | Terlewat (FN) | Presisi | Recall |", "|---|---:|---:|---:|---:|---:|");
  labels.forEach(l => {
    const tp = heldRecords.filter(r => r.exp === l && r.got === l).length;
    const fp = heldRecords.filter(r => r.exp !== l && r.got === l).length;
    const fn = heldRecords.filter(r => r.exp === l && r.got !== l).length;
    const pr = tp + fp ? (tp / (tp + fp) * 100).toFixed(0) + "%" : "-";
    const rc = tp + fn ? (tp / (tp + fn) * 100).toFixed(0) + "%" : "-";
    lines.push(`| ${l} | ${tp} | ${fp} | ${fn} | ${pr} | ${rc} |`);
  });
  const allOk = heldRecords.filter(r => r.exp === r.got).length;
  const confWrong = heldRecords.filter(r => r.exp !== r.got && r.type === "ok").length;
  lines.push("", `**Gabungan H + I + K:** ${allOk} dari ${heldRecords.length} sesuai (${(allOk / heldRecords.length * 100).toFixed(1)}%). Jawaban yakin yang salah: ${confWrong}. Set K saja: ${heldRecords.filter(r => r.set === "K" && r.exp === r.got).length} dari ${heldRecords.filter(r => r.set === "K").length}.`, "");
  console.log(`Gabungan H+I+K: ${allOk}/${heldRecords.length}; jawaban yakin salah: ${confWrong}`);

  // Analisis sensitivitas ambang TH dan RATIO.
  lines.push("## M. Analisis sensitivitas ambang (H + I + K)", "",
    "> Setiap sel menampilkan: sesuai/total ; jumlah jawaban yakin salah. Nilai bawaan TH=0,30 dan RATIO=0,80 dibandingkan dengan nilai sekitarnya. Set H dan I sudah dipakai untuk perbaikan, sehingga hasilnya cenderung optimistis.", "",
    "| TH \\ RATIO | 0,70 | 0,80 | 0,90 |", "|---|---|---|---|");
  const sets = [heldOutA, heldOutB, heldOutK].flat();
  [0.20, 0.25, 0.30, 0.35, 0.40].forEach(th => {
    const cells = [0.70, 0.80, 0.90].map(ra => {
      api.setParams(th, ra);
      let good = 0, bad = 0;
      sets.forEach(row => { const x = api.classify(row[0], null); const g = actual(x); if (g === row[1]) good++; else if (x.type === "ok") bad++; });
      return `${good}/${sets.length} ; ${bad}`;
    });
    lines.push(`| ${th.toFixed(2).replace(".", ",")} | ${cells.join(" | ")} |`);
  });
  api.setParams(0.30, 0.80);
  lines.push("");

  // Seberapa dekat skenario regresi A-D dengan contoh latih (risiko kebocoran data uji).
  const trainKeys = new Set();
  api.KB.forEach(k => k.ex.forEach(e => trainKeys.add([...new Set(api.prep(e))].sort().join(" "))));
  const adRows = cases.filter(c => c[1] !== null);
  const same = adRows.filter(c => trainKeys.has([...new Set(api.prep(c[0]))].sort().join(" "))).length;
  lines.push("## N. Keterbatasan uji regresi", "",
    `Dari ${adRows.length} input kelompok A sampai D, ${same} (${(same / adRows.length * 100).toFixed(0)}%) memiliki token yang identik dengan salah satu contoh latih. Uji regresi menjaga perilaku yang sudah ditetapkan dan tidak boleh dibaca sebagai akurasi. Dari ${total} skenario regresi, ${styleCases.length} adalah uji fungsi gaya bahasa, bukan pengenalan intent.`, "");
  console.log(`Regresi A-D identik dengan contoh latih: ${same}/${adRows.length}`);
}

lines.push(`**Ringkasan uji regresi (kelompok A sampai G dan J):** ${passed} dari ${total} skenario lulus (${(passed / total * 100).toFixed(1)}%). Kelompok H, I, dan K adalah evaluasi generalisasi yang dilaporkan terpisah dan tidak dihitung pada angka ini.`, "");
lines.push(`**Intent/topik bawaan:** ${builtinTopics.length} (di luar sapaan dan terima kasih). Jumlah keseluruhan: ${api.KB.length}.`, "");
lines.push("**Interpretasi:** Pengujian mencakup bahasa formal/informal, typo, ambiguitas, konteks percakapan, pertanyaan tentang Orv AI, fallback, multi-topik, dan pencarian passage. Pengujian melalui browser serta pembacaan file PDF/DOCX nyata tetap perlu dilakukan terpisah.", "");
fs.writeFileSync(path.join(__dirname, "hasil-pengujian.md"), lines.join("\n"));
console.log(`\nRingkasan: ${passed}/${total} skenario lulus. Tabel: tests/hasil-pengujian.md`);
if (passed !== total) process.exitCode = 1;
