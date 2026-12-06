/* =====================================================================
   BẢN 179 (03/12/2026) – CÔNG CỤ TOÁN MỚI (trong menu 🧮 Toán)
   BẢN 180 (03/12/2026): Gấp giấy – M, N luôn hiện, kéo tự do → hình gấp biến đổi theo ngay;
     Xúc xắc 3D như thật (bo cạnh, phối cảnh, ánh sáng, bóng đổ, chấm lõm, nảy khi tung, 9 màu tươi, mặt bàn nỉ).
   • ✂ Gấp giấy: tờ giấy hình chữ nhật, vuông, các loại tam giác, hình thang, thoi, lục giác, tròn, elip, parabol, nửa hình tròn…
       gấp đôi dọc / ngang / theo đường chéo, hoặc CHẠM 2 ĐIỂM bất kỳ làm nếp gấp rồi bấm Gấp (có hoạt hình lật 3D);
       gấp nhiều lần chồng lớp, mở từng nếp, mở hết để xem các nếp gấp; báo "nếp gấp là trục đối xứng" khi 2 phần trùng khít.
   • 🎲 Xác suất: 1 / 2 con xúc xắc 3D, 1 / 2 đồng xu, vòng quay 1 – 100 số; tung nhiều lần, bảng tần số – tần suất
       so với xác suất lí thuyết, biểu đồ cột.
   • 🕘 Đồng hồ học xem giờ (cấp 1) · ½ Phân số trực quan (cấp 1–2) · ↔ Trục số – cộng trừ, tập nghiệm (cấp 2–3)
     · ◯ Đường tròn lượng giác (cấp 3).
   Mọi cửa sổ: kéo 4 góc để phóng to / thu nhỏ, 📌 Đặt · ✋ Kéo · 📋 Chép hình (nền trong suốt, nét sắc) lên trang.
   ===================================================================== */
(function (W) {
  'use strict';
  const D = document, NAVY = '#0b1f3a', VANG = '#d4af37', XANH = '#22D1FD', DO = '#d62828';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const vn = (x, n) => { if (!isFinite(x)) return '—'; let s = String(+x.toFixed(n == null ? 2 : n)); return s.replace('-', '−').replace('.', ','); };
  const T = () => W.CCToan174;
  const toast = t => { try { T().toast(t); } catch (e) { } };

  /* ---------- khung cửa sổ có canvas co giãn ---------- */
  function khung(id, tieuDe, rong, Wc, Hc, cls, trai) {
    const t = T(); if (!t || !t._cuaSo) return null;
    const w = t._cuaSo(id, tieuDe, rong); if (!w) return null;
    w.classList.add('oxy', 'cc179', cls); const th = w.querySelector('.cs-than');
    th.innerHTML = `<div class="o-trai">${trai}</div><div class="o-phai"><canvas></canvas></div>`;
    const cv = th.querySelector('canvas'), K = { w, th, cv, Wc, Hc, ve: () => { } };
    K.dat = (a, b) => { K.Wc = a; K.Hc = b; cv.width = a * 2; cv.height = b * 2; cv.style.width = a + 'px'; cv.style.height = b + 'px'; };
    K.dat(Wc, Hc);
    w._coGian = () => { const tr = th.querySelector('.o-trai'), ph = th.querySelector('.o-phai'), canh = tr.offsetTop === ph.offsetTop, cs = getComputedStyle(th), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      const a = Math.round(Math.max(260, th.clientWidth - pad - (canh ? tr.offsetWidth + 12 : 0))), b = Math.round(Math.max(220, Math.min(W.innerHeight, w.clientHeight - (w.querySelector('.cs-dau').offsetHeight || 40) - 34 - (canh ? 0 : tr.offsetHeight))));
      if (a !== K.Wc || b !== K.Hc) { K.dat(a, b); K.ve(); } };
    K.ctx = (x, op) => { if (!(x && x.setTransform)) { x = null; op = null; } const c = x || cv.getContext('2d'), k = op ? op.k : 2; c.setTransform(k, 0, 0, k, 0, 0); if (!op || !op.trong) { c.fillStyle = '#fff'; c.fillRect(0, 0, K.Wc, K.Hc); } else c.clearRect(0, 0, K.Wc, K.Hc); return c; };
    w._anh = () => W.CCAnhNet ? W.CCAnhNet(K.Wc, K.Hc, (x, op) => K.ve(x, op)) : { src: cv.toDataURL('image/png'), w: cv.width, h: cv.height };
    K.toaDo = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * K.Wc / r.width, (e.clientY - r.top) * K.Hc / r.height]; };
    return K;
  }
  function nhan(x, t, X, Y, o) { o = o || {}; x.save(); x.font = o.font || 'bold italic 16px "Times New Roman",serif'; x.textAlign = o.al || 'center'; x.textBaseline = o.bl || 'middle'; x.lineWidth = 3.5; x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineJoin = 'round'; x.strokeText(t, X, Y); x.fillStyle = o.mau || NAVY; x.fillText(t, X, Y); x.restore(); }
  const ease = t => 1 - Math.pow(1 - t, 3);

  /* =====================================================================
     1. GẤP GIẤY
     ===================================================================== */
  const vong = (n, a, b, t0) => Array.from({ length: n }, (_, i) => { const t = (t0 || 0) + 2 * Math.PI * i / n; return [a * Math.cos(t), b * Math.sin(t)]; });
  const GIAY = [
    ['hcn', 'Hình chữ nhật', () => ({ p: [[-1.6, -1], [1.6, -1], [1.6, 1], [-1.6, 1]], ten: 'ABCD' })],
    ['vuong', 'Hình vuông', () => ({ p: [[-1.2, -1.2], [1.2, -1.2], [1.2, 1.2], [-1.2, 1.2]], ten: 'ABCD' })],
    ['tgdeu', 'Tam giác đều', () => ({ p: vong(3, 1.45, 1.45, -Math.PI / 2 - 2 * Math.PI / 3).map(([x, y]) => [x, -y + 0.25]), ten: 'ABC' })],
    ['tgcan', 'Tam giác cân', () => ({ p: [[-1.1, -1.1], [1.1, -1.1], [0, 1.5]], ten: 'BCA', sx: 1 })],
    ['tgvuong', 'Tam giác vuông', () => ({ p: [[-1.3, -1.1], [1.5, -1.1], [-1.3, 1.2]], ten: 'ABC' })],
    ['tgvc', 'Tam giác vuông cân', () => ({ p: [[-1.25, -1.15], [1.25, -1.15], [-1.25, 1.35]], ten: 'ABC' })],
    ['tgnhon', 'Tam giác nhọn (thường)', () => ({ p: [[-1.4, -1.1], [1.5, -1.1], [0.35, 1.4]], ten: 'ABC' })],
    ['tgtu', 'Tam giác tù', () => ({ p: [[-1.7, -0.9], [1.4, -0.9], [-0.9, 0.9]], ten: 'ABC' })],
    ['thang', 'Hình thang cân', () => ({ p: [[-1.7, -1], [1.7, -1], [0.9, 1], [-0.9, 1]], ten: 'ABCD' })],
    ['thoi', 'Hình thoi', () => ({ p: [[0, -1.4], [1.0, 0], [0, 1.4], [-1.0, 0]], ten: 'ABCD' })],
    ['binhhanh', 'Hình bình hành', () => ({ p: [[-1.7, -0.9], [0.9, -0.9], [1.7, 0.9], [-0.9, 0.9]], ten: 'ABCD' })],
    ['lucgiac', 'Lục giác đều', () => ({ p: vong(6, 1.4, 1.4, 0), ten: 'ABCDEF' })],
    ['ngugiac', 'Ngũ giác đều', () => ({ p: vong(5, 1.4, 1.4, -Math.PI / 2).map(([x, y]) => [x, -y]), ten: 'ABCDE' })],
    ['sao', 'Ngôi sao 5 cánh', () => ({ p: Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.6 : 1.5, t = Math.PI / 2 + Math.PI * i / 5; return [r * Math.cos(t), r * Math.sin(t)]; }) })],
    ['tron', 'Hình tròn', () => ({ p: vong(120, 1.35, 1.35), cong: 1, tam: 1 })],
    ['nuatron', 'Nửa hình tròn', () => ({ p: Array.from({ length: 61 }, (_, i) => { const t = Math.PI * i / 60; return [1.6 * Math.cos(t), 1.6 * Math.sin(t) - 0.7]; }), cong: 1 })],
    ['elip', 'Hình elip', () => ({ p: vong(120, 1.75, 1.05), cong: 1, tam: 1 })],
    ['parabol', 'Mảnh parabol (giới hạn bởi parabol và dây cung)', () => ({ p: Array.from({ length: 81 }, (_, i) => { const x = -1.35 + 2.7 * i / 80; return [x, 0.95 * x * x - 1.0]; }), cong: 1 })],
    ['tim', 'Hình trái tim', () => ({ p: Array.from({ length: 120 }, (_, i) => { const t = 2 * Math.PI * i / 120, x = 16 * Math.pow(Math.sin(t), 3), y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); return [x / 11, y / 11 + 0.2]; }), cong: 1 })]
  ];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], cr = (a, b) => a[0] * b[1] - a[1] * b[0], dt = (a, b) => a[0] * b[0] + a[1] * b[1];
  function dienTich(p) { let s = 0; for (let i = 0; i < p.length; i++) s += cr(p[i], p[(i + 1) % p.length]); return s / 2; }
  function cat(p, A, B, dau) {      // Sutherland–Hodgman: phần đa giác phía dau·cr(B−A, P−A) ≥ 0
    const f = q => dau * cr(sub(B, A), sub(q, A)), out = [];
    for (let i = 0; i < p.length; i++) { const P = p[i], Q = p[(i + 1) % p.length], fp = f(P), fq = f(Q);
      if (fp >= 0) out.push(P); if ((fp > 0 && fq < 0) || (fp < 0 && fq > 0)) { const t = fp / (fp - fq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); } }
    return out.length >= 3 && Math.abs(dienTich(out)) > 1e-6 ? out : null;
  }
  function phanXa(A, B) {      // ma trận phản xạ qua đường AB: [a,b,c,d,e,f] (x' = a x + c y + e, y' = b x + d y + f)
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], a = 2 * u[0] * u[0] - 1, b = 2 * u[0] * u[1], d = 2 * u[1] * u[1] - 1;
    return [a, b, b, d, A[0] - (a * A[0] + b * A[1]), A[1] - (b * A[0] + d * A[1])];
  }
  const ap = (M, p) => [M[0] * p[0] + M[2] * p[1] + M[4], M[1] * p[0] + M[3] * p[1] + M[5]];
  const nhanMT = (N, M) => [N[0] * M[0] + N[2] * M[1], N[1] * M[0] + N[3] * M[1], N[0] * M[2] + N[2] * M[3], N[1] * M[2] + N[3] * M[3], N[0] * M[4] + N[2] * M[5] + N[4], N[1] * M[4] + N[3] * M[5] + N[5]];
  const nghich = M => { const det = M[0] * M[3] - M[1] * M[2], a = M[3] / det, b = -M[1] / det, c = -M[2] / det, d = M[0] / det; return [a, b, c, d, -(a * M[4] + c * M[5]), -(b * M[4] + d * M[5])]; };
  function gapGiay() {
    const K = khung('cs179gap', '✂ Gấp giấy', 900, 560, 470, 'gap', `
      <label class="c-o">Tờ giấy <select data-g="giay">${GIAY.map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
      <div class="o-nut"><button data-g="doc">↕ Gấp đôi dọc</button><button data-g="ngang">↔ Gấp đôi ngang</button><button data-g="cheo">⟋ Gấp theo đường chéo</button></div>
      <div class="c-goi">Hoặc <b>chạm 2 điểm</b> trên tờ giấy (đỉnh, trung điểm cạnh, điểm trên cạnh hay điểm bất kì) để làm <b>nếp gấp</b>, rồi bấm Gấp.<br>🖐 Hai điểm <b style="color:#d62828">M, N</b> luôn hiện: <b>kéo M hoặc N</b> đi bất kì đâu, hình gấp tự biến đổi theo.</div>
      <div class="o-nut"><button data-g="gap" class="chinh">✂ Gấp</button><button data-g="doi">⇄ Đổi phía gấp</button><button data-g="bo">✕ Bỏ 2 điểm</button></div>
      <div class="o-nut"><button data-g="mo1">↶ Mở nếp vừa gấp</button><button data-g="mohet">↺ Mở hết, xem nếp gấp</button></div>
      <label class="o-ck"><input type="checkbox" data-g="ten" checked> Tên đỉnh</label>
      <div class="o-kq c-kq"></div>`);
    if (!K) return; const { th, cv } = K, kq = th.querySelector('.c-kq');
    const S = { giay: 'hcn', lop: [], diem: [], chon: [], ls: [], nep: [], phia: 1, anim: null, mo: false, song: false, dau: 1, loiSong: '' };
    cv.style.touchAction = 'none';
    function moi() { const g = GIAY.find(z => z[0] === S.giay)[2](); let p = g.p; if (dienTich(p) < 0) p = p.slice().reverse();
      S.goc = { p, cong: g.cong, tam: g.tam }; S.lop = [{ p: p.map(q => q.slice()), M: [1, 0, 0, 1, 0, 0], mat: 0 }];
      S.diem = (g.ten ? g.p.map((q, i) => ({ t: g.ten[i], p: q.slice() })) : []); if (g.tam) S.diem.push({ t: 'O', p: [0, 0] });
      S.chon = []; S.ls = []; S.nep = []; S.mo = false; S.phia = 1; S.song = false; S.loiSong = ''; ve(); bao(''); }
    const tl = () => { const k = Math.min(K.Wc, K.Hc) / 4.4; return { k, X: p => K.Wc / 2 + p[0] * k, Y: p => K.Hc / 2 - p[1] * k + 10 }; };
    const veDa = (x, p, f) => { const { X, Y } = tl(); x.beginPath(); p.forEach((q, i) => { const a = X(q), b = Y(q); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath(); f(); };
    function ve(xc, op) {
      const x = K.ctx(xc, op), { X, Y, k } = tl(); x.lineJoin = x.lineCap = 'round';
      if (S.mo) {      // mở hết: tờ giấy gốc + các nếp gấp (nét đứt)
        veDa(x, S.goc.p, () => { x.fillStyle = 'rgba(34,209,253,.28)'; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 1.8; x.stroke(); });
        x.setLineDash([7, 5]); x.lineWidth = 1.6; S.nep.forEach(n => { x.strokeStyle = n.i % 2 ? '#c62828' : '#8e24aa'; x.beginPath(); x.moveTo(X(n.a), Y(n.a)); x.lineTo(X(n.b), Y(n.b)); x.stroke(); }); x.setLineDash([]);
        if (S.tenOn !== false) (S.diem0 || []).forEach(d => { nhan(x, d.t, X(d.p) + (d.p[0] >= 0 ? 12 : -12) * (S.goc.cong ? 0 : 1), Y(d.p) + (d.p[1] >= 0 ? -12 : 12) * (S.goc.cong ? 0 : 1)); x.fillStyle = NAVY; x.beginPath(); x.arc(X(d.p), Y(d.p), 2.6, 0, 7); x.fill(); });
        return;
      }
      const A = S.anim;
      S.lop.forEach((L, i) => { if (A && A.bo.has(i)) return;
        veDa(x, L.p, () => { x.fillStyle = L.mat ? 'rgba(255,213,79,.55)' : 'rgba(34,209,253,.30)'; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 1.8; x.stroke(); }); });
      if (A) {      // phần đang lật: quay quanh nếp gấp (giả 3D)
        const th0 = Math.PI * ease(A.t), c = Math.cos(th0), s = Math.sin(th0), u = A.u, n = [-u[1], u[0]];
        const xoay = q => { const v = sub(q, A.A), d = dt(v, n), l = dt(v, u), z = d * s; return [A.A[0] + u[0] * l + n[0] * d * c + z * 0.16, A.A[1] + u[1] * l + n[1] * d * c + z * 0.24]; };
        A.phan.slice().forEach(L => veDa(x, L.p.map(xoay), () => { const m = c < 0 ? 1 - L.mat : L.mat; x.fillStyle = m ? 'rgba(255,213,79,.62)' : 'rgba(34,209,253,.40)'; x.fill(); x.strokeStyle = NAVY; x.lineWidth = 1.8; x.stroke(); }));
      }
      // nếp gấp MN: đường nét đứt kéo dài + mũi tên phía lật (khi chưa gấp)
      if (S.chon.length === 2 && !A) { const [P, Q] = S.chon, v = sub(Q, P), L = Math.hypot(v[0], v[1]) || 1, e = [v[0] / L * 9, v[1] / L * 9];
        x.setLineDash([8, 6]); x.strokeStyle = DO; x.lineWidth = 1.6; x.beginPath(); x.moveTo(X([P[0] - e[0], P[1] - e[1]]), Y([P[0] - e[0], P[1] - e[1]])); x.lineTo(X([Q[0] + e[0], Q[1] + e[1]]), Y([Q[0] + e[0], Q[1] + e[1]])); x.stroke(); x.setLineDash([]);
        if (!S.song) { const n = [-v[1] / L * S.phia, v[0] / L * S.phia], M0 = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], a = [M0[0] - n[0] * 0.55, M0[1] - n[1] * 0.55], b = [M0[0] + n[0] * 0.15, M0[1] + n[1] * 0.15];
          x.strokeStyle = '#8a6a00'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(a), Y(a)); x.quadraticCurveTo(X([M0[0] - n[0] * 0.2 + v[0] / L * 0.3, M0[1] - n[1] * 0.2 + v[1] / L * 0.3]), Y([M0[0] - n[0] * 0.2 + v[0] / L * 0.3, M0[1] - n[1] * 0.2 + v[1] / L * 0.3]), X(b), Y(b)); x.stroke();
          x.fillStyle = '#8a6a00'; x.beginPath(); x.arc(X(b), Y(b), 3.5, 0, 7); x.fill(); } }
      // điểm M, N: luôn hiện, tay nắm to để kéo (cả khi đang lật)
      if (S.chon.length) S.chon.forEach((q, i) => { const a = X(q), b = Y(q), dang = S.keo === i;
        x.fillStyle = dang ? 'rgba(214,40,40,.22)' : 'rgba(214,40,40,.12)'; x.beginPath(); x.arc(a, b, dang ? 13 : 10, 0, 7); x.fill();
        x.fillStyle = '#fff'; x.strokeStyle = DO; x.lineWidth = 2.4; x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); x.stroke();
        x.fillStyle = DO; x.beginPath(); x.arc(a, b, 2.6, 0, 7); x.fill();
        const trung = S.tenOn !== false && S.diem.some(d => Math.hypot(X(d.p) - a, Y(d.p) - b) < 16), dx = trung ? -17 : 15, dy = trung ? 17 : -14;
        nhan(x, i ? 'N' : 'M', a + dx, b + dy, { mau: DO }); });
      // nếp đã gấp trên hình hiện tại
      if (S.tenOn !== false && !A) S.diem.forEach(d => { x.fillStyle = NAVY; x.beginPath(); x.arc(X(d.p), Y(d.p), 2.6, 0, 7); x.fill(); nhan(x, d.t, X(d.p) + 11, Y(d.p) - 11); });
    }
    K.ve = ve;
    const bao = t => { kq.innerHTML = t; };
    function hut(px, py) {      // điểm chạm → điểm trên tờ giấy (đỉnh, trung điểm, điểm trên cạnh, hoặc tự do)
      const { X, Y, k } = tl(), P = [(px - K.Wc / 2) / k, -(py - K.Hc / 2 - 10) / k]; let tot = null, dm = 14;
      const thu = q => { const d = Math.hypot(X(q) - px, Y(q) - py); if (d < dm) { dm = d; tot = q.slice(); } };
      const cong = S.goc.cong && S.lop.length === 1;
      S.lop.forEach(L => L.p.forEach((q, i) => { const r = L.p[(i + 1) % L.p.length]; if (!cong) { thu(q); if (Math.hypot(r[0] - q[0], r[1] - q[1]) > 0.25) thu([(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]); } }));
      S.diem.forEach(d => thu(d.p)); if (S.goc.tam && S.lop.length === 1) thu([0, 0]);
      if (cong) { const p = S.goc.p; let a = 0, b = 0; p.forEach(q => { if (q[0] > p[a][0]) a = p.indexOf(q); }); [p.reduce((m, q) => q[0] < m[0] ? q : m), p.reduce((m, q) => q[0] > m[0] ? q : m), p.reduce((m, q) => q[1] < m[1] ? q : m), p.reduce((m, q) => q[1] > m[1] ? q : m)].forEach(thu); }
      if (tot) return tot;
      dm = 10; S.lop.forEach(L => L.p.forEach((q, i) => { const r = L.p[(i + 1) % L.p.length], v = sub(r, q), l2 = dt(v, v); if (!l2) return; const t = Math.max(0, Math.min(1, dt(sub(P, q), v) / l2)), h = [q[0] + v[0] * t, q[1] + v[1] * t], d = Math.hypot(X(h) - px, Y(h) - py); if (d < dm) { dm = d; tot = h; } }));
      return tot || P;
    }
    function tinhGap(lop, A, B, dauCo) {      // tính 1 lần gấp trên các lớp 'lop' theo nếp AB (không đổi trạng thái)
      if (Math.hypot(B[0] - A[0], B[1] - A[1]) < 1e-3) return { loi: 'Hai điểm nếp gấp phải khác nhau.' };
      let sA = 0, sB = 0; lop.forEach(L => { const a = cat(L.p, A, B, 1), b = cat(L.p, A, B, -1); if (a) sA += Math.abs(dienTich(a)); if (b) sB += Math.abs(dienTich(b)); });
      if (sA < 1e-6 || sB < 1e-6) return { loi: 'Nếp gấp MN phải cắt qua tờ giấy (chia tờ giấy thành 2 phần).' };
      const dau = dauCo || (sA <= sB ? 1 : -1) * S.phia;      // phía lật mặc định: phần nhỏ hơn
      const giu = [], lat = [], R = phanXa(A, B), nep = [];
      lop.forEach(L => {
        const g = cat(L.p, A, B, -dau), l = cat(L.p, A, B, dau);
        if (g) giu.push({ p: g, M: L.M, mat: L.mat }); if (l) lat.push({ p: l, M: L.M, mat: L.mat });
        // nếp gấp trên lớp này → toạ độ tờ giấy gốc
        const s = []; for (let i = 0; i < L.p.length; i++) { const P = L.p[i], Q = L.p[(i + 1) % L.p.length], fp = cr(sub(B, A), sub(P, A)), fq = cr(sub(B, A), sub(Q, A)); if (fp * fq < 0) { const t = fp / (fp - fq); s.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); } else if (Math.abs(fp) < 1e-9) s.push(P); }
        if (s.length >= 2) { const u = sub(B, A); s.sort((a, b) => dt(a, u) - dt(b, u)); const Mi = nghich(L.M); nep.push({ a: ap(Mi, s[0]), b: ap(Mi, s[s.length - 1]), i: S.ls.length }); }
      });
      return { A: A.slice(), B: B.slice(), R, giu, lat, nep, dau };
    }
    const chup = () => ({ lop: S.lop.map(L => ({ p: L.p.map(q => q.slice()), M: L.M.slice(), mat: L.mat })), diem: S.diem.map(d => ({ t: d.t, p: d.p.slice() })), nep: S.nep.length });
    const traLai = h => { S.lop = h.lop.map(L => ({ p: L.p.map(q => q.slice()), M: L.M.slice(), mat: L.mat })); S.diem = h.diem.map(d => ({ t: d.t, p: d.p.slice() })); S.nep = S.nep.slice(0, h.nep); };
    function gap(A, B) {
      if (S.anim) return;
      const o = tinhGap(S.lop, A, B); if (o.loi) { toast(o.loi); return; }
      S.ls.push(chup()); o.nep.forEach(n => { n.i = S.ls.length; });
      const { giu, lat } = o, u0 = sub(B, A), Lu = Math.hypot(u0[0], u0[1]), u = [u0[0] / Lu, u0[1] / Lu];
      S.song = false; S.loiSong = '';
      // hoạt hình: lớp phía lật quay quanh nếp gấp
      S.anim = { t: 0, A, u, phan: lat, bo: new Set() };
      S.lop = giu.concat(lat); S.anim.bo = new Set(lat.map((_, i) => giu.length + i));
      const t0 = performance.now(), chay = n => { const t = Math.min(1, (n - t0) / 1100); S.anim.t = t; ve(); if (t < 1) requestAnimationFrame(chay); else xong(o); };
      requestAnimationFrame(chay);
    }
    function gapLai() {      // kéo M / N: mở lần gấp cuối rồi gấp lại ngay theo nếp MN mới (giữ nguyên phía lật)
      const h = S.ls[S.ls.length - 1]; if (!h || !S.song || S.chon.length < 2) { ve(); return; }
      traLai(h); const o = tinhGap(S.lop, S.chon[0], S.chon[1], S.dau);
      if (o.loi) { S.loiSong = o.loi; ve(); bao(`<b style="color:#b45309">⚠ ${o.loi}</b><br>Kéo M, N để đường MN cắt qua tờ giấy – hình sẽ gấp lại ngay.`); return; }
      S.loiSong = ''; o.nep.forEach(n => { n.i = S.ls.length; }); xong(o);
    }
    function xong(o) {
      const { R, giu, lat, nep } = o;
      const latX = lat.slice().reverse().map(L => ({ p: L.p.map(q => ap(R, q)).reverse(), M: nhanMT(R, L.M), mat: 1 - L.mat }));
      S.lop = giu.concat(latX); S.anim = null; S.nep = S.nep.concat(nep); S.chon = [o.A.slice(), o.B.slice()]; S.song = true; S.dau = o.dau;
      S.diem.forEach(d => { if (cr(sub(o.B, o.A), sub(d.p, o.A)) * o.dau > 1e-9) d.p = ap(R, d.p); });
      // trục đối xứng? (lần gấp đầu, 2 phần trùng khít)
      let doiXung = false;
      if (giu.length === 1 && latX.length === 1) { const a = giu[0].p, b = latX[0].p, sa = Math.abs(dienTich(a)), sb = Math.abs(dienTich(b));
        if (Math.abs(sa - sb) < 1e-3 * Math.max(sa, 1)) { const gan = (P, Q) => P.every(p => Q.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.02 || khoangCach(p, Q) < 0.02)); doiXung = gan(a, b) && gan(b, a); } }
      const sGoc = Math.abs(dienTich(S.goc.p)); let sHien = 0; const tong = [];
      // diện tích phần nhìn thấy (bao các lớp) – ước lượng bằng lưới
      sHien = dienTichPhu(S.lop.map(L => L.p));
      bao(`<b>Đã gấp ${S.ls.length} lần.</b> Số lớp giấy: <b>${S.lop.length}</b>. <span style="color:#d62828">Kéo M hoặc N để đổi nếp gấp.</span><br>Diện tích phần tờ giấy sau khi gấp ≈ <b>${vn(sHien / sGoc * 100, 1)}%</b> tờ giấy ban đầu.${doiXung ? '<br><b style="color:#2e7d32">✔ Hai phần trùng khít nhau → nếp gấp là TRỤC ĐỐI XỨNG của hình.</b>' : (S.ls.length === 1 ? '<br><span style="color:#b45309">Hai phần không trùng khít → nếp gấp không phải trục đối xứng.</span>' : '')}`);
      ve();
    }
    function khoangCach(p, Q) { let m = 1e9; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length], v = sub(b, a), l2 = dt(v, v) || 1, t = Math.max(0, Math.min(1, dt(sub(p, a), v) / l2)); m = Math.min(m, Math.hypot(p[0] - a[0] - v[0] * t, p[1] - a[1] - v[1] * t)); } return m; }
    function trong(p, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { if (((P[i][1] > p[1]) !== (P[j][1] > p[1])) && (p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c; } return c; }
    function dienTichPhu(ds) { const N = 90; let n = 0; const b = [-2.4, 2.4], h = (b[1] - b[0]) / N; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const p = [b[0] + (i + 0.5) * h, b[0] + (j + 0.5) * h]; if (ds.some(P => trong(p, P))) n++; } return n * h * h; }
    function datDuong(k) {
      const p = S.lop.flatMap(L => L.p); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; p.forEach(q => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      if (k === 'doc') S.chon = [[cx, y1 + 0.3], [cx, y0 - 0.3]];
      else if (k === 'ngang') S.chon = [[x0 - 0.3, cy], [x1 + 0.3, cy]];
      else { const L = S.lop.length === 1 ? S.lop[0].p : null; if (L && !S.goc.cong && L.length >= 4) S.chon = [L[0].slice(), L[2].slice()]; else if (L && L.length === 3) { const m = [(L[1][0] + L[2][0]) / 2, (L[1][1] + L[2][1]) / 2]; S.chon = [L[0].slice(), m]; } else S.chon = [[x0, y0], [x1, y1]]; }
      gap(S.chon[0], S.chon[1]);
    }
    th.addEventListener('click', e => { const b = e.target.closest('button[data-g]'); if (!b) return; const k = b.dataset.g;
      if (S.mo && k !== 'mohet') { S.mo = false; }
      if (k === 'doc' || k === 'ngang' || k === 'cheo') datDuong(k);
      else if (k === 'gap') { if (S.chon.length < 2) { toast('Chạm 2 điểm trên tờ giấy để làm nếp gấp trước nhé.'); return; } gap(S.chon[0], S.chon[1]); }
      else if (k === 'doi') { S.phia = -S.phia; if (S.song) { S.dau = -S.dau; gapLai(); } else ve(); }
      else if (k === 'bo') { S.chon = []; S.song = false; if (S.loiSong) { S.loiSong = ''; } ve(); }
      else if (k === 'mo1') { const h = S.ls.pop(); if (!h) { toast('Tờ giấy chưa gấp.'); return; } S.lop = h.lop; S.diem = h.diem; S.nep = S.nep.slice(0, h.nep); S.song = false; S.loiSong = ''; S.mo = false; ve(); bao(S.ls.length ? `Đã mở 1 nếp – còn ${S.ls.length} lần gấp.` : 'Tờ giấy đã mở phẳng.'); }
      else if (k === 'mohet') { S.mo = !S.mo; S.diem0 = GIAY.find(z => z[0] === S.giay)[2](); S.diem0 = S.diem0.ten ? S.diem0.p.map((q, i) => ({ t: S.diem0.ten[i], p: q })) : []; b.classList.toggle('on', S.mo); ve(); bao(S.mo ? `Tờ giấy mở phẳng: <b>${S.nep.length}</b> đoạn nếp gấp (nét đứt). Bấm lại để trở về hình đang gấp.` : ''); }
    });
    th.addEventListener('change', e => { const t = e.target; if (t.dataset.g === 'giay') { S.giay = t.value; moi(); } else if (t.dataset.g === 'ten') { S.tenOn = t.checked; ve(); } });
    function ganMN(px, py) { const { X, Y } = tl(); let i = -1, dm = 18; S.chon.forEach((q, j) => { const d = Math.hypot(X(q) - px, Y(q) - py); if (d < dm) { dm = d; i = j; } }); return i; }
    function hutKeo(px, py) {      // kéo tự do; chỉ hút nhẹ (≤ 8px) vào đỉnh, trung điểm cạnh của tờ giấy trước lần gấp này
      const { X, Y, k } = tl(), P = [(px - K.Wc / 2) / k, -(py - K.Hc / 2 - 10) / k], lop = S.song && S.ls.length ? S.ls[S.ls.length - 1].lop : S.lop;
      let tot = null, dm = 8; const thu = q => { const d = Math.hypot(X(q) - px, Y(q) - py); if (d < dm) { dm = d; tot = q.slice(); } };
      if (!(S.goc.cong && lop.length === 1)) lop.forEach(L => L.p.forEach((q, i) => { const r = L.p[(i + 1) % L.p.length]; thu(q); thu([(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]); }));
      if (S.goc.tam && lop.length === 1) thu([0, 0]);
      return tot || P;
    }
    let cho = 0; const veSau = () => { if (cho) return; cho = requestAnimationFrame(() => { cho = 0; S.song ? gapLai() : ve(); }); };
    cv.addEventListener('pointerdown', e => { if (S.anim || S.mo) return; const [px, py] = K.toaDo(e), i = ganMN(px, py);
      if (i >= 0) { S.keo = i; try { cv.setPointerCapture(e.pointerId); } catch (er) { } cv.style.cursor = 'grabbing'; e.preventDefault(); ve(); return; }
      const q = hut(px, py); if (S.chon.length >= 2) { S.chon = []; S.song = false; S.loiSong = ''; } S.chon.push(q); ve();
      if (S.chon.length === 2) bao('Đã chọn nếp gấp MN – bấm <b>✂ Gấp</b> (⇄ để đổi phía lật). Có thể <b>kéo M, N</b> để chỉnh nếp trước khi gấp.'); });
    cv.addEventListener('pointermove', e => { const [px, py] = K.toaDo(e);
      if (S.keo == null) { if (!S.anim && !S.mo) cv.style.cursor = ganMN(px, py) >= 0 ? 'grab' : 'crosshair'; return; }
      S.chon[S.keo] = hutKeo(px, py); veSau(); });
    const tha = () => { if (S.keo == null) return; S.keo = null; cv.style.cursor = 'grab'; if (cho) { cancelAnimationFrame(cho); cho = 0; } S.song ? gapLai() : ve(); };
    cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
    moi();
  }

  /* =====================================================================
     2. XÁC SUẤT: xúc xắc 3D, đồng xu, vòng quay
     ===================================================================== */
  const CHAM = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const MAT = [{ n: [0, 0, 1], v: 1 }, { n: [0, 0, -1], v: 6 }, { n: [1, 0, 0], v: 3 }, { n: [-1, 0, 0], v: 4 }, { n: [0, 1, 0], v: 2 }, { n: [0, -1, 0], v: 5 }];
  const rx = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)], ry = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)], rz = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]];
  const GOC_MAT = (() => { const o = {}; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) MAT.forEach(m => { const q = ry(rx(m.n, i * Math.PI / 2), j * Math.PI / 2); if (q[1] > 0.99 && !o[m.v]) o[m.v] = [i * Math.PI / 2, j * Math.PI / 2]; }); return o; })();
  /* Bản 180: xúc xắc 3D như thật – khối lập phương bo tròn cạnh, phối cảnh, ánh sáng + bóng đổ, chấm lõm, nhiều màu tươi */
  const MAU_XX = {
    do: { t: 'Đỏ tươi – chấm trắng', than: [229, 36, 45], cham: [255, 255, 255] },
    xanh: { t: 'Xanh dương – chấm trắng', than: [21, 120, 230], cham: [255, 255, 255] },
    la: { t: 'Xanh lá – chấm trắng', than: [32, 168, 74], cham: [255, 255, 255] },
    vang: { t: 'Vàng chanh – chấm đen', than: [255, 204, 0], cham: [28, 28, 28] },
    cam: { t: 'Cam – chấm trắng', than: [255, 120, 20], cham: [255, 255, 255] },
    tim: { t: 'Tím – chấm trắng', than: [138, 56, 214], cham: [255, 255, 255] },
    hong: { t: 'Hồng – chấm trắng', than: [240, 70, 150], cham: [255, 255, 255] },
    trang: { t: 'Trắng ngà cổ điển – chấm đen, mặt 1 và 4 chấm đỏ', than: [250, 247, 238], cham: [25, 25, 25], doMat: { 1: [214, 30, 40], 4: [214, 30, 40] } },
    den: { t: 'Đen bóng – chấm trắng', than: [38, 40, 46], cham: [255, 255, 255] }
  };
  const MAU_XX_2 = { do: 'xanh', xanh: 'do', la: 'vang', vang: 'la', cam: 'tim', tim: 'cam', hong: 'xanh', trang: 'trang', den: 'trang' };
  const rgb = (c, k, a) => `rgba(${c.map(v => Math.max(0, Math.min(255, Math.round(v * k)))).join(',')},${a == null ? 1 : a})`;
  const tron = (c, d, t) => c.map((v, i) => v + (d[i] - v) * t);
  const chuan = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const DEN = chuan([-0.45, 0.75, 0.55]);      // hướng ánh sáng (trên – trái – trước)
  const CAU = (() => { const r = []; for (let i = 0; i <= 4; i++) for (let j = 0; j < 8; j++) { const a = Math.PI * i / 4, b = 2 * Math.PI * j / 8; r.push([Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)]); } return r; })();
  function bao2(P) {      // bao lồi (monotone chain)
    const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
    p.forEach(q => { while (lo.length >= 2 && c(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); });
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (hi.length >= 2 && c(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  function veXX(x, cx, cy, r, g, o) {      // g = [ax, ay, az] góc quay (mặt TRÊN = kết quả khi ax, ay = GOC_MAT); o = { mau, nay }
    o = o || {}; const M = MAU_XX[o.mau] || MAU_XX.do, nay = o.nay || 0, rb = 0.2, DX = 7;      // rb: bán kính bo cạnh, DX: khoảng nhìn (phối cảnh)
    const bien = p => { let q = rx(p, g[0]); q = ry(q, g[1]); q = rz(q, g[2] || 0); q = rx(q, 0.55); q = ry(q, 0.5); return q; };
    const chieu = q => { const f = DX / (DX - q[2]); return [cx + q[0] * r * f, cy - nay - q[1] * r * f]; };
    // bóng đổ trên mặt bàn (nhỏ và nhạt dần khi xúc xắc nảy lên)
    const k0 = 1 / (1 + nay / (r * 1.6)), yb = cy + r * 1.28;
    x.save(); x.translate(cx + r * 0.18, yb); x.scale(1, 0.32); const gb = x.createRadialGradient(0, 0, 0, 0, 0, r * 1.55 * k0);
    gb.addColorStop(0, `rgba(0,0,0,${0.42 * k0})`); gb.addColorStop(0.55, `rgba(0,0,0,${0.18 * k0})`); gb.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gb; x.beginPath(); x.arc(0, 0, r * 1.55 * k0, 0, 7); x.fill(); x.restore();
    // thân: bao lồi của 8 góc bo tròn → viền cạnh bo
    const s0 = 1 - rb, pts = [];
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) CAU.forEach(u => pts.push(chieu(bien([a * s0 + u[0] * rb, b * s0 + u[1] * rb, c * s0 + u[2] * rb]))));
    const hull = bao2(pts); let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9; hull.forEach(q => { bx0 = Math.min(bx0, q[0]); by0 = Math.min(by0, q[1]); bx1 = Math.max(bx1, q[0]); by1 = Math.max(by1, q[1]); });
    x.beginPath(); hull.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath();
    const gt = x.createLinearGradient(bx0, by0, bx1, by1); gt.addColorStop(0, rgb(tron(M.than, [255, 255, 255], 0.18), 0.98)); gt.addColorStop(0.5, rgb(M.than, 0.78)); gt.addColorStop(1, rgb(M.than, 0.45));
    x.fillStyle = gt; x.fill(); x.lineJoin = 'round'; x.strokeStyle = rgb(M.than, 0.38); x.lineWidth = 1.1; x.stroke();
    // các mặt nhìn thấy (mặt phẳng + bo góc)
    const ds = MAT.map(m => { const n = bien(m.n), c = bien(m.n); return { m, n, nhin: n[2] * (DX - c[2]) - n[0] * c[0] - n[1] * c[1] }; }).filter(f => f.nhin > 0.05).sort((a, b) => a.n[2] - b.n[2]);
    ds.forEach(({ m, n }) => {
      const ax = Math.abs(m.n[0]) > 0.5 ? [0, 1, 0] : [1, 0, 0], ay = [m.n[1] * ax[2] - m.n[2] * ax[1], m.n[2] * ax[0] - m.n[0] * ax[2], m.n[0] * ax[1] - m.n[1] * ax[0]];
      const P = (u, v) => chieu(bien([m.n[0] + ax[0] * u + ay[0] * v, m.n[1] + ax[1] * u + ay[1] * v, m.n[2] + ax[2] * u + ay[2] * v]));
      const h = s0 - 0.02, rc = 0.12, vien = [];      // hình vuông bo góc trên mặt
      [[h, h, 0], [-h, h, 1], [-h, -h, 2], [h, -h, 3]].forEach(([u, v, k]) => { for (let i = 0; i <= 5; i++) { const t = Math.PI / 2 * (k + i / 5); vien.push(P(u - Math.sign(u) * rc + Math.cos(t) * rc, v - Math.sign(v) * rc + Math.sin(t) * rc)); } });
      const dl = Math.max(0, dt3(n, DEN)), sang = 0.66 + 0.48 * dl, ban = Math.pow(Math.max(0, dt3(chuan([DEN[0], DEN[1], DEN[2] + 1]), n)), 18);
      const p0 = P(-h, h), p1 = P(h, -h), gm = x.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
      gm.addColorStop(0, rgb(tron(M.than, [255, 255, 255], 0.1 + 0.25 * ban), Math.min(1.18, sang * 1.08))); gm.addColorStop(1, rgb(M.than, sang * 0.9));
      x.beginPath(); vien.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.fillStyle = gm; x.fill();
      x.strokeStyle = `rgba(255,255,255,${0.16 + 0.3 * dl})`; x.lineWidth = 1; x.stroke();
      // chấm lõm
      const lon = m.v === 1 ? 0.27 : 0.165, mauC = (M.doMat && M.doMat[m.v]) || M.cham;
      CHAM[m.v].forEach(([u, v]) => { const cu = u * 0.5, cv0 = v * 0.5, vc = [];
        for (let i = 0; i < 20; i++) { const t = 2 * Math.PI * i / 20; vc.push(P(cu + Math.cos(t) * lon, cv0 + Math.sin(t) * lon)); }
        const c = P(cu, cv0), rr = Math.max(1, Math.hypot(vc[0][0] - c[0], vc[0][1] - c[1]));
        x.beginPath(); vc.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath();
        const gc = x.createRadialGradient(c[0] + rr * 0.35, c[1] + rr * 0.35, rr * 0.1, c[0], c[1], rr * 1.15);
        gc.addColorStop(0, rgb(mauC, 0.97 * Math.min(1.05, sang + 0.25))); gc.addColorStop(0.7, rgb(mauC, 0.85 * Math.min(1, sang + 0.2))); gc.addColorStop(1, rgb(mauC, 0.55 * Math.min(1, sang + 0.2)));
        x.fillStyle = gc; x.fill(); x.strokeStyle = 'rgba(0,0,0,.28)'; x.lineWidth = 0.9; x.stroke(); });
      // vệt bóng sáng (bề mặt nhựa bóng)
      if (ban > 0.02 || dl > 0.6) { x.save(); x.beginPath(); vien.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.clip();
        const q = P(-h * 0.45, h * 0.5), rs = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * 0.42, gs = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], rs);
        gs.addColorStop(0, `rgba(255,255,255,${0.18 + 0.4 * Math.max(ban, (dl - 0.6) * 1.2)})`); gs.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gs; x.fillRect(q[0] - rs, q[1] - rs, rs * 2, rs * 2); x.restore(); }
    });
  }
  const dt3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  function veXu(x, cx, cy, r, goc, mat) {      // đồng xu lật quanh trục ngang: mat = 'N' (ngửa) / 'S' (sấp) ở góc 0
    const c = Math.cos(goc), ry2 = Math.max(0.04, Math.abs(c)) * r, mt = c >= 0 ? mat : (mat === 'N' ? 'S' : 'N');
    x.save(); x.fillStyle = '#9c7a14'; x.beginPath(); x.ellipse(cx, cy + 5, r, ry2, 0, 0, 7); x.fill();
    const g = x.createRadialGradient(cx - r * 0.3, cy - ry2 * 0.3, 2, cx, cy, r); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, mt === 'N' ? '#d4af37' : '#c9a227');
    x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, r, ry2, 0, 0, 7); x.fill(); x.strokeStyle = '#8a6a00'; x.lineWidth = 2; x.stroke();
    x.beginPath(); x.ellipse(cx, cy, r * 0.82, ry2 * 0.82, 0, 0, 7); x.strokeStyle = 'rgba(138,106,0,.6)'; x.lineWidth = 1.2; x.stroke();
    if (Math.abs(c) > 0.25) { x.translate(cx, cy); x.scale(1, Math.abs(c)); x.fillStyle = '#5b4300'; x.font = `bold ${Math.round(r * 0.62)}px "Times New Roman",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(mt, 0, 2); x.font = `${Math.round(r * 0.2)}px "Be Vietnam Pro",sans-serif`; x.fillText(mt === 'N' ? 'NGỬA' : 'SẤP', 0, r * 0.52); }
    x.restore();
  }
  const MAU_VQ = ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#29b6f6', '#5c6bc0', '#ab47bc', '#ec407a', '#26a69a', '#d4af37'];
  function veVQ(x, cx, cy, R, n, goc) {
    for (let i = 0; i < n; i++) { const a0 = goc - Math.PI / 2 + 2 * Math.PI * i / n, a1 = a0 + 2 * Math.PI / n; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, R, a0, a1); x.closePath(); x.fillStyle = MAU_VQ[i % MAU_VQ.length] + (n > 1 && i % MAU_VQ.length === n % MAU_VQ.length && i === n - 1 ? '' : ''); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = n > 60 ? 0.6 : 1.4; x.stroke();
      const am = (a0 + a1) / 2, fs = Math.max(6, Math.min(22, R * 2 * Math.PI / n * 0.55)); if (fs >= 6) { x.save(); x.translate(cx + Math.cos(am) * R * 0.8, cy + Math.sin(am) * R * 0.8); x.rotate(am + Math.PI / 2); x.fillStyle = '#1b1b1b'; x.font = `bold ${fs}px "Be Vietnam Pro",Arial,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), 0, 0); x.restore(); } }
    x.beginPath(); x.arc(cx, cy, R, 0, 7); x.strokeStyle = NAVY; x.lineWidth = 3; x.stroke(); x.beginPath(); x.arc(cx, cy, R * 0.09, 0, 7); x.fillStyle = NAVY; x.fill();
    x.fillStyle = '#c62828'; x.beginPath(); x.moveTo(cx, cy - R + 16); x.lineTo(cx - 11, cy - R - 12); x.lineTo(cx + 11, cy - R - 12); x.closePath(); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.stroke();
  }
  function xacSuat() {
    const K = khung('cs179xs', '🎲 Xác suất – thí nghiệm ngẫu nhiên', 920, 560, 480, 'xs', `
      <div class="c-tab">${[['1xx', '🎲 1 xúc xắc'], ['2xx', '🎲🎲 2 xúc xắc'], ['1dx', '🪙 1 đồng xu'], ['2dx', '🪙🪙 2 đồng xu'], ['vq', '🎡 Vòng quay']].map(([k, t]) => `<button data-x="${k}">${t}</button>`).join('')}</div>
      <label class="c-o c-mxx">Màu xúc xắc <select data-x="mau">${Object.entries(MAU_XX).map(([k, v]) => `<option value="${k}">${v.t}</option>`).join('')}</select></label>
      <div class="c-vq" hidden><label class="c-o">Số ô của vòng quay (1 – 100) <input type="number" data-x="n" min="1" max="100" value="8"></label></div>
      <label class="c-o">Số lần tung / quay <select data-x="lan"><option>1</option><option>5</option><option selected>10</option><option>20</option><option>50</option><option>100</option><option>500</option><option>1000</option><option>10000</option></select></label>
      <div class="o-nut"><button data-x="tung" class="chinh">🎲 Tung</button><button data-x="xoa">🗑 Xoá thống kê</button></div>
      <div class="o-kq c-kq"></div>`);
    if (!K) return; const { th, cv } = K, kq = th.querySelector('.c-kq');
    const S = { che: '1xx', n: 8, tk: {}, tong: 0, kq: null, g: [[0, 0, 0], [0, 0, 0]], xu: [0, 0], vq: 0, chay: null, mau: 'do', nay: [0, 0] };
    const KQ = () => S.che === '1xx' ? [1, 2, 3, 4, 5, 6].map(String) : S.che === '2xx' ? Array.from({ length: 11 }, (_, i) => String(i + 2)) : S.che === '1dx' ? ['S', 'N'] : S.che === '2dx' ? ['SS', 'SN', 'NS', 'NN'] : Array.from({ length: S.n }, (_, i) => String(i + 1));
    const LT = k => S.che === '1xx' ? 1 / 6 : S.che === '2xx' ? (6 - Math.abs(+k - 7)) / 36 : S.che === '1dx' ? 1 / 2 : S.che === '2dx' ? 1 / 4 : 1 / S.n;
    const LTT = k => S.che === '1xx' ? '1/6' : S.che === '2xx' ? `${6 - Math.abs(+k - 7)}/36` : S.che === '1dx' ? '1/2' : S.che === '2dx' ? '1/4' : '1/' + S.n;
    const r6 = () => 1 + Math.floor(Math.random() * 6), rx2 = () => Math.random() < 0.5 ? 'S' : 'N';
    const motLan = () => { if (S.che === '1xx') { const a = r6(); return { k: String(a), a: [a] }; } if (S.che === '2xx') { const a = r6(), b = r6(); return { k: String(a + b), a: [a, b] }; }
      if (S.che === '1dx') { const a = rx2(); return { k: a, a: [a] }; } if (S.che === '2dx') { const a = rx2(), b = rx2(); return { k: a + b, a: [a, b] }; } const a = 1 + Math.floor(Math.random() * S.n); return { k: String(a), a: [a] }; };
    const tenKQ = k => S.che === '2xx' ? 'Tổng ' + k : S.che === '1xx' ? 'Mặt ' + k + ' chấm' : S.che === '1dx' ? (k === 'S' ? 'Sấp (S)' : 'Ngửa (N)') : S.che === '2dx' ? k : 'Số ' + k;
    function ve(xc, op) {
      const x = K.ctx(xc, op), Wc = K.Wc, Hc = K.Hc, hT = Math.round(Hc * 0.56), r = Math.min(Wc, hT) * 0.17;
      if (/xx/.test(S.che) && !(op && op.trong)) {      // mặt bàn nỉ xanh cho xúc xắc
        const bx = Wc * 0.08, bw2 = Wc * 0.84, by = 30, bh = hT - 34, gn = x.createRadialGradient(Wc / 2, by + bh * 0.45, 10, Wc / 2, by + bh * 0.45, bw2 * 0.6);
        gn.addColorStop(0, '#1f8a5b'); gn.addColorStop(1, '#0d5a3a'); x.fillStyle = gn; x.beginPath(); x.roundRect ? x.roundRect(bx, by, bw2, bh, 18) : x.rect(bx, by, bw2, bh); x.fill();
        x.strokeStyle = '#d4af37'; x.lineWidth = 3; x.stroke(); }
      if (S.che === '1xx') veXX(x, Wc / 2, hT / 2 + 8, r, S.g[0], { mau: S.mau, nay: S.nay[0] });
      else if (S.che === '2xx') { veXX(x, Wc / 2 - r * 1.8, hT / 2 + 8, r * 0.9, S.g[0], { mau: S.mau, nay: S.nay[0] }); veXX(x, Wc / 2 + r * 1.8, hT / 2 + 8, r * 0.9, S.g[1], { mau: MAU_XX_2[S.mau] || 'xanh', nay: S.nay[1] }); }
      else if (S.che === '1dx') veXu(x, Wc / 2, hT / 2 + 4, r * 1.35, S.xu[0], S.kq ? S.kq.a[0] : 'N');
      else if (S.che === '2dx') { veXu(x, Wc / 2 - r * 1.7, hT / 2 + 4, r * 1.2, S.xu[0], S.kq ? S.kq.a[0] : 'N'); veXu(x, Wc / 2 + r * 1.7, hT / 2 + 4, r * 1.2, S.xu[1], S.kq ? S.kq.a[1] : 'N'); }
      else veVQ(x, Wc / 2, hT / 2 + 10, Math.min(Wc, hT) * 0.42, S.n, S.vq);
      if (S.kq && !S.chay) nhan(x, 'Kết quả: ' + (S.che === '2xx' ? `${S.kq.a[0]} + ${S.kq.a[1]} = ${S.kq.k}` : S.che === '2dx' ? S.kq.k : S.che === '1dx' ? (S.kq.k === 'S' ? 'Sấp' : 'Ngửa') : S.kq.k), Wc / 2, 16, { font: 'bold 17px "Be Vietnam Pro",sans-serif', mau: '#c62828' });
      // biểu đồ tần suất vs xác suất lí thuyết
      const ks = KQ(), y0 = Hc - 26, y1 = hT + 26, x0 = 34, x1 = Wc - 10, bw = (x1 - x0) / ks.length, mx = Math.max(0.0001, ...ks.map(k => Math.max(LT(k), S.tong ? (S.tk[k] || 0) / S.tong : 0))) * 1.15;
      x.strokeStyle = NAVY; x.lineWidth = 1; x.beginPath(); x.moveTo(x0, y1 - 6); x.lineTo(x0, y0); x.lineTo(x1, y0); x.stroke();
      x.font = '11px "Be Vietnam Pro",sans-serif'; x.fillStyle = '#455a64'; x.textAlign = 'right'; x.textBaseline = 'middle'; [0, 0.5, 1].forEach(t => { const v = mx * t, y = y0 - (y0 - y1) * t; x.fillText(Math.round(v * 100) + '%', x0 - 3, y); });
      ks.forEach((k, i) => { const f = S.tong ? (S.tk[k] || 0) / S.tong : 0, X = x0 + i * bw, h = (y0 - y1) * f / mx;
        x.fillStyle = 'rgba(34,209,253,.75)'; x.fillRect(X + bw * 0.15, y0 - h, bw * 0.7, h);
        const yl = y0 - (y0 - y1) * LT(k) / mx; x.strokeStyle = '#c62828'; x.lineWidth = 2; x.beginPath(); x.moveTo(X + bw * 0.08, yl); x.lineTo(X + bw * 0.92, yl); x.stroke();
        if (bw > 9 || i % Math.ceil(9 / bw) === 0) { x.fillStyle = NAVY; x.textAlign = 'center'; x.font = `${bw > 22 ? 12 : 9}px "Be Vietnam Pro",sans-serif`; x.fillText(k, X + bw / 2, y0 + 11); } });
      x.textAlign = 'left'; x.font = '11px "Be Vietnam Pro",sans-serif'; x.fillStyle = 'rgba(34,209,253,1)'; x.fillRect(x0 + 6, y1 - 20, 12, 8); x.fillStyle = NAVY; x.fillText('tần suất thực nghiệm', x0 + 22, y1 - 16);
      x.strokeStyle = '#c62828'; x.lineWidth = 2; x.beginPath(); x.moveTo(x0 + 160, y1 - 16); x.lineTo(x0 + 176, y1 - 16); x.stroke(); x.fillText('xác suất lí thuyết', x0 + 181, y1 - 16);
      x.textAlign = 'right'; x.fillText('Tổng số lần: ' + S.tong, x1, y1 - 16);
    }
    K.ve = ve;
    function bang() {
      const ks = KQ(); kq.innerHTML = `<div class="c-bang"><table><tr><th>Kết quả</th><th>Số lần</th><th>Tần suất</th><th>Xác suất lí thuyết</th></tr>${ks.map(k => { const f = S.tong ? (S.tk[k] || 0) / S.tong : 0; return `<tr><td>${esc(tenKQ(k))}</td><td>${S.tk[k] || 0}</td><td>${vn(f * 100, 1)}%</td><td>${LTT(k)} ≈ ${vn(LT(k) * 100, 1)}%</td></tr>`; }).join('')}</table></div>
        <div class="c-goi">Tung càng nhiều lần, tần suất (cột xanh) càng gần xác suất lí thuyết (vạch đỏ) – đó là <b>quy luật số lớn</b>.</div>`;
    }
    function tung() {
      if (S.chay) return; const n = +th.querySelector('[data-x=lan]').value || 1, ds = Array.from({ length: n }, motLan), cuoi = ds[n - 1];
      ds.forEach(d => { S.tk[d.k] = (S.tk[d.k] || 0) + 1; }); S.tong += n;
      const g0 = S.g.map(g => g.slice()), xu0 = S.xu.slice(), vq0 = S.vq, t0 = performance.now(), dur = S.che === 'vq' ? 2600 : 1100;
      let gD = [], xuD = [], vqD = 0;
      if (/xx/.test(S.che)) gD = cuoi.a.map((v, i) => { const f = GOC_MAT[v] || [0, 0], q = [f[0] + 2 * Math.PI * (2 + Math.floor(Math.random() * 2)), f[1] + 2 * Math.PI * (1 + Math.floor(Math.random() * 2)), 2 * Math.PI * (Math.random() < 0.5 ? 1 : 0)]; return { tu: g0[i], toi: q }; });
      if (/dx/.test(S.che)) xuD = cuoi.a.map((v, i) => ({ tu: xu0[i] % (2 * Math.PI), toi: 2 * Math.PI * (4 + i) }));
      if (S.che === 'vq') { const k = +cuoi.k - 1, cel = 2 * Math.PI / S.n, dich = -(k + 0.5) * cel + (Math.random() - 0.5) * cel * 0.7; vqD = vq0 + 2 * Math.PI * 5 + (((dich - vq0) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); }
      S.kq = cuoi;
      const cheLuc = S.che; const buoc = t => { if (S.che !== cheLuc) { S.chay = null; return; } const u = Math.min(1, (t - t0) / dur), e = ease(u);
        gD.forEach((d, i) => { S.g[i] = d.tu.map((a, j) => a + (d.toi[j] - a) * e); S.nay[i] = Math.abs(Math.sin(Math.PI * (2.6 + i * 0.4) * u)) * Math.pow(1 - u, 1.6) * Math.min(K.Hc * 0.16, 70); });
        xuD.forEach((d, i) => { S.xu[i] = d.tu + (d.toi - d.tu) * e; });
        if (S.che === 'vq') S.vq = vq0 + (vqD - vq0) * e;
        ve(); if (u < 1) S.chay = requestAnimationFrame(buoc); else { S.chay = null; S.nay = [0, 0]; gD.forEach((d, i) => { S.g[i] = (GOC_MAT[cuoi.a[i]] || [0, 0]).concat([0]); }); xuD.forEach((d, i) => { S.xu[i] = 0; }); ve(); bang(); } };
      S.chay = requestAnimationFrame(buoc);
    }
    function doiChe(k) { if (S.chay) { cancelAnimationFrame(S.chay); S.chay = null; } S.g = [[0, 0, 0], [0, 0, 0]]; S.xu = [0, 0]; S.che = k; S.tk = {}; S.tong = 0; S.kq = null; th.querySelectorAll('[data-x][data-x]').forEach(b => { if (b.tagName === 'BUTTON' && ['1xx', '2xx', '1dx', '2dx', 'vq'].includes(b.dataset.x)) b.classList.toggle('on', b.dataset.x === k); });
      th.querySelector('.c-vq').hidden = k !== 'vq'; th.querySelector('.c-mxx').hidden = !/xx/.test(k); th.querySelector('[data-x=tung]').textContent = k === 'vq' ? '🎡 Quay' : /dx/.test(k) ? '🪙 Tung' : '🎲 Tung'; ve(); bang(); }
    th.addEventListener('click', e => { const b = e.target.closest('button[data-x]'); if (!b) return; const k = b.dataset.x; if (k === 'tung') tung(); else if (k === 'xoa') { S.tk = {}; S.tong = 0; S.kq = null; ve(); bang(); } else doiChe(k); });
    th.addEventListener('change', e => { if (e.target.dataset.x === 'mau') { S.mau = e.target.value; ve(); return; } if (e.target.dataset.x === 'n') { S.n = Math.max(1, Math.min(100, Math.round(+e.target.value) || 1)); e.target.value = S.n; S.tk = {}; S.tong = 0; S.kq = null; ve(); bang(); } });
    cv.addEventListener('click', () => tung());
    doiChe('1xx');
  }

  /* =====================================================================
     3. ĐỒNG HỒ HỌC XEM GIỜ (cấp 1)
     ===================================================================== */
  const DOC_SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'];
  function dongHo() {
    const K = khung('cs179dh', '🕘 Đồng hồ – học xem giờ', 820, 470, 470, 'dh', `
      <div class="c-goi">Kéo <b style="color:#1565c0">kim phút (dài)</b> hoặc <b style="color:#c62828">kim giờ (ngắn)</b> – kim kia tự chạy theo như đồng hồ thật.</div>
      <div class="o-nut"><button data-h="-5">− 5 phút</button><button data-h="+5">+ 5 phút</button><button data-h="-60">− 1 giờ</button><button data-h="+60">+ 1 giờ</button></div>
      <div class="o-nut"><button data-h="ngau" class="chinh">🎯 Giờ ngẫu nhiên (đố em)</button><button data-h="an">👁 Ẩn / hiện đáp án</button></div>
      <label class="o-ck"><input type="checkbox" data-h="phut" checked> Hiện vạch số phút (5, 10, 15…)</label>
      <div class="o-kq c-kq"></div>`);
    if (!K) return; const { th, cv } = K, kq = th.querySelector('.c-kq');
    const S = { m: 8 * 60 + 15, an: false, phut: true, keo: null };
    const doc = () => { const h = Math.floor(S.m / 60) % 12 || 12, p = S.m % 60; return { h, p, so: `${h} giờ${p ? ' ' + p + ' phút' : ''}`, chu: `${DOC_SO[h]} giờ${p ? ' ' + (p < 10 ? 'linh ' : '') + p + ' phút' : ' đúng'}`, kem: p >= 35 ? `${(h % 12) + 1} giờ kém ${60 - p} phút` : p === 30 ? `${h} giờ rưỡi` : p === 15 ? `${h} giờ mười lăm` : '' }; };
    function ve(xc, op) {
      const x = K.ctx(xc, op), cx = K.Wc / 2, cy = K.Hc / 2, R = Math.min(K.Wc, K.Hc) * 0.44;
      x.fillStyle = '#fffdf5'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); x.lineWidth = R * 0.06; x.strokeStyle = VANG; x.stroke(); x.lineWidth = 2; x.strokeStyle = NAVY; x.beginPath(); x.arc(cx, cy, R * 0.97, 0, 7); x.stroke();
      for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30 - Math.PI / 2, l = i % 5 ? R * 0.05 : R * 0.1; x.strokeStyle = NAVY; x.lineWidth = i % 5 ? 1.2 : 3; x.beginPath(); x.moveTo(cx + Math.cos(a) * R * 0.92, cy + Math.sin(a) * R * 0.92); x.lineTo(cx + Math.cos(a) * (R * 0.92 - l), cy + Math.sin(a) * (R * 0.92 - l)); x.stroke(); }
      for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; x.fillStyle = NAVY; x.font = `bold ${Math.round(R * 0.16)}px "Times New Roman",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(i, cx + Math.cos(a) * R * 0.72, cy + Math.sin(a) * R * 0.72);
        if (S.phut) { x.fillStyle = '#1565c0'; x.font = `${Math.round(R * 0.075)}px "Be Vietnam Pro",sans-serif`; x.fillText(String((i * 5) % 60).padStart(2, '0'), cx + Math.cos(a) * R * 1.08, cy + Math.sin(a) * R * 1.08); } }
      const kim = (a, L, w, c) => { x.save(); x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round'; x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 4; x.shadowOffsetY = 2; x.beginPath(); x.moveTo(cx - Math.cos(a) * L * 0.14, cy - Math.sin(a) * L * 0.14); x.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); x.restore(); };
      kim((S.m % 720) / 720 * 2 * Math.PI - Math.PI / 2, R * 0.5, R * 0.055, '#c62828'); kim((S.m % 60) / 60 * 2 * Math.PI - Math.PI / 2, R * 0.8, R * 0.035, '#1565c0');
      x.fillStyle = NAVY; x.beginPath(); x.arc(cx, cy, R * 0.045, 0, 7); x.fill();
      const d = doc(); if (!S.an) nhan(x, d.so, cx, cy + R * 0.36, { font: `bold ${Math.round(R * 0.11)}px "Be Vietnam Pro",sans-serif`, mau: '#0b1f3a' });
      kq.innerHTML = S.an ? '<b>Đố em: đồng hồ chỉ mấy giờ?</b>' : `<b style="font-size:18px">${d.so}</b><br>Đọc là: <i>${d.chu}</i>${d.kem ? `<br>Hay: <i>${d.kem}</i>` : ''}<br><small>Buổi ${S.m % 1440 < 720 ? 'sáng (hoặc ' + ((d.h % 12) + 12) + ' giờ chiều tối)' : 'chiều'}.</small>`;
    }
    K.ve = ve;
    th.addEventListener('click', e => { const b = e.target.closest('button[data-h]'); if (!b) return; const k = b.dataset.h;
      if (k === 'ngau') { S.m = (1 + Math.floor(Math.random() * 12)) * 60 + 5 * Math.floor(Math.random() * 12); S.an = true; } else if (k === 'an') S.an = !S.an; else S.m = (S.m + (+k) + 1440) % 1440; ve(); });
    th.addEventListener('change', e => { if (e.target.dataset.h === 'phut') { S.phut = e.target.checked; ve(); } });
    cv.addEventListener('pointerdown', e => { const [px, py] = K.toaDo(e), cx = K.Wc / 2, cy = K.Hc / 2, R = Math.min(K.Wc, K.Hc) * 0.44, a = Math.atan2(py - cy, px - cx), d = Math.hypot(px - cx, py - cy) / R;
      const aP = (S.m % 60) / 60 * 2 * Math.PI - Math.PI / 2, aG = (S.m % 720) / 720 * 2 * Math.PI - Math.PI / 2, gan = (u, v) => Math.abs(Math.atan2(Math.sin(u - v), Math.cos(u - v)));
      S.keo = d < 0.6 && gan(a, aG) < gan(a, aP) ? 'g' : 'p'; cv.setPointerCapture(e.pointerId); S.an = false; keo(e); });
    const keo = e => { if (!S.keo) return; const [px, py] = K.toaDo(e), a = Math.atan2(py - K.Hc / 2, px - K.Wc / 2) + Math.PI / 2, f = ((a / (2 * Math.PI)) % 1 + 1) % 1;
      if (S.keo === 'p') { const p = Math.round(f * 60) % 60, cu = S.m % 60; let h = Math.floor(S.m / 60); if (cu > 45 && p < 15) h++; if (cu < 15 && p > 45) h--; S.m = ((h * 60 + p) % 1440 + 1440) % 1440; }
      else { const t = Math.round(f * 720 / 5) * 5; S.m = (Math.floor(S.m / 720) * 720 + t) % 1440; } ve(); };
    cv.addEventListener('pointermove', keo); cv.addEventListener('pointerup', () => { S.keo = null; });
    ve();
  }

  /* =====================================================================
     4. PHÂN SỐ TRỰC QUAN (cấp 1 – 2)
     ===================================================================== */
  const ucln = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  function phanSo() {
    const K = khung('cs179ps', '½ Phân số trực quan', 900, 560, 440, 'ps', `
      <div class="c-ps"><label>Phân số 1 <input data-p="a" type="number" value="2" min="0" max="60"> / <input data-p="b" type="number" value="3" min="1" max="60"></label>
      <label>Phân số 2 <input data-p="c" type="number" value="3" min="0" max="60"> / <input data-p="d" type="number" value="4" min="1" max="60"></label></div>
      <label class="c-o">Hình biểu diễn <select data-p="kieu"><option value="tron">Hình tròn (bánh)</option><option value="thanh">Thanh chữ nhật</option></select></label>
      <label class="o-ck"><input type="checkbox" data-p="qd" checked> Quy đồng mẫu số (chia nhỏ cùng số phần)</label>
      <div class="o-kq c-kq"></div>`);
    if (!K) return; const { th } = K, kq = th.querySelector('.c-kq');
    const g = k => Math.max(k === 'b' || k === 'd' ? 1 : 0, Math.min(60, Math.round(+th.querySelector(`[data-p=${k}]`).value) || 0));
    function ve(xc, op) {
      const x = K.ctx(xc, op), a = g('a'), b = g('b'), c = g('c'), d = g('d'), qd = th.querySelector('[data-p=qd]').checked, kieu = th.querySelector('[data-p=kieu]').value;
      const m = b * d / ucln(b, d), [A, B, C, Dd] = qd ? [a * m / b, m, c * m / d, m] : [a, b, c, d];
      const ve1 = (tu, mau, cx, cy, w, h, mau2, ten) => {
        const n = Math.ceil(tu / mau) || 1;
        for (let k = 0; k < n; k++) {
          if (kieu === 'tron') { const R = Math.min(w / n / 2.3, h / 2.6), X = cx - (n - 1) * R * 1.15 + k * R * 2.3, Y = cy;
            for (let i = 0; i < mau; i++) { const a0 = -Math.PI / 2 + 2 * Math.PI * i / mau, a1 = a0 + 2 * Math.PI / mau, to = k * mau + i < tu; x.beginPath(); x.moveTo(X, Y); x.arc(X, Y, R, a0, a1); x.closePath(); x.fillStyle = to ? mau2 : '#fff'; x.fill(); x.strokeStyle = NAVY; x.lineWidth = mau > 30 ? 0.6 : 1.3; x.stroke(); }
            x.beginPath(); x.arc(X, Y, R, 0, 7); x.lineWidth = 2; x.stroke(); }
          else { const bw = w * 0.9 / n, X0 = cx - w * 0.45 + k * bw, hh = Math.min(h * 0.4, 46), Y0 = cy - hh / 2;
            for (let i = 0; i < mau; i++) { const to = k * mau + i < tu; x.fillStyle = to ? mau2 : '#fff'; x.fillRect(X0 + bw * 0.96 * i / mau, Y0, bw * 0.96 / mau, hh); x.strokeStyle = NAVY; x.lineWidth = 1; x.strokeRect(X0 + bw * 0.96 * i / mau, Y0, bw * 0.96 / mau, hh); }
            x.lineWidth = 2; x.strokeRect(X0, Y0, bw * 0.96, hh); }
        }
        nhan(x, ten, cx - w * 0.5 + 4, cy - h * 0.42, { al: 'left', font: 'bold 17px "Times New Roman",serif' });
      };
      const Wc = K.Wc, Hc = K.Hc;
      ve1(A, B, Wc / 2, Hc * 0.27, Wc - 20, Hc * 0.46, 'rgba(34,209,253,.75)', `${a}/${b}${qd && B !== b ? ` = ${A}/${B}` : ''}`);
      ve1(C, Dd, Wc / 2, Hc * 0.74, Wc - 20, Hc * 0.46, 'rgba(255,213,79,.85)', `${c}/${d}${qd && Dd !== d ? ` = ${C}/${Dd}` : ''}`);
      const ss = a * d - c * b, dau = ss > 0 ? '>' : ss < 0 ? '<' : '=', rg = (p, q) => { const u = ucln(p, q); return `${p / u}/${q / u}`; };
      kq.innerHTML = `<b style="font-size:18px">${a}/${b} ${dau} ${c}/${d}</b><br>Quy đồng mẫu số chung <b>${m}</b>: ${a}/${b} = <b>${a * m / b}/${m}</b>; ${c}/${d} = <b>${c * m / d}/${m}</b> → so sánh tử: ${a * m / b} ${dau} ${c * m / d}.<br>
        Rút gọn: ${a}/${b} = ${rg(a, b)}; ${c}/${d} = ${rg(c, d)}.<br>Tổng: ${a}/${b} + ${c}/${d} = ${a * m / b + c * m / d}/${m}${ucln(a * m / b + c * m / d, m) > 1 ? ' = ' + rg(a * m / b + c * m / d, m) : ''} · Hiệu: ${a * m / b - c * m / d < 0 ? '−' : ''}${Math.abs(a * m / b - c * m / d)}/${m}${ucln(Math.abs(a * m / b - c * m / d), m) > 1 && a * m / b - c * m / d ? ' = ' + (a * m / b - c * m / d < 0 ? '−' : '') + rg(Math.abs(a * m / b - c * m / d), m) : ''}.`;
    }
    K.ve = ve; th.addEventListener('input', () => ve()); th.addEventListener('change', () => ve()); ve();
  }

  /* =====================================================================
     5. TRỤC SỐ: cộng trừ số nguyên, biểu diễn tập nghiệm (cấp 2 – 3)
     ===================================================================== */
  function docSo(t) { t = String(t).trim().replace(/−/g, '-').replace(',', '.'); const m = t.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2]; const v = +t; if (!isFinite(v)) throw Error('Số chưa đúng: ' + t); return v; }
  function trucSo() {
    const K = khung('cs179ts', '↔ Trục số', 900, 600, 300, 'ts', `
      <label class="c-o">Chế độ <select data-t="che"><option value="pt">Cộng / trừ trên trục số (vd: −3 + 5, 2 − 7)</option><option value="bpt">Tập nghiệm (vd: x > 2 ; −1 ≤ x < 3 ; x ≤ 0)</option><option value="diem">Biểu diễn các số (vd: −2; 1/2; 2,5)</option></select></label>
      <input data-t="vao" class="c-in" value="-3 + 5"><div class="o-nut"><button data-t="ve" class="chinh">▶ Vẽ</button></div>
      <div class="o-kq c-kq"></div>`);
    if (!K) return; const { th } = K, kq = th.querySelector('.c-kq'), inp = th.querySelector('[data-t=vao]'), che = th.querySelector('[data-t=che]');
    const MAU = { pt: '-3 + 5', bpt: '-1 <= x < 3', diem: '-2; 1/2; 2,5' };
    let D0 = null;
    function phanTich() {
      const t = inp.value.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/−/g, '-');
      if (che.value === 'pt') { const m = t.match(/^\s*(-?[\d.,/]+)\s*([+-])\s*\(?\s*(-?[\d.,/]+)\s*\)?\s*$/); if (!m) throw Error('Nhập dạng a + b hoặc a − b (vd: −3 + 5)'); const a = docSo(m[1]), b = docSo(m[3]) * (m[2] === '-' ? -1 : 1); return { k: 'pt', a, b, s: a + b, txt: `${m[1]} ${m[2]} ${m[3]}` }; }
      if (che.value === 'diem') return { k: 'diem', ds: t.split(/[;]/).map(z => z.trim()).filter(Boolean).map(z => ({ t: z, v: docSo(z) })) };
      let m = t.match(/^\s*(-?[\d.,/]+)\s*(<=|<)\s*x\s*(<=|<)\s*(-?[\d.,/]+)\s*$/); if (m) return { k: 'bpt', a: docSo(m[1]), ka: m[2] === '<=', b: docSo(m[4]), kb: m[3] === '<=' };
      m = t.match(/^\s*x\s*(<=|>=|<|>)\s*(-?[\d.,/]+)\s*$/); if (m) { const v = docSo(m[2]); return m[1][0] === '>' ? { k: 'bpt', a: v, ka: m[1] === '>=', b: Infinity } : { k: 'bpt', a: -Infinity, b: v, kb: m[1] === '<=' }; }
      throw Error('Nhập dạng x > 2 ; x ≤ −1 ; −1 ≤ x < 3');
    }
    function ve(xc, op) {
      const x = K.ctx(xc, op); if (!D0) return; const Wc = K.Wc, Hc = K.Hc, y = Hc * 0.6;
      const vs = D0.k === 'pt' ? [0, D0.a, D0.s] : D0.k === 'diem' ? D0.ds.map(d => d.v).concat([0]) : [D0.a, D0.b, 0].filter(isFinite);
      let lo = Math.floor(Math.min(...vs)) - 2, hi = Math.ceil(Math.max(...vs)) + 2; if (hi - lo < 10) { const c = (hi + lo) / 2; lo = Math.floor(c - 5); hi = Math.ceil(c + 5); }
      const st = hi - lo > 40 ? 5 : hi - lo > 20 ? 2 : 1, X = v => 30 + (v - lo) / (hi - lo) * (Wc - 60);
      x.strokeStyle = NAVY; x.lineWidth = 2; x.beginPath(); x.moveTo(14, y); x.lineTo(Wc - 12, y); x.stroke(); x.beginPath(); x.moveTo(Wc - 8, y); x.lineTo(Wc - 18, y - 5); x.lineTo(Wc - 18, y + 5); x.fillStyle = NAVY; x.fill();
      for (let v = Math.ceil(lo); v <= hi; v++) { if (v % st && v !== 0) continue; x.lineWidth = 1.4; x.beginPath(); x.moveTo(X(v), y - 6); x.lineTo(X(v), y + 6); x.stroke(); nhan(x, String(v).replace('-', '−'), X(v), y + 20, { font: `${v === 0 ? 'bold ' : ''}14px "Times New Roman",serif` }); }
      if (D0.k === 'pt') {
        const cung = (a, b, c, len) => { const xa = X(a), xb = X(b), r = Math.abs(xb - xa) / 2, cx = (xa + xb) / 2, hh = Math.min(70, r) * (len ? 1 : 0.7); x.strokeStyle = c; x.lineWidth = 2.5; x.beginPath(); x.moveTo(xa, y - 3); x.bezierCurveTo(xa, y - hh * 1.3, xb, y - hh * 1.3, xb, y - 3); x.stroke(); const dd = Math.sign(xb - xa) || 1; x.fillStyle = c; x.beginPath(); x.moveTo(xb, y - 3); x.lineTo(xb - dd * 8, y - 13); x.lineTo(xb + dd * 2, y - 14); x.fill(); };
        cung(0, D0.a, '#1565c0', 1); nhan(x, (D0.a >= 0 ? '+' : '') + vn(D0.a), (X(0) + X(D0.a)) / 2, y - Math.min(70, Math.abs(X(D0.a) - X(0)) / 2) - 10, { mau: '#1565c0', font: 'bold 15px "Be Vietnam Pro",sans-serif' });
        cung(D0.a, D0.s, '#c62828', 0); nhan(x, (D0.b >= 0 ? '+' : '') + vn(D0.b), (X(D0.a) + X(D0.s)) / 2, y + 44, { mau: '#c62828', font: 'bold 15px "Be Vietnam Pro",sans-serif' });
        x.fillStyle = '#2e7d32'; x.beginPath(); x.arc(X(D0.s), y, 6, 0, 7); x.fill(); nhan(x, '= ' + vn(D0.s), X(D0.s), y - 26, { mau: '#2e7d32', font: 'bold 17px "Be Vietnam Pro",sans-serif' });
        kq.innerHTML = `Bắt đầu từ 0, đi <b style="color:#1565c0">${D0.a >= 0 ? 'sang phải' : 'sang trái'} ${vn(Math.abs(D0.a))}</b> đơn vị đến ${vn(D0.a)}; rồi đi <b style="color:#c62828">${D0.b >= 0 ? 'sang phải' : 'sang trái'} ${vn(Math.abs(D0.b))}</b> đơn vị.<br>Kết quả: <b style="color:#2e7d32">${esc(D0.txt)} = ${vn(D0.s)}</b>`;
      } else if (D0.k === 'diem') {
        D0.ds.forEach((d, i) => { x.fillStyle = '#c62828'; x.beginPath(); x.arc(X(d.v), y, 5, 0, 7); x.fill(); nhan(x, d.t, X(d.v), y - 18 - (i % 2) * 18, { mau: '#c62828', font: 'bold 15px "Times New Roman",serif' }); });
        kq.innerHTML = 'Thứ tự tăng dần: <b>' + D0.ds.slice().sort((a, b) => a.v - b.v).map(d => esc(d.t)).join(' < ') + '</b>';
      } else {
        const xa = isFinite(D0.a) ? X(D0.a) : 14, xb = isFinite(D0.b) ? X(D0.b) : Wc - 12;
        x.strokeStyle = 'rgba(46,125,50,.85)'; x.lineWidth = 7; x.beginPath(); x.moveTo(xa, y); x.lineTo(xb, y); x.stroke();
        // phần bị loại: gạch chéo (theo SGK)
        x.strokeStyle = 'rgba(198,40,40,.55)'; x.lineWidth = 1.4; const gach = (u, v) => { for (let p = u; p < v; p += 8) { x.beginPath(); x.moveTo(p, y + 7); x.lineTo(p + 8, y - 7); x.stroke(); } }; if (isFinite(D0.a)) gach(14, xa); if (isFinite(D0.b)) gach(xb, Wc - 20);
        const ngoac = (px, kin, trai) => { x.strokeStyle = '#2e7d32'; x.lineWidth = 3; x.beginPath(); if (kin) { x.moveTo(px + (trai ? 7 : -7), y - 13); x.lineTo(px, y - 13); x.lineTo(px, y + 13); x.lineTo(px + (trai ? 7 : -7), y + 13); } else x.arc(px + (trai ? 10 : -10), y, 14, trai ? 2.4 : -0.75, trai ? 3.9 : 0.75); x.stroke(); };
        if (isFinite(D0.a)) ngoac(xa, D0.ka, true); if (isFinite(D0.b)) ngoac(xb, D0.kb, false);
        const kh = `${isFinite(D0.a) ? (D0.ka ? '[' : '(') + vn(D0.a) : '(−∞'}; ${isFinite(D0.b) ? vn(D0.b) + (D0.kb ? ']' : ')') : '+∞)'}`;
        kq.innerHTML = `Tập nghiệm: <b style="color:#2e7d32">S = ${kh}</b><br><small>Dấu <b>[ ]</b>: lấy cả đầu mút · dấu <b>( )</b>: không lấy đầu mút · phần gạch chéo là phần bị loại.</small>`;
      }
    }
    K.ve = ve;
    const chay = () => { try { D0 = phanTich(); ve(); } catch (e) { kq.innerHTML = `<span class="loi">${esc(e.message)}</span>`; } };
    th.addEventListener('click', e => { if (e.target.closest('[data-t=ve]')) chay(); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') chay(); });
    che.addEventListener('change', () => { inp.value = MAU[che.value]; chay(); });
    chay();
  }

  /* =====================================================================
     6. ĐƯỜNG TRÒN LƯỢNG GIÁC (cấp 3)
     ===================================================================== */
  const GT = { 0: ['0', '1', '0'], 30: ['1/2', '√3/2', '√3/3'], 45: ['√2/2', '√2/2', '1'], 60: ['√3/2', '1/2', '√3'], 90: ['1', '0', 'không xác định'] };
  function gtDep(d) {      // sin, cos, tan dạng đúng tại góc đặc biệt
    const a = ((d % 360) + 360) % 360, q = Math.floor(a / 90), r = a % 90;
    let base = GT[r] ? r : null; if (base === null) return null;
    let s, c, t; const [s0, c0, t0] = GT[base];
    const doi = (v, am) => am ? (v === '0' ? '0' : '−' + v) : v;
    if (q === 0) [s, c] = [s0, c0]; else if (q === 1) [s, c] = [c0, doi(s0, 1)]; else if (q === 2) [s, c] = [doi(s0, 1), doi(c0, 1)]; else [s, c] = [doi(c0, 1), s0];
    const sv = Math.sin(a * Math.PI / 180), cv = Math.cos(a * Math.PI / 180);
    if (Math.abs(cv) < 1e-9) t = 'không xác định'; else { const tv = sv / cv, M = { '0': 0, '√3/3': Math.sqrt(3) / 3, '1': 1, '√3': Math.sqrt(3) }; const k = Object.keys(M).find(z => Math.abs(Math.abs(tv) - M[z]) < 1e-9); t = k ? (tv < -1e-12 ? '−' + k : k) : vn(tv, 4); }
    return [s, c, t];
  }
  function radPi(d) { const g = ucln(Math.round(d), 180), tu = Math.round(d) / g, mau = 180 / g; if (!tu) return '0'; return `${tu === 1 ? '' : tu === -1 ? '−' : String(tu).replace('-', '−')}π${mau === 1 ? '' : '/' + mau}`; }
  function duongTronLG() {
    const K = khung('cs179lg', '◯ Đường tròn lượng giác', 920, 520, 520, 'lg', `
      <div class="c-goi">Kéo điểm <b style="color:#c62828">M</b> trên đường tròn (tự bắt các góc đặc biệt 30°, 45°, 60°…) hoặc nhập góc.</div>
      <label class="c-o">Góc α (độ) <input data-l="goc" type="number" value="60" step="1"></label>
      <div class="o-nut"><button data-l="-15">− 15°</button><button data-l="+15">+ 15°</button><button data-l="-90">− 90°</button><button data-l="+90">+ 90°</button></div>
      <label class="o-ck"><input type="checkbox" data-l="tan" checked> Trục tang, côtang</label><label class="o-ck"><input type="checkbox" data-l="dacbiet" checked> Các điểm góc đặc biệt</label>
      <div class="o-kq c-kq"></div>`);
    if (!K) return; const { th, cv } = K, kq = th.querySelector('.c-kq');
    const S = { d: 60, keo: false };
    function ve(xc, op) {
      const x = K.ctx(xc, op), cx = K.Wc / 2, cy = K.Hc / 2, R = Math.min(K.Wc, K.Hc) * 0.34, a = S.d * Math.PI / 180, M = [cx + R * Math.cos(a), cy - R * Math.sin(a)], tan = th.querySelector('[data-l=tan]').checked;
      x.strokeStyle = '#455a64'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(cx - R * 1.45, cy); x.lineTo(cx + R * 1.45, cy); x.moveTo(cx, cy + R * 1.45); x.lineTo(cx, cy - R * 1.45); x.stroke();
      nhan(x, 'cos', cx + R * 1.4, cy + 16, { font: 'italic 14px "Times New Roman",serif' }); nhan(x, 'sin', cx + 18, cy - R * 1.4, { font: 'italic 14px "Times New Roman",serif' });
      x.lineWidth = 2; x.strokeStyle = NAVY; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
      if (th.querySelector('[data-l=dacbiet]').checked) for (let g = 0; g < 360; g += 15) { if (g % 30 && g % 45) continue; const b = g * Math.PI / 180; x.fillStyle = '#90a4ae'; x.beginPath(); x.arc(cx + R * Math.cos(b), cy - R * Math.sin(b), 2.5, 0, 7); x.fill(); nhan(x, radPi(g), cx + R * 1.16 * Math.cos(b), cy - R * 1.16 * Math.sin(b), { font: '11px "Times New Roman",serif', mau: '#607d8b' }); }
      if (tan) { x.strokeStyle = '#8e24aa'; x.lineWidth = 1.2; x.setLineDash([4, 3]); x.beginPath(); x.moveTo(cx + R, cy - R * 1.45); x.lineTo(cx + R, cy + R * 1.45); x.moveTo(cx - R * 1.45, cy - R); x.lineTo(cx + R * 1.45, cy - R); x.stroke(); x.setLineDash([]);
        const tv = Math.tan(a), cg = 1 / Math.tan(a);
        if (Math.abs(Math.cos(a)) > 1e-6 && Math.abs(tv) < 1.45) { const T = [cx + R, cy - R * tv]; x.strokeStyle = 'rgba(142,36,170,.55)'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(T[0], T[1]); x.stroke(); x.fillStyle = '#8e24aa'; x.beginPath(); x.arc(T[0], T[1], 4, 0, 7); x.fill(); nhan(x, 'tan α', T[0] + 30, T[1], { mau: '#8e24aa', font: 'italic 14px "Times New Roman",serif' }); }
        if (Math.abs(Math.sin(a)) > 1e-6 && Math.abs(cg) < 1.45) { const C = [cx + R * cg, cy - R]; x.fillStyle = '#8e24aa'; x.beginPath(); x.arc(C[0], C[1], 4, 0, 7); x.fill(); nhan(x, 'cot α', C[0], C[1] - 14, { mau: '#8e24aa', font: 'italic 14px "Times New Roman",serif' }); } }
      // cung α
      x.strokeStyle = '#d4af37'; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, R * 0.22, 0, -a, a > 0); x.stroke(); nhan(x, 'α', cx + R * 0.32 * Math.cos(a / 2), cy - R * 0.32 * Math.sin(a / 2), { font: 'bold italic 16px "Times New Roman",serif', mau: '#8a6a00' });
      // hình chiếu
      x.setLineDash([5, 4]); x.lineWidth = 1.4; x.strokeStyle = '#1565c0'; x.beginPath(); x.moveTo(M[0], M[1]); x.lineTo(M[0], cy); x.stroke(); x.strokeStyle = '#2e7d32'; x.beginPath(); x.moveTo(M[0], M[1]); x.lineTo(cx, M[1]); x.stroke(); x.setLineDash([]);
      x.lineWidth = 5; x.strokeStyle = '#1565c0'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(M[0], cy); x.stroke(); x.strokeStyle = '#2e7d32'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, M[1]); x.stroke();
      x.lineWidth = 2; x.strokeStyle = '#c62828'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(M[0], M[1]); x.stroke(); x.fillStyle = '#c62828'; x.beginPath(); x.arc(M[0], M[1], 6, 0, 7); x.fill();
      nhan(x, 'M', M[0] + 14 * Math.cos(a), M[1] - 14 * Math.sin(a), { mau: '#c62828' }); nhan(x, 'O', cx - 12, cy + 14); nhan(x, 'A', cx + R + 12, cy + 14);
      const v = gtDep(S.d), s = Math.sin(a), c = Math.cos(a);
      nhan(x, 'cos α', M[0], cy + (s >= 0 ? 18 : -18), { mau: '#1565c0', font: 'italic 13px "Times New Roman",serif' }); nhan(x, 'sin α', cx + (c >= 0 ? -26 : 26), M[1], { mau: '#2e7d32', font: 'italic 13px "Times New Roman",serif' });
      const tq = (S.d % 360 + 360) % 360, gp = tq === 0 || tq === 90 || tq === 180 || tq === 270 ? 'trên trục' : 'góc phần tư thứ ' + ['I', 'II', 'III', 'IV'][Math.floor(tq / 90)];
      kq.innerHTML = `<b>α = ${vn(S.d, 2)}° = ${Number.isInteger(S.d) ? radPi(S.d) : vn(S.d * Math.PI / 180, 4)}</b> (rad) · M ở ${gp}<br>
        <span style="color:#2e7d32">sin α = <b>${v ? v[0] : vn(s, 4)}</b></span> · <span style="color:#1565c0">cos α = <b>${v ? v[1] : vn(c, 4)}</b></span><br>
        <span style="color:#8e24aa">tan α = <b>${v ? v[2] : Math.abs(c) < 1e-9 ? 'không xác định' : vn(s / c, 4)}</b> · cot α = <b>${Math.abs(s) < 1e-9 ? 'không xác định' : (v && v[2] !== 'không xác định' && v[2] !== '0' ? (({ '1': '1', '−1': '−1', '√3': '√3/3', '−√3': '−√3/3', '√3/3': '√3', '−√3/3': '−√3' })[v[2]] || vn(c / s, 4)) : Math.abs(c) < 1e-9 ? '0' : vn(c / s, 4))}</b></span><br><small>sin²α + cos²α = 1 · dấu: “Nhất cả, nhị sin, tam tan, tứ cos”.</small>`;
    }
    K.ve = ve;
    const datGoc = d => { S.d = Math.round(d * 100) / 100; th.querySelector('[data-l=goc]').value = S.d; ve(); };
    th.addEventListener('click', e => { const b = e.target.closest('button[data-l]'); if (b) datGoc(S.d + (+b.dataset.l)); });
    th.addEventListener('change', e => { const t = e.target; if (t.dataset.l === 'goc') datGoc(+t.value || 0); else ve(); });
    cv.addEventListener('pointerdown', e => { S.keo = true; cv.setPointerCapture(e.pointerId); keo(e); });
    const keo = e => { if (!S.keo) return; const [px, py] = K.toaDo(e); let d = Math.atan2(K.Hc / 2 - py, px - K.Wc / 2) * 180 / Math.PI; if (d < 0) d += 360; const g = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360].find(z => Math.abs(z - d) < 3.5); datGoc(g != null ? g % 360 : Math.round(d)); };
    cv.addEventListener('pointermove', keo); cv.addEventListener('pointerup', () => { S.keo = false; });
    datGoc(60);
  }

  W.CCCongCu179 = { gapGiay, xacSuat, dongHo, phanSo, trucSo, duongTronLG, _thu: { cat, phanXa, gtDep, radPi, GOC_MAT } };
})(window);
