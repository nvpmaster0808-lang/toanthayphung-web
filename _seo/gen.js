// Sinh trang tĩnh chuẩn SEO cho toanthayphung.vn từ Google Sheet (CSV đã công khai).
// Cách dùng: node gen.js <thư mục dữ liệu> <thư mục xuất>
// Dữ liệu cần: index.html, tpl_tailieu.html (trang chi tiết tự động), docs.csv, exams.csv, articles.csv, sitemap_old.xml
const fs = require("fs"), path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");
const [, , DATA, OUT] = process.argv;
const SITE = "https://toanthayphung.vn";
const rd = f => fs.readFileSync(path.join(DATA, f), "utf8");
const indexHtml = rd("index.html"), tpl = rd("tpl_tailieu.html");
const docsCsv = rd("docs.csv"), examsCsv = rd("exams.csv"), artCsv = rd("articles.csv"), oldMap = rd("sitemap_old.xml");
const EXTRA = fs.existsSync(path.join(DATA, "extra.json")) ? JSON.parse(rd("extra.json")) : {};
function plainMath(t) { return String(t || "").replace(/\$([^$]*)\$/g, (m, x) => x
  .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2").replace(/\\sqrt\{([^{}]*)\}/g, "√$1").replace(/\\widehat\{([^{}]*)\}/g, "góc $1")
  .replace(/\{,\}/g, ",").replace(/\\(le|leq)/g, "≤").replace(/\\(ge|geq)/g, "≥").replace(/\\ne/g, "≠").replace(/\\parallel/g, "∥").replace(/\\perp/g, "⊥")
  .replace(/\\cdot/g, "·").replace(/\\Delta\s*/g, "Δ").replace(/\\circ/g, "").replace(/\^\{?\\circ\}?/g, "°").replace(/\\(left|right|,|;|!|quad)/g, "").replace(/\\text\{([^{}]*)\}/g, "$1")
  .replace(/\\(lvert|rvert)/g, "|").replace(/\\pm/g, "±").replace(/\\in/g, "∈").replace(/\\mathbb\{(\w)\}/g, "$1").replace(/\\ldots|\\dots/g, "…").replace(/[{}]/g, "").replace(/\\/g, ""))
  .replace(/\*\*([^*]+)\*\*/g, "$1"); }
const LV = { NB: "Nhận biết", TH: "Thông hiểu", VD: "Vận dụng", VDC: "Vận dụng cao" };
const TODAY = new Date().toISOString().slice(0, 10);

// ---- tiện ích giống hệt mã của web ----
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function parseCSV(text) { const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c == '"') { if (text[i + 1] == '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c == '"') q = true; else if (c == ",") { row.push(cur); cur = ""; }
    else if (c == "\n" || c == "\r") { if (c == "\r" && text[i + 1] == "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
    else cur += c; }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); } return rows; }
function parseDate(s) { const m = String(s || "").trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/); return m ? new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])) : null; }
const iso = d => d ? d.toISOString().slice(0, 10) : TODAY;
const vn = d => d ? `${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}/${d.getUTCFullYear()}` : "";
function slugify(t) { return norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "tai-lieu"; }
function doiLoai(x) { const k = norm(x); return (k === "de thi" || k === "de kiem tra" || k === "de on tap" || k === "de offline") ? "Đề offline" : x; }
const cut = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); if (s.length <= n) return s; const t = s.slice(0, n - 1); return t.slice(0, t.lastIndexOf(" ")) + "…"; };
const ACR = new Set("HK1 HK2 HKI HKII GHK1 GHK2 GK1 GK2 THCS THPT TH TP HCM GD&ĐT GDĐT SGD PGD TH&THCS THCS&THPT KNTT CTST CD HSG TN TNTHPT ĐGNL HSA TSA SPT UBND KHTN KHGD ĐH ĐHSP ĐHQG CLB II III IV VI VII VIII IX XI XII".split(" "));
const LOW = new Set("giải chi tiết đề thi kiểm tra cuối giữa học kì kỳ i toán lớp năm môn và có đáp án lời bộ tổng hợp ôn tập luyện cương chương bài phần số tham khảo khảo sát chất lượng chính thức dự bị mã ngày tháng theo cấu trúc mới siêu hay chọn lọc các của cho với từ đến điểm mức độ tuyển sinh vào thử chuyên hình học đại phương trình hệ hàm tích phân nguyên vectơ vecto lượng giác xác suất thống kê dãy cấp cộng nhân giới hạn đạo khối đa diện thể kĩ kỹ thuật trải phẳng tài liệu trắc nghiệm tự luận cụm câu chinh phục nâng cao bám sát tương tự ôn luyện".split(" "));
function titleCase(t) { const letters = t.replace(/[^A-Za-zÀ-ỹĐđ]/g, ""), up = letters.replace(/[^A-ZÀ-ÝĂÂĐÊÔƠƯẠ-Ỹ]/g, "").length;
  if (!letters || up / letters.length < 0.7) return t;
  const START = new Set(["THPT", "THCS", "TH", "TH&THCS", "THCS&THPT", "TRƯỜNG", "CHUYÊN", "SỞ", "XÃ", "HUYỆN", "QUẬN", "PHƯỜNG", "TỈNH", "THÀNH", "PHÒNG", "GD&ĐT"]);
  const STOP = new Set(["VÀ", "NĂM", "ĐỀ", "LẦN", "MÃ", "NGÀY", "THÁNG", "LỚP", "TOÁN", "KÌ", "KỲ", "HK1", "HK2"]);
  let name = false, paren = false;
  const cap = lw => lw.charAt(0).toLocaleUpperCase("vi") + lw.slice(1);
  return t.split(/(\s+|[()\-–,:;\/+])/).map(w => { if (!w) return w;
    if (w === "(") { paren = true; return w; } if (w === ")") { paren = false; name = false; return w; }
    if (!w.trim() || /^[\-–,:;\/+]$/.test(w)) { if (/[,;:+]/.test(w)) name = false; return w; }
    const u = w.toUpperCase(), lw = w.toLocaleLowerCase("vi");
    if (/^\d/.test(w)) { name = false; return w; }
    if (STOP.has(u) && !paren) name = false;
    let out;
    if (ACR.has(u) || /\d/.test(w) && /[A-ZĐ]/.test(w) || /&/.test(w) || /^([A-ZĐ]\.)+[A-ZĐ]?\.?$/.test(u)) out = u;
    else if (u === "CHUYÊN" || (u === "TRƯỜNG" && !name)) out = lw;
    else if (name || paren) out = cap(lw);
    else out = LOW.has(lw) ? lw : cap(lw);
    if (START.has(u)) name = true;
    return out; }).join("").replace(/^./, c => c.toLocaleUpperCase("vi")).replace(/\btoán (\d)/g, "Toán $1").replace(/\b(c|C)ụm chuyên Môn/g, "$1ụm chuyên môn").replace(/ụm chuyên môn Số/g, "ụm chuyên môn số").replace(/\bTrường (?=[A-ZĐ])/g, m => m); }

// ---- tài liệu ----
const dRows = parseCSV(docsCsv); const st = norm(dRows[0][0]).includes("ten") ? 1 : 0;
const DOCS = dRows.slice(st).map(r => { const [ten, lop, cd, loai0, link, ngay, mota] = r.map(x => String(x ?? "").trim()); if (!ten) return null;
  return { ten, lop: lop.replace(/[^0-9]/g, ""), cd, loai: doiLoai(loai0), link, date: parseDate(ngay), mota }; }).filter(Boolean);
{ const used = {}; DOCS.forEach(d => { let b = slugify(d.ten), k = b, i = 2; while (used[k]) k = b + "-" + (i++); used[k] = 1; d.slug = k; }); }
const staticSlugs = new Set([...oldMap.matchAll(/\/tai-lieu\/([^<\/]+)<\/loc>/g)].map(m => m[1]));

// ---- đề luyện online ----
const EXAMS = []; { const map = new Map();
  parseCSV(examsCsv).forEach((r, i) => { const c = r.map(x => String(x ?? "").trim()); const ma = c[0]; if (!ma || i === 0) return;
    let e = map.get(ma); if (!e) { e = { ma, ten: "", lop: "", ct: "", note: "", tg: 0, date: null, n: 0 }; map.set(ma, e); EXAMS.push(e); }
    if (c[22] && !e.note) e.note = c[22];
    if (c[1] && !e.ten) e.ten = c[1]; if (c[2] && !e.lop) e.lop = c[2].replace(/[^0-9]/g, ""); if (c[3] && !e.ct) e.ct = c[3];
    if (c[4] && !e.tg) e.tg = parseFloat(c[4].replace(",", ".")) || 0; if (c[6] && !e.date) e.date = parseDate(c[6]);
    if (/^(I|II|III|1|2|3)$/i.test(c[7].replace(/^ph[aầ]n\s*/i, ""))) e.n++; });
  EXAMS.forEach(e => { e.ten = e.ten || ("Đề " + e.ma); e.tg = e.tg || 90; e.slug = slugify(e.ten); });
  const used = {}; EXAMS.forEach(e => { let k = e.slug, i = 2; while (used[k]) k = e.slug + "-" + (i++); used[k] = 1; e.slug = k; }); }
// 22/11/2026: "Đề online" chỉ gồm đề 100% trắc nghiệm – đề có phần tự luận (theo Ghi chú / Cấu trúc / tên đề) chỉ để ở "Đề offline"
const coTuLuan = e => / tu luan | phan iv | gom 4 phan | tren giay | bai tu luan /.test(" " + norm(e.note + " " + e.ten + " " + e.ct).replace(/[^a-z0-9]+/g, " ") + " ");
const EXOK = EXAMS.filter(e => e.n > 0 && !coTuLuan(e));

// ---- bài viết (để đưa đủ vào sitemap) ----
const ARTS = []; parseCSV(artCsv).forEach((r, i) => { const c = r.map(x => String(x ?? "").trim()); if (i === 0 || !c[0] || !c[1] || /^kh[oô]ng$/i.test(c[13] || "")) return;
  ARTS.push({ slug: c[0].replace(/^\/+|\/+$/g, ""), date: parseDate(c[6]) }); });

const LOPS = ["6", "7", "8", "9", "10", "11", "12"];
const hubUrl = l => `/toan-${l}/`;
const author = { "@type": "Person", "name": "Th.S Nguyễn Văn Phùng", "url": SITE + "/gioi-thieu/", "jobTitle": "Giáo viên Toán" };
const publisher = { "@type": "Organization", "name": "Toán Thầy Phùng", "url": SITE + "/", "logo": { "@type": "ImageObject", "url": SITE + "/assets/thay-phung-2.jpg" } };
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const crumbs = items => ({ "@type": "BreadcrumbList", "itemListElement": items.map((it, i) => ({ "@type": "ListItem", "position": i + 1, "name": it[0], "item": SITE + it[1] })) });
const hubNav = (cur) => `<nav class="seo-hubs" aria-label="Tài liệu Toán theo lớp" style="max-width:1040px;margin:26px auto 0;padding:16px 20px;border-top:1px solid #e8e1cf;font-size:15px;line-height:2">
<b style="color:#0b1f3a">Kho đề thi, tài liệu Toán theo lớp:</b> ${LOPS.map(l => `<a href="${hubUrl(l)}" style="color:#0b1f3a;margin-right:10px${l === cur ? ";font-weight:700" : ""}">Toán ${l}</a>`).join("")}</nav>`;

function sameLop(lop, exceptSlug, k) { return DOCS.filter(x => x.lop === lop && x.slug !== exceptSlug).sort((a, b) => (b.date || 0) - (a.date || 0)).slice(0, k); }

// ---- 1. trang chi tiết tài liệu (pre-render bằng chính mã của web) ----
async function renderDoc(d) {
  const vc = new VirtualConsole();
  const dom = new JSDOM(tpl, { url: `${SITE}/tai-lieu/${d.slug}`, runScripts: "dangerously", pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) { w.fetch = async u => ({ ok: true, text: async () => String(u).includes("/index.html") ? indexHtml : docsCsv }); } });
  const doc = dom.window.document;
  for (let i = 0; i < 100 && doc.querySelector("#app .loading"); i++) await new Promise(r => setTimeout(r, 20));
  if (doc.querySelector("#app .loading") || !doc.querySelector("#app h1")) { dom.window.close(); throw new Error("render fail " + d.slug); }
  const head = doc.head, L = d.lop ? "Toán " + d.lop : "Toán";
  const ten = titleCase(d.ten);
  let tt = ten, suf;
  if (/^giải chi tiết đề /i.test(tt)) { tt = "Đề " + tt.replace(/^giải chi tiết đề /i, ""); suf = " – có lời giải chi tiết"; }
  else suf = /lời giải|giải chi tiết|đáp án/i.test(tt) ? " – tải Word + PDF" : " – có lời giải chi tiết";
  const titleTxt = (tt + suf).length <= 80 ? tt + suf : cut(tt, 90);
  doc.title = titleTxt + " | Toán Thầy Phùng";
  const desc = cut(d.mota || `${ten}: tài liệu ${L} có lời giải chi tiết từng bước của Th.S Nguyễn Văn Phùng, tải miễn phí bản PDF.`, 158);
  const set = (sel, attr, val, tag = "meta") => { let m = head.querySelector(sel); if (!m) { m = doc.createElement(tag); const mm = sel.match(/\[([\w:-]+)="([^"]+)"\]/); m.setAttribute(mm[1], mm[2]); head.appendChild(m); } m.setAttribute(attr, val); };
  const url = `${SITE}/tai-lieu/${d.slug}`;
  set('meta[name="description"]', "content", desc); set('link[rel="canonical"]', "href", url, "link");
  set('meta[property="og:title"]', "content", ten); set('meta[property="og:description"]', "content", desc); set('meta[property="og:url"]', "content", url);
  set('meta[name="twitter:card"]', "content", "summary_large_image"); set('meta[name="robots"]', "content", "index,follow,max-image-preview:large");
  if (d.date) set('meta[property="article:published_time"]', "content", iso(d.date));
  // breadcrumb trỏ về trang lớp (link thật, Google bò được)
  const cr = doc.querySelector(".crumb a[href='/#tai-lieu']"); if (cr && d.lop) { cr.setAttribute("href", hubUrl(d.lop)); cr.textContent = "Tài liệu Toán " + d.lop; }
  const graph = { "@context": "https://schema.org", "@graph": [
    crumbs([["Trang chủ", "/"], ...(d.lop ? [["Toán " + d.lop, hubUrl(d.lop)]] : []), [ten, "/tai-lieu/" + d.slug]]),
    { "@type": "LearningResource", "name": ten, "headline": cut(ten, 110), "description": desc, "url": url, "inLanguage": "vi", "isAccessibleForFree": true,
      "learningResourceType": d.loai || "Tài liệu", "educationalLevel": d.lop ? "Lớp " + d.lop : undefined, "about": { "@type": "Thing", "name": "Toán học" + (d.cd ? " – " + d.cd : "") },
      "datePublished": d.date ? iso(d.date) : undefined, "author": author, "publisher": publisher, "image": SITE + "/assets/thay-phung-2.jpg" } ] };
  head.insertAdjacentHTML("beforeend", ld(graph));
  // liên kết nội bộ bền (nằm ngoài #app nên không bị JS vẽ lại xoá mất)
  const rel = d.lop ? sameLop(d.lop, d.slug, 10) : [];
  const relHtml = rel.length ? `<section class="seo-more" style="max-width:1040px;margin:30px auto 0;padding:0 20px"><h2 style="font-family:'Playfair Display',serif;color:#0b1f3a;font-size:22px;margin-bottom:10px">Tài liệu Toán ${d.lop} mới cập nhật</h2><ul style="padding-left:20px;line-height:1.9">${rel.map(x => `<li><a href="/tai-lieu/${x.slug}" style="color:#0b1f3a">${esc(titleCase(x.ten))}</a></li>`).join("")}</ul><p style="margin-top:8px"><a href="${hubUrl(d.lop)}" style="color:#a8841f;font-weight:700">Xem tất cả tài liệu, đề thi Toán ${d.lop} →</a></p></section>` : "";
  const ex = EXTRA[d.ten]; let exHtml = "";
  if (ex) { exHtml = `<section class="seo-detail" style="max-width:1040px;margin:30px auto 0;padding:0 20px"><h2 style="font-family:'Playfair Display',serif;color:#0b1f3a;font-size:24px;margin-bottom:10px">Nhận xét đề của thầy Phùng</h2><p>${esc(plainMath(ex.comment))}</p>` +
      (ex.qs.length ? `<h2 style="font-family:'Playfair Display',serif;color:#0b1f3a;font-size:24px;margin:22px 0 10px">Các câu trong đề và dạng toán</h2><table style="width:100%;border-collapse:collapse;font-size:15px"><thead><tr style="background:#e8f4fb"><th style="border:1px solid #d6dde8;padding:6px 8px;text-align:left">Câu</th><th style="border:1px solid #d6dde8;padding:6px 8px;text-align:left">Dạng toán</th><th style="border:1px solid #d6dde8;padding:6px 8px;text-align:left">Mức độ</th></tr></thead><tbody>${ex.qs.map(q => `<tr><td style="border:1px solid #d6dde8;padding:6px 8px;white-space:nowrap">${esc(q[0])}</td><td style="border:1px solid #d6dde8;padding:6px 8px">${esc(plainMath(q[1]))}</td><td style="border:1px solid #d6dde8;padding:6px 8px;white-space:nowrap">${esc(LV[q[2]] || q[2])}</td></tr>`).join("")}</tbody></table>` : "") + `</section>`; }
  doc.querySelector("main").insertAdjacentHTML("afterend", exHtml + relHtml + hubNav(d.lop));
  let html = "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
  // nếu lúc tải trang không đọc được Sheet thì GIỮ nội dung tĩnh, không thay bằng "Không tìm thấy"
  html = html.replace('if(!d){ $("#app").innerHTML=', 'if(!d){ if(document.querySelector("#app h1")) return; $("#app").innerHTML=');
  if (!html.includes('if(document.querySelector("#app h1")) return;')) throw new Error("guard patch failed");
  dom.window.close(); return html;
}

// ---- 2. trang luyện đề: bản sao trang chủ (giữ nguyên ứng dụng làm bài) với thẻ head riêng ----
function examPage(e) {
  const ten = titleCase(e.ten), url = `${SITE}/luyen-de/${e.slug}`;
  const title = cut(`${ten} – Đề online, chấm điểm ngay`, 95) + " | Toán Thầy Phùng";
  const desc = cut(`Làm bài online ${ten}: ${e.n} câu, ${e.tg} phút, nộp bài là có điểm và lời giải chi tiết từng câu. Miễn phí – Toán Thầy Phùng.`, 158);
  let h = indexHtml;
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
       .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}">`)
       .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(desc)}">`)
       .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(ten)} – Đề online">`)
       .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(desc)}">`);
  const extra = `<meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${SITE}/assets/thay-phung-2.jpg"><meta name="twitter:card" content="summary_large_image">` +
    ld({ "@context": "https://schema.org", "@graph": [crumbs([["Trang chủ", "/"], ...(e.lop ? [["Toán " + e.lop, hubUrl(e.lop)]] : []), [ten, "/luyen-de/" + e.slug]]),
      { "@type": "Quiz", "name": ten, "description": desc, "url": url, "inLanguage": "vi", "isAccessibleForFree": true, "educationalLevel": e.lop ? "Lớp " + e.lop : undefined,
        "timeRequired": `PT${e.tg}M`, "about": { "@type": "Thing", "name": "Toán học" }, "author": author, "publisher": publisher, "datePublished": e.date ? iso(e.date) : undefined } ] });
  h = h.replace("</head>", extra + "</head>");
  return h;
}

// ---- 3. trang lớp /toan-6/ … /toan-12/ (HTML tĩnh hoàn toàn) ----
const tplStyle = (tpl.match(/<style>[\s\S]*?<\/style>/) || [""])[0];
const tplHeader = (tpl.match(/<header class="site">[\s\S]*?<\/header>/) || [""])[0];
const tplFooter = (tpl.match(/<footer>[\s\S]*?<\/footer>/) || [""])[0];
const ORDER = ["Đề offline", "Tổng ôn", "Bài tập", "Lý thuyết"];
function hubPage(l) {
  const docs = DOCS.filter(d => d.lop === l).sort((a, b) => (b.date || 0) - (a.date || 0));
  const exs = EXOK.filter(e => e.lop === l).sort((a, b) => (b.date || 0) - (a.date || 0));
  const groups = {}; docs.forEach(d => { const k = ORDER.includes(d.loai) ? d.loai : (d.loai || "Tài liệu khác"); (groups[k] = groups[k] || []).push(d); });
  const keys = Object.keys(groups).sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99));
  const cap = l === "12" ? "ôn thi tốt nghiệp THPT" : l === "9" ? "ôn thi vào lớp 10" : "kiểm tra giữa kì, cuối kì";
  const title = `Đề thi, tài liệu Toán ${l} có lời giải chi tiết (${docs.length + exs.length} tài liệu) | Toán Thầy Phùng`;
  const desc = cut(`Kho ${docs.length} đề thi, đề kiểm tra, đề cương, chuyên đề Toán ${l}${exs.length ? ` và ${exs.length} đề online có chấm điểm` : ""}. Lời giải chi tiết từng bước, tải miễn phí Word + PDF, ${cap}.`, 158);
  const url = `${SITE}${hubUrl(l)}`;
  const item = (d) => `<li><a href="/tai-lieu/${d.slug}">${esc(titleCase(d.ten))}</a>${d.date ? ` <small>· ${vn(d.date)}</small>` : ""}${d.mota ? `<p>${esc(cut(d.mota, 170))}</p>` : ""}</li>`;
  const body = `${tplHeader}
<main class="wrap hub">
<div class="crumb"><a href="/">Trang chủ</a> › Toán ${l}</div>
<section class="hero" style="grid-template-columns:1fr"><div>
<h1>Đề thi, tài liệu Toán ${l} có lời giải chi tiết</h1>
<p class="lead">Tổng hợp ${docs.length} tài liệu (đề thi, đề kiểm tra, đề cương, chuyên đề, bài tập)${exs.length ? ` và ${exs.length} đề online` : ""} Toán ${l}, ${cap}. Mỗi đề được Th.S Nguyễn Văn Phùng giải chi tiết từng bước theo SGK Kết nối tri thức, kèm file dãn dòng để in ra luyện; tải miễn phí bản PDF.</p>
<div class="btns"><a class="btn btn-gold" href="/?lop=${l}#tai-lieu">Lọc tài liệu trên trang chủ</a><a class="btn btn-line" href="/?ld=${l}#luyen-de">Đề online lớp ${l}</a></div>
</div></section>
<article>
${exs.length ? `<h2 id="luyen-de-online">Đề online Toán ${l} – trắc nghiệm, chấm điểm ngay</h2><ul class="hub-list">${exs.map(e => `<li><a href="/luyen-de/${e.slug}">${esc(titleCase(e.ten))}</a> <small>· ${e.n} câu · ${e.tg} phút</small></li>`).join("")}</ul>` : ""}
${keys.map(k => `<h2>${esc(k)} Toán ${l} (${groups[k].length})</h2><ul class="hub-list">${groups[k].map(item).join("")}</ul>`).join("\n")}
<h2>Học Toán ${l} cùng Th.S Nguyễn Văn Phùng</h2>
<p>Lớp học online và offline, lộ trình chắc kiến thức cơ bản rồi mới nâng cao. Hotline/Zalo <a href="https://zalo.me/0365201693">0365.201.693</a> · <a href="/#dang-ky">Đăng ký học</a>.</p>
</article>
</main>
${hubNav(l)}
${tplFooter}`;
  const graph = { "@context": "https://schema.org", "@graph": [crumbs([["Trang chủ", "/"], ["Toán " + l, hubUrl(l)]]),
    { "@type": "CollectionPage", "name": `Đề thi, tài liệu Toán ${l}`, "description": desc, "url": url, "inLanguage": "vi", "isPartOf": { "@type": "WebSite", "name": "Toán Thầy Phùng", "url": SITE + "/" },
      "mainEntity": { "@type": "ItemList", "numberOfItems": docs.length + exs.length, "itemListElement": [...docs.slice(0, 50).map((d, i) => ({ "@type": "ListItem", "position": i + 1, "url": `${SITE}/tai-lieu/${d.slug}`, "name": d.ten }))] } }] };
  return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow">
<meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><meta property="og:site_name" content="Toán Thầy Phùng"><meta property="og:title" content="Đề thi, tài liệu Toán ${l} có lời giải chi tiết"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/assets/thay-phung-2.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet">
${tplStyle}
<style>.hub-list{list-style:none;padding:0;margin:0 0 26px}.hub-list li{padding:10px 0;border-bottom:1px dashed #e8e1cf}.hub-list a{color:#0b1f3a;font-weight:600;text-decoration:none}.hub-list a:hover{color:#a8841f}.hub-list small{color:#5d6678}.hub-list p{font-size:15px;color:#5d6678;margin-top:2px}.hub article h2{font-family:"Playfair Display",serif;color:#0b1f3a;margin:28px 0 8px}</style>
${ld(graph)}
</head><body>
${body}
<script src="/assets/khung.js?v=63" defer></script><script src="/assets/menu-lop.js?v=351" defer></script><script src="/assets/tuong-tac.js?v=63" defer></script><script src="/assets/xem-pdf.js?v=83" defer></script>
</body></html>`;
}

// ---- 4. trang chủ: bổ sung thẻ OG, dữ liệu có cấu trúc, liên kết tĩnh tới trang lớp ----
function homePage() {
  let h = indexHtml;
  const extra = `<meta property="og:url" content="${SITE}/"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><meta property="og:site_name" content="Toán Thầy Phùng"><meta property="og:image" content="${SITE}/assets/thay-phung-2.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="author" content="Th.S Nguyễn Văn Phùng">` +
    ld({"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":"https://toanthayphung.vn/#website","name":"Toán Thầy Phùng","alternateName":["Lớp Toán Thầy Phùng","toanthayphung.vn"],"url":"https://toanthayphung.vn/","inLanguage":"vi","publisher":{"@id":"https://toanthayphung.vn/#lop-toan"}},{"@type":"EducationalOrganization","@id":"https://toanthayphung.vn/#lop-toan","name":"Lớp Toán Thầy Phùng","alternateName":["Toán Thầy Phùng","toanthayphung.vn"],"url":"https://toanthayphung.vn/","logo":"https://toanthayphung.vn/assets/thay-phung-2.jpg","image":"https://toanthayphung.vn/assets/thay-phung-2.jpg","description":"Lớp Toán và kho tài liệu Toán lớp 6–12 của Th.S Nguyễn Văn Phùng tại Thanh Xuân, Hà Nội.","telephone":"+84365201693","address":{"@type":"PostalAddress","addressLocality":"Thanh Xuân","addressRegion":"Hà Nội","addressCountry":"VN"},"areaServed":"Việt Nam","founder":{"@id":"https://toanthayphung.vn/#thay-phung"},"sameAs":["https://www.facebook.com/GiaovientoantaiHaNoi","https://www.facebook.com/phungnguyenmaster/","https://zalo.me/0365201693"]},{"@type":"Person","@id":"https://toanthayphung.vn/#thay-phung","name":"Nguyễn Văn Phùng","honorificPrefix":"Th.S","alternateName":["Thầy Phùng","Thầy Phùng Toán","Th.S Nguyễn Văn Phùng"],"url":"https://toanthayphung.vn/gioi-thieu/","image":"https://toanthayphung.vn/assets/thay-phung-2.jpg","jobTitle":"Giáo viên Toán THCS và THPT","telephone":"+84365201693","alumniOf":{"@type":"CollegeOrUniversity","name":"Trường Đại học Sư phạm Hà Nội"},"knowsAbout":["Toán THCS","Toán THPT","Ôn thi vào lớp 10","Ôn thi tốt nghiệp THPT","Bồi dưỡng học sinh giỏi Toán"],"sameAs":["https://www.facebook.com/phungnguyenmaster/","https://www.facebook.com/GiaovientoantaiHaNoi"]}]});
  if (!/og:url/.test(h)) h = h.replace("</head>", extra + "</head>");
  if (!/seo-hubs/.test(h)) h = h.replace(/(<div class="visit" id="visit")/, `<nav class="seo-hubs" aria-label="Tài liệu theo lớp" style="text-align:center;margin:6px 0 14px;line-height:2">Đề thi, tài liệu theo lớp: ${LOPS.map(l => `<a href="${hubUrl(l)}" style="margin:0 8px">Toán ${l}</a>`).join("")}</nav>\n    $1`);
  return h;
}

// ---- 5. sitemap ----
function sitemap() {
  const u = (loc, mod, freq, pr) => `  <url><loc>${SITE}${loc}</loc><lastmod>${mod}</lastmod><changefreq>${freq}</changefreq><priority>${pr}</priority></url>`;
  const lines = [u("/", TODAY, "daily", "1.0"), ...LOPS.map(l => u(hubUrl(l), TODAY, "daily", "0.9")),
    ...DOCS.map(d => u("/tai-lieu/" + d.slug, iso(d.date), "monthly", "0.8")),
    ...EXOK.map(e => u("/luyen-de/" + e.slug, iso(e.date), "monthly", "0.7")),
    u("/bai-viet/", TODAY, "weekly", "0.8"), ...ARTS.map(a => u("/bai-viet/" + a.slug + "/", iso(a.date), "monthly", "0.7")),
    ...[...oldMap.matchAll(/<loc>https:\/\/toanthayphung\.vn(\/bai-viet\/[^<]+\/)<\/loc><lastmod>([^<]+)/g)].filter(m => !ARTS.some(a => "/bai-viet/" + a.slug + "/" === m[1])).map(m => u(m[1], m[2], "monthly", "0.7")),
    ...["gioi-thieu", "lien-he", "chinh-sach-bao-mat", "dieu-khoan-su-dung"].map(p => u(`/${p}/`, "2026-11-20", "yearly", "0.3"))];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(lines)].join("\n")}\n</urlset>\n`;
}

(async () => {
  const w = (p, s) => { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
  let ok = 0, fail = [];
  for (const d of DOCS) { if (staticSlugs.has(d.slug)) continue;
    try { w(`tai-lieu/${d.slug}.html`, await renderDoc(d)); ok++; } catch (e) { fail.push(d.slug + ": " + e.message); } }
  EXOK.forEach(e => w(`luyen-de/${e.slug}.html`, examPage(e)));
  LOPS.forEach(l => w(`toan-${l}/index.html`, hubPage(l)));
  w("index.html", homePage()); w("sitemap.xml", sitemap());
  w("_report.json", JSON.stringify({ docs: DOCS.length, rendered: ok, skippedStatic: [...staticSlugs], exams: EXOK.length, articles: ARTS.length, fail }, null, 1));
  console.log({ docs: DOCS.length, rendered: ok, exams: EXOK.length, articles: ARTS.length, fail: fail.length });
})();
