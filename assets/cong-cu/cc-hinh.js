/* =====================================================================
   HÌNH CÓ SẴN cho bộ công cụ viết (bản 161): kéo để vẽ, chọn để phóng to / thu nhỏ / xoay / di chuyển
   Hình lưu dạng đối tượng {t:'hinh', k, cx, cy, a, b, r, c, w, dash, fill, nhan} (a, b = nửa rộng / nửa cao, r = góc xoay)
   Đoạn thẳng, mũi tên: {t:'hinh', k, x1, y1, x2, y2, c, w, dash}
   ===================================================================== */
(function (W) {
  'use strict';
  const S3 = Math.sqrt(3) / 2;
  const reg = n => Array.from({ length: n }, (_, i) => { const t = Math.PI / 2 + 2 * Math.PI * i / n; return [Math.cos(t), Math.sin(t)]; });
  const HINH = {
    doan: { ten: 'Đoạn thẳng', seg: 1 }, doandut: { ten: 'Đoạn thẳng nét đứt', seg: 1, dut: 1 }, muiten: { ten: 'Mũi tên', seg: 1, arrow: 1 }, truc: { ten: 'Hệ trục Oxy', truc: 1 },
    tron: { ten: 'Đường tròn', cong: 'elip', ratio: 1, tam: 1 }, elip: { ten: 'Elip', cong: 'elip', tam: 1 }, hypebol: { ten: 'Hypebol', cong: 'hyp' }, parabol: { ten: 'Parabol', cong: 'par' },
    nuaelip: { ten: 'Nửa elip', cong: 'nua' }, nuatron: { ten: 'Nửa đường tròn', cong: 'nua', ratio: 0.5 }, elipnd: { ten: 'Elip nửa liền nửa đứt', cong: 'elipnd' }, nuaelipdut: { ten: 'Nửa elip nét đứt', cong: 'nua', dut: 1 },
    tgthuong: { ten: 'Tam giác thường', p: [[-1, -1], [1, -1], [-0.35, 1]] }, tgcan: { ten: 'Tam giác cân', p: [[0, 1], [-1, -1], [1, -1]] },
    tgdeu: { ten: 'Tam giác đều', p: [[0, 1], [-1, -1], [1, -1]], ratio: S3 }, tgvuong: { ten: 'Tam giác vuông', p: [[-1, 1], [-1, -1], [1, -1]], vuong: [1] },
    tgvc: { ten: 'Tam giác vuông cân', p: [[-1, 1], [-1, -1], [1, -1]], vuong: [1], ratio: 1 }, tgtu: { ten: 'Tam giác tù', p: [[-1, -1], [0.1, -1], [1, 1]] },
    hvuong: { ten: 'Hình vuông', p: [[-1, 1], [-1, -1], [1, -1], [1, 1]], vuong: [0, 1, 2, 3], ratio: 1 }, hcn: { ten: 'Hình chữ nhật', p: [[-1, 1], [-1, -1], [1, -1], [1, 1]], vuong: [0, 1, 2, 3] },
    hbh: { ten: 'Hình bình hành', p: [[-0.45, 1], [-1, -1], [0.45, -1], [1, 1]] }, thoi: { ten: 'Hình thoi', p: [[0, 1], [-1, 0], [0, -1], [1, 0]] },
    thang: { ten: 'Hình thang', p: [[-0.35, 1], [-1, -1], [1, -1], [0.55, 1]] }, thangcan: { ten: 'Hình thang cân', p: [[-0.5, 1], [-1, -1], [1, -1], [0.5, 1]] },
    thangvuong: { ten: 'Hình thang vuông', p: [[-1, 1], [-1, -1], [1, -1], [0.3, 1]], vuong: [0, 1] }, tugiac: { ten: 'Tứ giác thường', p: [[-0.75, 0.6], [-1, -0.75], [0.85, -1], [0.6, 1]] },
    ngugiac: { ten: 'Ngũ giác đều', p: reg(5), ratio: 1 }, lucgiac: { ten: 'Lục giác đều', p: reg(6), ratio: 1 },
    k3d: { ten: 'Hình 3D', k3d: 1 },
    /* bản 189: HÌNH KHÔNG GIAN VẼ TAY – kéo từng đỉnh tuỳ ý (nét thấy liền, nét khuất đứt, tên đỉnh tự đặt ra phía ngoài).
       kg.n: tên đỉnh · kg.e: [i, j, khuất] · kg.r: luật giữ tính chất khi kéo đỉnh (lt: lăng trụ/hộp – mặt trên = mặt đáy tịnh tiến; bh: đáy bình hành; thang: AD ∥ BC) */
    kgchop3: { ten: 'Chóp tam giác (kéo đỉnh)', p: [[-0.05, 1], [-1, -0.55], [-0.25, -1], [0.95, -0.5]], kg: { n: ['S', 'A', 'B', 'C'], e: [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [1, 3, 1]] } },
    kgchop4: { ten: 'Chóp tứ giác thường', p: [[0, 1], [-1, -0.6], [-0.4, -1], [0.95, -0.8], [0.4, -0.3]], kg: { n: ['S', 'A', 'B', 'C', 'D'], e: [[0, 1], [0, 2], [0, 3], [0, 4, 1], [1, 2], [2, 3], [3, 4, 1], [4, 1, 1]] } },
    kgchop5: { ten: 'Chóp ngũ giác', p: [[0, 1], [-1, -0.6], [-0.5, -1], [0.45, -1], [0.95, -0.6], [0, -0.3]], kg: { n: ['S', 'A', 'B', 'C', 'D', 'E'], e: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5, 1], [1, 2], [2, 3], [3, 4], [4, 5, 1], [5, 1, 1]] } },
    kgchopbh: { ten: 'Chóp đáy bình hành', p: [[-0.1, 1], [-1, -1], [0.4, -1], [1, -0.45], [-0.4, -0.45]], kg: { n: ['S', 'A', 'B', 'C', 'D'], r: 'bh', d: [1, 2, 3, 4], e: [[0, 1], [0, 2], [0, 3], [0, 4, 1], [1, 2], [2, 3], [3, 4, 1], [4, 1, 1]] } },
    kgchopthang: { ten: 'Chóp đáy hình thang', p: [[-0.05, 1], [-1, -0.55], [-0.45, -1], [0.6, -1], [0.9, -0.55]], kg: { n: ['S', 'A', 'B', 'C', 'D'], r: 'thang', d: [1, 2, 3, 4], e: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [3, 4], [4, 1, 1]] } },
    kghop: { ten: 'Hình hộp (kéo đỉnh)', p: [[-1, -1], [0.35, -1], [0.85, -0.65], [-0.5, -0.65], [-0.85, 0.55], [0.5, 0.55], [1, 0.9], [-0.35, 0.9]],
      kg: { n: ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"], r: 'lt', bh: 1, e: [[0, 1], [1, 2], [2, 3, 1], [3, 0, 1], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7, 1]] } },
    kglt3: { ten: 'Lăng trụ tam giác thường', p: [[-1, -0.6], [-0.3, -1], [0.75, -0.6], [-0.75, 0.85], [-0.05, 0.45], [1, 0.85]],
      kg: { n: ['A', 'B', 'C', "A'", "B'", "C'"], r: 'lt', e: [[0, 1], [1, 2], [2, 0, 1], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]] } },
    kglt5: { ten: 'Lăng trụ ngũ giác', p: [[-1, -0.6], [-0.55, -1], [0.35, -1], [0.75, -0.65], [-0.1, -0.4], [-0.75, 0.8], [-0.3, 0.4], [0.6, 0.4], [1, 0.75], [0.15, 1]],
      kg: { n: ['A', 'B', 'C', 'D', 'E', "A'", "B'", "C'", "D'", "E'"], r: 'lt', e: [[0, 1], [1, 2], [2, 3], [3, 4, 1], [4, 0, 1], [5, 6], [6, 7], [7, 8], [8, 9], [9, 5], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9, 1]] } },
    kglt6: { ten: 'Lăng trụ lục giác', p: [[-1, -0.7], [-0.6, -1], [0.3, -1], [0.7, -0.7], [0.3, -0.4], [-0.6, -0.4], [-0.8, 0.7], [-0.4, 0.4], [0.5, 0.4], [0.9, 0.7], [0.5, 1], [-0.4, 1]],
      kg: { n: ['A', 'B', 'C', 'D', 'E', 'F', "A'", "B'", "C'", "D'", "E'", "F'"], r: 'lt', e: [[0, 1], [1, 2], [2, 3], [3, 4, 1], [4, 5, 1], [5, 0, 1], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 6], [0, 6], [1, 7], [2, 8], [3, 9], [4, 10, 1], [5, 11, 1]] } },
    nhan: { ten: 'Nhãn dán', obj: 1 }, anh: { ten: 'Ảnh', obj: 1 }      // bản 167: biểu tượng cảm xúc, cụm từ (Bí kíp, Kết luận…), ảnh chèn từ máy
  };
  /* ---------- nhãn dán + ảnh (bản 167) ---------- */
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif';
  const ANH = new Map();      // bộ nhớ đệm ảnh theo src
  function layAnh(src) { let i = ANH.get(src); if (!i) { i = new Image(); i.onload = () => W.dispatchEvent(new Event('cc-anh')); i.src = src; ANH.set(src, i); } return i; }
  function hopTron(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  function veObj(x, s, sc) {
    const A = s.a * sc, B = s.b * sc; x.save(); x.translate(s.cx * sc, s.cy * sc); x.rotate(s.r || 0);
    if (s.k === 'anh') { const im = layAnh(s.src); if (im.complete && im.naturalWidth) x.drawImage(im, -A, -B, 2 * A, 2 * B); else { x.fillStyle = 'rgba(30,60,110,.08)'; x.fillRect(-A, -B, 2 * A, 2 * B); } x.restore(); return; }
    if (s.emo) { x.font = `${Math.round(2 * B * 0.86)}px ${EMOJI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s.emo, 0, B * 0.06); x.restore(); return; }
    // cụm từ: thẻ bo góc có màu, chữ đậm trắng
    const g = x.createLinearGradient(0, -B, 0, B); g.addColorStop(0, s.m1 || '#e53935'); g.addColorStop(1, s.m2 || '#8e1b2b');
    x.shadowColor = 'rgba(0,0,0,.28)'; x.shadowBlur = B * 0.35; x.shadowOffsetY = B * 0.12; hopTron(x, -A, -B, 2 * A, 2 * B, B * 0.55); x.fillStyle = g; x.fill(); x.shadowColor = 'transparent';
    x.lineWidth = Math.max(1, B * 0.09); x.strokeStyle = s.vien || 'rgba(255,236,170,.95)'; hopTron(x, -A + x.lineWidth, -B + x.lineWidth, 2 * A - 2 * x.lineWidth, 2 * B - 2 * x.lineWidth, B * 0.5); x.stroke();
    x.font = `800 ${Math.round(B * 1.05)}px "Be Vietnam Pro","Segoe UI",Arial,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = s.mc || '#fff';
    x.fillText(s.txt, 0, B * 0.06); x.restore();
  }
  function taoObj(o, cx, cy, rong, laCao) {      // o: {emo} | {txt, m1, m2, mc, vien} | {src, w, h}
    if (o.src) { const a = rong / 2, b = a * o.h / o.w; return { t: 'hinh', k: 'anh', src: o.src, cx, cy, a, b, r: 0, c: '#000', w: 0 }; }
    if (o.emo) return { t: 'hinh', k: 'nhan', emo: o.emo, cx, cy, a: rong / 2, b: rong / 2, r: 0, c: '#000', w: 0 };
    const c = document.createElement('canvas').getContext('2d'); c.font = '800 100px "Be Vietnam Pro","Segoe UI",Arial,sans-serif'; const tw = c.measureText(o.txt).width, ti = (tw + 100 * 1.1) / (100 / 1.05 * 2);
    const b = laCao ? rong / 2 : rong / 2 / ti; return Object.assign({ t: 'hinh', k: 'nhan', cx, cy, a: b * ti, b, r: 0, c: '#000', w: 0 }, o);
  }
  HINH.diem = { ten: 'Điểm', diem: 1 };      // bản 200: điểm đặt tại giao điểm 2 đường (giữ bút)
  /* bản 203: mô hình hình học thường gặp (assets/cong-cu/cc-mh.js) */
  const MHX = W.CCMH; if (MHX) { Object.keys(MHX.MH).forEach(k => { HINH[k] = { ten: MHX.MH[k].ten, mh: 1 }; }); }      // bản 200: điểm đặt tại giao điểm 2 đường (giữ bút)
  const tenHinh = k => /^k3d:/.test(k) ? W.CCHinh3D.ten(k.slice(4)) : (HINH[k] || {}).ten || '';
  const NHOM = [      /* bản 218: bỏ mục "Đường" (Hệ trục Oxy) theo yêu cầu thầy – cần trục thì dùng 📏 Đoạn thẳng kiểu mũi tên; hình hệ trục cũ trên trang vẫn hiện bình thường */      /* bản 189: đoạn thẳng, nét đứt, mũi tên chuyển sang công cụ 📏 Đoạn thẳng; bản 193: sửa lỗi ghi chú làm mất nhóm Đường cong + Tam giác */ ['Đường cong', ['tron', 'elip', 'nuatron', 'nuaelip', 'nuaelipdut', 'elipnd', 'hypebol', 'parabol']], ['Tam giác', ['tgthuong', 'tgcan', 'tgdeu', 'tgvuong', 'tgvc', 'tgtu']],
    ['Tứ giác', ['hvuong', 'hcn', 'hbh', 'thoi', 'thang', 'thangcan', 'thangvuong', 'tugiac']], ['Đa giác đều', ['ngugiac', 'lucgiac']]];
  const TEN_DINH = 'ABCDEFGH';
  if (MHX) MHX.NHOM.forEach(g => NHOM.push(g));
  const KG = ['kgchop3', 'kgchop4', 'kgchop5', 'kgchopbh', 'kgchopthang', 'kghop', 'kglt3', 'kglt5', 'kglt6'];      // bản 189: nhóm "Vẽ tay – kéo đỉnh" trong menu 3D
  /* toạ độ: (u, v) đơn vị, v hướng lên → điểm trên trang */
  const toW = (s, u, v) => { const lx = u * s.a, ly = -v * s.b, c = Math.cos(s.r || 0), n = Math.sin(s.r || 0); return [s.cx + lx * c - ly * n, s.cy + lx * n + ly * c]; };
  const toL = (s, X, Y) => { const dx = X - s.cx, dy = Y - s.cy, c = Math.cos(s.r || 0), n = Math.sin(s.r || 0); return [dx * c + dy * n, -dx * n + dy * c]; };
  const LW = (s, lx, ly) => { const c = Math.cos(s.r || 0), n = Math.sin(s.r || 0); return [s.cx + lx * c - ly * n, s.cy + lx * n + ly * c]; };

  function ve(x, s, sc) {
    if (s.k === 'k3d') { W.CCHinh3D.ve(x, s, sc); return; }
    if (s.k === 'diem') { veDiem(x, s, sc); return; }
    if (HINH[s.k] && HINH[s.k].mh) { MHX.ve(x, s, sc, veNhan); return; }
    if (HINH[s.k] && HINH[s.k].obj) { veObj(x, s, sc); return; }
    const d = HINH[s.k] || HINH.doan, w = Math.max(0.6, s.w * sc), P = (u, v) => toW(s, u, v).map(t => t * sc);
    x.save(); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = s.c; x.lineWidth = w; x.setLineDash(s.dash ? [Math.max(5, w * 3), Math.max(4, w * 2.2)] : []);
    const fillIt = () => { if (s.fill) { x.save(); x.globalAlpha = 0.3; x.fillStyle = s.fc || '#22D1FD'; x.fill(); x.restore(); } };
    if (d.seg) { const a = [s.x1 * sc, s.y1 * sc], b = [s.x2 * sc, s.y2 * sc]; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
      if (d.arrow) { const t = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.max(10, w * 4); x.setLineDash([]); x.beginPath(); x.moveTo(b[0], b[1]); x.lineTo(b[0] - L * Math.cos(t - 0.4), b[1] - L * Math.sin(t - 0.4)); x.lineTo(b[0] - L * Math.cos(t + 0.4), b[1] - L * Math.sin(t + 0.4)); x.closePath(); x.fill(); }
      if (s.nhan) veNhan(x, s, sc); x.restore(); return; }
    if (d.kg) { veKG(x, s, d, w, P, sc); x.restore(); return; }
    if (d.truc) { const ar = (a, b) => { x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); const t = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.max(9, w * 4); x.setLineDash([]); x.beginPath(); x.moveTo(b[0], b[1]); x.lineTo(b[0] - L * Math.cos(t - 0.38), b[1] - L * Math.sin(t - 0.38)); x.lineTo(b[0] - L * Math.cos(t + 0.38), b[1] - L * Math.sin(t + 0.38)); x.closePath(); x.fill(); };
      ar(P(-1, 0), P(1, 0)); ar(P(0, -1), P(0, 1)); if (s.a * sc < 30) { x.restore(); return; } x.font = 'italic 16px "Times New Roman",Times,serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const lb = (t, p, dx, dy) => { x.fillText(t, p[0] + dx, p[1] + dy); }; lb('x', P(1, 0), -6, 14); lb('y', P(0, 1), 12, 6); lb('O', P(0, 0), -12, 12); x.restore(); return; }
    x.beginPath();
    if (d.cong === 'elip') { const c = P(0, 0); x.ellipse(c[0], c[1], s.a * sc, s.b * sc, s.r || 0, 0, Math.PI * 2); fillIt(); x.stroke(); if (s.nhan || d.tam) { x.setLineDash([]); x.beginPath(); x.arc(c[0], c[1], Math.max(2, w * 0.9), 0, 7); x.fill(); if (s.nhan) { x.font = `italic ${16}px "Times New Roman",Times,serif`; x.fillText('O', c[0] + 6, c[1] - 6); } } }
    else if (d.cong === 'hyp') { const u0 = 0.42, v0 = u0 / Math.sqrt(1 - u0 * u0), T = Math.asinh(1 / v0);
      [1, -1].forEach(sg => { x.beginPath(); for (let i = 0; i <= 60; i++) { const t = -T + 2 * T * i / 60, p = P(sg * u0 * Math.cosh(t), v0 * Math.sinh(t)); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke(); });
      x.save(); x.globalAlpha = 0.45; x.lineWidth = Math.max(0.8, w * 0.5); x.setLineDash([5, 4]); const k = v0 / u0; [[-1, -k], [-1, k]].forEach(([a, b]) => { const p1 = P(a, b), p2 = P(-a, -b); x.beginPath(); x.moveTo(p1[0], p1[1]); x.lineTo(p2[0], p2[1]); x.stroke(); }); x.restore(); }
    else if (d.cong === 'nua') { for (let i = 0; i <= 64; i++) { const t = Math.PI * i / 64, p = P(Math.cos(t), 1 - 2 * Math.sin(t)); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } fillIt(); x.stroke(); }
    else if (d.cong === 'elipnd') { const c = P(0, 0); x.setLineDash(s.dash ? [Math.max(5, w * 3), Math.max(4, w * 2.2)] : []); x.beginPath(); x.ellipse(c[0], c[1], s.a * sc, s.b * sc, s.r || 0, 0, Math.PI); x.stroke();
      x.setLineDash([Math.max(5, w * 3), Math.max(4, w * 2.2)]); x.lineWidth = Math.max(0.6, w * 0.75); x.beginPath(); x.ellipse(c[0], c[1], s.a * sc, s.b * sc, s.r || 0, Math.PI, 2 * Math.PI); x.stroke();
      if (s.fill) { x.setLineDash([]); x.beginPath(); x.ellipse(c[0], c[1], s.a * sc, s.b * sc, s.r || 0, 0, 2 * Math.PI); x.globalAlpha = 0.3; x.fillStyle = s.fc || '#22D1FD'; x.fill(); } }
    else if (d.cong === 'par') { for (let i = 0; i <= 60; i++) { const u = -1 + 2 * i / 60, p = P(u, 2 * u * u - 1); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke(); }
    else { const pts = (s.pp || d.p).map(([u, v]) => P(u, v)), anE = s.an && s.an.e; pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); fillIt();
      if (!anE) x.stroke(); else pts.forEach((p, i) => { if (anE[i]) return; const b2 = pts[(i + 1) % pts.length]; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(b2[0], b2[1]); x.stroke(); });      // bản 206: cạnh đã tẩy
      x.setLineDash([]); const g = Math.max(4, Math.min(16, 0.16 * Math.min(s.a, s.b) * sc));
      (d.vuong || []).forEach(i => { const v = pts[i], A = pts[(i + pts.length - 1) % pts.length], B = pts[(i + 1) % pts.length], u1 = nv([A[0] - v[0], A[1] - v[1]]), u2 = nv([B[0] - v[0], B[1] - v[1]]);
        x.save(); x.lineWidth = Math.max(0.8, w * 0.6); x.beginPath(); x.moveTo(v[0] + u1[0] * g, v[1] + u1[1] * g); x.lineTo(v[0] + (u1[0] + u2[0]) * g, v[1] + (u1[1] + u2[1]) * g); x.lineTo(v[0] + u2[0] * g, v[1] + u2[1] * g); x.stroke(); x.restore(); });
      if (s.nhan) veNhan(x, s, sc); }
    x.restore();
  }
  const nv = a => { const L = Math.hypot(a[0], a[1]) || 1; return [a[0] / L, a[1] / L]; };
  function chu(x, t, p, xa) { const d = nv([p[0] - xa[0], p[1] - xa[1]]); x.save(); x.setLineDash([]); x.font = 'bold 17px "Times New Roman",Times,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 4; x.strokeStyle = '#fff'; x.strokeText(t, p[0] + d[0] * 14, p[1] + d[1] * 14); x.fillText(t, p[0] + d[0] * 14, p[1] + d[1] * 14); x.restore(); }

  /* ===== BẢN 200: TÊN ĐIỂM THÔNG MINH =====
     • Tự tránh nét: thử các vị trí quanh đỉnh, chọn chỗ không có đường nào (của hình, nét bút, đoạn thẳng) đè lên chữ.
     • Thầy kéo tên đi quanh đỉnh (tối đa ~5 mm) để chọn chỗ đẹp; chạm vào tên để đổi tên.
     • segTrang: các đoạn trên trang (đơn vị trang) do cc-viet.js đặt trước khi vẽ lại trang. */
  function nhanDs(s, sc) {
    const d = HINH[s.k] || {}, ten = (i, t) => (s.tn && s.tn[i] != null && s.tn[i] !== '') ? s.tn[i] : t;
    if (s.k === 'diem') return [{ i: 0, t: s.ten || 'M', p: [s.cx * sc, s.cy * sc], xa: null }];
    if (d.mh) return s.nhan === false ? [] : MHX.diemTen(s, sc).map(t => Object.assign({}, t, { t: ten(t.i, t.t) })).filter(t => t.t);
    if (!s.nhan || d.obj || d.k3d || d.truc || (d.cong && !d.p)) return [];
    if (d.seg) { const a = [s.x1 * sc, s.y1 * sc], b = [s.x2 * sc, s.y2 * sc]; return [{ i: 0, t: ten(0, 'A'), p: a, xa: b }, { i: 1, t: ten(1, 'B'), p: b, xa: a }]; }
    if (!d.p) return [];
    const pts = (s.pp || d.p).map(([u, v]) => toW(s, u, v).map(t => t * sc)), c = pts.reduce((m, p) => [m[0] + p[0] / pts.length, m[1] + p[1] / pts.length], [0, 0]);
    return pts.map((p, i) => ({ i, t: ten(i, d.kg ? (d.kg.n[i] || '') : TEN_DINH[i]), p, xa: (p[0] === c[0] && p[1] === c[1]) ? [p[0], p[1] + 1] : c }));
  }
  const coChu = s => Math.max(11, 15 + (s.co == null ? 2 : s.co));      // bản 207: 50 nấc cỡ chữ (s.co −4 → 52, mặc định 2 = 17px)      // bản 206: cỡ chữ tên điểm chỉnh được cho mọi hình (s.co 1 → 6, mặc định 2 = 17px)
  function viTriNhan(s, sc, it, daDat) {
    if (s.lo && s.lo[it.i]) return [it.p[0] + s.lo[it.i][0] * sc, it.p[1] + s.lo[it.i][1] * sc];
    if (it.fix) return [it.p[0] + (it.lech ? it.lech[0] : 0), it.p[1] + (it.lech ? it.lech[1] : 0)];
    const fs = coChu(s), hw = Math.max(5, fs * 0.3 * Math.max(1, String(it.t).length)), hh = fs * 0.42, can = Math.max(hw, hh) + 3;
    const d0 = it.xa ? nv([it.p[0] - it.xa[0], it.p[1] - it.xa[1]]) : nv([1, -1]), t0 = Math.atan2(d0[1], d0[0]), R = 40;
    const ds = [];      // các đoạn gần đỉnh (px)
    const them = (a, b) => { if (Math.max(a[0], b[0]) < it.p[0] - R || Math.min(a[0], b[0]) > it.p[0] + R || Math.max(a[1], b[1]) < it.p[1] - R || Math.min(a[1], b[1]) > it.p[1] + R) return; ds.push([a, b]); };
    if (s.k !== 'diem') vien(s).forEach(L => { for (let j = 1; j < L.length; j++) them([L[j - 1][0] * sc, L[j - 1][1] * sc], [L[j][0] * sc, L[j][1] * sc]); });
    (W.CCHinh.segTrang || []).forEach(g => { if (g.o !== s) them([g.a[0] * sc, g.a[1] * sc], [g.b[0] * sc, g.b[1] * sc]); });
    const dS = (q, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; let t = L ? ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy); };
    let tot = null, diemTot = -1;
    const r0 = Math.max(14, fs * 0.82); for (const r of [r0, r0 * 1.2, r0 * 1.45]) for (let k = 0; k < 15; k++) { const g = t0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 7, c = [it.p[0] + Math.cos(g) * (r + (Math.abs(Math.cos(g)) * (hw - 5))), it.p[1] + Math.sin(g) * r];
      let m = 1e9; ds.forEach(([a, b]) => { m = Math.min(m, dS(c, a, b)); }); (daDat || []).forEach(q => { m = Math.min(m, Math.hypot(q[0] - c[0], q[1] - c[1]) - 6); });
      if (m >= can) return c; const diem = m - k * 0.3 - (r - r0) * 0.2; if (diem > diemTot) { diemTot = diem; tot = c; } }
    return tot || [it.p[0] + d0[0] * r0, it.p[1] + d0[1] * r0];
  }
  function viTriCacNhan(s, sc) { const out = [], dat = []; nhanDs(s, sc).forEach(it => { const c = viTriNhan(s, sc, it, dat); dat.push(c); out.push(Object.assign({ c }, it)); }); return out; }
  function veNhan(x, s, sc) {
    const fs = coChu(s); x.save(); x.setLineDash([]); x.font = `${s.k === 'diem' && s.dam === false ? '' : 'bold '}${fs}px "Times New Roman",Times,serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 4; x.strokeStyle = '#fff';
    const f0 = x.font, m0 = x.fillStyle;
    viTriCacNhan(s, sc).forEach(it => { if (!it.t) return; x.font = it.nho ? f0.replace(/\d+px/, (fs - 2) + 'px') : f0; x.fillStyle = it.mau || m0;
      x.strokeText(it.t, it.c[0], it.c[1]); x.fillText(it.t, it.c[0], it.c[1]);
      if (it.vec) { const w = x.measureText(it.t).width, y = it.c[1] - fs * 0.62, a = it.c[0] - w / 2, b = it.c[0] + w / 2 + 2; x.save(); x.strokeStyle = it.mau || m0; x.lineWidth = 1.3; x.beginPath(); x.moveTo(a, y); x.lineTo(b, y); x.moveTo(b - 4, y - 3); x.lineTo(b, y); x.lineTo(b - 4, y + 3); x.stroke(); x.restore(); } });
    x.restore();
  }
  function veDiem(x, s, sc) { const p = [s.cx * sc, s.cy * sc], r = 3.4 * coChu(s) / 17; x.save(); x.fillStyle = s.c || '#0b1f3a'; x.beginPath(); x.arc(p[0], p[1], r, 0, 7); x.fill(); veNhan(x, s, sc); x.restore(); }
  const tayTen = (s, sc) => viTriCacNhan(s, sc).map(it => ({ k: 'ten', i: it.i, p: [it.c[0] / sc, it.c[1] / sc], g: [it.p[0] / sc, it.p[1] / sc] }));

  /* bản 189: vẽ hình không gian vẽ tay (kéo đỉnh) */
  function bao(pts) {      // bao lồi (để tô nền nhạt)
    const a = pts.map(p => p.slice()).sort((p, q) => p[0] - q[0] || p[1] - q[1]), cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]), L = [], U = [];
    a.forEach(p => { while (L.length > 1 && cr(L[L.length - 2], L[L.length - 1], p) <= 0) L.pop(); L.push(p); });
    a.slice().reverse().forEach(p => { while (U.length > 1 && cr(U[U.length - 2], U[U.length - 1], p) <= 0) U.pop(); U.push(p); });
    return L.slice(0, -1).concat(U.slice(0, -1));
  }
  function veKG(x, s, d, w, P, sc) {
    const pts = (s.pp || d.p).map(([u, v]) => P(u, v)), K = d.kg;
    if (s.fill !== false) { const h = bao(pts); x.save(); x.setLineDash([]); x.globalAlpha = 0.18; x.fillStyle = s.fc || '#22D1FD'; x.beginPath(); h.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fill(); x.restore(); }
    K.e.forEach(([i, j, an], ke) => { if (s.an && s.an.e && s.an.e[ke]) return; const a = pts[i], b = pts[j]; if (!a || !b) return; x.save(); x.lineCap = 'round';
      if (an) { x.lineWidth = Math.max(0.6, w * 0.8); x.lineCap = 'butt'; x.setLineDash([Math.max(5, w * 3), Math.max(4, w * 2.2)]); } else { x.lineWidth = w; x.setLineDash([]); }
      x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); x.restore(); });
    if (!s.nhan) return;
    const c = pts.reduce((m, p) => [m[0] + p[0] / pts.length, m[1] + p[1] / pts.length], [0, 0]);
    x.fillStyle = '#0b1f3a'; veNhan(x, s, sc);      // tên đỉnh luôn xanh navy (chuẩn hình)
  }
  /* bản 189: kéo 1 đỉnh hình vẽ tay – giữ đúng tính chất (toạ độ riêng của hình, y hướng lên) */
  function kgKeo(K, P, i, Q) {
    const N = P.map(p => p.slice()), cong = (a, b) => [a[0] + b[0], a[1] + b[1]], tru = (a, b) => [a[0] - b[0], a[1] - b[1]];
    const bh = (D, i0) => {      // D = 4 chỉ số A, B, C, D của hình bình hành: A + C = B + D
      const [a, b, c, dd] = D, k = D.indexOf(i0); if (k < 0) return;
      if (k === 0) N[dd] = tru(cong(N[a], N[c]), N[b]); else if (k === 1) N[c] = tru(cong(N[b], N[dd]), N[a]); else if (k === 2) N[b] = tru(cong(N[a], N[c]), N[dd]); else N[c] = tru(cong(N[b], N[dd]), N[a]); };
    if (K.r === 'lt') {      // lăng trụ / hình hộp: n đỉnh đáy dưới, n đỉnh đáy trên = đáy dưới + vectơ T
      const n = P.length / 2, T = tru(P[n], P[0]);
      if (i < n) { N[i] = Q.slice(); if (K.bh) bh([0, 1, 2, 3], i); for (let k = 0; k < n; k++) N[k + n] = cong(N[k], T); }
      else { const T2 = tru(Q, N[i - n]); for (let k = 0; k < n; k++) N[k + n] = cong(N[k], T2); }
      return N;
    }
    N[i] = Q.slice();
    if (K.r === 'bh') bh(K.d, i);
    else if (K.r === 'thang' && K.d.indexOf(i) >= 0) {      // đáy ABCD: AD ∥ BC (A = d[0], B = d[1], C = d[2], D = d[3])
      const [a, b, c, dd] = K.d, dv = v => { const L = Math.hypot(v[0], v[1]) || 1; return [v[0] / L, v[1] / L]; };
      if (i === b || i === c) { const u = dv(tru(N[c], N[b])), L = Math.hypot(P[dd][0] - P[a][0], P[dd][1] - P[a][1]); N[dd] = cong(N[a], [u[0] * L, u[1] * L]); }
      else { const u = dv(tru(P[c], P[b])), o = i === a ? dd : a, v = tru(N[i], N[o]), t = v[0] * u[0] + v[1] * u[1]; N[i] = cong(N[o], [u[0] * t, u[1] * t]); }
    }
    return N;
  }
  /* tạo hình từ điểm bắt đầu a và điểm kéo b */
  function tao(k, a, b, mau, w, khoa, min) {
    min = min || 0.5;
    if (/^k3d:/.test(k)) { const m = k.slice(4), g = W.CCHinh3D.GOC(m), R = W.CCHinh3D.tiLe(m, g.yaw, g.pitch); let A = Math.abs(b[0] - a[0]) / 2, B = Math.abs(b[1] - a[1]) / 2; if (A * R >= B) B = A * R; else A = B / R;
      const sx = b[0] >= a[0] ? 1 : -1, sy = b[1] >= a[1] ? 1 : -1; return { t: 'hinh', k: 'k3d', m, td: 'khong', yaw: g.yaw, pitch: g.pitch, cx: a[0] + sx * A, cy: a[1] + sy * B, a: Math.max(A, min), b: Math.max(B, min), r: 0, c: mau, w, nhan: true, fill: true }; }
    if (HINH[k] && HINH[k].mh) return MHX.tao(k, a, b, mau, w);      // bản 203
    const d = HINH[k]; if (d.seg) return { t: 'hinh', k, x1: a[0], y1: a[1], x2: b[0], y2: b[1], c: mau, w };
    let A = Math.abs(b[0] - a[0]) / 2, B = Math.abs(b[1] - a[1]) / 2; const R = d.ratio || (khoa ? (B / (A || 1)) : 0);
    if (d.ratio || khoa) { const r = d.ratio || 1; if (A * r >= B) B = A * r; else A = B / r; }
    const sx = b[0] >= a[0] ? 1 : -1, sy = b[1] >= a[1] ? 1 : -1;
    return { t: 'hinh', k, cx: a[0] + sx * A, cy: a[1] + sy * B, a: Math.max(A, min), b: Math.max(B, min), r: 0, c: mau, w, dash: false, fill: !!d.kg, nhan: !!d.kg };
  }
  /* điểm điều khiển */
  function tayNam(s, sc) {
    if (s.k === 'diem') return tayTen(s, sc);
    if (HINH[s.k].mh) { const h = MHX.tay(s); [-1, 1].forEach(sx => [-1, 1].forEach(sy => h.push({ k: 'sz', sx, sy, p: LW(s, sx * s.a, sy * s.b) }))); return h.concat(tayTen(s, sc)); }
    if (HINH[s.k].seg) return [{ k: 'p1', p: [s.x1, s.y1] }, { k: 'p2', p: [s.x2, s.y2] }].concat(tayTen(s, sc));
    const h = [], d = HINH[s.k];
    if (d.k3d && W.CCHinh3D.dinhKeo) W.CCHinh3D.dinhKeo(s).forEach(t => h.push(t));      // bản 193: kéo đỉnh hình 3D có tên
    if (d.p && !d.obj) (s.pp || d.p).forEach(([u, v], i) => h.push({ k: 'dinh', i, p: toW(s, u, v) }));      // bản 184: kéo đỉnh – hình vẫn giữ tính chất
    [-1, 0, 1].forEach(sx => [-1, 0, 1].forEach(sy => { if (sx || sy) h.push({ k: 'sz', sx, sy, p: LW(s, sx * s.a, sy * s.b) }); }));
    h.push({ k: 'rot', p: LW(s, 0, -s.b - 30 / sc) }); return h.concat(tayTen(s, sc));
  }
  /* các đường viền của hình (đơn vị trang) – để chọn / tẩy khi chạm đúng nét */
  function vien(s) {
    const d = HINH[s.k]; if (d.diem) return [[[s.cx, s.cy], [s.cx, s.cy]]]; if (d.mh) return MHX.vien(s); if (d.k3d || d.obj) return [[[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]].map(([u, v]) => toW(s, u, v))]; if (d.seg) return [[[s.x1, s.y1], [s.x2, s.y2]]];
    if (d.truc) return [[toW(s, -1, 0), toW(s, 1, 0)], [toW(s, 0, -1), toW(s, 0, 1)]];
    if (d.cong === 'elip') return [Array.from({ length: 73 }, (_, i) => { const t = 2 * Math.PI * i / 72; return toW(s, Math.cos(t), Math.sin(t)); })];
    if (d.cong === 'nua') return [Array.from({ length: 41 }, (_, i) => { const t = Math.PI * i / 40; return toW(s, Math.cos(t), 1 - 2 * Math.sin(t)); })];
    if (d.cong === 'elipnd') return [Array.from({ length: 73 }, (_, i) => { const t = 2 * Math.PI * i / 72; return toW(s, Math.cos(t), Math.sin(t)); })];
    if (d.kg) { const P = (s.pp || d.p).map(([u, v]) => toW(s, u, v)); return d.kg.e.filter((e, k) => !(s.an && s.an.e && s.an.e[k])).map(([i, j]) => [P[i], P[j]]); }
    if (d.cong === 'par') return [Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return toW(s, u, 2 * u * u - 1); })];
    if (d.cong === 'hyp') { const u0 = 0.42, v0 = u0 / Math.sqrt(1 - u0 * u0), T = Math.asinh(1 / v0); return [1, -1].map(g => Array.from({ length: 41 }, (_, i) => { const t = -T + 2 * T * i / 40; return toW(s, g * u0 * Math.cosh(t), v0 * Math.sinh(t)); })); }
    const p = (s.pp || d.p).map(([u, v]) => toW(s, u, v)); if (s.an && s.an.e) return p.map((a, i) => [a, p[(i + 1) % p.length]]).filter((e, i) => !s.an.e[i]); return [p.concat([p[0]])];
  }
  function trungVien(s, q, tol) {
    const dS = (ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? ((q[0] - ax) * dx + (q[1] - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(q[0] - ax - t * dx, q[1] - ay - t * dy); };
    const r = tol + (s.w || 0) / 2; return vien(s).some(L => L.some((p, i) => i && dS(L[i - 1][0], L[i - 1][1], p[0], p[1]) <= r));
  }
  function trung(s, q, tol) {
    if (HINH[s.k].seg) { const ax = s.x1, ay = s.y1, dx = s.x2 - ax, dy = s.y2 - ay, L = dx * dx + dy * dy; let t = L ? ((q[0] - ax) * dx + (q[1] - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(q[0] - ax - t * dx, q[1] - ay - t * dy) <= tol + s.w; }
    const l = toL(s, q[0], q[1]); return Math.abs(l[0]) <= s.a + tol && Math.abs(l[1]) <= s.b + tol;
  }
  function veTay(x, s, sc) {
    x.save(); x.setLineDash([5, 4]); x.strokeStyle = '#1565c0'; x.lineWidth = 1.2;
    if (s.k === 'diem') { const p = [s.cx * sc, s.cy * sc]; x.beginPath(); x.arc(p[0], p[1], 7, 0, 7); x.stroke(); }
    else if (!HINH[s.k].seg) { if (HINH[s.k].mh) { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => LW(s, u * s.a, v * s.b).map(t => t * sc)); x.beginPath(); c.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.stroke(); } else { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => LW(s, u * s.a, v * s.b).map(t => t * sc)); x.beginPath(); c.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.stroke();
      const top = LW(s, 0, -s.b).map(t => t * sc), rp = LW(s, 0, -s.b - 30 / sc).map(t => t * sc); x.beginPath(); x.moveTo(top[0], top[1]); x.lineTo(rp[0], rp[1]); x.stroke(); } }
    x.setLineDash([]);
    tayNam(s, sc).sort((a, b) => (/^dinh/.test(a.k)) - (/^dinh/.test(b.k))).forEach(h => { const p = h.p.map(t => t * sc); x.beginPath(); if (h.k === 'ten') { x.save(); x.setLineDash([3, 3]); x.lineWidth = 1.2; x.strokeStyle = '#1565c0'; x.arc(p[0], p[1], 12, 0, 7); x.stroke(); x.restore(); return; } if (h.k === 'rot') { x.arc(p[0], p[1], 8, 0, 7); x.fillStyle = '#fff'; x.fill(); x.stroke(); x.beginPath(); x.arc(p[0], p[1], 3.5, 0.6, 5.8); x.stroke(); }
      else if (h.k === 'p1' || h.k === 'p2') { x.arc(p[0], p[1], 7, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 2; x.stroke(); }
      else if (h.k === 'dinh' || h.k === 'dinh3' || h.k === 'mh') { x.arc(p[0], p[1], 7.5, 0, 7); x.fillStyle = '#d4a017'; x.fill(); x.lineWidth = 2; x.strokeStyle = '#fff'; x.stroke(); x.strokeStyle = '#1565c0'; }
      else { x.rect(p[0] - 6, p[1] - 6, 12, 12); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 1.6; x.stroke(); } });
    x.restore();
  }
  /* kéo điểm điều khiển: s0 = hình lúc bắt đầu kéo, h = tay nắm, q = điểm hiện tại, q0 = điểm bắt đầu */
  function keo(s, s0, h, q, q0, sc, khoa) {
    const d = HINH[s.k], min = 4 / sc;
    if (d.mh && !(h && h.k === 'ten')) { MHX.keo(s, s0, h, q, q0); return; }      // bản 203: mô hình – kéo giữ đúng tính chất
    if (h === 'move') { const dx = q[0] - q0[0], dy = q[1] - q0[1]; if (d.seg) { s.x1 = s0.x1 + dx; s.y1 = s0.y1 + dy; s.x2 = s0.x2 + dx; s.y2 = s0.y2 + dy; } else { s.cx = s0.cx + dx; s.cy = s0.cy + dy; } return; }
    if (h.k === 'ten') {      // bản 200: kéo tên điểm quanh đỉnh, tối đa ~5 mm (≈ 33 px tính từ đỉnh)
      const g = tayTen(s0, sc).find(t => t.i === h.i); if (!g) return; let ox = q[0] - g.g[0], oy = q[1] - g.g[1]; const L = Math.hypot(ox, oy) * sc, mx = Math.max(33, coChu(s0) * 1.9), mn = 9;
      if (L > mx) { ox *= mx / L; oy *= mx / L; } else if (L < mn) { const k = L ? mn / L : 0; ox = L ? ox * k : 0; oy = L ? oy * k : -mn / sc; }
      s.lo = Object.assign([], s0.lo || []); s.lo[h.i] = [+ox.toFixed(4), +oy.toFixed(4)]; return; }
    if (h.k === 'p1') { s.x1 = q[0]; s.y1 = q[1]; return; } if (h.k === 'p2') { s.x2 = q[0]; s.y2 = q[1]; return; }
    if (h.k === 'dinh') { keoDinh(s, s0, h.i, q, min); return; }
    if (h.k === 'dinh3') { W.CCHinh3D.keoDinh(s, s0, h.n, q); return; }
    if (h.k === 'rot' && s.k === 'k3d') { s.yaw = s0.yaw + (q[0] - q0[0]) * sc * 0.012; s.pitch = Math.max(-0.2, Math.min(1.35, s0.pitch + (q[1] - q0[1]) * sc * 0.008)); return; }
    if (h.k === 'rot') { let t = Math.atan2(q[1] - s0.cy, q[0] - s0.cx) + Math.PI / 2; const st = Math.PI / 12, g = Math.round(t / st) * st; if (Math.abs(t - g) < 0.06) t = g; s.r = t; return; }
    const P = toL(s0, q[0], q[1]), sx = h.sx, sy = h.sy, F = [-sx * s0.a, -sy * s0.b];
    let A = sx ? Math.max(min, Math.abs(P[0] - F[0]) / 2) : s0.a, B = sy ? Math.max(min, Math.abs(P[1] - F[1]) / 2) : s0.b;
    const R = d.ratio || ((khoa || d.k3d || d.obj) ? s0.b / s0.a : 0);
    if (R) { if (sx && sy) { if (A * R >= B) B = A * R; else A = B / R; } else if (sx) B = A * R; else A = B / R; }
    const cl = [sx ? F[0] + sx * A : 0, sy ? F[1] + sy * B : 0], c = LW(s0, cl[0], cl[1]);
    s.cx = c[0]; s.cy = c[1]; s.a = A; s.b = B;
  }
  /* bản 184: kéo 1 đỉnh của đa giác – mỗi loại hình giữ đúng tính chất (hình thang vuông vẫn vuông, thang cân vẫn cân, bình hành vẫn bình hành…)
     Làm trong hệ toạ độ riêng của hình (trục x theo cạnh đáy, y hướng lên), rồi tính lại khung bao + toạ độ đơn vị s.pp */
  function keoDinh(s, s0, i, q, min) {
    const d = HINH[s.k], U = s0.pp || d.p, n = U.length, P = U.map(([u, v]) => [u * s0.a, v * s0.b]);
    const l = toL(s0, q[0], q[1]), Q = [l[0], -l[1]], k = s.k, cen = P.reduce((m, p) => [m[0] + p[0] / n, m[1] + p[1] / n], [0, 0]);
    const can = (a, b) => [a, b];
    let N = P.map(p => p.slice());
    const deu = () => { const r0 = Math.hypot(P[i][0] - cen[0], P[i][1] - cen[1]) || 1, r1 = Math.max(min * 2, Math.hypot(Q[0] - cen[0], Q[1] - cen[1])), f = r1 / r0; N = P.map(p => [cen[0] + (p[0] - cen[0]) * f, cen[1] + (p[1] - cen[1]) * f]); };
    if (k === 'tgdeu' || k === 'ngugiac' || k === 'lucgiac') deu();
    else if (k === 'tgcan') { const m = (P[1][0] + P[2][0]) / 2;      // đỉnh 0 trên trục đối xứng, đáy 1–2 nằm ngang
      if (i === 0) N[0] = can(m, Q[1]); else { const w = Math.max(min, Math.abs(Q[0] - m)); N[1] = can(m - w, Q[1]); N[2] = can(m + w, Q[1]); N[0] = can(m, P[0][1]); } }
    else if (k === 'tgvuong') { if (i === 0) N[0] = can(P[1][0], Q[1]); else if (i === 2) N[2] = can(Q[0], P[1][1]); else { N[1] = Q.slice(); N[0] = can(Q[0], P[0][1]); N[2] = can(P[2][0], Q[1]); } }
    else if (k === 'tgvc') { const sx = Math.sign(P[2][0] - P[1][0]) || 1, sy = Math.sign(P[0][1] - P[1][1]) || 1;
      if (i === 1) { const L = Math.max(min, (Math.abs(P[2][0] - Q[0]) + Math.abs(P[0][1] - Q[1])) / 2); N[1] = Q.slice(); N[2] = can(Q[0] + sx * L, Q[1]); N[0] = can(Q[0], Q[1] + sy * L); }
      else { const L = Math.max(min, i === 0 ? Math.abs(Q[1] - P[1][1]) : Math.abs(Q[0] - P[1][0])); N[2] = can(P[1][0] + sx * L, P[1][1]); N[0] = can(P[1][0], P[1][1] + sy * L); } }
    else if (k === 'hcn' || k === 'hvuong') { const j = (i + 2) % 4, F = P[j]; let dx = Q[0] - F[0], dy = Q[1] - F[1];
      if (k === 'hvuong') { const L = Math.max(Math.abs(dx), Math.abs(dy)); dx = (Math.sign(dx) || 1) * L; dy = (Math.sign(dy) || 1) * L; }
      const C = [F[0] + dx, F[1] + dy]; N[i] = C; N[(i + 1) % 4] = (i % 2 === 0) ? can(F[0], C[1]) : can(C[0], F[1]); N[(i + 3) % 4] = (i % 2 === 0) ? can(C[0], F[1]) : can(F[0], C[1]);
      // giữ đúng thứ tự: 0 trên-trái, 1 dưới-trái, 2 dưới-phải, 3 trên-phải
      const xs = [N[0][0], N[1][0], N[2][0], N[3][0]], ys = [N[0][1], N[1][1], N[2][1], N[3][1]], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      N = [can(x0, y1), can(x0, y0), can(x1, y0), can(x1, y1)]; }
    else if (k === 'hbh') { if (i === 0) { N[0] = Q; N[3] = [Q[0] + P[2][0] - P[1][0], Q[1] + P[2][1] - P[1][1]]; } else if (i === 3) { N[3] = Q; N[0] = [Q[0] - (P[2][0] - P[1][0]), Q[1] - (P[2][1] - P[1][1])]; }
      else if (i === 1) { N[1] = Q; N[2] = [Q[0] + P[3][0] - P[0][0], Q[1] + P[3][1] - P[0][1]]; } else { N[2] = Q; N[1] = [Q[0] - (P[3][0] - P[0][0]), Q[1] - (P[3][1] - P[0][1])]; } }
    else if (k === 'thoi') { const c = [(P[1][0] + P[3][0]) / 2, (P[0][1] + P[2][1]) / 2];      // 2 đường chéo vuông góc, cắt nhau tại trung điểm
      if (i === 0 || i === 2) { const h2 = Math.max(min, Math.abs(Q[1] - c[1])); N[0] = can(c[0], c[1] + h2); N[2] = can(c[0], c[1] - h2); }
      else { const w2 = Math.max(min, Math.abs(Q[0] - c[0])); N[1] = can(c[0] - w2, c[1]); N[3] = can(c[0] + w2, c[1]); } }
    else if (k === 'thang') { N[i] = Q; if (i === 0) N[3] = can(P[3][0], Q[1]); else if (i === 3) N[0] = can(P[0][0], Q[1]); else if (i === 1) N[2] = can(P[2][0], Q[1]); else N[1] = can(P[1][0], Q[1]); }      // 2 đáy luôn song song
    else if (k === 'thangcan') { const m = (P[1][0] + P[2][0]) / 2;      // đối xứng qua trục đứng
      if (i === 0 || i === 3) { const w = Math.max(min, Math.abs(Q[0] - m)); N[0] = can(m - w, Q[1]); N[3] = can(m + w, Q[1]); } else { const w = Math.max(min, Math.abs(Q[0] - m)); N[1] = can(m - w, Q[1]); N[2] = can(m + w, Q[1]); } }
    else if (k === 'thangvuong') {      // cạnh bên 0–1 vuông góc với 2 đáy
      if (i === 0) { N[0] = can(P[1][0], Q[1]); N[3] = can(P[3][0], Q[1]); } else if (i === 1) { N[1] = Q; N[0] = can(Q[0], P[0][1]); N[2] = can(P[2][0], Q[1]); }
      else if (i === 2) N[2] = can(Q[0], P[1][1]); else N[3] = can(Q[0], P[0][1]); }
    else if (d.kg) N = kgKeo(d.kg, P, i, Q);      // bản 189: hình không gian vẽ tay
    else N[i] = Q;      // tam giác thường, tù, tứ giác thường: kéo tự do
    const xs = N.map(p => p[0]), ys = N.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const A = Math.max(min, (x1 - x0) / 2), B = Math.max(min, (y1 - y0) / 2), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, c = LW(s0, mx, -my);
    s.cx = c[0]; s.cy = c[1]; s.a = A; s.b = B; s.pp = N.map(p => [+((p[0] - mx) / A).toFixed(5), +((p[1] - my) / B).toFixed(5)]);
  }
  /* biểu tượng nhỏ cho menu */
  function bieuTuong(cv, k) { const x = cv.getContext('2d'), d = Math.min(8, Math.max(4, Math.ceil((W.devicePixelRatio || 1) * 3)));      /* bản 218: ×4–8 → phóng to vẫn sắc */ cv.width = 34 * d; cv.height = 26 * d; x.setTransform(d, 0, 0, d, 0, 0);
    if (HINH[k] && HINH[k].mh) { const s = MHX.tao(k, [3, 3], [31, 23], '#0b1f3a', 1.2); s.icon = 1; s.nhan = false; ve(x, s, 1); return; }
    if (/^k3d:/.test(k)) { const m = k.slice(4), g = W.CCHinh3D.GOC(m); W.CCHinh3D.ve(x, { t: 'hinh', k: 'k3d', m, td: 'khong', yaw: g.yaw, pitch: g.pitch, cx: 17, cy: 13, a: 15, b: 12, c: '#0b1f3a', nhan: false, fill: true, icon: 1 }, 1); return; }
    const s = HINH[k].seg ? { t: 'hinh', k, x1: 5, y1: 21, x2: 29, y2: 5, c: '#0b1f3a', w: 1.6, dash: !!HINH[k].dut } : { t: 'hinh', k, cx: 17, cy: 13, a: 13, b: HINH[k].ratio ? 13 * HINH[k].ratio > 10 ? 10 : 13 * HINH[k].ratio : 10, r: 0, c: '#0b1f3a', w: 1.5, fill: !HINH[k].truc && !HINH[k].cong, dash: !!HINH[k].dut };
    if (HINH[k].ratio && !HINH[k].seg) { s.b = Math.min(10, 13 * HINH[k].ratio); s.a = s.b / HINH[k].ratio; } ve(x, s, 1); }
  /* bản 206: tẩy đối tượng chạm vào 1 cạnh của hình mẫu → chỉ xoá cạnh đó (mô hình: xoá đúng đoạn giữa 2 giao điểm) */
  function tayManh(s, q, tol, sc) {
    const d = HINH[s.k] || {}; if (d.mh) return MHX.tayManh(s, q, tol, sc);
    if (!d.p || d.obj || d.k3d || d.cong || d.truc || d.seg) return null;
    const P = (s.pp || d.p).map(([u, v]) => toW(s, u, v)), E = d.kg ? d.kg.e.map(([i, j]) => [P[i], P[j]]) : P.map((a, i) => [a, P[(i + 1) % P.length]]), an = Object.assign({}, (s.an && s.an.e) || {});
    const dS = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; let t = L ? ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(q[0] - a[0] - t * dx, q[1] - a[1] - t * dy); };
    let tot = -1, dm = tol; E.forEach((e, i) => { if (an[i]) return; const k = dS(e[0], e[1]); if (k <= dm) { dm = k; tot = i; } }); if (tot < 0) return null;
    an[tot] = 1; if (E.every((e, i) => an[i])) return 'xoa'; return Object.assign({}, s, { an: Object.assign({}, s.an || {}, { e: an }) });
  }
  const coManh = s => { const d = HINH[s.k] || {}; return !!(d.mh || (d.p && !d.obj && !d.k3d && !d.cong && !d.truc && !d.seg)); };
  W.CCHinh = { coManh, tayManh, nhanDs, viTriCacNhan, segTrang: [], HINH, NHOM, KG, tenHinh, vien, ve, tao, tayNam, trung, trungVien, veTay, keo, bieuTuong, toL, toW, taoObj, EMOJI_FONT };
})(window);
