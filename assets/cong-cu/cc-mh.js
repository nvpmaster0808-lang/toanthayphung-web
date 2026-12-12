/* =====================================================================
   APP CÔNG CỤ – BẢN 203: MÔ HÌNH HÌNH HỌC THƯỜNG GẶP (cấp 2 – lớp 10)
   Mỗi mô hình = các điểm điều khiển (q) + hàm dựng hình (dung) + hàm kéo (keo) giữ đúng tính chất.
   Mọi điểm có tên (đổi tên, kéo tên quanh điểm, tự né nét – dùng chung hệ tên điểm bản 200 của cc-hinh.js).
   Toạ độ: đơn vị trang (giống các hình khác), y hướng xuống. u = 1 px tính theo đơn vị trang.
   dung(q,u) trả về:
     l : [[p1,p2,kiểu]]   kiểu: '' liền · 'm' mảnh · 'd' đứt · 'v' vectơ · 'vk' vectơ kết quả (đỏ) · 'vd' vectơ đứt
     c : [{o,r,a0,a1,k}]   cung / đường tròn (a0→a1 theo chiều tăng góc trên màn hình)
     f : [{p:[…], mau, eo}] miền tô (eo: tô chẵn–lẻ cho hình vành khăn)
     vg: [[đỉnh,p1,p2]]    kí hiệu góc vuông
     tk: [[p1,p2,n]]       gạch bằng nhau (n gạch) ở giữa đoạn
     gc: [{o,p1,p2,n,r}]   cung đánh dấu góc (n cung)
     d : [{p,t,dot,fix,vec,xa}] điểm có tên (thứ tự cố định → đổi tên theo chỉ số)
     tr: [{loai,…}]        hình trang trí (người, thuyền, hải đăng, toà nhà, núi, sông, mặt đất)
     h : [{id,p}]          tay nắm để kéo
   ===================================================================== */
(function (W) {
  'use strict';
  const PI = Math.PI;
  const V = {
    a: (p, q) => [p[0] + q[0], p[1] + q[1]], s: (p, q) => [p[0] - q[0], p[1] - q[1]], m: (p, k) => [p[0] * k, p[1] * k],
    l: p => Math.hypot(p[0], p[1]), n: p => { const L = Math.hypot(p[0], p[1]) || 1; return [p[0] / L, p[1] / L]; },
    d: (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), mid: (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
    dot: (p, q) => p[0] * q[0] + p[1] * q[1], cr: (p, q) => p[0] * q[1] - p[1] * q[0],
    pol: (o, r, t) => [o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)], ang: (o, p) => Math.atan2(p[1] - o[1], p[0] - o[0]),
    rot: (p, t) => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)],
    lerp: (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  };
  const giao = (p1, p2, p3, p4) => { const r = V.s(p2, p1), s = V.s(p4, p3), den = V.cr(r, s); if (Math.abs(den) < 1e-12) return null; const t = V.cr(V.s(p3, p1), s) / den; return V.a(p1, V.m(r, t)); };
  const chan = (P, A, B) => { const ab = V.s(B, A), t = V.dot(V.s(P, A), ab) / (V.dot(ab, ab) || 1); return V.a(A, V.m(ab, t)); };
  const thamSo = (P, A, B) => { const ab = V.s(B, A); return V.dot(V.s(P, A), ab) / (V.dot(ab, ab) || 1); };
  const chuanGoc = t => { while (t <= -PI) t += 2 * PI; while (t > PI) t -= 2 * PI; return t; };
  const tamNgoai = (A, B, C) => giao(V.mid(A, B), V.a(V.mid(A, B), [-(B[1] - A[1]), B[0] - A[0]]), V.mid(A, C), V.a(V.mid(A, C), [-(C[1] - A[1]), C[0] - A[0]]));
  const trongTam = ds => ds.reduce((m, p) => [m[0] + p[0] / ds.length, m[1] + p[1] / ds.length], [0, 0]);
  const tron = (o, r, k) => ({ o, r, a0: 0, a1: 2 * PI, k: k || '' });
  const D = (p, t, o) => Object.assign({ p, t, dot: true }, o || {});
  const N = (p, t, o) => Object.assign({ p, t, dot: false }, o || {});
  const dich = (q, id, p) => { q[id] = p; };
  /* kéo điểm "move": dời mọi điểm của mô hình */
  function dichHet(q, dx, dy) { Object.keys(q).forEach(k => { const v = q[k]; if (Array.isArray(v) && v.length === 2 && typeof v[0] === 'number') q[k] = [v[0] + dx, v[1] + dy]; }); }
  const keoO = (q, p) => { const dx = p[0] - q.O[0], dy = p[1] - q.O[1]; dichHet(q, dx, dy); };
  /* khoảng cách tối thiểu */
  const it = (q) => (q.L || 0.1) * 0.12;

  /* ===================== 1. ĐƯỜNG TRÒN & TIẾP TUYẾN ===================== */
  const MH = {};
  MH.tt1 = { ten: 'Đường tròn + 1 tiếp tuyến', nhom: 'tt',
    tao: (c, L) => ({ L, O: [c[0] - 0.2 * L, c[1]], R: 0.75 * L, th: -PI / 2, t: 1.25 * L }),
    dung(q) { const A = V.pol(q.O, q.R, q.th), T = [-Math.sin(q.th), Math.cos(q.th)], M = V.a(A, V.m(T, q.t)), X = V.a(A, V.m(T, -Math.sign(q.t || 1) * Math.min(Math.abs(q.t) * 0.4, q.R * 0.7)));
      return { c: [tron(q.O, q.R)], l: [[X, M], [q.O, A]], vg: [[A, q.O, M]], d: [D(q.O, 'O'), D(A, 'A'), D(M, 'M')],
        h: [{ id: 'A', p: A }, { id: 'M', p: M }, { id: 'R', p: V.pol(q.O, q.R, q.th + PI) }, { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'A') q.th = V.ang(q.O, p); else if (id === 'R') q.R = Math.max(it(q), V.d(q.O, p));
      else if (id === 'M') { const A = V.pol(q.O, q.R, q.th), T = [-Math.sin(q.th), Math.cos(q.th)]; let t = V.dot(V.s(p, A), T); if (Math.abs(t) < it(q)) t = it(q) * (t < 0 ? -1 : 1); q.t = t; } } };

  MH.tt2 = { ten: '2 tiếp tuyến MA, MB cắt nhau', nhom: 'tt',
    tao: (c, L) => ({ L, O: [c[0] - 0.45 * L, c[1]], R: 0.62 * L, thA: -PI / 2 + 0.55, thB: PI / 2 - 0.55 }),
    dung(q) { const A = V.pol(q.O, q.R, q.thA), B = V.pol(q.O, q.R, q.thB), TA = [-Math.sin(q.thA), Math.cos(q.thA)], TB = [-Math.sin(q.thB), Math.cos(q.thB)];
      const M = giao(A, V.a(A, TA), B, V.a(B, TB)) || V.a(q.O, [q.R * 3, 0]), H = giao(q.O, M, A, B) || V.mid(A, B);
      return { c: [tron(q.O, q.R)], l: [[M, A], [M, B], [q.O, A], [q.O, B], [q.O, M, 'm'], [A, B, 'm']], vg: [[A, q.O, M], [B, q.O, M], [H, M, A]],
        d: [D(q.O, 'O'), D(A, 'A'), D(B, 'B'), D(M, 'M'), D(H, 'H')],
        h: [{ id: 'M', p: M }, { id: 'A', p: A }, { id: 'B', p: B }, { id: 'R', p: V.pol(q.O, q.R, V.ang(M, q.O)) }, { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p);
      if (id === 'R') { q.R = Math.max(it(q), V.d(q.O, p)); return; }
      if (id === 'M') { const d = Math.max(V.d(q.O, p), q.R * 1.08), ph = V.ang(q.O, p), a = Math.acos(q.R / d); q.thA = ph - a; q.thB = ph + a; return; }
      const t = V.ang(q.O, p), k = id === 'A' ? 'thA' : 'thB', o = id === 'A' ? q.thB : q.thA; let dl = chuanGoc(t - o); const sg = Math.sign(chuanGoc(q[k] - o)) || 1;
      if (Math.sign(dl) !== sg) dl = 0.3 * sg; dl = sg * Math.min(Math.max(Math.abs(dl), 0.3), PI - 0.18); q[k] = o + dl; } };

  /* đường kính AB, 2 tiếp tuyến Ax, By song song */
  function ttSS(side, nua) {
    return { nhom: 'tt',
      tao: (c, L) => ({ L, O: [c[0], c[1] + (side > 0 && !nua ? 0.3 * L : nua ? 0.3 * L : 0)], R: 0.7 * L, th: 0, tx: 0.95 * L, ty: 1.15 * L }),
      dung(q) { const u = [Math.cos(q.th), Math.sin(q.th)], n = [u[1], -u[0]], A = V.s(q.O, V.m(u, q.R)), B = V.a(q.O, V.m(u, q.R)), x = V.a(A, V.m(n, q.tx)), y = V.a(B, V.m(n, q.ty * side));
        const g = { l: [[A, B], [A, x], [B, y]], vg: [[A, B, x], [B, A, y]], d: [D(A, 'A'), D(B, 'B'), D(q.O, 'O'), N(x, 'x'), N(y, 'y')],
          h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'x', p: x }, { id: 'y', p: y }, { id: 'O', p: q.O }] };
        if (nua) { const t0 = Math.atan2(n[1], n[0]); g.c = [{ o: q.O, r: q.R, a0: t0 - PI / 2, a1: t0 + PI / 2 }]; } else g.c = [tron(q.O, q.R)];
        return g; },
      keo(q, id, p) { if (id === 'O') return keoO(q, p);
        if (id === 'A' || id === 'B') { const v = id === 'A' ? V.s(q.O, p) : V.s(p, q.O); q.R = Math.max(it(q), V.l(v)); q.th = Math.atan2(v[1], v[0]); return; }
        const u = [Math.cos(q.th), Math.sin(q.th)], n = [u[1], -u[0]], A = V.s(q.O, V.m(u, q.R)), B = V.a(q.O, V.m(u, q.R));
        if (id === 'x') q.tx = Math.max(it(q), V.dot(V.s(p, A), n)); else q.ty = Math.max(it(q), V.dot(V.s(p, B), n) * side); } };
  }
  MH.tt3 = Object.assign(ttSS(1, false), { ten: '2 tiếp tuyến song song cùng phía' });
  MH.tt3k = Object.assign(ttSS(-1, false), { ten: '2 tiếp tuyến song song khác phía' });
  MH.tt4 = Object.assign(ttSS(1, true), { ten: 'Nửa đường tròn + 2 tiếp tuyến Ax, By' });

  /* ===================== 2. TAM GIÁC – CÁC ĐƯỜNG ĐẶC BIỆT ===================== */
  const tgTao = (c, L) => ({ L, A: [c[0] - 0.35 * L, c[1] - 0.85 * L], B: [c[0] - L, c[1] + 0.7 * L], C: [c[0] + L, c[1] + 0.7 * L] });
  const tgH = q => [{ id: 'A', p: q.A }, { id: 'B', p: q.B }, { id: 'C', p: q.C }];
  const tgKeo = (q, id, p) => { q[id] = p; };
  const canh = q => [[q.A, q.B], [q.B, q.C], [q.C, q.A]];
  /* đường cao từ P xuống BC: chân, và đoạn kéo dài cạnh nếu chân nằm ngoài */
  function duongCao(P, X, Y, l, vg) { const F = chan(P, X, Y), t = thamSo(F, X, Y); l.push([P, F, 'm']); vg.push([F, P, t > 0.5 ? X : Y]); if (t < 0) l.push([X, F, 'd']); else if (t > 1) l.push([Y, F, 'd']); return F; }
  MH.tg_cao = { ten: 'Tam giác + 3 đường cao', nhom: 'tg', tao: tgTao, keo: tgKeo,
    dung(q) { const l = canh(q), vg = [], D1 = duongCao(q.A, q.B, q.C, l, vg), E = duongCao(q.B, q.C, q.A, l, vg), F = duongCao(q.C, q.A, q.B, l, vg), H = giao(q.A, D1, q.B, E) || q.A;
      [[q.A, D1], [q.B, E], [q.C, F]].forEach(([P, X]) => { const t = thamSo(H, P, X); if (t > 1.001) l.push([X, H, 'd']); else if (t < -0.001) l.push([P, H, 'd']); });
      return { l, vg, d: [D(q.A, 'A'), D(q.B, 'B'), D(q.C, 'C'), D(D1, 'D'), D(E, 'E'), D(F, 'F'), D(H, 'H')], h: tgH(q) }; } };
  MH.tg_tt = { ten: 'Tam giác + 3 trung tuyến', nhom: 'tg', tao: tgTao, keo: tgKeo,
    dung(q) { const M = V.mid(q.B, q.C), Nn = V.mid(q.C, q.A), P = V.mid(q.A, q.B), G = trongTam([q.A, q.B, q.C]);
      return { l: canh(q).concat([[q.A, M, 'm'], [q.B, Nn, 'm'], [q.C, P, 'm']]), tk: [[q.B, M, 1], [M, q.C, 1], [q.C, Nn, 2], [Nn, q.A, 2], [q.A, P, 3], [P, q.B, 3]],
        d: [D(q.A, 'A'), D(q.B, 'B'), D(q.C, 'C'), D(M, 'M'), D(Nn, 'N'), D(P, 'P'), D(G, 'G')], h: tgH(q) }; } };
  MH.tg_trt = { ten: 'Tam giác + 3 đường trung trực', nhom: 'tg', tao: tgTao, keo: tgKeo,
    dung(q) { const O = tamNgoai(q.A, q.B, q.C) || trongTam([q.A, q.B, q.C]), R = V.d(O, q.A), l = canh(q), vg = [], tk = [], d = [D(q.A, 'A'), D(q.B, 'B'), D(q.C, 'C')];
      [[q.B, q.C, 'M', 1], [q.C, q.A, 'N', 2], [q.A, q.B, 'P', 3]].forEach(([X, Y, t, n]) => { const M = V.mid(X, Y), dir = V.n(V.s(O, M)), dai = Math.max(V.d(M, O), 0.0001), k = dai < 1e-6 ? V.n([-(Y[1] - X[1]), Y[0] - X[0]]) : dir;
        const e1 = V.a(M, V.m(k, dai + 0.18 * (q.L || 0.1))), e0 = V.a(M, V.m(k, -0.18 * (q.L || 0.1))); l.push([e0, e1, 'm']); vg.push([M, Y, e1]); tk.push([X, M, n], [M, Y, n]); d.push(D(M, t)); });
      d.push(D(O, 'O')); return { l, vg, tk, c: [tron(O, R, 'd')], d, h: tgH(q) }; } };
  MH.tg_pg = { ten: 'Tam giác + 3 đường phân giác', nhom: 'tg', tao: tgTao, keo: tgKeo,
    dung(q) { const a = V.d(q.B, q.C), b = V.d(q.C, q.A), c = V.d(q.A, q.B), s = a + b + c, I = [(a * q.A[0] + b * q.B[0] + c * q.C[0]) / s, (a * q.A[1] + b * q.B[1] + c * q.C[1]) / s];
      const Dd = V.lerp(q.B, q.C, c / (b + c)), E = V.lerp(q.C, q.A, a / (a + c)), F = V.lerp(q.A, q.B, b / (a + b)), r = V.d(I, chan(I, q.B, q.C));
      return { l: canh(q).concat([[q.A, Dd, 'm'], [q.B, E, 'm'], [q.C, F, 'm']]), c: [tron(I, r, 'd')],
        gc: [{ o: q.A, p1: q.B, p2: Dd, n: 1 }, { o: q.A, p1: Dd, p2: q.C, n: 1 }, { o: q.B, p1: q.C, p2: E, n: 2 }, { o: q.B, p1: E, p2: q.A, n: 2 }, { o: q.C, p1: q.A, p2: F, n: 3 }, { o: q.C, p1: F, p2: q.B, n: 3 }],
        d: [D(q.A, 'A'), D(q.B, 'B'), D(q.C, 'C'), D(Dd, 'D'), D(E, 'E'), D(F, 'F'), D(I, 'I')], h: tgH(q) }; } };

  /* ===================== 3. TỨ GIÁC CÓ 2 ĐƯỜNG CHÉO ===================== */
  const tgDung = (P, them) => { const [A, B, C, Dd] = P, O = giao(A, C, B, Dd), g = { l: [[A, B], [B, C], [C, Dd], [Dd, A], [A, C, 'm'], [B, Dd, 'm']], d: [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(O || V.mid(A, C), 'O')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'C', p: C }, { id: 'D', p: Dd }] }; if (them) them(g, O); return g; };
  MH.q4_thuong = { ten: 'Tứ giác + 2 đường chéo', nhom: 'q4',
    tao: (c, L) => ({ L, A: [c[0] - 0.75 * L, c[1] - 0.6 * L], B: [c[0] + 0.9 * L, c[1] - 0.8 * L], C: [c[0] + L, c[1] + 0.7 * L], D: [c[0] - L, c[1] + 0.55 * L] }),
    dung: q => tgDung([q.A, q.B, q.C, q.D]), keo: (q, id, p) => { q[id] = p; } };
  MH.q4_vuong = { ten: 'Hình vuông + 2 đường chéo', nhom: 'q4',
    tao: (c, L) => ({ L, O: c.slice(), v: [-0.75 * L, -0.75 * L] }),
    dung(q) { const r = V.rot(q.v, PI / 2), P = [V.a(q.O, q.v), V.a(q.O, r), V.s(q.O, q.v), V.s(q.O, r)];
      return tgDung(P, (g, O) => { g.vg = [[q.O, P[0], P[1]], [P[3], P[2], P[0]]]; g.tk = [[P[0], P[1], 1], [P[1], P[2], 1], [P[2], P[3], 1], [P[3], P[0], 1]]; g.h.push({ id: 'O', p: q.O }); }); },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); const w = V.s(p, q.O), k = { A: 0, B: 1, C: 2, D: 3 }[id]; let v = V.rot(w, -k * PI / 2); if (V.l(v) < it(q)) v = V.m(V.n(v), it(q)); q.v = v; } };
  MH.q4_hcn = { ten: 'Hình chữ nhật + 2 đường chéo', nhom: 'q4',
    tao: (c, L) => ({ L, O: c.slice(), v: [-L, -0.6 * L], phi: 2.06 }),
    dung(q) { const r = V.rot(q.v, q.phi), P = [V.a(q.O, q.v), V.a(q.O, r), V.s(q.O, q.v), V.s(q.O, r)];
      return tgDung(P, g => { g.vg = [[P[3], P[2], P[0]]]; g.h.push({ id: 'O', p: q.O }); }); },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); const w = V.s(p, q.O); if (V.l(w) < it(q)) return;
      if (id === 'A') q.v = w; else if (id === 'C') q.v = V.m(w, -1);
      else { const z = id === 'B' ? w : V.m(w, -1); q.phi = Math.min(PI - 0.15, Math.max(0.15, chuanGoc(Math.atan2(z[1], z[0]) - Math.atan2(q.v[1], q.v[0])))); if (q.phi < 0) q.phi += 2 * PI; q.v = V.m(V.n(q.v), V.l(w)); } } };
  MH.q4_thoi = { ten: 'Hình thoi + 2 đường chéo', nhom: 'q4',
    tao: (c, L) => ({ L, O: c.slice(), v: [0, -0.9 * L], k: 0.62 }),
    dung(q) { const r = V.m(V.rot(q.v, PI / 2), q.k), P = [V.a(q.O, q.v), V.a(q.O, r), V.s(q.O, q.v), V.s(q.O, r)];
      return tgDung(P, g => { g.vg = [[q.O, P[0], P[1]]]; g.tk = [[P[0], P[1], 1], [P[1], P[2], 1], [P[2], P[3], 1], [P[3], P[0], 1]]; g.h.push({ id: 'O', p: q.O }); }); },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); const w = V.s(p, q.O); if (V.l(w) < it(q)) return;
      if (id === 'A') q.v = w; else if (id === 'C') q.v = V.m(w, -1);
      else { const z = id === 'B' ? w : V.m(w, -1), L0 = V.l(q.v); q.k = Math.max(0.12, Math.min(8, V.l(z) / L0)); q.v = V.m(V.n(V.rot(z, -PI / 2)), L0); } } };
  MH.q4_hbh = { ten: 'Hình bình hành + 2 đường chéo', nhom: 'q4',
    tao: (c, L) => ({ L, O: c.slice(), v: [-0.55 * L, -0.6 * L], w: [L, -0.6 * L] }),
    dung(q) { const P = [V.a(q.O, q.v), V.a(q.O, q.w), V.s(q.O, q.v), V.s(q.O, q.w)];
      return tgDung(P, g => { g.tk = [[P[0], q.O, 1], [q.O, P[2], 1], [P[1], q.O, 2], [q.O, P[3], 2]]; g.h.push({ id: 'O', p: q.O }); }); },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); const w = V.s(p, q.O); if (V.l(w) < it(q)) return;
      if (id === 'A') q.v = w; else if (id === 'C') q.v = V.m(w, -1); else if (id === 'B') q.w = w; else q.w = V.m(w, -1); } };

  /* ===================== 4. LỤC GIÁC · QUẠT · VÀNH KHĂN · VIÊN PHÂN ===================== */
  const TEN6 = 'ABCDEF';
  const lgDeu = (cheo) => ({ nhom: 'lg', tao: (c, L) => ({ L, O: c.slice(), v: [-L * 0.5, -L * 0.866] }),
    dung(q) { const P = [0, 1, 2, 3, 4, 5].map(i => V.a(q.O, V.rot(q.v, i * PI / 3))), l = P.map((p, i) => [p, P[(i + 1) % 6]]);
      if (cheo) for (let i = 0; i < 6; i++) for (let j = i + 2; j < 6; j++) { if (i === 0 && j === 5) continue; l.push([P[i], P[j], j - i === 3 ? 'm' : 'd']); }
      return { l, d: P.map((p, i) => D(p, TEN6[i])).concat([D(q.O, 'O')]), h: P.map((p, i) => ({ id: 'P' + i, p })).concat([{ id: 'O', p: q.O }]) }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); const i = +id.slice(1); const v = V.rot(V.s(p, q.O), -i * PI / 3); if (V.l(v) > it(q)) q.v = v; } });
  MH.lg_deu = Object.assign(lgDeu(false), { ten: 'Lục giác đều (tâm O)' });
  MH.lg_cheo = Object.assign(lgDeu(true), { ten: 'Lục giác đều + các đường chéo' });
  MH.lg_thuong = { ten: 'Lục giác thường', nhom: 'lg',
    tao: (c, L) => { const q = { L }; [[-0.5, -0.85], [0.6, -0.95], [1.05, -0.05], [0.55, 0.85], [-0.6, 0.95], [-1.05, 0.1]].forEach((t, i) => { q['P' + i] = [c[0] + t[0] * L, c[1] + t[1] * L]; }); return q; },
    dung(q) { const P = [0, 1, 2, 3, 4, 5].map(i => q['P' + i]); return { l: P.map((p, i) => [p, P[(i + 1) % 6]]), d: P.map((p, i) => D(p, TEN6[i])), h: P.map((p, i) => ({ id: 'P' + i, p })) }; },
    keo(q, id, p) { q[id] = p; } };
  const cung = (o, r, a0, a1, n) => { const out = [], k = Math.max(8, Math.ceil(Math.abs(a1 - a0) / (PI / 36))); for (let i = 0; i <= k; i++) out.push(V.pol(o, r, a0 + (a1 - a0) * i / k)); return out; };
  const nhip = (a0, a1) => { let d = a1 - a0; while (d <= 0) d += 2 * PI; while (d > 2 * PI) d -= 2 * PI; return d; };
  MH.quat = { ten: 'Hình quạt (kéo cung, bán kính)', nhom: 'lg',
    tao: (c, L) => ({ L, O: [c[0], c[1] + 0.45 * L], R: 1.05 * L, t1: -PI + 0.5, t2: -0.5 }),
    dung(q) { const dl = Math.min(2 * PI - 0.12, Math.max(0.12, nhip(q.t1, q.t2))), A = V.pol(q.O, q.R, q.t1), B = V.pol(q.O, q.R, q.t1 + dl);
      return { f: [{ p: [q.O].concat(cung(q.O, q.R, q.t1, q.t1 + dl)) }], c: [{ o: q.O, r: q.R, a0: q.t1, a1: q.t1 + dl }], l: [[q.O, A], [q.O, B]], gc: [{ o: q.O, p1: A, p2: B, n: 1, cw: 1 }],
        d: [D(q.O, 'O'), D(A, 'A'), D(B, 'B')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); const r = Math.max(it(q), V.d(q.O, p)), t = V.ang(q.O, p); q.R = r; if (id === 'A') { const t2 = q.t1 + nhip(q.t1, q.t2); q.t1 = t; q.t2 = t2; } else q.t2 = t; } };
  MH.vanhkhan = { ten: 'Hình vành khăn (kéo 2 đường tròn)', nhom: 'lg',
    tao: (c, L) => ({ L, O: c.slice(), R1: 1.0 * L, R2: 0.55 * L }),
    dung(q) { const R = Math.max(q.R1, q.R2), r = Math.min(q.R1, q.R2), H1 = V.pol(q.O, q.R1, -PI / 4), H2 = V.pol(q.O, q.R2, -3 * PI / 4);
      return { f: [{ p: cung(q.O, R, 0, 2 * PI).concat(cung(q.O, r, 2 * PI, 0)), eo: 1 }], c: [tron(q.O, q.R1), tron(q.O, q.R2)], l: [[q.O, H1, 'm'], [q.O, H2, 'm']],
        d: [D(q.O, 'O'), N(V.mid(q.O, H1), q.R1 >= q.R2 ? 'R' : 'r', { fix: 1, lech: [6, -6] }), N(V.mid(q.O, H2), q.R1 >= q.R2 ? 'r' : 'R', { fix: 1, lech: [-6, -6] })],
        h: [{ id: 'R1', p: H1 }, { id: 'R2', p: H2 }, { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); q[id] = Math.max(it(q), V.d(q.O, p)); } };
  MH.vienphan = { ten: 'Hình viên phân (dây cung AB)', nhom: 'lg',
    tao: (c, L) => ({ L, O: c.slice(), R: 0.95 * L, t1: -PI + 0.75, t2: -0.75 }),
    dung(q) { const dl = Math.min(2 * PI - 0.1, Math.max(0.1, nhip(q.t1, q.t2))), A = V.pol(q.O, q.R, q.t1), B = V.pol(q.O, q.R, q.t1 + dl);
      return { f: [{ p: cung(q.O, q.R, q.t1, q.t1 + dl) }], c: [tron(q.O, q.R)], l: [[A, B], [q.O, A, 'd'], [q.O, B, 'd']],
        d: [D(q.O, 'O'), D(A, 'A'), D(B, 'B')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'R', p: V.pol(q.O, q.R, q.t1 + dl / 2 + PI) }, { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') { q.R = Math.max(it(q), V.d(q.O, p)); return; } const t = V.ang(q.O, p); if (id === 'A') { const t2 = q.t1 + nhip(q.t1, q.t2); q.t1 = t; q.t2 = t2; } else q.t2 = t; } };

  /* ===================== 4b. BẢN 367: ĐA GIÁC NỘI TIẾP ĐƯỜNG TRÒN =====================
     Đỉnh luôn nằm trên đường tròn (kéo đỉnh → trượt trên đường tròn), kéo chấm R để đổi bán kính, kéo O để dời cả hình. */
  const ntR = q => ({ id: 'R', p: V.pol(q.O, q.R, q.tR == null ? PI / 4 : q.tR) });
  const ntKeoR = (q, p) => { q.R = Math.max(it(q), V.d(q.O, p)); q.tR = V.ang(q.O, p); };
  const ntGoc = (q, k, p) => { q[k] = V.ang(q.O, p); };
  const ntTao = (ds, them) => (c, L) => Object.assign({ L, O: c.slice(), R: 1.0 * L, tR: PI / 4 + 0.2 }, Object.fromEntries(ds.map(([k, v]) => [k, v])), them || {});
  MH.nt_tg = { ten: 'Tam giác nội tiếp đường tròn', nhom: 'nt', tao: ntTao([['tA', -PI / 2 - 0.25], ['tB', PI - 0.45], ['tC', 0.4]]),
    dung(q) { const A = V.pol(q.O, q.R, q.tA), B = V.pol(q.O, q.R, q.tB), C = V.pol(q.O, q.R, q.tC);
      return { c: [tron(q.O, q.R)], l: [[A, B], [B, C], [C, A]], d: [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(q.O, 'O')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'C', p: C }, ntR(q), { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') return ntKeoR(q, p); ntGoc(q, 't' + id, p); } };
  MH.nt_tgcao = { ten: 'Tam giác nội tiếp + 3 đường cao (trực tâm H)', nhom: 'nt', tao: ntTao([['tA', -PI / 2 - 0.15], ['tB', PI - 0.55], ['tC', 0.5]]),
    dung(q) { const A = V.pol(q.O, q.R, q.tA), B = V.pol(q.O, q.R, q.tB), C = V.pol(q.O, q.R, q.tC), l = [[A, B], [B, C], [C, A]], vg = [];
      const D1 = duongCao(A, B, C, l, vg), E = duongCao(B, C, A, l, vg), F = duongCao(C, A, B, l, vg), H = giao(A, D1, B, E) || A;
      [[A, D1], [B, E], [C, F]].forEach(([Pp, X]) => { const t = thamSo(H, Pp, X); if (t > 1.001) l.push([X, H, 'd']); else if (t < -0.001) l.push([Pp, H, 'd']); });
      return { c: [tron(q.O, q.R)], l, vg, d: [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(D1, 'D'), D(E, 'E'), D(F, 'F'), D(H, 'H'), D(q.O, 'O')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'C', p: C }, ntR(q), { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') return ntKeoR(q, p); ntGoc(q, 't' + id, p); } };
  MH.nt_tgv = { ten: 'Tam giác vuông nội tiếp (cạnh huyền là đường kính)', nhom: 'nt', tao: ntTao([['th', 0], ['tA', -PI / 2 - 0.5]]),
    dung(q) { const B = V.pol(q.O, q.R, q.th + PI), C = V.pol(q.O, q.R, q.th), A = V.pol(q.O, q.R, q.tA);
      return { c: [tron(q.O, q.R)], l: [[A, B], [A, C], [B, C]], vg: [[A, B, C]], d: [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(q.O, 'O')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'C', p: C }, ntR(q), { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') return ntKeoR(q, p); if (id === 'A') return ntGoc(q, 'tA', p); q.th = V.ang(q.O, p) + (id === 'B' ? PI : 0); } };
  MH.nt_thang = { ten: 'Hình thang cân nội tiếp (AB ∥ CD)', nhom: 'nt', tao: ntTao([['th', -PI / 2], ['al', 0.62], ['be', 1.05]]),
    dung(q) { const A = V.pol(q.O, q.R, q.th - q.al), B = V.pol(q.O, q.R, q.th + q.al), C = V.pol(q.O, q.R, q.th + PI - q.be), Dd = V.pol(q.O, q.R, q.th + PI + q.be), I = giao(A, C, B, Dd) || q.O;
      return { c: [tron(q.O, q.R)], l: [[A, B], [B, C], [C, Dd], [Dd, A], [A, C, 'm'], [B, Dd, 'm']], tk: [[B, C, 1], [Dd, A, 1]], d: [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(q.O, 'O'), D(I, 'I')],
        h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'C', p: C }, { id: 'D', p: Dd }, ntR(q), { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') return ntKeoR(q, p); const t = V.ang(q.O, p);
      if (id === 'A' || id === 'B') { const khac = id === 'A' ? q.th + q.al : q.th - q.al, d = chuanGoc(t - khac); let a = Math.abs(d) / 2; a = Math.max(0.08, Math.min(PI / 2 - 0.04, a)); q.al = a; q.th = khac + Math.sign(d || 1) * a; return; }
      const truc = q.th + PI; q.be = Math.max(0.08, Math.min(PI / 2 - 0.04, Math.abs(chuanGoc(t - truc)))); } };
  MH.nt_hcn = { ten: 'Hình chữ nhật nội tiếp (2 đường chéo là đường kính)', nhom: 'nt', tao: ntTao([['th', -PI + 0.5], ['ph', 2.2]]),
    dung(q) { const A = V.pol(q.O, q.R, q.th), B = V.pol(q.O, q.R, q.th + q.ph), C = V.pol(q.O, q.R, q.th + PI), Dd = V.pol(q.O, q.R, q.th + q.ph + PI);
      return { c: [tron(q.O, q.R)], l: [[A, B], [B, C], [C, Dd], [Dd, A], [A, C, 'm'], [B, Dd, 'm']], vg: [[A, B, Dd], [C, B, Dd]], tk: [[A, q.O, 1], [q.O, C, 1], [B, q.O, 1], [q.O, Dd, 1]],
        d: [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(q.O, 'O')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'C', p: C }, { id: 'D', p: Dd }, ntR(q), { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') return ntKeoR(q, p); const t = V.ang(q.O, p);
      if (id === 'A' || id === 'C') { const B0 = q.th + q.ph; q.th = t + (id === 'C' ? PI : 0); let ph = chuanGoc(B0 - q.th); if (ph < 0) ph += 2 * PI; q.ph = Math.max(0.12, Math.min(PI - 0.12, ph > PI ? ph - PI : ph)); return; }
      let ph = chuanGoc(t + (id === 'D' ? PI : 0) - q.th); if (ph < 0) ph += 2 * PI; if (ph > PI) ph -= PI; q.ph = Math.max(0.12, Math.min(PI - 0.12, ph)); } };
  MH.nt_vuong = { ten: 'Hình vuông nội tiếp đường tròn', nhom: 'nt', tao: ntTao([['th', -3 * PI / 4]]),
    dung(q) { const P4 = [0, 1, 2, 3].map(i => V.pol(q.O, q.R, q.th + i * PI / 2));
      return { c: [tron(q.O, q.R)], l: [[P4[0], P4[1]], [P4[1], P4[2]], [P4[2], P4[3]], [P4[3], P4[0]], [P4[0], P4[2], 'm'], [P4[1], P4[3], 'm']], vg: [[q.O, P4[0], P4[1]]], tk: [[P4[0], P4[1], 1], [P4[1], P4[2], 1], [P4[2], P4[3], 1], [P4[3], P4[0], 1]],
        d: P4.map((p, i) => D(p, 'ABCD'[i])).concat([D(q.O, 'O')]), h: P4.map((p, i) => ({ id: 'P' + i, p })).concat([ntR(q), { id: 'O', p: q.O }]) }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') return ntKeoR(q, p); q.th = V.ang(q.O, p) - (+id.slice(1)) * PI / 2; } };
  MH.nt_tg4 = { ten: 'Tứ giác nội tiếp + 2 đường chéo', nhom: 'nt', tao: ntTao([['tA', -PI + 0.35], ['tB', -0.75], ['tC', 0.55], ['tD', PI - 0.65]]),
    dung(q) { const A = V.pol(q.O, q.R, q.tA), B = V.pol(q.O, q.R, q.tB), C = V.pol(q.O, q.R, q.tC), Dd = V.pol(q.O, q.R, q.tD), I = giao(A, C, B, Dd) || q.O;
      return { c: [tron(q.O, q.R)], l: [[A, B], [B, C], [C, Dd], [Dd, A], [A, C, 'm'], [B, Dd, 'm']], gc: [{ o: A, p1: B, p2: Dd, n: 1 }, { o: C, p1: Dd, p2: B, n: 2 }],
        d: [D(A, 'A'), D(B, 'B'), D(C, 'C'), D(Dd, 'D'), D(q.O, 'O'), D(I, 'I')], h: [{ id: 'A', p: A }, { id: 'B', p: B }, { id: 'C', p: C }, { id: 'D', p: Dd }, ntR(q), { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (id === 'R') return ntKeoR(q, p); ntGoc(q, 't' + id, p); } };

  /* ===================== 5. GÓC NÂNG – GÓC HẠ (lớp 9, hệ thức lượng lớp 10) ===================== */
  function gocMH(loai, ten) {
    return { ten, nhom: 'gn', doi: [['nang', '↗ Góc nâng'], ['ha', '↘ Góc hạ']],
      tao: (c, L) => ({ L, H: [c[0] - 1.05 * L, c[1] + 0.45 * L], h: 0.95 * L, xA: 1.0 * L, xB: 2.05 * L, goc: loai === 'haidang' ? 'ha' : 'nang' }),
      dung(q, u) { const H = q.H, C = [H[0], H[1] - q.h], A = [H[0] + q.xA, H[1]], B = [H[0] + q.xB, H[1]], sg = Math.sign(q.xB || 1), xa = Math.max(Math.abs(q.xA), Math.abs(q.xB));
        const dat0 = [H[0] - sg * 0.35 * q.h, H[1]], dat1 = [H[0] + sg * (xa + 0.3 * q.h), H[1]];
        const g = { l: [[C, A], [C, B]], vg: [[H, C, B]], d: [D(C, 'C'), D(H, 'H'), D(A, 'A'), D(B, 'B')], tr: [], gc: [],
          h: [{ id: 'C', p: C }, { id: 'A', p: A }, { id: 'B', p: B }, { id: 'H', p: H }] };
        if (loai === 'nui') g.l.push([C, H, 'd']); else g.l.push([C, H]);
        if (loai === 'haidang') g.tr.push({ loai: 'song', a: dat0, b: dat1 }); else g.tr.push({ loai: 'dat', a: dat0, b: dat1 });
        if (loai === 'haidang') g.tr.push({ loai: 'haidang', H, C }, { loai: 'thuyen', p: A, s: q.h * 0.2 * Math.sign(q.xA || 1) }, { loai: 'thuyen', p: B, s: q.h * 0.2 * sg });
        else { if (loai === 'nui') g.tr.push({ loai: 'nui', H, C, sg }); else g.tr.push({ loai: 'nha', H, C, sg }); g.tr.push({ loai: 'nguoi', p: A, s: q.h * 0.26 }, { loai: 'nguoi', p: B, s: q.h * 0.26 }); }
        const gA = Math.abs(q.xA) <= Math.abs(q.xB);      // điểm gần chân là góc lớn
        if (q.goc === 'ha') { const X = [H[0] + sg * (xa + 0.2 * q.h), C[1]]; g.l.push([C, X, 'd']); g.d.push(N(X, 'x'));
          g.gc.push({ o: C, p1: X, p2: A, n: 1, r: gA ? 34 : 22, ten: 'α' }, { o: C, p1: X, p2: B, n: 1, r: gA ? 22 : 34, ten: 'β' }); }
        else { g.d.push(N(C, '', { an: 1 })); g.gc.push({ o: A, p1: [A[0] - sg, A[1]], p2: C, n: 1, r: 22, ten: 'α' }, { o: B, p1: [B[0] - sg, B[1]], p2: C, n: 1, r: 22, ten: 'β' }); }
        return g; },
      keo(q, id, p) { const m = it(q);
        if (id === 'H') { const dx = p[0] - q.H[0], dy = p[1] - q.H[1]; dichHet(q, dx, dy); return; }
        if (id === 'C') { q.h = Math.max(m, q.H[1] - p[1]); return; }
        const sg = Math.sign(q.xB || 1); let x = p[0] - q.H[0]; if (Math.sign(x) !== sg || Math.abs(x) < m) x = sg * m;
        if (id === 'A') { if (Math.abs(x - q.xB) < m) x = q.xB - sg * m; q.xA = x; } else { if (Math.abs(x - q.xA) < m) x = q.xA + sg * m; q.xB = x; } } };
  }
  MH.gn_haidang = gocMH('haidang', 'Ngọn hải đăng + 2 thuyền');
  MH.gn_nui = gocMH('nui', 'Ngọn núi + 2 bạn A, B');
  MH.gn_nha = gocMH('nha', 'Toà nhà + 2 bạn A, B');

  /* ===================== 6. LỰC – VECTƠ (lớp 10) ===================== */
  MH.luc_thuyen = { ten: '2 người kéo thuyền (tổng hợp lực)', nhom: 'luc',
    tao: (c, L) => ({ L, O: [c[0] - 0.75 * L, c[1]], P1: [c[0] + 0.55 * L, c[1] - 0.75 * L], P2: [c[0] + 0.55 * L, c[1] + 0.75 * L] }),
    dung(q) { const Q = V.s(V.a(q.P1, q.P2), q.O), L = q.L || 0.1;
      return { tr: [{ loai: 'nuoc', O: q.O, P1: q.P1, P2: q.P2, Q }, { loai: 'thuyen', p: q.O, s: L * 0.32, ngang: 1 }, { loai: 'nguoi', p: V.a(q.P1, V.m(V.n(V.s(q.P1, q.O)), L * 0.42)), s: L * 0.3, keo: 1 }, { loai: 'nguoi', p: V.a(q.P2, V.m(V.n(V.s(q.P2, q.O)), L * 0.42)), s: L * 0.3, keo: 1 }],
        l: [[q.O, q.P1, 'v'], [q.O, q.P2, 'v'], [q.P1, Q, 'd'], [q.P2, Q, 'd'], [q.O, Q, 'vk']], gc: [{ o: q.O, p1: q.P1, p2: q.P2, n: 1, r: 20, ten: 'α' }],
        d: [D(q.O, 'O'), N(q.P1, 'F₁', { vec: 1 }), N(q.P2, 'F₂', { vec: 1 }), N(Q, 'F', { vec: 1, mau: '#d62828' })],
        h: [{ id: 'P1', p: q.P1 }, { id: 'P2', p: q.P2 }, { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (V.d(p, q.O) > it(q)) q[id] = p; } };
  MH.luc_3 = { ten: 'Vật chịu 3 lực cân bằng', nhom: 'luc',
    tao: (c, L) => ({ L, O: [c[0], c[1] + 0.1 * L], P1: [c[0] - 0.75 * L, c[1] - 0.8 * L], P2: [c[0] + 0.95 * L, c[1] - 0.6 * L] }),
    dung(q) { const Q = V.s(V.a(q.P1, q.P2), q.O), P3 = V.s(V.m(q.O, 2), Q), L = q.L || 0.1;
      return { tr: [{ loai: 'vat', p: q.O, s: L * 0.16 }],
        l: [[q.O, q.P1, 'v'], [q.O, q.P2, 'v'], [q.O, P3, 'v'], [q.P1, Q, 'd'], [q.P2, Q, 'd'], [q.O, Q, 'vd']],
        d: [D(q.O, 'O'), N(q.P1, 'F₁', { vec: 1 }), N(q.P2, 'F₂', { vec: 1 }), N(P3, 'F₃', { vec: 1 }), N(Q, 'F₁₂', { vec: 1 })],
        h: [{ id: 'P1', p: q.P1 }, { id: 'P2', p: q.P2 }, { id: 'O', p: q.O }] }; },
    keo(q, id, p) { if (id === 'O') return keoO(q, p); if (V.d(p, q.O) > it(q)) q[id] = p; } };


  /* ===================== BẢN 206: TẨY TỪNG PHẦN CỦA HÌNH MẪU =====================
     Tẩy đối tượng chạm vào 1 đoạn (vd AH trên AB), 1 cung, 1 kí hiệu góc vuông / gạch / cung góc, hay 1 điểm
     → chỉ phần đó biến mất (đoạn được cắt tại các giao điểm và điểm có tên). Lưu ở s.an, hoàn tác được. */
  const EPS = 1e-9;
  function giaoDS(a, b, c, d) { const r = V.s(b, a), s2 = V.s(d, c), den = V.cr(r, s2); if (Math.abs(den) < 1e-14) return null; const t = V.cr(V.s(c, a), s2) / den, u = V.cr(V.s(c, a), r) / den; return u >= -1e-6 && u <= 1 + 1e-6 ? t : null; }
  const trongCung = (c, a) => { if (c.a1 - c.a0 >= 2 * PI - 1e-6) return true; let d = a - c.a0; while (d < 0) d += 2 * PI; while (d >= 2 * PI) d -= 2 * PI; return d <= c.a1 - c.a0 + 1e-6; };
  function giaoDT(a, b, c) { const d = V.s(b, a), f = V.s(a, c.o), A = V.dot(d, d), B = 2 * V.dot(f, d), C = V.dot(f, f) - c.r * c.r, D = B * B - 4 * A * C; if (D < 0 || A < 1e-18) return []; const sq = Math.sqrt(D); return [(-B - sq) / (2 * A), (-B + sq) / (2 * A)]; }
  function catTs(G, i) {
    const [a, b] = G.l[i], L = V.d(a, b) || 1, ts = [0, 1], cho = t => { if (t != null && t > 1e-4 && t < 1 - 1e-4) ts.push(t); };
    G.l.forEach((m, j) => { if (j !== i) cho(giaoDS(a, b, m[0], m[1])); });
    (G.c || []).forEach(c => giaoDT(a, b, c).forEach(t => { const p = V.lerp(a, b, t); if (trongCung(c, V.ang(c.o, p))) cho(t); }));
    (G.d || []).forEach(t => { const tt = thamSo(t.p, a, b); if (V.d(V.lerp(a, b, tt), t.p) < L * 1e-4) cho(tt); });
    return ts.sort((x, y) => x - y).filter((t, k, A) => !k || t - A[k - 1] > 1e-5);
  }
  function catAs(G, i) {      // góc tương đối (0 → span) của các điểm cắt trên cung i
    const c = G.c[i], span = c.a1 - c.a0, as = [], rel = a => { let d = a - c.a0; while (d < 0) d += 2 * PI; while (d >= 2 * PI) d -= 2 * PI; return d; }, cho = p => { const a = V.ang(c.o, p); if (!trongCung(c, a)) return; const d = rel(a); if (d > 1e-4 && d < span - 1e-4) as.push(d); };
    G.l.forEach(([a, b]) => giaoDT(a, b, c).forEach(t => { if (t > -1e-6 && t < 1 + 1e-6) cho(V.lerp(a, b, t)); }));
    (G.c || []).forEach((c2, j) => { if (j === i) return; const d = V.d(c.o, c2.o); if (d < 1e-12 || d > c.r + c2.r || d < Math.abs(c.r - c2.r)) return; const a = (c.r * c.r - c2.r * c2.r + d * d) / (2 * d), h = Math.sqrt(Math.max(0, c.r * c.r - a * a)), u = V.n(V.s(c2.o, c.o)), m = V.a(c.o, V.m(u, a)); [1, -1].forEach(sg => { const p = V.a(m, V.m([-u[1], u[0]], sg * h)); if (trongCung(c2, V.ang(c2.o, p))) cho(p); }); });
    (G.d || []).forEach(t => { if (Math.abs(V.d(t.p, c.o) - c.r) < c.r * 1e-4) cho(t.p); });
    const day = span >= 2 * PI - 1e-6;
    const ds = as.sort((x, y) => x - y).filter((t, k, A) => !k || t - A[k - 1] > 1e-5);
    return { day, ds: day ? ds : [0].concat(ds, [span]), rel };
  }
  /* các mảnh: [{kieu:'l'|'c', i, k (chỉ số mảnh), …}] */
  function manhL(G, i) { const ts = catTs(G, i); return ts.slice(0, -1).map((t, k) => ({ kieu: 'l', i, k, t0: t, t1: ts[k + 1], tm: (t + ts[k + 1]) / 2 })); }
  function manhC(G, i) { const c = G.c[i], C = catAs(G, i);
    if (C.day) { const ds = C.ds; if (ds.length < 2) return [{ kieu: 'c', i, a0: c.a0, a1: c.a1, am: c.a0 + (ds.length ? ds[0] + PI : PI) }];
      return ds.map((d, k) => { const e = k + 1 < ds.length ? ds[k + 1] : ds[0] + 2 * PI; return { kieu: 'c', i, a0: c.a0 + d, a1: c.a0 + e, am: c.a0 + (d + e) / 2 }; }); }
    return C.ds.slice(0, -1).map((d, k) => ({ kieu: 'c', i, a0: c.a0 + d, a1: c.a0 + C.ds[k + 1], am: c.a0 + (d + C.ds[k + 1]) / 2 })); }
  const anL = (an, m) => ((an && an.l && an.l[m.i]) || []).some(t => t > m.t0 && t < m.t1);
  const anC = (an, m) => ((an && an.c && an.c[m.i]) || []).some(a => { let d = a - m.a0; while (d < 0) d += 2 * PI; while (d >= 2 * PI) d -= 2 * PI; return d < m.a1 - m.a0; });
  function dungAn(s, u) {
    const G = MH[s.k].dung(s.q, u, s), an = s.an; if (!an) return G;
    const l = [], c = [];
    G.l.forEach((ln, i) => { if (!(an.l && an.l[i])) { l.push(ln); return; } let cur = null; manhL(G, i).forEach(m => { if (anL(an, m)) { if (cur) { l.push([V.lerp(ln[0], ln[1], cur[0]), V.lerp(ln[0], ln[1], cur[1]), ln[2]]); cur = null; } } else cur = cur ? [cur[0], m.t1] : [m.t0, m.t1]; }); if (cur) l.push([V.lerp(ln[0], ln[1], cur[0]), V.lerp(ln[0], ln[1], cur[1]), ln[2]]); });
    (G.c || []).forEach((cc, i) => { if (!(an.c && an.c[i])) { c.push(cc); return; } manhC(G, i).forEach(m => { if (!anC(an, m)) c.push({ o: cc.o, r: cc.r, a0: m.a0, a1: m.a1, k: cc.k }); }); });
    const loc = (k, ds) => (ds || []).filter((x, i) => !(an[k] && an[k][i]));
    return Object.assign({}, G, { l, c, vg: loc('vg', G.vg), tk: loc('tk', G.tk), gc: (G.gc || []).map((g, i) => an.gc && an.gc[i] ? Object.assign({}, g, { an: 1 }) : g), d: (G.d || []).map((t, i) => an.d && an.d[i] ? Object.assign({}, t, { an: 1 }) : t) });
  }
  function dSeg(q, a, b) { const t = Math.max(0, Math.min(1, thamSo(q, a, b))); return V.d(q, V.lerp(a, b, t)); }
  function tayManh(s, q, tol, sc) {      // trả về bản sao đã ẩn phần bị chạm; 'xoa' nếu không còn gì; null nếu không chạm
    const G = MH[s.k].dung(s.q, 1 / sc, s), an = JSON.parse(JSON.stringify(s.an || {})), ung = [], px = 1 / sc;
    (G.d || []).forEach((t, i) => { if (!(an.d && an.d[i]) && t.dot) ung.push({ d: V.d(q, t.p) - tol * 0.45, f: () => { (an.d = an.d || {})[i] = 1; } }); });
    (G.vg || []).forEach(([v, a, b], i) => { if (an.vg && an.vg[i]) return; const c = V.a(v, V.m(V.a(V.n(V.s(a, v)), V.n(V.s(b, v))), 5 * px)); ung.push({ d: V.d(q, c) - 3 * px, f: () => { (an.vg = an.vg || {})[i] = 1; } }); });
    (G.tk || []).forEach(([a, b], i) => { if (an.tk && an.tk[i]) return; ung.push({ d: V.d(q, V.mid(a, b)) - 2 * px, f: () => { (an.tk = an.tk || {})[i] = 1; } }); });
    (G.gc || []).forEach((g, i) => { if (an.gc && an.gc[i]) return; const r = (g.r || 16) * px, a0 = V.ang(g.o, g.p1), d0 = chuanGoc(V.ang(g.o, g.p2) - a0), a = chuanGoc(V.ang(g.o, q) - a0); if ((d0 >= 0 ? a >= 0 && a <= d0 : a <= 0 && a >= d0)) ung.push({ d: Math.abs(V.d(q, g.o) - r) + px, f: () => { (an.gc = an.gc || {})[i] = 1; } }); });
    G.l.forEach((ln, i) => manhL(G, i).forEach(m => { if (anL(an, m)) return; ung.push({ d: dSeg(q, V.lerp(ln[0], ln[1], m.t0), V.lerp(ln[0], ln[1], m.t1)), f: () => { ((an.l = an.l || {})[i] = an.l[i] || []).push(m.tm); } }); }));
    (G.c || []).forEach((cc, i) => manhC(G, i).forEach(m => { if (anC(an, m)) return; let d = V.ang(cc.o, q) - m.a0; while (d < 0) d += 2 * PI; while (d >= 2 * PI) d -= 2 * PI; if (d > m.a1 - m.a0) return; ung.push({ d: Math.abs(V.d(q, cc.o) - cc.r), f: () => { ((an.c = an.c || {})[i] = an.c[i] || []).push(m.am); } }); }));
    const tot = ung.filter(x => x.d <= tol).sort((a, b) => a.d - b.d)[0]; if (!tot) return null; tot.f();
    const o = Object.assign({}, s, { an }), G2 = dungAn(o, 1 / sc); if (!G2.l.length && !(G2.c || []).length) return 'xoa'; return o;
  }
  /* ===================== VẼ ===================== */
  function veTrangTri(x, t, sc, s) {
    const P = p => [p[0] * sc, p[1] * sc]; x.save(); x.setLineDash([]); x.lineJoin = x.lineCap = 'round';
    if (t.loai === 'dat') { const a = P(t.a), b = P(t.b); x.strokeStyle = '#6d4c41'; x.lineWidth = 2; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
      x.lineWidth = 1; x.strokeStyle = 'rgba(109,76,65,.55)'; const n = Math.floor(Math.abs(b[0] - a[0]) / 10), dx = (b[0] - a[0]) / Math.max(1, n); for (let i = 0; i <= n; i++) { const X = a[0] + dx * i; x.beginPath(); x.moveTo(X, a[1]); x.lineTo(X - 6, a[1] + 7); x.stroke(); } }
    else if (t.loai === 'song') { const a = P(t.a), b = P(t.b); x.fillStyle = 'rgba(66,165,245,.16)'; x.fillRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), 26); x.strokeStyle = '#1e88e5'; x.lineWidth = 1.6; x.beginPath();
      const n = Math.max(4, Math.floor(Math.abs(b[0] - a[0]) / 14)); for (let i = 0; i <= n; i++) { const X = a[0] + (b[0] - a[0]) * i / n, Y = a[1] + (i % 2 ? 3 : -3); i ? x.quadraticCurveTo(X - (b[0] - a[0]) / n / 2, a[1] + (i % 2 ? -5 : 5), X, Y) : x.moveTo(X, Y); } x.stroke(); }
    else if (t.loai === 'haidang') { const H = P(t.H), C = P(t.C), h = H[1] - C[1], w0 = Math.max(10, h * 0.2), w1 = w0 * 0.6, n = 5;
      for (let i = 0; i < n; i++) { const y0 = H[1] - h * i / n, y1 = H[1] - h * (i + 1) / n, k0 = w0 + (w1 - w0) * i / n, k1 = w0 + (w1 - w0) * (i + 1) / n; x.fillStyle = i % 2 ? '#ffffff' : '#e53935'; x.beginPath(); x.moveTo(H[0] - k0 / 2, y0); x.lineTo(H[0] + k0 / 2, y0); x.lineTo(H[0] + k1 / 2, y1); x.lineTo(H[0] - k1 / 2, y1); x.closePath(); x.fill(); }
      x.strokeStyle = '#37474f'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(H[0] - w0 / 2, H[1]); x.lineTo(H[0] - w1 / 2, C[1]); x.moveTo(H[0] + w0 / 2, H[1]); x.lineTo(H[0] + w1 / 2, C[1]); x.stroke();
      x.fillStyle = 'rgba(255,214,0,.85)'; x.fillRect(H[0] - w1 / 2, C[1] - w1 * 0.9, w1, w1 * 0.9); x.strokeRect(H[0] - w1 / 2, C[1] - w1 * 0.9, w1, w1 * 0.9);
      x.fillStyle = '#37474f'; x.beginPath(); x.moveTo(H[0] - w1 * 0.7, C[1] - w1 * 0.9); x.lineTo(H[0] + w1 * 0.7, C[1] - w1 * 0.9); x.lineTo(H[0], C[1] - w1 * 1.6); x.closePath(); x.fill(); }
    else if (t.loai === 'nha') { const H = P(t.H), C = P(t.C), h = H[1] - C[1], w = Math.max(14, h * 0.42), x0 = t.sg > 0 ? H[0] - w : H[0];
      x.fillStyle = 'rgba(144,164,174,.35)'; x.strokeStyle = '#455a64'; x.lineWidth = 1.2; x.fillRect(x0, C[1], w, h); x.strokeRect(x0, C[1], w, h);
      x.fillStyle = 'rgba(33,150,243,.45)'; const cot = 3, hang = Math.max(3, Math.floor(h / 18)); for (let i = 0; i < cot; i++) for (let j = 0; j < hang - 1; j++) x.fillRect(x0 + w * (0.12 + i * 0.29), C[1] + h * (0.06 + j / hang), w * 0.18, h / hang * 0.5); }
    else if (t.loai === 'nui') { const H = P(t.H), C = P(t.C), h = H[1] - C[1], wl = h * 1.1, wr = h * 0.9, sg = t.sg || 1;
      const g = x.createLinearGradient(0, C[1], 0, H[1]); g.addColorStop(0, 'rgba(121,85,72,.55)'); g.addColorStop(1, 'rgba(104,159,56,.35)'); x.fillStyle = g;
      x.beginPath(); x.moveTo(H[0] - sg * wl, H[1]); x.lineTo(H[0] - sg * wl * 0.45, C[1] + h * 0.35); x.lineTo(C[0], C[1]); x.lineTo(H[0] + sg * wr * 0.4, C[1] + h * 0.45); x.lineTo(H[0] + sg * wr, H[1]); x.closePath(); x.fill();
      x.strokeStyle = 'rgba(78,52,46,.8)'; x.lineWidth = 1.3; x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(C[0], C[1]); x.lineTo(C[0] - h * 0.12, C[1] + h * 0.16); x.lineTo(C[0] + h * 0.1, C[1] + h * 0.18); x.closePath(); x.fill(); }
    else if (t.loai === 'nguoi') { const p = P(t.p), h = Math.max(16, t.s * sc), r = h * 0.12; x.strokeStyle = '#5d4037'; x.fillStyle = '#ffcc80'; x.lineWidth = Math.max(1.4, h * 0.07);
      const day = t.keo ? p : [p[0], p[1]]; x.beginPath(); x.arc(day[0], day[1] - h + r, r, 0, 7); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(day[0], day[1] - h + 2 * r); x.lineTo(day[0], day[1] - h * 0.38); x.lineTo(day[0] - h * 0.18, day[1]); x.moveTo(day[0], day[1] - h * 0.38); x.lineTo(day[0] + h * 0.18, day[1]);
      x.moveTo(day[0] - h * 0.22, day[1] - h * 0.62); x.lineTo(day[0] + h * 0.22, day[1] - h * 0.62); x.stroke(); }
    else if (t.loai === 'thuyen') { const p = P(t.p), k = Math.max(12, Math.abs(t.s) * sc); x.fillStyle = '#8d6e63'; x.strokeStyle = '#4e342e'; x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(p[0] - k, p[1] - k * 0.35); x.lineTo(p[0] + k, p[1] - k * 0.35); x.lineTo(p[0] + k * 0.65, p[1] + k * 0.05); x.lineTo(p[0] - k * 0.65, p[1] + k * 0.05); x.closePath(); x.fill(); x.stroke();
      if (!t.ngang) { x.beginPath(); x.moveTo(p[0], p[1] - k * 0.35); x.lineTo(p[0], p[1] - k * 1.5); x.stroke(); x.fillStyle = '#fff8e1'; x.beginPath(); x.moveTo(p[0] + 2, p[1] - k * 1.45); x.lineTo(p[0] + k * 0.75, p[1] - k * 0.5); x.lineTo(p[0] + 2, p[1] - k * 0.5); x.closePath(); x.fill(); x.stroke(); } }
    else if (t.loai === 'nuoc') { const ys = [t.P1[1], t.P2[1], t.O[1]].map(v => v * sc), xs = [t.P1[0], t.P2[0], t.O[0], t.Q[0]].map(v => v * sc), y0 = Math.min(...ys) + 10, y1 = Math.max(...ys) - 10;
      const a = Math.min(...xs) - 40, b = Math.max(...xs) + 40; x.fillStyle = 'rgba(66,165,245,.16)'; x.fillRect(a, Math.min(y0, y1), b - a, Math.abs(y1 - y0)); x.strokeStyle = '#6d4c41'; x.lineWidth = 2;
      [Math.min(y0, y1), Math.max(y0, y1)].forEach(y => { x.beginPath(); x.moveTo(a, y); x.lineTo(b, y); x.stroke(); }); }
    else if (t.loai === 'vat') { const p = P(t.p), k = Math.max(10, t.s * sc); const g = x.createRadialGradient(p[0] - k * 0.3, p[1] - k * 0.3, 1, p[0], p[1], k); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#d4a017'); x.fillStyle = g; x.strokeStyle = '#7a5a0e'; x.lineWidth = 1.2; x.beginPath(); x.arc(p[0], p[1], k, 0, 7); x.fill(); x.stroke(); }
    x.restore();
  }
  function muiTen(x, a, b, w) { const t = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.max(10, w * 4.2); x.save(); x.setLineDash([]); x.beginPath(); x.moveTo(b[0], b[1]); x.lineTo(b[0] - L * Math.cos(t - 0.38), b[1] - L * Math.sin(t - 0.38)); x.lineTo(b[0] - L * Math.cos(t + 0.38), b[1] - L * Math.sin(t + 0.38)); x.closePath(); x.fill(); x.restore(); }
  function ve(x, s, sc, veNhan) {
    const M = MH[s.k]; if (!M || !s.q) return; const G = dungAn(s, 1 / sc), P = p => [p[0] * sc, p[1] * sc], w = Math.max(0.6, (s.w || 0.002) * sc), mau = s.c || '#0b1f3a';
    const icon = !!s.icon;
    x.save(); x.lineCap = x.lineJoin = 'round';
    if (s.fill !== false) (G.f || []).forEach(f => { x.save(); x.globalAlpha = 0.3; x.fillStyle = f.mau || s.fc || '#22D1FD'; x.beginPath(); f.p.forEach((p, i) => { const z = P(p); i ? x.lineTo(z[0], z[1]) : x.moveTo(z[0], z[1]); }); x.closePath(); x.fill(f.eo ? 'evenodd' : 'nonzero'); x.restore(); });
    if (!icon) (G.tr || []).forEach(t => veTrangTri(x, t, sc, s)); else (G.tr || []).filter(t => /nha|nui|haidang/.test(t.loai)).forEach(t => veTrangTri(x, t, sc, s));
    const net = (k) => { x.strokeStyle = x.fillStyle = k === 'vk' ? '#d62828' : mau; x.lineWidth = k === 'm' || k === 'd' || k === 'vd' ? Math.max(0.6, w * 0.8) : w; x.setLineDash(k === 'd' || k === 'vd' ? [Math.max(5, w * 3), Math.max(4, w * 2.2)] : []); };
    (G.c || []).forEach(c => { net(c.k); x.beginPath(); const o = P(c.o); x.arc(o[0], o[1], c.r * sc, c.a0, c.a1); x.stroke(); });
    (G.l || []).forEach(([a, b, k]) => { net(k || ''); const A = P(a), B = P(b); x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke(); if (k && k[0] === 'v') muiTen(x, A, B, w); });
    x.setLineDash([]); x.strokeStyle = mau; x.lineWidth = Math.max(0.8, w * 0.65);
    if (!icon) {
      (G.vg || []).forEach(([v, a, b]) => { const V0 = P(v), u1 = V.n(V.s(P(a), V0)), u2 = V.n(V.s(P(b), V0)), g = 8; x.beginPath(); x.moveTo(V0[0] + u1[0] * g, V0[1] + u1[1] * g); x.lineTo(V0[0] + (u1[0] + u2[0]) * g, V0[1] + (u1[1] + u2[1]) * g); x.lineTo(V0[0] + u2[0] * g, V0[1] + u2[1] * g); x.stroke(); });
      (G.tk || []).forEach(([a, b, n]) => { const A = P(a), B = P(b), m = V.mid(A, B), d = V.n(V.s(B, A)), pn = [-d[1], d[0]]; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 4; const c = V.a(m, V.m(d, o)); x.beginPath(); x.moveTo(c[0] - pn[0] * 5, c[1] - pn[1] * 5); x.lineTo(c[0] + pn[0] * 5, c[1] + pn[1] * 5); x.stroke(); } });
      (G.gc || []).forEach(g => { if (g.an) return; const O = P(g.o), a0 = Math.atan2(P(g.p1)[1] - O[1], P(g.p1)[0] - O[0]), a1 = Math.atan2(P(g.p2)[1] - O[1], P(g.p2)[0] - O[0]); let d = chuanGoc(a1 - a0); const r0 = g.r || 16;
        x.strokeStyle = g.ten ? '#d62828' : mau; for (let i = 0; i < (g.n || 1); i++) { x.beginPath(); x.arc(O[0], O[1], r0 + i * 3.5, a0, a0 + d, d < 0); x.stroke(); } });
    }
    (G.d || []).forEach(t => { if (!t.dot || t.an) return; const p = P(t.p); x.fillStyle = mau; x.beginPath(); x.arc(p[0], p[1], Math.max(1.8, w * 0.85) * Math.max(11, 15 + (s.co == null ? 2 : s.co)) / 17, 0, 7); x.fill(); });
    x.restore();
    if (!icon && s.nhan !== false && veNhan) { x.save(); x.fillStyle = mau; veNhan(x, s, sc); x.restore(); }
  }
  /* các điểm có tên (cho hệ tên điểm của cc-hinh) – có thêm tên góc α, β… */
  function diemTen(s, sc) {
    const M = MH[s.k]; if (!M || !s.q) return []; const G = dungAn(s, 1 / sc), out = [], c = trongTam((G.h || []).map(h => h.p).concat((G.d || []).map(t => t.p)));
    (G.d || []).forEach((t, i) => { if (t.an) return; const p = [t.p[0] * sc, t.p[1] * sc]; out.push({ i, t: t.t, p, xa: t.fix ? null : [c[0] * sc, c[1] * sc], fix: !!t.fix, vec: !!t.vec, mau: t.mau, lech: t.lech }); });
    (G.gc || []).forEach((g, k) => { if (!g.ten || g.an) return; const O = [g.o[0] * sc, g.o[1] * sc], a0 = Math.atan2(g.p1[1] * sc - O[1], g.p1[0] * sc - O[0]), a1 = Math.atan2(g.p2[1] * sc - O[1], g.p2[0] * sc - O[0]), m = a0 + chuanGoc(a1 - a0) / 2, r = (g.r || 16) + 11;
      out.push({ i: 100 + k, t: g.ten, p: [O[0] + Math.cos(m) * r, O[1] + Math.sin(m) * r], fix: true, mau: '#d62828', nho: 1 }); });
    return out;
  }
  function vien(s) { const M = MH[s.k]; if (!M || !s.q) return []; const G = dungAn(s, 0.001), out = [];
    (G.l || []).forEach(([a, b]) => out.push([a, b])); (G.c || []).forEach(c => out.push(cung(c.o, c.r, c.a0, c.a1)));
    return out; }
  function tay(s) { const M = MH[s.k]; if (!M || !s.q) return []; return (M.dung(s.q, 0.001, s).h || []).map(h => ({ k: 'mh', id: h.id, p: h.p })); }
  function hop(s) { const M = MH[s.k]; const G = M.dung(s.q, 0.001, s), ps = []; (G.l || []).forEach(([a, b]) => ps.push(a, b)); (G.c || []).forEach(c => cung(c.o, c.r, c.a0, c.a1).forEach(p => ps.push(p))); (G.d || []).forEach(t => ps.push(t.p)); (G.h || []).forEach(h => ps.push(h.p));
    (G.tr || []).forEach(t => { if (t.loai === 'nha' || t.loai === 'nui' || t.loai === 'haidang') { const h = t.H[1] - t.C[1]; ps.push([t.H[0] - h * 1.1, t.H[1]], [t.H[0] + h * 0.9, t.H[1]], [t.C[0], t.C[1] - h * 0.25]); } if (t.loai === 'nguoi') ps.push([t.p[0], t.p[1] - t.s]); });
    const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
  /* sau mỗi lần sửa: cập nhật khung bao (cx, cy, a, b) để chọn, kéo khung, thanh công cụ đặt đúng chỗ */
  function chuan(s) { const b = hop(s), pad = (s.q.L || 0.1) * 0.08; s.cx = (b[0] + b[2]) / 2; s.cy = (b[1] + b[3]) / 2; s.a = Math.max(0.005, (b[2] - b[0]) / 2 + pad); s.b = Math.max(0.005, (b[3] - b[1]) / 2 + pad); s.r = 0; return s; }
  function tao(k, a, b, mau, w) { const A = Math.abs(b[0] - a[0]) / 2, B = Math.abs(b[1] - a[1]) / 2, c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], gn = /^gn_/.test(k), L = Math.max(0.004, gn ? Math.min(A / 1.45, B / 0.75) : Math.min(A, B));
    return chuan({ t: 'hinh', k, cx: c[0], cy: c[1], a: A, b: B, r: 0, c: mau, w, nhan: true, fill: true, q: MH[k].tao(c, L) }); }
  function keo(s, s0, h, q, q0) { const M = MH[s.k]; s.q = JSON.parse(JSON.stringify(s0.q));
    if (h === 'move') dichHet(s.q, q[0] - q0[0], q[1] - q0[1]); else if (h.k === 'mh') M.keo(s.q, h.id, q, s0.q);
    else if (h.k === 'sz') { const b = hop(s0), F = [h.sx > 0 ? b[0] : b[2], h.sy > 0 ? b[1] : b[3]], k0 = Math.max(Math.abs(q0[0] - F[0]), Math.abs(q0[1] - F[1])) || 1, k = Math.max(0.15, Math.max(Math.abs(q[0] - F[0]), Math.abs(q[1] - F[1])) / k0);
      Object.keys(s.q).forEach(key => { const v = s.q[key]; if (Array.isArray(v) && v.length === 2 && typeof v[0] === 'number') s.q[key] = [F[0] + (v[0] - F[0]) * k, F[1] + (v[1] - F[1]) * k]; else if (typeof v === 'number' && !/^(th|t1|t2|t[A-DR]$|ph|k|al$|be$)/.test(key)) s.q[key] = v * k; }); }
    chuan(s); }
  function dichMH(o, dx, dy) { if (o && o.q) { o.q = JSON.parse(JSON.stringify(o.q)); dichHet(o.q, dx, dy); chuan(o); } }
  function bienDoi(o, doi, ti) { if (!o || !o.q) return; o.q = JSON.parse(JSON.stringify(o.q)); Object.keys(o.q).forEach(key => { const v = o.q[key]; if (Array.isArray(v) && v.length === 2 && typeof v[0] === 'number') o.q[key] = doi(v); else if (typeof v === 'number' && !/^(th|t1|t2|t[A-DR]$|ph|k|al$|be$)/.test(key)) o.q[key] = v * ti; }); chuan(o); }
  const NHOM = [['Đường tròn & tiếp tuyến', ['tt1', 'tt2', 'tt3', 'tt3k', 'tt4']], ['Tam giác – đường đặc biệt', ['tg_cao', 'tg_tt', 'tg_trt', 'tg_pg']],
    ['Tứ giác + 2 đường chéo', ['q4_thuong', 'q4_vuong', 'q4_hcn', 'q4_thoi', 'q4_hbh']], ['Đa giác nội tiếp đường tròn', ['nt_tg', 'nt_tgcao', 'nt_tgv', 'nt_thang', 'nt_hcn', 'nt_vuong', 'nt_tg4']], ['Lục giác · Quạt · Vành khăn · Viên phân', ['lg_deu', 'lg_thuong', 'lg_cheo', 'quat', 'vanhkhan', 'vienphan']],
    ['Góc nâng – góc hạ (toán thực tế)', ['gn_haidang', 'gn_nui', 'gn_nha']], ['Lực – vectơ (lớp 10)', ['luc_thuyen', 'luc_3']]];
  W.CCMH = { tayManh, dungAn, MH, NHOM, ve, vien, tay, diemTen, tao, keo, chuan, dichMH, bienDoi, V };
})(window);
