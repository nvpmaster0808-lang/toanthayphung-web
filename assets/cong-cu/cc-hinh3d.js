/* =====================================================================
   HÌNH 3D CÓ SẴN (bản 162) cho bộ công cụ viết: chóp, lăng trụ, hình hộp, khối tròn xoay, phao, nêm
   Vẽ theo chuẩn hình của thầy Phùng (nét thấy liền, nét khuất đứt, nền xanh nhạt, tên đỉnh Times đậm),
   xoay 3D được, có thiết diện. Đối tượng: {t:'hinh', k:'k3d', m, td, yaw, pitch, cx, cy, a, b, c, nhan, fill}
   ===================================================================== */
(function (W) {
  'use strict';
  const CC = W.CC, { sub, add, mul, nv, dot } = CC.v3, MAU = CC.MAU;
  const TEN_N = { 3: 'tam giác', 4: 'tứ giác', 5: 'ngũ giác', 6: 'lục giác' }, DINH = 'ABCDEF', MID = 'MNPQRT';
  const VANG = '#b8860b', VANG_NEN = 'rgba(212,175,55,0.38)';
  const mid = (a, b) => mul(add(a, b), 0.5);
  const day = n => { const t0 = (-90 - 180 / n) * Math.PI / 180; return Array.from({ length: n }, (_, i) => { const t = t0 + 2 * Math.PI * i / n; return [Math.cos(t), Math.sin(t), 0]; }); };
  const phay = (k, p) => k + (p ? "'" : '');

  /* ---------- danh mục ---------- */
  const MUC = [];
  [3, 4, 5, 6].forEach(n => [['deu', 'đều'], ['vg', 'cạnh bên ⊥ đáy'], ['mb', 'mặt bên ⊥ đáy']].forEach(([k, t]) => MUC.push({ m: `chop${n}-${k}`, nhom: 'Hình chóp', ten: `Chóp ${TEN_N[n]} ${t}` })));
  [3, 4, 5, 6].forEach(n => MUC.push({ m: `cut${n}`, nhom: 'Hình chóp', ten: `Chóp cụt ${TEN_N[n]} đều` }));      // bản 174: chóp cụt
  [3, 4, 5, 6].forEach(n => MUC.push({ m: `lt${n}-dung`, nhom: 'Lăng trụ, hình hộp', ten: `Lăng trụ đứng ${TEN_N[n]}` }));
  [3, 4, 5, 6].forEach(n => MUC.push({ m: `lt${n}-xien`, nhom: 'Lăng trụ, hình hộp', ten: `Lăng trụ xiên ${TEN_N[n]}` }));
  [['hhcn', 'Hình hộp chữ nhật'], ['lapphuong', 'Hình lập phương'], ['hinhhop', 'Hình hộp (xiên)']].forEach(([m, ten]) => MUC.push({ m, nhom: 'Lăng trụ, hình hộp', ten }));
  [['tru', 'Hình trụ'], ['non', 'Hình nón'], ['noncut', 'Hình nón cụt'], ['cau', 'Mặt cầu'], ['bancau', 'Bán cầu'], ['chomcau', 'Chỏm cầu'], ['elipsoid', 'Elipxoit'], ['phao', 'Phao (hình xuyến)'], ['nem', 'Hình nêm']].forEach(([m, ten]) => MUC.push({ m, nhom: 'Khối tròn xoay, nêm', ten }));
  const NHOM = [...new Set(MUC.map(x => x.nhom))];
  const ten = m => (MUC.find(x => x.m === m) || {}).ten || 'Hình 3D';

  /* ---------- thiết diện có thể chọn ---------- */
  function tdOpts(m) {
    const o = [['khong', 'Không cắt']];
    if (/^(chop|lt|cut)|hhcn|lapphuong|hinhhop/.test(m)) o.push(['3d', 'Qua 3 điểm (chọn trên hình)']);      // bản 174
    if (/^cut/.test(m)) { o.push(['ss', 'Song song đáy (giữa chiều cao)']); return o; }
    let r = /^chop(\d)/.exec(m); if (r) { const n = +r[1]; o.push(['ss', 'Song song đáy (qua trung điểm cạnh bên)']); if (n >= 4) o.push(['cheo', n === 6 ? 'Mặt chéo (SAD)' : 'Mặt chéo (SAC)']); if (n === 3) o.push(['bcm', 'Qua BC và trung điểm M của SA']); if (n === 4) o.push(['abnm', 'Qua AB, trung điểm M của SD, N của SC']); return o; }
    r = /^lt(\d)/.exec(m); const n = r ? +r[1] : (/hhcn|lapphuong|hinhhop/.test(m) ? 4 : 0);
    if (n) { o.push(['ss', 'Song song đáy (giữa chiều cao)']); o.push(['cheo', n === 3 ? "Mặt phẳng (A'BC)" : n === 6 ? "Mặt chéo (ADD'A')" : "Mặt chéo (ACC'A')"]); if (n === 4) o.push(['abd', "Mặt phẳng (A'BD)"]); return o; }
    if (/^(tru|non|noncut)$/.test(m)) { o.push(['truc', 'Qua trục']); if (m === 'tru') o.push(['ss', 'Song song với trục']); o.push(['vg', 'Vuông góc với trục']); }
    if (/^(cau|elipsoid)$/.test(m)) o.push(['vg', 'Mặt phẳng cắt (đường tròn)']);
    return o;
  }

  /* ---------- mô hình đa diện ---------- */
  /* bản 174: thiết diện qua 3 điểm (đỉnh hoặc trung điểm cạnh) – cắt khối lồi bởi mặt phẳng, tô vàng, tính diện tích */
  function catPhang(dd, ten3) {
    const P = dd.P, Q = ten3.map(t => diemTen(P, t)); if (Q.some(q => !q)) return null;
    const n = CC.v3.crs(sub(Q[1], Q[0]), sub(Q[2], Q[0])), L = Math.hypot(n[0], n[1], n[2]); if (L < 1e-9) return null;
    const nn = mul(n, 1 / L), d0 = dot(nn, Q[0]), f = p => dot(nn, p) - d0, out = [];
    const canh = {}; dd.faces.forEach(F => F.forEach((a, i) => { const b = F[(i + 1) % F.length], k = a < b ? a + '|' + b : b + '|' + a; canh[k] = [a, b]; }));
    Object.values(canh).forEach(([a, b]) => { const A = P[a], B = P[b], fa = f(A), fb = f(B);
      if (Math.abs(fa) < 1e-9) out.push(A); if (Math.abs(fb) < 1e-9) out.push(B);
      if (fa * fb < -1e-18) { const t = fa / (fa - fb); out.push(add(A, mul(sub(B, A), t))); } });
    const U = []; out.forEach(p => { if (!U.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-7)) U.push(p); }); if (U.length < 3) return null;
    const c = mul(U.reduce((a, b) => add(a, b), [0, 0, 0]), 1 / U.length), e1 = CC.v3.nv(sub(U[0], c)), e2 = CC.v3.crs(nn, e1);
    U.sort((a, b) => Math.atan2(dot(sub(a, c), e2), dot(sub(a, c), e1)) - Math.atan2(dot(sub(b, c), e2), dot(sub(b, c), e1)));
    let S = 0; for (let i = 0; i < U.length; i++) { const a = sub(U[i], c), b = sub(U[(i + 1) % U.length], c), x = CC.v3.crs(a, b); S += Math.hypot(x[0], x[1], x[2]) / 2; }
    return { U, S };
  }
  function diemTen(P, t) { if (P[t]) return P[t]; let m = /^\(([^,]+),([^,]+),([\d.]+)\)$/.exec(t); if (m && P[m[1]] && P[m[2]]) return add(P[m[1]], mul(sub(P[m[2]], P[m[1]]), +m[3]));      // bản 177: "(A,B,t)" = điểm trên cạnh AB, AM = t·AB
    m = /^\((.+),(.+)\)$/.exec(t); return m && P[m[1]] && P[m[2]] ? mid(P[m[1]], P[m[2]]) : null; }      // "(A,B)" = trung điểm AB
  function daDien(m, td, ten3, pr) {
    const dd = daDien0(m, td === '3d' ? 'khong' : td, pr);
    if (dd && td === '3d' && ten3 && ten3.length === 3) {
      const k = catPhang(dd, ten3);
      if (k) { const T = k.U.map((p, i) => { dd.P['_t' + i] = p; return '_t' + i; }); T.forEach((a, i) => dd.net.push([a, T[(i + 1) % T.length], { c: VANG, w: 2.2 }])); dd.to.push({ p: T, c: VANG_NEN }); dd.an = (dd.an || []).concat(T);
        const AB = dd.P.A && dd.P.B ? Math.hypot(...sub(dd.P.A, dd.P.B)) : 1; dd.dienTich = k.S / (AB * AB); dd.soDinhTD = T.length; }
      const chu = 'MNPQIKHEFGJL'.split('').filter(c => !dd.P[c]); ten3.forEach(t => { if (/^\(/.test(t)) { const q = diemTen(dd.P, t); if (q) dd.P[chu.shift() || t] = q; } });
    }
    return dd;
  }
  function daDien0(m, td, pr) {
    const P = {}, faces = [], net = [], vuong = [], to = []; let muot = []; pr = Object.assign(prMacDinh(m), pr || {});
    const gold = (a, b) => net.push([a, b, { c: VANG, w: 2.2 }]);
    let r = /^chop(\d)-(\w+)/.exec(m);
    if (r) {
      const n = +r[1], k = r[2], B = day(n).map(p => mul(p, pr.R)), h = pr.h, N = B.map((_, i) => DINH[i]); B.forEach((p, i) => P[N[i]] = p);
      if (k === 'deu') { P.S = [0, 0, h]; P.O = [0, 0, 0]; net.push(['S', 'O']); vuong.push(['O', 'S', 'A']); }
      else if (k === 'vg') { P.S = [B[0][0], B[0][1], h]; vuong.push(['A', 'S', 'B'], ['A', 'S', N[n - 1]]); }
      else { P.H = mid(B[0], B[1]); P.S = [P.H[0], P.H[1], h]; net.push(['S', 'H']); vuong.push(['H', 'S', 'B']); }
      N.forEach((a, i) => faces.push(['S', a, N[(i + 1) % n]])); faces.push(N.slice());
      if (td === 'ss') { const M = N.map((a, i) => { P[MID[i]] = mid(P.S, P[a]); return MID[i]; }); M.forEach((a, i) => gold(a, M[(i + 1) % n])); to.push({ p: M, c: VANG_NEN }); }
      else if (td === 'cheo' && n >= 4) { const c = n === 6 ? 'D' : 'C'; gold('A', c); gold('S', 'A'); gold('S', c); to.push({ p: ['S', 'A', c], c: VANG_NEN }); }
      else if (td === 'bcm' && n === 3) { P.M = mid(P.S, P.A); gold('M', 'B'); gold('M', 'C'); gold('B', 'C'); to.push({ p: ['M', 'B', 'C'], c: VANG_NEN }); }
      else if (td === 'abnm' && n === 4) { P.M = mid(P.S, P.D); P.N = mid(P.S, P.C); gold('A', 'B'); gold('B', 'N'); gold('N', 'M'); gold('M', 'A'); to.push({ p: ['A', 'B', 'N', 'M'], c: VANG_NEN }); }
      return { P, faces, net, vuong, to };
    }
    r = /^cut(\d)$/.exec(m);
    if (r) {      // bản 174: chóp cụt đều – đáy lớn ABC…, đáy nhỏ A'B'C'… (tỉ số 0,5)
      const n = +r[1], B = day(n).map(p => mul(p, pr.R)), h = pr.h, k = pr.k, N = B.map((_, i) => DINH[i]), N2 = N.map(a => phay(a, 1));
      B.forEach((p, i) => { P[N[i]] = p; P[N2[i]] = [p[0] * k, p[1] * k, h]; }); P.O = [0, 0, 0]; P["O'"] = [0, 0, h]; net.push(['O', "O'"]);
      faces.push(N.slice(), N2.slice()); N.forEach((a, i) => { const j = (i + 1) % n; faces.push([a, N[j], N2[j], N2[i]]); });
      if (td === 'ss') { const M = N.map((a, i) => { P[MID[i]] = mid(P[a], P[N2[i]]); return MID[i]; }); M.forEach((a, i) => gold(a, M[(i + 1) % n])); to.push({ p: M, c: VANG_NEN }); }
      return { P, faces, net, vuong, to };
    }
    // lăng trụ / hình hộp
    let n, B, sh, chieu = null;
    r = /^lt(\d)-(\w+)/.exec(m);
    if (r) { n = +r[1]; B = day(n).map(p => mul(p, pr.R)); sh = pr.sh.slice(); chieu = r[2] === 'xien'; }
    else if (m === 'hhcn') { n = 4; const L = pr.L, Wd = pr.Wd; B = [[-L, -Wd, 0], [L, -Wd, 0], [L, Wd, 0], [-L, Wd, 0]]; sh = [0, 0, pr.h]; }
    else if (m === 'lapphuong') { n = 4; const e = pr.e; B = [[-e, -e, 0], [e, -e, 0], [e, e, 0], [-e, e, 0]]; sh = [0, 0, 2 * e]; }
    else if (m === 'hinhhop') { n = 4; B = pr.B.map(p => [p[0], p[1], 0]); sh = pr.sh.slice(); chieu = true; }
    if (n) {
      const N = B.map((_, i) => DINH[i]), N2 = N.map(a => phay(a, 1)); B.forEach((p, i) => { P[N[i]] = p; P[N2[i]] = add(p, sh); });
      faces.push(N.slice(), N2.slice()); N.forEach((a, i) => { const j = (i + 1) % n; faces.push([a, N[j], N2[j], N2[i]]); });
      if (chieu) { P.H = [P["A'"][0], P["A'"][1], 0]; net.push(["A'", 'H']); vuong.push(['H', "A'", 'A']); }
      else if (/^lt/.test(m) || m === 'hhcn' || m === 'lapphuong') vuong.push(['A', "A'", 'B']);
      if (td === 'ss') { const M = N.map((a, i) => { P[MID[i]] = mid(P[a], P[N2[i]]); return MID[i]; }); M.forEach((a, i) => gold(a, M[(i + 1) % n])); to.push({ p: M, c: VANG_NEN }); }
      else if (td === 'cheo') { if (n === 3) { gold("A'", 'B'); gold("A'", 'C'); gold('B', 'C'); to.push({ p: ["A'", 'B', 'C'], c: VANG_NEN }); }
        else { const c = n === 6 ? 'D' : 'C', c2 = phay(c, 1); gold('A', c); gold("A'", c2); gold('A', "A'"); gold(c, c2); to.push({ p: ['A', c, c2, "A'"], c: VANG_NEN }); } }
      else if (td === 'abd' && n === 4) { gold("A'", 'B'); gold("A'", 'D'); gold('B', 'D'); to.push({ p: ["A'", 'B', 'D'], c: VANG_NEN }); }
      return { P, faces, net, vuong, to };
    }
    if (m === 'nem') {          // nêm: nửa hình trụ cắt bởi mặt phẳng qua đường kính đáy, góc 45°
      const K = 24, kz = 1; const p = i => { const t = Math.PI + Math.PI * i / K; return [Math.cos(t), Math.sin(t), 0]; };
      for (let i = 0; i <= K; i++) { const a = p(i); P[i === 0 ? 'A' : i === K ? 'B' : '_p' + i] = a; if (i > 0 && i < K) P['_q' + i] = [a[0], a[1], -a[1] * kz]; }
      const nm = (i, top) => i === 0 ? 'A' : i === K ? 'B' : (top ? '_q' : '_p') + i;
      faces.push(Array.from({ length: K + 1 }, (_, i) => nm(i, 0)), Array.from({ length: K + 1 }, (_, i) => nm(i, 1)));
      for (let i = 0; i < K; i++) { const f = [nm(i, 0), nm(i + 1, 0)]; if (i + 1 < K) f.push(nm(i + 1, 1)); if (i > 0) f.push(nm(i, 1)); muot.push(faces.length); faces.push(f); }
      P.O = [0, 0, 0]; P.C = [0, -1, 0]; P.D = [0, -1, kz]; net.push(['O', 'C', { thay: 0 }], ['O', 'D'], ['C', 'D']); vuong.push(['C', 'O', 'D']);
      // nhãn C, D trùng điểm cung – dùng điểm riêng (không thuộc mặt) để vẽ đoạn OC, CD
      return { P, faces, net, vuong, to, muot, an: [] };
    }
    return null;
  }

  /* ---------- khối tròn xoay (dùng bộ vẽ veTronXoay) ---------- */
  const TX = {
    tru: { f: () => 1, z0: 0, z1: 1.8, capTop: 1, capBot: 1, rings: 1, nhan: [['O', [0, 0, 0]], ["O'", [0, 0, 1.8]]], truc: [[0, 0, 0], [0, 0, 1.8]] },
    non: { f: z => 1 - z / 1.8, z0: 0, z1: 1.8, capBot: 1, rings: 1, nhan: [['S', [0, 0, 1.8]], ['O', [0, 0, 0]]], truc: [[0, 0, 0], [0, 0, 1.8]] },
    noncut: { f: z => 1 - 0.45 * z / 1.4, z0: 0, z1: 1.4, capTop: 1, capBot: 1, rings: 1, nhan: [['O', [0, 0, 0]], ["O'", [0, 0, 1.4]]], truc: [[0, 0, 0], [0, 0, 1.4]] },
    cau: { f: z => Math.sqrt(Math.max(0, 1 - z * z)), z0: -1, z1: 1, rings: 2, nhan: [['O', [0, 0, 0]]], bk: 1 },
    bancau: { f: z => Math.sqrt(Math.max(0, 1 - z * z)), z0: 0, z1: 1, capBot: 1, rings: 1, nhan: [['O', [0, 0, 0]]], bk: 1 },
    chomcau: { f: z => Math.sqrt(Math.max(0, 1 - z * z)), z0: 0.35, z1: 1, capBot: 1, rings: 1, nhan: [['I', [0, 0, 0.35]]] },
    elipsoid: { f: z => 0.72 * Math.sqrt(Math.max(0, 1 - z * z / 1.44)), z0: -1.2, z1: 1.2, rings: 2, nhan: [['O', [0, 0, 0]]] }
  };
  function mauTX(o) { const a = []; for (let i = 0; i <= 14; i++) { const z = o.z0 + (o.z1 - o.z0) * i / 14, r = o.f(z); for (let j = 0; j < 24; j++) { const t = 2 * Math.PI * j / 24; a.push([r * Math.cos(t), r * Math.sin(t), z]); } } return a; }
  function vongCat(V, z, r, nrm) {      // đường tròn thiết diện vuông góc trục: phần trước liền, phần sau đứt
    const pts = Array.from({ length: 97 }, (_, i) => { const t = 2 * Math.PI * i / 96; return [r * Math.cos(t), r * Math.sin(t), z]; });
    V.fill(pts, VANG_NEN); let seg = [], cur = null; const flush = () => { if (seg.length > 1) V.line(seg, cur ? { c: VANG, w: 2 } : { c: VANG, w: 1.4, dash: 1 }); seg = []; };
    pts.forEach(p => { const v = V.vis(nrm(p)); if (v !== cur && seg.length) { seg.push(p); flush(); } cur = v; seg.push(p); }); flush();
  }
  function veTX(V, m, s) {
    const o = TX[m]; CC.veTronXoay(V, Object.assign({ phi: 360, cut: null, sinh: false }, o, { capTop: !!o.capTop, capBot: !!o.capBot, khongTo: s.fill === false }));
    if (o.truc && !s.anCao) V.line(o.truc, { dash: 1 });
    if (o.bk) { V.line([[0, 0, 0], [1, 0, 0]], { dash: 1 }); if (s.nhan) V.label('R', [0.5, 0, 0], 0, -10, { s: 16 }); }
    const td = s.td;
    if (td === 'vg') { const z = m === 'cau' ? 0.45 : m === 'elipsoid' ? 0.5 : (o.z0 + o.z1) / 2, r = o.f(z), nr = m === 'cau' ? (p => nv(p)) : m === 'elipsoid' ? (p => nv([p[0] / 0.52, p[1] / 0.52, p[2] / 1.44])) : (p => nv([p[0], p[1], 0])); vongCat(V, z, r, nr); }
    else if (td === 'truc' || td === 'ss') { const x0 = td === 'ss' ? 0.5 : 0, top = o.z1, R0 = o.f(o.z0), R1 = o.f(o.z1);
      const w0 = Math.sqrt(Math.max(0, R0 * R0 - x0 * x0)), w1 = Math.sqrt(Math.max(0, R1 * R1 - x0 * x0));
      // mặt phẳng chứa trục (hoặc song song trục) vuông góc hướng nhìn ngang: dùng toạ độ (y) làm chiều ngang
      const u = [Math.cos(s.yaw), -Math.sin(s.yaw), 0], vv = [Math.sin(s.yaw), Math.cos(s.yaw), 0], pt = (d, w, z) => [vv[0] * d + u[0] * w, vv[1] * d + u[1] * w, z];   // mặt phẳng cắt luôn quay về phía người nhìn
      const A = pt(x0, -w0, o.z0), B = pt(x0, w0, o.z0), C = pt(x0, w1, top), D = pt(x0, -w1, top), poly = w1 > 1e-6 ? [A, B, C, D] : [A, B, [0, 0, top]];
      V.fill(poly, VANG_NEN); const side = p => V.vis(nv([p[0], p[1], 0]));
      V.line([A, B], { c: VANG, w: 1.4, dash: 1 }); V.line([poly[poly.length - 1], A], side(A) ? { c: VANG, w: 2 } : { c: VANG, w: 1.4, dash: 1 }); V.line([B, poly[2]], side(B) ? { c: VANG, w: 2 } : { c: VANG, w: 1.4, dash: 1 });
      if (w1 > 1e-6) V.line([C, D], o.capTop ? { c: VANG, w: 2 } : { c: VANG, w: 1.4, dash: 1 }); }
    if (s.nhan) (o.nhan || []).forEach(([t, p]) => { V.dot(p); V.label(t, p, 12, -10, { s: 17, it: false, diem: 1, f: 'bold 17px "Times New Roman",Times,serif' }); });
  }
  /* ---------- phao (hình xuyến) – nét vẽ kiểu SGK ---------- */
  function vePhao(x, s, sc, box) {      // bản 174: đường bao thật của hình xuyến (chiếu song song) – nét thấy liền, nét khuất đứt
    const R = 1, r = 0.4, p = Math.max(0.15, Math.min(1.3, s.pitch)), sp = Math.sin(p), cp = Math.cos(p), N = 360;
    const ao = R + r, bo = R * sp + r, k = Math.min(box.w / (2 * ao), box.h / (2 * bo)), cx = s.cx * sc, cy = s.cy * sc;
    const E = t => [R * Math.cos(t), R * sp * Math.sin(t)], dE = t => [-R * Math.sin(t), R * sp * Math.cos(t)], sau = t => Math.sin(t);      // sin t > 0: nửa xa người nhìn (vẽ phía trên)
    const ngoai = [], trong = [];
    for (let i = 0; i <= N; i++) { const t = 2 * Math.PI * i / N, e = E(t), d = dE(t), L = Math.hypot(d[0], d[1]) || 1, n = [d[1] / L, -d[0] / L]; ngoai.push([e[0] + n[0] * r, e[1] + n[1] * r, t]); trong.push([e[0] - n[0] * r, e[1] - n[1] * r, t]); }
    const sang = q => [cx + q[0] * k, cy - q[1] * k];
    // điểm của đường bao trong bị khuất nếu nằm trong đĩa (bán kính r) của 1 lát ống gần người nhìn hơn
    const khuat = q => { for (let j = 0; j < N; j += 2) { const t = 2 * Math.PI * j / N, dt = Math.abs(Math.atan2(Math.sin(t - q[2]), Math.cos(t - q[2]))); if (dt < 0.6 || sau(t) >= sau(q[2]) - 1e-6) continue; const e = E(t); if (Math.hypot(q[0] - e[0], q[1] - e[1]) < r * 0.985) return true; } return false; };
    x.save(); x.lineJoin = x.lineCap = 'round'; x.strokeStyle = s.c || '#0b1f3a';
    if (s.fill !== false) { x.fillStyle = MAU.nen + '0.30)'; x.beginPath(); ngoai.forEach((q, i) => { const P = sang(q); i ? x.lineTo(P[0], P[1]) : x.moveTo(P[0], P[1]); }); x.closePath();
      const lo = trong.filter(q => !khuat(q)); if (lo.length > 8) { lo.forEach((q, i) => { const P = sang(q); i ? x.lineTo(P[0], P[1]) : x.moveTo(P[0], P[1]); }); x.closePath(); } x.fill('evenodd'); }
    x.lineWidth = 1.7; x.beginPath(); ngoai.forEach((q, i) => { const P = sang(q); i ? x.lineTo(P[0], P[1]) : x.moveTo(P[0], P[1]); }); x.stroke();
    let dang = false; x.beginPath(); trong.forEach(q => { const an = khuat(q), P = sang(q); if (an) { dang = false; return; } if (!dang) { x.moveTo(P[0], P[1]); dang = true; } else x.lineTo(P[0], P[1]); }); x.stroke();
    x.setLineDash([5, 4]); x.lineWidth = 1; x.beginPath(); for (let i = 0; i <= 180; i++) { const t = Math.PI * i / 180, e = E(t), P = sang(e); i ? x.lineTo(P[0], P[1]) : x.moveTo(P[0], P[1]); } x.stroke();      // đường tâm ống phía sau (khuất)
    x.setLineDash([]); x.beginPath(); for (let i = 0; i <= 180; i++) { const t = Math.PI + Math.PI * i / 180, e = E(t), P = sang(e); i ? x.lineTo(P[0], P[1]) : x.moveTo(P[0], P[1]); } x.globalAlpha = .55; x.stroke();      // đường tâm ống phía trước
    x.restore();
  }

  /* ---------- vẽ 1 hình 3D vào ô (cx, cy, a, b) ---------- */
  function chuanBi(x, s, sc) {
    const V = new CC.View(x.canvas); V.ctx = x; V.labels = []; V.yaw = s.yaw; V.pitch = s.pitch; V.zoom = 1; V.c0 = [0, 0, 0]; V.k = 1; V.cx = 0; V.cy = 0; V.w = x.canvas.width; V.h = x.canvas.height; V.thumb = !!s.icon;
    if (s.co != null && s.co !== 2) { const kk = Math.max(11, 15 + s.co) / 17, t0 = V.text.bind(V); V.text = (t, sx, sy, o) => { o = Object.assign({}, o || {}); o.s = Math.round((o.s || 16) * kk); if (o.f) o.f = o.f.replace(/(\d+)px/, (m, n) => Math.round(n * kk) + 'px'); t0(t, sx, sy, o); }; }      // bản 206: cỡ chữ tên điểm
    const dd = boCao(daDien(s.m, s.td, s.t3, s.pr), s), mau = dd ? Object.values(dd.P).filter((p, i) => !/^_t/.test(Object.keys(dd.P)[i])) : TX[s.m] ? mauTX(TX[s.m]) : [];
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9; mau.forEach(p => { const r = V.rot(p); a = Math.min(a, r[0]); b = Math.max(b, r[0]); c = Math.min(c, -r[1]); d = Math.max(d, -r[1]); });
    const W2 = s.a * 2 * sc * 0.88, H2 = s.b * 2 * sc * 0.88, k = Math.min(W2 / ((b - a) || 1), H2 / ((d - c) || 1));
    V.k = k; V.cx = s.cx * sc - k * (a + b) / 2; V.cy = s.cy * sc - k * (c + d) / 2;
    return { V, dd, tiLe: ((d - c) || 1) / ((b - a) || 1) };
  }
  const rgbaDau = h => { const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(h || ''); return m ? `rgba(${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)},` : null; };
  function ve(x, s, sc) { const nen0 = MAU.nen, mn = rgbaDau(s.fc); if (mn) MAU.nen = mn; try { ve1(x, s, sc); } finally { MAU.nen = nen0; } }
  function ve1(x, s, sc) {
    if ((s.tach != null && coTach(s)) || (s.trai != null && coTrai(s))) { try { if (veTachTrai(x, s, sc)) return; } catch (e) { console.warn(e); } }
    if (s.m === 'phao') { vePhao(x, s, sc, { w: s.a * 2 * sc * 0.9, h: s.b * 2 * sc * 0.9 }); return; }
    const { V, dd } = chuanBi(x, s, sc), cu = MAU.net; MAU.net = s.c || '#0b1f3a';
    x.save();
    try {
      if (dd) CC.veDaDien(V, { pts: dd.P, faces: dd.faces, net: dd.net, vuong: dd.vuong, to: dd.to, muot: dd.muot, khongTo: s.fill === false, anHet: !s.nhan, an: dd.an, sv: 0.12 });
      if (dd && s.td === '3d') {      // bản 174: điểm đã chọn + diện tích thiết diện
        (s.t3 || []).forEach(t => { const q = V.P(diemTen(dd.P, t)); x.fillStyle = '#c62828'; x.beginPath(); x.arc(q[0], q[1], 3.6, 0, 7); x.fill(); });
        if (dd.dienTich) { const sc0 = s.a * sc, txt = `S thiết diện ≈ ${(Math.round(dd.dienTich * 1000) / 1000).toString().replace('.', ',')}·AB²  (${dd.soDinhTD} đỉnh)`; x.font = `bold ${Math.max(11, Math.min(16, sc0 * 0.09))}px "Be Vietnam Pro",sans-serif`; x.fillStyle = '#8a6a00'; x.textAlign = 'center'; x.fillText(txt, s.cx * sc, (s.cy + s.b) * sc + 16); }
        else if ((s.t3 || []).length < 3) { x.font = 'bold 13px "Be Vietnam Pro",sans-serif'; x.fillStyle = '#1565c0'; x.textAlign = 'center'; x.fillText(`Chạm chọn điểm thứ ${(s.t3 || []).length + 1}/3 (đỉnh hoặc giữa cạnh)`, s.cx * sc, (s.cy + s.b) * sc + 16); }
      }
      else if (TX[s.m]) veTX(V, s.m, s);
    } finally { MAU.net = cu; x.restore(); }
  }
  /* ---------- BẢN 178: TÁCH KHỐI theo thiết diện · TRẢI PHẲNG (dùng bộ cắt / trải của Mô hình 3D động) ---------- */
  const DA = m => /^(chop|lt|cut)|hhcn|lapphuong|hinhhop/.test(m);
  const KC = {};
  function khoiK(m, pr) {
    const key = m + JSON.stringify(pr || {}); if (KC[key]) return KC[key]; const dd = daDien0(m, 'khong', pr); if (!dd) return null;
    const P = Object.assign({}, dd.P), names = [...new Set(dd.faces.flat())], G = mul(names.reduce((a, k) => add(a, P[k]), [0, 0, 0]), 1 / names.length);
    const MH = W.CCMoHinh175; let zMin = 1e9, iDay = 0;
    const F = dd.faces.map((v, i) => { v = v.slice(); const q = v.map(k => P[k]), c = mul(q.reduce((a, b) => add(a, b), [0, 0, 0]), 1 / q.length); if (c[2] < zMin - 1e-9) { zMin = c[2]; iDay = i; }
      if (MH && dot(MH.phap(q), sub(c, G)) < 0) v.reverse(); return { v, loai: 'ben' }; });
    F[iDay].loai = 'day';
    return (KC[key] = { m, P, F, cay: 'bfs', dinh: names });
  }
  function matCat(s) {          // mặt phẳng thiết diện hiện tại → {n, d, P (điểm có tên)}
    if (!s.td || s.td === 'khong') return null;
    const dd = daDien(s.m, s.td, s.t3, s.pr); if (!dd || !dd.to || !dd.to.length) return null;
    const Q = dd.to[0].p.map(k => dd.P[k]).filter(Boolean); if (Q.length < 3) return null;
    for (let i = 2; i < Q.length; i++) { const n = CC.v3.crs(sub(Q[1], Q[0]), sub(Q[i], Q[0])), L = Math.hypot(...n); if (L > 1e-7) { const nn = mul(n, 1 / L); return { n: nn, d: dot(nn, Q[0]), P: dd.P }; } }
    return null;
  }
  const coTach = s => DA(s.m) && !!matCat(s), coTrai = s => DA(s.m) && (!s.td || s.td === 'khong');
  function veTachTrai(x, s, sc) {
    const MH = W.CCMoHinh175, K = khoiK(s.m, s.pr); if (!MH || !K) return false;
    const V = new CC.View(x.canvas); V.ctx = x; V.yaw = s.yaw; V.pitch = s.pitch; V.c0 = [0, 0, 0]; V.cx = 0; V.cy = 0; V.k = 1;
    let mats, nhan = [];
    const ten = t => /^[A-Z]'?$/.test(t);
    if (s.tach != null) {
      const pl = matCat(s); if (!pl) return false;
      const r = MH.catDoi(K, pl.n, pl.d, 0.15 + 0.9 * Math.max(0, Math.min(1, s.tach)));
      mats = r.mats;
      const ben = p => dot(pl.n, p) - pl.d;
      K.dinh.filter(ten).forEach(t => { const p = K.P[t], f = ben(p); if (f > 1e-7) nhan.push([t, add(p, r.dA)]); else if (f < -1e-7) nhan.push([t, add(p, r.dB)]); else { nhan.push([t, add(p, r.dA)]); nhan.push([t, add(p, r.dB)]); } });
      Object.keys(pl.P).forEach(t => { if (ten(t) && !K.P[t] && Math.abs(ben(pl.P[t])) < 1e-6) { nhan.push([t, add(pl.P[t], r.dA)]); nhan.push([t, add(pl.P[t], r.dB)]); } });
    } else {
      const T = K._T || (K._T = MH.cayTrai(K)), t = Math.max(0, Math.min(1, s.trai));
      mats = MH.traiPhang(K, T, t);
      mats.forEach(m => m.ten.forEach((k, i) => { if (ten(k)) nhan.push([k, m.q[i]]); }));
    }
    // vừa khung hình
    const pts = mats.flatMap(m => m.q); let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    pts.forEach(p => { const r = V.rot(p); a = Math.min(a, r[0]); b = Math.max(b, r[0]); c = Math.min(c, -r[1]); d = Math.max(d, -r[1]); });
    const W2 = s.a * 2 * sc * 0.9, H2 = s.b * 2 * sc * 0.9, k = Math.min(W2 / ((b - a) || 1), H2 / ((d - c) || 1));
    V.k = k; V.cx = s.cx * sc - k * (a + b) / 2; V.cy = s.cy * sc - k * (c + d) / 2;
    const cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch);
    const cam = { P: p => { const q = V.P(p); return [q[0], q[1]]; }, C: [-sy * cp, -cy * cp, sp], k };
    const fc = rgbaDau(s.fc) || 'rgba(34,209,253,';
    if (s.fill !== false) mats.forEach(m => { if (!m.fill) m.fill = fc + (dot(m.n || [0, 0, 1], cam.C) > 0 ? '0.30)' : '0.16)'); });
    else mats.forEach(m => { if (!m.fill) m.fill = 'rgba(0,0,0,0)'; });
    x.save(); MH.veCanh(x, cam, mats, s.nhan ? nhan : [], { haiMat: s.trai != null && s.trai > 0.98 }); x.restore();
    if (s.tach != null && s.nhan !== false) { x.font = `bold ${Math.max(11, Math.min(15, s.a * sc * 0.08))}px "Be Vietnam Pro",sans-serif`; x.fillStyle = '#8a6a00'; x.textAlign = 'center'; x.fillText('Tách theo thiết diện', s.cx * sc, (s.cy + s.b) * sc + 16); }
    return true;
  }
  function tiLe(m, yaw, pitch) { if (m === 'phao') { const sp = Math.sin(pitch); return (1 * sp + 0.4) / 1.4; } const c = D3.createElement('canvas'); c.width = c.height = 4; return chuanBi(c.getContext('2d'), { m, td: 'khong', yaw, pitch, cx: 0, cy: 0, a: 1, b: 1 }, 1).tiLe; }
  const D3 = W.document;
  const GOC = m => /^chop|^lt|^cut|hhcn|lapphuong|hinhhop/.test(m) ? { yaw: -0.35, pitch: 0.42 } : m === 'nem' ? { yaw: -0.18, pitch: 0.5 } : { yaw: -0.4, pitch: 0.3 };
  function diemChon(s, sc) {      // bản 174: {tên: [x, y]} các đỉnh + trung điểm cạnh (để chọn 3 điểm cắt)
    if (!/^(chop|lt|cut)|hhcn|lapphuong|hinhhop/.test(s.m)) return {};
    const c = D3.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'), { V, dd } = chuanBi(x, Object.assign({}, s, { td: 'khong' }), sc), o = {};
    Object.keys(dd.P).forEach(k => { if (/^[A-Z]'?$/.test(k)) { const q = V.P(dd.P[k]); o[k] = [q[0], q[1]]; } });
    const seen = {}; dd.faces.forEach(F => F.forEach((a, i) => { const b = F[(i + 1) % F.length], k = a < b ? `(${a},${b})` : `(${b},${a})`; if (seen[k] || !/^[A-Z]'?$/.test(a) || !/^[A-Z]'?$/.test(b)) return; seen[k] = 1; const q = V.P(mid(dd.P[a], dd.P[b])); o[k] = [q[0], q[1]]; }));
    return o;
  }
  function canhChon(s, sc) {      // bản 177: các cạnh của khối (toạ độ màn hình) để chọn điểm bất kỳ trên cạnh
    if (!/^(chop|lt|cut)|hhcn|lapphuong|hinhhop/.test(s.m)) return [];
    const c = D3.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'), { V, dd } = chuanBi(x, Object.assign({}, s, { td: 'khong' }), sc), out = [], seen = {};
    dd.faces.forEach(F => F.forEach((a, i) => { const b = F[(i + 1) % F.length]; if (!/^[A-Z]'?$/.test(a) || !/^[A-Z]'?$/.test(b)) return; const k = a < b ? a + '|' + b : b + '|' + a; if (seen[k]) return; seen[k] = 1;
      const [p, q] = a < b ? [a, b] : [b, a], A = V.P(dd.P[p]), B = V.P(dd.P[q]); out.push({ a: p, b: q, A: [A[0], A[1]], B: [B[0], B[1]] }); }));
    return out;
  }
  /* ========== BẢN 193: KÉO ĐỈNH HÌNH 3D CÓ TÊN – vẫn giữ đúng tính chất · ẨN / HIỆN ĐƯỜNG CAO ==========
     s.pr = tham số hình: chóp {R, h}, chóp cụt {R, h, k}, lăng trụ {R, sh}, hộp CN {L, Wd, h}, lập phương {e}, hộp xiên {B, sh}
     • chóp / lăng trụ / chóp cụt đều: kéo đỉnh đáy → đáy vẫn là đa giác đều (to / nhỏ); kéo S → đổi chiều cao (chân đường cao giữ nguyên)
     • lăng trụ đứng, hộp chữ nhật: kéo đỉnh trên → đổi chiều cao (cạnh bên vẫn ⊥ đáy); hộp CN kéo đỉnh đáy → đổi dài, rộng
     • lăng trụ xiên, hình hộp xiên: kéo đỉnh trên → đổi hướng cạnh bên (các cạnh bên vẫn song song, bằng nhau); đáy hình hộp vẫn là hình bình hành
     • lập phương: kéo đỉnh bất kì → to / nhỏ đều */
  function prMacDinh(m) {
    if (/^chop/.test(m)) return { R: 1, h: 1.6 };
    if (/^cut/.test(m)) return { R: 1, h: 1.15, k: 0.5 };
    if (/^lt\d-dung/.test(m)) return { R: 1, sh: [0, 0, 1.4] };
    if (/^lt\d-xien/.test(m)) return { R: 1, sh: [0.55, 0.45, 1.25] };
    if (m === 'hhcn') return { L: 0.95, Wd: 0.55, h: 1.0 };
    if (m === 'lapphuong') return { e: 0.6 };
    if (m === 'hinhhop') return { B: [[-0.95, -0.5], [0.7, -0.5], [1.0, 0.5], [-0.65, 0.5]], sh: [0.4, 0.35, 1.1] };
    return {};
  }
  const coCao = m => /^chop\d-(deu|mb)|^cut|^lt\d-xien|^hinhhop$|^(tru|non|noncut)$/.test(m || '');
  const CAO = [['S', 'O'], ['S', 'H'], ['O', "O'"], ["A'", 'H']];
  function boCao(dd, s) {
    if (!dd || !s || !s.anCao || !coCao(s.m)) return dd;
    dd.net = dd.net.filter(e => !CAO.some(([a, b]) => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a)));
    dd.vuong = dd.vuong.filter(v => v.indexOf('O') < 0 && v.indexOf('H') < 0);
    dd.an = (dd.an || []).concat(['O', 'H', "O'"].filter(k => dd.P[k])); return dd;
  }
  const keoDuoc = s => DA(s.m) && s.tach == null && s.trai == null && s.td !== '3d';
  function dinhKeo(s) {      // chấm vàng ở các đỉnh có tên (toạ độ trang)
    if (!keoDuoc(s)) return [];
    const c = D3.createElement('canvas'); c.width = c.height = 4; const { V, dd } = chuanBi(c.getContext('2d'), Object.assign({}, s, { td: 'khong' }), 1); if (!dd) return [];
    return Object.keys(dd.P).filter(k => /^([A-F]'?|S)$/.test(k)).map(k => { const q = V.P(dd.P[k]); return { k: 'dinh3', n: k, p: [q[0], q[1]] }; });
  }
  function keoDinh(s, s0, ten, q) {
    if (!keoDuoc(s0)) return;
    const c = D3.createElement('canvas'); c.width = c.height = 4; const { V, dd } = chuanBi(c.getContext('2d'), Object.assign({}, s0, { td: 'khong' }), 1); if (!dd || !dd.P[ten]) return;
    const m = s0.m, pr = JSON.parse(JSON.stringify(Object.assign(prMacDinh(m), s0.pr || {}))), p = dd.P[ten], P0 = V.P(p), dq = [q[0] - P0[0], q[1] - P0[1]];
    const J = u => { const r = V.rot(u); return [V.k * r[0], -V.k * r[1]]; };
    const t1 = u => { const j = J(u), L = j[0] * j[0] + j[1] * j[1]; return L > 1e-9 ? (dq[0] * j[0] + dq[1] * j[1]) / L : 0; };
    const t2 = (u1, u2) => { const a = J(u1), b = J(u2), det = a[0] * b[1] - b[0] * a[1]; if (Math.abs(det) < 1e-6 * (a[0] * a[0] + a[1] * a[1] + b[0] * b[0] + b[1] * b[1])) return [t1(u1), 0]; return [(dq[0] * b[1] - b[0] * dq[1]) / det, (a[0] * dq[1] - dq[0] * a[1]) / det]; };
    const detXZ = u => { const a = J(u), b = J([0, 0, 1]); return Math.abs(a[0] * b[1] - b[0] * a[1]); };
    const ngang = () => detXZ([1, 0, 0]) >= detXZ([0, 1, 0]) ? [1, 0, 0] : [0, 1, 0];
    const Z = [0, 0, 1], tren = /'$/.test(ten), i = DINH.indexOf(ten[0]), n = (/^\D+(\d)/.exec(m) || [])[1] | 0;
    const radial = () => { const u = day(n)[i]; return [u[0], u[1], 0]; };
    const kep = (v, a, b) => Math.max(a, Math.min(b, v));
    if (/^chop/.test(m)) { if (ten === 'S') pr.h = kep(pr.h + t1(Z), 0.2, 8); else if (i >= 0) pr.R = kep(pr.R + t1(radial()), 0.2, 6); }
    else if (/^cut/.test(m)) { if (!tren) pr.R = kep(pr.R + t1(radial()), 0.2, 6); else { const [a, b] = t2(radial(), Z); pr.k = kep((pr.k * pr.R + a) / pr.R, 0.08, 0.95); pr.h = kep(pr.h + b, 0.2, 8); } }
    else if (/^lt/.test(m)) {
      if (!tren) pr.R = kep(pr.R + t1(radial()), 0.2, 6);
      else if (/dung/.test(m)) pr.sh = [0, 0, kep(pr.sh[2] + t1(Z), 0.2, 8)];
      else { const u = ngang(), [a, b] = t2(u, Z); pr.sh = [pr.sh[0] + a * u[0], pr.sh[1] + a * u[1], kep(pr.sh[2] + b, 0.2, 8)]; }
    }
    else if (m === 'hhcn') { if (tren) pr.h = kep(pr.h + t1(Z), 0.15, 8); else { const [a, b] = t2([1, 0, 0], [0, 1, 0]); pr.L = kep(Math.abs(p[0] + a), 0.12, 6); pr.Wd = kep(Math.abs(p[1] + b), 0.12, 6); } }
    else if (m === 'lapphuong') { const C = [0, 0, pr.e], v = sub(p, C), L = Math.hypot(v[0], v[1], v[2]) || 1; pr.e = kep(pr.e * (L + t1(mul(v, 1 / L))) / L, 0.12, 5); }
    else if (m === 'hinhhop') {
      if (tren) { const u = ngang(), [a, b] = t2(u, Z); pr.sh = [pr.sh[0] + a * u[0], pr.sh[1] + a * u[1], kep(pr.sh[2] + b, 0.2, 8)]; }
      else { const [a, b] = t2([1, 0, 0], [0, 1, 0]), N = pr.B.map(x => x.slice()), cg = (x, y) => [x[0] + y[0], x[1] + y[1]], tr = (x, y) => [x[0] - y[0], x[1] - y[1]];
        N[i] = [p[0] + a, p[1] + b];
        if (i === 0) N[3] = tr(cg(N[0], N[2]), N[1]); else if (i === 1) N[2] = tr(cg(N[1], N[3]), N[0]); else if (i === 2) N[1] = tr(cg(N[0], N[2]), N[3]); else N[2] = tr(cg(N[1], N[3]), N[0]);
        const cr = (o, x, y) => (x[0] - o[0]) * (y[1] - o[1]) - (x[1] - o[1]) * (y[0] - o[0]); if (cr(N[0], N[1], N[2]) * cr(N[0], N[1], [pr.B[2][0], pr.B[2][1]]) <= 0 || Math.abs(cr(N[0], N[1], N[2])) < 0.02) return;      // không cho hình bình hành lật / dẹt
        pr.B = N; }
    }
    // giữ nguyên tỉ lệ vẽ (k) và vị trí các đỉnh còn lại trên trang: tính lại khung bao
    const d2 = daDien(m, s0.td, s0.t3, pr); boCao(d2, s0);
    const mau = Object.values(d2.P).filter((x, j) => !/^_t/.test(Object.keys(d2.P)[j]));
    let a = 1e9, b = -1e9, cc = 1e9, d = -1e9; mau.forEach(x => { const r = V.rot(x); a = Math.min(a, r[0]); b = Math.max(b, r[0]); cc = Math.min(cc, -r[1]); d = Math.max(d, -r[1]); });
    const k = V.k; s.pr = pr; const mn = Math.min(s0.a, s0.b) * 0.05; s.a = Math.max(mn, k * (b - a) / (2 * 0.88)); s.b = Math.max(mn, k * (d - cc) / (2 * 0.88));      // bản 376: trang chuẩn hoá (toạ độ 0–1) → không kẹp tối thiểu 4 (làm hình phóng to vô cùng) s.cx = V.cx + k * (a + b) / 2; s.cy = V.cy + k * (cc + d) / 2;
  }
  W.CCHinh3D = { MUC, NHOM, ten, tdOpts, ve, tiLe, GOC, diemChon, canhChon, coTach, coTrai, dinhKeo, keoDinh, coCao };
})(window);
