/* KHUNG HAI BÊN cho các trang chi tiết tài liệu: thanh Kết nối (trái), Tin mới nhất (phải), nút nổi.
   Tự đọc danh sách tài liệu từ Google Sheet (link lấy trong index.html) – thầy không cần sửa file này. */
(function(){
const SO_TIN=12, SO_NGAY_MOI=14, CSV_DU_PHONG="https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=778906149&single=true&output=csv";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim();
function parseCSV(text){
  const rows=[]; let row=[], cur="", q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){ if(c=='"'){ if(text[i+1]=='"'){cur+='"';i++;} else q=false; } else cur+=c; }
    else if(c=='"') q=true;
    else if(c==','){ row.push(cur); cur=""; }
    else if(c=='\n'||c=='\r'){ if(c=='\r'&&text[i+1]=='\n') i++; row.push(cur); rows.push(row); row=[]; cur=""; }
    else cur+=c;
  }
  if(cur!==""||row.length){ row.push(cur); rows.push(row); }
  return rows;
}
function parseDate(s){
  s=String(s||"").trim(); if(!s) return null;
  let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if(m) return new Date(+m[3], +m[2]-1, +m[1]);
  m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if(m) return new Date(+m[1], +m[2]-1, +m[3]);
  // Ô ngày trong Google Sheet bị định dạng thành số (vd 46346) → đổi số ngày về ngày dương lịch
  if(/^\d{5}(\.\d+)?$/.test(s)){ const d=new Date(1899,11,30); d.setDate(d.getDate()+Math.floor(+s)); return d; }
  const d=new Date(s); return isNaN(d)||d.getFullYear()>2100||d.getFullYear()<2000?null:d;
}
function fmtDate(d){ return d ? d.toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}) : ""; }
function driveLinks(url){
  url=String(url||"").trim();
  if(!url) return null;
  let m=url.match(/\/folders\/([\w-]{10,})/);
  if(m) return { view:url, preview:null, down:null, folder:true };
  m=url.match(/\/d\/([\w-]{10,})/) || url.match(/[?&]id=([\w-]{10,})/);
  if(m && /google\.com/.test(url)){
    const id=m[1];
    if(/docs\.google\.com\/(document|spreadsheets|presentation)/.test(url)){
      const kind=url.match(/docs\.google\.com\/(\w+)/)[1];
      return { view:`https://docs.google.com/${kind}/d/${id}/view`, preview:`https://docs.google.com/${kind}/d/${id}/preview`, down:`https://docs.google.com/${kind}/d/${id}/export?format=${kind==="document"?"pdf":kind==="spreadsheets"?"xlsx":"pdf"}` };
    }
    return { view:`https://drive.google.com/file/d/${id}/view`, preview:`https://drive.google.com/file/d/${id}/preview`, down:`https://drive.google.com/uc?export=download&id=${id}` };
  }
  return { view:url, preview:null, down:url };
}
function slugify(t){ return norm(t).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80) || "tai-lieu"; }
function makeSlugs(list){ const used={}; list.forEach(d=>{ let b=slugify(d.ten), k=b, i=2; while(used[k]) k=b+"-"+(i++); used[k]=1; d.slug=k; }); }
function doiLoai(x){ const k=norm(x); if(k==="de thi"||k==="de kiem tra"||k==="de on tap"||k==="de offline") return "Đề offline"; return x; }
function toDoc(r,i){
  // Cột: Tên tài liệu | Lớp | Chuyên đề | Loại | Link | Ngày đăng | Mô tả
  const [ten,lop,cd,loai,link,ngay,mota] = r.map(x=>String(x??"").trim());
  if(!ten) return null;
  const d=parseDate(ngay);
  return { idx:i||0, ten, lop:String(lop).replace(/[^0-9]/g,""), cd, loai:doiLoai(loai), link, date:d, mota, links:driveLinks(link), key:norm([ten,cd,loai,mota,"lop "+lop].join(" ")) };
}
const st=document.createElement("style"); st.textContent="/* ===== N\u00fat n\u1ed5i ===== */\n.float{position:fixed;right:18px;bottom:18px;display:flex;flex-direction:column;gap:12px;z-index:60}\n.float a{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;box-shadow:0 8px 22px rgba(0,0,0,.3);position:relative}\n.float .zalo{background:#0068ff;font-size:13px;letter-spacing:.02em}\n.float .call{background:linear-gradient(180deg,#f3d98b,#b88d22);color:var(--navy-deep)}\n.float .zalo::after{content:\"\";position:absolute;inset:-6px;border-radius:50%;border:2px solid #0068ff;animation:ping 1.8s infinite}\n@keyframes ping{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.35);opacity:0}}\n.to-top{background:var(--navy)!important;border:1.5px solid var(--gold);opacity:0;pointer-events:none;transition:opacity .2s}\n.to-top.show{opacity:1;pointer-events:auto}\n\n\n\n.zl{font-size:10px;font-weight:800;letter-spacing:.02em}\n.side-social{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:55;display:none;flex-direction:column;background:rgba(6,20,42,.94);border:1.5px solid var(--gold);border-left:0;border-radius:0 16px 16px 0;padding:12px 8px;gap:10px;box-shadow:0 10px 30px rgba(0,0,0,.3)}\n.side-social .ttl{writing-mode:vertical-rl;transform:rotate(180deg);align-self:center;font-size:11px;letter-spacing:.25em;color:var(--gold-2);font-weight:600;text-transform:uppercase;padding:4px 0 2px}\n.side-social a{position:relative;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;transition:transform .15s}\n.side-social a:hover{transform:scale(1.08)}\n.side-social a.fb{background:#1877f2}\n.side-social a.za{background:#0068ff}\n.side-social a.ph{background:linear-gradient(180deg,#f3d98b,#b88d22);color:var(--navy-deep)}\n.side-social a b{position:absolute;left:58px;top:50%;transform:translateY(-50%) translateX(-6px);white-space:nowrap;background:var(--navy);color:var(--gold-2);border:1px solid var(--gold);padding:6px 12px;border-radius:8px;font-size:13.5px;font-weight:600;opacity:0;pointer-events:none;transition:.18s}\n.side-social a:hover b{opacity:1;transform:translateY(-50%)}\n.float .fb{background:#1877f2}\n@media (min-width:1300px){.side-social{display:flex}.float .fb{display:none}}\n/* ===== Thanh TIN M\u1edaI NH\u1ea4T (b\u00ean ph\u1ea3i) ===== */\n.news{position:fixed;right:10px;top:132px;width:232px;z-index:56;background:#fff;border:1.5px solid var(--gold);border-radius:16px;box-shadow:0 14px 34px rgba(6,20,42,.22);display:flex;flex-direction:column;max-height:calc(100vh - 132px - 230px);min-height:200px;overflow:hidden;transition:transform .25s}\n.news-head{background:linear-gradient(160deg,var(--navy) 0%,var(--navy-deep) 100%);color:var(--gold-2);padding:11px 12px 10px 14px;display:flex;align-items:center;gap:8px;border-bottom:2px solid var(--gold)}\n.news-head h4{flex:1;font-size:13.5px;letter-spacing:.14em;text-transform:uppercase;font-weight:700}\n.news-head .dot{width:9px;height:9px;border-radius:50%;background:#ff4d4f;box-shadow:0 0 0 0 rgba(255,77,79,.7);animation:blink 1.6s infinite}\n@keyframes blink{0%{box-shadow:0 0 0 0 rgba(255,77,79,.7)}70%{box-shadow:0 0 0 8px rgba(255,77,79,0)}100%{box-shadow:0 0 0 0 rgba(255,77,79,0)}}\n.news-head button{background:none;border:0;color:#cfd7e6;font-size:20px;line-height:1;cursor:pointer;width:24px}\n.news-list{overflow-y:auto;flex:1;padding:4px 0}\n.news-item{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px dashed var(--line);padding:10px 14px;cursor:pointer}\n.news-item:last-child{border-bottom:0}\n.news-item:hover{background:#fbf3dc}\n.news-item .t{font-size:13.5px;font-weight:600;color:var(--navy);line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.news-item:hover .t{color:var(--gold-deep)}\n.news-item .m{margin-top:4px;font-size:11.5px;color:var(--muted)}\n.news-item .nw{display:inline-block;background:#e53935;color:#fff;font-size:9.5px;font-weight:700;padding:1px 6px;border-radius:4px;margin-right:5px;vertical-align:1px}\n.news-foot{display:block;text-align:center;padding:9px;font-size:13px;font-weight:600;color:var(--navy);background:#fbf7ee;border-top:1px solid var(--line)}\n.news-foot:hover{color:var(--gold-deep)}\n.news-empty{padding:16px 14px;font-size:13px;color:var(--muted)}\n.news-tab{position:fixed;right:0;top:40%;z-index:57;writing-mode:vertical-rl;background:linear-gradient(180deg,var(--navy),var(--navy-deep));color:var(--gold-2);border:1.5px solid var(--gold);border-right:0;border-radius:12px 0 0 12px;padding:14px 8px;font-weight:700;font-size:13px;letter-spacing:.14em;cursor:pointer;box-shadow:-6px 8px 20px rgba(0,0,0,.25);display:flex;align-items:center;gap:8px}\n.news-tab .cnt{writing-mode:horizontal-tb;background:#e53935;color:#fff;border-radius:999px;font-size:11px;min-width:20px;height:20px;display:flex;align-items:center;justify-content:center;letter-spacing:0;padding:0 5px}\n/* M\u00e0n h\u00ecnh h\u1eb9p: thanh \u1ea9n, b\u1ea5m tab \"TIN M\u1edaI NH\u1ea4T\" \u0111\u1ec3 m\u1edf */\n.news{transform:translateX(calc(100% + 20px))}\n.news.open{transform:none}\n.news-tab.hide{display:none}\n@media (min-width:1630px){\n  .news:not(.closed){transform:none}\n  .news:not(.closed)~.news-tab{display:none}\n}\n@media (max-width:860px){\n  .news{top:90px;right:0;width:min(300px,86vw);border-radius:16px 0 0 16px;max-height:calc(100vh - 110px)}\n  .news.open{z-index:70}\n}\na.news-item,.news-foot,.float a,.side-social a{text-decoration:none}\n.news-item.cur{background:#fbf3dc;border-left:3px solid var(--gold)}\n"; document.head.appendChild(st);
const box=document.createElement("div"); box.innerHTML="<!-- ===== THANH K\u1ebeT N\u1ed0I B\u00caN TR\u00c1I (m\u00e0n h\u00ecnh r\u1ed9ng) ===== -->\n<div class=\"side-social\" aria-label=\"K\u1ebft n\u1ed1i v\u1edbi th\u1ea7y\">\n  <span class=\"ttl\">K\u1ebft n\u1ed1i</span>\n  <a class=\"fb\" href=\"https://www.facebook.com/phungnguyenmaster/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Facebook\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3z\"/></svg><b>Facebook Th\u1ea7y Ph\u00f9ng</b></a>\n  <a class=\"za\" href=\"https://zalo.me/0365201693\" target=\"_blank\" rel=\"noopener\" aria-label=\"Zalo\"><span class=\"zl\">Zalo</span><b>Zalo 0365.201.693</b></a>\n  <a class=\"ph\" href=\"tel:0365201693\" aria-label=\"G\u1ecdi \u0111i\u1ec7n\"><svg viewBox=\"0 0 24 24\" width=\"19\" height=\"19\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z\"/></svg><b>G\u1ecdi 0365.201.693</b></a>\n</div>\n\n<!-- ===== N\u00daT N\u1ed4I ===== -->\n<div class=\"float\">\n  <a href=\"#\" class=\"to-top\" id=\"toTop\" aria-label=\"L\u00ean \u0111\u1ea7u trang\">\u25b2</a>\n  <a href=\"https://www.facebook.com/phungnguyenmaster/\" target=\"_blank\" rel=\"noopener\" class=\"fb\" aria-label=\"Facebook\"><svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V14h2.8v8h3.3z\"/></svg></a>\n  <a href=\"tel:0365201693\" class=\"call\" aria-label=\"G\u1ecdi \u0111i\u1ec7n\">\u260e</a>\n  <a href=\"https://zalo.me/0365201693\" target=\"_blank\" rel=\"noopener\" class=\"zalo\" aria-label=\"Nh\u1eafn Zalo\">Zalo</a>\n</div>\n\n"; while(box.firstChild) document.body.appendChild(box.firstChild);
const $=s=>document.querySelector(s);
const top=$("#toTop"); top.addEventListener("click",e=>{ e.preventDefault(); scrollTo({top:0,behavior:"smooth"}); });
addEventListener("scroll",()=>top.classList.toggle("show",scrollY>600),{passive:true});
const cur=(()=>{ const q=new URLSearchParams(location.search).get("tl"); if(q) return q; const m=location.pathname.match(/\/tai-lieu\/([^\/?#]+)/); return m?decodeURIComponent(m[1]):""; })();
function examsFromCSV(rows){
  // Tab "Luyện đề": Mã đề | Tên đề | Lớp | Cấu trúc | Thời gian | Link PDF | Ngày đăng | Phần | Câu ...
  const okPart=p=>{ p=norm(p).replace(/phan|\s|\./g,""); return ["i","1","tn","tracnghiem","abcd","ii","2","ds","dungsai","dsds","iii","3","tln","traloingan","dien"].includes(p); };
  const map=new Map(), list=[];
  rows.forEach((r,i)=>{ const c=r.map(x=>String(x??"").trim()); const ma=c[0]; if(!ma) return;
    let e=map.get(ma); if(!e){ e={ma,ten:"",lop:"",date:null,n:0,idx:i}; map.set(ma,e); list.push(e); }
    if(c[1]&&!e.ten) e.ten=c[1]; if(c[2]&&!e.lop) e.lop=c[2].replace(/[^0-9]/g,""); if(c[6]&&!e.date) e.date=parseDate(c[6]);
    if(okPart(c[7])) e.n++; });
  const out=list.filter(e=>e.n); out.forEach(e=>{ e.ten=e.ten||("Đề "+e.ma); e.slug=slugify(e.ten); });
  const used={}; out.forEach(e=>{ let k=e.slug,i=2; while(used[k]) k=e.slug+"-"+(i++); used[k]=1; e.slug=k; });
  return out;
}
/* Nguồn tin bổ sung cho thanh TIN MỚI NHẤT:
   (1) các bài viết riêng /tai-lieu/... có trong sitemap.xml (kể cả bài không có trong Google Sheet),
   (2) tab "Tin tức" của Google Sheet (thông báo lớp học, lịch thi, sự kiện…). */
async function newsExtra(knownSlugs, linkTinTuc){
  const out=[];
  const ck="tm_bai_viet_v2"; let cache=null;
  try{ cache=JSON.parse(sessionStorage.getItem(ck)||"null"); }catch(e){}
  let arts=cache&&Date.now()-cache.t<6e5?cache.a:null;
  if(!arts){
    arts=[];
    try{
      /* Bản 60: chỉ đọc 1 file assets/tin-moi.json (trình duyệt nhớ 1 giờ) – không tải sitemap.xml, không tải từng trang */
      const jj=await (await fetch("/assets/tin-moi.json")).json();
      (jj||[]).forEach(k=>{ if(!k||!k.slug||k.bo) return; arts.push({slug:k.slug,sec:k.sec||"tai-lieu",ten:k.ten||k.slug,lop:k.lop||"",loai:k.loai||"Bài viết",ngay:k.ngay||""}); });
      try{ sessionStorage.setItem(ck,JSON.stringify({t:Date.now(),a:arts})); }catch(e){}
    }catch(e){ console.warn("Không đọc được tin-moi.json:",e); }
  }
  arts.filter(a=>!knownSlugs.has(a.slug)).forEach((a,i)=>out.push({kind:"post",ten:a.ten,lop:a.lop,loai:a.loai,date:parseDate(a.ngay),idx:i,slug:a.slug,href:"/"+(a.sec||"tai-lieu")+"/"+a.slug+(a.sec==="bai-viet"?"/":"")}));
  try{ const lbv=(typeof CAU_HINH!=="undefined"&&CAU_HINH.LINK_BAI_VIET_CSV)||window.LINK_BAI_VIET_CSV||"https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=209174331&single=true&output=csv";
    const rows=parseCSV(await (await fetch(lbv,{cache:"no-store"})).text());
    rows.forEach((r,i)=>{ const c=r.map(x=>String(x??"").trim()); if(!c[0]||!c[1]||/slug/i.test(c[0])&&i===0||/^kh[oô]ng$/i.test(c[13]||"")) return;
      const sl=c[0].replace(/^\/+|\/+$/g,""); if(out.some(o=>o.slug===sl)) return;
      out.push({kind:"post",ten:c[1],lop:(c[4]||"").replace(/[^0-9]/g,""),loai:c[5]||"Bài viết",date:parseDate(c[6]),idx:i,slug:sl,href:"/bai-viet/"+sl+"/"}); });
  }catch(e){ console.warn("Chưa đọc được tab Bài viết (cần Công bố lên web tab này):",e); }
  if(linkTinTuc){
    try{
      const rows=parseCSV(await (await fetch(linkTinTuc,{cache:"no-store"})).text());
      const s0=rows.length&&norm(rows[0][0]).includes("tieu de")?1:0;
      rows.slice(s0).forEach((r,i)=>{ const c=r.map(x=>String(x??"").trim()); if(!c[0]) return;
        out.push({kind:"tin",ten:c[0],loai:c[1]||"Thông báo",href:c[2]||"/#tin-tuc",date:parseDate(c[3]),lop:(c[4]||"").replace(/[^0-9]/g,""),idx:i,slug:""}); });
    }catch(e){ console.warn("Chưa đọc được tab Tin tức (thầy cần Công bố lên web tab này):",e); }
  }
  return out;
}
function newsIcon(k){ return k==="exam"?"📝 ":k==="tin"?"📢 ":k==="post"?"📄 ":""; }
function newsTarget(h){ return /^https?:\/\//.test(h)&&!h.startsWith(location.origin)?' target="_blank" rel="noopener"':""; }
const NEWS_RANK={tin:0,exam:1,post:2,doc:3};
(async()=>{
  if(!$("#newsList")) return; /* đã bỏ thanh TIN MỚI NHẤT */
  let url=CSV_DU_PHONG, urlLD="", urlTT="", list=[], exams=[];
  try{ const h=await (await fetch("/index.html",{cache:"no-store"})).text(); const m=h.match(/LINK_GOOGLE_SHEET_CSV:\s*"([^"]*)"/); if(m&&m[1].trim()) url=m[1].trim(); const m2=h.match(/LINK_LUYEN_DE_CSV:\s*"([^"]*)"/); if(m2) urlLD=m2[1].trim(); const m4=h.match(/LINK_LUYEN_DE_CSV_CU:\s*"([^"]*)"/); if(m4) window.__ldCu=m4[1].trim(); const m3=h.match(/LINK_TIN_TUC_CSV:\s*"([^"]*)"/); if(m3) urlTT=m3[1].trim(); }catch(e){}
  try{ const r=await fetch(url,{cache:"no-store"}); const rows=parseCSV(await r.text()); const s0=rows.length&&norm(rows[0][0]).includes("ten")?1:0; list=rows.slice(s0).map(toDoc).filter(Boolean); makeSlugs(list); }catch(e){ console.warn(e); }
  if(urlLD){ try{ let r=await fetch(urlLD,{cache:"no-store"}); let tx=r.ok?await r.text():"<"; if(/^\s*</.test(tx)&&window.__ldCu){ r=await fetch(window.__ldCu,{cache:"no-store"}); tx=await r.text(); } const rows=parseCSV(tx); const s0=rows.length&&norm(rows[0][0]).includes("ma de")?1:0; exams=examsFromCSV(rows.slice(s0)); }catch(e){ console.warn(e); } }
  const t=d=>d.date?d.date.getTime():0, now=Date.now(), isNew=d=>d.date&&(now-t(d))/864e5<=SO_NGAY_MOI;
  const base=list.map(d=>({kind:"doc",ten:d.ten,lop:d.lop,loai:d.loai,date:d.date,idx:d.idx,slug:d.slug,href:"/tai-lieu/"+d.slug}))
    .concat(exams.map(e=>({kind:"exam",ten:e.ten,lop:e.lop,loai:"Đề online",date:e.date,idx:e.idx,slug:"",href:"/luyen-de/"+e.slug})));
  const draw=items=>{
    const N=items.sort((a,b)=>(t(b)-t(a))||(NEWS_RANK[a.kind]-NEWS_RANK[b.kind])||(b.idx-a.idx)).slice(0,SO_TIN);
    $("#newsList").innerHTML = N.length ? N.map(d=>`<a class="news-item${d.slug&&d.slug===cur?" cur":""}" href="${esc(d.href)}"${newsTarget(d.href)}>
      <div class="t">${isNew(d)?'<span class="nw">MỚI</span>':""}${newsIcon(d.kind)}${esc(d.ten)}</div>
      <div class="m">${[d.lop?"Lớp "+esc(d.lop):"",esc(d.loai),d.date?fmtDate(d.date):""].filter(Boolean).join(" · ")}</div></a>`).join("") : '<div class="news-empty">Thầy sẽ cập nhật tài liệu mới sớm.</div>';
    $("#newsCnt").textContent=N.filter(isNew).length||N.length;
  };
  draw([...base]);
  const extra=await newsExtra(new Set(list.map(d=>d.slug)), urlTT);
  draw(base.concat(extra));
})();
})();

/* Tuyết rơi – dùng chung với trang chủ (đã bỏ nút nhạc Giáng sinh) */
(function(){var u=document.createElement("script");u.src="/assets/tuyet-roi.js?v=63";u.defer=true;document.head.appendChild(u);})();

(function(){var st=document.createElement("style");st.textContent=".float .fb,.float .call,.float .zalo,.side-social{display:none!important}.katex .frac-line{border-bottom-width:max(1.6px,.06em)!important;border-color:currentColor!important}@media (max-width:760px){.wrap{padding:0 14px}}@media (max-width:760px){.xm-wrap{bottom:14px!important;left:6px!important}.xm-btn{width:44px!important;height:44px!important;opacity:.9}.xm-btn small,.xm-btn span:not(:first-child){font-size:8px!important}}";document.head.appendChild(st);})();
