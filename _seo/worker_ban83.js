/* =====================================================================
   TOANTHAYPHUNG.VN – LỚP SEO CHẠY TRƯỚC WEB (Cloudflare Worker)
   Tác giả: soạn cho Th.S Nguyễn Văn Phùng – 23/11/2026
   ---------------------------------------------------------------------
   Web vẫn chạy nguyên trên Cloudflare Pages. Worker này chỉ "đón" vài loại
   đường dẫn để Google, Cốc Cốc, Bing, Zalo, Facebook đọc được ĐẦY ĐỦ nội dung
   ngay trong HTML (không phải chờ JavaScript), luôn khớp Google Sheet:
     /sitemap.xml            -> sitemap dựng mới từ Google Sheet (mọi tài liệu, đề online, bài viết)
     /tai-lieu/<slug>        -> tiêu đề, mô tả, canonical, ảnh chia sẻ, dữ liệu cấu trúc, nội dung dựng sẵn
     /luyen-de/<slug>        -> trang chủ bản mới nhất + tiêu đề/mô tả/canonical/dữ liệu cấu trúc của đề
     /bai-viet/<slug>/       -> bài viết từ tab "Bài viết" dựng sẵn toàn bộ nội dung
     /toan-6/ … /toan-12/    -> trang lớp luôn đủ tài liệu và đề online mới nhất
     /tro-choi               -> tiêu đề/mô tả riêng cho trò chơi Vạn Giới Toán Tiên
     www.toanthayphung.vn    -> chuyển hẳn (301) về toanthayphung.vn
     đường dẫn không tồn tại -> trả mã 404 thật (không để Google lập chỉ mục trang rỗng)
   Mọi đường dẫn khác: chuyển thẳng cho web, không đụng gì.
   Nếu Worker lỗi bất kỳ chỗ nào: tự trả về trang gốc của web (không bao giờ làm sập web).
   ===================================================================== */

const SITE = "https://toanthayphung.vn";
const HOST = "toanthayphung.vn";
const SHEET_ID = "1Q7EPeuyqbw7GeZ9M8q88-B_2MVRcw4pwR3m-_bnSGWI";
const PUB = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=";
const GID = { tl: "778906149", ld: "1306420250", bv: "209174331" };
const INDEXNOW_KEY = "68c8034af9368a5c5d37b1b3bed63c7a";
const AUTHOR = "Th.S Nguyễn Văn Phùng";
const IMG = SITE + "/assets/thay-phung-2.jpg";
const CACHE_SEC = 300;            // Google chỉ cập nhật bản công bố ~5 phút/lần
const INDEX_VER = "v4";   // bản 82: đổi số để xoá bộ nhớ đệm trang cũ
const MARK_AUTO = "TRANG CHI TIẾT TỰ ĐỘNG";

/* ------------------------------ tiện ích ------------------------------ */
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ESC[c]);
const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
const slugify = t => norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "tai-lieu";
const ldjson = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, "\\u003c") + "</script>";
const cut = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };

const DELIM = /[,\r\n]/g;
/* CSV nhanh: chỉ lấy các cột cần (bỏ qua nội dung câu hỏi dài để tiết kiệm CPU) */
function parseCSV(t, need) {
  const rows = []; let row = []; let i = 0, col = 0; const n = t.length;
  if (n === 0) return rows;
  while (i < n) {
    const keep = !need || need[col];
    let val = "";
    if (t.charCodeAt(i) === 34) {
      let j = i + 1;
      for (;;) {
        const k = t.indexOf('"', j);
        if (k < 0) { if (keep) val += t.slice(j); i = n; break; }
        if (keep) val += t.slice(j, k);
        if (t.charCodeAt(k + 1) === 34) { if (keep) val += '"'; j = k + 2; }
        else { i = k + 1; break; }
      }
    } else {
      DELIM.lastIndex = i;
      const mm = DELIM.exec(t); const k = mm ? mm.index : n;
      if (keep) val = t.slice(i, k);
      i = k;
    }
    row.push(keep ? val : "");
    const ch = t.charCodeAt(i);
    if (ch === 44) { i++; col++; if (i === n) row.push(""); }
    else { if (ch === 13 && t.charCodeAt(i + 1) === 10) i += 2; else i++; rows.push(row); row = []; col = 0; }
  }
  if (row.length) rows.push(row);
  return rows;
}

/* Ngày: dd/mm/yyyy, yyyy-mm-dd, hoặc số ngày kiểu Google Sheet (46346) -> "yyyy-mm-dd" */
function isoDate(s) {
  s = String(s || "").trim(); if (!s) return "";
  let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  if (/^\d{5}(\.\d+)?$/.test(s)) { const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(+s) * 864e5); return d.toISOString().slice(0, 10); }
  return "";
}
const vnDate = iso => iso ? iso.slice(8, 10) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4) : "";
const daysAgo = iso => iso ? (Date.now() - Date.parse(iso + "T00:00:00+07:00")) / 864e5 : 1e9;

/* Đổi tên IN HOA trong Sheet thành chữ thường đúng kiểu tiếng Việt cho thẻ <title> */
const KEEP_UP = new Set(["hk1", "hk2", "hki", "hkii", "ghk1", "ghk2", "ghki", "ghkii", "hsg", "thcs", "thpt", "tn", "gd&đt", "gd", "đt", "kntt", "tp", "hcm", "dh&đb", "vdc", "đgnl", "hsa", "tsa", "spt", "vact", "ptnk", "khtn", "đhsp", "đhqg", "ubnd", "pgd", "sgk", "clc", "kscl", "ctst", "cđ", "vmo", "imo", "tst", "abcd", "th", "mn", "ptdtnt", "ptdtbt", "tt", "lhp", "hn", "gdtx", "gdnn"]);
const NAME_START = new Set(["thcs", "thpt", "th", "trường", "chuyên", "tỉnh", "olympic", "trại", "huyện", "quận", "phường", "xã", "thị", "sở"]);
const NAME_STOP = new Set(["năm", "lần", "mã", "đề", "môn", "toán", "vòng", "đợt", "ngày", "tháng", "học", "kì", "kỳ", "giữa", "cuối", "và", "lớp", "cấp", "chọn", "khối", "có", "theo", "kèm", "gồm", "các", "số"]);
function capWord(w) { return w ? w.charAt(0).toUpperCase() + w.slice(1) : w; }
function viCase(up) {
  const s = String(up || "").trim();
  if (!s) return s;
  const letters = s.replace(/[^A-Za-zÀ-ỹĐđ]/g, "");
  const upper = letters.replace(/[^A-ZÀ-ÝĂÂĐÊÔƠƯẠ-Ỹ]/g, "");
  if (!letters || upper.length / letters.length < 0.7) return s;              // đã viết thường đúng -> giữ nguyên
  const toks = s.split(/(\s+|[–—:,;()\/\-])/);
  let inParen = 0, nameRun = false, first = true, afterColon = false;
  const out = [];
  for (const t of toks) {
    if (!t) continue;
    if (/^\s+$/.test(t)) { out.push(t); continue; }
    if (t === "(") { inParen++; out.push(t); continue; }
    if (t === ")") { inParen = Math.max(0, inParen - 1); nameRun = false; out.push(t); continue; }
    if (/^[–—:,;\/\-]$/.test(t)) { if (t !== "-") nameRun = false; if (t === ":") afterColon = true; out.push(t); continue; }
    const low = t.toLowerCase();
    const isUp = t === t.toUpperCase();
    let w;
    if (!isUp) w = t;                                                         // từ viết hoa-thường sẵn (vd "Lương") -> giữ
    else if (KEEP_UP.has(low) || /\d/.test(t) || /^[IVX]+$/.test(t) || /[.&]/.test(t) || /^[A-ZĐ]$/.test(t)) w = t;   // viết tắt, mã đề, số La Mã
    else {
      w = low;
      if (first || afterColon || inParen) w = capWord(w);
      else if (nameRun && !NAME_STOP.has(low)) w = capWord(w);
    }
    if (NAME_START.has(low)) nameRun = true;
    else if (NAME_STOP.has(low) || /^\d{4}/.test(t)) nameRun = false;
    first = false; afterColon = false;
    out.push(w);
  }
  return out.join("").replace(/(^|[\s(–—-])(sở) (GD&ĐT|GD)/g, "$1Sở $3").replace(/(^|[\s(–—-])toán(?=\s+\d)/g, "$1Toán").replace(/môn toán/g, "môn Toán");
}
function niceTitle(ten) {
  let t = viCase(ten);
  const m = t.match(/^giải chi tiết (đề.*)$/i);
  if (m) t = capWord(m[1]) + " – có lời giải chi tiết";
  return t;
}

/* ------------------------------ dữ liệu ------------------------------ */
function doiLoai(x) { const k = norm(x); return (k === "de thi" || k === "de kiem tra" || k === "de on tap" || k === "de offline") ? "Đề offline" : x; }
function buildDocs(rows) {
  const st = rows.length && norm(rows[0][0]).includes("ten") ? 1 : 0, out = [];
  rows.slice(st).forEach((r, i) => {
    const c = r.map(x => String(x ?? "").trim());
    const [ten, lop, cd, loai0, link, ngay, mota] = c;
    if (!ten) return;
    out.push({ i, ten, lop: String(lop || "").replace(/[^0-9]/g, ""), cd: cd || "", loai: doiLoai(loai0 || ""), loai0: loai0 || "", link: link || "", d: isoDate(ngay), mota: mota || "" });
  });
  const used = {};
  out.forEach(d => { const b = slugify(d.ten); let k = b, j = 2; while (used[k]) k = b + "-" + (j++); used[k] = 1; d.slug = k; });
  return out;
}
function normPart(p) {
  if (p.length > 30) return "";
  p = norm(p).replace(/phan|\s|\./g, "");
  if (["i", "1", "tn", "tracnghiem", "abcd"].includes(p)) return "I";
  if (["ii", "2", "ds", "dungsai", "dsds"].includes(p)) return "II";
  if (["iii", "3", "tln", "traloingan", "dien"].includes(p)) return "III";
  return "";
}
function buildExams(rows, preCounted) {
  const st = rows.length && norm(rows[0][0]).includes("ma de") ? 1 : 0;
  const map = new Map(), list = [];
  const g = (r, k) => (r[k] || "").trim();
  for (let i = st; i < rows.length; i++) {
    const r = rows[i]; const ma = g(r, 0); if (!ma) continue;
    let e = map.get(ma);
    if (!e) { e = { ma, ten: "", lop: "", ct: "", tg: 0, d: "", note: "", n: 0, i }; map.set(ma, e); list.push(e); }
    if (!e.ten) e.ten = g(r, 1);
    if (!e.lop) e.lop = g(r, 2).replace(/[^0-9]/g, "");
    if (!e.ct) e.ct = g(r, 3);
    if (!e.tg) e.tg = parseFloat(g(r, 4).replace(",", ".")) || 0;
    if (!e.d) e.d = isoDate(g(r, 6));
    if (!e.note) e.note = g(r, 22);
    if (preCounted) e.n += r.cnt || 0;
    else { const p7 = r[7]; if (p7 && normPart(p7)) e.n++; }
  }
  const out = list.filter(e => e.n);
  out.forEach(e => { e.ten = e.ten || ("Đề " + e.ma); e.tg = e.tg || 90; e.slug = slugify(e.ten); });
  const used = {}; out.forEach(e => { let k = e.slug, j = 2; while (used[k]) k = e.slug + "-" + (j++); used[k] = 1; e.slug = k; });
  const tuLuan = e => / tu luan | phan iv | gom 4 phan | tren giay | bai tu luan /.test(" " + norm((e.note || "") + " " + (e.ten || "") + " " + (e.ct || "")).replace(/[^a-z0-9]+/g, " ") + " ");
  return out.filter(e => !tuLuan(e)).map(({ ma, ten, lop, tg, d, n, slug }) => ({ ma, ten, lop, tg, d, n, slug }));
}
const PART_CACHE = {};
function buildPosts(rows) {
  const out = [];
  rows.forEach((r, i) => {
    if (i === 0 && /slug/i.test(r[0] || "")) return;
    const c = r.map(x => String(x ?? "").trim());
    if (!c[0] || !c[1] || /^kh[oô]ng$/i.test(c[13] || "")) return;
    out.push({ slug: c[0].replace(/^\/+|\/+$/g, ""), ten: c[1], mota: c[2], kw: c[3], lop: (c[4] || "").replace(/[^0-9]/g, ""), cm: c[5] || "Bài viết", d: isoDate(c[6]), ngay: c[6], phut: c[7] || "", lead: c[8], html: c[9], faq: c[10], tl: c[11], anh: c[12] });
  });
  out.sort((a, b) => (b.d || "").localeCompare(a.d || ""));
  return out;
}

async function sheetText(gid) {
  const r = await fetch(PUB + gid + "&single=true&output=csv", { cf: { cacheTtl: CACHE_SEC, cacheEverything: true } });
  if (!r.ok) throw new Error("sheet " + gid + " " + r.status);
  const t = await r.text();
  if (/^\s*</.test(t)) throw new Error("sheet " + gid + " chưa công bố");
  return t;
}
async function gviz(gid, q) {   // Google tự lọc/gộp cột -> Worker chỉ nhận vài chục KB
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${gid}&tq=${encodeURIComponent(q)}`, { cf: { cacheTtl: CACHE_SEC, cacheEverything: true } });
  const t = await r.text();
  if (!r.ok || /^\s*</.test(t)) throw new Error("gviz " + r.status);
  return parseCSV(t);
}
async function examsFast() {
  const [meta, cnt] = await Promise.all([gviz(GID.ld, "select A,B,C,D,E,G,W where A is not null and B is not null"), gviz(GID.ld, "select A,H,count(A) where A is not null and H is not null group by A,H")]);
  const n = new Map();
  cnt.slice(1).forEach(r => { if (normPart(r[1] || "")) n.set(r[0], (n.get(r[0]) || 0) + (parseInt(r[2], 10) || 0)); });
  // dựng lại dạng hàng như tab gốc để dùng chung buildExams (cột 7 = Phần giả lập theo số câu)
  const rows = [["Mã đề"]];
  meta.slice(1).forEach(r => { const row = [r[0], r[1], r[2], r[3], r[4], "", r[5], "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", r[6]]; row.cnt = n.get(r[0]) || 0; rows.push(row); });
  const out = buildExams(rows, true);
  out.forEach(e => { if (!e.lop) e.lop = lopTuTen(e.ten); });   // Google bỏ trống ô "Lớp" khác kiểu dữ liệu -> đoán theo tên đề
  return out;
}
function lopTuTen(t) {
  const k = norm(t);
  let m = k.match(/(?:toan|lop)\s*(6|7|8|9|10|11|12)\b/); if (m) return m[1];
  if (/tn thpt|tot nghiep|thpt quoc gia|tnthpt/.test(k)) return "12";
  if (/vao (lop )?10|tuyen sinh 10/.test(k)) return "9";
  return "";
}
const PARTS = {
  docs: async () => buildDocs(parseCSV(await sheetText(GID.tl))),
  exams: async () => { try { const e = await examsFast(); if (e.length) return e; } catch (err) { console.warn("gviz", err); }
    const need = []; [0, 1, 2, 3, 4, 6, 7, 22].forEach(k => need[k] = true); return buildExams(parseCSV(await sheetText(GID.ld), need)); },
  posts: async () => buildPosts(parseCSV(await sheetText(GID.bv)))
};
/* Mỗi phần dữ liệu lưu đệm riêng 5 phút: trang tài liệu chỉ đọc phần "docs", trang đề chỉ đọc "exams"… để mỗi lượt tốn rất ít CPU */
async function getPart(ctx, name, fresh) {
  const key = new Request(SITE + "/__seo_" + name + "_" + INDEX_VER);
  const hit = fresh ? null : await caches.default.match(key);   // fresh = bỏ qua bản lưu đệm, đọc lại Google Sheet ngay
  if (hit) return hit.json();
  const val = await PARTS[name]();
  ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(val), { headers: { "content-type": "application/json", "cache-control": "public, max-age=" + CACHE_SEC } })));
  return val;
}
async function getIndex(ctx, names = ["docs", "exams", "posts"]) {
  const vals = await Promise.all(names.map(n => getPart(ctx, n)));
  const idx = { docs: [], exams: [], posts: [] }; names.forEach((n, k) => idx[n] = vals[k]); return idx;
}

/* ------------------------------ phần <head> ------------------------------ */
function stripHead(html, opts = {}) {
  const i = html.indexOf("</head>"); if (i < 0) return html;
  let h = html.slice(0, i);
  h = h.replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+name="(description|keywords|robots|twitter:[a-z]+)"[^>]*>/gi, "")
    .replace(/<meta\s+property="(og:(title|description|url|type|image|image:width|image:height|image:alt)|article:[a-z_]+)"[^>]*>/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>/gi, "");
  if (opts.dropLd) h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, "");
  return h + html.slice(i);
}
function headTags(o) {
  const t = [
    `<title>${esc(o.title)}</title>`,
    `<meta name="description" content="${esc(o.desc)}">`,
    o.kw ? `<meta name="keywords" content="${esc(o.kw)}">` : "",
    `<meta name="robots" content="${o.noindex ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1"}">`,
    o.canonical ? `<link rel="canonical" href="${esc(o.canonical)}">` : "",
    `<meta property="og:type" content="${o.ogType || "article"}">`,
    `<meta property="og:title" content="${esc(o.ogTitle || o.title)}">`,
    `<meta property="og:description" content="${esc(o.desc)}">`,
    o.canonical ? `<meta property="og:url" content="${esc(o.canonical)}">` : "",
    `<meta property="og:image" content="${esc(o.image || IMG)}">`,
    `<meta property="og:image:alt" content="${esc(o.ogTitle || o.title)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    o.date ? `<meta property="article:published_time" content="${o.date}">` : "",
    ...(o.ld || []).map(ldjson)
  ];
  return t.filter(Boolean).join("\n");
}
function putHead(html, o, opts) {
  html = stripHead(html, opts);
  const i = html.indexOf("</head>");
  return i < 0 ? html : html.slice(0, i) + headTags(o) + "\n" + html.slice(i);
}
function oldTitle(html) { const m = html.match(/<title>([\s\S]*?)<\/title>/i); return m ? m[1].trim() : ""; }
function oldMeta(html, name) { const m = html.match(new RegExp('<meta\\s+(?:name|property)="' + name + '"\\s+content="([^"]*)"', "i")); return m ? m[1] : ""; }
const unesc = s => String(s || "").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const ORG = { "@type": "Organization", "name": "Toán Thầy Phùng", "url": SITE + "/", "logo": IMG };
const PERSON = { "@type": "Person", "name": AUTHOR, "url": SITE + "/gioi-thieu/", "telephone": "+84365201693" };
const crumbs = list => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": list.map((x, k) => ({ "@type": "ListItem", "position": k + 1, "name": x[0], "item": x[1] })) });

/* ------------------------------ trang TÀI LIỆU ------------------------------ */
function noiDung(d) {   // giống hệt hàm noiDung trong trang khung /tai-lieu/chi-tiet (để nội dung dựng sẵn khớp nội dung JavaScript dựng lại)
  const L = d.lop ? ("lớp " + d.lop) : "", t = d.ten, n = +d.lop || 0, loai = norm(d.loai), ten = norm(t);
  const de = /de thi|de kiem tra|de on tap/.test(loai) || /^de |de thi|de kiem tra|khao sat/.test(ten);
  const decuong = /de cuong|tong on/.test(ten + " " + loai);
  let gom = [], cautruc = "", cach = [], faq = [], mo = "";
  if (de) {
    mo = `<p><strong>${esc(t)}</strong> giúp các em ${esc(L)} luyện tập sát với đề thi thật và làm quen với áp lực phòng thi. Thầy Phùng giải chi tiết từng câu theo các bước dễ hiểu, phù hợp cả với các em học chưa chắc.</p>`;
    gom = ["Đề thi đầy đủ, trình bày rõ ràng, dễ in.", "<strong>File đáp án – lời giải chi tiết</strong> từng câu, chia thành từng bước.", "<strong>File dãn dòng</strong> để các em in ra làm bài trực tiếp cho thoải mái."];
    if (n === 12) cautruc = `<ul><li><strong>Phần I</strong> – 12 câu trắc nghiệm nhiều phương án lựa chọn (0,25 điểm/câu).</li><li><strong>Phần II</strong> – 4 câu trắc nghiệm đúng – sai, mỗi câu 4 ý a), b), c), d).</li><li><strong>Phần III</strong> – 6 câu trả lời ngắn (0,5 điểm/câu).</li><li>Thời gian làm bài 90 phút, đúng cấu trúc đề thi tốt nghiệp THPT môn Toán từ năm 2025.</li></ul>`;
    else if (n === 9) cautruc = `<ul><li>Bám sát cấu trúc đề thi tuyển sinh vào lớp 10 môn Toán.</li><li>Gồm các mảng: rút gọn biểu thức, phương trình – hệ phương trình, bài toán thực tế, hàm số và đồ thị, hình học phẳng.</li><li>Có câu phân loại để các em hướng tới điểm 9–10.</li></ul>`;
    else if (n >= 10) cautruc = `<ul><li>Trắc nghiệm nhiều phương án, trắc nghiệm đúng – sai và trả lời ngắn theo định hướng mới.</li><li>Nội dung bám sát chương trình SGK Kết nối tri thức ${esc(L)}.</li></ul>`;
    else cautruc = `<ul><li>Gồm phần trắc nghiệm và tự luận, bám sát chương trình SGK Kết nối tri thức ${esc(L)}.</li><li>Câu hỏi sắp xếp từ dễ đến khó, có câu vận dụng để phân loại.</li></ul>`;
    cach = [n === 12 ? "In file dãn dòng, làm đủ 90 phút trước khi xem đáp án." : "In file dãn dòng, bấm giờ làm bài như thi thật.", "Tự chấm điểm, đánh dấu các câu làm sai hoặc chưa chắc.", "Đọc lời giải từng bước các câu sai rồi tự làm lại không nhìn đáp án."];
    faq = [["Đề có lời giải chi tiết không?", "Có. Thầy Phùng giải chi tiết từng câu theo từng bước, kèm file đề riêng và file dãn dòng để in ra làm bài."], ["Tải đề ở đâu?", "Các em đọc ngay trong khung đọc PDF trên trang này (Đề bài · Đề + Đáp án · Dãn dòng) hoặc bấm “Tải xuống PDF” để tải về máy, hoàn toàn miễn phí."], ["Nên làm đề thế nào cho hiệu quả?", "In file dãn dòng, bấm giờ như thi thật, làm xong mới mở file đáp án để chấm và xem lời giải những câu sai."]];
  } else if (decuong) {
    mo = `<p><strong>${esc(t)}</strong> tổng hợp các dạng bài trọng tâm giúp các em ${esc(L)} hệ thống lại kiến thức trước kì kiểm tra. Mỗi bài đều có lời giải chi tiết từng bước của thầy Phùng.</p>`;
    gom = ["Hệ thống câu hỏi, bài tập ôn tập theo từng chủ đề.", "<strong>Lời giải chi tiết</strong> từng câu, trình bày từng bước dễ theo dõi.", "<strong>File dãn dòng</strong> để các em in ra làm trực tiếp."];
    cautruc = `<ul><li>Bám sát nội dung chương trình SGK Kết nối tri thức ${esc(L)}.</li><li>Bài tập sắp xếp từ nhận biết, thông hiểu đến vận dụng.</li></ul>`;
    cach = ["Ôn lại lý thuyết từng chủ đề trước khi làm bài.", "Làm hết phần bài tập trên file dãn dòng rồi mới đối chiếu lời giải.", "Ghi lại các dạng còn sai để ôn lại trước ngày kiểm tra."];
    faq = [["Tài liệu có lời giải không?", "Có. Mọi câu đều có lời giải chi tiết từng bước."], ["Tải tài liệu ở đâu?", "Các em đọc ngay trong khung đọc PDF trên trang này hoặc bấm “Tải xuống PDF” để tải về máy, hoàn toàn miễn phí."], ["Ôn thế nào cho hiệu quả?", "Tự làm trước, sau đó mới xem lời giải; đánh dấu những câu sai để làm lại."]];
  } else if (/ly thuyet/.test(loai)) {
    mo = `<p><strong>${esc(t)}</strong> tóm tắt lý thuyết trọng tâm và phương pháp giải các dạng toán ${esc(L)}, kèm ví dụ minh họa có lời giải chi tiết.</p>`;
    gom = ["Tóm tắt lý thuyết ngắn gọn, dễ nhớ.", "Phân dạng bài tập kèm phương pháp giải.", "Ví dụ minh họa có lời giải chi tiết từng bước."];
    cautruc = `<ul><li>Bám sát chương trình SGK Kết nối tri thức ${esc(L)}.</li><li>Đi từ kiến thức cơ bản đến các dạng nâng cao.</li></ul>`;
    cach = ["Đọc kỹ phần lý thuyết và ví dụ mẫu.", "Tự làm lại ví dụ không nhìn lời giải.", "Làm thêm bài tập cùng dạng để ghi nhớ phương pháp."];
    faq = [["Tài liệu dành cho ai?", `Dành cho học sinh ${L || "các lớp"} muốn nắm chắc kiến thức nền tảng và phương pháp giải.`], ["Tải tài liệu ở đâu?", "Các em đọc ngay trong khung đọc PDF trên trang này hoặc bấm “Tải xuống PDF” để tải về máy, hoàn toàn miễn phí."]];
  } else {
    mo = `<p><strong>${esc(t)}</strong> là bộ bài tập được thầy Phùng chọn lọc, phân dạng rõ ràng giúp các em ${esc(L)} luyện từ cơ bản đến vận dụng cao. Mỗi bài đều có lời giải chi tiết từng bước.</p>`;
    gom = ["Bài tập phân dạng theo mức độ từ dễ đến khó.", "<strong>Lời giải chi tiết</strong> từng bài, có hình vẽ minh họa khi cần.", "Phương pháp giải ngắn gọn cho từng dạng."];
    cautruc = `<ul><li>Bám sát chương trình SGK Kết nối tri thức ${esc(L)}.</li><li>Có các bài vận dụng, vận dụng cao để các em hướng tới điểm cao.</li></ul>`;
    cach = ["Làm theo thứ tự từ dạng cơ bản đến nâng cao.", "Tự giải trước, bí mới xem gợi ý và lời giải.", "Ghi lại phương pháp của từng dạng vào sổ tay."];
    faq = [["Bài tập có lời giải chi tiết không?", "Có. Mỗi bài đều có lời giải từng bước để các em tự học."], ["Tải tài liệu ở đâu?", "Các em đọc ngay trong khung đọc PDF trên trang này hoặc bấm “Tải xuống PDF” để tải về máy, hoàn toàn miễn phí."], ["Học thế nào cho hiệu quả?", "Tự làm trước rồi mới đối chiếu lời giải, đánh dấu bài sai để làm lại sau vài ngày."]];
  }
  return { mo, gom, cautruc, cach, faq };
}
function driveView(url) {
  url = String(url || "").trim(); if (!url) return "";
  if (/\/folders\//.test(url)) return url;
  const m = url.match(/\/d\/([\w-]{10,})/) || url.match(/[?&]id=([\w-]{10,})/);
  if (m && /google\.com/.test(url)) {
    if (/docs\.google\.com\/(document|spreadsheets|presentation)/.test(url)) { const kind = url.match(/docs\.google\.com\/(\w+)/)[1]; return `https://docs.google.com/${kind}/d/${m[1]}/view`; }
    return `https://drive.google.com/file/d/${m[1]}/view`;
  }
  return url;
}
const isCaps = t => t === t.toUpperCase() && /[A-ZĐ]/.test(t);
function docDesc(d) { return d.mota || `${niceTitle(d.ten)} – tài liệu Toán ${d.lop ? "lớp " + d.lop : ""} có lời giải chi tiết của ${AUTHOR}, tải miễn phí bản Word và PDF.`; }
function docBody(d, all, ndHtml) {
  const v = driveView(d.link);
  const xem = v ? `<a class="btn btn-gold" href="${esc(v)}" target="_blank" rel="noopener">📄 Xem tài liệu</a>` : `<a class="btn btn-gold" href="https://zalo.me/0365201693" target="_blank" rel="noopener">📄 Nhắn Zalo xin tài liệu</a>`;
  const isNew = daysAgo(d.d) <= 14, lopTxt = d.lop ? "Lớp " + d.lop : "Tài liệu", nd = noiDung(d), desc = d.mota || `${d.ten} – tài liệu Toán ${lopTxt.toLowerCase()} có lời giải chi tiết của Th.S Nguyễn Văn Phùng.`;
  const rel = all.filter(x => x !== d).map(x => ({ x, s: (x.lop === d.lop ? 2 : 0) + (x.loai === d.loai ? 1 : 0) })).sort((a, b) => b.s - a.s || (b.x.d || "").localeCompare(a.x.d || "")).slice(0, 6).map(o => o.x);
  const hub = d.lop ? `/toan-${d.lop}/` : "/#tai-lieu";
  return `
  <div class="crumb"><a href="/">Trang chủ</a> › <a href="${hub}">Tài liệu ${esc(lopTxt.toLowerCase())}</a> › ${esc(d.ten)}</div>
  <section class="hero">
    <div>
      <div class="tags">${isNew ? '<span class="tag new">MỚI</span>' : ""}${d.lop ? `<span class="tag">Lớp ${esc(d.lop)}</span>` : ""}${d.loai ? `<span class="tag">${esc(d.loai)}</span>` : ""}${d.cd ? `<span class="tag">${esc(d.cd)}</span>` : ""}</div>
      <h1 class="${isCaps(d.ten) ? "caps" : ""}">${esc(d.ten)}</h1>
      <p class="lead">${esc(desc)}</p>
      <div class="btns">${xem}<a class="btn btn-line" href="/#dang-ky">Đăng ký học</a><a class="btn btn-line" href="https://zalo.me/0365201693" target="_blank" rel="noopener">Zalo 0365.201.693</a></div>
    </div>
    <figure><div class="cover"><span class="pill">${esc([d.lop ? "Lớp " + d.lop : "", d.loai].filter(Boolean).join(" · ") || "Tài liệu Toán")}</span><div class="ct">${esc(d.ten)}</div><div class="ph"><img src="/assets/thay-phung-2.jpg" alt="${esc(AUTHOR)}"></div><div class="bot"><span>Th.S Nguyễn Văn Phùng · 0365.201.693</span><span>toanthayphung.vn</span></div></div>
      <figcaption>${d.d ? "Đăng ngày " + vnDate(d.d) + " · " : ""}${esc([lopTxt, d.loai].filter(Boolean).join(" · "))}</figcaption></figure>
  </section>
  ${ndHtml || ""}
  <article>
    ${nd.mo}
    <h2>Tài liệu gồm những gì?</h2><ul>${nd.gom.map(x => `<li>${x}</li>`).join("")}</ul>
    <h2>${/de thi|de kiem tra|de on tap/.test(norm(d.loai + " " + d.ten)) ? "Cấu trúc đề thi" : "Nội dung trọng tâm"}</h2><div class="formula">${nd.cautruc}</div>
    <h2>Cách sử dụng hiệu quả</h2><ol>${nd.cach.map(x => `<li>${x}</li>`).join("")}</ol>
    <h2>Câu hỏi thường gặp</h2>${nd.faq.map((f, i) => `<details ${i ? "" : "open"}><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")}
    <div class="cta"><h2 class="serif">Học cùng Th.S Nguyễn Văn Phùng</h2><p>Lớp online và offline · Hotline/Zalo <strong>0365.201.693</strong></p>
      <p style="margin-top:14px">${xem} <a class="btn btn-line" href="/#dang-ky">Đăng ký học</a></p></div>
    ${rel.length ? `<h2>Tài liệu liên quan</h2><div class="related">${rel.map(x => `<a href="/tai-lieu/${esc(x.slug)}">${esc(x.ten)}<small>${esc([x.lop ? "Lớp " + x.lop : "", x.loai].filter(Boolean).join(" · "))}</small></a>`).join("")}</div>` : ""}
  </article>`;
}
function moreSection(d, all) {
  if (!d.lop) return "";
  const list = all.filter(x => x.lop === d.lop && x !== d).sort((a, b) => (b.d || "").localeCompare(a.d || "")).slice(0, 12);
  if (!list.length) return "";
  return `<section class="seo-more" style="max-width:1040px;margin:30px auto 0;padding:0 20px"><h2 style="font-family:'Playfair Display',serif;color:#0b1f3a;font-size:22px;margin-bottom:10px">Tài liệu Toán ${esc(d.lop)} mới cập nhật</h2><ul style="padding-left:20px;line-height:1.9">${list.map(x => `<li><a href="/tai-lieu/${esc(x.slug)}" style="color:#0b1f3a">${esc(niceTitle(x.ten).replace(/ – có lời giải chi tiết$/, ""))}</a></li>`).join("")}</ul><p style="margin-top:8px"><a href="/toan-${esc(d.lop)}/" style="color:#0b1f3a;font-weight:700">Xem tất cả đề thi, tài liệu Toán ${esc(d.lop)} →</a></p></section>`;
}
function renderDoc(base, d, all, ndHtml) {
  const url = SITE + "/tai-lieu/" + d.slug;
  const prev = oldMeta(base, "og:url") === url || (base.includes(`rel="canonical" href="${url}"`));
  const title = prev && oldTitle(base) && !/^Tài liệu Toán \|/.test(oldTitle(base)) ? unesc(oldTitle(base)) : niceTitle(d.ten) + " | Toán Thầy Phùng";
  const desc = cut(prev && oldMeta(base, "description") ? unesc(oldMeta(base, "description")) : docDesc(d), 160);
  const nd = noiDung(d);
  const ld = [
    crumbs([["Trang chủ", SITE + "/"], [d.lop ? "Toán " + d.lop : "Tài liệu", d.lop ? SITE + "/toan-" + d.lop + "/" : SITE + "/#tai-lieu"], [niceTitle(d.ten), url]]),
    { "@context": "https://schema.org", "@type": "LearningResource", "name": niceTitle(d.ten), "headline": niceTitle(d.ten), "description": desc, "url": url, "image": IMG, "inLanguage": "vi", "isAccessibleForFree": true,
      "learningResourceType": d.loai || "Tài liệu", "educationalLevel": d.lop ? "Lớp " + d.lop : "THCS – THPT", "about": d.cd || "Toán học", "datePublished": d.d || undefined, "dateModified": d.d || undefined, "author": PERSON, "publisher": ORG },
    { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": nd.faq.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } })) }
  ];
  let html = putHead(base, { title, desc, canonical: url, ogTitle: niceTitle(d.ten), date: d.d, ld }, { dropLd: true });
  // nội dung dựng sẵn
  html = html.replace(/<main class="wrap" id="app">[\s\S]*?<\/main>/, `<main class="wrap" id="app">${docBody(d, all, ndHtml)}</main>`);
  html = html.replace(/<section class="seo-more"[\s\S]*?<\/section>/g, "");
  html = html.replace(/<\/main>/, "</main>" + moreSection(d, all));
  return html;
}

/* Đoạn trích nội dung tài liệu (đề bài + lời giải) – bản 82, 25/11/2026; bản 83: thêm nguồn Drive.
   1) File /nd/<slug>.html trong web (Cloudflare Pages), ghép vào trang để Google đọc được nội dung thật (≥ 800 chữ).
   2) Bản 83: tài liệu mới đăng chưa có file đó thì Worker tìm file "NOI-DUNG-WEB.html" trong thư mục Drive của tài liệu
      (các skill soạn tài liệu tải file này lên cùng file PDF) → bài mới có ngay phần nội dung, không phải đưa lại web. */
const ND_CSS = '<style>.nd{max-width:980px;margin:26px auto 10px;padding:22px 26px;background:#fff;border:1px solid #e8dcb8;border-radius:14px;line-height:1.75;color:#1f2937;box-shadow:0 8px 22px rgba(11,31,58,.06)}.nd h2{font-family:"Playfair Display",serif;color:#0b1f3a;font-size:24px;margin:0 0 12px}.nd h3{color:#0b1f3a;font-size:18px;margin:22px 0 6px;padding-left:10px;border-left:4px solid #d4af37}.nd h4{color:#0b1f3a;font-size:16.5px;margin:16px 0 4px}.nd p{margin:6px 0}.nd .nd-src{background:#fbf6e6;border-left:4px solid #d4af37;padding:10px 14px;border-radius:8px;font-size:15px}.nd .nd-opt{font-weight:600;color:#0b1f3a}.nd .nd-q{color:#0b1f3a}.nd .nd-opts{list-style:none;margin:4px 0 8px;padding:0 0 0 14px;display:flex;flex-wrap:wrap;gap:2px 26px}.nd .nd-opts li{min-width:40%}.nd .nd-b{color:#1d4ed8}.nd .nd-kl{color:#b91c1c}.nd .nd-lg{margin-top:10px;color:#0b1f3a}.nd .nd-note{color:#5b6886;font-size:14.5px}.nd .katex-display{overflow-x:auto;overflow-y:hidden;padding:2px 0}@media(max-width:640px){.nd{padding:16px 14px}.nd h2{font-size:21px}.nd .nd-opts li{min-width:100%}}</style>';
const ND_OK = t => /^<section class="nd"/.test(String(t || "").trim());
const ND_CSSFIX = t => /<style>/.test(t.slice(0, 600)) ? t : t.replace('<section class="nd" id="noi-dung">', '<section class="nd" id="noi-dung">' + ND_CSS);
async function ndFromDrive(d) {
  const ref = d && driveRef(d.link);
  if (!ref || !ref.folder) return "";
  const key = new Request(SITE + "/__nd_drive_1/" + encodeURIComponent(d.slug));
  const hit = await caches.default.match(key);
  if (hit) return hit.text();
  let out = "";
  try {
    const ents = await driveEntries(ref.folder);
    const f = ents.find(e => !e.folder && /noi[ _-]?dung[ _-]?web.*\.html?$/.test(norm(e.name)));
    if (f) {
      const r = await fetch("https://drive.usercontent.google.com/download?id=" + f.id + "&export=download", { redirect: "follow" });
      const t = r.ok ? (await r.text()).trim() : "";
      if (ND_OK(t) && t.length < 400000) out = ND_CSSFIX(t.replace(/<script(?![^>]*katex)[\s\S]*?<\/script>/gi, m => /renderMathInElement/.test(m) ? m : ""));
    }
  } catch (e) { out = ""; }
  await caches.default.put(key, new Response(out, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=" + (out ? 3600 : 300) } }));
  return out;
}
async function ndFor(slug, d) {
  try {
    const r = await fetch(SITE + "/nd/" + encodeURIComponent(slug), { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (r.ok) { const t = await r.text(); if (ND_OK(t)) return t; }
  } catch (e) { }
  try { return await ndFromDrive(d); } catch (e) { return ""; }
}

/* ------------------------------ trang LUYỆN ĐỀ ONLINE ------------------------------ */
function renderExam(home, e) {
  const url = SITE + "/luyen-de/" + e.slug;
  const name = viCase(e.ten);
  const title = `${name} – Đề online, chấm điểm ngay | Toán Thầy Phùng`;
  const desc = cut(`Làm bài online ${name}: ${e.n} câu, ${e.tg} phút, nộp bài là có điểm và lời giải chi tiết từng câu. Miễn phí – ${AUTHOR}.`, 160);
  const ld = [
    crumbs([["Trang chủ", SITE + "/"], [e.lop ? "Toán " + e.lop : "Đề online", e.lop ? SITE + "/toan-" + e.lop + "/" : SITE + "/#luyen-de"], [name, url]]),
    { "@context": "https://schema.org", "@type": "Quiz", "name": name, "description": desc, "url": url, "inLanguage": "vi", "isAccessibleForFree": true, "educationalLevel": e.lop ? "Lớp " + e.lop : undefined,
      "learningResourceType": "Đề kiểm tra trực tuyến", "timeRequired": "PT" + Math.round(e.tg) + "M", "about": { "@type": "Thing", "name": "Toán " + (e.lop || "") }, "datePublished": e.d || undefined, "author": PERSON, "publisher": ORG, "image": IMG }
  ];
  return putHead(home, { title, desc, canonical: url, ogTitle: name + " – Đề online", ogType: "website", date: e.d, ld }, { dropLd: true });
}

/* ------------------------------ BÀI VIẾT ------------------------------ */
function renderPost(base, a, posts) {
  const url = SITE + "/bai-viet/" + a.slug + "/";
  const faqs = String(a.faq || "").split(/\n+/).map(l => { const p = l.split("||"); return p.length > 1 ? { q: p[0].trim(), a: p.slice(1).join("||").trim() } : null; }).filter(Boolean);
  let k = 0, toc = "";
  let body = String(a.html || "").replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (m, attrs, inner) => {
    k++; attrs = attrs || ""; let id = (attrs.match(/\sid="([^"]+)"/) || [])[1];
    if (!id) { id = "muc-" + k; attrs += ` id="${id}"`; }
    toc += `<li><a href="#${id}">${esc(inner.replace(/<[^>]+>/g, ""))}</a></li>`;
    return (k === 3 ? '<div class="ad-slot" data-slot="mid"></div>' : "") + `<h2${attrs}>${inner}</h2>`;
  });
  const others = posts.filter(x => x.slug !== a.slug).slice(0, 6).map(x => `<li><a href="/bai-viet/${esc(x.slug)}/">${esc(x.ten)}</a></li>`).join("");
  const tl = a.tl ? `<div class="dl"><b>📥 Tải tài liệu của bài viết</b><p>Bản Word (sửa được) và bản PDF (in ngay) – miễn phí.</p><a class="btn btn-gold" href="${esc(a.tl)}" target="_blank" rel="noopener">⬇ Tải Word + PDF</a></div>` : "";
  const inner =
    `<div class="crumb"><a href="/">Trang chủ</a> › <a href="/bai-viet/">Bài viết</a> › ${esc(a.cm)}</div>` +
    `<div class="hero"><span class="tag">${esc(a.cm)}${a.lop ? " · Lớp " + esc(a.lop) : ""}</span><h1>${esc(a.ten)}</h1><p class="lead">${a.lead || esc(a.mota)}</p>` +
    `<div class="meta"><span>✍ Tác giả: <b>${AUTHOR}</b></span><span>📅 Cập nhật: ${esc(vnDate(a.d) || a.ngay)}</span>${a.phut ? `<span>⏱ ${esc(a.phut)} phút đọc</span>` : ""}</div></div>` +
    `<div class="layout"><article>${k > 2 ? `<div class="toc"><b>Nội dung bài viết</b><ul>${toc}${faqs.length ? '<li><a href="#hoi-dap">Câu hỏi thường gặp</a></li>' : ""}</ul></div>` : ""}${tl}` +
    `<div class="ad-slot" data-slot="top"></div><div id="bvBody"><div>${body}</div></div>` +
    (faqs.length ? `<h2 id="hoi-dap">Câu hỏi thường gặp</h2><div class="faq">${faqs.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>` : "") +
    `<div class="cta"><b>Luyện tập ngay để nhớ lâu</b><p>Làm đề online có chấm điểm tức thì, lời giải chi tiết từng bước và báo cáo năng lực – hoàn toàn miễn phí.</p><div class="btns"><a class="btn btn-gold" href="/#luyen-de">Đề online</a><a class="btn btn-line" href="/#tai-lieu">Tải tài liệu miễn phí</a></div></div>` +
    `<div class="ad-slot" data-slot="bottom"></div>` +
    `<div class="author"><img src="/assets/thay-phung-2.jpg" alt="${AUTHOR}" width="62" height="62"><p><b>${AUTHOR}</b> – giáo viên Toán THCS và THPT, biên soạn tài liệu và đề luyện tập theo chương trình SGK mới. Liên hệ học Online + Offline: Zalo <a href="https://zalo.me/0365201693">0365.201.693</a>.</p></div>` +
    `</article><aside class="side"><div class="box"><h4>Bài viết khác</h4><ul>${others}</ul></div><div class="box"><h4>Đề online</h4><p style="font-size:14.5px;color:var(--muted);margin-bottom:10px">Làm đề có tính giờ, chấm điểm ngay, xem lời giải từng bước.</p><a class="btn btn-gold" href="/#luyen-de">Vào luyện đề</a></div><div class="ad-slot" data-slot="side"></div></aside></div>`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", "headline": cut(a.ten, 110), "name": a.ten, "description": a.mota, "author": PERSON, "publisher": ORG, "datePublished": a.d || undefined, "dateModified": a.d || undefined, "mainEntityOfPage": url, "image": a.anh || IMG, "inLanguage": "vi", "keywords": a.kw || undefined },
    crumbs([["Trang chủ", SITE + "/"], ["Bài viết", SITE + "/bai-viet/"], [a.ten, url]])
  ];
  if (faqs.length) ld.push({ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })) });
  let html = putHead(base, { title: a.ten + " | Toán Thầy Phùng", desc: cut(a.mota, 160), kw: a.kw, canonical: url, ogTitle: a.ten, image: a.anh || IMG, date: a.d, ld }, { dropLd: true });
  html = html.replace(/<main class="wrap" id="bv">[\s\S]*?<\/main>/, `<main class="wrap" id="bv">${inner}</main>`);
  return html;
}

/* ------------------------------ TRANG LỚP /toan-N/ ------------------------------ */
const NHOM = [["Đề offline", "Đề offline"], ["Tổng ôn", "Đề tổng ôn, đề cương"], ["Bài tập", "Chuyên đề, bài tập"], ["Lý thuyết", "Lý thuyết"]];
function renderHub(base, lop, idx) {
  const docs = idx.docs.filter(d => d.lop === lop).sort((a, b) => (b.d || "").localeCompare(a.d || "") || b.i - a.i);
  const exams = idx.exams.filter(e => e.lop === lop).sort((a, b) => (b.d || "").localeCompare(a.d || ""));
  const posts = idx.posts.filter(p => p.lop === lop);
  const url = SITE + "/toan-" + lop + "/";
  const groups = {};
  docs.forEach(d => { const g = NHOM.find(n => norm(n[0]) === norm(d.loai)) ? d.loai : (/tong on|de cuong/.test(norm(d.loai)) ? "Tổng ôn" : (norm(d.loai) || "khac")); (groups[g] = groups[g] || []).push(d); });
  const order = NHOM.map(n => n[0]).filter(g => groups[g]).concat(Object.keys(groups).filter(g => !NHOM.some(n => n[0] === g)));
  const li = d => `<li><a href="/tai-lieu/${esc(d.slug)}">${esc(niceTitle(d.ten).replace(/ – có lời giải chi tiết$/, ""))}</a> <small>· ${esc(vnDate(d.d))}</small>${d.mota ? `<p>${esc(cut(d.mota, 170))}</p>` : ""}</li>`;
  let art = "";
  if (exams.length) art += `<h2 id="luyen-de-online">Đề online Toán ${lop} – trắc nghiệm, chấm điểm ngay (${exams.length})</h2><ul class="hub-list">${exams.map(e => `<li><a href="/luyen-de/${esc(e.slug)}">${esc(viCase(e.ten))}</a> <small>· ${e.n} câu · ${e.tg} phút</small></li>`).join("")}</ul>`;
  order.forEach(g => { const name = (NHOM.find(n => n[0] === g) || [g, g])[1]; art += `<h2>${esc(name === "khac" ? "Tài liệu khác" : name)} Toán ${lop} (${groups[g].length})</h2><ul class="hub-list">${groups[g].map(li).join("")}</ul>`; });
  if (posts.length) art += `<h2>Bài viết Toán ${lop}</h2><ul class="hub-list">${posts.map(p => `<li><a href="/bai-viet/${esc(p.slug)}/">${esc(p.ten)}</a>${p.mota ? `<p>${esc(cut(p.mota, 170))}</p>` : ""}</li>`).join("")}</ul>`;
  art += `<h2>Học Toán ${lop} cùng Th.S Nguyễn Văn Phùng</h2><p>Lớp học online và offline, lộ trình chắc kiến thức cơ bản rồi mới nâng cao. Hotline/Zalo <a href="https://zalo.me/0365201693">0365.201.693</a> · <a href="/#dang-ky">Đăng ký học</a>.</p>`;
  const total = docs.length + exams.length;
  const lead = `Tổng hợp ${docs.length} tài liệu (đề thi, đề kiểm tra, đề cương, chuyên đề, bài tập)${exams.length ? ` và ${exams.length} đề online` : ""} Toán ${lop}. Mỗi đề được Th.S Nguyễn Văn Phùng giải chi tiết từng bước theo SGK Kết nối tri thức, kèm file dãn dòng để in ra luyện; tải miễn phí cả bản Word và PDF.`;
  const main = `<main class="wrap hub">
<div class="crumb"><a href="/">Trang chủ</a> › Toán ${lop}</div>
<section class="hero" style="grid-template-columns:1fr"><div>
<h1>Đề thi, tài liệu Toán ${lop} có lời giải chi tiết</h1>
<p class="lead">${esc(lead)}</p>
<div class="btns"><a class="btn btn-gold" href="/?lop=${lop}#tai-lieu">Lọc tài liệu trên trang chủ</a><a class="btn btn-line" href="/?ld=${lop}#luyen-de">Đề online lớp ${lop}</a></div>
</div></section>
<article>
${art}
</article>
</main>`;
  const title = `Đề thi, tài liệu Toán ${lop} có lời giải chi tiết (${total} tài liệu) | Toán Thầy Phùng`;
  const desc = cut(`Kho ${docs.length} đề thi, đề kiểm tra, đề cương, chuyên đề Toán ${lop}${exams.length ? ` và ${exams.length} đề online có chấm điểm` : ""}. Lời giải chi tiết từng bước, tải miễn phí Word + PDF – ${AUTHOR}.`, 160);
  const items = exams.map(e => ["/luyen-de/" + e.slug, viCase(e.ten)]).concat(docs.map(d => ["/tai-lieu/" + d.slug, niceTitle(d.ten)]));
  const ld = [
    crumbs([["Trang chủ", SITE + "/"], ["Toán " + lop, url]]),
    { "@context": "https://schema.org", "@type": "CollectionPage", "name": `Đề thi, tài liệu Toán ${lop}`, "url": url, "description": desc, "inLanguage": "vi", "isPartOf": { "@type": "WebSite", "name": "Toán Thầy Phùng", "url": SITE + "/" },
      "mainEntity": { "@type": "ItemList", "numberOfItems": items.length, "itemListElement": items.slice(0, 100).map((x, k) => ({ "@type": "ListItem", "position": k + 1, "url": SITE + x[0], "name": x[1] })) } }
  ];
  let html = putHead(base, { title, desc, canonical: url, ogTitle: `Đề thi, tài liệu Toán ${lop} có lời giải chi tiết`, ogType: "website", ld }, { dropLd: true });
  html = html.replace(/<main class="wrap hub">[\s\S]*?<\/main>/, main);
  return html;
}

/* ------------------------------ SITEMAP ------------------------------ */
const STATIC_PAGES = [["/", "daily", "1.0"], ["/bai-viet/", "daily", "0.8"], ["/tro-choi", "weekly", "0.7"], ["/gioi-thieu/", "monthly", "0.5"], ["/lien-he/", "monthly", "0.4"], ["/chinh-sach-bao-mat/", "yearly", "0.2"], ["/dieu-khoan-su-dung/", "yearly", "0.2"]];
async function renderSitemap(idx, originXml) {
  const today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const seen = new Set(), out = [];
  const add = (path, lastmod, freq, pri) => {
    const key = path.replace(/\/+$/, "") || "/";
    if (seen.has(key)) return; seen.add(key);
    out.push(`<url><loc>${esc(SITE + path)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<changefreq>${freq}</changefreq><priority>${pri}</priority></url>`);
  };
  const newest = (arr) => arr.reduce((m, x) => (x.d && x.d > m ? x.d : m), "");
  STATIC_PAGES.slice(0, 1).forEach(p => add(p[0], today, p[1], p[2]));
  for (let lop = 12; lop >= 6; lop--) {
    const L = String(lop);
    add(`/toan-${L}/`, newest(idx.docs.filter(d => d.lop === L).concat(idx.exams.filter(e => e.lop === L))) || today, "daily", "0.9");
  }
  STATIC_PAGES.slice(1).forEach(p => add(p[0], p[0] === "/bai-viet/" ? (newest(idx.posts) || today) : "", p[1], p[2]));
  idx.posts.forEach(p => add(`/bai-viet/${p.slug}/`, p.d, "monthly", "0.8"));
  [...idx.docs].sort((a, b) => (b.d || "").localeCompare(a.d || "")).forEach(d => add(`/tai-lieu/${d.slug}`, d.d, "monthly", "0.8"));
  [...idx.exams].sort((a, b) => (b.d || "").localeCompare(a.d || "")).forEach(e => add(`/luyen-de/${e.slug}`, e.d, "monthly", "0.7"));
  // giữ các trang viết tay có trong sitemap cũ (bài viết tĩnh, trang tài liệu riêng…)
  const validDoc = new Set(idx.docs.map(d => d.slug)), validEx = new Set(idx.exams.map(e => e.slug));
  for (const m of String(originXml || "").matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)) {
    const path = m[1].replace(/^https?:\/\/[^/]+/, "");
    if (/^\/toan-\d+\/?$/.test(path) || /^\/(gioi-thieu|lien-he|chinh-sach-bao-mat|dieu-khoan-su-dung)\/?$/.test(path)) continue;
    const ld = path.match(/^\/luyen-de\/([^/]+)$/); if (ld && !validEx.has(ld[1])) continue;   // đề đã xoá/đổi tên
    add(path, m[2] || "", /^\/bai-viet\//.test(path) ? "monthly" : "monthly", /^\/bai-viet\//.test(path) ? "0.8" : "0.6");
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out.join("\n")}\n</urlset>\n`;
}

/* ------------------------------ xử lý yêu cầu ------------------------------ */
const HTML_HDR = { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate", "x-seo-layer": "toanthayphung" };
function htmlResp(html, status = 200, extra = {}) { return new Response(html, { status, headers: { ...HTML_HDR, ...extra } }); }
async function origin(url) { return fetch(new Request(url, { headers: { "accept": "text/html", "user-agent": "toanthayphung-seo-layer" }, redirect: "follow" })); }
async function originHTML(url) { const r = await origin(url); const ct = r.headers.get("content-type") || ""; return { r, html: /html/.test(ct) ? await r.text() : null }; }
function notFound(html) { return htmlResp(putHead(html, { title: "Không tìm thấy trang | Toán Thầy Phùng", desc: "Trang này không còn hoặc đã đổi địa chỉ. Mời em xem kho tài liệu, đề thi Toán lớp 6–12 của Th.S Nguyễn Văn Phùng.", noindex: true }), 404); }

async function handle(req, env, ctx) {
  const u = new URL(req.url);
  if (u.hostname === "www." + HOST) { u.hostname = HOST; return Response.redirect(u.toString(), 301); }
  if (req.method !== "GET" && req.method !== "HEAD") return fetch(req);
  const p = u.pathname;

  if (p === "/" + INDEXNOW_KEY + ".txt") return new Response(INDEXNOW_KEY, { headers: { "content-type": "text/plain" } });

  if (p === "/sitemap.xml") {
    const idx = await getIndex(ctx);
    let old = ""; try { const r = await origin(SITE + "/sitemap.xml"); if (r.ok) old = await r.text(); } catch (e) { }
    return new Response(await renderSitemap(idx, old), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=900", "x-seo-layer": "toanthayphung" } });
  }

  let m = p.match(/^\/tai-lieu\/([^\/]+)(\/?)$/);
  if (m && !/\.[a-z0-9]{2,5}$/i.test(m[1]) && m[1] !== "chi-tiet") {
    const slug = decodeURIComponent(m[1]);
    if (m[2]) return Response.redirect(SITE + "/tai-lieu/" + m[1] + u.search, 301);
    let { r, html } = await originHTML(req.url);
    const handmade = html && r.status === 200 && !html.includes(MARK_AUTO) && html.includes(`rel="canonical" href="${SITE}/tai-lieu/${slug}"`);
    if (handmade) return htmlResp(html);                         // trang viết tay: giữ nguyên (đoạn trích đã gắn sẵn trong trang)
    if (!html || r.status !== 200 || !html.includes('<main class="wrap" id="app">')) {   // tài liệu mới chưa có trang tĩnh -> dùng trang khung
      const t = await originHTML(SITE + "/tai-lieu/chi-tiet");
      if (!t.html) return r;
      html = t.html;
    }
    const idx = await getIndex(ctx, ["docs"]);
    const d = idx.docs.find(x => x.slug === slug);
    if (!d) return notFound(html);
    return htmlResp(renderDoc(html, d, idx.docs, await ndFor(slug, d)));
  }

  m = p.match(/^\/luyen-de\/([^\/]+)\/?$/);
  if (m && !/\.[a-z0-9]{2,5}$/i.test(m[1])) {
    const slug = decodeURIComponent(m[1]);
    const idx = await getIndex(ctx, ["exams"]);
    const e = idx.exams.find(x => x.slug === slug);
    const { r, html } = await originHTML(SITE + "/");            // luôn dùng trang chủ BẢN MỚI NHẤT
    if (!html) return r;
    if (!e) return notFound(html);
    if (p.endsWith("/")) return Response.redirect(SITE + "/luyen-de/" + m[1] + u.search, 301);
    return htmlResp(renderExam(html, e));
  }

  m = p.match(/^\/bai-viet\/([^\/]+)(\/?)$/);
  if (m && !/\.[a-z0-9]{2,5}$/i.test(m[1])) {
    const slug = decodeURIComponent(m[1]);
    const idx = await getIndex(ctx, ["posts"]);
    const a = idx.posts.find(x => x.slug === slug);
    if (a && !m[2]) return Response.redirect(SITE + "/bai-viet/" + m[1] + "/" + u.search, 301);
    let { r, html } = await originHTML(req.url);
    if (a && (!html || r.status !== 200 || !html.includes('<main class="wrap" id="bv">'))) {   // bài mới chưa có trang tĩnh -> dùng trang khung
      const t = await originHTML(SITE + "/bai-viet/xem");
      if (t.html) { r = t.r; html = t.html; }
    }
    if (!html) return r;
    if (a) return htmlResp(renderPost(html, a, idx.posts));
    if (/<h1>Đang tải bài viết…<\/h1>/.test(html)) return notFound(html);   // khung trống, không có bài
    return r.status === 200 ? htmlResp(html) : new Response(html, r);
  }

  m = p.match(/^\/toan-(6|7|8|9|10|11|12)\/?$/);
  if (m) {
    if (!p.endsWith("/")) return Response.redirect(SITE + p + "/" + u.search, 301);
    const { r, html } = await originHTML(req.url);
    if (!html || !html.includes('<main class="wrap hub">')) return html ? new Response(html, r) : r;
    const idx = await getIndex(ctx);
    return htmlResp(renderHub(html, m[1], idx));
  }

  if (p === "/tro-choi" || p === "/tro-choi/") {
    const { r, html } = await originHTML(req.url);
    if (!html) return r;
    const desc = "Vạn Giới Toán Tiên – trò chơi tu tiên luyện Toán miễn phí cho học sinh lớp 6–12: vượt cảnh giới bằng câu hỏi bám sát SGK Kết nối tri thức, từ nhận biết đến vận dụng cao.";
    return htmlResp(putHead(html, { title: "Vạn Giới Toán Tiên – trò chơi luyện Toán miễn phí lớp 6–12 | Toán Thầy Phùng", desc, canonical: SITE + "/tro-choi", ogType: "website",
      ld: [crumbs([["Trang chủ", SITE + "/"], ["Vạn Giới Toán Tiên", SITE + "/tro-choi"]]), { "@context": "https://schema.org", "@type": "VideoGame", "name": "Vạn Giới Toán Tiên", "description": desc, "url": SITE + "/tro-choi", "inLanguage": "vi", "genre": ["Giáo dục", "Toán học"], "isAccessibleForFree": true, "gamePlatform": "Trình duyệt web", "author": PERSON, "publisher": ORG, "applicationCategory": "Game", "operatingSystem": "Mọi thiết bị có trình duyệt" }] }, { dropLd: true }));
  }

  return fetch(req);
}

/* IndexNow: báo ngay cho Bing, Cốc Cốc (qua Bing), Yandex, Naver… các trang mới đăng trong 2 ngày gần nhất */
async function indexNow(env, ctx, days = 2) {
  const idx = await getIndex(ctx);
  const urls = [];
  idx.docs.forEach(d => { if (daysAgo(d.d) <= days) urls.push(SITE + "/tai-lieu/" + d.slug); });
  idx.exams.forEach(e => { if (daysAgo(e.d) <= days) urls.push(SITE + "/luyen-de/" + e.slug); });
  idx.posts.forEach(a => { if (daysAgo(a.d) <= days) urls.push(SITE + "/bai-viet/" + a.slug + "/"); });
  if (!urls.length) return { sent: 0 };
  urls.push(SITE + "/sitemap.xml");
  const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: SITE + "/" + INDEXNOW_KEY + ".txt", urlList: urls.slice(0, 10000) }) });
  return { sent: urls.length, status: r.status };
}

/* Lưu đệm trang đã dựng 5 phút (Google, Cốc Cốc… quét nhiều lần cũng không tốn CPU) */
const CACHEABLE = /^\/(sitemap\.xml|tai-lieu\/[^\/]+|luyen-de\/[^\/]+|bai-viet\/[^\/]+\/|toan-(6|7|8|9|10|11|12)\/|tro-choi)$/;
async function cached(req, env, ctx) {
  const u = new URL(req.url);
  if (req.method !== "GET" || u.hostname !== HOST || u.search || !CACHEABLE.test(u.pathname)) return handle(req, env, ctx);
  const key = new Request(SITE + u.pathname + "?__seo_page=" + INDEX_VER);
  const hit = await caches.default.match(key);
  if (hit) { const r = new Response(hit.body, hit); r.headers.set("x-seo-cache", "HIT"); return r; }
  const res = await handle(req, env, ctx);
  if (res.status === 200 && res.headers.get("x-seo-layer")) {
    const copy = new Response(res.clone().body, res); copy.headers.set("cache-control", "public, max-age=" + CACHE_SEC);
    ctx.waitUntil(caches.default.put(key, copy));
  }
  return res;
}

const SEO = {
  async fetch(req, env, ctx) {
    try { return await cached(req, env, ctx); }
    catch (e) { console.error("seo-layer", e && e.stack || e); return fetch(req); }   // lỗi gì cũng trả trang gốc
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(indexNow(env, ctx).then(x => console.log("indexnow", JSON.stringify(x)))); }
};
export { parseCSV, buildDocs, buildExams, buildPosts, viCase, niceTitle, renderDoc, renderExam, renderPost, renderHub, renderSitemap, isoDate, putHead };
/* ===== XEM PDF NGAY TRÊN WEB + NÚT QUAY VỀ MỤC – dán toàn bộ phần này vào CUỐI file worker.js ===== */

/* =====================================================================
   XEM PDF NGAY TRÊN TRANG TÀI LIỆU – thêm ngày 24/11/2026
   ---------------------------------------------------------------------
   - Mỗi trang /tai-lieu/<slug> có khung xem PDF (lật trang, phóng to, toàn màn hình,
     in, tải về) ngay trên web, không phải sang Google Drive.
   - /pdf-api/doc?s=<slug>          -> danh sách file PDF công khai trong thư mục Drive của tài liệu
   - /pdf-api/file?s=<slug>&id=<id> -> nội dung PDF (lưu đệm 1 ngày ở Cloudflare); &dl=1 để tải về
   - /pdf-api/lib/<tệp>             -> thư viện PDF.js (Mozilla) phục vụ cùng tên miền
   - /pdf-api/xem-pdf.js            -> mã khung xem, tự chèn vào trang chủ và trang tài liệu
   Chỉ phục vụ file PDF nằm trong thư mục của tài liệu có trên Google Sheet (không thành proxy mở).
   File Word không bao giờ hiện ra. Lỗi gì cũng trả trang gốc như cũ.
   ===================================================================== */
const PDF_VER = "1";
const DOC_VER = "b";            // đổi để xóa bản lưu đệm danh sách file cũ (lỗi bài mới không hiện khung)
const XEM_VER = "3";            // đổi số này mỗi khi sửa mã khung xem (để trình duyệt tải bản mới)
const PDFJS_CDN = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/";
const PDF_LIB_OK = new Set(["pdf.min.mjs", "pdf.worker.min.mjs"]);
const PDF_LIST_SEC = 1800;          // danh sách file trong thư mục: lưu đệm 30 phút
const PDF_FILE_SEC = 86400;         // nội dung PDF: lưu đệm 1 ngày
const PDF_MAX = 80 * 1024 * 1024;   // không phục vụ file > 80 MB

const unescH = s => String(s || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function driveRef(url) {
  url = String(url || "");
  let m = url.match(/\/folders\/([\w-]{10,})/); if (m) return { folder: m[1] };
  m = url.match(/\/d\/([\w-]{10,})/) || url.match(/[?&]id=([\w-]{10,})/);
  if (m && /drive\.google\.com|docs\.google\.com/.test(url) && !/docs\.google\.com\/(document|spreadsheets|presentation)/.test(url)) return { file: m[1] };
  return null;
}
async function driveEntries(fid) {
  const r = await fetch("https://drive.google.com/embeddedfolderview?id=" + fid, { cf: { cacheTtl: 600, cacheEverything: true } });
  if (!r.ok) return [];
  const h = await r.text(), out = [];
  const re = /<div class="flip-entry" id="entry-([\w-]+)"[\s\S]*?<a href="([^"]+)"[\s\S]*?flip-entry-title">([^<]*)</g;
  let m; while ((m = re.exec(h))) out.push({ id: m[1], folder: /\/folders\//.test(m[2]), name: unescH(m[3]).trim() });
  return out;
}
function pdfLabel(n) {
  const k = norm(n).replace(/[_\-.]+/g, " ");
  if (/dan dong/.test(k)) return [3, "Dãn dòng"];
  if (/dap an|loi giai|huong dan|giai chi tiet/.test(k)) return [2, "Đề + Đáp án"];
  if (/so do/.test(k)) return [4, "Sơ đồ tư duy"];
  if (/tong ket|ly thuyet/.test(k)) return [1, "Tài liệu"];
  if (/(^| )de( |$)|de bai/.test(k)) return [1, "Đề bài"];
  return [5, n.replace(/\.pdf$/i, "").replace(/_/g, " ").slice(0, 40)];
}
async function pdfFilesOf(ref) {
  if (ref.file) return [{ id: ref.file, name: "tai-lieu.pdf", label: "Tài liệu", k: 1 }];
  let ents = await driveEntries(ref.folder);
  let pdfs = ents.filter(e => !e.folder && /\.pdf$/i.test(e.name));
  // thư mục con kiểu "PDF", "File PDF"… (bỏ qua Word, riêng tư, hình)
  const subs = ents.filter(e => e.folder && !/word|rieng tu|hinh|anh|image/.test(norm(e.name)));
  if (subs.length && (!pdfs.length || subs.some(s => /pdf/.test(norm(s.name))))) {
    for (const s of subs.slice(0, 3)) pdfs = pdfs.concat((await driveEntries(s.id)).filter(e => !e.folder && /\.pdf$/i.test(e.name)));
  }
  // có cả bản "khong_banner" và bản thường -> chỉ giữ bản thường
  const names = new Set(pdfs.map(p => norm(p.name)));
  pdfs = pdfs.filter(p => !(/khong[ _]?banner/.test(norm(p.name)) && names.has(norm(p.name).replace(/[ _]?khong[ _]?banner/, ""))));
  const seen = new Set();
  return pdfs.map(p => { const [k, label] = pdfLabel(p.name); return { id: p.id, name: p.name, label, k }; })
    .sort((a, b) => a.k - b.k || a.name.localeCompare(b.name))
    .map(p => { let l = p.label, j = 2; while (seen.has(l)) l = p.label + " (bản " + (j++) + ")"; seen.add(l); return { ...p, label: l }; });
}
async function pdfDoc(ctx, slug) {
  const key = new Request(SITE + "/__pdf_doc_" + PDF_VER + DOC_VER + "/" + encodeURIComponent(slug));
  const hit = await caches.default.match(key);
  if (hit) return hit.json();
  let idx = await getIndex(ctx, ["docs"]);
  let d = idx.docs.find(x => x.slug === slug);
  // bài vừa đăng: bản lưu đệm danh sách tài liệu (5 phút, riêng từng máy chủ Cloudflare) chưa có -> đọc lại Google Sheet ngay
  if (!d) { const docs = await getPart(ctx, "docs", true); d = docs.find(x => x.slug === slug); }
  const ref = d && driveRef(d.link);
  let files = ref ? await pdfFilesOf(ref) : [];
  if (ref && !files.length) { await new Promise(r => setTimeout(r, 700)); files = await pdfFilesOf(ref); }   // Drive trả trống tạm thời -> thử lại 1 lần
  const val = { ok: !!ref, ten: d ? d.ten : "", lop: d ? d.lop : "", cd: d ? d.cd : "", loai: d ? d.loai0 : "", files };
  // chỉ lưu đệm lâu khi đã có file; chưa tìm thấy thì chỉ giữ 1 phút để bài mới hiện khung đọc ngay khi Sheet/Drive cập nhật
  const sec = files.length ? PDF_LIST_SEC : 60;
  ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(val), { headers: { "content-type": "application/json", "cache-control": "public, max-age=" + sec } })));
  return val;
}
const jsonResp = (o, sec = 300, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=" + sec, "x-content-type-options": "nosniff" } });

async function pdfApi(req, ctx) {
  const u = new URL(req.url), p = u.pathname;
  if (p === "/pdf-api/xem-pdf.js") return new Response(XEM_PDF_JS, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=3600" } });
  let m = p.match(/^\/pdf-api\/lib\/([\w.\-]+)$/);
  if (m) {
    if (!PDF_LIB_OK.has(m[1])) return new Response("Không có", { status: 404 });
    const r = await fetch(PDFJS_CDN + "legacy/build/" + m[1], { cf: { cacheTtl: 2592000, cacheEverything: true } });
    return new Response(r.body, { status: r.status, headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=2592000, immutable", "access-control-allow-origin": SITE } });
  }
  const slug = (u.searchParams.get("s") || "").slice(0, 120);
  if (p === "/pdf-api/doc") {
    if (!slug) return jsonResp({ ok: false, files: [] }, 60, 400);
    const d = await pdfDoc(ctx, slug);
    return jsonResp({ ok: d.ok, ten: d.ten, lop: d.lop, cd: d.cd, loai: d.loai, files: d.files.map(f => ({ id: f.id, label: f.label, name: f.name })) }, d.files.length ? 300 : 20);
  }
  if (p === "/pdf-api/file") {
    const id = (u.searchParams.get("id") || "").replace(/[^\w-]/g, "");
    const dl = u.searchParams.get("dl") === "1";
    if (!slug || !id) return new Response("Thiếu thông tin", { status: 400 });
    const d = await pdfDoc(ctx, slug);
    const f = d.files.find(x => x.id === id);
    if (!f) return new Response("Không tìm thấy file", { status: 404 });
    const ckey = new Request(SITE + "/__pdf_file_" + PDF_VER + "/" + id);
    let r = await caches.default.match(ckey);
    if (!r) {
      const g = await fetch("https://drive.usercontent.google.com/download?id=" + id + "&export=download", { redirect: "follow" });
      const len = +(g.headers.get("content-length") || 0);
      const ct = g.headers.get("content-type") || "";
      if (!g.ok || /text\/html/.test(ct) || len > PDF_MAX) return Response.redirect("https://drive.google.com/file/d/" + id + "/view", 302);
      r = new Response(g.body, { headers: { "content-type": "application/pdf", "cache-control": "public, max-age=" + PDF_FILE_SEC, ...(len ? { "content-length": String(len) } : {}) } });
      ctx.waitUntil(caches.default.put(ckey, r.clone()));
    }
    const fname = (f.name || "tai-lieu.pdf").replace(/[\r\n"]/g, "");
    const ascii = norm(fname).replace(/[^a-z0-9.]+/g, "_") || "tai-lieu.pdf";
    const out = new Response(r.body, r);
    out.headers.set("content-disposition", (dl ? "attachment" : "inline") + `; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(fname)}`);
    out.headers.set("x-content-type-options", "nosniff");
    out.headers.set("x-robots-tag", "noindex");
    return out;
  }
  return new Response("Không có", { status: 404 });
}

/* Chèn mã khung xem vào trang chủ và trang tài liệu */
const PDF_PAGES = /^\/($|index\.html$|tai-lieu\/[^\/]+$)/;
function withViewer(res) {
  const ct = res.headers.get("content-type") || "";
  if (!/text\/html/.test(ct) || res.status !== 200) return res;
  return new HTMLRewriter()
    .on('script[src*="xem-pdf.js"]', { element(el) { el.remove(); } })   // bỏ thẻ cũ (/assets/xem-pdf.js?v=81) để chỉ chạy bản mới nhất
    .on("body", { element(el) { el.append(`<script src="/pdf-api/xem-pdf.js?v=${XEM_VER}" defer></script>`, { html: true }); } }).transform(res);
}

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.pathname.startsWith("/pdf-api/") && u.hostname === HOST) {
      try { return await pdfApi(req, ctx); }
      catch (e) { console.error("pdf-api", e && e.stack || e); return new Response("Lỗi tạm thời", { status: 502 }); }
    }
    const res = await SEO.fetch(req, env, ctx);
    if (req.method === "GET" && u.hostname === HOST && PDF_PAGES.test(u.pathname)) {
      try { return withViewer(res); } catch (e) { return res; }
    }
    return res;
  },
  scheduled: (event, env, ctx) => SEO.scheduled(event, env, ctx)
};

/* ------------------------------ mã chạy trên trình duyệt ------------------------------ */
const XEM_PDF_JS = "/* Khung xem PDF ngay trên trang – toanthayphung.vn (24/11/2026, sửa 25/11/2026 – bản 3) */\n(function () {\n  if (window.__xemPdf) return; window.__xemPdf = 1;\n  var CDN = \"https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/\";\n  var css = \"\"\n    + \".xp{max-width:980px;margin:20px auto 34px;scroll-margin-top:120px}\"\n    + \".xp-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 10px}\"\n    + \".xp-head h2{font-size:21px;color:#0b1f3a;margin:0 8px 0 0;font-family:'Playfair Display',serif}\"\n    + \".xp-tabs{display:flex;flex-wrap:wrap;gap:6px}\"\n    + \".xp-tab{border:2px solid #0b1f3a;background:#fff;color:#0b1f3a;border-radius:999px;padding:6px 14px;font-weight:700;font-size:14px;cursor:pointer}\"\n    + \".xp-tab.on{background:#0b1f3a;color:#f1d27a}\"\n    + \".xp-frame{position:relative;background:#4a4f55;border:2px solid #d4af37;border-radius:14px;overflow:hidden;box-shadow:0 14px 34px rgba(11,31,58,.18)}\"\n    + \".xp-bar{display:flex;align-items:center;gap:6px;background:#0b1f3a;color:#fff;padding:8px 10px;font-size:14px}\"\n    + \".xp-bar button,.xp-bar a,.xp-bar select{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(212,175,55,.45);border-radius:8px;height:34px;min-width:34px;padding:0 9px;font-size:15px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\"\n    + \".xp-bar button:hover,.xp-bar a:hover{background:rgba(212,175,55,.25)}\"\n    + \".xp-bar select{padding:0 6px;font-size:14px}.xp-bar select option{color:#0b1f3a}\"\n    + \".xp-pg{width:46px;height:34px;border-radius:8px;border:1px solid rgba(212,175,55,.6);text-align:center;font-size:15px;background:#fff;color:#0b1f3a}\"\n    + \".xp-sp{flex:1}.xp-n{white-space:nowrap;color:#f1d27a;font-weight:600}\"\n    + \".xp-pages{height:min(80vh,1080px);min-height:420px;overflow:auto;padding:14px 10px;-webkit-overflow-scrolling:touch;outline:none}\"\n    + \".xp-page{margin:0 auto 14px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.4);position:relative}\"\n    + \".xp-page canvas{display:block;width:100%;height:100%}\"\n    + \".xp-page .xp-num{position:absolute;right:8px;bottom:6px;font-size:11px;color:#9aa3b2}\"\n    + \".xp-msg{color:#fff;text-align:center;padding:60px 16px;font-size:16px;line-height:1.7}.xp-msg a{color:#f1d27a;font-weight:700}\"\n    + \".xp-resume{position:absolute;left:50%;transform:translateX(-50%);bottom:16px;z-index:3;background:#d4af37;color:#0b1f3a;border:0;border-radius:999px;padding:9px 18px;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer}\"\n    + \".xp-dl{display:flex;width:fit-content;align-items:center;gap:10px;margin:18px auto 6px;background:#d93a3a;color:#fff!important;font-weight:800;font-size:19px;letter-spacing:.02em;padding:14px 34px;border-radius:10px;text-decoration:none;box-shadow:0 8px 20px rgba(217,58,58,.3)}\"\n    + \".xp-dl:hover{background:#c22f2f}\"\n    + \".xp-note{text-align:center;color:#5b6886;font-size:13.5px;margin:6px 0 0}\"\n    + \".xp-back-w{max-width:980px;margin:18px auto 4px;text-align:left}.xp-back-w.end{text-align:center;margin:22px auto 4px}\"\n    + \".xp-back{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(180deg,#5a5f66,#3f4349);color:#fff!important;font-weight:800;font-size:18px;letter-spacing:.03em;text-transform:uppercase;text-decoration:none;padding:12px 22px;border-radius:8px;border:1px solid #2a2d31;box-shadow:0 6px 0 #26292d,0 10px 18px rgba(0,0,0,.28);transform:translateY(0);transition:transform .08s,box-shadow .08s,background .15s;text-shadow:0 1px 0 rgba(0,0,0,.45)}\"\n    + \".xp-back:hover{background:linear-gradient(180deg,#666b73,#474b52);transform:translateY(-2px);box-shadow:0 8px 0 #26292d,0 14px 22px rgba(0,0,0,.3)}\"\n    + \".xp-back:active{transform:translateY(5px);box-shadow:0 1px 0 #26292d,0 3px 6px rgba(0,0,0,.25)}\"\n    + \".xp-back i{font-style:normal;color:#f1d27a;font-size:20px}\"\n    + \".xp-back small{font-size:12px;font-weight:600;opacity:.8;text-transform:none;letter-spacing:0;display:block}\"\n    + \"@media (max-width:640px){.xp-back{font-size:15.5px;padding:11px 16px}}\"\n    + \".xp .ad-slot{margin:22px auto}.xp .ad-slot:empty{display:none}\"\n    + \".xp-frame.xp-full{position:fixed;inset:0;z-index:2147483000;border-radius:0;border:0}.xp-frame.xp-full .xp-pages,.xp-frame:fullscreen .xp-pages{height:calc(100% - 50px)!important;max-height:none}\"\n    + \".xp-frame:fullscreen{border:0;border-radius:0}\"\n    + \"@media (max-width:640px){.xp-bar{gap:4px;padding:6px}.xp-bar button,.xp-bar a,.xp-bar select{height:32px;min-width:32px;padding:0 6px;font-size:14px}.xp-hide-m{display:none!important}.xp-pages{height:72vh;padding:8px 4px}.xp-dl{font-size:17px;padding:13px 24px}.xp-head h2{font-size:19px}}\";\n\n  function $(s, r) { return (r || document).querySelector(s); }\n  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }\n  function esc(s) { return String(s == null ? \"\" : s).replace(/[&<>\"']/g, function (c) { return { \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]; }); }\n  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }\n\n  /* Bấm \"File PDF\"/\"Xem\" trên thẻ tài liệu: mở trang tài liệu ngay trên web (không sang Google Drive) */\n  document.addEventListener(\"click\", function (e) {\n    var b = e.target && e.target.closest && e.target.closest(\"[data-view]\");\n    if (!b || !b.getAttribute(\"data-view\")) return;\n    e.preventDefault(); e.stopPropagation();\n    location.href = \"/tai-lieu/\" + b.getAttribute(\"data-view\") + \"#xem-pdf\";\n  }, true);\n\n  function slugNow() {\n    var m = location.pathname.match(/^\\/tai-lieu\\/([^\\/?#]+)/); if (m) return decodeURIComponent(m[1]);\n    try { return new URLSearchParams(location.search).get(\"tl\") || \"\"; } catch (e) { return \"\"; }\n  }\n  var SLUG = slugNow();\n  if (!SLUG) return;\n\n  var DATA = null, BOX = null, scrolled = false, cur = null, pdf = null, token = 0;\n  var pagesEl, pgInput, nEl, zoomSel, dlA, barDl, frame;\n  var zoom = \"fit\", base = null, phs = [], io = null, queue = [], busy = false;\n\n  var tries = 0;\n  function loadDoc() {\n    fetch(\"/pdf-api/doc?s=\" + encodeURIComponent(SLUG) + (tries ? \"&t=\" + Date.now() : \"\")).then(function (r) { return r.json(); }).then(function (d) {\n      if (!d) return;\n      // bài mới đăng: máy chủ chưa kịp có danh sách file -> tự hỏi lại (tối đa 4 lần, cách 20 giây)\n      if ((!d.files || !d.files.length) && tries < 4) { tries++; setTimeout(loadDoc, 20000); if (DATA) return; }\n      if (DATA && DATA.files.length) return;\n      var first = !DATA;\n      DATA = d; DATA.files = d.files || [];\n      if (!first) { if (BACK && BACK.parentNode) BACK.parentNode.removeChild(BACK); BACK = null; BACKS = null; mount(); return; }\n      start();\n    }).catch(function () { if (tries < 4) { tries++; setTimeout(loadDoc, 20000); } });\n  }\n  loadDoc();\n  function start() {\n    var d = DATA;\n    var st = el(\"style\", null, css); document.head.appendChild(st);\n    /* 25/11/2026: trang tự dựng lại nội dung (dữ liệu Google Sheet về sau) làm mất khung đọc -> gắn lại NGAY trong cùng nhịp, trước khi trình duyệt vẽ, không dùng requestAnimationFrame (bị treo khi tab ẩn/cửa sổ bị che) */\n    new MutationObserver(function () { try { mount(); } catch (e) { } }).observe(document.body, { childList: true, subtree: true });\n    setInterval(function () { try { mount(); } catch (e) { } }, 1500);\n    mount();\n  }\n\n  function fileUrl(f, dl) { return \"/pdf-api/file?s=\" + encodeURIComponent(SLUG) + \"&id=\" + encodeURIComponent(f.id) + (dl ? \"&dl=1\" : \"\"); }\n\n  function anchor() {\n    if ($(\"#docDetail\")) return $(\"#docDetail .dd\");          // trang chủ dạng ứng dụng: chờ khung chi tiết hiện ra\n    return $(\"main section.hero\") || null;                    // trang tài liệu dựng sẵn\n  }\n  /* Nút 3D quay về mục chứa tài liệu (vd \"ĐỀ HSG TOÁN 12\") */\n  var BACK = null, BACKS = null;\n  function mucInfo() {\n    if (BACKS !== null) return BACKS;\n    var lop = String(DATA.lop || \"\"), keys = null;\n    try { keys = window.phanMucTaiLieu && window.phanMucTaiLieu(DATA.ten, DATA.cd || \"\", DATA.loai || \"\", lop); } catch (e) { }\n    if (!lop) return BACKS = false;\n    keys = (keys || []).filter(Boolean);\n    var key = keys.filter(function (k) { return /:/.test(k); })[0] || keys[0] || \"\";\n    var name = \"\";\n    try { name = (window.tenMucSGK && window.tenMucSGK(lop, key)) || \"\"; } catch (e) { }\n    if (!name) {\n      var ds = (window.MENU_LOP && window.MENU_LOP[lop]) || [], baseK = key.split(\":\")[0];\n      var m = ds.filter(function (x) { return String(x.muc).split(\",\").indexOf(baseK) >= 0; })[0];\n      if (m) {\n        name = m.t;\n        var sub = (m.sub || m.subTL || []).filter(function (x) { return x.muc === key; })[0];\n        if (sub) name = /^Đề/.test(sub.t) ? sub.t : name + \" · \" + sub.t;\n      }\n    }\n    if (!name) { key = \"\"; name = \"Tài liệu\"; }\n    name = name.replace(/^Đề HSG\\b/, \"Đề thi HSG\");\n    var href = \"/?lop=\" + encodeURIComponent(lop) + (key ? \"&muc=\" + encodeURIComponent(key) : \"\") + \"#tai-lieu\";\n    return BACKS = { href: href, text: (name + \" Toán \" + lop).toUpperCase() };\n  }\n  function backBtn(end) {\n    var mi = mucInfo(); if (!mi) return null;\n    return el(\"div\", { \"class\": \"xp-back-w\" + (end ? \" end\" : \"\") }, '<a class=\"xp-back\" href=\"' + esc(mi.href) + '\"><i>⟵</i><span>' + esc(mi.text) + (end ? \"<small>Xem thêm các tài liệu cùng mục</small>\" : \"\") + \"</span></a>\");\n  }\n  function mount() {\n    if (BOX ? document.body.contains(BOX) : (BACK && document.body.contains(BACK))) return;\n    var a = anchor(); if (!a) return;\n    if (!DATA.files.length) {           // không có PDF công khai: vẫn có nút quay về mục\n      if (!BACK) BACK = backBtn(false);\n      if (BACK) a.parentNode.insertBefore(BACK, a.nextSibling);\n      return;\n    }\n    if (!BOX) build();\n    a.parentNode.insertBefore(BOX, a.nextSibling);\n    fixButtons(); closeDriveModal();\n    if (!cur) open(pick());\n    quangCao();\n    if (!scrolled && location.hash === \"#xem-pdf\") { scrolled = true; setTimeout(function () { BOX.scrollIntoView({ block: \"start\", behavior: \"smooth\" }); }, 350); }\n  }\n  /* Ô quảng cáo AdSense trong khung đọc: dùng chung assets/quang-cao.js (tự ẩn khi chưa có mã AdSense) */\n  var qcDone = false;\n  function quangCao() {\n    if (!document.querySelector('script[src*=\"/assets/quang-cao.js\"]')) {\n      var s = document.createElement(\"script\"); s.src = \"/assets/quang-cao.js?v=81\"; s.defer = true;\n      s.onload = function () { document.dispatchEvent(new Event(\"bv:ready\")); };\n      document.head.appendChild(s); return;\n    }\n    if (!qcDone) { qcDone = true; setTimeout(function () { document.dispatchEvent(new Event(\"bv:ready\")); }, 50); }\n  }\n  function pick() {\n    var f = DATA.files;\n    for (var i = 0; i < f.length; i++) if (/Đáp án/.test(f[i].label)) return f[i];\n    return f[0];\n  }\n  function fixButtons() {\n    var list = document.querySelectorAll(\"#docDetail .dd-s a.btn-gold, main .btns a.btn-gold, main .cta a.btn-gold\");\n    for (var i = 0; i < list.length; i++) {\n      var a = list[i]; if (!/drive\\.google|docs\\.google/.test(a.getAttribute(\"href\") || \"\")) continue;\n      a.setAttribute(\"href\", \"#xem-pdf\"); a.removeAttribute(\"target\"); a.removeAttribute(\"rel\");\n      a.textContent = \"📖 Xem & tải PDF ngay bên dưới\";\n      a.addEventListener(\"click\", function (e) { e.preventDefault(); BOX.scrollIntoView({ block: \"start\", behavior: \"smooth\" }); });\n    }\n  }\n  function closeDriveModal() {\n    var m = $(\"#modal\"), f = $(\"#mFrame\");\n    if (m && m.classList.contains(\"open\") && f && /google\\.com/.test(f.getAttribute(\"src\") || \"\")) {\n      m.classList.remove(\"open\"); f.setAttribute(\"src\", \"about:blank\"); document.body.style.overflow = \"\";\n    }\n  }\n\n  function build() {\n    var tabs = DATA.files.map(function (f, i) { return '<button type=\"button\" class=\"xp-tab\" data-i=\"' + i + '\">' + esc(f.label) + \"</button>\"; }).join(\"\");\n    BOX = el(\"section\", { id: \"xem-pdf\", \"class\": \"xp\", \"aria-label\": \"Xem tài liệu PDF\" },\n      '<div class=\"ad-slot\" data-slot=\"pdf-top\"></div>'\n      + '<div class=\"xp-head\"><h2>📖 Đọc ngay trên web</h2><div class=\"xp-tabs\">' + (DATA.files.length > 1 ? tabs : \"\") + \"</div></div>\"\n      + '<div class=\"xp-frame\"><div class=\"xp-bar\">'\n      + '<button type=\"button\" data-a=\"prev\" title=\"Trang trước\" aria-label=\"Trang trước\">↑</button>'\n      + '<button type=\"button\" data-a=\"next\" title=\"Trang sau\" aria-label=\"Trang sau\">↓</button>'\n      + '<input class=\"xp-pg\" inputmode=\"numeric\" aria-label=\"Số trang\" value=\"1\"><span class=\"xp-n\">/ <b>–</b></span>'\n      + '<span class=\"xp-sp\"></span>'\n      + '<button type=\"button\" data-a=\"out\" title=\"Thu nhỏ\" aria-label=\"Thu nhỏ\">−</button>'\n      + '<select aria-label=\"Cỡ xem\" class=\"xp-hide-m\"><option value=\"fit\">Vừa khung</option><option value=\"0.75\">75%</option><option value=\"1\">100%</option><option value=\"1.25\">125%</option><option value=\"1.5\">150%</option><option value=\"2\">200%</option></select>'\n      + '<button type=\"button\" data-a=\"in\" title=\"Phóng to\" aria-label=\"Phóng to\">+</button>'\n      + '<button type=\"button\" data-a=\"print\" class=\"xp-hide-m\" title=\"In\" aria-label=\"In\">🖨</button>'\n      + '<a data-a=\"dl\" title=\"Tải về\" aria-label=\"Tải về\" download>⬇</a>'\n      + '<button type=\"button\" data-a=\"full\" title=\"Toàn màn hình\" aria-label=\"Toàn màn hình\">⛶</button>'\n      + '</div><div class=\"xp-pages\" tabindex=\"0\"></div></div>'\n      + '<a class=\"xp-dl\" download>📄 TẢI XUỐNG PDF</a>'\n      + '<p class=\"xp-note\">Tài liệu miễn phí của Th.S Nguyễn Văn Phùng · Zalo 0365.201.693 · toanthayphung.vn</p>'\n      + '<div class=\"ad-slot\" data-slot=\"pdf-bottom\"></div>');\n    var b1 = backBtn(false), b2 = backBtn(true);\n    if (b1) BOX.insertBefore(b1, $(\".xp-head\", BOX));\n    if (b2) BOX.insertBefore(b2, $('[data-slot=\"pdf-bottom\"]', BOX));\n    frame = $(\".xp-frame\", BOX); pagesEl = $(\".xp-pages\", BOX); pgInput = $(\".xp-pg\", BOX); nEl = $(\".xp-n b\", BOX);\n    zoomSel = $(\"select\", BOX); dlA = $('[data-a=\"dl\"]', BOX); barDl = $(\".xp-dl\", BOX);\n    BOX.addEventListener(\"click\", function (e) {\n      var t = e.target.closest(\"[data-i]\"); if (t) { open(DATA.files[+t.getAttribute(\"data-i\")]); return; }\n      var b = e.target.closest(\"[data-a]\"); if (!b) return;\n      var a = b.getAttribute(\"data-a\");\n      if (a === \"prev\") go(curPage() - 1); else if (a === \"next\") go(curPage() + 1);\n      else if (a === \"in\") setZoom(stepZoom(1)); else if (a === \"out\") setZoom(stepZoom(-1));\n      else if (a === \"full\") full(); else if (a === \"print\") printPdf();\n    });\n    zoomSel.addEventListener(\"change\", function () { setZoom(zoomSel.value); });\n    pgInput.addEventListener(\"change\", function () { go(parseInt(pgInput.value, 10) || 1); });\n    pgInput.addEventListener(\"focus\", function () { pgInput.select(); });\n    var st = 0; pagesEl.addEventListener(\"scroll\", function () { if (st) return; st = setTimeout(function () { st = 0; var p = curPage(); pgInput.value = p; if (cur) store(\"xp:\" + cur.id, p); }, 120); }, { passive: true });\n    var rt = 0; window.addEventListener(\"resize\", function () { clearTimeout(rt); rt = setTimeout(function () { if (zoom === \"fit\" && pdf) relayout(); }, 200); });\n    document.addEventListener(\"fullscreenchange\", function () { setTimeout(function () { if (pdf) relayout(); }, 100); });\n  }\n\n  var LIB = null;\n  function lib() {\n    if (!LIB) LIB = import(\"/pdf-api/lib/pdf.min.mjs\").then(function (m) { m.GlobalWorkerOptions.workerSrc = \"/pdf-api/lib/pdf.worker.min.mjs\"; return m; });\n    return LIB;\n  }\n  function msg(h) { pagesEl.innerHTML = '<div class=\"xp-msg\">' + h + \"</div>\"; }\n\n  function open(f) {\n    if (!f) return;\n    cur = f; var my = ++token;\n    var tb = BOX.querySelectorAll(\".xp-tab\"); for (var i = 0; i < tb.length; i++) tb[i].classList.toggle(\"on\", DATA.files[i] === f);\n    dlA.href = barDl.href = fileUrl(f, 1);\n    if (io) io.disconnect(); phs = []; queue = []; base = null; nEl.textContent = \"–\"; pgInput.value = 1;\n    var old = $(\".xp-resume\", BOX); if (old) old.remove();\n    if (pdf) { try { pdf.destroy(); } catch (e) { } pdf = null; }\n    msg(\"⏳ Đang mở tài liệu…\");\n    lib().then(function (L) {\n      return L.getDocument({ url: fileUrl(f), disableRange: true, disableStream: true, cMapUrl: CDN + \"cmaps/\", cMapPacked: true, standardFontDataUrl: CDN + \"standard_fonts/\", isEvalSupported: false }).promise;\n    }).then(function (doc) {\n      if (my !== token) { doc.destroy(); return; }\n      pdf = doc; nEl.textContent = doc.numPages;\n      return doc.getPage(1).then(function (p) { base = p.getViewport({ scale: 1 }); relayout(); resume(); });\n    }).catch(function (err) {\n      if (my !== token) return;\n      msg(\"Trình duyệt chưa mở được file này.<br><a href=\\\"https://drive.google.com/file/d/\" + esc(f.id) + \"/view\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Xem bằng Google Drive</a> · <a href=\\\"\" + fileUrl(f, 1) + \"\\\">Tải về máy</a>\");\n    });\n  }\n  function resume() {\n    var p = parseInt(store(\"xp:\" + cur.id) || \"0\", 10);\n    if (p > 1 && p <= pdf.numPages) {\n      var b = el(\"button\", { type: \"button\", \"class\": \"xp-resume\" }, \"▶ Đọc tiếp trang \" + p);\n      b.onclick = function () { go(p); b.remove(); };\n      frame.appendChild(b); setTimeout(function () { if (b.parentNode) b.remove(); }, 9000);\n    }\n  }\n  function scale() {\n    var w = Math.max(200, pagesEl.clientWidth - 24);\n    var fit = w / base.width;\n    return zoom === \"fit\" ? fit : Math.max(0.3, parseFloat(zoom)) * 96 / 72;\n  }\n  function stepZoom(d) {\n    var steps = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];\n    var now = scale() * 72 / 96, i;\n    if (d > 0) { for (i = 0; i < steps.length; i++) if (steps[i] > now + 0.01) return String(steps[i]); return \"3\"; }\n    for (i = steps.length - 1; i >= 0; i--) if (steps[i] < now - 0.01) return String(steps[i]); return \"0.5\";\n  }\n  function setZoom(z) {\n    zoom = z; var has = false;\n    for (var i = 0; i < zoomSel.options.length; i++) if (zoomSel.options[i].value === z) has = true;\n    if (!has) { var o = el(\"option\", { value: z }, Math.round(parseFloat(z) * 100) + \"%\"); zoomSel.appendChild(o); }\n    zoomSel.value = z; relayout();\n  }\n  function relayout() {\n    if (!pdf || !base) return;\n    var keep = curPage(), s = scale(), w = Math.floor(base.width * s), h = Math.floor(base.height * s);\n    if (io) io.disconnect(); queue = [];\n    pagesEl.innerHTML = \"\"; phs = [];\n    for (var i = 1; i <= pdf.numPages; i++) {\n      var d = el(\"div\", { \"class\": \"xp-page\", \"data-p\": i }, '<span class=\"xp-num\">' + i + \"</span>\");\n      d.style.width = w + \"px\"; d.style.height = h + \"px\"; d._s = 0;\n      pagesEl.appendChild(d); phs.push(d);\n    }\n    io = new IntersectionObserver(function (ents) {\n      ents.forEach(function (en) { if (en.isIntersecting) want(en.target); });\n    }, { root: pagesEl, rootMargin: \"900px 0px\" });\n    phs.forEach(function (d) { io.observe(d); });\n    if (keep > 1) go(keep, true);\n  }\n  function want(d) { var s = scale(); if (d._s === s || d._q) return; d._q = 1; queue.push(d); pump(); }\n  function pump() {\n    if (busy || !queue.length) return;\n    var d = queue.shift(), my = token; busy = true;\n    var n = +d.getAttribute(\"data-p\"), s = scale();\n    pdf.getPage(n).then(function (p) {\n      if (my !== token) return;\n      var vp = p.getViewport({ scale: s }), dpr = Math.min(window.devicePixelRatio || 1, 2);\n      var c = document.createElement(\"canvas\");\n      c.width = Math.floor(vp.width * dpr); c.height = Math.floor(vp.height * dpr);\n      d.style.width = Math.floor(vp.width) + \"px\"; d.style.height = Math.floor(vp.height) + \"px\";\n      return p.render({ canvasContext: c.getContext(\"2d\"), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise.then(function () {\n        if (my !== token) return;\n        var old = d.querySelector(\"canvas\"); if (old) old.remove();\n        d.insertBefore(c, d.firstChild); d._s = s;\n      });\n    }).catch(function () { }).then(function () { d._q = 0; busy = false; pump(); });\n  }\n  function curPage() {\n    if (!phs.length) return 1;\n    var y = pagesEl.scrollTop + pagesEl.clientHeight / 3;\n    for (var i = 0; i < phs.length; i++) if (phs[i].offsetTop + phs[i].offsetHeight > y) return i + 1;\n    return phs.length;\n  }\n  function go(n, quiet) {\n    if (!phs.length) return;\n    n = Math.max(1, Math.min(phs.length, n));\n    pagesEl.scrollTop = phs[n - 1].offsetTop - 10;\n    pgInput.value = n;\n  }\n  function full() {\n    if (document.fullscreenElement) { document.exitFullscreen(); return; }\n    if (frame.classList.contains(\"xp-full\")) { frame.classList.remove(\"xp-full\"); document.body.style.overflow = \"\"; setTimeout(relayout, 50); return; }\n    if (frame.requestFullscreen) { frame.requestFullscreen().catch(function () { fake(); }); } else fake();\n    function fake() { frame.classList.add(\"xp-full\"); document.body.style.overflow = \"hidden\"; setTimeout(relayout, 50); }\n  }\n  function printPdf() {\n    if (!cur) return;\n    fetch(fileUrl(cur)).then(function (r) { return r.blob(); }).then(function (b) {\n      var u = URL.createObjectURL(new Blob([b], { type: \"application/pdf\" }));\n      var f = el(\"iframe\", { style: \"position:fixed;right:0;bottom:0;width:0;height:0;border:0\", title: \"In\" });\n      f.onload = function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(u, \"_blank\"); } };\n      f.src = u; document.body.appendChild(f);\n      setTimeout(function () { f.remove(); URL.revokeObjectURL(u); }, 120000);\n    });\n  }\n})();\n";
