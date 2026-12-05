/* app.js: antarmuka (chat, riwayat, panel penjelasan AI, pengaturan pengetahuan, unggah dokumen). */
const $=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=s=>esc(String(s||"")).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>");
const hl=(t,m)=>{const S=new Set(m);return esc(t).replace(/[A-Za-z0-9]+/g,w=>S.has(stem(w.toLowerCase()))?"<mark>"+w+"</mark>":w)};
const kb=id=>KB.find(k=>k.id===id);
const lab=id=>{if(String(id).startsWith("doc:"))return"Dokumen";const k=kb(id);return k?(k.custom?esc(k.lab):k.lab):esc(String(id||"Topik"))};
const ans=id=>{const k=kb(id);return k?adaptTone(k.ans,cur&&cur.responseTone||"formal"):""};
const mor=id=>{const k=kb(id);return k?adaptTone(k.more||"",cur&&cur.responseTone||"formal"):""};
const sourceBlock=id=>{
 const k=kb(id),sources=k&&Array.isArray(k.sources)?k.sources:[];
 if(!sources.length)return k&&k.custom?'<div class="source-note">Pengetahuan tambahan pengguna; sumber eksternal belum dicantumkan.</div>':"";
 const items=sources.map(src=>{
  const url=String(src.url||"");
  if(!/^https:\/\//i.test(url))return "";
  return '<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(src.title||"Dokumentasi sumber")+'</a>'+
   (src.publisher?' <span>— '+esc(src.publisher)+'</span>':"")+
   (src.appliesTo?'<small>'+esc(src.appliesTo)+'</small>':"")+'</li>';
 }).filter(Boolean).join("");
 return items?'<div class="source-block"><b>Sumber rujukan</b><ul>'+items+'</ul></div>':"";
};
const answerMarkup=id=>fmt(ans(id))+sourceBlock(id);
const detailMarkup=id=>fmt(mor(id)||ans(id))+sourceBlock(id);
const AVU='<svg width="22" height="22" viewBox="0 0 24 24" fill="#4A2E1B"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>';
const AVB='<img src="assets/icon.webp" alt="">';
const SUG=["Mengapa laptop saya berjalan lambat?","Bagaimana mengatasi Wi-Fi yang tidak terhubung ke internet?","Mengapa Google Chrome tidak dapat membuka situs?","Bagaimana mengenali pesan phishing?","Apa saja kemampuan Orv AI?"];
const ES='<div class="es"><img src="assets/icon.webp" alt=""><h2>Ada kendala teknologi?</h2><p>Ceritakan masalah pada komputer, laptop, ponsel, Wi-Fi, aplikasi, printer, atau keamanan digital. Anda juga dapat bertanya tentang kemampuan, cara kerja, dan fitur Orv AI.</p><div class="chips">'+SUG.map(x=>'<button class="chip" data-q="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div></div>';
let chats=[],cur=null;
function fresh(){return{title:"",msgs:[],x:null,ctx:null,tonePreference:null,responseTone:"formal"}}
function draw(){const m=$("msgs");m.innerHTML="";if(!cur.msgs.length){m.innerHTML=ES;panel(null);hist();return}cur.msgs.forEach(g=>{const r=document.createElement("div");r.className="row "+(g.r==="u"?"u":"a");let c="";
 if(g.chips)c='<div class="chips">'+g.chips.map(x=>'<button class="chip" data-q="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div>';
 if(g.opt)c='<div class="chips">'+g.opt.map(x=>'<button class="chip" data-o="'+x+'">'+lab(x)+'</button>').join("")+'</div>';
 r.innerHTML=(g.r==="u"?'<div class="b">'+g.h+'</div><div class="av usr">'+AVU+'</div>':'<div class="av bot">'+AVB+'</div><div class="b">'+g.h+c+'</div>');m.appendChild(r)});
 m.scrollTop=m.scrollHeight;panel(cur.x);hist()}
function foc(){if(matchMedia("(hover:hover)").matches)$("q").focus()}
function hist(){const h=$("hist");h.innerHTML=chats.length?"":'<div class="hn">Belum ada riwayat.</div>';chats.forEach(c=>{const b=document.createElement("button");b.className="hi"+(c===cur?" on":"");b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg><span>'+esc(c.title)+'</span>';b.onclick=()=>{cur=c;draw()};h.appendChild(b)})}
function panel(x){const p=$("xai");if(!x){p.innerHTML='<p class="empty">Kirim pertanyaan untuk melihat intent, skor kemiripan, entitas, dan token yang dipakai.</p>';return}
 const rows=x.type==="document"?x.hit.top.map(r=>({id:esc(DOCUMENTS[r.c.d].name.slice(0,16))+(r.c.p?" h"+r.c.p:" #"+(r.c.i+1)),s:r.score})):x.rank.slice(0,3).map(r=>({id:lab(r.id),s:r.s}));
 const top=rows.map(r=>'<div class="bar"><span>'+r.id+'</span><i style="width:'+Math.round(r.s*100)+'%"></i><span>'+(r.s*100).toFixed(0)+'%</span></div>').join("");
 const ST={ok:"Fallback tidak aktif: intent dikenali.",fallback:"Fallback aktif: input belum memiliki bukti kata yang cukup spesifik atau skornya di bawah ambang "+(TH*100)+"%.",ambigu:"Perlu klarifikasi: dua kandidat intent memiliki skor berdekatan.",multi:"Multi-topik: dua topik teratas dijawab.",followup:"Pertanyaan lanjutan: konteks percakapan sebelumnya digunakan.",document:"Pencarian dokumen: jawaban diambil dari bagian dokumen yang paling mirip."};
 const e=x.ents.length?x.ents.map(a=>esc(a[0])+": "+a[1].map(v=>"‘"+esc(v)+"’").join(", ")).join("; "):"Tidak ada entitas yang dikenali.";
 const mk=x.type==="fallback"?"Tidak ada kata kunci yang cukup cocok.":'Kata kunci cocok: '+(x.kw.length?x.kw.map(w=>'<mark>'+esc(w)+'</mark>').join(" "):"–");
 const cr=x.corr.length?'<p class="panel-detail">Koreksi ejaan: '+x.corr.map(c=>esc(c[0])+" → <b>"+esc(c[1])+"</b>").join(", ")+'</p>':"";
 const cx=x.type==="followup"?'<p class="panel-detail">Konteks: tindak lanjut dari <b>'+esc(lab(x.prev))+'</b></p>':x.prev?'<p class="panel-detail muted">Topik sebelumnya: '+esc(lab(x.prev))+'</p>':"";
 const ti=x.type==="fallback"?"belum dikenali":x.type==="document"?"pencarian dokumen":x.type==="followup"?(String(x.intent).startsWith("doc:")?"lanjutan dokumen":lab(x.intent))+" (konteks)":x.type==="multi"?x.opts.map(lab).join(" + "):x.type==="ambigu"?x.opts.map(lab).join(" / "):lab(x.intent||"-");
 const scoreLabel=x.rule?"Keputusan aturan khusus":x.type==="document"?"Skor kemiripan dokumen (Cosine)":"Skor kemiripan intent (Cosine)";
 p.innerHTML='<div class="card"><h3>Intent terdeteksi: '+ti+'</h3><span class="conf">'+(x.rule?scoreLabel+" aktif":scoreLabel+': '+(x.conf*100).toFixed(1)+'%')+'</span>'+top+'<p class="panel-detail muted">Metode: '+(x.type==="document"?"TF-IDF passage + Cosine Similarity":x.rule?"Aturan pengarah + TF-IDF/Cosine untuk kandidat intent":"TF-IDF + Cosine Similarity")+'</p></div>'
 +'<div class="card"><h3>Entitas Terekstraksi</h3><p>'+e+'</p></div>'
 +'<div class="card"><h3>Token dan proses NLP</h3><p>Token setelah normalisasi, koreksi ejaan, stopword removal, dan stemming:</p><p>'+(x.raw.length?x.raw.map(w=>'<span class="tg">'+esc(w)+'</span>').join(""):"–")+'</p><p class="panel-detail">'+mk+'</p>'+cr+cx+'</div>'
 +'<div class="card"><h3>Gaya bahasa respons</h3><p>'+(x.tone==="informal"?"Santai (mengikuti gaya bahasa pengguna atau preferensi percakapan)":"Formal (mengikuti gaya bahasa pengguna atau preferensi percakapan)")+'</p></div>'
 +'<div class="card"><h3>Status keputusan</h3><p>'+(x.rule?"Aturan pengarah untuk pertanyaan umum atau pertanyaan tentang Orv AI digunakan sebelum hasil kemiripan teks.":ST[x.type])+'</p><p class="panel-detail muted">Ambang intent: '+(TH*100)+'% · Ambang ambiguitas: '+(RATIO*100)+'%.</p><p class="panel-detail muted">Skor kemiripan bukan probabilitas atau jaminan bahwa jawaban benar.</p></div>'}
function say(g){cur.msgs.push(g)}
function ambiguityGuide(x){
 const options=(x.opts||[]).filter(id=>id&&kb(id)).slice(0,2);
 const names=options.map(lab);
 const text="Dari pertanyaan tersebut, terdapat lebih dari satu kemungkinan"+(names.length?": "+names.join(" atau "):".")+". Untuk sementara, simpan pekerjaan yang sedang terbuka, periksa apakah kendala terjadi pada satu aplikasi atau seluruh perangkat, lalu catat pesan kesalahan yang muncul. Pilih kemungkinan yang paling sesuai agar saya dapat memberikan langkah pemeriksaan yang lebih tepat:";
 return adaptTone(text,cur&&cur.responseTone||"formal");
}
function followupGuide(intent,text){
 const retry=/masih\s+sama|belum\s+berhasil|tetap|tetep|masih\s+error|gagal\s+terus|udah\s+dicoba|sudah\s+dicoba/i.test(String(text||""));
 return adaptTone(retry?"Baik, langkah awal belum menyelesaikan masalah. Kita lanjutkan pemeriksaan secara bertahap.\n\n":"Berikut penjelasan lanjutan untuk "+lab(intent)+":\n\n",cur&&cur.responseTone||"formal")+detailMarkup(intent);
}
function setctx(id){if(id!=="sapaan"&&id!=="terima_kasih")cur.ctx=id}
function ask(t,forced){
 if(!chats.includes(cur)){cur.title=t.slice(0,34);chats.unshift(cur)}
 say({r:"u",h:esc(t)});
 const style=parseToneDirective(t);
 if(style.explicit&&style.tone)cur.tonePreference=style.tone;
 const query=style.text||t;
 cur.responseTone=resolveTone(query,cur.tonePreference);
 const tone=cur.responseTone;
 if(style.onlyDirective){
  cur.x=null;
  const ack=tone==="informal"
   ?"Siap! Mulai sekarang aku akan menjawab dengan bahasa santai di percakapan ini. Kalau ingin mengubahnya, cukup minta bahasa formal."
   :"Baik. Mulai sekarang saya akan menggunakan bahasa formal dalam percakapan ini. Anda dapat meminta perubahan gaya bahasa kapan saja.";
  say({r:"b",h:fmt(ack)});draw();foc();return;
 }
 if(forced){const x=classify(query,cur.ctx);x.intent=forced;x.type="ok";x.tone=tone;cur.x=x;say({r:"b",h:answerMarkup(forced)});setctx(forced);draw();foc();return}
 const x=classify(query,cur.ctx);x.tone=tone;cur.x=x;
 if(x.type==="ok"){say({r:"b",h:answerMarkup(x.intent)});setctx(x.intent)}
 else if(x.type==="multi"){say({r:"b",h:x.opts.map(i=>"<b>"+esc(lab(i))+"</b><br>"+answerMarkup(i)).join("<br><br>")});setctx(x.opts[0])}
 else if(x.type==="document"){const c=x.hit.best.c,d=DOCUMENTS[c.d];say({r:"b",h:adaptTone('Berdasarkan dokumen <b>'+esc(d.name)+'</b> ('+(c.p?'hlm. '+c.p:'bagian '+(c.i+1))+'):',tone)+'<br>'+hl(c.t,x.hit.best.m)+'<div class="chips"><button class="chip" data-q="Jelaskan lebih detail">Jelaskan lebih detail</button></div>'});cur.ctx="doc:"+c.d+":"+c.i}
 else if(x.type==="followup"){const pm=/^doc:(\d+):(\d+)$/.exec(x.intent);
  if(pm){const d=DOCUMENTS[+pm[1]],nx=d&&d.chunks[+pm[2]+1];if(nx){say({r:"b",h:adaptTone('Lanjutan dari <b>'+esc(d.name)+'</b> ('+(nx.p?'hlm. '+nx.p:'bagian '+(+pm[2]+2))+'):',tone)+'<br>'+esc(nx.t)+'<div class="chips"><button class="chip" data-q="Jelaskan lebih detail">Lanjutkan</button></div>'});cur.ctx="doc:"+pm[1]+":"+(+pm[2]+1)}else say({r:"b",h:adaptTone("Itu bagian terakhir yang saya temukan pada dokumen tersebut.",tone)})}
  else say({r:"b",h:followupGuide(x.intent,query)})}
 else if(x.type==="ambigu")say({r:"b",h:esc(ambiguityGuide(x)),opt:x.opts});
 else say({r:"b",h:fmt(adaptTone(FALLBACK,tone)),chips:["Mengapa laptop saya berjalan lambat?","Bagaimana cara mengatasi koneksi Wi-Fi yang tidak stabil?","Mengapa ponsel Android cepat panas?","Apa saja kemampuan Orv AI?"]});
 draw();foc()}

function send(){const q=$("q").value.trim(),e=$("err");e.textContent="";
 if(!q){e.textContent="Pertanyaan tidak boleh kosong.";return}
 if(!/[a-z0-9]/i.test(q)){e.textContent="Gunakan huruf atau angka, bukan hanya simbol.";return}
 if(q.length>240){e.textContent="Maksimal 240 karakter.";return}
 $("q").value="";ask(q)}
$("send").onclick=send;$("q").onkeydown=e=>{if(e.key==="Enter")send()};
$("msgs").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;if(b.dataset.q)ask(b.dataset.q);else if(b.dataset.o)ask("Maksud saya: "+lab(b.dataset.o),b.dataset.o)};
$("newChat").onclick=()=>{cur=fresh();draw()};
$("reset").onclick=()=>{chats=[];cur=fresh();$("err").textContent="";draw()};
$("exitBtn").onclick=()=>$("reset").click();
const sd=document.querySelector(".side"),sc=$("scrim"),xp=document.querySelector(".xai");
const side=o=>{sd.classList.toggle("open",o);sc.classList.toggle("on",o)};
$("menuBtn").onclick=()=>side(true);
sc.onclick=()=>{side(false);xp.classList.remove("show")};
sd.addEventListener("click",e=>{if(e.target.closest("button"))side(false)});
$("btnAI").onclick=()=>{xp.classList.add("show");sc.classList.add("on")};
$("xClose").onclick=()=>{xp.classList.remove("show");sc.classList.remove("on")};
/* ===== Manajemen pengetahuan: tambah, ubah, hapus, simpan, latih ulang ===== */
const LS="orv-kb-tech-v2";const DOC_LS="orv-docs-tech-v2";let editId=null;
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,24)||"topik";
function uid(t){const b="k_"+slug(t);let id=b,n=2;while(KB.some(k=>k.id===id))id=b+"_"+n++;return id}
function clean(o){
 const s=v=>String(v==null?"":v).trim();
 const lab=s(o.lab).slice(0,60),ans=s(o.ans).slice(0,1500),more=s(o.more).slice(0,1500);
 const ex=[...new Set([lab,...(Array.isArray(o.ex)?o.ex:[]).map(e=>s(e).slice(0,150))].filter(Boolean))];
 const sources=Array.isArray(o.sources)?o.sources.filter(x=>x&&/^https:\/\//i.test(String(x.url||""))).slice(0,5).map(x=>({title:s(x.title).slice(0,120),publisher:s(x.publisher).slice(0,100),url:s(x.url).slice(0,500),appliesTo:s(x.appliesTo).slice(0,180)})):
  (s(o.sourceTitle)&&s(o.sourceUrl)?[{title:s(o.sourceTitle).slice(0,120),publisher:"Sumber tambahan pengguna",url:s(o.sourceUrl).slice(0,500),appliesTo:"Cakupan mengikuti dokumen sumber"}]:[]);
 return{lab,ex,ans,more,sources};
}
const customs=()=>KB.filter(k=>k.custom);
function persist(){try{localStorage.setItem(LS,JSON.stringify(customs().map(k=>({lab:k.lab,ex:k.ex,ans:k.ans,more:k.more,sources:k.sources||[]}))));return true}catch(e){return false}}
function valid(c){return c.lab.length>=3&&c.ans.length>=10&&c.ex.length>=2}
function loadKB(){try{const r=JSON.parse(localStorage.getItem(LS)||"[]");if(Array.isArray(r))r.forEach(o=>{const c=clean(o);if(valid(c))KB.push({id:uid(c.lab),custom:true,...c})})}catch(e){}
 try{const r=JSON.parse(localStorage.getItem(DOC_LS)||"[]");if(Array.isArray(r))DOCUMENTS=r.filter(d=>d&&typeof d.name==="string"&&Array.isArray(d.chunks)).slice(0,5).map(d=>({name:d.name.slice(0,80),pages:+d.pages||0,chunks:d.chunks.filter(c=>c&&typeof c.t==="string").slice(0,800).map(c=>({p:+c.p||0,t:c.t.slice(0,1000)}))}))}catch(e){}
 train()}
const msg=h=>{$("kMsg").innerHTML=h};
const bad=t=>msg('<span class="no">'+t+'</span>');
function clearF(){["kT","kE","kA","kM","kS","kU"].forEach(i=>$(i).value="");editId=null;$("kSave").textContent="Simpan & pelajari";$("kCancel").hidden=true}
function kSave(){const c=clean({lab:$("kT").value,ex:$("kE").value.split("\n"),ans:$("kA").value,more:$("kM").value,sourceTitle:$("kS").value,sourceUrl:$("kU").value});
 if(c.lab.length<3)return bad("Judul topik minimal 3 karakter.");
 if(c.ex.length<2)return bad("Tambahkan minimal satu contoh pertanyaan.");
 if(c.ans.length<10)return bad("Jawaban minimal 10 karakter.");
 const st=$("kS").value.trim(),su=$("kU").value.trim();
 if((st&&!su)||(!st&&su))return bad("Isi judul dan URL sumber sekaligus, atau kosongkan keduanya.");
 if(su&&!/^https:\/\//i.test(su))return bad("URL sumber harus menggunakan HTTPS.");
 if(!editId&&customs().length>=40)return bad("Batas 40 topik tambahan tercapai. Hapus salah satu terlebih dahulu.");
 const before=RAWV.size;
 if(editId)Object.assign(kb(editId),c);else KB.push({id:uid(c.lab),custom:true,...c});
 train();const d=RAWV.size-before,ok=persist();
 msg('<span class="ok">“'+esc(c.lab)+'” dipelajari: '+c.ex.length+' contoh pertanyaan'+(d>0?', '+d+' kata baru':'')+'. Kosakata AI kini '+RAWV.size+' kata.</span>'+(ok?'':' Penyimpanan browser tidak tersedia, gunakan cadangan JSON agar tidak hilang.')+'<br><button class="chip" id="kTry" data-q="'+esc(c.ex[1])+'" style="margin-top:8px">Coba tanyakan: “'+esc(c.ex[1])+'”</button>');
 clearF();kList()}
function kList(){const l=$("kList"),cs=customs();l.innerHTML=cs.length?"":'<p class="hint">Belum ada. Isi form di atas untuk menambah.</p>';
 cs.forEach(k=>{const d=document.createElement("div");d.className="ki";d.innerHTML='<div><b>'+esc(k.lab)+'</b><small>'+k.ex.length+' contoh pertanyaan</small></div><span><button class="tbtn" data-e="'+k.id+'">Ubah</button><button class="tbtn" data-d="'+k.id+'">Hapus</button></span>';l.appendChild(d)});
 $("kBase").innerHTML="Topik bawaan ("+(KB.length-cs.length)+"): "+KB.filter(k=>!k.custom).map(k=>'<span class="tg">'+k.lab+'</span>').join("")}
$("kList").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.e){const k=kb(b.dataset.e);editId=k.id;$("kT").value=k.lab;$("kE").value=k.ex.slice(1).join("\n");$("kA").value=k.ans;$("kM").value=k.more||"";$("kS").value=k.sources&&k.sources[0]?k.sources[0].title:"";$("kU").value=k.sources&&k.sources[0]?k.sources[0].url:"";$("kSave").textContent="Simpan perubahan";$("kCancel").hidden=false;msg("");$("kdet").open=true;$("kT").scrollIntoView({block:"center"});$("kT").focus()}
 else if(b.dataset.d){if(!b.dataset.s){b.dataset.s=1;b.textContent="Yakin hapus?";setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent="Hapus"}},3000);return}
  const i=KB.findIndex(k=>k.id===b.dataset.d);if(i>=0){if(cur.ctx===KB[i].id)cur.ctx=null;if(editId===KB[i].id)clearF();KB.splice(i,1);train();persist();kList();msg('<span class="ok">Topik dihapus dan AI dilatih ulang.</span>')}}};
$("kMsg").onclick=e=>{const b=e.target.closest("#kTry");if(b){$("kdlg").close();ask(b.dataset.q)}};
$("kBtn").onclick=()=>{kList();documentList();$("kdlg").showModal()};
$("kClose").onclick=()=>$("kdlg").close();
$("kSave").onclick=kSave;$("kCancel").onclick=()=>{clearF();msg("")};
$("kExp").onclick=()=>{$("kJ").value=JSON.stringify(customs().map(k=>({lab:k.lab,ex:k.ex.slice(1),ans:k.ans,more:k.more,sources:k.sources||[]})),null,2)};
$("kCopy").onclick=async()=>{$("kJ").select();try{await navigator.clipboard.writeText($("kJ").value);msg('<span class="ok">JSON disalin.</span>')}catch(e){try{document.execCommand("copy");msg('<span class="ok">JSON disalin.</span>')}catch(_){bad("Gagal menyalin. Blok teks lalu salin manual.")}}};
$("kImp").onclick=()=>{let r;try{r=JSON.parse($("kJ").value)}catch(e){return bad("Format JSON tidak valid.")}
 if(!Array.isArray(r))return bad("JSON harus berupa daftar topik.");let n=0;
 r.slice(0,40).forEach(o=>{const c=clean(o||{});if(valid(c)&&customs().length<40&&!customs().some(k=>k.lab.toLowerCase()===c.lab.toLowerCase())){KB.push({id:uid(c.lab),custom:true,...c});n++}});
 train();persist();kList();msg(n?'<span class="ok">'+n+' topik dimuat dan dipelajari.</span>':'Tidak ada topik baru yang valid atau semuanya sudah ada.')};
/* ===== Unggah dokumen (PDF, DOCX, TXT, MD, CSV): ekstraksi teks, pemecahan passage, pelatihan ulang ===== */
if(window.pdfjsLib){pdfjsLib.GlobalWorkerOptions.workerSrc=new URL("vendor/pdf.worker.min.js",document.baseURI).toString()}
const pm=t=>{$("pMsg").innerHTML=t};
function persistDocuments(){try{localStorage.setItem(DOC_LS,JSON.stringify(DOCUMENTS));return true}catch(e){return false}}
function documentList(){const l=$("pList");l.innerHTML="";DOCUMENTS.forEach((d,i)=>{const e=document.createElement("div");e.className="ki";e.innerHTML='<div><b>'+esc(d.name)+'</b><small>'+d.chunks.length+' bagian'+(d.pages?' · '+d.pages+' halaman':'')+'</small></div><span><button class="tbtn" data-pd="'+i+'">Hapus</button></span>';l.appendChild(e)})}
$("pList").onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(!b.dataset.s){b.dataset.s=1;b.textContent="Yakin hapus?";setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent="Hapus"}},3000);return}
 DOCUMENTS.splice(+b.dataset.pd,1);[cur,...chats].forEach(c=>{if(c&&String(c.ctx).startsWith("doc:"))c.ctx=null});train();persistDocuments();documentList();pm('<span class="ok">Dokumen dihapus dan AI dilatih ulang.</span>')};
async function readPdf(f){if(!window.pdfjsLib)throw new Error("pustaka PDF belum termuat");
 const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise,n=Math.min(doc.numPages,100),ch=[];
 for(let p=1;p<=n;p++){pm("Membaca halaman "+p+" dari "+n+"…");const tc=await(await doc.getPage(p)).getTextContent();
  chunkDoc(tc.items.map(i=>i.str+(i.hasEOL?"\n":" ")).join("")).forEach(t=>ch.push({p,t}))}
 return{pages:doc.numPages,read:n,chunks:ch}}
async function inflate(u8){
 const stream=new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
 const reader=stream.getReader(),parts=[];let total=0;
 while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;
  if(total>20*1024*1024){await reader.cancel();throw new Error("hasil ekstraksi DOCX melebihi batas 20 MB")}
  parts.push(value)}
 const out=new Uint8Array(total);let offset=0;parts.forEach(part=>{out.set(part,offset);offset+=part.length});return out
}
async function readDocx(f){if(typeof DecompressionStream==="undefined")throw new Error("peramban ini belum mendukung DOCX, simpan dokumen sebagai PDF atau TXT");
 const b=new Uint8Array(await f.arrayBuffer()),v=new DataView(b.buffer);let e=-1;
 for(let i=b.length-22;i>=Math.max(0,b.length-65557);i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}
 if(e<0)throw new Error("berkas bukan DOCX yang valid");
 let n=v.getUint16(e+10,true),o=v.getUint32(e+16,true);
 for(let k=0;k<n;k++){const m=v.getUint16(o+10,true),cs=v.getUint32(o+20,true),nl=v.getUint16(o+28,true),el=v.getUint16(o+30,true),cl=v.getUint16(o+32,true),lo=v.getUint32(o+42,true),nm=new TextDecoder().decode(b.subarray(o+46,o+46+nl));
  if(nm==="word/document.xml"){const st=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=b.subarray(st,st+cs),x=new TextDecoder().decode(m===0?raw:await inflate(raw));
   return x.replace(/<\/w:p>/g,"\n").replace(/<w:tab\/>/g," ").replace(/<w:br\/>/g,"\n").replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,"&")}
  o+=46+nl+el+cl}
 throw new Error("isi dokumen tidak ditemukan")}
async function readAny(f){const x=(f.name.split(".").pop()||"").toLowerCase();
 if(x==="pdf")return readPdf(f);
 if(x==="docx"){const t=await readDocx(f);return{pages:0,read:0,chunks:chunkDoc(t).map(t=>({p:0,t}))}}
 if(["txt","md","csv"].includes(x))return{pages:0,read:0,chunks:chunkDoc(await f.text()).map(t=>({p:0,t}))};
 throw new Error(x==="doc"?"format .doc lama belum didukung, simpan ulang sebagai .docx atau PDF":"format ."+x+" belum didukung")}
$("pF").onchange=async e=>{const fs=[...e.target.files];e.target.value="";if(!fs.length)return;const L=[];
 for(const f of fs){const nm="“"+esc(f.name)+"”";
  if(f.size>10485760){L.push('<span class="no">'+nm+": ukuran maksimal 10 MB.</span>");continue}
  if(DOCUMENTS.some(d=>d.name===f.name.slice(0,80))){L.push('<span class="no">'+nm+": sudah dimuat. Hapus dahulu bila ingin memuat ulang.</span>");continue}
  if(DOCUMENTS.length>=5){L.push('<span class="no">'+nm+": batas 5 dokumen tercapai, hapus salah satu dahulu.</span>");continue}
  try{const r=await readAny(f);
   if(!r.chunks.length){L.push('<span class="no">'+nm+": tidak ada teks yang dapat dibaca (dokumen hasil scan belum didukung).</span>");continue}
   DOCUMENTS.push({name:f.name.slice(0,80),pages:r.pages,chunks:r.chunks.slice(0,800)});train();
   L.push('<span class="ok">'+nm+" dipelajari: "+Math.min(r.chunks.length,800)+" bagian teks"+(r.pages?" dari "+r.read+" halaman":"")+(r.read&&r.read<r.pages?" (dibatasi 100 halaman pertama)":"")+".</span>")
  }catch(err){L.push('<span class="no">'+nm+": gagal dibaca, "+esc(String(err&&err.message||err))+".</span>")}}
 const ok=persistDocuments();documentList();pm(L.join("<br>")+'<br><span class="ok">Kosakata AI kini '+RAWV.size+' kata. Silakan tanyakan isinya di chat.</span>'+(ok?"":" Penyimpanan browser penuh atau tidak tersedia, dokumen hilang saat halaman ditutup."))};
loadKB();cur=fresh();draw();foc();
