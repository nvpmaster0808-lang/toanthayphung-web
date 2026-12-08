/* =====================================================================
   GHÉP PHIẾU BTVN CÁ NHÂN HOÁ – toanthayphung.vn (bản 258: Phần 2 / Phần 3 theo ngưỡng điểm 7 / 8; bản 212: cấu trúc lớp 10 – Phần 3A/3B)
   Ghép các "mảnh" PDF dựng sẵn bằng LaTeX (chuẩn Hoàng Gia) thành phiếu riêng cho từng học sinh:
   trang mẫu (banner + chân trang) → tiêu đề, thông tin em, YÊU CẦU LÀM BTVN, mục lục, Phần 1–3,
   đánh số "Bài n.", "Dạng k.", "Trang X / Y". Chữ và công thức giữ nguyên dạng vector (sắc nét như LaTeX).
   Cần: PDFLib (pdf-lib) + fontkit. Trình duyệt: window.PDFLib, window.fontkit. Node: require.
   ===================================================================== */
(function (root) {
  const W = 595.28, H = 841.89, X0 = 85.04, TOP = H - 48.19, BOT = 51.02 + 4, CELL = { x: 538.58, y: 10.4 };  // mẫu Hoàng Gia Thực chiến 05/12/2026: lề trên 1,7 cm, dưới 1,8 cm, chân trang mỏng
  const NAVY = [0x1F / 255, 0x38 / 255, 0x64 / 255], NAVYFT = [0x0F / 255, 0x25 / 255, 0x57 / 255], XANH = [0x0B / 255, 0x53 / 255, 0x94 / 255];
  const GAP = { cau: 9, tiep: 2, dau: 12, sau: 5 };

  async function tao(o) {
    const L = o.PDFLib || root.PDFLib, fk = o.fontkit || root.fontkit;
    const { PDFDocument, rgb } = L;
    const out = await PDFDocument.create(); out.registerFontkit(fk);
    const F = {}; for (const k of (o.kieu === "da" ? ["b", "bi", "i"] : ["b", "bi", "i", "r"])) F[k] = await out.embedFont(o.fonts[k], { subset: true });
    const src = await PDFDocument.load(o.manh), head = await PDFDocument.load(o.head), tpl = await PDFDocument.load(o.tpl);
    const [tplP] = await out.embedPdf(tpl, [0]);
    const M = o.map, da = o.kieu === "da", P = da ? M.lg : M.de;
    // ---- danh sách khối
    const B = [];   // {t:'pdf', doc:'src'|'head', pg, h, lab:{y, text, font}} | {t:'txt', ...} | {t:'muc'}
    const hp = k => { const v = M.head[k]; return v ? { t: "pdf", doc: "head", pg: v[0], h: v[1], ny: v[2], nx: v[3] || 0 } : null; };
    const push = (b, gapTruoc, giu) => { if (b) { b.gap = gapTruoc || 0; b.giu = !!giu; B.push(b); } };
    push(hp(da ? "tieude_da" : "tieude"), 0);
    push({ t: "txt", h: 18, text: `Họ và tên: ${o.hs.ten || ""}   ·   Mã số: ${o.hs.ma || ""}   ·   Ngày giao: ${o.ngay || ""}`, font: "i", size: 12.5, center: true, color: XANH }, 4);
    if (!da) { push(hp("yeucau"), 6); push(hp("mucluc"), GAP.dau, true); push({ t: "muc", h: 0 }, 2); }
    let so = 0, dang = 0; const MUC = [];
    // bản 258: tiêu đề Phần 2 theo điểm (em < 7 · 7 – dưới 8); nguồn cũ chưa có mảnh LaTeX thì vẽ chữ đậm 14 pt màu navy (cùng phông Termes)
    const TEN2 = { p2y: "PHẦN 2. LUYỆN TẬP NÂNG DẦN – MỨC 7, 8 LÊN 9", p2k: "PHẦN 2. LUYỆN ĐỀ GIỮA KỲ, CUỐI KỲ, THI THỬ – MỨC 8, 9, 10" };
    const txtPhan = ghi => { if (!ghi) return null; let sz = 14; const s0 = sach(ghi, F.b); while (sz > 10 && F.b.widthOfTextAtSize(s0, sz) > 453) sz -= 0.5; return { t: "txt", h: sz + 6, text: ghi, font: "b", size: sz, color: NAVY }; };
    const phan = (k, ghi, lv) => { const b = hp(k) || txtPhan(ghi); if (!b) return; b.muc = { lv: lv || 0, text: ghi }; push(b, GAP.dau, true); if (o.chon && o.chon.l10) dang = 0; };
    const cau = id => {
      so++; const v = P[id]; if (!v) return;
      if (da) { v.forEach((c, j) => push({ t: "pdf", doc: "src", pg: c[0], h: c[1], ny: j ? null : c[2], nx: c[3] || 0, so: j ? 0 : so, lienSau: j < v.length - 1 && j === 0 }, j ? GAP.tiep : GAP.cau)); }
      else push({ t: "pdf", doc: "src", pg: v[0], h: v[1], ny: v[2], nx: v[3] || 0, so }, GAP.cau);
    };
    const tieuDang = (key, ten, lv) => { const b = hp(key); if (!b) return; dang++; b.dang = dang; b.muc = { lv: lv || 1, text: `Dạng ${dang}. ${ten}` }; push(b, GAP.dau - 4, true); };
    const L10 = !!o.chon.l10;   // bản 212: cấu trúc lớp 10 – đánh số dạng lại từ 1 ở mỗi phần, Phần 3 chia 3A / 3B
    const g1 = !!(o.chon.gioi && M.head.p1g), g9 = !g1 && !!(o.chon.muc9 && M.head.p19); phan(g1 ? "p1g" : g9 ? "p19" : "p1", g1 ? (o.ten.p1g || o.ten.p1) : g9 ? (o.ten.p19 || o.ten.p1) : o.ten.p1); o.chon.p1.forEach(g => { tieuDang("d:" + g.code, M.dang[g.code] || g.code); g.ids.forEach(cau); });
    if (o.chon.p2.length) { const k2 = o.chon.p2k || "p2"; phan(k2, o.ten[k2] || TEN2[k2] || o.ten.p2); o.chon.p2.forEach(g => { if (g.code) tieuDang("d:" + g.code, M.dang[g.code] || g.code); else { const ch = M.chuong[g.ch - 1] || ""; tieuDang("c:" + ch, "Vận dụng – vận dụng cao: " + ch.replace(/^Chương [IVX]+\.\s*/, "")); } g.ids.forEach(cau); }); }
    if (L10 && o.chon.p3a && (o.chon.p3a.length || (o.chon.p3b || []).length)) {
      phan("p3", o.ten.p3); push(hp("p3note"), 2, true);
      [["p3a", o.chon.p3a], ["p3b", o.chon.p3b]].forEach(([k, ds]) => { if (!ds || !ds.length) return; phan(k, (o.ten[k] || k), 1); ds.forEach(g => { tieuDang("d:" + g.code, M.dang[g.code] || g.code, 2); g.ids.forEach(cau); }); });
    } else if (o.chon.p3.length) { phan("p3", o.ten.p3); push(hp("p3note"), 2, true); o.chon.p3.forEach(cau); }
    // ---- mục lục: số dòng biết trước
    const mucDong = B.filter(b => b.muc), LH = 17;
    const mb = B.find(b => b.t === "muc"); if (mb) mb.h = mucDong.length * LH;
    // ---- xếp trang
    let trang = [], y = TOP, pi = -1;
    const moi = () => { trang.push([]); pi++; y = TOP; };
    moi();
    for (let i = 0; i < B.length; i++) {
      const b = B[i]; let need = (y === TOP ? 0 : b.gap) + b.h;
      for (let k = i; B[k] && B[k].giu && B[k + 1]; k++) { need += B[k + 1].gap + (B[k + 1].giu || B[k + 1].h <= TOP - BOT ? B[k + 1].h : 120); if (!B[k + 1].giu && B[k + 1].lienSau && B[k + 2]) need += B[k + 2].gap + B[k + 2].h; }   // bản 240: chuỗi tiêu đề (Phần → Dạng) luôn đi cùng TRỌN bài đầu, không để tiêu đề trơ cuối trang
      if (b.lienSau && B[i + 1]) need += B[i + 1].gap + B[i + 1].h;
      if (y - need < BOT && y !== TOP) moi();
      if (y !== TOP) y -= b.gap;
      b.page = pi; b.y = y; trang[pi].push(b); y -= b.h;
      if (b.muc) b.muc.page = pi + 1;
    }
    const NP = trang.length;
    // ---- vẽ (nhúng mỗi tệp nguồn MỘT lần cho mọi trang cần dùng → phông, hình dùng chung, tệp nhẹ)
    const emb = {};
    for (const doc of ["src", "head"]) {
      const pgs = [...new Set(B.filter(b => b.t === "pdf" && b.doc === doc).map(b => b.pg))];
      if (pgs.length) (await out.embedPdf(doc === "src" ? src : head, pgs)).forEach((e, j) => { emb[doc + pgs[j]] = e; });
    }
    const lay = async (doc, pg) => emb[doc + pg];
    for (let p = 0; p < NP; p++) {
      const pg = out.addPage([W, H]); pg.drawPage(tplP, { x: 0, y: 0, width: W, height: H });
      const t = `Trang ${p + 1} / ${NP}`, tw = F.b.widthOfTextAtSize(t, 10);
      pg.drawText(t, { x: CELL.x - tw / 2, y: CELL.y - 4.6, size: 10, font: F.b, color: rgb(...NAVYFT) });
      for (const b of trang[p]) {
        if (b.t === "pdf") {
          const e = await lay(b.doc, b.pg); pg.drawPage(e, { x: X0, y: b.y - b.h, width: e.width, height: e.height });
          if (b.so && b.ny != null) pg.drawText(`Bài ${b.so}.`, { x: X0 + (b.nx || 0), y: b.y - b.ny, size: 13, font: F.b, color: rgb(...NAVY) });
          if (b.dang && b.ny != null) pg.drawText(`Dạng ${b.dang}.`, { x: X0 + (b.nx || 0), y: b.y - b.ny, size: 13, font: F.bi, color: rgb(...NAVY) });
        } else if (b.t === "txt") {
          const s = sach(b.text, F[b.font]), tw2 = F[b.font].widthOfTextAtSize(s, b.size);
          pg.drawText(s, { x: b.center ? X0 + (453.54 - tw2) / 2 : X0, y: b.y - b.size, size: b.size, font: F[b.font], color: rgb(...b.color) });
        } else if (b.t === "muc") {
          let yy = b.y - 12;
          for (const m of mucDong) {
            const f = m.muc.lv ? F.r : F.b, sz = 12, x = X0 + 18 * (m.muc.lv || 0), so2 = String(m.muc.page);
            let s = sach(m.muc.text, f); const maxW = 453.54 - (x - X0) - 40;
            while (f.widthOfTextAtSize(s, sz) > maxW && s.length > 10) s = s.slice(0, -2).trimEnd() + "…";
            pg.drawText(s, { x, y: yy, size: sz, font: f, color: rgb(...(m.muc.lv ? [0, 0, 0] : NAVY)) });
            const sw = F.r.widthOfTextAtSize(so2, sz), x1 = x + f.widthOfTextAtSize(s, sz) + 4, x2 = X0 + 453.54 - sw - 4;
            if (x2 > x1) pg.drawText(".".repeat(Math.max(0, Math.floor((x2 - x1) / F.r.widthOfTextAtSize(".", sz)))), { x: x1, y: yy, size: sz, font: F.r, color: rgb(0.55, 0.55, 0.55) });
            pg.drawText(so2, { x: X0 + 453.54 - sw, y: yy, size: sz, font: F.r });
            yy -= LH;
          }
        }
      }
    }
    out.setTitle((da ? "Đáp án phiếu BTVN – " : "Phiếu BTVN – ") + (o.hs.ten || "") + " – " + (o.boTen || ""));
    out.setAuthor("Th.S Nguyễn Văn Phùng – toanthayphung.vn");
    return { pdf: await out.save(), trang: NP, so };
    function sach(s, f) { const cs = f._cs || (f._cs = new Set(f.getCharacterSet())); return Array.from(String(s).replace(/\$([^$]*)\$/g, "$1").replace(/\\[a-z]+/gi, "")).map(ch => cs.has(ch.codePointAt(0)) || ch === " " ? ch : "?").join(""); }
  }
  const api = { tao };
  if (typeof module !== "undefined") module.exports = api; else root.BTVN = api;
})(typeof window !== "undefined" ? window : globalThis);
