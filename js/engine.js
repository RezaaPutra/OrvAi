/*
 * Mesin NLP Orv AI.
 * Pengenalan intent: normalisasi -> koreksi ejaan -> stopword/stemming -> TF-IDF -> cosine.
 * Pencarian dokumen: ekstraksi passage -> TF-IDF passage -> cosine + pemeriksaan cakupan.
 * Tidak menggunakan API AI eksternal.
 */

let TH = 0.30;
let RATIO = 0.80;
const DOC_TH = 0.16;

const SLANG = {
  kpn: "kapan", gmn: "bagaimana", bgmn: "bagaimana", gimana: "bagaimana",
  brp: "berapa", yg: "yang", utk: "untuk", tdk: "tidak", gak: "tidak",
  ga: "tidak", nggak: "tidak", enggak: "tidak", engga: "tidak", gk: "tidak",
  kagak: "tidak", kagaklah: "tidak", ndak: "tidak", gakbisa: "tidak",
  dmn: "dimana", sy: "saya", gue: "saya", gua: "saya", gw: "saya", ane: "saya",
  lu: "kamu", lo: "kamu", ente: "kamu", kalian: "kamu",
  pw: "password", hp: "ponsel", hape: "ponsel", ponsel: "ponsel", pc: "komputer", komp: "komputer",
  lemot: "lambat", lelet: "lambat", ngelag: "lambat", ngehang: "hang", ngefreeze: "freeze",
  eror: "error", erorr: "error", apdet: "update", diupdate: "update",
  ngecas: "cas", dicas: "cas", batre: "baterai", batere: "baterai", batrai: "baterai",
  cepet: "cepat", cepetan: "cepat", drop: "habis", ngadat: "error",
  nyambung: "terhubung", nyambungin: "menghubungkan", konek: "terhubung", connect: "terhubung",
  nyala: "menyala", nyalain: "menyalakan", mati: "mati", kagak: "tidak",
  nggakbisa: "tidak", gaada: "tidak ada", gajalan: "tidak jalan",
  ngeblank: "blank", ngecrash: "crash", ngeprint: "mencetak", kebaca: "terbaca",
  gakmau: "tidak mau", gamau: "tidak mau", kaga: "tidak", internetan: "internet", internetnya: "internet"
};

const STOP = new Set((
  "yang di ke dari dan atau itu ini saya aku anda kamu apa adalah dengan untuk pada ada bisa boleh mau ingin " +
  "dong sih nih ya tolong mohon kah dimana siapa saja agar ketika saat bagaimana mengapa kenapa apakah " +
  "sama terhubung terkoneksi menyambung tersambung sambung sudah tetapi tetap sedang masalah bermasalah " +
  "rusak error gangguan kendala problem issue nya tersebut punya milik secara supaya cara mengatasi atasi " +
  "kemudian silakan coba dapat akan sangat lebih sekali terlalu banget parah terus mulu aja sih nih deh " +
  "kok sih dong yah ya anu tuh itu tadi pada dari ke di untuk dengan terhadap melalui tentang mengenai " +
  "setiap beberapa banyak sedikit yakni yaitu sebagai saat kalau kalo jika maka karena sebab agar supaya " +
  "yang mana siapa kapan mengapa bagaimana berapa adalah ialah merupakan sedang lagi masih hanya juga " +
  "saja sendiri kembali baru lama kali pernah sering biasanya mungkin sepertinya kayak seperti macam jenis"
).split(/\s+/));

const PHR = [
  ["wi fi", "wifi"], ["wi-fi", "wifi"], ["jaringan nirkabel", "wifi"],
  ["wifi tidak tersambung", "wifi gagal koneksi"], ["wifi tidak terhubung", "wifi gagal koneksi"],
  ["wifi tidak ada internet", "wifi tanpa internet"],
  ["headset nirkabel", "bluetooth"], ["headphone nirkabel", "bluetooth"],
  ["telepon genggam", "ponsel"], ["hand phone", "ponsel"], ["handphone", "ponsel"],
  ["komputer pribadi", "komputer"], ["ruang disk", "penyimpanan"], ["ruang penyimpanan", "penyimpanan"],
  ["ruang hard disk", "penyimpanan"], ["hard drive", "drive"], ["hard disk", "disk"],
  ["blue screen of death", "bluescreen"], ["blue screen", "bluescreen"], ["layar biru", "bluescreen"], ["bsod", "bluescreen"], ["pembaruan sistem", "windows update"], ["update sistem", "windows update"], ["update windows", "windows update"],
  ["kata sandi", "password"], ["sandi akun", "password"],
  ["kode sekali pakai", "otp"], ["one time password", "otp"], ["kode verifikasi", "otp"],
  ["akun dibajak", "akun diretas"], ["akun diambil alih", "akun diretas"],
  ["surat elektronik", "email"], ["pesan elektronik", "email"], ["perangkat lunak", "software"],
  ["aplikasi tidak merespons", "aplikasi freeze"], ["tidak ada suara", "audio"], ["suara tidak keluar", "audio"], ["tidak bersuara", "audio"], ["headset tersambung tapi suara tidak ada", "audio"],
  ["tidak bisa terhubung", "gagal koneksi"], ["tidak dapat terhubung", "gagal koneksi"]
  , ["wifi gue", "wifi"], ["wifi gw", "wifi"], ["wi fi", "wifi"],
  ["tidak bisa internetan", "internet gagal koneksi"], ["gak bisa internetan", "internet gagal koneksi"],
  ["tidak mau nyala", "gagal menyala"], ["tidak bisa menyala", "gagal menyala"],
  ["tidak mau hidup", "gagal menyala"], ["tidak bisa hidup", "gagal menyala"],
  ["baterai cepat drop", "baterai cepat habis"], ["batere cepat drop", "baterai cepat habis"],
  ["layar biru", "bluescreen"], ["komputer ngehang", "komputer hang"],
  ["laptop ngehang", "laptop hang"], ["aplikasi ngeblank", "aplikasi blank"],
  ["wifi mati", "wifi gagal koneksi"], ["internet mati", "internet gagal koneksi"],
  ["ga bisa internetan", "internet gagal koneksi"], ["gak bisa internetan", "internet gagal koneksi"]
];

function tok(text) {
  let value = String(text || "").toLowerCase().normalize("NFKC")
    .replace(/[^a-z0-9.\s_-]/g, " ").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  PHR.forEach(([from, to]) => { value = value.split(from).join(to); });
  return value.split(" ").filter(Boolean).map(word => SLANG[word] || word);
}

function stem(word) {
  // Negasi dan kata status harus dipertahankan agar makna pertanyaan tidak berubah.
  if (["tidak", "bukan", "tanpa", "belum", "jangan", "mati", "gagal"].includes(word)) return word;
  if (word.length < 5 || /\d/.test(word)) return word;
  let value = word.replace(/(nya|kan|kah|an|i)$/i, "");
  value = value.replace(/^(meng|meny|peng|peny|men|mem|pen|pem|me|ber|ter|di|per|pe)/i, "");
  return value.length >= 3 ? value : word;
}

function prep(text) {
  return tok(text).filter(word => !STOP.has(word)).map(stem).filter(word => word && !STOP.has(word));
}

let docs = [];
let df = Object.create(null);
let RAWV = new Set();
let DOCUMENTS = [];
let CH = [];
let dfp = Object.create(null);

const idf = word => Math.log((docs.length + 1) / ((df[word] || 0) + 1)) + 1;

function makeVector(tokens, getIdf) {
  const frequencies = Object.create(null);
  tokens.forEach(word => { frequencies[word] = (frequencies[word] || 0) + 1; });
  let norm = 0;
  Object.keys(frequencies).forEach(word => {
    const tf = 1 + Math.log(frequencies[word]);
    frequencies[word] = tf * getIdf(word);
    norm += frequencies[word] * frequencies[word];
  });
  norm = Math.sqrt(norm) || 1;
  Object.keys(frequencies).forEach(word => { frequencies[word] /= norm; });
  return frequencies;
}

function cosine(a, b) {
  let score = 0;
  Object.keys(a).forEach(word => { if (b[word]) score += a[word] * b[word]; });
  return Math.max(0, Math.min(1, score));
}

function train() {
  docs = [];
  df = Object.create(null);
  RAWV = new Set();

  KB.forEach(item => {
    (item.ex || []).forEach(example => {
      const tokens = prep(example);
      docs.push({ id: item.id, t: tokens });
      tok(example).filter(word => !STOP.has(word)).forEach(word => RAWV.add(word));
    });
  });

  docs.forEach(doc => new Set(doc.t).forEach(word => { df[word] = (df[word] || 0) + 1; }));
  docs.forEach(doc => { doc.v = makeVector(doc.t, idf); });
  trainDocuments();
}

function trainDocuments() {
  CH = [];
  dfp = Object.create(null);
  DOCUMENTS.forEach((document, documentIndex) => {
    (document.chunks || []).forEach((chunk, chunkIndex) => {
      const tokens = prep(chunk.t);
      const item = { d: documentIndex, i: chunkIndex, p: chunk.p || 0, t: chunk.t, tokens, set: new Set(tokens) };
      CH.push(item);
      tok(chunk.t).filter(word => !STOP.has(word)).forEach(word => RAWV.add(word));
    });
  });
  CH.forEach(chunk => chunk.set.forEach(word => { dfp[word] = (dfp[word] || 0) + 1; }));
  const documentIdf = word => Math.log((CH.length + 1) / ((dfp[word] || 0) + 1)) + 1;
  CH.forEach(chunk => { chunk.v = makeVector(chunk.tokens, documentIdf); });
}

function retrieve(tokens) {
  if (!CH.length) return null;
  const query = [...new Set(tokens)];
  if (!query.length) return null;
  const documentIdf = word => Math.log((CH.length + 1) / ((dfp[word] || 0) + 1)) + 1;
  const queryVector = makeVector(query, documentIdf);
  const totalWeight = query.reduce((sum, word) => sum + documentIdf(word), 0) || 1;

  const scored = CH.map(chunk => {
    const matched = query.filter(word => chunk.set.has(word));
    const matchedWeight = matched.reduce((sum, word) => sum + documentIdf(word), 0);
    return {
      c: chunk,
      m: matched,
      score: cosine(queryVector, chunk.v),
      coverage: matchedWeight / totalWeight
    };
  }).filter(row => row.m.length > 0).sort((a, b) => b.score - a.score);

  const best = scored[0];
  if (!best) return null;
  const enoughEvidence = best.m.length >= 2 && best.coverage >= 0.45;
  const shortSpecificQuery = query.length <= 2 && best.m.length === 1 &&
    (dfp[best.m[0]] || CH.length) / CH.length <= 0.20 && best.score >= DOC_TH;
  if (best.score < DOC_TH || (!enoughEvidence && !shortSpecificQuery)) return null;

  return { best, top: scored.slice(0, 3), score: best.score, coverage: best.coverage };
}

function chunkDoc(text) {
  const output = [];
  let current = "";
  String(text || "").split(/\n+/).map(line => line.replace(/\s+/g, " ").trim()).filter(Boolean).forEach(line => {
    if (line.length > 550) {
      if (current) { output.push(current); current = ""; }
      chunkText(line).forEach(part => output.push(part));
      return;
    }
    // Judul bagian (mis. "3. PEMULIHAN FILE" atau baris huruf kapital) memulai passage baru agar satu passage = satu topik.
    const isHeading = /^\d{1,2}\.\s+\S/.test(line) || (/^[A-Z0-9 .,&\/()-]{6,60}$/.test(line) && /[A-Z]{3}/.test(line));
    if (current && (isHeading || (current + " " + line).length > 550)) { output.push(current); current = ""; }
    current = current ? current + " " + line : line;
  });
  if (current) output.push(current);
  return output.filter(part => part.length >= 25);
}

function chunkText(text) {
  const sentences = String(text || "").match(/[^.!?]+[.!?]*\s*/g) || [String(text || "")];
  const output = [];
  let current = "";
  sentences.forEach(sentence => {
    sentence = sentence.trim();
    if (!sentence) return;
    if (current && (current + " " + sentence).length > 550) { output.push(current); current = ""; }
    current = current ? current + " " + sentence : sentence;
    while (current.length > 900) {
      const cut = current.lastIndexOf(" ", 700);
      const point = cut > 0 ? cut : 700;
      output.push(current.slice(0, point));
      current = current.slice(point).trim();
    }
  });
  if (current) output.push(current);
  return output.filter(part => part.length >= 25);
}

train();

/* Ekstraksi entitas yang relevan dengan troubleshooting perangkat digital. */
const DEVICE = "laptop|komputer|ponsel|hp|tablet|printer|monitor|router|modem|headset|speaker|mouse|keyboard|flashdisk|usb|webcam|kamera|hard.?disk.?eksternal";
const PLATFORM = "windows|android|ios|iphone|ipad|macos|mac|chrome|google chrome";
const COMPONENT = "cpu|ram|memori|memory|ssd|hdd|disk|drive|wifi|bluetooth|baterai|battery|mikrofon|speaker|audio|printer|kamera|webcam|usb|flashdisk|layar|gpu";

function ents(text) {
  const value = String(text || "").toLowerCase();
  const output = [];
  const collect = (label, regex) => {
    const found = value.match(regex);
    if (found && found.length) output.push([label, [...new Set(found.map(item => item.toUpperCase()))]]);
  };
  collect("Perangkat", new RegExp("\\b(?:" + DEVICE + ")\\b", "g"));
  collect("Platform", new RegExp("\\b(?:" + PLATFORM + ")\\b", "g"));
  collect("Komponen", new RegExp("\\b(?:" + COMPONENT + ")\\b", "g"));
  collect("Kode kesalahan", /\b(?:0x[0-9a-f]{4,}|err_[a-z0-9_]+|error\s*\d+)\b/gi);
  collect("Versi", /\b(?:windows\s*)?(?:10|11|12|\d{1,2}\.\d+(?:\.\d+)?)\b/g);
  return output;
}

// Masalah pengisian daya (charger/tidak mengisi) belum punya topik sendiri.
// Pola ini mencegah kata "daya" atau "baterai" memicu panduan penghematan baterai yang tidak relevan.
const CHARGING_PROBLEM = /\b(?:tidak|gak|ga|nggak|enggak|belum|gagal|susah)\s+(?:mau\s+|bisa\s+)?(?:mengisi|isi|ngecas|nge-?charge|charging|terisi|dicas|di-?charge)|\b(?:charger|cas|casan)\b.*\b(?:tidak|rusak|mati|gak|ga)\b|\b(?:tidak|gak|ga)\s+(?:ada\s+)?(?:pengisian|charging)\b/i;
// Intent FAQ hanya boleh dipertimbangkan bila pertanyaan menyebut Orv AI/chatbot/asisten/aplikasi ini atau menyapa 'kamu'.
const ORV_GATE = /\b(?:orv|chatbot|asisten|bot|aplikasi|sistem|kamu)\b/i;
const REQUIRED_TERMS = {
  koneksi_umum: /^(?!.*\b(windows|android|iphone|ios|macos|mac|laptop|komputer|pc|ponsel|hp|tablet)\b)(?=.*\b(wifi|internet|online|jaringan|koneksi)\b)/i,
  ponsel_lambat: /(?=.*\b(android|ponsel|hp|handphone)\b)(?=.*\b(lambat|lemot|lelet|lag|hang|freeze|macet)\b)/i,
  diagnosis_umum: /(?=.*\b(laptop|komputer|pc|ponsel|hp|perangkat|gadget|tablet)\b)(?=.*\b(bermasalah|masalah|error|kenapa|kendala|tidak normal|ngadat)\b)/i,
  orv_fitur: ORV_GATE,
  orv_tentang: ORV_GATE,
  orv_cara_pakai: ORV_GATE,
  orv_metode: ORV_GATE,
  orv_sumber: ORV_GATE,
  orv_batasan: ORV_GATE,
  pc_lambat: /(?=.*\b(laptop|komputer|pc)\b)(?=.*\b(lambat|lemot|lelet|performa|startup|ngelag|lag|hang|freeze|macet|stuck|(?:me)?respons)\b)/i,
  wifi_windows: /wifi|wi\s*fi|wireless|jaringan nirkabel|router/i,
  internet_android: /(?=.*\b(android|ponsel|hp|handphone)\b)(?=.*(internet|online|data seluler|sinyal|wifi|jaringan|koneksi|akses))/i,
  storage_penuh: /\b(storage|penyimpanan|drive|disk|ssd|hdd)\b|ruang penuh|low disk space/i,
  aplikasi_windows: /\b(aplikasi|program|software|app)\b/i,
  browser_error: /\b(chrome|browser|website|situs|peramban)\b|halaman web/i,
  printer_error: /\b(printer|cetak|mencetak|printing)\b/i,
  file_hilang: /(?=.*\b(file|berkas|dokumen|folder|recycle bin|file explorer)\b)(?=.*\b(terhapus|hilang|kehilangan|dihapus|delete|recovery|pulihkan|restore)\b)/i,
  windows_update: /windows update|\b(update|pembaruan)\b/i,
  audio_error: /\b(audio|suara|speaker|mikrofon|microphone|headset|earphone)\b/i,
  bluetooth_error: /\b(bluetooth|pairing)\b|perangkat nirkabel/i,
  startup_error: /(?=.*\b(laptop|komputer|pc|windows|startup|boot|booting)\b)(?=.*\b(startup|boot|booting|nyala|menyala|hidup|start|gagal menyala|mati|mendadak)\b)/i,
  stop_code: /blue\s*screen|bluescreen|bsod|stop\s*code|kode berhenti|page[ _-]?fault|nonpaged|memory[ _-]?management/i,
  camera_error: /\b(kamera|camera|webcam)\b|0xa00f4244/i,
  usb_error: /\b(usb|flashdisk|flash\s*drive|pendrive|pen\s*drive)\b|hard\s*disk\s*eksternal/i,
  malware: /\b(virus|malware|defender|ransomware)\b|ancaman berbahaya|scan virus/i,
  phishing: new RegExp(
    "phishing|\\botp\\b|tautan mencurigakan|link mencurigakan|pesan palsu|\\b(?:hadiah|undian|penipuan)\\b|" +
    "\\b(?:sms|email|surel|pesan|whatsapp|wa)\\b.{0,50}\\b(?:tautan|link|klik)\\b|" +
    "(?=.*\\b(?:password|kata sandi)\\b)(?=.*\\b(?:minta|meminta|diminta|mencurigakan|palsu|dicuri|curi|bocor|phishing|email|sms|surel|pesan)\\b)", "i"),
  overheat: /\b(panas|overheat|suhu|kipas|thermal)\b/i,
  baterai_cepat_habis: /\b(baterai|battery|daya|penghemat energi)\b|cepat habis|boros daya|drop/i,
  akun_diretas: /(?=.*\b(google|gmail)\b)(?=.*(diretas|dibajak|diambil alih|dibobol|kompromi|compromised|perangkat (yang )?tidak dikenal|login mencurigakan|aktivitas mencurigakan|dipakai orang lain))/i
};

const FOLLOWUP = /\b(itu|tadi|tersebut|lanjut|lanjutan|selanjutnya|detail|lengkap|jelaskan|contoh|contohnya|lagi|maksudnya|langkah berikutnya|udah|sudah|belum|tetap|tetep|masih|dicoba|berhasil|gagal|sama|error|mentok|begitu)\b|masih\s+sama|udah\s+dicoba|sudah\s+dicoba|belum\s+berhasil|terus\s+gimana|apa\s+lagi/i;
/*
 * Aturan pengarah untuk pertanyaan tentang Orv AI sendiri.
 * Perbaikan: setiap aturan kini mewajibkan subjek Orv AI/chatbot/asisten/aplikasi ini, atau frasa identitas
 * yang khas. Sebelumnya ekor aturan bersifat opsional sehingga pertanyaan umum seperti
 * "cara kerja printer" atau "cara menggunakan Excel" dipaksa menjadi FAQ Orv AI.
 */
const ORV_SUBJ = "(?:orv(?:\\s*ai)?|chatbot|asisten|bot\\s+ini|aplikasi\\s+ini|sistem\\s+ini)";
const ORV_NAMED = new RegExp("\\b" + ORV_SUBJ + "\\b", "i");
const ORV_META = [
  ["orv_batasan", new RegExp(
    "(?:batasan|kekurangan|kelemahan|keterbatasan|tidak bisa apa|belum bisa|bisa memperbaiki|bisa memeriksa).{0,45}\\b" + ORV_SUBJ + "\\b|" +
    "\\b" + ORV_SUBJ + "\\b.{0,45}(?:batasan|kekurangan|kelemahan|keterbatasan|tidak bisa|belum bisa)", "i")],
  ["orv_metode", new RegExp(
    "(?:cara kerja|metode|algoritma|tf\\s*[- ]?idf|cosine similarity|proses nlp|pengenalan intent).{0,50}\\b" + ORV_SUBJ + "\\b|" +
    "\\b" + ORV_SUBJ + "\\b.{0,50}(?:tf\\s*[- ]?idf|cosine similarity|algoritma|metode|cara kerja|mengenali|memahami|menentukan|memakai chatgpt|menggunakan chatgpt|memakai api)", "i")],
  ["orv_sumber", new RegExp(
    "(?:sumber|referensi|knowledge base|basis pengetahuan|data pengetahuan).{0,45}\\b" + ORV_SUBJ + "\\b|" +
    "\\b" + ORV_SUBJ + "\\b.{0,45}(?:sumber|referensi|data|knowledge)|dari mana (?:sumber )?jawaban", "i")],
  ["orv_cara_pakai", new RegExp(
    "(?:cara|bagaimana|gimana).{0,35}(?:pakai|menggunakan|gunakan|unggah|mengunggah).{0,35}\\b" + ORV_SUBJ + "\\b|" +
    "\\b" + ORV_SUBJ + "\\b.{0,35}(?:cara pakai|cara menggunakan|dipakai)|" +
    "(?:cara|bagaimana|gimana).{0,15}(?:mengunggah|unggah|upload).{0,15}dokumen", "i")],
  ["orv_tentang", /(?:apa itu|jelaskan tentang|siapa).{0,30}(?:orv|chatbot|asisten)|(?:kamu siapa|siapa kamu|ini chatbot apa|orv ai itu apa)/i],
  ["orv_fitur", new RegExp(
    "(?:\\b" + ORV_SUBJ + "\\b|\\bkamu\\b|di sini|disini).{0,55}(?:bisa|bantu|fitur|kemampuan|lakukan|kerjakan|ditanyakan)|" +
    "(?:bisa apa aja|bisa apa saja|fitur apa saja|apa yang bisa ditanyakan|apa saja yang bisa saya tanyakan|apa.{0,25}(?:bisa|dapat).{0,25}(?:bantu|tanyakan|ditanyakan|kerjakan)|(?:bantu|bisa).{0,25}(?:apa aja|apa saja))", "i")]
];
// Isyarat bahwa pengguna menanyakan isi dokumen yang diunggah ("pada panduan", "menurut dokumen", ...).
const DOC_CUE = /\b(?:pada|di dalam|dalam|menurut|berdasarkan|dari|di)\s+(?:dokumen|panduan|berkas)\b|\b(?:dokumen|panduan|berkas|file)\s+(?:ini|itu|tersebut|yang\s+(?:saya\s+)?(?:unggah|upload)|tentang|mengenai|soal|menyebut|mengatakan|berisi)\b|\b(?:dikatakan|disebutkan|tertulis|dijelaskan)\s+(?:di\s+|dalam\s+|oleh\s+)?(?:dokumen|panduan|berkas)\b/i;
const CONJ = /\b(dan|serta|sama|juga|plus)\b/i;

/*
 * Adaptasi gaya bahasa.
 * - Default: formal dan netral.
 * - Tanpa preferensi eksplisit: gaya pertanyaan pengguna dicerminkan.
 * - Instruksi gaya bahasa berlaku untuk seluruh percakapan saat ini sampai diubah.
 * Ini adalah adaptasi berbasis aturan/template, bukan generasi bahasa bebas.
 */
const INFORMAL_MARKERS = new Set([
  "gue", "gua", "gw", "lu", "lo", "aku", "kamu", "ane", "ente", "gak", "ga", "gk",
  "nggak", "enggak", "kagak", "kaga", "nih", "sih", "dong", "banget",
  "aja", "gimana", "udah", "belom", "batre", "cepet", "lemot", "pake", "bgt", "kalo", "kayak", "gitu",
  "ngehang", "ngeblank", "nyambung", "kebaca", "ngadat", "kok"
]);

function detectTone(text) {
  const words = String(text || "").toLowerCase().match(/[a-z0-9]+/g) || [];
  return words.some(word => INFORMAL_MARKERS.has(word)) ? "informal" : "formal";
}

function resolveTone(text, preference) {
  if (preference === "formal" || preference === "informal") return preference;
  return detectTone(text);
}

function parseToneDirective(text) {
  const original = String(text || "");
  const pattern = /(?:mulai\s+sekarang\s+)?(?:tolong\s+)?(?:saya\s+(?:ingin|mau)\s+)?(?:gunakan|menggunakan|pakai|pake|jawab(?:lah)?|balas(?:lah)?|berbicaralah|berkomunikasilah|ngomong)\s+(?:(?:dengan|secara|pakai|pake|menggunakan|dalam)\s+)?(?:(?:gaya\s+)?bahasa\s+|gaya\s+)?(?:yang\s+)?(santai|informal|nonformal|kasual|sehari[- ]hari|gaul|formal|baku)(?:\s+(?:saja|aja))?(?:\s+(?:ya|dong))?[,:.!]?/ig;
  let tone = null;
  let cleaned = original;
  let matched = false;
  cleaned = cleaned.replace(pattern, (match, style) => {
    matched = true;
    const word = String(style || "").toLowerCase();
    tone = ["santai", "informal", "nonformal", "kasual", "sehari-hari", "gaul"].includes(word)
      ? "informal" : "formal";
    return " ";
  });
  cleaned = cleaned.replace(/^\s*(?:ya|dong|tolong)?\s*[,.:;-]?\s*/i, "")
    .replace(/\s*(?:ya|dong)\s*$/i, "")
    .replace(/\s+/g, " ").trim();
  return {
    explicit: matched,
    tone,
    text: cleaned,
    onlyDirective: matched && !cleaned
  };
}

function adaptTone(text, tone) {
  let value = String(text == null ? "" : text);
  const apply = (pattern, replacement, alwaysCapitalized = false) => {
    value = value.replace(pattern, (match, offset, whole) => {
      const prefix = whole.slice(0, offset);
      const sentenceStart = offset === 0 || /(?:^|[.!?]\s*|\n\s*|\*\*)\s*$/.test(prefix);
      if (alwaysCapitalized) return replacement;
      return sentenceStart
        ? replacement.charAt(0).toUpperCase() + replacement.slice(1)
        : replacement;
    });
  };
  if (tone === "informal") {
    [
      [/\bAnda dapat\b/gi, "kamu bisa"],
      [/\bAnda bisa\b/gi, "kamu bisa"],
      [/\bAnda\b/gi, "kamu"],
      [/\bApabila\b/gi, "kalau"],
      [/\bJika\b/gi, "kalau"],
      [/\bSilakan\b/gi, "coba"],
      [/\bPastikan\b/gi, "cek dulu"],
      [/\bPeriksa\b/gi, "cek"],
      [/\bPemeriksaan awal:?/gi, "coba cek beberapa hal ini:"],
      [/\bMulai ulang\b/gi, "restart"],
      [/\bBila\b/gi, "kalau"],
      [/\bserta\b/gi, "dan"],
      [/\bdiperlukan\b/gi, "perlu"],
      [/\bdapat\b/gi, "bisa"],
      [/\btidak\b/gi, "nggak"],
      [/\bdigunakan\b/gi, "dipakai"],
      [/\bmenggunakan\b/gi, "memakai"],
      [/\btersebut\b/gi, "itu"],
      [/\bkamu kenali dan nggak diperlukan\b/gi, "kamu kenali dan memang nggak perlu"]
    ].forEach(([pattern, replacement]) => apply(pattern, replacement));
    return value;
  }
  if (tone === "formal") {
    [
      [/\bkamu\b/gi, "Anda", true],
      [/\bgue\b|\bgua\b|\bgw\b/gi, "saya"],
      [/\blu\b|\blo\b/gi, "Anda", true],
      [/\bnggak\b|\bgak\b|\bga\b|\bgk\b|\bkaga\b|\bkagak\b/gi, "tidak"],
      [/\bgimana\b/gi, "bagaimana"],
      [/\budah\b/gi, "sudah"],
      [/\baja\b/gi, "saja"],
      [/\bbanget\b/gi, "sekali"],
      [/\bnih\b/gi, "ini"],
      [/\bsih\b/gi, ""],
      [/\bdong\b/gi, ""]
    ].forEach(([pattern, replacement, alwaysCapitalized]) => apply(pattern, replacement, alwaysCapitalized));
    value = value.replace(/\s+([,.!?;:])/g, "$1").replace(/ {2,}/g, " ");
  }
  return value;
}

function levenshtein(a, b) {
  const previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = previous[0];
    previous[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = previous[j];
      previous[j] = Math.min(previous[j] + 1, previous[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = old;
    }
  }
  return previous[b.length];
}

function fixWord(word) {
  if (word.length < 4 || /\d/.test(word) || RAWV.has(word) || STOP.has(word)) return word;
  const maxDistance = word.length >= 7 ? 2 : 1;
  let bestWord = word;
  let bestDistance = maxDistance + 1;
  RAWV.forEach(candidate => {
    if (Math.abs(candidate.length - word.length) > maxDistance) return;
    // Salah ketik jarang mengubah huruf pertama. Syarat ini mencegah kata benar yang tidak ada di kosakata
    // (misalnya "retak") dikoreksi menjadi kata lain ("cetak").
    if (candidate[0] !== word[0]) return;
    const distance = levenshtein(word, candidate);
    if (distance < bestDistance) { bestDistance = distance; bestWord = candidate; }
  });
  return bestDistance <= maxDistance ? bestWord : word;
}

function detectOrvMeta(text) {
  const value = String(text || "").toLowerCase();
  // Pertanyaan yang memuat perangkat/platform/komponen tetapi tidak menyebut Orv AI adalah pertanyaan teknis.
  const technical = new RegExp("\\b(?:" + DEVICE + "|" + PLATFORM + "|" + COMPONENT + "|excel|word|windows update|printer)\\b", "i");
  if (!ORV_NAMED.test(value) && technical.test(value) && !/kamu siapa|siapa kamu/.test(value)) return null;
  for (const [id, pattern] of ORV_META) if (pattern.test(value)) return id;
  return null;
}

function detectGenericIntent(text) {
  const value = tok(text).join(" ");
  const hasPlatform = /\b(windows|android|iphone|ios|macos|mac|laptop|komputer|pc|ponsel|hp|tablet)\b/i.test(value);
  const hasConjunction = /\b(dan|serta|sama|juga|plus)\b/i.test(value);
  if (/\b(wifi|internet|online|jaringan|koneksi)\b/i.test(value) && !hasPlatform && !hasConjunction) return "koneksi_umum";
  const hasDevice = /\b(laptop|komputer|pc|ponsel|hp|perangkat|gadget|tablet)\b/i.test(value);
  const vagueProblem = /\b(bermasalah|masalah|error|kenapa|kendala|tidak normal|ngadat)\b|tidak bisa (?:digunakan|dipakai|berfungsi)/i.test(value);
  const hasSpecificSymptom = /\b(wifi|internet|online|jaringan|koneksi|lambat|lemot|lelet|lag|hang|freeze|panas|overheat|baterai|battery|printer|kamera|camera|webcam|bluetooth|audio|suara|speaker|mikrofon|microphone|usb|flashdisk|browser|chrome|file|boot|booting|startup|menyala|nyala|mati|update|virus|malware|phishing)\b/i.test(value);
  if (hasDevice && vagueProblem && !hasSpecificSymptom) return "diagnosis_umum";
  return null;
}

function classify(text, context) {
  const corrections = [];
  // Samakan preprocessing pertanyaan dengan preprocessing contoh latih.
  // Stopword dibuang kembali setelah stemming agar kata seperti "mengatasi"
  // tidak berubah menjadi token semu yang mengganggu skor kemiripan.
  const normalized = tok(text).filter(word => !STOP.has(word)).map(word => {
    const fixed = fixWord(word);
    if (fixed !== word) corrections.push([word, fixed]);
    return fixed;
  });
  const tokens = normalized.map(stem).filter(word => word && !STOP.has(word));
  const raw = tokens.slice();
  const queryVector = makeVector(tokens, idf);
  const topScore = Object.create(null);

  docs.forEach(doc => {
    const score = cosine(queryVector, doc.v);
    if (score > (topScore[doc.id] || 0)) topScore[doc.id] = score;
  });

  // Kata khas topik menjadi gerbang agar kata generik tidak mengambil alih intent.
  const domainText = normalized.join(" ");
  const metaIntent = detectOrvMeta(text);
  const genericIntent = metaIntent ? null : detectGenericIntent(text);
  const forcedIntent = metaIntent || genericIntent;
  const ranked = KB.map(item => {
    const required = REQUIRED_TERMS[item.id];
    let domainMatch = !required || required.test(domainText) || (forcedIntent === item.id);
    if (item.id === "baterai_cepat_habis" && forcedIntent !== item.id && CHARGING_PROBLEM.test(String(text).toLowerCase())) domainMatch = false;
    return { id: item.id, s: domainMatch ? (topScore[item.id] || 0) : 0 };
  }).sort((a, b) => {
    // Aturan khusus menentukan intent, tetapi tidak memalsukan skor Cosine.
    if (forcedIntent && a.id === forcedIntent) return -1;
    if (forcedIntent && b.id === forcedIntent) return 1;
    return b.s - a.s;
  });
  const first = ranked[0] || { id: null, s: 0 };
  const second = ranked[1] || { id: null, s: 0 };
  let type = "ok";
  let intent = first.id;
  let specialOptions = null;

  const singleAllowed = new Set(["halo", "hai", "hello", "assalamualaikum", "makasih", "thanks"]);
  if (forcedIntent) {
    type = "ok";
    intent = forcedIntent;
  } else if (!tokens.length || first.s < TH) type = "fallback";
  else if (tokens.length === 1 && !singleAllowed.has(tokens[0])) {
    const owners = new Set(docs.filter(doc => doc.t.includes(tokens[0])).map(doc => doc.id));
    if (owners.size !== 1 || first.s < 0.42) type = "fallback";
  }
  if (!forcedIntent && type !== "fallback" && second.s >= TH) {
    if (CONJ.test(String(text)) && second.s / Math.max(first.s, 0.0001) >= 0.45) type = "multi";
    else if (second.s / Math.max(first.s, 0.0001) >= RATIO) type = "ambigu";
  }

  // Kata penunjuk dokumen ("dokumen", "panduan", "dikatakan") bukan isi pertanyaan; jangan dihitung sebagai bukti yang hilang.
  const DOC_WORDS = new Set(["dokumen", "panduan", "pandu", "berkas", "file", "kata", "tulis", "jelas", "sebut"]);
  const documentHit = retrieve(DOC_CUE.test(String(text || "")) ? tokens.filter(word => !DOC_WORDS.has(word)) : tokens);
  if (documentHit && (documentHit.score >= 0.27 || (type === "fallback" && documentHit.score >= DOC_TH) ||
      (DOC_CUE.test(String(text || "")) && documentHit.score >= DOC_TH))) {
    type = "document";
  }

  // Konteks hanya dipakai untuk balasan pendek yang benar-benar merujuk
  // percakapan sebelumnya. Jangan biarkan kata umum seperti "itu", "error",
  // atau "gagal" menimpa pertanyaan baru yang sudah memiliki topik teknis jelas.
  const followupText = String(text || "").toLowerCase().trim();
  const technicalIntentIds = KB
    .map(item => item.id)
    .filter(id => !["sapaan", "terima_kasih"].includes(id) && !id.startsWith("orv_"));
  const hasExplicitTechnicalTopic = technicalIntentIds.some(id => {
    const rule = REQUIRED_TERMS[id];
    return Boolean(rule && rule.test(domainText));
  });
  const shortFollowup = /^(?:itu|yang tadi|yang sebelumnya|tadi|tersebut|masih sama|masih error|masih begitu|udah|sudah|belum|masih|tetap|tetep|udah dicoba|sudah dicoba|belum berhasil|belum bisa|belum jalan|terus gimana|terus bagaimana|apa lagi|lanjut|lanjutkan|jelaskan lebih detail|lebih detail|detailin|contohnya|contoh lain|bagaimana kalau|kalau begitu|terus kalau)(?:[.!?, ]|$)/i.test(followupText);
  const metricFollowup = tokens.length <= 4 && /\d/.test(followupText) &&
    /\b(cpu|ram|memory|memori|disk|ssd|hdd|suhu|derajat|persen|%)\b/i.test(followupText);
  // Bahkan jika kalimat belum cukup lengkap untuk satu intent, sebutan
  // perangkat/komponen/gejala tetap menandakan kemungkinan topik baru.
  // Pengecualian: balasan metrik singkat (mis. "RAM 95%") boleh mewarisi konteks.
  const hasTechnicalAnchor = !metricFollowup && new RegExp(
    "\\b(?:" + DEVICE + "|" + PLATFORM + "|" + COMPONENT +
    "|lambat|lemot|lelet|lag|ngelag|hang|freeze|panas|overheat|baterai|drop|mati|nyala|tidak berfungsi|tidak terbaca)\\b",
    "i"
  ).test(domainText);
  const isContextFollowup = Boolean(context) && !metaIntent && !genericIntent && !documentHit &&
    !(hasExplicitTechnicalTopic || hasTechnicalAnchor) && (shortFollowup || metricFollowup || (tokens.length <= 2 && FOLLOWUP.test(followupText)));
  if (isContextFollowup) {
    type = "followup";
    intent = context;
  }

  const vocabulary = new Set();
  docs.filter(doc => doc.id === intent).forEach(doc => doc.t.forEach(word => vocabulary.add(word)));
  const keywords = type === "document"
    ? tokens.filter(word => documentHit.best.m.includes(word))
    : tokens.filter(word => vocabulary.has(word));

  return {
    raw,
    ts: tokens,
    rank: ranked,
    type,
    intent,
    conf: type === "document" ? documentHit.score : first.s,
    hit: type === "document" ? documentHit : null,
    kw: keywords,
    corr: corrections,
    prev: context || null,
    ents: ents(text),
    opts: specialOptions || [first.id, second.id],
    rule: Boolean(forcedIntent)
  };
}
