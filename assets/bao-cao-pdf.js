/* =====================================================================
   BẢN 243 (07/12/2026) – KHỔ A4 DỌC + MẪU HOÀNG GIA THỰC CHIẾN: đầu trang mỏng 1 cm, chân trang 0,75 cm
   tràn mép trái → phải (logo, ảnh tròn viền vàng, "Trang X / Y" trong tấm vàng), lề trái/phải 12 mm.
   BẢN 178 (03/12/2026) – PHIẾU BÁO CÁO PDF CHỮ THẬT, KHỔ NGANG, CÔNG THỨC CHUẨN LATEX
   ---------------------------------------------------------------------
   Trước đây: html2pdf chụp ẢNH trang báo cáo → chữ mờ, công thức vỡ, không chọn / tìm được chữ.
   Bây giờ:   trình duyệt dàn trang báo cáo (công thức KaTeX = phông TeX chuẩn LaTeX) ở khổ A4 NGANG,
              rồi VẼ LẠI từng chữ, từng nét bằng phông nhúng vào PDF (pdf-lib):
              • chữ là CHỮ THẬT (Times – Liberation Serif, đủ dấu tiếng Việt), chọn / sao chép / tìm được;
              • công thức dùng đúng phông TeX của KaTeX (KaTeX_Main, KaTeX_Math, …) + nét căn, phân số dạng vector;
              • tự ngắt trang không cắt ngang dòng chữ / công thức / dòng bảng / bài toán;
              • banner Hoàng Gia đầu trang, chân trang "Trang X / Y", link bấm được trong PDF.
   Chạy hoàn toàn trên máy (không gửi dữ liệu học sinh đi đâu). Lỗi bất ngờ → pdfMake dùng lại cách cũ.
   ===================================================================== */
(function () {
  "use strict";
  const MM = 72 / 25.4, K = 1.12, PX = 0.75 * K;      // 1 mm = 2,835 pt · 1 px (CSS) = 0,84 pt (phóng 12% cho chữ to, dễ chép)
  const PW = 210 * MM, PH = 297 * MM;               // bản 243: A4 DỌC
  const ML = 12 * MM, CW_MM = 210 - 24;             // lề trái/phải 12 mm
  const BAN_W = PW, HEAD_H = 10 * MM, FOOT_H = 7.5 * MM;   // banner Thực chiến tràn mép: đầu 1 cm, chân 0,75 cm
  const TOP = HEAD_H + 7 * MM, BOT = FOOT_H + 6 * MM;
  const CAP = PH - TOP - BOT;                        // chiều cao vùng nội dung (pt)
  const WPX = Math.round(CW_MM * 96 / 25.4 / K);     // bề rộng dàn trang (px)
  const FONT_DIR = "/assets/vendor/bc-fonts/";
  const ORG = (location.origin && /^https?:/.test(location.origin)) ? location.origin : "https://toanthayphung.vn";
  const HEAD_URL = ORG + "/assets/bao-cao-dau-trang-tc.jpg?v=1", FOOT_URL = ORG + "/assets/bao-cao-chan-trang-tc.png?v=1";
  const KX = ["AMS-Regular", "Caligraphic-Bold", "Caligraphic-Regular", "Fraktur-Bold", "Fraktur-Regular", "Main-Bold", "Main-BoldItalic", "Main-Italic", "Main-Regular", "Math-BoldItalic", "Math-Italic", "SansSerif-Bold", "SansSerif-Italic", "SansSerif-Regular", "Script-Regular", "Size1-Regular", "Size2-Regular", "Size3-Regular", "Size4-Regular", "Typewriter-Regular"];
  const SERIF = { "400n": "LiberationSerif-Regular", "700n": "LiberationSerif-Bold", "400i": "LiberationSerif-Italic", "700i": "LiberationSerif-BoldItalic" };

  const loadJs = src => new Promise((ok, no) => { if ([...document.scripts].some(s => s.src && s.src.indexOf(src) >= 0)) return ok(); const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  let READY = null;
  function chuanBi() {
    if (READY) return READY;
    READY = (async () => {
      if (!window.PDFLib) await loadJs("/assets/vendor/pdf-lib.min.js?v=147");
      if (!window.fontkit) await loadJs("/assets/vendor/fontkit.umd.min.js?v=178");
      if (!document.getElementById("bcFontCss")) {
        const st = document.createElement("style"); st.id = "bcFontCss";
        st.textContent = [["400", "normal", "Regular"], ["700", "normal", "Bold"], ["400", "italic", "Italic"], ["700", "italic", "BoldItalic"]]
          .map(([w, s, f]) => `@font-face{font-family:"BCSerif";font-weight:${w};font-style:${s};src:url("${FONT_DIR}LiberationSerif-${f}.ttf") format("truetype")}`).join("") + CSS;
        document.head.appendChild(st);
      }
      if (document.fonts && document.fonts.load) await Promise.all(["400 16px BCSerif", "700 16px BCSerif", "italic 400 16px BCSerif", "italic 700 16px BCSerif"].map(f => document.fonts.load(f, "Ấ").catch(() => { })));
    })();
    READY.catch(() => { READY = null; });
    return READY;
  }

  /* ---------- giao diện báo cáo khổ ngang (dàn trang trước khi vẽ) ---------- */
  const CSS = `
.bc-land{position:fixed;left:-30000px;top:0;width:${WPX}px;background:#fff;color:#141c2b;font-family:"BCSerif","Times New Roman",serif!important;font-size:14.5px;line-height:1.45;-webkit-font-smoothing:antialiased;text-align:left}
.bc-land *{font-family:inherit;box-shadow:none!important;text-shadow:none!important}
.bc-land .katex,.bc-land .katex *{font-family:revert}
.bc-land .katex{font-size:1.06em}
.bc-land .rp-page{width:auto!important;max-width:none!important;margin:0!important;padding:0!important;font-size:14.5px;line-height:1.45;font-family:"BCSerif",serif!important}
.bc-land .rp-title{font-size:21px;color:#0b2e83;margin:2px 0 8px;letter-spacing:.01em;font-weight:700}
.bc-land .rp-blk{margin-top:12px}
.bc-land .rp-blk h4,.bc-land h4{font-size:16.5px;color:#0b2e83;margin:0 0 6px;padding-bottom:3px;border-bottom:2px solid #d4af37;font-weight:700}
.bc-land table{border-collapse:collapse}
.bc-land .rp-t{font-size:14px}
.bc-land .rp-t th,.bc-land table th{background:#0b1f3a!important;color:#f1d27a!important;border:1px solid #c9b97a!important;padding:6px 8px;font-weight:700}
.bc-land .rp-t td{border:1px solid #cfd6e4;padding:6px 8px;vertical-align:top}
.bc-land .rp-info td{border:1px solid #cfd6e4;padding:6px 9px}
.bc-land .rp-btc{font-size:14px;line-height:1.5}
.bc-land .rp-bl td{font-size:14px;line-height:1.45}
.bc-land .rp-btl{font-size:13.5px;color:#26324a}
.bc-land small{font-size:.88em}
.bc-land .rp-2,.bc-land .rp-sign{display:grid;grid-template-columns:1fr 1fr;gap:22px}
.bc-land .rp-bar .trk{height:13px}
.bc-land .rp-bar span{width:46px;font-size:14px}
.bc-land .rp-tag{font-size:13.5px}
.bc-land img.lg-img{max-width:46%;max-height:230px}
.bc-land a{color:#0b3d91;text-decoration:none}
.bc-land .bc-ct td{font-size:14px;line-height:1.55;vertical-align:top}
.bc-land .bc-ct .bc-ctc{font-size:15px!important}
`;
  const EMO = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{2712}\u{2714}-\u{2716}\u{2718}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu;
  function boEmoji(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const L = []; let n; while ((n = w.nextNode())) L.push(n);
    L.forEach(t => { if (t.parentElement && t.parentElement.closest(".katex")) return; const v = t.nodeValue.replace(EMO, "").replace(/^\s+(?=\S)/, m => (t.previousSibling ? m : "")); if (v !== t.nodeValue) t.nodeValue = v; });
  }

  /* ---------- đo đường cơ sở (baseline) của từng phông ---------- */
  const ASC = {};
  function ascent(fam, wt, st, host) {
    const k = fam + "|" + wt + "|" + st; if (ASC[k] != null) return ASC[k];
    const s = document.createElement("span"); s.style.cssText = `font-family:${fam};font-weight:${wt};font-style:${st};font-size:100px;line-height:normal;position:absolute;left:0;top:0;white-space:nowrap`;
    s.textContent = "Hx"; const m = document.createElement("span"); m.style.cssText = "display:inline-block;width:1px;height:0;vertical-align:baseline"; s.appendChild(m); host.appendChild(s);
    const r = document.createRange(); r.selectNodeContents(s.firstChild); const tr = r.getBoundingClientRect(), mr = m.getBoundingClientRect();
    ASC[k] = (mr.bottom - tr.top) / 100; s.remove(); return ASC[k];
  }

  /* ---------- màu ---------- */
  function rgba(c) { const m = String(c || "").match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); if (!m) return null; const a = m[4] == null ? 1 : +m[4]; if (a < 0.05) return null; const mix = x => (+x / 255) * a + (1 - a); return [mix(m[1]), mix(m[2]), mix(m[3])]; }

  /* ---------- phông → tệp ---------- */
  function fontFile(cs) {
    const fam = (cs.fontFamily.split(",")[0] || "").replace(/["']/g, "").trim(), b = (+cs.fontWeight || 400) >= 600, it = cs.fontStyle === "italic" || cs.fontStyle === "oblique";
    if (/^KaTeX_/.test(fam)) {
      const n = fam.slice(6), cand = [n + "-" + (b && it ? "BoldItalic" : b ? "Bold" : it ? "Italic" : "Regular"), n + "-" + (b ? "Bold" : "Regular"), n + "-" + (it ? "Italic" : "Regular"), n + "-Regular", n + "-Italic", n + "-BoldItalic"];
      const f = cand.find(x => KX.includes(x)); if (f) return "KaTeX_" + f;
      return "KaTeX_Main-Regular";
    }
    return SERIF[(b ? "700" : "400") + (it ? "i" : "n")];
  }

  /* ---------- thu thập nét vẽ từ trang đã dàn ---------- */
  function thuThap(host) {
    const H = host.getBoundingClientRect(), ox = H.left, oy = H.top, ops = [], atoms = [], links = [];
    const rel = r => ({ x: r.left - ox, y: r.top - oy, w: r.width, h: r.height });
    const all = host.querySelectorAll("*");
    for (const el of all) {
      if (el.closest(".katex-mathml,math")) continue;
      const cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden") continue;
      const tag = el.tagName;
      if (tag === "svg" || el.closest("svg")) {
        if (tag !== "svg") continue;
        const r = rel(el.getBoundingClientRect()); if (r.w < 0.3 || r.h < 0.3) continue;
        let cr = r; for (let a = el.parentElement, k = 0; a && k < 4; a = a.parentElement, k++) { if (getComputedStyle(a).overflow !== "visible") { const q = rel(a.getBoundingClientRect()); const x0 = Math.max(cr.x, q.x), y0 = Math.max(cr.y, q.y), x1 = Math.min(cr.x + cr.w, q.x + q.w), y1 = Math.min(cr.y + cr.h, q.y + q.h); cr = { x: x0, y: y0, w: Math.max(0, x1 - x0), h: Math.max(0, y1 - y0) }; break; } }
        if (cr.w < 0.3 || cr.h < 0.3) continue;
        const vb = (el.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number), col = rgba(cs.color) || [0, 0, 0];
        const sx = vb.length === 4 ? r.w / vb[2] : 1, sy = vb.length === 4 ? r.h / vb[3] : 1;
        const par = el.getAttribute("preserveAspectRatio") || "";
        let s1 = sx, s2 = sy; if (/slice/.test(par)) { s1 = s2 = Math.max(sx, sy); } else if (vb.length === 4 && !/none/.test(par)) { s1 = s2 = Math.min(sx, sy); }
        const ax = vb.length === 4 ? -vb[0] * s1 : 0, ay = vb.length === 4 ? -vb[1] * s2 : 0;
        el.querySelectorAll("path").forEach(p => { const d = p.getAttribute("d"); if (d) ops.push({ t: "svg", x: r.x + ax, y: r.y + ay, clip: cr, d, sx: s1, sy: s2, col: rgba(getComputedStyle(p).fill) || col, y0: r.y, y1: r.y + r.h }); });
        el.querySelectorAll("line").forEach(l => { const g = k => +(l.getAttribute(k) || 0); ops.push({ t: "ln", x1: r.x + ax + g("x1") * s1, y1: r.y + ay + g("y1") * s2, x2: r.x + ax + g("x2") * s1, y2: r.y + ay + g("y2") * s2, w: Math.max(0.5, (parseFloat(l.getAttribute("stroke-width")) || 40) * s1), col, y0: r.y, y1b: r.y + r.h }); });
        atoms.push([cr.y, cr.y + cr.h]); continue;
      }
      const rects = cs.display === "inline" ? [...el.getClientRects()] : [el.getBoundingClientRect()];
      const bg = rgba(cs.backgroundColor), rad = parseFloat(cs.borderTopLeftRadius) || 0;
      rects.forEach(R => {
        const r = rel(R); if (r.w < 0.2 || r.h < 0.2) return;
        if (bg) ops.push({ t: "rect", x: r.x, y: r.y, w: r.w, h: r.h, col: bg, rad: Math.min(rad, r.h / 2, r.w / 2) });
        const B = s => ({ w: parseFloat(cs["border" + s + "Width"]) || 0, st: cs["border" + s + "Style"], c: rgba(cs["border" + s + "Color"]) });
        const T = B("Top"), Rr = B("Right"), Bo = B("Bottom"), Le = B("Left");
        const same = [T, Rr, Bo, Le].every(b => b.w === T.w && b.st === T.st && b.c && T.c && b.c.join() === T.c.join());
        if (rad > 0.5 && same && T.w > 0 && T.st !== "none") ops.push({ t: "rect", x: r.x + T.w / 2, y: r.y + T.w / 2, w: r.w - T.w, h: r.h - T.w, stroke: T.c, sw: T.w, rad: Math.min(rad, r.h / 2), dash: T.st === "dashed" });
        else {
          const edge = (b, x1, y1, x2, y2) => { if (b.w > 0 && b.c && b.st !== "none" && b.st !== "hidden") ops.push({ t: "ln", x1, y1, x2, y2, w: b.w, col: b.c, dash: b.st === "dashed" || b.st === "dotted" ? (b.st === "dotted" ? [b.w, b.w * 1.5] : [b.w * 3, b.w * 2]) : null }); };
          edge(T, r.x, r.y + T.w / 2, r.x + r.w, r.y + T.w / 2); edge(Bo, r.x, r.y + r.h - Bo.w / 2, r.x + r.w, r.y + r.h - Bo.w / 2);
          edge(Le, r.x + Le.w / 2, r.y, r.x + Le.w / 2, r.y + r.h); edge(Rr, r.x + r.w - Rr.w / 2, r.y, r.x + r.w - Rr.w / 2, r.y + r.h);
        }
      });
      if (tag === "IMG") { const r = rel(el.getBoundingClientRect()); if (r.w > 1 && r.h > 1 && el.getAttribute("src")) { ops.push({ t: "img", x: r.x, y: r.y, w: r.w, h: r.h, el }); atoms.push([r.y, r.y + r.h]); } }
      if (tag === "A" && /^https?:/.test(el.getAttribute("href") || "")) [...el.getClientRects()].forEach(R => { const r = rel(R); if (r.w > 1) links.push({ x: r.x, y: r.y, w: r.w, h: r.h, u: el.href }); });
      // khối không được cắt ngang trang
      if (tag === "TR" || tag === "LI" || el.classList.contains("rp-bt") || el.classList.contains("rp-linkb") || el.classList.contains("rp-sign") || el.classList.contains("rp-bta") || el.classList.contains("katex-display") || el.classList.contains("katex") || el.classList.contains("rp-bar") || el.classList.contains("bc-keep") || (bg && tag === "DIV") || /^H[1-6]$/.test(tag)) {
        const r = rel(el.getBoundingClientRect()); if (r.h > 0) atoms.push([r.y, r.y + r.h, /^H[1-6]$/.test(tag) ? 1 : 0, el]);
      }
    }
    // chữ
    const w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT), rg = document.createRange(); let n;
    while ((n = w.nextNode())) {
      const s = n.nodeValue; if (!s || !s.trim()) continue;
      const p = n.parentElement; if (!p || p.closest("svg,.katex-mathml,math")) continue;
      const cs = getComputedStyle(p); if (cs.visibility === "hidden" || cs.display === "none") continue;
      const col = rgba(cs.color) || [0, 0, 0], size = parseFloat(cs.fontSize) || 16, file = fontFile(cs);
      const asc = ascent(cs.fontFamily, cs.fontWeight, cs.fontStyle, host);
      let cur = null;
      const flush = () => { if (cur && cur.s.trim()) { ops.push(cur); atoms.push([cur.top, cur.top + cur.h]); } cur = null; };
      for (let i = 0; i < s.length; i++) {
        const ch = s[i]; let L = 1; if (/[\uD800-\uDBFF]/.test(ch)) L = 2;
        rg.setStart(n, i); rg.setEnd(n, i + L); const R = rg.getBoundingClientRect();
        if (R.width === 0 && R.height === 0) { i += L - 1; continue; }
        const x = R.left - ox, top = R.top - oy;
        if (/\s/.test(ch)) { flush(); i += L - 1; continue; }
        if (cur && Math.abs(top - cur.top) < 1.5 && x >= cur.xe - 1.5 && x - cur.xe < 1.2) { cur.s += s.substr(i, L); cur.xe = x + R.width; }
        else { flush(); cur = { t: "txt", s: s.substr(i, L), x, xe: x + R.width, top, h: R.height, base: top + asc * size, size, file, col }; }
        i += L - 1;
      }
      flush();
    }
    const tabs = [...host.querySelectorAll("table")].map(t => { const r0 = t.rows && t.rows[0]; if (!r0 || ![...r0.cells].length || ![...r0.cells].every(c => c.tagName === "TH")) return null; const a = rel(t.getBoundingClientRect()), h = rel(r0.getBoundingClientRect()); return { top: a.y, bot: a.y + a.h, x0: a.x - 2, x1: a.x + a.w + 2, hTop: h.y, hBot: h.y + h.h }; }).filter(Boolean);
    const force = [...host.querySelectorAll(".rp-page")].map(e => rel(e.getBoundingClientRect()).y).filter(y => y > 2);
    return { ops, atoms, links, force, tabs, H: host.scrollHeight };
  }

  /* ---------- chọn điểm ngắt trang ---------- */
  function ngat(atoms, total, capPx, force, hdr) {
    hdr = hdr || (() => 0);
    const A = atoms.filter(a => a[1] - a[0] < capPx * 0.92).sort((a, b) => a[0] - b[0]);
    const ys = new Set([0, total]); atoms.forEach(a => { ys.add(a[0]); ys.add(a[1]); });
    const C = [...ys].sort((a, b) => a - b);
    const inside = y => A.some(a => a[0] < y - 0.5 && a[1] > y + 0.5);
    // tiêu đề (h4) không đứng cuối trang
    const heads = atoms.filter(a => a[2] === 1);
    const lonely = (y, st) => heads.some(h => h[0] >= st && h[0] < y && y - h[1] < 40);
    const cuts = [0]; let st = 0, guard = 0;
    force = (force || []).slice().sort((a, b) => a - b);
    while (total - st > 0.5 && guard++ < 800) {
      const fz = force.find(y => y > st + 1);
      const cp = capPx - hdr(st);
      if (total - st <= cp + 0.5 && fz == null) break;
      if (fz != null && fz <= st + cp + 0.5) { cuts.push(fz); st = fz; continue; }
      const lim = st + cp;
      let best = null;
      for (let i = C.length - 1; i >= 0; i--) { const y = C[i]; if (y > lim) continue; if (y <= st + cp * 0.25) break; if (!inside(y) && !lonely(y, st)) { best = y; break; } }
      if (best == null) for (let i = C.length - 1; i >= 0; i--) { const y = C[i]; if (y > lim) continue; if (y <= st + 20) break; if (!inside(y)) { best = y; break; } }
      if (best == null) best = lim;
      // chừa khoảng trắng phía trên trang mới
      cuts.push(best); st = best;
    }
    cuts.push(total); return cuts;
  }

  /* ---------- vẽ PDF ---------- */
  async function bytesOf(url) { const r = await fetch(url, { mode: "cors" }); if (!r.ok) throw new Error("img " + r.status); return new Uint8Array(await r.arrayBuffer()); }
  function anhUrl(u) { const m = String(u).match(/drive\.google\.com\/(?:thumbnail\?id=|file\/d\/|uc\?(?:export=\w+&)?id=|open\?id=)([\w-]{20,})/); return m ? "https://lh3.googleusercontent.com/d/" + m[1] + "=w1600" : u; }
  async function veAnh(pdf, el, cache) {
    const src = el.currentSrc || el.getAttribute("src"); if (cache.has(src)) return cache.get(src);
    let img = null;
    try {
      let b; if (/^data:/.test(src)) { b = Uint8Array.from(atob(src.split(",")[1]), c => c.charCodeAt(0)); } else b = await bytesOf(anhUrl(src));
      if (b[0] === 0x89 && b[1] === 0x50) img = await pdf.embedPng(b); else if (b[0] === 0xFF && b[1] === 0xD8) img = await pdf.embedJpg(b);
    } catch (e) { img = null; }
    if (!img) {   // định dạng khác (webp, svg…) → vẽ qua canvas thành PNG
      try { const c = document.createElement("canvas"); c.width = el.naturalWidth || 600; c.height = el.naturalHeight || 400; c.getContext("2d").drawImage(el, 0, 0, c.width, c.height); const d = c.toDataURL("image/png"); img = await pdf.embedPng(Uint8Array.from(atob(d.split(",")[1]), x => x.charCodeAt(0))); } catch (e) { img = null; }
    }
    cache.set(src, img); return img;
  }
  async function make(inner, out) {
    out = out || {};
    await chuanBi();
    const { PDFDocument, rgb, PDFName, PDFString, pushGraphicsState, popGraphicsState, rectangle, clip, endPath } = window.PDFLib;
    const host = document.createElement("div"); host.className = "bc-land"; host.innerHTML = inner; document.body.appendChild(host);
    try {
      host.querySelectorAll(".rp-banner,.rp-foot2,.rp-foot,.rp-head,.noprint,button").forEach(x => x.remove());
      boEmoji(host);
      try { if (window.qrFill) await window.qrFill(host); } catch (e) { }
      if (window.renderMathInElement) renderMathInElement(host, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false });
      else if (window.typeset) { window.typeset(host); }
      for (let i = 0; i < 40 && host.querySelector(".katex") == null && /\$[^$]+\$/.test(host.textContent) && !window.renderMathInElement; i++) await new Promise(r => setTimeout(r, 150));
      const imgs = [...host.querySelectorAll("img")];
      await Promise.race([Promise.all(imgs.map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))), new Promise(r => setTimeout(r, 6000))]);
      if (document.fonts) await document.fonts.ready;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const loi = [...host.querySelectorAll(".katex-error")].map(x => x.getAttribute("title") || x.textContent);
      const { ops, atoms, links, force, tabs, H } = thuThap(host);
      const tabAt = y => tabs.find(t => t.hBot <= y + 0.5 && t.bot > y + 2), hdr = y => { const t = y > 0 && tabAt(y); return t ? t.hBot - t.hTop : 0; };
      const capPx = CAP / PX, cuts = ngat(atoms, H, capPx, force, hdr);
      window.BCPDF._dbg = { cuts, capPx, tabs, atoms: atoms.map(a => [a[0], a[1], a[3] ? a[3].tagName + '.' + a[3].className : '']) };

      const pdf = await PDFDocument.create(); pdf.registerFontkit(window.fontkit);
      pdf.setTitle(out.title || "Báo cáo kết quả – Toán Thầy Phùng"); pdf.setAuthor("Th.S Nguyễn Văn Phùng"); pdf.setCreator("toanthayphung.vn");
      const FB = {}, FK = {};
      const font = async f => { if (!FB[f]) FB[f] = (async () => { const b = await bytesOf(FONT_DIR + f + ".ttf"); FK[f] = window.fontkit.create(b); return pdf.embedFont(b, { subset: true }); })(); return FB[f]; };
      // phông chính + dự phòng cho ký tự thiếu
      const files = [...new Set(ops.filter(o => o.t === "txt").map(o => o.file))].concat(["LiberationSerif-Regular", "LiberationSerif-Bold", "KaTeX_Main-Regular", "KaTeX_AMS-Regular", "KaTeX_Size1-Regular"]);
      for (const f of [...new Set(files)]) await font(f);
      const has = (f, cp) => { try { return FK[f].hasGlyphForCodePoint(cp); } catch (e) { return false; } };
      const FALL = ["LiberationSerif-Regular", "KaTeX_Main-Regular", "KaTeX_AMS-Regular", "KaTeX_Size1-Regular"];
      let head = null, foot = null; try { head = await pdf.embedJpg(await bytesOf(HEAD_URL)); } catch (e) { } try { foot = await pdf.embedPng(await bytesOf(FOOT_URL)); } catch (e) { }
      const imgCache = new Map(); for (const o of ops) if (o.t === "img") o.im = await veAnh(pdf, o.el, imgCache);
      const navy = rgb(11 / 255, 31 / 255, 92 / 255), nPg = cuts.length - 1, fBold = await font("LiberationSerif-Bold");

      for (let p = 0; p < nPg; p++) {
        const s = cuts[p], e = cuts[p + 1], page = pdf.addPage([PW, PH]);
        const tb = s > 0 ? tabAt(s) : null, hh = tb ? tb.hBot - tb.hTop : 0;
        const X = x => ML + x * PX; let Y = y => PH - TOP - (y - s + hh) * PX;
        // banner
        if (head) page.drawImage(head, { x: 0, y: PH - HEAD_H, width: BAN_W, height: HEAD_H });
        if (foot) {
          page.drawImage(foot, { x: 0, y: 0, width: BAN_W, height: FOOT_H });
          const t = `Trang ${p + 1} / ${nPg}`, sz = 10, tw = fBold.widthOfTextAtSize(t, sz);   // giữa tấm vàng (x = 19,0 cm)
          page.drawText(t, { x: 190 * MM - tw / 2, y: 3.2 * MM - sz * 0.33, size: sz, font: fBold, color: navy });
        } else {
          const t = `Trang ${p + 1} / ${nPg}`; page.drawText(t, { x: PW - ML - fBold.widthOfTextAtSize(t, 11), y: 8 * MM, size: 11, font: fBold, color: navy });
        }
        // vùng nội dung (cắt gọn phần thò ra)
        const vis0 = (a, b) => b > s + 0.3 && a < e - 0.3;
        let vis = vis0;
        const ve = async (s, e, Yf) => { Y = Yf;
        page.pushOperators(pushGraphicsState(), rectangle(ML - 3, Y(e) - 1, PW - 2 * ML + 6, Y(s) - Y(e) + 4), clip(), endPath());
        for (const o of ops) {
          if (tb && Yf !== Ymain) { const ox = o.x != null ? o.x : o.x1; if (ox == null || ox < tb.x0 || ox > tb.x1) continue; }
          if (o.t === "rect") {
            if (!vis(o.y, o.y + o.h)) continue;
            const y0 = Math.max(o.y, s - 1), y1 = Math.min(o.y + o.h, e + 1), cut = y0 !== o.y || y1 !== o.y + o.h;
            const opt = { x: X(o.x), y: Y(y1), width: o.w * PX, height: (y1 - y0) * PX };
            if (o.col) opt.color = rgb(...o.col);
            if (o.stroke) { opt.borderColor = rgb(...o.stroke); opt.borderWidth = o.sw * PX; if (o.dash) opt.borderDashArray = [3, 2]; }
            if (o.rad > 0.8 && !cut) {
              const r = o.rad * PX, w = opt.width, h = opt.height;
              const d = `M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${h - r} Q ${w} ${h} ${w - r} ${h} H ${r} Q 0 ${h} 0 ${h - r} V ${r} Q 0 0 ${r} 0 Z`;
              page.drawSvgPath(d, { x: X(o.x), y: Y(y0), color: opt.color, borderColor: opt.borderColor, borderWidth: opt.borderWidth });
            } else page.drawRectangle(opt);
          } else if (o.t === "ln") {
            const ya = Math.min(o.y1, o.y2), yb = Math.max(o.y1, o.y2); if (!vis(ya - o.w, yb + o.w)) continue;
            const c = y => Math.max(s - 1, Math.min(e + 1, y));
            page.drawLine({ start: { x: X(o.x1), y: Y(c(o.y1)) }, end: { x: X(o.x2), y: Y(c(o.y2)) }, thickness: Math.max(0.35, o.w * PX), color: rgb(...o.col), dashArray: o.dash ? o.dash.map(v => v * PX) : undefined });
          } else if (o.t === "svg") {
            const mid = o.clip.y + o.clip.h / 2; if (mid < s || mid >= e) continue;
            page.pushOperators(pushGraphicsState(), rectangle(X(o.clip.x), Y(o.clip.y + o.clip.h), o.clip.w * PX, o.clip.h * PX), clip(), endPath());
            page.drawSvgPath(o.d, { x: X(o.x), y: Y(o.y), scale: o.sx * PX, color: rgb(...o.col) });
            page.pushOperators(popGraphicsState());
          } else if (o.t === "img") {
            const mid = o.y + o.h / 2; if (mid < s || mid >= e || !o.im) continue;
            page.drawImage(o.im, { x: X(o.x), y: Y(o.y + o.h), width: o.w * PX, height: o.h * PX });
          } else if (o.t === "txt") {
            const mid = o.top + o.h / 2; if (mid < s || mid >= e) continue;
            // tách đoạn theo phông có chữ đó
            let seg = "", segF = null, segX = o.x;
            const cps = [...o.s]; const total = o.xe - o.x; const fk0 = FK[o.file]; let adv = 0;
            const drawSeg = async () => { if (!seg) return; const f = await font(segF); page.drawText(seg, { x: X(segX), y: Y(o.base), size: o.size * PX, font: f, color: rgb(...o.col) }); seg = ""; };
            // vị trí từng ký tự theo độ rộng phông (đã khớp tổng độ rộng đo trên trình duyệt)
            const wOf = (f, ch) => { try { const g = FK[f].glyphForCodePoint(ch.codePointAt(0)); return g.advanceWidth / FK[f].unitsPerEm; } catch (e) { return 0.5; } };
            const nat = cps.reduce((a, ch) => a + wOf(has(o.file, ch.codePointAt(0)) ? o.file : (FALL.find(f => has(f, ch.codePointAt(0))) || o.file), ch) * o.size, 0) || 1;
            const k = total / nat;
            for (const ch of cps) {
              const cp = ch.codePointAt(0); const f = has(o.file, cp) ? o.file : FALL.find(ff => has(ff, cp));
              const cw = (f ? wOf(f, ch) : 0) * o.size * k;
              if (!f) { await drawSeg(); adv += cw; continue; }
              if (f !== segF) { await drawSeg(); segF = f; segX = o.x + adv; }
              seg += ch; adv += cw;
            }
            await drawSeg();
          }
        }
        page.pushOperators(popGraphicsState()); };
        const Ymain = Y;
        if (tb) { vis = (a, b) => b > tb.hTop + 0.3 && a < tb.hBot - 0.3; await ve(tb.hTop, tb.hBot, y => PH - TOP - (y - tb.hTop) * PX); vis = vis0; }
        await ve(s, e, Ymain);
        // link bấm được
        const annots = [];
        links.forEach(l => { const mid = l.y + l.h / 2; if (mid < s || mid >= e) return;
          annots.push(pdf.context.register(pdf.context.obj({ Type: "Annot", Subtype: "Link", Rect: [X(l.x), Y(l.y + l.h), X(l.x + l.w), Y(l.y)], Border: [0, 0, 0], A: { Type: "Action", S: "URI", URI: PDFString.of(l.u) } }))); });
        if (annots.length) page.node.set(PDFName.of("Annots"), pdf.context.obj(annots));
      }
      const bytes = await pdf.save();
      const blob = new Blob([bytes], { type: "application/pdf" });
      if (out.loi) out.loi.push(...loi);
      if (out.blob) return blob;
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = (out.fname || "bao-cao") + ".pdf"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      return blob;
    } finally { if (!out.giu) host.remove(); }
  }
  window.BCPDF = { make, chuanBi, WPX };
})();
