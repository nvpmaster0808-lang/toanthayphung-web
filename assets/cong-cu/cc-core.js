/* =====================================================================
   CÔNG CỤ GIẢNG DẠY TOÁN – toanthayphung.vn/cong-cu/ (bản 159, 30/11/2026)
   Lõi: số hữu tỉ chính xác (BigInt), căn thức, định dạng số kiểu Việt Nam, bộ vẽ hình 3D trên canvas
   (vật thể tròn xoay, khối đa diện có nét khuất, thiết diện) theo chuẩn hình của thầy Phùng:
   nền xanh #22D1FD, nét navy, nét khuất đứt mảnh, chữ Times, nhãn có viền trắng không đè nét.
   ===================================================================== */
(function (W) {
  'use strict';
  /* ---------- Số hữu tỉ ---------- */
  const ab = x => (x < 0n ? -x : x);
  const gcd = (a, b) => { a = ab(a); b = ab(b); while (b) { [a, b] = [b, a % b]; } return a; };
  class Q {
    constructor(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error('chia 0'); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g; }
    static of(x) {
      if (x instanceof Q) return x;
      if (typeof x === 'bigint') return new Q(x);
      if (typeof x === 'string') { x = x.trim().replace(',', '.'); if (x.includes('/')) { const [a, b] = x.split('/'); return Q.of(a).div(Q.of(b)); } x = Number(x); }
      if (!isFinite(x)) throw new Error('số không hợp lệ');
      if (Number.isInteger(x)) return new Q(BigInt(x));
      const s = String(x), k = (s.split('.')[1] || '').length; return new Q(BigInt(Math.round(x * 10 ** k)), 10n ** BigInt(k));
    }
    add(o) { o = Q.of(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
    sub(o) { return this.add(Q.of(o).neg()); }
    neg() { return new Q(-this.n, this.d); }
    mul(o) { o = Q.of(o); return new Q(this.n * o.n, this.d * o.d); }
    div(o) { o = Q.of(o); return new Q(this.n * o.d, this.d * o.n); }
    pow(k) { let r = new Q(1n); for (let i = 0; i < k; i++) r = r.mul(this); return r; }
    v() { return Number(this.n) / Number(this.d); }
    sign() { return this.n < 0n ? -1 : this.n > 0n ? 1 : 0; }
    eq(o) { o = Q.of(o); return this.n === o.n && this.d === o.d; }
    isInt() { return this.d === 1n; }
    tex(df) { const s = this.n < 0n ? '-' : '', n = ab(this.n); return this.d === 1n ? s + n : `${s}\\${df ? 'dfrac' : 'frac'}{${n}}{${this.d}}`; }
  }
  const q = x => Q.of(x);
  /* hệ số trước 1 hạng tử: "+ \frac{1}{2}x^2", bỏ hệ số 1 */
  function term(c, x, first) {
    c = q(c); if (c.sign() === 0) return '';
    const neg = c.sign() < 0, a = neg ? c.neg() : c;
    const body = x ? ((a.eq(1) ? '' : a.tex()) + x) : a.tex();
    return (neg ? '-' : first ? '' : '+') + body;
  }
  const poly = list => { let s = '', f = true; for (const [c, x] of list) { const t = term(c, x, f); if (t) { s += t; f = false; } } return s || '0'; };
  /* ---------- Căn thức: √(bình phương q) = c·√m (m không chính phương) ---------- */
  function sqfree(N) { // N: BigInt ≥ 0 → [k, m] với N = k²·m
    let k = 1n, m = 1n, n = N;
    for (let p = 2n; p * p <= n; p++) { let e = 0n; while (n % p === 0n) { n /= p; e++; } if (e) { k *= p ** (e / 2n); if (e % 2n) m *= p; } if (p > 100000n) break; }
    return [k, m * n];
  }
  function surd(sq) { sq = q(sq); if (sq.sign() < 0) throw new Error('căn âm'); const [k, m] = sqfree(sq.n * sq.d); return { c: new Q(k, sq.d), m }; }
  /* chuỗi TeX của √sq · u (u: 'a', 'a^3', 'cm'…) */
  function rtex(sq, u = '') {
    const { c, m } = surd(sq); if (c.sign() === 0) return '0';
    const p = c.n, d = c.d, rad = m === 1n ? '' : `\\sqrt{${m}}`;
    let num = (p === 1n && (u || rad) ? '' : String(p)) + u + rad; if (!num) num = '1';
    return d === 1n ? num : `\\frac{${num}}{${d}}`;
  }
  const rval = sq => Math.sqrt(q(sq).v());
  /* đọc hệ số kiểu "√3", "2√3", "√6/2", "3/2", "1,5", "sqrt(2)" → bình phương (Q) */
  function docHeSo(s) {
    s = String(s || '').trim().replace(/sqrt\s*\(?\s*([0-9.,]+)\s*\)?/gi, '√$1').replace(/\s+/g, '').replace(',', '.');
    if (!s) return null;
    const m = s.match(/^([0-9.]*)(?:√([0-9.]+))?(?:\/([0-9.]+))?$/); if (!m || (!m[1] && !m[2])) return null;
    try { let c = m[1] ? q(m[1]) : q(1); let sq = c.mul(c); if (m[2]) sq = sq.mul(q(m[2])); if (m[3]) sq = sq.div(q(m[3]).pow(2)); return sq.sign() > 0 ? sq : null; } catch (e) { return null; }
  }
  /* ---------- Số kiểu Việt Nam ---------- */
  function soVN(x, dp = 2, tex) {
    if (!isFinite(x)) return '—';
    let s = (Math.round(x * 10 ** dp) / 10 ** dp).toFixed(dp);
    if (dp > 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    let [i, f] = s.split('.'); const neg = i.startsWith('-'); if (neg) i = i.slice(1);
    i = i.replace(/\B(?=(\d{3})+(?!\d))/g, tex ? '\\,' : '.');
    return (neg ? '-' : '') + i + (f ? (tex ? '{,}' : ',') + f : '');
  }
  const LAM_TRON = { 'hàng đơn vị': 0, 'hàng phần mười': 1, 'hàng phần trăm': 2 };
  const lamTron = (x, k) => Math.round(x * 10 ** LAM_TRON[k]) / 10 ** LAM_TRON[k];
  const GOC = { '1/3': 30, '1': 45, '3': 60 };
  function gocTex(tan2) { tan2 = q(tan2); const g = GOC[tan2.n + (tan2.d === 1n ? '' : '/' + tan2.d)]; const deg = Math.atan(rval(tan2)) * 180 / Math.PI; return { g, deg }; }

  /* =====================================================================
     BỘ VẼ 3D
     ===================================================================== */
  const MAU = { nen: 'rgba(34,209,253,', net: '#0b1f3a', khuat: '#0b1f3a', vang: '#b8860b', vangNen: 'rgba(212,175,55,', do: '#c0392b', chu: '#0b1f3a' };
  class View {
    constructor(cv) { this.cv = cv; this.ctx = cv.getContext('2d'); this.yaw = -0.62; this.pitch = 0.32; this.k = 1; this.c0 = [0, 0, 0]; this.zoom = 1; this.labels = []; }
    size() { const dpr = Math.min(2, W.devicePixelRatio || 1) * Math.min(2, (W.CC && W.CC.zoomRes) || 1), w = Math.max(10, this.cv.offsetWidth || this.cv.getBoundingClientRect().width), h = Math.max(10, this.cv.offsetHeight || this.cv.getBoundingClientRect().height);   // kích thước bố cục (không tính phóng to) – nét vẫn sắc khi phóng to
      if (this.cv.width !== Math.round(w * dpr) || this.cv.height !== Math.round(h * dpr)) { this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); }
      this.w = w; this.h = h; this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); this.ctx.clearRect(0, 0, w, h); this.labels = []; }
    fit(rad, c0, cx, cy) { this.c0 = c0 || [0, 0, 0]; this.k = Math.min(this.w, this.h) * 0.40 / rad * this.zoom; this.cx = cx != null ? cx : this.w / 2; this.cy = cy != null ? cy : this.h / 2; }
    rot(p) { const X = p[0] - this.c0[0], Y = p[1] - this.c0[1], Z = p[2] - this.c0[2], c = Math.cos(this.yaw), s = Math.sin(this.yaw);
      const x1 = X * c - Y * s, y1 = X * s + Y * c, cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
      return [x1, Z * cp + y1 * sp, y1 * cp - Z * sp]; }           // [ngang, dọc, độ sâu]
    P(p) { const r = this.rot(p); return [this.cx + r[0] * this.k, this.cy - r[1] * this.k, r[2]]; }
    vis(n) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw), y1 = n[0] * s + n[1] * c; return y1 * Math.cos(this.pitch) - n[2] * Math.sin(this.pitch) < 0; } // pháp tuyến hướng về người nhìn
    path(pts, close) { const x = this.ctx; x.beginPath(); pts.forEach((p, i) => { const s = this.P(p); i ? x.lineTo(s[0], s[1]) : x.moveTo(s[0], s[1]); }); if (close) x.closePath(); }
    line(pts, o = {}) { const x = this.ctx; x.save(); this.path(pts, o.close); x.strokeStyle = o.c || MAU.net; x.lineWidth = o.w || (o.dash ? 1 : 1.6); x.setLineDash(o.dash ? [5, 4] : []); x.lineCap = 'round'; x.lineJoin = 'round'; x.stroke(); x.restore(); }
    fill(pts, c) { const x = this.ctx; this.path(pts, true); x.fillStyle = c; x.fill(); }
    arrow(a, b, o = {}) { this.line([a, b], o); const A = this.P(a), B = this.P(b), t = Math.atan2(B[1] - A[1], B[0] - A[0]), x = this.ctx, L = 9;
      x.save(); x.fillStyle = o.c || MAU.net; x.beginPath(); x.moveTo(B[0], B[1]); x.lineTo(B[0] - L * Math.cos(t - 0.35), B[1] - L * Math.sin(t - 0.35)); x.lineTo(B[0] - L * Math.cos(t + 0.35), B[1] - L * Math.sin(t + 0.35)); x.closePath(); x.fill(); x.restore(); }
    /* nhãn: chữ Times có viền trắng, tự né nhãn khác */
    text(t, sx, sy, o = {}) {
      if (this.thumb && !o.diem) return;              // ảnh thu nhỏ ở danh mục: chỉ giữ tên điểm
      const x = this.ctx, f = o.f || ((o.it === false ? '' : 'italic ') + (o.s || 16) + 'px "Times New Roman",Times,serif'); x.save(); x.font = f;
      const w = x.measureText(t).width, h = (o.s || 16);
      let px = sx, py = sy; if (o.al === 'l') px += w / 2; else if (o.al === 'r') px -= w / 2;
      for (let k = 0; k < 8; k++) { const hit = this.labels.find(L => Math.abs(L[0] - px) < (L[2] + w) / 2 + 2 && Math.abs(L[1] - py) < (L[3] + h) / 2); if (!hit) break; py += (py >= hit[1] ? 1 : -1) * (h * 0.6); }
      this.labels.push([px, py, w, h]);
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 4; x.strokeStyle = 'rgba(255,255,255,.95)'; x.strokeText(t, px, py); x.fillStyle = o.c || MAU.chu; x.fillText(t, px, py); x.restore();
    }
    label(t, p, dx = 0, dy = 0, o) { const s = this.P(p); this.text(t, s[0] + dx, s[1] + dy, o); }
    /* nhãn đặt hướng ra ngoài tâm hình (không đè nét) */
    tag(t, p, c, o) { const s = this.P(p), C = this.P(c); let dx = s[0] - C[0], dy = s[1] - C[1], L = Math.hypot(dx, dy) || 1; this.text(t, s[0] + dx / L * 14, s[1] + dy / L * 14, o); }
    dot(p, c) { const s = this.P(p), x = this.ctx; x.beginPath(); x.arc(s[0], s[1], 2.6, 0, 7); x.fillStyle = c || MAU.net; x.fill(); }
    /* góc vuông tại v giữa hướng a và b (điểm 3D) */
    vuong(v, a, b, s) { const u = nv(sub(a, v)), w = nv(sub(b, v)); s = s || 0.09; const p1 = add(v, mul(u, s)), p3 = add(v, mul(w, s)), p2 = add(p1, mul(w, s)); this.line([p1, p2, p3], { w: 1.1 }); }
    /* cung góc tại v giữa a, b + nhãn */
    cung(v, a, b, t, r) { const u = nv(sub(a, v)); let w = sub(b, v); w = nv(sub(w, mul(u, dot(w, u)))); const ang = Math.acos(Math.max(-1, Math.min(1, dot(nv(sub(a, v)), nv(sub(b, v)))))); r = r || 0.22;
      const pts = []; for (let i = 0; i <= 20; i++) { const tt = ang * i / 20; pts.push(add(v, add(mul(u, r * Math.cos(tt)), mul(w, r * Math.sin(tt))))); }
      this.line(pts, { c: MAU.do, w: 1.8 }); if (t) { const m = add(v, add(mul(u, r * 1.75 * Math.cos(ang / 2)), mul(w, r * 1.75 * Math.sin(ang / 2)))); this.label(t, m, 0, 0, { c: MAU.do }); } }
  }
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nv = a => { const L = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / L, a[1] / L, a[2] / L]; };
  const lerp = (a, b, t) => add(a, mul(sub(b, a), t));

  /* ---------- Vật thể tròn xoay quanh trục đứng Z (trục Ox của bài toán) ----------
     o = { f: z→r, z0, z1, capTop, capBot, phi (độ quay 0..360), cut (z mặt cắt | null), rings, profileLabel, ... } */
  function veTronXoay(V, o) {
    const N = 44, M = 72, phi = Math.max(1, Math.min(360, o.phi == null ? 360 : o.phi)) * Math.PI / 180, th0 = 0.0001;
    const z0 = o.z0, z1 = o.z1, f = o.f, x = V.ctx;
    const P = (z, t) => { const r = f(z); return [r * Math.cos(t), r * Math.sin(t), z]; };
    const df = z => (f(Math.min(z1, z + 1e-4 * (z1 - z0))) - f(Math.max(z0, z - 1e-4 * (z1 - z0)))) / (Math.min(z1, z + 1e-4 * (z1 - z0)) - Math.max(z0, z - 1e-4 * (z1 - z0)));
    const nrm = (z, t) => nv([Math.cos(t), Math.sin(t), -df(z)]);
    // mặt (sơn trước): xa trước, gần sau
    const quads = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
      const za = z0 + (z1 - z0) * i / N, zb = z0 + (z1 - z0) * (i + 1) / N, ta = th0 + phi * j / M, tb = th0 + phi * (j + 1) / M;
      const pts = [P(za, ta), P(za, tb), P(zb, tb), P(zb, ta)], n = nrm((za + zb) / 2, (ta + tb) / 2);
      const d = pts.reduce((s, p) => s + V.rot(p)[2], 0) / 4; quads.push([d, pts, n]);
    }
    quads.sort((a, b) => b[0] - a[0]);
    const L = nv([-0.5, -0.8, 0.6]);
    if (!o.khongTo) for (const [, pts, n] of quads) { const vis = V.vis(n), lam = Math.max(0, dot(n, L)); const a = vis ? 0.30 + 0.35 * lam : 0.16; V.fill(pts, MAU.nen + a.toFixed(3) + ')'); }
    // nắp
    const cap = (z, up) => { const pts = []; for (let j = 0; j <= M; j++) pts.push(P(z, th0 + phi * j / M)); if (phi < 2 * Math.PI - 1e-3) pts.push([0, 0, z]); const vis = V.vis([0, 0, up ? 1 : -1]); if (!o.khongTo) V.fill(pts, MAU.nen + (vis ? 0.38 : 0.12) + ')'); return vis; };
    let topVis = false, botVis = false;
    if (o.capBot && f(z0) > 1e-9) botVis = cap(z0, false);
    if (o.capTop && f(z1) > 1e-9) topVis = cap(z1, true);
    // vòng tròn (đường vĩ tuyến): phần trước nét liền, phần sau nét đứt
    const ring = (z, forceVis) => { let cur = null, seg = [];
      const flush = () => { if (seg.length > 1) V.line(seg, cur ? { w: 1.3 } : { dash: 1, w: 0.9 }); seg = []; };
      for (let j = 0; j <= M * 2; j++) { const t = th0 + phi * j / (M * 2), v = forceVis || V.vis(nrm(z, t)), p = P(z, t); if (v !== cur && seg.length) { seg.push(p); flush(); } cur = v; seg.push(p); } flush(); };
    const nr = o.rings == null ? 4 : o.rings; for (let i = 1; i < nr; i++) { const z = z0 + (z1 - z0) * i / nr; x.save(); x.globalAlpha = 0.55; ring(z); x.restore(); }
    if (f(z0) > 1e-9) ring(z0, botVis); if (f(z1) > 1e-9) ring(z1, topVis || !o.capTop);
    // đường viền (bóng): nơi pháp tuyến đổi hướng
    const sil = [[], []];
    for (let i = 0; i <= N * 2; i++) { const z = z0 + (z1 - z0) * i / (N * 2); let prev = null, k = 0;
      for (let j = 0; j <= 240; j++) { const t = th0 + phi * j / 240, v = V.vis(nrm(z, t)); if (prev !== null && v !== prev && k < 2) { sil[k++].push(P(z, t)); } prev = v; } }
    const cuc0 = f(z0) < 1e-6, cuc1 = f(z1) < 1e-6;
    if ((cuc0 || cuc1) && phi >= 2 * Math.PI - 1e-3) {
      // vật có đỉnh / cực (cầu, elipxoit, bán cầu, chỏm, nón): gom điểm đường viền theo cả vĩ tuyến lẫn kinh tuyến, nối theo góc quanh tâm
      const pts = sil[0].concat(sil[1]);
      for (let j = 0; j < 180; j++) { const t = th0 + 2 * Math.PI * j / 180; let prev = null; for (let i = 0; i <= 120; i++) { const z = z0 + (z1 - z0) * i / 120, v = V.vis(nrm(z, t)); if (prev !== null && v !== prev) pts.push(P(z, t)); prev = v; } }
      const eps = (z1 - z0) * 1e-3, nhon = (z, d) => f(z + d * eps) / eps < 20;     // đỉnh nhọn (nón) mới thêm điểm đỉnh; cực tròn (cầu) thì không
      if (cuc1 && nhon(z1, -1)) pts.push([0, 0, z1]); if (cuc0 && nhon(z0, 1)) pts.push([0, 0, z0]);
      const sp = pts.map(p => V.P(p)), cx = sp.reduce((a, p) => a + p[0], 0) / sp.length, cy = sp.reduce((a, p) => a + p[1], 0) / sp.length;
      const ord = pts.map((p, i) => [Math.atan2(sp[i][1] - cy, sp[i][0] - cx), p, sp[i]]).filter(q => { const vv = V.P(q[1]); return true; }).sort((a, b) => a[0] - b[0]);
      // bỏ đoạn "nhảy" dài nhất nếu vật không khép kín (có mặt đáy) để không nối dây cung qua đáy
      let cat = -1; if (!(cuc0 && cuc1)) { let mx = 0; ord.forEach((q, i) => { const r = ord[(i + 1) % ord.length], d = Math.hypot(q[2][0] - r[2][0], q[2][1] - r[2][1]); if (d > mx) { mx = d; cat = i; } }); }
      const seq = []; for (let k = 1; k <= ord.length; k++) seq.push(ord[(cat + k + ord.length) % ord.length][1]); if (cuc0 && cuc1) seq.push(seq[0]);
      V.line(seq, { w: 1.7 });
    } else sil.forEach(s => { if (s.length > 2) V.line(s, { w: 1.7 }); });
    if (phi < 2 * Math.PI - 1e-3) { const e1 = [], e2 = []; for (let i = 0; i <= N; i++) { const z = z0 + (z1 - z0) * i / N; e1.push(P(z, th0)); e2.push(P(z, th0 + phi)); } V.line(e1, { w: 1.6 }); V.line(e2, { w: 1.6 }); }
    // đường sinh (trong mặt phẳng chứa trục Oy) – nét vàng đậm
    if (o.sinh) { const gy = []; for (let i = 0; i <= N; i++) { const z = z0 + (z1 - z0) * i / N; gy.push([f(z), 0, z]); } V.line(gy, { c: MAU.do, w: 2.6 }); }
    // mặt cắt
    if (o.cut != null) { const z = o.cut, r = f(z), pts = []; for (let j = 0; j <= 96; j++) { const t = 2 * Math.PI * j / 96; pts.push([r * Math.cos(t), r * Math.sin(t), z]); }
      V.fill(pts, MAU.vangNen + '0.55)'); V.line(pts, { c: MAU.vang, w: 2 });
      x.save(); V.path(pts, true); x.clip(); x.strokeStyle = 'rgba(150,110,10,.45)'; x.lineWidth = 1; const c = V.P([0, 0, z]); for (let d = -400; d < 400; d += 9) { x.beginPath(); x.moveTo(c[0] + d - 200, c[1] + 200); x.lineTo(c[0] + d + 200, c[1] - 200); x.stroke(); } x.restore();
      V.line([[0, 0, z], [r, 0, z]], { c: MAU.vang, w: 1.6 }); }
  }
  /* ---------- Khối đa diện lồi: đỉnh {tên:[x,y,z]}, mặt [[tên…]], nét phụ [[A,B,{…}]] ---------- */
  function veDaDien(V, o) {
    const P = o.pts;
    const cen = mul(o.faces.flat().reduce((s, n) => add(s, P[n]), [0, 0, 0]), 1 / o.faces.flat().length);
    const F = o.faces.map(f => { const a = P[f[0]], b = P[f[1]], c = P[f[2]]; let n = nv(crs(sub(b, a), sub(c, a))); const fc = mul(f.reduce((s, k) => add(s, P[k]), [0, 0, 0]), 1 / f.length); if (dot(n, sub(fc, cen)) < 0) n = mul(n, -1); return { f, n, vis: V.vis(n), fc }; });
    // tô mặt thấy
    if (!o.khongTo) F.forEach(x => { if (x.vis) V.fill(x.f.map(k => P[k]), MAU.nen + '0.16)'); });
    (o.to || []).forEach(t => V.fill(t.p.map(k => P[k]), t.c || MAU.vangNen + '0.35)'));
    // cạnh
    // mặt cong (o.muot = chỉ số các mặt nhỏ xấp xỉ mặt cong): cạnh giữa 2 mặt cong chỉ vẽ khi là đường viền (1 thấy, 1 khuất)
    const muot = new Set(o.muot || []), ed = {}; F.forEach((x, fi) => x.f.forEach((k, i) => { const a = k, b = x.f[(i + 1) % x.f.length], key = [a, b].sort().join('|'); (ed[key] = ed[key] || []).push([x.vis, muot.has(fi)]); }));
    Object.entries(ed).forEach(([key, v]) => { const [a, b] = key.split('|');
      if (v.length > 1 && v.every(t => t[1])) { if (v[0][0] !== v[1][0]) V.line([P[a], P[b]], { w: 1.7 }); return; }
      V.line([P[a], P[b]], v.some(t => t[0]) ? { w: 1.7 } : { dash: 1 }); });
    // nét phụ: thấy nếu nằm trên 1 mặt thấy
    const onFace = (p, x) => Math.abs(dot(sub(p, P[x.f[0]]), x.n)) < 1e-6;
    (o.net || []).forEach(([a, b, st]) => { st = st || {}; const pa = P[a], pb = P[b]; const thay = F.some(x => x.vis && onFace(pa, x) && onFace(pb, x)) || st.thay;
      V.line([pa, pb], Object.assign(thay ? { w: 1.5 } : { dash: 1 }, st.c ? { c: st.c, w: st.w || 2 } : {})); });
    (o.vuong || []).forEach(([v, a, b]) => V.vuong(P[v], P[a], P[b], o.sv));
    (o.cung || []).forEach(([v, a, b, t]) => V.cung(P[v], P[a], P[b], t, o.sc));
    Object.keys(P).forEach(k => { if ((o.an && o.an.includes(k)) || o.anHet || /^_/.test(k)) return; V.dot(P[k]); V.tag(k, P[k], cen, { s: 17, it: false, diem: 1, f: 'bold 17px "Times New Roman",Times,serif' }); });
    return cen;
  }
  W.CC = { Q, q, term, poly, surd, rtex, rval, docHeSo, soVN, LAM_TRON, lamTron, gocTex, View, veTronXoay, veDaDien, MAU, v3: { sub, add, mul, dot, crs, nv, lerp } };
})(window);
