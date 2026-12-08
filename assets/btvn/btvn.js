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
    const VUI = await vuiNap(o, out, da);   // bản 259: lời nhắn động viên + sticker 3D + phông tròn cho phiếu học sinh (trẻ hoá)
    // ---- danh sách khối
    const B = [];   // {t:'pdf', doc:'src'|'head', pg, h, lab:{y, text, font}} | {t:'txt', ...} | {t:'muc'}
    const hp = k => { const v = M.head[k]; return v ? { t: "pdf", doc: "head", pg: v[0], h: v[1], ny: v[2], nx: v[3] || 0 } : null; };
    const push = (b, gapTruoc, giu) => { if (b) { b.gap = gapTruoc || 0; b.giu = !!giu; B.push(b); } };
    push(hp(da ? "tieude_da" : "tieude"), 0);
    push({ t: "txt", h: 18, text: `Họ và tên: ${o.hs.ten || ""}   ·   Mã số: ${o.hs.ma || ""}   ·   Ngày giao: ${o.ngay || ""}`, font: "i", size: 12.5, center: true, color: XANH }, 4);
    if (VUI) push(VUI.hop("mo"), 8);
    if (VUI && o.chon.k5 && o.chon.ten5 && o.chon.ten5.mt) push(VUI.coVu("mt", o.chon.ten5.mt + " – cố lên nha!"), 4);   // bản 261: mục tiêu năng lực của phiếu
    if (!da) { push(hp("yeucau"), 6); push(hp("mucluc"), GAP.dau, true); push({ t: "muc", h: 0 }, 2); }
    let so = 0, dang = 0; const MUC = [];
    // bản 258: tiêu đề Phần 2 theo điểm (em < 7 · 7 – dưới 8); nguồn cũ chưa có mảnh LaTeX thì vẽ chữ đậm 14 pt màu navy (cùng phông Termes)
    const TEN2 = { p2y: "PHẦN 2. LUYỆN TẬP NÂNG DẦN – MỨC 7, 8 LÊN 9", p2k: "PHẦN 2. LUYỆN ĐỀ GIỮA KỲ, CUỐI KỲ, THI THỬ – MỨC 8, 9, 10" };
    const txtPhan = ghi => { if (!ghi) return null; let sz = 14; const s0 = sach(ghi, F.b); while (sz > 10 && F.b.widthOfTextAtSize(s0, sz) > 453) sz -= 0.5; return { t: "txt", h: sz + 6, text: ghi, font: "b", size: sz, color: NAVY }; };
    const phan = (k, ghi, lv) => { const b = hp(k) || txtPhan(ghi); if (!b) return; b.muc = { lv: lv || 0, text: ghi }; push(b, GAP.dau, true); if (VUI && !lv) push(VUI.coVu(k), 3, true); if (o.chon && o.chon.l10) dang = 0; };
    const cau = id => {
      so++; const v = P[id]; if (!v) return;
      if (da) { v.forEach((c, j) => push({ t: "pdf", doc: "src", pg: c[0], h: c[1], ny: j ? null : c[2], nx: c[3] || 0, so: j ? 0 : so, lienSau: j < v.length - 1 && j === 0 }, j ? GAP.tiep : GAP.cau)); }
      else push({ t: "pdf", doc: "src", pg: v[0], h: v[1], ny: v[2], nx: v[3] || 0, so }, GAP.cau);
    };
    const tieuDang = (key, ten, lv) => { const b = hp(key); if (!b) return; dang++; b.dang = dang; b.muc = { lv: lv || 1, text: `Dạng ${dang}. ${ten}` }; push(b, GAP.dau - 4, true); };
    const K5 = o.chon.k5 ? o.chon : null;   // bản 260: BTVN 5 phiếu theo điểm (A ≤ 5 · B ≤ 7 · C < 8 · D < 10 · E = 10)
    const L10 = !K5 && !!o.chon.l10;   // bản 212: cấu trúc lớp 10 – đánh số dạng lại từ 1 ở mỗi phần, Phần 3 chia 3A / 3B
    const phan5 = (k, ghi, lv) => { const b = txtPhan(ghi); if (!b) return; if (lv) { b.font = "bi"; b.size = 13; b.h = 19; } b.muc = { lv: lv || 0, text: ghi }; push(b, lv ? GAP.dau - 4 : GAP.dau, true); if (VUI && !lv) push(VUI.coVu(k), 3, true); };
    const nhomMuc = (gs, lv) => gs.forEach(g => { if (!g.ids.length) return; const mm = String(g.m).replace(".", ","); phan5("m", g.sao ? `Thử thách vượt cấp · Mức ${mm} – ${g.ids.length} bài` : `Mức ${mm} – ${g.ids.length} bài`, lv); if (g.sao && VUI) push(VUI.coVu("sao"), 2, true); g.ids.forEach(cau); });
    if (K5) {
      phan5("p1", K5.ten5.p1); K5.p1.forEach(g => { tieuDang("d:" + g.code, M.dang[g.code] || g.code); g.ids.forEach(cau); });
      if ((K5.p2m || []).length) { phan5("p2", K5.ten5.p2); nhomMuc(K5.p2m, 1); }
      if ((K5.p3o || []).length) { phan5("on", K5.ten5.p3); nhomMuc(K5.p3o, 1); }
      else if ((K5.p3a || []).length || (K5.p3b || []).length) {
        phan5("p3", K5.ten5.p3);
        if ((K5.p3a || []).length) { phan5("s", K5.ten5.p3a, 1); nhomMuc(K5.p3a, 2); }
        if ((K5.p3b || []).length) { phan5("s", K5.ten5.p3b, 1); nhomMuc(K5.p3b, 2); }
      }
    } else {
    const g1 = !!(o.chon.gioi && M.head.p1g), g9 = !g1 && !!(o.chon.muc9 && M.head.p19); phan(g1 ? "p1g" : g9 ? "p19" : "p1", g1 ? (o.ten.p1g || o.ten.p1) : g9 ? (o.ten.p19 || o.ten.p1) : o.ten.p1); o.chon.p1.forEach(g => { tieuDang("d:" + g.code, M.dang[g.code] || g.code); g.ids.forEach(cau); });
    if (o.chon.p2.length) { const k2 = o.chon.p2k || "p2"; phan(k2, o.ten[k2] || TEN2[k2] || o.ten.p2); o.chon.p2.forEach(g => { if (g.code) tieuDang("d:" + g.code, M.dang[g.code] || g.code); else { const ch = M.chuong[g.ch - 1] || ""; tieuDang("c:" + ch, "Vận dụng – vận dụng cao: " + ch.replace(/^Chương [IVX]+\.\s*/, "")); } g.ids.forEach(cau); }); }
    if (L10 && o.chon.p3a && (o.chon.p3a.length || (o.chon.p3b || []).length)) {
      phan("p3", o.ten.p3); push(hp("p3note"), 2, true);
      [["p3a", o.chon.p3a], ["p3b", o.chon.p3b]].forEach(([k, ds]) => { if (!ds || !ds.length) return; phan(k, (o.ten[k] || k), 1); ds.forEach(g => { tieuDang("d:" + g.code, M.dang[g.code] || g.code, 2); g.ids.forEach(cau); }); });
    } else if (o.chon.p3.length) { phan("p3", o.ten.p3); push(hp("p3note"), 2, true); o.chon.p3.forEach(cau); }
    }
    if (VUI) push(VUI.hop("ket"), GAP.dau);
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
        } else if (b.t === "vui") { VUI.ve(pg, b);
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
  /* ===================== BẢN 259 – TRẺ HOÁ PHIẾU BTVN (thầy chốt 08/12/2026) =====================
     Phiếu "già dặn, nghiêm túc" quá → thêm cho phiếu của HỌC SINH (không thêm vào đáp án):
     • hộp "Lời nhắn của thầy" ngay dưới tên em: sticker 3D + lời động viên theo mức điểm bài kiểm tra (đổi mỗi tuần, gọi tên em);
     • mỗi PHẦN có 1 dòng cổ vũ kèm sticker 3D; cuối phiếu hộp "VỀ ĐÍCH" chúc mừng.
     Sticker: Microsoft Fluent Emoji 3D (MIT) · phông tròn Baloo 2 (OFL) – gói trong /assets/btvn/vui.json (o.vui). Thiếu gói thì phiếu vẫn ghép như cũ. */
  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  function b64u8(str) {
    str = String(str).replace(/[^A-Za-z0-9+/]/g, ""); const n = Math.floor(str.length * 3 / 4), u = new Uint8Array(n); let j = 0;
    for (let i = 0; i < str.length; i += 4) {
      const a = B64.indexOf(str[i]), b = B64.indexOf(str[i + 1]), c = str[i + 2] ? B64.indexOf(str[i + 2]) : -1, d = str[i + 3] ? B64.indexOf(str[i + 3]) : -1;
      if (j < n) u[j++] = (a << 2) | (b >> 4); if (c >= 0 && j < n) u[j++] = ((b & 15) << 4) | (c >> 2); if (d >= 0 && j < n) u[j++] = ((c & 3) << 6) | d;
    }
    return u;
  }
  const LOI = {   // y: dưới 7 · k: 7 – dưới 8 · t: 8 – dưới 10 · g: 10 điểm
    y: ["Điểm tuần này chưa như ý cũng không sao hết! Mỗi câu sai được sửa hôm nay là một câu đúng trong ngày thi. Làm thật chắc Phần 1 là em đã lên level rồi đó!",
      "Chậm mà chắc nha em! Thầy không cần em làm nhanh, chỉ cần em hiểu tới tận gốc từng bài. Bí chỗ nào khoanh lại, buổi bổ trợ thầy cô gỡ cùng em liền.",
      "Ai giỏi cũng từng sai rất nhiều đó em. Tuần này mình gom hết lỗi sai lại để xử gọn từng cái một – em làm được mà!",
      "Hít một hơi thật sâu, mở phiếu ra và chinh phục từng bài nhỏ thôi. Thầy tin tuần sau điểm của em sẽ khác hẳn!",
      "Đừng ngại câu khó, cứ viết ra những gì em nghĩ – sai thì sửa, sửa rồi sẽ nhớ mãi. Thầy luôn ở đây cổ vũ em!",
      "Mỗi bài em tự làm ra là một viên gạch xây nền vững chắc. Cứ đều đặn mỗi ngày một chút, điểm số sẽ tự tìm đến em."],
    k: ["Chỉ còn một chút xíu nữa là chạm mốc 8 rồi! Phiếu này giúp em xử gọn những câu hay làm em mất điểm nè.",
      "Em đang tiến bộ rất rõ đó! Làm chắc tay các bài trích đề thi thật trong phiếu, mốc 8 đang chờ em ngay phía trước.",
      "Tuần này mình tập trung vá lỗi nho nhỏ – cẩn thận từng dấu, từng phép tính là điểm em bật lên liền!",
      "Em đã có nền khá chắc rồi, giờ là lúc luyện độ chính xác. Chinh phục phiếu này xong, em sẽ tự tin hơn nhiều đó!",
      "Thêm một chút kiên trì nữa thôi em ơi! Mỗi bài trong phiếu đều là bài từng ra trong đề thật – làm được là thắng.",
      "Đừng để mất điểm vì những lỗi nhỏ nha em. Đọc kĩ đề, gạch chân dữ kiện, rồi tự tin chiến thôi!"],
    t: ["Phong độ quá đỉnh! Tuần này phiếu có vài câu \"trùm cuối\" – thử xem em hạ được mấy câu nhé!",
      "Điểm đẹp lắm em ơi! Giờ mình nhắm tới mốc 9 – 10: thêm chút tinh tế ở câu vận dụng là chạm tay vào điểm tuyệt đối.",
      "Em đang ở đường đua của các cao thủ rồi đó! Làm thật gọn, trình bày thật đẹp – thầy chờ xem lời giải xịn của em.",
      "Giữ vững phong độ nha! Những câu khó trong phiếu là để em rèn bản lĩnh trước kì thi lớn.",
      "Đầu óc nhạy bén thế này thì câu nào cũng có lối ra. Thử tìm thêm một cách giải khác cho bài em thích nhất nhé!",
      "Tuyệt vời! Mỗi tuần một nấc thang – tuần này mình thử sức với mức 9 – 10 xem sao nào!"],
    g: ["Điểm 10 tròn trĩnh – quá xuất sắc! Tuần này thầy dành cho em toàn câu \"boss\" mức 9 – 10, chiến thôi!",
      "10 điểm luôn! Em đúng là ngôi sao của lớp đó. Phiếu tuần này toàn thử thách xịn để em bay cao hơn nữa.",
      "Hoàn hảo! Giờ là lúc em luyện những câu khó nhất – càng khó càng vui, đúng không nào?",
      "Một bài làm không tì vết! Thầy rất tự hào về em. Thử phá đảo hết các câu vận dụng cao trong phiếu nhé!",
      "Điểm tuyệt đối mà vẫn chăm chỉ thế này thì không gì cản được em! Tiếp tục tỏa sáng nha.",
      "Xuất sắc! Mỗi câu khó em giải được tuần này là thêm một tấm khiên vững vàng cho kì thi lớn."]
  };
  const STK_MO = { y: ["bear", "chick", "clover", "panda"], k: ["muscle", "rocket", "sparkles", "lollipop"], t: ["fire", "cool", "star", "unicorn"], g: ["crown", "medal", "gem", "trophy"] };
  const CO_VU = {
    p1: ["chick", "Khởi động nào! Làm chắc từng bài – sai ở đâu sửa ngay ở đó nha."],
    p2: ["rocket", "Tăng tốc thôi! Bí quá thì mở lại phiếu lý thuyết rồi chiến tiếp nhé."],
    p3: ["crown", "Khu vực \"boss cuối\" – mỗi bài phá được là thêm Bcoin cho em đó!"],
    on: ["clover", "Ôn lại chương cũ – nhớ lâu, chắc gốc, đi thi không sợ quên!"],
    sao: ["star", "Câu thử thách vượt cấp – làm được là siêu đỉnh, thưởng thêm Bcoin nha!"],
    mt: ["target", ""]
  };
  async function vuiNap(o, out, da) {
    if (da || !o.vui || !o.vui.f || !o.vui.img) return null;
    try {
      const VF = { b: await out.embedFont(b64u8(o.vui.f.b), { subset: true }), m: await out.embedFont(b64u8(o.vui.f.m), { subset: true }) };
      const IM = {}; const anh = async k => IM[k] || (IM[k] = o.vui.img[k] ? await out.embedPng(b64u8(o.vui.img[k])) : null);
      const c = o.chon || {}, M = o.map || {}, hd = M.head || {};
      const band = c.k5 ? { A: "y", B: "y", C: "k", D: "t", E: "g" }[c.k5] : c.gioi && hd.p1g ? "g" : c.muc9 && hd.p19 ? "t" : c.p2k === "p2y" ? "y" : "k";
      let h = 0; const key = String((o.hs && o.hs.ma) || "") + "|" + (o.boTen || "") + "|" + (o.ngay || ""); for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
      const tu = String((o.hs && o.hs.ten) || "").trim().split(/\s+/).filter(Boolean), ten = tu.length >= 3 ? tu.slice(-2).join(" ") : (tu.pop() || "em");   // gọi cả tên đệm, vd "Minh Anh"
      const loi = LOI[band][h % LOI[band].length], stk = STK_MO[band][(h >>> 4) % 4];
      const sachV = (t, f) => { const cs = f._cs || (f._cs = new Set(f.getCharacterSet())); return Array.from(String(t)).map(ch => cs.has(ch.codePointAt(0)) || ch === " " ? ch : "").join(""); };
      const cat = (t, f, sz, w) => { const ws = sachV(t, f).split(/\s+/), L = []; let d = ""; for (const x of ws) { const thu = d ? d + " " + x : x; if (f.widthOfTextAtSize(thu, sz) > w && d) { L.push(d); d = x; } else d = thu; } if (d) L.push(d); return L; };
      const CW = 453.54, IMG = 46, PAD = 9, TX = IMG + 2 * PAD + 2, TW = CW - TX - PAD, SZ = 11.5, LH2 = 15;
      const HOP = {
        mo: { tieu: `Lời nhắn của thầy gửi ${ten}`, loi, stk, nen: [1, 0.94, 0.97], vien: [1, 0.49, 0.71], mau: [0.88, 0.27, 0.48] },
        ket: { tieu: `Về đích rồi! Giỏi quá ${ten} ơi!`, loi: "Xong cả phiếu là em đã thắng chính mình hôm qua rồi đó. Tự thưởng một tràng vỗ tay, nghỉ ngơi xíu rồi mang phiếu tới lớp khoe thầy nhé!", stk: "trophy", stk2: "party", nen: [0.91, 0.98, 0.95], vien: [0.2, 0.76, 0.56], mau: [0.07, 0.55, 0.38] }
      };
      const rr = (pg, x, yTop, w, hh, r, fill, border) => pg.drawSvgPath(`M ${r} 0 H ${w - r} Q ${w} 0 ${w} ${r} V ${hh - r} Q ${w} ${hh} ${w - r} ${hh} H ${r} Q 0 ${hh} 0 ${hh - r} V ${r} Q 0 0 ${r} 0 Z`, { x, y: yTop, color: o2(fill), borderColor: o2(border), borderWidth: 1.4 });
      const o2 = a => (o.PDFLib || root.PDFLib).rgb(a[0], a[1], a[2]);
      for (const k of [stk, "trophy", "party", "chick", "rocket", "crown", "star", "target", "clover"]) await anh(k);   // nhúng sẵn sticker cần vẽ (mỗi ảnh 1 lần)
      return {
        hop(k) { const d = HOP[k], L = cat(d.loi, VF.m, SZ, d.stk2 ? TW - 40 : TW); return { t: "vui", k: "hop", d, L, h: Math.max(IMG + 2 * PAD, 2 * PAD + 17 + L.length * LH2) }; },
        coVu(k, chu) { const v = CO_VU[String(k).replace(/^(p\d).*$/, "$1")]; return v ? { t: "vui", k: "cv", stk: v[0], text: chu || v[1], h: 19 } : null; },
        ve(pg, b) {
          const rgbm = o2;
          if (b.k === "hop") {
            const d = b.d; rr(pg, X0, b.y, CW, b.h, 10, d.nen, d.vien);
            const im = IM[d.stk]; if (im) pg.drawImage(im, { x: X0 + PAD, y: b.y - (b.h + IMG) / 2, width: IMG, height: IMG });
            const im2 = d.stk2 && IM[d.stk2]; if (im2) pg.drawImage(im2, { x: X0 + CW - 34 - PAD / 2, y: b.y - 34 - 4, width: 34, height: 34 });
            let yy = b.y - PAD - 12.5; pg.drawText(sachV(d.tieu, VF.b), { x: X0 + TX, y: yy, size: 13, font: VF.b, color: rgbm(d.mau) });
            for (const l of b.L) { yy -= LH2; pg.drawText(l, { x: X0 + TX, y: yy, size: SZ, font: VF.m, color: rgbm([0.12, 0.22, 0.39]) }); }
          } else if (b.k === "cv") {
            const im = IM[b.stk]; if (im) pg.drawImage(im, { x: X0, y: b.y - 18, width: 18, height: 18 });
            pg.drawText(sachV(b.text, VF.m), { x: X0 + 23, y: b.y - 13.5, size: 11.5, font: VF.m, color: rgbm([0.48, 0.25, 0.89]) });
          }
        },
        anh
      };
    } catch (e) { try { console.warn("Bỏ qua phần trang trí phiếu:", e && e.message); } catch (e2) { } return null; }
  }
  const api = { tao };
  if (typeof module !== "undefined") module.exports = api; else root.BTVN = api;
})(typeof window !== "undefined" ? window : globalThis);
