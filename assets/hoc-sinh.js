/* =====================================================================
   TOANTHAYPHUNG.VN – TÀI KHOẢN HỌC SINH CHO ĐỀ ONLINE  (bản 94 – 26/11/2026)
   ---------------------------------------------------------------------
   1) Học sinh đăng ký 1 lần: Mã số (VD 11-0001 = sinh năm 2011, số 0001),
      Họ và tên đầy đủ (đề VIP thêm Gmail học sinh + Gmail phụ huynh). Mã số là duy nhất: trùng thì phải chọn mã khác.
   2) Lần sau chỉ cần nhập đúng mã số là vào làm bài và XEM LẠI các bài đã làm.
   3) Nộp bài xong: máy chủ lưu bài theo mã số (bản 91: đề miễn phí không gửi Gmail; đề VIP gửi báo cáo về Gmail học sinh + phụ huynh khi thầy mở đáp án).
   4) Màn hình kết quả chỉ còn 1 nút "📂 Xem file": trong đó có Kết quả / Đề / Đáp án,
      mỗi file có nút Tải về và Chia sẻ.
   5) (bản 86) ĐỀ VIP: đề vẫn hiện trên web, gắn nhãn 👑 VIP; vào làm phải có Pass thầy cấp;
      mỗi em 1 mã đề trộn riêng; nộp bài CHỈ hiện điểm; đáp án / lời giải / báo cáo mở khi thầy cho phép
      (hoặc đến giờ hẹn); mỗi mã số làm 1 lần, làm lại khi thầy cấp quyền. Máy chủ: tệp DeVIP.gs
      trong dự án Apps Script chấm bài (cùng link LINK_APPS_SCRIPT).
   7) (bản 87) MỖI MÃ SỐ LÀM MỖI ĐỀ 1 LẦN: làm xong không còn nút Làm bài / Làm lại; chỉ làm lại khi thầy
      ghi vào tab "Cho làm lại" (máy chủ chặn thật). Máy nhớ luôn mã số ban đầu (bỏ nút Đổi mã / Thoát mã).
   9) (bản 187) Nộp xong MỖI PHẦN đề VIP: nút to “🔁 LÀM LẠI CÂU SAI PHẦN NÀY” ngay dưới điểm; danh sách Bài đã làm có nút làm lại câu sai.
   8) (bản 88) Lời giải 2 tầng (Chi tiết hơn); nút Xem đáp án / Làm lại câu sai mờ đến khi thầy mở đáp án;
      ĐỀ KHẮC PHỤC LỖI SAI (đề nhân bản câu tương tự, kiểu game); link vào thẳng bài trong Gmail + QR cuối báo cáo.
   6) (bản 86) Báo cáo xem trên điện thoại không còn chữ chồng chéo (tắt phóng chữ tự động, co khung bằng transform).
   File này chạy SAU đoạn mã chính của trang (index.html), chỉ "bọc" thêm các hàm
   openExam, startExam, resultHtml…; nếu máy chủ chưa cập nhật thì web vẫn chạy như cũ.
   ===================================================================== */
(function(){
"use strict";
if(typeof openExam!=="function"||typeof resultHtml!=="function") return;   // trang không có đề online

const MA_RE=/^\d{2}-\d{4,5}$/;               // bản 174: VIP 11-0001 (thầy cấp) · tự do 11-50001 (máy chủ cấp)
const MA_VD="11-0001";
const TK="hs_tk174";                         // bản 174: RESET – tài khoản nhớ trên máy từ trước đều bị bỏ, đăng nhập lại theo cách mới
/* bản 175: trước khi bỏ tài khoản cũ, nhớ lại mã + họ tên + Gmail của em trên máy này → tự điền sẵn ô đăng nhập mới.
   Mã cũ em tự gõ sai (thầy đã gộp dữ liệu sang mã đúng ngày 02/12/2026) được đổi luôn sang mã đúng. */
const MA_GOP={"09-1111":"09-0374","09-1306":"09-0375","09-8381":"09-0381","09-0000":"09-0173","10-8998":"10-0256","31-0010":"10-0259","11-9141":"10-0141","11-0275":"10-0275","10-1908":"10-0297","09-2708":"09-0389","09-6767":"09-0217","09-0189":"09-0372","09-4000":"09-0400"};
const CU=(()=>{ try{ const o=JSON.parse(localStorage.getItem("hs_tk")||"null"); if(o&&o.ma){ const c={ma:MA_GOP[o.ma]||o.ma,ten:o.ten||"",gm:/@/.test(o.gm||"")&&!/\*/.test(o.gm||"")?o.gm:""}; localStorage.setItem("hs_tk_cu",JSON.stringify(c)); }
  ["hs_tk","hs_gm_cho"].forEach(k=>localStorage.removeItem(k)); const c=JSON.parse(localStorage.getItem("hs_tk_cu")||"null")||{}; if(MA_GOP[c.ma]) c.ma=MA_GOP[c.ma]; return c; }catch(e){ return {}; } })();
/* Link Ứng dụng web của dự án Apps Script "Tài khoản học sinh – toanthayphung.vn" */
const HS_URL="https://script.google.com/macros/s/AKfycbwqRBrnt2l5Icd2JlTJZrjGGW2WAkl37tRFejPMEC8dBA0-y1dsYdoinXaWYp3uohHc/exec";
if(!/^https:\/\/script\.google\.com\//.test(HS_URL)) return;          // chưa cài máy chủ: web chạy như cũ
const $1=s=>document.querySelector(s);
const api=()=>HS_URL;
const H={ list:null, busy:false };

/* ---------- tiện ích ---------- */
/* bản 177: đăng xuất hẳn – xoá cả thông tin tự điền để bạn khác điền lại từ đầu */
function dangXuatHet(){ setAcc(null); try{ localStorage.removeItem("hs_tk_cu"); }catch(e){} Object.keys(CU).forEach(k=>delete CU[k]); H.mode=null; H.list=null; }
function acc(){ const a=lsGet(TK); return a&&MA_RE.test(a.ma||"")&&a.tok?a:null; }
/* bản 96: Gmail em đã nhập mà máy chủ chưa lưu được thì giữ trên máy (hs_gm_cho) và tự gửi lại đến khi lưu xong */
const CHO="hs_gm_cho";
const choCua=ma=>{ const c=lsGet(CHO); return c&&c.ma===ma&&(c.gmail||c.gmailPh)?c:null; };
function setAcc(a){ if(a){ const cho=choCua(a.ma); const c0=lsGet(TK)||{}; lsSet(TK,{ma:a.ma,ten:a.ten,tok:a.tok||(c0.ma===a.ma?c0.tok:""),loai:a.loai||(c0.ma===a.ma?c0.loai:""),gm:a.gm||"",gs:cho&&cho.gmail?true:(a.gs===undefined?!!a.gm:!!a.gs),gp:cho&&cho.gmailPh?true:(a.gp===undefined?false:!!a.gp)}); } else lsDel(TK); H.list=null; paintBar(); }
async function guiCho(){
  const a=acc(), c=a&&choCua(a.ma); if(!c) return;
  try{
    const j=await apiPost({a:"hs_ph",ma:c.ma,gmail:c.gmail||"",gmailPh:c.gmailPh||""});
    if(j&&j.ok){ lsDel(CHO); const b=acc(); if(b) lsSet(TK,Object.assign({},b,{gm:j.gm||b.gm,gs:!!j.gs,gp:!!j.gp})); }
    else if(j&&(j.khong||/đã có Gmail/i.test(j.error||""))) lsDel(CHO);
  }catch(err){}
}
const thieuGm=a=>!!a&&(a.gs===false||a.gp===false||(a.gs===undefined&&!a.gm));
function fmtMa(v){ const d=String(v||"").replace(/\D/g,"").slice(0,6); return d.length>2?d.slice(0,2)+"-"+d.slice(2):d; }
const VOWEL=/[aăâeêioôơuưyáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function chuanTen(s){ return String(s||"").replace(/\s+/g," ").trim().toLowerCase().split(" ").map(w=>w?w.charAt(0).toUpperCase()+w.slice(1):"").join(" "); }
function loiTen(s){
  s=String(s||"").trim();
  if(!s) return "Em ghi họ và tên nhé.";
  if(/[^A-Za-zÀ-ỹĐđ\s]/.test(s)) return "Họ và tên chỉ gồm chữ cái, không ghi số hay dấu chấm.";
  const w=s.split(/\s+/);
  if(w.length<2) return "Em ghi đầy đủ cả họ và tên (ví dụ: Nguyễn Văn An).";
  if(w.some(x=>!VOWEL.test(x)||(x.length===1&&!/^[yýỳỷỹỵ]$/i.test(x)))) return "Em ghi đầy đủ, không viết tắt (ví dụ “Ng.” hay “V.”) nhé.";
  return "";
}
function loiGmail(s,ph){ return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(String(s||"").trim())?"":(ph?"Gmail của phụ huynh chưa đúng, ví dụ: tenbo.me@gmail.com":"Gmail của học sinh chưa đúng, ví dụ: tenem@gmail.com"); }
const GM_N="Khi thầy mở đáp án đề VIP, file PDF báo cáo kết quả gửi về Gmail này.", GP_N="Bố/mẹ cũng nhận được file PDF báo cáo kết quả qua Gmail này.";
function giay(s){ const m=String(s||"").match(/(\d+)\s*phút\s*(\d+)\s*giây/); return m?(+m[1])*60+(+m[2]):0; }
function ngay(t){ return String(t||"").replace(/:\d\d$/,""); }
/* bản 174: mọi lệnh gửi kèm "vé" máy chủ cấp lúc đăng nhập */
function veGan(o){ const a=lsGet(TK); o=a&&a.tok&&o&&o.ma===a.ma&&!o.tok?Object.assign({},o,{tok:a.tok}):o; return mayGan(o); }
/* bản 248: gửi kèm mã máy + loại máy (mỗi mã số VIP tối đa 2 máy bất kì; máy thứ 3 đăng nhập → máy đăng nhập sớm nhất tự thoát) */
function mayGan(o){ try{ if(!o||o.may) return o; let id=localStorage.getItem("hs_may")||"";
  if(!/^[A-Za-z0-9]{8,24}$/.test(id)){ id="H"+Array.from({length:11},()=>"23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random()*32)]).join(""); localStorage.setItem("hs_may",id); }
  const u=navigator.userAgent||"", tp=navigator.maxTouchPoints||0;
  const l=(/iPad/.test(u)||(/Macintosh/.test(u)&&tp>1)||(/Android/.test(u)&&!/Mobile/.test(u))||/Tablet|Kindle|Silk|PlayBook/.test(u))?"mtb":/iPhone|iPod|Android|Mobile|Windows Phone/.test(u)?"dt":"mt";
  return Object.assign({},o,{may:id,loai:l}); }catch(err){ return o; } }
async function apiGet(params){
  const u=api(); if(!u) throw new Error("Web chưa kết nối máy chủ.");
  params=veGan(params);
  const r=await fetchTO(u+(u.includes("?")?"&":"?")+new URLSearchParams(params).toString(),15000);
  return r.json();
}
async function apiPost(body){
  const u=api(); if(!u) throw new Error("Web chưa kết nối máy chủ.");
  body=veGan(body);
  const r=await fetch(u,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)});
  return r.json();
}

/* ---------- CSS ---------- */
const css=document.createElement("style");
css.textContent=`
.hs-box{border:1.5px solid var(--gold,#d4af37);border-radius:14px;padding:14px 16px;margin:16px 0 6px;background:#fffdf6}
.hs-box .hs-h{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:8px}
.hs-box .hs-h b{color:var(--navy,#0b1f3a);font-size:16px}
.hs-tabs{display:flex;gap:6px;flex-wrap:wrap}
.hs-tabs button{border:1.5px solid #d9cfb4;background:#fff;border-radius:999px;padding:6px 12px;font:inherit;font-size:13.5px;cursor:pointer;color:var(--navy,#0b1f3a)}
.hs-tabs button.on{background:var(--navy,#0b1f3a);border-color:var(--navy,#0b1f3a);color:#fff}
.hs-f{display:grid;grid-template-columns:1fr 1fr;gap:10px 14px}
.hs-f .full{grid-column:1/-1}
.hs-f label{display:block;font-weight:600;font-size:14px;color:var(--navy,#0b1f3a);margin-bottom:4px}
.hs-f input{width:100%;border:1.5px solid #e1d8c0;border-radius:10px;padding:10px 12px;font:inherit;font-size:15px;background:#fff}
.hs-f input::placeholder{color:#aab0bd}
.hs-f input.bad{border-color:#c62828;background:#fff7f6}
.hs-f input.ok{border-color:#2e7d32}
.hs-f small{display:block;color:#6b7280;font-size:12.5px;margin-top:3px;line-height:1.4}
.hs-f small.err{color:#c62828;font-weight:600}.hs-f small.okm{color:#2e7d32;font-weight:600}
.hs-ns{display:flex;gap:6px}.hs-ns select{flex:1;min-width:0;border:1.5px solid #e1d8c0;border-radius:10px;padding:10px 6px;font:inherit;font-size:15px;background:#fff}.hs-ns select.bad{border-color:#c62828;background:#fff7f6}
.hs-f .bb{color:#c62828;font-size:12px}
.hs-msg{margin-top:8px;font-size:14px;font-weight:600;color:#c62828;min-height:1px}
.hs-me{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:14.5px}
.hs-me .nm{font-weight:700;color:var(--navy,#0b1f3a);font-size:16px}
.hs-doitk{border:1px solid #c9b46a;background:#fffdf6;color:#0b1f3a;border-radius:999px;padding:4px 12px;font:600 13px/1.3 inherit;cursor:pointer}.hs-doitk:hover{background:#fff3cf}
.hs-me .tag{background:#0b1f3a;color:#f1d27a;border-radius:999px;padding:2px 10px;font-weight:700;letter-spacing:.04em}
.hs-link{border:0;background:none;color:var(--gold-deep,#a8841f);font:inherit;font-weight:600;text-decoration:underline;cursor:pointer;padding:0}
.hs-done{margin-top:10px;padding:9px 12px;border-radius:10px;background:#eef6ff;border:1px solid #cfe0f7;font-size:14px}
.hs-bar{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:center;margin:0 auto 16px;padding:10px 14px;max-width:820px;border:1.5px dashed var(--gold,#d4af37);border-radius:14px;background:#fffdf6;font-size:14.5px}
.hs-bar .btn{padding:8px 14px;font-size:14px}
.hs-mail{margin:10px 0 0;padding:9px 12px;border-radius:10px;background:#e8f5e9;border:1px solid #b9dfbb;color:#1b5e20;font-size:14px}
.hs-mail.warn{background:#fff8e1;border-color:#f3dc9b;color:#7a5a00}
.hs-ov{position:fixed;inset:0;z-index:1200;background:rgba(6,20,42,.72);display:none;align-items:center;justify-content:center;padding:12px}
.hs-ov.on{display:flex}
.hs-dlg{min-width:0;background:#fff;border-radius:16px;width:min(980px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;border:2px solid var(--gold,#d4af37)}
.hs-dlg .top{display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--navy,#0b1f3a);color:#fff}
.hs-dlg .top b{flex:1;min-width:0;font-size:16px;color:#f1d27a}
.hs-dlg .top .hs-x{white-space:nowrap;flex:none;border:0;background:rgba(255,255,255,.12);color:#fff;border-radius:8px;padding:6px 12px;font:inherit;cursor:pointer}
.hs-dlg .tabs{display:flex;gap:6px;flex-wrap:wrap;padding:10px 12px 0;background:#f7f3e6}
.hs-dlg .tabs button{border:1.5px solid #d9cfb4;border-bottom:0;border-radius:10px 10px 0 0;background:#fff;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer;color:var(--navy,#0b1f3a)}
.hs-dlg .tabs button.on{background:var(--navy,#0b1f3a);color:#fff;border-color:var(--navy,#0b1f3a)}
.hs-dlg .tools{display:flex;gap:8px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid #eee3c6;background:#fffdf6}
.hs-dlg .tools .btn{padding:9px 16px;font-size:14.5px}
.hs-dlg .view{flex:1;min-width:0;overflow:auto;background:#eef1f6;min-height:60vh}
.hs-dlg .view iframe{width:100%;height:72vh;border:0;display:block;background:#fff}
.hs-dlg .view .rp-page{width:794px;max-width:none;margin:8px auto;box-shadow:0 4px 18px rgba(0,0,0,.12)}
html,body,.rp-page,.rp-page *{-webkit-text-size-adjust:100%;-moz-text-size-adjust:100%;text-size-adjust:100%}
.hs-dlg .view .rp-fit{margin:8px auto;overflow:hidden}
.hs-dlg .view .rp-fit>.rp-page{margin:0;transform-origin:0 0}
.bdg.vip{background:linear-gradient(135deg,#0b1f3a,#1b3b7a);color:#f1d27a;border:1px solid #d4af37;font-weight:700}
.bdg.vipk{background:#fdecea;color:#b71c1c;border:1px solid #f5c2c0}
.bdg.vipo{background:#e8f5e9;color:#1b5e20;border:1px solid #b9dfbb}
.ld-card.vip{border:2px solid #d4af37;box-shadow:0 0 0 3px rgba(212,175,55,.18),0 10px 24px rgba(11,31,58,.10)}
.vip-ban{margin:10px 0 4px;padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,#0b1f3a,#163574);color:#fff;border:1.5px solid #d4af37;font-size:14px;line-height:1.5}
.vip-ban b{color:#f1d27a}
.vip-st{margin-top:10px;padding:9px 12px;border-radius:10px;font-size:14px;font-weight:600}
.vip-st.k{background:#fdecea;border:1px solid #f5c2c0;color:#b71c1c}
.vip-st.i{background:#fff8e1;border:1px solid #f3dc9b;color:#7a5a00}
.vip-res{text-align:center}
.vip-res .lock{margin:14px auto 0;max-width:640px;padding:12px 14px;border-radius:12px;background:#fff8e1;border:1px solid #f3dc9b;color:#5d4500;font-size:14.5px;line-height:1.55;text-align:left}
.hs-dlg .pad{padding:14px 16px}
.hs-hist{width:100%;border-collapse:collapse;font-size:14px;background:#fff}
.hs-hist th{background:#dcebfa;color:#0b1f3a;padding:8px;border:1px solid #c5d3ea;text-align:left}
.hs-hist td{padding:8px;border:1px solid #e1e8f3;vertical-align:middle}
.hs-hist td.c{text-align:center;white-space:nowrap}
.hs-hist .btn{padding:6px 12px;font-size:13.5px;white-space:nowrap}
@media (max-width:700px){.hs-f{grid-template-columns:1fr}.hs-dlg .view iframe{height:66vh}.hs-hist th:nth-child(1),.hs-hist td:nth-child(1){display:none}.hs-dlg .tools .btn{flex:1}}
`;
document.head.appendChild(css);

/* =====================================================================
   1. KHUNG THÔNG TIN HỌC SINH TRONG MÀN HÌNH BẮT ĐẦU LÀM BÀI
   ===================================================================== */
function boxHtml(e){
  const a=acc();
  if(a){
    const lam=(H.list||[]).filter(b=>b.made===e.ma);
    const best=lam.length?Math.max(...lam.map(b=>parseFloat(String(b.diem).replace(",","."))||0)):null;
    return `<div class="hs-box" id="hsBox">
      <div class="hs-me"><span>👤 <span class="nm">${esc(a.ten)}</span></span><span class="tag">${esc(a.ma)}</span>${a.gm?`<span>📧 ${esc(a.gm)}</span>`:""}<button type="button" class="hs-doitk" id="hsDoi" title="Bạn khác dùng chung máy: đăng xuất rồi đăng nhập lại từ đầu">🔄 Đăng nhập tài khoản khác</button></div>
      ${e.vip&&thieuGm(a)?gpThemHtml(a):""}
      ${lam.length?(e.vip?vipDoneHtml(e,lam):`<div class="hs-done">✔ Em đã làm đề này <b>${lam.length}</b> lần, điểm cao nhất <b>${vn(best)}</b>. <button type="button" class="hs-link" data-hsxem="${esc(lam[0].id)}">Xem lại bài làm gần nhất</button></div>`):""}
      ${e.vip?vipPassHtml(e):""}
      <input type="hidden" id="exName" value="${esc(a.ten)}"><input type="hidden" id="exLop" value="">
    </div>`;
  }
  return `<div class="hs-box" id="hsBox">${dnForm("hs")}</div>`;
}
/* =====================================================================
   BẢN 174 – ĐĂNG NHẬP MỚI: HỌC SINH VIP (mã số + họ tên + SĐT phụ huynh – theo danh sách thầy)
                           HỌC SINH TỰ DO (họ tên + ngày sinh + Gmail PH + SĐT PH – máy chủ cấp mã)
   ===================================================================== */
function dnMode(){ return H.mode==="vip"||H.mode==="td"?H.mode:((X&&X.ex&&X.ex.vip)||/^\d{2}-\d{4}$/.test(CU.ma||"")?"vip":"td"); }
function nsSel(px){
  const y=new Date().getFullYear(), o=(a,b,t)=>{ let h=`<option value="">${t}</option>`; for(let i=a;i!==b;i+=(a<b?1:-1)) h+=`<option value="${i}">${i}</option>`; return h; };
  return `<div class="hs-ns"><select id="${px}NsD" aria-label="Ngày sinh">${o(1,32,"Ngày")}</select><select id="${px}NsM" aria-label="Tháng sinh">${o(1,13,"Tháng")}</select><select id="${px}NsY" aria-label="Năm sinh">${o(y-5,y-31,"Năm")}</select></div>`;
}
function dnForm(px){
  const mode=dnMode();
  return `<div class="hs-h"><b>Đăng nhập để làm bài</b>
      <div class="hs-tabs"><button type="button" data-hsmode="vip" class="${mode==="vip"?"on":""}">👑 Học sinh VIP</button><button type="button" data-hsmode="td" class="${mode==="td"?"on":""}">🎓 Học sinh tự do</button></div></div>
    ${mode==="vip"?`<div class="hs-f">
      <div><label for="${px}Ma">Mã số thầy cấp</label><input id="${px}Ma" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="VD: ${MA_VD}" value="${/^\d{2}-\d{4}$/.test(CU.ma||"")?esc(CU.ma):""}"><small>Mã số thầy đã cấp cho em.</small></div>
      <div><label for="${px}Ten">Họ và tên</label><input id="${px}Ten" autocomplete="name" placeholder="VD: Nguyễn Văn An" value="${/^\d{2}-\d{4}$/.test(CU.ma||"")?esc(CU.ten||""):""}"><small>Đúng như thầy ghi trong danh sách, có dấu.</small></div>
      <div class="full"><label for="${px}Sdt">Số điện thoại phụ huynh (bố hoặc mẹ)</label><input id="${px}Sdt" type="tel" inputmode="tel" autocomplete="off" maxlength="14" placeholder="VD: 0912345678"><small>Số đã đăng ký với thầy.</small></div>
      <div><label for="${px}Gm">Gmail của học sinh <b class="bb">*bắt buộc</b></label><input id="${px}Gm" type="email" autocomplete="email" placeholder="VD: tenem@gmail.com" value="${esc(CU.gm||"")}"><small>${GM_N}</small></div>
      <div><label for="${px}Gp">Gmail của phụ huynh <b class="bb">*bắt buộc</b></label><input id="${px}Gp" type="email" autocomplete="off" placeholder="VD: tenbo.me@gmail.com"><small>${GP_N}</small></div>
    </div>`:`<div class="hs-f">
      <div><label for="${px}Ten">Họ và tên</label><input id="${px}Ten" autocomplete="name" placeholder="VD: Nguyễn Văn An"><small>Ghi đầy đủ họ và tên, có dấu, không viết tắt.</small></div>
      <div><label>Ngày sinh</label>${nsSel(px)}<small>Em bấm chọn ngày, tháng, năm.</small></div>
      <div><label for="${px}Gp">Gmail của phụ huynh <b class="bb">*bắt buộc</b></label><input id="${px}Gp" type="email" autocomplete="off" placeholder="VD: tenbo.me@gmail.com"><small>Để bố mẹ nhận được kết quả mỗi tuần khi em làm bài.</small></div>
      <div><label for="${px}Sdt">SĐT phụ huynh <b class="bb">*bắt buộc</b></label><input id="${px}Sdt" type="tel" inputmode="tel" autocomplete="off" maxlength="14" placeholder="VD: 0912345678"><small>Số của bố hoặc mẹ.</small></div>
      <div class="full"><small>Em chỉ ghi danh 1 lần, lần sau vào là làm bài luôn. Sang máy khác thì ghi lại đúng họ tên, ngày sinh, SĐT phụ huynh là nhận lại tài khoản cũ.</small></div>
    </div>`}
    ${px==="hs"&&X&&X.ex&&X.ex.vip?vipPassHtml(X.ex):""}
    <div class="hs-msg" id="${px}Msg"></div>`;
}
async function dnGui(px){
  const mode=dnMode(), g=id=>document.getElementById(px+id);
  const msg=t=>{ const n=g("Msg"); if(n) n.textContent=t||""; };
  const bad=(id,t)=>{ const i=g(id); if(i){ i.classList.add("bad"); i.focus(); } msg(t); return false; };
  msg("");
  const tI=g("Ten"); tI.value=chuanTen(tI.value); const lt=loiTen(tI.value); if(lt) return bad("Ten",lt);
  const sdt=String((g("Sdt")||{}).value||"").replace(/\D/g,"");
  const pI=g("Gp"); pI.value=pI.value.trim().toLowerCase(); const lp=loiGmail(pI.value,1);
  let body;
  if(mode==="vip"){
    const maI=g("Ma"), ma=fmtMa(maI.value); maI.value=ma;
    if(!MA_RE.test(ma)) return bad("Ma","Mã số dạng "+MA_VD+" (thầy đã cấp cho em).");
    if(!/^0\d{9,10}$/.test(sdt)) return bad("Sdt","Số điện thoại phụ huynh gồm 10 chữ số, ví dụ 0912345678.");
    const gI=g("Gm"); gI.value=gI.value.trim().toLowerCase(); const lg=loiGmail(gI.value); if(lg) return bad("Gm",lg);
    if(lp) return bad("Gp",lp);
    body={a:"hs_vip",ma,ten:tI.value,sdt,gmail:gI.value,gmailPh:pI.value};
  }else{
    const d=g("NsD").value, m=g("NsM").value, y=g("NsY").value;
    if(!d||!m||!y) return bad(!d?"NsD":!m?"NsM":"NsY","Em chọn đủ ngày, tháng, năm sinh nhé.");
    if(+d>new Date(+y,+m,0).getDate()) return bad("NsD","Tháng "+m+"/"+y+" không có ngày "+d+".");
    if(lp) return bad("Gp",lp);
    if(!/^0\d{9,10}$/.test(sdt)) return bad("Sdt","Số điện thoại phụ huynh gồm 10 chữ số, ví dụ 0912345678.");
    const ns=String(d).padStart(2,"0")+"/"+String(m).padStart(2,"0")+"/"+y;
    body={a:"hs_td",ten:tI.value,ns,sdt,gmailPh:pI.value};
    if(!confirm(`Em kiểm tra lại thông tin:\n\nHọ và tên: ${tI.value}\nNgày sinh: ${ns}\nGmail phụ huynh: ${pI.value}\nSĐT phụ huynh: ${sdt}\n\nĐúng thì bấm OK.`)) return false;
  }
  let j=null;
  try{ j=await apiPost(body); }catch(err){ msg("Mạng chập chờn, chưa đăng nhập được. Em bấm lại nhé."); return false; }
  if(!j||!j.ok){ if(j&&j.o){ const map={ma:"Ma",ten:"Ten",sdt:"Sdt",gm:"Gm",gp:"Gp",ns:"NsD"}; const i=g(map[j.o]); if(i) i.classList.add("bad"); } msg((j&&j.error)||"Chưa đăng nhập được, em thử lại nhé."); return false; }
  setAcc(j.hs); H.list=j.bai||[]; H.luot=j.luot||null; paintBar();
  toast(j.moi?"✔ Ghi danh xong – mã số của em là "+j.hs.ma:"✔ Chào "+j.hs.ten+"!");
  return true;
}
function note(id,txt,cls){ const n=document.getElementById(id); if(n){ n.textContent=txt; n.className=cls||""; } }
function paintBox(){
  const panel=$1("#exBody .ex-panel"); if(!panel||!X||!X.ex||X.deadline) return;
  const old=$1("#hsBox"); const html=boxHtml(X.ex);
  if(old){ old.outerHTML=html; }
  else{
    const row=panel.querySelector(".row2");
    if(row){ row.insertAdjacentHTML("beforebegin",html); row.remove(); }
    else{ const acts=panel.querySelector(".acts:last-of-type"); if(acts) acts.insertAdjacentHTML("beforebegin",html); }
  }
  const st=$1("#exStart"); if(st&&!acc()) st.textContent=dnMode()==="vip"?"▶ Đăng nhập và làm bài":"▶ Ghi danh và làm bài";
}
const _openExam=openExam;
openExam=function(e){
  _openExam(e);
  if(X&&X.ex===e&&!X.done){ paintBox(); if(acc()&&!H.list) taiDs().then(()=>{ if(X&&X.ex===e&&!X.deadline) paintBox(); }); }
};

/* kiểm tra ngay khi gõ */
document.addEventListener("input",ev=>{
  const t=ev.target; if(!t||!t.id) return;
  if(t.id==="hsMa"||t.id==="hdMa"){ const v=fmtMa(t.value); if(v!==t.value) t.value=v; t.classList.remove("bad","ok"); clearTimeout(H.tKt);
  }
  if(t.id==="hsTen"||t.id==="hsGm"||t.id==="hsGp"||t.id==="hsGpThem"||t.id==="hsGmThem"){ t.classList.remove("bad"); }
});
document.addEventListener("focusout",ev=>{
  const t=ev.target; if(!t||!t.id) return;
  if((t.id==="hsTen"||t.id==="hdTen")&&t.value.trim()){ t.value=chuanTen(t.value); const l=loiTen(t.value); t.classList.toggle("bad",!!l); note("hsTenN",l||"Ghi đầy đủ họ và tên, có dấu, không viết tắt.",l?"err":""); }
  if(t.id==="hsGmThem"&&t.value.trim()){ t.value=t.value.trim().toLowerCase(); const l=loiGmail(t.value); t.classList.toggle("bad",!!l); note("hsGmThemN",l||GM_N,l?"err":""); }
  if(t.id==="hsGm"&&t.value.trim()){ t.value=t.value.trim().toLowerCase(); const l=loiGmail(t.value); t.classList.toggle("bad",!!l); note("hsGmN",l||GM_N,l?"err":""); }
  if((t.id==="hsGp"||t.id==="hsGpThem")&&t.value.trim()){ t.value=t.value.trim().toLowerCase(); const l=loiGmail(t.value,1); t.classList.toggle("bad",!!l); note(t.id+"N",l||GP_N,l?"err":""); }
});
document.addEventListener("click",ev=>{
  const m=ev.target.closest("[data-hsmode]"); if(m){ H.mode=m.dataset.hsmode; if(m.closest("#hsOv")) moDn(); else paintBox(); return; }
  if(ev.target.closest("#hsGpLuu")){ luuGp(); return; }
  if(ev.target.closest("#hsDoi")){ if(confirm("Đăng xuất mã số "+(acc()||{}).ma+" trên máy này để đăng nhập tài khoản khác (điền lại từ đầu)?")){ dangXuatHet(); paintBox(); } return; }
},false);

/* (bản 91) đề miễn phí không hỏi Gmail; vào đề VIP mà mã số chưa có Gmail học sinh / phụ huynh thì bổ sung 1 lần */
function gpThemHtml(a){
  const cs=a.gs===false||(a.gs===undefined&&!a.gm), cp=a.gp===false;
  return `<div class="hs-f" id="hsGpBox" style="margin-top:8px">
    ${cs?`<div class="full"><label for="hsGmThem">Gmail của học sinh</label><input id="hsGmThem" type="email" autocomplete="email" placeholder="VD: tenem@gmail.com"><small id="hsGmThemN">${GM_N}</small></div>`:""}
    ${cp?`<div class="full"><label for="hsGpThem">Gmail của phụ huynh</label><input id="hsGpThem" type="email" autocomplete="off" placeholder="VD: tenbo.me@gmail.com"><small id="hsGpThemN">${GP_N}</small></div>`:""}
    <div class="full"><button type="button" class="btn btn-gold" id="hsGpLuu">Lưu Gmail</button> <small id="hsGpMsg" style="display:inline">Đề VIP cần Gmail của em và của phụ huynh để gửi báo cáo kết quả.</small></div></div>`;
}
async function luuGp(silent){
  const a=acc(), b=$1("#hsGpLuu"), gI=$1("#hsGmThem"), pI=$1("#hsGpThem"); if(!a||(!gI&&!pI)) return false;
  const body={a:"hs_ph",ma:a.ma}, dong=[];
  if(gI){ gI.value=gI.value.trim().toLowerCase(); const l=loiGmail(gI.value); if(l){ gI.classList.add("bad"); note("hsGmThemN",l,"err"); gI.focus(); return false; } body.gmail=gI.value; dong.push("Gmail của học sinh: "+gI.value); }
  if(pI){ pI.value=pI.value.trim().toLowerCase(); const l=loiGmail(pI.value,1); if(l){ pI.classList.add("bad"); note("hsGpThemN",l,"err"); pI.focus(); return false; } body.gmailPh=pI.value; dong.push("Gmail của phụ huynh: "+pI.value); }
  if(!silent&&!confirm(dong.join("\n")+"\n\nĐúng thì bấm OK.")) return false;
  if(b) b.disabled=true;
  /* bản 94: lưu được hay không thì Gmail đã nhập hợp lệ cũng được nhớ trên máy – KHÔNG chặn em vào làm đề VIP */
  const daNhap=Object.assign({},a,{gm:body.gmail||a.gm});
  const nho=()=>lsSet(CHO,{ma:a.ma,gmail:body.gmail||"",gmailPh:body.gmailPh||""});
  try{
    const j=await apiPost(body);
    if(j&&j.ok){ setAcc(Object.assign({},a,{gm:j.gm||body.gmail||a.gm,gs:true,gp:true})); if(!silent) toast("✔ Đã lưu Gmail"); paintBox(); return true; }
    nho(); setAcc(daNhap); paintBox(); toast("Đã ghi nhận Gmail trên máy này – web sẽ tự gửi lại lên hệ thống. Em vào làm bài được rồi.");
    return true;
  }catch(err){ nho(); setAcc(daNhap); paintBox(); toast("Mạng chập chờn: Gmail đã ghi nhận trên máy này. Em vào làm bài được rồi."); return true; }
  finally{ const b2=$1("#hsGpLuu"); if(b2) b2.disabled=false; }
}
async function dangNhap(){                    // bản 174: làm mới danh sách bài bằng vé đăng nhập
  const a0=acc(); if(!a0) throw new Error("Em đăng nhập nhé."); await guiCho();
  const j=await apiGet({a:"hs_dn",ma:a0.ma});
  if(!j||!j.ok){ if(j&&j.khong) setAcc(null); throw new Error((j&&j.error)||"Không vào được, em thử lại nhé."); }
  setAcc(j.hs); H.list=j.bai||[]; H.luot=j.luot||null; paintBar(); return j;
}
async function guiForm(){ return dnGui("hs"); }
const _startExam=startExam;
startExam=async function(resume){
  if(X&&X.ex&&!X.deadline&&!acc()){
    if(H.busy) return; H.busy=true; const st=$1("#exStart"), t0=st&&st.textContent; if(st){ st.disabled=true; st.textContent="Đang kiểm tra…"; }
    let ok=false; try{ ok=await guiForm(); }finally{ H.busy=false; if(st){ st.disabled=false; st.textContent=t0; } }
    if(!ok) return;
    paintBox();
  }
  const a=acc(); if(a){ ["exName","exLop"].forEach(id=>{ if(!document.getElementById(id)){ const i=document.createElement("input"); i.type="hidden"; i.id=id; (($1("#exBody .ex-panel"))||document.body).appendChild(i); } }); $1("#exName").value=a.ten; }
  return _startExam(resume);
};

/* nộp bài xong: lưu bài theo mã số + máy chủ tự gửi PDF kết quả về Gmail */
const _finish=finishSubmit;
finishSubmit=function(auto){
  const x=X, a=acc();
  if(a&&x&&!x.hsXem){ x.hsLuu={dang:true}; }
  _finish(auto);
  if(!a||!x||x.hsXem) return;
  luuBai(x,a,0);
};
/* bản 174 (sửa bản 228): bài bị TỰ NỘP DO VI PHẠM (đề miễn phí) → hiện ngay nút "Làm lại đề này", không giới hạn số lần */
function nutLamLaiVp(x,j){
  if(!x||!x.cheat||!x.ex||isVip(x.ex)||!j||!j.ok) return;
  const vp=j.vp||0, max=j.vpMax||3, con=Math.max(0,(j.duoc||1)-(j.da||1));
  const z=$1("#exZalo"); if(!z) return;
  const cu=$1("#exAgain"); if(cu) cu.remove();
  const old=$1("#hsVpNote"); if(old) old.remove();
  /* bản 228: đề miễn phí bị chấm cưỡng bức (vi phạm 3 lần) → luôn được làm lại, chỉ cần bấm "Làm lại đề này" */
  if(con>0) z.insertAdjacentHTML("beforebegin",`<button class="btn btn-gold" id="exAgain">↻ Làm lại đề này</button>`);
  z.closest(".acts").insertAdjacentHTML("afterend",`<div class="vip-st ${con>0?"i":"k"}" id="hsVpNote" style="text-align:center">${con>0
    ?`Bài bị chấm cưỡng bức vì vi phạm 3 lần nên điểm chỉ tính các câu em đã làm. Em bấm <b>↻ Làm lại đề này</b> để làm lại từ đầu – lần này làm tập trung, không chuyển tab nhé!`
    :`Muốn làm lại, em nhắn thầy (Zalo 0365.201.693).`}</div>`);
}
async function luuBai(x,a,lan){
  const body={a:"hs_luu",ma:a.ma,made:x.ex.ma,hoten:x.name||a.ten,ans:x.ans||{},perm:x.perm||{},giay:Math.max(0,Math.round(((x.end||Date.now())-(x.start||Date.now()))/1000)),cheat:x.cheat||""};
  let j=null;
  try{ j=await apiPost(body); }catch(err){}
  if((!j||(!j.ok&&j.busy))&&lan<3){ await new Promise(r=>setTimeout(r,2500*(lan+1))); return luuBai(x,a,lan+1); }
  x.hsLuu=j&&j.ok?Object.assign({},j,{dangMail:false,mail:false,khongMail:true}):{loi:(j&&j.error)||"Mạng chập chờn nên chưa lưu được bài lên máy chủ."};
  if(j&&j.ok&&j.duoc){ H.luot=H.luot||{}; H.luot[x.ex.ma]={da:j.da,duoc:j.duoc,vp:j.vp||0,vpMax:j.vpMax||3}; }
  H.list=null; taiDs();
  if(X===x){ veMail(); nutLamLaiVp(x,j); }      // bản 91: đề miễn phí không gửi Gmail (giữ hạn mức thư cho đề VIP)
}
function b64(blob){ return new Promise((ok,no)=>{ const r=new FileReader(); r.onload=()=>ok(String(r.result).split(",")[1]||""); r.onerror=no; r.readAsDataURL(blob); }); }
async function guiPdf(x,a,id){
  let pdf="";
  try{ const blob=await pdfBlob(rpInner(x)); if(blob&&blob.size<9e6) pdf=await b64(blob); }catch(err){ console.warn("Tạo PDF gửi Gmail:",err); }
  let j=null;
  for(let lan=0;lan<3&&!j;lan++){
    try{ j=await apiPost({a:"hs_mail",ma:a.ma,id,pdf,ten:tenFileX(x,a)}); }catch(err){ await new Promise(r=>setTimeout(r,3000*(lan+1))); }
  }
  x.hsLuu=Object.assign({},x.hsLuu,{dangMail:false},j&&j.ok?{mail:!!j.mail,gm:j.gm||x.hsLuu.gm,loiMail:j.loiMail}:{mail:false,loiMail:(j&&j.error)||"mạng chập chờn"});
  if(X===x) veMail();
}
function mailHtml(){
  const a=acc(), s=X.hsLuu;
  if(X.hsXem) return `<div class="hs-mail" id="hsMail">📋 Em đang xem lại bài làm ngày <b>${esc(ngay(X.hsXem.t))}</b>${a?` · Mã số <b>${esc(a.ma)}</b>`:""}.</div>`;
  if(!s||!a) return "";
  if(s.dang) return `<div class="hs-mail warn" id="hsMail">⏳ Đang lưu bài theo mã số <b>${esc(a.ma)}</b>…</div>`;
  if(s.dangMail) return `<div class="hs-mail warn" id="hsMail">✔ Bài làm đã lưu theo mã số <b>${esc(a.ma)}</b>. ⏳ Đang tạo file PDF báo cáo kết quả và gửi về Gmail <b>${esc(s.gm||a.gm||"")}</b>… em đừng đóng trang nhé.</div>`;
  if(s.loi) return `<div class="hs-mail warn" id="hsMail">⚠ ${esc(s.loi)} Em bấm “Xem file” để tải kết quả về máy nhé.</div>`;
  if(s.mail) return `<div class="hs-mail" id="hsMail">📧 File PDF báo cáo kết quả đã được gửi về Gmail <b>${esc(s.gm||a.gm||"")}</b>. Bài làm đã lưu theo mã số <b>${esc(a.ma)}</b>: lần sau em nhập mã là xem lại được.</div>`;
  if(s.khongMail) return `<div class="hs-mail" id="hsMail">✔ Bài làm đã lưu theo mã số <b>${esc(a.ma)}</b>: lần sau em nhập mã là xem lại được. Em bấm “Xem file” để tải về hoặc chia sẻ báo cáo kết quả.</div>`;
  return `<div class="hs-mail warn" id="hsMail">Bài làm đã lưu theo mã số <b>${esc(a.ma)}</b>: lần sau em nhập mã là xem lại được.${s.loiMail?` Chưa gửi được Gmail (${esc(s.loiMail)}) – em bấm “Xem file” để tải kết quả về.`:""}</div>`;
}
function veMail(){ const m=$1("#hsMail"), h=mailHtml(); if(m&&h) m.outerHTML=h; }

/* =====================================================================
   2. MÀN HÌNH KẾT QUẢ: CHỈ 1 NÚT "XEM FILE"
   ===================================================================== */
const _resultHtml=resultHtml;
resultHtml=function(){
  const t=document.createElement("template"); t.innerHTML=_resultHtml();
  const q=s=>t.content.querySelectorAll(s);
  q("#exZalo,#exPrint,#rpPdf,#rpPrint").forEach(b=>b.remove());
  q(".ld-files,.ld-unlock .acts,.ld-note .acts").forEach(b=>b.remove());
  q("p > a[target=_blank]").forEach(a=>{ if(/PDF/.test(a.textContent)) a.parentElement.remove(); });
  q(".acts").forEach(d=>{ if(!d.children.length) d.remove(); });
  q(".rp-screen").forEach(d=>{ const h=d.previousElementSibling; if(h&&h.classList.contains("ex-part")) h.remove(); d.remove(); });
  q(".ld-unlock span").forEach(s=>{ s.textContent="Lời giải từng câu nằm ngay bên dưới. File đề và đáp án chi tiết của cả đề em xem trong nút “Xem file”."; });
  const again=t.content.querySelector("#exAgain");
  if(again){
    again.insertAdjacentHTML("beforebegin",`<button type="button" class="btn btn-navy" id="hsFile">📂 Xem file${files().length>1?" (kết quả, đề, đáp án)":" kết quả"}</button>`);
    if(X.hsXem) again.insertAdjacentHTML("afterend",`<button type="button" class="btn btn-line" id="hsDs">📋 Các bài đã làm</button>`);
  }
  const panel=t.content.querySelector(".ex-panel");
  if(panel){
    const a=acc(), info=mailHtml();
    const h3=panel.querySelector("h3");
    if(h3&&a) h3.insertAdjacentHTML("beforeend",` <small style="font-size:15px;color:var(--gold-deep)">· ${esc(a.ma)}</small>`);
    if(info){ const sc=panel.querySelector(".score"); if(sc) sc.insertAdjacentHTML("beforebegin",info); else panel.insertAdjacentHTML("beforeend",info); }
  }
  const d=document.createElement("div"); d.appendChild(t.content.cloneNode(true)); return d.innerHTML;
};

/* ---------- hộp xem file ---------- */
function dlg(){
  let o=$1("#hsOv"); if(o) return o;
  o=document.createElement("div"); o.id="hsOv"; o.className="hs-ov"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true");
  o.innerHTML=`<div class="hs-dlg"><div class="top"><b id="hsOvT">Xem file</b><button type="button" class="hs-x" id="hsOvX">✕ Đóng</button></div>
    <div class="tabs" id="hsOvTabs"></div><div class="tools" id="hsOvTools"></div><div class="view" id="hsOvV"></div></div>`;
  document.body.appendChild(o);
  o.addEventListener("click",ev=>{ if(ev.target===o||ev.target.closest("#hsOvX")) dong(); });
  return o;
}
function dong(){ const o=$1("#hsOv"); if(!o) return; o.classList.remove("on"); const v=$1("#hsOvV"); if(v) v.innerHTML=""; }
document.addEventListener("keydown",ev=>{ if(ev.key==="Escape"&&$1("#hsOv.on")){ ev.stopImmediatePropagation(); dong(); } },true);

function files(){
  const e=X.ex, f=[{k:"kq",t:"📊 Kết quả bài làm"}];
  if(e.links&&e.links.view) f.push({k:"de",t:"📄 Đề thi (PDF)",L:e.links});
  if(e.daLinks&&e.daLinks.view) f.push({k:"da",t:"📖 Đáp án chi tiết (PDF)",L:e.daLinks});
  return f;
}
function tenFileX(x,a){ return "Ket-qua-"+fileName(((a&&a.ma)||"")+"-"+(x.name||"hoc-sinh")+"-"+x.ex.ten); }
function tenFile(){ return tenFileX(X,acc()); }
function tg(x){ const s=Math.max(0,Math.round(((x.end||0)-(x.start||0))/1000)); return Math.floor(s/60)+" phút "+(s%60)+" giây"+(x.cheat?" (TỰ NỘP: "+x.cheat+")":""); }
function rpInner(x){
  x=x||X;
  const t=document.createElement("template"); t.innerHTML=reportDoc(x.ex,x.name,x.lop,x.res,tg(x),x.end);
  const a=acc(); if(a) t.content.querySelectorAll("td").forEach(td=>{ if(/^\s*Lớp:/.test(td.textContent)) td.innerHTML=`Mã số: <b>${esc(a.ma)}</b>`; });
  const d=document.createElement("div"); d.appendChild(t.content.cloneNode(true));
  const id=(x.hsLuu&&x.hsLuu.id)||(x.hsXem&&x.hsXem.id)||(x.vipKq&&x.vipKq.id)||"";
  let link="";
  if(a&&id&&typeof window.rpLink==="function"){
    const u="https://toanthayphung.vn/luyen-de/"+(x.ex.slug||slugify(x.ex.ten))+"?ma="+encodeURIComponent(a.ma)+(isVip(x.ex)?"&bai="+encodeURIComponent(id)+"&kp=1":"&xem="+encodeURIComponent(id));
    link=window.rpLink(u,isVip(x.ex));
  }
  return d.innerHTML.replace("<!--RPLINK-->",link);
}
/* bản 86: co khung báo cáo bằng transform (zoom trên điện thoại làm chữ chồng chéo) */
function vuaKhung(){
  const v=$1("#hsOvV"), pg=v&&v.querySelector(".rp-page"); if(!pg) return;
  let wr=pg.parentElement; if(!wr.classList.contains("rp-fit")){ wr=document.createElement("div"); wr.className="rp-fit"; pg.parentNode.insertBefore(wr,pg); wr.appendChild(pg); }
  pg.style.zoom=""; pg.style.transform=""; wr.style.width=""; wr.style.height="";
  const w=v.clientWidth-16; if(w<=0) return;
  const s=w<794?w/794:1;
  wr.style.width=Math.floor(794*s)+"px";
  if(s<1){ pg.style.transform="scale("+s.toFixed(4)+")"; wr.style.height=Math.ceil(pg.offsetHeight*s)+"px"; }
}
window.addEventListener("resize",()=>{ if($1("#hsOv.on")) vuaKhung(); });
function moFile(k){
  const o=dlg(), F=files(), f=F.find(x=>x.k===k)||F[0];
  $1("#hsOvT").textContent=X.ex.ten;
  $1("#hsOvTabs").innerHTML=F.length>1?F.map(x=>`<button type="button" data-hsf="${x.k}" class="${x.k===f.k?"on":""}">${x.t}</button>`).join(""):"";
  $1("#hsOvTools").innerHTML=`<button type="button" class="btn btn-gold" id="hsTai">⬇ Tải về</button><button type="button" class="btn btn-line" id="hsShare">↗ Chia sẻ</button>`;
  const v=$1("#hsOvV");
  if(f.k==="kq"){ v.innerHTML=rpInner(); typeset(v); if(window.qrFill) window.qrFill(v); }
  else{ const L=f.L; v.innerHTML=`<iframe title="${esc(f.t)}" allow="fullscreen" src="${esc(L.preview||L.view)}"></iframe>`; }
  o.dataset.k=f.k; o.classList.add("on"); requestAnimationFrame(vuaKhung); setTimeout(vuaKhung,500); setTimeout(vuaKhung,1500);
}
document.addEventListener("click",ev=>{
  if(ev.target.closest("#hsFile")){ if(X&&X.res) moFile("kq"); return; }
  if(ev.target.closest("#hsDs")){ moDs(); return; }
  const tb=ev.target.closest("[data-hsf]"); if(tb){ moFile(tb.dataset.hsf); return; }
  const xm=ev.target.closest("[data-hsxem]"); if(xm){ xemLai(xm.dataset.hsxem); return; }
  if(ev.target.closest("#hsTai")){ taiVe(); return; }
  if(ev.target.closest("#hsShare")){ chiaSe(); return; }
  if(ev.target.closest("#hsBarDs")){ moDs(); return; }
  if(ev.target.closest("#hsBarDn")){ moDn(); return; }
  if(ev.target.closest("#hsBarOut")){ if(confirm("Đăng xuất mã số "+(acc()||{}).ma+" trên máy này để đăng nhập tài khoản khác (điền lại từ đầu)?")){ dangXuatHet(); paintBar(); moDn(); } return; }
},true);

async function pdfBlob(inner){
  if(typeof window.pdfMake==="function") return window.pdfMake(inner,{blob:true,fname:"ket-qua"});
  try{ if(!window.BCPDF) await loadScript("/assets/bao-cao-pdf.js?v=243"); return await window.BCPDF.make(inner,{blob:true,fname:"ket-qua"}); }catch(err){ console.warn("PDF chữ thật lỗi – dùng cách cũ",err); }   // bản 178
  if(!window.html2pdf) await loadScript("https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js");
  const host=document.createElement("div"); host.style.cssText="position:fixed;left:-10000px;top:0;width:794px;background:#fff"; host.innerHTML=inner; document.body.appendChild(host);
  typeset(host); await new Promise(r=>setTimeout(r,800));
  try{
    return await html2pdf().set({margin:[8,8,10,8],image:{type:"jpeg",quality:0.95},html2canvas:{scale:Math.max(1,Math.min(2,Math.sqrt(1.2e7/(794*Math.max(1,host.scrollHeight))))),useCORS:true,backgroundColor:"#ffffff",scrollX:0,scrollY:0},
      jsPDF:{unit:"mm",format:"a4",orientation:"portrait"},pagebreak:{mode:["css","legacy"],avoid:["tr",".rp-2",".rp-sign",".rp-info","h4"]}}).from(host.firstElementChild).outputPdf("blob");
  }finally{ host.remove(); }
}
function taiVe(){
  const k=$1("#hsOv").dataset.k;
  if(k==="kq"){ pdfHtml(tenFile(),rpInner()); return; }
  const f=files().find(x=>x.k===k); if(!f) return;
  window.open(f.L.down||f.L.view,"_blank","noopener");
}
async function chiaSe(){
  const k=$1("#hsOv").dataset.k, e=X.ex, link=location.origin+"/luyen-de/"+e.slug;
  if(k==="kq"){
    toast("Đang tạo file PDF để chia sẻ…");
    try{
      const blob=await pdfBlob(rpInner()), file=new File([blob],tenFile()+".pdf",{type:"application/pdf"});
      if(navigator.canShare&&navigator.canShare({files:[file]})){ await navigator.share({files:[file],title:"Kết quả luyện đề – "+e.ten,text:"Kết quả luyện đề "+e.ten+" – toanthayphung.vn"}); return; }
      const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      toast("✔ Đã tải file PDF – em gửi file này qua Zalo, Messenger cho bố mẹ, thầy cô nhé");
    }catch(err){ if(err&&err.name==="AbortError") return; toast("Chưa chia sẻ được – em bấm “Tải về” rồi gửi file nhé"); }
    return;
  }
  const t=(k==="da"?"Đáp án chi tiết ":"Đề ")+e.ten+" – làm online, chấm điểm ngay tại toanthayphung.vn";
  try{ if(navigator.share){ await navigator.share({title:e.ten,text:t,url:link}); return; } }catch(err){ if(err&&err.name==="AbortError") return; }
  try{ await navigator.clipboard.writeText(link); toast("✔ Đã sao chép link đề – dán vào Zalo, Facebook để chia sẻ"); }catch(err){ window.prompt("Sao chép link đề:",link); }
}

/* =====================================================================
   3. DANH SÁCH BÀI ĐÃ LÀM + XEM LẠI BÀI
   ===================================================================== */
async function taiDs(){
  const a=acc(); if(!a) return [];
  await guiCho();
  try{ const j=await apiGet({a:"hs_dn",ma:a.ma}); if(j&&j.ok){ H.list=j.bai||[]; H.luot=j.luot||null; if(j.hs) setAcc(j.hs); H.list=j.bai||[]; paintBar(); } else if(j&&j.khong){ setAcc(null); } }catch(err){}
  return H.list||[];
}
function moDn(){
  const o=dlg(); $1("#hsOvT").textContent="Đăng nhập học sinh"; $1("#hsOvTabs").innerHTML=""; $1("#hsOvTools").innerHTML="";
  $1("#hsOvV").innerHTML=`<div class="pad"><div class="hs-box" style="max-width:640px;margin:10px auto">${dnForm("hd")}
    <div class="acts" style="margin-top:10px"><button type="button" class="btn btn-gold" id="hsDnGo">${dnMode()==="vip"?"🔑 Đăng nhập":"✍ Ghi danh / vào lại"}</button></div></div></div>`;
  o.dataset.k=""; o.classList.add("on");
  const i=$1("#hdMa")||$1("#hdTen"); if(i) i.focus();
  $1("#hsDnGo").onclick=async()=>{ const b=$1("#hsDnGo"); b.disabled=true; try{ if(await dnGui("hd")) moDs(); }finally{ b.disabled=false; } };
}
async function moDs(){
  const a=acc(); if(!a){ moDn(); return; }
  const o=dlg(); $1("#hsOvT").textContent="Bài đã làm – "+a.ten+" ("+a.ma+")"; $1("#hsOvTabs").innerHTML=""; $1("#hsOvTools").innerHTML="";
  const v=$1("#hsOvV"); v.innerHTML=`<div class="pad">Đang tải danh sách bài…</div>`; o.dataset.k=""; o.classList.add("on");
  const L=await taiDs();
  if(!$1("#hsOv.on")) return;
  v.innerHTML=`<div class="pad">${L.length?`<table class="hs-hist"><tr><th>Ngày làm</th><th>Đề</th><th>Điểm</th><th></th></tr>
    ${L.map(b=>`<tr><td class="c">${esc(ngay(b.t))}</td><td>${/^VIP\d/i.test(b.made||"")?'<span class="bdg vip" style="font-size:11px;padding:1px 7px">👑 VIP</span> ':""}${esc(b.ten||b.made)}${b.cheat?` <small style="color:#c62828">(tự nộp)</small>`:""}</td><td class="c"><b>${esc(b.diem)}</b></td>
      <td class="c">${/^VIP\d/i.test(b.made||"")?`<div class="hs-2n"><button type="button" class="btn btn-gold" data-hsxem="${esc(b.id)}">Xem lại</button><button type="button" class="btn btn-navy" data-kplam="${esc(b.id)}">🔁 Làm lại câu sai</button></div>`:`<button type="button" class="btn btn-gold" data-hsxem="${esc(b.id)}">Xem lại</button>`}</td></tr>`).join("")}</table>`
    :`<p>Em chưa có bài nào. Chọn một đề online và bắt đầu làm nhé!</p>`}</div>`;
}
async function xemLai(id){
  const a=acc(); if(!a) return moDn();
  const bv=(H.list||[]).find(b=>b.id===id); if(bv&&/^VIP\d/i.test(bv.made||"")) return vipXemLai(id);
  toast("Đang mở lại bài làm…");
  let j; try{ j=await apiGet({a:"hs_xem",ma:a.ma,id}); }catch(err){ toast("Mạng chập chờn – em thử lại nhé"); return; }
  if(!j||!j.ok){ toast((j&&j.error)||"Không mở được bài này"); return; }
  const b=j.bai, e=EXAMS.find(x=>x.ma===b.made);
  if(!e){ toast("Đề này hiện không còn trên web nên chưa xem lại được"); return; }
  dong();
  clearInterval(XTIMER);
  const s=+b.giay||0, m=String(b.t||"").match(/(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+)(?::(\d+))?/);
  const end=m?new Date(+m[3],+m[2]-1,+m[1],+m[4],+m[5],+(m[6]||0)).getTime():Date.now();
  X={ex:e,name:b.hoten||a.ten,lop:"",ans:b.ans||{},perm:b.perm||{},start:end-s*1000,end,deadline:1,done:true,cheat:b.cheat||"",hsXem:b};
  applyKeys(e,j); X.srv=j; X.res=grade();
  $1("#exTitle").textContent=e.ten; $1("#exSub").textContent="Xem lại bài làm · Lớp "+(e.lop||"–");
  $1("#exSubmit").style.display="none"; $1("#exTimer").classList.remove("warn"); $1("#exTimer").textContent=vn(X.res.score)+"/10";
  setUrl("/luyen-de/"+e.slug); document.title="Xem lại: "+e.ten+" – Toán Thầy Phùng";
  $1("#exam").classList.add("open"); document.body.style.overflow="hidden";
  renderExam(true); $1("#exBody").scrollTop=0;
}

/* =====================================================================
   4. ĐỀ VIP (bản 86) – máy chủ: DeVIP.gs trong dự án Apps Script chấm bài (LINK_APPS_SCRIPT)
   ===================================================================== */
const VIP={ busy:false, pass:"", msg:"" };
const isVip=e=>!!(e&&e.vip);
function vipUrl(){ return (typeof gsUrl==="function"?gsUrl():(CAU_HINH.LINK_APPS_SCRIPT||"")).trim(); }
async function vipPost(body){ const u=vipUrl(); if(!u) throw new Error("Web chưa nối máy chủ chấm bài.");
  const r=await fetch(u,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)}); return r.json(); }
function vipPassHtml(e){
  if(!e.vipLam) return `<div class="vip-st k">🔒 Đề VIP này đang KHOÁ – thầy chưa mở làm bài. Em quay lại sau nhé.</div>`;
  return `<div class="hs-f" style="margin-top:12px"><div class="full"><label for="hsPass">🔑 Pass làm bài (4 chữ số)</label>
    <input id="hsPass" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="Pass do thầy cung cấp" value="${esc(VIP.pass||"")}">
    <small>Đề VIP dành riêng cho thành viên VIP: em chỉ vào làm được khi có pass thầy cung cấp.</small></div></div><div class="hs-msg" id="vipMsg">${esc(VIP.msg||"")}</div>`;
}
function vipDoneHtml(e,lam){
  const b=lam[0];
  return `<div class="vip-st i">✔ Em đã làm đề VIP này (điểm <b>${esc(b.diem)}</b>). Mỗi mã số chỉ làm 1 lần – muốn làm lại em xin thầy cấp quyền làm lại cho mã của em.
    ${e.vipDaMo?` <button type="button" class="hs-link" data-hsxem="${esc(b.id)}">Xem lại bài làm, đáp án và lời giải</button>`:`<br>🔒 Đáp án và lời giải đang khoá${e.vipHen?`, mở lúc <b>${esc(e.vipHen)}</b>`:", thầy sẽ mở khi các bạn làm xong"}.`}</div>`;
}
document.addEventListener("input",ev=>{ const t=ev.target; if(t&&t.id==="hsPass"){ const v=t.value.replace(/\D/g,"").slice(0,4); if(v!==t.value) t.value=v; VIP.pass=v; t.classList.remove("bad"); } });

/* --- 4.1 tải danh sách đề VIP, chèn vào danh sách đề online --- */
function vipEx(d){
  const cnt={I:0,II:0,III:0}, qs=[];
  (d.parts||[]).forEach(p=>{ if(!cnt.hasOwnProperty(p)) return; cnt[p]++; qs.push({phan:p,cau:String(cnt[p]),id:p+"-"+cnt[p],nd:"",opts:["","","",""],da:"",lg:"",lgH:false,img:"",cd:"",dang:"",ct:"",md:"TH"}); });
  const e={ma:d.ma,ten:d.ten||d.ma,lop:String(d.lop||""),ct:d.ct||"",tg:+d.tg||90,pdf:"",note:d.note||"",dapan:"",muc:d.muc||"",date:parseDate(d.date),qs,idx:-1,
    vip:true,vipLam:!!d.lam,vipDaMo:!!d.daMo,vipHen:d.hen||"",secure:true,links:null,daLinks:null,cnt,max:cnt.I*PT.I+cnt.II*PT.II+cnt.III*PT.III,hasContent:true};
  return e;
}
async function vipLoad(){
  const u=vipUrl(); if(!u) return;
  let j=null; try{ j=await (await fetchTO(u+(u.includes("?")?"&":"?")+"vip=ds",45000)).json(); }catch(err){ try{ j=await (await fetchTO(u+(u.includes("?")?"&":"?")+"vip=ds",45000)).json(); }catch(e2){ return; } }   // bản 321: máy chủ chậm thì chờ lâu hơn + thử lại 1 lần
  if(!j||!j.ok||!Array.isArray(j.de)) return;
  const old=new Map(EXAMS.filter(isVip).map(e=>[e.ma,e]));
  EXAMS=EXAMS.filter(e=>!isVip(e));
  const used=new Set(EXAMS.map(e=>e.slug));
  const vipSo=d=>parseInt(String(d.ma||"").replace(/\D/g,""),10)||0;
  j.de.slice().sort((a,b)=>vipSo(b)-vipSo(a)).forEach(d=>{
    if(!/^VIP\d/i.test(d.ma||"")) return;
    const e=vipEx(d), o=old.get(e.ma)||(X&&X.ex&&X.ex.ma===e.ma?X.ex:null);   // bản 211: luôn giữ đề đang mở
    if(o&&X&&X.ex===o){ Object.assign(o,{vipLam:e.vipLam,vipDaMo:e.vipDaMo,vipHen:e.vipHen}); EXAMS.push(o); used.add(o.slug); return; }
    let k=slugify(e.ten), s=k, i=2; while(used.has(s)) s=k+"-"+(i++); used.add(s); e.slug=s; e.mucK=classifyExam(e);
    EXAMS.push(e);
  });
}
const _loadExams=loadExams;
loadExams=async function(){ await _loadExams(); try{ await vipLoad(); }catch(err){ console.warn("Đề VIP:",err); } };
/* thẻ đề: nhãn VIP + trạng thái */
const _exCard=exCard;
exCard=function(e){
  let h=_exCard(e); if(!isVip(e)) return h;
  const st=!e.vipLam?'<span class="bdg vipk">🔒 Đang khoá</span>':e.vipDaMo?'<span class="bdg vipo">🔓 Đã mở đáp án</span>':e.vipHen?`<span class="bdg">⏰ Đáp án mở: ${esc(e.vipHen)}</span>`:"";
  h=h.replace('<article class="doc ld-card">','<article class="doc ld-card vip">')
     .replace('<div class="badges">',`<div class="badges"><span class="bdg vip">👑 VIP · Dành riêng thành viên VIP</span>${st}`)
     .replace('>▶ Làm bài</button>','>👑 Làm bài VIP</button>');
  return h;
};
/* đề VIP luôn nằm đầu danh sách */
const _renderExams=renderExams;
/* (bản 90) đề VIP ra sau đứng đầu: VIP2, VIP1… */
const vipSoCard=c=>{ const m=String(c.textContent||"").match(/VIP\s*(\d+)/i); return m?+m[1]:0; };
renderExams=function(){ _renderExams(); const box=$1("#ldList"); if(!box) return; [...box.querySelectorAll(".ld-card.vip")].sort((a,b)=>vipSoCard(a)-vipSoCard(b)).forEach(c=>box.prepend(c)); };

/* --- 4.2 màn hình bắt đầu làm bài đề VIP --- */
const _openExam2=openExam;
openExam=function(e){
  VIP.msg="";
  _openExam2(e);
  if(!isVip(e)||!X||X.ex!==e||X.done) return;
  $1("#exSub").textContent="👑 Đề VIP · Lớp "+(e.lop||"–");
  const h3=$1("#exBody .ex-panel h3");
  if(h3&&!$1("#exBody .vip-ban")) h3.insertAdjacentHTML("afterend",`<div class="vip-ban">👑 <b>ĐỀ VIP – dành riêng thành viên VIP.</b> Em cần <b>pass</b> thầy cung cấp để vào làm.
    Mỗi em nhận <b>1 mã đề trộn riêng</b> (thứ tự câu và phương án khác nhau). Làm xong em <b>chỉ thấy điểm</b>;
    đáp án, lời giải và báo cáo chi tiết mở khi thầy cho phép${e.vipHen?` (dự kiến <b>${esc(e.vipHen)}</b>)`:""}, khi đó báo cáo được gửi về Gmail của em và của phụ huynh.
    Mỗi mã số chỉ được làm <b>1 lần</b>.</div>`);
  vipNut();
};
function vipNut(){
  const e=X&&X.ex; if(!isVip(e)||X.deadline) return;
  const st=$1("#exStart"); if(!st) return;
  { const r=$1("#exResume"); if(r) r.remove(); }   // bản 211: đề VIP chỉ còn 1 nút – máy chủ tự quyết làm tiếp lượt dở hay vào mới
  if(!e.vipLam){ st.disabled=true; st.textContent="🔒 Đề đang khoá"; return; }
  const a=acc(), lam=a?(H.list||[]).filter(b=>b.made===e.ma):[];
  st.disabled=false;
  const dang=lsGet("ld_"+e.ma), dangDo=!!(dang&&dang.deadline>Date.now());
  st.textContent=!a?"▶ Đăng nhập và vào làm đề VIP":dangDo?"▶ Vào làm tiếp bài đang dở":lam.length?"▶ Làm lại (khi thầy đã cấp quyền)":"▶ Vào làm đề VIP";
}
const _paintBox=paintBox;
paintBox=function(){ _paintBox(); vipNut(); };

/* --- 4.3 bắt đầu: kiểm tra pass trên máy chủ, nhận mã đề trộn + câu hỏi --- */
const _startExam2=startExam;
startExam=async function(resume){
  let e=X&&X.ex;
  if(!isVip(e)||X.deadline) return _startExam2(resume);
  /* bản 211: đề VIP KHÔNG BAO GIỜ dựng lại từ bản lưu trên máy (bản lưu không có câu hỏi → đề trống trơn).
     "Làm tiếp" hay "Vào làm" đều xin câu hỏi từ máy chủ: còn lượt dở thì máy chủ trả đúng lượt cũ (giữ giờ + mã trộn)
     và máy khôi phục các câu em đã chọn; lượt đã bị thầy / trợ giảng xoá thì em vào làm mới từ đầu bình thường. */
  const luuCu=lsGet("ld_"+e.ma); resume=false;
  if(VIP.busy) return;
  if(!e.vipLam){ toast("Đề VIP này đang khoá"); return; }
  const st=$1("#exStart"), t0=st&&st.textContent, msg=t=>{ VIP.msg=t||""; const n=$1("#vipMsg")||$1("#hsMsg"); if(n) n.textContent=t||""; else if(t) toast(esc(t)); };
  const pI=$1("#hsPass"), pass=(pI&&pI.value||VIP.pass||"").replace(/\D/g,"");
  if(!/^\d{4}$/.test(pass)){ if(pI){ pI.classList.add("bad"); pI.focus(); } msg("Em nhập Pass làm bài gồm 4 chữ số do thầy cung cấp."); return; }
  VIP.busy=true; if(st){ st.disabled=true; st.textContent="Đang kiểm tra…"; }
  try{
    if(!acc()){ const ok=await guiForm(); if(!ok) return; paintBox(); }
    const a=acc(); if(!a) return;
    if(thieuGm(a)){
      /* bản 94: em đã gõ Gmail mà chưa bấm “Lưu Gmail” thì tự lưu luôn rồi vào bài (trước đây bị xoá trắng ô và chặn lại) */
      const gI=$1("#hsGmThem"), pI2=$1("#hsGpThem"), du=(!gI||gI.value.trim())&&(!pI2||pI2.value.trim())&&(gI||pI2);
      if(du){ if(st) st.textContent="Đang lưu Gmail…"; const ok=await luuGp(true); if(!ok){ msg("Gmail chưa đúng – em sửa lại ô báo đỏ nhé."); return; } }
      else { if(!$1("#hsGpBox")) paintBox(); msg("Em điền Gmail của phụ huynh (và của em nếu còn trống) vào ô bên trên rồi bấm “Vào làm đề VIP” nhé."); const f=(gI&&!gI.value.trim()&&gI)||(pI2&&!pI2.value.trim()&&pI2)||$1("#hsGmThem")||$1("#hsGpThem"); if(f) f.focus(); return; }
    }
    msg(""); if(st) st.textContent="Đang mở đề…";
    let j=null;
    for(let lan=0;lan<3&&!j;lan++){ try{ j=await vipPost({a:"vip_mo",ma:a.ma,made:e.ma,pass}); if(j&&j.busy){ j=null; await new Promise(r=>setTimeout(r,2500)); } }catch(err){ await new Promise(r=>setTimeout(r,2000*(lan+1))); } }
    if(!j){ msg("Mạng chập chờn, chưa mở được đề. Em bấm lại nhé."); return; }
    if(!j.ok){ if(j.saiPass){ const p2=$1("#hsPass"); if(p2){ p2.classList.add("bad"); p2.focus(); } } if(j.khoa){ e.vipLam=false; } msg(j.error||"Chưa vào được đề."); if(j.daLam){ lsDel("ld_"+e.ma); taiDs().then(()=>paintBox()); } return; }
    if(!Array.isArray(j.qs)||!j.qs.length||!j.qs.some(q=>q&&String(q.nd||"").trim())){ msg("Máy chủ chưa gửi được câu hỏi – em bấm lại nhé."); return; }   // bản 211: không bao giờ mở đề trống
    // câu hỏi theo mã trộn của em: đánh lại số câu trong từng phần
    const cnt={I:0,II:0,III:0};
    e.qs=j.qs.map(q=>{ cnt[q.phan]++; return Object.assign({},q,{cauGoc:q.cau,cau:String(cnt[q.phan]),da:"",lg:"",lgH:!!q.lgH,img:imgUrl(q.img),md:q.md||"TH"}); });
    e.cnt=cnt; e.max=cnt.I*PT.I+cnt.II*PT.II+cnt.III*PT.III; e.hasContent=true;
    /* bản 211: trong lúc chờ máy chủ, web có thể đã nạp xong danh sách đề và thay đề đang mở bằng bản tạm (chưa có câu)
       → đổ câu hỏi vào ĐÚNG đề đang mở, không bao giờ chạy đồng hồ với đề trống */
    if(X&&X.ex&&X.ex!==e&&X.ex.ma===e.ma&&!X.deadline){ Object.assign(X.ex,{qs:e.qs,cnt:e.cnt,max:e.max,hasContent:true}); e=X.ex; }
    if(!X||X.ex!==e){ msg("Đề vừa được tải lại – em bấm vào làm lại nhé."); return; }
    X.tk=j.tk; X.vipMa=a.ma; X.vipTron=j.maTron;
    if(pI) pI.value=pass; VIP.pass=pass;   // bản 219: đề tách phần – sang phần sau tự điền lại pass
    await _startExam2(false);
    if(!X||X.ex!==e||!X.deadline) return;
    const lech=Date.now()-(+j.now||Date.now());
    X.perm=j.perm||{}; X.start=(+j.t||Date.now())+lech; X.deadline=X.start+e.tg*60000; X.vipMa=a.ma; X.vipTron=j.maTron; X.tk=j.tk;
    let khoiPhuc=0;   // bản 211: đúng lượt cũ (cùng giờ bắt đầu) → lấy lại các câu em đã chọn trước khi thoát
    if(j.moLai&&luuCu&&luuCu.ans&&Math.abs((+luuCu.start||0)-X.start)<120000){ X.ans=luuCu.ans; X.acN=luuCu.acN||0; khoiPhuc=Object.keys(luuCu.ans).length; }
    save(); renderExam(); acWatermark(); tick();
    if(khoiPhuc) toast("Đã khôi phục "+khoiPhuc+" câu em làm trước khi thoát");
    $1("#exSub").textContent="👑 Đề VIP · Mã đề "+(j.maTron||"")+" · Lớp "+(e.lop||"–");
    if(j.moLai) toast("Em đang làm tiếp lượt đã mở trước đó – thời gian vẫn tính từ lúc bắt đầu");
  }finally{ VIP.busy=false; if(st&&document.body.contains(st)){ st.disabled=false; st.textContent=t0; } }
};

/* --- 4.4 nộp bài đề VIP: chỉ hiện điểm --- */
const _serverSubmit=serverSubmit;
serverSubmit=async function(auto){
  const x=X; if(!x||!isVip(x.ex)) return _serverSubmit(auto);
  const e=x.ex, a=acc(); x.auto=auto;
  const ma=x.vipMa||(a&&a.ma)||"";
  const pl={a:"vip_nop",ma,tk:x.tk||"",ans:x.ans||{},giay:Math.max(0,Math.round(((x.end||Date.now())-(x.start||Date.now()))/1000)),cheat:x.cheat||""};
  lsSet("ldp_"+e.ma,{x:{name:x.name,lop:x.lop,ans:x.ans,perm:x.perm,start:x.start,end:x.end,deadline:x.deadline,tk:x.tk,cheat:x.cheat,auto,vipMa:ma,vipTron:x.vipTron}}); lsDel("ld_"+e.ma);
  pendingPanel("Bài làm của em đã được lưu. Hệ thống đang chấm điểm, em chờ vài giây nhé.",false);
  if(!ma||!x.tk){ pendingPanel("Không tìm thấy vé làm bài trên máy này nên chưa nộp được. Em báo thầy nhé.",true); return; }
  const waits=[0,2000,4000,8000,15000];
  for(let i=0;i<waits.length;i++){
    if(waits[i]) await new Promise(r=>setTimeout(r,waits[i]));
    if(x!==X) return;
    try{
      const j=await vipPost(pl);
      if(j&&j.ok){ if(x!==X) return; lsDel("ldp_"+e.ma); x.vipKq=j; vipKetQua(auto); H.list=null; taiDs(); return; }
      if(j&&!j.busy){ pendingPanel(esc(j.error||"Máy chủ chấm bài báo lỗi."),true); return; }
    }catch(err){ console.warn("Nộp đề VIP:",err); }
  }
  if(x===X) pendingPanel("Mạng đang chập chờn nên chưa nộp được. Bài làm vẫn được lưu trên máy em: bấm <b>Chấm lại ngay</b>, hoặc lát nữa mở lại đề này để nộp.",true);
};
function vipKetQua(auto){
  const x=X, e=x.ex, j=x.vipKq, d=parseFloat(String(j.diem).replace(",","."))||0, pct=Math.max(0,Math.min(100,d*10)), a=acc();
  $1("#exSubmit").style.display="none"; $1("#exTimer").classList.remove("warn"); $1("#exTimer").textContent=j.diem+"/10";
  const s=Math.max(0,Math.round(((x.end||Date.now())-(x.start||Date.now()))/1000));
  $1("#exBody").innerHTML=`<div class="ex-panel vip-res">
    <div class="eyebrow" style="color:var(--gold-deep)">👑 Đề VIP · Đã nộp bài</div>
    <h3>${esc(x.name||(a&&a.ten)||"Học sinh")}${a?` <small style="font-size:15px;color:var(--gold-deep)">· ${esc(a.ma)}</small>`:""}</h3>
    <p style="color:var(--muted);margin:4px 0 0">${esc(e.ten)}${x.vipTron||j.maTron?` · Mã đề ${esc(x.vipTron||j.maTron)}`:""}</p>
    ${x.cheat?`<div class="ac-flag">⛔ Bài làm đã bị TỰ ĐỘNG NỘP vì em ${esc(x.cheat)} trong lúc làm bài. Thông tin này đã được gửi cho thầy.</div>`:""}
    <div class="score" style="justify-content:center"><div class="ring" style="--p:${pct}%"><b>${esc(j.diem)}</b><small>/ 10 điểm</small></div>
      <div style="text-align:left"><p style="font-weight:600;color:var(--navy)">Bài làm đã được lưu theo mã số ${esc((a&&a.ma)||x.vipMa||"")}.</p><p style="color:var(--muted);font-size:14px">Thời gian làm bài: ${Math.floor(s/60)} phút ${s%60} giây</p></div></div>
    <div id="vipTong"></div>
    <div class="lock">🔒 <b>Đáp án, lời giải và báo cáo chi tiết đang khoá.</b> Thầy sẽ mở khi các bạn đều đã làm xong${e.vipHen?` (dự kiến <b>${esc(e.vipHen)}</b>)`:""}.
      Khi mở, <b>báo cáo kết quả chi tiết sẽ được gửi về Gmail</b> của em và của phụ huynh, và em vào <b>📋 Bài đã làm → Xem lại</b> để xem từng câu.
      Em không chia sẻ đề cho bạn chưa làm nhé!</div>
    <div class="acts" style="justify-content:center;margin-top:16px"><button type="button" class="btn btn-gold" id="hsBarDs">📋 Bài đã làm</button><button type="button" class="btn btn-line" id="vipDong">✕ Đóng</button></div>
  </div>`;
  renderExams(); closePdfView();
  if(x.cheat) toast("⛔ Em đã rời khỏi bài làm – hệ thống đã tự nộp bài");
  else if(auto) toast("⏰ Hết giờ – hệ thống đã tự nộp bài");
  vipTongKet(x,e,j,(a&&a.ma)||x.vipMa||"");
}
/* bản 152: bộ đánh giá toàn diện (nhiều phần) – điểm phần này + điểm trung bình các phần; báo cáo gửi 1 lần, tổng hợp cả bộ */
async function vipTongKet(x,e,j,ma){
  const box=$1("#vipTong"); if(!box||!ma) return;
  let t=null; for(let k=0;k<3&&!t;k++){ try{ const r=await vipPost({a:"vip_bt_tt",ma,made:e.ma}); if(r&&r.ok) t=r; else if(r&&!r.busy) break; }catch(err){} if(!t) await new Promise(z=>setTimeout(z,2000*(k+1))); }
  x.vipTk=t||null;   // bản 200
  if(X!==x||!t||!Array.isArray(t.ds)||t.ds.length<2) return;
  const n=t.ds.length, ph=t.phan||[], vt=t.ds.indexOf(e.ma), diemNay=esc(j.diem);
  const bang=ph.length?`<table class="vip-tk"><tr><th>Phần</th><th>Điểm</th></tr>${ph.map((p,i)=>`<tr${p.ma===e.ma?' class="nay"':""}><td>Phần ${i+1}${p.ten?" – "+esc(p.ten):""}</td><td><b>${p.xong?esc(String(p.diem).replace(".",",")):"chưa làm"}</b></td></tr>`).join("")}</table>`:"";
  if(t.du) saiThemBo(e.ma,n);   // bản 187: nút 2 – làm lại tất cả câu sai cả bài
  if(t.du) box.innerHTML=`<div class="vip-tong"><div class="vt-h">🏁 Em đã hoàn thành cả <b>${n} phần</b> của bài đánh giá toàn diện!</div>
    <div class="vt-d"><div><small>Điểm phần này (phần ${vt+1})</small><b>${diemNay}</b></div><div class="tb"><small>Điểm trung bình của em qua ${n} phần</small><b>${esc(String(t.tb).replace(".",","))}</b></div></div>${bang}
    <p class="vt-n">📨 <b>PHIẾU ĐÁNH GIÁ TOÀN DIỆN</b> cả ${n} phần (điểm từng phần, ưu – nhược điểm, kiến thức cần khắc phục, quy trình ôn tập 4 bước, báo cáo chi tiết từng phần, kèm phiếu BTVN) sẽ được gửi <b>một lần</b> về Gmail của em và phụ huynh khi thầy mở đáp án. Trong lúc chờ, em bấm <b>🔁 Làm lại câu sai</b> để làm lại ngay các câu chưa đúng.</p></div>`;
  else box.innerHTML=`<div class="vip-tong chua"><div class="vt-h">📋 Em đã nộp <b>${n-t.con}/${n}</b> phần của bài đánh giá toàn diện – còn <b>${t.con}</b> phần.</div>
    <div class="vt-d"><div><small>Điểm phần này (phần ${vt+1})</small><b>${diemNay}</b></div></div>${bang}
    <p class="vt-n">Làm xong <b>phần cuối cùng</b>, em sẽ thấy điểm trung bình cả bộ; báo cáo tổng hợp gửi về Gmail sau khi em hoàn thành tất cả các phần.</p></div>`;
  if(!document.getElementById("vipTongCss")){ const st=document.createElement("style"); st.id="vipTongCss"; st.textContent=`.vip-tong{margin:14px 0;padding:14px 16px;border:2px solid #d4af37;border-radius:16px;background:linear-gradient(135deg,#fffaf0,#fff3d6)}.vip-tong.chua{border-style:dashed}
.vip-tong .vt-h{font-weight:700;color:#0b1f3a;margin-bottom:8px}.vip-tong .vt-d{display:flex;gap:10px;flex-wrap:wrap}.vip-tong .vt-d>div{flex:1;min-width:150px;background:#fff;border:1px solid #e6dcc2;border-radius:12px;padding:8px 12px;text-align:center}
.vip-tong .vt-d small{display:block;color:#6b5a1e;font-size:13px}.vip-tong .vt-d b{font:800 30px "Playfair Display",serif;color:#0b1f3a}.vip-tong .vt-d .tb{background:#0b1f3a;border-color:#0b1f3a}.vip-tong .vt-d .tb small{color:#f1d27a}.vip-tong .vt-d .tb b{color:#f1d27a}
.vip-tk{width:100%;border-collapse:collapse;margin-top:10px;font-size:14px}.vip-tk th{background:#0b1f3a;color:#f1d27a;padding:6px 8px;text-align:left}.vip-tk td{border-bottom:1px solid #eadfba;padding:6px 8px}.vip-tk tr.nay td{background:#fff3c4}
.vip-tong .vt-n{margin:10px 0 0;font-size:14px;color:#5d6678}`; document.head.appendChild(st); }
}
document.addEventListener("click",ev=>{ if(ev.target.closest("#vipDong")){ ev.stopPropagation(); closeExam(); } },true);

/* --- 4.5 xem lại bài đề VIP (khi thầy đã mở đáp án) --- */
async function vipXemLai(id){
  const a=acc(); if(!a) return moDn();
  toast("Đang mở lại bài làm…");
  let j; try{ j=await vipPost({a:"vip_xem",ma:a.ma,id}); }catch(err){ toast("Mạng chập chờn – em thử lại nhé"); return; }
  if(j&&j.khoa){ toast("🔒 Thầy chưa mở đáp án – em làm lại các câu sai trước nhé"); saiMo(id); return; }   // bản 187
  if(!j||!j.ok){ toast(esc((j&&j.error)||"Không mở được bài này")); return; }
  const b=j.bai;
  let e=EXAMS.find(x=>x.ma===b.made);
  if(!e){ e=vipEx({ma:b.made,ten:b.ten,lop:"",tg:90,parts:[],lam:false,daMo:true}); e.slug=slugify(e.ten); EXAMS.push(e); }
  // đúng mã đề trộn của em
  const byId={}; (j.qs||[]).forEach(q=>byId[q.id]=q);
  const ord=(Array.isArray(j.ord)&&j.ord.length?j.ord:(j.qs||[]).map(q=>q.id)).filter(id=>byId[id]);
  (j.qs||[]).forEach(q=>{ if(!ord.includes(q.id)) ord.push(q.id); });
  const cnt={I:0,II:0,III:0};
  e.qs=ord.map(id=>{ const q=byId[id]; cnt[q.phan]++; return Object.assign({},q,{cauGoc:q.cau,cau:String(cnt[q.phan]),da:"",lg:"",lgH:false,img:imgUrl(q.img),md:q.md||"TH"}); });
  e.cnt=cnt; e.max=cnt.I*PT.I+cnt.II*PT.II+cnt.III*PT.III; e.vipDaMo=true;
  dong(); clearInterval(XTIMER);
  const s=+b.giay||0, m=String(b.t||"").match(/(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+)(?::(\d+))?/);
  const end=m?new Date(+m[3],+m[2]-1,+m[1],+m[4],+m[5],+(m[6]||0)).getTime():Date.now();
  const perm={}; Object.keys(b.perm||{}).forEach(k=>{ if(k.charAt(0)!=="_") perm[k]=b.perm[k]; });
  X={ex:e,name:b.hoten||a.ten,lop:"",ans:b.ans||{},perm,start:end-s*1000,end,deadline:1,done:true,cheat:b.cheat||"",hsXem:b,vipTron:j.maTron||""};
  applyKeys(e,j); X.srv=j; X.res=grade();
  $1("#exTitle").textContent=e.ten; $1("#exSub").textContent="👑 Xem lại đề VIP"+(j.maTron?" · Mã đề "+j.maTron:"")+" · Lớp "+(e.lop||"–");
  $1("#exSubmit").style.display="none"; $1("#exTimer").classList.remove("warn"); $1("#exTimer").textContent=vn(X.res.score)+"/10";
  setUrl("/luyen-de/"+e.slug); document.title="Xem lại: "+e.ten+" – Toán Thầy Phùng";
  $1("#exam").classList.add("open"); document.body.style.overflow="hidden";
  renderExam(true); $1("#exBody").scrollTop=0;
}
/* màn hình kết quả / xem lại đề VIP: không có nút "Làm lại đề này" */
const _resultHtml2=resultHtml;
resultHtml=function(){
  const h=_resultHtml2(); if(!X||!isVip(X.ex)) return h;
  const t=document.createElement("template"); t.innerHTML=h;
  t.content.querySelectorAll("#exAgain").forEach(b=>b.remove());
  const d=document.createElement("div"); d.appendChild(t.content.cloneNode(true)); return d.innerHTML;
};

/* bản 174: mỗi lần em vào web (mỗi phiên) báo về Sheet: Số lần vào web + Lần vào gần nhất */
setTimeout(()=>{ const a=acc(); if(!a) return; try{ if(sessionStorage.getItem("hs_vao")===a.ma) return; sessionStorage.setItem("hs_vao",a.ma); }catch(e){}
  apiPost({a:"hs_vao",ma:a.ma}).then(j=>{ if(j&&j.khong){ setAcc(null); } }).catch(()=>{}); },2500);
/* thanh tài khoản ở đầu mục Đề online */
function paintBar(){
  const sec=$1("#luyen-de .wrap"), g=$1("#ldGrades"); if(!sec||!g) return;
  let b=$1("#hsBar"); if(!b){ b=document.createElement("div"); b.id="hsBar"; b.className="hs-bar"; g.parentNode.insertBefore(b,g); }
  const a=acc();
  b.innerHTML=a?`<span>👤 <b>${esc(a.ten)}</b> · ${a.loai==="VIP"?"👑 VIP · ":""}Mã số <b>${esc(a.ma)}</b></span><button type="button" class="btn btn-gold" id="hsBarDs">📋 Bài đã làm${H.list?` (${H.list.length})`:""}</button><button type="button" class="hs-doitk" id="hsBarOut" title="Đăng xuất để bạn khác đăng nhập trên máy này">🔄 Đăng nhập tài khoản khác</button>`
    :`<span>Học sinh VIP đăng nhập bằng <b>mã số thầy cấp</b>; học sinh tự do <b>ghi danh 1 lần</b> để lưu bài và nhận kết quả.</span><button type="button" class="btn btn-gold" id="hsBarDn">🔑 Đăng nhập</button>`;
}
/* =====================================================================
   5. MỖI MÃ SỐ LÀM MỖI ĐỀ 1 LẦN (bản 87) – máy chủ: hs_bd trong dự án "Tài khoản học sinh"
      Thầy cho làm lại: tab "Cho làm lại" (Mã số · Mã đề · Số lần được làm thêm).
   ===================================================================== */
function luotDe(e){
  const L=H.luot||{}, x=L[e.ma], duoc=x?x.duoc:((L["*"]&&L["*"].duoc)||1);
  const da=Math.max(x?x.da:0,(H.list||[]).filter(b=>b.made===e.ma).length);
  return {da,duoc,con:Math.max(0,duoc-da)};
}
function luotHtml(e,L){
  const lam=(H.list||[]).filter(b=>b.made===e.ma);
  const best=lam.length?Math.max(...lam.map(b=>parseFloat(String(b.diem).replace(",","."))||0)):null;
  if(L.con<=0&&((H.luot||{})[e.ma]||{}).vp>=(((H.luot||{})[e.ma]||{}).vpMax||3)) return `<div class="vip-st i" id="hsLuot">🔒 Em đã dùng hết <b>3/3</b> lần làm lại do vi phạm. Muốn làm lại, em nhắn thầy (Zalo 0365.201.693).${lam.length?`<br><button type="button" class="hs-link" data-hsxem="${esc(lam[0].id)}">Xem lại bài làm, đáp án và lời giải</button>`:""}</div>`;
  if(L.con<=0) return `<div class="vip-st i" id="hsLuot">🔒 Em đã làm đề này${best!=null?` (điểm cao nhất <b>${vn(best)}</b>)`:""}. <b>Em đã dùng hết ${L.duoc} lượt làm đề này.</b> Muốn làm lại, em nhắn thầy cho phép (Zalo 0365.201.693).
    ${lam.length?`<br><button type="button" class="hs-link" data-hsxem="${esc(lam[0].id)}">Xem lại bài làm, đáp án và lời giải</button>`:""}</div>`;
  const vx=(H.luot||{})[e.ma]||{};
  if(vx.vp) return `<div class="hs-done" id="hsLuot">🔁 Lần trước bài bị tự nộp do vi phạm – em được làm lại, còn <b>${L.con}</b> lượt.${lam.length?` <button type="button" class="hs-link" data-hsxem="${esc(lam[0].id)}">Xem lại bài làm trước</button>`:""}</div>`;
  return `<div class="hs-done" id="hsLuot">🔁 Em đã làm đề này <b>${L.da} lần</b>${best!=null?` (điểm cao nhất <b>${vn(best)}</b>)`:""} – còn <b>${L.con}</b> lượt làm lại.${lam.length?` <button type="button" class="hs-link" data-hsxem="${esc(lam[0].id)}">Xem lại bài làm trước</button>`:""}</div>`;
}
function khoaLam(){
  const e=X&&X.ex; if(!e||X.deadline||X.done||isVip(e)||!acc()) return;
  const box=$1("#hsBox"), st=$1("#exStart"); if(!box) return;
  const L=luotDe(e);
  box.querySelectorAll(".hs-done,#hsLuot").forEach(n=>n.remove());
  if(L.da>0) box.insertAdjacentHTML("beforeend",luotHtml(e,L));
  if(st){ const het=L.con<=0, vx=(H.luot||{})[e.ma]||{}; st.style.display=het?"none":""; if(!het&&L.da>0) st.textContent=vx.vp?"▶ Làm lại đề này ("+Math.min(vx.vp,vx.vpMax||3)+"/"+(vx.vpMax||3)+")":"▶ Làm lại (thầy đã cho phép)"; }
}
const _paintBox3=paintBox;
paintBox=function(){ _paintBox3(); khoaLam(); };
/* bản 94: vẽ lại khung không làm mất Gmail / pass em đang gõ dở */
const _paintBox4=paintBox;
paintBox=function(){ const g=["hsGmThem","hsGpThem","hsPass"].map(id=>{ const e=document.getElementById(id); return e?[id,e.value]:null; }).filter(Boolean);
  _paintBox4(); g.forEach(([id,v])=>{ const e=document.getElementById(id); if(e&&!e.value&&v) e.value=v; }); };
const _startExam3=startExam;
startExam=async function(resume){
  const e=X&&X.ex;
  if(resume||!e||isVip(e)||X.deadline||X.done) return _startExam3(resume);
  if(H.bdBusy) return;
  const st=$1("#exStart"), t0=st&&st.textContent;
  const msg=t=>{ let n=$1("#hsMsg"); if(!n){ const b=$1("#hsBox"); if(b){ b.insertAdjacentHTML("beforeend",'<div class="hs-msg" id="hsMsg"></div>'); n=$1("#hsMsg"); } } if(n) n.textContent=t||""; else if(t) toast(esc(t)); };
  H.bdBusy=true; if(st){ st.disabled=true; st.textContent="Đang kiểm tra…"; }
  let j=null;
  try{
    if(!acc()){ const ok=await guiForm(); if(!ok) return; paintBox(); }
    const a=acc(); if(!a) return;
    msg("");
    for(let lan=0;lan<3&&!j;lan++){ try{ j=await apiPost({a:"hs_bd",ma:a.ma,made:e.ma}); if(j&&!j.ok&&j.busy){ j=null; await new Promise(r=>setTimeout(r,2500)); } }catch(err){ await new Promise(r=>setTimeout(r,2000*(lan+1))); } }
  }finally{ H.bdBusy=false; if(st&&document.body.contains(st)){ st.disabled=false; st.textContent=t0; } }
  if(!acc()) return;
  if(!j){ msg("Mạng chập chờn, chưa vào được bài. Em bấm lại nhé."); return; }
  if(!j.ok){
    if(j.het){ H.luot=H.luot||{}; H.luot[e.ma]={da:j.da,duoc:j.duoc}; }
    if(j.khong){ setAcc(null); }
    paintBox(); msg(j.error||"Chưa vào được bài."); return;
  }
  H.luot=H.luot||{}; H.luot[e.ma]={da:j.da,duoc:j.duoc};
  return _startExam3(false);
};
/* màn hình kết quả: hết lượt thì không có nút "Làm lại đề này" */
const _resultHtml3=resultHtml;
resultHtml=function(){
  const h=_resultHtml3(); const e=X&&X.ex; if(!e||isVip(e)) return h;
  if(luotDe(e).con>0&&acc()) return h;
  const t=document.createElement("template"); t.innerHTML=h;
  t.content.querySelectorAll("#exAgain").forEach(b=>b.remove());
  const d=document.createElement("div"); d.appendChild(t.content.cloneNode(true)); return d.innerHTML;
};

/* =====================================================================
   6. BẢN 88 – LỜI GIẢI 2 TẦNG · NÚT XEM ĐÁP ÁN · LÀM LẠI CÂU SAI · ĐỀ KHẮC PHỤC LỖI SAI
   - Lời giải đề VIP: mỗi bước hiện bản RÚT GỌN; nút "🔎 Chi tiết hơn" mở bản SIÊU CHI TIẾT (phần ⟦…⟧).
   - Nộp đề VIP xong: nút "📖 Xem đáp án" và "🔁 Làm lại câu sai" mờ đi, sáng lên khi thầy mở đáp án.
   - "🛠 Khắc phục các lỗi sai": gom câu sai của 10 bài VIP gần nhất (đề đã mở đáp án); mỗi câu sai ra
     bài tương tự (chỉ đổi số, 10 bản) – làm đúng mới qua câu khác, sai thì làm bài tương tự khác.
     Máy chủ: vip_kp_ds / vip_kp_cau / vip_kp_tra trong DeVIP.gs. Link QR: toanthayphung.vn/?kp=<mã số>
   ===================================================================== */
(function(){ const s=document.createElement("style"); s.textContent=`
.lg-mw{display:inline}
.lg-more{margin:4px 0 2px 6px;border:1.5px solid #c9d8f0;background:#f2f7ff;color:#0b3d91;border-radius:999px;padding:2px 10px;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap}
.lg-more:hover{background:#e3eeff}
.lg-det{margin:6px 0 8px;padding:10px 12px;border-left:4px solid #3a6fd8;background:#f7faff;border-radius:0 10px 10px 0;font-size:14.5px;line-height:1.65}
.lg-det[hidden]{display:none}
.lg-det .gt-h{color:#0b3d91;font-weight:700}
.kp-dim{opacity:.42;filter:grayscale(.6)}
[data-saiop].on,[data-saitf] button.on{background:#0b1f3a!important;color:#f1d27a!important;border-color:#0b1f3a!important}
.kp-rung{animation:kpRung .35s}@keyframes kpRung{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.kp-acts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0 0}
.sai-top{margin:14px auto 4px;max-width:640px;padding:12px 14px;border:2px solid #d4af37;border-radius:14px;background:linear-gradient(135deg,#fffaf0,#fff3d6);text-align:center}
.sai-top .sai-big{width:100%;max-width:420px;font-size:17px;padding:13px 16px;font-weight:800;letter-spacing:.02em;animation:saiNhay 1.6s ease-in-out 3}
.sai-top .sai-bo{margin-top:10px;font-size:15px;white-space:normal;line-height:1.35}
.hs-hist.bt-thieu th:nth-child(1),.hs-hist.bt-thieu td:nth-child(1){display:table-cell!important}.hs-hist.bt-thieu td.c{white-space:normal}
.sai-top .sai-big{white-space:normal;line-height:1.3}
.sai-top small{display:block;margin-top:7px;font-size:14px;color:#5d4500;line-height:1.5}
@keyframes saiNhay{50%{transform:scale(1.04);box-shadow:0 0 0 6px rgba(212,175,55,.25)}}
.hs-hist .hs-2n{display:flex;flex-direction:column;gap:6px;align-items:stretch}.hs-hist .hs-2n .btn{padding:7px 10px;font-size:13px;white-space:nowrap}
.kp-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin:0 0 12px;padding:10px 12px;border:1.5px dashed #d4af37;border-radius:12px;background:#fffdf6;font-size:14px}
.kp-ov{position:fixed;inset:0;z-index:1250;background:rgba(6,20,42,.78);display:none;align-items:center;justify-content:center;padding:10px}
.kp-ov.on{display:flex}
.kp-dlg{background:#fff;border-radius:18px;width:min(900px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;border:2px solid #d4af37;box-shadow:0 20px 60px rgba(0,0,0,.35)}
.kp-hd{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#0b1f3a,#1b3b7a);color:#fff}
.kp-hd b{flex:1;min-width:0;color:#f1d27a;font-size:16px;letter-spacing:.02em}
.kp-hd .st{font-size:13px;white-space:nowrap}
.kp-hd button{border:1px solid rgba(255,255,255,.4);background:transparent;color:#fff;border-radius:8px;padding:4px 10px;font:inherit;font-size:13px;cursor:pointer}
.kp-pg{height:8px;background:#e9edf5}.kp-pg i{display:block;height:100%;background:linear-gradient(90deg,#d4af37,#f1d27a);transition:width .4s}
.kp-bd{overflow:auto;padding:14px 16px 18px;font-size:15.5px;line-height:1.6}
.kp-sys{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#0b1f3a;color:#e9f0ff;font-size:14px;border:1px solid #2c4f8f}
.kp-sys b{color:#f1d27a}
.kp-sys.ok{background:#0f3d23;border-color:#2e7d32}.kp-sys.bad{background:#4a1111;border-color:#c62828}
.kp-tag{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:700;background:#eef3ff;color:#0b3d91;margin-right:6px}
.kp-q{padding:12px 14px;border:1.5px solid #e3e8f2;border-radius:14px;background:#fff}
.kp-op{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.kp-op button{display:flex;gap:8px;align-items:flex-start;text-align:left;border:1.5px solid #dfe5f0;background:#fbfcff;border-radius:12px;padding:9px 11px;font:inherit;cursor:pointer;min-width:0}
.kp-op button b{color:#0b3d91}
.kp-op button.on{border-color:#0b3d91;background:#eaf1ff;box-shadow:0 0 0 2px rgba(11,61,145,.15)}
.kp-op button.dung{border-color:#2e7d32;background:#e8f5e9}.kp-op button.sai{border-color:#c62828;background:#fdecea}
.kp-ds{margin-top:10px;display:grid;gap:8px}
.kp-ds .r{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;border:1.5px solid #e3e8f2;border-radius:12px;padding:8px 10px}
.kp-ds .r>div{min-width:0}
.kp-ds .tf{display:flex;gap:6px;flex:none}
.kp-ds .tf button{border:1.5px solid #dfe5f0;background:#fff;border-radius:10px;padding:5px 12px;font:inherit;font-weight:700;cursor:pointer}
.kp-ds .tf button.on{background:#0b1f3a;color:#fff;border-color:#0b1f3a}
.kp-in{margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.kp-in input{border:1.5px solid #dfe5f0;border-radius:10px;padding:9px 12px;font:inherit;font-size:16px;width:200px}
.kp-in9{flex:0 0 auto}.kp-in9 input{border:1.5px solid #d4af37;border-radius:10px;padding:8px 10px;font:inherit;font-size:16px;width:120px;text-align:center}
.kp-in input:disabled,.kp-in9 input:disabled{background:#f3f5f9;color:#333}
.kp-luat{border-left:4px solid #d4af37}
.kp-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.kp-gy{margin-top:10px;padding:9px 12px;border-radius:10px;background:#fff8e1;border:1px solid #f3dc9b;color:#5d4500;font-size:14.5px}
.kp-lg{margin-top:12px;padding:12px 14px;border-radius:14px;background:#fbfcff;border:1.5px solid #e3e8f2}
.kp-lg .ln{margin:3px 0}
.kp-list{display:grid;gap:10px;margin-top:10px}
.kp-bai{border:1.5px solid #e3e8f2;border-radius:14px;padding:10px 12px}
.kp-bai h5{margin:0 0 6px;font-size:15px;color:#0b1f3a}
.kp-chip{display:inline-flex;gap:4px;align-items:center;margin:3px 6px 3px 0;padding:3px 10px;border-radius:999px;font-size:13px;font-weight:600;border:1px solid #f5c2c0;background:#fdecea;color:#b71c1c}
.kp-chip.xong{border-color:#b9dfbb;background:#e8f5e9;color:#1b5e20}
.kp-win{text-align:center;padding:18px 8px}
.kp-win .big{font-size:44px}
.kp-xp{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:#f1d27a;color:#0b1f3a;font-weight:800;font-size:12.5px}
.hs-bar .kp-bar{background:linear-gradient(135deg,#7a1010,#c62828);color:#fff;border:0;font-weight:700}
@media (max-width:640px){ .kp-op{grid-template-columns:1fr} .kp-ds .r{flex-direction:column} .kp-ov{padding:0} .kp-dlg{border-radius:0;height:100%} }
`; document.head.appendChild(s); })();

/* --- 6.1 lời giải 2 tầng --- */
function lgTach(lg){ const D=[]; const t=String(lg||"").replace(/[ \t]*⟦([\s\S]*?)⟧/g,(m,x)=>{ D.push(x); return " ⟪"+(D.length-1)+"⟫"; }); return {t,D}; }
function lgMore(x){ return `<span class="lg-mw"><button type="button" class="lg-more" data-lgm="1">🔎 Chi tiết hơn</button></span><div class="lg-det" hidden><b>🔎 Siêu chi tiết</b><br>${phGtRich(x)}</div>`; }
const _lgHtml6=lgHtml;
lgHtml=function(q){
  const lg=String(q&&q.lg||""); if(lg.indexOf("⟦")<0) return _lgHtml6(q);
  const T=lgTach(lg), h=_lgHtml6(Object.assign({},q,{lg:T.t}));
  return h.replace(/\s*⟪(\d+)⟫/g,(m,i)=>lgMore(T.D[+i]||""));
};
/* lời giải 2 tầng cho khung luyện tập (không có nút 👍/🤔) */
function lgKp(lg){
  const T=lgTach(lg);
  return `<div class="kp-lg">`+T.t.split(/\r?\n/).filter(l=>l.trim()).map(l=>{
    let h=rich(l); if(/^\s*(Kết luận|Đáp án|Đáp số)/.test(l)) h=`<b style="color:#c62828">${h}</b>`; else if(/^\s*(Phân tích|Lời giải|Ý [a-d]\))/.test(l)) h=`<b>${h}</b>`;
    return `<div class="ln">${h.replace(/\s*⟪(\d+)⟫/g,(m,i)=>lgMore(T.D[+i]||""))}</div>`;
  }).join("")+`</div>`;
}
document.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-lgm]"); if(!b) return;
  ev.preventDefault(); ev.stopPropagation();
  const d=(b.closest(".lg-mw")||b).nextElementSibling; if(!d||!d.classList.contains("lg-det")) return;
  const mo=d.hidden; d.hidden=!mo; b.textContent=mo?"🔼 Thu gọn":"🔎 Chi tiết hơn";
  if(mo&&!d.dataset.ts){ d.dataset.ts=1; typeset(d); }
},true);

/* --- 6.2 nút Xem đáp án / Làm lại câu sai (mờ khi thầy chưa mở đáp án) --- */
function kpNutHtml(e,id){
  const mo=!!(e&&e.vipDaMo), d=mo?"":" kp-dim";
  return `<button type="button" class="btn btn-gold${d}" data-vipda="${esc(id)}" title="${mo?"Xem đáp án và lời giải chi tiết":"Thầy chưa mở đáp án"}">📖 Xem đáp án</button>`+
    `<button type="button" class="btn btn-navy" data-kplam="${esc(id)}" title="Làm lại ngay các câu em làm sai">🔁 Làm lại câu sai</button>`;
}
const _vipKetQua6=vipKetQua;
vipKetQua=function(auto){
  _vipKetQua6(auto);
  const x=X, e=x&&x.ex, id=x&&x.vipKq&&x.vipKq.id; if(!e||!id) return;
  const acts=$1("#exBody .vip-res .acts"); if(acts) acts.insertAdjacentHTML("beforebegin",`<div class="kp-acts" id="kpActs">${kpNutHtml(e,id)}</div>`);
  const lk=$1("#exBody .vip-res .lock"); if(lk) lk.insertAdjacentHTML("beforeend",`<br>👉 Em bấm <b>🔁 Làm lại câu sai</b> để làm NGAY bài tương tự (nhân bản) của các câu chưa đúng – máy chỉ báo Đúng/Sai, chưa hiện đáp án. Nút <b>📖 Xem đáp án</b> sáng lên khi thầy mở đáp án.`);
  /* bản 187: nút LÀM LẠI CÂU SAI to, nằm ngay dưới điểm (trên điện thoại nút cũ ở cuối trang, em không thấy) – mỗi phần nộp xong là làm lại được ngay phần đó */
  const sc=$1("#exBody .vip-res .score");
  if(sc&&!$1("#saiTop")) sc.insertAdjacentHTML("afterend",`<div class="sai-top" id="saiTop"><button type="button" class="btn btn-gold sai-big" data-kplam="${esc(id)}">🔁 LÀM LẠI CÁC CÂU SAI Ở PHẦN NÀY</button><small id="saiTopN">Em làm ngay bài tương tự (nhân bản) của các câu chưa đúng ở phần vừa nộp – máy báo Đúng / Sai, chưa hiện đáp án. Điểm bài thi giữ nguyên.</small></div>`);
  setTimeout(()=>{ const a=acc(); if(!a||X!==x) return; saiLay(id,a.ma).then(j=>{ const n=$1("#saiTopN"); if(!n||X!==x||!j||!j.ok) return;
    n.innerHTML=j.qs.length?`Phần này em còn <b>${j.qs.length}</b> câu chưa đúng hết – bấm nút để làm lại ngay (máy báo Đúng / Sai, chưa hiện đáp án). Điểm bài thi giữ nguyên.`:`🏆 Em làm đúng <b>tất cả</b> các câu của phần này. Xuất sắc!`; }); },1500);
  kpCho();
};
const _vipDoneHtml6=vipDoneHtml;
vipDoneHtml=function(e,lam){
  const h=_vipDoneHtml6(e,lam), b=lam&&lam[0]; if(!b) return h;
  return h.replace(/<\/div>\s*$/,`<div class="kp-acts" style="justify-content:flex-start">${kpNutHtml(e,b.id)}</div></div>`);
};
const _resultHtml6=resultHtml;
resultHtml=function(){
  const h=_resultHtml6(); if(!X||!isVip(X.ex)||!X.hsXem) return h;
  return `<div class="kp-top">🛠 Em làm sai câu nào thì luyện lại ngay bằng bài tương tự (chỉ đổi số): <button type="button" class="btn btn-navy" data-kplam="${esc(X.hsXem.id)}">🔁 Làm lại câu sai</button></div>`+h;
};
/* thầy mở đáp án trong lúc em còn ở màn hình kết quả → nút tự sáng */
function kpCho(){
  clearInterval(kpCho.t);
  kpCho.t=setInterval(async()=>{
    const n=document.querySelector("[data-vipda].kp-dim"); if(!n){ clearInterval(kpCho.t); return; }
    try{ await vipLoad(); }catch(err){ return; }
    kpSang();
  },60000);
}
function kpSang(){
  const e=X&&X.ex; if(!e||!e.vipDaMo) return false;
  document.querySelectorAll("[data-vipda].kp-dim").forEach(b=>{ b.classList.remove("kp-dim"); b.title=""; });
  const lk=$1("#exBody .vip-res .lock"); if(lk){ lk.style.background="#e8f5e9"; lk.style.borderColor="#b9dfbb"; lk.innerHTML="🔓 <b>Thầy đã mở đáp án!</b> Em bấm <b>📖 Xem đáp án</b> để xem từng câu và lời giải chi tiết, bấm <b>🔁 Làm lại câu sai</b> để luyện lại các câu sai."; }
  return true;
}
async function kpKiemMo(e){
  if(e&&e.vipDaMo) return true;
  toast("Đang kiểm tra thầy đã mở đáp án chưa…");
  try{ await vipLoad(); }catch(err){ }
  const e2=(X&&X.ex&&e&&X.ex.ma===e.ma)?X.ex:EXAMS.find(x=>e&&x.ma===e.ma)||e;
  if(e2&&e2.vipDaMo){ kpSang(); return true; }
  toast("🔒 Thầy chưa mở đáp án đề này. Nút sẽ sáng lên khi thầy mở – em quay lại sau nhé.");
  return false;
}
document.addEventListener("click",async ev=>{
  const a=ev.target.closest("[data-vipda]"), l=ev.target.closest("[data-kplam]"); if(!a&&!l) return;
  ev.preventDefault(); ev.stopPropagation();
  const id=(a||l).dataset.vipda||(a||l).dataset.kplam;
  const b=(H.list||[]).find(x=>x.id===id), e=(b&&EXAMS.find(x=>x.ma===b.made))||((X&&X.ex&&isVip(X.ex))?X.ex:null);   // bản 187: đúng đề của bài được bấm
  if(l&&!(X&&X.hsXem)&&!(e&&e.vipDaMo)){ saiMo(id); return; }     // bản 174: chưa mở đáp án vẫn làm lại câu sai được
  if(!(X&&X.hsXem)&&!(await kpKiemMo(e))) return;
  if(a) vipXemLai(id); else kpMo({bai:id});   // bản 199: làm lại câu sai = ĐỀ KHẮC PHỤC kiểu game (câu nhân bản)
},true);
/* =====================================================================
   BẢN 174 – LÀM LẠI CÂU SAI NGAY SAU KHI NỘP ĐỀ VIP
   Máy chủ (DeVIP.gs: vip_sai / vip_sai_tra) gửi lại đúng các câu em làm sai – không kèm đáp án; em làm lại,
   máy chỉ báo Đúng / Sai (Phần II: số ý đúng). Làm đúng hết là xong. Điểm bài thi không đổi.
   ===================================================================== */
const SAI={}, SAIC={};
function saiLay(id,ma){
  const k=ma+"|"+id; if(SAIC[k]) return SAIC[k];
  SAIC[k]=(async()=>{ let j=null; for(let i=0;i<3&&!j;i++){ try{ j=await vipPost({a:"vip_sai",ma,id}); if(j&&j.busy){ j=null; await new Promise(r=>setTimeout(r,2000)); } }catch(err){ await new Promise(r=>setTimeout(r,1500)); } }
    if(!j||!j.ok) delete SAIC[k]; return j; })();
  return SAIC[k];
}
function saiDlg(){
  let o=$1("#saiOv"); if(o) return o;
  o=document.createElement("div"); o.id="saiOv"; o.className="kp-ov"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true");
  o.innerHTML=`<div class="kp-dlg"><div class="kp-hd"><b>🔁 LÀM LẠI CÂU SAI</b><span class="st" id="saiSt"></span><button type="button" id="saiX">✕ Đóng</button></div><div class="kp-pg"><i id="saiPg" style="width:0"></i></div><div class="kp-bd" id="saiBd"></div></div>`;
  document.body.appendChild(o);
  o.addEventListener("click",ev=>{
    if(ev.target.closest("#saiX")){ o.classList.remove("on"); document.body.style.overflow=$1("#exam.open")?"hidden":""; return; }
    const op=ev.target.closest("[data-saiop]"); if(op){ const q=op.closest("[data-saiq]"); q.querySelectorAll("[data-saiop]").forEach(b=>b.classList.toggle("on",b===op)); SAI.chon[q.dataset.saiq]=op.dataset.saiop; return; }
    const tf=ev.target.closest("[data-saitf] button"); if(tf){ const w=tf.parentNode, q=tf.closest("[data-saiq]"), i=+w.dataset.saitf; w.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b===tf)); const a=SAI.chon[q.dataset.saiq]||[null,null,null,null]; a[i]=tf.dataset.v; SAI.chon[q.dataset.saiq]=a; return; }
    const tr=ev.target.closest("[data-saitra]"); if(tr){ saiTra(tr.dataset.saitra); return; }
  });
  return o;
}
async function saiMo(id){ return saiMoDs([{id}]); }
/* bản 187: làm lại câu sai của MỘT hay NHIỀU phần (bài đánh giá toàn diện) – ds = [{id: id bài, nhan: "Phần 1"}] */
async function saiMoDs(ds,tenBo){
  const a=acc(); if(!a){ moDn(); return; }
  const o=saiDlg(); o.classList.add("on"); document.body.style.overflow="hidden";
  const bd=$1("#saiBd"); bd.innerHTML=`<div class="kp-win"><div class="big">⏳</div><p>Đang lấy các câu em làm sai…</p></div>`;
  const js=await Promise.all(ds.map(x=>saiLay(x.id,a.ma)));
  const ok=js.filter(j=>j&&j.ok);
  if(!ok.length){ const j=js[0]; bd.innerHTML=`<div class="kp-win"><div class="big">📡</div><p>${esc((j&&j.error)||"Mạng chập chờn – em thử lại nhé.")}</p></div>`; return; }
  const nhieu=ds.length>1, qs=[], loi=[];
  js.forEach((j,i)=>{ const x=ds[i]; if(!j||!j.ok){ loi.push(x.nhan||("phần "+(i+1))); return; }
    j.qs.forEach(q=>qs.push(Object.assign({},q,{_bai:x.id,_k:x.id+"|"+q.id,_nhan:nhieu?(x.nhan||j.ten||("Phần "+(i+1))):""}))); });
  Object.assign(SAI,{id:ds[0].id,ma:a.ma,qs,xong:{},chon:{},thu:{}});
  const tieu=nhieu?`Bài <b>${esc(tenBo||ok[0].ten)}</b> (${ok.length} phần đã làm)`:`Đề <b>${esc(ok[0].ten)}</b>`;
  const canh=loi.length?`<div class="kp-gy">📡 Chưa lấy được câu sai của: ${esc(loi.join(", "))} – em đóng lại rồi bấm lại sau nhé.</div>`:"";
  if(!qs.length){ bd.innerHTML=canh+`<div class="kp-win"><div class="big">🏆</div><p>${tieu}: em làm đúng tất cả các câu. Xuất sắc!</p></div>`; saiTien(); return; }
  bd.innerHTML=canh+`<div class="kp-sys">📢 ${tieu}: em còn <b>${qs.length}</b> câu chưa đúng hết. Em làm lại từng câu rồi bấm <b>✔ Kiểm tra</b> – máy chỉ báo Đúng / Sai, <b>chưa hiện đáp án</b> (đáp án và lời giải mở khi thầy cho phép). Điểm bài thi giữ nguyên.</div>`+
    qs.map(q=>{
      let ui="";
      if(q.phan==="I") ui=`<div class="kp-op">${q.opts.map((o2,i)=>`<button type="button" data-saiop="${"ABCD"[i]}"><b>${"ABCD"[i]}.</b><span>${rich(o2)}</span></button>`).join("")}</div>`;
      else if(q.phan==="II") ui=`<div class="kp-ds">${[0,1,2,3].map(i=>`<div class="r"><div><b>${"abcd"[i]})</b> ${rich(q.opts[i]||"")}</div><div class="tf" data-saitf="${i}"><button type="button" data-v="D">Đúng</button><button type="button" data-v="S">Sai</button></div></div>`).join("")}</div>`;
      else ui=`<div class="kp-in"><label><b>Đáp số:</b></label><input data-saiin="1" inputmode="decimal" autocomplete="off" placeholder="VD: -1,5"><span class="sa-keys kp-keys"><button type="button" class="kp-k" data-kpk="neg" aria-label="Dấu âm" title="Dấu âm">−</button><button type="button" class="kp-k" data-kpk="com" aria-label="Dấu phẩy thập phân" title="Dấu phẩy">,</button><button type="button" class="kp-k" data-kpk="frac" aria-label="Dấu phân số" title="Phân số">/</button></span></div>`;
      return `<div class="kp-q" data-saiq="${esc(q._k)}" style="margin-top:14px"><div style="margin-bottom:6px">${q._nhan?`<span class="kp-tag" style="background:#0b1f3a;color:#f1d27a">📘 ${esc(q._nhan)}</span>`:""}<span class="kp-tag">Phần ${q.phan} – Câu ${esc(q.cau)}</span>${q.dang?`<span class="kp-tag">${esc(q.dang)}</span>`:""}<span class="kp-tag" data-saikq style="background:#fdecea;color:#b71c1c">${q.st0==="part"?"Lần đầu: đúng một số ý":q.st0==="none"?"Lần đầu: bỏ trống":"Lần đầu: sai"}</span></div>
        <div>${rich(q.nd)}</div>${q.img?`<div style="text-align:center;margin-top:8px"><img src="${esc(imgUrl(q.img))}" alt="" style="max-width:100%"></div>`:""}${ui}
        <div class="kp-btns"><button type="button" class="btn btn-gold" data-saitra="${esc(q._k)}">✔ Kiểm tra</button></div></div>`;
    }).join("");
  bd.scrollTop=0; typeset(bd); saiTien();
}
function saiTien(){ const n=(SAI.qs||[]).length, x=Object.keys(SAI.xong||{}).length; const pg=$1("#saiPg"), st=$1("#saiSt"); if(pg) pg.style.width=(n?x/n*100:100)+"%"; if(st) st.textContent=n?`Đã đúng ${x}/${n} câu`:""; }
async function saiTra(k){
  const q=(SAI.qs||[]).find(x=>x._k===k); if(!q||SAI.xong[k]) return;
  const box=document.querySelector(`[data-saiq="${CSS.escape(k)}"]`); let ans=SAI.chon[k];
  if(q.phan==="III"){ ans=(box.querySelector("[data-saiin]")||{}).value||""; if(!ans.trim()){ toast("Em nhập đáp số trước nhé"); return; } }
  else if(q.phan==="I"&&!ans){ toast("Em chọn 1 phương án trước nhé"); return; }
  else if(q.phan==="II"&&(!ans||ans.some(v=>!v))){ toast("Em chọn Đúng/Sai cho đủ 4 ý nhé"); return; }
  const bt=box.querySelector("[data-saitra]"); bt.disabled=true; bt.textContent="Đang chấm…";
  let j=null; for(let i=0;i<3&&!j;i++){ try{ j=await vipPost({a:"vip_sai_tra",ma:SAI.ma,id:q._bai,ans:{[q.id]:ans}}); if(j&&j.busy){ j=null; await new Promise(r=>setTimeout(r,2000)); } }catch(err){ await new Promise(r=>setTimeout(r,1500)); } }
  bt.disabled=false; bt.textContent="✔ Kiểm tra";
  if(!j||!j.ok){ toast(esc((j&&j.error)||"Mạng chập chờn – em bấm lại nhé")); return; }
  const r=(j.kq||{})[q.id]||{st:"bad"}, tag=box.querySelector("[data-saikq]"); SAI.thu[k]=(SAI.thu[k]||0)+1;
  if(r.st==="ok"){ SAI.xong[k]=1; tag.style.cssText="background:#e8f5e9;color:#1b5e20"; tag.textContent="✔ Đã làm đúng"+(SAI.thu[k]>1?` (lần ${SAI.thu[k]})`:""); bt.remove(); box.querySelectorAll("button,input").forEach(b=>b.disabled=true); }
  else { tag.textContent=q.phan==="II"?`✖ Lần ${SAI.thu[k]}: đúng ${r.k||0}/4 ý – em xem lại các ý còn lại`:`✖ Lần ${SAI.thu[k]}: chưa đúng – em suy nghĩ lại nhé`; box.classList.remove("kp-rung"); void box.offsetWidth; box.classList.add("kp-rung"); }
  saiTien();
  if(Object.keys(SAI.xong).length===SAI.qs.length) $1("#saiBd").insertAdjacentHTML("afterbegin",`<div class="kp-win"><div class="big">🏆</div><p><b>Tuyệt vời! Em đã làm lại đúng tất cả các câu sai.</b> Khi thầy mở đáp án, em xem lời giải chi tiết để nắm chắc hơn nhé.</p></div>`);
}

/* =====================================================================
   BẢN 187 – LÀM LẠI TẤT CẢ CÂU SAI CỦA BÀI ĐÁNH GIÁ TOÀN DIỆN · LINK GMAIL BẤM LÀ LÀM
   • Nộp xong phần cuối: dưới điểm có 2 nút – "Làm lại các câu sai ở phần này" và "Làm lại tất cả các câu sai của bài đánh giá toàn diện".
   • Link trong Gmail (AppsScript_ThongBaoCauSai.gs gửi):
       ?ma=12-0001&lamsai=<id bài>[,<id bài>…]   → làm lại câu sai một phần / nhiều phần
       ?ma=12-0001&lambu=VIP21                   → mở phần chưa làm để làm bù (em nhập pass thầy cấp)
       ?ma=12-0001&btvn=VIP20                    → BTVN tuần này của bộ; chưa làm đủ các phần thì báo các phần còn thiếu
   ===================================================================== */
const idBai=x=>/^[A-Za-z0-9-]{6,40}$/.test(x);
async function boCua(made){ const a=acc(); let t=null;
  for(let k=0;k<3&&!t;k++){ try{ const r=await vipPost({a:"vip_bt_tt",ma:a.ma,made}); if(r&&r.ok) t=r; else if(r&&!r.busy) return r; }catch(err){} if(!t) await new Promise(z=>setTimeout(z,1500*(k+1))); }
  return t; }
async function saiMoBo(made){
  const a=acc(); if(!a){ moDn(); return; }
  const o=saiDlg(); o.classList.add("on"); document.body.style.overflow="hidden";
  $1("#saiBd").innerHTML=`<div class="kp-win"><div class="big">⏳</div><p>Đang gom câu sai của tất cả các phần…</p></div>`;
  const t=await boCua(made); const ds=(t&&t.ok&&t.ds)||[made];
  await taiDs(); const L=H.list||[], list=[];
  ds.forEach((m,i)=>{ const b=L.filter(x=>x.made===m).sort((x,y)=>String(y.id).localeCompare(String(x.id)))[0]; const ph=(t&&t.phan||[])[i];
    if(b) list.push({id:b.id,nhan:"Phần "+(i+1)+(ph&&ph.ten?" – "+ph.ten:"")}); });
  if(!list.length){ $1("#saiBd").innerHTML=`<div class="kp-win"><div class="big">📋</div><p>Em chưa nộp phần nào của bài này.</p></div>`; return; }
  saiMoDs(list,(t&&t.tenBo)||"");
}
/* nút thứ 2 ngay dưới điểm khi em nộp xong phần cuối của bài đánh giá toàn diện */
function saiThemBo(made,n){
  const st=$1("#saiTop"); if(!st||st.querySelector("[data-saibo]")) return;
  const b1=st.querySelector(".sai-big"); if(!b1) return;
  b1.insertAdjacentHTML("afterend",`<button type="button" class="btn btn-navy sai-big sai-bo" data-saibo="${esc(made)}">🔁 LÀM LẠI TẤT CẢ CÂU SAI CỦA BÀI ĐÁNH GIÁ TOÀN DIỆN (${n} PHẦN)</button>`);
}
document.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-saibo]"); if(b){ ev.preventDefault(); ev.stopPropagation(); saiMoBo(b.dataset.saibo); return; }
  const u=ev.target.closest("[data-lambu]"); if(u){ ev.preventDefault(); ev.stopPropagation(); const o=$1("#hsOv"); if(o) o.classList.remove("on"); moLamBu(u.dataset.lambu); }
},true);
async function choDe(made){ for(let k=0;k<80;k++){ const e=EXAMS&&EXAMS.find(x=>x.ma===made); if(e) return e; await new Promise(r=>setTimeout(r,250)); } try{ await vipLoad(); }catch(err){} return EXAMS.find(x=>x.ma===made)||null; }
async function moLamBu(made){
  const e=await choDe(made); if(!e){ toast("Chưa tìm thấy phần "+esc(made)+" trên web – em báo thầy nhé"); return; }
  if(!H.list) await taiDs();
  openExam(e);
  if(!e.vipLam) toast("🔒 Phần này thầy đang khoá – em nhắn thầy mở để làm bù nhé");
  else toast("Em nhập Pass làm bài thầy cấp rồi bấm “Vào làm đề VIP” để làm bù phần này");
}
async function moBtvn(made){
  const a=acc(); if(!a){ moDn(); return; }
  const o=dlg(); $1("#hsOvT").textContent="📗 BTVN TUẦN NÀY"; $1("#hsOvTabs").innerHTML=""; $1("#hsOvTools").innerHTML="";
  const v=$1("#hsOvV"); v.innerHTML=`<div class="pad">Đang kiểm tra bài làm của em…</div>`; o.dataset.k=""; o.classList.add("on");
  const t=await boCua(made);
  if(!t||!t.ok){ v.innerHTML=`<div class="pad">📡 ${esc((t&&t.error)||"Mạng chập chờn – em bấm lại link sau ít phút nhé.")}</div>`; return; }
  if(!t.du){
    const ph=t.phan||t.ds.map(m=>({ma:m,ten:m,xong:false}));
    v.innerHTML=`<div class="pad"><div class="vip-st k" style="font-size:15.5px;line-height:1.6">📗 <b>Em cần hoàn thành các phần thi chưa làm</b> thì mới nhận được phiếu BTVN tuần này (phiếu soạn riêng theo các câu em làm sai của <b>cả ${t.ds.length} phần</b>).</div>
      <table class="hs-hist bt-thieu" style="margin-top:12px"><tr><th>Phần</th><th>Trạng thái</th></tr>${ph.map((p,i)=>`<tr><td>Phần ${i+1}${p.ten?" – "+esc(p.ten):""}</td><td class="c">${p.xong?`✔ Đã làm (${esc(String(p.diem).replace(".",","))} điểm)`:`<button type="button" class="btn btn-gold" data-lambu="${esc(p.ma||t.ds[i])}">▶ Làm bù phần này</button>`}</td></tr>`).join("")}</table>
      <p style="margin-top:10px;font-size:14px;color:#5d6678">Làm bù xong phần cuối cùng, em bấm lại link BTVN trong Gmail (hoặc nút 📗 BTVN TUẦN NÀY trong đề) là nhận được phiếu.</p></div>`;
    return;
  }
  o.classList.remove("on");
  const e=await choDe(t.ds[t.ds.length-1]||made); if(!e){ toast("Chưa tìm thấy bài trên web – em báo thầy nhé"); return; }
  if(!H.list) await taiDs();
  openExam(e);
  for(let k=0;k<20;k++){ const n=$1(`#exBody .bt-bar [data-bt="nay"]`); if(n){ n.click(); return; } await new Promise(r=>setTimeout(r,300)); }
}
(function(){
  let P; try{ P=new URLSearchParams(location.search); }catch(err){ return; }
  const ma=fmtMa(P.get("ma")||""), ls=(P.get("lamsai")||"").split(",").filter(idBai).slice(0,12), bu=(P.get("lambu")||"").toUpperCase(), bt=(P.get("btvn")||"").toUpperCase(), sb=(P.get("lamsaibo")||"").toUpperCase();
  const vm=x=>/^VIP\d{1,4}$/.test(x);
  if(!MA_RE.test(ma)||!(ls.length||vm(bu)||vm(bt)||vm(sb))) return;
  try{ history.replaceState(null,"",location.pathname+location.hash); }catch(err){ }
  const lam=()=>{ if(ls.length) kpMo({bai:ls.join(",")}); else if(vm(sb)) saiMoBo(sb); else if(vm(bu)) moLamBu(bu); else moBtvn(bt); };
  setTimeout(()=>{
    const a=acc();
    if(a&&a.ma===ma){ lam(); return; }
    H.mode=/^\d{2}-\d{4}$/.test(ma)?"vip":"td"; moDn();
    setTimeout(()=>{ const i=$1("#hdMa"); if(i) i.value=ma; const m=$1("#hdMsg"); if(m) m.textContent="Em đăng nhập (mã số "+ma+") để làm tiếp nhé."; },200);
    const cho=setInterval(()=>{ const b=acc(); if(b&&b.ma===ma){ clearInterval(cho); const o=$1("#hsOv"); if(o) o.classList.remove("on"); setTimeout(lam,300); } },800); setTimeout(()=>clearInterval(cho),600000);
  },900);
})();

/* --- 6.3 ĐỀ KHẮC PHỤC LỖI SAI – kiểu game: hệ thống · gợi ý · sai thì làm bài tương tự khác --- */
const KP={busy:false};
function kpDlg(){
  let o=$1("#kpOv"); if(o) return o;
  o=document.createElement("div"); o.id="kpOv"; o.className="kp-ov"; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true");
  o.innerHTML=`<div class="kp-dlg"><div class="kp-hd"><b>🛠 ĐỀ KHẮC PHỤC LỖI SAI</b><span class="st" id="kpSt"></span><button type="button" id="kpX">✕ Đóng</button></div><div class="kp-pg"><i id="kpPg" style="width:0"></i></div><div class="kp-bd" id="kpBd"></div></div>`;
  document.body.appendChild(o);
  o.addEventListener("click",ev=>{ if(ev.target.closest("#kpX")){ o.classList.remove("on"); document.body.style.overflow=$1("#exam.open")?"hidden":""; } });
  return o;
}
function kpVe(html){ const b=$1("#kpBd"); b.innerHTML=html; b.scrollTop=0; typeset(b); }
function kpHead(){
  const n=KP.ds.length, xong=KP.ds.filter(c=>c.xong).length;
  $1("#kpSt").innerHTML=`Ải ${Math.min(xong+1,n)}/${n} · ⭐ ${KP.xp} XP${KP.chuoi>1?` · 🔥 ${KP.chuoi}`:""}`;
  $1("#kpPg").style.width=(n?Math.round(xong/n*100):0)+"%";
}
const qNhan=c=>`Câu ${c.phan}.${c.cau}`;
async function kpMo(o){
  o=o||{}; const a=acc();
  if(!a){ KP.sau=o; moDn(); toast("Em nhập mã số trước, rồi hệ thống mở đề khắc phục lỗi sai"); return; }
  const ov=kpDlg(); ov.classList.add("on"); document.body.style.overflow="hidden";
  KP.ma=a.ma; KP.xp=KP.xp||0; KP.chuoi=0; KP.bai=o.bai||""; KP.bo=o.bo||"";
  $1("#kpSt").textContent=""; $1("#kpPg").style.width="0";
  kpVe(`<div class="kp-win"><div class="big">⏳</div><p>Hệ thống đang gom các lỗi sai của em…</p></div>`);
  /* bản 200: lần sau mở lại → hiện NGAY danh sách lỗi sai đã lưu trên máy (và tải sẵn câu), máy chủ cập nhật chạy ngầm */
  KP.daHien=false; KP.c=null; const khoaLs="kp200_"+a.ma+"_"+(KP.bai||KP.bo||"moi"), cu=lsGet(khoaLs), phien=KP.phien=(KP.phien||0)+1;
  if(cu&&cu.ok&&Array.isArray(cu.bai)&&!(cu.thieu&&cu.thieu.length)) kpApDung(cu,true);
  let j=null; for(let k=0;k<3&&!j;k++){ try{ j=await vipPost({a:"vip_bt_kp_ds",ma:a.ma,bai:KP.bai,bo:KP.bo}); if(j&&j.busy){ j=null; await new Promise(r=>setTimeout(r,2000)); } }catch(err){ await new Promise(r=>setTimeout(r,1500)); } }
  if(j&&!j.ok&&/không hợp lệ/i.test(j.error||"")){   // bản 198: máy chủ chưa có đề khắc phục kiểu game → chuyển sang LÀM LẠI CÂU SAI (vip_sai)
    $1("#kpOv").classList.remove("on");
    if(KP.bai) { SAI0.mo(KP.bai); return; }
    if(KP.bo) { SAI0.bo(KP.bo); return; }
    await taiDs(); const v=(H.list||[]).filter(b=>/^VIP\d/i.test(b.made||"")).sort((x,y)=>String(y.id).localeCompare(String(x.id)))[0];
    if(v){ SAI0.bo(v.made); return; }
    toast("Em chưa có bài VIP nào để làm lại câu sai"); return; }
  if((!j||!j.ok)&&KP.daHien&&phien===KP.phien) return;   // đang dùng danh sách trên máy – mạng lỗi thì giữ nguyên
  if(!j||!j.ok){ kpVe(`<div class="kp-win"><div class="big">📡</div><p>${esc((j&&j.error)||"Mạng chập chờn – em thử lại nhé.")}</p><div class="kp-btns" style="justify-content:center"><button class="btn btn-gold" type="button" id="kpLai">↻ Thử lại</button></div></div>`); return; }
  if(phien!==KP.phien) return;
  try{ lsSet(khoaLs,{ok:true,bai:j.bai||[]}); }catch(err){}
  if(KP.daHien){   // đã hiện danh sách từ máy: chỉ cập nhật lại (không làm gián đoạn em đang làm)
    const moi=new Map(); (j.bai||[]).forEach(b=>{ if(b.tk) KP.ve[b.made]=b.tk; (b.cau||[]).forEach(c=>moi.set(b.made+"|"+c.id,c)); });
    KP.ds.forEach(c=>{ const m=moi.get(c.made+"|"+c.id); if(m&&m.xong) c.xong=true; if(m&&Array.isArray(m.y)) c.y=m.y; });
    if(!(j.thieu&&j.thieu.length)){ if(!KP.c&&$1("#kpBatDau")){ kpApDung(j,false); } else kpHead(); return; }
  }
  kpApDung(j,false,true);
}
function kpApDung(j,tuMay,napThieu){
  KP.daHien=!!tuMay; KP.c=null;
  KP.raw=j.bai||[]; KP.ve=KP.ve&&tuMay===false?KP.ve:{}; KP.pre=KP.pre||{}; KP.tiep=null;
  { const sig=KP.raw.map(b=>b.made+(b.khoa?"🔒":"")).join(); if(KP.sig!==undefined&&KP.sig!==sig) KP.pre={}; KP.sig=sig; }   // bản 210: thầy vừa mở đáp án → bỏ các câu đã tải sẵn lúc còn khoá
  KP.raw.forEach(b=>{ if(b.tk) KP.ve[b.made]=b.tk; });
  return kpApDung2(j,napThieu);
}
async function kpApDung2(j,napThieu){
  if(napThieu&&j.thieu&&j.thieu.length){   // máy chủ chưa có câu nhân bản: máy em lấy file trên web gửi lên (chỉ 1 lần duy nhất)
    kpVe(`<div class="kp-win"><div class="big">⚙️</div><p>Hệ thống đang chuẩn bị đề nhân bản (chỉ lần đầu tiên, khoảng 10 giây)…</p></div>`);
    for(const md of j.thieu){ try{ const nb=await (await fetch("/assets/vip/"+md+".nb",{cache:"no-store"})).text(); await vipPost({a:"vip_kp_nap",made:md,nb}); }catch(err){ console.warn("Nạp câu nhân bản:",err); } }
  }
  const seen=new Set(); KP.ds=[];
  KP.raw.filter(b=>b.mo).forEach(b=>b.cau.forEach(c=>{ const k=b.made+"|"+c.id; if(seen.has(k)) return; seen.add(k); KP.ds.push(Object.assign({made:b.made,ten:b.ten},c)); }));
  { const st=kpTienDo(); KP.ds.forEach(c=>{ const v=st[c.made+"|"+c.id]; if(v&&v.lan) c.lan=Math.max(c.lan||0,+v.lan||0); }); }   // bản 253: nhớ em đã làm tới bản nào → mở lại không ra lại câu cũ
  kpTong(); kpTaiHet();
}
/* bản 253: tiến độ từng ải lưu trên máy em (đếm bản tương tự đã làm); máy chủ cũng tự bỏ các bản em đã làm theo nhật kí */
function kpTienDo(){ try{ return lsGet("kp253_"+KP.ma)||{}; }catch(e){ return {}; } }
function kpLuuTienDo(c){ try{ const st=kpTienDo(); st[c.made+"|"+c.id]={lan:c.lan||0,t:Date.now()}; lsSet("kp253_"+KP.ma,st); }catch(e){} }
function kpTong(){
  const khoa=KP.raw.filter(b=>!b.mo), con=KP.ds.filter(c=>!c.xong);
  kpHead();
  const list=KP.raw.filter(b=>b.mo).map(b=>`<div class="kp-bai"><h5>👑 ${esc(b.ten)} <small style="color:#6b7280;font-weight:400">· ${esc(b.t)} · ${esc(b.diem)} điểm</small> ${b.khoa?`<small style="color:#b45309;font-weight:600">🔒 đề gốc chưa mở đáp án · bài tương tự vẫn có lời giải</small>`:`<button type="button" class="hs-link" data-kpxem="${esc(b.id)}" style="font-size:13px">📖 Xem lại bài làm</button>`}</h5>
    ${b.cau.length?b.cau.map(c=>{ const d=KP.ds.find(x=>x.made===b.made&&x.id===c.id); return `<span class="kp-chip ${d&&d.xong?"xong":""}">${d&&d.xong?"✔":d&&d.boQua?"⏭":"✘"} ${qNhan(c)} · ${esc(c.dang||"")}${d&&!d.xong&&d.boQua?` <small style="color:#b45309">(đã bỏ qua – cần hỗ trợ)</small>`:""}</span>`; }).join(""):`<span class="kp-chip xong">🎉 Không sai câu nào</span>`}</div>`).join("");
  const kh=khoa.length?`<div class="kp-gy">🔒 ${khoa.length} bài VIP chưa được thầy mở đáp án (${khoa.map(b=>esc(b.ten)).join("; ")}) – câu sai của các bài này sẽ hiện khi thầy mở.</div>`:"";
  if(!KP.raw.length){ kpVe(`<div class="kp-win"><div class="big">📭</div><p>Em chưa có bài đề VIP nào. Làm đề VIP xong, khi thầy mở đáp án em quay lại đây để khắc phục lỗi sai nhé.</p></div>`); return; }
  kpVe(`<div class="kp-sys">📢 <b>Hệ thống:</b> ${con.length?`Em có <b>${con.length}</b> câu sai cần khắc phục${KP.bai?" trong bài này":` (từ ${KP.raw.length} bài VIP gần nhất)`}. Mỗi câu là 1 <b>ải</b>: hệ thống ra bài tương tự (chỉ đổi số). Làm <b>đúng</b> mới được qua ải; sai thì xem ngay đáp án + lời giải rồi làm bài tương tự khác (tối đa 10 lần).<br>✍ Với đề VIP mới, câu trắc nghiệm / đúng sai em làm sai sẽ chuyển thành <b>câu trả lời ngắn – em tự gõ đáp số</b>, không chọn phương án nữa.<br>⏭ Câu nào <b>khó quá</b> hoặc em thấy <b>đề có vấn đề</b> thì bấm <b>Bỏ qua</b>: câu đó chuyển xuống cuối để làm sau – những câu còn lại cuối cùng là câu em cần thầy hỗ trợ.`:`🎉 Em đã khắc phục <b>tất cả</b> lỗi sai! Giữ phong độ nhé.`}</div>
    <div class="kp-gy">ℹ️ <b>Đề khắc phục lỗi sai là đề NHÂN BẢN:</b> gồm các câu <b>tương tự</b> (chỉ thay số) những câu em đã làm sai – <b>không phải làm lại đúng bài em đã làm</b>.</div>
    ${kh}<div class="kp-list">${list}</div>
    <div class="kp-btns">${con.length?`<button type="button" class="btn btn-gold" id="kpBatDau">▶ Bắt đầu vượt ải (${con.length} câu)</button>`:""}${KP.ds.length?`<button type="button" class="btn btn-line" id="kpLuyenHet">🔁 Luyện lại tất cả ${KP.ds.length} câu</button>`:""}</div>`);
}
function kpTiep(){
  const c=KP.ds.find(x=>!x.xong&&!x.bo);
  if(!c){ kpXong(); return; }
  KP.c=c; KP.lan=((c.lan||0)%10)+1; kpCau();
}
const kpNgu=ms=>new Promise(r=>setTimeout(r,ms));
/* lấy 1 câu nhân bản từ máy chủ – có bộ nhớ đệm để tải trước câu kế tiếp trong lúc em đang làm */
function kpLay(c,lan){
  const k=c.made+"|"+c.id+"|"+lan;
  if(!KP.pre[k]) KP.pre[k]=(async()=>{
    for(let t=0;t<3;t++){ try{ const j=await vipPost({a:"vip_bt_kp_cau",ma:KP.ma,made:c.made,id:c.id,lan,ve:KP.ve[c.made]||"",y:Array.isArray(c.y)?c.y.join(","):""}); if(j&&j.busy){ await kpNgu(2000); continue; } if(j&&j.ok) return j; delete KP.pre[k]; return j; }catch(err){ await kpNgu(1500); } }
    delete KP.pre[k]; return null;
  })();
  return KP.pre[k];
}
/* bản 200: vừa có danh sách lỗi sai là tải sẵn NGAY bài tương tự đầu tiên của MỌI ải (chạy song song, 4 luồng)
   → em đọc danh sách xong bấm "Bắt đầu" là câu hiện ra luôn, sang ải nào cũng không phải chờ */
function kpTaiHet(){ const ds=KP.ds.filter(x=>!x.xong&&!x.bo).slice(0,40); let i=0;
  const chay=async()=>{ while(i<ds.length){ const c=ds[i++]; try{ await kpLay(c,((c.lan||0)%10)+1); }catch(err){} } };
  for(let k=0;k<4;k++) chay(); }
function kpTaiTruoc(){ const c=KP.c, nx=KP.ds.find(x=>!x.xong&&!x.bo&&x!==c); if(nx) kpLay(nx,((nx.lan||0)%10)+1); }
async function kpCau(){
  const c=KP.c; kpHead(); KP.chon=null; KP.gyDung=false;
  let j=KP.tiep; KP.tiep=null;
  if(!j){ const pr=kpLay(c,KP.lan); kpVe(`<div class="kp-win"><div class="big">🎲</div><p>Hệ thống đang ra bài tương tự…</p></div>`); j=await pr; }
  if(j&&!j.ok&&/không hợp lệ/i.test(j.error||"")){   // bản 198: máy chủ chưa có đề khắc phục kiểu game → chuyển sang LÀM LẠI CÂU SAI (vip_sai)
    $1("#kpOv").classList.remove("on");
    if(KP.bai) { SAI0.mo(KP.bai); return; }
    if(KP.bo) { SAI0.bo(KP.bo); return; }
    await taiDs(); const v=(H.list||[]).filter(b=>/^VIP\d/i.test(b.made||"")).sort((x,y)=>String(y.id).localeCompare(String(x.id)))[0];
    if(v){ SAI0.bo(v.made); return; }
    toast("Em chưa có bài VIP nào để làm lại câu sai"); return; }
  if(!j||!j.ok){ kpVe(`<div class="kp-win"><div class="big">📡</div><p>${esc((j&&j.error)||"Mạng chập chờn – em thử lại nhé.")}</p><div class="kp-btns" style="justify-content:center"><button class="btn btn-gold" type="button" id="kpCauLai">↻ Thử lại</button><button class="btn btn-line" type="button" id="kpVeDs">☰ Danh sách lỗi sai</button></div></div>`); return; }
  KP.q=j.q; KP.tk=j.tk; KP.tong=j.tong; KP.lanQ=j.lan; KP.kk=j.kk||""; KP.khoa=!!j.khoa&&!KP.kk;   // bản 213: bài tương tự luôn kèm khoá chấm + lời giải → chấm ngay trên máy (< 0,1 s)
  const q=j.q, so=KP.ds.filter(x=>x.xong).length+1;
  const msg=KP.thongBao||`Ải ${so}: <b>${qNhan(c)}</b> của đề <b>${esc(c.ten)}</b> – em đã làm ${c.st==="none"?"bỏ trống":c.st==="part"?"sai một số ý":"sai"}. Đây là <b>bài tương tự – nhân bản, chỉ thay số</b>${(j.so||j.lan)?` (bản ${j.so||j.lan}/${j.tong})`:""}, không phải câu cũ. Làm đúng để vượt ải!`;
  KP.thongBao="";
  let ui="";
  const kieu=q.kieu||"", can=q.can||1, ml=q.ml||4;
  if(kieu==="tln") ui=`<div class="kp-in"><label for="kpIn"><b>✍ Em tự gõ đáp số:</b></label><input id="kpIn" inputmode="decimal" autocomplete="off" maxlength="${ml}" placeholder="VD: -1,5"><span class="sa-keys kp-keys"><button type="button" class="kp-k" data-kpk="neg" aria-label="Dấu âm" title="Dấu âm">−</button><button type="button" class="kp-k" data-kpk="com" aria-label="Dấu phẩy thập phân" title="Dấu phẩy">,</button><button type="button" class="kp-k" data-kpk="frac" aria-label="Dấu phân số" title="Phân số">/</button></span></div>`;
  else if(kieu==="ds"){ KP.chon={}; ui=`<div class="kp-ds kp-ds9">${(q.ys||[]).map(y=>`<div class="r"><div><b>${"abcd"[y.i]})</b> ${rich(y.nd)}</div>${y.loai==="so"?`<div class="kp-in9"><input data-kpin="${y.i}" inputmode="decimal" autocomplete="off" maxlength="${ml}" placeholder="Đáp số"><span class="sa-keys kp-keys"><button type="button" class="kp-k" data-kpk="neg" aria-label="Dấu âm" title="Dấu âm">−</button><button type="button" class="kp-k" data-kpk="com" aria-label="Dấu phẩy thập phân" title="Dấu phẩy">,</button><button type="button" class="kp-k" data-kpk="frac" aria-label="Dấu phân số" title="Phân số">/</button></span></div>`:`<div class="tf" data-kptf="${y.i}"><button type="button" data-v="D">Đúng</button><button type="button" data-v="S">Sai</button></div>`}</div>`).join("")}</div>`; }
  else if(q.phan==="I") ui=`<div class="kp-op">${q.opts.map((o,i)=>`<button type="button" data-kpop="${"ABCD"[i]}"><b>${"ABCD"[i]}.</b><span>${rich(o)}</span></button>`).join("")}</div>`;
  else if(q.phan==="II"){ const ys=q.opts; ui=`<div class="kp-ds">${[0,1,2,3].map(i=>`<div class="r"><div><b>${"abcd"[i]})</b> ${rich(ys[i]||"")}</div><div class="tf" data-kptf="${i}"><button type="button" data-v="D">Đúng</button><button type="button" data-v="S">Sai</button></div></div>`).join("")}</div>`; KP.chon=[null,null,null,null]; }
  else ui=`<div class="kp-in"><label for="kpIn"><b>Đáp số:</b></label><input id="kpIn" inputmode="decimal" autocomplete="off" placeholder="VD: -1,5"><span class="sa-keys kp-keys"><button type="button" class="kp-k" data-kpk="neg" aria-label="Dấu âm" title="Dấu âm">−</button><button type="button" class="kp-k" data-kpk="com" aria-label="Dấu phẩy thập phân" title="Dấu phẩy">,</button><button type="button" class="kp-k" data-kpk="frac" aria-label="Dấu phân số" title="Phân số">/</button></span></div>`;
  const luat=kieu==="tln"?`<div class="kp-gy kp-luat">✍ <b>Câu trả lời ngắn:</b> em làm ra giấy rồi <b>tự gõ đáp số</b> (tối đa ${ml} kí tự, số thập phân dùng dấu phẩy, VD: -1,5). Gõ đúng là qua ải.</div>`
    :kieu==="ds"?`<div class="kp-gy kp-luat">✍ Em chỉ làm lại <b>các ý đã sai</b>${(q.ys||[]).some(y=>y.loai==="so")?", mỗi ý <b>tự gõ đáp số</b>":""}.${can>1?` Có ý vẫn chọn Đúng/Sai nên em phải đúng <b>${can} bản liên tiếp</b> mới qua ải (đang đúng liên tiếp: <b>${c.chuoi||0}/${can}</b>).`:""}</div>`
    :kieu==="tn3"?`<div class="kp-gy kp-luat">🎯 Câu này không đổi được sang đáp số nên vẫn là trắc nghiệm – em phải làm đúng <b>${can} bản liên tiếp</b> mới qua ải (đang đúng liên tiếp: <b>${c.chuoi||0}/${can}</b>). Sai 1 bản là đếm lại từ đầu, nên đừng bấm bừa nhé!</div>`:"";
  kpVe(`<div class="kp-sys">📢 <b>Hệ thống:</b> ${msg}</div>${luat}
    <div class="kp-q"><div style="margin-bottom:6px"><span class="kp-tag">${kieu==="tln"||kieu==="ds"?"✍ Trả lời ngắn":"Phần "+q.phan}</span><span class="kp-tag">${esc(q.dang||c.dang||"")}</span></div>
      <div>${rich(q.nd)}</div>${q.img?`<div style="text-align:center;margin-top:8px"><img src="${esc(imgUrl(q.img))}" alt="" style="max-width:100%"></div>`:""}${ui}</div>
    <div id="kpGyBox"></div>
    <div class="kp-btns"><button type="button" class="btn btn-line" id="kpGy" ${q.gy?"":"disabled"}>💡 Gợi ý</button><button type="button" class="btn btn-gold" id="kpTra">✔ Kiểm tra</button><button type="button" class="btn btn-line kp-boqua" id="kpBoQua" title="Câu khó quá hoặc đề có vấn đề: tạm bỏ qua, câu này chuyển xuống cuối để làm sau">⏭ Bỏ qua</button><button type="button" class="btn btn-line" id="kpVeDs">☰ Danh sách lỗi sai</button></div>
    <div id="kpKq"></div>`);
  const ip=$1("#kpIn")||$1("#kpBd [data-kpin]"); if(ip){ ip.focus(); }
  document.querySelectorAll("#kpBd #kpIn,#kpBd [data-kpin]").forEach(x=>x.addEventListener("keydown",ev=>{ if(ev.key==="Enter") kpTra(); }));
  kpTaiTruoc();
  { const l1=((KP.lanQ||KP.lan)%10)+1; kpLay(c,l1); kpLay(c,(l1%10)+1); }   // bản 200: tải sẵn 2 bài tương tự kế tiếp của chính ải này → bấm "Làm bài tương tự khác" là hiện ngay
}
function kpGiai(kk,tk){ try{ const b=atob(kk); let o=""; for(let i=0;i<b.length;i++) o+=String.fromCharCode(b.charCodeAt(i)^tk.charCodeAt(i%tk.length)); return JSON.parse(decodeURIComponent(escape(o))); }catch(e){ return null; } }
function kpSo(x){ x=String(x==null?"":x).trim().replace(/\s/g,"").replace(",",".").replace(/[−–]/g,"-"); const f=/^([-+]?\d+)\/(\d+)$/.exec(x); if(f&&+f[2]) return +f[1]/+f[2]; return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(x)?parseFloat(x):null; }
function kpKhop(keys,a){ const n=kpSo(a), nm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s/g,"");
  return (keys||[]).some(kk=>{ const kn=kpSo(kk); return kn!==null&&n!==null?Math.abs(kn-n)<1e-9:nm(kk)===nm(a); }); }
function kpChamMay(ans,thu){
  if(!KP.kk||!KP.tk) return null; const k=kpGiai(KP.kk,KP.tk); if(!k) return null;
  let dung=false;
  if(k.kieu==="tln") dung=kpKhop(k.keys,ans);   // bản 259: trả lời ngắn
  else if(k.kieu==="ds") dung=(k.ys||[]).every(y=>{ const g=String((ans||{})[y.i]==null?"":(ans||{})[y.i]).trim(); return y.loai==="so"?kpKhop(y.keys,g):g.toUpperCase().replace("Đ","D").charAt(0)===y.da; });
  else if(k.phan==="I") dung=String(ans||"").toUpperCase().charAt(0)===k.da;
  else if(k.phan==="II") dung=Array.isArray(ans)&&k.da.length===4&&[0,1,2,3].every(i=>String(ans[i]||"").toUpperCase().replace("Đ","D")===k.da[i]);
  else { const n=kpSo(ans), nm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
    dung=(k.keys||[]).some(kk=>{ const kn=kpSo(kk); return kn!==null&&n!==null?Math.abs(kn-n)<1e-9:nm(kk)===nm(ans); }); }
  return {ok:true,dung,da:k.hien,lg:k.lg,het:!dung&&thu>=10};
}
async function kpTra(){
  if(KP.busy) return; const q=KP.q, c=KP.c;
  let ans=KP.chon;
  if(q.phan==="III"||q.kieu==="tln"){ ans=($1("#kpIn")||{}).value||""; if(!ans.trim()){ toast("Em gõ đáp số trước nhé"); return; } }
  else if(q.kieu==="ds"){ ans={}; for(const y of q.ys||[]){ const v=y.loai==="so"?(($1(`#kpBd [data-kpin="${y.i}"]`)||{}).value||"").trim():(KP.chon||{})[y.i];
      if(!v){ toast(y.loai==="so"?`Em gõ đáp số cho ý ${"abcd"[y.i]}) nhé`:`Em chọn Đúng/Sai cho ý ${"abcd"[y.i]}) nhé`); return; } ans[y.i]=v; } }
  else if(q.phan==="I"&&!ans){ toast("Em chọn 1 phương án trước nhé"); return; }
  else if(q.phan==="II"&&ans.some(x=>!x)){ toast("Em chọn Đúng/Sai cho đủ 4 ý nhé"); return; }
  KP.busy=true; const bt=$1("#kpTra"); if(bt){ bt.disabled=true; bt.textContent="Đang chấm…"; }
  let j=null;
  // bản 200: chấm NGAY trên máy (khoá đáp án đi kèm câu, đã mã hoá) – máy chủ chỉ ghi nhật kí chạy ngầm, không phải chờ
  const loc=kpChamMay(ans,(c.thu||0)+1);
  if(loc){ j=loc; KP.busy=false; vipPost({a:"vip_bt_kp_tra",ma:KP.ma,tk:KP.tk,ans,thu:(c.thu||0)+1}).catch(()=>{}); }   // bản 207: sửa lỗi câu 2 bấm Kiểm tra bị đơ (KP.busy không được trả lại)
  else try{ for(let k=0;k<3&&!j;k++){ try{ j=await vipPost({a:"vip_bt_kp_tra",ma:KP.ma,tk:KP.tk,ans,thu:(c.thu||0)+1}); }catch(err){ await new Promise(r=>setTimeout(r,1500)); } } }
  finally{ KP.busy=false; }
  if(!j||!j.ok){ if(bt){ bt.disabled=false; bt.textContent="✔ Kiểm tra"; } toast(esc((j&&j.error)||"Mạng chập chờn – em bấm Kiểm tra lại nhé")); return; }
  document.querySelectorAll("#kpBd [data-kpop],#kpBd .tf button,#kpBd input,#kpTra,#kpGy").forEach(b=>b.disabled=true);
  if(bt) bt.textContent="✔ Đã chấm";
  const khoa=!!(j.khoa||KP.khoa);   // bản 210: thầy chưa mở đáp án → chỉ báo Đúng / Sai, không hiện đáp án + lời giải
  if(q.phan==="I"){ document.querySelectorAll("#kpBd [data-kpop]").forEach(b=>{ if(!khoa&&b.dataset.kpop===j.da) b.classList.add("dung"); else if(b.dataset.kpop===ans) b.classList.add(j.dung?"dung":"sai"); }); }
  let kq;
  c.lan=Math.max(c.lan||0,KP.lanQ||KP.lan); kpLuuTienDo(c);
  [KP.lan,KP.lanQ].forEach(l=>{ if(l) delete KP.pre[c.made+"|"+c.id+"|"+l]; });   // bản 253: câu vừa làm không bao giờ được lấy lại từ bộ nhớ tải sẵn
  const can=Math.max(1,+q.can||1); c.chuoi=j.dung?(c.chuoi||0)+1:0;   // bản 259: câu giữ trắc nghiệm / còn ý Đúng-Sai → đúng "can" bản liên tiếp mới qua
  if(j.dung&&c.chuoi<can){
    KP.chuoi++;
    kq=`<div class="kp-sys ok">✔ <b>Hệ thống: ĐÚNG!</b> Chuỗi đúng liên tiếp: <b>${c.chuoi}/${can}</b>. Làm đúng thêm <b>${can-c.chuoi}</b> bản tương tự nữa (liên tiếp) là vượt ải ${qNhan(c)}.</div>`;
  } else if(j.dung){
    c.xong=true; KP.chuoi++; const xp=10+(KP.gyDung?0:5)+Math.max(0,5-(c.thu||0)*2); KP.xp+=xp;
    kq=`<div class="kp-sys ok">🎉 <b>Hệ thống: CHÍNH XÁC!</b> Em đã vượt ải ${qNhan(c)} <span class="kp-xp">+${xp} XP</span>${KP.chuoi>1?` · 🔥 chuỗi ${KP.chuoi} câu đúng liên tiếp`:""}</div>`;
  } else {
    c.thu=(c.thu||0)+1; KP.chuoi=0; KP.tiepQ=j.tiep&&j.tiep.ok?j.tiep:null;
    kq=khoa?(j.het||c.thu>=10?`<div class="kp-sys bad">⛔ <b>Hệ thống:</b> Em đã làm ${c.thu} bài tương tự mà chưa đúng – hệ thống ghi lại để <b>thầy hỗ trợ riêng</b>. Sang ải khác nhé; lời giải sẽ mở khi thầy mở đáp án.</div>`
      :`<div class="kp-sys bad">❌ <b>Hệ thống: CHƯA ĐÚNG.</b> Em xem lại cách làm rồi làm <b>bài tương tự khác</b> – phải làm đúng mới qua ải. <small>(Thầy chưa mở đáp án nên chưa hiện đáp án và lời giải.)</small></div>`)
    :j.het||c.thu>=10?`<div class="kp-sys bad">⛔ <b>Hệ thống:</b> Đáp án đúng: <b>${esc(j.da)}</b>. Em đã làm ${c.thu} bài tương tự mà chưa đúng – hệ thống ghi lại để <b>thầy hỗ trợ riêng</b>. Đọc thật kĩ lời giải siêu chi tiết bên dưới rồi sang ải khác nhé.</div>`
      :`<div class="kp-sys bad">❌ <b>Hệ thống: CHƯA ĐÚNG.</b> Đáp án đúng: <b>${esc(j.da)}</b>. Em đọc kĩ lời giải (bấm <b>🔎 Chi tiết hơn</b> ở bước chưa hiểu) rồi làm <b>bài tương tự khác</b> – phải làm đúng mới qua ải.</div>`;
    if(j.het||c.thu>=10) c.bo=true;
  }
  const nut=j.dung&&!c.xong?`<button type="button" class="btn btn-gold" id="kpChuoi">▶ Làm bản tiếp theo (${c.chuoi}/${can})</button>`
    :j.dung?(KP.ds.some(x=>!x.xong&&!x.bo)?`<button type="button" class="btn btn-gold" id="kpNext">➡ Sang ải tiếp theo</button>`:`<button type="button" class="btn btn-gold" id="kpNext">🏁 Hoàn thành</button>`)
    :(c.bo?`<button type="button" class="btn btn-gold" id="kpNext">➡ Sang ải khác</button>`:`<button type="button" class="btn btn-gold" id="kpTuongTu">🔁 Làm bài tương tự khác (lần ${c.thu+1}/10)</button>`);
  const lgH=khoa||!String(j.lg||"").trim()?`<div class="kp-gy" style="margin-top:8px">🔒 <b>Lời giải chi tiết</b> sẽ hiện khi thầy mở đáp án đề này.</div>`
    :`<div style="margin-top:8px"><b>📘 Lời giải</b> <small style="color:#6b7280">(bản rút gọn – bấm 🔎 Chi tiết hơn ở mỗi bước để xem siêu chi tiết)</small></div>${lgKp(j.lg)}`;
  $1("#kpKq").innerHTML=kq+lgH+`<div class="kp-btns">${nut}${!j.dung&&!c.bo?`<button type="button" class="btn btn-line kp-boqua" id="kpBoQua" title="Tạm bỏ qua – câu này chuyển xuống cuối để làm sau">⏭ Bỏ qua</button>`:""}<button type="button" class="btn btn-line" id="kpVeDs">☰ Danh sách lỗi sai</button></div>`;
  typeset($1("#kpKq")); kpHead();
  $1("#kpKq").scrollIntoView({behavior:"smooth",block:"start"});
}
/* bản 379 (12/12/2026): nút ⏭ BỎ QUA – câu khó quá hoặc đề có vấn đề thì em tạm bỏ qua: câu đó chuyển xuống CUỐI hàng (lần sau ra bản tương tự khác),
   em làm tiếp các ải còn lại; những câu còn đọng lại cuối cùng là những câu em thực sự cần thầy / trợ giảng hỗ trợ. */
function kpBoQua(){
  const c=KP.c; if(!c||KP.busy) return;
  const con=KP.ds.filter(x=>!x.xong&&!x.bo);
  c.boQua=(c.boQua||0)+1; c.chuoi=0;
  c.lan=Math.max(c.lan||0,KP.lanQ||KP.lan||0); kpLuuTienDo(c);   // quay lại câu này sẽ ra bản tương tự KHÁC (bản vừa rồi có thể bị lỗi đề)
  [KP.lan,KP.lanQ].forEach(l=>{ if(l) delete KP.pre[c.made+"|"+c.id+"|"+l]; });
  KP.tiep=null; KP.tiepQ=null;
  const i=KP.ds.indexOf(c); if(i>=0){ KP.ds.splice(i,1); KP.ds.push(c); }
  if(con.length<=1){ KP.thongBao=`Đây là ải <b>cuối cùng</b> còn lại (${qNhan(c)}) – hệ thống ra bản tương tự khác. Nếu vẫn chưa làm được, em ghi lại để hỏi thầy / trợ giảng nhé.`; }
  else { const sl=con.filter(x=>x.boQua).length; toast(`⏭ Đã tạm bỏ qua ${qNhan(c)} – câu này chuyển xuống cuối.${sl>1?` Em đang để lại ${sl} câu cần hỗ trợ.`:""}`); }
  kpTiep();
}
function kpXong(){
  kpHead();
  const n=KP.ds.filter(c=>c.xong).length, bo=KP.ds.filter(c=>c.bo&&!c.xong).length;
  kpVe(`<div class="kp-win"><div class="big">${bo?"💪":"🏆"}</div><h3 style="margin:6px 0">${bo?"Đã đi hết các ải!":"XUẤT SẮC – Em đã khắc phục hết lỗi sai!"}</h3>
    <p>Vượt <b>${n}</b> ải · ⭐ <b>${KP.xp}</b> XP${bo?` · <b>${bo}</b> câu chưa vượt (thầy sẽ hỗ trợ riêng)`:""}.</p>
    <div class="kp-btns" style="justify-content:center"><button type="button" class="btn btn-gold" id="kpVeDs">☰ Xem lại danh sách</button><button type="button" class="btn btn-line" id="kpDong2">✕ Đóng</button></div></div>`);
}
document.addEventListener("click",ev=>{
  const t=ev.target; if(!t.closest||!t.closest("#kpOv")) return;
  const op=t.closest("[data-kpop]"); if(op&&!op.disabled){ KP.chon=op.dataset.kpop; document.querySelectorAll("#kpBd [data-kpop]").forEach(b=>b.classList.toggle("on",b===op)); return; }
  const tf=t.closest(".tf button"); if(tf&&!tf.disabled){ const i=+tf.parentNode.dataset.kptf; KP.chon[i]=tf.dataset.v; tf.parentNode.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b===tf)); return; }
  if(t.closest("#kpGy")){ if(KP.q&&KP.q.gy){ KP.gyDung=true; const g=$1("#kpGyBox"); g.innerHTML=`<div class="kp-gy">💡 <b>Gợi ý:</b> ${rich(KP.q.gy)}</div>`; typeset(g); } return; }
  if(t.closest("#kpTra")){ kpTra(); return; }
  const xb=t.closest("[data-kpxem]"); if(xb){ $1("#kpOv").classList.remove("on"); vipXemLai(xb.dataset.kpxem); return; }
  if(t.closest("#kpBatDau")){ KP.ds.forEach(c=>{ c.bo=false; c.thu=0; c.chuoi=0; }); kpTiep(); return; }
  if(t.closest("#kpLuyenHet")){ KP.ds.forEach(c=>{ c.xong=false; c.bo=false; c.thu=0; c.chuoi=0; }); kpTiep(); return; }
  if(t.closest("#kpNext")){ kpTiep(); return; }
  if(t.closest("#kpBoQua")){ kpBoQua(); return; }
  if(t.closest("#kpTuongTu")){ if(KP.tiepQ){ KP.tiep=KP.tiepQ; KP.lan=KP.tiepQ.lan; KP.tiepQ=null; } else KP.lan=(KP.lanQ||KP.lan)%10+1; KP.thongBao=`Bài tương tự <b>mới</b> cho ${qNhan(KP.c)} (lần ${KP.c.thu+1}/10). Bình tĩnh, làm theo các bước trong lời giải vừa rồi!`; kpCau(); return; }
  if(t.closest("#kpChuoi")){ KP.lan=(KP.lanQ||KP.lan)%10+1; KP.thongBao=`Bản tương tự <b>tiếp theo</b> cho ${qNhan(KP.c)} – chuỗi đúng liên tiếp đang là <b>${KP.c.chuoi||0}/${(KP.q&&KP.q.can)||3}</b>. Cố lên!`; kpCau(); return; }
  if(t.closest("#kpCauLai")){ kpCau(); return; }
  if(t.closest("#kpVeDs")){ kpTong(); return; }
  if(t.closest("#kpLai")){ kpMo({bai:KP.bai,bo:KP.bo}); return; }
  if(t.closest("#kpDong2")){ $1("#kpOv").classList.remove("on"); document.body.style.overflow=$1("#exam.open")?"hidden":""; return; }
});
document.addEventListener("keydown",ev=>{ if(ev.key==="Escape"&&$1("#kpOv.on")){ ev.stopImmediatePropagation(); $1("#kpOv").classList.remove("on"); document.body.style.overflow=$1("#exam.open")?"hidden":""; } },true);

/* nút trên thanh tài khoản + mở bằng QR (toanthayphung.vn/?kp=11-0001) */
const _paintBar6=paintBar;
paintBar=function(){
  _paintBar6();
  const b=$1("#hsBar"), a=acc(); if(!b||!a) return;
  if(!b.querySelector("#kpBar")) b.insertAdjacentHTML("beforeend",`<button type="button" class="btn kp-bar" id="kpBar">🛠 Khắc phục các lỗi sai</button>`);
  if(KP.sau){ const o=KP.sau; KP.sau=null; setTimeout(()=>kpMo(o),300); }
};
document.addEventListener("click",ev=>{ if(ev.target.closest("#kpBar")){ ev.preventDefault(); kpMo({}); } });
/* link vào thẳng bài (Gmail / QR trong file báo cáo):
   ?ma=11-0001&xem=<id bài>          → tự nhận mã số, mở lại bài làm + lời giải
   ?ma=11-0001&bai=<id bài>&kp=1     → tự nhận mã số, mở Đề khắc phục lỗi sai của bài đó */
(function(){
  let P; try{ P=new URLSearchParams(location.search); }catch(err){ return; }
  let ma=fmtMa(P.get("ma")||""); const kpv=P.get("kp")||"", xem=P.get("xem")||"", bai=P.get("bai")||"";
  if(!MA_RE.test(ma)&&MA_RE.test(fmtMa(kpv))) ma=fmtMa(kpv);
  if(!MA_RE.test(ma)||!(kpv||xem)) return;
  try{ history.replaceState(null,"",location.pathname+location.hash); }catch(err){ }
  const idOk=x=>/^[A-Za-z0-9-]{6,40}$/.test(x);
  setTimeout(async()=>{
    /* bản 174: link chỉ có mã số không tự đăng nhập nữa – máy chưa đăng nhập đúng mã thì em đăng nhập trước */
    const a=acc();
    if(!a||a.ma!==ma){ H.mode=/^\d{2}-\d{4}$/.test(ma)?"vip":"td"; moDn(); setTimeout(()=>{ const i=$1("#hdMa"); if(i) i.value=ma; const m=$1("#hdMsg"); if(m) m.textContent="Em đăng nhập để xem lại bài của mã số "+ma+"."; },200);
      const cho=setInterval(()=>{ const b=acc(); if(b&&b.ma===ma){ clearInterval(cho); if(kpv) kpMo({bai:idOk(bai)?bai:""}); else if(idOk(xem)) taiDs().then(()=>xemLai(xem)); } },800); setTimeout(()=>clearInterval(cho),600000); return; }
    if(kpv){ kpMo({bai:idOk(bai)?bai:""}); return; }
    for(let k=0;k<40&&!(EXAMS&&EXAMS.length);k++) await new Promise(r=>setTimeout(r,250));
    if(!H.list) await taiDs();
    if(idOk(xem)) xemLai(xem);
  },700);
})();
/* =====================================================================
   BẢN 125 (28/11/2026) – ĐỀ VIP: TỰ ĐÁNH GIÁ TỪNG CÂU + CỘNG THỜI GIAN DƯ GIỮA CÁC PHẦN
   • Mỗi câu đề VIP có 2 nút: "🤔 Không chắc chắn" (đánh dấu thêm sau khi chọn đáp án) và
     "🙈 Chưa biết làm" (bỏ trống câu, không đoán). Lưu trên máy (localStorage vtt_<mã đề>),
     nộp bài xong gửi lên máy chủ (tt_luu, tệp AppsScript_TuDanhGia.gs) → tab "VIP – Tự đánh giá".
   • Đề chia phần (cùng "Mã đề gốc"): mở phần sau, máy chủ (tt_tg) trả số giây còn dư của các phần
     trước em đã nộp → cộng vào hạn giờ của phần này.
   • Máy chủ chưa cài tệp mới thì 2 tính năng tự im lặng, đề VIP vẫn chạy như cũ.
   ===================================================================== */
(function(){
  const TT={}, kTT=m=>"vtt_"+m;
  const ttGet=m=>{ if(!TT[m]){ try{ TT[m]=JSON.parse(localStorage.getItem(kTT(m))||"{}")||{}; }catch(e){ TT[m]={}; } } return TT[m]; };
  const ttSave=m=>{ try{ localStorage.setItem(kTT(m),JSON.stringify(TT[m]||{})); }catch(e){} };
  function css(){
    if(document.getElementById("vttCss")) return;
    const s=document.createElement("style"); s.id="vttCss";
    s.textContent=`.vtt{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 2px}
.vtt button{border:1.5px solid #c9a227;background:#fffaf0;color:#1f3864;border-radius:999px;padding:7px 13px;font:600 13.5px/1.2 inherit;cursor:pointer;min-height:36px}
.vtt button.on.kc{background:#fff1c2;border-color:#e0a800;box-shadow:0 0 0 2px #ffe08a inset}
.vtt button.on.cb{background:#ffe1e1;border-color:#c0392b;color:#9b1c1c;box-shadow:0 0 0 2px #f5b7b1 inset}
.qz.vtt-cb .opts,.qz.vtt-cb .tf,.qz.vtt-cb .sa,.qz.vtt-cb input[data-sa]{opacity:.45}
@media (max-width:480px){.vtt button{flex:1 1 45%;font-size:13px}}`;
    document.head.appendChild(s);
  }
  const bar=(id,m)=>{ const f=ttGet(m)[id];
    return `<div class="vtt" data-vq="${id}"><button type="button" class="kc ${f==="kc"?"on":""}" data-vt="kc">🤔 Không chắc chắn</button><button type="button" class="cb ${f==="cb"?"on":""}" data-vt="cb">🙈 Chưa biết làm</button></div>`; };
  function inject(){
    if(typeof X==="undefined"||!X||!isVip(X.ex)||X.done||!X.deadline) return;
    css(); const m=X.ex.ma;
    document.querySelectorAll("#exBody .qz[id^='q_']").forEach(el=>{
      if(el.querySelector(".vtt")) return;
      const id=el.id.slice(2); el.insertAdjacentHTML("beforeend",bar(id,m));
      if(ttGet(m)[id]==="cb") el.classList.add("vtt-cb");
    });
  }
  function boCo(id){ const m=X.ex.ma, t=ttGet(m); if(t[id]!=="cb") return; delete t[id]; ttSave(m);
    const card=document.getElementById("q_"+id); if(card){ card.classList.remove("vtt-cb"); card.querySelectorAll(".vtt button").forEach(x=>x.classList.remove("on")); } }
  if(typeof renderExam==="function"){ const _re=renderExam; renderExam=function(review){ _re(review); if(!review) inject(); }; }
  /* chọn đáp án thì web vẽ lại thẻ câu → gắn lại 2 nút */
  (function(){ const ex=document.getElementById("exBody"); if(!ex||!window.MutationObserver) return; let p=0;
    new MutationObserver(()=>{ if(p) return; p=1; Promise.resolve().then(()=>{ p=0; try{ inject(); }catch(e){} }); }).observe(ex,{childList:true,subtree:true}); })();
  document.addEventListener("click",ev=>{
    const b=ev.target.closest&&ev.target.closest(".vtt [data-vt]");
    if(b){
      ev.stopPropagation(); ev.preventDefault();
      if(typeof X==="undefined"||!X||X.done) return;
      const m=X.ex.ma, wrap=b.closest(".vtt"), id=wrap.dataset.vq, t=ttGet(m), v=b.dataset.vt;
      if(t[id]===v) delete t[id]; else t[id]=v;
      const card=document.getElementById("q_"+id);
      if(t[id]==="cb"){
        delete X.ans[id]; save();
        if(card){ card.querySelectorAll(".sel").forEach(x=>x.classList.remove("sel")); card.querySelectorAll("input[data-sa]").forEach(x=>x.value=""); }
        try{ refreshSheet(); }catch(e){}
      }
      wrap.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x.dataset.vt===t[id]));
      if(card) card.classList.toggle("vtt-cb",t[id]==="cb");
      ttSave(m); return;
    }
    const o=ev.target.closest&&ev.target.closest("[data-q]");
    if(o&&typeof X!=="undefined"&&X&&isVip(X.ex)&&!X.done) boCo(o.dataset.q);
  },true);
  document.addEventListener("input",ev=>{
    const i=ev.target.closest&&ev.target.closest("[data-sa]");
    if(i&&typeof X!=="undefined"&&X&&isVip(X.ex)&&!X.done&&i.value.trim()) boCo(i.dataset.sa);
  },true);

  /* nộp bài xong: gửi cờ tự đánh giá */
  if(typeof serverSubmit==="function"){
    const _ss=serverSubmit;
    serverSubmit=async function(auto){
      const x=X; await _ss(auto);
      try{
        if(!x||!isVip(x.ex)||!x.vipKq||!x.vipKq.ok) return;
        const m=x.ex.ma, a=acc(), body={a:"tt_luu",ma:x.vipMa||(a&&a.ma)||"",made:m,tk:x.tk||"",tt:ttGet(m)};
        for(let k=0;k<3;k++){
          try{ const j=await vipPost(body); if(j&&j.ok){ try{ localStorage.removeItem(kTT(m)); }catch(e){} delete TT[m]; break; } if(j&&!j.busy) break; }catch(e){}
          await new Promise(r=>setTimeout(r,1500*(k+1)));
        }
      }catch(err){ console.warn("Tự đánh giá:",err); }
    };
  }

  /* mở phần sau của bộ đề chia phần: cộng thời gian dư */
  if(typeof startExam==="function"){
    const _st=startExam;
    startExam=async function(resume){
      const e=typeof X!=="undefined"&&X&&X.ex, vip=isVip(e)&&!resume&&!X.deadline;
      await _st(resume);
      if(!vip||!X||X.ex!==e||!X.deadline) return;
      inject();
      try{
        const a=acc(), j=await vipPost({a:"tt_tg",ma:X.vipMa||(a&&a.ma)||"",made:e.ma});
        if(j&&j.ok&&j.giay>0&&X&&X.ex===e&&!X.done){
          X.deadline=X.start+e.tg*60000+j.giay*1000; X.vttTg=j.giay; save(); tick();
          toast("⏱ Em được cộng thêm "+Math.floor(j.giay/60)+" phút "+(j.giay%60)+" giây còn dư từ các phần trước");
          const sub=document.getElementById("exSub"); if(sub&&!/cộng thêm/.test(sub.textContent)) sub.textContent+=" · cộng thêm "+Math.floor(j.giay/60)+" phút";
        }
      }catch(err){ console.warn("Cộng thời gian dư:",err); }
    };
  }
})();


/* =====================================================================
   BẢN 147 (30/11/2026) – HAI NÚT BTVN TRONG ĐỀ VIP (tự động, không cần trợ giảng bấm)
   • Màn hình vào làm đề VIP và màn hình nộp bài có 2 nút:
       📘 BTVN TUẦN TRƯỚC – phiếu BTVN của bộ đề VIP tuần trước (của chính mã số em).
       📗 BTVN TUẦN NÀY   – mờ cho đến khi em nộp bài (bộ đánh giá toàn diện: nộp xong PHẦN CUỐI CÙNG);
                            bấm → "Em đợi trong giây lát, thầy đang tạo BTVN cho em…" → phiếu hiện ra ngay.
   • Phiếu ghép ngay trên máy em (assets/btvn/btvn-web.js) theo đúng câu em sai, lưu lên Drive của thầy (tab "VIP – Phiếu BTVN").
     Gmail (báo cáo + phiếu) gửi sau, khi thầy/trợ giảng bấm "Gửi báo cáo + mở đáp án" (cả lớp làm xong, tránh lộ đáp án ca sau).
   • Máy chủ: tệp AppsScript_BTVN.gs (lệnh vip_bt_…, đi qua DeVIP bản 147). Chưa cài thì 2 nút báo "chưa có BTVN".
   ===================================================================== */
(function(){
  const BT={st:{},busy:false};
  (function css(){ if(document.getElementById("btCss")) return; const s=document.createElement("style"); s.id="btCss";
    s.textContent=`.bt-bar{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0 6px;padding:12px;border:1.5px dashed #d4af37;border-radius:14px;background:#fffdf5}
.bt-bar .btn{min-width:200px;font-weight:800;letter-spacing:.02em}
.bt-bar .btn.dim{opacity:.42;filter:grayscale(.7);cursor:not-allowed}
.bt-bar .btn[data-bt="da"]:not(.dim){background:linear-gradient(180deg,#fde8e8,#f6b9b9);border-color:#b02a2a;color:#7a0d0d}
.bt-bar .btn.sang{box-shadow:0 0 0 3px rgba(212,175,55,.35),0 6px 18px rgba(212,175,55,.45);animation:btNhay 1.4s ease-in-out 4}
@keyframes btNhay{50%{transform:scale(1.05)}}
.bt-note{flex-basis:100%;text-align:center;font-size:13.5px;color:#5d4500;line-height:1.5}
.bt-wait{padding:34px 18px;text-align:center;font-size:16px;color:#0b1f3a;line-height:1.6}
.bt-wait .sp{width:46px;height:46px;margin:0 auto 14px;border:4px solid #f3dc9b;border-top-color:#b8860b;border-radius:50%;animation:btXoay 1s linear infinite}
@keyframes btXoay{to{transform:rotate(360deg)}}
.bt-pg{display:block;margin:0 auto 12px;max-width:100%;box-shadow:0 2px 8px rgba(0,0,0,.25);background:#fff}
.bt-if{width:100%;height:min(80vh,1100px);border:0;background:#fff}
@media (max-width:520px){.bt-bar .btn{min-width:0;flex:1 1 100%}}
@media (prefers-reduced-motion:reduce){.bt-bar .btn.sang,.bt-wait .sp{animation:none}}`; document.head.appendChild(s); })();
  const napLib=()=>window.BTVNWEB?Promise.resolve():new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="/assets/btvn/btvn-web.js?v=259"; s.onload=ok; s.onerror=()=>no(new Error("Không tải được phần BTVN – em kiểm tra mạng rồi bấm lại nhé.")); document.head.appendChild(s); });
  const post=b=>vipPost(b);
  const barHtml=e=>`<div class="bt-bar" data-btm="${esc(e.ma)}"><button type="button" class="btn btn-navy" data-bt="cu">📘 BTVN TUẦN TRƯỚC</button><button type="button" class="btn btn-gold dim" data-bt="nay">📗 BTVN TUẦN NÀY</button><button type="button" class="btn btn-line dim" data-bt="da" title="Mở khi thầy / trợ giảng mở đáp án BTVN tuần trước">📕 ĐÁP ÁN BTVN TUẦN TRƯỚC</button><div class="bt-note">⏳ Đang kiểm tra phiếu BTVN của em…</div></div>`;
  async function capNhat(e){
    const bar=document.querySelector(`#exBody .bt-bar[data-btm="${e.ma}"]`); if(!bar) return null;
    const note=bar.querySelector(".bt-note"), nay=bar.querySelector('[data-bt="nay"]'), a=acc();
    if(!a){ note.textContent="Em đăng ký / nhập mã số ở trên để mở BTVN của em."; return null; }
    let j=null; try{ await napLib(); j=await BTVNWEB.tt({post,ma:a.ma,made:e.ma}); }catch(err){ note.textContent="Chưa kiểm tra được BTVN (mạng chập chờn) – em bấm nút để thử lại."; return null; }
    BT.st[e.ma]=j;
    const da=bar.querySelector('[data-bt="da"]');   // bản 149: nút ĐÁP ÁN BTVN TUẦN TRƯỚC – chỉ sáng khi thầy / trợ giảng đã mở
    if(da){ const c=j&&j.ok&&j.daCu; da.classList.toggle("dim",!(c&&c.mo)); da.title=!c?"Em chưa có phiếu BTVN tuần trước":c.mo?"Xem đáp án phiếu BTVN tuần trước của em":"Đáp án BTVN tuần trước tự mở ngay khi em nộp xong bài VIP tuần này"; }
    if(!j||!j.ok){ note.textContent=(j&&j.chua)?"Thầy chưa bật phiếu BTVN tự động cho đề này.":((j&&j.error)||""); return j; }
    if(!j.co){ nay.classList.add("dim"); nay.classList.remove("sang"); note.textContent="Bộ đề này chưa có phiếu BTVN cá nhân hoá."; return j; }
    if(j.du){ nay.classList.remove("dim"); nay.classList.add("sang"); note.innerHTML=j.phieu?"✔ Phiếu BTVN tuần này của em đã sẵn sàng – bấm <b>📗 BTVN TUẦN NÀY</b> để xem, tải về.":"🎉 Em đã hoàn thành bài – bấm <b>📗 BTVN TUẦN NÀY</b> để nhận phiếu bài tập về nhà soạn riêng cho em."; }
    else { nay.classList.add("dim"); nay.classList.remove("sang"); note.innerHTML=j.ds.length>1?`Nút <b>📗 BTVN TUẦN NÀY</b> sẽ sáng khi em nộp xong <b>phần cuối cùng</b> của bộ đề (em còn <b>${j.con}</b>/${j.ds.length} phần).`:"Nút <b>📗 BTVN TUẦN NÀY</b> sẽ sáng ngay khi em nộp bài kiểm tra."; }
    return j;
  }
  function chen(e,el,pos){ if(!el||document.querySelector(`#exBody .bt-bar[data-btm="${e.ma}"]`)) return; el.insertAdjacentHTML(pos,barHtml(e)); capNhat(e); }
  /* màn hình vào làm đề VIP */
  const _oe=openExam;
  openExam=function(e){ _oe(e); if(!isVip(e)||!X||X.ex!==e||X.deadline) return; const b=$1("#exBody .vip-ban")||$1("#exBody .ex-panel h3"); chen(e,b,"afterend"); };
  const _pb=paintBox;
  paintBox=function(){ _pb(); const e=X&&X.ex; if(!isVip(e)||X.deadline) return; clearTimeout(BT.tp); BT.tp=setTimeout(()=>{ if(!$1(`#exBody .bt-bar[data-btm="${e.ma}"]`)){ const b=$1("#exBody .vip-ban")||$1("#exBody .ex-panel h3"); chen(e,b,"afterend"); } else capNhat(e); },300); };
  /* màn hình nộp bài xong */
  const _kq=vipKetQua;
  vipKetQua=function(auto){ _kq(auto); const e=X&&X.ex; if(!e) return; const acts=$1("#exBody .vip-res .kp-acts")||$1("#exBody .vip-res .acts"); chen(e,acts,"beforebegin");
    setTimeout(()=>capNhat(e),2500); };   // chờ máy chủ ghi xong bài vừa nộp
  /* hộp xem phiếu */
  function moHop(tieuDe,html){ const o=dlg(); $1("#hsOvT").textContent=tieuDe; $1("#hsOvTabs").innerHTML=""; $1("#hsOvTools").innerHTML=""; $1("#hsOvV").innerHTML=html; o.dataset.k="bt"; o.classList.add("on"); }
  const cho=t=>`<div class="bt-wait"><div class="sp"></div>${t}</div>`;
  async function veTrang(u8){
    const v=$1("#hsOvV"); if(!v) return false;
    try{
      const lib=await import("/pdf-api/lib/pdf.min.mjs"); lib.GlobalWorkerOptions.workerSrc="/pdf-api/lib/pdf.worker.min.mjs";
      const doc=await lib.getDocument({data:u8.slice(0)}).promise; v.innerHTML="";
      const W=Math.min(900,(v.clientWidth||600)-16), dpr=Math.min(2,window.devicePixelRatio||1);
      for(let i=1;i<=doc.numPages;i++){ if(!document.body.contains(v)||$1("#hsOv").dataset.k!=="bt") return true;
        const pg=await doc.getPage(i), vp0=pg.getViewport({scale:1}), vp=pg.getViewport({scale:W/vp0.width*dpr});
        const c=document.createElement("canvas"); c.className="bt-pg"; c.width=vp.width; c.height=vp.height; c.style.width=(vp.width/dpr)+"px"; v.appendChild(c);
        await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise; }
      return true;
    }catch(err){ console.warn("Xem phiếu:",err); return false; }
  }
  function hienPhieu(r,tieuDe){
    const a=acc(), ten=`BTVN-${(r.bo||"")}-${(a&&a.ma)||""}.pdf`;
    moHop(tieuDe,r.pdf?cho("Đang hiện phiếu…"):`<iframe class="bt-if" src="${esc(BTVNWEB.xemLink(r.link))}" title="Phiếu BTVN"></iframe>`);
    const tools=$1("#hsOvTools"), m=String(r.link||"").match(/\/d\/([-\w]{20,})/);
    tools.innerHTML=(r.pdf?`<button type="button" class="btn btn-gold" id="btTai">📥 Tải phiếu về máy</button>`:m?`<a class="btn btn-gold" href="https://drive.google.com/uc?export=download&id=${m[1]}" target="_blank" rel="noopener">📥 Tải phiếu về máy</a>`:"")+
      (r.link?` <a class="btn btn-line" href="${esc(r.link)}" target="_blank" rel="noopener">↗ Mở ở tab mới</a>`:"")+
      `<small style="display:block;margin-top:6px">Em làm hết <b>PHẦN 1</b> là hoàn thành BTVN; làm thêm bao nhiêu bài tính thêm bấy nhiêu Bcoin. Phiếu cũng được gửi qua Gmail cùng báo cáo khi thầy mở đáp án.</small>`;
    const tb=$1("#btTai"); if(tb) tb.onclick=()=>BTVNWEB.taiVe(r.pdf,ten);
    if(r.pdf) veTrang(r.pdf).then(ok=>{ if(!ok){ const v=$1("#hsOvV"); if(v) v.innerHTML=r.link?`<iframe class="bt-if" src="${esc(BTVNWEB.xemLink(r.link))}" title="Phiếu BTVN"></iframe>`:`<div class="bt-wait">Máy em chưa hiện được phiếu ngay trên trang – em bấm <b>📥 Tải phiếu về máy</b> để mở nhé.</div>`; } });
  }
  async function bamNay(e){
    const a=acc(); if(!a){ toast("Em nhập mã số trước nhé"); return; }
    let j=BT.st[e.ma]; if(!j||!j.du) j=await capNhat(e);
    if(!j||!j.ok){ toast(esc((j&&j.error)||"Chưa kiểm tra được BTVN – em thử lại sau ít phút")); return; }
    if(!j.co){ toast("Bộ đề này chưa có phiếu BTVN cá nhân hoá"); return; }
    if(!j.du){ toast(j.ds.length>1?`Em nộp xong phần cuối cùng của bộ đề thì nút mới sáng (còn ${j.con} phần)`:"Em nộp bài kiểm tra xong thì nút mới sáng nhé"); return; }
    if(BT.busy) return; BT.busy=true;
    moHop("📗 BTVN TUẦN NÀY",cho("<b>Em đợi trong giây lát, thầy đang tạo BTVN cho em…</b><br><small>Phiếu soạn riêng theo đúng các câu em làm sai, khoảng 10–30 giây.</small>"));
    try{ const r=await BTVNWEB.chuanBi({post,ma:a.ma,made:e.ma});
      if(r.du===false){ moHop("📗 BTVN TUẦN NÀY",`<div class="bt-wait">Em nộp đủ các phần của bộ đề thì mới có phiếu BTVN nhé (còn ${r.con} phần).</div>`); return; }
      if(r.error&&!r.pdf){ moHop("📗 BTVN TUẦN NÀY",`<div class="bt-wait">⚠ ${esc(r.error)}<br><small>Em bấm lại sau ít phút nhé.</small></div>`); return; }
      hienPhieu(r,"📗 BTVN TUẦN NÀY – "+(r.gioi?"phiếu chinh phục điểm 9, 10":"phiếu cá nhân hoá của em"));
      const bar=$1(`#exBody .bt-bar[data-btm="${e.ma}"] .bt-note`); if(bar) bar.innerHTML="✔ Phiếu BTVN tuần này của em đã sẵn sàng – bấm <b>📗 BTVN TUẦN NÀY</b> để xem lại.";
    }catch(err){ moHop("📗 BTVN TUẦN NÀY",`<div class="bt-wait">⚠ ${esc(err.message||"Chưa tạo được phiếu")}<br><small>Em bấm lại nhé.</small></div>`); }
    finally{ BT.busy=false; }
  }
  async function bamCu(e){
    const a=acc(); if(!a){ toast("Em nhập mã số trước nhé"); return; }
    if(BT.busy) return; BT.busy=true;
    moHop("📘 BTVN TUẦN TRƯỚC",cho("Đang mở phiếu BTVN tuần trước của em…"));
    try{ await napLib(); const r=await BTVNWEB.cu({post,ma:a.ma,made:e.ma});
      if(r.none){ moHop("📘 BTVN TUẦN TRƯỚC",`<div class="bt-wait">Em chưa có phiếu BTVN tuần trước (tuần trước em chưa làm bộ đề VIP có BTVN).</div>`); return; }
      if(r.error&&!r.pdf){ moHop("📘 BTVN TUẦN TRƯỚC",`<div class="bt-wait">⚠ ${esc(r.error)}</div>`); return; }
      if(r.du===false){ moHop("📘 BTVN TUẦN TRƯỚC",`<div class="bt-wait">Tuần trước em chưa nộp đủ các phần của bộ đề (còn ${r.con} phần) nên chưa có phiếu.</div>`); return; }
      hienPhieu(r,"📘 BTVN TUẦN TRƯỚC"+(r.ten?" – "+r.ten:""));
    }catch(err){ moHop("📘 BTVN TUẦN TRƯỚC",`<div class="bt-wait">⚠ ${esc(err.message||"Chưa mở được phiếu")}</div>`); }
    finally{ BT.busy=false; }
  }
  /* bản 149: 📕 ĐÁP ÁN BTVN TUẦN TRƯỚC – học sinh chỉ xem được khi thầy / trợ giảng đã bấm "🔓 Mở đáp án BTVN" ở khu giáo viên */
  async function bamDa(e){
    const a=acc(); if(!a){ toast("Em nhập mã số trước nhé"); return; }
    if(BT.busy) return; BT.busy=true;
    try{
      let j=null; for(let k=0;k<3&&!j;k++){ try{ j=await post({a:"vip_bt_dacu",ma:a.ma,made:e.ma}); if(j&&j.busy){ j=null; await new Promise(z=>setTimeout(z,2000)); } }catch(err){ await new Promise(z=>setTimeout(z,1500)); } }
      if(!j||!j.ok){ toast(esc((j&&j.error)||"Chưa kiểm tra được – em thử lại sau ít phút")); return; }
      if(j.none){ moHop("📕 ĐÁP ÁN BTVN TUẦN TRƯỚC",`<div class="bt-wait">Em chưa có phiếu BTVN tuần trước nên chưa có đáp án.</div>`); return; }
      if(!j.mo){ moHop("📕 ĐÁP ÁN BTVN TUẦN TRƯỚC",`<div class="bt-wait">🔒 Đáp án phiếu BTVN tuần trước <b>(${esc(j.ten||j.bo||"")})</b> <b>chưa mở</b>.<br><small>Đáp án sẽ <b>tự mở ngay khi em bấm nộp xong bài VIP tuần này</b>. Em làm xong phiếu BTVN trước, nộp bài VIP xong là nút <b>📕 ĐÁP ÁN BTVN TUẦN TRƯỚC</b> sáng lên để em tự chữa nhé.</small></div>`); return; }
      if(!j.link){ moHop("📕 ĐÁP ÁN BTVN TUẦN TRƯỚC",`<div class="bt-wait">Thầy đã mở đáp án nhưng phiếu của em chưa có file đáp án – em nhắn thầy / trợ giảng để được gửi nhé.</div>`); return; }
      hienPhieu({link:j.link,bo:j.bo},"📕 ĐÁP ÁN BTVN TUẦN TRƯỚC – "+(j.ten||j.bo||""));
      const sm=$1("#hsOvTools small"); if(sm) sm.innerHTML="Em tự chấm phiếu BTVN của mình theo đáp án và lời giải chi tiết; câu nào sai em chữa lại bằng <b>bút đỏ</b> và đánh dấu để hỏi thầy / trợ giảng nhé.";
      const da=$1(`#exBody .bt-bar[data-btm="${e.ma}"] [data-bt="da"]`); if(da) da.classList.remove("dim");
    } finally{ BT.busy=false; }
  }
  document.addEventListener("click",ev=>{
    const b=ev.target.closest&&ev.target.closest(".bt-bar [data-bt]"); if(!b) return;
    ev.preventDefault(); ev.stopPropagation();
    const ma=b.closest(".bt-bar").dataset.btm, e=(X&&X.ex&&X.ex.ma===ma)?X.ex:EXAMS.find(x=>x.ma===ma); if(!e) return;
    if(b.dataset.bt==="da"){ bamDa(e); return; }
    napLib().then(()=>b.dataset.bt==="nay"?bamNay(e):bamCu(e)).catch(err=>toast(esc(err.message)));
  },true);
})();

/* =====================================================================
   BẢN 193 – APP HỌC SINH VIP (/hs/)
   • Link ?vipde=VIP21 → mở thẳng màn hình vào làm đề VIP đó (em đã đăng nhập trong App thì dùng luôn tài khoản).
   • Học sinh VIP (đăng nhập mã thầy cấp): đề online thường có file đáp án chi tiết → nút "👑 VIP: xem đáp án chi tiết cả đề".
   ===================================================================== */
(function(){
  let P; try{ P=new URLSearchParams(location.search); }catch(err){ return; }
  const vd=(P.get("vipde")||"").toUpperCase(); if(!/^VIP\d{1,4}$/.test(vd)) return;
  try{ const q=new URLSearchParams(location.search); q.delete("vipde"); const qs=q.toString(); history.replaceState(null,"",location.pathname+(qs?"?"+qs:"")+location.hash); }catch(err){}
  setTimeout(async()=>{
    /* bản 207: App HS VIP gửi sẵn thông tin đề (localStorage vip_tam_<mã>) → mở màn hình làm đề NGAY, không chờ tải danh sách đề */
    let e=EXAMS&&EXAMS.find(x=>x.ma===vd);
    if(!e){ const d=lsGet("vip_tam_"+vd); if(d&&String(d.ma||"").toUpperCase()===vd){ e=vipEx(d); e.slug=slugify(e.ten); try{ e.mucK=classifyExam(e); }catch(err){} EXAMS.push(e); } }
    if(!e) e=await choDe(vd); if(!e){ toast("Chưa tìm thấy đề "+esc(vd)+" trên web – em báo thầy nhé"); return; }
    openExam(e); if(acc()&&!H.list) taiDs().then(()=>{ try{ if(X&&X.ex===e&&!X.deadline) paintBox(); }catch(err){} }); },350);
})();
/* BẢN 196 – App HS VIP: link mở thẳng báo cáo / làm lại câu sai của một bài VIP
   ?vipxem=<id bài> → báo cáo chi tiết (xem lại bài + lời giải; thầy chưa mở đáp án thì chuyển sang làm lại câu sai)
   ?vipsai=<id bài> → làm lại câu sai của bài đó · ?vipsaibo=<mã đề> → làm lại TẤT CẢ câu sai của bài đánh giá toàn diện */
(function(){
  let P; try{ P=new URLSearchParams(location.search); }catch(err){ return; }
  const xem=P.get("vipxem")||"", sai=P.get("vipsai")||"", bo=(P.get("vipsaibo")||"").toUpperCase();
  if(!xem&&!sai&&!/^VIP\d{1,4}$/.test(bo)) return;
  try{ const q=new URLSearchParams(location.search); ["vipxem","vipsai","vipsaibo"].forEach(k=>q.delete(k)); const qs=q.toString(); history.replaceState(null,"",location.pathname+(qs?"?"+qs:"")+location.hash); }catch(err){}
  setTimeout(async()=>{
    if(!acc()){ toast("Em đăng nhập trong App Học sinh VIP (toanthayphung.vn/hs) trước nhé"); moDn(); return; }
    if(xem){ if(!H.list) await taiDs(); vipXemLai(xem); }
    else if(sai) saiMo(sai); else saiMoBo(bo);   // bản 200: làm lại câu sai mở NGAY, không chờ tải danh sách bài đã làm
  },700);
})();
(function(){
  const laVip=()=>{ const a=acc(); return !!a&&(a.loai==="VIP"||/^\d{2}-\d{4}$/.test(a.ma)); };
  const _oe=openExam;
  openExam=function(e){ _oe(e);
    try{ if(!e||isVip(e)||!X||X.ex!==e||X.done||!laVip()||!e.daLinks||!e.daLinks.view) return;
      const panel=$1("#exBody .ex-panel"); if(!panel||panel.querySelector(".vip-da")) return;
      const h=`<div class="vip-st i vip-da" style="margin:10px 0">👑 <b>Em là học sinh VIP</b> – được xem 100% file đáp án chi tiết của đề này.
        <div class="acts" style="margin:8px 0 0"><a class="btn btn-gold" data-vipda href="${esc(e.daLinks.view)}" target="_blank" rel="noopener">📖 Xem đáp án chi tiết cả đề</a>${e.daLinks.down?`<a class="btn btn-line" href="${esc(e.daLinks.down)}" target="_blank" rel="noopener">⬇ Tải đáp án</a>`:""}</div>
        <small>Thầy khuyên: em làm bài trước rồi mới mở đáp án để biết mình sai ở đâu nhé.</small></div>`;
      const lk=panel.querySelector(".ld-lock"); if(lk) lk.insertAdjacentHTML("afterend",h); else { const h3=panel.querySelector("h3"); if(h3) h3.insertAdjacentHTML("afterend",h); }
    }catch(err){}
  };
  document.addEventListener("click",ev=>{ const a=ev.target.closest&&ev.target.closest("[data-vipda]"); if(!a||!X||X.done) return;
    if(!confirm("Em chưa làm bài. Mở đáp án chi tiết bây giờ?\n\n(Thầy khuyên em làm bài trước rồi mới xem đáp án.)")){ ev.preventDefault(); } },true);
})();

paintBar(); guiCho();   // bản 96: còn Gmail chưa lưu lên máy chủ thì gửi lại ngay khi mở trang
window.HS={acc,taiDs,moDs,xemLai,vipXemLai,kpMo};
/* =====================================================================
   BẢN 199 – LÀM LẠI CÂU SAI = ĐỀ KHẮC PHỤC LỖI SAI KIỂU GAME (Vạn Giới Toán Tiên)
   Mọi nút / link "Làm lại câu sai" (màn hình kết quả, Bài đã làm, App HS VIP, thư, QR) mở cửa sổ khắc phục:
   từng câu sai là 1 ải, máy ra câu NHÂN BẢN tương tự; sai thì ra bản khác, đúng mới qua ải.
   Máy chủ chưa cập nhật (BTVN.gs bản 199) thì tự quay về làm lại đúng câu cũ (SAI0).
   ===================================================================== */
const SAI0={mo:id=>saiMoDs(String(id).split(",").filter(Boolean).map(x=>({id:x}))),bo:saiMoBo};
saiMo=function(id){ return kpMo({bai:id}); };
saiMoBo=function(made){ return kpMo({bo:made}); };
/* =====================================================================
   BẢN 200 – ĐỀ VIP GỌN (đã có App Học sinh VIP)
   • Bỏ 2 nút 📘 BTVN TUẦN TRƯỚC / 📗 BTVN TUẦN NÀY trong đề VIP (BTVN xem trong App HS VIP).
   • Màn hình vào đề VIP: bỏ dòng tên / mã số / Gmail – chỉ còn ô nhập PASS rồi vào làm.
   • Nộp xong 1 phần của bài nhiều phần: nút to nổi 3D "▶ LÀM TIẾP PHẦN n".
     Nộp xong cả bài (hoặc đề 1 phần): dòng chúc mừng "Chúc mừng em <mã số> – <họ tên> đã hoàn thành bài thi VIP …" + nút Làm lại câu sai.
   • Mở trong App HS VIP (khung trong app): HS.dangLam() cho app biết em đang làm bài (ẩn nút về app),
     HS.yen() – bấm thanh ẩn/hiện của app không bị tính là "rời bài làm" (không bị tự nộp / chấm).
   ===================================================================== */
(function(){
  const trongApp=(()=>{ try{ return window.top!==window.self&&/^\/hs\//.test(window.top.location.pathname); }catch(err){ return false; } })();
  const st=document.createElement("style"); st.id="vip200Css";
  st.textContent=`.bt-bar{display:none!important}
#exBody.vip200 .hs-me{display:none!important}
.vip-tiep{display:block;width:100%;margin:16px 0 6px;border:0;border-radius:18px;padding:18px 16px 16px;cursor:pointer;color:#3a2600;font:900 clamp(19px,4.6vw,25px)/1.2 "Be Vietnam Pro",system-ui,sans-serif;letter-spacing:.03em;
  background:linear-gradient(180deg,#fff6cf 0%,#f3d27a 38%,#d4a22e 78%,#a77a18 100%);box-shadow:0 8px 0 #7a5a0e,0 14px 26px rgba(122,90,14,.45),inset 0 2px 0 rgba(255,255,255,.85);transform:translateY(0);transition:transform .08s,box-shadow .08s;animation:vipTiep 1.6s ease-in-out infinite}
.vip-tiep small{display:block;font:700 14px/1.35 system-ui,sans-serif;letter-spacing:0;color:#5d4500;margin-top:6px}
.vip-tiep:active{transform:translateY(6px);box-shadow:0 2px 0 #7a5a0e,0 5px 12px rgba(122,90,14,.4),inset 0 2px 0 rgba(255,255,255,.85)}
@keyframes vipTiep{50%{filter:brightness(1.08)}}
.vip-cm{margin:14px 0 6px;padding:16px;border-radius:16px;text-align:center;background:linear-gradient(135deg,#0b1f3a,#1d3b6e);color:#fff;border:2px solid #d4af37;line-height:1.55;font-size:16px}
.vip-cm .e{font-size:40px;line-height:1;display:block;margin-bottom:6px}.vip-cm b{color:#f1d27a}
.trong-app.dang-lam #exClose{display:none!important}
@media (prefers-reduced-motion:reduce){.vip-tiep{animation:none}}`;
  document.head.appendChild(st);
  if(trongApp) document.documentElement.classList.add("trong-app");
  const dangLam=()=>{ try{ return !!(X&&X.ex&&!X.done&&X.deadline&&X.deadline!==1); }catch(err){ return false; } };
  let yenT=0;
  window.HS=Object.assign(window.HS||{},{ dangLam, yen:(ms)=>{ try{ AC.quiet=true; clearTimeout(yenT); yenT=setTimeout(()=>{ AC.quiet=false; },ms||2500); }catch(err){} } });
  if(trongApp) setInterval(()=>document.documentElement.classList.toggle("dang-lam",dangLam()),700);
  /* bản 207: mở 1 cửa sổ trong app (làm đề / khắc phục / báo cáo) – em đóng cửa sổ đó thì app tự quay về, không lộ trang chủ */
  if(trongApp&&document.documentElement.classList.contains("app-1cua")){ let daMo=false, gui=false;
    setInterval(()=>{ const mo=!!document.querySelector("#exam.open,#kpOv.on,#saiOv.on,#hsOv.on"); if(mo) daMo=true; else if(daMo&&!gui){ gui=true; try{ window.top.postMessage({hsApp:"dong"},location.origin); }catch(err){} } },400); }
  const _oe=openExam;
  openExam=function(e){ _oe(e); const b=$1("#exBody"); if(b) b.classList.toggle("vip200",isVip(e)); };
  const tenBo=(t,e)=>String((t&&t.tenBo)||e.ten||e.ma).replace(/\s*[–-]\s*PH[ẦA]N\s*\d+.*$/i,"").trim();
  const _vtk=vipTongKet;
  vipTongKet=async function(x,e,j,ma){
    const sai=$1("#saiTop"), kp=$1("#kpActs"); if(sai) sai.style.visibility="hidden";
    try{ await _vtk(x,e,j,ma); }catch(err){}
    if(X!==x) return;
    const t=x.vipTk, a=acc(), sc=$1("#exBody .vip-res .score");
    const hien=()=>{ const s2=$1("#saiTop"); if(s2){ s2.style.visibility=""; s2.style.display=""; } const k2=$1("#kpActs"); if(k2) k2.style.display=""; };
    if(t&&Array.isArray(t.ds)&&t.ds.length>1&&!t.du){
      const ph=t.phan||[]; let i=t.ds.findIndex((m,k)=>m!==e.ma&&!(ph[k]&&ph[k].xong)); if(i<0) i=t.ds.findIndex(m=>m!==e.ma);
      if(i>=0&&sc&&!$1("#exBody .vip-tiep")){
        sc.insertAdjacentHTML("afterend",`<button type="button" class="vip-tiep" data-vtiep="${esc(t.ds[i])}">▶ LÀM TIẾP PHẦN ${i+1}${ph[i]&&ph[i].ten?`<small>${esc(ph[i].ten)}</small>`:`<small>Còn ${t.con} phần – làm hết các phần để nhận điểm trung bình và phiếu đánh giá toàn diện</small>`}</button>`);
        const s2=$1("#saiTop"); if(s2) s2.style.display="none"; const k2=$1("#kpActs"); if(k2) k2.style.display="none";
      } else hien();
      return;
    }
    hien(); if(!t) return;
    /* bản 219: ĐỀ TÁCH PHẦN (một đề 12–4–6 tách thành các phần nộp riêng: Phần I 12 câu, Phần II 4 câu, Phần III 6 câu)
       → làm xong phần cuối hiện ĐIỂM CẢ BÀI (cộng điểm thật của từng phần theo thang 0,25 / 1 / 0,5), không lấy trung bình */
    try{
      const ds=t.ds||[], ph=t.phan||[], E=(typeof EXAMS!=="undefined"?EXAMS:[]);
      const de=ds.map(m=>E.find(z=>z.ma===m)||(m===e.ma?e:null));
      const motLoai=z=>z&&z.cnt&&["I","II","III"].filter(p=>z.cnt[p]>0).length===1;
      if(t.du&&ds.length>1&&de.every(motLoai)){
        let tu=0, mau=0;
        ds.forEach((m,k)=>{ const p=ph.find(q=>q&&q.ma===m)||ph[k]||{}, d=parseFloat(String(m===e.ma?j.diem:p.diem).replace(",","."))||0, mx=de[k].max||0; tu+=d*mx; mau+=mx; });
        const tong=mau?Math.round(tu/mau*100)/100:0, tb=$1("#vipTong .vt-d .tb");
        if(tb) tb.innerHTML=`<small>🏁 ĐIỂM CẢ BÀI (${ds.length} phần)</small><b>${esc(String(tong).replace(".",","))}</b>`;
        const tim=$1("#exTimer"); if(tim) tim.textContent=String(tong).replace(".",",")+"/10";
      }
    }catch(err){}
    if(sc&&!$1("#exBody .vip-cm")) sc.insertAdjacentHTML("afterend",`<div class="vip-cm"><span class="e">🎉</span>Chúc mừng em <b>${esc((a&&a.ma)||ma||"")} – ${esc((a&&a.ten)||x.name||"")}</b><br>đã hoàn thành bài thi VIP <b>${esc(tenBo(t,e))}</b>!</div>`);
  };
  document.addEventListener("click",ev=>{ const b=ev.target.closest&&ev.target.closest("[data-vtiep]"); if(!b) return; ev.preventDefault();
    const m=b.dataset.vtiep, e2=(typeof EXAMS!=="undefined"?EXAMS:[]).find(x=>x.ma===m);
    if(e2){ try{ closeExam(); }catch(err){} setTimeout(()=>openExam(e2),60); }
    else location.href="/?vipde="+encodeURIComponent(m)+(trongApp?"&trongapp=1":""); });
})();
/* =====================================================================
   BẢN 226 – ĐỀ VIP NHIỀU PHẦN: ĐỒNG HỒ CỘNG DỒN (thầy giao 05/12/2026)
   Bộ 3 phần (12–4–6): tổng 80 phút · Phần 1 tối đa 15 phút · Phần 2 tối đa 45 phút · Phần 3 dùng hết thời gian còn lại.
   Giờ nghỉ giữa các phần KHÔNG bị tính. Ví dụ: Phần 1 làm 6 phút → bấm LÀM TIẾP PHẦN 2 đồng hồ chạy từ 74:00;
   làm Phần 2 hết 30 phút → bấm LÀM TIẾP PHẦN 3 đồng hồ chạy từ 44:00. Hết giới hạn phần nào thì máy tự nộp + chấm phần đó.
   Bộ khác 3 phần: tổng = cộng thời gian các phần, mỗi phần tối đa đúng thời gian của nó, phần cuối dùng hết phần còn lại.
   Thời gian đã dùng lấy từ máy chủ (vip_bt_tt trả gp), máy chủ chưa cập nhật thì lấy bản lưu trên máy.
   ===================================================================== */
(function(){
  const TG3=(typeof CAU_HINH!=="undefined"&&CAU_HINH.VIP_TG_BO)||{tong:80,tran:[15,45]};
  const E=()=>(typeof EXAMS!=="undefined"?EXAMS:[]);
  const p2=n=>String(n).padStart(2,"0"), f=ms=>{ ms=Math.max(0,ms); return p2(Math.floor(ms/60000))+":"+p2(Math.floor(ms%60000/1000)); };
  const cauHinh=ds=>{ const n=ds.length;
    if(n===3) return {tong:TG3.tong,tran:[TG3.tran[0],TG3.tran[1],null]};
    const tg=ds.map(m=>{ const z=E().find(x=>x.ma===m); return z&&+z.tg||0; });
    if(tg.some(x=>!x)) return null;
    return {tong:tg.reduce((a,b)=>a+b,0),tran:tg.map((x,i)=>i<n-1?x:null)}; };
  const luuBo=ds=>{ try{ ds.forEach(m=>lsSet("vipbo_"+m,ds)); }catch(err){} };
  /* tính giờ cho phần k: giây còn của cả bài, giây tối đa của phần này */
  function tinh(ds,k,t,ma){
    const c=cauHinh(ds); if(!c) return null;
    const ph=(t&&t.phan)||[], gp=(t&&Array.isArray(t.gp))?t.gp:[];
    let dung=0;
    ds.forEach((m,j)=>{ if(j===k) return;
      let g=gp[j]; const loc=lsGet("vipgp_"+ma+"_"+m);
      if((g===null||g===undefined||g==="")&&loc!==null&&loc!==undefined) g=loc;
      const xong=(ph[j]&&ph[j].xong)||(g!==null&&g!==undefined&&g!=="");
      if(!xong) return;
      g=+g||0; if(c.tran[j]) g=Math.min(g,c.tran[j]*60); dung+=g; });
    const con=Math.max(0,c.tong*60-dung), phan=c.tran[k]?Math.min(c.tran[k]*60,con):con;
    return {con,phan,cap:c.tran[k],tong:c.tong,k,n:ds.length};
  }
  async function apDung(e,ttP,ma){
    let t=null;
    try{ t=await Promise.race([ttP||vipPost({a:"vip_bt_tt",ma,made:e.ma}),new Promise(r=>setTimeout(()=>r(null),9000))]); }catch(err){}
    if(t&&!t.ok) t=null;
    const ds=(t&&Array.isArray(t.ds))?t.ds:lsGet("vipbo_"+e.ma);
    if(!Array.isArray(ds)||ds.length<2) return;
    luuBo(ds);
    const k=ds.indexOf(e.ma); if(k<0) return;
    /* phần này em đã nộp trước đó (thầy cấp quyền làm lại) → giữ giờ riêng của đề như cũ */
    if(t&&((t.phan&&t.phan[k]&&t.phan[k].xong)||(Array.isArray(t.gp)&&t.gp[k]!==null&&t.gp[k]!==undefined&&t.gp[k]!==""))) return;
    if(!X||X.ex!==e||X.done||!X.start) return;
    const r=tinh(ds,k,t,ma); if(!r) return;
    X.boHet=X.start+r.con*1000; X.deadline=X.start+r.phan*1000; X.boInfo=r;
    try{ save(); }catch(err){} tick();
    if(r.phan<=0) toast("⏰ Bài đã hết tổng thời gian "+r.tong+" phút – máy nộp phần này");
    else toast(`⏱ Đồng hồ cộng dồn: cả bài còn ${Math.round(r.con/60)} phút`+(r.cap?` · Phần ${k+1} tối đa ${r.cap} phút`:` · Phần ${k+1} dùng hết thời gian còn lại`));
  }
  /* bắt đầu đề VIP: xin trạng thái bộ song song với lúc mở đề */
  const _se=startExam;
  startExam=async function(resume){
    const e=X&&X.ex, vip=isVip(e)&&!X.deadline&&!X.done, a0=acc();
    const ttP=(vip&&a0)?vipPost({a:"vip_bt_tt",ma:a0.ma,made:e.ma}).catch(()=>null):null;
    const r=await _se(resume);
    try{ const a=acc(); if(vip&&a&&X&&X.ex===e&&X.deadline&&!X.done) await apDung(e,ttP,a.ma); }catch(err){}
    return r;
  };
  /* đồng hồ: số to = thời gian còn của CẢ BÀI; dòng nhỏ = giới hạn của phần đang làm */
  const _tk=tick;
  tick=function(){ _tk();
    try{ if(!X||X.done||!X.boHet||!X.boInfo) return;
      const now=Date.now(), L=X.boHet-now, P=X.deadline-now, i=X.boInfo, el=$1("#exTimer"); if(!el) return;
      el.innerHTML=f(L)+`<small class="tm-phan">${i.cap&&P<L-1000?`Phần ${i.k+1} còn ${f(P)}`:`Phần ${i.k+1}/${i.n} · cả bài`}</small>`;
      el.classList.toggle("warn",P<=3*60000);
    }catch(err){} };
  /* nộp xong 1 phần: nhớ thời gian đã dùng (dự phòng khi máy chủ chưa trả gp) + ghi giờ còn lại lên nút LÀM TIẾP */
  const _vtk2=vipTongKet;
  vipTongKet=async function(x,e,j,ma){
    try{ if(x&&x.start&&ma) lsSet("vipgp_"+ma+"_"+e.ma,Math.max(0,Math.round(((x.end||Date.now())-x.start)/1000))); }catch(err){}
    await _vtk2(x,e,j,ma);
    try{ const t=x.vipTk; if(!t||!Array.isArray(t.ds)||t.ds.length<2) return; luuBo(t.ds);
      const b=$1("#exBody .vip-tiep"); if(!b||b.querySelector(".tm-con")) return;
      const k=t.ds.indexOf(b.dataset.vtiep), r=k>=0?tinh(t.ds,k,t,ma):null; if(!r) return;
      b.insertAdjacentHTML("beforeend",`<small class="tm-con">⏱ Cả bài còn <b>${Math.floor(r.con/60)} phút ${r.con%60} giây</b>${r.cap?` · Phần ${k+1} tối đa ${Math.round(r.phan/60)} phút`:" · làm hết thời gian còn lại"} – giờ nghỉ giữa các phần không bị tính</small>`);
    }catch(err){} };
  /* màn hình vào đề: ghi rõ luật tính giờ cộng dồn */
  const _oe2=openExam;
  openExam=function(e){ _oe2(e);
    try{ if(!isVip(e)) return; const ds=lsGet("vipbo_"+e.ma), m=/PH[ẦA]N\s*(\d)/i.exec(e.ten||"");
      const n=Array.isArray(ds)?ds.length:0, k=n?ds.indexOf(e.ma):(m?+m[1]-1:-1); if(!(n>1||m)) return;
      const c=n>1?cauHinh(ds):(k>=0&&k<3?{tong:TG3.tong,tran:[TG3.tran[0],TG3.tran[1],null]}:null); if(!c) return;
      const meta=$1("#exBody .ex-panel .meta"); if(!meta||$1("#exBody .tm-luat")) return;
      const tg=meta.querySelector("div:nth-child(2) b"); if(tg) tg.textContent=c.tran[k]?`Tối đa ${c.tran[k]} phút`:"Phần còn lại";
      meta.insertAdjacentHTML("afterend",`<div class="tm-luat">⏱ <b>Đồng hồ cộng dồn cả bài ${c.tong} phút</b> (giờ nghỉ giữa các phần không tính): ${c.tran.map((x,i)=>`Phần ${i+1} ${x?`tối đa ${x} phút`:"dùng hết thời gian còn lại"}`).join(" · ")}. Hết giới hạn phần nào máy tự nộp và chấm phần đó.</div>`);
    }catch(err){} };
  const st=document.createElement("style"); st.textContent=`.ex-timer small.tm-phan{display:block;font:700 11px/1.2 system-ui,sans-serif;letter-spacing:0;opacity:.92;margin:0 0 2px}
.vip-tiep small.tm-con{margin-top:8px;color:#4a3600}
.tm-luat{margin:10px 0 4px;padding:10px 12px;border:1.5px dashed #d4af37;border-radius:12px;background:#fffaf0;color:#0b1f3a;font-size:14.5px;line-height:1.5}`;
  document.head.appendChild(st);
})();
})();

/* =====================================================================
   BẢN 92 (từ bản 90) – KHUNG THẺ ĐỀ VIP SANG TRỌNG (chỉ thêm CSS, không đổi chức năng)
   ===================================================================== */
(function(){ if(document.getElementById("vipSangCss")) return; const s=document.createElement("style"); s.id="vipSangCss"; s.textContent=`
/* ===== ĐỀ VIP – KHUNG SANG TRỌNG (navy đêm + viền vàng kim) ===== */
#ldList .ld-card.vip{
  --vg1:#fff4c2;--vg2:#f1d27a;--vg3:#c99a2e;--vg4:#8a6414;
  color:#e9eef7;border:2px solid transparent;border-radius:20px;padding:20px 18px 16px;isolation:isolate;
  background:
    radial-gradient(120% 90% at 100% 0%,rgba(241,210,122,.20) 0%,rgba(241,210,122,0) 45%) padding-box,
    repeating-linear-gradient(45deg,rgba(241,210,122,.045) 0 2px,transparent 2px 14px) padding-box,
    linear-gradient(160deg,#0d2347 0%,#0a1a36 55%,#06122a 100%) padding-box,
    linear-gradient(135deg,var(--vg1),var(--vg3) 28%,var(--vg2) 50%,var(--vg4) 72%,var(--vg1)) border-box;
  box-shadow:0 0 0 1px rgba(241,210,122,.25),0 14px 34px rgba(3,10,25,.55),0 0 26px rgba(212,175,55,.22);
  transition:transform .25s ease,box-shadow .25s ease}
#ldList .ld-card.vip:hover{transform:translateY(-4px);box-shadow:0 0 0 1px rgba(241,210,122,.45),0 20px 44px rgba(3,10,25,.6),0 0 38px rgba(241,210,122,.38)}
#ldList .ld-card.vip::before{content:"";position:absolute;inset:6px;width:auto;border-radius:15px;border:1px solid rgba(241,210,122,.28);background:none;pointer-events:none;z-index:0}
#ldList .ld-card.vip::after{content:"";position:absolute;top:-60%;left:-80%;width:45%;height:220%;transform:rotate(18deg);
  background:linear-gradient(90deg,transparent,rgba(255,244,194,.16),transparent);animation:vipSheen 6.5s ease-in-out infinite;pointer-events:none;z-index:0}
@keyframes vipSheen{0%,62%{left:-80%}100%{left:140%}}
@media (prefers-reduced-motion:reduce){#ldList .ld-card.vip::after{animation:none;display:none}}
#ldList .ld-card.vip>*{position:relative;z-index:1}
/* dải VIP góc phải */
#ldList .ld-card.vip .doc-top{padding-right:34px}
#ldList .ld-card.vip .doc-top::after{content:"★";position:absolute;top:-21px;right:-19px;width:54px;height:54px;
  display:flex;align-items:flex-start;justify-content:flex-end;padding:7px 9px 0 0;box-sizing:border-box;
  clip-path:polygon(0 0,100% 0,100% 100%);font-size:14px;line-height:1;color:#3b2a05;
  background:linear-gradient(135deg,var(--vg1),var(--vg2) 45%,var(--vg3));border-top-right-radius:18px}
/* biểu tượng vương miện */
#ldList .ld-card.vip .ico{background:radial-gradient(circle at 35% 30%,#fff4c2,#e2b84f 55%,#9c7316);color:#3b2a05;
  box-shadow:0 0 0 2px rgba(255,244,194,.5),0 0 18px rgba(241,210,122,.55)}
#ldList .ld-card.vip .ico svg{display:none}
#ldList .ld-card.vip .ico::before{content:"👑";font-size:24px;line-height:1;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}
#ldList .ld-card.vip h3{color:#f6e7b0;font-weight:800;letter-spacing:.01em;text-shadow:0 1px 0 rgba(0,0,0,.35)}
#ldList .ld-card.vip h3 a{color:inherit}
/* nhãn */
#ldList .ld-card.vip .bdg{background:rgba(255,255,255,.07);color:#dfe7f5;border:1px solid rgba(241,210,122,.28)}
#ldList .ld-card.vip .bdg.g{background:rgba(241,210,122,.14);color:#f6e7b0;border-color:rgba(241,210,122,.45)}
#ldList .ld-card.vip .bdg.new{background:linear-gradient(135deg,#e53935,#a31515);color:#fff;border:0}
#ldList .ld-card.vip .bdg.vip{background:linear-gradient(135deg,#fff4c2,#e2b84f 50%,#b8860b);color:#2b1d02;border:0;
  box-shadow:0 2px 8px rgba(212,175,55,.35);letter-spacing:.02em}
#ldList .ld-card.vip .bdg.vipo{background:rgba(46,160,67,.16);color:#9be3a9;border-color:rgba(155,227,169,.45)}
#ldList .ld-card.vip .bdg.vipk{background:rgba(229,57,53,.16);color:#ffb3b0;border-color:rgba(255,179,176,.45)}
#ldList .ld-card.vip .parts{color:#dfe7f5}
#ldList .ld-card.vip .parts span{background:rgba(255,255,255,.05);border:1px solid rgba(241,210,122,.22);color:#e9eef7}
#ldList .ld-card.vip .best{color:#9be3a9}
#ldList .ld-card.vip .desc{color:#b9c4d8}
/* nút */
#ldList .ld-card.vip .btn-gold{position:relative;overflow:hidden;color:#2b1d02;font-weight:800;border:0;
  background:linear-gradient(180deg,#fff4c2 0%,#f1d27a 38%,#c99a2e 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 6px 18px rgba(212,175,55,.38)}
#ldList .ld-card.vip .acts .btn-gold{white-space:nowrap;padding-left:16px;padding-right:16px}
#ldList .ld-card.vip .btn-gold:hover{filter:brightness(1.06);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 8px 24px rgba(241,210,122,.55)}
#ldList .ld-card.vip .btn-line{background:rgba(255,255,255,.04);border:1.5px solid rgba(241,210,122,.55);color:#f6e7b0}
#ldList .ld-card.vip .btn-line:hover{background:rgba(241,210,122,.12)}
#ldList .ld-card.vip .tt-mini,#ldList .ld-card.vip .tt-mini *{color:#c9d3e6}
`; document.head.appendChild(s); })();

/* =====================================================================
   BẢN 101 – KHUNG HOÀNG GIA SUPER VIP CHO ĐỀ VIP (vương miện của Vua)
   - Áp cho mọi đề VIP (đề từ máy chủ VIP, hoặc đề có tên bắt đầu bằng "VIP1", "VIP2"…).
   - Chỉ đổi giao diện thẻ đề, không đổi cách làm bài / chấm bài.
   ===================================================================== */
(function(){
  if(window.__svipDone) return; window.__svipDone=true;
  const CROWN=`<svg class="svip-crown" viewBox="0 -12 120 104" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<linearGradient id="svG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset=".35" stop-color="#f3d27a"/><stop offset=".7" stop-color="#d4a22e"/><stop offset="1" stop-color="#8a6414"/></linearGradient>
<linearGradient id="svB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#c99a2e"/><stop offset="1" stop-color="#7a5410"/></linearGradient>
<radialGradient id="svV" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#d9263b"/><stop offset="1" stop-color="#6e0a16"/></radialGradient>
<radialGradient id="svR" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffb3bd"/><stop offset=".45" stop-color="#e0142f"/><stop offset="1" stop-color="#7a0614"/></radialGradient>
<radialGradient id="svS" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#bfe3ff"/><stop offset=".45" stop-color="#1e6fe0"/><stop offset="1" stop-color="#0b2a6b"/></radialGradient>
<radialGradient id="svE" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#c8ffd9"/><stop offset=".45" stop-color="#16a34a"/><stop offset="1" stop-color="#064e22"/></radialGradient>
<radialGradient id="svP" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f1e6cf"/><stop offset="1" stop-color="#b9a27a"/></radialGradient>
</defs>
<path d="M24 72 C24 34 96 34 96 72 Z" fill="url(#svV)"/>
<path d="M16 74 L11 33 L25 51 L36 21 L48 45 L60 6 L72 45 L84 21 L95 51 L109 33 L104 74 Z" fill="url(#svG)" stroke="#6b4a0c" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M22 70 L19 44 L27 55 M98 70 L101 44 L93 55" fill="none" stroke="#fff6cf" stroke-width="1.2" opacity=".7"/>
<g stroke="#6b4a0c" stroke-width="1"><circle cx="11" cy="31" r="4.6" fill="url(#svP)"/><circle cx="36" cy="19" r="4.6" fill="url(#svP)"/><circle cx="84" cy="19" r="4.6" fill="url(#svP)"/><circle cx="109" cy="31" r="4.6" fill="url(#svP)"/></g>
<path d="M57 -10 h6 v6 h6 v6 h-6 v8 h-6 v-8 h-6 v-6 h6 Z" fill="url(#svG)" stroke="#6b4a0c" stroke-width="1.2"/>
<path d="M60 34 l5 8 l-5 8 l-5 -8 Z" fill="url(#svR)" stroke="#6b4a0c" stroke-width="1"/>
<circle cx="36" cy="46" r="3.4" fill="url(#svS)" stroke="#6b4a0c" stroke-width=".8"/><circle cx="84" cy="46" r="3.4" fill="url(#svS)" stroke="#6b4a0c" stroke-width=".8"/>
<rect x="13" y="70" width="94" height="17" rx="4" fill="url(#svB)" stroke="#6b4a0c" stroke-width="1.6"/>
<rect x="15" y="72" width="90" height="2.2" rx="1" fill="#fff6cf" opacity=".6"/>
<ellipse cx="60" cy="78.5" rx="7" ry="5.6" fill="url(#svR)" stroke="#6b4a0c" stroke-width="1"/>
<circle cx="38" cy="78.5" r="4.2" fill="url(#svS)" stroke="#6b4a0c" stroke-width=".9"/><circle cx="82" cy="78.5" r="4.2" fill="url(#svS)" stroke="#6b4a0c" stroke-width=".9"/>
<circle cx="22" cy="78.5" r="3.2" fill="url(#svE)" stroke="#6b4a0c" stroke-width=".8"/><circle cx="98" cy="78.5" r="3.2" fill="url(#svE)" stroke="#6b4a0c" stroke-width=".8"/>
<g fill="#fff"><circle cx="58" cy="76.5" r="1.4"/><circle cx="36.8" cy="77" r="1"/><circle cx="80.8" cy="77" r="1"/><circle cx="58.8" cy="37" r="1"/></g>
</svg>`;
  const CREST=`<div class="svip-crest">${CROWN}<div class="svip-rib"><span>✦ SUPER VIP ✦</span></div></div><i class="svip-k tl"></i><i class="svip-k tr"></i><i class="svip-k bl"></i><i class="svip-k br"></i>`;
  const laVip=e=>!!(e&&e.vip)||/^\s*VIP\s*\d/i.test(String((e&&e.ten)||""));
  const _ex=exCard;
  exCard=function(e){
    let h=_ex(e); if(!laVip(e)) return h;
    if(!/ld-card vip/.test(h)) h=h.replace('<article class="doc ld-card">','<article class="doc ld-card vip">')
      .replace('<div class="badges">','<div class="badges"><span class="bdg vip">👑 VIP · Dành riêng thành viên VIP</span>')
      .replace('>▶ Làm bài</button>','>👑 Làm bài VIP</button>');
    return h.replace('<article class="doc ld-card vip">','<article class="doc ld-card vip svip">'+CREST);
  };
  const s=document.createElement("style"); s.id="svipCss"; s.textContent=`
/* ===== KHUNG HOÀNG GIA SUPER VIP ===== */
#ldList .ld-card.vip.svip{border:3px solid transparent;border-radius:22px;padding:14px 20px 18px;color:#eef2fb;
  background:
    radial-gradient(90% 55% at 50% 0%,rgba(255,214,102,.30) 0%,rgba(255,214,102,0) 60%) padding-box,
    radial-gradient(circle at 20% 80%,rgba(155,89,182,.20),transparent 45%) padding-box,
    repeating-linear-gradient(45deg,rgba(241,210,122,.05) 0 1.5px,transparent 1.5px 12px) padding-box,
    repeating-linear-gradient(-45deg,rgba(241,210,122,.05) 0 1.5px,transparent 1.5px 12px) padding-box,
    linear-gradient(165deg,#2a1450 0%,#14214f 42%,#0a1634 72%,#060d22 100%) padding-box,
    conic-gradient(from 210deg,#fff6cf,#d4a22e,#8a6414,#f3d27a,#fff6cf,#b8860b,#f3d27a,#fff6cf) border-box;
  box-shadow:0 0 0 1px rgba(255,236,170,.55),0 0 0 6px rgba(20,15,45,.65),0 0 0 7.5px rgba(212,162,46,.75),0 18px 40px rgba(3,8,22,.65),0 0 46px rgba(241,210,122,.35)}
#ldList .ld-card.vip.svip:hover{transform:translateY(-5px);box-shadow:0 0 0 1px rgba(255,236,170,.8),0 0 0 6px rgba(20,15,45,.65),0 0 0 7.5px rgba(241,210,122,.95),0 24px 52px rgba(3,8,22,.7),0 0 64px rgba(241,210,122,.55)}
#ldList .ld-card.vip.svip::before{inset:7px;border-radius:15px;border:1.5px solid rgba(241,210,122,.55);box-shadow:inset 0 0 0 3px rgba(10,14,40,.55),inset 0 0 0 4.2px rgba(241,210,122,.35)}
#ldList .ld-card.vip.svip .svip-crest{display:flex;flex-direction:column;align-items:center;margin:0 0 4px;pointer-events:none}
#ldList .ld-card.vip.svip .svip-crown{width:108px;height:auto;margin-top:2px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.55)) drop-shadow(0 0 14px rgba(255,214,102,.65));animation:svipCrown 3.2s ease-in-out infinite}
@keyframes svipCrown{0%,100%{transform:translateY(0);filter:drop-shadow(0 4px 6px rgba(0,0,0,.55)) drop-shadow(0 0 10px rgba(255,214,102,.45))}50%{transform:translateY(-3px);filter:drop-shadow(0 6px 8px rgba(0,0,0,.5)) drop-shadow(0 0 22px rgba(255,214,102,.9))}}
#ldList .ld-card.vip.svip .svip-rib{position:relative;margin-top:-4px;padding:4px 22px;color:#2b1d02;font-weight:900;font-size:12.5px;letter-spacing:.22em;white-space:nowrap;
  background:linear-gradient(180deg,#fff6cf 0%,#f3d27a 45%,#c99a2e 100%);clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);box-shadow:0 2px 10px rgba(212,162,46,.5)}
#ldList .ld-card.vip.svip .svip-k{position:absolute;width:34px;height:34px;z-index:2;pointer-events:none;
  background:none}
#ldList .ld-card.vip.svip .svip-k::before{content:"⚜";position:absolute;font-size:20px;line-height:1;color:#f3d27a;text-shadow:0 0 8px rgba(255,214,102,.8),0 1px 1px rgba(0,0,0,.6)}
#ldList .ld-card.vip.svip .svip-k.tl{top:9px;left:10px}#ldList .ld-card.vip.svip .svip-k.tr{top:9px;right:10px}
#ldList .ld-card.vip.svip .svip-k.bl{bottom:9px;left:10px}#ldList .ld-card.vip.svip .svip-k.br{bottom:9px;right:10px}
#ldList .ld-card.vip.svip .svip-k.tr::before,#ldList .ld-card.vip.svip .svip-k.br::before{right:0}
#ldList .ld-card.vip.svip .svip-k.bl::before,#ldList .ld-card.vip.svip .svip-k.br::before{bottom:0;transform:rotate(180deg)}
#ldList .ld-card.vip.svip .doc-top{padding-right:0}
#ldList .ld-card.vip.svip .doc-top::after{display:none}
#ldList .ld-card.vip.svip .ico{width:46px;height:46px;border-radius:14px}
#ldList .ld-card.vip.svip .ico::before{content:"⚜";font-size:24px;color:#3b2a05}
#ldList .ld-card.vip.svip h3{background:linear-gradient(180deg,#fff6cf 0%,#f3d27a 50%,#d4a22e 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
  font-weight:900;letter-spacing:.015em;text-shadow:none;filter:drop-shadow(0 1px 0 rgba(0,0,0,.45))}
#ldList .ld-card.vip.svip .bdg.vip{background:linear-gradient(135deg,#fff6cf,#f3d27a 45%,#c99a2e);color:#2b1d02;font-weight:800}
#ldList .ld-card.vip.svip .btn-gold{font-size:16px;letter-spacing:.03em;border-radius:999px;
  background:linear-gradient(180deg,#fff6cf 0%,#f3d27a 35%,#d4a22e 75%,#a77a18 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),inset 0 -2px 0 rgba(120,80,10,.35),0 6px 20px rgba(241,210,122,.45)}
#ldList .ld-card.vip.svip .btn-gold::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;transform:skewX(-20deg);
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:svipBtn 3.8s ease-in-out infinite}
@keyframes svipBtn{0%,55%{left:-60%}100%{left:130%}}
@media (prefers-reduced-motion:reduce){#ldList .ld-card.vip.svip .svip-crown,#ldList .ld-card.vip.svip .btn-gold::after{animation:none}}
`; document.head.appendChild(s);
  try{ if(typeof renderExams==="function" && document.querySelector("#ldList")) renderExams(); }catch(err){}
})();


/* =====================================================================
   BẢN 211 – KHÔNG ĐỂ VIỆC NẠP XONG DANH SÁCH ĐỀ MỞ ĐÈ LÊN ĐỀ ĐANG MỞ
   Trước đây: mở đề VIP từ App → em nhập pass ngay → web nạp xong danh sách đề lại "mở đề theo đường dẫn"
   → thay đề đang mở bằng bản tạm chưa có câu hỏi → đề trống trơn, đồng hồ vẫn chạy.
   ===================================================================== */
(function(){
  if(typeof examFromUrl!=="function") return;
  const _efu=examFromUrl;
  examFromUrl=function(){
    try{
      const m=location.pathname.match(/\/luyen-de\/([^\/?#]+)/), q=new URLSearchParams(location.search).get("de");
      const sl=m?decodeURIComponent(m[1]):q;
      if(sl&&typeof X!=="undefined"&&X&&X.ex&&document.querySelector("#exam.open")){ const e=EXAMS.find(x=>x.slug===sl); if(!e||e===X.ex||e.ma===X.ex.ma||X.ex.slug===sl) return true; }
    }catch(err){}
    return _efu();
  };
})();

/* =====================================================================
   11/12/2026 – Ô đáp số ở Đề khắc phục lỗi sai / Danh sách lỗi sai:
   bàn phím số trên iPhone không có dấu âm, dấu phân số → thêm 3 nút − , /
   (giống ô đáp số của đề online).
   ===================================================================== */
(function(){
  if(window.__kpKeysOn) return; window.__kpKeysOn=1;
  try{
    const st=document.createElement("style");
    st.textContent='.kp-keys{display:inline-flex;gap:6px;margin:6px 0 0 8px;vertical-align:middle}.kp-keys .kp-k{min-width:42px;height:40px;border:1.5px solid #B8860B;border-radius:10px;background:#FFF8E1;color:#1F3864;font:700 20px/1 system-ui,sans-serif;cursor:pointer;touch-action:manipulation}.kp-keys .kp-k.neg{background:#1F3864;color:#FFD54F}.kp-keys .kp-k:active{transform:scale(.94)}.kp-in9 .kp-keys{margin-left:6px}';
    document.head.appendChild(st);
  }catch(e){}
  document.addEventListener("mousedown",ev=>{ if(ev.target.closest&&ev.target.closest(".kp-k")) ev.preventDefault(); },true);
  document.addEventListener("click",ev=>{
    const b=ev.target.closest&&ev.target.closest(".kp-k"); if(!b) return;
    ev.preventDefault(); ev.stopPropagation();
    const wrap=b.closest(".kp-in,.kp-in9")||b.parentNode.parentNode;
    const inp=wrap&&wrap.querySelector("input"); if(!inp||inp.disabled||inp.readOnly) return;
    let v=String(inp.value||"").replace(/−/g,"-");
    const k=b.dataset.kpk;
    if(k==="neg"){ v=v.trim(); v=v.startsWith("-")?v.slice(1):"-"+v; }
    else if(k==="frac"){ if(!v.includes("/")) v=(v===""||v==="-"?v+"1":v)+"/"; }
    else if(!v.includes(",")&&!v.includes(".")){ v=(v===""||v==="-"?v+"0":v)+","; }
    const ml=parseInt(inp.getAttribute("maxlength")||"0",10);
    if(ml>0&&v.length>ml){ if(typeof toast==="function") toast("Đáp số tối đa "+ml+" kí tự nhé"); return; }
    inp.value=v;
    const n=b.parentNode.querySelector('[data-kpk="neg"]'); if(n) n.classList.toggle("neg",v.startsWith("-"));
    try{ inp.dispatchEvent(new Event("input",{bubbles:true})); }catch(e){}
    try{ inp.focus({preventScroll:true}); const L=inp.value.length; inp.setSelectionRange(L,L); }catch(e){}
  },true);
})();
