/* =====================================================================
   BỘ CÔNG CỤ VIẾT (bản 161) – kiểu GoodNotes trên trang Công cụ giảng dạy
   • Bút nét liền, nét đứt, bút tô sáng (highlight) – chỉnh to nhỏ, 15 màu + màu tuỳ chọn
   • Tẩy tuỳ ý (đi đến đâu xoá đến đó) · tẩy cả nét (chạm vào nét nào xoá cả nét đó) · xoá tất cả
   • Vùng chọn: khoanh 1 vùng bất kỳ (chữ + công thức + hình + nét viết) → sao chép / chia sẻ / tải ảnh
   • 📷 Ảnh hình: chụp hình đang xoay (kèm nét viết trên hình) → sao chép / chia sẻ / kéo thả sang GoodNotes
   • ＋ Trang: thêm trang viết phía dưới (nền trống / kẻ dòng / kẻ ô / chấm), tải ảnh từng trang
   • Hoàn tác / làm lại (Ctrl+Z, Ctrl+Y), 2 ngón để cuộn, chống tì tay khi dùng Apple Pencil
   • (bản 164) 📄 Mở PDF / ảnh làm nền trang để viết vẽ lên (pdf.js), ⬇ Lưu PDF cả tập kèm nét viết (pdf-lib);
     trang ở xa màn hình tự "ngủ" (giải phóng bộ nhớ canvas) để mở PDF dài trên iPad không bị treo
   ===================================================================== */
(function (W, D) {
  'use strict';
  const $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  const DPR = () => Math.min(3, Math.max(2, (W.devicePixelRatio || 1) * 1.25));      // bản 174: tối thiểu 2× → nét sắc, mịn hơn      // bản 169: nét sắc mịn – tối thiểu 1,5× điểm ảnh màn hình, tới 3× trên điện thoại
  const MAUS0 = ['#111111', '#6b7280', '#ffffff', '#d62828', '#f77f00', '#fcbf49', '#38b000', '#2a9d8f', '#1565c0', '#22a7f0', '#0b1f3a', '#7b2cbf', '#e83f6f', '#8d5524', '#d4af37'];
  let MAUS = (() => { try { const a = JSON.parse(localStorage.getItem('cc_maus') || 'null'); if (Array.isArray(a) && a.length === MAUS0.length && a.every(c => /^#[\da-f]{6}$/i.test(c))) return a; } catch (e) {} return MAUS0.slice(); })();      // bản 174: thầy cô đổi màu từng ô
  const TEN = { tay: '✋ Di chuyển', mui: '➤ Chọn', but: '🖊 Bút', dut: '📏 Đoạn thẳng', hl: '🖍 Tô sáng', laze: '🔦 Laser', tayxoa: '⌫ Tẩy tuỳ ý', taynet: '🧽 Tẩy đối tượng', tayvung: '⬚ Xoá theo vùng', chon: '⬚ Vùng chọn', hinh: '◯ Hình' };
  let O = null, S = null;
  const host = () => D.fullscreenElement || D.body;
  const toast = m => O && O.toast ? O.toast(m) : alert(m);
  const VEND = '/assets/vendor/';
  const napJS = src => new Promise((ok, no) => { const s = D.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('Không tải được ' + src)); D.head.appendChild(s); });
  const taiAnh = url => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
  const thanhBlob = (c, kieu, q) => new Promise(ok => c.toBlob(ok, kieu, q));

  /* ---------- vẽ 1 nét ---------- */
  function kieu(x, s, sc) {
    x.lineCap = x.lineJoin = 'round'; x.setLineDash([]); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    const w = s.w * sc; x.lineWidth = w; x.strokeStyle = s.c; x.fillStyle = s.c;
    if (s.t === 'dut') { if (!s.kd || s.kd === 'dut') { x.lineCap = 'butt'; x.setLineDash([Math.max(4, w * 2.6), Math.max(3, w * 2)]); } }      // bản 189: kd = dut | lien | mt1 | mt2
    else if (s.t === 'hl') { x.globalAlpha = 0.36; x.lineCap = 'butt'; }
    else if (s.t === 'tayxoa') { x.globalCompositeOperation = 'destination-out'; x.strokeStyle = x.fillStyle = '#000'; }
  }
  /* bản 218: TÔ 1 LỚP – nét bán trong suốt (tô sáng, bút dạ) vẽ đặc vào lớp tạm rồi phủ lên trang đúng 1 lần:
     trong cùng một nét (chưa nhấc bút) có đi qua lại chỗ cũ bao nhiêu lần màu vẫn đều, không đậm gấp đôi */
  let LOP1 = null;
  function lopDon(x, alpha, bb, ve) {
    const T = x.getTransform(), cv = x.canvas, pts = [[bb[0], bb[1]], [bb[2], bb[1]], [bb[0], bb[3]], [bb[2], bb[3]]].map(([u, v]) => [T.a * u + T.c * v + T.e, T.b * u + T.d * v + T.f]);
    const X0 = Math.max(0, Math.floor(Math.min(...pts.map(q => q[0])))), Y0 = Math.max(0, Math.floor(Math.min(...pts.map(q => q[1])))),
      X1 = Math.min(cv.width, Math.ceil(Math.max(...pts.map(q => q[0])))), Y1 = Math.min(cv.height, Math.ceil(Math.max(...pts.map(q => q[1]))));
    const w = X1 - X0, h = Y1 - Y0; if (w <= 0 || h <= 0) return;
    if (!LOP1) LOP1 = D.createElement('canvas'); LOP1.width = w; LOP1.height = h;
    const o = LOP1.getContext('2d'); o.setTransform(T.a, T.b, T.c, T.d, T.e - X0, T.f - Y0); ve(o);
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = alpha * (x.globalAlpha || 1); x.globalCompositeOperation = 'source-over'; x.drawImage(LOP1, 0, 0, w, h, X0, Y0, w, h); x.restore();
    if (w * h > 4e6) { LOP1.width = LOP1.height = 1; }
  }
  const bao = (P, r) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; P.forEach(q => { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }); return [x0 - r, y0 - r, x1 + r, y1 + r]; };
  /* ---------- làm mịn nét (bản 167): khử rung tay + nội suy Catmull-Rom dày đặc → không gãy, không răng cưa ---------- */
  function muot(P, buoc) {
    if (P.length < 3) return P.map(q => q.slice());
    let A = P.map(q => q.slice());
    for (let lan = 0; lan < 2; lan++) { const B = A.map(q => q.slice()); for (let i = 1; i < A.length - 1; i++) { B[i][0] = (A[i - 1][0] + 2 * A[i][0] + A[i + 1][0]) / 4; B[i][1] = (A[i - 1][1] + 2 * A[i][1] + A[i + 1][1]) / 4; } A = B; }
    const R = [];
    for (let i = 0; i < A.length - 1; i++) {
      const p0 = A[i - 1] || A[i], p1 = A[i], p2 = A[i + 1], p3 = A[i + 2] || A[i + 1], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(1, Math.ceil(L / buoc));
      for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
        const f = k => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
        const lin = k => (p1[k] == null || p2[k] == null) ? p1[k] : p1[k] + (p2[k] - p1[k]) * t;
        R.push([f(0), f(1), lin(2), lin(3)]); }
    }
    R.push(A[A.length - 1].slice()); return R;
  }
  /* ---------- các loại bút (bản 167) ---------- */
  const BUT = [['bi', 'Bút bi', 'nét đều, mảnh, sắc', 2.5], ['gel', 'Bút gel', 'nét đều, đậm, mượt', 3.5], ['muc', 'Bút mực (bút máy)', 'đậm nhạt theo lực / tốc độ', 3],
    ['tieuhoc', 'Bút nét thanh – nét đậm', 'tiểu học: kéo xuống đậm, đưa lên thanh', 4.5], ['thuphap', 'Bút thư pháp', 'ngòi dẹt nghiêng 40°', 11], ['co', 'Bút cọ (brush)', 'thon 2 đầu, nhanh thì mảnh', 7],
    ['long', 'Bút lông (bút dạ bảng)', 'nét to, tròn, đều', 7], ['chi', 'Bút chì', 'nét xám có vân giấy', 2.2], ['phan', 'Phấn', 'vân phấn – hợp bảng xanh, bảng đen', 7]];
  /* bản 174: bút cho dân vẽ chuyên nghiệp + bút hoạ tiết (cây cỏ, hoa, lá, trái tim… rải đều theo nét – trang trí đường viền) */
  BUT.push(['neon', 'Bút neon', 'phát sáng – trình chiếu nổi bật', 5], ['marker', 'Bút dạ (marker) dẹt', 'ngòi vuông, nét trong như dạ quang', 9], ['phun', 'Bình phun sơn', 'hạt sơn li ti, đậm dần khi tô', 16],
    ['nuocmau', 'Màu nước', 'loang mềm, chồng lớp', 14], ['cauvong', 'Bút cầu vồng', '7 màu chạy dọc nét', 6], ['vien', 'Bút viền đôi', 'nét rỗng 2 đường viền', 7], ['chamcham', 'Bút chấm bi', 'chuỗi chấm tròn đều', 6], ['phac', 'Bút phác thảo', '3 nét mảnh như vẽ chì phác', 2.4], ['hoa', 'Bút hoạ tiết', 'cây cỏ, hoa lá… rải đều theo nét', 22]);
  const HOA = ['🌿', '🌱', '🌸', '🌼', '🌺', '🌹', '🌷', '🍃', '🍀', '☘️', '🍂', '😊', '❤️', '💖', '⭐', '✨', '🦋', '🐝', '🍌', '🍎', '🍊', '🍓', '🍒', '🍇', '🍉', '❄️', '🎵', '🎈', '💎', '🌈', '🍄', '🐞'];
  const BUTX = {}; BUT.forEach(([k, ten, mo, w]) => { BUTX[k] = { k, ten, mo, w }; });
  const BUT_DB = {
    neon: (x, P, w, s) => { x.lineCap = x.lineJoin = 'round'; const dd = () => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); };
      x.shadowColor = s.c; x.shadowBlur = w * 2.2; x.strokeStyle = s.c; x.lineWidth = w * 1.4; x.globalAlpha = .55; dd(); x.stroke(); x.globalAlpha = 1; x.shadowBlur = w; x.lineWidth = w * .75; dd(); x.stroke(); x.shadowBlur = 0; x.strokeStyle = 'rgba(255,255,255,.92)'; x.lineWidth = Math.max(1, w * .28); dd(); x.stroke(); },
    marker: (x, P, w, s) => { x.globalAlpha = 1; x.fillStyle = s.c; let L = null; P.forEach(q => { if (L) { const d = Math.hypot(q[0] - L[0], q[1] - L[1]), n = Math.max(1, Math.ceil(d / (w * .2))); for (let i = 1; i <= n; i++) x.fillRect(L[0] + (q[0] - L[0]) * i / n - w * .18, L[1] + (q[1] - L[1]) * i / n - w / 2, w * .36, w); } L = q; }); },
    phun: (x, P, w, s) => { let sd = (s.p.length * 7919 + Math.round(s.w * 1000)) % 2147483647 || 1; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647; x.fillStyle = s.c;
      let L = null; P.forEach(q => { if (L && Math.hypot(q[0] - L[0], q[1] - L[1]) < w * .12) return; L = q; for (let i = 0; i < 26; i++) { const a = r() * 6.2832, d = Math.sqrt(r()) * w / 2; x.globalAlpha = .25 + r() * .5; x.fillRect(q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d, 1.1, 1.1); } }); },
    nuocmau: (x, P, w, s) => { x.lineCap = x.lineJoin = 'round'; x.strokeStyle = s.c; [[1.25, .1], [1, .14], [.7, .16], [.42, .2]].forEach(([k, a]) => { x.globalAlpha = a; x.lineWidth = w * k; x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0] + Math.sin(i * .7) * w * .05, q[1] + Math.cos(i * .5) * w * .05) : x.moveTo(q[0], q[1])); x.stroke(); }); },
    cauvong: (x, P, w) => { const C = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa']; x.lineCap = 'round'; x.lineWidth = w; let d = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; d += Math.hypot(b[0] - a[0], b[1] - a[1]); x.strokeStyle = C[Math.floor(d / (w * 3)) % 7]; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); } },
    vien: (x, P, w, s) => { x.lineCap = x.lineJoin = 'round'; const dd = () => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); };
      x.strokeStyle = s.c; x.lineWidth = w; dd(); x.stroke(); x.globalCompositeOperation = 'destination-out'; x.lineWidth = Math.max(1, w * .45); dd(); x.stroke(); },
    chamcham: (x, P, w, s) => { x.fillStyle = s.c; let d = 0, ke = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); while (ke <= d + L) { const t = L ? (ke - d) / L : 0; x.beginPath(); x.arc(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, w / 2, 0, 7); x.fill(); ke += w * 1.8; } d += L; } },
    phac: (x, P, w, s) => { x.lineCap = 'round'; x.strokeStyle = s.c; x.lineWidth = w * .55; [[0, 0, .85], [.9, -.6, .45], [-.7, .8, .4]].forEach(([dx, dy, a]) => { x.globalAlpha = a; x.beginPath(); P.forEach((q, i) => { const j = Math.sin(i * 1.3 + dx) * w * .35; i ? x.lineTo(q[0] + dx * w * .6 + j, q[1] + dy * w * .6 - j) : x.moveTo(q[0] + dx * w * .6, q[1] + dy * w * .6); }); x.stroke(); }); },
    hoa: (x, P, w, s) => { const e = s.e || '🌸', buoc = w * 1.15; x.font = `${Math.round(w)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      let d = 0, ke = 0; if (P.length === 1) { x.fillText(e, P[0][0], P[0][1]); return; }
      for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); while (ke <= d + L) { const t = L ? (ke - d) / L : 0, X = a[0] + (b[0] - a[0]) * t, Y = a[1] + (b[1] - a[1]) * t; x.save(); x.translate(X, Y); x.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) * (/[🌿🌱🍃🍂🍌]/u.test(e) ? 1 : 0)); x.fillText(e, 0, 0); x.restore(); ke += buoc; } d += L; } }
  };
  const VAN = {};      // vân bút chì / phấn theo màu (tạo 1 lần)
  function van(mau, loai) {
    const key = loai + mau; if (VAN[key]) return VAN[key]; const c = D.createElement('canvas'), T = 96; c.width = c.height = T; const x = c.getContext('2d'); let sd = loai === 'phan' ? 7 : 3; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    x.fillStyle = mau; if (loai === 'chi') { x.globalAlpha = .55; x.fillRect(0, 0, T, T); for (let i = 0; i < 2600; i++) { x.globalAlpha = .25 + r() * .75; x.fillRect(r() * T, r() * T, 1, 1); } }
    else { for (let i = 0; i < 5200; i++) { x.globalAlpha = .55 + r() * .45; const a = r() * T, b = r() * T, z = .6 + r() * 1.6; x.fillRect(a, b, z, z); } }
    return (VAN[key] = c);
  }
  const DEM = new WeakMap();      // bản 169: nhớ hình nét đã dựng (dựng 1 lần ở thang chuẩn, phóng to / thu nhỏ chỉ đổi tỉ lệ – không tính lại)
  function veBut(x, s, sc, norm) {
    if (BUT_DB[s.b]) { const P = s.p.length > 2 ? muot(s.p.map(q => [q[0] * sc, q[1] * sc]), Math.max(.8, s.w * sc * .2)) : s.p.map(q => [q[0] * sc, q[1] * sc]); if (s.b === 'marker') { lopDon(x, .62, bao(P, s.w * sc), o => { o.setLineDash([]); BUT_DB.marker(o, P, s.w * sc, s); }); return; }      /* bản 218: bút dạ tô 1 lớp đều màu */
      x.save(); x.setLineDash([]); x.globalCompositeOperation = 'source-over'; BUT_DB[s.b](x, P, s.w * sc, s); x.restore(); return; }
    const sc0 = norm ? 1000 : 1; let nho = DEM.get(s);
    if (!nho || nho.n !== s.p.length || nho.sc0 !== sc0 || nho.w !== s.w || nho.b !== s.b) { nho = dungBut(s, sc0, norm); Object.assign(nho, { n: s.p.length, sc0, w: s.w, b: s.b }); DEM.set(s, nho); }
    x.save(); x.globalCompositeOperation = 'source-over'; x.setLineDash([]); let fill = s.c;
    if (nho.van) { try { fill = x.createPattern(van(s.c, nho.van), 'repeat'); } catch (e) {} x.globalAlpha = nho.van === 'chi' ? .9 : .95; }
    const k = sc / sc0; x.scale(k, k); x.fillStyle = fill; x.fill(nho.path, 'nonzero'); x.restore();
  }
  function dungBut(s, sc, norm) {      // hình bao 1 nét = 1 đa giác liền (mép trái đi – mép phải về, 2 đầu bo tròn): tô 1 lần, mịn, nhanh
    const b = BUTX[s.b] ? s.b : 'bi', W0 = s.w * sc, P0 = s.p.map(q => [q[0] * sc, q[1] * sc, q[2], q[3]]), G = new Path2D(), van = (b === 'chi' || b === 'phan') ? b : null;
    if (P0.length === 1) { G.arc(P0[0][0], P0[0][1], Math.max(.4, W0 / 2), 0, 2 * Math.PI); return { path: G, van }; }
    const P = muot(P0, Math.max(0.45, Math.min(1.4, W0 * 0.2))), n = P.length;
    if (n < 2) { G.arc(P[0][0], P[0][1], Math.max(.4, W0 / 2), 0, 2 * Math.PI); return { path: G, van }; }
    const dd = [0]; for (let i = 1; i < n; i++) dd.push(dd[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const TL = dd[n - 1] || 1;
    const ap = i => (P[i][2] != null && P[i][2] > 0) ? P[i][2] : null;
    const tocDo = i => { const a = P[Math.max(0, i - 3)], c = P[Math.min(n - 1, i + 3)]; if (a[3] == null || c[3] == null || c[3] === a[3]) return null; return Math.hypot(c[0] - a[0], c[1] - a[1]) * (norm ? 800 / sc : 1) / Math.max(1, c[3] - a[3]); };
    const T = new Array(n); for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 2)], c = P[Math.min(n - 1, i + 2)], L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; T[i] = [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; }      // hướng đi tại mỗi điểm
    const L = new Array(n), Rp = new Array(n);
    if (b === 'thuphap') {      // ngòi dẹt nghiêng 40°: chia nét thành các đoạn cùng chiều quét, mỗi đoạn 1 dải liền, cùng chiều tô → không thủng khi nét vòng / quay ngược
      const g = -40 * Math.PI / 180, hx = Math.cos(g) * W0 / 2, hy = Math.sin(g) * W0 / 2, dau = i => (T[i][0] * hy - T[i][1] * hx) >= 0 ? 1 : -1;
      const dai = (a, z, sg) => { const Q = []; for (let i = a; i <= z; i++) Q.push([P[i][0] + hx, P[i][1] + hy]); for (let i = z; i >= a; i--) Q.push([P[i][0] - hx, P[i][1] - hy]); if (sg < 0) Q.reverse(); G.moveTo(Q[0][0], Q[0][1]); for (let k = 1; k < Q.length; k++) G.lineTo(Q[k][0], Q[k][1]); G.closePath(); };
      let a = 0, sg = dau(0); for (let i = 1; i < n; i++) { const d = dau(i); if (d !== sg) { dai(a, i, sg); a = i - 1 < a ? a : i - 1; sg = d; } } dai(a, n - 1, sg);
      // nét mảnh tối thiểu (khi đi song song ngòi) – dải tròn đều cùng chiều tô
      const rr = Math.max(.35, W0 * .055), A = [], B = []; for (let i = 0; i < n; i++) { const nx = -T[i][1], ny = T[i][0]; A.push([P[i][0] + nx * rr, P[i][1] + ny * rr]); B.push([P[i][0] - nx * rr, P[i][1] - ny * rr]); }
      G.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) G.lineTo(A[i][0], A[i][1]); for (let i = n - 1; i >= 0; i--) G.lineTo(B[i][0], B[i][1]); G.closePath();
      return { path: G, van };
    }
    let R = new Array(n);
    for (let i = 0; i < n; i++) {
      let k = 1; const pr = ap(i), v = tocDo(i);
      if (b === 'muc') { k = pr != null ? 0.45 + 1.1 * pr : (v != null ? Math.max(0.6, Math.min(1.2, 1.25 - v * 0.45)) : 1); }
      else if (b === 'tieuhoc') { k = 0.2 + 0.95 * Math.pow(Math.max(0, T[i][1]), 0.9); if (pr != null) k *= 0.7 + 0.6 * pr; }
      else if (b === 'co') { k = pr != null ? 0.25 + 1.0 * pr : (v != null ? Math.max(0.35, Math.min(1.15, 1.2 - v * 0.7)) : 1); const tl = Math.min(1, dd[i] / (W0 * 5 + 1), (TL - dd[i]) / (W0 * 6 + 1)); k *= 0.15 + 0.85 * Math.sqrt(Math.max(0, tl)); }
      else if (b === 'bi' || b === 'gel' || b === 'chi') { k = pr != null ? 0.85 + 0.3 * pr : 1; }
      R[i] = Math.max(0.3, W0 * k / 2);
    }
    const em = b === 'tieuhoc' ? 0.12 : 0.25; for (let i = 1; i < n; i++) R[i] = R[i - 1] + (R[i] - R[i - 1]) * em; for (let i = n - 2; i >= 0; i--) R[i] = R[i + 1] + (R[i] - R[i + 1]) * em;
    for (let i = 0; i < n; i++) { const nx = -T[i][1], ny = T[i][0]; L[i] = [P[i][0] + nx * R[i], P[i][1] + ny * R[i]]; Rp[i] = [P[i][0] - nx * R[i], P[i][1] - ny * R[i]]; }
    const a1 = Math.atan2(T[n - 1][0], -T[n - 1][1]), a0 = Math.atan2(T[0][0], -T[0][1]);
    G.moveTo(L[0][0], L[0][1]); for (let i = 1; i < n; i++) G.lineTo(L[i][0], L[i][1]);
    G.arc(P[n - 1][0], P[n - 1][1], R[n - 1], a1, a1 + Math.PI, true);      // đầu cuối bo tròn
    for (let i = n - 1; i >= 0; i--) G.lineTo(Rp[i][0], Rp[i][1]);
    G.arc(P[0][0], P[0][1], R[0], a0 + Math.PI, a0 + 2 * Math.PI, true); G.closePath();      // đầu bút bo tròn
    return { path: G, van };
  }
  /* bản 174: đầu tẩy nhiều hình – tròn, vuông, đứng (dài = 2 rộng), trái tim, mặt cười, cỏ may mắn, hoa, chim, khỉ, cá, cua, voi, ô tô, xe máy, bim bim, cà rốt */
  const DAU_TAY = [['tron', '●', 'Tròn'], ['vuong', '■', 'Vuông'], ['dung', '▬', 'Chữ nhật']];      // bản 200: bỏ đầu tẩy trang trí
  function dauTay(x, X, Y, w, hd) {
    if (hd === 'vuong') { x.fillRect(X - w / 2, Y - w / 2, w, w); return; }
    if (hd === 'dung') { x.fillRect(X - w / 2, Y - w / 4, w, w / 2); return; }
    x.font = `${Math.round(w)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(hd, X, Y);
  }
  function veNet(x, pg, s) {
    if (s.t === 'hinh') { if (W.CCHinh._pg !== pg) segLai(pg); W.CCHinh.ve(x, s, pg.norm ? pg.W : 1); return; }
    if (s.t === 'phu') { const sc = pg.norm ? pg.W : 1; x.save(); x.fillStyle = '#fff'; x.beginPath(); s.poly.forEach((q, i) => i ? x.lineTo(q[0] * sc, q[1] * sc) : x.moveTo(q[0] * sc, q[1] * sc)); x.closePath(); x.fill(); x.restore(); return; }
    if (s.t === 'vung') { const sc = pg.norm ? pg.W : 1; x.save(); x.beginPath(); s.p.forEach((q, i) => i ? x.lineTo(q[0] * sc, q[1] * sc) : x.moveTo(q[0] * sc, q[1] * sc)); x.closePath();
      if (s.soc) {      // bản 367: tô gạch sọc miền đa giác
        x.globalAlpha = 0.10; x.fillStyle = s.c || '#22D1FD'; x.fill(); x.clip(); x.globalAlpha = 0.9; x.strokeStyle = s.c || '#1565c0'; x.lineWidth = 1.4; x.setLineDash([]);
        let a = 1e9, b = 1e9, c = -1e9, d = -1e9; s.p.forEach(q => { a = Math.min(a, q[0] * sc); c = Math.max(c, q[0] * sc); b = Math.min(b, q[1] * sc); d = Math.max(d, q[1] * sc); });
        const kc = 9; x.beginPath(); for (let t = a - (d - b); t < c; t += kc) { x.moveTo(t, d); x.lineTo(t + (d - b), b); } x.stroke(); x.restore(); return; }
      x.globalAlpha = s.al || 0.28; x.fillStyle = s.c || '#22D1FD'; x.fill(); x.restore(); return; }
    if (s.t === 'tayvung') { const sc = pg.norm ? pg.W : 1; x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.beginPath(); s.poly.forEach((q, i) => i ? x.lineTo(q[0] * sc, q[1] * sc) : x.moveTo(q[0] * sc, q[1] * sc)); x.closePath(); x.fill(); x.restore(); return; }
    if (s.t === 'tayxoa' && s.hd && s.hd !== 'tron') { const sc = pg.norm ? pg.W : 1, w = s.w * sc; x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000';
      let L = null; s.p.forEach(q => { const X = q[0] * sc, Y = q[1] * sc; if (L) { const d = Math.hypot(X - L[0], Y - L[1]), n = Math.floor(d / Math.max(1, w * 0.3)); for (let i = 1; i <= n; i++) dauTay(x, L[0] + (X - L[0]) * i / (n + 1), L[1] + (Y - L[1]) * i / (n + 1), w, s.hd); } dauTay(x, X, Y, w, s.hd); L = [X, Y]; }); x.restore(); return; }
    const sc = pg.norm ? pg.W : 1; if (!s.p.length) return;
    if (s.t === 'but' && s.kd === 'dut' && s.p.length > 1) {      // bản 367: nét bút tay đổi sang nét đứt (➤ chọn nét → ┅ Nét đứt)
      const w = s.w * sc, M = muot(s.p.map(q => [q[0] * sc, q[1] * sc]), Math.max(0.6, Math.min(2, w * 0.25))); x.save(); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
      x.lineCap = 'butt'; x.lineJoin = 'round'; x.lineWidth = w; x.strokeStyle = s.c; x.setLineDash([Math.max(4, w * 2.6), Math.max(3, w * 2)]); x.beginPath(); x.moveTo(M[0][0], M[0][1]); for (let i = 1; i < M.length; i++) x.lineTo(M[i][0], M[i][1]); x.stroke(); x.restore(); return; }
    if (s.t === 'but') { veBut(x, s, sc, pg.norm); return; }
    const p = s.p.map(q => [q[0] * sc, q[1] * sc]);
    if (s.t === 'hl') { const nm = DEM.get(s); let M; if (nm && nm.sc === sc && nm.n === s.p.length && nm.L === s.p[s.p.length - 1]) M = nm.M; else { M = p.length > 1 ? muot(p, Math.max(0.6, Math.min(2, s.w * sc * 0.25))) : p; DEM.set(s, { sc, n: s.p.length, L: s.p[s.p.length - 1], M }); }      // bản 218: tô sáng 1 lớp
      lopDon(x, 0.36, bao(M, s.w * sc), o => { kieu(o, s, sc); o.globalAlpha = 1; if (M.length === 1) { o.beginPath(); o.rect(M[0][0] - s.w * sc / 2, M[0][1] - s.w * sc / 2, s.w * sc, s.w * sc); o.fill(); return; } o.beginPath(); o.moveTo(M[0][0], M[0][1]); for (let i = 1; i < M.length; i++) o.lineTo(M[i][0], M[i][1]); o.stroke(); }); return; }
    x.save(); kieu(x, s, sc);
    if (p.length === 1) { x.beginPath(); x.arc(p[0][0], p[0][1], s.w * sc / 2, 0, 7); x.fill(); x.restore(); return; }
    let M; const nm = DEM.get(s); if (s.t === 'tayxoa') M = p; else if (nm && nm.sc === sc && nm.n === s.p.length && nm.L === s.p[s.p.length - 1]) M = nm.M; else { M = muot(p, Math.max(0.6, Math.min(2, s.w * sc * 0.25))); DEM.set(s, { sc, n: s.p.length, L: s.p[s.p.length - 1], M }); }
    x.beginPath(); x.moveTo(M[0][0], M[0][1]); for (let i = 1; i < M.length; i++) x.lineTo(M[i][0], M[i][1]);
    x.stroke();
    if (s.t === 'dut' && (s.kd === 'mt1' || s.kd === 'mt2') && p.length > 1) { const a = p[0], b = p[p.length - 1], w = s.w * sc, L = Math.max(10, w * 4.2);      // bản 189: mũi tên 1 / 2 chiều
      const dau = (u, v) => { const t = Math.atan2(u[1] - v[1], u[0] - v[0]); x.setLineDash([]); x.beginPath(); x.moveTo(u[0], u[1]); x.lineTo(u[0] - L * Math.cos(t - 0.42), u[1] - L * Math.sin(t - 0.42)); x.lineTo(u[0] - L * Math.cos(t + 0.42), u[1] - L * Math.sin(t + 0.42)); x.closePath(); x.fill(); };
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 2) { dau(b, a); if (s.kd === 'mt2') dau(a, b); } }
    x.restore();
  }
  /* ---------- trang ---------- */
  function fit(pg) {
    const r = { width: pg.el.offsetWidth, height: pg.el.offsetHeight };
    if (pg.ngu) { pg.W = r.width; pg.H = r.height; return; }        // trang đang ngủ: chỉ cập nhật kích thước, không cấp bộ nhớ canvas
    let d = DPR() * (pg.p0 && O.zoomMain ? Math.min(2, Math.max(1, O.zoomMain.get())) : 1); pg.W = r.width; pg.H = r.height;
    d = Math.min(d, Math.sqrt(15e6 / Math.max(1, r.width * r.height)));      // giữ trong giới hạn canvas của Safari iPad
    [pg.base, pg.live, pg.bg].filter(Boolean).forEach(c => { c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); c.style.width = r.width + 'px'; c.style.height = r.height + 'px'; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); });
    if (pg.bg) veNen(pg); veLai(pg);
  }
  /* bản 200: các đoạn thẳng nhỏ trên trang (đơn vị trang) – để tên điểm tự tránh nét và để tìm giao điểm 2 đường */
  function doanTrang(pg) { const out = []; let pl = 0;
    pg.strokes.forEach(s => { let L = null;
      if (s.t === 'hinh') { const d = W.CCHinh.HINH[s.k] || {}; if (s.k === 'k3d' || d.obj || d.diem) return; W.CCHinh.vien(s).forEach(P => { pl++; for (let j = 1; j < P.length; j++) out.push({ a: P[j - 1], b: P[j], o: s, pl, j, n: P.length }); }); return; }
      if ((s.t === 'but' && s.b !== 'hoa') || s.t === 'dut') L = s.p; if (!L || L.length < 2) return; pl++;
      for (let j = 1; j < L.length; j++) out.push({ a: L[j - 1], b: L[j], o: s, pl, j, n: L.length }); });
    return out; }
  function segLai(pg) { W.CCHinh._pg = pg; W.CCHinh.segTrang = pg.strokes.some(s => s.t === 'hinh' && (s.nhan || s.k === 'diem')) ? doanTrang(pg) : []; }
  function veLai(pg) { if (pg.ngu) return; segLai(pg); const x = pg.base.getContext('2d'); x.clearRect(0, 0, pg.W, pg.H); pg.strokes.forEach(s => veNet(x, pg, s)); veDiemTrang(pg, x); }
  function veNen(pg) { if (!pg.ngu) veNenX(pg.bg.getContext('2d'), pg, pg.W, pg.H); }
  /* ---------- 20 mẫu nền trang (bản 166): giấy, bảng xanh / đen / xanh dương như thật, bảng trắng + màu nền tuỳ chọn ---------- */
  const NEN = [
    ['Giấy', [['trong', 'Giấy trắng trơn', '#ffffff'], ['dong', 'Giấy kẻ dòng', '#ffffff', 'dong'], ['o', 'Giấy kẻ ô', '#ffffff', 'o'], ['cham', 'Giấy chấm', '#ffffff', 'cham'],
      ['mm', 'Giấy kẻ li (milimet)', '#ffffff', 'mm'], ['oxy', 'Hệ trục Oxy', '#ffffff', 'oxy'], ['kem', 'Giấy kem kẻ dòng', '#fbf5e6', 'dong'], ['note', 'Giấy note vàng', '#fff6bf', 'dong']]],
    ['Ô li (tiểu học)', [['oly', 'Vở ô li trắng (li 2 mm)', '#ffffff', 'oly'], ['olyto', 'Giấy trắng ô li cỡ lớn', '#ffffff', 'olyL'], ['olykem', 'Giấy kem ô li cỡ lớn', '#fbf5e6', 'olyL'],
      ['olyc', 'Ô li chấm (vở ô li – li 2 mm)', '#ffffff', 'olyc'], ['olycto', 'Ô li chấm cỡ lớn (li 4 mm)', '#ffffff', 'olycL'], ['olyckem', 'Ô li chấm cỡ lớn – giấy kem', '#fbf5e6', 'olycL'],
      ['xolyc', 'Bảng xanh ô li chấm', '#23503d', 'olycL', 'go'], ['dolyc', 'Bảng đen ô li chấm', '#1f2224', 'olycL', 'go'], ['nolyc', 'Bảng xanh dương ô li chấm', '#16385f', 'olycL', 'go'], ['bolyc', 'Bảng trắng ô li chấm', '#f6f7f9', 'olycL', 'nhom'],
      ['xoly', 'Bảng xanh ô li', '#23503d', 'olyL', 'go'], ['doly', 'Bảng đen ô li', '#1f2224', 'olyL', 'go'], ['noly', 'Bảng xanh dương ô li', '#16385f', 'olyL', 'go'], ['boly', 'Bảng trắng ô li', '#f6f7f9', 'olyL', 'nhom']]],
    ['Bảng xanh (phấn)', [['xtron', 'Bảng xanh trơn', '#23503d', '', 'go'], ['xo', 'Bảng xanh kẻ ô vuông', '#23503d', 'o5', 'go'], ['xdong', 'Bảng xanh dòng kẻ', '#23503d', 'dongb', 'go'], ['xoxy', 'Bảng xanh hệ trục Oxy', '#23503d', 'oxy', 'go']]],
    ['Bảng đen (phấn)', [['dtron', 'Bảng đen trơn', '#1f2224', '', 'go'], ['do', 'Bảng đen kẻ ô', '#1f2224', 'o5', 'go'], ['ddong', 'Bảng đen dòng kẻ', '#1f2224', 'dongb', 'go']]],
    ['Bảng xanh dương', [['ntron', 'Bảng xanh dương trơn', '#16385f', '', 'go'], ['no', 'Bảng xanh dương kẻ ô', '#16385f', 'o5', 'go']]],
    ['Bảng trắng (bút lông)', [['btrang', 'Bảng trắng trơn', '#f6f7f9', '', 'nhom'], ['bo', 'Bảng trắng kẻ ô', '#f6f7f9', 'o5', 'nhom']]]];
  const NENX = {}; NEN.forEach(([, ds]) => ds.forEach(([id, ten, mau, ke, khung]) => { NENX[id] = { id, ten, mau, ke: ke || '', khung: khung || '' }; }));
  const toi = c => { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(c || ''); if (!m) return false; const [r, g, b] = m.slice(1).map(h => parseInt(h, 16)); return 0.299 * r + 0.587 * g + 0.114 * b < 128; };
  const nenToi = pg => !pg.img && toi(pg.mauNen || (NENX[pg.nen] || NENX.trong).mau);
  let BUI = null;      // bụi phấn: tạo 1 lần, cố định (không đổi khi vẽ lại)
  function buiPhan() {
    if (BUI) return BUI; const T = 768, c = D.createElement('canvas'); c.width = c.height = T; const x = c.getContext('2d'); let sd = 20261130; const r = () => (sd = (sd * 1103515245 + 12345) % 2147483648) / 2147483648;
    const quanh = f => { for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) { x.save(); x.translate(dx, dy); f(); x.restore(); } };      // vẽ lặp quanh mép: ghép ô không thấy đường nối
    for (let i = 0; i < 18; i++) { const X = r() * T, Y = r() * T, R = 60 + r() * 160, a = 0.02 + r() * 0.03, sx = 1.6 + r() * 1.6;      // vệt lau bảng: mảng mờ trải ngang
      quanh(() => { x.translate(X, Y); x.scale(sx, 1); const g = x.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(-R, -R, 2 * R, 2 * R); }); }
    for (let i = 0; i < 5200; i++) { x.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.06})`; x.fillRect(r() * T, r() * T, 0.8 + r() * 1.3, 0.8 + r() * 1.3); }      // hạt bụi phấn
    return (BUI = c);
  }
  function veNenX(x, pg, w, h) {
    const k = w / 800; x.save(); x.setLineDash([]); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    if (pg.bia && W.CCBia) { try { W.CCBia.ve(x, w, h, pg.bia); } catch (e) { console.warn(e); } x.restore(); return; }      // trang bìa tài liệu (bản 169)
    if (pg.img) { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); try { x.drawImage(pg.img, 0, 0, w, h); } catch (e) {} x.restore(); return; }      // trang PDF / ảnh: vẽ trang gốc làm nền
    const N = NENX[pg.nen] || NENX.trong, mau = pg.mauNen || N.mau, dk = toi(mau), ke = N.ke;
    x.fillStyle = mau; x.fillRect(0, 0, w, h);
    if (N.khung === 'go') { try { const p = x.createPattern(buiPhan(), 'repeat'); if (p.setTransform && W.DOMMatrix) p.setTransform(new DOMMatrix().scale(k)); x.fillStyle = p; x.fillRect(0, 0, w, h); } catch (e) {} }
    const net = dk ? 'rgba(255,255,255,.2)' : 'rgba(30,60,110,.16)', dam = dk ? 'rgba(255,255,255,.34)' : 'rgba(30,60,110,.3)';
    const ngang = (y, c, lw) => { x.strokeStyle = c; x.lineWidth = lw || 1; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); };
    const doc = (X, c, lw) => { x.strokeStyle = c; x.lineWidth = lw || 1; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); };
    const MM = k * 800 / 210;      // 1 mm thật: bề rộng trang = khổ A4 210 mm (lưu PDF ra đúng A4)
    if (ke === 'dong') { for (let y = 18 * MM; y < h; y += 7 * MM) ngang(y, net); doc(18 * MM, dk ? 'rgba(255,170,170,.35)' : 'rgba(214,40,40,.25)'); }      // dòng kẻ cách nhau đúng 7 mm
    else if (ke === 'dongb') { for (let y = 7 * MM + 15 * k; y < h; y += 7 * MM) ngang(y, net, 1.1); }
    else if (ke === 'o') { for (let y = 0; y < h; y += 24 * k) ngang(y, net); for (let X = 0; X < w; X += 24 * k) doc(X, net); }
    else if (ke === 'o5') { const st = 60 * k; for (let y = st; y < h; y += st) ngang(y, net, 1.2); for (let X = st; X < w; X += st) doc(X, net, 1.2); }
    else if (ke === 'cham') { x.fillStyle = dk ? 'rgba(255,255,255,.4)' : 'rgba(30,60,110,.28)'; for (let y = 24 * k; y < h; y += 24 * k) for (let X = 24 * k; X < w; X += 24 * k) { x.beginPath(); x.arc(X, y, 1.1 * Math.max(1, k), 0, 7); x.fill(); } }
    else if (ke === 'oly' || ke === 'olyL') {      // ô li tiểu học: 1 ô = 4 li; vở chuẩn li 2 mm (ô 8 mm), cỡ lớn li 4 mm (ô 16 mm) để viết mẫu trên bảng
      const ly = (ke === 'oly' ? 2 : 4) * MM, o = 4 * ly, tim = dk ? 'rgba(255,255,255,' : 'rgba(120,80,175,', a1 = dk ? '.14)' : '.16)', a2 = dk ? '.36)' : '.45)';
      let i = 0; for (let y = o; y < h; y += ly, i++) ngang(y, tim + (i % 4 === 0 ? a2 : a1), i % 4 === 0 ? 1.1 : 0.8);
      const le = N.khung ? 0 : 2 * o + o / 2; for (let X = (N.khung ? o : 3 * o); X < w; X += o) doc(X, tim + (dk ? '.3)' : '.38)'));
      if (le) doc(le, 'rgba(214,40,40,.45)', 1.3); }
    else if (ke === 'olyc' || ke === 'olycL') {      // ô li chấm: ô lớn kẻ liền, chia 4 × 4 li bằng nét chấm (như vở ô li in sẵn)
      const ly = (ke === 'olyc' ? 2 : 4) * MM, o = 4 * ly, chamMau = dk ? 'rgba(255,255,255,.42)' : 'rgba(45,52,140,.62)', lien = dk ? 'rgba(255,255,255,.5)' : 'rgba(45,52,140,.8)';
      x.save(); x.setLineDash([Math.max(0.9, 0.22 * MM), Math.max(1.3, 0.42 * MM)]); x.lineCap = 'butt';
      let i = 0; for (let y = 0; y < h; y += ly, i++) if (i % 4) ngang(y, chamMau, 0.8); i = 0; for (let X = 0; X < w; X += ly, i++) if (i % 4) doc(X, chamMau, 0.8);
      x.setLineDash([]); for (let y = 0; y < h; y += o) ngang(y, lien, 1); for (let X = 0; X < w; X += o) doc(X, lien, 1); x.restore(); }
    else if (ke === 'mm') {      // giấy kẻ li: 1 mm mảnh, 5 mm vừa, 10 mm đậm
      const mm = MM, c = 'rgba(226,110,40,'; for (let i = 0, y = 0; y < h; y += mm, i++) ngang(y, c + (i % 10 === 0 ? '.55)' : i % 5 === 0 ? '.32)' : '.13)'), i % 10 === 0 ? 1.1 : 0.7);
      for (let i = 0, X = 0; X < w; X += mm, i++) doc(X, c + (i % 10 === 0 ? '.55)' : i % 5 === 0 ? '.32)' : '.13)'), i % 10 === 0 ? 1.1 : 0.7); }
    else if (ke === 'oxy') {      // lưới + hệ trục Oxy giữa trang
      const st = 40 * k, ox = Math.round(w / 2 / st) * st, oy = Math.round(h / 2 / st) * st; for (let y = oy % st; y < h; y += st) ngang(y, net); for (let X = ox % st; X < w; X += st) doc(X, net);
      const tr = dk ? 'rgba(255,255,255,.85)' : 'rgba(11,31,58,.8)'; x.strokeStyle = x.fillStyle = tr; x.lineWidth = 1.6 * Math.max(1, k * .9);
      x.beginPath(); x.moveTo(8 * k, oy); x.lineTo(w - 10 * k, oy); x.moveTo(ox, h - 8 * k); x.lineTo(ox, 10 * k); x.stroke();
      const mui = (a, b, dx, dy) => { x.beginPath(); x.moveTo(a, b); x.lineTo(a - dx * 12 * k + dy * 5 * k, b - dy * 12 * k + dx * 5 * k); x.lineTo(a - dx * 12 * k - dy * 5 * k, b - dy * 12 * k - dx * 5 * k); x.closePath(); x.fill(); };
      mui(w - 6 * k, oy, 1, 0); mui(ox, 6 * k, 0, -1);
      x.font = `italic ${Math.round(17 * k)}px "Times New Roman",serif`; x.textBaseline = 'top'; x.fillText('O', ox - 16 * k, oy + 4 * k); x.fillText('x', w - 18 * k, oy + 6 * k); x.fillText('y', ox + 8 * k, 4 * k);
      x.font = `${Math.round(11 * k)}px "Times New Roman",serif`; x.textAlign = 'center'; for (let X = ox + st, n = 1; X < w - 20 * k; X += st, n++) { x.fillRect(X - .5, oy - 3 * k, 1, 6 * k); if (n % 2 === 0) x.fillText(n, X, oy + 6 * k); }
      for (let X = ox - st, n = -1; X > 10 * k; X -= st, n--) { x.fillRect(X - .5, oy - 3 * k, 1, 6 * k); if (n % 2 === 0) x.fillText(n, X, oy + 6 * k); }
      x.textAlign = 'right'; x.textBaseline = 'middle'; for (let y = oy - st, n = 1; y > 20 * k; y -= st, n++) { x.fillRect(ox - 3 * k, y - .5, 6 * k, 1); if (n % 2 === 0) x.fillText(n, ox - 6 * k, y); }
      for (let y = oy + st, n = -1; y < h - 10 * k; y += st, n--) { x.fillRect(ox - 3 * k, y - .5, 6 * k, 1); if (n % 2 === 0) x.fillText(n, ox - 6 * k, y); } }
    if (N.khung === 'go') {      // khung gỗ
      const b = 15 * k, g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#9a6332'); g.addColorStop(.5, '#7a4a22'); g.addColorStop(1, '#5e3817');
      x.fillStyle = g; x.fillRect(0, 0, w, b); x.fillRect(0, h - b, w, b); x.fillRect(0, 0, b, h); x.fillRect(w - b, 0, b, h);
      x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 1.5; x.strokeRect(b, b, w - 2 * b, h - 2 * b); x.strokeStyle = 'rgba(255,220,170,.25)'; x.strokeRect(1, 1, w - 2, h - 2);
    } else if (N.khung === 'nhom') {      // viền nhôm bảng trắng
      const b = 10 * k, g = x.createLinearGradient(0, 0, 0, b); g.addColorStop(0, '#e9ecef'); g.addColorStop(.5, '#b9c0c8'); g.addColorStop(1, '#8e969f');
      x.fillStyle = g; x.fillRect(0, 0, w, b); x.fillRect(0, h - b, w, b); x.fillRect(0, 0, b, h); x.fillRect(w - b, 0, b, h); x.strokeStyle = 'rgba(60,70,80,.35)'; x.lineWidth = 1; x.strokeRect(b, b, w - 2 * b, h - 2 * b);
    }
    x.restore();
  }
  /* nền tối thì đổi bút tối sang phấn trắng (và ngược lại) để nét luôn nhìn rõ */
  function hopMauBut(pg) { const dk = nenToi(pg); if (dk && toi(S.mau)) { S.mau = '#ffffff'; veThanh(); toast('Nền bảng tối – em đổi bút sang phấn trắng cho thầy cô.'); } else if (!dk && /^#fff(fff)?$/i.test(S.mau)) { S.mau = '#111111'; veThanh(); } }
  function datNen(pg, id, mau) { pg.nen = id; pg.mauNen = mau || null; S.nenMoi = id; S.mauNenMoi = pg.mauNen; luuCD(); doi(); veNen(pg); const sl = $('select', pg.box); if (sl) sl.value = id; const ip = $('.cc-mn input', pg.box); if (ip) ip.value = pg.mauNen || NENX[id].mau; hopMauBut(pg); }
  /* ---------- trang ở xa màn hình thì "ngủ" (bản 164) ---------- */
  function ngu(pg, v) {
    if (pg.p0 || !!pg.ngu === v) return;
    if (v) { if (pg === S.pg || (S.sel && S.sel.pg === pg)) return; pg.ngu = true; [pg.base, pg.live, pg.bg].forEach(c => { c.width = c.height = 1; }); }
    else { pg.ngu = false; fit(pg); }
  }
  /* ---------- lịch sử ---------- */
  const doi = () => { if (O && O.doi && S && !S.dangNap) O.doi(); if (S && !S.dangNap) W.dispatchEvent(new Event('cc-doi')); };      // bản 182: báo cho màn chiếu máy tính      // bản 169: có thay đổi → tự lưu vào máy
  const ghiLS = pgs => { S.undo.push(pgs.map(pg => ({ pg, prev: pg.strokes.slice() }))); if (S.undo.length > 80) S.undo.shift(); S.redo = []; capNhatNut(); doi(); };
  function hoan(tu, sang) { boHinh(); const e = tu.pop(); if (!e) return; sang.push(e.map(({ pg }) => ({ pg, prev: pg.strokes.slice() }))); e.forEach(({ pg, prev }) => { pg.strokes = prev; veLai(pg); }); capNhatNut(); doi(); }
  const capNhatNut = () => { if (!S.tb) return; $('[data-k=undo]', S.tb).disabled = !S.undo.length; $('[data-k=redo]', S.tb).disabled = !S.redo.length; };

  /* ---------- con trỏ / ngón / bút ---------- */
  function ganSuKien(pg) {
    const c = pg.live, pt = e => { const r = (S.id !== null && S.pg === pg && pg._r) || c.getBoundingClientRect(), sc = pg.norm ? pg.W : 1, f = r.width / (pg.W || r.width); return [(e.clientX - r.left) / f / sc, (e.clientY - r.top) / f / sc]; };
    c.addEventListener('pointerdown', e => {
      if (!S.on || S.tool === 'tay') return; if (e.button === 2) return; e.preventDefault(); dongMenuPhai();
      if (e.pointerType === 'pen') S.coBut = true; else if (e.pointerType === 'touch' && S.coBut) return;        // chống tì tay
      if (S.id !== null && S.id !== e.pointerId) return;
      { const i = hangFit.indexOf(pg); if (i >= 0) { hangFit.splice(i, 1); fit(pg); } }      // bản 175: trang chưa kịp dựng lại thì dựng ngay trước khi viết
      S.id = e.pointerId; try { c.setPointerCapture(e.pointerId); } catch (er) {} pg._r = c.getBoundingClientRect();      // bản 169: đo vị trí 1 lần cho cả nét (không đo lại mỗi điểm → mượt hơn)
      const q = pt(e); S.pg = pg;
      clearTimeout(S.giaoH); S.giaoH = 0; if (['but', 'dut', 'hinh'].includes(S.tool)) { const q0 = q.slice(0, 2), id = e.pointerId, kieu = e.pointerType; S.giaoM = [e.clientX, e.clientY]; S.giaoH = setTimeout(() => { S.giaoH = 0; if (S.id === id && S.pg === pg) datDiemGiao(pg, q0, kieu); }, 550); }      // bản 200
      if (S.vung && S.vung.pg === pg && trongVung(S.vung, q)) { batDauKeoVung(pg, q, e); return; }      // bản 177: chạm VÀO vùng đã chọn → kéo cả khối (trước đây vùng bị xoá trước khi kiểm tra)
      boVung();
      if (S.tool === 'mui') { muiXuong(pg, q, e); return; }      // bản 233: con trỏ chọn
      if (S.tool === 'hinh') { hinhXuong(pg, q, e); return; }
      if (S.tool === 'taynet') { S.truoc = pg.strokes.slice(); xoaNetTai(pg, q); return; }
      if (S.tool === 'chon' || S.tool === 'tayvung') { S.cur = { chon: 1, xoa: S.tool === 'tayvung', a: q, b: q, poly: S.tool === 'tayvung' || S.chonK === 'tudo' ? [q] : null }; return; }
      if (S.tool === 'laze') { S.lazeTat = (S.lazeTat || 0) + 1; const L = S.lz || (S.lz = { ds: [], hen: null }); clearTimeout(L.hen); L.ds.forEach(d => { if (d.pg !== pg) { clearLive(d.pg); } }); L.ds = L.ds.filter(d => d.pg === pg);
        const st = { pg, p: [q] }; L.ds.push(st); S.cur = { laze: 1, p: st.p }; veSong(pg); return; }
      const sc = pg.norm ? pg.W : 1; S.t0 = e.timeStamp; if (S.tool === 'but') { q.push(e.pointerType === 'pen' && e.pressure > 0 ? +e.pressure.toFixed(3) : null, 0); }
      if (S.sel && S.sel.pg === pg) boHinh();      // bản 174: đặt bút lên hình là viết luôn, không hiện khung chọn
      if (S.tool === 'dut') { S.uv = ungVien(pg, null); const C = timConTai(pg, q, 14 / (sc * (tiLeMH(pg).f || 1))); const h = hutDT(pg, q); if (h) { q[0] = h.q[0]; q[1] = h.q[1]; } S.con0 = C ? { C, q0: q.slice(), xd: 0 } : null; }      // bản 189
      S.cur = { t: S.tool, c: S.tool === 'tayxoa' ? '#000' : S.mau, w: coHT() / sc, p: [q] }; if (S.tool === 'dut') S.cur.kd = S.dtK || 'dut'; if (S.tool === 'but') { S.cur.b = S.butK; if (S.butK === 'hoa') S.cur.e = S.hoaE || '🌸'; } if (S.tool === 'tayxoa' && S.dauTay && S.dauTay !== 'tron') S.cur.hd = S.dauTay;
      if ((e.ctrlKey || e.metaKey) && e.pointerType === 'mouse' && ['but', 'hl', 'dut'].includes(S.tool)) S.cur.ngang = 1;      // bản 367: giữ Ctrl + kéo chuột → nét thẳng nằm ngang
      pg._lb = null; S.giuQ = null; giuBut(pg, e);
      if (S.tool !== 'tayxoa' && S.dc && S.dc.list.length) { const cg = canhGan(e.clientX, e.clientY); if (cg) { S.cur.canh = cg; S.cur.dau = chieuCanh(cg, e.clientX, e.clientY); const q2 = pt({ clientX: S.cur.dau[0], clientY: S.cur.dau[1] }); q[0] = q2[0]; q[1] = q2[1]; } }
      if (S.tool === 'tayxoa') S.truoc = pg.strokes.slice();
      veSong(pg);
    });
    c.addEventListener('pointermove', e => {
      if (S.id !== e.pointerId || S.pg !== pg) return; e.preventDefault();
      if (S.giaoH && Math.hypot(e.clientX - S.giaoM[0], e.clientY - S.giaoM[1]) > 7) { clearTimeout(S.giaoH); S.giaoH = 0; }
      if (S.keoVung) { keoVung(pg, pt(e), e); return; }
      if (S.mui) { muiKeo(pg, pt(e), e); return; }
      const ds = e.getCoalescedEvents ? e.getCoalescedEvents() : [], evs = ds.length ? ds : [e];
      if (S.tool === 'hinh') { hinhKeo(pg, pt(e), e); return; }
      if (S.tool === 'taynet') { evs.forEach(k => xoaNetTai(pg, pt(k))); return; }
      if (S.keoCon) { truotCon(pg, S.keoCon.C, pt(e)); S.keoCon.doi = true; if (!pg._raf) pg._raf = requestAnimationFrame(() => { pg._raf = 0; veLai(pg); }); return; }
      if (!S.cur) return;
      if (S.keoVung) { keoVung(pg, pt(e), e); return; }
      if (S.cur.chon) { if (S.cur.poly) { evs.forEach(k => S.cur.poly.push(pt(k))); const P = S.cur.poly; S.cur.a = [Math.min(...P.map(q => q[0])), Math.min(...P.map(q => q[1]))]; S.cur.b = [Math.max(...P.map(q => q[0])), Math.max(...P.map(q => q[1]))]; } else S.cur.b = pt(e); veSong(pg); return; }
      if (S.cur.laze) { evs.forEach(k => S.cur.p.push(pt(k))); veSongKhung(pg); return; }
      const sc = pg.norm ? pg.W : 1;
      evs.forEach(k => { let kk = k; if (S.cur.canh) { const c2 = chieuCanh(S.cur.canh, k.clientX, k.clientY); kk = { clientX: c2[0], clientY: c2[1], pointerType: k.pointerType, pressure: k.pressure, timeStamp: k.timeStamp }; if (S.dc) S.dc.doDai = { a: S.cur.dau, b: c2 }; }
        k = kk; const q = pt(k), L = S.cur.p[S.cur.p.length - 1]; if (Math.abs(q[0] - L[0]) * sc + Math.abs(q[1] - L[1]) * sc > 0.5) { if (S.cur.t === 'but') q.push(k.pointerType === 'pen' && k.pressure > 0 ? +k.pressure.toFixed(3) : null, Math.round(k.timeStamp - S.t0)); S.cur.p.push(q); } });
      if (S.cur.ngang || S.cur.thang) {      // bản 367: Ctrl + chuột → nằm ngang · tô sáng giữ 0,5 s → thẳng (gần ngang thì tự nằm ngang)
        const P0 = S.cur.p[0], Z = S.cur.p[S.cur.p.length - 1]; let y = Z[1];
        if (S.cur.ngang || (Math.abs(Z[1] - P0[1]) < Math.abs(Z[0] - P0[0]) * 0.07)) y = P0[1];
        S.cur.p = [P0, [Z[0], y].concat(Z.slice(2))]; }
      if (S.cur.t === 'dut' && S.cur.p.length > 2) S.cur.p = [S.cur.p[0], S.cur.p[S.cur.p.length - 1]];      // bản 174: nét đứt luôn là đoạn thẳng
      if (S.cur.t === 'dut' && S.cur.p.length === 2) {      // bản 189: kéo dọc theo cạnh từ một điểm nằm trên cạnh → điểm đó TRƯỢT trên cạnh; kéo ra ngoài → vẽ đoạn mới
        const C0 = S.con0, sc2 = sc * (tiLeMH(pg).f || 1), Lq = S.cur.p[1];
        if (C0 && !C0.xd && Math.hypot(Lq[0] - C0.q0[0], Lq[1] - C0.q0[1]) * sc2 > 9) { C0.xd = 1; const hg = huongCon(pg, C0.C), mx = Lq[0] - C0.q0[0], my = Lq[1] - C0.q0[1], Lm = Math.hypot(mx, my) || 1;
          if (hg && Math.abs((mx * hg[0] + my * hg[1]) / Lm) > 0.86) { S.cur = null; clearLive(pg); S.keoCon = { C: C0.C, truoc: pg.strokes.slice(), doi: false }; truotCon(pg, C0.C, Lq); S.keoCon.doi = true; veLai(pg); return; } }
        const h = hutDT(pg, Lq); S.cur.hut = h ? h.q : null; if (h) { Lq[0] = h.q[0]; Lq[1] = h.q[1]; } }
      if (S.cur.nd) S.cur.p = S.cur.nd; else giuBut(pg, e);
      if (S.cur.canh) veDC();
      if (S.cur.t === 'tayxoa') { const x = pg.base.getContext('2d'), p = S.cur.p, n = p.length; if (n > 1) veNet(x, pg, { t: 'tayxoa', w: S.cur.w, p: p.slice(Math.max(0, n - 3)) }); veSong(pg, 1); }
      else veSongKhung(pg);
    }, { passive: false });
    const het = e => {
      if (S.id !== e.pointerId || S.pg !== pg) return; S.id = null; pg._r = null; if (pg._raf) { cancelAnimationFrame(pg._raf); pg._raf = 0; }
      clearTimeout(S.giuH); clearTimeout(S.giaoH); S.giaoH = 0; if (S.keoVung) { thaVung(pg); return; }
      if (S.mui) { muiLen(pg); return; } clearTimeout(S.muiH); S.muiH = 0;
      if (S.tool === 'hinh') { hinhLen(pg); return; }
      if (S.tool === 'taynet') { if (S.truoc && (S.truoc.length !== pg.strokes.length || S.truoc.some((z, i) => z !== pg.strokes[i]))) { const now = pg.strokes; pg.strokes = S.truoc; ghiLS([pg]); pg.strokes = now; } S.truoc = null; return; }
      if (S.keoCon) { const K = S.keoCon; S.keoCon = null; S.uv = null; if (K.doi) { const now = pg.strokes; pg.strokes = K.truoc; ghiLS([pg]); pg.strokes = now; } veLai(pg); return; }
      const cur = S.cur; S.cur = null; S.uv = null; S.con0 = null; if (!cur) return; delete cur.hut;
      if (cur.chon) { if (cur.xoa) hoiXoaVung(pg, cur); else moChon(pg, cur); return; }
      if (cur.laze) { tatLaze(pg); return; }
      if (S.dc && S.dc.doDai) { S.dc.doDai = null; veDC(); }
      clearLive(pg);
      if (cur.t === 'tayxoa') { const now = pg.strokes; pg.strokes = S.truoc; ghiLS([pg]); pg.strokes = now.filter(v => v.t !== 'vung' || !cur.p.some(q => trongDG(v.p, q))).concat([cur]); veLai(pg); S.truoc = null; return; }
      if (cur.nd || cur.t === 'dut' || (cur.t === 'but' && cur.p.length === 1)) batDinh(pg, cur);
      ghiLS([pg]); pg.strokes.push(cur);
      if (tuTo(pg, cur) || chamTen(pg, cur) || cur.t === 'dut') veLai(pg); else veNet(pg.base.getContext('2d'), pg, cur);
    };
    c.addEventListener('pointerup', het); c.addEventListener('pointercancel', het); c.addEventListener('lostpointercapture', het);
    // bản 233: chuột phải vào điểm / đoạn thẳng → menu tuỳ chọn; con trỏ ➤ tự đổi đen / trắng theo nền
    c.addEventListener('contextmenu', e => { if (!S.on) return; e.preventDefault(); const r = c.getBoundingClientRect(), sc = pg.norm ? pg.W : 1, f = r.width / (pg.W || r.width); moMenuPhai(pg, [(e.clientX - r.left) / f / sc, (e.clientY - r.top) / f / sc], e.clientX, e.clientY); });
    c.addEventListener('pointermove', e => { if (S.tool !== 'mui' || S.id !== null) return; const t = performance.now(); if (t - (pg._ct || 0) > 120) { pg._ct = t; muiConTro(pg, e.clientX, e.clientY); } });
    // Safari iOS: chặn cuộn khi viết; 2 ngón để cuộn trang
    let g2 = null;
    const hai = e => { const [a, b] = e.touches; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; };
    c.addEventListener('touchstart', e => { if (!S.on || S.tool === 'tay') return; e.preventDefault(); if (e.touches.length >= 2) { const h = hai(e); g2 = Object.assign(h, { k: pg.p0 ? (O.zoomMain ? O.zoomMain.get() : 1) : S.zp }); if (S.cur && !S.cur.chon) { S.cur = null; S.id = null; clearLive(pg); } if (!pg.p0) pzBat(e); } }, { passive: false });
    c.addEventListener('touchmove', e => { if (!S.on || S.tool === 'tay') return; e.preventDefault(); if (e.touches.length >= 2 && !pg.p0) { if (!PZ) pzBat(e); pzKeo(e); return; } if (e.touches.length >= 2 && g2) { const h = hai(e), k = g2.k * h.d / g2.d;
      if (Math.abs(h.d - g2.d) > 12) { if (pg.p0) { if (O.zoomMain) O.zoomMain.set(k, [h.x, h.y]); } else zoomTrang(k, [h.x, h.y]); }
      else cuon(g2.y - h.y, g2.x - h.x, pg); g2.x = h.x; g2.y = h.y; } }, { passive: false });
    c.addEventListener('touchend', e => { if (e.touches.length < 2) { g2 = null; if (PZ) pzXong(); if (ZG) chotZoom(); } }, { passive: false });
    c.addEventListener('touchcancel', () => { g2 = null; if (PZ) pzXong(); }, { passive: true });
  }
  function cuon(dy, dx, pg) { dx = dx || 0; pg = pg || S.pg; const tr = $('#cctrai');
    if (pg && pg.p0 && O.zoomMain && O.zoomMain.get() !== 1) { O.zoomMain.cuon(dx, dy); return; }
    if (pg && pg.p0 && tr && getComputedStyle(tr).overflowY !== 'visible' && W.innerWidth > 900) tr.scrollTop += dy;
    else { W.scrollBy(0, dy); if (pg && !pg.p0) O.trang.scrollLeft += dx; } }
  /* ---------- phóng to / thu nhỏ các trang viết thêm (bản 163) ---------- */
  function rongTrang() { const cot = O.root.classList.contains('cc-antrh') ? 22 : 132; return Math.max(280, Math.min(O.trang.clientWidth - 24, 980 + cot)); }      // bản 174: cột công cụ trang bên trái
  /* bản 175 (việc 3): đổi cỡ trang → dựng lại NGAY các trang đang nhìn thấy, các trang khác dựng dần lúc máy rảnh (không đứng hình) */
  let hangFit = [], henFit = 0;
  const thayDuoc = pg => { const r = pg.box.getBoundingClientRect(); return r.bottom > -200 && r.top < W.innerHeight + 200; };
  function fitDan() { henFit = 0; const t0 = performance.now(); while (hangFit.length && performance.now() - t0 < 12) { const pg = hangFit.shift(); if (S.pages.includes(pg)) fit(pg); } if (hangFit.length) henFit = (W.requestIdleCallback || (f => setTimeout(f, 30)))(fitDan); }
  function apTrang() { const w = rongTrang() * S.zp, sau = []; S.pages.forEach(pg => { if (pg.p0) return; pg.box.style.width = w + 'px'; });
    S.pages.forEach(pg => { if (pg.p0) return; if (pg.ngu || thayDuoc(pg)) fit(pg); else sau.push(pg); });
    hangFit = sau; if (sau.length && !henFit) henFit = (W.requestIdleCallback || (f => setTimeout(f, 30)))(fitDan); $$('.cc-tzoom [data-z=v]', O.trang).forEach(b => b.textContent = Math.round(S.zp * 100) + '%'); }
  /* phóng to / thu nhỏ trang (bản 169): trong lúc chụm / lăn chỉ phóng bằng GPU (mượt), dừng tay mới dựng lại nét sắc ở độ phân giải mới */
  let ZG = null;
  const zpHT = () => ZG ? ZG.k : S.zp;
  function zoomTrang(k, moc, ngay) {
    k = Math.max(0.5, Math.min(3, Math.round(k * 100) / 100));
    if (!ZG) { if (k === S.zp) return; const r = O.trang.getBoundingClientRect(); ZG = { k0: S.zp, k: S.zp, r, mx: moc ? moc[0] - r.left : O.trang.clientWidth / 2, my: moc ? moc[1] - r.top : W.innerHeight / 2 - r.top };
      O.trang.style.transformOrigin = `${ZG.mx}px ${ZG.my}px`; O.trang.style.willChange = 'transform'; }
    ZG.k = k; O.trang.style.transform = `scale(${k / ZG.k0})`;
    $$('.cc-tzoom [data-z=v]', O.trang).forEach(b => b.textContent = Math.round(k * 100) + '%');
    clearTimeout(ZG.h); if (ngay) chotZoom(); else ZG.h = setTimeout(chotZoom, 170);
  }
  /* bản 218: CHỤM 2 NGÓN THÔNG MINH – điểm nội dung nằm giữa 2 ngón luôn bám theo 2 ngón (vừa phóng vừa kéo được),
     xem trước bằng GPU (transform), nhấc tay mới dựng lại nét sắc; có vùng chết chống rung để kéo 2 ngón không bị phóng nhầm */
  let PZ = null;
  const giua2 = e => { const [a, b] = e.touches; return { d: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; };
  function pzBat(e) {
    if (PZ || !e.touches || e.touches.length < 2 || !S.pages.length) return; if (ZG) chotZoom();
    const h = giua2(e), r = O.trang.getBoundingClientRect();
    PZ = { d0: h.d, k0: S.zp, k: S.zp, r0: r, lx: h.x - r.left, ly: h.y - r.top, sl: O.trang.scrollLeft, mx: h.x, my: h.y, phong: false, t: 0 };
    O.trang.style.transformOrigin = '0 0'; O.trang.style.willChange = 'transform';
  }
  function pzKeo(e) {
    const g = PZ; if (!g || !e.touches || e.touches.length < 2) return; const h = giua2(e), ti = h.d / g.d0;
    if (!g.phong && Math.abs(ti - 1) > 0.06) { g.phong = true; g.d0 = h.d; }      // vùng chết ±6 %: chỉ kéo thì không phóng; vượt ngưỡng mới phóng, không nhảy
    let k = g.phong ? g.k0 * h.d / g.d0 : g.k0; k = Math.max(0.5, Math.min(3, k));
    g.k = k; g.mx = h.x; g.my = h.y;
    if (!g.t) g.t = requestAnimationFrame(() => { g.t = 0; if (PZ !== g) return; O.trang.style.transform = `translate3d(${(g.mx - g.r0.left - (g.k / g.k0) * g.lx).toFixed(2)}px,${(g.my - g.r0.top - (g.k / g.k0) * g.ly).toFixed(2)}px,0) scale(${(g.k / g.k0).toFixed(4)})`;
      $$('.cc-tzoom [data-z=v]', O.trang).forEach(b => b.textContent = Math.round(g.k * 100) + '%'); });
  }
  /* bản 367 (việc zoom): NEO THEO NỘI DUNG – lúc nhấc tay, ghi đúng điểm nội dung (trang nào, vị trí % trong trang) đang nằm giữa 2 ngón
     (đo trên hình đang phóng tạm, đã tính cả transform), dựng lại trang xong thì cuộn sao cho điểm đó về ĐÚNG chỗ 2 ngón vừa nhấc
     → không còn nhảy sang chỗ khác / sang trang khác (trước đây tính theo tỉ lệ đều, sai vì cột công cụ trang và khoảng cách giữa các trang không co giãn). */
  function neoTai(X, Y) { let tot = null, dt = 1e18;
    S.pages.forEach(p => { if (p.p0 || !p.el) return; const r = p.el.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return;
      const dx = X < r.left ? r.left - X : X > r.right ? X - r.right : 0, dy = Y < r.top ? r.top - Y : Y > r.bottom ? Y - r.bottom : 0, d = dx * dx + dy * dy;
      if (d < dt) { dt = d; tot = { pg: p, u: (X - r.left) / r.width, v: (Y - r.top) / r.height }; } });
    return tot; }
  function veNeo(n, X, Y) { if (!n || !S.pages.includes(n.pg)) return; const r = n.pg.el.getBoundingClientRect(), x = r.left + n.u * r.width, y = r.top + n.v * r.height;
    if (Math.abs(x - X) > 0.5) O.trang.scrollLeft = Math.max(0, O.trang.scrollLeft + x - X); if (Math.abs(y - Y) > 0.5) W.scrollBy(0, y - Y); }
  /* độ phóng mới sao cho trang viết to đúng bằng hình xem trước (cột công cụ trang không co giãn theo) */
  function kTheoXem(n, s) { if (!n) return null; const el = n.pg.el.offsetWidth, box = n.pg.box.offsetWidth, R = rongTrang(); if (!el || !box || !R) return null; return (s * el + (box - el)) / R; }
  function pzXong() {
    const g = PZ; if (!g) return; PZ = null; if (g.t) cancelAnimationFrame(g.t);
    const s = g.k / g.k0, neo = neoTai(g.mx, g.my);      // đo khi hình tạm còn đang phóng
    let k = Math.abs(s - 1) < 0.004 ? g.k0 : (kTheoXem(neo, s) || g.k); k = Math.max(0.5, Math.min(3, Math.round(k * 100) / 100));
    O.trang.style.transform = ''; O.trang.style.willChange = ''; O.trang.style.transformOrigin = '';
    if (k !== g.k0) { S.zp = k; apTrang(); luuCD(); }
    veNeo(neo, g.mx, g.my);
    $$('.cc-tzoom [data-z=v]', O.trang).forEach(b => b.textContent = Math.round(S.zp * 100) + '%');
  }
  function chotZoom() {
    const g = ZG; if (!g) return; ZG = null; clearTimeout(g.h); const cu = g.k0, X = g.r.left + g.mx, Y = g.r.top + g.my, neo = neoTai(X, Y);
    let k = g.k; if (k !== cu) { const k2 = kTheoXem(neo, k / cu); if (k2) k = Math.max(0.5, Math.min(3, Math.round(k2 * 100) / 100)); }
    O.trang.style.transform = ''; O.trang.style.willChange = '';
    if (k !== cu) { S.zp = k; apTrang(); luuCD(); veNeo(neo, X, Y); }
    $$('.cc-tzoom [data-z=v]', O.trang).forEach(b => b.textContent = Math.round(S.zp * 100) + '%');
  }


  const tiLeMH = pg => { const r = pg.live.getBoundingClientRect(); return { r, f: r.width / (pg.W || r.width) }; };
  const clearLive = pg => { pg.live.getContext('2d').clearRect(0, 0, pg.W, pg.H); };
  function veSongKhung(pg) { if (!pg._raf) pg._raf = requestAnimationFrame(() => { pg._raf = 0; if (S.cur) veSong(pg); }); }      // gộp mọi điểm trong 1 khung hình → vẽ 1 lần / khung (60–120 hình/giây)
  /* bản 367 (viết PDF mượt): khi đang viết chỉ xoá lại đúng khung nét đang vẽ trên lớp nháp (không xoá cả trang PDF lớn mỗi khung hình) */
  function khungNet(pg, cur) { const sc = pg.norm ? pg.W : 1, P = cur.p; if (!P || !P.length) return null; let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (let i = 0; i < P.length; i++) { const q = P[i]; if (q[0] < a) a = q[0]; if (q[0] > c) c = q[0]; if (q[1] < b) b = q[1]; if (q[1] > d) d = q[1]; }
    const m = (cur.w || 0) * sc * 1.6 + 14; return [a * sc - m, b * sc - m, c * sc + m, d * sc + m]; }
  function veSong(pg, chiConTro) {
    const x = pg.live.getContext('2d'), cur = S.cur;
    const netThuong = cur && !chiConTro && !cur.laze && !cur.chon && (cur.t === 'but' || cur.t === 'hl' || cur.t === 'dut') && !cur.hut;
    if (netThuong) { const k = khungNet(pg, cur); if (k) { const L = pg._lb, u = L ? [Math.min(L[0], k[0]), Math.min(L[1], k[1]), Math.max(L[2], k[2]), Math.max(L[3], k[3])] : null;
        if (u) x.clearRect(u[0], u[1], u[2] - u[0], u[3] - u[1]); else clearLive(pg); pg._lb = k; veNet(x, pg, cur); return; } }
    pg._lb = null; clearLive(pg); if (!cur) return;
    if (cur.laze) { (S.lz ? S.lz.ds.filter(d => d.pg === pg) : [{ p: cur.p }]).forEach(d => veLaze(x, pg, d.p, 1, d.p !== cur.p)); return; }
    if (cur.chon && cur.poly) { const sc = pg.norm ? pg.W : 1; x.save(); x.setLineDash([6, 4]); x.strokeStyle = '#1565c0'; x.lineWidth = 1.6; x.fillStyle = 'rgba(21,101,192,.08)'; x.beginPath(); cur.poly.forEach((q, i) => i ? x.lineTo(q[0] * sc, q[1] * sc) : x.moveTo(q[0] * sc, q[1] * sc)); x.closePath(); x.fill(); x.stroke(); x.restore(); return; }
    if (cur.chon) { const sc = pg.norm ? pg.W : 1, [a, b] = [cur.a, cur.b]; x.save(); x.setLineDash([6, 4]); x.strokeStyle = '#1565c0'; x.lineWidth = 1.5; x.fillStyle = 'rgba(21,101,192,.08)';
      x.fillRect(Math.min(a[0], b[0]) * sc, Math.min(a[1], b[1]) * sc, Math.abs(b[0] - a[0]) * sc, Math.abs(b[1] - a[1]) * sc); x.strokeRect(Math.min(a[0], b[0]) * sc, Math.min(a[1], b[1]) * sc, Math.abs(b[0] - a[0]) * sc, Math.abs(b[1] - a[1]) * sc); x.restore(); return; }
    if (chiConTro || cur.t === 'tayxoa') { const sc = pg.norm ? pg.W : 1, L = cur.p[cur.p.length - 1]; x.save(); if (cur.hd && cur.hd !== 'tron') { x.globalAlpha = .35; x.fillStyle = '#d62828'; dauTay(x, L[0] * sc, L[1] * sc, cur.w * sc, cur.hd); } else { x.strokeStyle = 'rgba(0,0,0,.45)'; x.setLineDash([3, 3]); x.beginPath(); x.arc(L[0] * sc, L[1] * sc, cur.w * sc / 2, 0, 7); x.stroke(); } x.restore(); return; }
    veNet(x, pg, cur);
    if (cur.t === 'dut' && cur.hut) { const sc = pg.norm ? pg.W : 1; x.save(); x.setLineDash([]); x.strokeStyle = '#1565c0'; x.lineWidth = 2; x.beginPath(); x.arc(cur.hut[0] * sc, cur.hut[1] * sc, 9, 0, 7); x.stroke(); x.restore(); }
  }
  function xoaNetTai(pg, q) {
    const sc = pg.norm ? pg.W : 1, r = S.co.taynet, X = q[0] * sc, Y = q[1] * sc;
    const dSeg = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
    const truoc = pg.strokes.length;
    const trung1 = s => { if (s.t === 'tayxoa' || s.t === 'tayvung' || s.t === 'phu') return true; if (s.t === 'vung') return !trongDG(s.p, q); if (s.t === 'hinh') return !((W.CCHinh.HINH[s.k] || {}).obj ? W.CCHinh.trung(s, q, r / sc) : W.CCHinh.trungVien(s, q, r / sc)); const p = s.p, w = s.w * sc / 2 + r; if (p.length === 1) return Math.hypot(p[0][0] * sc - X, p[0][1] * sc - Y) > w;
      for (let i = 1; i < p.length; i++) if (dSeg(X, Y, p[i - 1][0] * sc, p[i - 1][1] * sc, p[i][0] * sc, p[i][1] * sc) <= w) return false; return true; };
    /* bản 200: tẩy đối tượng – chạm vào 1 nét chữ viết tay thì xoá cả cụm chữ viết liền (các nét bút viết liên tiếp, sát nhau) */
    const bb = s => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; s.p.forEach(q => { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }); const m = s.w / 2; return [x0 - m, y0 - m, x1 + m, y1 + m]; };
    const laChu = s => s && s.t === 'but' && s.b !== 'hoa' && s.p && s.p.length > 1;
    const thay = new Map(); pg.strokes.forEach((s, i) => { if (s.t === 'hinh' && W.CCHinh.coManh(s)) { const r2 = W.CCHinh.tayManh(s, q, r / sc, sc); if (r2) thay.set(i, r2); } });      // bản 206: hình mẫu – chỉ tẩy đúng đoạn / cung / kí hiệu bị chạm
    const xoa = new Set(); pg.strokes.forEach((s, i) => { if (thay.get(i) === 'xoa') xoa.add(i); else if (!(s.t === 'hinh' && W.CCHinh.coManh(s)) && !trung1(s)) xoa.add(i); });
    [...xoa].forEach(i0 => { if (!laChu(pg.strokes[i0])) return; let B = bb(pg.strokes[i0]);
      const gan = (s) => { const c = bb(s), h = Math.max(B[3] - B[1], c[3] - c[1], 12 / sc), g = Math.max(6 / sc, h * 0.55);
        if (c[0] > B[2] + g || c[2] < B[0] - g || c[1] > B[3] + g * 0.6 || c[3] < B[1] - g * 0.6) return false; if ((c[3] - c[1]) > 3 * h && (c[2] - c[0]) > 3 * h) return false; return true; };
      for (const st of [-1, 1]) for (let j = i0 + st; j >= 0 && j < pg.strokes.length; j += st) { const t = pg.strokes[j]; if (!laChu(t) || !gan(t)) break; xoa.add(j); const c = bb(t); B = [Math.min(B[0], c[0]), Math.min(B[1], c[1]), Math.max(B[2], c[2]), Math.max(B[3], c[3])]; } });
    if (thay.size) pg.strokes = pg.strokes.map((s, i) => thay.has(i) && thay.get(i) !== 'xoa' ? thay.get(i) : s);
    if (xoa.size) pg.strokes = pg.strokes.filter((s, i) => !xoa.has(i));
    if (pg.strokes.length !== truoc || thay.size) veLai(pg);
    const x = pg.live.getContext('2d'); clearLive(pg); x.save(); x.strokeStyle = 'rgba(214,40,40,.7)'; x.beginPath(); x.arc(X, Y, r, 0, 7); x.stroke(); x.restore();
  }


  /* ---------- hình có sẵn: vẽ, chọn, phóng to / thu nhỏ / xoay / di chuyển ---------- */
  const scOf = pg => pg.norm ? pg.W : 1;
  const sao = o => Object.assign({}, o);
  function veChon() { const L = S.sel; if (!L) return; const x = L.pg.live.getContext('2d'); clearLive(L.pg); W.CCHinh.ve(x, L.s, scOf(L.pg)); veDiemCua(x, L.pg, L.s); W.CCHinh.veTay(x, L.s, scOf(L.pg)); thanhHinh(); }
  function boHinh() { if (!S.sel) return; const pg = S.sel.pg; S.sel = null; const b = $('.cc-hbar', host()); if (b) b.remove(); veLai(pg); clearLive(pg); }
  function chonHinh(pg, s) { S.sel = { pg, s }; veLaiTru(pg, s); veChon(); veThanh(); }
  function veLaiTru(pg, bo) { segLai(pg); const x = pg.base.getContext('2d'); x.clearRect(0, 0, pg.W, pg.H); pg.strokes.forEach(s => { if (s !== bo) veNet(x, pg, s); }); veDiemTrang(pg, x, bo); }
  /* bản 177 (việc 8): điểm thiết diện = đỉnh, hoặc điểm BẤT KỲ trên cạnh "(A,B,t)" – hút về đỉnh / trung điểm khi đến gần */
  function diemTrenCanh(s, q, sc, tolPx) {
    const E = W.CCHinh3D.canhChon(s, sc), X = q[0] * sc, Y = q[1] * sc; let tot = null;
    E.forEach(e => { const dx = e.B[0] - e.A[0], dy = e.B[1] - e.A[1], L = dx * dx + dy * dy; if (!L) return; const t = Math.max(0, Math.min(1, ((X - e.A[0]) * dx + (Y - e.A[1]) * dy) / L)), d = Math.hypot(e.A[0] + t * dx - X, e.A[1] + t * dy - Y);
      if (!tot || d < tot.d) tot = { e, t, d, len: Math.sqrt(L) }; });
    if (!tot || tot.d > tolPx) return null; const hut = 12 / Math.max(1, tot.len); let t = tot.t;
    if (t < hut) return tot.e.a; if (t > 1 - hut) return tot.e.b; if (Math.abs(t - 0.5) < hut * 0.7) t = 0.5;
    return t === 0.5 ? `(${tot.e.a},${tot.e.b})` : `(${tot.e.a},${tot.e.b},${t.toFixed(4)})`;
  }
  function hinhXuong(pg, q, e) {
    const sc = scOf(pg), tol = (e.pointerType === 'mouse' ? 9 : 16) / sc, khoa = e.shiftKey;
    if (S.sel && S.sel.pg === pg && S.sel.s.k === 'k3d' && S.sel.s.td === '3d') {      // bản 177: chọn / kéo 3 điểm thiết diện – vùng chạm rộng, điểm trượt liên tục trên cạnh
      const tolPx = e.pointerType === 'mouse' ? 18 : 30, t3 = S.sel.s.t3 || [], dd = W.CCHinh3D.diemChon(S.sel.s, sc);
      const viTri = t => { const m = /^\(([^,]+),([^,]+)(?:,([\d.]+))?\)$/.exec(t); if (!m) return dd[t]; const A = dd[m[1]], B = dd[m[2]], k = m[3] != null ? +m[3] : 0.5; return A && B ? [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k] : null; };
      const i0 = t3.findIndex(t => { const p = viTri(t); return p && Math.hypot(p[0] - q[0] * sc, p[1] - q[1] * sc) < tolPx; });
      if (i0 >= 0) { batDauSua(pg, 'move', q, khoa); S.keo.t3i = i0; return; }
      if (t3.length < 3) { const moi = diemTrenCanh(S.sel.s, q, sc, tolPx); if (moi && t3.indexOf(moi) < 0) { suaHinh(h => { h.t3 = t3.concat([moi]); }); if (t3.length === 2) toast('Đã có thiết diện – kéo 1 trong 3 điểm đỏ trượt trên cạnh để đổi.'); return; } } }
    { const C = timConTai(pg, q, tol + 2 / sc); if (C) { if (S.sel) boHinh(); S.keo = { truot: C, truoc: pg.strokes.slice(), pg }; return; } }      // bản 177: cầm điểm con → trượt trên hình gốc
    if (S.sel && S.sel.pg === pg) { const s = S.sel.s, h = W.CCHinh.tayNam(s, sc).map(t => [t, Math.hypot(t.p[0] - q[0], t.p[1] - q[1]) - (/^(dinh|p1|p2)/.test(t.k) ? 2 / sc : 0) + (t.k === 'ten' ? 6 / sc : 0)]).filter(t => t[1] <= tol + 4 / sc).sort((a, b) => a[1] - b[1]).map(t => t[0])[0];      // bản 193: chọn tay nắm GẦN NHẤT (ưu tiên chấm vàng ở đỉnh)
      if (h || W.CCHinh.trung(s, q, tol)) { batDauSua(pg, h || 'move', q, khoa); return; } }
    { let tot = null, dt = tol + 2 / sc;      // bản 233: bấm vào ĐẦU MÚT / ĐỈNH của bất kỳ hình nào → kéo điểm đó (trước đây bị bắt nhầm tên điểm, chỉ kéo được ~0,5 cm)
      pg.strokes.forEach(s => { if (s.t !== 'hinh') return; W.CCHinh.tayNam(s, sc).forEach(h => { if (!/^(p1|p2|dinh|dinh3)$/.test(h.k)) return; const d = Math.hypot(h.p[0] - q[0], h.p[1] - q[1]); if (d < dt) { dt = d; tot = { s, h }; } }); });
      if (tot) { if (!S.sel || S.sel.s !== tot.s) { if (S.sel) boHinh(); chonHinh(pg, tot.s); } batDauSua(pg, tot.h, q, khoa); return; } }
    { const tn = timTen(pg, q, tol + 4 / sc); if (tn) { if (S.sel) boHinh(); chonHinh(pg, tn.s); batDauSua(pg, tn.h, q, khoa); return; } }      // bản 200: chạm vào tên điểm → chọn để kéo / đổi tên
    const hit = pg.strokes.slice().reverse().find(s => s.t === 'hinh' && (s.k === 'k3d' || (W.CCHinh.HINH[s.k] || {}).obj ? W.CCHinh.trung(s, q, s.k === 'k3d' ? -tol : 0) : W.CCHinh.trungVien(s, q, tol)));   // chạm đúng nét mới chọn – bấm bên trong hình khác vẫn vẽ hình mới
    if (hit) { if (S.sel) boHinh(); chonHinh(pg, hit); batDauSua(pg, 'move', q, khoa); return; }
    if (S.sel) boHinh();
    S.keo = { tao: 1, a: q, pg };
  }
  function batDauSua(pg, h, q, khoa) {
    const i = pg.strokes.indexOf(S.sel.s), truoc = pg.strokes.slice(), moi = sao(S.sel.s); pg.strokes[i] = moi; S.sel.s = moi; segLai(pg);
    S.keo = { sua: 1, h, q0: q, s0: sao(moi), truoc, pg, khoa, doi: false };
  }
  function hinhKeo(pg, q, e) {
    const K = S.keo; if (!K || K.pg !== pg) return; const sc = scOf(pg);
    if (K.truot) { truotCon(pg, K.truot, q); K.doi = true; if (!pg._raf) pg._raf = requestAnimationFrame(() => { pg._raf = 0; veLai(pg); }); return; }
    if (K.tao) { K.s = W.CCHinh.tao(S.hinhK, K.a, q, S.mau, S.co.hinh / sc, e.shiftKey, 0.5 / sc); if (K.s.k !== 'k3d') K.s.dash = S.netDut || !!(W.CCHinh.HINH[K.s.k] || {}).dut; const x = pg.live.getContext('2d'); clearLive(pg); W.CCHinh.ve(x, K.s, sc); return; }
    if (K.t3i != null) { const moi = diemTrenCanh(S.sel.s, q, sc, 60);      // trượt liên tục trên cạnh gần nhất
      if (moi && (S.sel.s.t3 || []).indexOf(moi) < 0) { const t3 = S.sel.s.t3.slice(); t3[K.t3i] = moi; S.sel.s.t3 = t3; K.doi = true; veChon(); } return; }
    if (S.xoay3d && K.h === 'move' && S.sel.s.k === 'k3d') { const s3 = S.sel.s; s3.yaw = K.s0.yaw + (q[0] - K.q0[0]) * sc * 0.012; s3.pitch = Math.max(-0.2, Math.min(1.35, K.s0.pitch + (q[1] - K.q0[1]) * sc * 0.008)); K.doi = true; if (capNhatCon(pg)) veLaiTru(pg, S.sel.s); veChon(); return; }
    if (K.h && (K.h.k === 'ten' || K.h.k === 'dinh3')) { K.md = Math.max(K.md || 0, Math.hypot(q[0] - K.q0[0], q[1] - K.q0[1]) * sc); if (K.md < (K.h.k === 'ten' ? 5 : 6)) return; }      // bản 376: chạm đỉnh 3D (rung tay) không làm hình nhảy
    W.CCHinh.keo(S.sel.s, K.s0, K.h, q, K.q0, sc, K.khoa || e.shiftKey); K.doi = true;
    { const s1 = S.sel.s; if (s1.lk1 && s1.k === 'diem' && (!K.h || K.h === 'move' || !K.h.k || K.h.k !== 'ten')) { const map = {}; pg.strokes.forEach(z => { if (z.id) map[z.id] = z; }); const Pg = map[s1.lk1.id], L2 = Pg && chieuLk(Pg, s1.lk1, [s1.cx, s1.cy]); if (L2) { const p2 = viTriLk(L2, map); if (p2) { s1.lk1 = L2; s1.cx = p2[0]; s1.cy = p2[1]; } } } }      // bản 367: điểm gắn trên đường chỉ trượt dọc đường
    if (capNhatCon(pg)) veLaiTru(pg, S.sel.s); veChon();
  }
  function hinhLen(pg) {
    const K = S.keo; S.keo = null; if (!K) return; const sc = scOf(pg);
    if (K.truot) { if (K.doi) { const now = pg.strokes; pg.strokes = K.truoc; ghiLS([pg]); pg.strokes = now; } veLai(pg); return; }
    if (K.tao) { const s = K.s; clearLive(pg); if (!s) return; const nho = W.CCHinh.HINH[s.k].seg ? Math.hypot(s.x2 - s.x1, s.y2 - s.y1) * sc < 6 : Math.max(s.a, s.b) * sc < 4;
      if (nho) return; ghiLS([pg]); pg.strokes.push(s); chonHinh(pg, s); return; }      // bản 174: đặt bút xuống là viết luôn lên hình (khung chọn tự ẩn)
    if (K.doi) { const now = pg.strokes; pg.strokes = K.truoc; ghiLS([pg]); pg.strokes = now; } veChon();
    if (K.h && K.h.k === 'ten' && !K.doi && S.sel) setTimeout(() => doiTenNhan(K.h.i), 30);      // bản 200: chạm (không kéo) vào tên → đổi tên
  }
  function chamTen(pg, cur) {      // bản 200: nét mới đi gần tên điểm → vẽ lại trang để tên tự né sang chỗ trống
    if (!cur.p || cur.t === 'hl' || cur.t === 'tayxoa') return false; const sc = scOf(pg), R = 30 / sc; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; cur.p.forEach(q => { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); });
    return pg.strokes.some(s => s.t === 'hinh' && (s.nhan || s.k === 'diem') && W.CCHinh.nhanDs(s, 1).some(t => t.p[0] > x0 - R && t.p[0] < x1 + R && t.p[1] > y0 - R && t.p[1] < y1 + R)); }
  function timTen(pg, q, tol) { const sc = scOf(pg);
    for (const s of pg.strokes.slice().reverse()) { if (s.t !== 'hinh' || !(s.nhan || s.k === 'diem')) continue; const h = W.CCHinh.tayNam(s, sc).filter(t => t.k === 'ten').map(t => [t, Math.hypot(t.p[0] - q[0], t.p[1] - q[1])]).filter(t => t[1] <= tol).sort((a, b) => a[1] - b[1])[0]; if (h) return { s, h: h[0] }; }
    return null; }
  function doiTenNhan(i) { const L = S.sel; if (!L) return; const it = W.CCHinh.nhanDs(L.s, 1).find(t => t.i === i); if (!it) return;
    const m = W.prompt('Tên điểm:', it.t); if (m == null) return; const v = m.trim().slice(0, 6); if (!v) return;
    suaHinh(h => { if (h.k === 'diem') h.ten = v; else { h.tn = Object.assign([], h.tn || []); h.tn[i] = v; } }); }
  /* ===== BẢN 200: GIỮ BÚT / GIỮ NGÓN TAY tại giao điểm 2 đường → tạo điểm, tự đặt tên, hiện thanh chỉnh điểm ===== */
  function giaoDiemGan(pg, q, tol) {
    const ds = doanTrang(pg).filter(g => Math.min(g.a[0], g.b[0]) - tol <= q[0] && Math.max(g.a[0], g.b[0]) + tol >= q[0] && Math.min(g.a[1], g.b[1]) - tol <= q[1] && Math.max(g.a[1], g.b[1]) + tol >= q[1]);
    let tot = null;
    for (let i = 0; i < ds.length; i++) for (let k = i + 1; k < ds.length; k++) { const A = ds[i], B = ds[k];
      if (A.pl === B.pl && (Math.abs(A.j - B.j) <= 1 || Math.abs(A.j - B.j) === A.n - 2)) continue;
      const rx = A.b[0] - A.a[0], ry = A.b[1] - A.a[1], sx = B.b[0] - B.a[0], sy = B.b[1] - B.a[1], den = rx * sy - ry * sx; if (Math.abs(den) < 1e-12) continue;
      const qx = B.a[0] - A.a[0], qy = B.a[1] - A.a[1], t = (qx * sy - qy * sx) / den, u = (qx * ry - qy * rx) / den, e = 0.02; if (t < -e || t > 1 + e || u < -e || u > 1 + e) continue;
      const X = [A.a[0] + t * rx, A.a[1] + t * ry], mutA = t < e || t > 1 - e, mutB = u < e || u > 1 - e;
      if (mutA && mutB && A.o === B.o && A.o.t === 'hinh' && A.o.nhan) continue;      // đỉnh của hình đã có tên
      if (Math.abs(rx * sy - ry * sx) / (Math.hypot(rx, ry) * Math.hypot(sx, sy) || 1) < 0.08) continue;      // 2 đoạn gần như trùng phương
      const d = Math.hypot(X[0] - q[0], X[1] - q[1]); if (d <= tol && (!tot || d < tot.d)) tot = { d, X }; }
    return tot && tot.X; }
  function tenDiemMoi(pg) { const da = new Set(); pg.strokes.forEach(s => { if (s.t === 'hinh') W.CCHinh.nhanDs(s, 1).forEach(t => da.add(t.t)); });
    for (const c of 'IJKMNPQEFGHORTUVXYZ') if (!da.has(c)) return c; for (let n = 1; ; n++) if (!da.has('M' + n)) return 'M' + n; }
  function datDiemGiao(pg, q, kieu) {
    const sc = scOf(pg), f = tiLeMH(pg).f || 1, g = giaoDiemGan(pg, q, (kieu === 'mouse' ? 12 : 20) / (sc * f));
    if (!g) { if (ganDiemLenDuong(pg, q, kieu)) return; if (S.tool === 'hinh') toast('Chỗ này chưa thấy giao điểm hay đường nào – thầy giữ bút đúng trên đoạn / đường thẳng nhé.'); return; }
    clearTimeout(S.giuH); S.cur = null; S.con0 = null; S.uv = null; S.keo = null; clearLive(pg); if (S.sel) boHinh();
    let d = pg.strokes.find(s => s.t === 'hinh' && s.k === 'diem' && Math.hypot(s.cx - g[0], s.cy - g[1]) * sc < 6);
    if (!d) { d = { t: 'hinh', k: 'diem', cx: g[0], cy: g[1], a: 6 / sc, b: 6 / sc, r: 0, c: nenToi(pg) ? '#ffffff' : '#0b1f3a', w: 0, ten: tenDiemMoi(pg), co: 2, dam: true }; ghiLS([pg]); pg.strokes.push(d); veLai(pg); toast('📍 Đã đặt điểm ' + d.ten + ' tại giao điểm – chạm vào tên để đổi tên, kéo tên để dời chỗ.'); }
    if (S.tool !== 'hinh') { S.toolTruoc = S.tool; chonTool('hinh'); } chonHinh(pg, d); }
  /* bản 367 (việc 8): CHẤM GIỮ BÚT trên một đoạn / đường thẳng / cạnh hình → điểm tự GẮN lên đường đó (kéo thì trượt trên đường,
     chạm tên để đổi tên). Không giữ (đặt bút rồi viết luôn) thì vẫn viết bình thường lên đường. */
  function ganDiemLenDuong(pg, q, kieu) {
    const sc = scOf(pg), f = tiLeMH(pg).f || 1, tol = (kieu === 'mouse' ? 9 : 16) / (sc * f), U = ungVien(pg, null);
    if (U.dinh.some(D0 => Math.hypot(D0.q[0] - q[0], D0.q[1] - q[1]) < tol * 0.8)) return false;      // ngay đỉnh có sẵn: không gắn thêm
    let tot = null, dt = tol; U.canh.forEach(C => { const dx = C.b[0] - C.a[0], dy = C.b[1] - C.a[1], L = dx * dx + dy * dy; if (!L) return; const t = Math.max(0, Math.min(1, ((q[0] - C.a[0]) * dx + (q[1] - C.a[1]) * dy) / L)), x = C.a[0] + t * dx, y = C.a[1] + t * dy, k = Math.hypot(x - q[0], y - q[1]); if (k < dt) { dt = k; tot = { C, t, x, y }; } });
    if (!tot) return false;
    const L0 = tot.C.lk(tot.t, tot.x, tot.y); if (!L0) return false; const lk1 = Object.assign({}, L0, { id: moc(L0.id) });
    clearTimeout(S.giuH); S.cur = null; S.con0 = null; S.uv = null; S.keo = null; clearLive(pg); if (S.sel) boHinh();
    const d = { t: 'hinh', k: 'diem', cx: tot.x, cy: tot.y, a: 6 / sc, b: 6 / sc, r: 0, c: nenToi(pg) ? '#ffffff' : '#0b1f3a', w: 0, ten: tenDiemMoi(pg), co: 2, dam: true, lk1 };
    ghiLS([pg]); pg.strokes.push(d); veLai(pg); toast('📍 Đã gắn điểm ' + d.ten + ' lên đường – kéo để trượt trên đường, chạm tên để đổi tên.');
    if (S.tool !== 'hinh') { S.toolTruoc = S.tool; chonTool('hinh'); } chonHinh(pg, d); return true; }
  function suaHinh(fn, gop) {          // đổi màu / nét / tô nền… của hình đang chọn (có hoàn tác)
    const L = S.sel; if (!L) return; const pg = L.pg, i = pg.strokes.indexOf(L.s); if (i < 0) return;
    if (!gop || !S.gopHinh || S.gopHinh !== L.s) { const truoc = pg.strokes.slice(); S.undo.push([{ pg, prev: truoc }]); S.redo = []; }
    const moi = sao(L.s); fn(moi); pg.strokes[i] = moi; L.s = moi; S.gopHinh = gop ? moi : null; capNhatCon(pg); veLaiTru(pg, moi); veChon(); capNhatNut(); doi();
  }
  function xoaHinh() { const L = S.sel; if (!L) return; const pg = L.pg; ghiLS([pg]); pg.strokes = pg.strokes.filter(s => s !== L.s); S.sel = null; const b = $('.cc-hbar', host()); if (b) b.remove(); clearLive(pg); veLai(pg); }
  /* bản 207: cỡ chữ tên điểm – 50 nấc (mỗi nấc 1px, 11 → 67px), bấm giữ để tăng / giảm liên tục */
  function doiCo(d) { if (!S.sel) return; suaHinh(h => { const c = h.co == null ? 2 : h.co; h.co = Math.max(-4, Math.min(52, c + d)); }, 1); const e = $('[data-cohien]', host()); if (e && S.sel) e.textContent = 15 + S.sel.s.co; }
  D.addEventListener('pointerdown', ev => { const b = ev.target.closest && ev.target.closest('.cc-hbar [data-dm="to"], .cc-hbar [data-dm="nho"]'); if (!b) return; const d = b.dataset.dm === 'to' ? 1 : -1; S.coLap = 0; clearTimeout(S.coT); clearInterval(S.coI);
    S.coT = setTimeout(() => { S.coLap = 1; S.coI = setInterval(() => doiCo(d), 70); }, 380); const het = () => { clearTimeout(S.coT); clearInterval(S.coI); D.removeEventListener('pointerup', het); D.removeEventListener('pointercancel', het); }; D.addEventListener('pointerup', het); D.addEventListener('pointercancel', het); }, true);
  function thanhHinh() {
    const L = S.sel; if (!L) return; let b = $('.cc-hbar', host()); const d = W.CCHinh.HINH[L.s.k];
    if (!b) { b = D.createElement('div'); b.className = 'cc-selbar cc-hbar'; host().appendChild(b);
      b.oninput = e => { const r = e.target.closest('[data-tachr],[data-trair]'); if (!r || !S.sel) return; const v = +r.value / 100; suaHinh(h => { if (r.hasAttribute('data-tachr')) h.tach = v; else h.trai = v; }, 1); };
      b.onclick = e => { const t3 = e.target.closest('[data-h3]'); if (t3) { const v = t3.dataset.h3; suaHinh(h => { if (v[1] === 'y') h.yaw += (v[0] === '+' ? 1 : -1) * Math.PI / 72; else h.pitch = Math.max(-0.2, Math.min(1.35, h.pitch + (v[0] === '+' ? 1 : -1) * 0.025)); }, 1); return; }
        if (e.target.closest('[data-tach]')) { const on = S.sel.s.tach == null; suaHinh(h => { if (on) h.tach = 0.5; else delete h.tach; }); thanhHinh(); if (on) toast('✂ Đã tách 2 phần theo thiết diện – kéo thanh Gần ↔ Xa, xoay bằng ◀ ▶ ▲ ▼ hoặc 🖐 Xoay tay.'); return; }
        if (e.target.closest('[data-trai]')) { const on = S.sel.s.trai == null; if (on) { suaHinh(h => { h.trai = 0; }); let t0 = 0; const buoc = () => { t0 = Math.min(1, t0 + 0.05); suaHinh(h => { h.trai = t0; }, 1); const r = $('[data-trair]', host()); if (r) r.value = Math.round(t0 * 100); if (t0 < 1 && S.sel && S.sel.s.trai != null) requestAnimationFrame(buoc); }; thanhHinh(); requestAnimationFrame(buoc); toast('📐 Đang trải phẳng – kéo thanh Gấp ↔ Phẳng để gấp lại / mở ra.'); } else { suaHinh(h => { delete h.trai; }); thanhHinh(); } return; }
        if (e.target.closest('[data-xoay]')) { S.xoay3d = !S.xoay3d; thanhHinh(); toast(S.xoay3d ? '🖐 Kéo trên hình để xoay (trái – phải, lên – xuống). Bấm lại để di chuyển hình.' : 'Đã tắt xoay bằng tay – kéo hình để di chuyển.'); return; }
        const dm = e.target.closest('[data-dm]'); if (dm) { const v = dm.dataset.dm; if (v === 'ten') { doiTenNhan(0); return; }
          if (v === 'to' || v === 'nho') { if (S.coLap) { S.coLap = 0; return; } doiCo(v === 'to' ? 1 : -1); return; }
          suaHinh(h => { if (v[0] === '#') h.c = v; else if (v === 'dam') h.dam = h.dam === false; else if (v === 'tudong') delete h.lo; }); thanhHinh(); return; }
        { const md = e.target.closest('[data-mhdoi]'); if (md) { const v = md.dataset.mhdoi; suaHinh(h => { h.q = JSON.parse(JSON.stringify(h.q)); h.q.goc = v; W.CCMH.chuan(h); }); thanhHinh(); return; } }
        if (e.target.closest('[data-tdong]')) { suaHinh(h => { delete h.lo; }); toast('Tên đỉnh đã về vị trí tự động (tự tránh nét).'); return; }
        const t = e.target.closest('[data-h]'); if (!t) return; const k = t.dataset.h;
        if (k === 'chepanh') { const L2 = S.sel; chep(() => anhDoiTuong(L2.s, L2.pg), 'Hình'); return; }
        if (k === 'fill') {      // bản 177 (việc 7): bấm 1 lần = màu mặc định, bấm tiếp = đổi màu, hết vòng = bỏ tô
          const MT = ['#22D1FD', '#FFD54F', '#81C784', '#F48FB1', '#BA68C8', '#FF8A65'];
          suaHinh(h => { const co = h.k === 'k3d' ? h.fill !== false : !!h.fill, i = co ? Math.max(0, MT.indexOf(h.fc || MT[0])) : -1;
            if (!co) { h.fill = true; h.fc = MT[0]; } else if (i < MT.length - 1) { h.fill = true; h.fc = MT[i + 1]; } else { h.fill = false; delete h.fc; } });
          thanhHinh(); const h2 = S.sel && S.sel.s; toast(h2 && h2.fill !== false && (h2.k === 'k3d' || h2.fill) ? '🎨 Tô nền – bấm tiếp để đổi màu' : 'Đã bỏ tô nền'); return; }
        if (k === 'xoa' || k === 'xong') { if (k === 'xoa') xoaHinh(); else boHinh(); if (S.toolTruoc) { const tt = S.toolTruoc; S.toolTruoc = null; chonTool(tt); } }
        else if (k === 'dup') { const pg = S.sel.pg, sc = scOf(pg), o = 18 / sc, c = sao(S.sel.s); delete c.id; delete c.lk; if (W.CCHinh.HINH[c.k].seg) { c.x1 += o; c.y1 += o; c.x2 += o; c.y2 += o; } else if (c.q && W.CCMH) W.CCMH.dichMH(c, o, o); else { c.cx += o; c.cy += o; } ghiLS([pg]); pg.strokes.push(c); boHinh(); chonHinh(pg, c); }
        else suaHinh(h => { h[k] = !h[k]; }); }; }
    if (L.s.k === 'diem') { const MD = ['#0b1f3a', '#d62828', '#1565c0', '#2e7d32', '#ef6c00', '#6a1b9a', '#000000', '#ffffff'];
      b.innerHTML = `<b style="padding:0 6px;color:#ffd54f">📍 Điểm ${L.s.ten || ''}</b><span class="cc-dmau">${MD.map(m => `<button data-dm="${m}" title="Màu" aria-pressed="${(L.s.c || '').toLowerCase() === m}" style="width:26px;height:26px;border-radius:50%;background:${m};border:2px solid ${(L.s.c || '').toLowerCase() === m ? '#d4a017' : '#ccc'};padding:0;margin:0 2px"></button>`).join('')}</span><span class="cc-co" title="Cỡ chữ tên điểm (bấm giữ để tăng / giảm nhanh)">Cỡ chữ <b data-cohien>${15 + (L.s.co == null ? 2 : L.s.co)}</b><button data-dm="nho" aria-label="Chữ nhỏ hơn">−</button><button data-dm="to" aria-label="Chữ to hơn">+</button></span><button data-dm="dam" aria-pressed="${L.s.dam !== false}" title="Chữ đậm / mảnh">${L.s.dam !== false ? '𝐁 Đậm' : 'B Mảnh'}</button><button data-dm="ten">✎ Đổi tên</button>${L.s.lo ? '<button data-dm="tudong" title="Đưa tên về chỗ tự động tránh nét">↺ Tên tự động</button>' : ''}<button data-h="xoa">🗑 Xoá</button><button data-h="xong">✓ Xong</button>`; }
    else if (d.mh) { const M = W.CCMH.MH[L.s.k], G = M.dung(L.s.q, 0.001, L.s), coTo = !!(G.f && G.f.length);
      b.innerHTML = `<b style="padding:0 6px;color:#ffd54f">📐 ${M.ten}</b>${(M.doi || []).map(([v, t]) => `<button data-mhdoi="${v}" aria-pressed="${L.s.q.goc === v}">${t}</button>`).join('')}<button data-h="nhan" aria-pressed="${L.s.nhan !== false}" title="Bật / tắt tên các điểm – chạm vào tên để đổi tên, kéo tên để dời chỗ">ABC Tên điểm</button><span class="cc-co" title="Cỡ chữ tên điểm (bấm giữ để tăng / giảm nhanh)">Cỡ chữ <b data-cohien>${15 + (L.s.co == null ? 2 : L.s.co)}</b><button data-dm="nho" aria-label="Chữ nhỏ hơn">−</button><button data-dm="to" aria-label="Chữ to hơn">+</button></span>${L.s.lo && L.s.lo.some(Boolean) ? '<button data-tdong title="Đưa các tên điểm về chỗ tự động tránh nét">↺ Tên tự động</button>' : ''}${coTo ? `<button data-h="fill" aria-pressed="${L.s.fill !== false}">▨ Tô nền<i class="cc-fc" style="background:${L.s.fill !== false ? (L.s.fc || '#22D1FD') : 'transparent'}"></i></button>` : ''}<button data-h="chepanh">📋 Chép hình</button><button data-h="dup">⧉ Nhân đôi</button><button data-h="xoa">🗑 Xoá</button><button data-h="xong">✓ Xong</button><small style="flex-basis:100%;opacity:.8;padding:2px 6px">Kéo chấm vàng để đổi hình (giữ đúng tính chất) · ô vuông góc để phóng to / thu nhỏ · chạm tên để đổi tên.</small>`; }
    else if (d.obj) b.innerHTML = `<button data-h="chepanh">📋 Chép (nền trong suốt)</button><button data-h="dup">⧉ Nhân đôi</button><button data-h="xoa">🗑 Xoá</button><button data-h="xong">✓ Xong</button>`;
    else if (d.k3d) { const o = W.CCHinh3D.tdOpts(L.s.m);
      b.innerHTML = `${o.length > 1 ? `<select data-td title="Thiết diện">${o.map(([v, t]) => `<option value="${v}" ${v === L.s.td ? 'selected' : ''}>${v === 'khong' ? 'Thiết diện: không' : 'TD: ' + t}</option>`).join('')}</select>` : ''}<button data-h3="-y" title="Xoay trái (giữ để xoay liên tục)">◀</button><button data-h3="+y" title="Xoay phải (giữ để xoay liên tục)">▶</button><button data-h3="+p" title="Nhìn từ trên xuống">▲</button><button data-h3="-p" title="Nhìn ngang hơn">▼</button><button data-xoay aria-pressed="${!!S.xoay3d}" title="Kéo trực tiếp trên hình để xoay">🖐 Xoay tay</button>${W.CCHinh3D.coTach(L.s) ? `<button data-tach aria-pressed="${L.s.tach != null}" title="Tách khối thành 2 phần theo mặt thiết diện">✂ Tách khối</button>${L.s.tach != null ? `<label class="cc-hr" title="Kéo để 2 phần ra xa / lại gần">Gần<input type="range" data-tachr min="0" max="100" value="${Math.round(L.s.tach * 100)}">Xa</label>` : ''}` : W.CCHinh3D.coTrai(L.s) ? `<button data-trai aria-pressed="${L.s.trai != null}" title="Trải phẳng các mặt của khối (hình khai triển)">📐 Trải phẳng</button>${L.s.trai != null ? `<label class="cc-hr" title="Gấp lại ↔ mở phẳng">Gấp<input type="range" data-trair min="0" max="100" value="${Math.round(L.s.trai * 100)}">Phẳng</label>` : ''}` : ''}<button data-h="nhan" aria-pressed="${!!L.s.nhan}">ABC Tên</button><span class="cc-co" title="Cỡ chữ tên điểm (bấm giữ để tăng / giảm nhanh)">Cỡ chữ <b data-cohien>${15 + (L.s.co == null ? 2 : L.s.co)}</b><button data-dm="nho" aria-label="Chữ nhỏ hơn">−</button><button data-dm="to" aria-label="Chữ to hơn">+</button></span>${W.CCHinh3D.coCao(L.s.m) ? `<button data-h="anCao" aria-pressed="${!L.s.anCao}" title="Bấm để ẩn / hiện đường cao (và trục) của hình">⊥ Đường cao</button>` : ''}<button data-h="fill" aria-pressed="${L.s.fill !== false}">▨ Tô màu</button><button data-h="chepanh">📋 Chép hình</button><button data-h="dup">⧉</button><button data-h="xoa">🗑</button><button data-h="xong">✓ Xong</button>`;
      const sel = b.querySelector('[data-td]'); if (sel) sel.onchange = e => { suaHinh(h => { h.td = e.target.value; if (h.td === '3d') h.t3 = []; if (h.td === 'khong') delete h.tach; else delete h.trai; }); thanhHinh(); if (e.target.value === '3d') { if (S.tool !== 'hinh') { S.toolTruoc = S.tool; chonTool('hinh'); } toast('Chạm lần lượt 3 điểm trên hình (đỉnh hoặc giữa cạnh) – thiết diện và diện tích hiện ra ngay.'); } };
    } else b.innerHTML = `<button data-h="dash" aria-pressed="${!!L.s.dash}">┄ Nét đứt</button>${d.p || d.cong === 'elip' ? `<button data-h="fill" aria-pressed="${!!L.s.fill}" title="Bấm 1 lần: tô màu mặc định · bấm tiếp: đổi màu">▨ Tô nền<i class="cc-fc" style="background:${L.s.fill ? (L.s.fc || '#22D1FD') : 'transparent'}"></i></button>` : ''}${d.p || d.seg || d.cong === 'elip' ? `<button data-h="nhan" aria-pressed="${!!L.s.nhan}" title="Bật tên đỉnh – chạm vào tên để đổi tên, kéo tên để dời chỗ">${d.cong ? 'Tâm O' : 'ABC Tên đỉnh'}</button>` : ''}${L.s.nhan && (d.p || d.seg) ? '<span class="cc-co" title="Cỡ chữ tên điểm (bấm giữ để tăng / giảm nhanh)">Cỡ chữ <b data-cohien>' + (15 + (L.s.co == null ? 2 : L.s.co)) + '</b><button data-dm="nho" aria-label="Chữ nhỏ hơn">−</button><button data-dm="to" aria-label="Chữ to hơn">+</button></span>' : ''}${L.s.nhan && L.s.lo && L.s.lo.some(Boolean) ? '<button data-tdong title="Đưa các tên đỉnh về chỗ tự động tránh nét">↺ Tên tự động</button>' : ''}<button data-h="chepanh">📋 Chép hình</button><button data-h="dup">⧉ Nhân đôi</button><button data-h="xoa">🗑 Xoá</button><button data-h="xong">✓ Xong</button>`;
    // vị trí: dưới hình
    const { r, f: fk } = tiLeMH(L.pg), sc = scOf(L.pg) * fk, pts = W.CCHinh.HINH[L.s.k].seg ? [[L.s.x1, L.s.y1], [L.s.x2, L.s.y2]] : [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const c = Math.cos(L.s.r || 0), n = Math.sin(L.s.r || 0), lx = u * L.s.a, ly = v * L.s.b; return [L.s.cx + lx * c - ly * n, L.s.cy + lx * n + ly * c]; });
    const yMax = Math.max(...pts.map(p => p[1])) * sc + r.top + 14, xMin = Math.min(...pts.map(p => p[0])) * sc + r.left;
    b.style.left = Math.max(8, Math.min(W.innerWidth - 470, xMin)) + 'px'; b.style.top = Math.max(8, Math.min(W.innerHeight - 52, yMax)) + 'px';
  }

  /* ---------- ảnh: chụp hình, vùng chọn ---------- */
  function anhHinh() {
    const f = O.fig(), d = DPR(), c = D.createElement('canvas'); c.width = f.width; c.height = f.height; const x = c.getContext('2d');
    x.drawImage(f, 0, 0);     // bản 162: nền TRONG SUỐT – dán sang GoodNotes chỉ còn nét hình
    const p0 = S.pages.find(p => p.p0); if (p0 && p0.strokes.length) { const fr = f.getBoundingClientRect(), mr = p0.live.getBoundingClientRect(), k = mr.width / p0.W, q = p0.base.width / p0.W; x.drawImage(p0.base, (fr.left - mr.left) / k * q, (fr.top - mr.top) / k * q, fr.width / k * q, fr.height / k * q, 0, 0, c.width, c.height); }
    return c;
  }
  function anhDoiTuong(o, pg) {          // ảnh riêng 1 hình đã vẽ, nền trong suốt, cắt sát hình
    const sc = scOf(pg), pts = [].concat(...W.CCHinh.vien(o)).map(p => [p[0] * sc, p[1] * sc]), pad = 26 + (o.w || 0) * sc;
    let x0 = Math.min(...pts.map(p => p[0])) - pad, x1 = Math.max(...pts.map(p => p[0])) + pad, y0 = Math.min(...pts.map(p => p[1])) - pad, y1 = Math.max(...pts.map(p => p[1])) + pad;
    if (o.k !== 'k3d' && !W.CCHinh.HINH[o.k].seg && o.r) { /* hình xoay: lấy khung bao */ }
    const d = 2, c = D.createElement('canvas'); c.width = Math.max(2, Math.round((x1 - x0) * d)); c.height = Math.max(2, Math.round((y1 - y0) * d));
    const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, -x0 * d, -y0 * d); W.CCHinh.ve(x, o, sc); return c;
  }
  function anhNet(pg, a, b) {            // chỉ nét viết + hình trong vùng chọn, nền trong suốt
    const sc = scOf(pg), d = pg.base.width / pg.W, L = Math.min(a[0], b[0]) * sc, T = Math.min(a[1], b[1]) * sc, w = Math.max(4, Math.abs(b[0] - a[0]) * sc), h = Math.max(4, Math.abs(b[1] - a[1]) * sc);
    const c = D.createElement('canvas'); c.width = Math.round(w * d); c.height = Math.round(h * d); c.getContext('2d').drawImage(pg.base, L * d, T * d, w * d, h * d, 0, 0, c.width, c.height); return c;
  }
  let h2c = null;
  const napH2C = () => h2c || (h2c = new Promise((ok, no) => { if (W.html2canvas) return ok(W.html2canvas); const s = D.createElement('script'); s.src = '/assets/vendor/html2canvas.min.js'; s.onload = () => ok(W.html2canvas); s.onerror = no; D.head.appendChild(s); }));
  async function anhVung(pg, a, b) {
    const sc = pg.norm ? pg.W : 1, { r, f: fk } = tiLeMH(pg);
    const L = Math.min(a[0], b[0]) * sc * fk, T = Math.min(a[1], b[1]) * sc * fk, w = Math.max(4, Math.abs(b[0] - a[0]) * sc * fk), h = Math.max(4, Math.abs(b[1] - a[1]) * sc * fk);
    const f = await napH2C(), el = D.fullscreenElement || D.body;
    return f(el, { x: r.left + L + (el === D.body ? W.scrollX : 0), y: r.top + T + (el === D.body ? W.scrollY : 0), width: w, height: h, scale: DPR(), backgroundColor: '#ffffff', logging: false, useCORS: true,
      ignoreElements: e => e.classList && (e.classList.contains('cc-vtb') || e.classList.contains('cc-live') || e.classList.contains('cc-selbar') || e.classList.contains('cc-pop') || e.id === 'cctoast') });
  }
  const blobCua = c => new Promise(r => c.toBlob(r, 'image/png'));
  function chep(lay, ten) {
    let cv = null; const pc = Promise.resolve().then(lay).then(c => (cv = c));
    try { if (!navigator.clipboard || !W.ClipboardItem) throw new Error('khong');
      navigator.clipboard.write([new ClipboardItem({ 'image/png': pc.then(blobCua) })])
        .then(() => toast('Đã chép ảnh – dán vào GoodNotes, Word, Zalo… (Ctrl+V hoặc chạm giữ → Dán).'))
        .catch(() => pc.then(c => moAnh(c, ten)));
    } catch (e) { pc.then(c => moAnh(c, ten)); }
  }
  async function chiaSe(c, ten) {
    const b = await blobCua(c), f = new File([b], ten + '.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: ten }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    taiVe(c, ten);
  }
  function taiVe(c, ten) { const a = D.createElement('a'); a.href = c.toDataURL('image/png'); a.download = ten + '.png'; host().appendChild(a); a.click(); a.remove(); }
  function moAnh(c, ten) {
    const ov = D.createElement('div'); ov.className = 'cc-ov cc-pop'; const url = c.toDataURL('image/png');
    ov.innerHTML = `<div class="cc-md cc-anh"><h2>📷 ${ten}</h2><img src="${url}" alt="${ten}" draggable="true"><p class="cc-goiy">Máy tính: bấm <b>Sao chép</b> rồi Ctrl+V, hoặc kéo ảnh thả sang ứng dụng khác. iPad: <b>chạm giữ ảnh</b> rồi kéo sang GoodNotes (chia đôi màn hình), hoặc chọn Sao chép / Chia sẻ.</p>
      <div class="cc-mb"><button data-a="chep">📋 Sao chép</button><button data-a="chia">📤 Chia sẻ</button><button data-a="tai">⬇ Tải về</button><button class="vang" data-a="dong">Xong</button></div></div>`;
    host().appendChild(ov);
    $('img', ov).addEventListener('dragstart', e => { try { e.dataTransfer.setData('DownloadURL', `image/png:${ten}.png:${url}`); } catch (er) {} });
    ov.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (e.target === ov || (b && b.dataset.a === 'dong')) { ov.remove(); return; } if (!b) return;
      if (b.dataset.a === 'chep') { if (!navigator.clipboard || !W.ClipboardItem) { toast('Trình duyệt chưa cho chép ảnh – thầy cô chạm giữ / chuột phải vào ảnh → Sao chép.'); return; }
        navigator.clipboard.write([new ClipboardItem({ 'image/png': blobCua(c) })]).then(() => toast('Đã chép ảnh – dán sang GoodNotes, Word, Zalo…')).catch(() => toast('Chưa chép được – thầy cô chạm giữ / chuột phải vào ảnh → Sao chép.')); }
      else if (b.dataset.a === 'chia') chiaSe(c, ten); else if (b.dataset.a === 'tai') taiVe(c, ten); });
  }
  function boVung() { S.vung = null; S.keoVung = null; const b = $('.cc-selbar:not(.cc-hbar)', host()); if (b) b.remove(); S.pages.forEach(p => { if (!S.sel || S.sel.pg !== p) clearLive(p); }); }
  function boChon() { boVung(); boHinh(); }
  function catTheo(c, cur) {      // vùng chọn tự do: chỉ giữ phần trong đường khoanh
    if (!cur.poly || cur.poly.length < 3) return c; const [a, b] = [cur.a, cur.b], x = c.getContext('2d'), kx = c.width / Math.max(1e-9, b[0] - a[0]), ky = c.height / Math.max(1e-9, b[1] - a[1]);
    x.save(); x.globalCompositeOperation = 'destination-in'; x.beginPath(); cur.poly.forEach((q, i) => { const X = (q[0] - a[0]) * kx, Y = (q[1] - a[1]) * ky; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.fill(); x.restore(); return c;
  }
  /* =====================================================================
     BẢN 174 – VÙNG CHỌN THÀNH KHỐI: khoanh (tự do / chữ nhật) → mọi nét + hình trong vùng được chọn;
     kéo trong vùng để di chuyển cả khối, ⧉ nhân bản, 🗑 xoá (có hoàn tác). Xoá theo vùng: khoanh → hỏi Xoá / Không.
     ===================================================================== */
  const trongDG = (P, q) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > q[1]) !== (yj > q[1]) && q[0] < (xj - xi) * (q[1] - yi) / ((yj - yi) || 1e-12) + xi) c = !c; } return c; };
  const daGiacVung = cur => cur.poly && cur.poly.length > 2 ? cur.poly : [[cur.a[0], cur.a[1]], [cur.b[0], cur.a[1]], [cur.b[0], cur.b[1]], [cur.a[0], cur.b[1]]];
  const diemNet = s => s.t === 'hinh' ? (W.CCHinh.HINH[s.k] && W.CCHinh.HINH[s.k].seg ? [[s.x1, s.y1], [s.x2, s.y2]] : [[s.cx, s.cy]]) : (s.t === 'tayvung' || s.t === 'phu') ? s.poly : s.p;
  function trongVung(v, q) { return trongDG(v.poly, q); }
  function taoVung(pg, cur) {
    const poly = daGiacVung(cur), ds = pg.strokes.filter(s => { if (s.t === 'tayxoa' || s.t === 'tayvung' || s.t === 'phu') return false; const P = diemNet(s); if (!P || !P.length) return false; const k = P.filter(q => trongDG(poly, q)).length; return s.t === 'hinh' ? k >= Math.max(1, Math.ceil(P.length / 2)) : k >= Math.max(1, P.length * 0.5); });
    return { pg, poly: poly.map(q => q.slice()), ds, cur };
  }
  function dichNet(s, dx, dy) { const o = Object.assign({}, s);
    if (s.t === 'hinh') { if (W.CCHinh.HINH[s.k] && W.CCHinh.HINH[s.k].seg) { o.x1 += dx; o.y1 += dy; o.x2 += dx; o.y2 += dy; } else if (o.q && W.CCMH) W.CCMH.dichMH(o, dx, dy); else { o.cx += dx; o.cy += dy; } if (o.diem) o.diem = o.diem.map(q => [q[0] + dx, q[1] + dy]); }
    else if (s.t === 'tayvung') o.poly = s.poly.map(q => [q[0] + dx, q[1] + dy]); else o.p = s.p.map(q => { const r = q.slice(); r[0] += dx; r[1] += dy; return r; }); return o; }
  /* ===== BẢN 177 (việc 4): KÉO CẢ KHỐI VÙNG CHỌN ĐI BẤT KỲ ĐÂU (kể cả sang trang khác) =====
     • Khối gồm: mọi nét viết, hình, nhãn, ảnh nằm (phần lớn) trong vùng + chữ in sẵn của trang PDF / ảnh trong vùng.
     • Trong lúc kéo: cả khối bay theo tay (thấy rõ toàn bộ), thả ở trang nào thì nằm ở trang đó.
     • Nét viết vẫn là nét (sửa, tẩy được); phần chữ in của trang PDF thành 1 ảnh di chuyển được, chỗ cũ để trắng. Hoàn tác (Ctrl+Z) được. */
  function vungChu(pg, poly) {      // khung bao (đơn vị trang) của đa giác vùng
    const xs = poly.map(q => q[0]), ys = poly.map(q => q[1]); return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
  }
  function anhKhoi(pg, v, coNen, maxPx) {      // ảnh của cả khối (nền trang trong vùng + các nét được chọn), cắt theo đường khoanh
    const sc = scOf(pg), B = vungChu(pg, v.poly), w = Math.max(4, (B.x1 - B.x0) * sc), h = Math.max(4, (B.y1 - B.y0) * sc);
    let d = Math.min(3, pg.base.width / Math.max(1, pg.W)); if (maxPx && w * h * d * d > maxPx) d = Math.max(0.5, Math.sqrt(maxPx / (w * h)));      // bản 178: iPad giới hạn bộ nhớ canvas → ảnh khối quá lớn bị TRẮNG khi kéo
    const c = D.createElement('canvas'); c.width = Math.round(w * d); c.height = Math.round(h * d); const x = c.getContext('2d');
    x.save(); x.scale(d, d); x.beginPath(); v.poly.forEach((q, i) => { const X = (q[0] - B.x0) * sc, Y = (q[1] - B.y0) * sc; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.clip();
    if (coNen) { const k = pg.bg.width / Math.max(1, pg.W); x.drawImage(pg.bg, B.x0 * sc * k, B.y0 * sc * k, w * k, h * k, 0, 0, w, h); }
    x.translate(-B.x0 * sc, -B.y0 * sc); v.ds.forEach(s => { try { veNet(x, pg, s); } catch (e) { } }); x.restore();
    return { c, B, w, h };
  }
  function anhNenVung(pg, poly) {      // chỉ phần nền (chữ in của trang PDF / ảnh) trong vùng → ảnh PNG
    const sc = scOf(pg), B = vungChu(pg, poly), w = Math.max(4, (B.x1 - B.x0) * sc), h = Math.max(4, (B.y1 - B.y0) * sc), k = pg.bg.width / Math.max(1, pg.W);
    const c = D.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext('2d');
    x.beginPath(); poly.forEach((q, i) => { const X = (q[0] - B.x0) * sc * k, Y = (q[1] - B.y0) * sc * k; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.closePath(); x.clip();
    x.drawImage(pg.bg, B.x0 * sc * k, B.y0 * sc * k, w * k, h * k, 0, 0, c.width, c.height); return { src: c.toDataURL('image/png'), w: c.width, h: c.height, B };
  }
  function batDauKeoVung(pg, q, e) {
    const v = S.vung; if (!v) return; const coNen = !!pg.img;      // trang PDF / ảnh: mang theo cả chữ in trong vùng
    const { c, B } = anhKhoi(pg, v, coNen, 2.4e6), { r, f } = tiLeMH(pg), k = scOf(pg) * f;
    const g = c; g.className = 'cc-khoibay';      // bản 178: dùng luôn ảnh khối (không nhân đôi canvas) – khối luôn hiện trong lúc kéo
    const L = r.left + B.x0 * k, T = r.top + B.y0 * k; g.style.left = L + 'px'; g.style.top = T + 'px'; g.style.width = (B.x1 - B.x0) * k + 'px'; g.style.height = (B.y1 - B.y0) * k + 'px'; host().appendChild(g);
    const truoc = pg.strokes.slice(), conLai = truoc.filter(s => !v.ds.includes(s));
    pg.strokes = coNen ? conLai.concat([{ t: 'phu', poly: v.poly.map(z => z.slice()), p: [], w: 0 }]) : conLai; veLai(pg); clearLive(pg);
    S.keoVung = { pg, truoc, coNen, B, g, L, T, x0: e ? e.clientX : L, y0: e ? e.clientY : T, X: e ? e.clientX : L, Y: e ? e.clientY : T, k };
    if (v.bar) v.bar.style.display = 'none';
    // tự cuộn khi kéo khối tới sát mép trên / dưới màn hình (để thả sang trang khác)
    S.keoVung.cuon = setInterval(() => { const K2 = S.keoVung; if (!K2) return; const H = W.innerHeight, tren = 130, duoi = H - 70;
      const v2 = K2.Y < tren ? -Math.min(40, (tren - K2.Y) * 0.5 + 6) : K2.Y > duoi ? Math.min(40, (K2.Y - duoi) * 0.5 + 6) : 0; if (v2) { W.scrollBy(0, v2); keoVung(pg, null, { clientX: K2.X, clientY: K2.Y }); } }, 30);
  }
  function keoVung(pg, q, e) { const K = S.keoVung; if (!K || !e) return; K.X = e.clientX; K.Y = e.clientY; K.g.style.transform = `translate(${K.X - K.x0}px,${K.Y - K.y0}px)`;
    const tg = trangTaiDiem(K.X, K.Y); S.pages.forEach(p => p.box && p.box.classList.toggle('cc-thadich', p === tg && tg !== K.pg)); }
  function trangTaiDiem(X, Y) { let tot = null, dt = 1e18; S.pages.forEach(p => { if (!p.live) return; const r = p.live.getBoundingClientRect(); if (r.width < 10) return;
    const dx = X < r.left ? r.left - X : X > r.right ? X - r.right : 0, dy = Y < r.top ? r.top - Y : Y > r.bottom ? Y - r.bottom : 0, d = dx * dx + dy * dy; if (d < dt) { dt = d; tot = p; } }); return tot; }
  function thaVung(pg0) {
    const K = S.keoVung; S.keoVung = null; if (!K) return; clearInterval(K.cuon); const v = S.vung, src = K.pg; K.g.remove(); S.pages.forEach(p => p.box && p.box.classList.remove('cc-thadich'));
    const dX = K.X - K.x0, dY = K.Y - K.y0;
    if (Math.abs(dX) + Math.abs(dY) < 3) { src.strokes = K.truoc; veLai(src); veKhungVung(src); if (v && v.bar) v.bar.style.display = ''; return; }      // chỉ chạm, không kéo
    let tg = trangTaiDiem(K.X, K.Y) || src; if (tg.ngu) ngu(tg, false);
    const r1 = tg.live.getBoundingClientRect(), k1 = scOf(tg) * (r1.width / (tg.W || r1.width)), ti = K.k / k1;      // ti: đổi kích thước giữa 2 trang
    const L0 = K.L + dX, T0 = K.T + dY;      // góc trên trái của khối trên màn hình sau khi thả
    const doi = q => [(L0 + (q[0] - K.B.x0) * K.k - r1.left) / k1, (T0 + (q[1] - K.B.y0) * K.k - r1.top) / k1];
    const dich = s => { const o = Object.assign({}, s);
      if (s.t === 'hinh') { if (W.CCHinh.HINH[s.k] && W.CCHinh.HINH[s.k].seg) { [o.x1, o.y1] = doi([s.x1, s.y1]); [o.x2, o.y2] = doi([s.x2, s.y2]); } else if (o.q && W.CCMH) W.CCMH.bienDoi(o, doi, ti); else { [o.cx, o.cy] = doi([s.cx, s.cy]); if (o.a != null) o.a = s.a * ti; if (o.b != null) o.b = s.b * ti; }
        if (o.diem) o.diem = s.diem.map(doi); if (o.w) o.w = s.w * ti; }
      else if (s.t === 'tayvung' || s.t === 'phu') o.poly = s.poly.map(doi);
      else { o.p = s.p.map(q => { const r = q.slice(), z = doi(q); r[0] = z[0]; r[1] = z[1]; return r; }); if (o.w) o.w = s.w * ti; }
      DEM.delete(o); return o; };
    const daMang = new Set(v.ds.map(s => s.id).filter(Boolean));
    const moi = v.ds.map(dich).map(o => { if (o.lk) { const lk = o.lk.filter(L => daMang.has(L.id)); if (lk.length) o.lk = lk; else delete o.lk; } return o; }), poly1 = v.poly.map(doi);
    let nenObj = null;
    if (K.coNen) { const a = anhNenVung(src, v.poly), B1 = vungChu(tg, poly1); nenObj = W.CCHinh.taoObj({ src: a.src, w: a.w, h: a.h }, (B1.x0 + B1.x1) / 2, (B1.y0 + B1.y1) / 2, B1.x1 - B1.x0, false); }
    // hoàn tác: ghi lại trạng thái gốc của cả 2 trang
    const nowSrc = src.strokes; src.strokes = K.truoc; ghiLS(tg === src ? [src] : [src, tg]); src.strokes = nowSrc;
    tg.strokes = tg.strokes.concat(nenObj ? [nenObj] : [], moi);
    if (tg !== src) { const conLai = new Set(moi.map(s => s.id).filter(Boolean)); src.strokes = src.strokes.map(s => s.lk && s.lk.some(L => conLai.has(L.id)) ? (() => { const o = Object.assign({}, s), lk = s.lk.filter(L => !conLai.has(L.id)); if (lk.length) o.lk = lk; else delete o.lk; return o; })() : s); }
    capNhatCon(src); if (tg !== src) capNhatCon(tg);
    veLai(src); if (tg !== src) veLai(tg);
    S.vung = { pg: tg, poly: poly1, ds: (nenObj ? [nenObj] : []).concat(moi), cur: v.cur, bar: v.bar }; veKhungVung(tg);
    if (v.bar) { v.bar.style.display = ''; const B1 = vungChu(tg, poly1); v.bar.style.left = Math.max(8, Math.min(W.innerWidth - 330, r1.left + B1.x0 * k1)) + 'px'; v.bar.style.top = Math.min(W.innerHeight - 50, r1.top + B1.y1 * k1 + 8) + 'px'; }
    if (tg !== src) toast("Đã chuyển khối sang trang khác.");
  }
  function veKhungVung(pg) { const v = S.vung; if (!v) return; const x = pg.live.getContext('2d'), sc = scOf(pg); clearLive(pg); x.save(); x.setLineDash([6, 4]); x.strokeStyle = '#1565c0'; x.lineWidth = 1.6; x.fillStyle = 'rgba(21,101,192,.07)'; x.beginPath(); v.poly.forEach((q, i) => i ? x.lineTo(q[0] * sc, q[1] * sc) : x.moveTo(q[0] * sc, q[1] * sc)); x.closePath(); x.fill(); x.stroke(); x.restore(); }
  function nhanVung(pg) { const v = S.vung; if (!v || !v.ds.length) { toast('Vùng này chưa có nét hay hình nào.'); return; } const o = 24 / scOf(pg); ghiLS([pg]); const moi = moiChoBanSao(v.ds).map(s => dichNet(s, o, o)); pg.strokes = pg.strokes.concat(moi); v.ds = moi; v.poly = v.poly.map(z => [z[0] + o, z[1] + o]); veLai(pg); veKhungVung(pg); thaVung(pg); toast('Đã nhân bản – kéo trong khung xanh để đưa bản mới đi chỗ khác.'); }
  function xoaVung(pg, cur) {
    const poly = daGiacVung(cur); ghiLS([pg]);
    pg.strokes = pg.strokes.filter(s => { if (s.t === 'tayxoa' || s.t === 'phu') return true; const P = diemNet(s); if (!P || !P.length) return true; const k = P.filter(q => trongDG(poly, q)).length; return s.t === 'hinh' ? k < Math.max(1, P.length / 2) : k < P.length; });
    pg.strokes.push({ t: 'tayvung', poly: poly.map(q => q.slice()), w: 0, p: [] }); veLai(pg); clearLive(pg);
  }
  function hoiXoaVung(pg, cur) {
    const sc = pg.norm ? pg.W : 1; if (Math.abs(cur.b[0] - cur.a[0]) * sc < 6 || Math.abs(cur.b[1] - cur.a[1]) * sc < 6) { boChon(); return; }
    S.cur = cur; veSong(pg); S.cur = null;
    const { r, f: fk } = tiLeMH(pg), bar = D.createElement('div'); bar.className = 'cc-selbar'; bar.innerHTML = '<b style="padding:0 6px">Xoá vùng đã khoanh?</b><button data-s="co" class="do">🗑 Xoá</button><button data-s="khong">Không</button>';
    bar.style.left = Math.max(8, Math.min(W.innerWidth - 300, r.left + Math.min(cur.a[0], cur.b[0]) * sc * fk)) + 'px'; bar.style.top = Math.min(W.innerHeight - 50, r.top + Math.max(cur.a[1], cur.b[1]) * sc * fk + 8) + 'px'; host().appendChild(bar);
    bar.onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; if (b.dataset.s === 'co') xoaVung(pg, cur); boChon(); };
  }

  /* =====================================================================
     BẢN 174 – NHẬN DẠNG HÌNH: vẽ 1 nét rồi GIỮ BÚT ~0,5 giây → tự thành đoạn thẳng, đường tròn, elip, tam giác, tứ giác
     ===================================================================== */
  function giuBut(pg, e) {
    if (S.cur && S.cur.t === 'hl' && !S.cur.thang && !S.cur.ngang) {      // bản 367: tô sáng – giữ bút 0,5 s thì thành nét thẳng
      const L = S.cur.p[S.cur.p.length - 1]; if (S.giuQ && Math.hypot(L[0] - S.giuQ[0], L[1] - S.giuQ[1]) * scOf(pg) < 4) return;
      S.giuQ = L; clearTimeout(S.giuH); S.giuH = setTimeout(() => { const c = S.cur; if (!c || c.t !== 'hl' || S.pg !== pg) return; const A = c.p[0], Z = c.p[c.p.length - 1];
        if (Math.hypot(Z[0] - A[0], Z[1] - A[1]) * scOf(pg) < 12) return; c.thang = 1; let y = Z[1]; if (Math.abs(Z[1] - A[1]) < Math.abs(Z[0] - A[0]) * 0.07) y = A[1];
        c.p = [A, [Z[0], y]]; veSong(pg); toast('✨ Tô sáng thẳng – kéo tiếp để chỉnh độ dài'); }, 500); return; }
    if (!S.cur || (S.cur.t !== 'but' && S.cur.t !== 'dut') || S.cur.nd || (S.cur.t === 'but' && BUT_DB[S.cur.b])) return;
    const L = S.cur.p[S.cur.p.length - 1]; if (S.giuQ && Math.hypot(L[0] - S.giuQ[0], L[1] - S.giuQ[1]) * scOf(pg) < 4) return;
    S.giuQ = L; clearTimeout(S.giuH); S.giuH = setTimeout(() => { if (!S.cur || S.pg !== pg) return; const nd = nhanDang(S.cur.p, scOf(pg)); if (!nd) return; S.cur.nd = nd.p; S.cur.p = nd.p; S.cur.ndTen = nd.ten; batDinh(pg, S.cur); veSong(pg); toast('✨ ' + nd.ten); }, 500);
  }
  /* ===== BẢN 175 (việc 27): BẮT DÍNH ĐIỂM + TỰ TÔ ĐA GIÁC KÍN =====
     • Đoạn thẳng / đa giác vừa nắn (giữ bút 0,5 s) hoặc nét đứt: đầu mút gần đỉnh có sẵn (≤ 16 px) → dính đúng vào đỉnh đó;
       gần một cạnh có sẵn (≤ 12 px) → nằm đúng trên cạnh ("điểm con" trên đoạn).
     • Các đoạn nối đầu – đuôi khép kín (≤ 8 cạnh) hoặc đa giác nắn sẵn → tự tô màu nền nhạt (nằm dưới nét).
     • Tẩy chạm vào trong vùng tô → xoá vùng tô đó. */
  /* ===== BẢN 177 (việc 15): ĐIỂM CON TRƯỢT THEO HÌNH GỐC =====
     Khi đầu mút đoạn thẳng / chấm bút / đỉnh đa giác DÍNH vào một hình (đoạn, đa giác, đường tròn, elip, hình 2D có sẵn, nét đã nắn),
     máy ghi "liên kết": điểm đó là đỉnh j của hình gốc, hoặc nằm trên cạnh j ở tỉ lệ t, hoặc toạ độ chuẩn (u, v) trong hình 2D.
     Kéo / phóng to / xoay hình gốc → mọi điểm con tự tính lại → luôn nằm đúng trên hình (cả chuỗi con của con).
     Cầm đúng điểm con (công cụ 2D △) kéo đi → điểm TRƯỢT dọc theo cạnh / đường tròn của hình gốc. */
  const idMoi = () => 'n' + Date.now().toString(36).slice(-4) + Math.random().toString(36).slice(2, 7);
  const moc = s => s.id || (s.id = idMoi());
  const hinh2D = s => s && s.t === 'hinh' && s.k !== 'k3d' && W.CCHinh.HINH[s.k] && !W.CCHinh.HINH[s.k].obj;
  function chuanUV(P, X, Y) { const l = W.CCHinh.toL(P, X, Y), d = W.CCHinh.HINH[P.k]; let u = l[0] / (P.a || 1), v = -l[1] / (P.b || 1); if (d.cong === 'elip' || d.cong === 'elipnd') { const L = Math.hypot(u, v) || 1; u /= L; v /= L; } return [u, v]; }
  /* bản 189: các cạnh (theo chỉ số đỉnh) của hình 2D có đỉnh: đa giác → khép kín; hình không gian kéo đỉnh (kg) → danh sách cạnh riêng */
  function canhH(P) { const d = W.CCHinh.HINH[P.k] || {}, n = (P.pp || d.p || []).length; if (d.kg) return d.kg.e.map(e => [e[0], e[1]]); return Array.from({ length: n }, (_, i) => [i, (i + 1) % n]); }
  const dinhH = P => (P.pp || (W.CCHinh.HINH[P.k] || {}).p || []).map(([u, v]) => W.CCHinh.toW(P, u, v));
  const K3C = new Map();
  function dd3(P) { const k = [P.m, P.yaw, P.pitch, P.cx, P.cy, P.a, P.b, P.r].join('|'); let o = K3C.get(k); if (!o) { o = W.CCHinh3D.diemChon(P, 1); if (K3C.size > 60) K3C.clear(); K3C.set(k, o); } return o; }
  const la3dDD = P => P && P.t === 'hinh' && P.k === 'k3d' && /^(chop|lt|cut)|hhcn|lapphuong|hinhhop/.test(P.m || '');
  function viTriLk(L, map) { const P = map[L.id]; if (!P) return null;
    if (L.k === 'hv') { const D0 = dinhH(P)[L.j]; return D0 ? [D0[0], D0[1]] : null; }
    if (L.k === 'he') { const E = canhH(P)[L.j], V = dinhH(P); if (!E || !V[E[0]] || !V[E[1]]) return null; const a = V[E[0]], b = V[E[1]]; return [a[0] + (b[0] - a[0]) * L.t, a[1] + (b[1] - a[1]) * L.t]; }
    if (L.k === 'k3') { const q = la3dDD(P) && dd3(P)[L.n]; return q ? [q[0], q[1]] : null; }
    if (L.k === 'k3e') { const o = la3dDD(P) ? dd3(P) : {}, a = o[L.a], b = o[L.b]; return a && b ? [a[0] + (b[0] - a[0]) * L.t, a[1] + (b[1] - a[1]) * L.t] : null; }
    if (L.k === 'p') return P.p && P.p[L.j] ? [P.p[L.j][0], P.p[L.j][1]] : null;
    if (L.k === 'e') { const a = P.p && P.p[L.j], b = P.p && P.p[L.j + 1]; return a && b ? [a[0] + (b[0] - a[0]) * L.t, a[1] + (b[1] - a[1]) * L.t] : null; }
    if (L.k === 's') return P.x1 == null ? null : [P.x1 + (P.x2 - P.x1) * L.t, P.y1 + (P.y2 - P.y1) * L.t];
    if (L.k === 'h') return P.cx == null ? null : W.CCHinh.toW(P, L.u, L.v);
    return null; }
  function capNhatCon(pg) {      // → true nếu có điểm con thay đổi
    let doi = false;
    for (let lap = 0; lap < 4; lap++) {
      const map = {}; pg.strokes.forEach(s => { if (s.id) map[s.id] = s; }); let co = false;
      pg.strokes = pg.strokes.map(s => { if (s.lk1 && s.t === 'hinh') { const q = viTriLk(s.lk1, map); if (!q || (Math.abs(q[0] - s.cx) < 1e-9 && Math.abs(q[1] - s.cy) < 1e-9)) return s; co = true; const o = Object.assign({}, s, { cx: q[0], cy: q[1] }); if (S.sel && S.sel.s === s) S.sel.s = o; return o; }      // bản 367: điểm gắn trên đường
        if (!s.lk || !s.lk.length || !s.p) return s; let moi = null;
        s.lk.forEach(L => { const q = viTriLk(L, map), src = moi || s, cu = src.p[L.i]; if (!q || !cu || (Math.abs(cu[0] - q[0]) < 1e-9 && Math.abs(cu[1] - q[1]) < 1e-9)) return;
          if (!moi) moi = Object.assign({}, s, { p: s.p.map(z => z.slice()) }); moi.p[L.i][0] = q[0]; moi.p[L.i][1] = q[1];
          if (L.kin) { const n = moi.p.length - 1; moi.p[n][0] = q[0]; moi.p[n][1] = q[1]; } });
        if (moi) { co = true; DEM.delete(moi); if (S.vung && S.vung.ds) { const i = S.vung.ds.indexOf(s); if (i >= 0) S.vung.ds[i] = moi; } } return moi || s; });
      if (!co) break; doi = true;
    }
    return doi;
  }
  function moiChoBanSao(ds) {      // nhân bản: bản sao có mã mới, liên kết trỏ vào bản sao của hình gốc (nếu cũng được nhân bản)
    const doiMa = {}; ds.forEach(s => { if (s.id) doiMa[s.id] = idMoi(); });
    return ds.map(s => { const o = Object.assign({}, s); if (s.id) o.id = doiMa[s.id]; if (s.lk1) { if (doiMa[s.lk1.id]) o.lk1 = Object.assign({}, s.lk1, { id: doiMa[s.lk1.id] }); else delete o.lk1; } if (s.lk) { o.lk = s.lk.filter(L => doiMa[L.id]).map(L => Object.assign({}, L, { id: doiMa[L.id] })); if (!o.lk.length) delete o.lk; } return o; });
  }
  /* điểm con gần chỗ chạm (để kéo trượt) */
  function timConTai(pg, q, tol) {
    let tot = null, dt = tol;
    pg.strokes.forEach(s => (s.lk || []).forEach(L => { if (L.k === 'p' || L.k === 'hv' || L.k === 'k3') return; const p = s.p && s.p[L.i]; if (!p) return; const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < dt) { dt = d; tot = { s, L }; } }));
    return tot;
  }
  function truotCon(pg, C, q) {      // kéo điểm con: chiếu lên hình gốc rồi cập nhật tham số liên kết
    const map = {}; pg.strokes.forEach(s => { if (s.id) map[s.id] = s; }); const P = map[C.L.id]; if (!P) return;
    const chieu = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], LL = dx * dx + dy * dy; const t = LL ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / LL)) : 0; return { t, d: Math.hypot(a[0] + t * dx - q[0], a[1] + t * dy - q[1]), x: a[0] + t * dx, y: a[1] + t * dy }; };
    const L2 = chieuLk(P, C.L, q); if (!L2) return;
    const i = pg.strokes.indexOf(C.s); if (i < 0) return; const o = Object.assign({}, C.s, { lk: C.s.lk.map(L => L === C.L ? L2 : L) }); pg.strokes[i] = o; C.s = o; C.L = L2; capNhatCon(pg);
  }
  /* bản 367: chiếu điểm q lên hình gốc của liên kết L → liên kết mới (dùng cho điểm con trên nét và điểm gắn trên đường) */
  function chieuLk(P, L, q) {
    const chieu = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], LL = dx * dx + dy * dy; const t = LL ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / LL)) : 0; return { t, d: Math.hypot(a[0] + t * dx - q[0], a[1] + t * dy - q[1]), x: a[0] + t * dx, y: a[1] + t * dy }; };
    const L2 = Object.assign({}, L);
    if (L2.k === 'e') { let tot = null; for (let j = 0; j + 1 < P.p.length; j++) { const r = chieu(P.p[j], P.p[j + 1]); if (!tot || r.d < tot.d) tot = Object.assign(r, { j }); } if (!tot) return; L2.j = tot.j; L2.t = tot.t; }
    else if (L2.k === 's') L2.t = chieu([P.x1, P.y1], [P.x2, P.y2]).t;
    else if (L2.k === 'he') { const V = dinhH(P); let tot = null; canhH(P).forEach(([a, b], j) => { if (!V[a] || !V[b]) return; const r = chieu(V[a], V[b]); if (!tot || r.d < tot.d) tot = Object.assign(r, { j }); }); if (!tot) return; L2.j = tot.j; L2.t = tot.t; }
    else if (L2.k === 'k3e') { if (!la3dDD(P)) return; let tot = null; W.CCHinh3D.canhChon(P, 1).forEach(E => { const r = chieu(E.A, E.B); if (!tot || r.d < tot.d) tot = Object.assign(r, { E }); }); if (!tot) return; L2.a = tot.E.a; L2.b = tot.E.b; L2.t = tot.t; }
    else if (L2.k === 'h') { let tot = null; W.CCHinh.vien(P).forEach(pl => { for (let j = 0; j + 1 < pl.length; j++) { const r = chieu(pl[j], pl[j + 1]); if (!tot || r.d < tot.d) tot = r; } }); if (!tot) return null; [L2.u, L2.v] = chuanUV(P, tot.x, tot.y); }
    else return null;
    return L2;
  }
  const laCanh = s => !!s && ((s.t === 'dut' && s.p.length === 2) || (!!s.nd && !!s.ndTen && !/tròn|Elip/.test(s.ndTen)));
  const canhCua = s => { const P = s.p, r = []; for (let i = 1; i < P.length; i++) r.push([P[i - 1], P[i]]); return r; };
  function ungVien(pg, cur) {
    const khac = pg.strokes.filter(s => s !== cur && laCanh(s)), hinh = pg.strokes.filter(s => s !== cur && hinh2D(s));
    const dinh = [], canh = [];      // dinh: {q, lk}  ·  canh: {a, b, lk(t)}
    khac.forEach(s => { const P = s.p, kin = P.length > 3 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 1e-9; P.forEach((q, j) => { if (!(kin && j === P.length - 1)) dinh.push({ q, lk: { id: s, k: 'p', j } }); });
      for (let j = 0; j + 1 < P.length; j++) canh.push({ a: P[j], b: P[j + 1], lk: t => ({ id: s, k: 'e', j, t }) }); });
    hinh.forEach(H => { const d = W.CCHinh.HINH[H.k];
      if (d.seg) { dinh.push({ q: [H.x1, H.y1], lk: { id: H, k: 's', t: 0 } }, { q: [H.x2, H.y2], lk: { id: H, k: 's', t: 1 } }); canh.push({ a: [H.x1, H.y1], b: [H.x2, H.y2], lk: t => ({ id: H, k: 's', t }) }); return; }
      if (d.p) { const V = dinhH(H); V.forEach((q, j) => dinh.push({ q, lk: { id: H, k: 'hv', j } }));      // bản 189: đỉnh theo chỉ số (đúng cả khi đã kéo đỉnh)
        canhH(H).forEach(([a, b], j) => { if (V[a] && V[b]) canh.push({ a: V[a], b: V[b], lk: t => ({ id: H, k: 'he', j, t }) }); });
        if (d.tam || d.truc) dinh.push({ q: W.CCHinh.toW(H, 0, 0), lk: { id: H, k: 'h', u: 0, v: 0 } }); return; }
      if (d.tam || d.truc) dinh.push({ q: W.CCHinh.toW(H, 0, 0), lk: { id: H, k: 'h', u: 0, v: 0 } });
      W.CCHinh.vien(H).forEach(pl => { for (let j = 0; j + 1 < pl.length; j++) canh.push({ a: pl[j], b: pl[j + 1], lk: (t, x, y) => { const [u, v] = chuanUV(H, x, y); return { id: H, k: 'h', u, v }; } }); }); });
    pg.strokes.forEach(H => { if (H === cur || !la3dDD(H)) return;      // bản 189: hình không gian 3D – đỉnh và cạnh (xoay hình thì đoạn vẽ thêm đi theo)
      const o = dd3(H); Object.keys(o).forEach(n => { if (/^[A-Z]'?$/.test(n)) dinh.push({ q: o[n], lk: { id: H, k: 'k3', n } }); });
      W.CCHinh3D.canhChon(H, 1).forEach(E => canh.push({ a: E.A, b: E.B, lk: t => ({ id: H, k: 'k3e', a: E.a, b: E.b, t }) })); });
    return { dinh, canh };
  }
  /* bản 189: điểm hút gần nhất (đỉnh ≤ 16 px, cạnh ≤ 12 px) – dùng khi đang kéo đoạn thẳng */
  function hutDT(pg, q) {
    const U = S.uv || ungVien(pg, null), px = 1 / (scOf(pg) * (tiLeMH(pg).f || 1)); let tot = null, dt = 16 * px;
    U.dinh.forEach(D0 => { const k = Math.hypot(D0.q[0] - q[0], D0.q[1] - q[1]); if (k < dt) { dt = k; tot = D0.q; } }); if (tot) return { q: tot.slice(), dinh: 1 };
    let tc = null, dc = 12 * px;
    U.canh.forEach(C => { const dx = C.b[0] - C.a[0], dy = C.b[1] - C.a[1], L = dx * dx + dy * dy; if (!L) return; const t = Math.max(0, Math.min(1, ((q[0] - C.a[0]) * dx + (q[1] - C.a[1]) * dy) / L)), x = C.a[0] + t * dx, y = C.a[1] + t * dy, k = Math.hypot(x - q[0], y - q[1]); if (k < dc) { dc = k; tc = [x, y]; } });
    return tc ? { q: tc } : null;
  }
  /* hướng cạnh mà điểm con đang nằm trên (để biết em kéo dọc cạnh hay kéo ra ngoài) */
  function huongCon(pg, C) {
    const map = {}; pg.strokes.forEach(s => { if (s.id) map[s.id] = s; }); const P = map[C.L.id], L = C.L; if (!P) return null; let a, b;
    if (L.k === 'e') { a = P.p[L.j]; b = P.p[L.j + 1]; } else if (L.k === 's') { a = [P.x1, P.y1]; b = [P.x2, P.y2]; }
    else if (L.k === 'he') { const E = canhH(P)[L.j], V = dinhH(P); if (E) { a = V[E[0]]; b = V[E[1]]; } }
    else if (L.k === 'k3e') { const o = dd3(P); a = o[L.a]; b = o[L.b]; }
    else if (L.k === 'h') { const q = viTriLk(L, map), q2 = viTriLk(Object.assign({}, L, { u: L.u * Math.cos(0.02) - L.v * Math.sin(0.02), v: L.u * Math.sin(0.02) + L.v * Math.cos(0.02) }), map); a = q; b = q2; }
    if (!a || !b) return null; const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1; return [dx / n, dy / n];
  }
  function batDinh(pg, cur) {
    const sc = scOf(pg), f = (tiLeMH(pg).f || 1), px = 1 / (sc * f), U = ungVien(pg, cur), dinh = U.dinh, canh = U.canh;
    if (!dinh.length && !canh.length) return;
    const n = cur.p.length, kin = n > 3 && Math.hypot(cur.p[0][0] - cur.p[n - 1][0], cur.p[0][1] - cur.p[n - 1][1]) < 1e-9;
    const chiSo = kin ? cur.p.slice(0, -1).map((_, i) => i) : (n <= 2 || laCanh(cur) ? cur.p.map((_, i) => i) : [0, n - 1]);
    const lk = [];
    chiSo.forEach(i => { const q = cur.p[i];
      let tot = null, dt = 16 * px; dinh.forEach(D0 => { const k = Math.hypot(D0.q[0] - q[0], D0.q[1] - q[1]); if (k < dt) { dt = k; tot = D0; } });
      if (tot) { q[0] = tot.q[0]; q[1] = tot.q[1]; lk.push(Object.assign({ i }, tot.lk, { id: moc(tot.lk.id) }, kin && i === 0 ? { kin: 1 } : {})); return; }
      let tc = null, dc = 12 * px;
      canh.forEach(C => { const dx = C.b[0] - C.a[0], dy = C.b[1] - C.a[1], L = dx * dx + dy * dy; if (!L) return;
        const t = Math.max(0, Math.min(1, ((q[0] - C.a[0]) * dx + (q[1] - C.a[1]) * dy) / L)), x = C.a[0] + t * dx, y = C.a[1] + t * dy, k = Math.hypot(x - q[0], y - q[1]); if (k < dc) { dc = k; tc = { x, y, C, t }; } });
      if (tc) { q[0] = tc.x; q[1] = tc.y; const L0 = tc.C.lk(tc.t, tc.x, tc.y); lk.push(Object.assign({ i }, L0, { id: moc(L0.id) }, kin && i === 0 ? { kin: 1 } : {})); }
    });
    if (kin) { cur.p[n - 1][0] = cur.p[0][0]; cur.p[n - 1][1] = cur.p[0][1]; }
    if (lk.length) cur.lk = lk; else delete cur.lk;
    DEM.delete(cur);
  }
  function tuTo(pg, cur) {
    if (!laCanh(cur) || cur.kd === 'mt1' || cur.kd === 'mt2') return false;
    const khoa = q => q[0].toFixed(5) + ',' + q[1].toFixed(5), mau = S.mauTo || '#22D1FD';
    const daTo = P => pg.strokes.some(v => v.t === 'vung' && v.p.length === P.length && P.every(q => v.p.some(w => khoa(w) === khoa(q))));
    const them = P => { if (P.length < 3 || daTo(P)) return false; const lkV = []; P.forEach((q, i) => { for (const s of pg.strokes) { if (!laCanh(s)) continue; const j = s.p.findIndex(z => khoa(z) === khoa(q)); if (j >= 0) { lkV.push({ i, id: moc(s), k: 'p', j }); break; } } });
      pg.strokes.unshift(Object.assign({ t: 'vung', c: mau, al: 0.28, p: P.map(q => [q[0], q[1]]) }, lkV.length ? { lk: lkV } : {})); toast('🎨 Đã tô đa giác kín – chạm tẩy vào trong vùng để bỏ tô.'); return true; };
    const n = cur.p.length;
    if (n > 3 && khoa(cur.p[0]) === khoa(cur.p[n - 1])) return them(cur.p.slice(0, -1));
    if (n !== 2) return false;
    // đồ thị các đoạn thẳng → đường ngắn nhất nối 2 đầu của đoạn mới (không đi qua đoạn mới)
    const ke = {}, toaDo = {};
    pg.strokes.forEach(s => { if (s === cur || !laCanh(s)) return; canhCua(s).forEach(([p, q]) => { const a = khoa(p), b = khoa(q); if (a === b) return; toaDo[a] = p; toaDo[b] = q; (ke[a] = ke[a] || []).push(b); (ke[b] = ke[b] || []).push(a); }); });
    const u = khoa(cur.p[0]), v = khoa(cur.p[1]); if (!ke[u] || !ke[v]) return false;
    const truoc = { [u]: null }, hang = [u];
    while (hang.length) { const a = hang.shift(); if (a === v) break; (ke[a] || []).forEach(b => { if (!(b in truoc)) { truoc[b] = a; hang.push(b); } }); }
    if (!(v in truoc)) return false;
    const duong = []; for (let a = v; a != null; a = truoc[a]) duong.push(toaDo[a]);
    return duong.length <= 8 ? them(duong) : false;
  }
  function nhanDang(P0, sc) {
    const P = P0.map(q => [q[0] * sc, q[1] * sc]); if (P.length < 6) return null;
    let len = 0; for (let i = 1; i < P.length; i++) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (len < 25) return null;
    const A = P[0], Z = P[P.length - 1], ch = Math.hypot(Z[0] - A[0], Z[1] - A[1]), ve = (Q, ten) => ({ ten, p: Q.map(q => [q[0] / sc, q[1] / sc, null, 0]) });
    const dLine = (q, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return Math.abs((q[0] - a[0]) * dy - (q[1] - a[1]) * dx) / L; };
    if (ch > len * 0.8) { const m = Math.max(...P.map(q => dLine(q, A, Z))); if (m < Math.max(6, ch * 0.08)) return ve([A, Z], 'Đoạn thẳng'); return null; }
    if (ch > len * 0.22) return null;      // chưa khép kín
    const rdp = (Q, eps) => { if (Q.length < 3) return Q; let k = 0, m = 0; for (let i = 1; i < Q.length - 1; i++) { const d = dLine(Q[i], Q[0], Q[Q.length - 1]); if (d > m) { m = d; k = i; } } return m > eps ? rdp(Q.slice(0, k + 1), eps).slice(0, -1).concat(rdp(Q.slice(k), eps)) : [Q[0], Q[Q.length - 1]]; };
    const xs = P.map(q => q[0]), ys = P.map(q => q[1]), diag = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    // elip / tròn: trục chính theo hiệp phương sai
    const cx = xs.reduce((a, b) => a + b) / P.length, cy = ys.reduce((a, b) => a + b) / P.length; let sxx = 0, syy = 0, sxy = 0; P.forEach(([x, y]) => { sxx += (x - cx) ** 2; syy += (y - cy) ** 2; sxy += (x - cx) * (y - cy); });
    const g = 0.5 * Math.atan2(2 * sxy, sxx - syy), c = Math.cos(g), s0 = Math.sin(g), U = P.map(([x, y]) => [(x - cx) * c + (y - cy) * s0, -(x - cx) * s0 + (y - cy) * c]);
    const a = Math.max(...U.map(u => Math.abs(u[0]))), b = Math.max(...U.map(u => Math.abs(u[1]))), loi = U.reduce((t, [u, v]) => t + Math.abs(Math.hypot(u / a, v / b) - 0.92), 0) / U.length;
    const goc = rdp(P.slice(0, -1).concat([P[0]]), diag * 0.09).slice(0, -1);
    if (goc.length === 3 || goc.length === 4) { const ok = goc.every((q, i) => Math.hypot(q[0] - goc[(i + 1) % goc.length][0], q[1] - goc[(i + 1) % goc.length][1]) > diag * 0.15); if (ok && loi > 0.06) return ve(goc.concat([goc[0]]), goc.length === 3 ? 'Tam giác' : 'Tứ giác'); }
    if (loi < 0.12) { const r = (a + b) / 2, tron = b / a > 0.82, A2 = tron ? r * 0.92 : a * 0.92, B2 = tron ? r * 0.92 : b * 0.92, Q = []; for (let i = 0; i <= 96; i++) { const t = 2 * Math.PI * i / 96, u = A2 * Math.cos(t), v = B2 * Math.sin(t); Q.push([cx + u * c - v * s0, cy + u * s0 + v * c]); } return ve(Q, tron ? 'Đường tròn' : 'Elip'); }
    if (goc.length >= 3 && goc.length <= 6) return ve(goc.concat([goc[0]]), 'Đa giác ' + goc.length + ' cạnh');
    return null;
  }
  /* ---------- 🔴 BÚT LAZE (bản 167): vệt sáng đỏ theo ngòi bút, nhấc bút là tắt ---------- */
  function veLaze(x, pg, P, al, khongDau) {
    const sc = pg.norm ? pg.W : 1, Q = muot(P.map(q => [q[0] * sc, q[1] * sc]), 1.5); x.save(); x.globalAlpha = al; x.lineCap = x.lineJoin = 'round';
    if (Q.length > 1) { x.beginPath(); Q.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]));
      x.shadowColor = 'rgba(255,0,0,.95)'; x.shadowBlur = 18; x.strokeStyle = 'rgba(255,30,30,.55)'; x.lineWidth = 10; x.stroke(); x.shadowBlur = 8; x.strokeStyle = 'rgba(255,60,60,.95)'; x.lineWidth = 4.5; x.stroke(); x.shadowBlur = 0; x.strokeStyle = 'rgba(255,240,240,.95)'; x.lineWidth = 1.6; x.stroke(); }
    if (khongDau) { x.restore(); return; }
    const L = Q[Q.length - 1]; x.shadowColor = 'rgba(255,0,0,1)'; x.shadowBlur = 22; x.fillStyle = '#ff2a2a'; x.beginPath(); x.arc(L[0], L[1], 6.5, 0, 7); x.fill(); x.shadowBlur = 0; x.fillStyle = '#fff'; x.beginPath(); x.arc(L[0], L[1], 2.4, 0, 7); x.fill(); x.restore();
  }
  /* nhấc bút: vệt laser vẫn giữ để viết tiếp; 3 giây không viết thêm mới mờ dần rồi tắt (bản 174) */
  function tatLaze(pg) { const L = S.lz; if (!L) return; clearTimeout(L.hen); clearLive(pg); const xx = pg.live.getContext('2d'), mine = L.ds.filter(d => d.pg === pg); mine.forEach((d, i) => veLaze(xx, pg, d.p, 1, i < mine.length - 1));
    L.hen = setTimeout(() => { const id = ++S.lazeTat, t0 = performance.now(), ds = L.ds.slice(), pgs = [...new Set(ds.map(d => d.pg))];
      const buoc = t => { if (S.lazeTat !== id) return; const al = 1 - (t - t0) / 450; pgs.forEach(p => { clearLive(p); if (al > 0) ds.filter(d => d.pg === p).forEach((d, i, a) => veLaze(p.live.getContext('2d'), p, d.p, al, i < a.length - 1)); });
        if (al > 0) requestAnimationFrame(buoc); else L.ds = []; }; requestAnimationFrame(buoc); }, 3000); }      // bản 174: nhấc bút 3 giây là tắt
  function moChon(pg, cur) {
    const sc = pg.norm ? pg.W : 1; if (Math.abs(cur.b[0] - cur.a[0]) * sc < 8 || Math.abs(cur.b[1] - cur.a[1]) * sc < 8) { boChon(); return; }
    S.cur = cur; veSong(pg); S.cur = null;
    const { r, f: fk } = tiLeMH(pg), bar = D.createElement('div'); bar.className = 'cc-selbar';
    S.vung = taoVung(pg, cur);
    bar.innerHTML = '<span class="cc-vgoi">✋ Kéo trong vùng để di chuyển</span><button data-s="nhan" title="Nhân bản cả khối (nét viết + hình) – kéo bản mới đi chỗ khác">⧉ Nhân bản</button><button data-s="xoa" title="Xoá mọi nét và hình trong vùng">🗑 Xoá</button><button data-s="giai" title="Gửi vùng đề này cho AI đọc và giải từng bước">🤖 Giải</button><button data-s="chepnet" title="Chỉ nét viết và hình đã vẽ – nền trong suốt (dán sang GoodNotes)">📋 Chép nét (nền trong suốt)</button><button data-s="chep" title="Chụp cả chữ, công thức, hình động trong vùng – nền trắng">📋 Chép cả nền</button><button data-s="chia">📤 Chia sẻ</button><button data-s="xem">🖼 Xem / tải</button><button data-s="huy" aria-label="Bỏ chọn">✕</button>';
    const bx = r.left + Math.min(cur.a[0], cur.b[0]) * sc * fk, by = r.top + Math.max(cur.a[1], cur.b[1]) * sc * fk + 8;
    bar.style.left = Math.max(8, Math.min(W.innerWidth - 330, bx)) + 'px'; bar.style.top = Math.min(W.innerHeight - 50, by) + 'px'; host().appendChild(bar);
    const lay = () => anhVung(pg, cur.a, cur.b).then(c => catTheo(c, cur));
    S.vung.bar = bar;
    bar.onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const k = b.dataset.s; if (k === 'huy') { boChon(); return; }
      if (k === 'xoa') { xoaVung(pg, S.vung && S.vung.cur || cur); boChon(); return; }
      if (k === 'nhan') { nhanVung(pg); return; }
      if (k === 'giai') { b.disabled = true; lay().then(c => { b.disabled = false; if (W.CCToan174) { W.CCToan174.gan({ host, chen: chenObj, toast }); W.CCToan174.giaiToan(c.toDataURL('image/png')); } boChon(); }).catch(() => { b.disabled = false; toast('Chưa chụp được vùng này – thầy cô thử lại.'); }); return; }
      if (k === 'chepnet') { chep(() => catTheo(anhNet(pg, cur.a, cur.b), cur), 'Nét vẽ'); return; }
      if (k === 'chep') chep(lay, 'Vùng chọn'); else { b.disabled = true; lay().then(c => { b.disabled = false; k === 'chia' ? chiaSe(c, 'Vung-chon') : moAnh(c, 'Vùng chọn'); }).catch(() => { b.disabled = false; toast('Chưa chụp được vùng này – thầy cô thử lại.'); }); } };
  }

  /* =====================================================================
     BẢN 233 – ĐIỂM ĐỈNH / ĐẦU MÚT / GIAO ĐIỂM, MENU CHUỘT PHẢI, CON TRỎ MŨI TÊN
     • Mọi đoạn thẳng, hình phẳng, hình không gian: tự chấm điểm ở đỉnh, 2 đầu mút và giao điểm các đường
       (bán kính chấm = HS_DIEM × độ dày nét). Chuột phải (hoặc chạm giữ khi dùng ➤) vào điểm: phóng to / thu nhỏ,
       màu, ẩn / hiện. Chuột phải vào đoạn thẳng: nét liền, nét đứt, đậm, mảnh, trung điểm, chia n phần.
     • ➤ Con trỏ chọn: bấm điểm → kéo điểm liên tục (hút về đỉnh / cạnh); bấm đoạn, đường, vùng tô màu → chọn, kéo,
       Delete để xoá; kéo trên chỗ trống → khung chọn cả hình. Mũi tên tự đổi đen / trắng theo nền.
     ===================================================================== */
  const HS_DIEM = 1.2, HS_CHIA = 1.1;
  const WPX = (s, sc) => Math.max(0.6, (s.w || 1.6 / sc) * sc);
  const giaoTu = (A, B) => { const rx = A.b[0] - A.a[0], ry = A.b[1] - A.a[1], sx = B.b[0] - B.a[0], sy = B.b[1] - B.a[1], den = rx * sy - ry * sx; if (Math.abs(den) < 1e-12) return null;
    const qx = B.a[0] - A.a[0], qy = B.a[1] - A.a[1], t = (qx * sy - qy * sx) / den, u = (qx * ry - qy * rx) / den; if (t < 0 || t > 1 || u < 0 || u > 1) return null; return [A.a[0] + t * rx, A.a[1] + t * ry]; };
  function hinhCoDinh(s) { const d = W.CCHinh.HINH[s.k] || {}; return s.t === 'hinh' && !d.diem && !d.obj && !d.mh && !d.truc; }
  /* danh sách điểm của trang (đơn vị trang): {x, y, r (px), c, an, ref, chia} */
  function dsDiem(pg) {
    const sc = scOf(pg), out = [], gan = (x, y) => out.some(o => Math.abs(o.x - x) * sc < 1.5 && Math.abs(o.y - y) * sc < 1.5);
    const them = (x, y, w, c, st, ref) => { st = st || {}; out.push({ x, y, r: Math.max(1.8, HS_DIEM * w) * (st.k || 1), c: st.c || c, an: !!st.an, ref }); };
    const chia = (a, b, n, w, c, s) => { if (!(n >= 2)) return; for (let j = 1; j < n; j++) out.push({ x: a[0] + (b[0] - a[0]) * j / n, y: a[1] + (b[1] - a[1]) * j / n, r: Math.max(1.5, HS_CHIA * w), c, an: false, chia: 1, ref: { s } }); };
    pg.strokes.forEach(s => {
      if (s.t === 'dut' && s.p && s.p.length === 2) { const w = WPX(s, sc), dp = s.dp || {};
        if (s.kd !== 'mt2') them(s.p[0][0], s.p[0][1], w, s.c, dp[0], { loai: 'n', s, i: 0 });
        if (s.kd !== 'mt1' && s.kd !== 'mt2') them(s.p[1][0], s.p[1][1], w, s.c, dp[1], { loai: 'n', s, i: 1 });
        chia(s.p[0], s.p[1], s.chia, w, s.c, s); return; }
      if (!hinhCoDinh(s)) return; const d = W.CCHinh.HINH[s.k] || {}, w = WPX(s, sc), dp = s.dp || {}, c = s.c || '#0b1f3a';
      if (d.seg) { const a = [s.x1, s.y1], b = [s.x2, s.y2]; them(a[0], a[1], w, c, dp[0], { loai: 'h', s, i: 0 }); if (!d.arrow) them(b[0], b[1], w, c, dp[1], { loai: 'h', s, i: 1 }); chia(a, b, s.chia, w, c, s); return; }
      if (s.k === 'k3d') { if (!la3dDD(s)) return; const o = dd3(s); Object.keys(o).forEach(n => { if (/^[A-Z]'?$/.test(n)) them(o[n][0], o[n][1], w, c, dp[n], { loai: 'h', s, i: n }); }); return; }
      if (d.p && !d.cong) { const V = dinhH(s); V.forEach((q, i) => them(q[0], q[1], w, c, dp[i], { loai: 'h', s, i }));
        const ce = s.ce || {}; canhH(s).forEach(([a, b], j) => { if (ce[j] && V[a] && V[b]) chia(V[a], V[b], ce[j], w, c, s); }); }
    });
    /* giao điểm: các đoạn thẳng vẽ thêm + cạnh / viền hình (không tính nét bút tay) */
    const KG = khongGian(pg), G = doanTrang(pg).filter(g => (g.o.t === 'dut' || hinhCoDinh(g.o)) && !KG.has(g.o));      // bản 376: đường trong không gian không tự chấm giao điểm (2 đường chéo nhau dễ hiểu nhầm là cắt nhau)
    for (let i = 0; i < G.length; i++) { const A = G[i], ax0 = Math.min(A.a[0], A.b[0]), ax1 = Math.max(A.a[0], A.b[0]), ay0 = Math.min(A.a[1], A.b[1]), ay1 = Math.max(A.a[1], A.b[1]);
      for (let k = i + 1; k < G.length; k++) { const B = G[k]; if (B.o === A.o) continue;
        if (Math.max(B.a[0], B.b[0]) < ax0 || Math.min(B.a[0], B.b[0]) > ax1 || Math.max(B.a[1], B.b[1]) < ay0 || Math.min(B.a[1], B.b[1]) > ay1) continue;
        const X = giaoTu(A, B); if (!X || gan(X[0], X[1])) continue;
        const key = X[0].toFixed(4) + ',' + X[1].toFixed(4), w = Math.max(WPX(A.o, sc), WPX(B.o, sc));
        them(X[0], X[1], w, A.o.c || '#0b1f3a', (pg.gd || {})[key], { loai: 'g', key }); } }
    return out;
  }
  /* bản 376: tập các nét thuộc HÌNH KHÔNG GIAN – hình 3D, hình chóp / hộp / lăng trụ kéo đỉnh, và mọi đoạn vẽ thêm gắn vào
     (hoặc nằm trong khung) các hình đó. Giao điểm của chúng chỉ đặt khi thầy bấm "✖ Giao điểm" (chọn 2 đoạn bằng ➤). */
  function khongGian(pg) { const out = new Set(), map = {}, khung = [];
    pg.strokes.forEach(s => { if (s.id) map[s.id] = s; if (s.t !== 'hinh') return; const d = W.CCHinh.HINH[s.k] || {};
      if (s.k === 'k3d') { out.add(s); khung.push([s.cx - s.a * 1.15, s.cy - s.b * 1.15, s.cx + s.a * 1.15, s.cy + s.b * 1.15]); }
      else if (d.kg) { out.add(s); const V = dinhH(s); if (V.length) { const xs = V.map(v => v[0]), ys = V.map(v => v[1]), e = 0.04 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); khung.push([Math.min(...xs) - e, Math.min(...ys) - e, Math.max(...xs) + e, Math.max(...ys) + e]); } } });
    if (!out.size) return out;
    const trong = q => khung.some(k => q[0] >= k[0] && q[0] <= k[2] && q[1] >= k[1] && q[1] <= k[3]);
    for (let lap = 0; lap < 3; lap++) { let them = false;
      pg.strokes.forEach(s => { if (s.t !== 'dut' || !s.p || out.has(s)) return;
        if ((s.lk || []).some(L => out.has(map[L.id])) || (s.p.length === 2 && trong(s.p[0]) && trong(s.p[1]))) { out.add(s); them = true; } });
      if (!them) break; }
    return out; }
  function veDiemTrang(pg, x, bo) {
    let L; try { L = dsDiem(pg); } catch (e) { L = []; } pg._dd = L; const sc = scOf(pg);
    x.save(); x.setLineDash([]); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    L.forEach(o => { if (o.an || (bo && o.ref && o.ref.s === bo)) return; x.fillStyle = o.c; x.beginPath(); x.arc(o.x * sc, o.y * sc, o.r, 0, 7); x.fill(); });
    x.restore();
  }
  function veDiemCua(x, pg, s) { const sc = scOf(pg); x.save(); x.setLineDash([]); (pg._dd || []).forEach(o => { if (o.an || !o.ref || o.ref.s !== s) return; x.fillStyle = o.c; x.beginPath(); x.arc(o.x * sc, o.y * sc, o.r, 0, 7); x.fill(); }); x.restore(); }
  /* ---- đặt kiểu cho 1 điểm (có hoàn tác với điểm của nét / hình) ---- */
  function thayNet(pg, s, fn) { const i = pg.strokes.indexOf(s); if (i < 0) return null; ghiLS([pg]); const moi = sao(s); fn(moi); pg.strokes[i] = moi; DEM.delete(moi);
    if (S.sel && S.sel.s === s) S.sel.s = moi; if (S.selN && S.selN.s === s) S.selN.s = moi; capNhatCon(pg); if (S.sel && S.sel.pg === pg) { veLaiTru(pg, S.sel.s); veChon(); } else { veLai(pg); if (S.selN && S.selN.pg === pg) veSelN(); } return moi; }
  function datDiem(pg, ref, patch) {
    if (ref.loai === 'g') { pg.gd = Object.assign({}, pg.gd); const o = Object.assign({}, pg.gd[ref.key], patch); Object.keys(o).forEach(k => { if (o[k] == null) delete o[k]; }); pg.gd[ref.key] = o; doi(); if (S.sel && S.sel.pg === pg) { veLaiTru(pg, S.sel.s); veChon(); } else veLai(pg); return; }
    thayNet(pg, ref.s, m => { m.dp = Object.assign({}, m.dp); const o = Object.assign({}, m.dp[ref.i], patch); Object.keys(o).forEach(k => { if (o[k] == null) delete o[k]; }); m.dp[ref.i] = o; });
  }
  /* ---- tìm điểm / đoạn dưới con trỏ ---- */
  function diemTai(pg, q, tolPx) { const sc = scOf(pg); let tot = null, dt = tolPx; (pg._dd || dsDiem(pg)).forEach(o => { if (o.chia || !o.ref || !o.ref.loai) return; const d = Math.hypot(o.x - q[0], o.y - q[1]) * sc; if (d < dt) { dt = d; tot = o; } }); return tot; }
  const kcDoan = (q, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L)) : 0; return Math.hypot(a[0] + t * dx - q[0], a[1] + t * dy - q[1]); };
  function doanTai(pg, q, tolPx) { const sc = scOf(pg), tol = tolPx / sc; let tot = null, dt = 1e9;
    pg.strokes.forEach(s => { if (s.t === 'dut' && s.p && s.p.length === 2) { const d = kcDoan(q, s.p[0], s.p[1]); if (d < tol + s.w / 2 && d < dt) { dt = d; tot = { loai: 'n', s }; } return; }
      if (!hinhCoDinh(s) || s.k === 'k3d') return; const dd = W.CCHinh.HINH[s.k] || {};
      if (dd.seg) { const d = kcDoan(q, [s.x1, s.y1], [s.x2, s.y2]); if (d < tol + (s.w || 0) / 2 && d < dt) { dt = d; tot = { loai: 'h', s }; } return; }
      if (dd.p && !dd.cong) { const V = dinhH(s); canhH(s).forEach(([a, b], j) => { if (!V[a] || !V[b]) return; const d = kcDoan(q, V[a], V[b]); if (d < tol + (s.w || 0) / 2 && d < dt) { dt = d; tot = { loai: 'e', s, j }; } }); } });
    return tot; }
  /* ---- menu chuột phải ---- */
  function cssMui() { if ($('#ccMuiCss')) return; const st = D.createElement('style'); st.id = 'ccMuiCss';
    st.textContent = `.cc-ctxm{position:fixed;z-index:60;min-width:196px;background:#fff;border:1px solid #d4af37;border-radius:12px;box-shadow:0 10px 28px rgba(11,31,58,.28);padding:6px;font:600 14px "Be Vietnam Pro",system-ui,sans-serif;color:#0b1f3a}
.cc-ctxm b{display:block;padding:4px 8px 6px;font-size:12.5px;color:#8a6a14;letter-spacing:.02em}
.cc-ctxm button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;padding:7px 10px;border-radius:8px;cursor:pointer}
.cc-ctxm button:hover{background:#FFF6D8}.cc-ctxm hr{border:0;border-top:1px solid #eee;margin:4px 0}
.cc-ctxm .mm{display:flex;flex-wrap:wrap;gap:5px;padding:4px 8px}.cc-ctxm .mm button{width:22px;height:22px;padding:0;border-radius:50%;background:var(--c);border:2px solid #fff;box-shadow:0 0 0 1px #c9cfe0}
.cc-ctxm .mm label{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;border:1px dashed #999;cursor:pointer;font-size:13px}.cc-ctxm .mm input{width:0;height:0;opacity:0;position:absolute}
.cc-ctxm .chia{display:flex;gap:6px;align-items:center;padding:4px 10px}.cc-ctxm .chia input{width:56px;padding:4px 6px;border:1px solid #c9cfe0;border-radius:6px;font:inherit}
.cc-ctxm .chia button{width:auto;padding:5px 10px;background:#0b1f3a;color:#F1D27A}
button[data-tool=mui] svg{display:block;margin:0 auto}`;
    D.head.appendChild(st); }
  function dongMenuPhai() { const m = $('.cc-ctxm', host()); if (m) m.remove(); }
  function moMenuPhai(pg, q, X, Y) {
    cssMui(); dongMenuPhai(); const sc = scOf(pg), f = tiLeMH(pg).f || 1, tolPx = 11 / f;
    if (!pg._dd) pg._dd = dsDiem(pg);
    const P = diemTai(pg, q, tolPx), Dn = P ? null : doanTai(pg, q, tolPx); if (!P && !Dn) return false;
    const m = D.createElement('div'); m.className = 'cc-ctxm';
    if (P) { const an = P.an;
      m.innerHTML = `<b>📍 ĐIỂM</b><button data-m="to">➕ Phóng to điểm</button><button data-m="nho">➖ Thu nhỏ điểm</button><hr><b>🎨 Màu điểm</b><div class="mm">${MAUS.slice(0, 12).map(c => `<button data-mc="${c}" style="--c:${c}" title="${c}"></button>`).join('')}<label title="Màu tuỳ chọn">＋<input type="color" value="${P.c}"></label></div><hr>${an ? '<button data-m="hien">👁 Hiện điểm</button>' : '<button data-m="an">🙈 Ẩn điểm</button>'}<button data-m="macdinh">↺ Về mặc định</button>`;
      m.onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.m, cur = P.ref.loai === 'g' ? (pg.gd || {})[P.ref.key] || {} : ((P.ref.s.dp || {})[P.ref.i] || {}), kk = cur.k || 1;
        if (b.dataset.mc) datDiem(pg, P.ref, { c: b.dataset.mc });
        else if (k === 'to') datDiem(pg, P.ref, { k: Math.min(6, +(kk * 1.25).toFixed(3)) }); else if (k === 'nho') datDiem(pg, P.ref, { k: Math.max(0.3, +(kk * 0.8).toFixed(3)) });
        else if (k === 'an') datDiem(pg, P.ref, { an: true }); else if (k === 'hien') datDiem(pg, P.ref, { an: null });
        else if (k === 'macdinh') datDiem(pg, P.ref, { k: null, c: null, an: null });
        dongMenuPhai(); };
      $('input[type=color]', m).addEventListener('change', e => { datDiem(pg, P.ref, { c: e.target.value }); dongMenuPhai(); }); }
    else { const s = Dn.s, laE = Dn.loai === 'e', ca = laE ? ' <small>(cả hình)</small>' : '', n0 = laE ? (s.ce || {})[Dn.j] : s.chia;
      m.innerHTML = `<b>📏 ĐOẠN THẲNG</b><button data-m="lien">━ Nét liền${ca}</button><button data-m="dut">┅ Nét đứt${ca}</button><button data-m="dam">▮ Đậm hơn${ca}</button><button data-m="manh">▯ Mảnh hơn${ca}</button><hr><button data-m="tdiem">• Trung điểm</button><div class="chia">⋯ Chia <input type="number" min="2" max="30" value="${n0 >= 2 ? n0 : 3}"> phần <button data-m="chia">Chia</button></div>${n0 >= 2 ? '<button data-m="bochia">✕ Bỏ điểm chia</button>' : ''}`;
      const datChia = n => thayNet(pg, s, h => { if (laE) { h.ce = Object.assign({}, h.ce); if (n) h.ce[Dn.j] = n; else delete h.ce[Dn.j]; } else if (n) h.chia = n; else delete h.chia; });
      m.onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.m; if (!k) return;
        if (k === 'lien' || k === 'dut') thayNet(pg, s, h => { if (h.t === 'dut') h.kd = k === 'lien' ? 'lien' : 'dut'; else h.dash = k === 'dut'; });
        else if (k === 'dam' || k === 'manh') thayNet(pg, s, h => { const w0 = h.w || 1.6 / sc; h.w = Math.max(0.4 / sc, Math.min(40 / sc, w0 * (k === 'dam' ? 1.4 : 1 / 1.4))); });
        else if (k === 'tdiem') datChia(2);
        else if (k === 'chia') { const n = Math.round(+$('.chia input', m).value); if (!(n >= 2 && n <= 30)) { toast('Số phần từ 2 đến 30 thầy nhé.'); return; } datChia(n); }
        else if (k === 'bochia') datChia(0);
        dongMenuPhai(); }; }
    host().appendChild(m); const r = m.getBoundingClientRect();
    m.style.left = Math.max(6, Math.min(W.innerWidth - r.width - 6, X + 4)) + 'px'; m.style.top = Math.max(6, Math.min(W.innerHeight - r.height - 6, Y + 4)) + 'px';
    setTimeout(() => { const tat = ev => { if (ev.target.closest && ev.target.closest('.cc-ctxm')) return; dongMenuPhai(); D.removeEventListener('pointerdown', tat, true); }; D.addEventListener('pointerdown', tat, true); }, 0);
    return true;
  }
  /* ---- ➤ con trỏ chọn ---- */
  const MUI_SVG = (f, v) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='26'><path d='M3 2L3 20.5L7.8 16L11.2 23.4L14.3 22L10.9 14.7L17.6 14.7Z' fill='${f}' stroke='${v}' stroke-width='1.6' stroke-linejoin='round'/></svg>`)}") 3 2, default`;
  const MUI_DEN = MUI_SVG('#111', '#fff'), MUI_TRANG = MUI_SVG('#fff', '#111');
  function muiConTro(pg, X, Y) {      // nền tối → mũi tên trắng, nền sáng → mũi tên đen (đo màu điểm ảnh dưới con trỏ)
    let toiNen = nenToi(pg);
    try { const c = pg.bg, r = pg.live.getBoundingClientRect(); if (c && c.width > 1 && X != null) { const k = c.width / r.width, px = Math.round((X - r.left) * k), py = Math.round((Y - r.top) * k);
      if (px >= 0 && py >= 0 && px < c.width && py < c.height) { const v = c.getContext('2d').getImageData(px, py, 1, 1).data; if (v[3] > 20) toiNen = (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]) / 255 < 0.45; } } } catch (e) { }
    const cs = toiNen ? MUI_TRANG : MUI_DEN; if (pg.live.style.cursor !== cs) pg.live.style.cursor = cs; }
  /* bản 376: ô chọn chia đoạn thẳng thành 2 … 20 phần bằng nhau (trên thanh khi chạm ➤ vào đoạn) */
  const selChia = n0 => `<label class="cc-chia" title="Chia đoạn thẳng thành n phần bằng nhau">÷ Chia <select data-chia><option value="">…</option>${Array.from({ length: 19 }, (_, i) => i + 2).map(n => `<option value="${n}"${n === n0 ? ' selected' : ''}>${n} phần</option>`).join('')}</select></label>`;
  function boSelN() { if (!S.selN) return; const pg = S.selN.pg; S.selN = null; const b = $('.cc-nbar', host()); if (b) b.remove(); clearLive(pg); }
  function veSelN() { const L = S.selN; if (!L) return; const pg = L.pg, x = pg.live.getContext('2d'), sc = scOf(pg), s = L.s; clearLive(pg);
    x.save(); const o = Object.assign({}, s, { c: s.t === 'vung' ? 'rgba(30,136,229,.5)' : 'rgba(30,136,229,.22)', w: (s.w || 1.6 / sc) + 9 / sc }); if (o.t === 'dut') o.kd = 'lien'; if (o.t === 'hl') o.t = 'but'; veNet(x, pg, o); x.restore();      // bản 376: viền chọn nhạt – vẫn nhìn rõ đoạn thẳng bên dưới
    if (s.t === 'dut' && s.p.length === 2) s.p.forEach(q => { x.beginPath(); x.arc(q[0] * sc, q[1] * sc, 7, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 2; x.strokeStyle = '#1565c0'; x.stroke(); });
    let b = $('.cc-nbar', host()); if (!b) { b = D.createElement('div'); b.className = 'cc-selbar cc-nbar'; host().appendChild(b);
      b.onclick = e => { const t = e.target.closest('[data-n]'); if (!t || !S.selN) return; const k = t.dataset.n, L = S.selN;
        if (k === 'xoa') xoaSelN(); else if (k === 'huy') boSelN();
        else if (k === 'lien' || k === 'dut') { thayNet(L.pg, L.s, h => { if (h.t === 'dut') h.kd = k === 'lien' ? 'lien' : 'dut'; else if (k === 'dut') h.kd = 'dut'; else delete h.kd; }); veSelN(); }      // bản 367: đổi nét liền ↔ nét đứt
        else if (k === 'dam' || k === 'manh') { const sc2 = scOf(L.pg); thayNet(L.pg, L.s, h => { const w0 = h.w || 1.6 / sc2; h.w = Math.max(0.4 / sc2, Math.min(40 / sc2, w0 * (k === 'dam' ? 1.4 : 1 / 1.4))); }); veSelN(); }
        else if (k === 'bochia') { thayNet(L.pg, L.s, h => { delete h.chia; }); veSelN(); } };
      b.addEventListener('change', e => { const t = e.target.closest('select[data-chia]'); if (!t || !S.selN) return; const n = +t.value; if (!(n >= 2)) return; const L = S.selN; thayNet(L.pg, L.s, h => { h.chia = n; }); veSelN(); toast('⋯ Đã chia đoạn thành ' + n + ' phần bằng nhau.'); }); }
    { const coNet = (s.t === 'dut' && (!s.kd || s.kd === 'dut' || s.kd === 'lien')) || (s.t === 'but' && !BUT_DB[s.b]), dut = s.t === 'dut' ? (!s.kd || s.kd === 'dut') : s.kd === 'dut', key = s.t + '|' + (coNet ? (dut ? 'd' : 'l') : '-');
      const laDoan = s.t === 'dut' && s.p && s.p.length === 2, key2 = key + '|' + (laDoan ? (s.chia || 0) : 'x');
      if (b.dataset.key !== key2) { b.dataset.key = key2; b.innerHTML = '<span class="cc-vgoi" title="Kéo để di chuyển · Delete để xoá · chạm thêm đoạn khác để chọn nhiều">➤ Đã chọn</span>' + (coNet ? `<button data-n="lien" aria-pressed="${!dut}" title="Đổi thành nét liền">━ Nét liền</button><button data-n="dut" aria-pressed="${dut}" title="Đổi thành nét đứt">┅ Nét đứt</button><button data-n="dam" title="Nét đậm hơn">▮ Đậm</button><button data-n="manh" title="Nét mảnh hơn">▯ Mảnh</button>` : '') + (laDoan ? selChia(s.chia) + (s.chia >= 2 ? '<button data-n="bochia" title="Bỏ các điểm chia">✕ Bỏ chia</button>' : '') : '') + '<button data-n="xoa">🗑 Xoá</button><button data-n="huy">✕</button>'; }
      b.hidden = !!(S.dg && S.dg.pg === pg && (S.dg.c.length >= 2 || S.dg.d.length >= 3)); }
    { const top = (S.tb && !S.tb.hidden ? S.tb.getBoundingClientRect().bottom : 70) + 8, bw = b.offsetWidth || 600; b.style.left = Math.max(8, (W.innerWidth - bw) / 2) + 'px'; b.style.top = Math.round(top) + 'px'; } }      // bản 376: thanh nằm trên cùng (dưới thanh công cụ), không che hình
  function xoaSelN() { const L = S.selN; if (!L) return; const pg = L.pg; ghiLS([pg]); pg.strokes = pg.strokes.filter(s => s !== L.s); boSelN(); veLai(pg); }
  function chamNet(s, q, tol, sc) {      // chạm vào nét viết / đoạn thẳng / vùng tô?
    if (s.t === 'vung') return trongDG(s.p, q); if (!s.p || !(s.t === 'dut' || s.t === 'but' || s.t === 'hl')) return false;
    const w = (s.w || 0) / 2 + tol; if (s.p.length === 1) return Math.hypot(s.p[0][0] - q[0], s.p[0][1] - q[1]) < w;
    for (let i = 1; i < s.p.length; i++) if (kcDoan(q, s.p[i - 1], s.p[i]) < w) return true; return false; }
  function muiXuong(pg, q, e) {
    S.muiTap = { pg, q: q.slice(0, 2), kieu: e.pointerType };
    dongMenuPhai(); const sc = scOf(pg), f = tiLeMH(pg).f || 1, tol = (e.pointerType === 'mouse' ? 9 : 16) / (sc * f);
    if (e.pointerType !== 'mouse') { clearTimeout(S.muiH); const X = e.clientX, Y = e.clientY; S.muiM = [X, Y]; S.muiH = setTimeout(() => { S.muiH = 0; if (S.mui && S.mui.doi) return; const K = S.mui; S.mui = null; S.cur = null; S.id = null; if (K && K.k === 'hinh') { S.keo = null; } if (!moMenuPhai(pg, q, X, Y)) toast('Chạm giữ vào một điểm hoặc một đoạn thẳng để mở tuỳ chọn.'); }, 650); }
    /* 1. điểm: đầu mút đoạn vẽ thêm, đầu mút / đỉnh hình */
    let tot = null, dt = tol;
    pg.strokes.forEach(s => { if (s.t === 'dut' && s.p && s.p.length === 2) s.p.forEach((p, i) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < dt) { dt = d; tot = { k: 'dau', s, i }; } });
      else if (s.t === 'hinh') W.CCHinh.tayNam(s, sc).forEach(h => { if (!/^(p1|p2|dinh|dinh3)$/.test(h.k)) return; const d = Math.hypot(h.p[0] - q[0], h.p[1] - q[1]); if (d < dt) { dt = d; tot = { k: 'hinh', s, h }; } }); });
    if (tot && tot.k === 'dau') { if (S.sel) boHinh(); S.selN = { pg, s: tot.s }; S.uv = ungVien(pg, tot.s); S.mui = { k: 'dau', pg, s: tot.s, i: tot.i, truoc: pg.strokes.slice(), doi: false }; veSelN(); return; }
    if (tot && tot.k === 'hinh') { boSelN(); if (!S.sel || S.sel.s !== tot.s) { if (S.sel) boHinh(); chonHinh(pg, tot.s); } batDauSua(pg, tot.h, q, e.shiftKey); S.mui = { k: 'hinh', pg }; return; }
    /* 2. hình (viền, vùng tô bên trong), nét, vùng tô màu – lớp trên cùng trước */
    for (const s of pg.strokes.slice().reverse()) {
      if (s.t === 'hinh') { const d = W.CCHinh.HINH[s.k] || {}; let ok = (s.k === 'k3d' || d.obj || d.diem) ? W.CCHinh.trung(s, q, s.k === 'k3d' ? -tol : 0) : W.CCHinh.trungVien(s, q, tol);
        if (!ok && s.fill) ok = W.CCHinh.vien(s).some(P => P.length > 2 && trongDG(P, q));
        if (ok) { boSelN(); if (!S.sel || S.sel.s !== s) { if (S.sel) boHinh(); chonHinh(pg, s); } batDauSua(pg, 'move', q, e.shiftKey); S.mui = { k: 'hinh', pg }; return; } continue; }
      if (chamNet(s, q, tol, sc)) { if (S.sel) boHinh(); S.selN = { pg, s }; S.mui = { k: 'mv', pg, s, s0: s, q0: q, truoc: pg.strokes.slice(), doi: false }; veSelN(); return; } }
    /* 3. chỗ trống → khung chọn cả hình */
    if (S.sel) boHinh(); boSelN(); boDG(); S.cur = { chon: 1, xoa: false, a: q, b: q, poly: null };
  }
  function muiKeo(pg, q, e) {
    const K = S.mui; if (!K || K.pg !== pg) return;
    if (S.muiH && e && Math.hypot(e.clientX - S.muiM[0], e.clientY - S.muiM[1]) > 7) { clearTimeout(S.muiH); S.muiH = 0; }
    if (K.k === 'hinh') { hinhKeo(pg, q, e); if (S.keo && S.keo.doi) K.doi = true; return; }
    const i = pg.strokes.indexOf(K.s); if (i < 0) return; let moi;
    if (K.k === 'dau') { moi = Object.assign({}, K.s, { p: K.s.p.map(z => z.slice()) }); const h = hutDT(pg, q), qq = h ? h.q : q; moi.p[K.i][0] = qq[0]; moi.p[K.i][1] = qq[1]; K.hut = h ? h.q : null;
      if (moi.lk) { moi.lk = moi.lk.filter(L => L.i !== K.i); if (!moi.lk.length) delete moi.lk; } }
    else { moi = dichNet(K.s0, q[0] - K.q0[0], q[1] - K.q0[1]); delete moi.lk; }
    pg.strokes[i] = moi; DEM.delete(moi); K.s = moi; S.selN = { pg, s: moi }; K.doi = true; capNhatCon(pg);
    if (!pg._raf) pg._raf = requestAnimationFrame(() => { pg._raf = 0; veLai(pg); veSelN(); if (K.hut) { const x = pg.live.getContext('2d'), sc = scOf(pg); x.save(); x.strokeStyle = '#1565c0'; x.lineWidth = 2; x.beginPath(); x.arc(K.hut[0] * sc, K.hut[1] * sc, 10, 0, 7); x.stroke(); x.restore(); } });
  }
  function muiLen(pg) {
    clearTimeout(S.muiH); S.muiH = 0; const K = S.mui; S.mui = null; if (!K) return;
    if (K.k === 'hinh') { const doi = !!(S.keo && S.keo.doi); hinhLen(pg); if (!doi) chamDG(pg); return; }
    if (pg._raf) { cancelAnimationFrame(pg._raf); pg._raf = 0; }
    if (K.doi) { const s = K.s; if (s.t === 'dut') batDinh(pg, s); capNhatCon(pg); const now = pg.strokes; pg.strokes = K.truoc; ghiLS([pg]); pg.strokes = now; S.selN = { pg, s: pg.strokes[pg.strokes.indexOf(s)] || s }; }
    S.uv = null; veLai(pg); veSelN(); if (!K.doi) chamDG(pg); else veDG();
  }
  D.addEventListener('keydown', e => { if (!S || !S.on) return; const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { if (S.selN) { e.preventDefault(); xoaSelN(); } else if (S.sel && S.tool === 'mui') { e.preventDefault(); xoaHinh(); } }
    else if (e.key === 'Escape') { dongMenuPhai(); boSelN(); boDG(); } });
  /* =====================================================================
     BẢN 367 (việc 7): ➤ CHỌN TỪ 3 ĐỈNH (hoặc 3 CẠNH) TRỞ LÊN → THANH ĐA GIÁC
     Chạm (không kéo) vào từng đỉnh / giao điểm, hoặc từng cạnh: chấm cam đánh dấu. Đủ 3 → hiện thanh:
     ⬠ Vẽ đa giác · ▨ Tô miền · 🙈 Ẩn miền · 🎨 Màu miền · ▤ Gạch sọc. Miền tô bám theo đỉnh (kéo hình gốc, miền đi theo).
     ===================================================================== */
  const khoaQ = q => q[0].toFixed(4) + ',' + q[1].toFixed(4);
  function boDG() { const nb = $('.cc-nbar', host()); if (nb) nb.hidden = false; if (!S.dg) return; const pg = S.dg.pg; S.dg = null; const b = $('.cc-dgbar', host()); if (b) b.remove(); if (pg && !S.selN && !(S.sel && S.sel.pg === pg)) clearLive(pg); }
  function chamDG(pg) {
    const T = S.muiTap; if (!T || T.pg !== pg) return; const q = T.q, sc = scOf(pg), f = tiLeMH(pg).f || 1, tol = (T.kieu === 'mouse' ? 10 : 18) / (sc * f);
    if (!S.dg || S.dg.pg !== pg) { boDG(); S.dg = { pg, d: [], c: [] }; }
    const G = S.dg; let tot = null, dt = tol;
    ungVien(pg, null).dinh.forEach(D0 => { const k = Math.hypot(D0.q[0] - q[0], D0.q[1] - q[1]); if (k < dt) { dt = k; tot = { q: D0.q.slice(0, 2), lk: D0.lk }; } });
    (pg._dd || []).forEach(o => { if (!o.ref || o.ref.loai !== 'g') return; const k = Math.hypot(o.x - q[0], o.y - q[1]); if (k < dt) { dt = k; tot = { q: [o.x, o.y], lk: null }; } });
    if (tot) { const kk = khoaQ(tot.q), i = G.d.findIndex(z => z.key === kk); if (i >= 0) G.d.splice(i, 1); else G.d.push(Object.assign(tot, { key: kk })); }
    else { const Dn = doanTai(pg, q, tol * sc * f); let a = null, b = null;
      if (Dn && Dn.loai === 'n') { a = Dn.s.p[0]; b = Dn.s.p[1]; } else if (Dn && Dn.loai === 'h') { a = [Dn.s.x1, Dn.s.y1]; b = [Dn.s.x2, Dn.s.y2]; } else if (Dn && Dn.loai === 'e') { const V = dinhH(Dn.s), E = canhH(Dn.s)[Dn.j]; if (E) { a = V[E[0]]; b = V[E[1]]; } }
      if (a && b) { const ka = khoaQ(a), kb = khoaQ(b), kk = ka < kb ? ka + '|' + kb : kb + '|' + ka, i = G.c.findIndex(z => z.key === kk); if (i >= 0) G.c.splice(i, 1); else G.c.push({ a: a.slice(0, 2), b: b.slice(0, 2), key: kk, dn: Dn }); } }
    if (!G.d.length && !G.c.length) { boDG(); return; }
    veDG(); thanhDG();
  }
  function veDG() { const G = S.dg; if (!G) return; const pg = G.pg, x = pg.live.getContext('2d'), sc = scOf(pg); x.save(); x.setLineDash([]);
    const kN = S.selN && S.selN.pg === pg && S.selN.s.t === 'dut' && S.selN.s.p.length === 2 ? [khoaQ(S.selN.s.p[0]), khoaQ(S.selN.s.p[1])].sort().join('|') : '';
    x.strokeStyle = 'rgba(30,136,229,.2)'; x.lineWidth = 11; x.lineCap = 'round'; G.c.forEach(c => { if (c.key === kN) return; x.beginPath(); x.moveTo(c.a[0] * sc, c.a[1] * sc); x.lineTo(c.b[0] * sc, c.b[1] * sc); x.stroke(); });      // bản 376: viền chọn nhạt, đoạn bên dưới vẫn rõ
    G.d.forEach((d, i) => { x.beginPath(); x.arc(d.q[0] * sc, d.q[1] * sc, 9, 0, 7); x.fillStyle = 'rgba(239,108,0,.15)'; x.fill(); x.lineWidth = 2; x.strokeStyle = 'rgba(239,108,0,.8)'; x.stroke(); x.fillStyle = '#ef6c00'; x.font = 'bold 11px Arial'; x.textAlign = 'left'; x.fillText(i + 1, d.q[0] * sc + 9, d.q[1] * sc - 8); });
    x.restore(); }
  /* đỉnh của đa giác theo thứ tự: theo thứ tự chạm (nếu tự cắt thì xếp theo góc quanh tâm) · từ cạnh: nối các cạnh thành vòng */
  function daGiacDG() { const G = S.dg; if (!G) return null; const U = ungVien(G.pg, null), lkTai = q => { const k = khoaQ(q), D0 = U.dinh.find(z => khoaQ(z.q) === k); return D0 ? D0.lk : null; };
    let P = null;
    if (G.d.length >= 3) P = G.d.map(d => ({ q: d.q, lk: d.lk }));
    else if (G.c.length >= 2) { const ke = {}, toa = {}; G.c.forEach(c => { const a = khoaQ(c.a), b = khoaQ(c.b); toa[a] = c.a; toa[b] = c.b; (ke[a] = ke[a] || []).push(b); (ke[b] = ke[b] || []).push(a); });
      const ks = Object.keys(ke), dau = ks[0], vong = [dau]; let truoc = null, cur = dau;
      for (let n = 0; n < ks.length; n++) { const tiep = (ke[cur] || []).find(z => z !== truoc && (z === dau ? vong.length > 2 : !vong.includes(z))); if (!tiep || tiep === dau) break; vong.push(tiep); truoc = cur; cur = tiep; }
      P = (vong.length >= 3 ? vong : ks).map(k => ({ q: toa[k], lk: lkTai(toa[k]) })); }
    if (!P) return null;
    const catNhau = Q => { const n = Q.length; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (giaoTu({ a: Q[i].q, b: Q[(i + 1) % n].q }, { a: Q[j].q, b: Q[(j + 1) % n].q })) return true; } return false; };
    if (catNhau(P)) { const cx = P.reduce((t, z) => t + z.q[0], 0) / P.length, cy = P.reduce((t, z) => t + z.q[1], 0) / P.length; P.sort((a, b) => Math.atan2(a.q[1] - cy, a.q[0] - cx) - Math.atan2(b.q[1] - cy, b.q[0] - cx)); }
    return P; }
  const lkMien = P => { const lk = []; P.forEach((z, i) => { if (z.lk) lk.push(Object.assign({ i }, z.lk, { id: moc(z.lk.id) })); }); return lk; };
  const mienKhop = (pg, P) => { const ks = new Set(P.map(z => khoaQ(z.q))); return pg.strokes.filter(v => v.t === 'vung' && v.p.length === P.length && v.p.every(q => ks.has(khoaQ(q)))); };
  function lamDG(k, mau) {
    const G = S.dg; if (!G) return; if (k === 'giao') { giaoDG(); return; } if (k === 'chia1') return;
    const P = daGiacDG(); if (!P || P.length < 3) { toast('Chọn ít nhất 3 đỉnh (hoặc 2 cạnh tạo thành đa giác) thầy nhé.'); return; } const pg = G.pg, sc = scOf(pg);
    if (k === 've') { const co = new Set(pg.strokes.filter(s => s.t === 'dut' && s.p.length === 2).map(s => [khoaQ(s.p[0]), khoaQ(s.p[1])].sort().join('|'))), moi = [];
      P.forEach((A, i) => { const B = P[(i + 1) % P.length], kk = [khoaQ(A.q), khoaQ(B.q)].sort().join('|'); if (co.has(kk)) return; const lk = []; if (A.lk) lk.push(Object.assign({ i: 0 }, A.lk, { id: moc(A.lk.id) })); if (B.lk) lk.push(Object.assign({ i: 1 }, B.lk, { id: moc(B.lk.id) }));
        moi.push(Object.assign({ t: 'dut', c: S.mau, w: (S.co.dut || 3) / sc, kd: 'lien', p: [A.q.slice(0, 2), B.q.slice(0, 2)] }, lk.length ? { lk } : {})); });
      if (!moi.length) { toast('Các cạnh của đa giác này đã có sẵn.'); return; } ghiLS([pg]); pg.strokes = pg.strokes.concat(moi); veLai(pg); toast('⬠ Đã vẽ đa giác ' + P.length + ' đỉnh.'); }
    else if (k === 'an') { const cu = mienKhop(pg, P); if (!cu.length) { toast('Đa giác này chưa tô miền.'); return; } ghiLS([pg]); pg.strokes = pg.strokes.filter(v => !cu.includes(v)); veLai(pg); toast('🙈 Đã ẩn miền đa giác.'); }
    else { const cu = mienKhop(pg, P), soc = k === 'soc', c = mau || S.dgMau || '#22D1FD', al = k === 'tomau' ? 0.5 : 0.28; ghiLS([pg]);
      if (cu.length) pg.strokes = pg.strokes.map(v => cu.includes(v) ? Object.assign({}, v, { c, soc: k === 'mau' ? v.soc : soc || undefined }, k === 'tomau' || k === 'to' ? { al } : {}) : v);
      else { const lk = lkMien(P); pg.strokes.unshift(Object.assign({ t: 'vung', c, al, p: P.map(z => z.q.slice(0, 2)) }, soc ? { soc: 1 } : {}, lk.length ? { lk } : {})); }
      veLai(pg); toast(soc ? '▤ Đã tô gạch sọc miền đa giác.' : k === 'tomau' ? '🎨 Đã tô màu đa giác.' : k === 'mau' ? '🎨 Đã đổi màu miền.' : '▨ Đã tô miền đa giác.'); }
    veDG(); thanhDG();
  }
  /* bản 376: ✖ GIAO ĐIỂM của các đoạn đang chọn (giao trong đoạn; chọn đúng 2 đoạn thì lấy giao của 2 đường thẳng, tự kéo dài nét đứt) */
  function giaoDG() { const G = S.dg; if (!G || G.c.length < 2) { toast('Chọn ít nhất 2 đoạn thẳng thầy nhé.'); return; } const pg = G.pg, sc = scOf(pg), moi = [], keoDai = [], hai = G.c.length === 2;
    const da = pg.strokes.filter(s => s.t === 'hinh' && s.k === 'diem'), trungDinh = (X, c) => Math.hypot(X[0] - c.a[0], X[1] - c.a[1]) * sc < 4 || Math.hypot(X[0] - c.b[0], X[1] - c.b[1]) * sc < 4;
    let song = 0, chung = 0, ngoai = 0;
    for (let i = 0; i < G.c.length; i++) for (let j = i + 1; j < G.c.length; j++) { const A = G.c[i], B = G.c[j], rx = A.b[0] - A.a[0], ry = A.b[1] - A.a[1], sx = B.b[0] - B.a[0], sy = B.b[1] - B.a[1], den = rx * sy - ry * sx;
      if (Math.abs(den) < 1e-9 * (Math.hypot(rx, ry) * Math.hypot(sx, sy) || 1) || Math.abs(den) / (Math.hypot(rx, ry) * Math.hypot(sx, sy)) < 0.02) { song++; continue; }
      const qx = B.a[0] - A.a[0], qy = B.a[1] - A.a[1], t = (qx * sy - qy * sx) / den, u = (qx * ry - qy * rx) / den, e = 0.01, X = [A.a[0] + t * rx, A.a[1] + t * ry];
      if (trungDinh(X, A) && trungDinh(X, B)) { chung++; continue; }
      const trongA = t > -e && t < 1 + e, trongB = u > -e && u < 1 + e; if (!hai && !(trongA && trongB)) continue;
      if (Math.max(Math.abs(t), Math.abs(u)) > 12) { song++; continue; }
      if (X[0] < 0 || X[1] < 0 || X[0] > 1.0001 * (pg.norm ? 1 : pg.W) || X[1] > (pg.norm ? pg.H / pg.W : pg.H)) { ngoai++; continue; }
      if (da.concat(moi).some(d => Math.hypot(d.cx - X[0], d.cy - X[1]) * sc < 6)) continue;
      moi.push({ t: 'hinh', k: 'diem', cx: X[0], cy: X[1], a: 6 / sc, b: 6 / sc, r: 0, c: nenToi(pg) ? '#ffffff' : '#0b1f3a', w: 0, ten: '', co: 2, dam: true });
      [[A, t], [B, u]].forEach(([C, tt]) => { if (tt > -e && tt < 1 + e) return; const P0 = tt < 0 ? C.a : C.b; keoDai.push({ t: 'dut', c: nenToi(pg) ? '#ffffff' : '#0b1f3a', w: 1.4 / sc, kd: 'dut', p: [P0.slice(0, 2), X.slice()] }); }); }
    if (!moi.length) { toast(ngoai ? 'Giao điểm của 2 đường thẳng nằm ngoài trang giấy.' : song ? 'Các đoạn đã chọn song song (hoặc gần song song) – không có giao điểm.' : chung ? 'Các đoạn này chỉ chung nhau ở đỉnh – đỉnh đã có sẵn.' : 'Các đoạn đã chọn không cắt nhau trong đoạn (chọn đúng 2 đoạn để lấy giao của 2 đường thẳng).'); return; }
    ghiLS([pg]); const tens = []; moi.forEach(d => { pg.strokes.push(d); d.ten = tenDiemMoi(pg); tens.push(d.ten); }); pg.strokes = pg.strokes.concat(keoDai);
    veLai(pg); veDG(); toast('✖ Đã đặt giao điểm ' + tens.join(', ') + (keoDai.length ? ' (đã kéo dài nét đứt)' : '') + ' – chạm vào tên để đổi tên.'); }
  /* chia 1 cạnh hình (cạnh đa giác / đoạn của hình) thành n phần */
  function chiaCanhDG(n) { const G = S.dg; if (!G || G.c.length !== 1 || !G.c[0].dn) return; const Dn = G.c[0].dn, pg = G.pg, laE = Dn.loai === 'e';
    const moi = thayNet(pg, Dn.s, h => { if (laE) { h.ce = Object.assign({}, h.ce); if (n) h.ce[Dn.j] = n; else delete h.ce[Dn.j]; } else if (n) h.chia = n; else delete h.chia; }); if (moi) Dn.s = moi;
    veDG(); thanhDG(); toast(n ? '⋯ Đã chia đoạn thành ' + n + ' phần bằng nhau.' : 'Đã bỏ điểm chia.'); }
  function thanhDG() { const G = S.dg; let b = $('.cc-dgbar', host());
    const nb = $('.cc-nbar', host()), nhieu = G && (G.c.length >= 2 || G.d.length >= 3), motCanh = G && G.c.length === 1 && !G.d.length && G.c[0].dn && G.c[0].dn.loai !== 'n';
    if (nb) nb.hidden = !!nhieu;
    if (!nhieu && !motCanh) { if (b) b.remove(); if (G && G.d.length === 2) toast('Đã chọn 2 đỉnh – chọn thêm đỉnh để hiện thanh đa giác (vẽ, tô miền, gạch sọc).'); return; }
    if (!b) { b = D.createElement('div'); b.className = 'cc-selbar cc-dgbar'; host().appendChild(b);
      b.onclick = e => { const t = e.target.closest('[data-dg]'); if (!t) return; const k = t.dataset.dg; if (k === 'huy') { boDG(); boSelN(); return; } if (k === 'mauds') { const m = $('.dgm', b); m.hidden = !m.hidden; return; } if (k === 'mau') { S.dgMau = t.dataset.c; $$('.cc-fc', b).forEach(i => i.style.background = S.dgMau); if (mienKhop(S.dg.pg, daGiacDG() || []).length) lamDG('mau', t.dataset.c); return; } if (k === 'bochia') { chiaCanhDG(0); return; } lamDG(k); };
      b.addEventListener('change', e => { const t = e.target.closest('select[data-chia]'); if (t && +t.value >= 2) chiaCanhDG(+t.value); });
      b.addEventListener('input', e => { if (e.target.matches('input[type=color]')) { S.dgMau = e.target.value; $$('.cc-fc', b).forEach(i => i.style.background = S.dgMau); if (mienKhop(S.dg.pg, daGiacDG() || []).length) lamDG('mau', e.target.value); } }); }
    const MD = ['#22D1FD', '#FFD54F', '#81C784', '#F48FB1', '#BA68C8', '#FF8A65', '#90A4AE', '#1565c0'], fc = `<i class="cc-fc" style="background:${S.dgMau || '#22D1FD'}"></i>`;
    if (motCanh) { const Dn = G.c[0].dn, n0 = Dn.loai === 'e' ? (Dn.s.ce || {})[Dn.j] : Dn.s.chia;
      b.innerHTML = `<b style="padding:0 6px;color:#ffd54f">📏 Cạnh</b>${selChia(n0)}${n0 >= 2 ? '<button data-dg="bochia">✕ Bỏ chia</button>' : ''}<span class="cc-vgoi">chạm thêm cạnh / đoạn khác để chọn nhiều</span><button data-dg="huy">✕</button>`; }
    else { const coDG = (daGiacDG() || []).length >= 3;
      b.innerHTML = `<b style="padding:0 6px;color:#ffd54f">${G.d.length >= 3 ? '⬠ ' + G.d.length + ' đỉnh' : '📏 ' + G.c.length + ' đoạn'}</b>${G.c.length >= 2 ? '<button data-dg="giao" title="Đặt giao điểm của các đoạn đã chọn">✖ Giao điểm</button>' : ''}${coDG ? `<button data-dg="ve">⬠ Vẽ đa giác</button><button data-dg="to">▨ Miền đa giác</button><button data-dg="tomau">🎨 Tô màu đa giác</button><button data-dg="soc">▤ Gạch sọc đa giác</button><button data-dg="mauds">Chọn màu ${fc}</button><button data-dg="an">🙈 Ẩn miền</button>` : ''}<button data-dg="huy">✕</button><span class="dgm" hidden style="display:flex;gap:4px;padding:2px 6px">${MD.map(c => `<button data-dg="mau" data-c="${c}" style="width:24px;height:24px;min-width:0;border-radius:50%;background:${c};border:2px solid #fff;padding:0"></button>`).join('')}<input type="color" value="${S.dgMau || '#22D1FD'}" style="width:28px;height:26px;padding:0;border:0;background:none"></span>`; }
    const top = (S.tb && !S.tb.hidden ? S.tb.getBoundingClientRect().bottom : 70) + 8; const bw = b.offsetWidth || 600; b.style.left = Math.max(8, (W.innerWidth - bw) / 2) + 'px'; b.style.top = Math.round(top) + 'px'; }

  /* ---------- trang viết thêm ---------- */
  function themTrang(op) {
    op = op || {};
    const wrap = O.trang, i = S.pages.length + (O.main ? 0 : 0), d = D.createElement('div'); d.className = 'cc-tr'; const soTrang = S.pages.filter(p => !p.p0).length + (O.main ? 2 : 1);
    d.innerHTML = `<div class="cc-trh"><b>Trang ${soTrang}</b>${op.bia ? `<span class="cc-trbia">📘 Bìa <select class="cc-chonbia" title="Đổi mẫu bìa">${(W.CCBia ? W.CCBia.DS : []).filter(b => b[0] !== 'khong').map(([k, t]) => `<option value="${k}"${k === op.bia.m ? ' selected' : ''}>${t}</option>`).join('')}</select></span>` : ''}${op.img ? `<span class="cc-trpdf" title="${(op.ten || '').replace(/"/g, '&quot;')}">📄 ${(op.ten || 'Ảnh').replace(/</g, '&lt;')}</span>` : ''}<label${op.img || op.bia ? ' hidden' : ''}>Nền <select title="33 mẫu nền: giấy, ô li tiểu học, bảng xanh, bảng đen, bảng trắng…">${NEN.map(([t, ds]) => `<optgroup label="${t}">${ds.map(([id, ten]) => `<option value="${id}"${id === (S.nenMoi || 'dong') ? ' selected' : ''}>${ten}</option>`).join('')}</optgroup>`).join('')}</select></label><label class="cc-mn"${op.img || op.bia ? ' hidden' : ''} title="Màu nền tuỳ chọn (giữ kiểu kẻ của mẫu)">🎨<small>Màu nền</small><input type="color" value="${S.mauNenMoi || NENX[S.nenMoi || 'dong'].mau}"></label><button data-t="nenall"${op.img || op.bia ? ' hidden' : ''} title="Dùng nền này cho mọi trang viết (trừ trang PDF)">⇊ Mọi trang</button><span class="cc-tzoom" title="Phóng to / thu nhỏ trang (Ctrl + lăn chuột, hoặc chụm 2 ngón)"><button data-z="-">−</button><button data-z="v">${Math.round(S.zp * 100)}%</button><button data-z="+">＋</button></span><button data-t="anh">⬇ Ảnh trang</button><button data-t="them" title="Thêm 1 trang ngay sau trang này">＋ Trang</button><button data-t="xoa">🗑 Xoá trang</button><button data-t="khoiphuc" title="Khôi phục trang vừa xoá nhầm"${(S.trangXoa || []).length ? '' : ' disabled'}>↺ Khôi phục</button><button data-t="an" class="cc-trnut" title="Ẩn cột công cụ trang">◀ Ẩn</button></div><button data-t="hien" class="cc-trhien" title="Hiện cột công cụ trang">▶</button><div class="cc-trv"><canvas class="cc-ink bg"></canvas><canvas class="cc-ink base"></canvas><canvas class="cc-ink cc-live live"></canvas></div>`;
    wrap.appendChild(d); O.root.classList.add('cotrang');
    const pg = { i, el: $('.cc-trv', d), bg: $('.bg', d), base: $('.base', d), live: $('.live', d), strokes: (op.strokes || []).slice(), norm: true, nen: op.nen || (op.img ? 'trong' : (S.nenMoi || 'dong')), mauNen: op.mauNen !== undefined ? op.mauNen : (op.img ? null : (S.mauNenMoi || null)), box: d, img: op.img || null, ar: op.ar || 1.414, pt: op.pt || null,
      bia: op.bia || null, anhId: op.anhId || (op.img ? uid() : null), imgBlob: op.imgBlob || null, anhLuu: !!op.anhLuu, tenAnh: op.ten || null, gd: op.gd || null };
    if (!NENX[pg.nen]) pg.nen = 'dong';
    if (op.ar) pg.el.style.aspectRatio = '1 / ' + op.ar;
    S.pages.push(pg); if (S.io) S.io.observe(d); ganSuKien(pg); d.style.width = rongTrang() * S.zp + 'px'; fit(pg); pg.live.classList.toggle('on', S.on && S.tool !== 'tay');
    d.querySelector('.cc-tzoom').onclick = e => { const z = e.target.closest('[data-z]'); if (!z) return; zoomTrang(z.dataset.z === '+' ? zpHT() * 1.2 : z.dataset.z === '-' ? zpHT() / 1.2 : 1, null, true); };
    $('label select', d).value = pg.nen; $('.cc-mn input', d).value = pg.mauNen || NENX[pg.nen].mau;
    $('label select', d).onchange = e => datNen(pg, e.target.value, null);
    if (pg.bia) $('.cc-chonbia', d).onchange = e => { pg.bia = Object.assign({}, pg.bia, { m: e.target.value }); veNen(pg); if (O.doiBia) O.doiBia(pg.bia); doi(); };
    $('.cc-mn input', d).addEventListener('input', e => datNen(pg, pg.nen, e.target.value));
    d.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return;
      if (b.dataset.t === 'anh') { const c = D.createElement('canvas'); c.width = pg.bg.width; c.height = pg.bg.height; const x = c.getContext('2d'); x.drawImage(pg.bg, 0, 0); x.drawImage(pg.base, 0, 0); moAnh(c, $('b', d).textContent); }
      else if (b.dataset.t === 'nenall') { S.pages.filter(p => !p.p0 && !p.img).forEach(p => datNen(p, pg.nen, pg.mauNen)); toast('Đã dùng nền "' + NENX[pg.nen].ten + '" cho mọi trang.'); }
      else if (b.dataset.t === 'xoa') { if (pg.strokes.length && !confirm('Xoá trang này cùng các nét đã viết? (bấm ↺ Khôi phục để lấy lại)')) return; xoaTrang(pg, true); }
      else if (b.dataset.t === 'them') { const moi = themTrang({ cuon: false }); chenSau(moi, pg); moi.box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else if (b.dataset.t === 'khoiphuc') khoiPhucTrang(pg);
      else if (b.dataset.t === 'an' || b.dataset.t === 'hien') { const an = b.dataset.t === 'an'; O.root.classList.toggle('cc-antrh', an); try { localStorage.setItem('cc_antrh', an ? '1' : ''); } catch (e) {} apTrang(); } });
    if (op.cuon !== false && !S.dangNap) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
    doi(); return pg;
  }
  /* bản 174: thêm trang ngay sau 1 trang · khôi phục trang đã xoá nhầm (giữ 10 trang gần nhất) */
  function chenSau(moi, pg) { const L = S.pages; L.splice(L.indexOf(moi), 1); L.splice(L.indexOf(pg) + 1, 0, moi); pg.box.after(moi.box); danhSo(); doi(); }
  function danhSo() { $$('.cc-tr', O.trang).forEach((t, k) => { $('.cc-trh b', t).textContent = 'Trang ' + (k + (O.main ? 2 : 1)); }); $$('[data-t=khoiphuc]', O.trang).forEach(b => { b.disabled = !(S.trangXoa || []).length; }); }
  function khoiPhucTrang(gan) {
    const z = (S.trangXoa || []).pop(); if (!z) { toast('Chưa có trang nào bị xoá.'); return; }
    const moi = themTrang(Object.assign({}, z.d, { img: z.img, imgBlob: z.imgBlob, anhLuu: z.anhLuu, cuon: false }));
    const ds = S.pages.filter(p => !p.p0 && p !== moi), truoc = ds[Math.min(z.vt, ds.length) - 1];
    if (truoc) chenSau(moi, truoc); else if (ds.length) { S.pages.splice(S.pages.indexOf(moi), 1); S.pages.splice(S.pages.indexOf(ds[0]), 0, moi); ds[0].box.before(moi.box); danhSo(); doi(); }
    danhSo(); moi.box.scrollIntoView({ behavior: 'smooth', block: 'start' }); toast('↺ Đã khôi phục trang.');
  }
  function xoaTrang(pg, giu) {
    if (giu) { const vt = S.pages.filter(p => !p.p0).indexOf(pg); (S.trangXoa = S.trangXoa || []).push({ vt, d: { nen: pg.nen, mauNen: pg.mauNen || null, ar: pg.ar, pt: pg.pt || null, bia: pg.bia || null, anhId: pg.anhId || null, ten: pg.tenAnh || null, strokes: pg.strokes.slice() }, img: pg.img, imgBlob: pg.imgBlob, anhLuu: pg.anhLuu }); if (S.trangXoa.length > 10) S.trangXoa.shift(); pg.img = null; }
    const wrap = O.trang; S.pages.splice(S.pages.indexOf(pg), 1); if (S.io) S.io.unobserve(pg.box); pg.box.remove(); S.undo = S.undo.map(e => e.filter(x => x.pg !== pg)).filter(e => e.length); S.redo = []; capNhatNut();
    if (pg.img && pg.img.src && pg.img.src.startsWith('blob:')) URL.revokeObjectURL(pg.img.src);
    danhSo(); if (!S.pages.some(p => !p.p0)) O.root.classList.remove('cotrang'); doi();
  }

  /* ---------- 📄 MỞ PDF / ẢNH ĐỂ VIẾT VẼ LÊN (bản 164) ---------- */
  async function nhapTep(fs) {
    fs = [...(fs || [])].filter(f => f && (/pdf/i.test(f.type) || /\.pdf$/i.test(f.name) || /^image\//.test(f.type))); if (!fs.length) { toast('Thầy cô chọn tệp PDF hoặc ảnh nhé.'); return; }
    if (S.dangMo) { toast('Đang mở tệp trước, thầy cô đợi một chút…'); return; } S.dangMo = true;
    const trangTrong = S.pages.filter(p => !p.p0 && !p.bia); if (trangTrong.length === 1 && !trangTrong[0].strokes.length && !trangTrong[0].img) xoaTrang(trangTrong[0]);   // bảng mới chỉ có 1 trang trắng: thay bằng tệp
    if (!S.on) bat(true);
    let dau = true, tong = 0;
    try {
      for (const f of fs) {
        if (/^image\//.test(f.type)) { const img = await taiAnh(URL.createObjectURL(f)); themTrang({ img, imgBlob: f, ar: img.naturalHeight / img.naturalWidth, ten: f.name, cuon: dau }); dau = false; tong++; continue; }
        if (!W.pdfjsLib) { toast('Đang tải bộ đọc PDF…'); await napJS(VEND + 'pdfjs/pdf.min.js'); }
        const L = W.pdfjsLib; L.GlobalWorkerOptions.workerSrc = VEND + 'pdfjs/pdf.worker.min.js';
        const doc = await L.getDocument({ data: new Uint8Array(await f.arrayBuffer()), standardFontDataUrl: VEND + 'pdfjs/standard_fonts/', isEvalSupported: false }).promise;
        const n = doc.numPages; let tu = 1, den = n;
        if (n > 40) { const r = prompt(`Tệp "${f.name}" có ${n} trang. Thầy cô muốn mở những trang nào? (ví dụ 1-30; tối đa 60 trang mỗi lần, mở tiếp bằng 📄 Mở PDF)`, '1-30'); if (r === null) { doc.destroy(); continue; }
          const m = String(r).match(/(\d+)\s*(?:[-–đến]+\s*(\d+))?/); if (m) { tu = Math.max(1, +m[1]); den = Math.min(n, m[2] ? +m[2] : tu); } else { tu = 1; den = 30; } if (den < tu) [tu, den] = [den, tu]; den = Math.min(den, tu + 59); }
        for (let i = tu; i <= den; i++) {
          toast(`Đang mở PDF: trang ${i - tu + 1}/${den - tu + 1}…`);
          const page = await doc.getPage(i), v1 = page.getViewport({ scale: 1 }), sc = Math.max(1, Math.min(3, 1600 / v1.width)), vp = page.getViewport({ scale: sc });
          const c = D.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
          await page.render({ canvasContext: x, viewport: vp }).promise;
          const blob = await thanhBlob(c, 'image/jpeg', 0.9); c.width = c.height = 1; page.cleanup();
          const img = await taiAnh(URL.createObjectURL(blob));
          themTrang({ img, imgBlob: blob, ar: v1.height / v1.width, pt: [v1.width, v1.height], ten: `${f.name} – tr. ${i}`, cuon: dau }); dau = false; tong++;
        }
        doc.destroy();
      }
      toast(tong ? `Đã mở ${tong} trang – thầy cô viết, vẽ trực tiếp lên trang nhé.` : 'Chưa mở trang nào.');
    } catch (e) { console.warn(e); toast('Chưa mở được tệp này (tệp hỏng hoặc có mật khẩu) – thầy cô thử tệp khác nhé.'); }
    finally { S.dangMo = false; }
  }
  /* ---------- ⬇ LƯU PDF: mọi trang viết thêm (nền + nét viết) thành 1 tệp (bản 164) ---------- */
  async function luuPDF(guiDi) {
    const ps = S.pages.filter(p => !p.p0); if (!ps.length) { toast('Chưa có trang nào để lưu – bấm ＋ Trang hoặc 📄 Mở PDF trước.'); return; }
    if (S.dangLuu) return; S.dangLuu = true;
    try {
      if (!W.PDFLib) { toast('Đang chuẩn bị lưu PDF…'); await napJS(VEND + 'pdf-lib.min.js'); }
      const doc = await W.PDFLib.PDFDocument.create(); doc.setTitle(O.ten ? O.ten() || 'Bảng viết' : 'Bảng viết'); doc.setAuthor((function(){try{var g=JSON.parse(localStorage.getItem('gvapp_gv')||'{}');if(g.ten&&g.ten!=='Nguyễn Văn A')return g.ten;}catch(e){}return 'Công cụ giảng dạy Toán';})());
      for (let k = 0; k < ps.length; k++) {
        const pg = ps[k]; toast(`Đang lưu trang ${k + 1}/${ps.length}…`);
        const ar = pg.W && pg.H ? pg.H / pg.W : pg.ar, tw = pg.img ? Math.max(1400, Math.min(2200, pg.img.naturalWidth)) : 1600, th = Math.round(tw * ar);
        const c = D.createElement('canvas'); c.width = tw; c.height = th; const x = c.getContext('2d'); veNenX(x, pg, tw, th);
        const m = D.createElement('canvas'); m.width = tw; m.height = th; const mx = m.getContext('2d'), gia = { norm: true, W: tw }; pg.strokes.forEach(s => veNet(mx, gia, s)); x.drawImage(m, 0, 0); m.width = m.height = 1;
        const bytes = new Uint8Array(await (await thanhBlob(c, 'image/jpeg', 0.9)).arrayBuffer()); c.width = c.height = 1;
        const im = await doc.embedJpg(bytes), [pw, ph] = pg.pt || [595.28, 595.28 * ar], p = doc.addPage([pw, ph]); p.drawImage(im, { x: 0, y: 0, width: pw, height: ph });
      }
      const blob = new Blob([await doc.save()], { type: 'application/pdf' }), ten = ((O.id && O.id()) || 'bang-viet') + '-' + new Date().toISOString().slice(0, 10) + '.pdf';
      if (guiDi) { await guiTep(blob, ten, 'application/pdf', 'PDF'); return; }
      const tep = W.File ? new File([blob], ten, { type: 'application/pdf' }) : null;
      if (tep && navigator.canShare && /iPad|iPhone|Android/i.test(navigator.userAgent) && navigator.canShare({ files: [tep] })) { try { await navigator.share({ files: [tep], title: ten }); toast('Đã gửi PDF.'); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      taiVe(blob, ten); toast(`Đã lưu ${ps.length} trang thành PDF: ${ten}`);
    } catch (e) { console.warn(e); toast('Chưa lưu được PDF – thầy cô thử lại nhé.'); }
    finally { S.dangLuu = false; }
  }

  /* ---------- 📤 CHIA SẺ (bản 169): Messenger, Zalo, Telegram, Gmail… qua bảng chia sẻ của máy ---------- */
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  function taiVe(blob, ten) { const a = D.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ten; D.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  async function guiTep(blob, ten, kieu, loai) {
    const tep = W.File ? new File([blob], ten, { type: kieu }) : null;
    if (tep && navigator.canShare) { let ok = false; try { ok = navigator.canShare({ files: [tep] }); } catch (e) {}
      if (ok) { try { await navigator.share({ files: [tep], title: ten, text: loai === 'goc' ? 'Tài liệu viết tay – mở bằng app Công cụ (toanthayphung.vn/cong-cu) để xem và viết tiếp.' : '' }); toast('Đã gửi ' + (loai === 'goc' ? 'file gốc' : 'PDF') + '.'); return; } catch (e) { if (e && e.name === 'AbortError') return; } } }
    taiVe(blob, ten); toast('Máy này chưa gửi thẳng được – em đã tải file "' + ten + '" về máy, thầy cô đính kèm vào Zalo / Messenger / Telegram / Gmail nhé.');
  }
  async function guiGoc(chiTai) {
    if (!W.CCTV) { toast('Chưa sẵn sàng – thầy cô tải lại trang nhé.'); return; } toast('Đang đóng gói file gốc…');
    try { const d = xuat(), meta = O.meta ? O.meta() : { ten: O.ten ? O.ten() : 'Bảng viết' }, mapAnh = {}; d.anh.forEach(a => { mapAnh[a.id] = a.blob; });
      const { blob, ten } = await W.CCTV.taoFileGoc(meta, d, id => mapAnh[id]);
      if (chiTai) { taiVe(blob, ten); toast('Đã tải file gốc: ' + ten); } else await guiTep(blob, ten, 'application/octet-stream', 'goc'); }
    catch (e) { console.warn(e); toast('Chưa đóng gói được file gốc – thầy cô thử lại nhé.'); }
  }
  function xuat() {      // dữ liệu để lưu vào máy
    const p0 = S.pages.find(p => p.p0);
    return { p0: p0 ? p0.strokes.slice() : null, trang: S.pages.filter(p => !p.p0).map(pg => ({ nen: pg.nen, mauNen: pg.mauNen || null, ar: pg.ar, pt: pg.pt || null, bia: pg.bia || null, anhId: pg.anhId || null, ten: pg.tenAnh || null, gd: pg.gd || null, strokes: pg.strokes.slice() })),
      anh: S.pages.filter(p => !p.p0 && p.img && p.imgBlob).map(pg => ({ id: pg.anhId, blob: pg.imgBlob, daLuu: pg.anhLuu, danhDau: () => { pg.anhLuu = true; } })) };
  }
  /* bản 189: LƯU NHANH – mỗi trang đổi thành 1 chuỗi JSON, trang không đổi dùng lại chuỗi cũ.
     Trước đây mỗi lần nhấc bút ~0,35 s máy chép TOÀN BỘ tài liệu (mọi trang, mọi nét) vào kho → tài liệu dài là đơ vài giây, nét mới chưa hiện. */
  const JSC = new WeakMap();
  const boQua = (k, v) => (k === 'canh' || k === 'dau') ? undefined : v;      // cạnh thước kẻ lúc đang vẽ – không cần lưu
  function jsTrang(pg, ep) { const st = pg.strokes, n = st.length, z = st[n - 1], c = JSC.get(pg);
    if (c && !ep && c.r === st && c.n === n && c.z === z) return c.j;
    const j = JSON.stringify(st, boQua); JSC.set(pg, { r: st, n, z, j }); return j; }
  function xuatJS() {      // giống xuat() nhưng nét mỗi trang là chuỗi JSON (sj) – chép vào kho rất nhanh
    const vh = W.innerHeight, gan = pg => { if (!pg.box) return true; const r = pg.box.getBoundingClientRect(); return r.bottom > -vh && r.top < 2 * vh; };
    const p0 = S.pages.find(p => p.p0);
    return { p0: null, p0j: p0 ? jsTrang(p0, true) : null, trang: S.pages.filter(p => !p.p0).map(pg => ({ nen: pg.nen, mauNen: pg.mauNen || null, ar: pg.ar, pt: pg.pt || null, bia: pg.bia || null, anhId: pg.anhId || null, ten: pg.tenAnh || null, gd: pg.gd || null, sj: jsTrang(pg, gan(pg)) })),
      anh: S.pages.filter(p => !p.p0 && p.img && p.imgBlob).map(pg => ({ id: pg.anhId, blob: pg.imgBlob, daLuu: pg.anhLuu, danhDau: () => { pg.anhLuu = true; } })) };
  }
  function nap(tai) {      // dựng lại các trang + nét đã lưu
    if (!tai) return; S.dangNap = true;
    try { const p0 = S.pages.find(p => p.p0); if (p0 && tai.p0) { p0.strokes = tai.p0.slice(); veLai(p0); }
      (tai.trang || []).forEach(t => themTrang(Object.assign({}, t, { cuon: false, anhLuu: true }))); }
    finally { S.dangNap = false; }
  }
  function anhTrang(i, rong) {      // ảnh nhỏ 1 trang (làm ảnh bìa trong thư viện)
    const pg = S.pages.filter(p => !p.p0)[i || 0]; if (!pg) return null; const ar = pg.ar || 1.414, w = rong || 240, h = Math.round(w * ar);
    const c = D.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); veNenX(x, pg, w, h);
    const m = D.createElement('canvas'); m.width = w; m.height = h; const mx = m.getContext('2d'); pg.strokes.forEach(s => { try { veNet(mx, { norm: true, W: w }, s); } catch (e) {} }); x.drawImage(m, 0, 0); return c;
  }

  /* =====================================================================
     NHÃN DÁN + CHÈN ẢNH (bản 167)
     ===================================================================== */
  const EMO = [
    ['😀 Cảm xúc', '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😍 🥰 😘 😋 😎 🤓 🧐 🤔 🤨 😐 😮 😲 😳 🥺 😢 😭 😤 😡 🤯 😱 😴 🤗 🥳 😜 🤩 😬 🙄 😓'],
    ['👍 Tay', '👏 👍 👎 👌 ✌️ 🤞 💪 🙌 👋 ☝️ 👉 👈 👆 👇 ✋ 🤝 🙏 ✍️ 👀 🧠'],
    ['🎒 Đồ vật', '📚 📖 📝 ✏️ 🖊️ 🖍️ 📐 📏 ✂️ 📌 📎 🔍 💡 🔔 ⏰ ⌛ 🎯 🏆 🥇 🥈 🥉 🎖️ 🎁 🎈 🎉 🎊 🧮 🧪 🔬 🔭 🌍 🚀 ✈️ 🚗 🚲 🏠 🏫 ⚽ 🏀 🎨 🎵 🎲 🧩 💰 💎 🔑'],
    ['🍎 Đồ ăn – con vật', '🍎 🍊 🍋 🍉 🍇 🍓 🍒 🍌 🥕 🌽 🍰 🎂 🍬 🍭 🍩 🍪 🧁 🐱 🐶 🐰 🐻 🐼 🦊 🐸 🐥 🐔 🐷 🐮 🐯 🦁 🐵 🐘 🦒 🐢 🐟 🐬 🦋 🐝 🐞'],
    ['🌸 Hoa lá – thiên nhiên', '🌸 🌺 🌻 🌷 🌹 🌼 💐 🏵️ 🍀 ☘️ 🌿 🌱 🌵 🌴 🌳 🍁 🍂 🍃 🌈 ☀️ ⛅ ☁️ 🌧️ ⛄ ❄️ 🌙 ⭐ 🌟 ✨ ⚡ 🔥 💧 🌊'],
    ['❤️ Trái tim', '❤️ 🧡 💛 💚 💙 💜 🤎 🖤 🤍 💖 💗 💓 💕 💞 💘 💝 ❣️ 💟 ❤️‍🔥 😻 🫶'],
    ['✅ Dấu – kí hiệu', '✅ ☑️ ✔️ ❌ ✖️ ⭕ ❗ ❓ ‼️ ⁉️ ⚠️ 🚫 💯 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ ➡️ ⬅️ ⬆️ ⬇️ ↗️ ↘️ 🔁 🆗 🆕 🔝 🎌 🚩']];
  const CUM = [['⚡ SIÊU BÍ KÍP', '#ff3d00', '#b71c1c'], ['🔑 BÍ KÍP', '#ffb300', '#e65100'], ['💬 NHẬN XÉT', '#29b6f6', '#1565c0'], ['🎯 KẾT LUẬN', '#ef5350', '#8e1b2b'], ['📌 GHI NHỚ', '#66bb6a', '#1b5e20'],
    ['⚠️ CHÚ Ý', '#ffa726', '#d84315'], ['❗ LƯU Ý', '#ff7043', '#bf360c'], ['💡 MẸO HAY', '#ffd54f', '#f57f17', '#3e2700'], ['✍️ VÍ DỤ', '#42a5f5', '#0d47a1'], ['📝 BÀI TẬP', '#7e57c2', '#4527a0'],
    ['✅ ĐÁP ÁN', '#26a69a', '#00695c'], ['🚫 SAI LẦM HAY GẶP', '#e53935', '#7f0000'], ['📐 CÔNG THỨC', '#1e88e5', '#0b1f3a'], ['📜 ĐỊNH LÝ', '#5c6bc0', '#1a237e'], ['📘 ĐỊNH NGHĨA', '#039be5', '#01579b'],
    ['🧭 PHƯƠNG PHÁP', '#8d6e63', '#4e342e'], ['🔎 CHỨNG MINH', '#78909c', '#37474f'], ['📋 TÓM TẮT', '#26c6da', '#00838f'], ['🧠 TƯ DUY', '#ab47bc', '#6a1b9a'], ['⭐ QUAN TRỌNG', '#fdd835', '#f9a825', '#3e2700'],
    ['BƯỚC 1', '#1565c0', '#0b1f3a'], ['BƯỚC 2', '#1565c0', '#0b1f3a'], ['BƯỚC 3', '#1565c0', '#0b1f3a'], ['BƯỚC 4', '#1565c0', '#0b1f3a'], ['✔ ĐÚNG', '#43a047', '#1b5e20'], ['✘ SAI', '#e53935', '#7f0000'],
    ['👏 TUYỆT VỜI!', '#ec407a', '#ad1457'], ['🌟 GIỎI LẮM!', '#ffca28', '#ff6f00', '#3e2700'], ['💪 CỐ LÊN!', '#ff7043', '#c62828'], ['🔥 9+ / 10 ĐIỂM', '#ff5722', '#b71c1c'], ['🏆 VDC', '#6d4c41', '#3e2723', '#ffe082'], ['❓ CÂU HỎI', '#29b6f6', '#01579b']]
    .map(([txt, m1, m2, mc]) => ({ txt, m1, m2, mc: mc || '#fff' }));
  function MENU_NHAN() {
    return `<div class="nhtop"><button data-k="anhmay2" class="anhmay">🖼 <b>Chèn ảnh từ máy</b><small>ảnh mới chụp / mới tải về trên điện thoại, iPad, máy tính · hoặc dán Ctrl+V · kéo thả ảnh vào trang</small></button></div>
      <b>🏷 Cụm từ bài học</b><span class="cum">${CUM.map((c, i) => `<button data-cum="${i}" style="--m1:${c.m1};--m2:${c.m2};--mc:${c.mc}">${c.txt}</button>`).join('')}</span>
      ${W.CCNhan174 ? W.CCNhan174.menu() : ''}
      ${EMO.map(([t, ds]) => `<b>${t}</b><span class="emo">${ds.split(' ').filter(Boolean).map(e => `<button data-emo="${e}">${e}</button>`).join('')}</span>`).join('')}`;
  }
  function trangGiua(cx, cy) {      // trang đang ở giữa màn hình (hoặc dưới điểm thả)
    const vw = W.innerWidth, vh = W.innerHeight, X = cx != null ? cx : vw / 2, Y = cy != null ? cy : vh / 2;
    let tot = null, dTot = 1e18;
    S.pages.forEach(pg => { if (pg.ngu) return; const r = pg.live.getBoundingClientRect(); if (r.bottom < 60 || r.top > vh || r.right < 0 || r.left > vw) return;
      const dx = X < r.left ? r.left - X : X > r.right ? X - r.right : 0, dy = Y < r.top ? r.top - Y : Y > r.bottom ? Y - r.bottom : 0, d = dx * dx + dy * dy; if (d < dTot) { dTot = d; tot = { pg, r }; } });
    if (!tot) return null; const { pg, r } = tot, cX = Math.max(r.left + 40, Math.min(r.right - 40, X)), cY = Math.max(Math.max(r.top, 130) + 40, Math.min(Math.min(r.bottom, vh) - 40, Y));
    return { pg, r, c: veTrang(pg, cX, cY) };
  }
  function veTrang(pg, cx, cy) { const r = pg.live.getBoundingClientRect(), sc = pg.norm ? pg.W : 1, f = r.width / (pg.W || r.width); return [(cx - r.left) / f / sc, (cy - r.top) / f / sc]; }
  const ccMH = pg => { const r = pg.live.getBoundingClientRect(); return (r.width / (pg.W || r.width)) * (pg.norm ? pg.W : 1); };      // 1 đơn vị trang = ? px màn hình
  function chenObj(o, diem) {
    if (!S.on) bat(true); const t = trangGiua(diem && diem[0], diem && diem[1]); if (!t) { toast('Thầy cô cuộn tới trang cần chèn rồi bấm lại nhé.'); return; }
    const k = ccMH(t.pg), rongPx = o.src ? Math.min(t.r.width * 0.6, (o.w || 400) / (W.devicePixelRatio || 1), 520) : o.emo ? 64 : 46;
    if (S.tool !== 'hinh') S.toolTruoc = S.tool; chonTool('hinh'); let c = t.c.slice(); const lech = 34 / k;      // đã có nhãn ở đúng chỗ đó thì đặt lệch xuống – sang phải
    for (let i = 0; i < 12 && t.pg.strokes.some(z => z.t === 'hinh' && (W.CCHinh.HINH[z.k] || {}).obj && Math.hypot(z.cx - c[0], z.cy - c[1]) < lech * 0.6); i++) { c = [c[0] + lech, c[1] + lech]; }
    const s = W.CCHinh.taoObj(o, c[0], c[1], rongPx / k, !!o.txt); ghiLS([t.pg]); t.pg.strokes.push(s); chonHinh(t.pg, s);
    return s;
  }
  async function chenAnhTep(fs, diem) {
    for (const f of fs) {
      try { const url = URL.createObjectURL(f), im = await taiAnh(url), M = 1600, k = Math.min(1, M / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k)), h = Math.max(1, Math.round(im.naturalHeight * k));
        const c = D.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); URL.revokeObjectURL(url);
        const trong = /png|gif|webp|svg/i.test(f.type), src = c.toDataURL(trong ? 'image/png' : 'image/jpeg', 0.9); c.width = c.height = 1;
        chenObj({ src, w, h }, diem); toast('Đã chèn ảnh – kéo để di chuyển, kéo góc để phóng to / thu nhỏ.'); }
      catch (e) { toast('Chưa mở được ảnh này – thầy cô thử ảnh khác nhé.'); }
    }
  }

  /* =====================================================================
     📐 BỘ DỤNG CỤ (bản 167): thước kẻ, ê ke 30°–60°, ê ke 45°, thước đo độ 180°, giác kế 360°, compa
     – nổi trên màn hình như dụng cụ thật: kéo để di chuyển, nút ⟳ hoặc 2 ngón để xoay
     – viết bằng bút sát mép thước / ê ke → nét tự thẳng theo mép, hiện độ dài (cm)
     – compa: kéo kim để đặt tâm, kéo đầu chì để đổi bán kính, kéo núm trên cùng để quay → vẽ cung / đường tròn
     ===================================================================== */
  const DC_MUC = [['thuoc', '📏', 'Thước kẻ 20 cm', 'kẻ thẳng sát mép, đo độ dài'], ['eke30', '📐', 'Ê ke 30° – 60°', 'kẻ góc vuông, góc 30°, 60°'], ['eke45', '◺', 'Ê ke vuông cân 45°', 'kẻ góc vuông, góc 45°'],
    ['doodo', '◠', 'Thước đo độ 180°', 'đo góc – kéo kim đỏ để đọc số đo'], ['giacke', '🧭', 'Giác kế 360°', 'đo góc quanh 1 điểm, có chân đế'], ['compa', '⚲', 'Compa', 'vẽ cung, đường tròn – đặt bán kính theo cm']];
  const DR = () => Math.min(2, W.devicePixelRatio || 1);
  function pxMM() { const t = S.pages.find(p => !p.p0 && !p.ngu); if (t) { const r = t.live.getBoundingClientRect(); if (r.width > 100) return r.width / 210; } return 96 / 25.4; }
  function khoiDC() {
    if (S.dc) return S.dc; const lop = D.createElement('canvas'); lop.className = 'cc-dclop'; host().appendChild(lop);
    S.dc = { lop, list: [], doDai: null }; sizeDC(); return S.dc;
  }
  function sizeDC() { const L = S.dc.lop, d = DR(); L.width = Math.round(W.innerWidth * d); L.height = Math.round(W.innerHeight * d); L.style.width = W.innerWidth + 'px'; L.style.height = W.innerHeight + 'px'; }
  const quay = (o, u, v) => { const c = Math.cos(o.g), s = Math.sin(o.g); return [o.x + u * c - v * s, o.y + u * s + v * c]; };
  function hinhDC(o) {      // kích thước + đỉnh (toạ độ cục bộ, đơn vị px màn hình)
    const m = o.mm;
    if (o.loai === 'thuoc') { const L = 212 * m, H = 30 * m; return { L, H, dinh: [[-L / 2, -H / 2], [L / 2, -H / 2], [L / 2, H / 2], [-L / 2, H / 2]], canh: [[0, 1], [3, 2]] }; }
    if (o.loai === 'eke30' || o.loai === 'eke45') { const a = 120 * m, b = o.loai === 'eke45' ? 120 * m : 120 * m * Math.tan(Math.PI / 6), gx = a / 3, gy = -b / 3;
      return { dinh: [[0 - gx, 0 - gy], [a - gx, 0 - gy], [0 - gx, -b - gy]], canh: [[0, 1], [1, 2], [2, 0]] }; }
    if (o.loai === 'doodo') { const R = 50 * m; return { R, dinh: [[-R - 4 * m, 0], [R + 4 * m, 0]], canh: [[0, 1]] }; }
    if (o.loai === 'giacke') return { R: 42 * m, dinh: [], canh: [] };
    return { dinh: [], canh: [] };
  }
  function themDC(loai) {
    khoiDC(); const old = S.dc.list.find(o => o.loai === loai); if (old) { boDC(old); veThanh(); veDC(); return; }      // bấm lần nữa = cất dụng cụ đó
    const m = pxMM(), vw = W.innerWidth, vh = W.innerHeight, tren = (S.tb ? S.tb.getBoundingClientRect().bottom : 120) + 20;
    const VT = { thuoc: [0.5, 0.72], eke30: [0.3, 0.5], eke45: [0.36, 0.56], doodo: [0.68, 0.55], giacke: [0.72, 0.42], compa: [0.45, 0.5] }[loai] || [0.5, 0.5];
    const o = { loai, mm: m, x: vw * VT[0], y: Math.max(tren + (loai === 'giacke' ? 50 * m : loai === 'doodo' ? 56 * m : loai === 'compa' ? 90 * m : 70 * m), vh * VT[1]), g: 0, kim: Math.PI / 4, els: [] };
    if (loai === 'compa') { o.r = 40 * m; o.th = 0; o.x = Math.min(o.x, vw - o.r - 40); }
    S.dc.list.push(o); taoTayDC(o); veThanh(); veDC();
    toast(loai === 'compa' ? 'Compa: kéo ✥ khớp để di chuyển cả compa · kéo vòng ở KIM để đặt tâm · kéo vòng ở ĐẦU CHÌ để đổi bán kính (tự hút vào điểm gần) · kéo ⟳ để quay vẽ.' : loai === 'doodo' || loai === 'giacke' ? 'Kéo thân để di chuyển, ⟳ để xoay, kéo chấm đỏ trên vành để đo góc.' : 'Kéo thân để di chuyển, ⟳ hoặc 2 ngón để xoay. Viết sát mép → nét thẳng theo mép.');
  }
  function boDC(o) { o.els.forEach(e => e.remove()); S.dc.list.splice(S.dc.list.indexOf(o), 1); }
  function catDC() { if (!S.dc) return; S.dc.list.slice().forEach(boDC); veThanh(); veDC(); }
  function nutDC(o, lop, nd, title) { const e = D.createElement('div'); e.className = 'cc-dctay ' + lop; e.innerHTML = nd || ''; if (title) e.title = title; host().appendChild(e); o.els.push(e); return e; }
  function taoTayDC(o) {
    if (o.loai === 'compa') {
      /* bản 179: compa sửa lại – kéo KHỚP (núm tròn giữa 2 chân) = di chuyển cả compa đi mọi chỗ trên trang;
         kéo KIM = chỉ dời kim (đầu chì đứng yên), kéo CHÌ = chỉ dời đầu chì; kim / chì tự hút vào điểm gần (đỉnh hình, đầu nét);
         compa nằm trên giấy: cuộn trang thì compa đi theo trang; kéo sát mép màn hình thì trang tự cuộn. */
      const kim = nutDC(o, 'tron kim', '<i></i>', 'Kéo để đặt KIM (tâm) – đầu chì đứng yên'), chi = nutDC(o, 'tron chi', '<i></i>', 'Kéo để đặt ĐẦU CHÌ (bán kính)'), num = nutDC(o, 'tron num', '⟳', 'Kéo vòng quanh để vẽ cung / đường tròn'), khop = nutDC(o, 'tron khop', '✥', 'Kéo để di chuyển cả compa');
      const dong = nutDC(o, 'tron dong', '✕', 'Cất compa'); dong.addEventListener('click', e => { e.stopPropagation(); boDC(o); veThanh(); veDC(); });
      const P0 = () => [o.x + o.r * Math.cos(o.th), o.y + o.r * Math.sin(o.th)];
      keoDC(kim, (dx, dy, e) => { const P = P0(); let C = hutDiem(e.clientX + o.lech[0], e.clientY + o.lech[1]); o.x = C[0]; o.y = C[1]; const v = [P[0] - o.x, P[1] - o.y]; o.r = Math.max(4 * o.mm, Math.hypot(v[0], v[1])); o.th = Math.atan2(v[1], v[0]); o.hienR = 1; tuCuon(e); },
        () => { o.hienR = 0; o.hut = null; }, e => { o.lech = [o.x - e.clientX, o.y - e.clientY]; });
      keoDC(chi, (dx, dy, e) => { const P = hutDiem(e.clientX + o.lech[0], e.clientY + o.lech[1]), v = [P[0] - o.x, P[1] - o.y]; o.r = Math.max(4 * o.mm, Math.min(200 * o.mm, Math.hypot(v[0], v[1]))); o.th = Math.atan2(v[1], v[0]); o.hienR = 1; tuCuon(e); },
        () => { o.hienR = 0; o.hut = null; }, e => { const P = P0(); o.lech = [P[0] - e.clientX, P[1] - e.clientY]; });
      keoDC(khop, (dx, dy, e) => { o.x += dx; o.y += dy; tuCuon(e); });
      let ve = null;
      keoDC(num, (dx, dy, e) => { if (!ve) return; let t = Math.atan2(e.clientY - o.y, e.clientX - o.x), d = t - ve.tc; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; ve.tc = t; ve.tong += d;
          if (Math.abs(ve.tong) >= 2 * Math.PI) ve.tong = Math.sign(ve.tong) * 2 * Math.PI; const th = ve.t0 + ve.tong; o.th = th; cungCompa(ve, th); },
        () => { if (!ve) return; const v = ve; ve = null; xongCompa(v); },
        e => { ve = batDauCompa(o); if (ve) { ve.tc = Math.atan2(e.clientY - o.y, e.clientX - o.x); } });
      return;
    }
    const than = nutDC(o, 'than ' + o.loai), xoay = nutDC(o, 'tron xoay', '⟳', 'Kéo để xoay (bắt góc 15°)'), dong = nutDC(o, 'tron dong', '✕', 'Cất dụng cụ');
    dong.addEventListener('click', e => { e.stopPropagation(); boDC(o); veThanh(); veDC(); });
    // thân: 1 ngón kéo, 2 ngón xoay
    const ptrs = new Map(); let g0 = null;
    than.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); try { than.setPointerCapture(e.pointerId); } catch (er) {} ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; g0 = { a: Math.atan2(b[1] - a[1], b[0] - a[0]), g: o.g }; o.hienGoc = 1; } });
    than.addEventListener('pointermove', e => { if (!ptrs.has(e.pointerId)) return; e.preventDefault(); const cu = ptrs.get(e.pointerId), moi = [e.clientX, e.clientY]; ptrs.set(e.pointerId, moi);
      if (ptrs.size >= 2 && g0) { const [a, b] = [...ptrs.values()]; o.g = batGoc(g0.g + Math.atan2(b[1] - a[1], b[0] - a[0]) - g0.a); o.x += (moi[0] - cu[0]) / 2; o.y += (moi[1] - cu[1]) / 2; }
      else { o.x += moi[0] - cu[0]; o.y += moi[1] - cu[1]; } veDC(); });
    const tha = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) { g0 = null; o.hienGoc = 0; veDC(); } }; than.addEventListener('pointerup', tha); than.addEventListener('pointercancel', tha);
    let gx = null;
    keoDC(xoay, (dx, dy, e) => { o.g = batGoc(gx.g + Math.atan2(e.clientY - o.y, e.clientX - o.x) - gx.a); }, () => { o.hienGoc = 0; }, e => { gx = { g: o.g, a: Math.atan2(e.clientY - o.y, e.clientX - o.x) }; o.hienGoc = 1; });
    if (o.loai === 'doodo' || o.loai === 'giacke') { const kim = nutDC(o, 'tron kimdo', '', 'Kéo để đo góc');
      keoDC(kim, (dx, dy, e) => { let a = Math.atan2(e.clientY - o.y, e.clientX - o.x) - o.g; a = -a; while (a < 0) a += 2 * Math.PI; while (a >= 2 * Math.PI) a -= 2 * Math.PI;
        if (o.loai === 'doodo') a = a > 1.5 * Math.PI ? 0 : Math.min(Math.PI, a); const dg = a * 180 / Math.PI, tr = Math.round(dg); if (Math.abs(dg - tr) < 0.35) a = tr * Math.PI / 180; o.kim = a; o.hienKim = 1; }, () => { o.hienKim = 0; }); }
  }
  const batGoc = g => { const st = Math.PI / 12, r = Math.round(g / st) * st; return Math.abs(g - r) < 0.035 ? r : g; };
  function keoDC(el, khiKeo, khiTha, khiBam) {
    let id = null, L = null;
    el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); id = e.pointerId; L = [e.clientX, e.clientY]; try { el.setPointerCapture(id); } catch (er) {} if (khiBam) khiBam(e); veDC(); });
    el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; e.preventDefault(); const ds = e.getCoalescedEvents ? e.getCoalescedEvents() : [], evs = ds.length ? ds : [e];
      evs.forEach(k => { khiKeo(k.clientX - L[0], k.clientY - L[1], k); L = [k.clientX, k.clientY]; }); veDC(); });
    const xong = e => { if (e.pointerId !== id) return; id = null; if (khiTha) khiTha(e); veDC(); }; el.addEventListener('pointerup', xong); el.addEventListener('pointercancel', xong);
  }
  /* mép để kẻ thẳng */
  function canhGan(cx, cy) {
    let tot = null, dmin = 26;
    S.dc.list.forEach(o => { const h = hinhDC(o), P = h.dinh.map(([u, v]) => quay(o, u, v));
      h.canh.forEach(([i, j]) => { const A = P[i], B = P[j], dx = B[0] - A[0], dy = B[1] - A[1], L2 = dx * dx + dy * dy, t = ((cx - A[0]) * dx + (cy - A[1]) * dy) / L2; if (t < -0.05 || t > 1.05) return;
        const d = Math.abs((cx - A[0]) * dy - (cy - A[1]) * dx) / Math.sqrt(L2); if (d < dmin) { dmin = d; tot = { A, B, o }; } }); });
    return tot;
  }
  function chieuCanh(c, cx, cy) { const { A, B } = c, dx = B[0] - A[0], dy = B[1] - A[1], L2 = dx * dx + dy * dy, t = ((cx - A[0]) * dx + (cy - A[1]) * dy) / L2; return [A[0] + t * dx, A[1] + t * dy]; }
  function hutDiem(X, Y) {      // bản 179: điểm quan trọng gần nhất trên trang (đỉnh hình, đầu nét, điểm đã chấm) trong bán kính 14px
    let tot = null, dmin = 14;
    S.pages.forEach(pg => { if (pg.ngu || !pg.live) return; const r = pg.live.getBoundingClientRect(); if (X < r.left - 20 || X > r.right + 20 || Y < r.top - 20 || Y > r.bottom + 20) return;
      const k = scOf(pg) * (r.width / (pg.W || r.width)), M = q => [r.left + q[0] * k, r.top + q[1] * k];
      const thu = q => { const p = M(q), d = Math.hypot(p[0] - X, p[1] - Y); if (d < dmin) { dmin = d; tot = p; } };
      pg.strokes.forEach(s => { try {
        if (s.t === 'hinh') { if (s.diem) s.diem.forEach(thu); else { const V = W.CCHinh.vien(s); V.forEach(L => { if (L.length <= 14) L.forEach(thu); else { thu(L[0]); thu(L[L.length - 1]); } }); if (s.cx != null && /tron|elip/.test(s.k)) thu([s.cx, s.cy]); } }
        else if (s.p && s.p.length) { thu(s.p[0]); thu(s.p[s.p.length - 1]); if (s.p.length === 1 || s.nd) s.p.forEach(thu); } } catch (e) { } }); });
    if (S.dc) S.dc.hut = tot; return tot || [X, Y];
  }
  let cuonH = 0;
  function tuCuon(e) { clearInterval(cuonH); const H = W.innerHeight, v = e.clientY < 110 ? -12 : e.clientY > H - 50 ? 12 : 0; if (v) cuonH = setInterval(() => { W.scrollBy(0, v); }, 30); else cuonH = 0; W.addEventListener('pointerup', () => { clearInterval(cuonH); }, { once: true }); }
  let cuonY = null;
  W.addEventListener('scroll', () => { const y = W.scrollY; if (cuonY != null && S && S.dc && S.dc.list.length) { const d = y - cuonY; if (d) { S.dc.list.forEach(o => { o.y -= d; }); veDC(); } } cuonY = y; }, { passive: true });
  /* compa: vẽ cung lên trang dưới tâm */
  function batDauCompa(o) {
    const t = S.pages.map(pg => ({ pg, r: pg.live.getBoundingClientRect() })).find(({ r }) => o.x >= r.left && o.x <= r.right && o.y >= r.top && o.y <= r.bottom && !0);
    if (!t || t.pg.ngu) { toast('Đặt kim compa lên trang viết rồi quay nhé.'); return null; }
    const pg = t.pg, sc = pg.norm ? pg.W : 1, dut = S.tool === 'dut', b = S.tool === 'but' ? S.butK : 'bi', w = (dut ? S.co.dut : S.tool === 'but' ? S.coB[S.butK] : S.coB.bi) / sc;
    const s = dut ? { t: 'dut', kd: S.dtK || 'dut', c: S.mau, w, p: [] } : { t: 'but', b, c: S.mau, w, p: [] };
    return { o, pg, s, t0: o.th, tong: 0, last: o.th };
  }
  function cungCompa(v, th) {
    const { o, pg, s } = v, buoc = Math.max(0.01, Math.min(0.06, 3 / Math.max(1, o.r))), a = v.last, n = Math.max(1, Math.ceil(Math.abs(th - a) / buoc));
    if (!s.p.length) s.p.push(veTrang(pg, o.x + o.r * Math.cos(a), o.y + o.r * Math.sin(a)).concat(s.t === 'but' ? [null, 0] : []));
    for (let i = 1; i <= n; i++) { const t = a + (th - a) * i / n; s.p.push(veTrang(pg, o.x + o.r * Math.cos(t), o.y + o.r * Math.sin(t)).concat(s.t === 'but' ? [null, 0] : [])); }
    v.last = th; const x = pg.live.getContext('2d'); clearLive(pg); veNet(x, pg, s);
  }
  function xongCompa(v) { const { pg, s } = v; clearLive(pg); if (s.p.length < 3) return; ghiLS([pg]); pg.strokes.push(s); veNet(pg.base.getContext('2d'), pg, s); }

  /* ---------- vẽ dụng cụ (lớp phủ màn hình) ---------- */
  let hDC = 0; function veDC() { if (!S.dc || hDC) return; hDC = requestAnimationFrame(() => { hDC = 0; veDCNgay(); }); }
  function datTay(el, X, Y) { el.style.transform = `translate(${X}px,${Y}px)`; }
  function veDCNgay() {
    const L = S.dc.lop, d = DR(), x = L.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W.innerWidth, W.innerHeight);
    S.dc.list.forEach(o => { const h = hinhDC(o); x.save();
      if (o.loai === 'thuoc') veThuoc(x, o, h); else if (o.loai === 'eke30' || o.loai === 'eke45') veEke(x, o, h); else if (o.loai === 'doodo') veDoDo(x, o, h, false); else if (o.loai === 'giacke') veDoDo(x, o, h, true); else veCompa(x, o);
      x.restore();
      // tay nắm
      if (o.loai === 'compa') return; const [than, xoay, dong, kim] = o.els;
      if (o.loai === 'thuoc') { than.style.width = h.L + 'px'; than.style.height = h.H + 'px'; than.style.transform = `translate(${o.x - h.L / 2}px,${o.y - h.H / 2}px) rotate(${o.g}rad)`; const p = quay(o, h.L / 2 + 22, 0), q = quay(o, -h.L / 2 - 22, 0); datTay(xoay, p[0], p[1]); datTay(dong, q[0], q[1]); }
      else if (o.loai === 'eke30' || o.loai === 'eke45') { const xs = h.dinh.map(p => p[0]), ys = h.dinh.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, hh = Math.max(...ys) - y0;
        than.style.width = w + 'px'; than.style.height = hh + 'px'; than.style.clipPath = `polygon(${h.dinh.map(([u, v]) => `${u - x0}px ${v - y0}px`).join(',')})`; than.style.transformOrigin = `${-x0}px ${-y0}px`; than.style.transform = `translate(${o.x + x0}px,${o.y + y0}px) rotate(${o.g}rad)`;
        const p = quay(o, h.dinh[1][0] + 20, h.dinh[1][1] + 16), q = quay(o, h.dinh[2][0] - 18, h.dinh[2][1] - 14); datTay(xoay, p[0], p[1]); datTay(dong, q[0], q[1]); }
      else { const R = h.R + 6 * o.mm, ban = o.loai === 'doodo'; than.style.width = 2 * R + 'px'; than.style.height = (ban ? R : 2 * R) + 'px'; than.style.borderRadius = ban ? `${R}px ${R}px 0 0` : '50%'; than.style.transformOrigin = `${R}px ${R}px`; than.style.transform = `translate(${o.x - R}px,${o.y - R}px) rotate(${o.g}rad)`;
        const p = quay(o, R + 22, ban ? 10 : 0), q = quay(o, -R - 22, ban ? 10 : 0); datTay(xoay, p[0], p[1]); datTay(dong, q[0], q[1]); const k = quay(o, (h.R + 2) * Math.cos(-o.kim), (h.R + 2) * Math.sin(-o.kim)); datTay(kim, k[0], k[1]); }
    });
    S.dc.list.filter(o => o.loai === 'compa').forEach(o => { const [kim, chi, num, khop, dong] = o.els, P = [o.x + o.r * Math.cos(o.th), o.y + o.r * Math.sin(o.th)], H = o.H || [o.x, o.y - 80], K = o.K || H; datTay(kim, o.x, o.y); datTay(chi, P[0], P[1]); datTay(num, K[0], K[1]); if (khop) datTay(khop, H[0], H[1]); if (dong) datTay(dong, K[0] + 34, K[1]);
      if (S.dc.hut && o.hienR) { x.save(); x.strokeStyle = '#d62828'; x.lineWidth = 1.5; x.beginPath(); x.arc(S.dc.hut[0], S.dc.hut[1], 7, 0, 7); x.stroke(); x.restore(); } });
    if (S.dc.doDai) { const { a, b } = S.dc.doDai, cm = Math.hypot(b[0] - a[0], b[1] - a[1]) / pxMM() / 10; nhanNoi(x, b[0] + 18, b[1] - 18, soCo(Math.round(cm * 10) / 10) + ' cm'); }
  }
  function nhanNoi(x, X, Y, t) { x.save(); x.font = '700 15px "Be Vietnam Pro",Arial,sans-serif'; const w = x.measureText(t).width + 16; x.fillStyle = 'rgba(11,31,58,.92)'; x.beginPath(); x.roundRect ? x.roundRect(X, Y - 13, w, 26, 8) : x.rect(X, Y - 13, w, 26); x.fill(); x.fillStyle = '#ffd66b'; x.textBaseline = 'middle'; x.fillText(t, X + 8, Y + 1); x.restore(); }
  function nhua(x, mau1, mau2) { const g = x.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, mau1); g.addColorStop(1, mau2); return g; }
  function veThuoc(x, o, h) {
    const m = o.mm, { L, H } = h; x.translate(o.x, o.y); x.rotate(o.g);
    x.shadowColor = 'rgba(0,0,0,.28)'; x.shadowBlur = 14; x.shadowOffsetY = 6; x.fillStyle = 'rgba(232,244,255,.78)'; x.beginPath(); x.rect(-L / 2, -H / 2, L, H); x.fill(); x.shadowColor = 'transparent';
    const g = x.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(0.18, 'rgba(255,255,255,0)'); g.addColorStop(0.82, 'rgba(0,40,90,0)'); g.addColorStop(1, 'rgba(0,40,90,.22)'); x.fillStyle = g; x.fillRect(-L / 2, -H / 2, L, H);
    x.strokeStyle = 'rgba(11,31,58,.55)'; x.lineWidth = 1; x.strokeRect(-L / 2 + .5, -H / 2 + .5, L - 1, H - 1);
    const x0 = -L / 2 + 6 * m; x.strokeStyle = '#0b1f3a'; x.fillStyle = '#0b1f3a'; x.font = `600 ${Math.max(9, 3.2 * m)}px "Be Vietnam Pro",Arial,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'top';
    for (let i = 0; i <= 200; i++) { const X = x0 + i * m, l = i % 10 === 0 ? 7 * m : i % 5 === 0 ? 4.6 * m : 2.8 * m; x.lineWidth = i % 10 === 0 ? 1.1 : 0.7; x.beginPath(); x.moveTo(X, -H / 2); x.lineTo(X, -H / 2 + l); x.stroke();
      x.beginPath(); x.moveTo(X, H / 2); x.lineTo(X, H / 2 - l * 0.6); x.stroke(); if (i % 10 === 0) x.fillText(i / 10, X, -H / 2 + 7.6 * m); }
    x.font = `700 ${Math.max(8, 2.6 * m)}px "Be Vietnam Pro",Arial,sans-serif`; x.fillStyle = 'rgba(11,31,58,.55)'; x.fillText('cm', 0, H / 2 - 8.5 * m);
    if (o.hienGoc) { x.rotate(-o.g); nhanNoi(x, -30, -H / 2 - 50, Math.round(((o.g * 180 / Math.PI) % 180 + 180) % 180) + '°'); }
  }
  function veEke(x, o, h) {
    const m = o.mm, P = h.dinh; x.translate(o.x, o.y); x.rotate(o.g);
    const duong = Q => { x.beginPath(); Q.forEach(([u, v], i) => i ? x.lineTo(u, v) : x.moveTo(u, v)); x.closePath(); };
    x.shadowColor = 'rgba(0,0,0,.28)'; x.shadowBlur = 14; x.shadowOffsetY = 6; duong(P); x.fillStyle = 'rgba(214,236,255,.72)'; x.fill(); x.shadowColor = 'transparent';
    const c = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], ins = P.map(([u, v]) => [c[0] + (u - c[0]) * 0.45, c[1] + (v - c[1]) * 0.45]);
    x.save(); duong(ins); x.globalCompositeOperation = 'destination-out'; x.fill(); x.restore(); duong(ins); x.strokeStyle = 'rgba(11,31,58,.45)'; x.lineWidth = 1.2; x.stroke();
    const g = x.createLinearGradient(P[2][0], P[2][1], P[1][0], P[1][1]); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(0,40,90,.15)'); duong(P); x.fillStyle = g; x.fill();
    duong(P); x.strokeStyle = 'rgba(11,31,58,.6)'; x.lineWidth = 1.2; x.stroke();
    // vạch mm dọc 2 cạnh góc vuông
    x.strokeStyle = '#0b1f3a'; x.fillStyle = '#0b1f3a'; x.font = `600 ${Math.max(8, 2.8 * m)}px "Be Vietnam Pro",Arial,sans-serif`; x.textAlign = 'center';
    const vach = (A, B, ra) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, nx = ra[0], ny = ra[1];
      for (let i = 0; i * m <= L - 4 * m; i++) { const l = i % 10 === 0 ? 5.5 * m : i % 5 === 0 ? 3.6 * m : 2.2 * m, X = A[0] + ux * i * m, Y = A[1] + uy * i * m; x.lineWidth = i % 10 === 0 ? 1 : .6; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + nx * l, Y + ny * l); x.stroke();
        if (i % 10 === 0 && i) x.fillText(i / 10, X + nx * 8.5 * m, Y + ny * 8.5 * m + 3); } };
    vach(P[0], P[1], [0, -1]); vach(P[0], P[2], [1, 0]);
    const lb = o.loai === 'eke45' ? ['90°', '45°', '45°'] : ['90°', '30°', '60°']; x.font = `700 ${Math.max(9, 3.4 * m)}px "Be Vietnam Pro",Arial,sans-serif`; x.fillStyle = 'rgba(142,27,43,.85)';
    P.forEach(([u, v], i) => { const t = [u + (c[0] - u) * 0.22, v + (c[1] - v) * 0.22]; x.fillText(lb[i], t[0], t[1] + 4); });
    if (o.hienGoc) { x.rotate(-o.g); nhanNoi(x, -24, -60, Math.round(((o.g * 180 / Math.PI) % 360 + 360) % 360) + '°'); }
  }
  function veDoDo(x, o, h, tron) {
    const m = o.mm, R = h.R; x.translate(o.x, o.y); x.rotate(o.g);
    if (tron) {      // chân đế giác kế
      x.save(); x.strokeStyle = '#6d4c41'; x.lineCap = 'round'; x.lineWidth = 6; [[-0.55, 1], [0, 1.12], [0.55, 1]].forEach(([u, v]) => { x.beginPath(); x.moveTo(0, R * 0.2); x.lineTo(u * R * 1.1, R + v * R * 0.9); x.stroke(); });
      x.fillStyle = '#4e342e'; x.fillRect(-7, R * 0.1, 14, R * 0.25); x.restore(); }
    const ve = () => { x.beginPath(); if (tron) x.arc(0, 0, R + 6 * m, 0, 2 * Math.PI); else { x.arc(0, 0, R + 6 * m, Math.PI, 2 * Math.PI); x.lineTo(R + 6 * m, 6 * m); x.lineTo(-R - 6 * m, 6 * m); x.closePath(); } };
    x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 16; x.shadowOffsetY = 7; ve(); x.fillStyle = tron ? 'rgba(255,248,225,.82)' : 'rgba(214,236,255,.72)'; x.fill(); x.shadowColor = 'transparent';
    const g = x.createRadialGradient(-R * .3, -R * .5, R * .1, 0, 0, R * 1.1); g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(.7, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,40,90,.18)'); ve(); x.fillStyle = g; x.fill();
    ve(); x.strokeStyle = 'rgba(11,31,58,.6)'; x.lineWidth = 1.3; x.stroke();
    // lỗ giữa (thước đo độ) / mặt số
    if (!tron) { x.save(); x.beginPath(); x.arc(0, 0, R * 0.32, Math.PI, 2 * Math.PI); x.closePath(); x.globalCompositeOperation = 'destination-out'; x.fill(); x.restore(); x.beginPath(); x.arc(0, 0, R * 0.32, Math.PI, 2 * Math.PI); x.strokeStyle = 'rgba(11,31,58,.45)'; x.stroke(); }
    const het = tron ? 360 : 180; x.strokeStyle = '#0b1f3a'; x.fillStyle = '#0b1f3a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i <= het; i++) { if (tron && i === 360) break; const a = -i * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), l = i % 10 === 0 ? 7 * m : i % 5 === 0 ? 4.8 * m : 2.8 * m; x.lineWidth = i % 10 === 0 ? 1.1 : .6;
      x.beginPath(); x.moveTo(c * R, s * R); x.lineTo(c * (R - l), s * (R - l)); x.stroke();
      if (i % 10 === 0) { x.font = `600 ${Math.max(8, 2.9 * m)}px "Be Vietnam Pro",Arial,sans-serif`; x.save(); x.translate(c * (R - 10.5 * m), s * (R - 10.5 * m)); x.rotate(a + Math.PI / 2); x.fillText(i, 0, 0); x.restore();
        if (!tron) { x.font = `500 ${Math.max(7, 2.3 * m)}px "Be Vietnam Pro",Arial,sans-serif`; x.fillStyle = 'rgba(142,27,43,.85)'; x.save(); x.translate(c * (R - 16 * m), s * (R - 16 * m)); x.rotate(a + Math.PI / 2); x.fillText(180 - i, 0, 0); x.restore(); x.fillStyle = '#0b1f3a'; } } }
    if (!tron) { x.lineWidth = 1.2; x.beginPath(); x.moveTo(-R - 4 * m, 0); x.lineTo(R + 4 * m, 0); x.stroke(); }
    x.beginPath(); x.moveTo(-5 * m, 0); x.lineTo(5 * m, 0); x.moveTo(0, -5 * m); x.lineTo(0, tron ? 5 * m : 0); x.lineWidth = 1.4; x.strokeStyle = '#d62828'; x.stroke();
    // kim đo góc
    const a = -o.kim; x.strokeStyle = '#d62828'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * (R + 2), Math.sin(a) * (R + 2)); x.stroke();
    if (!tron) { x.strokeStyle = 'rgba(214,40,40,.5)'; x.beginPath(); x.arc(0, 0, R * 0.22, a, 0); x.stroke(); }
    x.rotate(-o.g); const deg = o.kim * 180 / Math.PI; nhanNoi(x, R * 0.12, tron ? -R * 0.18 : -R * 0.5, (Math.round(deg * 10) / 10).toString().replace('.', ',') + '°');
    if (o.hienGoc) nhanNoi(x, -R - 10, -R - 40, 'Xoay ' + Math.round(((o.g * 180 / Math.PI) % 360 + 360) % 360) + '°');
  }
  function veCompa(x, o) {
    const m = o.mm, C = [o.x, o.y], P = [o.x + o.r * Math.cos(o.th), o.y + o.r * Math.sin(o.th)], Lg = Math.max(70 * m, o.r * 0.62), M = [(C[0] + P[0]) / 2, (C[1] + P[1]) / 2];
    const n = [Math.sin(o.th), -Math.cos(o.th)], hh = Math.sqrt(Math.max(4, Lg * Lg - (o.r / 2) ** 2)), H = [M[0] + n[0] * hh, M[1] + n[1] * hh], K = [H[0] + n[0] * 26, H[1] + n[1] * 26]; o.H = H; o.K = K;
    x.lineCap = 'round';
    const chan = (A, B, w, mau) => { const g = x.createLinearGradient(A[0] - 6, A[1], A[0] + 6, A[1]); g.addColorStop(0, '#5f6b7a'); g.addColorStop(.5, mau); g.addColorStop(1, '#3d4652'); x.strokeStyle = g; x.lineWidth = w; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke(); };
    x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 10; x.shadowOffsetY = 5;
    chan(H, [C[0] + (H[0] - C[0]) * 0.1, C[1] + (H[1] - C[1]) * 0.1], 8, '#dfe6ee'); chan(H, [P[0] + (H[0] - P[0]) * 0.22, P[1] + (H[1] - P[1]) * 0.22], 8, '#dfe6ee'); x.shadowColor = 'transparent';
    { const T = [C[0] + (H[0] - C[0]) * 0.1, C[1] + (H[1] - C[1]) * 0.1], L = Math.hypot(T[0] - C[0], T[1] - C[1]) || 1, nx = -(T[1] - C[1]) / L, ny = (T[0] - C[0]) / L; x.fillStyle = '#2b2f36'; x.beginPath(); x.moveTo(T[0] + nx * 2.2, T[1] + ny * 2.2); x.lineTo(C[0], C[1]); x.lineTo(T[0] - nx * 2.2, T[1] - ny * 2.2); x.closePath(); x.fill(); }      // kim nhọn (bản 174)
    const Q = [P[0] + (H[0] - P[0]) * 0.22, P[1] + (H[1] - P[1]) * 0.22]; x.strokeStyle = '#f4c542'; x.lineWidth = 6; x.beginPath(); x.moveTo(Q[0], Q[1]); x.lineTo(P[0] + (H[0] - P[0]) * 0.05, P[1] + (H[1] - P[1]) * 0.05); x.stroke();      // bút chì
    { const T = [P[0] + (H[0] - P[0]) * 0.05, P[1] + (H[1] - P[1]) * 0.05], L = Math.hypot(T[0] - P[0], T[1] - P[1]) || 1, nx = -(T[1] - P[1]) / L, ny = (T[0] - P[0]) / L; x.fillStyle = S.mau; x.beginPath(); x.moveTo(T[0] + nx * 3, T[1] + ny * 3); x.lineTo(P[0], P[1]); x.lineTo(T[0] - nx * 3, T[1] - ny * 3); x.closePath(); x.fill(); }      // đầu chì nhọn (bản 174)
    const g = x.createRadialGradient(H[0] - 3, H[1] - 3, 1, H[0], H[1], 11); g.addColorStop(0, '#fff'); g.addColorStop(1, '#7d8794'); x.fillStyle = g; x.beginPath(); x.arc(H[0], H[1], 10, 0, 7); x.fill();
    x.strokeStyle = '#3d4652'; x.lineWidth = 5; x.beginPath(); x.moveTo(H[0], H[1]); x.lineTo(K[0], K[1]); x.stroke();
    if (o.hienR) { x.setLineDash([5, 4]); x.strokeStyle = 'rgba(214,40,40,.7)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(C[0], C[1]); x.lineTo(P[0], P[1]); x.stroke(); x.setLineDash([]);
      x.beginPath(); x.arc(C[0], C[1], o.r, 0, 2 * Math.PI); x.strokeStyle = 'rgba(214,40,40,.25)'; x.stroke(); nhanNoi(x, M[0] + 12, M[1] + 22, 'r = ' + soCo(Math.round(o.r / pxMM()) / 10) + ' cm'); }
  }

  /* =====================================================================
     ⏱ ĐỒNG HỒ ĐẾM NGƯỢC (bản 167)
     ===================================================================== */
  function dongHo() {
    let p = $('.cc-dh', host()); if (p) { p.remove(); clearInterval(dongHo.h); return; }
    p = D.createElement('div'); p.className = 'cc-dh';
    p.innerHTML = `<div class="dau" title="Kéo để di chuyển"><b>⏱ Hẹn giờ</b><button data-d="nho" title="Thu gọn">—</button><button data-d="dong" title="Đóng">✕</button></div>
      <div class="so">05:00</div><div class="than"><div class="mau">${[1, 2, 3, 5, 10, 15, 20, 45].map(n => `<button data-p="${n * 60}">${n}′</button>`).join('')}<button data-p="30">30″</button></div>
      <div class="dat"><label><input type="number" min="0" max="180" value="5" class="ph"> phút</label><label><input type="number" min="0" max="59" value="0" class="gi"> giây</label><button data-d="dat">Đặt giờ</button></div>
      <div class="nut"><button data-d="chay" class="chinh">▶ Bắt đầu</button><button data-d="lai">↺ Đặt lại</button><label class="am"><input type="checkbox" checked> 🔔 Chuông</label></div></div>`;
    host().appendChild(p); p.style.left = Math.max(8, W.innerWidth - 360) + 'px'; p.style.top = Math.round(Math.max(140, (S.tb && !S.tb.hidden ? S.tb.getBoundingClientRect().bottom : 0) + 12)) + 'px';      // dưới thanh bút, không che nút
    let tong = 300, con = 300, het = 0, chay = false; const so = $('.so', p);
    const hien = () => { const s = Math.max(0, Math.ceil(con)), h = Math.floor(s / 3600), mi = Math.floor(s % 3600 / 60), se = s % 60; so.textContent = (h ? h + ':' + String(mi).padStart(2, '0') : String(mi).padStart(2, '0')) + ':' + String(se).padStart(2, '0');
      p.classList.toggle('gap', chay && con <= 10 && con > 0); p.classList.toggle('het', con <= 0); if (con <= 0) so.textContent = 'HẾT GIỜ!'; $('[data-d=chay]', p).textContent = chay ? '⏸ Tạm dừng' : con < tong && con > 0 ? '▶ Chạy tiếp' : '▶ Bắt đầu'; };
    const chuong = () => { if (!$('.am input', p).checked) return; try { const A = new (W.AudioContext || W.webkitAudioContext)(); [0, 0.45, 0.9].forEach(t => { const o = A.createOscillator(), g = A.createGain(); o.type = 'sine'; o.frequency.value = 880; o.connect(g); g.connect(A.destination); g.gain.setValueAtTime(0.0001, A.currentTime + t); g.gain.exponentialRampToValueAtTime(0.5, A.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, A.currentTime + t + 0.38); o.start(A.currentTime + t); o.stop(A.currentTime + t + 0.4); }); } catch (e) {} };
    const datGio = s => { tong = con = Math.max(1, s); chay = false; clearInterval(dongHo.h); hien(); };
    const tick = () => { con = (het - Date.now()) / 1000; if (con <= 0) { con = 0; chay = false; clearInterval(dongHo.h); chuong(); } hien(); };
    p.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.p) { datGio(+b.dataset.p); $('.ph', p).value = Math.floor(+b.dataset.p / 60); $('.gi', p).value = +b.dataset.p % 60; return; } const k = b.dataset.d;
      if (k === 'dong') { clearInterval(dongHo.h); p.remove(); } else if (k === 'nho') p.classList.toggle('gon');
      else if (k === 'dat') datGio((+$('.ph', p).value || 0) * 60 + (+$('.gi', p).value || 0));
      else if (k === 'lai') datGio(tong);
      else if (k === 'chay') { if (chay) { chay = false; clearInterval(dongHo.h); hien(); } else { if (con <= 0) con = tong; het = Date.now() + con * 1000; chay = true; clearInterval(dongHo.h); dongHo.h = setInterval(tick, 200); hien(); } } });
    // bản 174: kéo 4 cạnh + 4 góc để phóng to / thu nhỏ – chữ số to theo
    p.insertAdjacentHTML('beforeend', ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map(h => `<i class="cc-dhk ${h}" data-dhk="${h}"></i>`).join('')); p.style.transformOrigin = '0 0';
    let tl = 1, kk = null; const W0 = 340;
    p.addEventListener('pointerdown', e => { const h = e.target.closest('[data-dhk]'); if (!h) return; e.preventDefault(); h.setPointerCapture(e.pointerId); const r = p.getBoundingClientRect(); kk = { h: h.dataset.dhk, x: e.clientX, y: e.clientY, r, t0: tl, H0: p.offsetHeight }; });
    p.addEventListener('pointermove', e => { if (!kk) return; const { h, r } = kk, dx = e.clientX - kk.x, dy = e.clientY - kk.y;
      let w = r.width + (/e/.test(h) ? dx : /w/.test(h) ? -dx : 0), hh = r.height + (/s/.test(h) ? dy : /n/.test(h) ? -dy : 0);
      const t = Math.max(0.5, Math.min(4, /[ew]/.test(h) && /[ns]/.test(h) ? Math.max(w / (W0 * kk.t0) , hh / (kk.H0 * kk.t0)) * kk.t0 : /[ew]/.test(h) ? w / W0 : hh / kk.H0));
      tl = t; p.style.transform = `scale(${t})`; const nw = W0 * t, nh = kk.H0 * t;
      p.style.left = (/w/.test(h) ? r.right - nw : r.left) + 'px'; p.style.top = (/n/.test(h) ? r.bottom - nh : r.top) + 'px'; });
    p.addEventListener('pointerup', () => { kk = null; }); p.addEventListener('pointercancel', () => { kk = null; });
    // kéo panel
    const dau = $('.dau', p); let k0 = null;
    dau.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; k0 = [e.clientX - p.offsetLeft, e.clientY - p.offsetTop]; dau.setPointerCapture(e.pointerId); });
    dau.addEventListener('pointermove', e => { if (!k0) return; p.style.left = Math.max(0, Math.min(W.innerWidth - 80, e.clientX - k0[0])) + 'px'; p.style.top = Math.max(0, Math.min(W.innerHeight - 40, e.clientY - k0[1])) + 'px'; });
    dau.addEventListener('pointerup', () => { k0 = null; });
    hien();
  }

  /* ---------- thanh công cụ ---------- */
  /* bản 189: công cụ ĐOẠN THẲNG (thay "Nét đứt"): nét đứt · nét liền · mũi tên 1 chiều · mũi tên 2 chiều */
  const DT_TEN = { dut: 'Nét đứt', lien: 'Nét liền', mt1: 'Mũi tên 1 chiều', mt2: 'Mũi tên 2 chiều' };
  const DT_MO = { dut: 'cạnh khuất trong hình không gian', lien: 'cạnh thấy, đoạn nối điểm', mt1: 'chỉ hướng, véc tơ', mt2: 'đo khoảng cách, chiều dài' };
  const svgDT = (dash, a1, a2) => `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M5 26 27 6" stroke="#0b1f3a" stroke-width="2.6" ${dash ? 'stroke-dasharray="4.5 3.5" stroke-linecap="butt"' : 'stroke-linecap="round"'}/>${a2 ? '<path d="M5 26l2.2-8.4 6.2 6.2z" fill="#0b1f3a"/>' : !a1 ? '<circle cx="5" cy="26" r="2" fill="#0b1f3a"/>' : ''}${a1 ? '<path d="M27 6l-2.2 8.4-6.2-6.2z" fill="#0b1f3a"/>' : '<circle cx="27" cy="6" r="2" fill="#0b1f3a"/>'}</svg>`;
  const DT_IC = { dut: svgDT(1), lien: svgDT(0), mt1: svgDT(0, 1), mt2: svgDT(0, 1, 1) };
  function thanh() {
    const tb = D.createElement('div'); tb.className = 'cc-vtb'; tb.hidden = true;
    const nutT = t => `<button data-tool="${t}" title="${TEN[t]}">${TEN[t].split(' ')[0]}<small>${TEN[t].split(' ').slice(1).join(' ')}</small></button>`;
    tb.innerHTML = `<div class="g">${nutT('tay')}<button data-tool="mui" title="➤ Con trỏ chọn: bấm điểm để kéo điểm · bấm đoạn / đường / vùng tô để chọn, kéo, Delete xoá · kéo chỗ trống để chọn cả hình · chuột phải (chạm giữ) vào điểm, đoạn thẳng để mở tuỳ chọn"><svg viewBox="0 0 26 26" width="22" height="22" aria-hidden="true"><path d="M5 3L5 21L9.5 16.8L12.8 24L15.8 22.6L12.5 15.5L19 15.5Z" fill="#0b1f3a" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg><small>Chọn</small></button><span class="dd"><button data-tool="but" title="Bút – bấm lần nữa để chọn loại bút">🖊<small class="tenbut">Bút bi ▾</small></button><span class="menu but" hidden><b>Chọn loại bút</b>${BUT.filter(b => b[0] !== 'hoa').map(([k, ten, mo]) => `<button data-but="${k}"><canvas data-icbut="${k}" width="120" height="40"></canvas><span><b>${ten}</b><small>${mo}</small></span></button>`).join('')}<b>🌸 Bút hoạ tiết <small>(trang trí đường viền)</small></b><span class="emo hoatiet">${HOA.map(e => `<button data-hoa="${e}">${e}</button>`).join('')}</span></span></span><span class="dd"><button data-tool="dut" title="Đoạn thẳng – bấm để chọn: nét đứt, nét liền, mũi tên 1 chiều, mũi tên 2 chiều. Đầu mút tự dính vào điểm / cạnh có sẵn"><span class="icdt">${DT_IC[S.dtK || 'dut']}</span><small class="tendt">${DT_TEN[S.dtK || 'dut']} ▾</small></button><span class="menu dt" hidden><b>Đoạn thẳng – chọn kiểu nét</b>${Object.keys(DT_TEN).map(k => `<button data-dt="${k}"><span class="icdt">${DT_IC[k]}</span><span><b>${DT_TEN[k]}</b><small>${DT_MO[k]}</small></span></button>`).join('')}<small class="mgoi">Đầu mút tự dính vào đỉnh, cạnh có sẵn (cả hình 3D). Đặt bút lên điểm nằm trên cạnh rồi kéo DỌC cạnh → điểm trượt trên cạnh.</small></span></span><button data-tool="hl" title="Bút tô sáng (highlight)"><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><g transform="rotate(35 16 16)"><rect x="11" y="3" width="10" height="16" rx="2" fill="#ffe14d" stroke="#8a6d00" stroke-width=".8"/><rect x="11" y="3" width="10" height="4.5" rx="1.5" fill="#2b2f36"/><path d="M11 19h10l-1.6 4.5h-6.8z" fill="#f5f5f5" stroke="#8a6d00" stroke-width=".7"/><path d="M13.4 23.5h5.2l-.9 3.2h-3.4z" fill="#ffd400" stroke="#8a6d00" stroke-width=".6"/></g><rect x="3" y="26" width="17" height="3.4" rx="1" fill="rgba(255,225,77,.75)"/></svg><small>Tô sáng</small></button>
      <button data-tool="laze" title="Bút laser – nhấc bút 3 giây thì tự tắt"><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><defs><linearGradient id="lzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9edf2"/><stop offset=".5" stop-color="#8a96a6"/><stop offset="1" stop-color="#3d4652"/></linearGradient></defs><g transform="rotate(-38 16 16)"><rect x="4" y="13" width="20" height="6" rx="3" fill="url(#lzg)" stroke="#2b2f36" stroke-width=".7"/><rect x="9" y="12.2" width="3" height="2" rx=".6" fill="#d62828"/><path d="M24 14.2h2.6l1.6 1.8-1.6 1.8H24z" fill="#2b2f36"/></g><circle cx="27.3" cy="6.2" r="2.4" fill="#ff2a2a"/><circle cx="27.3" cy="6.2" r="4.4" fill="none" stroke="rgba(255,42,42,.45)" stroke-width="1.4"/></svg><small>Laser</small></button><span class="dd"><button data-k="tayds" data-tool2="tayxoa" title="Tẩy"><svg class="ic3d" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><g stroke="rgba(40,20,30,.45)" stroke-width=".6" stroke-linejoin="round"><polygon points="3,15 11,10 19.1,13.6 11.1,18.6" fill="#ffc9d6"/><polygon points="3,15 11.1,18.6 11.1,24.6 3,21" fill="#f2849f"/><polygon points="11.1,18.6 19.1,13.6 29,18 21,23" fill="#6ec1ff"/><polygon points="11.1,18.6 21,23 21,29 11.1,24.6" fill="#1e88e5"/><polygon points="21,23 29,18 29,24 21,29" fill="#1260b0"/></g><path d="M16 20.8 24 15.8M16 26.8V20.8" stroke="#fff" stroke-width="1.3" opacity=".9"/><path d="M4.5 15.4 10.8 11.4" stroke="#fff" stroke-width="1" opacity=".7"/></svg><small>Tẩy ▾</small></button><span class="menu tay" hidden><button data-tool="tayxoa">✏️ Tẩy tuỳ ý <small>(đi đến đâu xoá đến đó)</small></button><span class="dautay" title="Hình đầu tẩy">${DAU_TAY.map(([k, ic, ten]) => `<button data-dautay="${k}" title="${ten}"><span>${ic}</span><small>${ten}</small></button>`).join('')}</span><button data-tool="taynet">🧽 Tẩy đối tượng <small>(chạm vào chữ viết, đường, miền tô, hình nào → xoá cả cái đó)</small></button><button data-tool="tayvung">⬚ Xoá theo vùng <small>(khoanh vùng → hỏi Xoá / Không)</small></button></span></span>
      <span class="dd"><button data-k="hinhds" title="Hình phẳng 2D có sẵn: kéo để vẽ, chọn để phóng to / thu nhỏ / xoay"><svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true"><path d="M16 4 29 27H3z" fill="rgba(34,209,253,.25)" stroke="#0b1f3a" stroke-width="2" stroke-linejoin="round"/></svg><small>2D ▾</small></button><span class="menu hinh" hidden><span class="kn"><span>Kiểu nét khi vẽ hình:</span><button data-netdut="0">— Nét liền</button><button data-netdut="1">┄ Nét đứt</button></span>${W.CCHinh.NHOM.map(([t, ks]) => `<b>${t}</b><span class="hl">${ks.map(k => `<button data-hinh="${k}" title="${W.CCHinh.HINH[k].ten}"><canvas data-ic="${k}"></canvas><small>${W.CCHinh.HINH[k].ten}</small></button>`).join('')}</span>`).join('')}</span></span>
      <span class="dd"><button data-k="k3dds" title="Hình không gian: chóp, lăng trụ, hộp, trụ, nón, cầu… – xoay 3D, thiết diện">🧊<small>3D ▾</small></button><span class="menu hinh" hidden><b>✍ Vẽ tay – kéo đỉnh tuỳ ý</b><span class="hl">${W.CCHinh.KG.map(k => `<button data-hinh="${k}" title="${W.CCHinh.HINH[k].ten} – chọn hình rồi kéo các chấm vàng ở đỉnh"><canvas data-ic="${k}"></canvas><small>${W.CCHinh.HINH[k].ten}</small></button>`).join('')}</span>${W.CCHinh3D.NHOM.map(t => `<b>${t}</b><span class="hl">${W.CCHinh3D.MUC.filter(x => x.nhom === t).map(x => `<button data-hinh="k3d:${x.m}" title="${x.ten} – kéo chấm vàng ở đỉnh, hình vẫn giữ tính chất"><canvas data-ic="k3d:${x.m}"></canvas><small>${x.ten}</small></button>`).join('')}</span>`).join('')}</span></span>
      <span class="dd"><button data-k="nhands" title="Nhãn dán: cảm xúc, đồ vật, hoa lá, trái tim, cụm từ Bí kíp – Kết luận…, chèn ảnh từ máy">😊<small>Nhãn ▾</small></button><span class="menu hinh nhan" hidden>${MENU_NHAN()}</span></span>
      <span class="dd"><button data-k="dcds" title="Dụng cụ: thước kẻ, ê ke, thước đo độ, giác kế, compa">📐<small>Dụng cụ ▾</small></button><span class="menu dc" hidden>${DC_MUC.map(([k, ic, ten, mo]) => `<button data-dc="${k}"><span class="icdc">${ic}</span><span><b>${ten}</b><small>${mo}</small></span></button>`).join('')}<button data-dc="cat">🧺 <span><b>Cất hết dụng cụ</b></span></button></span></span>
      <span class="dd"><button data-k="toands" title="Công cụ Toán: máy tính, đồ thị Oxy, không gian Oxyz">🧮<small>Toán ▾</small></button><span class="menu toan" hidden><button data-toan="may">🧮 <span><b>Máy tính Toán</b><small>tính, phương trình, hệ, bảng, ∫, d/dx</small></span></button><button data-toan="chupmay">📸 <span><b>Chụp cửa sổ máy tính → dán</b><small>chọn cửa sổ máy tính (cửa sổ khác) 1 lần, khoanh màn hình LCD → dán lên trang + chép sang Word</small></span></button><button data-toan="oxy">📈 <span><b>Đồ thị Oxy</b><small>tự khung, giao trục, cực trị, tô vùng</small></span></button><button data-toan="oxyz">🧊 <span><b>Không gian Oxyz</b><small>điểm, đường, mặt phẳng, mặt cầu, giao, thiết diện</small></span></button><button data-toan="giai">🤖 <span><b>Giải toán từng bước</b><small>gõ đề → Bước 1, 2… Kết luận · giữ 1 giây dán lên trang</small></span></button><button data-toan="mohinh">🎬 <span><b>Mô hình 3D động</b><small>cắt đôi, trải phẳng, quay tròn xoay 360°, kéo đỉnh giữ tính chất</small></span></button><b class="cs-nhom">✨ Công cụ trực quan (bản 179)</b><button data-toan="gapgiay">✂ <span><b>Gấp giấy</b><small>hình chữ nhật, tam giác, tròn, elip, parabol… gấp đôi / theo nếp tự chọn</small></span></button><button data-toan="xacsuat">🎲 <span><b>Xác suất</b><small>xúc xắc 3D, đồng xu, vòng quay 1–100 số, tần suất</small></span></button><button data-toan="dongho">🕘 <span><b>Đồng hồ học xem giờ</b><small>cấp 1 – kéo kim, đọc giờ, đố giờ ngẫu nhiên</small></span></button><button data-toan="phanso">½ <span><b>Phân số trực quan</b><small>cấp 1–2 – hình tròn / thanh, so sánh, quy đồng</small></span></button><button data-toan="trucso">↔ <span><b>Trục số</b><small>cấp 2–3 – cộng trừ số nguyên, tập nghiệm bất phương trình</small></span></button><button data-toan="ltg">◯ <span><b>Đường tròn lượng giác</b><small>cấp 3 – trục tan, cot, OM · mô hình động sin cos tan cot</small></span></button><b class="cs-nhom">🆕 Công cụ mới (bản 181)</b><button data-toan="taphop">⋂ <span><b>Phép toán tập hợp</b><small>khoảng, đoạn, ℝ ℚ 𝕀 ∅ · giao, hợp, hiệu, phần bù · giản đồ Ven · công thức đếm</small></span></button><button data-toan="mien">▦ <span><b>Miền nghiệm BPT bậc nhất hai ẩn</b><small>1 → 10 BPT, kẻ sọc / tô màu, giao điểm phân số, GTLN – GTNN</small></span></button><button data-toan="bbt">📊 <span><b>Bảng biến thiên + đồ thị</b><small>bậc 1–4, phân thức 1/1, 2/1, hàm bất kì · các bước khảo sát · tiệm cận</small></span></button><button data-toan="bienhinh">🔁 <span><b>Các phép biến hình</b><small>tịnh tiến, đối xứng trục / tâm / mặt phẳng, vị tự, quay – hình phẳng và khối</small></span></button><button data-toan="chianhom">🧺 <span><b>Chia nhóm đồ vật</b><small>mẫu giáo – lớp 1: chia nhóm, dư, kéo thả, tự khoanh</small></span></button><button data-toan="doidv">⚖️ <span><b>Đổi đơn vị đo</b><small>độ dài, khối lượng, diện tích, thể tích, thời gian, vận tốc, góc · bảng đơn vị · luyện tập</small></span></button></span></span>
      <span class="dd"><button data-tool="chon" title="Vùng chọn – bấm lần nữa để đổi kiểu (tự do / hình chữ nhật)">⬚<small class="tenchon">Chọn ▾</small></button><span class="menu chonk" hidden><button data-chon="tudo">〰 Tự do <small>(khoanh vùng bất kỳ)</small></button><button data-chon="chunhat">⬚ Hình chữ nhật</button></span></span><button data-k="mic" title="Nói để viết: bấm rồi đọc, chữ tự hiện trong khung">🎤<small>Nói</small></button></div>
      <div class="g"><span class="dd"><button data-k="mau" title="Màu"><i class="mau"></i><small>Màu</small></button><span class="menu luoi" hidden>${MAUS.map((c, i) => `<button data-mau="${c}" data-mi="${i}" style="--c:${c}" aria-label="${c}"></button>`).join('')}<label class="tuy" title="Màu tuỳ chọn">＋<input type="color" value="#d62828"></label><small class="mgoi">Chuột phải / chạm giữ 1 ô màu để đổi thành màu yêu thích</small><input type="color" class="cc-doimau" hidden></span></span>
      <label class="co" title="Độ to nét – chạm để mở thanh kéo lớn"><input type="range" min="0" max="1000" step="1"><i class="cham"></i><b class="so"></b></label></div>
      <div class="g"><button data-k="undo" title="Hoàn tác (Ctrl+Z)">↶</button><button data-k="redo" title="Làm lại (Ctrl+Y)">↷</button>
      <button data-k="anh" title="Chụp hình đang xoay (kèm nét viết) để sao chép / chia sẻ">📷<small>Ảnh hình</small></button><button data-k="anhmay" title="Chèn ảnh từ máy (ảnh mới chụp / mới tải về trên điện thoại, iPad, máy tính) – hoặc dán Ctrl+V">🖼<small>Ảnh</small></button><input type="file" class="cc-anhtep" accept="image/*" multiple hidden><button data-k="dongho" title="Hẹn giờ đếm ngược">⏱<small>Hẹn giờ</small></button><span class="dd"><button data-k="pdfds" title="Mở PDF · Lưu PDF · Chia sẻ qua Zalo, Messenger, Gmail…">📄<small>PDF ▾</small></button><span class="menu cs" hidden><button data-k="pdf">📂 <span><b>Mở PDF</b><small>mở tệp PDF hoặc ảnh làm trang để viết, vẽ lên</small></span></button><button data-k="luupdf">⬇ <span><b>Lưu PDF</b><small>lưu mọi trang kèm nét viết thành 1 tệp PDF</small></span></button><b class="cs-nhom">📤 Chia sẻ</b><button data-cs="pdf">📄 <span><b>Gửi file PDF</b><small>Zalo, Messenger, Telegram, Gmail… – ai cũng xem được</small></span></button><button data-cs="goc">📦 <span><b>Gửi file gốc (.ccv)</b><small>người nhận mở bằng app Công cụ để xem và viết tiếp</small></span></button><button data-cs="taipdf">⬇ <span><b>Tải PDF về máy</b></span></button><button data-cs="taigoc">⬇ <span><b>Tải file gốc về máy</b></span></button></span></span><input type="file" class="cc-tep" accept="application/pdf,.pdf,image/*" multiple hidden><span class="dd"><button data-k="chieuds" title="Chiếu khi dạy Zoom">📺<small>Chiếu ▾</small></button><span class="menu chieu182" hidden><b>Chiếu khi dạy Zoom</b><button data-k="chieumay">📡 <span><b>Chiếu lên máy tính</b><small>máy tính chỉ hiện trang viết kín màn hình – iPad vẫn đủ thanh công cụ (Zoom: Share → Screen trên máy tính)</small></span></button><button data-k="zoomchieu">⛶ <span><b>Chiếu Zoom trên iPad</b><small>ẩn tiêu đề web và cột trang, trang giãn kín bề ngang</small></span></button></span></span><button data-k="dong" title="Tắt bộ viết">✕</button></div>`;
    O.root.appendChild(tb); S.tb = tb;
    const dongMenu = () => $$('.menu', tb).forEach(m => m.hidden = true);
    tb.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k;
      if (b.dataset.but) { S.butK = b.dataset.but; chonTool('but'); dongMenu(); return; }
      if (b.dataset.hoa) { S.butK = 'hoa'; S.hoaE = b.dataset.hoa; chonTool('but'); dongMenu(); toast('Bút hoạ tiết ' + b.dataset.hoa + ' – kéo bút để rải hoạ tiết đều theo nét.'); return; }
      if (b.dataset.dautay) { S.dauTay = b.dataset.dautay; chonTool('tayxoa'); dongMenu(); return; }
      if (k === 'zoomchieu') { dongMenu(); chieuZoom(); return; }
      if (k === 'chieumay') { dongMenu(); if (W.CCChieu182) W.CCChieu182.phat(); else toast('Chưa tải xong chức năng chiếu – thầy tải lại trang nhé.'); return; }
      if (k === 'mic') { dongMenu(); moMic(); return; }
      if (b.dataset.toan === 'chupmay') { dongMenu(); if (W.CCChupMay) W.CCChupMay.mo({ chen: chenObj, toast }); return; }
      if (b.dataset.toan && W.CCToan174) { dongMenu(); W.CCToan174.gan({ host, chen: chenObj, toast }); if (b.dataset.toan === 'mohinh') { if (W.CCMoHinh175) W.CCMoHinh175.moHinh(); return; } const M179 = { gapgiay: 'gapGiay', xacsuat: 'xacSuat', dongho: 'dongHo', phanso: 'phanSo', trucso: 'trucSo', ltg: 'duongTronLG' }[b.dataset.toan]; if (M179) { if (W.CCCongCu179) W.CCCongCu179[M179](); return; } const M181 = { taphop: ['CCTapHop181', 'tapHop'], mien: ['CCMien181', 'mienNghiem'], bbt: ['CCBBT181', 'bangBienThien'], bienhinh: ['CCBienHinh181', 'bienHinh'], chianhom: ['CCNhom181', 'chiaNhom'], doidv: ['CCNhom181', 'doiDonVi'] }[b.dataset.toan]; if (M181) { if (W[M181[0]]) W[M181[0]][M181[1]](); return; } W.CCToan174[{ may: 'mayTinh', oxy: 'doThi', oxyz: 'oxyz', giai: 'giaiToan' }[b.dataset.toan]](); return; }
      if (b.dataset.chon) { S.chonK = b.dataset.chon; chonTool('chon'); dongMenu(); return; }
      if (b.dataset.tool === 'chon' && S.tool === 'chon') { const m = $('.menu.chonk', tb), mo = m.hidden; dongMenu(); m.hidden = !mo; return; }
      if (b.dataset.emo && W.CCNhan174 && b.closest('.ki') && !W.CCNhan174.laEmo(b.dataset.emo)) { const o = W.CCNhan174.kiAnh(b.dataset.emo, S.mau); chenObj(o); dongMenu(); return; }
      if (b.dataset.cum2) { chenObj(JSON.parse(b.dataset.cum2)); dongMenu(); return; }
      if (b.dataset.hnh != null && W.CCNhan174) { chenObj(W.CCNhan174.anh(+b.dataset.hnh)); dongMenu(); return; }
      if (b.dataset.the != null && W.CCNhan174) { chenObj(W.CCNhan174.theAnh(+b.dataset.the)); dongMenu(); return; }
      if (b.dataset.banh != null && W.CCNhan174) { dongMenu(); const t = prompt('Ghi tên người được chúc mừng sinh nhật:', ''); if (t && t.trim()) { chenObj(W.CCNhan174.banh(t.trim())); toast('Đã đặt bánh sinh nhật – kéo để di chuyển, kéo góc để phóng to.'); } return; }
      if (b.dataset.emo || b.dataset.cum != null) { const o = b.dataset.emo ? { emo: b.dataset.emo } : Object.assign({}, CUM[+b.dataset.cum]); chenObj(o); dongMenu(); return; }
      if (b.dataset.dc) { dongMenu(); if (b.dataset.dc === 'cat') catDC(); else themDC(b.dataset.dc); return; }
      if (k === 'anhmay2') { dongMenu(); const f = $('.cc-anhtep', tb); f.value = ''; f.click(); return; }
      if (b.dataset.dt) { S.dtK = b.dataset.dt; chonTool('dut'); dongMenu(); luuCD(); return; }
      if (b.dataset.tool === 'dut') { const m = $('.menu.dt', tb), mo = m.hidden; if (S.tool !== 'dut') chonTool('dut'); dongMenu(); m.hidden = !mo; return; }      // bản 189: bấm là hiện 4 kiểu đoạn thẳng
      if (b.dataset.tool === 'but' && S.tool === 'but') { const m = $('.menu.but', tb), mo = m.hidden; dongMenu(); m.hidden = !mo; return; }
      if (b.dataset.tool) { chonTool(b.dataset.tool); dongMenu(); return; }
      if (b.dataset.netdut) { S.netDut = b.dataset.netdut === '1'; if (S.sel && S.sel.s.k !== 'k3d') suaHinh(h => { h.dash = S.netDut; }); veThanh(); return; }
      if (b.dataset.hinh) { S.hinhK = b.dataset.hinh; chonTool('hinh'); dongMenu(); return; }
      if (b.dataset.mau) { S.mau = b.dataset.mau; if (S.sel) suaHinh(h => { h.c = S.mau; }); else if (S.tool === 'tay' || S.tool.startsWith('tay') || S.tool === 'chon') chonTool('but'); veThanh(); dongMenu(); return; }
      if (b.dataset.cs) { dongMenu(); const c = b.dataset.cs; if (c === 'pdf') luuPDF(true); else if (c === 'taipdf') luuPDF(false); else guiGoc(c === 'taigoc'); return; }
      if (k === 'tayds' || k === 'mau' || k === 'hinhds' || k === 'k3dds' || k === 'nhands' || k === 'dcds' || k === 'toands' || k === 'csds' || k === 'pdfds' || k === 'chieuds') { const m = $('.menu', b.parentNode), mo = m.hidden; dongMenu(); m.hidden = !mo; return; }
      dongMenu();
      if (k === 'undo') hoan(S.undo, S.redo); else if (k === 'redo') hoan(S.redo, S.undo);
      else if (k === 'anh') moAnh(anhHinh(), 'Hình ' + (O.ten() || ''));
      else if (k === 'trang') themTrang(); else if (k === 'dong') bat(false);
      else if (k === 'anhmay') { const f = $('.cc-anhtep', tb); f.value = ''; f.click(); } else if (k === 'dongho') dongHo();
      else if (k === 'pdf') { const f = $('.cc-tep', tb); f.value = ''; f.click(); } else if (k === 'luupdf') luuPDF();
    });
    $('.cc-anhtep', tb).addEventListener('change', e => { const fs = [...e.target.files]; e.target.value = ''; chenAnhTep(fs); });
    { const ip = $('.cc-doimau', tb); let o = null, hen = 0;
      const mo = b => { o = b; ip.value = MAUS[+b.dataset.mi]; ip.click(); };
      tb.addEventListener('contextmenu', e => { const b = e.target.closest('[data-mi]'); if (!b) return; e.preventDefault(); mo(b); });
      tb.addEventListener('pointerdown', e => { const b = e.target.closest('[data-mi]'); if (!b || e.pointerType === 'mouse') return; hen = setTimeout(() => { hen = 0; b.dataset.giu = 1; mo(b); }, 600); });
      tb.addEventListener('pointerup', () => { clearTimeout(hen); });
      tb.addEventListener('click', e => { const b = e.target.closest('[data-giu]'); if (b) { e.stopPropagation(); delete b.dataset.giu; } }, true);
      ip.addEventListener('input', () => { if (!o) return; const i = +o.dataset.mi, c = ip.value; MAUS[i] = c; o.dataset.mau = c; o.style.setProperty('--c', c); o.setAttribute('aria-label', c); try { localStorage.setItem('cc_maus', JSON.stringify(MAUS)); } catch (e) {} S.mau = c; if (S.sel) suaHinh(h => { h.c = c; }); veThanh(); }); }
    $('.cc-tep', tb).addEventListener('change', e => { const fs = [...e.target.files]; e.target.value = ''; nhapTep(fs); });
    $('input[type=color]', tb).addEventListener('input', e => { S.mau = e.target.value; if (S.sel) suaHinh(h => { h.c = S.mau; }, 1); else if (!['but', 'dut', 'hl', 'hinh'].includes(S.tool)) chonTool('but'); veThanh(); });
    $('.co input', tb).addEventListener('input', e => datCo(viTriSangCo(+e.target.value / 1000)));
    $('.co input', tb).addEventListener('pointerdown', e => { if ($('.co input', tb).disabled) return; e.preventDefault(); moCo(e); });
    $('.co', tb).addEventListener('click', e => { if (e.target.closest('input')) return; e.preventDefault(); if (!$('.co input', tb).disabled) moCo(null); });
    $$('canvas[data-icbut]', tb).forEach(c => { const q = Math.min(8, Math.max(4, Math.ceil((W.devicePixelRatio || 1) * 3))); c.width = 96 * q; c.height = 32 * q; veMauBut(c, c.dataset.icbut); });      /* bản 218: biểu tượng vẽ ở độ phân giải ×4–8 → phóng to vẫn sắc nét */
    $$('canvas[data-ic]', tb).forEach(c => W.CCHinh.bieuTuong(c, c.dataset.ic));
    if (!W.__ccvClick) { W.__ccvClick = 1; D.addEventListener('click', e => { if (!e.target.closest('.cc-vtb')) $$('.cc-vtb .menu').forEach(m => m.hidden = true); }); }
    veThanh();
  }
  /* ---------- độ to nét: thang mịn (bình phương) 0,5 → 40; thanh kéo lớn nổi lên khi chạm (bản 167) ---------- */
  const VMIN = 0.5, VMAX = 40;
  const viTriSangCo = t => { const v = VMIN + (VMAX - VMIN) * Math.max(0, Math.min(1, t)) ** 2; return v < 10 ? Math.round(v * 10) / 10 : Math.round(v * 2) / 2; };
  const coSangViTri = v => Math.sqrt(Math.max(0, (v - VMIN) / (VMAX - VMIN)));
  const soCo = v => String(v).replace('.', ',');
  function coHT() { return S.tool === 'but' ? (S.coB[S.butK] || BUTX[S.butK].w) : (S.co[S.tool] != null ? S.co[S.tool] : S.co.but); }
  function datCo(v) { if (S.tool === 'but') S.coB[S.butK] = v; else if (S.tool in S.co) S.co[S.tool] = v; if (S.sel) suaHinh(h => { h.w = S.co.hinh / (S.sel.pg.norm ? S.sel.pg.W : 1); }, 1); veThanh(); }
  function veMauBut(c, k, w, mau) {      // mẫu nét: dùng chính bộ vẽ bút
    const x = c.getContext('2d'), W2 = c.width, H2 = c.height, f = H2 / 40; x.clearRect(0, 0, W2, H2); const p = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40; p.push([8 * f + t * (W2 - 16 * f), H2 / 2 - Math.sin(t * Math.PI * 2) * H2 * 0.28, null, t * 400]); }
    veNet(x, { norm: false, W: W2 }, { t: 'but', b: k, c: mau || '#1b2a4a', w: w || Math.min(BUTX[k].w * f, H2 * 0.3), p });
  }
  function moCo(e) {
    if (S.copop) { S.copop.dong(); }
    const pop = D.createElement('div'); pop.className = 'cc-copop';
    pop.innerHTML = `<div class="dau"><b>Độ to nét</b><span class="gt"></span><button data-c="-" title="Nhỏ hơn">−</button><button data-c="+" title="To hơn">＋</button><button data-c="x" title="Đóng">✕</button></div>
      <div class="ray"><i class="day"></i><i class="num"></i></div><canvas class="xem" width="560" height="70"></canvas><div class="mo">Kéo ngang để chỉnh – càng sang trái càng mịn (bước 0,1)</div>`;
    host().appendChild(pop); const tbR = S.tb.getBoundingClientRect(), wPop = Math.min(W.innerWidth - 16, 640); pop.style.width = wPop + 'px'; pop.style.left = Math.max(8, (W.innerWidth - wPop) / 2) + 'px'; pop.style.top = Math.min(W.innerHeight - 200, tbR.bottom + 10) + 'px';
    const ray = $('.ray', pop), cv = $('canvas.xem', pop);
    const ve = () => { const v = coHT(), t = coSangViTri(v); $('.day', pop).style.width = t * 100 + '%'; $('.num', pop).style.left = t * 100 + '%'; $('.gt', pop).textContent = soCo(v) + ' px';
      const sc = cv.width / cv.clientWidth || 1, x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height);
      const nen = (S.pg && nenToi(S.pg)) ? '#23503d' : '#fff'; x.fillStyle = nen; x.fillRect(0, 0, cv.width, cv.height);
      if (S.tool === 'but') veMauBut(cv, S.butK, v * sc, S.mau);
      else { const w = v * sc; x.save(); x.lineCap = 'round'; x.lineWidth = w; x.strokeStyle = S.tool.startsWith('tay') ? 'rgba(0,0,0,.25)' : S.mau; if (S.tool === 'hl') x.globalAlpha = .36; if (S.tool === 'dut') x.setLineDash([Math.max(4, w * 2.6), Math.max(3, w * 2)]);
        x.beginPath(); x.moveTo(20, cv.height / 2); x.bezierCurveTo(cv.width * .35, -10, cv.width * .65, cv.height + 10, cv.width - 20, cv.height / 2); x.stroke(); x.restore(); } };
    const tuViTri = cx => { const r = ray.getBoundingClientRect(); datCo(viTriSangCo((cx - r.left) / r.width)); };
    let keo = null;
    ray.addEventListener('pointerdown', ev => { ev.preventDefault(); keo = ev.pointerId; try { ray.setPointerCapture(ev.pointerId); } catch (er) {} tuViTri(ev.clientX); });
    ray.addEventListener('pointermove', ev => { if (keo !== ev.pointerId) return; ev.preventDefault(); const ds = ev.getCoalescedEvents ? ev.getCoalescedEvents() : []; tuViTri((ds.length ? ds[ds.length - 1] : ev).clientX); });
    const tha = ev => { if (keo === ev.pointerId) keo = null; }; ray.addEventListener('pointerup', tha); ray.addEventListener('pointercancel', tha);
    // ngón / bút đang giữ trên thanh nhỏ: kéo tiếp là chỉnh trên thanh lớn (kéo tương đối, mịn hơn 3 lần)
    if (e) { const id = e.pointerId, x0 = e.clientX, t0 = coSangViTri(coHT()), dai = ray.getBoundingClientRect().width;
      const mv = ev => { if (ev.pointerId !== id) return; ev.preventDefault(); datCo(viTriSangCo(t0 + (ev.clientX - x0) / dai)); };
      const up = ev => { if (ev.pointerId !== id) return; W.removeEventListener('pointermove', mv); W.removeEventListener('pointerup', up); W.removeEventListener('pointercancel', up); };
      W.addEventListener('pointermove', mv, { passive: false }); W.addEventListener('pointerup', up); W.addEventListener('pointercancel', up); }
    pop.addEventListener('click', ev => { const b = ev.target.closest('[data-c]'); if (!b) return; const v = coHT();
      if (b.dataset.c === 'x') { S.copop.dong(); return; } const bu = v < 10 ? 0.1 : 0.5; datCo(Math.max(VMIN, Math.min(VMAX, Math.round((v + (b.dataset.c === '+' ? bu : -bu)) * 10) / 10))); });
    const ngoai = ev => { if (!pop.contains(ev.target) && !ev.target.closest('.cc-vtb .co')) S.copop && S.copop.dong(); };
    setTimeout(() => D.addEventListener('pointerdown', ngoai, true), 0);
    S.copop = { el: pop, ve, dong: () => { D.removeEventListener('pointerdown', ngoai, true); pop.remove(); S.copop = null; } };
    ve();
  }
  /* ---------- ghi nhớ cài đặt (bản 169): bút, màu, cỡ, nền, kiểu chọn… giữ nguyên cho lần mở sau ---------- */
  const CD_KEY = 'cc_caidat', CD_TRUONG = ['mau', 'butK', 'chonK', 'netDut', 'hinhK', 'nenMoi', 'mauNenMoi', 'tool', 'zp', 'dtK'];
  function napCD() { try { const c = JSON.parse(localStorage.getItem(CD_KEY) || '{}'); CD_TRUONG.forEach(k => { if (c[k] != null) S[k] = c[k]; }); if (c.coB) Object.assign(S.coB, c.coB); if (c.co) Object.assign(S.co, c.co);
      if (!BUTX[S.butK]) S.butK = 'bi'; if (!DAU_TAY.some(d => d[0] === S.dauTay)) S.dauTay = 'tron'; if (S.nenMoi && !NENX[S.nenMoi]) S.nenMoi = null; if (!['tay', 'but', 'dut', 'hl', 'laze', 'tayxoa', 'taynet', 'chon', 'hinh'].includes(S.tool)) S.tool = 'but'; if (S.tool === 'hinh' && /^(anh|nhan)$/.test(S.hinhK)) S.hinhK = 'tgthuong';
      S.zp = Math.max(0.5, Math.min(3, +S.zp || 1)); } catch (e) {} }
  let hCD = 0; function luuCD() { clearTimeout(hCD); hCD = setTimeout(() => { try { const c = { coB: S.coB, co: S.co }; CD_TRUONG.forEach(k => { c[k] = S[k]; }); localStorage.setItem(CD_KEY, JSON.stringify(c)); } catch (e) {} }, 250); }
  function chonTool(t) { boDG(); if (t !== 'hinh') boHinh(); if (S.lz) { clearTimeout(S.lz.hen); S.lazeTat = (S.lazeTat || 0) + 1; S.lz.ds = []; } S.tool = t; boSelN(); dongMenuPhai(); S.pages.forEach(pg => { pg.live.classList.toggle('on', S.on && t !== 'tay'); pg.live.style.cursor = t === 'mui' ? MUI_DEN : ''; }); boChon(); veThanh(); }
  function veThanh() {
    const tb = S.tb; if (!tb) return;
    $$('[data-tool]', tb).forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === S.tool));
    { if (!DT_TEN[S.dtK]) S.dtK = 'dut'; const bd = $('[data-tool=dut]', tb); if (bd && bd.dataset.dtk !== S.dtK) { bd.dataset.dtk = S.dtK; $('.icdt', bd).innerHTML = DT_IC[S.dtK]; $('.tendt', bd).textContent = DT_TEN[S.dtK] + ' ▾'; } /* chỉ vẽ lại biểu tượng khi đổi kiểu – vẽ lại lúc đang bấm làm menu tự đóng */ $$('[data-dt]', tb).forEach(b => b.setAttribute('aria-pressed', b.dataset.dt === S.dtK)); }
    $('[data-k=tayds]', tb).setAttribute('aria-pressed', S.tool === 'tayxoa' || S.tool === 'taynet' || S.tool === 'tayvung');
    $('[data-k=tayds] small', tb).textContent = S.tool === 'taynet' ? 'Tẩy đối tượng ▾' : S.tool === 'tayvung' ? 'Xoá vùng ▾' : 'Tẩy ▾'; $$('[data-dautay]', tb).forEach(b => b.setAttribute('aria-pressed', b.dataset.dautay === (S.dauTay || 'tron')));
    const la3 = /^k3d:/.test(S.hinhK || '') || !!(W.CCHinh.HINH[S.hinhK] || {}).kg, tH = (S.sel && (W.CCHinh.HINH[S.sel.s.k] || {}).obj) ? (la3 ? '3D ▾' : '2D ▾') : W.CCHinh.tenHinh(S.hinhK).split(' ').slice(-2).join(' ') + ' ▾';
    $('[data-k=hinhds]', tb).setAttribute('aria-pressed', S.tool === 'hinh' && !la3); $('[data-k=hinhds] small', tb).textContent = S.tool === 'hinh' && !la3 ? tH : '2D ▾';
    $('[data-k=k3dds]', tb).setAttribute('aria-pressed', S.tool === 'hinh' && la3); $('[data-k=k3dds] small', tb).textContent = '3D ▾';      // bản 182: nút hình không gian luôn ghi 3D
    $$('[data-hinh]', tb).forEach(b => b.setAttribute('aria-pressed', S.tool === 'hinh' && b.dataset.hinh === S.hinhK)); $$('[data-netdut]', tb).forEach(b => b.setAttribute('aria-pressed', (b.dataset.netdut === '1') === !!S.netDut));
    $('.mau', tb).style.background = S.mau; $$('[data-mau]', tb).forEach(b => b.setAttribute('aria-pressed', b.dataset.mau === S.mau));
    const r = $('.co input', tb), vCo = coHT(); r.value = Math.round(coSangViTri(vCo) * 1000); r.disabled = S.tool === 'tay' || S.tool === 'chon' || S.tool === 'laze' || S.tool === 'tayvung'; $('.co .so', tb).textContent = r.disabled ? '' : soCo(vCo);
    $('.tenchon', tb).textContent = (S.tool === 'chon' ? (S.chonK === 'tudo' ? 'Tự do' : 'Chữ nhật') : 'Chọn') + ' ▾'; $$('[data-chon]', tb).forEach(b => b.setAttribute('aria-pressed', b.dataset.chon === S.chonK));
    $('[data-k=dcds]', tb).setAttribute('aria-pressed', !!(S.dc && S.dc.list.length));
    $('.tenbut', tb).textContent = (S.tool === 'but' ? (S.butK === 'hoa' ? 'Hoạ tiết ' + (S.hoaE || '') : BUTX[S.butK].ten.replace(/ \(.*\)/, '')) : 'Bút') + ' ▾'; $$('[data-hoa]', tb).forEach(b => b.setAttribute('aria-pressed', S.tool === 'but' && S.butK === 'hoa' && b.dataset.hoa === S.hoaE)); $$('[data-but]', tb).forEach(b => b.setAttribute('aria-pressed', b.dataset.but === S.butK));
    if (S.copop) S.copop.ve(); henGon();
    const ch = $('.co .cham', tb), w = Math.min(26, vCo); ch.style.width = ch.style.height = Math.max(3, w) + 'px'; ch.style.background = S.tool.startsWith('tay') ? '#fff' : S.mau; ch.style.opacity = S.tool === 'hl' ? .45 : 1;
    capNhatNut(); luuCD();
  }
  /* bản 367 (việc 9): THANH CÔNG CỤ LUÔN 1 HÀNG – không xuống dòng che văn bản: thiếu chỗ thì ẩn chữ nhỏ dưới nút,
     rồi thu gọn khoảng cách, cuối cùng thu nhỏ cả thanh cho vừa bề ngang màn hình */
  let gonDo = 0;
  function gonTB() {
    const tb = S && S.tb; if (!tb || tb.hidden) return; const sau = tb.style.transform; tb.style.transform = ''; tb.classList.remove('gon1', 'gon2');
    const coi = W.innerWidth - 12, rong = () => tb.scrollWidth + 2;
    if (rong() > coi) tb.classList.add('gon1'); if (rong() > coi) tb.classList.add('gon2');
    const k = Math.min(1, coi / rong()); tb.style.transform = k < 0.999 ? `scale(${k.toFixed(4)})` : ''; tb.style.transformOrigin = 'top center';
    if (sau !== tb.style.transform && S.dc) veDC(); }
  const henGon = () => { if (!gonDo) gonDo = requestAnimationFrame(() => { gonDo = 0; gonTB(); }); };
  function viTriTB() {      // thanh bút nằm ngay dưới thanh tiêu đề công cụ (không che nút phóng to, trình chiếu…)
    if (!S || !S.tb || S.tb.hidden) return; const bar = $('.cc-bar', O.root), chieu = O.root.classList.contains('chieu') || !!D.fullscreenElement || D.documentElement.classList.contains('cc-zoomchieu');
    const b = bar && bar.offsetParent ? bar.getBoundingClientRect().bottom : 0, anH = D.documentElement.classList.contains('cc-anhead'), top = Math.max(chieu ? 8 : anH ? 8 : 74, b + 6); S.tb.style.top = Math.round(top) + 'px'; }      // bản 178: ẩn thanh tiêu đề → thanh công cụ lên sát trên
  /* ---------- bản 182: CHIẾU ZOOM – màn hình iPad chỉ còn trang viết + thanh công cụ ----------
     Ẩn thanh tiêu đề web (ảnh, tên thầy), thanh của tài liệu, cột công cụ trang; trang giãn vừa bề ngang màn hình; xin toàn màn hình.
     Thanh công cụ VẪN HIỆN để thầy chọn bút. Thoát: nút 📺 trên thanh công cụ, phím Esc. */
  const ZM = { on: false, zp: null, fs: false, antrh: false };
  function chieuZoom(v) {
    if (v === undefined) v = !ZM.on; if (v === ZM.on) return; ZM.on = v; const R = D.documentElement;
    R.classList.toggle('cc-zoomchieu', v); O.root.classList.toggle('cc-zoomchieu', v);
    if (v) {
      if (!S.on) bat(true);
      ZM.zp = S.zp; ZM.fs = false; ZM.antrh = O.root.classList.contains('cc-antrh'); O.root.classList.add('cc-antrh');
      const fs = R.requestFullscreen || R.webkitRequestFullscreen;
      if (fs && !D.fullscreenElement && !D.webkitFullscreenElement) { try { const p = fs.call(R, { navigationUI: 'hide' }); if (p && p.then) p.then(() => { ZM.fs = true; }).catch(() => {}); else ZM.fs = true; } catch (e) {} }
      setTimeout(() => { const k = (O.trang.clientWidth - 8) / rongTrang(); if (S.pages.length && Math.abs(k - S.zp) > .02) zoomTrang(k, null, true); else apTrang(); }, 260);
    } else {
      O.root.classList.toggle('cc-antrh', ZM.antrh);
      if (D.fullscreenElement || D.webkitFullscreenElement) { try { const p = (D.exitFullscreen || D.webkitExitFullscreen).call(D); if (p && p.catch) p.catch(() => {}); } catch (e) {} }
      setTimeout(() => { if (ZM.zp && Math.abs(ZM.zp - S.zp) > .01) zoomTrang(ZM.zp, null, true); else apTrang(); }, 200);
    }
    const nb = S.tb && $('[data-k=zoomchieu]', S.tb); if (nb) { nb.setAttribute('aria-pressed', v); $('b', nb).textContent = v ? 'Thoát Chiếu Zoom trên iPad' : 'Chiếu Zoom trên iPad'; } const nd = S.tb && $('[data-k=chieuds]', S.tb); if (nd) nd.setAttribute('aria-pressed', v || !!(W.CCChieu182 && W.CCChieu182.dangPhat()));
    setTimeout(() => { viTriTB(); W.dispatchEvent(new Event('resize')); }, 60);
  }
  D.addEventListener('keydown', e => { if (ZM.on && e.key === 'Escape') chieuZoom(false); });
  const raFS = () => { if (ZM.on && ZM.fs && !D.fullscreenElement && !D.webkitFullscreenElement) chieuZoom(false); };
  D.addEventListener('fullscreenchange', raFS); D.addEventListener('webkitfullscreenchange', raFS);
  function bat(v) {
    if (!v && ZM.on) chieuZoom(false); S.on = v; S.tb.hidden = !v; O.root.classList.toggle('dangviet', v); if (O.nut) O.nut.setAttribute('aria-pressed', v);
    S.pages.forEach(pg => { pg.live.classList.toggle('on', v && S.tool !== 'tay'); if (v) fit(pg); }); if (!v) boChon();
    if (v) { viTriTB(); henGon(); }
    if (S.dc) { S.dc.lop.hidden = !v; S.dc.list.forEach(o => o.els.forEach(el => { el.hidden = !v; })); if (v) veDC(); }
    if (!v && S.copop) S.copop.dong();
  }

  /* =====================================================================
     BẢN 174 – 🎤 NÓI ĐỂ VIẾT: bấm Mic, đọc → chữ hiện trong khung (kéo to nhỏ được) → 📌 Đặt lên trang thành ảnh chữ
     Dùng nhận dạng giọng nói tiếng Việt của trình duyệt (Chrome / Edge / Safari) – cần mạng.
     ===================================================================== */
  function moMic() {
    let p = $('.cc-mic', host()); if (p) { p.remove(); if (S.nghe) S.nghe.stop(); return; }
    const SR = W.SpeechRecognition || W.webkitSpeechRecognition;
    p = D.createElement('div'); p.className = 'cc-mic';
    p.innerHTML = `<div class="dau"><b>🎤 Nói để viết</b><button data-m="dong" title="Đóng">✕</button></div><textarea placeholder="${SR ? 'Bấm 🎙 Bắt đầu rồi đọc – chữ sẽ hiện ở đây. Thầy cô sửa chữ trực tiếp được.' : 'Trình duyệt này chưa hỗ trợ nhận giọng nói – thầy cô dùng Chrome / Edge / Safari mới nhất (cần mạng).'}"></textarea>
      <div class="nut"><button data-m="nghe" class="chinh"${SR ? '' : ' disabled'}>🎙 Bắt đầu</button><button data-m="dat">📌 Đặt lên trang</button><button data-m="xoa">↺ Xoá chữ</button><label>Cỡ <input type="range" min="18" max="72" value="34"></label></div>`;
    host().appendChild(p); p.style.left = Math.max(8, W.innerWidth / 2 - 260) + 'px'; p.style.top = Math.round(Math.max(140, (S.tb ? S.tb.getBoundingClientRect().bottom : 0) + 12)) + 'px';
    const ta = $('textarea', p), nut = $('[data-m=nghe]', p); let goc = '';
    const dung = () => { if (S.nghe) { try { S.nghe.stop(); } catch (e) {} } S.nghe = null; nut.textContent = '🎙 Bắt đầu'; nut.classList.remove('dang'); };
    p.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const k = b.dataset.m;
      if (k === 'dong') { dung(); p.remove(); }
      else if (k === 'xoa') { ta.value = ''; goc = ''; }
      else if (k === 'nghe') { if (S.nghe) { dung(); return; } if (!SR) return; const r = new SR(); r.lang = 'vi-VN'; r.continuous = true; r.interimResults = true; goc = ta.value ? ta.value.replace(/\s*$/, ' ') : '';
        r.onresult = ev => { let chot = '', tam = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const t = ev.results[i][0].transcript; if (ev.results[i].isFinal) chot += t; else tam += t; } if (chot) goc += chot.trim() + ' '; ta.value = goc + tam; ta.scrollTop = ta.scrollHeight; };
        r.onerror = ev => { toast(ev.error === 'not-allowed' ? 'Thầy cô cho phép dùng micro (biểu tượng ổ khoá cạnh địa chỉ web) rồi bấm lại.' : ev.error === 'network' ? 'Nhận giọng nói cần mạng – thầy cô kiểm tra kết nối nhé.' : 'Micro tạm dừng: ' + ev.error); dung(); };
        r.onend = () => { if (S.nghe === r) { try { r.start(); } catch (e) { dung(); } } };
        try { r.start(); S.nghe = r; nut.textContent = '⏹ Dừng'; nut.classList.add('dang'); } catch (e) { toast('Chưa bật được micro.'); } }
      else if (k === 'dat') { const t = ta.value.trim(); if (!t) { toast('Chưa có chữ – thầy cô bấm 🎙 rồi đọc nhé.'); return; } const co = +$('input[type=range]', p).value;
        const c = D.createElement('canvas'), x = c.getContext('2d'), F = `${co * 2}px "Be Vietnam Pro","Times New Roman",serif`, rong = Math.max(200, ta.clientWidth * 2.2); x.font = F;
        const dong = []; t.split(/\n/).forEach(doan => { let d = ''; doan.split(/\s+/).forEach(w => { const th = d ? d + ' ' + w : w; if (x.measureText(th).width > rong && d) { dong.push(d); d = w; } else d = th; }); dong.push(d); });
        c.width = Math.ceil(Math.max(...dong.map(d => x.measureText(d).width))) + 20; c.height = Math.ceil(dong.length * co * 2.5) + 16; x.font = F; x.fillStyle = S.mau; x.textBaseline = 'top'; dong.forEach((d, i) => x.fillText(d, 10, 8 + i * co * 2.5));
        chenObj({ src: c.toDataURL('image/png'), w: c.width, h: c.height }); toast('Đã đặt chữ lên trang – kéo để di chuyển, kéo góc để phóng to.'); } });
    const dau = $('.dau', p); let k0 = null;
    dau.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; k0 = [e.clientX - p.offsetLeft, e.clientY - p.offsetTop]; dau.setPointerCapture(e.pointerId); });
    dau.addEventListener('pointermove', e => { if (!k0) return; p.style.left = Math.max(0, Math.min(W.innerWidth - 80, e.clientX - k0[0])) + 'px'; p.style.top = Math.max(0, Math.min(W.innerHeight - 40, e.clientY - k0[1])) + 'px'; });
    dau.addEventListener('pointerup', () => { k0 = null; });
    setTimeout(() => ta.focus(), 50);
  }

  /* ---------- khởi tạo cho 1 trang công cụ ---------- */
  function init(o) {
    O = o; if (S && S.io) S.io.disconnect(); try { O.root.classList.toggle('cc-antrh', localStorage.getItem('cc_antrh') === '1'); } catch (e) {}
    S = { on: false, tool: 'but', mau: '#d62828', co: { but: 3, dut: 3, hl: 20, tayxoa: 24, taynet: 12, hinh: 2.5 }, butK: 'bi', chonK: 'chunhat', dc: null, coB: Object.fromEntries(BUT.map(([k, , , w]) => [k, w])), copop: null, zp: 1, netDut: false, hinhK: 'tgthuong', sel: null, keo: null, pages: [], undo: [], redo: [], id: null, cur: null, coBut: false, pg: null, tb: null };
    napCD();
    if ('IntersectionObserver' in W) S.io = new IntersectionObserver(es => es.forEach(en => { const pg = S.pages.find(p => p.box === en.target); if (pg) ngu(pg, !en.isIntersecting); }), { rootMargin: '1500px 0px' });
    if (o.main) { const p0 = { i: 0, p0: true, el: o.main, base: o.base, live: o.live, strokes: [], norm: false }; S.pages.push(p0); ganSuKien(p0); thanh(); fit(p0); }
    else { thanh(); const a = $('[data-k=anh]', S.tb); if (a) a.hidden = true; if (o.tai && o.tai.trang && o.tai.trang.length) nap(o.tai); else { S.dangNap = true; themTrang({ cuon: false }); S.dangNap = false; } }      // bảng viết / tài liệu: dựng trang đã lưu hoặc 1 trang trắng
    if (o.main && o.tai) nap(o.tai);
    /* bản 177 (việc 6): cột công cụ trang bên trái trượt theo khi cuộn (không dùng sticky vì khung trang có thanh cuộn ngang) */
    let henCot = 0;
    const capCot = () => { henCot = 0; const top = Math.max(70, (S.tb && S.on ? S.tb.getBoundingClientRect().bottom : 70) + 8);
      $$('.cc-tr', o.trang).forEach(tr => { const c = $('.cc-trh', tr); if (!c || c.offsetParent === null) return; const r = tr.getBoundingClientRect(), h = c.offsetHeight;
        const y = Math.max(0, Math.min(r.height - h - 4, top - r.top)); c.style.transform = y > 0 ? `translateY(${Math.round(y)}px)` : ''; }); };
    const henCapCot = () => { if (!henCot) henCot = requestAnimationFrame(capCot); };
    W.addEventListener('scroll', henCapCot, { passive: true }); o.trang.addEventListener('scroll', henCapCot, { passive: true }); W.addEventListener('resize', henCapCot);
    setInterval(henCapCot, 1500);
    o.trang.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey) || !S.pages.length) return; e.preventDefault(); zoomTrang(zpHT() * (e.deltaY < 0 ? 1.1 : 1 / 1.1), [e.clientX, e.clientY]); }, { passive: false });
    const ngoaiBut = e => !(S.on && S.tool !== 'tay' && e.target && e.target.closest && e.target.closest('canvas'));      // bản 218: trên trang đang viết thì canvas tự lo
    o.trang.addEventListener('touchstart', e => { if (e.touches.length >= 2 && ngoaiBut(e)) pzBat(e); }, { passive: true });
    o.trang.addEventListener('touchmove', e => { if (e.touches.length >= 2 && PZ && ngoaiBut(e)) { e.preventDefault(); pzKeo(e); } }, { passive: false });
    o.trang.addEventListener('touchend', e => { if (e.touches.length < 2 && PZ) pzXong(); });
    o.trang.addEventListener('touchcancel', () => { if (PZ) pzXong(); });
    if (o.nut) o.nut.onclick = () => bat(!S.on);
    // kéo thả tệp PDF / ảnh vào vùng trang
    [o.trang, o.root].forEach(el => { el.addEventListener('dragover', e => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } });
      el.addEventListener('drop', e => { if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); e.stopPropagation(); const fs = [...e.dataTransfer.files], anh = fs.filter(f => /^image\//.test(f.type)), pdf = fs.filter(f => !/^image\//.test(f.type));
        if (pdf.length) nhapTep(pdf); if (anh.length) { if (!S.on) bat(true); chenAnhTep(anh, [e.clientX, e.clientY]); } } }); });
    if (!W.__ccvDan) { W.__ccvDan = 1; D.addEventListener('paste', e => { if (!S || !S.on) return; const fs = [...((e.clipboardData && e.clipboardData.files) || [])].filter(f => /^image\//.test(f.type)); if (fs.length) { e.preventDefault(); chenAnhTep(fs); } });
      W.addEventListener('cc-anh', () => { if (!S) return; S.pages.forEach(pg => { if (S.sel && S.sel.pg === pg) veLaiTru(pg, S.sel.s); else veLai(pg); }); if (S.sel) veChon(); });
      W.addEventListener('resize', () => { if (S && S.dc) { sizeDC(); veDC(); } viTriTB(); henGon(); }); W.addEventListener('scroll', () => viTriTB(), { passive: true });
      D.addEventListener('fullscreenchange', () => { if (!S) return; setTimeout(viTriTB, 60); const h = host(); if (S.dc) { h.appendChild(S.dc.lop); S.dc.list.forEach(o => o.els.forEach(e => h.appendChild(e))); sizeDC(); veDC(); } const dh = $('.cc-dh'); if (dh) h.appendChild(dh); }); }
    // nút cạnh hình: chép / kéo thả / chia sẻ
    if (o.chepHinh) o.chepHinh.onclick = () => chep(anhHinh, 'Hình ' + (O.ten() || ''));
    if (o.chiaHinh) o.chiaHinh.onclick = () => chiaSe(anhHinh(), 'Hinh-' + (O.id() || 'cong-cu'));
    if (o.keo) { const capNhat = () => { try { o.keo.src = anhHinh().toDataURL('image/png'); } catch (e) {} };
      ['pointerenter', 'pointerdown', 'touchstart', 'focus'].forEach(t => o.keo.addEventListener(t, capNhat, { passive: true }));
      o.keo.addEventListener('dragstart', e => { capNhat(); try { e.dataTransfer.setData('DownloadURL', `image/png:hinh-${O.id() || 'cong-cu'}.png:${o.keo.src}`); e.dataTransfer.setData('text/uri-list', o.keo.src); } catch (er) {} });
      o.keo.addEventListener('click', () => moAnh(anhHinh(), 'Hình ' + (O.ten() || ''))); capNhat(); }
    return { ve: chiP0 => { S.pages.forEach(pg => { if (chiP0 && !pg.p0) return; if (!pg.p0) pg.box.style.width = rongTrang() * S.zp + 'px'; fit(pg); }); if (S.sel) veChon(); }, bat: v => bat(v), dangBat: () => S.on,
      phim: e => { if (!S.on) return false; const z = (e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z'), y = (e.ctrlKey || e.metaKey) && (e.key === 'y' || e.key === 'Y' || (e.shiftKey && (e.key === 'z' || e.key === 'Z')));
        if (y) { hoan(S.redo, S.undo); return true; } if (z) { hoan(S.undo, S.redo); return true; } if (e.key === 'Escape') { boChon(); return true; } if ((e.key === 'Delete' || e.key === 'Backspace') && S.sel) { xoaHinh(); return true; } return false; },
      coNet: () => S.pages.some(p => p.strokes.length || p.img), nhap: fs => nhapTep(fs), luuPDF, guiPDF: () => luuPDF(true), guiTep, taiVe, xuat, xuatJS, nap, anhTrang, dangViet: () => S.id != null || !!S.cur,
      datBia: b => { S.pages.forEach(pg => { if (pg.bia) { pg.bia = Object.assign({}, pg.bia, b); veNen(pg); const sl = $('.cc-chonbia', pg.box); if (sl) sl.value = pg.bia.m; } }); },
      themBia: b => { if (S.pages.some(p => p.bia)) return; S.dangNap = true; const pg = themTrang({ bia: b, cuon: false }); S.dangNap = false; O.trang.insertBefore(pg.box, O.trang.firstChild); S.pages.splice(S.pages.indexOf(pg), 1); const i0 = S.pages.findIndex(p => !p.p0); S.pages.splice(i0 < 0 ? S.pages.length : i0, 0, pg); $$('.cc-tr', O.trang).forEach((t, k) => { $('b', t).textContent = 'Trang ' + (k + (O.main ? 2 : 1)); }); doi(); } };
  }
  W.CCViet = { _s: () => S, _ve: pg => veLai(pg), init, NEN, NENX, veNenX: (x, pg, w, h) => veNenX(x, pg, w, h), veNet: (x, pg, s) => veNet(x, pg, s) };
})(window, document);
