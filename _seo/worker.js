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
const IMG = SITE + "/assets/thay-phung.jpg";
const CACHE_SEC = 300;            // Google chỉ cập nhật bản công bố ~5 phút/lần
const INDEX_VER = "v10";   // bản 129 (29/11/2026): link cũ sau đợt đổi tên 28/11 chuyển 301 sang link mới
// (v9) bản SEO 27/11/2026: rút gọn tiêu đề, tách CSS/JS dùng chung, ảnh có kích thước   // bản 82: đổi số để xoá bộ nhớ đệm trang cũ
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
  let inParen = 0, nameRun = false, first = true, afterColon = false, lastUp = false;
  const out = [];
  for (const t of toks) {
    if (!t) continue;
    if (/^\s+$/.test(t)) { out.push(t); continue; }
    if (t === "(") { inParen++; out.push(t); continue; }
    if (t === ")") { inParen = Math.max(0, inParen - 1); nameRun = false; out.push(t); continue; }
    if (/^[–—:,;\/\-]$/.test(t)) { if (!/^[-–—]$/.test(t) || !lastUp) nameRun = false; if (t === ":") afterColon = true; out.push(t); continue; }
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
    first = false; afterColon = false; lastUp = /^[A-ZÀ-ÝĂÂĐÊÔƠƯẠ-Ỹ]/.test(w);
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
    const [ten, lop, cd, loai0, link, ngay, mota, word] = c;
    if (!ten) return;
    out.push({ i, ten, lop: String(lop || "").replace(/[^0-9]/g, ""), cd: cd || "", loai: doiLoai(loai0 || ""), loai0: loai0 || "", link: link || "", d: isoDate(ngay), mota: mota || "", word: word || "" });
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
  if (["iii", "3", "tln", "traloingan", "dien"].includes(p)) return "III"; if (["iv", "4", "tl", "tuluan", "tucham"].includes(p)) return "IV";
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
    else { const p7 = r[7], pp = p7 ? normPart(p7) : ""; if (pp) e.n++; if (pp === "IV") e.iv = 1; }
  }
  const out = list.filter(e => e.n);
  out.forEach(e => { e.ten = e.ten || ("Đề " + e.ma); e.tg = e.tg || 90; e.slug = slugify(e.ten); });
  const used = {}; out.forEach(e => { let k = e.slug, j = 2; while (used[k]) k = e.slug + "-" + (j++); used[k] = 1; e.slug = k; });
  const tuLuan = e => / tu luan | phan iv | 4 phan | tren giay | bai tu luan /.test(" " + norm((e.note || "") + " " + (e.ten || "") + " " + (e.ct || "")).replace(/[^a-z0-9]+/g, " ") + " ");
  return out.filter(e => !tuLuan(e) || e.iv).map(({ ma, ten, lop, tg, d, n, slug }) => ({ ma, ten, lop, tg, d, n, slug }));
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
/* Bản SEO 27/11/2026: Google chỉ hiện ~60 ký tự tiêu đề -> rút gọn thông minh, giữ phần phân biệt cuối (Giải chi tiết / Làm online) */
const TITLE_MAX = 68, BRAND = " | Toán Thầy Phùng";
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu;
const TAILS = [[/\s*[–-]?\s*có lời giải chi tiết$/i, " – Giải chi tiết"], [/\s*[–-]\s*Đề online, chấm điểm ngay$/i, " – Làm online"], [/\s*[–-]\s*Giải chi tiết$/, " – Giải chi tiết"], [/\s*[–-]\s*Làm online$/, " – Làm online"], [/\s*[–-]?\s*có lời giải$/i, " – Có lời giải"]];   // 2 dòng cuối: gọi lại lần 2 vẫn giữ đuôi
const SHORT = [[/\s*[–-]\s*Mã\s+\d\w*/g, ""], [/Đề kiểm tra (cuối )?học kì (I|1)\b(?!I)/gi, "Đề HK1"], [/Đề kiểm tra (cuối )?học kì (II|2)\b/gi, "Đề HK2"], [/\bgiữa (học )?kì (I|1)\b(?!I)/gi, "GHK1"], [/\bgiữa (học )?kì (II|2)\b/gi, "GHK2"],
  [/\bhọc kì (I|1)\b(?!I)/gi, "HK1"], [/\bhọc kì (II|2)\b/gi, "HK2"], [/\bnăm (\d{4})/gi, "$1"], [/\b(TH|THCS|THPT)(\s*[–&-]\s*(TH|THCS|THPT))+\s+/g, ""], [/\s*[–-]\s*Mã đề\s*\w+/gi, ""], [/\s*\(?\bmã đề\s*\w+\)?/gi, ""], [/Trung học phổ thông/gi, "THPT"], [/Trung học cơ sở/gi, "THCS"], [/tốt nghiệp THPT/gi, "TN THPT"],
  [/\bliên trường (THPT )?chuyên\b/gi, "Chuyên"], [/\bTHPT [Cc]huyên\b/g, "Chuyên"], [/\bTrường (THPT|THCS)\b/gi, "$1"], [/\bnăm học\s*/gi, ""], [/\bmôn Toán\b/gi, "Toán"],
  [/\s*\((\d{4})\s*[–-]\s*(\d{4})\)/g, " $1-$2"], [/(\d{4})\s*[–-]\s*(\d{4})/g, "$1-$2"], [/\bThành phố\b/g, "TP"], [/\bTỉnh\s+/g, ""], [/^Đề thi thử\b/, "Thi thử"],
  [/\s*\(([^()]{2,30})\)\s*$/, " $1"], [/\s*\(([^()]{2,30})\)/g, ""]];
const clen = t => [...t].length;
function cutWords(t, n) { if (clen(t) <= n) return t; let x = [...t].slice(0, n + 1).join(""); x = x.replace(/\s+\S*$/, ""); return x.replace(/[\s–\-,:;(]+$/, "").replace(/\(([^)]*)$/, "$1").trim(); }
/* bản 243: (1) tiêu đề sau rút gọn mà phần chính quá ngắn (vd chỉ còn "Chuyên đề VDC số 5") -> ghép lại phần chủ đề bị cắt;
   (2) giữ lại các mốc phân biệt (mức 7 điểm, đề 1, mã đề 101, lần 2) để các đề cùng bộ không trùng tiêu đề */
function seoTitle(t) {
  const goc = String(t || "").replace(EMOJI, "").replace(/\s+/g, " ").trim();
  let r = seoTitle0(goc);
  const tailOf = s => (s.match(/ – (Giải chi tiết|Làm online|Có lời giải)$/) || [""])[0];
  let tail = tailOf(r), head = tail ? r.slice(0, -tail.length) : r;
  if (head.endsWith(BRAND)) return r;
  const low = s => s.toLowerCase();
  const moc = [...goc.matchAll(/(?<=^|[\s(])(mức\s*\d[\d\s,+–-]*(?:\s*điểm)?|mã đề\s*\w+|đề\s*\d+(?![\d\/-])|lần\s*\d+)/gi)].map(x => x[1].replace(/[\s,+–-]+$/, "").trim())
    .filter((x, k, a) => a.indexOf(x) === k && !low(head).includes(low(x)));
  if (clen(head) < 32 && clen(goc) > clen(r)) {
    let rest = goc.replace(BRAND, "");
    for (const [re] of TAILS) rest = rest.replace(re, "");
    const k = rest.indexOf(head);
    rest = (k >= 0 ? rest.slice(k + head.length) : "").replace(/^\s*[–:-]\s*/, "").trim();
    if (rest) head = head + " – " + cutWords(rest, Math.max(18, TITLE_MAX - clen(head + " – " + tail)));
  }
  if (moc.length) {
    const them = " – " + moc.join(" · "), budget = TITLE_MAX + 8 - clen(them + tail);
    if (clen(head) > budget) head = cutWords(head, Math.max(24, budget));
    head = head + them;
  }
  return head + tail;
}
function seoTitle0(t) {
  t = String(t || "").replace(EMOJI, "").replace(/\s+/g, " ").trim();
  if (clen(t) <= TITLE_MAX) return t;
  if (clen(t) <= TITLE_MAX + 8 && !t.endsWith(BRAND) && !/Đề online, chấm điểm ngay$|có lời giải( chi tiết)?$/i.test(t)) return t;   // đã gọn (vd. gọi lần 2) -> giữ nguyên
  let base = t.endsWith(BRAND) ? t.slice(0, -BRAND.length).trim() : t, tail = "";
  for (const [re, sh] of TAILS) if (re.test(base)) { base = base.replace(re, ""); tail = sh; break; }
  if (clen(base + tail + BRAND) <= TITLE_MAX) return base + tail + BRAND;
  if (clen(base + tail) <= TITLE_MAX) return base + tail;
  for (const [re, sh] of SHORT) { base = base.replace(re, sh).replace(/\s+/g, " ").trim(); if (clen(base + tail) <= TITLE_MAX) return base + tail; }
  // còn dài: bỏ dần các đoạn phụ (không chứa số, tên trường, số đề) từ phía sau
  const KEEP = /\d|THPT|THCS|chuyên|trường|sở|đề số|chương|bài|mức|mã đề|lần/i;   // bản 243: không phân biệt hoa thường
  let segs = base.split(" – ");
  for (let k = segs.length - 1; k > 0 && clen(segs.join(" – ") + tail) > TITLE_MAX; k--) if (!KEEP.test(segs[k])) segs.splice(k, 1);
  base = segs.join(" – ");
  if (clen(base + tail) <= TITLE_MAX + 8) return base + tail;
  // vẫn dài: rút ngắn đoạn ĐẦU (tên chủ đề dài), giữ nguyên các đoạn phân biệt phía sau (lớp, mức, số đề…)
  const rest = segs.slice(1).map(x => " – " + x).join(""), budget = TITLE_MAX + 8 - clen(rest + tail);
  if (tail === " – Có lời giải" && clen(base) <= TITLE_MAX + 8) return base;   // bài viết: bỏ đuôi phụ thay vì cắt giữa câu
  if (segs.length > 1 && budget >= 24) return cutWords(segs[0], budget) + rest + tail;
  return cutWords(base, TITLE_MAX + 8 - clen(tail)) + tail;
}
/* Ảnh chia sẻ đang nằm trên Google Drive -> phục vụ qua tên miền của web (không sợ Drive đổi link hay chặn lượt tải) */
const ogImg = u => { const m = String(u || "").match(/^https:\/\/lh3\.googleusercontent\.com\/d\/([\w-]{10,})/); return m ? SITE + "/pdf-api/anh/" + m[1] + ".jpg" : u; };
function headTags(o) {
  const t = [
    `<title>${esc(seoTitle(o.title))}</title>`,
    `<meta name="description" content="${esc(o.desc)}">`,
    o.kw ? `<meta name="keywords" content="${esc(o.kw)}">` : "",
    `<meta name="robots" content="${o.noindex ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1"}">`,
    o.canonical ? `<link rel="canonical" href="${esc(o.canonical)}">` : "",
    `<meta property="og:type" content="${o.ogType || "article"}">`,
    `<meta property="og:title" content="${esc(o.ogTitle || o.title)}">`,
    `<meta property="og:description" content="${esc(o.desc)}">`,
    o.canonical ? `<meta property="og:url" content="${esc(o.canonical)}">` : "",
    `<meta property="og:image" content="${esc(ogImg(o.image) || IMG)}">`,
    `<meta property="og:image:alt" content="${esc(o.ogTitle || o.title)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(o.ogTitle || o.title)}">`,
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
const FANPAGE = "https://www.facebook.com/GiaovientoantaiHaNoi";
/* Thầy ra trường tháng 5/2010 -> số năm kinh nghiệm tự cộng mỗi năm (tính theo giờ Việt Nam) */
function namKN() { const d = new Date(Date.now() + 7 * 3600e3); return d.getUTCFullYear() - 2010 - (d.getUTCMonth() + 1 < 5 ? 1 : 0); }
const DHSP = { "@type": "CollegeOrUniversity", "name": "Trường Đại học Sư phạm Hà Nội", "url": "https://hnue.edu.vn" };
const PERSON = { "@type": "Person", "name": AUTHOR, "url": SITE + "/gioi-thieu/", "telephone": "+84365201693", "jobTitle": "Giáo viên Toán THCS – THPT", "honorificPrefix": "Th.S", "image": IMG, "sameAs": [FANPAGE], "alumniOf": DHSP, "knowsAbout": ["Toán THCS", "Toán THPT", "Ôn thi tốt nghiệp THPT", "Ôn thi vào lớp 10", "Bồi dưỡng học sinh giỏi Toán"] };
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
function docDesc(d) { return d.mota || `${niceTitle(d.ten)} – tài liệu Toán ${d.lop ? "lớp " + d.lop : ""} có lời giải chi tiết của ${AUTHOR}, tải PDF miễn phí; bản Word dành cho thành viên.`; }
function docBody(d, all, ndHtml, ex) {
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
      <div class="btns">${xem}${ex ? `<a class="btn btn-line" href="/luyen-de/${esc(ex.slug)}">📝 Làm đề online</a>` : ""}<a class="btn btn-line" href="/#dang-ky">Đăng ký học</a><a class="btn btn-line" href="https://zalo.me/0365201693" target="_blank" rel="noopener">Zalo 0365.201.693</a></div>
    </div>
    <figure><div class="cover"><span class="pill">${esc([d.lop ? "Lớp " + d.lop : "", d.loai].filter(Boolean).join(" · ") || "Tài liệu Toán")}</span><div class="ct">${esc(d.ten)}</div><div class="ph"><img src="/assets/thay-phung.jpg" alt="${esc(AUTHOR)}"></div><div class="bot"><span>Th.S Nguyễn Văn Phùng · 0365.201.693</span><span>toanthayphung.vn</span></div></div>
      <figcaption>${d.d ? "Đăng ngày " + vnDate(d.d) + " · " : ""}${esc([lopTxt, d.loai].filter(Boolean).join(" · "))}</figcaption></figure>
  </section>
  ${ndHtml || ""}
  <section class="gw-wrap"><div data-goi-word><p><b>📝 File Word:</b> sở hữu toàn bộ file Word (Toán 6–12) chỉ 500.000đ/năm – <a href="/#goi-word">đăng ký gói Word</a> hoặc nhắn Zalo 0365.201.693.</p></div></section>
  <article>
    ${ex ? `<p class="cta" style="padding:14px 18px"><strong>Làm đề online:</strong> <a href="/luyen-de/${esc(ex.slug)}">${esc(viCase(ex.ten))}</a> – ${ex.n} câu, ${ex.tg} phút, nộp bài là có điểm ngay.</p>` : ""}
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
  return `<section class="seo-more" style="max-width:1040px;margin:30px auto 0;padding:0 20px"><h2 style="font-family:'Playfair Display',serif;color:#0b1f3a;font-size:22px;margin-bottom:10px">Tài liệu Toán ${esc(d.lop)} mới cập nhật</h2><ul style="padding-left:20px;line-height:1.9">${list.map(x => `<li><a href="/tai-lieu/${esc(x.slug)}" style="color:#0b1f3a">${esc(niceTitle(x.ten).replace(/ – có lời giải chi tiết$/, ""))}</a></li>`).join("")}</ul><p style="margin-top:8px"><a href="/toan-${esc(d.lop)}/" style="color:#0b1f3a;font-weight:700">Xem tất cả đề thi, tài liệu Toán ${esc(d.lop)} →</a> · <a href="/tai-lieu/" style="color:#0b1f3a">Kho tài liệu Toán 6–12</a> · <a href="/luyen-de/" style="color:#0b1f3a">Luyện đề online</a></p></section>`;
}
function renderDoc(base, d, all, ndHtml, ex) {
  const url = SITE + "/tai-lieu/" + d.slug;
  const prev = oldMeta(base, "og:url") === url || (base.includes(`rel="canonical" href="${url}"`));
  const fresh = niceTitle(d.ten) + " | Toán Thầy Phùng", ot = unesc(oldTitle(base));
  const title = prev && ot && !/^Tài liệu Toán \|/.test(ot) && norm(ot) !== norm(fresh) ? ot : fresh;   // bản 84: tiêu đề cũ chỉ khác chữ hoa/thường -> dùng bản viết hoa đúng tên riêng
  const desc = cut(prev && oldMeta(base, "description") ? unesc(oldMeta(base, "description")) : docDesc(d), 160);
  const nd = noiDung(d);
  const ld = [
    crumbs([["Trang chủ", SITE + "/"], [d.lop ? "Toán " + d.lop : "Tài liệu", d.lop ? SITE + "/toan-" + d.lop + "/" : SITE + "/#tai-lieu"], [niceTitle(d.ten), url]]),
    { "@context": "https://schema.org", "@type": "LearningResource", "name": niceTitle(d.ten), "headline": niceTitle(d.ten), "description": desc, "url": url, "image": IMG, "inLanguage": "vi", "isAccessibleForFree": true,
      "learningResourceType": d.loai || "Tài liệu", "educationalLevel": d.lop ? "Lớp " + d.lop : "THCS – THPT", "about": d.cd || "Toán học", "datePublished": d.d || undefined, "dateModified": d.d || undefined, "author": PERSON, "publisher": ORG },
  ];
  let html = putHead(base, { title, desc, canonical: url, ogTitle: niceTitle(d.ten), date: d.d, ld }, { dropLd: true });
  // nội dung dựng sẵn
  html = html.replace(/<main class="wrap" id="app">[\s\S]*?<\/main>/, `<main class="wrap" id="app">${docBody(d, all, ndHtml, ex)}</main>`);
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
  for (const s of [slug].concat(LINK_CU[slug] || [])) {   // bản 129: tài liệu đã đổi tên -> tìm đoạn trích theo tên cũ
    try {
      const r = await fetch(SITE + "/nd/" + encodeURIComponent(s), { cf: { cacheTtl: 3600, cacheEverything: true } });
      if (r.ok) { const t = await r.text(); if (ND_OK(t)) return t; }
    } catch (e) { }
  }
  try { return await ndFromDrive(d); } catch (e) { return ""; }
}


/* ------------------------------ SEO bản 84 (27/11/2026) ------------------------------ */
const GEN_TOK = new Set("giai chi tiet de thi thu kiem tra toan ma lop nam hoc va co loi dap an mon phut cau tn thpt thcs truong so gd dt the online lan bo kem ks".split(" "));
const slugNorm = s => ("-" + String(s || "") + "-").replace(/-giua-(hoc-)?k[iy]-(i|1)-/g, "-ghk1-").replace(/-giua-(hoc-)?k[iy]-(ii|2)-/g, "-ghk2-").replace(/-(cuoi-)?(hoc-)?k[iy]-(i|1)-/g, "-hk1-").replace(/-(cuoi-)?(hoc-)?k[iy]-(ii|2)-/g, "-hk2-").replace(/-khao-sat-chat-luong-|-kscl-/g, "-ks-");
const keyToks = slug => slugNorm(slug).split("-").filter(t => t && !GEN_TOK.has(t) && !/^\d+$/.test(t));
function bestMatch(item, list) {
  const a = keyToks(item.slug); if (a.length < 2) return null;
  let best = null, bs = 0;
  for (const x of list) {
    if (item.lop && x.lop && item.lop !== x.lop) continue;
    const b = keyToks(x.slug); if (b.length < 2) continue;
    const sa = (item.slug.match(/(?:^|-)so-(\d+)(?:-|$)/) || [])[1], sb = (x.slug.match(/(?:^|-)so-(\d+)(?:-|$)/) || [])[1];
    if (sa && sb && +sa !== +sb) continue;                                   // đề số 01 ≠ đề số 02
    const ya = item.slug.match(/20\d\d/g) || [], yb = x.slug.match(/20\d\d/g) || [];
    if (ya.length && yb.length && !ya.some(y => yb.includes(y))) continue;   // khác năm học
    const pool = b.slice(); let k = 0; a.forEach(t => { const j = pool.indexOf(t); if (j >= 0) { k++; pool.splice(j, 1); } });   // đếm cả số lần lặp (Quảng Trị – Quảng Trị)
    const sc = k / Math.min(a.length, b.length);
    if ((k >= 3 || (k >= 2 && k === a.length && k === b.length)) && sc >= 0.75 && sc > bs) { bs = sc; best = x; }
  }
  return best;
}
const FONT_ALL = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap";
function tidyHead(h) {   // bỏ CSS tải trùng (KaTeX 2 lần, phông chữ 2 lần) -> trang nhẹ hơn
  const seen = new Set(); let font = false;   // bản SEO 27/11: chỉ xét thẻ của trang, không sửa chuỗi trong mã JavaScript (vd. cửa sổ in đề)
  return h.split(/(<script\b[\s\S]*?<\/script>)/i).map((part, i) => i % 2 ? part : part.replace(/<link\b[^>]*rel="stylesheet"[^>]*>/g, m => {
    const href = (m.match(/href="([^"]+)"/) || [])[1] || "";
    if (/fonts\.googleapis\.com\/css2\?family=Be\+Vietnam\+Pro/.test(href) && /Playfair/.test(href)) { if (font) return ""; font = true; return `<link href="${FONT_ALL.replace(/&/g, "&amp;")}" rel="stylesheet">`; }
    if (seen.has(href)) return ""; seen.add(href); return m;
  })).join("");
}
function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
async function examQs(ctx, ma) {
  const key = new Request(SITE + "/__seo_qs_" + INDEX_VER + "/" + encodeURIComponent(ma));
  const hit = await caches.default.match(key);
  if (hit) return hit.json();
  let rows = [];
  try { rows = (await gviz(GID.ld, `select H,I,J,K,L,M,N,R,S where A='${String(ma).replace(/'/g, "")}'`)).slice(1); } catch (e) { rows = []; }
  const qs = rows.map(r => ({ p: normPart(r[0] || ""), c: (r[1] || "").trim(), t: (r[2] || "").trim(), o: [r[3], r[4], r[5], r[6]].map(x => (x || "").trim()), m: (r[7] || "").trim(), d: (r[8] || "").trim() })).filter(q => q.p && q.t);
  ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(qs), { headers: { "content-type": "application/json", "cache-control": "public, max-age=" + (qs.length ? 3600 : 300) } })));
  return qs;
}
const PART_NAME = { I: "Phần I. Trắc nghiệm nhiều phương án lựa chọn", II: "Phần II. Trắc nghiệm đúng – sai", III: "Phần III. Trắc nghiệm trả lời ngắn", IV: "Phần IV. Bài làm ra giấy – tự chấm theo lời giải" };
const SX_CSS = '<style>.sx{max-width:1040px;margin:28px auto 6px;padding:24px 26px;background:#fff;border:1px solid #e8dcb8;border-radius:14px;line-height:1.75;color:#1f2937;box-shadow:0 8px 22px rgba(11,31,58,.06)}.sx h2{font-family:"Playfair Display",serif;color:#0b1f3a;font-size:24px;margin:4px 0 10px}.sx h3{color:#0b1f3a;font-size:18px;margin:20px 0 6px;padding-left:10px;border-left:4px solid #d4af37}.sx p{margin:6px 0}.sx ul{margin:6px 0 8px 20px}.sx .q b{color:#0b1f3a}.sx .op{list-style:none;margin:2px 0 10px;padding:0 0 0 14px;display:flex;flex-wrap:wrap;gap:2px 26px}.sx .op li{min-width:40%}.sx .btns{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}.sx .note{color:#5b6886;font-size:14.5px}.sx .lk{columns:2;column-gap:28px}.sx .lk li{break-inside:avoid;margin-bottom:4px}.sx a{color:#0b1f3a}@media(max-width:640px){.sx{padding:16px 14px}.sx h2{font-size:21px}.sx .op li{min-width:100%}.sx .lk{columns:1}}</style>';
const KATEX_RUN = '<script>(function(){function go(){var e=document.getElementById("gioi-thieu-de");if(!e)return;if(!window.renderMathInElement)return setTimeout(go,400);if(e.dataset.km)return;e.dataset.km=1;renderMathInElement(e,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();</script>';
function heroSwap(html, eyebrow, h1, lead) {
  let done = false;
  return html.replace(/(<div class="hero" id="trang-chu">[\s\S]*?)<div class="eyebrow">[\s\S]*?<\/div>(\s*)<h1>[\s\S]*?<\/h1>(\s*)<p class="lead">[\s\S]*?<\/p>/, (m, a, s1, s2) => { done = true;
    return `${a}<div class="eyebrow">${esc(eyebrow)}</div>${s1}<h1 style="font-size:clamp(26px,3.6vw,42px)">${esc(h1)}</h1>${s2}<p class="lead">${esc(lead)}</p>`; });
}
function insertAfterHero(html, block) {
  const i = html.indexOf('<section id="tin-tuc"');
  return i < 0 ? html.replace(/<\/main>|<footer/, x => block + x) : html.slice(0, i) + block + "\n" + html.slice(i);
}

/* ------------------------------ trang LUYỆN ĐỀ ONLINE ------------------------------ */
function renderExam(home, e, qs, doc, others) {
  const url = SITE + "/luyen-de/" + e.slug;
  const name = viCase(e.ten);
  const title = `${name} – Đề online, chấm điểm ngay | Toán Thầy Phùng`;
  const desc = cut(`Làm bài online ${name}: ${e.n} câu, ${e.tg} phút, nộp bài là có điểm và lời giải chi tiết từng câu. Miễn phí – ${AUTHOR}.`, 160);
  const ld = [
    crumbs([["Trang chủ", SITE + "/"], [e.lop ? "Toán " + e.lop : "Đề online", e.lop ? SITE + "/toan-" + e.lop + "/" : SITE + "/#luyen-de"], [name, url]]),
    { "@context": "https://schema.org", "@type": "Quiz", "name": name, "description": desc, "url": url, "inLanguage": "vi", "isAccessibleForFree": true, "educationalLevel": e.lop ? "Lớp " + e.lop : undefined,
      "learningResourceType": "Đề kiểm tra trực tuyến", "timeRequired": "PT" + Math.round(e.tg) + "M", "about": { "@type": "Thing", "name": "Toán " + (e.lop || "") }, "datePublished": e.d || undefined, "author": PERSON, "publisher": ORG, "image": IMG }
  ];
  let html = putHead(home, { title, desc, canonical: url, ogTitle: name + " – Đề online", ogType: "website", date: e.d, ld }, { dropLd: true });
  return heroSwap(insertAfterHero(html, examSection(e, name, qs || [], doc, others || [])), `Đề online · Toán ${e.lop || "6–12"} · ${e.n} câu · ${e.tg} phút`, name, `Làm bài trực tuyến, nộp bài là có điểm ngay, xem lời giải chi tiết từng bước và báo cáo năng lực – hoàn toàn miễn phí.`);
}
function examSection(e, name, qs, doc, others) {
  const cnt = { I: 0, II: 0, III: 0, IV: 0 }; qs.forEach(q => cnt[q.p]++);
  const mang = [...new Set(qs.map(q => q.m).filter(Boolean))].slice(0, 12), dang = [...new Set(qs.map(q => q.d).filter(Boolean))].slice(0, 16);
  const ct = ["I", "II", "III"].filter(p => cnt[p]).map(p => `<li><strong>${PART_NAME[p].split(".")[0]}</strong> – ${cnt[p]} câu ${p === "I" ? "trắc nghiệm nhiều phương án lựa chọn" : p === "II" ? "đúng – sai, mỗi câu 4 ý a), b), c), d)" : "trả lời ngắn"}.</li>`).join("");
  let body = "", cur = "", no = 0;
  qs.forEach(q => {
    if (q.p !== cur) { cur = q.p; no = 0; body += `<h3>${PART_NAME[q.p]}</h3>`; }
    no++; const c = /^\d+$/.test(q.c) ? q.c : String(no);
    body += `<p class="q"><b>Câu ${esc(c)}.</b> ${esc(q.t)}</p>`;
    const o = q.o.filter(Boolean);
    if (q.p === "I" && o.length === 4) {   // đảo thứ tự phương án cố định theo đề (web cũng đảo khi làm bài)
      const rnd = seeded(e.slug + "|" + q.p + no), idx = [0, 1, 2, 3];
      for (let k = 3; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      body += `<ul class="op">${idx.map((x, k) => `<li><b>${"ABCD"[k]}.</b> ${esc(o[x])}</li>`).join("")}</ul>`;
    } else if (q.p === "II" && o.length) body += `<ul class="op" style="display:block">${o.map((x, k) => `<li><b>${"abcd"[k]})</b> ${esc(x)}</li>`).join("")}</ul>`;
  });
  const btns = `<div class="btns"><a class="btn btn-gold" href="/luyen-de/${esc(e.slug)}">📝 Làm đề ngay – chấm điểm tức thì</a>${doc ? `<a class="btn btn-line" href="/tai-lieu/${esc(doc.slug)}">📄 Xem đề + lời giải chi tiết (PDF)</a>` : ""}<a class="btn btn-line" href="/luyen-de/">Tất cả đề online</a></div>`;
  const more = others.length ? `<h2>Đề online Toán ${esc(e.lop || "")} khác</h2><ul class="lk">${others.map(x => `<li><a href="/luyen-de/${esc(x.slug)}">${esc(viCase(x.ten))}</a></li>`).join("")}</ul><p><a href="${e.lop ? "/toan-" + esc(e.lop) + "/" : "/luyen-de/"}"><strong>Xem tất cả đề thi, tài liệu Toán ${esc(e.lop || "6–12")} →</strong></a></p>` : "";
  return `${SX_CSS}<section class="sx" id="gioi-thieu-de"><h2>Giới thiệu đề</h2>
<p><strong>${esc(name)}</strong> gồm ${e.n} câu, thời gian làm bài ${e.tg} phút. Các em làm bài trực tiếp trên web toanthayphung.vn: nộp bài là có điểm ngay, xem lời giải chi tiết từng bước của ${AUTHOR} và báo cáo năng lực theo từng mảng kiến thức, hoàn toàn miễn phí.</p>
${ct ? `<ul>${ct}</ul>` : ""}${mang.length ? `<p><strong>Mảng kiến thức trong đề:</strong> ${esc(mang.join(", "))}.</p>` : ""}${dang.length ? `<p><strong>Các dạng bài:</strong> ${esc(dang.join("; "))}.</p>` : ""}
${btns}
${body ? `<h2>Nội dung ${/^đề/i.test(name) ? esc(name.charAt(0).toLowerCase() + name.slice(1)) : "đề " + esc(name)}</h2>${body}<p class="note"><em>Hình vẽ (nếu có), đáp án và lời giải chi tiết từng câu hiện ra khi các em làm bài và nộp bài trên web.</em></p>${btns}` : ""}
${more}</section>${body ? KATEX_RUN : ""}`;
}

/* ------------------------------ BÀI VIẾT ------------------------------ */
function renderPost(base, a, posts) {
  const url = SITE + "/bai-viet/" + a.slug + "/";
  const faqs = String(a.faq || "").split(/\n+/).map(l => { const p = l.split("||"); return p.length > 1 ? { q: p[0].trim(), a: p.slice(1).join("||").trim() } : null; }).filter(Boolean);
  let k = 0, toc = "";
  let body = String(a.html || "").replace(/<(\/?)h1(\s[^>]*)?>/gi, "<$1h2$2>").replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (m, attrs, inner) => {
    k++; attrs = attrs || ""; let id = (attrs.match(/\sid="([^"]+)"/) || [])[1];
    if (!id) { id = "muc-" + k; attrs += ` id="${id}"`; }
    toc += `<li><a href="#${id}">${esc(inner.replace(/<[^>]+>/g, ""))}</a></li>`;
    return (k === 3 ? '<div class="ad-slot" data-slot="mid"></div>' : "") + `<h2${attrs}>${inner}</h2>`;
  });
  const others = posts.filter(x => x.slug !== a.slug).slice(0, 6).map(x => `<li><a href="/bai-viet/${esc(x.slug)}/">${esc(x.ten)}</a></li>`).join("");
  const tl = a.tl ? `<div class="dl"><b>📥 Tải tài liệu của bài viết</b><p>Bản PDF (in ngay) – miễn phí. Bản Word sửa được dành cho thành viên gói Word.</p><a class="btn btn-gold" href="${esc(a.tl)}" target="_blank" rel="noopener">⬇ Tải Word + PDF</a></div>` : "";
  const inner =
    `<div class="crumb"><a href="/">Trang chủ</a> › <a href="/bai-viet/">Bài viết</a> › ${esc(a.cm)}</div>` +
    `<div class="hero"><span class="tag">${esc(a.cm)}${a.lop ? " · Lớp " + esc(a.lop) : ""}</span><h1>${esc(a.ten)}</h1><p class="lead">${a.lead || esc(a.mota)}</p>` +
    `<div class="meta"><span>✍ Tác giả: <b>${AUTHOR}</b></span><span>📅 Cập nhật: ${esc(vnDate(a.d) || a.ngay)}</span>${a.phut ? `<span>⏱ ${esc(a.phut)} phút đọc</span>` : ""}</div></div>` +
    `<div class="layout"><article>${k > 2 ? `<div class="toc"><b>Nội dung bài viết</b><ul>${toc}${faqs.length ? '<li><a href="#hoi-dap">Câu hỏi thường gặp</a></li>' : ""}</ul></div>` : ""}${tl}` +
    `<div class="ad-slot" data-slot="top"></div><div id="bvBody"><div>${body}</div></div>` +
    (faqs.length ? `<h2 id="hoi-dap">Câu hỏi thường gặp</h2><div class="faq">${faqs.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>` : "") +
    `<div class="cta"><b>Luyện tập ngay để nhớ lâu</b><p>Làm đề online có chấm điểm tức thì, lời giải chi tiết từng bước và báo cáo năng lực – hoàn toàn miễn phí.</p><div class="btns"><a class="btn btn-gold" href="/luyen-de/">Đề online</a><a class="btn btn-line" href="/tai-lieu/">Tải tài liệu miễn phí</a></div></div>` +
    `<div class="ad-slot" data-slot="bottom"></div>` +
    `<div class="author"><img src="/assets/thay-phung.jpg" alt="${AUTHOR}" width="62" height="62"><p><b>${AUTHOR}</b> – giáo viên Toán THCS và THPT, ${namKN()} năm kinh nghiệm, cựu sinh viên Khoa Toán – Tin, Trường ĐHSP Hà Nội; biên soạn tài liệu và đề luyện tập theo chương trình SGK mới. Liên hệ học Online + Offline: Zalo <a href="https://zalo.me/0365201693">0365.201.693</a>.</p></div>` +
    `</article><aside class="side"><div class="box"><h4>Bài viết khác</h4><ul>${others}</ul></div><div class="box"><h4>Đề online</h4><p style="font-size:14.5px;color:var(--muted);margin-bottom:10px">Làm đề có tính giờ, chấm điểm ngay, xem lời giải từng bước.</p><a class="btn btn-gold" href="/luyen-de/">Vào luyện đề</a></div><div class="ad-slot" data-slot="side"></div></aside></div>`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", "headline": cut(a.ten, 110), "name": a.ten, "description": a.mota, "author": PERSON, "publisher": ORG, "datePublished": a.d || undefined, "dateModified": a.d || undefined, "mainEntityOfPage": url, "image": ogImg(a.anh) || IMG, "inLanguage": "vi", "keywords": a.kw || undefined },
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
  const lead = `Tổng hợp ${docs.length} tài liệu (đề thi, đề kiểm tra, đề cương, chuyên đề, bài tập)${exams.length ? ` và ${exams.length} đề online` : ""} Toán ${lop}. Mỗi đề được Th.S Nguyễn Văn Phùng giải chi tiết từng bước theo SGK Kết nối tri thức, kèm file dãn dòng để in ra luyện; tải PDF miễn phí, bản Word dành cho thành viên.`;
  const main = `<main class="wrap hub">
<div class="crumb"><a href="/">Trang chủ</a> › Toán ${lop}</div>
<section class="hero" style="grid-template-columns:1fr"><div>
<h1>Đề thi, tài liệu Toán ${lop} có lời giải chi tiết</h1>
<p class="lead">${esc(lead)}</p>
<div class="btns"><a class="btn btn-gold" href="/?lop=${lop}#tai-lieu">Lọc tài liệu trên trang chủ</a><a class="btn btn-line" href="/?ld=${lop}#luyen-de">Đề online lớp ${lop}</a><a class="btn btn-line" href="/luyen-de/">Tất cả đề online</a><a class="btn btn-line" href="/tai-lieu/">Kho tài liệu 6–12</a></div>
</div></section>
<article>
${art}
</article>
</main>`;
  const title = `Đề thi, tài liệu Toán ${lop} có lời giải chi tiết (${total} tài liệu) | Toán Thầy Phùng`;
  const desc = cut(`Kho ${docs.length} đề thi, đề kiểm tra, đề cương, chuyên đề Toán ${lop}${exams.length ? ` và ${exams.length} đề online có chấm điểm` : ""}. Lời giải chi tiết từng bước, tải PDF miễn phí – ${AUTHOR}.`, 160);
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


/* ------------------------------ TRANG TỔNG /luyen-de/ và /tai-lieu/ (bản 84) ------------------------------ */
function renderAll(base, kind, idx) {
  const isEx = kind === "ld", url = SITE + (isEx ? "/luyen-de/" : "/tai-lieu/");
  const list = (isEx ? idx.exams : idx.docs).slice().sort((a, b) => (b.d || "").localeCompare(a.d || ""));
  const name = x => isEx ? viCase(x.ten) : niceTitle(x.ten).replace(/ – có lời giải chi tiết$/, "");
  const href = x => (isEx ? "/luyen-de/" : "/tai-lieu/") + x.slug;
  let art = "";
  const lops = ["12", "11", "10", "9", "8", "7", "6"];
  const nav = lops.filter(l => list.some(x => x.lop === l)).map(l => `<a class="btn btn-line" href="#lop-${l}">Toán ${l}</a>`).join("");
  lops.concat([""]).forEach(l => {
    const g = list.filter(x => (x.lop || "") === l); if (!g.length) return;
    art += `<h2 id="lop-${l || "khac"}">${isEx ? "Đề online" : "Tài liệu, đề thi"} Toán ${l || "khác"} (${g.length})</h2><ul class="hub-list">${g.map(x => `<li><a href="${esc(href(x))}">${esc(name(x))}</a> <small>· ${isEx ? `${x.n} câu · ${x.tg} phút` : esc(vnDate(x.d))}</small></li>`).join("")}</ul>${l ? `<p><a href="/toan-${l}/"><strong>Trang Toán ${l}: đề thi, tài liệu, đề online →</strong></a></p>` : ""}`;
  });
  const h1 = isEx ? "Luyện đề Toán online miễn phí lớp 6–12 – chấm điểm ngay" : "Kho tài liệu, đề thi Toán lớp 6–12 có lời giải chi tiết";
  const lead = isEx ? `${list.length} đề Toán online lớp 6–12 (thi thử tốt nghiệp THPT, giữa kì, cuối kì, tuyển sinh 10, HSG…) đúng cấu trúc mới: trắc nghiệm nhiều phương án, đúng – sai, trả lời ngắn. Nộp bài là có điểm, lời giải chi tiết từng bước và báo cáo năng lực – hoàn toàn miễn phí.`
    : `${list.length} tài liệu Toán lớp 6–12: đề thi thử, đề kiểm tra giữa kì – cuối kì, đề cương, chuyên đề, đề HSG… Mỗi tài liệu được ${AUTHOR} giải chi tiết từng bước theo SGK Kết nối tri thức, đọc ngay trên web hoặc tải PDF miễn phí.`;
  const main = `<main class="wrap hub">
<div class="crumb"><a href="/">Trang chủ</a> › ${isEx ? "Đề online" : "Tài liệu"}</div>
<section class="hero" style="grid-template-columns:1fr"><div><h1>${h1}</h1><p class="lead">${esc(lead)}</p>
<div class="btns">${nav}<a class="btn btn-gold" href="${isEx ? "/tai-lieu/" : "/luyen-de/"}">${isEx ? "Kho tài liệu PDF" : "Luyện đề online"}</a></div></div></section>
<article>${art}<h2>Học Toán cùng Th.S Nguyễn Văn Phùng</h2><p>Lớp học online và offline lớp 6–12. Hotline/Zalo <a href="https://zalo.me/0365201693">0365.201.693</a> · <a href="/#dang-ky">Đăng ký học</a>.</p></article></main>`;
  const title = isEx ? `Luyện đề Toán online lớp 6–12 miễn phí, chấm điểm ngay (${list.length} đề) | Toán Thầy Phùng` : `Tài liệu, đề thi Toán 6–12 có lời giải chi tiết (${list.length} tài liệu) | Toán Thầy Phùng`;
  const desc = cut(lead, 160);
  const ld = [crumbs([["Trang chủ", SITE + "/"], [isEx ? "Đề online" : "Tài liệu", url]]),
    { "@context": "https://schema.org", "@type": "CollectionPage", "name": h1, "url": url, "description": desc, "inLanguage": "vi", "isPartOf": { "@type": "WebSite", "name": "Toán Thầy Phùng", "url": SITE + "/" },
      "mainEntity": { "@type": "ItemList", "numberOfItems": list.length, "itemListElement": list.slice(0, 100).map((x, k) => ({ "@type": "ListItem", "position": k + 1, "url": SITE + href(x), "name": name(x) })) } }];
  let html = putHead(base, { title, desc, canonical: url, ogTitle: h1, ogType: "website", ld }, { dropLd: true });
  return html.replace(/<main class="wrap hub">[\s\S]*?<\/main>/, main);
}

/* ------------------------------ SITEMAP ------------------------------ */
const EXTRA_PAGES = ["/tai-lieu/tong-hop-cac-de-thi-thu-tnthpt-sieu-hay-nam-2026-2027"];   // trang viết tay không nằm trong Google Sheet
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
  add("/luyen-de/", newest(idx.exams) || today, "daily", "0.9");
  add("/tai-lieu/", newest(idx.docs) || today, "daily", "0.9");
  STATIC_PAGES.slice(1).forEach(p => add(p[0], p[0] === "/bai-viet/" ? (newest(idx.posts) || today) : "", p[1], p[2]));
  idx.posts.forEach(p => add(`/bai-viet/${p.slug}/`, p.d, "monthly", "0.8"));
  [...idx.docs].sort((a, b) => (b.d || "").localeCompare(a.d || "")).forEach(d => add(`/tai-lieu/${d.slug}`, d.d, "monthly", "0.8"));
  [...idx.exams].sort((a, b) => (b.d || "").localeCompare(a.d || "")).forEach(e => add(`/luyen-de/${e.slug}`, e.d, "monthly", "0.7"));
  EXTRA_PAGES.forEach(x => add(x, "", "weekly", "0.8"));
  // giữ các trang viết tay có trong sitemap cũ (bài viết tĩnh, trang tài liệu riêng…)
  const validDoc = new Set(idx.docs.map(d => d.slug)), validEx = new Set(idx.exams.map(e => e.slug));
  for (const m of String(originXml || "").matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)) {
    const path = m[1].replace(/^https?:\/\/[^/]+/, "");
    if (DOI_LINK[path.replace(/\/+$/, "")]) continue;   // bản 129: link cũ đã đổi tên
    if (/^\/toan-\d+\/?$/.test(path) || /^\/(gioi-thieu|lien-he|chinh-sach-bao-mat|dieu-khoan-su-dung)\/?$/.test(path)) continue;
    const ld = path.match(/^\/luyen-de\/([^/]+)$/); if (ld && !validEx.has(ld[1])) continue;   // đề đã xoá/đổi tên
    add(path, m[2] || "", /^\/bai-viet\//.test(path) ? "monthly" : "monthly", /^\/bai-viet\//.test(path) ? "0.8" : "0.6");
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${out.join("\n")}\n</urlset>\n`;
}

/* ------------------------------ TRANG GIỚI THIỆU (bản SEO 27/11/2026) ------------------------------ */
function renderAbout(base, idx) {
  const nDoc = idx ? idx.docs.length : 0, nEx = idx ? idx.exams.length : 0, nPost = idx ? idx.posts.length : 0;
  const cnt = l => idx ? idx.docs.filter(d => d.lop === l).length + idx.exams.filter(e => e.lop === l).length : 0;
  const lops = ["12", "11", "10", "9", "8", "7", "6"].map(l => `<li><a href="/toan-${l}/">Toán ${l}</a>${idx ? ` – ${cnt(l)} tài liệu và đề online` : ""}</li>`).join("");
  const block = `${SX_CSS}<section class="sx" id="ve-thay-phung">
<h2>Th.S Nguyễn Văn Phùng – người biên soạn toàn bộ nội dung</h2>
<ul class="kn"><li>🎓 Cử nhân Sư phạm Toán – Khoa Toán – Tin, Trường ĐHSP Hà Nội (2010)</li><li>🎓 Thạc sĩ – Trường Đại học Sư phạm Hà Nội</li><li>⏳ ${namKN()} năm kinh nghiệm dạy Toán THCS – THPT</li><li>📚 Lớp học online + offline lớp 6–12, phụ trách lộ trình học tại trung tâm toán BGO</li></ul>
<p>Toán Thầy Phùng (toanthayphung.vn) là website học Toán miễn phí do <strong>${AUTHOR}</strong> trực tiếp xây dựng và biên soạn. Thầy tốt nghiệp Khoa Toán – Tin, Trường Đại học Sư phạm Hà Nội (tháng 5/2010), sau đó học Thạc sĩ cũng tại Đại học Sư phạm Hà Nội. Với <strong>${namKN()} năm kinh nghiệm</strong> đứng lớp, thầy dạy cả hai cấp học: cấp 2 (THCS, lớp 6–9) và cấp 3 (THPT, lớp 10–12). Ngoài lớp học riêng online và offline, thầy còn phụ trách lộ trình học các khóa tại trung tâm toán BGO. Mọi tài liệu, đề thi, lời giải và bài viết trên web đều do thầy soạn, giải và kiểm tra trước khi đăng.</p>
<h2>Website có những gì?</h2>
<ul>
<li><strong>Kho tài liệu${nDoc ? ` (${nDoc} tài liệu)` : ""}</strong>: đề thi thử tốt nghiệp THPT, đề kiểm tra giữa kì – cuối kì, đề cương ôn tập, chuyên đề theo bài và theo chương, đề học sinh giỏi, tài liệu ôn thi vào lớp 10. Mỗi tài liệu có bản đề riêng, bản đề kèm lời giải chi tiết và bản dãn dòng để học sinh in ra làm bài.</li>
<li><strong>Luyện đề online${nEx ? ` (${nEx} đề)` : ""}</strong>: đề đúng cấu trúc mới (trắc nghiệm nhiều phương án, đúng – sai, trả lời ngắn), có tính giờ như thi thật, nộp bài là có điểm, xem lời giải từng bước và báo cáo năng lực theo từng mảng kiến thức. Chế độ chống gian lận tự nộp bài khi học sinh chuyển tab, để điểm số phản ánh đúng sức học.</li>
<li><strong>Bài viết${nPost ? ` (${nPost} bài)` : ""}</strong>: tổng hợp kiến thức trọng tâm, phương pháp giải từng dạng toán, lộ trình và chiến thuật ôn thi.</li>
<li><strong>Trò chơi Vạn Giới Toán Tiên</strong>: luyện Toán theo từng chương SGK dưới dạng trò chơi tu tiên, đi từ nhận biết đến vận dụng cao.</li>
</ul>
<p>Tài liệu được sắp xếp theo từng khối lớp:</p><ul>${lops}</ul>
<h2>Nguyên tắc biên soạn của thầy Phùng</h2>
<ol>
<li><strong>Bám sát chương trình mới:</strong> kiến thức trong lời giải dùng đúng phạm vi bộ sách Kết nối tri thức với cuộc sống, không dùng kiến thức ngoài chương trình.</li>
<li><strong>Lời giải từng bước:</strong> mỗi câu được trình bày theo Bước 1, Bước 2, … và kết thúc bằng Kết luận, để học sinh trung bình cũng tự theo được.</li>
<li><strong>Chọn cách giải tối ưu:</strong> ưu tiên lời giải ngắn gọn, đẹp, dễ nhớ; câu nào cần hình vẽ đều có hình vẽ lại rõ ràng.</li>
<li><strong>Kiểm tra lại đáp án:</strong> các câu trong đề đều được giải lại độc lập trước khi đăng, hạn chế tối đa sai sót.</li>
<li><strong>Học chắc từ gốc:</strong> học sinh nắm vững kiến thức cơ bản trước, sau đó mới sang các dạng vận dụng và vận dụng cao.</li>
</ol>
<h2>Học Toán cùng thầy Phùng</h2>
<p>Sau ${namKN()} năm đứng lớp, thầy nhận dạy lớp online và offline cho học sinh lớp 6–12: củng cố kiến thức nền, ôn thi giữa kì – cuối kì, luyện thi vào lớp 10, ôn thi tốt nghiệp THPT mục tiêu 8–9–10 và bồi dưỡng học sinh giỏi. Phụ huynh và học sinh liên hệ qua Hotline/Zalo <a href="https://zalo.me/0365201693">0365.201.693</a>, Fanpage <a href="${FANPAGE}" target="_blank" rel="noopener">Lớp Toán Thầy Phùng</a>, hoặc để lại thông tin ở mục <a href="/#dang-ky">Đăng ký học</a>.</p>
<p>Toàn bộ tài liệu và đề online trên web đều <strong>miễn phí</strong>. Thầy hoan nghênh các thầy cô dùng tài liệu để dạy học; khi chia sẻ lại xin ghi rõ nguồn toanthayphung.vn.</p>
</section>`;
  const ld = [crumbs([["Trang chủ", SITE + "/"], ["Giới thiệu", SITE + "/gioi-thieu/"]]),
    { "@context": "https://schema.org", "@type": "AboutPage", "name": "Giới thiệu Toán Thầy Phùng", "url": SITE + "/gioi-thieu/", "inLanguage": "vi", "mainEntity": PERSON, "publisher": ORG }];
  const desc = `Th.S Nguyễn Văn Phùng – cựu sinh viên Khoa Toán – Tin ĐHSP Hà Nội, ${namKN()} năm dạy Toán THCS – THPT. Kho tài liệu, đề online miễn phí lớp 6–12, lớp học online + offline.`;
  let html = putHead(base, { title: "Giới thiệu Th.S Nguyễn Văn Phùng – Toán Thầy Phùng", desc: cut(desc, 160), canonical: SITE + "/gioi-thieu/", ogType: "profile", image: SITE + "/assets/thay-phung-gioi-thieu.jpg", ld }, { dropLd: true });
  const j = html.search(/<footer\b/i);
  return j < 0 ? html.replace("</main>", block + "</main>") : html.slice(0, j) + block + "\n" + html.slice(j);
}

/* ------------------------------ TÁCH CSS/JS DÙNG CHUNG RA FILE RIÊNG (bản SEO 27/11/2026) ------------------------------
   Trang chủ và 100+ trang luyện đề chứa ~68 KB CSS + ~155 KB JavaScript viết thẳng trong HTML, phải tải lại ở mỗi trang.
   Worker tách các khối lớn (≥ 4 KB) thành /_tp/<mã>.css|.js: trình duyệt lưu 1 năm, sang trang khác không tải lại.
   Thứ tự chạy giữ nguyên (thẻ <script src> không defer chạy đúng vị trí cũ). Nếu bộ nhớ đệm mất, Worker tự dựng lại
   từ trang gốc (trang vừa xem + các trang khung). Khối nào có dữ liệu riêng của từng trang thì vẫn để nguyên. */
const TP_MIN = 4000, TP_VER = "1";
const TP_BASES = ["/", "/tai-lieu/chi-tiet", "/bai-viet/xem", "/toan-12/"];
const TP_PENDING = [], TP_STORED = new Set();
const FNV_MEMO = new Map();
function fnvM(str) { let v = FNV_MEMO.get(str); if (v === undefined) { if (FNV_MEMO.size > 60) FNV_MEMO.clear(); v = fnv(str); FNV_MEMO.set(str, v); } return v; }
function fnv(str) { let h1 = 0x811c9dc5, h2 = 0x01000193; for (let i = 0; i < str.length; i++) { const c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 ^ c, 2246822519) ^ (h2 >>> 13); } return ((h1 >>> 0).toString(36) + (h2 >>> 0).toString(36)); }
const TP_STYLE = /<style>([\s\S]*?)<\/style>/g, TP_SCRIPT = /<script>([\s\S]*?)<\/script>/g;
function tpBlocks(html) {   // các khối inline lớn trong một trang: [{kind, code, id}]
  const out = [];
  for (const m of html.matchAll(TP_STYLE)) if (m[1].length >= TP_MIN) out.push({ kind: "css", code: m[1], id: fnvM(m[1]) });
  for (const m of html.matchAll(TP_SCRIPT)) if (m[1].length >= TP_MIN) out.push({ kind: "js", code: m[1], id: fnvM(m[1]) });
  return out;
}
const tpKey = (id, kind) => new Request(SITE + "/__tp_cache/" + TP_VER + "/" + id + "." + kind);
const TP_TYPE = { css: "text/css; charset=utf-8", js: "application/javascript; charset=utf-8" };
let TP_SHARED = null, TP_SHARED_AT = 0;
async function tpShared() {   // mã các khối có trong trang gốc dùng chung (đổi khi web đưa bản mới lên)
  if (TP_SHARED && Date.now() - TP_SHARED_AT < 300e3) return TP_SHARED;
  const ids = new Map();
  await Promise.all(TP_BASES.map(async b => { try { const { html } = await originHTML(SITE + b); if (html) tpBlocks(html).forEach(x => ids.set(x.id, x)); } catch (e) { } }));
  if (ids.size) { TP_SHARED = ids; TP_SHARED_AT = Date.now(); }
  return ids;
}
async function externalize(html) {
  if (!html || html.length < 20000) return html;
  const shared = await tpShared(); if (!shared.size) return html;
  const swap = (m, code, kind) => {
    if (code.length < TP_MIN) return m;
    const id = fnvM(code); if (!shared.has(id)) return m;
    if (!TP_STORED.has(id + kind)) TP_PENDING.push([id, kind, code]);
    return kind === "css" ? `<link rel="stylesheet" href="/pdf-api/tp/${TP_VER}/${id}.css">` : `<script src="/pdf-api/tp/${TP_VER}/${id}.js"></script>`;
  };
  return html.replace(TP_STYLE, (m, c) => swap(m, c, "css")).replace(TP_SCRIPT, (m, c) => swap(m, c, "js"));
}
function tpFlush(ctx) {
  if (!TP_PENDING.length) return;
  const jobs = TP_PENDING.splice(0).filter(([id, k]) => !TP_STORED.has(id + k) && TP_STORED.add(id + k));
  ctx.waitUntil(Promise.all(jobs.map(([id, kind, code]) => caches.default.put(tpKey(id, kind), tpResp(code, kind)))).catch(() => { }));
}
const tpResp = (code, kind) => new Response(code, { headers: { "content-type": TP_TYPE[kind], "cache-control": "public, max-age=31536000, immutable", "x-seo-layer": "toanthayphung" } });
async function tpServe(req, ctx) {
  const m = new URL(req.url).pathname.match(/^\/(?:_tp|pdf-api\/tp)\/\w+\/([a-z0-9]+)\.(css|js)$/);
  if (!m) return new Response("Không tìm thấy", { status: 404 });
  const [, id, kind] = m;
  const hit = await caches.default.match(tpKey(id, kind));
  if (hit) return hit;
  let x = (await tpShared()).get(id);
  if (!x) {   // trang vừa xem (Referer) có thể là trang tĩnh riêng
    const ref = req.headers.get("referer") || "";
    try { const r = new URL(ref); if (r.hostname === HOST) { const { html } = await originHTML(SITE + r.pathname); if (html) x = tpBlocks(html).find(b => b.id === id); } } catch (e) { }
  }
  if (!x) { TP_SHARED_AT = 0; x = (await tpShared()).get(id); }
  if (!x || x.kind !== kind) return new Response("/* không còn */", { status: 404, headers: { "content-type": TP_TYPE[kind], "cache-control": "no-store" } });
  ctx.waitUntil(caches.default.put(tpKey(id, kind), tpResp(x.code, kind)));
  return tpResp(x.code, kind);
}

/* Ảnh ở mọi trang: thêm kích thước (tránh trang bị giật khi tải – CLS) và tải lười cho ảnh không ở đầu trang */
const IMG_DIM = { "/assets/thay-phung.jpg": [400, 400], "/assets/thay-phung-gioi-thieu.jpg": [560, 700] };
function polishImgs(html) {   // chỉ sửa thẻ <img> của trang, không đụng vào mã JavaScript/CSS (để mã khối dùng chung giữ nguyên)
  let k = 0;
  return html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/i).map((part, i) => i % 2 ? part : fixImgs(part)).join("");
  function fixImgs(seg) { return seg.replace(/<img\b[^>]*>/gi, tag => {
    k++;
    const src = (tag.match(/\ssrc="([^"]+)"/) || [])[1] || "";
    const path = src.replace(/^https:\/\/toanthayphung\.vn/, "").split("?")[0];
    let add = "";
    if (IMG_DIM[path] && !/\swidth=/.test(tag) && !/\sheight=/.test(tag)) add += ` width="${IMG_DIM[path][0]}" height="${IMG_DIM[path][1]}"`;
    if (k > 1 && !/\sloading=/.test(tag)) add += ' loading="lazy"';
    if (!/\sdecoding=/.test(tag)) add += ' decoding="async"';
    return add ? tag.replace(/\s*\/?>$/, m => add + m) : tag;
  }); }
}
/* Khung "Về giáo viên" (trang chủ, trang đề online, trò chơi…): thêm bằng cấp + số năm kinh nghiệm tự cộng dồn */
function aboutTeacher(html) {
  if (html.indexOf("Thạc sĩ, giáo viên dạy Toán THCS và THPT.") < 0) return html;
  const n = namKN();
  return html
    .replace("<p>Thạc sĩ, giáo viên dạy Toán THCS và THPT.", `<p>Thạc sĩ Đại học Sư phạm Hà Nội, tốt nghiệp Khoa Toán – Tin Trường ĐHSP Hà Nội (2010), <strong style="color:var(--gold-2,#f1d27a)">${n} năm kinh nghiệm</strong> dạy Toán THCS và THPT.`)
    .replace("<span>Tài liệu tự biên soạn, chọn lọc kỹ</span>", `<span>${n} năm đứng lớp, tài liệu tự biên soạn, chọn lọc kỹ</span>`)
    .replace(/(<div class="pillars">[\s\S]*?<\/div>\s*<\/div>)(\s*<\/div>\s*<\/div>\s*<\/section>)/, (m, a, b) => a + `<p style="margin-top:14px"><a href="/gioi-thieu/" style="color:var(--gold-2,#f1d27a);font-weight:600;text-decoration:underline">Xem giới thiệu đầy đủ về thầy Phùng →</a></p>` + b);
}

/* Mỗi trang chỉ 1 thẻ H1: các H1 thừa (trong bài viết tĩnh) đổi thành H2 */
function oneH1(html) {
  let n = 0;
  return html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/i).map((part, i) => i % 2 ? part : part.replace(/<(\/?)h1(\b[^>]*)>/gi, (m, sl, at) => { if (!sl) n++; return n > 1 ? `<${sl}h2${at}>` : m; })).join("");
}
const anhOg = async (req, ctx) => {
  const id = (new URL(req.url).pathname.match(/^\/(?:anh-og|pdf-api\/anh)\/([\w-]{10,})\.jpg$/) || [])[1];
  if (!id) return new Response("Không tìm thấy", { status: 404 });
  const key = new Request(SITE + "/__anh_cache/" + id + ".jpg");
  const hit = await caches.default.match(key); if (hit) return hit;
  const r = await fetch("https://lh3.googleusercontent.com/d/" + id + "=w1200", { cf: { cacheTtl: 2592000, cacheEverything: true } });
  if (!r.ok || !/^image\//.test(r.headers.get("content-type") || "")) return Response.redirect("https://lh3.googleusercontent.com/d/" + id + "=w1400", 302);
  const out = new Response(r.body, { headers: { "content-type": r.headers.get("content-type"), "cache-control": "public, max-age=2592000", "x-seo-layer": "toanthayphung" } });
  ctx.waitUntil(caches.default.put(key, out.clone()));
  return out;
};

/* ------------------------------ ĐỔI TÊN TÀI LIỆU (bản 129 – 29/11/2026) ------------------------------
   28/11/2026 thầy đổi tên đồng loạt trong Google Sheet ("Đề ôn HK1 số n …") nên link /tai-lieu/… và /luyen-de/… cũ báo 404.
   - DOI_LINK: bảng link cũ -> link mới (464 link), chuyển hẳn 301 để Google, Facebook, Zalo giữ nguyên lượt xem cũ.
   - Lần sau đổi tên mà quên cập nhật bảng: Worker tự đoán tài liệu/đề mới giống nhất (cùng lớp, cùng năm, cùng số đề) rồi chuyển 301;
     không đoán được mới trả 404.
   - Đoạn "Trích nội dung" (/nd/<tên>.html) vẫn mang tên cũ: Worker tự tìm theo tên cũ, không cần đổi tên file.
   - Sitemap bỏ các link cũ. */
const DOI_LINK = {"/tai-lieu/de-thi-thu-so-18-phat-trien-de-kscl-toan-2027-lan-8-tu-duy-mo-giai-chi-tiet":"/tai-lieu/de-thi-thu-so-18","/tai-lieu/de-thi-thu-so-19-phat-trien-de-kscl-toan-2027-lan-8-tu-duy-mo-giai-chi-tiet":"/tai-lieu/de-thi-thu-so-19","/luyen-de/de-thi-thu-so-18-phat-trien-de-kscl-toan-2027-lan-8-tu-duy-mo-lam-online":"/luyen-de/de-thi-thu-so-18-lam-online","/luyen-de/de-thi-thu-so-19-phat-trien-de-kscl-toan-2027-lan-8-tu-duy-mo-lam-online":"/luyen-de/de-thi-thu-so-19-lam-online","/tai-lieu/giai-chi-tiet-de-thi-thu-truong-nguyen-khuyen":"/tai-lieu/de-thi-thu-so-1-nguyen-khuyen-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-thi-thu-truong-le-thanh-tong-11-2026":"/tai-lieu/de-thi-thu-so-2-le-thanh-tong-11-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-thi-thu-truong-nguyen-khuyen-ngay-13-11-2026":"/tai-lieu/de-thi-thu-so-3-nguyen-khuyen-ngay-13-11-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-thi-thu-thcs-ngo-si-lien-ha-noi-16-11-2026-va-3-de-on-tap":"/tai-lieu/de-thi-thu-so-1-thcs-ngo-si-lien-ha-noi-16-11-2026-va-3-de-on-tap-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-thi-thu-thcs-cau-giay-a-11-11-2026-va-3-de-on-tap":"/tai-lieu/de-thi-thu-so-2-thcs-cau-giay-a-11-11-2026-va-3-de-on-tap-giai-chi-tiet","/tai-lieu/ky-thuat-trai-phang-hinh-lop-11-12-93-bai":"/tai-lieu/chuyen-de-vdc-so-1-ky-thuat-trai-phang-hinh-lop-11-12-93-bai-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-cuong-hk1-toan-7-acsimet-2026-2027":"/tai-lieu/de-cuong-hk1-so-1-toan-7-acsimet-2026-2027-giai-chi-tiet","/tai-lieu/bo-de-tong-on-chuong-vecto":"/tai-lieu/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-lop-11-thpt-nhan-chinh-2025-2026-va-3-de-tuong-tu":"/tai-lieu/de-on-hk1-so-1-lop-11-thpt-nhan-chinh-2025-2026-va-3-de-tuong-tu-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ngo-si-lien-2025-2026":"/tai-lieu/de-on-hk1-so-2-toan-9-thcs-ngo-si-lien-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nghia-tan-2025-2026":"/tai-lieu/de-on-hk1-so-1-toan-9-thcs-nghia-tan-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-xa-dong-anh-2025-2026":"/tai-lieu/de-on-hk1-so-3-toan-9-xa-dong-anh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-ly-son-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-1-toan-8-thcs-ly-son-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-xa-hung-dao-2025-2026":"/tai-lieu/de-on-hk1-so-4-toan-9-xa-hung-dao-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-cum-chuyen-mon-so-14-2025-2026":"/tai-lieu/de-on-hk1-so-5-toan-9-cum-chuyen-mon-so-14-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-ngoc-thuy-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-3-toan-8-thcs-ngoc-thuy-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-ngo-gia-tu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-2-toan-8-thcs-ngo-gia-tu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-tan-trieu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-4-toan-8-thcs-tan-trieu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-duc-giang-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-6-toan-8-thcs-duc-giang-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-phuc-dong-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-8-toan-8-thcs-phuc-dong-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-ngoc-lam-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-9-toan-8-thcs-ngoc-lam-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-viet-hung-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-7-toan-8-thcs-viet-hung-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-nguyen-binh-khiem-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-5-toan-8-thcs-nguyen-binh-khiem-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-chu-van-an-tay-ho-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-11-toan-8-thcs-chu-van-an-tay-ho-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thpt-chuyen-ha-noi-amsterdam-2025-2026":"/tai-lieu/de-on-hk1-so-14-toan-8-thpt-chuyen-ha-noi-amsterdam-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-dong-my-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-10-toan-8-thcs-dong-my-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-thang-long-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-12-toan-8-thcs-thang-long-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-phan-chu-trinh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-17-toan-8-thcs-phan-chu-trinh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-cum-chuyen-mon-so-14-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-16-toan-8-cum-chuyen-mon-so-14-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-nguyen-truong-to-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-13-toan-8-thcs-nguyen-truong-to-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-huynh-thuc-khang-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-21-toan-8-thcs-huynh-thuc-khang-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-ngo-si-lien-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-15-toan-8-thcs-ngo-si-lien-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-thpt-luong-the-vinh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-18-toan-8-thcs-thpt-luong-the-vinh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-phuong-dong-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-22-toan-8-thcs-phuong-dong-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-giang-bien-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-20-toan-8-thcs-giang-bien-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-tran-quy-cap-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-23-toan-8-thcs-tran-quy-cap-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-tay-son-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-24-toan-8-thcs-tay-son-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-trung-vuong-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-25-toan-8-thcs-trung-vuong-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-phu-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-30-toan-8-thcs-phu-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-nguyen-thi-minh-khai-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-27-toan-8-thcs-nguyen-thi-minh-khai-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-tuong-binh-hiep-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-28-toan-8-thcs-tuong-binh-hiep-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-ly-thanh-tong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-29-toan-8-thcs-ly-thanh-tong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-hat-mon-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-19-toan-8-thcs-hat-mon-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-pham-huu-lau-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-31-toan-8-thcs-pham-huu-lau-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-34-toan-8-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-vo-truong-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-33-toan-8-thcs-vo-truong-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thpt-luong-the-vinh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-32-toan-8-thpt-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-an-dien-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-35-toan-8-thcs-an-dien-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-pham-dinh-ho-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-36-toan-8-thcs-pham-dinh-ho-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-so-gd-dt-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-39-toan-8-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-phuoc-buu-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-38-toan-8-thcs-phuoc-buu-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-nguyen-van-troi-tay-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-40-toan-8-thcs-nguyen-van-troi-tay-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-do-dang-tuyen-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-26-toan-8-thcs-do-dang-tuyen-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-thai-nien-lao-cai-2025-2026":"/tai-lieu/de-on-hk1-so-43-toan-8-thcs-thai-nien-lao-cai-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-nam-mon-lao-cai-2025-2026":"/tai-lieu/de-on-hk1-so-42-toan-8-thcs-nam-mon-lao-cai-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-long-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-37-toan-8-thcs-long-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-nghia-an-nghe-an-2025-2026":"/tai-lieu/de-on-hk1-so-41-toan-8-thcs-nghia-an-nghe-an-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-lam-son-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-47-toan-8-thcs-lam-son-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thpt-chuyen-tran-dai-nghia-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-46-toan-8-thpt-chuyen-tran-dai-nghia-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-hoang-van-thu-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-48-toan-8-thcs-hoang-van-thu-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-pham-ngoc-thach-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-50-toan-8-thcs-pham-ngoc-thach-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-nguyen-gia-thieu-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-49-toan-8-thcs-nguyen-gia-thieu-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-dong-khoi-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-44-toan-8-thcs-dong-khoi-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-hat-mon-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-8-toan-9-thcs-hat-mon-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-dong-thanh-tp-hcm-2025-2026-de-1":"/tai-lieu/de-on-hk1-so-51-toan-8-thcs-dong-thanh-tp-hcm-2025-2026-de-1-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ly-son-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-6-toan-9-thcs-ly-son-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ngo-gia-tu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-7-toan-9-thcs-ngo-gia-tu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-duc-giang-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-10-toan-9-thcs-duc-giang-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-phu-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-16-toan-9-thcs-phu-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-giang-bien-ha-noi-2025-2026-de-01":"/tai-lieu/de-on-hk1-so-9-toan-9-thcs-giang-bien-ha-noi-2025-2026-de-01-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-huynh-thuc-khang-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-11-toan-9-thcs-huynh-thuc-khang-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-thcs-chu-van-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-45-toan-8-thcs-chu-van-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ai-mo-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-12-toan-9-thcs-ai-mo-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-tuong-binh-hiep-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-13-toan-9-thcs-tuong-binh-hiep-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ly-thanh-tong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-14-toan-9-thcs-ly-thanh-tong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-an-dien-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-17-toan-9-thcs-an-dien-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-pham-huu-lau-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-18-toan-9-thcs-pham-huu-lau-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-quan-toan-hai-phong-2025-2026":"/tai-lieu/de-on-hk1-so-15-toan-9-thcs-quan-toan-hai-phong-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-ptdtbt-thcs-thai-nien-lao-cai-2025-2026":"/tai-lieu/de-on-hk1-so-21-toan-9-ptdtbt-thcs-thai-nien-lao-cai-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ngoc-thuy-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-20-toan-9-thcs-ngoc-thuy-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-tran-quy-cap-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-19-toan-9-thcs-tran-quy-cap-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-pham-dinh-ho-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-22-toan-9-thcs-pham-dinh-ho-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-tan-trieu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-26-toan-9-thcs-tan-trieu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-vo-truong-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-24-toan-9-thcs-vo-truong-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nghia-an-nghe-an-2025-2026":"/tai-lieu/de-on-hk1-so-27-toan-9-thcs-nghia-an-nghe-an-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thpt-luong-the-vinh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-23-toan-9-thpt-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-phuoc-buu-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-28-toan-9-thcs-phuoc-buu-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-so-gd-dt-hung-yen-2025-2026":"/tai-lieu/de-on-hk1-so-25-toan-9-so-gd-dt-hung-yen-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-th-thcs-dong-giang-hung-yen-2025-2026":"/tai-lieu/de-on-hk1-so-31-toan-9-th-thcs-dong-giang-hung-yen-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-chuyen-tran-dai-nghia-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-30-toan-9-chuyen-tran-dai-nghia-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-so-gd-dt-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-32-toan-9-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nguyen-van-troi-tay-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-33-toan-9-thcs-nguyen-van-troi-tay-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-trung-vuong-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-29-toan-9-thcs-trung-vuong-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-phuong-ba-dinh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-34-toan-9-phuong-ba-dinh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thpt-chuyen-ha-noi-amsterdam-2025-2026":"/tai-lieu/de-on-hk1-so-35-toan-9-thpt-chuyen-ha-noi-amsterdam-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nguyen-binh-khiem-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-36-toan-9-thcs-nguyen-binh-khiem-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-phuong-tinh-gia-thanh-hoa-2025-2026":"/tai-lieu/de-on-hk1-so-37-toan-9-phuong-tinh-gia-thanh-hoa-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-long-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-39-toan-9-thcs-long-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-phuc-dong-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-38-toan-9-thcs-phuc-dong-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-phan-boi-chau-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-43-toan-9-thcs-phan-boi-chau-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ngoc-lam-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-40-toan-9-thcs-ngoc-lam-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-hoang-hoa-tham-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-42-toan-9-thcs-hoang-hoa-tham-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-dang-tran-con-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-44-toan-9-thcs-dang-tran-con-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-phuong-ha-dong-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-47-toan-9-phuong-ha-dong-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-tran-quang-khai-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-45-toan-9-thcs-tran-quang-khai-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nguyen-huu-tho-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-49-toan-9-thcs-nguyen-huu-tho-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-kim-dong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-54-toan-9-thcs-kim-dong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-le-quy-don-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-52-toan-9-thcs-le-quy-don-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-dich-vong-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-50-toan-9-thcs-dich-vong-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-doan-thi-diem-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-53-toan-9-thcs-doan-thi-diem-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-minh-khai-thanh-hoa-2025-2026":"/tai-lieu/de-on-hk1-so-46-toan-9-thcs-minh-khai-thanh-hoa-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-hoang-liet-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-62-toan-9-thcs-hoang-liet-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-chu-van-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-51-toan-9-thcs-chu-van-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-thong-nhat-dong-nai-2025-2026":"/tai-lieu/de-on-hk1-so-57-toan-9-thcs-thong-nhat-dong-nai-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-cau-dien-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-48-toan-9-thcs-cau-dien-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nguyen-du-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-60-toan-9-thcs-nguyen-du-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-kien-thiet-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-41-toan-9-thcs-kien-thiet-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nguyen-truong-to-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-61-toan-9-thcs-nguyen-truong-to-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-chu-van-an-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-55-toan-9-thcs-chu-van-an-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-hoang-quoc-viet-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-56-toan-9-thcs-hoang-quoc-viet-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-vinh-yen-phu-tho-2025-2026":"/tai-lieu/de-on-hk1-so-64-toan-9-thcs-vinh-yen-phu-tho-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-ly-thuong-kiet-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-58-toan-9-thcs-ly-thuong-kiet-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-lam-son-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-66-toan-9-thcs-lam-son-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nguyen-thi-minh-khai-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-70-toan-9-thcs-nguyen-thi-minh-khai-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-67-toan-9-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-tay-son-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-59-toan-9-thcs-tay-son-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-chu-van-an-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-71-toan-9-thcs-chu-van-an-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-nhat-tan-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-65-toan-9-thcs-nhat-tan-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-pham-ngoc-thach-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-73-toan-9-thcs-pham-ngoc-thach-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-do-dang-tuyen-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-72-toan-9-thcs-do-dang-tuyen-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-thpt-ta-quang-buu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-76-toan-9-thcs-thpt-ta-quang-buu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-chuyen-ha-noi-amsterdam-2025-2026":"/tai-lieu/de-on-hk1-so-4-toan-12-thpt-chuyen-ha-noi-amsterdam-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-phuong-giang-vo-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-74-toan-9-phuong-giang-vo-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-2-toan-12-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-tang-nhon-phu-b-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-69-toan-9-thcs-tang-nhon-phu-b-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-thi-minh-khai-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-5-toan-12-thpt-nguyen-thi-minh-khai-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-dong-da-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-75-toan-9-thcs-dong-da-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-dang-tan-tai-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-68-toan-9-thcs-dang-tan-tai-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-van-xuan-hoai-duc-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-7-toan-12-thpt-van-xuan-hoai-duc-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thcs-thpt-luong-the-vinh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-1-toan-12-thcs-thpt-luong-the-vinh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-viet-duc-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-3-toan-12-thpt-viet-duc-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-9-thcs-marie-curie-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-77-toan-9-thcs-marie-curie-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thcs-thpt-luong-the-vinh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-2-toan-11-thcs-thpt-luong-the-vinh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-pham-hong-thai-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-8-toan-12-thpt-pham-hong-thai-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-5-toan-11-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-chuyen-le-hong-phong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-9-toan-12-thpt-chuyen-le-hong-phong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-marie-curie-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-7-toan-11-thpt-marie-curie-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-nguyen-gia-thieu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-3-toan-11-thpt-nguyen-gia-thieu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-so-gd-dt-hung-yen-2025-2026":"/tai-lieu/de-on-hk1-so-12-toan-12-so-gd-dt-hung-yen-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-so-gd-dt-hung-yen-2025-2026":"/tai-lieu/de-on-hk1-so-10-toan-11-so-gd-dt-hung-yen-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-8-toan-11-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-chuyen-dai-hoc-vinh-nghe-an-2025-2026":"/tai-lieu/de-on-hk1-so-10-toan-12-thpt-chuyen-dai-hoc-vinh-nghe-an-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-phan-huy-chu-dong-da-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-11-toan-11-thpt-phan-huy-chu-dong-da-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-phan-chau-trinh-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-9-toan-11-thpt-phan-chau-trinh-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-thuong-hien-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-13-toan-12-thpt-nguyen-thuong-hien-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-hoai-duc-a-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-12-toan-11-thpt-hoai-duc-a-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-chuyen-le-khiet-quang-ngai-2025-2026":"/tai-lieu/de-on-hk1-so-15-toan-12-thpt-chuyen-le-khiet-quang-ngai-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-van-xuan-hoai-duc-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-6-toan-11-thpt-van-xuan-hoai-duc-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-bui-thi-xuan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-14-toan-12-thpt-bui-thi-xuan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-mac-dinh-chi-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-13-toan-11-thpt-mac-dinh-chi-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-14-toan-11-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-kien-an-hai-phong-2025-2026":"/tai-lieu/de-on-hk1-so-15-toan-11-thpt-kien-an-hai-phong-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-kien-an-hai-phong-2025-2026":"/tai-lieu/de-on-hk1-so-17-toan-12-thpt-kien-an-hai-phong-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thcs-thpt-luong-the-vinh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-2-toan-10-thcs-thpt-luong-the-vinh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-so-gd-dt-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-11-toan-12-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-nguyen-trai-hoi-an-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-19-toan-11-thpt-nguyen-trai-hoi-an-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-marie-curie-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-18-toan-12-thpt-marie-curie-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-so-gd-dt-can-tho-2025-2026":"/tai-lieu/de-on-hk1-so-19-toan-12-so-gd-dt-can-tho-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-viet-duc-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-3-toan-10-thpt-viet-duc-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-chuyen-le-hong-phong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-16-toan-11-thpt-chuyen-le-hong-phong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-quang-tri-quang-tri-2025-2026":"/tai-lieu/de-on-hk1-so-21-toan-11-thpt-quang-tri-quang-tri-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-b-tran-hung-dao-ninh-binh-2025-2026":"/tai-lieu/de-on-hk1-so-22-toan-12-thpt-b-tran-hung-dao-ninh-binh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-20-toan-12-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-so-gd-dt-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-20-toan-11-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-luong-the-vinh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-21-toan-12-thpt-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-5-toan-10-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-le-quy-don-quang-ngai-2025-2026":"/tai-lieu/de-on-hk1-so-23-toan-11-thpt-le-quy-don-quang-ngai-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-minh-ha-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-4-toan-10-thpt-minh-ha-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-van-xuan-hoai-duc-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-6-toan-10-thpt-van-xuan-hoai-duc-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-trai-hoi-an-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-23-toan-12-thpt-nguyen-trai-hoi-an-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-nguyen-quoc-trinh-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-8-toan-10-thpt-nguyen-quoc-trinh-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-khtn-ha-noi-2023-2024":"/tai-lieu/de-on-hk1-so-9-toan-10-thpt-chuyen-khtn-ha-noi-2023-2024-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-thai-binh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-24-toan-12-thpt-nguyen-thai-binh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-ha-noi-amsterdam-2025-2026":"/tai-lieu/de-on-hk1-so-10-toan-10-thpt-chuyen-ha-noi-amsterdam-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-le-quy-don-ninh-binh-2025-2026":"/tai-lieu/de-on-hk1-so-25-toan-11-thpt-le-quy-don-ninh-binh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-luong-the-vinh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-24-toan-11-thpt-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-ton-that-tung-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-22-toan-11-thpt-ton-that-tung-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-soc-son-ha-noi-2023-2024":"/tai-lieu/de-on-hk1-so-12-toan-10-thpt-soc-son-ha-noi-2023-2024-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-khtn-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-11-toan-10-thpt-chuyen-khtn-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-thu-duc-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-26-toan-12-thpt-thu-duc-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-chi-thanh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-25-toan-12-thpt-nguyen-chi-thanh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-tan-lap-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-14-toan-10-thpt-tan-lap-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thcs-thpt-tran-cao-van-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-27-toan-12-thcs-thpt-tran-cao-van-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-nguyen-du-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-27-toan-11-thpt-nguyen-du-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-15-toan-10-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-16-toan-10-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-cong-tru-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-28-toan-12-thpt-nguyen-cong-tru-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-cu-chinh-lan-phu-tho-2025-2026":"/tai-lieu/de-on-hk1-so-28-toan-11-thpt-cu-chinh-lan-phu-tho-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-mac-dinh-chi-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-29-toan-12-thpt-mac-dinh-chi-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-thanh-mien-hai-phong-2025-2026":"/tai-lieu/de-on-hk1-so-29-toan-11-thpt-thanh-mien-hai-phong-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-truong-thuc-nghiem-khgd-ha-noi-2023-2024":"/tai-lieu/de-on-hk1-so-21-toan-10-truong-thuc-nghiem-khgd-ha-noi-2023-2024-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-quang-tri-quang-tri-2025-2026":"/tai-lieu/de-on-hk1-so-30-toan-12-thpt-quang-tri-quang-tri-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-hung-vuong-phu-tho-2024-2025":"/tai-lieu/de-on-hk1-so-17-toan-10-thpt-chuyen-hung-vuong-phu-tho-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-le-hong-phong-tp-hcm-2024-2025":"/tai-lieu/de-on-hk1-so-20-toan-10-thpt-chuyen-le-hong-phong-tp-hcm-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-so-gd-dt-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-19-toan-10-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-le-trong-tan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-31-toan-12-thpt-le-trong-tan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-thai-binh-thai-binh-2024-2025":"/tai-lieu/de-on-hk1-so-22-toan-10-thpt-chuyen-thai-binh-thai-binh-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-quoc-hoc-hue-2023-2024":"/tai-lieu/de-on-hk1-so-23-toan-10-thpt-chuyen-quoc-hoc-hue-2023-2024-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ly-son-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-1-toan-7-thcs-ly-son-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ngo-gia-tu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-2-toan-7-thcs-ngo-gia-tu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ly-son-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-1-toan-6-thcs-ly-son-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-do-ngoc-du-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-6-toan-6-thcs-do-ngoc-du-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ngo-gia-tu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-2-toan-6-thcs-ngo-gia-tu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-hat-mon-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-3-toan-6-thcs-hat-mon-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-giang-bien-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-5-toan-6-thcs-giang-bien-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-phuong-dong-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-8-toan-6-thcs-phuong-dong-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-nguyen-binh-khiem-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-4-toan-6-thcs-nguyen-binh-khiem-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-hat-mon-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-3-toan-7-thcs-hat-mon-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-huynh-thuc-khang-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-7-toan-6-thcs-huynh-thuc-khang-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-giang-bien-ha-noi-2025-2026-de-1":"/tai-lieu/de-on-hk1-so-5-toan-7-thcs-giang-bien-ha-noi-2025-2026-de-1-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-le-quy-don-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-24-toan-10-thpt-chuyen-le-quy-don-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ly-thanh-tong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-11-toan-6-thcs-ly-thanh-tong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-nguyen-binh-khiem-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-4-toan-7-thcs-nguyen-binh-khiem-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-tuong-binh-hiep-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-10-toan-6-thcs-tuong-binh-hiep-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-giang-bien-ha-noi-2025-2026-de-2":"/tai-lieu/de-on-hk1-so-6-toan-7-thcs-giang-bien-ha-noi-2025-2026-de-2-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-huong-hoa-quang-tri-2025-2026":"/tai-lieu/de-on-hk1-so-32-toan-12-thpt-huong-hoa-quang-tri-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-mao-khe-ii-quang-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-12-toan-6-thcs-mao-khe-ii-quang-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ai-mo-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-9-toan-6-thcs-ai-mo-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-huynh-thuc-khang-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-9-toan-7-thcs-huynh-thuc-khang-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-do-ngoc-du-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-7-toan-7-thcs-do-ngoc-du-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-duc-giang-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-8-toan-7-thcs-duc-giang-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ai-mo-ha-noi-2025-2026-ma-701":"/tai-lieu/de-on-hk1-so-11-toan-7-thcs-ai-mo-ha-noi-2025-2026-ma-701-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-phuong-dong-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-10-toan-7-thcs-phuong-dong-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ngoc-thuy-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-17-toan-6-thcs-ngoc-thuy-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-binh-chieu-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-33-toan-12-thpt-binh-chieu-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-tuong-binh-hiep-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-13-toan-7-thcs-tuong-binh-hiep-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ai-mo-ha-noi-2025-2026-ma-702":"/tai-lieu/de-on-hk1-so-12-toan-7-thcs-ai-mo-ha-noi-2025-2026-ma-702-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-pham-huu-lau-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-15-toan-6-thcs-pham-huu-lau-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-vo-truong-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-21-toan-6-thcs-vo-truong-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-phu-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-13-toan-6-thcs-phu-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-tran-quy-cap-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-16-toan-6-thcs-tran-quy-cap-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-an-dien-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-14-toan-6-thcs-an-dien-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-truong-luong-the-vinh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-20-toan-6-truong-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-chuyen-ngoai-ngu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-34-toan-12-thpt-chuyen-ngoai-ngu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ly-thanh-tong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-14-toan-7-thcs-ly-thanh-tong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-pham-huu-lau-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-17-toan-7-thcs-pham-huu-lau-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-an-dien-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-16-toan-7-thcs-an-dien-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-pham-dinh-ho-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-19-toan-6-thcs-pham-dinh-ho-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-phuc-dong-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-18-toan-6-thcs-phuc-dong-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-phu-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-15-toan-7-thcs-phu-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-tran-quy-cap-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-18-toan-7-thcs-tran-quy-cap-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-tan-trieu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-23-toan-6-thcs-tan-trieu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ngoc-thuy-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-19-toan-7-thcs-ngoc-thuy-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-ngo-quyen-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-35-toan-12-thpt-ngo-quyen-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-long-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-22-toan-6-thcs-long-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-le-ngoc-han-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-24-toan-6-thcs-le-ngoc-han-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-nghia-an-nghe-an-2025-2026":"/tai-lieu/de-on-hk1-so-25-toan-6-thcs-nghia-an-nghe-an-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ngoc-lam-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-26-toan-6-thcs-ngoc-lam-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-phuc-dong-ha-noi-2025-2026-de-701":"/tai-lieu/de-on-hk1-so-20-toan-7-thcs-phuc-dong-ha-noi-2025-2026-de-701-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ly-thuong-kiet-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-28-toan-6-thcs-ly-thuong-kiet-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hsg-toan-11-thpt-hung-vuong-dong-nai-2026-2027-lan-1":"/tai-lieu/de-hsg-so-1-toan-11-thpt-hung-vuong-dong-nai-2026-2027-lan-1-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-pham-dinh-ho-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-22-toan-7-thcs-pham-dinh-ho-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-truong-luong-the-vinh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-23-toan-7-truong-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-phuoc-buu-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-27-toan-6-thcs-phuoc-buu-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-le-loi-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-30-toan-6-thcs-le-loi-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-hoa-hieu-2-nghe-an-2025-2026":"/tai-lieu/de-on-hk1-so-31-toan-6-thcs-hoa-hieu-2-nghe-an-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-long-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-25-toan-7-thcs-long-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-trung-vuong-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-29-toan-6-thcs-trung-vuong-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-vo-truong-toan-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-24-toan-7-thcs-vo-truong-toan-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-tan-trieu-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-26-toan-7-thcs-tan-trieu-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-le-hong-phong-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-32-toan-6-thcs-le-hong-phong-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-le-ngoc-han-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-27-toan-7-thcs-le-ngoc-han-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-que-son-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-37-toan-12-thpt-que-son-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-chu-van-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-34-toan-6-thcs-chu-van-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-nghia-an-nghe-an-2025-2026":"/tai-lieu/de-on-hk1-so-28-toan-7-thcs-nghia-an-nghe-an-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-kim-dong-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-35-toan-6-thcs-kim-dong-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-xa-dong-anh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-33-toan-6-xa-dong-anh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-tay-son-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-32-toan-7-thcs-tay-son-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ngoc-lam-ha-noi-2025-2026-ma-701":"/tai-lieu/de-on-hk1-so-29-toan-7-thcs-ngoc-lam-ha-noi-2025-2026-ma-701-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-36-toan-6-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-marie-curie-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-26-toan-10-thpt-marie-curie-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-so-gd-dt-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-37-toan-6-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-nguyen-hue-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-33-toan-7-thcs-nguyen-hue-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-truong-tran-dai-nghia-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-38-toan-6-truong-tran-dai-nghia-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-le-loi-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-31-toan-7-thcs-le-loi-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-phuoc-buu-tp-hcm-2025-2026-de-1":"/tai-lieu/de-on-hk1-so-30-toan-7-thcs-phuoc-buu-tp-hcm-2025-2026-de-1-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ngo-si-lien-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-39-toan-6-thcs-ngo-si-lien-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-nguyen-thi-minh-khai-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-40-toan-6-thcs-nguyen-thi-minh-khai-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-so-gd-dt-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-36-toan-7-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-on-hk1-toan-6-th-thcs-lam-thao-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-41-toan-6-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-thanh-cong-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-37-toan-7-thcs-thanh-cong-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-xa-dong-anh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-34-toan-7-xa-dong-anh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-cum-chuyen-mon-so-14-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-42-toan-6-cum-chuyen-mon-so-14-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-so-1-le-loi-quang-tri-2025-2026":"/tai-lieu/de-on-hk1-so-38-toan-12-thpt-so-1-le-loi-quang-tri-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-chu-van-an-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-35-toan-7-thcs-chu-van-an-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-thai-thinh-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-38-toan-7-thcs-thai-thinh-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-ngoc-lam-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-45-toan-6-thcs-ngoc-lam-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-ban-mai-school-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-44-toan-6-ban-mai-school-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-phuc-dong-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-46-toan-6-thcs-phuc-dong-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-phan-dinh-giot-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-47-toan-6-thcs-phan-dinh-giot-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-phong-gd-dt-chuong-my-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-49-toan-6-phong-gd-dt-chuong-my-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-thcs-phuc-dien-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-50-toan-6-thcs-phuc-dien-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-hoa-vang-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-30-toan-11-thpt-hoa-vang-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-ngo-si-lien-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-44-toan-7-thcs-ngo-si-lien-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-nguyen-truong-to-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-46-toan-7-thcs-nguyen-truong-to-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-truong-m-v-lomonoxop-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-48-toan-7-truong-m-v-lomonoxop-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-cum-chuyen-mon-so-14-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-45-toan-7-cum-chuyen-mon-so-14-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-6-phong-gd-dt-quoc-oai-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-48-toan-6-phong-gd-dt-quoc-oai-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-thanh-mien-hai-phong-2025-2026":"/tai-lieu/de-on-hk1-so-39-toan-12-thpt-thanh-mien-hai-phong-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-luong-the-vinh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-28-toan-10-thpt-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-truong-marie-curie-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-47-toan-7-truong-marie-curie-ha-noi-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-phan-chau-trinh-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-27-toan-10-thpt-phan-chau-trinh-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-phu-loc-hue-2025-2026":"/tai-lieu/de-on-hk1-so-40-toan-12-thpt-phu-loc-hue-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-so-1-le-loi-quang-tri-2025-2026":"/tai-lieu/de-on-hk1-so-32-toan-11-thpt-so-1-le-loi-quang-tri-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-giua-ki-1-toan-9-thcs-truong-chinh-tp-hcm-2026-2027":"/tai-lieu/de-on-ghk1-so-1-toan-9-thcs-truong-chinh-tp-hcm-2026-2027-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-giua-ki-1-toan-9-thcs-tu-liem-2-ha-noi-2026-2027":"/tai-lieu/de-on-ghk1-so-3-toan-9-thcs-tu-liem-2-ha-noi-2026-2027-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-giua-ki-1-toan-9-thcs-nghia-tan-ha-noi-2026-2027":"/tai-lieu/de-on-ghk1-so-2-toan-9-thcs-nghia-tan-ha-noi-2026-2027-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-ha-long-quang-ninh-2024-2025":"/tai-lieu/de-on-hk1-so-30-toan-10-thpt-chuyen-ha-long-quang-ninh-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-tran-phu-hai-phong-2024-2025":"/tai-lieu/de-on-hk1-so-29-toan-10-thpt-chuyen-tran-phu-hai-phong-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-so-1-le-hong-phong-dak-lak-2025-2026":"/tai-lieu/de-on-hk1-so-41-toan-12-thpt-so-1-le-hong-phong-dak-lak-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-hoa-vang-da-nang-2025-2026":"/tai-lieu/de-on-hk1-so-42-toan-12-thpt-hoa-vang-da-nang-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-giua-ki-1-toan-8-thcs-truong-chinh-tp-hcm-2026-2027":"/tai-lieu/de-on-ghk1-so-1-toan-8-thcs-truong-chinh-tp-hcm-2026-2027-giai-chi-tiet","/tai-lieu/bo-10-de-on-hk1-toan-10-chinh-phuc-diem-9-10-dap-an-chi-tiet":"/tai-lieu/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-giai-chi-tiet","/tai-lieu/chuyen-de-mu-logarit-lop-11-kntt":"/tai-lieu/chuyen-de-so-1-mu-logarit-lop-11-kntt-giai-chi-tiet","/tai-lieu/tong-hop-de-thi-thu-tn-thpt-sieu-hay-2026-2027-moi":"/tai-lieu/de-thi-thu-so-6-tn-thpt-sieu-hay-2026-2027-moi-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-thi-thu-thpt-ngo-si-lien-bac-ninh-3-de-on-tap-thang-11-2026-202":"/tai-lieu/de-thi-thu-so-4-thpt-ngo-si-lien-bac-ninh-3-de-on-tap-thang-11-2026-2027-giai-ch","/tai-lieu/giai-de-thi-thu-thpt-tran-phu-phu-tho-11-2026-3-de-on-tap":"/tai-lieu/de-thi-thu-so-5-giai-de-thi-thu-thpt-tran-phu-phu-tho-11-2026-3-de-on-tap-giai-c","/tai-lieu/giai-chi-tiet-de-khao-sat-lan-2-toan-9-thcs-nam-tu-liem-2025-2026":"/tai-lieu/de-khao-sat-so-3-lan-2-toan-9-thcs-nam-tu-liem-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-kscl-thang-11-toan-9-thcs-bac-tu-liem-2025-2026":"/tai-lieu/de-khao-sat-so-1-thang-11-toan-9-thcs-bac-tu-liem-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-kscl-thang-11-toan-9-thcs-chu-van-an-tay-ho-2025-2026":"/tai-lieu/de-khao-sat-so-2-thang-11-toan-9-thcs-chu-van-an-tay-ho-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-kscl-thang-11-toan-9-thcs-phu-thuong-2025-2026":"/tai-lieu/de-khao-sat-so-5-thang-11-toan-9-thcs-phu-thuong-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-kscl-thang-11-toan-9-thcs-nhat-tan-2025-2026":"/tai-lieu/de-khao-sat-so-4-thang-11-toan-9-thcs-nhat-tan-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-8-th-thcs-lam-thao-bac-ninh-2025-2026-de-so-1":"/tai-lieu/de-on-hk1-so-52-toan-8-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-on-luyen-hk1-toan-9-th-thcs-lam-thao-bac-ninh-2025-2026":"/tai-lieu/de-on-hk1-so-63-toan-9-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-minh-hoa-hk1-toan-9-thcs-dong-thanh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-78-de-minh-hoa-hk1-toan-9-thcs-dong-thanh-tp-hcm-2025-2026-giai-chi","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-6-toan-12-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026-giai-ch","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-4-toan-11-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026-giai-ch","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026":"/tai-lieu/de-on-hk1-so-16-toan-12-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026-giai-c","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026":"/tai-lieu/de-on-hk1-so-17-toan-11-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026-giai-c","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-thpt-nguyen-thi-minh-khai-ha-tinh-2025-2026":"/tai-lieu/de-on-hk1-so-18-toan-11-thpt-nguyen-thi-minh-khai-ha-tinh-2025-2026-giai-chi-tie","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026":"/tai-lieu/de-on-hk1-so-7-toan-10-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026-giai-ch","/tai-lieu/giai-chi-tiet-de-hk1-toan-11-th-thcs-thpt-truong-vinh-ky-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-26-toan-11-th-thcs-thpt-truong-vinh-ky-tp-hcm-2025-2026-giai-chi-ti","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026":"/tai-lieu/de-on-hk1-so-13-toan-10-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026-giai-c","/tai-lieu/giai-chi-tiet-de-thi-thu-hk1-toan-10-thpt-doan-thi-diem-ha-noi-2024-2025":"/tai-lieu/de-on-hk1-so-18-toan-10-thpt-doan-thi-diem-ha-noi-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-12-thpt-nguyen-thi-minh-khai-ha-tinh-2025-2026":"/tai-lieu/de-on-hk1-so-36-toan-12-thpt-nguyen-thi-minh-khai-ha-tinh-2025-2026-giai-chi-tie","/tai-lieu/giai-chi-tiet-de-hk1-toan-7-thcs-thai-nien-lao-cai-2025-2026-de-so-1":"/tai-lieu/de-on-hk1-so-21-toan-7-thcs-thai-nien-lao-cai-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hk1-toan-10-thpt-chuyen-thai-nguyen-thai-nguyen-2025-2026":"/tai-lieu/de-on-hk1-so-25-toan-10-thpt-chuyen-thai-nguyen-thai-nguyen-2025-2026-giai-chi-t","/tai-lieu/giai-chi-tiet-de-chon-hsg-toan-10-thpt-chuyen-khtn-ha-noi-2026-2027":"/tai-lieu/de-hsg-cap-truong-so-1-toan-10-thpt-chuyen-khtn-ha-noi-2026-2027-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-tham-khao-hk1-toan-6-thcs-dong-thanh-tp-hcm-2025-2026":"/tai-lieu/de-on-hk1-so-43-de-tham-khao-hk1-toan-6-thcs-dong-thanh-tp-hcm-2025-2026-giai-ch","/tai-lieu/giai-chi-tiet-de-on-tap-hk1-toan-11-thpt-chuyen-luong-van-chanh-dak-lak-2025-202":"/tai-lieu/de-on-hk1-so-31-toan-11-thpt-chuyen-luong-van-chanh-dak-lak-2025-2026-giai-chi-t","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-quoc-gia-vmo-2024-2025":"/tai-lieu/de-hsg-quoc-gia-so-2-toan-12-quoc-gia-vmo-2024-2025-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-tham-khao-hk1-toan-7-thcs-dong-thanh-tp-hcm-de-1-2025-2026":"/tai-lieu/de-on-hk1-so-49-de-tham-khao-hk1-toan-7-thcs-dong-thanh-tp-hcm-de-1-2025-2026-gi","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-ha-noi-bang-b-2026-2027":"/tai-lieu/de-hsg-quoc-gia-so-1-toan-12-chon-doi-tuyen-quoc-gia-ha-noi-bang-b-2026-2027-gia","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-ha-noi-bang-b-2025-2026":"/tai-lieu/de-hsg-quoc-gia-so-4-toan-12-chon-doi-tuyen-quoc-gia-ha-noi-bang-b-2025-2026-gia","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-ha-noi-2024-2025":"/tai-lieu/de-hsg-quoc-gia-so-5-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-ha-noi-2024-2025-g","/tai-lieu/giai-chi-tiet-de-tham-khao-hk1-toan-7-thcs-dong-thanh-tp-hcm-de-2-2025-2026":"/tai-lieu/de-on-hk1-so-50-de-tham-khao-hk1-toan-7-thcs-dong-thanh-tp-hcm-de-2-2025-2026-gi","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-ha-tinh-2025-2026":"/tai-lieu/de-hsg-quoc-gia-so-7-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-ha-tinh-2025-2026-","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-truong-dai-hoc-vinh-nghe-an":"/tai-lieu/de-hsg-quoc-gia-so-6-toan-12-chon-doi-tuyen-quoc-gia-truong-dai-hoc-vinh-nghe-an","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-quoc-gia-vmo-2025-2026":"/tai-lieu/de-hsg-quoc-gia-so-3-toan-12-quoc-gia-vmo-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-quoc-gia-vmo-2023-2024":"/tai-lieu/de-hsg-quoc-gia-so-10-toan-12-quoc-gia-vmo-2023-2024-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-phu-tho-2025-2026":"/tai-lieu/de-hsg-quoc-gia-so-9-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-phu-tho-2025-2026-","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-quang-ninh-2025-20":"/tai-lieu/de-hsg-quoc-gia-so-8-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-quang-ninh-2025-20","/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-hai-phong-2026-202":"/tai-lieu/de-hsg-quoc-gia-so-11-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-hai-phong-2026-20","/tai-lieu/giai-chi-tiet-de-on-luyen-hk1-toan-7-th-thcs-lam-thao-bac-ninh-de-so-1-2025-2026":"/tai-lieu/de-on-hk1-so-39-toan-7-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-on-luyen-hk1-toan-7-th-thcs-lam-thao-bac-ninh-de-so-2-2025-2026":"/tai-lieu/de-on-hk1-so-40-toan-7-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-on-luyen-hk1-toan-7-th-thcs-lam-thao-bac-ninh-de-so-3-2025-2026":"/tai-lieu/de-on-hk1-so-41-toan-7-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-on-luyen-hk1-toan-7-th-thcs-lam-thao-bac-ninh-de-so-4-2025-2026":"/tai-lieu/de-on-hk1-so-42-toan-7-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/giai-chi-tiet-de-on-luyen-hk1-toan-7-th-thcs-lam-thao-bac-ninh-de-so-5-2025-2026":"/tai-lieu/de-on-hk1-so-43-toan-7-th-thcs-lam-thao-bac-ninh-2025-2026-giai-chi-tiet","/tai-lieu/chuyen-de-vecto-lop-10-kntt-13-dang-toan-tu-de-den-kho-toan-thuc-te-va-100-bai-t":"/tai-lieu/tong-on-chuong-vecto-so-2-vecto-lop-10-kntt-13-dang-toan-tu-de-den-kho-toan-thuc","/luyen-de/luyen-tap-nhanh-toan-9-can-thuc-he-phuong-trinh-ti-so-luong-giac":"/luyen-de/luyen-tap-nhanh-so-1-toan-9-can-thuc-he-phuong-trinh-ti-so-luong-giac-lam-online","/luyen-de/de-kiem-tra-giua-ky-i-toan-10-nam-2026-2027-thpt-hung-vuong-dong-nai-ma-de-1003":"/luyen-de/de-on-ghk1-so-2-toan-10-thpt-hung-vuong-dong-nai-2026-2027-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-01":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-1-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-02":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-2-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-03":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-3-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-04":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-4-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-05":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-5-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-06":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-6-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-07":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-7-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-08":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-8-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-09":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-9-lam-online","/luyen-de/de-chinh-phuc-diem-9-10-toan-10-on-tap-cuoi-hk1-de-so-10":"/luyen-de/de-on-hk1-so-1-bo-10-de-toan-10-chinh-phuc-diem-9-10-de-10-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-chuyen-ha-noi-amsterdam-ma-de-11":"/luyen-de/de-on-hk1-so-4-toan-12-thpt-chuyen-ha-noi-amsterdam-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-chuyen-ngoai-ngu-ha-noi-ma-de-10":"/luyen-de/de-on-hk1-so-34-toan-12-thpt-chuyen-ngoai-ngu-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thcs-thpt-luong-the-vinh-ha-noi-ma-de":"/luyen-de/de-on-hk1-so-1-toan-12-thcs-thpt-luong-the-vinh-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-viet-duc-ha-noi-ma-de-9653":"/luyen-de/de-on-hk1-so-3-toan-12-thpt-viet-duc-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-tran-phu-hoan-kiem-ha-noi-ma-de-":"/luyen-de/de-on-hk1-so-2-toan-12-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-nguyen-thi-minh-khai-ha-noi-ma-d":"/luyen-de/de-on-hk1-so-5-toan-12-thpt-nguyen-thi-minh-khai-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-pham-hong-thai-ha-noi-ma-de-1202":"/luyen-de/de-on-hk1-so-8-toan-12-thpt-pham-hong-thai-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thcs-thpt-luong-the-vinh-ha-noi-ma-de":"/luyen-de/de-on-hk1-so-2-toan-11-thcs-thpt-luong-the-vinh-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-chuyen-le-hong-phong-tp-hcm-ma-d":"/luyen-de/de-on-hk1-so-9-toan-12-thpt-chuyen-le-hong-phong-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-marie-curie-tp-hcm-ma-de-16":"/luyen-de/de-on-hk1-so-7-toan-11-thpt-marie-curie-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-chuyen-dai-hoc-vinh-nghe-an-ma-d":"/luyen-de/de-on-hk1-so-10-toan-12-thpt-chuyen-dai-hoc-vinh-nghe-an-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-so-gd-dt-bac-ninh-ma-de-0101":"/luyen-de/de-on-hk1-so-11-toan-12-so-gd-dt-bac-ninh-2025-2026-lam-online","/luyen-de/de-khao-sat-chat-luong-cuoi-hoc-ki-i-toan-12-nam-2025-2026-so-gd-dt-hung-yen-ma-":"/luyen-de/de-on-hk1-so-12-toan-12-so-gd-dt-hung-yen-2025-2026-lam-online","/luyen-de/de-khao-sat-chat-luong-cuoi-hoc-ki-i-toan-11-nam-2025-2026-so-gd-dt-hung-yen-ma-":"/luyen-de/de-on-hk1-so-10-toan-11-so-gd-dt-hung-yen-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-nguyen-thuong-hien-tp-hcm-ma-de-":"/luyen-de/de-on-hk1-so-13-toan-12-thpt-nguyen-thuong-hien-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-bui-thi-xuan-tp-hcm-ma-de-3225":"/luyen-de/de-on-hk1-so-14-toan-12-thpt-bui-thi-xuan-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-kien-an-hai-phong-ma-de-101":"/luyen-de/de-on-hk1-so-17-toan-12-thpt-kien-an-hai-phong-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-chuyen-le-hong-phong-tp-hcm":"/luyen-de/de-on-hk1-so-16-toan-11-thpt-chuyen-le-hong-phong-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-marie-curie-tp-hcm-ma-de-19":"/luyen-de/de-on-hk1-so-18-toan-12-thpt-marie-curie-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-10-nam-2025-2026-thcs-thpt-luong-the-vinh-ha-noi-ma-de":"/luyen-de/de-on-hk1-so-2-toan-10-thcs-thpt-luong-the-vinh-ha-noi-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-so-gd-dt-can-tho-ma-de-2101":"/luyen-de/de-on-hk1-so-19-toan-12-so-gd-dt-can-tho-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-nguyen-thi-minh-khai-tp-hcm-ma-d":"/luyen-de/de-on-hk1-so-20-toan-12-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-luong-the-vinh-tp-hcm-ma-de":"/luyen-de/de-on-hk1-so-21-toan-12-thpt-luong-the-vinh-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-10-nam-2024-2025-thpt-minh-ha-ha-noi-ma-de-001":"/luyen-de/de-on-hk1-so-4-toan-10-thpt-minh-ha-ha-noi-2024-2025-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-b-tran-hung-dao-ninh-binh-ma-de-":"/luyen-de/de-on-hk1-so-22-toan-12-thpt-b-tran-hung-dao-ninh-binh-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-le-quy-don-ninh-binh-ma-de-":"/luyen-de/de-on-hk1-so-25-toan-11-thpt-le-quy-don-ninh-binh-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-10-nam-2025-2026-thpt-chuyen-ha-noi-amsterdam":"/luyen-de/de-on-hk1-so-10-toan-10-thpt-chuyen-ha-noi-amsterdam-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-nguyen-chi-thanh-tp-hcm-ma-":"/luyen-de/de-on-hk1-so-25-toan-12-thpt-nguyen-chi-thanh-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-thu-duc-tp-hcm-ma-de-1203":"/luyen-de/de-on-hk1-so-26-toan-12-thpt-thu-duc-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-nguyen-du-tp-hcm-ma-de-1103":"/luyen-de/de-on-hk1-so-27-toan-11-thpt-nguyen-du-tp-hcm-2025-2026-lam-online","/luyen-de/de-thi-hoc-ki-i-toan-10-nam-2024-2025-thpt-tan-lap-ha-noi-ma-de-101":"/luyen-de/de-on-hk1-so-14-toan-10-thpt-tan-lap-ha-noi-2024-2025-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thcs-thpt-tran-cao-van-tp-hcm-ma-de-1":"/luyen-de/de-on-hk1-so-27-toan-12-thcs-thpt-tran-cao-van-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-nguyen-cong-tru-tp-hcm-ma-de-120":"/luyen-de/de-on-hk1-so-28-toan-12-thpt-nguyen-cong-tru-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ky-i-toan-10-nam-2024-2025-chuyen-hung-vuong-phu-tho-ma-de-106":"/luyen-de/de-on-hk1-so-17-toan-10-thpt-chuyen-hung-vuong-phu-tho-2024-2025-lam-online","/luyen-de/de-thi-thu-hoc-ki-i-toan-10-nam-2024-2025-thpt-doan-thi-diem-ha-noi-ma-de-101":"/luyen-de/de-on-hk1-so-18-toan-10-thpt-doan-thi-diem-ha-noi-2024-2025-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-10-nam-2024-2025-thpt-chuyen-le-hong-phong-tp-hcm":"/luyen-de/de-on-hk1-so-20-toan-10-thpt-chuyen-le-hong-phong-tp-hcm-2024-2025-lam-online","/luyen-de/de-khao-sat-cuoi-hoc-ky-i-toan-10-nam-2024-2025-thpt-chuyen-thai-binh-ma-de-001":"/luyen-de/de-on-hk1-so-22-toan-10-thpt-chuyen-thai-binh-thai-binh-2024-2025-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-le-trong-tan-tp-hcm-ma-de-121":"/luyen-de/de-on-hk1-so-31-toan-12-thpt-le-trong-tan-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ky-i-toan-12-nam-2025-2026-thpt-huong-hoa-quang-tri-ma-de-0121":"/luyen-de/de-on-hk1-so-32-toan-12-thpt-huong-hoa-quang-tri-2025-2026-lam-online","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-binh-chieu-tp-hcm-ma-de-1211":"/luyen-de/de-on-hk1-so-33-toan-12-thpt-binh-chieu-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ky-i-toan-12-nam-2025-2026-thpt-ngo-quyen-tp-hcm-ma-de-1204":"/luyen-de/de-on-hk1-so-35-toan-12-thpt-ngo-quyen-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ki-i-toan-12-nam-2025-2026-thpt-nguyen-thi-minh-khai-ha-tinh-ma":"/luyen-de/de-on-hk1-so-36-toan-12-thpt-nguyen-thi-minh-khai-ha-tinh-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-10-nam-2025-2026-thpt-marie-curie-tp-hcm-ma-de-10":"/luyen-de/de-on-hk1-so-26-toan-10-thpt-marie-curie-tp-hcm-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ky-i-toan-12-nam-2025-2026-thpt-so-1-le-loi-quang-tri-ma-de-102":"/luyen-de/de-on-hk1-so-38-toan-12-thpt-so-1-le-loi-quang-tri-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ki-i-toan-12-nam-2025-2026-thpt-thanh-mien-hai-phong-ma-de-1201":"/luyen-de/de-on-hk1-so-39-toan-12-thpt-thanh-mien-hai-phong-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ki-i-toan-12-nam-2025-2026-thpt-so-1-le-hong-phong-dak-lak-ma-d":"/luyen-de/de-on-hk1-so-41-toan-12-thpt-so-1-le-hong-phong-dak-lak-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-10-nam-2024-2025-thpt-chuyen-ha-long-quang-ninh-m":"/luyen-de/de-on-hk1-so-30-toan-10-thpt-chuyen-ha-long-quang-ninh-2024-2025-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-so-gd-dt-bac-ninh":"/tai-lieu/de-on-hk1-so-20-toan-11-so-gd-dt-bac-ninh-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-th-thcs-va-thpt-truong-vinh-ky-t":"/tai-lieu/de-on-hk1-so-26-toan-11-th-thcs-thpt-truong-vinh-ky-tp-hcm-2025-2026-giai-chi-ti","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-chuyen-nguyen-tat-thanh-qua":"/tai-lieu/de-on-hk1-so-17-toan-11-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026-giai-c","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-hoai-duc-a-ha-noi-ma-de-110":"/tai-lieu/de-on-hk1-so-12-toan-11-thpt-hoai-duc-a-ha-noi-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-le-quy-don-quang-ngai-ma-de":"/tai-lieu/de-on-hk1-so-23-toan-11-thpt-le-quy-don-quang-ngai-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-mac-dinh-chi-tp-hcm-ma-de-2":"/tai-lieu/de-on-hk1-so-13-toan-11-thpt-mac-dinh-chi-tp-hcm-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-nguyen-thi-minh-khai-ha-tin":"/tai-lieu/de-on-hk1-so-18-toan-11-thpt-nguyen-thi-minh-khai-ha-tinh-2025-2026-giai-chi-tie","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-nguyen-trai-hoi-an-da-nang-":"/tai-lieu/de-on-hk1-so-19-toan-11-thpt-nguyen-trai-hoi-an-da-nang-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-phan-chau-trinh-da-nang-ma-":"/tai-lieu/de-on-hk1-so-9-toan-11-thpt-phan-chau-trinh-da-nang-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-ton-that-tung-da-nang-ma-de":"/tai-lieu/de-on-hk1-so-22-toan-11-thpt-ton-that-tung-da-nang-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-chuyen-le-khiet-quang-ngai-":"/tai-lieu/de-on-hk1-so-15-toan-12-thpt-chuyen-le-khiet-quang-ngai-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-chuyen-nguyen-tat-thanh-qua":"/tai-lieu/de-on-hk1-so-16-toan-12-thpt-chuyen-nguyen-tat-thanh-quang-ngai-2025-2026-giai-c","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-mac-dinh-chi-tp-hcm-ma-de-2":"/tai-lieu/de-on-hk1-so-29-toan-12-thpt-mac-dinh-chi-tp-hcm-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-nguyen-thai-binh-tp-hcm-ma-":"/tai-lieu/de-on-hk1-so-24-toan-12-thpt-nguyen-thai-binh-tp-hcm-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-12-nam-2025-2026-thpt-nguyen-trai-hoi-an-da-nang-":"/tai-lieu/de-on-hk1-so-23-toan-12-thpt-nguyen-trai-hoi-an-da-nang-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-ki-i-toan-11-nam-2025-2026-thpt-hoa-vang-da-nang-ma-de-101":"/tai-lieu/de-on-hk1-so-30-toan-11-thpt-hoa-vang-da-nang-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-ki-i-toan-11-nam-2025-2026-thpt-so-1-le-loi-quang-tri-ma-de-101":"/tai-lieu/de-on-hk1-so-32-toan-11-thpt-so-1-le-loi-quang-tri-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-ki-i-toan-12-nam-2025-2026-thpt-hoa-vang-da-nang-ma-de-0101":"/tai-lieu/de-on-hk1-so-42-toan-12-thpt-hoa-vang-da-nang-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-ki-i-toan-12-nam-2025-2026-thpt-que-son-da-nang-ma-de-101":"/tai-lieu/de-on-hk1-so-37-toan-12-thpt-que-son-da-nang-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-ky-i-toan-11-nam-2025-2026-thpt-thanh-mien-hai-phong-ma-de-1101":"/tai-lieu/de-on-hk1-so-29-toan-11-thpt-thanh-mien-hai-phong-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-cuoi-ky-i-toan-12-nam-2025-2026-thpt-phu-loc-hue-ma-de-132":"/tai-lieu/de-on-hk1-so-40-toan-12-thpt-phu-loc-hue-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-cu-chinh-lan-phu-tho-ma-de-2345":"/tai-lieu/de-on-hk1-so-28-toan-11-thpt-cu-chinh-lan-phu-tho-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-kien-an-hai-phong-ma-de-101":"/tai-lieu/de-on-hk1-so-15-toan-11-thpt-kien-an-hai-phong-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-nguyen-gia-thieu-ha-noi-ma-de-11":"/tai-lieu/de-on-hk1-so-3-toan-11-thpt-nguyen-gia-thieu-ha-noi-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-nguyen-thi-minh-khai-tp-hcm-ma-d":"/tai-lieu/de-on-hk1-so-14-toan-11-thpt-nguyen-thi-minh-khai-tp-hcm-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-phan-huy-chu-dong-da-ha-noi-ma-d":"/tai-lieu/de-on-hk1-so-11-toan-11-thpt-phan-huy-chu-dong-da-ha-noi-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-phung-khac-khoan-thach-that-ha-n":"/tai-lieu/de-on-hk1-so-4-toan-11-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026-giai-ch","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-tran-phu-hoan-kiem-ha-noi-ma-de-":"/tai-lieu/de-on-hk1-so-8-toan-11-thpt-tran-phu-hoan-kiem-ha-noi-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-van-xuan-hoai-duc-ha-noi-de-le":"/tai-lieu/de-on-hk1-so-6-toan-11-thpt-van-xuan-hoai-duc-ha-noi-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-truong-thuc-hanh-sai-gon-tp-hcm-ma-de":"/tai-lieu/de-on-hk1-so-5-toan-11-truong-thuc-hanh-sai-gon-tp-hcm-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-phung-khac-khoan-thach-that-ha-n":"/tai-lieu/de-on-hk1-so-6-toan-12-thpt-phung-khac-khoan-thach-that-ha-noi-2025-2026-giai-ch","/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-van-xuan-hoai-duc-ha-noi-de-le":"/tai-lieu/de-on-hk1-so-7-toan-12-thpt-van-xuan-hoai-duc-ha-noi-2025-2026-giai-chi-tiet","/luyen-de/de-on-tap-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-chuyen-luong-van-chanh-dak-la":"/tai-lieu/de-on-hk1-so-31-toan-11-thpt-chuyen-luong-van-chanh-dak-lak-2025-2026-giai-chi-t","/luyen-de/de-luyen-thi-tn-thpt-mon-toan-de-so-01-pham-vi-hk1-lop-12":"/luyen-de/de-thi-thu-so-13-tn-thpt-pham-vi-hk1-lop-12-lam-online","/luyen-de/de-kiem-tra-thuong-xuyen-toan-12-thcs-thpt-nguyen-khuyen-06-11-2026-ma-de-102":"/luyen-de/de-thi-thu-so-12-de-danh-gia-thuong-xuyen-toan-12-thcs-thpt-nguyen-khuyen-tp-hcm","/luyen-de/de-thi-thu-tn-thpt-2026-2027-mon-toan-th-thcs-thpt-le-thanh-tong-ma-de-003":"/luyen-de/de-thi-thu-so-2-le-thanh-tong-11-2026-lam-online","/luyen-de/de-kiem-tra-dinh-ky-toan-12-thcs-thpt-nguyen-khuyen-13-11-2026-ma-de-323":"/luyen-de/de-thi-thu-so-3-nguyen-khuyen-ngay-13-11-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-ky-i-toan-12-nam-2025-2026-thpt-quang-tri-quang-tri-ma-de-1111":"/luyen-de/de-on-hk1-so-30-toan-12-thpt-quang-tri-quang-tri-2025-2026-lam-online","/luyen-de/de-kiem-tra-cuoi-hoc-ki-i-toan-11-nam-2025-2026-thpt-quang-tri-quang-tri-ma-de-1":"/tai-lieu/de-on-hk1-so-21-toan-11-thpt-quang-tri-quang-tri-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-luong-the-vinh-tp-hcm-ma-de-111":"/tai-lieu/de-on-hk1-so-24-toan-11-thpt-luong-the-vinh-tp-hcm-2025-2026-giai-chi-tiet","/luyen-de/de-kiem-tra-hoc-ki-i-toan-11-nam-2025-2026-thpt-nhan-chinh-ha-noi-ma-de-456":"/tai-lieu/de-on-hk1-so-1-lop-11-thpt-nhan-chinh-2025-2026-va-3-de-tuong-tu-giai-chi-tiet","/luyen-de/de-on-luyen-hoc-ki-i-toan-11-de-so-01-tuong-tu-de-thpt-nhan-chinh":"/tai-lieu/de-on-hk1-so-1-lop-11-thpt-nhan-chinh-2025-2026-va-3-de-tuong-tu-giai-chi-tiet","/luyen-de/de-on-luyen-hoc-ki-i-toan-11-de-so-02-tuong-tu-de-thpt-nhan-chinh":"/tai-lieu/de-on-hk1-so-1-lop-11-thpt-nhan-chinh-2025-2026-va-3-de-tuong-tu-giai-chi-tiet","/luyen-de/de-on-luyen-hoc-ki-i-toan-11-de-so-03-tuong-tu-de-thpt-nhan-chinh":"/tai-lieu/de-on-hk1-so-1-lop-11-thpt-nhan-chinh-2025-2026-va-3-de-tuong-tu-giai-chi-tiet"};

/* Bản 247 (07/12/2026): Search Console còn 72 link cũ (đặt tên trước đợt đổi tên, hoặc tên cắt 80 kí tự) báo 404 –
   chuyển hẳn 301 sang đúng tài liệu/đề mới để Google chuyển lượt xem và lập chỉ mục bản mới. */
Object.assign(DOI_LINK, {"/luyen-de/de-kiem-tra-bai-17-dau-cua-tam-thuc-bac-hai-toan-10-de-so-1": "/luyen-de/chuyen-de-so-1-de-kiem-tra-1-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va", "/luyen-de/de-kiem-tra-bai-17-dau-cua-tam-thuc-bac-hai-toan-10-de-so-2": "/luyen-de/chuyen-de-so-2-de-kiem-tra-2-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va", "/luyen-de/de-kiem-tra-bai-17-dau-cua-tam-thuc-bac-hai-toan-10-de-so-3": "/luyen-de/chuyen-de-so-3-de-kiem-tra-3-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va", "/luyen-de/de-luyen-hsa-dgnl-dhqg-ha-noi-toan-hoc-va-xu-li-so-lieu-de-so-01": "/luyen-de/de-hsa-so-1-toan-hoc-va-xu-li-so-lieu-danh-gia-nang-luc-dhqg-ha-noi-lam-online", "/luyen-de/de-luyen-hsa-dgnl-dhqg-ha-noi-toan-hoc-va-xu-li-so-lieu-de-so-02": "/luyen-de/de-hsa-so-2-toan-hoc-va-xu-li-so-lieu-danh-gia-nang-luc-dhqg-ha-noi-lam-online", "/luyen-de/de-luyen-tsa-danh-gia-tu-duy-bach-khoa-tu-duy-toan-hoc-de-so-02": "/luyen-de/de-tsa-so-2-tu-duy-toan-hoc-danh-gia-tu-duy-bach-khoa-lam-online", "/luyen-de/de-luyen-hsa-dgnl-dhqg-ha-noi-toan-hoc-va-xu-li-so-lieu-de-so-03": "/luyen-de/de-hsa-so-3-toan-hoc-va-xu-li-so-lieu-danh-gia-nang-luc-dhqg-ha-noi-lam-online", "/luyen-de/de-luyen-tsa-danh-gia-tu-duy-bach-khoa-tu-duy-toan-hoc-de-so-01": "/luyen-de/de-tsa-so-1-tu-duy-toan-hoc-danh-gia-tu-duy-bach-khoa-lam-online", "/luyen-de/de-luyen-v-act-dgnl-dhqg-tp-hcm-phan-toan-hoc-de-so-01": "/luyen-de/de-v-act-so-1-phan-toan-hoc-dgnl-dhqg-tp-hcm-lam-online", "/luyen-de/de-luyen-v-act-dgnl-dhqg-tp-hcm-phan-toan-hoc-de-so-02": "/luyen-de/de-v-act-so-2-phan-toan-hoc-dgnl-dhqg-tp-hcm-lam-online", "/luyen-de/de-luyen-tsa-danh-gia-tu-duy-bach-khoa-tu-duy-toan-hoc-de-so-03": "/luyen-de/de-tsa-so-3-tu-duy-toan-hoc-danh-gia-tu-duy-bach-khoa-lam-online", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-7-diem-de-so-1": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-7-diem-de-1-lam-onlin", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-7-diem-de-so-2": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-7-diem-de-2-lam-onlin", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-7-diem-de-so-3": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-7-diem-de-3-lam-onlin", "/luyen-de/de-luyen-v-act-dgnl-dhqg-tp-hcm-phan-toan-hoc-de-so-03": "/luyen-de/de-v-act-so-3-phan-toan-hoc-dgnl-dhqg-tp-hcm-lam-online", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-8-de-so-2": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-8-de-2-lam-online", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-8-de-so-1": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-8-de-1-lam-online", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-8-de-so-3": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-8-de-3-lam-online", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-9-10-de-so-2": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-9-10-de-2-lam-online", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-9-10-de-so-1": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-9-10-de-1-lam-online", "/luyen-de/de-tong-on-chuong-iv-vecto-toan-10-muc-9-10-de-so-3": "/luyen-de/tong-on-chuong-vecto-so-1-bo-9-de-toan-10-muc-7-8-9-10-muc-9-10-de-3-lam-online", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd02-ham-so-ham-so-bac-hai-va-do-thi-bai-toan-th": "/tai-lieu/tai-lieu-on-hsg-so-2-toan-10-cd02-ham-so-ham-so-bac-hai-va-do-thi-bai-toan-tham-", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd03-dau-tam-thuc-bac-hai-bat-phuong-trinh-bac-h": "/tai-lieu/tai-lieu-on-hsg-so-3-toan-10-cd03-dau-tam-thuc-bac-hai-bat-phuong-trinh-bac-hai-", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd06-bat-dang-thuc-va-cuc-tri-dai-so": "/tai-lieu/tai-lieu-on-hsg-so-7-toan-10-cd06-bat-dang-thuc-va-cuc-tri-dai-so-giai-chi-tiet", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd01-menh-de-tap-hop-bai-toan-dem-tren-tap-hop": "/tai-lieu/tai-lieu-on-hsg-so-1-toan-10-cd01-menh-de-tap-hop-bai-toan-dem-tren-tap-hop-giai", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd05-he-phuong-trinh-doi-xung-dang-cap-the-danh-": "/tai-lieu/tai-lieu-on-hsg-so-5-toan-10-cd05-he-phuong-trinh-doi-xung-dang-cap-the-danh-gia", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-11-cd03-day-so-cap-so-cong-cap-so-nhan": "/tai-lieu/tai-lieu-on-hsg-so-3-toan-11-cd03-day-so-cap-so-cong-cap-so-nhan-giai-chi-tiet", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-11-cd01-luong-giac-bien-doi-dang-thuc-bat-dang-thuc": "/tai-lieu/tai-lieu-on-hsg-so-1-toan-11-cd01-luong-giac-bien-doi-dang-thuc-bat-dang-thuc-lu", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd04-phuong-trinh-bat-phuong-trinh-chua-can-va-c": "/tai-lieu/tai-lieu-on-hsg-so-4-toan-10-cd04-phuong-trinh-bat-phuong-trinh-chua-can-va-chua", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-9-cd01-can-thuc-bien-doi-rut-gon-tinh-gia-tri": "/tai-lieu/tai-lieu-on-hsg-so-1-toan-9-cd01-can-thuc-bien-doi-rut-gon-tinh-gia-tri-giai-chi", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd07-vecto-va-ung-dung": "/tai-lieu/tai-lieu-on-hsg-so-6-toan-10-cd07-vecto-va-ung-dung-giai-chi-tiet", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-7-cd01-so-huu-ti-tinh-nhanh-tong-day-so-huu-ti-viet": "/tai-lieu/tai-lieu-on-hsg-so-1-toan-7-cd01-so-huu-ti-tinh-nhanh-tong-day-so-huu-ti-viet-th", "/tai-lieu/de-kiem-tra-so-1-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va-ung-dung-to": "/tai-lieu/chuyen-de-so-1-de-kiem-tra-1-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-6-cd01-tinh-nhanh-tinh-hop-li-va-tong-day-so-viet-t": "/tai-lieu/tai-lieu-on-hsg-so-1-toan-6-cd01-tinh-nhanh-tinh-hop-li-va-tong-day-so-viet-theo", "/tai-lieu/de-kiem-tra-so-2-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va-ung-dung-to": "/tai-lieu/chuyen-de-so-2-de-kiem-tra-2-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va", "/tai-lieu/de-luyen-hsa-danh-gia-nang-luc-dhqg-ha-noi-toan-hoc-va-xu-li-so-lieu-de-so-01-co": "/tai-lieu/de-hsa-so-1-toan-hoc-va-xu-li-so-lieu-danh-gia-nang-luc-dhqg-ha-noi-giai-chi-tie", "/tai-lieu/de-kiem-tra-so-3-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va-ung-dung-to": "/tai-lieu/chuyen-de-so-3-de-kiem-tra-3-dau-cua-tam-thuc-bac-hai-chuong-vi-ham-so-do-thi-va", "/tai-lieu/de-luyen-spt-danh-gia-nang-luc-dhsp-ha-noi-mon-toan-de-so-02-co-loi-giai-chi-tie": "/tai-lieu/de-spt-so-2-mon-toan-danh-gia-nang-luc-dhsp-ha-noi-giai-chi-tiet", "/tai-lieu/de-luyen-tsa-danh-gia-tu-duy-bach-khoa-tu-duy-toan-hoc-de-so-02-co-loi-giai-chi-": "/tai-lieu/de-tsa-so-2-tu-duy-toan-hoc-danh-gia-tu-duy-bach-khoa-giai-chi-tiet", "/tai-lieu/de-luyen-tsa-danh-gia-tu-duy-bach-khoa-tu-duy-toan-hoc-de-so-01-co-loi-giai-chi-": "/tai-lieu/de-tsa-so-1-tu-duy-toan-hoc-danh-gia-tu-duy-bach-khoa-giai-chi-tiet", "/tai-lieu/de-luyen-spt-danh-gia-nang-luc-dhsp-ha-noi-mon-toan-de-so-03-co-loi-giai-chi-tie": "/tai-lieu/de-spt-so-3-mon-toan-danh-gia-nang-luc-dhsp-ha-noi-giai-chi-tiet", "/tai-lieu/de-luyen-v-act-dgnl-dhqg-tp-hcm-phan-toan-hoc-de-so-01-co-loi-giai-chi-tiet": "/tai-lieu/de-v-act-so-1-phan-toan-hoc-dgnl-dhqg-tp-hcm-giai-chi-tiet", "/tai-lieu/de-luyen-hsa-danh-gia-nang-luc-dhqg-ha-noi-toan-hoc-va-xu-li-so-lieu-de-so-02-co": "/tai-lieu/de-hsa-so-2-toan-hoc-va-xu-li-so-lieu-danh-gia-nang-luc-dhqg-ha-noi-giai-chi-tie", "/tai-lieu/de-luyen-hsa-danh-gia-nang-luc-dhqg-ha-noi-toan-hoc-va-xu-li-so-lieu-de-so-03-co": "/tai-lieu/de-hsa-so-3-toan-hoc-va-xu-li-so-lieu-danh-gia-nang-luc-dhqg-ha-noi-giai-chi-tie", "/tai-lieu/de-luyen-tsa-danh-gia-tu-duy-bach-khoa-tu-duy-toan-hoc-de-so-03-co-loi-giai-chi-": "/tai-lieu/de-tsa-so-3-tu-duy-toan-hoc-danh-gia-tu-duy-bach-khoa-giai-chi-tiet", "/tai-lieu/de-luyen-v-act-dgnl-dhqg-tp-hcm-phan-toan-hoc-de-so-03-co-loi-giai-chi-tiet": "/tai-lieu/de-v-act-so-3-phan-toan-hoc-dgnl-dhqg-tp-hcm-giai-chi-tiet", "/tai-lieu/de-luyen-v-act-dgnl-dhqg-tp-hcm-phan-toan-hoc-de-so-02-co-loi-giai-chi-tiet": "/tai-lieu/de-v-act-so-2-phan-toan-hoc-dgnl-dhqg-tp-hcm-giai-chi-tiet", "/tai-lieu/giai-chi-tiet-de-khao-sat-thang-11-toan-9-thcs-yen-thuong-ha-noi-2026-2027": "/tai-lieu/de-thi-thu-so-9-thang-11-toan-9-thcs-yen-thuong-ha-noi-2026-2027-giai-chi-tiet", "/tai-lieu/chuyen-de-bien-doi-dai-so-hang-dang-thuc-dang-thuc-co-dieu-kien-luyen-thi-vao-lo": "/tai-lieu/chuyen-de-luyen-thi-chuyen-so-2-bien-doi-dai-so-hang-dang-thuc-dang-thuc-co-dieu", "/tai-lieu/chuyen-de-phuong-trinh-mat-phang-duong-thang-trong-khong-gian-ly-thuyet-vi-du-gi": "/tai-lieu/chuyen-de-so-1-phuong-trinh-mat-phang-duong-thang-trong-khong-gian-ly-thuyet-vi-", "/tai-lieu/chuyen-de-quan-he-song-song-trong-khong-gian-lop-11-ly-thuyet-vi-du-giai-chi-tie": "/tai-lieu/chuyen-de-so-1-quan-he-song-song-trong-khong-gian-lop-11-ly-thuyet-vi-du", "/tai-lieu/chuyen-de-xac-suat-co-dieu-kien-va-cong-thuc-bayes-lop-12-ly-thuyet-vi-du-giai-c": "/tai-lieu/chuyen-de-so-1-xac-suat-co-dieu-kien-va-cong-thuc-bayes-lop-12-ly-thuyet-vi-du", "/tai-lieu/giai-chi-tiet-de-hsg-toan-10-cap-truong-thpt-chuyen-luong-van-chanh-dak-lak-2026": "/tai-lieu/de-hsg-cap-truong-so-2-toan-10-thpt-chuyen-luong-van-chanh-dak-lak-2026-2027-gia", "/tai-lieu/giai-chi-tiet-de-hsg-toan-11-cap-cum-olympic-cum-truong-thpt-so-10-ha-noi-2025-2": "/tai-lieu/de-hsg-cap-cum-so-4-toan-11-olympic-cum-truong-thpt-so-10-ha-noi-2025-2026-giai-", "/tai-lieu/giai-chi-tiet-de-khao-sat-thang-12-toan-9-thcs-thinh-quang-ha-noi-2025-2026": "/tai-lieu/de-thi-thu-so-8-thang-12-toan-9-thcs-thinh-quang-ha-noi-2025-2026-giai-chi-tiet", "/tai-lieu/giai-chi-tiet-de-kiem-tra-doi-tuyen-hsg-toan-9-thpt-chuyen-ha-noi-amsterdam-2026": "/tai-lieu/de-hsg-so-1-doi-tuyen-toan-9-thpt-chuyen-ha-noi-amsterdam-2026-2027-giai-chi-tie", "/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-truong-pho-thong-nang-khieu": "/tai-lieu/de-hsg-quoc-gia-so-12-toan-12-chon-doi-tuyen-quoc-gia-truong-pho-thong-nang-khie", "/tai-lieu/giai-chi-tiet-de-kscl-hsg-toan-12-thpt-dong-thuy-anh-hung-yen-2026-2027": "/tai-lieu/de-hsg-cap-truong-so-3-toan-12-thpt-dong-thuy-anh-hung-yen-2026-2027-giai-chi-ti", "/tai-lieu/giai-chi-tiet-de-kscl-hk1-toan-9-he-thong-giao-duc-newton-pascal-ha-noi-2026-202": "/tai-lieu/de-on-hk1-so-79-toan-9-he-thong-giao-duc-newton-pascal-ha-noi-2026-2027-giai-chi", "/tai-lieu/giai-chi-tiet-de-kscl-thang-12-lan-2-toan-9-thcs-van-quan-ha-dong-ha-noi-2025-20": "/tai-lieu/de-thi-thu-so-7-thang-12-lan-2-toan-9-thcs-van-quan-ha-dong-ha-noi-2025-2026-gia", "/tai-lieu/giai-chi-tiet-de-kscl-thang-12-toan-9-thcs-phu-dien-ha-noi-2025-2026": "/tai-lieu/de-thi-thu-so-5-thang-12-toan-9-thcs-phu-dien-ha-noi-2025-2026-giai-chi-tiet", "/tai-lieu/giai-chi-tiet-de-kscl-thang-11-toan-9-thcs-thai-thinh-ha-noi-2025-2026": "/tai-lieu/de-thi-thu-so-3-thang-11-toan-9-thcs-thai-thinh-ha-noi-2025-2026-giai-chi-tiet", "/tai-lieu/giai-chi-tiet-de-kscl-thang-12-lan-2-toan-9-thcs-le-loi-ha-dong-ha-noi-2025-2026": "/tai-lieu/de-thi-thu-so-6-thang-12-lan-2-toan-9-thcs-le-loi-ha-dong-ha-noi-2025-2026-giai-", "/tai-lieu/giai-chi-tiet-de-tuyen-hsg-toan-12-cap-truong-thcs-thpt-nguyen-khuyen-binh-duong": "/tai-lieu/de-hsg-cap-truong-so-2-toan-12-thcs-thpt-nguyen-khuyen-binh-duong-2026-2027-giai", "/tai-lieu/tong-on-chuong-iv-toan-11-quan-he-song-song-trong-khong-gian-tai-lieu-chuong-knt": "/tai-lieu/tong-on-chuong-iv-so-1-toan-11-quan-he-song-song-trong-khong-gian-tai-lieu-chuon", "/tai-lieu/chuyen-de-boi-duong-hsg-toan-10-cd08-he-thuc-luong-trong-tam-giac-nhan-dang-tam-": "/tai-lieu/tai-lieu-on-hsg-so-8-toan-10-cd08-he-thuc-luong-trong-tam-giac-nhan-dang-tam-gia", "/luyen-de/de-kiem-tra-hoc-ki-i-toan-12-nam-2025-2026-thpt-chu-van-an-an-giang-ma-de-1061": "/luyen-de/de-on-hk1-so-45-toan-12-thpt-chu-van-an-an-giang-2025-2026-lam-online", "/luyen-de/de-thi-hsg-toan-11-cap-cum-nam-2025-2026-cum-truong-thpt-bac-ninh-ma-de-1104": "/luyen-de/de-hsg-cap-cum-so-3-toan-11-cum-truong-thpt-bac-ninh-2025-2026-lam-online", "/tai-lieu/100-bai-van-dung-van-dung-cao-chuong-iv-toan-11-quan-he-song-song-trong-khong-gi": "/tai-lieu/tong-on-chuong-iv-so-2-100-bai-van-dung-van-dung-cao-chuong-iv-toan-11-quan-he-s", "/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-bac-ninh-2024-2025": "/tai-lieu/de-hsg-quoc-gia-so-17-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-bac-ninh-2024-202", "/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-bac-ninh-2026-2027": "/tai-lieu/de-hsg-quoc-gia-so-21-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-bac-ninh-2026-202", "/tai-lieu/giai-chi-tiet-de-hsg-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-nam-dinh-2024-2025": "/tai-lieu/de-hsg-quoc-gia-so-19-toan-12-chon-doi-tuyen-quoc-gia-so-gd-dt-nam-dinh-2024-202"});
const LINK_CU = {};
for (const [a, b] of Object.entries(DOI_LINK)) if (a.startsWith("/tai-lieu/") && b.startsWith("/tai-lieu/")) (LINK_CU[b.slice(10)] = LINK_CU[b.slice(10)] || []).push(a.slice(10));
function doanMoi(slug, list) {   // tự đoán link mới cho link cũ chưa có trong bảng – rất chặt: đoán sai còn tệ hơn báo 404
  try {
    const BO = new Set("giai chi tiet de on so thi thu kiem tra cuoi hoc ki ky i ii nam lam online va lop toan mon ma".split(" "));
    const nam = s => (s.match(/20\d\d-20\d\d/g) || []).join(",");
    const soRieng = s => (("-" + s + "-").match(/-(?:de|ma|lan|dot)-\d+(?=-)/g) || []).map(x => x.replace(/^-(de|ma|lan|dot)-0*/, "$1")).sort().join(",");
    const lopCua = s => { const m = s.match(/(?:^|-)(?:toan|lop)-(\d{1,2})(?=-|$)/); return m ? m[1] : ""; };
    const toks = s => slugNorm(s).split("-").filter(t => t && !BO.has(t) && !/^\d+$/.test(t));
    const a = toks(slug); if (a.length < 3) return null;
    const L = lopCua(slug), Y = nam(slug), S = soRieng(slug);
    const hit = list.filter(x => {
      const b = new Set(toks(x.slug));
      return (!L || lopCua(x.slug) === L) && nam(x.slug) === Y && soRieng(x.slug.replace(/^de-[a-z0-9-]*?-so-\d+-/, "")) === S && a.every(t => b.has(t));
    });
    return hit.length === 1 ? hit[0] : null;   // nhiều tài liệu cùng khớp -> không đoán
  } catch (e) { return null; }
}

/* ------------------------------ xử lý yêu cầu ------------------------------ */
const HTML_HDR = { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate", "x-seo-layer": "toanthayphung" };
function htmlResp(html, status = 200, extra = {}) { try { html = tidyHead(html); } catch (e) { } try { html = polishImgs(html); } catch (e) { } return new Response(html, { status, headers: { ...HTML_HDR, ...extra } }); }
async function origin(url) { return fetch(new Request(url, { headers: { "accept": "text/html", "user-agent": "toanthayphung-seo-layer" }, redirect: "follow" })); }
async function originHTML(url) { const r = await origin(url); const ct = r.headers.get("content-type") || ""; return { r, html: /html/.test(ct) ? await r.text() : null }; }
function notFound(html) { return htmlResp(putHead(html, { title: "Không tìm thấy trang | Toán Thầy Phùng", desc: "Trang này không còn hoặc đã đổi địa chỉ. Mời em xem kho tài liệu, đề thi Toán lớp 6–12 của Th.S Nguyễn Văn Phùng.", noindex: true }), 404); }

async function handle(req, env, ctx) {
  const u = new URL(req.url);
  if (u.hostname === "www." + HOST || (u.hostname === HOST && u.protocol === "http:")) { u.hostname = HOST; u.protocol = "https:"; u.port = ""; return Response.redirect(u.toString(), 301); }
  if (req.method !== "GET" && req.method !== "HEAD") return fetch(req);
  const p = u.pathname;
  const moi = DOI_LINK[p.replace(/\/+$/, "")];
  if (moi) return Response.redirect(SITE + moi + u.search, 301);   // bản 129: link cũ -> link mới
  // Bản 247: Google đọc nhầm mẫu link trong mã JS của trang (vd /tai-lieu/${esc(x.slug)}) -> đưa về trang mục, không báo 404
  if (/\$(\{|%7B)/i.test(p)) { const sec = (p.match(/^\/(tai-lieu|luyen-de|bai-viet)\//) || [])[1]; return Response.redirect(SITE + (sec ? "/" + sec + "/" : "/"), 301); }
  // Bản 247: /6 … /12 (hoặc /lop-10) -> trang Toán của lớp đó
  { const lm = p.match(/^\/(?:lop-?)?(6|7|8|9|10|11|12)\/?$/i); if (lm) return Response.redirect(SITE + "/toan-" + lm[1] + "/", 301); }

  // Bản 247: trang /bai-viet/ – in sẵn MỌI bài viết thành link thật (trước đây chỉ có bài viết tay, bài từ Sheet do JS chèn nên Google không thấy)
  if (p === "/bai-viet/") {
    const { r, html } = await originHTML(req.url);
    const mark = '<div id="cardsSheet" style="display:contents"></div>';
    if (!html || r.status !== 200 || !html.includes(mark)) return html ? new Response(html, r) : r;
    const idx = await getIndex(ctx, ["posts"]);
    const have = new Set([...html.matchAll(/href="\/bai-viet\/([^"\/]+)\/"/g)].map(x => x[1]));
    const cards = idx.posts.filter(a => !have.has(a.slug)).map(a => `<a class="card" href="/bai-viet/${esc(a.slug)}/"><span class="c">${esc(a.cm)}${a.lop ? " · Lớp " + esc(a.lop) : ""}</span><h3>${esc(a.ten)}</h3><p>${esc(a.mota)}</p><span class="m">📅 ${esc(a.ngay || "")}${a.phut ? " · ⏱ " + esc(a.phut) + " phút đọc" : ""}</span></a>`).join("");
    return htmlResp(html.replace(mark, mark + cards));
  }

  if (p === "/" + INDEXNOW_KEY + ".txt") return new Response(INDEXNOW_KEY, { headers: { "content-type": "text/plain" } });

  if (p === "/sitemap.xml") {
    const idx = await getIndex(ctx);
    let old = ""; try { const r = await origin(SITE + "/sitemap.xml"); if (r.ok) old = await r.text(); } catch (e) { }
    return new Response(await renderSitemap(idx, old), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=900", "x-seo-layer": "toanthayphung" } });
  }

  if (p === "/luyen-de/" || p === "/tai-lieu/") {
    const { r, html } = await originHTML(SITE + "/toan-12/");
    if (!html || !html.includes('<main class="wrap hub">')) return fetch(req);
    const idx = await getIndex(ctx, ["docs", "exams"]);
    return htmlResp(renderAll(html, p === "/luyen-de/" ? "ld" : "tl", idx));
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
    const idx = await getIndex(ctx, ["docs", "exams"]);
    const d = idx.docs.find(x => x.slug === slug);
    if (!d) { const g = doanMoi(slug, idx.docs); return g ? Response.redirect(SITE + "/tai-lieu/" + g.slug, 301) : notFound(html); }
    return htmlResp(renderDoc(html, d, idx.docs, await ndFor(slug, d), bestMatch(d, idx.exams)));
  }

  m = p.match(/^\/luyen-de\/([^\/]+)\/?$/);
  if (m && !/\.[a-z0-9]{2,5}$/i.test(m[1])) {
    const slug = decodeURIComponent(m[1]);
    const idx = await getIndex(ctx, ["exams", "docs"]);
    const e = idx.exams.find(x => x.slug === slug);
    const { r, html } = await originHTML(SITE + "/");            // luôn dùng trang chủ BẢN MỚI NHẤT
    if (!html) return r;
    if (!e) {
      const g = doanMoi(slug, idx.exams); if (g) return Response.redirect(SITE + "/luyen-de/" + g.slug, 301);
      const t = doanMoi(slug, idx.docs); if (t) return Response.redirect(SITE + "/tai-lieu/" + t.slug, 301);   // đề đã chuyển sang bản offline
      return notFound(html);
    }
    if (p.endsWith("/")) return Response.redirect(SITE + "/luyen-de/" + m[1] + u.search, 301);
    const others = idx.exams.filter(x => x !== e && x.lop === e.lop).sort((a, b) => (b.d || "").localeCompare(a.d || "")).slice(0, 10);
    return htmlResp(renderExam(html, e, await examQs(ctx, e.ma), bestMatch(e, idx.docs), others));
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

  if (p === "/gioi-thieu/" || p === "/gioi-thieu") {
    if (!p.endsWith("/")) return Response.redirect(SITE + "/gioi-thieu/" + u.search, 301);
    const { r, html } = await originHTML(req.url);
    if (!html || r.status !== 200) return html ? new Response(html, r) : r;
    let idx = null; try { idx = await getIndex(ctx); } catch (e) { }
    return htmlResp(renderAbout(html, idx));
  }

  if (p === "/tro-choi" || p === "/tro-choi/") {
    let { r, html } = await originHTML(req.url);
    if (!html) return r;
    const desc = "Vạn Giới Toán Tiên – trò chơi tu tiên luyện Toán miễn phí cho học sinh lớp 6–12: vượt cảnh giới bằng câu hỏi bám sát SGK Kết nối tri thức, từ nhận biết đến vận dụng cao.";
    const intro = `${SX_CSS}<section class="sx" id="gioi-thieu-game"><h2>Vạn Giới Toán Tiên là gì?</h2><p>Vạn Giới Toán Tiên là trò chơi tu tiên luyện Toán miễn phí do ${AUTHOR} xây dựng cho học sinh lớp 6–12. Mỗi cảnh giới là một chương trong SGK Kết nối tri thức; muốn đột phá cảnh giới, các em phải trả lời đúng chuỗi câu hỏi đi từ nhận biết, thông hiểu đến vận dụng và vận dụng cao.</p><ul><li>Câu hỏi bám sát chương trình từng lớp, sắp xếp theo đúng thứ tự chương trong SGK.</li><li>Làm sai sẽ gặp câu tương tự để luyện lại đến khi chắc dạng.</li><li>Chơi ngay trên điện thoại hoặc máy tính, không cần cài đặt.</li></ul><div class="btns"><a class="btn btn-line" href="/luyen-de/">Luyện đề online</a><a class="btn btn-line" href="/tai-lieu/">Kho tài liệu Toán 6–12</a></div></section>`;
    html = heroSwap(insertAfterHero(html, intro), "Trò chơi luyện Toán · Lớp 6 – 12", "Vạn Giới Toán Tiên – trò chơi luyện Toán miễn phí lớp 6–12", "Tu tiên bằng Toán: vượt từng cảnh giới với câu hỏi bám sát SGK Kết nối tri thức, từ nhận biết đến vận dụng cao. Miễn phí, chơi ngay trên điện thoại.");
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
const CACHEABLE = /^\/(sitemap\.xml|tai-lieu\/|luyen-de\/|tai-lieu\/[^\/]+|luyen-de\/[^\/]+|bai-viet\/|bai-viet\/[^\/]+\/|toan-(6|7|8|9|10|11|12)\/|tro-choi)$/;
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
export { parseCSV, buildDocs, buildExams, buildPosts, viCase, niceTitle, renderDoc, renderExam, renderPost, renderHub, renderSitemap, isoDate, putHead, bestMatch, renderAll, tidyHead, heroSwap, insertAfterHero, examSection };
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
const XEM_VER = "4";            // đổi số này mỗi khi sửa mã khung xem (để trình duyệt tải bản mới)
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

/* Lớp ngoài cùng (bản SEO 27/11/2026): HSTS + tách CSS/JS dùng chung + ảnh có kích thước cho MỌI trang HTML; lỗi thì trả trang gốc */
async function polish(res, ctx) {
  const ct = res.headers.get("content-type") || "";
  if (!/text\/html/.test(ct)) return res;
  try {
    let html = await res.clone().text();
    html = await externalize(html);
    if (!res.headers.has("x-seo-layer")) html = polishImgs(html);   // trang chuyển thẳng (trang chủ…) chưa qua htmlResp
    html = oneH1(html);
    html = aboutTeacher(html);
    const hi = html.indexOf("</head>");   // tiêu đề gọn cho cả các trang viết tay (không qua headTags)
    if (hi > 0) html = html.slice(0, hi).replace(/<title>([\s\S]*?)<\/title>/i, (m, t) => `<title>${esc(seoTitle(unesc(t.trim())))}</title>`) + html.slice(hi);
    tpFlush(ctx);
    const h = new Headers(res.headers);
    h.delete("content-length"); h.delete("etag");
    h.set("strict-transport-security", "max-age=31536000");
    return new Response(html, { status: res.status, statusText: res.statusText, headers: h });
  } catch (e) { console.error("polish", e && e.stack || e); return res; }
}

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.hostname === HOST && /^\/(_tp\/|anh-og\/|pdf-api\/tp\/|pdf-api\/anh\/)/.test(u.pathname)) {   // file CSS/JS dùng chung + ảnh chia sẻ (nằm dưới /pdf-api/ vì đường dẫn này đã gắn Worker)
      try { return /\/(_tp|tp)\//.test(u.pathname) ? await tpServe(req, ctx) : await anhOg(req, ctx); }
      catch (e) { console.error("tp", e && e.stack || e); return new Response("Lỗi tạm thời", { status: 502 }); }
    }
    if (u.pathname === "/pdf-api/goi-word.js" && u.hostname === HOST)
      return new Response(GOI_WORD_JS, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=3600" } });
    if (u.pathname === "/pdf-api/word-list" && u.hostname === HOST) {   // file Word (bản trong kho thành viên) của 1 tài liệu – cột H tab "Tai lieu"
      try {
        const s = u.searchParams.get("s") || "", idx = await getIndex(ctx, ["docs"]), d = idx.docs.find(x => x.slug === s);
        const list = d && d.word ? d.word.split(/\n+/).map(l => { const k = l.lastIndexOf("|"); return k > 0 ? { n: l.slice(0, k).trim(), id: l.slice(k + 1).trim() } : null; }).filter(x => x && /^[\w-]{20,}$/.test(x.id)) : [];
        return new Response(JSON.stringify(list), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300", "x-robots-tag": "noindex" } });
      } catch (e) { return new Response("[]", { headers: { "content-type": "application/json" } }); }
    }
    if (u.pathname.startsWith("/pdf-api/") && u.hostname === HOST) {
      try { return await pdfApi(req, ctx); }
      catch (e) { console.error("pdf-api", e && e.stack || e); return new Response("Lỗi tạm thời", { status: 502 }); }
    }
    let res = await SEO.fetch(req, env, ctx);
    if (req.method === "GET" && u.hostname === HOST) res = await polish(res, ctx);
    if (req.method === "GET" && u.hostname === HOST && PDF_PAGES.test(u.pathname)) {
      try { res = withViewer(res); } catch (e) { }
    }
    if (req.method === "GET" && u.hostname === HOST) { try { res = withGoiWord(res); } catch (e) { } }
    return res;
  },
  scheduled: (event, env, ctx) => SEO.scheduled(event, env, ctx)
};

/* ------------------------------ mã chạy trên trình duyệt ------------------------------ */
const XEM_PDF_JS = "/* Khung xem PDF ngay trên trang – toanthayphung.vn (24/11/2026, sửa 25/11/2026 – bản 3; 05/12/2026 – bản 4: bấm được mục lục, liên kết trong PDF) */\n(function () {\n  if (window.__xemPdf) return; window.__xemPdf = 1;\n  var CDN = \"https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/\";\n  var css = \"\"\n    + \".xp{max-width:980px;margin:20px auto 34px;scroll-margin-top:120px}\"\n    + \".xp-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 10px}\"\n    + \".xp-head h2{font-size:21px;color:#0b1f3a;margin:0 8px 0 0;font-family:'Playfair Display',serif}\"\n    + \".xp-tabs{display:flex;flex-wrap:wrap;gap:6px}\"\n    + \".xp-tab{border:2px solid #0b1f3a;background:#fff;color:#0b1f3a;border-radius:999px;padding:6px 14px;font-weight:700;font-size:14px;cursor:pointer}\"\n    + \".xp-tab.on{background:#0b1f3a;color:#f1d27a}\"\n    + \".xp-frame{position:relative;background:#4a4f55;border:2px solid #d4af37;border-radius:14px;overflow:hidden;box-shadow:0 14px 34px rgba(11,31,58,.18)}\"\n    + \".xp-bar{display:flex;align-items:center;gap:6px;background:#0b1f3a;color:#fff;padding:8px 10px;font-size:14px}\"\n    + \".xp-bar button,.xp-bar a,.xp-bar select{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(212,175,55,.45);border-radius:8px;height:34px;min-width:34px;padding:0 9px;font-size:15px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\"\n    + \".xp-bar button:hover,.xp-bar a:hover{background:rgba(212,175,55,.25)}\"\n    + \".xp-bar select{padding:0 6px;font-size:14px}.xp-bar select option{color:#0b1f3a}\"\n    + \".xp-pg{width:46px;height:34px;border-radius:8px;border:1px solid rgba(212,175,55,.6);text-align:center;font-size:15px;background:#fff;color:#0b1f3a}\"\n    + \".xp-sp{flex:1}.xp-n{white-space:nowrap;color:#f1d27a;font-weight:600}\"\n    + \".xp-pages{height:min(80vh,1080px);min-height:420px;overflow:auto;padding:14px 10px;-webkit-overflow-scrolling:touch;outline:none}\"\n    + \".xp-page{margin:0 auto 14px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.4);position:relative}\"\n    + \".xp-page canvas{display:block;width:100%;height:100%}\"\n    + \".xp-page .xp-num{position:absolute;right:8px;bottom:6px;font-size:11px;color:#9aa3b2}\"\n    + \".xp-page .xp-lk{position:absolute;display:block;z-index:2;cursor:pointer;border-radius:2px}.xp-page .xp-lk:hover{background:rgba(212,175,55,.22)}\"\n    + \".xp-msg{color:#fff;text-align:center;padding:60px 16px;font-size:16px;line-height:1.7}.xp-msg a{color:#f1d27a;font-weight:700}\"\n    + \".xp-resume{position:absolute;left:50%;transform:translateX(-50%);bottom:16px;z-index:3;background:#d4af37;color:#0b1f3a;border:0;border-radius:999px;padding:9px 18px;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer}\"\n    + \".xp-dl{display:flex;width:fit-content;align-items:center;gap:10px;margin:18px auto 6px;background:#d93a3a;color:#fff!important;font-weight:800;font-size:19px;letter-spacing:.02em;padding:14px 34px;border-radius:10px;text-decoration:none;box-shadow:0 8px 20px rgba(217,58,58,.3)}\"\n    + \".xp-dl:hover{background:#c22f2f}\"\n    + \".xp-note{text-align:center;color:#5b6886;font-size:13.5px;margin:6px 0 0}\"\n    + \".xp-back-w{max-width:980px;margin:18px auto 4px;text-align:left}.xp-back-w.end{text-align:center;margin:22px auto 4px}\"\n    + \".xp-back{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(180deg,#5a5f66,#3f4349);color:#fff!important;font-weight:800;font-size:18px;letter-spacing:.03em;text-transform:uppercase;text-decoration:none;padding:12px 22px;border-radius:8px;border:1px solid #2a2d31;box-shadow:0 6px 0 #26292d,0 10px 18px rgba(0,0,0,.28);transform:translateY(0);transition:transform .08s,box-shadow .08s,background .15s;text-shadow:0 1px 0 rgba(0,0,0,.45)}\"\n    + \".xp-back:hover{background:linear-gradient(180deg,#666b73,#474b52);transform:translateY(-2px);box-shadow:0 8px 0 #26292d,0 14px 22px rgba(0,0,0,.3)}\"\n    + \".xp-back:active{transform:translateY(5px);box-shadow:0 1px 0 #26292d,0 3px 6px rgba(0,0,0,.25)}\"\n    + \".xp-back i{font-style:normal;color:#f1d27a;font-size:20px}\"\n    + \".xp-back small{font-size:12px;font-weight:600;opacity:.8;text-transform:none;letter-spacing:0;display:block}\"\n    + \"@media (max-width:640px){.xp-back{font-size:15.5px;padding:11px 16px}}\"\n    + \".xp .ad-slot{margin:22px auto}.xp .ad-slot:empty{display:none}\"\n    + \".xp-frame.xp-full{position:fixed;inset:0;z-index:2147483000;border-radius:0;border:0}.xp-frame.xp-full .xp-pages,.xp-frame:fullscreen .xp-pages{height:calc(100% - 50px)!important;max-height:none}\"\n    + \".xp-frame:fullscreen{border:0;border-radius:0}\"\n    + \"@media (max-width:640px){.xp-bar{gap:4px;padding:6px}.xp-bar button,.xp-bar a,.xp-bar select{height:32px;min-width:32px;padding:0 6px;font-size:14px}.xp-hide-m{display:none!important}.xp-pages{height:72vh;padding:8px 4px}.xp-dl{font-size:17px;padding:13px 24px}.xp-head h2{font-size:19px}}\";\n\n  function $(s, r) { return (r || document).querySelector(s); }\n  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }\n  function esc(s) { return String(s == null ? \"\" : s).replace(/[&<>\"']/g, function (c) { return { \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]; }); }\n  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }\n\n  /* Bấm \"File PDF\"/\"Xem\" trên thẻ tài liệu: mở trang tài liệu ngay trên web (không sang Google Drive) */\n  document.addEventListener(\"click\", function (e) {\n    var b = e.target && e.target.closest && e.target.closest(\"[data-view]\");\n    if (!b || !b.getAttribute(\"data-view\")) return;\n    e.preventDefault(); e.stopPropagation();\n    location.href = \"/tai-lieu/\" + b.getAttribute(\"data-view\") + \"#xem-pdf\";\n  }, true);\n\n  function slugNow() {\n    var m = location.pathname.match(/^\\/tai-lieu\\/([^\\/?#]+)/); if (m) return decodeURIComponent(m[1]);\n    try { return new URLSearchParams(location.search).get(\"tl\") || \"\"; } catch (e) { return \"\"; }\n  }\n  var SLUG = slugNow();\n  if (!SLUG) return;\n\n  var DATA = null, BOX = null, scrolled = false, cur = null, pdf = null, token = 0;\n  var pagesEl, pgInput, nEl, zoomSel, dlA, barDl, frame;\n  var zoom = \"fit\", base = null, phs = [], io = null, queue = [], busy = false;\n\n  var tries = 0;\n  function loadDoc() {\n    fetch(\"/pdf-api/doc?s=\" + encodeURIComponent(SLUG) + (tries ? \"&t=\" + Date.now() : \"\")).then(function (r) { return r.json(); }).then(function (d) {\n      if (!d) return;\n      // bài mới đăng: máy chủ chưa kịp có danh sách file -> tự hỏi lại (tối đa 4 lần, cách 20 giây)\n      if ((!d.files || !d.files.length) && tries < 4) { tries++; setTimeout(loadDoc, 20000); if (DATA) return; }\n      if (DATA && DATA.files.length) return;\n      var first = !DATA;\n      DATA = d; DATA.files = d.files || [];\n      if (!first) { if (BACK && BACK.parentNode) BACK.parentNode.removeChild(BACK); BACK = null; BACKS = null; mount(); return; }\n      start();\n    }).catch(function () { if (tries < 4) { tries++; setTimeout(loadDoc, 20000); } });\n  }\n  loadDoc();\n  function start() {\n    var d = DATA;\n    var st = el(\"style\", null, css); document.head.appendChild(st);\n    /* 25/11/2026: trang tự dựng lại nội dung (dữ liệu Google Sheet về sau) làm mất khung đọc -> gắn lại NGAY trong cùng nhịp, trước khi trình duyệt vẽ, không dùng requestAnimationFrame (bị treo khi tab ẩn/cửa sổ bị che) */\n    new MutationObserver(function () { try { mount(); } catch (e) { } }).observe(document.body, { childList: true, subtree: true });\n    setInterval(function () { try { mount(); } catch (e) { } }, 1500);\n    mount();\n  }\n\n  function fileUrl(f, dl) { return \"/pdf-api/file?s=\" + encodeURIComponent(SLUG) + \"&id=\" + encodeURIComponent(f.id) + (dl ? \"&dl=1\" : \"\"); }\n\n  function anchor() {\n    if ($(\"#docDetail\")) return $(\"#docDetail .dd\");          // trang chủ dạng ứng dụng: chờ khung chi tiết hiện ra\n    return $(\"main section.hero\") || null;                    // trang tài liệu dựng sẵn\n  }\n  /* Nút 3D quay về mục chứa tài liệu (vd \"ĐỀ HSG TOÁN 12\") */\n  var BACK = null, BACKS = null;\n  function mucInfo() {\n    if (BACKS !== null) return BACKS;\n    var lop = String(DATA.lop || \"\"), keys = null;\n    try { keys = window.phanMucTaiLieu && window.phanMucTaiLieu(DATA.ten, DATA.cd || \"\", DATA.loai || \"\", lop); } catch (e) { }\n    if (!lop) return BACKS = false;\n    keys = (keys || []).filter(Boolean);\n    var key = keys.filter(function (k) { return /:/.test(k); })[0] || keys[0] || \"\";\n    var name = \"\";\n    try { name = (window.tenMucSGK && window.tenMucSGK(lop, key)) || \"\"; } catch (e) { }\n    if (!name) {\n      var ds = (window.MENU_LOP && window.MENU_LOP[lop]) || [], baseK = key.split(\":\")[0];\n      var m = ds.filter(function (x) { return String(x.muc).split(\",\").indexOf(baseK) >= 0; })[0];\n      if (m) {\n        name = m.t;\n        var sub = (m.sub || m.subTL || []).filter(function (x) { return x.muc === key; })[0];\n        if (sub) name = /^Đề/.test(sub.t) ? sub.t : name + \" · \" + sub.t;\n      }\n    }\n    if (!name) { key = \"\"; name = \"Tài liệu\"; }\n    name = name.replace(/^Đề HSG\\b/, \"Đề thi HSG\");\n    var href = \"/?lop=\" + encodeURIComponent(lop) + (key ? \"&muc=\" + encodeURIComponent(key) : \"\") + \"#tai-lieu\";\n    return BACKS = { href: href, text: (name + \" Toán \" + lop).toUpperCase() };\n  }\n  function backBtn(end) {\n    var mi = mucInfo(); if (!mi) return null;\n    return el(\"div\", { \"class\": \"xp-back-w\" + (end ? \" end\" : \"\") }, '<a class=\"xp-back\" href=\"' + esc(mi.href) + '\"><i>⟵</i><span>' + esc(mi.text) + (end ? \"<small>Xem thêm các tài liệu cùng mục</small>\" : \"\") + \"</span></a>\");\n  }\n  function mount() {\n    if (BOX ? document.body.contains(BOX) : (BACK && document.body.contains(BACK))) return;\n    var a = anchor(); if (!a) return;\n    if (!DATA.files.length) {           // không có PDF công khai: vẫn có nút quay về mục\n      if (!BACK) BACK = backBtn(false);\n      if (BACK) a.parentNode.insertBefore(BACK, a.nextSibling);\n      return;\n    }\n    if (!BOX) build();\n    a.parentNode.insertBefore(BOX, a.nextSibling);\n    fixButtons(); closeDriveModal();\n    if (!cur) open(pick());\n    quangCao();\n    if (!scrolled && location.hash === \"#xem-pdf\") { scrolled = true; setTimeout(function () { BOX.scrollIntoView({ block: \"start\", behavior: \"smooth\" }); }, 350); }\n  }\n  /* Ô quảng cáo AdSense trong khung đọc: dùng chung assets/quang-cao.js (tự ẩn khi chưa có mã AdSense) */\n  var qcDone = false;\n  function quangCao() {\n    if (!document.querySelector('script[src*=\"/assets/quang-cao.js\"]')) {\n      var s = document.createElement(\"script\"); s.src = \"/assets/quang-cao.js?v=81\"; s.defer = true;\n      s.onload = function () { document.dispatchEvent(new Event(\"bv:ready\")); };\n      document.head.appendChild(s); return;\n    }\n    if (!qcDone) { qcDone = true; setTimeout(function () { document.dispatchEvent(new Event(\"bv:ready\")); }, 50); }\n  }\n  function pick() {\n    var f = DATA.files;\n    for (var i = 0; i < f.length; i++) if (/Đáp án/.test(f[i].label)) return f[i];\n    return f[0];\n  }\n  function fixButtons() {\n    var list = document.querySelectorAll(\"#docDetail .dd-s a.btn-gold, main .btns a.btn-gold, main .cta a.btn-gold\");\n    for (var i = 0; i < list.length; i++) {\n      var a = list[i]; if (!/drive\\.google|docs\\.google/.test(a.getAttribute(\"href\") || \"\")) continue;\n      a.setAttribute(\"href\", \"#xem-pdf\"); a.removeAttribute(\"target\"); a.removeAttribute(\"rel\");\n      a.textContent = \"📖 Xem & tải PDF ngay bên dưới\";\n      a.addEventListener(\"click\", function (e) { e.preventDefault(); BOX.scrollIntoView({ block: \"start\", behavior: \"smooth\" }); });\n    }\n  }\n  function closeDriveModal() {\n    var m = $(\"#modal\"), f = $(\"#mFrame\");\n    if (m && m.classList.contains(\"open\") && f && /google\\.com/.test(f.getAttribute(\"src\") || \"\")) {\n      m.classList.remove(\"open\"); f.setAttribute(\"src\", \"about:blank\"); document.body.style.overflow = \"\";\n    }\n  }\n\n  function build() {\n    var tabs = DATA.files.map(function (f, i) { return '<button type=\"button\" class=\"xp-tab\" data-i=\"' + i + '\">' + esc(f.label) + \"</button>\"; }).join(\"\");\n    BOX = el(\"section\", { id: \"xem-pdf\", \"class\": \"xp\", \"aria-label\": \"Xem tài liệu PDF\" },\n      '<div class=\"ad-slot\" data-slot=\"pdf-top\"></div>'\n      + '<div class=\"xp-head\"><h2>📖 Đọc ngay trên web</h2><div class=\"xp-tabs\">' + (DATA.files.length > 1 ? tabs : \"\") + \"</div></div>\"\n      + '<div class=\"xp-frame\"><div class=\"xp-bar\">'\n      + '<button type=\"button\" data-a=\"prev\" title=\"Trang trước\" aria-label=\"Trang trước\">↑</button>'\n      + '<button type=\"button\" data-a=\"next\" title=\"Trang sau\" aria-label=\"Trang sau\">↓</button>'\n      + '<input class=\"xp-pg\" inputmode=\"numeric\" aria-label=\"Số trang\" value=\"1\"><span class=\"xp-n\">/ <b>–</b></span>'\n      + '<span class=\"xp-sp\"></span>'\n      + '<button type=\"button\" data-a=\"out\" title=\"Thu nhỏ\" aria-label=\"Thu nhỏ\">−</button>'\n      + '<select aria-label=\"Cỡ xem\" class=\"xp-hide-m\"><option value=\"fit\">Vừa khung</option><option value=\"0.75\">75%</option><option value=\"1\">100%</option><option value=\"1.25\">125%</option><option value=\"1.5\">150%</option><option value=\"2\">200%</option></select>'\n      + '<button type=\"button\" data-a=\"in\" title=\"Phóng to\" aria-label=\"Phóng to\">+</button>'\n      + '<button type=\"button\" data-a=\"print\" class=\"xp-hide-m\" title=\"In\" aria-label=\"In\">🖨</button>'\n      + '<a data-a=\"dl\" title=\"Tải về\" aria-label=\"Tải về\" download>⬇</a>'\n      + '<button type=\"button\" data-a=\"full\" title=\"Toàn màn hình\" aria-label=\"Toàn màn hình\">⛶</button>'\n      + '</div><div class=\"xp-pages\" tabindex=\"0\"></div></div>'\n      + '<a class=\"xp-dl\" download>📄 TẢI XUỐNG PDF</a>'\n      + '<p class=\"xp-note\">Tài liệu miễn phí của Th.S Nguyễn Văn Phùng · Zalo 0365.201.693 · toanthayphung.vn</p>'\n      + '<div class=\"ad-slot\" data-slot=\"pdf-bottom\"></div>');\n    var b1 = backBtn(false), b2 = backBtn(true);\n    if (b1) BOX.insertBefore(b1, $(\".xp-head\", BOX));\n    if (b2) BOX.insertBefore(b2, $('[data-slot=\"pdf-bottom\"]', BOX));\n    frame = $(\".xp-frame\", BOX); pagesEl = $(\".xp-pages\", BOX); pgInput = $(\".xp-pg\", BOX); nEl = $(\".xp-n b\", BOX);\n    zoomSel = $(\"select\", BOX); dlA = $('[data-a=\"dl\"]', BOX); barDl = $(\".xp-dl\", BOX);\n    BOX.addEventListener(\"click\", function (e) {\n      var t = e.target.closest(\"[data-i]\"); if (t) { open(DATA.files[+t.getAttribute(\"data-i\")]); return; }\n      var b = e.target.closest(\"[data-a]\"); if (!b) return;\n      var a = b.getAttribute(\"data-a\");\n      if (a === \"prev\") go(curPage() - 1); else if (a === \"next\") go(curPage() + 1);\n      else if (a === \"in\") setZoom(stepZoom(1)); else if (a === \"out\") setZoom(stepZoom(-1));\n      else if (a === \"full\") full(); else if (a === \"print\") printPdf();\n    });\n    zoomSel.addEventListener(\"change\", function () { setZoom(zoomSel.value); });\n    pgInput.addEventListener(\"change\", function () { go(parseInt(pgInput.value, 10) || 1); });\n    pgInput.addEventListener(\"focus\", function () { pgInput.select(); });\n    var st = 0; pagesEl.addEventListener(\"scroll\", function () { if (st) return; st = setTimeout(function () { st = 0; var p = curPage(); pgInput.value = p; if (cur) store(\"xp:\" + cur.id, p); }, 120); }, { passive: true });\n    var rt = 0; window.addEventListener(\"resize\", function () { clearTimeout(rt); rt = setTimeout(function () { if (zoom === \"fit\" && pdf) relayout(); }, 200); });\n    document.addEventListener(\"fullscreenchange\", function () { setTimeout(function () { if (pdf) relayout(); }, 100); });\n  }\n\n  var LIB = null;\n  function lib() {\n    if (!LIB) LIB = import(\"/pdf-api/lib/pdf.min.mjs\").then(function (m) { m.GlobalWorkerOptions.workerSrc = \"/pdf-api/lib/pdf.worker.min.mjs\"; return m; });\n    return LIB;\n  }\n  function msg(h) { pagesEl.innerHTML = '<div class=\"xp-msg\">' + h + \"</div>\"; }\n\n  function open(f) {\n    if (!f) return;\n    cur = f; var my = ++token;\n    var tb = BOX.querySelectorAll(\".xp-tab\"); for (var i = 0; i < tb.length; i++) tb[i].classList.toggle(\"on\", DATA.files[i] === f);\n    dlA.href = barDl.href = fileUrl(f, 1);\n    if (io) io.disconnect(); phs = []; queue = []; base = null; nEl.textContent = \"–\"; pgInput.value = 1;\n    var old = $(\".xp-resume\", BOX); if (old) old.remove();\n    if (pdf) { try { pdf.destroy(); } catch (e) { } pdf = null; }\n    msg(\"⏳ Đang mở tài liệu…\");\n    lib().then(function (L) {\n      return L.getDocument({ url: fileUrl(f), disableRange: true, disableStream: true, cMapUrl: CDN + \"cmaps/\", cMapPacked: true, standardFontDataUrl: CDN + \"standard_fonts/\", isEvalSupported: false }).promise;\n    }).then(function (doc) {\n      if (my !== token) { doc.destroy(); return; }\n      pdf = doc; nEl.textContent = doc.numPages;\n      return doc.getPage(1).then(function (p) { base = p.getViewport({ scale: 1 }); relayout(); resume(); });\n    }).catch(function (err) {\n      if (my !== token) return;\n      msg(\"Trình duyệt chưa mở được file này.<br><a href=\\\"https://drive.google.com/file/d/\" + esc(f.id) + \"/view\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\">Xem bằng Google Drive</a> · <a href=\\\"\" + fileUrl(f, 1) + \"\\\">Tải về máy</a>\");\n    });\n  }\n  function resume() {\n    var p = parseInt(store(\"xp:\" + cur.id) || \"0\", 10);\n    if (p > 1 && p <= pdf.numPages) {\n      var b = el(\"button\", { type: \"button\", \"class\": \"xp-resume\" }, \"▶ Đọc tiếp trang \" + p);\n      b.onclick = function () { go(p); b.remove(); };\n      frame.appendChild(b); setTimeout(function () { if (b.parentNode) b.remove(); }, 9000);\n    }\n  }\n  function scale() {\n    var w = Math.max(200, pagesEl.clientWidth - 24);\n    var fit = w / base.width;\n    return zoom === \"fit\" ? fit : Math.max(0.3, parseFloat(zoom)) * 96 / 72;\n  }\n  function stepZoom(d) {\n    var steps = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];\n    var now = scale() * 72 / 96, i;\n    if (d > 0) { for (i = 0; i < steps.length; i++) if (steps[i] > now + 0.01) return String(steps[i]); return \"3\"; }\n    for (i = steps.length - 1; i >= 0; i--) if (steps[i] < now - 0.01) return String(steps[i]); return \"0.5\";\n  }\n  function setZoom(z) {\n    zoom = z; var has = false;\n    for (var i = 0; i < zoomSel.options.length; i++) if (zoomSel.options[i].value === z) has = true;\n    if (!has) { var o = el(\"option\", { value: z }, Math.round(parseFloat(z) * 100) + \"%\"); zoomSel.appendChild(o); }\n    zoomSel.value = z; relayout();\n  }\n  function relayout() {\n    if (!pdf || !base) return;\n    var keep = curPage(), s = scale(), w = Math.floor(base.width * s), h = Math.floor(base.height * s);\n    if (io) io.disconnect(); queue = [];\n    pagesEl.innerHTML = \"\"; phs = [];\n    for (var i = 1; i <= pdf.numPages; i++) {\n      var d = el(\"div\", { \"class\": \"xp-page\", \"data-p\": i }, '<span class=\"xp-num\">' + i + \"</span>\");\n      d.style.width = w + \"px\"; d.style.height = h + \"px\"; d._s = 0;\n      pagesEl.appendChild(d); phs.push(d);\n    }\n    io = new IntersectionObserver(function (ents) {\n      ents.forEach(function (en) { if (en.isIntersecting) want(en.target); });\n    }, { root: pagesEl, rootMargin: \"900px 0px\" });\n    phs.forEach(function (d) { io.observe(d); });\n    if (keep > 1) go(keep, true);\n  }\n  function want(d) { var s = scale(); if (d._s === s || d._q) return; d._q = 1; queue.push(d); pump(); }\n  function pump() {\n    if (busy || !queue.length) return;\n    var d = queue.shift(), my = token; busy = true;\n    var n = +d.getAttribute(\"data-p\"), s = scale();\n    pdf.getPage(n).then(function (p) {\n      if (my !== token) return;\n      var vp = p.getViewport({ scale: s }), dpr = Math.min(window.devicePixelRatio || 1, 2);\n      var c = document.createElement(\"canvas\");\n      c.width = Math.floor(vp.width * dpr); c.height = Math.floor(vp.height * dpr);\n      d.style.width = Math.floor(vp.width) + \"px\"; d.style.height = Math.floor(vp.height) + \"px\";\n      return p.render({ canvasContext: c.getContext(\"2d\"), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise.then(function () {\n        if (my !== token) return;\n        var old = d.querySelector(\"canvas\"); if (old) old.remove();\n        d.insertBefore(c, d.firstChild); d._s = s;\n        return links(p, vp, d);\n      });\n    }).catch(function () { }).then(function () { d._q = 0; busy = false; pump(); });\n  }\n  function links(p, vp, d) {\n    var olds = d.querySelectorAll(\".xp-lk\"); for (var i = 0; i < olds.length; i++) olds[i].remove();\n    return p.getAnnotations({ intent: \"display\" }).then(function (anns) {\n      anns.forEach(function (a) {\n        if (a.subtype !== \"Link\" || !a.rect) return;\n        var r = vp.convertToViewportRectangle(a.rect);\n        var x = Math.min(r[0], r[2]), y = Math.min(r[1], r[3]), w = Math.abs(r[2] - r[0]), h = Math.abs(r[3] - r[1]);\n        var lk = el(\"a\", { \"class\": \"xp-lk\" });\n        lk.style.left = x + \"px\"; lk.style.top = y + \"px\"; lk.style.width = w + \"px\"; lk.style.height = h + \"px\";\n        if (a.url) { lk.href = a.url; lk.target = \"_blank\"; lk.rel = \"noopener\"; }\n        else if (a.dest) {\n          lk.href = \"#\"; lk.title = \"Đến trang\";\n          lk.addEventListener(\"click\", function (e) { e.preventDefault(); e.stopPropagation(); toDest(a.dest); });\n        } else return;\n        d.appendChild(lk);\n      });\n    }).catch(function () { });\n  }\n  function toDest(dest) {\n    (typeof dest === \"string\" ? pdf.getDestination(dest) : Promise.resolve(dest)).then(function (arr) {\n      if (!arr || !arr.length) return;\n      var ref = arr[0];\n      return (typeof ref === \"object\" ? pdf.getPageIndex(ref) : Promise.resolve(ref)).then(function (i) { go(i + 1); });\n    }).catch(function () { });\n  }\n  function curPage() {\n    if (!phs.length) return 1;\n    var y = pagesEl.scrollTop + pagesEl.clientHeight / 3;\n    for (var i = 0; i < phs.length; i++) if (phs[i].offsetTop + phs[i].offsetHeight > y) return i + 1;\n    return phs.length;\n  }\n  function go(n, quiet) {\n    if (!phs.length) return;\n    n = Math.max(1, Math.min(phs.length, n));\n    pagesEl.scrollTop = phs[n - 1].offsetTop - 10;\n    pgInput.value = n;\n  }\n  function full() {\n    if (document.fullscreenElement) { document.exitFullscreen(); return; }\n    if (frame.classList.contains(\"xp-full\")) { frame.classList.remove(\"xp-full\"); document.body.style.overflow = \"\"; setTimeout(relayout, 50); return; }\n    if (frame.requestFullscreen) { frame.requestFullscreen().catch(function () { fake(); }); } else fake();\n    function fake() { frame.classList.add(\"xp-full\"); document.body.style.overflow = \"hidden\"; setTimeout(relayout, 50); }\n  }\n  function printPdf() {\n    if (!cur) return;\n    fetch(fileUrl(cur)).then(function (r) { return r.blob(); }).then(function (b) {\n      var u = URL.createObjectURL(new Blob([b], { type: \"application/pdf\" }));\n      var f = el(\"iframe\", { style: \"position:fixed;right:0;bottom:0;width:0;height:0;border:0\", title: \"In\" });\n      f.onload = function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(u, \"_blank\"); } };\n      f.src = u; document.body.appendChild(f);\n      setTimeout(function () { f.remove(); URL.revokeObjectURL(u); }, 120000);\n    });\n  }\n})();\n";

/* =====================================================================
   GÓI "SỞ HỮU TOÀN BỘ FILE WORD – 500K/NĂM" – thêm ngày 27/11/2026
   - /pdf-api/goi-word.js : mã nút + bảng đăng ký (QR) – tự chèn vào MỌI trang HTML
   - Mục "📝 File Word" (trang chủ) và khung [data-goi-word] (trang tài liệu) đổi thành nút đăng ký gói.
   - Đăng ký gửi về tab "Đăng ký học" (Apps Script sẵn có) → script GoiWord.gs chuyển sang tab "Thành viên Word".
   - Muốn gắn mã QR: sửa NGAN_HANG / STK / CHU_TK ở đầu GOI_WORD_JS rồi đổi GOI_WORD_VER.
   ===================================================================== */
const GOI_WORD_VER = "9";
function withGoiWord(res) {
  const ct = res.headers.get("content-type") || "";
  if (!/text\/html/.test(ct) || res.status !== 200) return res;
  return new HTMLRewriter()
    .on("body", { element(el) { el.append(`<script src="/pdf-api/goi-word.js?v=${GOI_WORD_VER}" defer></script>`, { html: true }); } }).transform(res);
}
const GOI_WORD_JS = "/* Gói \"Sở hữu toàn bộ file Word – 500k/năm\" – toanthayphung.vn (27/11/2026, bản 8 – QR MB Bank, thanh quảng cáo, tải từng file Word, thu gọn trích nội dung)\n   Thay mục \"📝 File Word\" trên trang chủ / trang tài liệu bằng nút đăng ký gói + bảng thanh toán QR. */\n(function () {\n  if (window.__goiWord) return; window.__goiWord = 1;\n  var C = {\n    KHO: \"https://drive.google.com/drive/folders/1E3FRZsafEWpZwH6dELT3VE1_dRIHR74f\",\n    ZALO: \"https://zalo.me/0365201693\",\n    GS: \"https://script.google.com/macros/s/AKfycbzdZxYVjfmJ23RgHkxqKGISIrNpRSdiq7gpGeULKcvzTYle3wnHI21fTro0_KAQGJnO/exec\",\n    // ĐIỀN KHI CÓ SỐ TÀI KHOẢN: mã ngân hàng VietQR (vd \"VCB\", \"MB\", \"TCB\", \"BIDV\", \"ICB\"…), số tài khoản, tên chủ tài khoản (không dấu)\n    NGAN_HANG: \"970422\", STK: \"0365201693\", CHU_TK: \"NGUYEN VAN PHUNG\", NH_TEN: \"MB Bank (MBB)\",\n    GIA: { 1: 500000, 2: 950000, 3: 1350000 }\n  };\n  var vnd = function (n) { return n.toLocaleString(\"vi-VN\") + \"đ\"; };\n  var esc = function (s) { return String(s == null ? \"\" : s).replace(/[&<>\"']/g, function (c) { return { \"&\": \"&amp;\", \"<\": \"&lt;\", \">\": \"&gt;\", '\"': \"&quot;\", \"'\": \"&#39;\" }[c]; }); };\n\n  var css = \".gw-box{border:3px double #c9a227;border-radius:14px;padding:14px 16px;background:linear-gradient(135deg,#0b1f3a,#14325c);color:#fff;position:relative;overflow:hidden}\" +\n    \".gw-box h3{margin:0 0 6px;color:#f2cc59;font-size:18px}.gw-box .gw-p{margin:0 0 8px;line-height:1.5;font-size:15px}.gw-box .gw-gia{font-size:26px;font-weight:800;color:#f2cc59;font-family:'Playfair Display',Georgia,serif}\" +\n    \".gw-box .gw-gia small{font-size:14px;color:#dfe7f3;font-weight:600}.gw-box ul{margin:6px 0 12px;padding-left:20px;font-size:14px;line-height:1.6;color:#e8eef7}\" +\n    \".gw-bt{display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:999px;font-weight:800;text-decoration:none;border:0;cursor:pointer;font-size:15px;margin:4px 8px 0 0}\" +\n    \".gw-gold{background:linear-gradient(180deg,#f6d77a,#c9a227);color:#0b1f3a;box-shadow:0 4px 14px rgba(201,162,39,.45)}.gw-line{background:transparent;color:#f2cc59;border:2px solid #c9a227}\" +\n    \".gw-wrap{max-width:1040px;margin:22px auto;padding:0 20px}\" +\n    \".gw-nd-c{max-height:300px!important;overflow:hidden!important;position:relative}.gw-nd-c{padding-bottom:64px!important}.gw-nd-c::after{content:'';position:absolute;left:0;right:0;bottom:0;height:150px;z-index:1;background:linear-gradient(rgba(255,255,255,0),#fff 85%);pointer-events:none}\" +\n    \".gw-nd-c.gw-open{max-height:none!important}.gw-nd-c.gw-open::after{display:none}\" +\n    \".gw-more{text-align:center;position:absolute;left:0;right:0;bottom:14px;z-index:2}.gw-nd-c.gw-open .gw-more{position:static;margin-top:12px}.gw-more button{cursor:pointer;border:1.5px solid #c9a227;background:#fffdf5;color:#0b1f3a;font-weight:800;font-size:15px;padding:9px 20px;border-radius:999px}.gw-more button:hover{background:#f7e7b0}\" +\n    \".gw-files{background:rgba(255,255,255,.07);border:1px solid rgba(242,204,89,.45);border-radius:12px;padding:10px 12px;margin:4px 0 10px}.gw-ft{font-weight:800;color:#f2cc59;margin-bottom:6px;font-size:14px}\" +\n    \".gw-f1{display:inline-flex;align-items:center;gap:6px;margin:4px 6px 4px 0;padding:7px 12px;border-radius:10px;background:#fff;color:#0b1f3a!important;font-weight:700;text-decoration:none;font-size:14px}.gw-f1:hover{background:#f7e7b0}\" +\n    \".gw-note{font-size:12.5px;color:#cfd9e8;margin-top:6px;line-height:1.45}\" +\n    \".gw-bar{background:linear-gradient(90deg,#0b1f3a,#1d3d6e 50%,#0b1f3a);border-top:2px solid #c9a227;border-bottom:2px solid #c9a227}\" +\n    \".gw-bar button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;width:100%;padding:9px 14px;color:#fff;font-size:14px;text-align:center}\" +\n    \".gw-bar b{color:#f2cc59;font-size:16px;letter-spacing:.5px}.gw-bar .gw-sm{color:#dfe7f3}.gw-bar .go{background:linear-gradient(180deg,#f6d77a,#c9a227);color:#0b1f3a;font-weight:800;padding:6px 14px;border-radius:999px;white-space:nowrap}\" +\n    \"@media(max-width:640px){.gw-bar .gw-sm{display:none}.gw-bar b{font-size:13px}.gw-bar button{flex-wrap:nowrap;gap:6px;padding:7px 8px}.gw-bar .go{padding:5px 10px;font-size:12px}}\" +\n    \".gw-ov{position:fixed;inset:0;background:rgba(5,14,30,.72);z-index:99999;display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:16px}\" +\n    \".gw-md{background:#fff;color:#0b1f3a;max-width:520px;width:100%;border-radius:16px;border:4px double #c9a227;box-shadow:0 20px 60px rgba(0,0,0,.4);margin:auto 0;font-size:15px}\" +\n    \".gw-hd{background:#0b1f3a;color:#f2cc59;padding:14px 18px;border-radius:11px 11px 0 0;font-weight:800;font-size:18px;display:flex;justify-content:space-between;align-items:center}\" +\n    \".gw-x{background:none;border:0;color:#f2cc59;font-size:26px;cursor:pointer;line-height:1}.gw-bd{padding:14px 18px 18px}\" +\n    \".gw-bd label{display:block;font-weight:700;margin:10px 0 4px}.gw-bd input,.gw-bd select{width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #b9c6d8;border-radius:10px;font-size:16px}\" +\n    \".gw-st{background:#f7f2e2;border-left:4px solid #c9a227;padding:10px 12px;border-radius:8px;margin:10px 0}.gw-qr{text-align:center}.gw-qr img{max-width:260px;width:100%;border-radius:10px;border:1px solid #e3d7a8}\" +\n    \".gw-ok{background:#e8f6ec;border-left:4px solid #2e9e5b;padding:12px;border-radius:8px}.gw-er{color:#b42318;font-weight:700;margin-top:8px}.gw-nd{font-family:monospace;font-size:17px;background:#0b1f3a;color:#f2cc59;padding:2px 8px;border-radius:6px}\";\n\n  function boxHtml() {\n    return '<div class=\"gw-box\"><h3>👑 File Word – sở hữu toàn bộ</h3>' +\n      '<p class=\"gw-p\">Bản Word sửa được của <b>tất cả</b> tài liệu, đề thi, đáp án trên web (Toán 6 → Toán 12), cập nhật mỗi ngày.</p>' +\n      '<div class=\"gw-gia\">500.000đ <small>/ 1 năm · toàn bộ kho</small></div>' +\n      '<ul><li>Mở ngay kho Word theo lớp trên Google Drive</li><li>Có Word của mọi tài liệu mới đăng trong năm</li><li>2 năm: 950.000đ · 3 năm: 1.350.000đ</li></ul>' +\n      '<button type=\"button\" class=\"gw-bt gw-gold\" data-gw-open>👑 Đăng ký gói Word</button>' +\n      '<a class=\"gw-bt gw-line\" href=\"' + C.KHO + '\" target=\"_blank\" rel=\"noopener\">📂 Tôi là thành viên – Mở kho Word</a></div>';\n  }\n  // Danh sách file Word của tài liệu (thành viên tải từng file) – lấy từ /pdf-api/word-list\n  var cacheDS = {};\n  function slugOf(el) {\n    var m = location.pathname.match(/^\\/tai-lieu\\/([^\\/]+)$/); if (m) return decodeURIComponent(m[1]);\n    var root = (el.closest && el.closest(\".dd\")) || document.getElementById(\"docDetail\");\n    var links = root ? root.querySelectorAll('a[href*=\"/tai-lieu/\"]') : [];\n    for (var i = 0; i < links.length; i++) { var mm = links[i].getAttribute(\"href\").match(/\\/tai-lieu\\/([^\\/?#]+)/); if (mm && mm[1] !== \"chi-tiet\") return decodeURIComponent(mm[1]); }\n    return \"\";\n  }\n  function nhan(n0) {\n    var n = String(n0).normalize(\"NFD\").replace(/[\\u0300-\\u036f]/g, \"\").replace(/[đĐ]/g, \"d\");\n    var b = n.replace(/\\.(docx?|zip)$/i, \"\");\n    if (/de[ _-]?bai$/i.test(b)) return \"📝 Đề\";\n    if (/\\.zip$/i.test(n)) return \"🗂 Trọn bộ Word (.zip)\";\n    if (/dap[_ ]?an/i.test(b)) return \"✅ Đáp án chi tiết\";\n    if (/dan[_ ]?dong/i.test(b)) return \"✍️ File dãn dòng\";\n    if (/(^|_)De$/i.test(b)) return \"📝 Đề\";\n    return \"📄 \" + String(n0).replace(/\\.(docx?|zip)$/i, \"\").replace(/_/g, \" \").slice(0, 70);\n  }\n  function addFiles(el) {\n    var slug = slugOf(el); if (!slug) return;\n    var p = cacheDS[slug] || (cacheDS[slug] = fetch(\"/pdf-api/word-list?s=\" + encodeURIComponent(slug)).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }));\n    p.then(function (list) {\n      list = (list || []).filter(function (f) { return !/ccc\\.docx?$/i.test(f.n); });\n      if (!list.length || el.querySelector(\".gw-files\")) return;\n      var seen = {}, html = list.map(function (f) {\n        var t = nhan(f.n); if (seen[t]) t = \"📄 \" + f.n.replace(/\\.(docx?)$/i, \"\").replace(/_/g, \" \").slice(0, 70); seen[t] = 1;\n        return '<a class=\"gw-f1\" href=\"https://drive.google.com/uc?export=download&id=' + encodeURIComponent(f.id) + '\" target=\"_blank\" rel=\"noopener\">⬇ ' + esc(t) + \"</a>\";\n      }).join(\"\");\n      var d = document.createElement(\"div\"); d.className = \"gw-files\";\n      d.innerHTML = '<div class=\"gw-ft\">📥 Thành viên tải từng file Word của tài liệu này</div>' + html +\n        '<div class=\"gw-note\">Đăng nhập đúng Gmail đã đăng ký gói Word rồi bấm tải. Chưa là thành viên: bấm “Đăng ký gói Word” bên dưới.</div>';\n      var box = el.querySelector(\".gw-box\"), btn = box && box.querySelector(\"[data-gw-open]\");\n      if (btn) box.insertBefore(d, btn); else if (box) box.appendChild(d);\n    });\n  }\n  function fill(el) {\n    if (el.__gw) return; el.__gw = 1;\n    if (!el.hasAttribute(\"data-goi-word\")) { el.style.padding = \"0\"; el.style.background = \"none\"; el.style.border = \"0\"; }\n    el.innerHTML = boxHtml();\n    addFiles(el);\n  }\n  function bar() {\n    if (document.querySelector(\".gw-bar\")) return;\n    var anchor = document.getElementById(\"tcgBar\"), hd = document.querySelector(\"header\");\n    if (!anchor && !hd) return;\n    var d = document.createElement(\"div\"); d.className = \"gw-bar\";\n    d.innerHTML = '<button type=\"button\" data-gw-open aria-label=\"Đăng ký gói file Word\"><span style=\"font-size:20px\">👑</span><b>SỞ HỮU TOÀN BỘ FILE WORD</b><span class=\"gw-sm\">Toán 6 → 12 · Word sửa được · cập nhật mỗi ngày</span><span class=\"go\">500K/NĂM · ĐĂNG KÝ</span></button>';\n    if (anchor) anchor.insertAdjacentElement(\"afterend\", d); else hd.appendChild(d);\n  }\n  // Trang tài liệu: đưa \"Trích nội dung tài liệu\" xuống dưới mục \"Tải tài liệu\" và thu gọn (bấm \"Xem thêm\" để mở) – chữ vẫn nằm trong trang cho Google đọc\n  function gonNoiDung() {\n    var nd = document.getElementById(\"noi-dung\");\n    if (!nd) return;\n    if (!nd.classList.contains(\"gw-nd-c\")) nd.classList.add(\"gw-nd-c\");\n    if (!nd.querySelector(\":scope > .gw-more\")) {\n      var m = document.createElement(\"div\"); m.className = \"gw-more\";\n      m.innerHTML = '<button type=\"button\" aria-expanded=\"' + (nd.classList.contains(\"gw-open\") ? 'true\">Thu gọn ▴' : 'false\">📖 Xem thêm trích nội dung tài liệu ▾') + \"</button>\";\n      nd.appendChild(m);\n      m.firstChild.addEventListener(\"click\", function () {\n        var o = nd.classList.toggle(\"gw-open\");\n        this.setAttribute(\"aria-expanded\", o ? \"true\" : \"false\");\n        this.textContent = o ? \"Thu gọn ▴\" : \"📖 Xem thêm trích nội dung tài liệu ▾\";\n        if (!o) nd.scrollIntoView({ block: \"start\", behavior: \"smooth\" });\n      });\n    }\n    if (!nd.__gwMoved) {\n      var h = null; document.querySelectorAll(\"h2\").forEach(function (x) { if (!h && !nd.contains(x) && /^Tải tài liệu$/i.test(x.textContent.trim())) h = x; });\n      var grid = h && h.nextElementSibling;\n      if (grid && (nd.compareDocumentPosition(grid) & 4)) { nd.__gwMoved = 1; grid.insertAdjacentElement(\"afterend\", nd); }\n    }\n  }\n  // Trang tài liệu: bỏ ô \"File PDF\" trong mục \"Tải tài liệu\" (đã có khung đọc + nút tải từng file PDF ở trên), chỉ giữ khung gói Word\n  function boOPdf() {\n    if (!/^\\/tai-lieu\\/[^\\/]+$/.test(location.pathname)) return;\n    document.querySelectorAll(\"h3\").forEach(function (h) {\n      if (!/File PDF/i.test(h.textContent) || (h.closest && h.closest(\".gw-box\"))) return;\n      var card = h.parentElement, grid = card && card.parentElement, tieuDe = grid && grid.previousElementSibling;\n      if (tieuDe && /^Tải tài liệu$/i.test(tieuDe.textContent.trim())) card.remove();\n    });\n  }\n  function scan() {\n    bar();\n    boOPdf();\n    gonNoiDung();\n    document.querySelectorAll(\"p\").forEach(function (p) {\n      if (!p.__gwf && /Bản Word \\(chỉnh sửa được\\) vui lòng liên hệ/.test(p.textContent)) {\n        p.__gwf = 1;\n        p.innerHTML = 'Bấm nút “Tải file PDF” trên trang này để tải miễn phí bản PDF gồm đề, đáp án và bản dãn dòng. Bản Word (chỉnh sửa được) của toàn bộ tài liệu có trong <a href=\"#goi-word\" data-gw-open><b>gói file Word 500.000đ/năm</b></a>, hoặc nhắn Zalo 0365.201.693.';\n      }\n    });\n    document.querySelectorAll(\".dd-s.w, [data-goi-word]\").forEach(fill);\n    // Trang tài liệu dựng bằng JavaScript: khung \"📝 File Word … vui lòng liên hệ\" không có class riêng\n    document.querySelectorAll(\"h3, h4\").forEach(function (h) {\n      if (!/File Word/i.test(h.textContent) || (h.closest && h.closest(\".gw-box\"))) return;\n      var p = h.parentElement;\n      if (p && p !== document.body && /liên hệ|Zalo/i.test(p.textContent)) fill(p);\n    });\n  }\n\n  function qrSrc(sdt, nam) {\n    if (!C.NGAN_HANG || !C.STK) return \"\";\n    return \"https://img.vietqr.io/image/\" + encodeURIComponent(C.NGAN_HANG) + \"-\" + encodeURIComponent(C.STK) + \"-compact2.png?amount=\" + C.GIA[nam] +\n      \"&addInfo=\" + encodeURIComponent(\"WORD \" + (sdt || \"\")) + \"&accountName=\" + encodeURIComponent(C.CHU_TK);\n  }\n  function openModal() {\n    if (document.querySelector(\".gw-ov\")) return;\n    var ov = document.createElement(\"div\"); ov.className = \"gw-ov\";\n    ov.innerHTML = '<div class=\"gw-md\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Đăng ký gói file Word\"><div class=\"gw-hd\"><span>👑 Gói file Word – toanthayphung.vn</span><button class=\"gw-x\" type=\"button\" aria-label=\"Đóng\">×</button></div>' +\n      '<div class=\"gw-bd\"><form class=\"gw-f\">' +\n      '<div class=\"gw-st\"><b>Bước 1.</b> Điền thông tin (Gmail dùng để mở kho Word trên Google Drive)</div>' +\n      '<label>Họ và tên *</label><input name=\"ten\" required autocomplete=\"name\" placeholder=\"Nguyễn Văn A\">' +\n      '<label>Số điện thoại / Zalo *</label><input name=\"sdt\" required inputmode=\"tel\" pattern=\"[0-9 .+]{9,15}\" placeholder=\"09xxxxxxxx\">' +\n      '<label>Gmail *</label><input name=\"gmail\" required type=\"email\" autocomplete=\"email\" placeholder=\"tenban@gmail.com\">' +\n      '<label>Thầy/cô là</label><select name=\"vaitro\"><option>Giáo viên</option><option>Phụ huynh</option><option>Học sinh</option><option>Khác</option></select>' +\n      '<label>Thời hạn</label><select name=\"nam\"><option value=\"1\">1 năm – 500.000đ</option><option value=\"2\">2 năm – 950.000đ (giảm 10% năm 2)</option><option value=\"3\">3 năm – 1.350.000đ (giảm 20% năm 3)</option></select>' +\n      '<div class=\"gw-st\"><b>Bước 2.</b> Chuyển khoản <b class=\"gw-tien\">500.000đ</b>, nội dung: <span class=\"gw-nd\">WORD <span class=\"gw-sdt\">SĐT</span></span><div class=\"gw-qr\"></div></div>' +\n      '<button type=\"submit\" class=\"gw-bt gw-gold\" style=\"width:100%;justify-content:center\">✅ Gửi đăng ký</button><div class=\"gw-er\" hidden></div>' +\n      '<p style=\"font-size:13px;color:#5a6b82;margin:10px 0 0\">Thầy mở quyền kho Word cho Gmail của thầy/cô ngay khi nhận được tiền và gửi email xác nhận. Cần hỗ trợ: Zalo <a href=\"' + C.ZALO + '\" target=\"_blank\" rel=\"noopener\">0365.201.693</a>.</p>' +\n      '</form></div></div>';\n    document.body.appendChild(ov);\n    var f = ov.querySelector(\"form\"), qr = ov.querySelector(\".gw-qr\");\n    var F = function (n) { return f.elements.namedItem(n); };\n    function upd() {\n      var sdt = F(\"sdt\").value.replace(/[^0-9]/g, \"\"), nam = F(\"nam\").value;\n      ov.querySelector(\".gw-sdt\").textContent = sdt || \"SĐT\";\n      ov.querySelector(\".gw-tien\").textContent = vnd(C.GIA[nam]);\n      var src = qrSrc(sdt, nam);\n      qr.innerHTML = src ? '<img alt=\"Mã QR chuyển khoản\" src=\"' + esc(src) + '\"><div style=\"font-size:13px;margin-top:4px\">' + esc(C.CHU_TK) + \" · \" + esc(C.STK) + \" · \" + esc(C.NH_TEN) + \"</div>\"\n        : '<p style=\"margin:8px 0 0\">Thầy sẽ gửi số tài khoản qua Zalo ngay sau khi nhận đăng ký.</p>';\n    }\n    f.addEventListener(\"input\", upd); f.addEventListener(\"change\", upd); upd();\n    function close() { ov.remove(); document.removeEventListener(\"keydown\", onKey); }\n    function onKey(e) { if (e.key === \"Escape\") close(); }\n    document.addEventListener(\"keydown\", onKey);\n    ov.addEventListener(\"click\", function (e) { if (e.target === ov || e.target.classList.contains(\"gw-x\")) close(); });\n    f.addEventListener(\"submit\", function (e) {\n      e.preventDefault();\n      var er = ov.querySelector(\".gw-er\"), btn = f.querySelector(\"button[type=submit]\");\n      var sdt = F(\"sdt\").value.replace(/[^0-9+]/g, \"\"), gmail = F(\"gmail\").value.trim().toLowerCase();\n      if (!/^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/.test(gmail)) { er.hidden = false; er.textContent = \"Gmail chưa đúng, thầy/cô kiểm tra lại giúp.\"; return; }\n      var p = new URLSearchParams();\n      p.set(\"dk\", \"1\"); p.set(\"ho-ten\", F(\"ten\").value.trim()); p.set(\"lop\", \"Gói Word\"); p.set(\"so-dien-thoai\", sdt); p.set(\"hinh-thuc\", \"Online\");\n      p.set(\"khoa-hoc\", \"SỞ HỮU FILE WORD 500K/NĂM\"); p.set(\"ghi-chu\", \"Gmail: \" + gmail + \" | Vai trò: \" + F(\"vaitro\").value + \" | Số năm: \" + F(\"nam\").value);\n      p.set(\"trang\", location.href.slice(0, 300));\n      btn.disabled = true; btn.textContent = \"Đang gửi…\";\n      fetch(C.GS, { method: \"POST\", mode: \"no-cors\", headers: { \"Content-Type\": \"application/x-www-form-urlencoded\" }, body: p.toString() })\n        .then(function () {\n          var src = qrSrc(sdt, F(\"nam\").value);\n          ov.querySelector(\".gw-bd\").innerHTML = '<div class=\"gw-ok\"><b>✔ Đã gửi đăng ký!</b><br>Thầy/cô vui lòng chuyển khoản <b>' + vnd(C.GIA[F(\"nam\").value]) + '</b> với nội dung <span class=\"gw-nd\">WORD ' + esc(sdt) + \"</span>. Ngay khi nhận được tiền, thầy mở kho Word cho Gmail <b>\" + esc(gmail) + \"</b> và gửi email xác nhận.</div>\" +\n            (src ? '<div class=\"gw-qr\" style=\"margin-top:12px\"><img alt=\"Mã QR chuyển khoản\" src=\"' + esc(src) + '\"></div>' : '<p style=\"margin-top:12px\">Thầy sẽ nhắn số tài khoản qua Zalo cho thầy/cô.</p>') +\n            '<p style=\"text-align:center;margin-top:12px\"><a class=\"gw-bt gw-gold\" href=\"' + C.ZALO + '\" target=\"_blank\" rel=\"noopener\">Nhắn Zalo thầy Phùng</a></p>';\n        })\n        .catch(function () {\n          btn.disabled = false; btn.textContent = \"✅ Gửi đăng ký\"; er.hidden = false;\n          er.innerHTML = 'Chưa gửi được. Thầy/cô nhắn Zalo <a href=\"' + C.ZALO + '\" target=\"_blank\" rel=\"noopener\">0365.201.693</a> để đăng ký nhanh.';\n        });\n    });\n    setTimeout(function () { F(\"ten\").focus(); }, 50);\n  }\n\n  var st = document.createElement(\"style\"); st.textContent = css; document.head.appendChild(st);\n  document.addEventListener(\"click\", function (e) { var b = e.target.closest && e.target.closest(\"[data-gw-open]\"); if (b) { e.preventDefault(); openModal(); } });\n  /* 10/12/2026: link mở thẳng bảng đăng ký – /#goi-word hoặc /?goi=word (link ngắn /dang-ky-app) */\n  function moTuLink() { if (document.querySelector(\".gw-ov\")) return; if (location.hash === \"#goi-word\" || /[?&]goi=word\\b/.test(location.search)) setTimeout(openModal, 400); }\n  moTuLink(); window.addEventListener(\"hashchange\", moTuLink);\n  scan();\n  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 60); }).observe(document.documentElement, { childList: true, subtree: true });\n})();\n";