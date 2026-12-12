/* =====================================================================
   MÔ HÌNH 3D ĐỘNG – BẢN 175 (app Công cụ, Toán Thầy Phùng)
   • 🔪 Cắt đôi: cắt khối bằng mặt phẳng (song song đáy / qua trục – mặt chéo, xoay được góc), kéo thanh để tách 2 nửa, tô vàng mặt cắt
   • 📐 Trải phẳng: mở dần các mặt thành hình khai triển (lăng trụ, hình hộp, chóp, chóp cụt, trụ, nón, nón cụt)
   • 🌀 Quay tròn xoay: hình phẳng (chữ nhật, tam giác vuông, hình thang vuông, nửa hình tròn) quay quanh trục, thanh 0°–360° + tốc độ
   • ✋ Kéo đỉnh: kéo đỉnh đáy / đỉnh S / đỉnh mặt trên – hình vẫn giữ đúng tính chất (đáy hình bình hành vẫn là hình bình hành…)
   Kéo vùng trống để xoay, lăn chuột / chụm 2 ngón để phóng to. Nét thấy liền, nét khuất đứt, mặt cắt vàng.
   ===================================================================== */
(function (W) {
  'use strict';
  const D = document, NAVY = '#0b1f3a', VANG = '#b8860b', XANH = 'rgba(34,209,253,', VANG_NEN = 'rgba(212,175,55,0.55)';
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = a => Math.hypot(a[0], a[1], a[2]), nv = a => { const l = len(a) || 1; return mul(a, 1 / l); };
  const tb = ps => mul(ps.reduce((s, p) => add(s, p), [0, 0, 0]), 1 / ps.length);
  function quay(p, A, u, g) {      // quay điểm p quanh trục qua A, phương u (đơn vị), góc g
    const v = sub(p, A), c = Math.cos(g), s = Math.sin(g);
    return add(A, add(add(mul(v, c), mul(crs(u, v), s)), mul(u, dot(u, v) * (1 - c))));
  }
  const DINH = 'ABCDEFGH';
  const day = (n, r) => { const t0 = (-90 - 180 / n) * Math.PI / 180; return Array.from({ length: n }, (_, i) => { const t = t0 + 2 * Math.PI * i / n; return [r * Math.cos(t), r * Math.sin(t), 0]; }); };

  /* ================= 1. CÁC KHỐI (mặt hướng ra ngoài) ================= */
  const KHOI = [
    ['lapphuong', 'Hình lập phương'], ['hhcn', 'Hình hộp chữ nhật'], ['hinhhop', 'Hình hộp (xiên)'], ['lt3', 'Lăng trụ đứng tam giác đều'], ['lt4', 'Lăng trụ đứng tứ giác đều'], ['lt5', 'Lăng trụ đứng ngũ giác đều'], ['lt6', 'Lăng trụ đứng lục giác đều'],
    ['lt3x', 'Lăng trụ xiên tam giác'], ['lt4x', 'Lăng trụ xiên tứ giác'],
    ['tudien', 'Tứ diện đều'], ['chop3', 'Chóp tam giác đều'], ['chop3vg', 'Chóp S.ABC, SA ⊥ đáy'], ['chop4', 'Chóp tứ giác đều'], ['chop4vg', 'Chóp S.ABCD, SA ⊥ đáy (đáy vuông)'], ['chop4hcn', 'Chóp S.ABCD, đáy chữ nhật, SA ⊥ đáy'],
    ['chop5', 'Chóp ngũ giác đều'], ['chop6', 'Chóp lục giác đều'], ['batdien', 'Bát diện đều'],
    ['cut3', 'Chóp cụt tam giác đều'], ['cut4', 'Chóp cụt tứ giác đều'], ['cut5', 'Chóp cụt ngũ giác đều'], ['cut6', 'Chóp cụt lục giác đều'],
    ['tru', 'Hình trụ'], ['non', 'Hình nón'], ['noncut', 'Hình nón cụt'], ['cau', 'Mặt cầu (chỉ cắt đôi)'],
    /* bản 367: khối cong – chỉ dùng ở 🔪 Cắt đôi */
    ['nem1', 'Cái nêm loại 1 (mặt phẳng qua đường kính đáy)'], ['nem2', 'Cái nêm loại 2 (nửa trụ bỏ nêm loại 1)'], ['chom', 'Chỏm cầu'], ['chomcut', 'Chỏm cầu cụt (đới cầu)'],
    ['lohoa', 'Khối lọ hoa (tròn xoay)'], ['parab', 'Khối paraboloid tròn xoay'], ['hypeb', 'Khối hypeboloid (tháp giải nhiệt)'], ['elip', 'Khối elipsoid'],
    ['tru2vg', '2 khối trụ bằng nhau vuông góc (hợp)'], ['tru2xien', '2 khối trụ bằng nhau, 2 trục cắt nhau góc tuỳ ý (hợp)'], ['tru2chung', 'Phần chung 2 khối trụ vuông góc'],
    ['elip_xuyen', 'Elipsoid bị xuyên bởi khối trụ đồng trục (trục ngang)'], ['cau_xuyen', 'Đới cầu bị xuyên – khối cầu khoét trụ đồng trục (trục ngang)'], ['non_xuyen', 'Khối nón bị xuyên bởi khối trụ đồng trục'],
    ['tru_khoet', 'Khối trụ rỗng (ống trụ)'], ['tru_xuyen_cau', 'Khối trụ xuyên qua khối cầu']];
  const CONG = new Set(['tru', 'non', 'noncut', 'cau', 'nem1', 'nem2', 'chom', 'chomcut', 'lohoa', 'parab', 'hypeb', 'elip', 'tru2vg', 'tru2xien', 'tru2chung', 'elip_xuyen', 'cau_xuyen', 'non_xuyen', 'tru_khoet', 'tru_xuyen_cau']);
  const KHONG_TRAI = new Set(['cau', 'nem1', 'nem2', 'chom', 'chomcut', 'lohoa', 'parab', 'hypeb', 'elip', 'tru2vg', 'tru2xien', 'tru2chung', 'elip_xuyen', 'cau_xuyen', 'non_xuyen', 'tru_khoet', 'tru_xuyen_cau']);
  const laCong = m => CONG.has(m);
  let NEM_GOC = 45;      // góc nêm (độ) – chỉnh bằng thanh trượt
  let TRU_GOC = 60;      // bản 376: góc giữa 2 trục của 2 khối trụ (độ)
  const XOAY360 = new Set(['elip_xuyen', 'cau_xuyen', 'tru2vg', 'tru2xien', 'tru_xuyen_cau', 'elip']);      // bản 376: xoay tự do 360°
  /* công thức hiện kèm (bí kíp) */
  const CT_KHOI = { nem1: 'V = ⅔·R³·tanα', nem2: 'V = (π/2 − ⅔)·R³·tanα', chom: 'V = πh²(R − h/3)', chomcut: 'V = V(chỏm lớn) − V(chỏm nhỏ)', parab: 'V = ½·πR²h (bằng nửa khối trụ cùng đáy, cùng cao)',
    hypeb: 'V = π∫r²(z)dz, r² = a²(1 + z²/c²)', elip: 'V = 4/3·π·abc', tru2chung: 'V = 16R³/3', tru2vg: 'V = 2·πR²L − 16R³/3 (L: chiều dài mỗi trụ)', tru2xien: 'V(phần chung) = 16R³/(3·sin φ), φ: góc giữa 2 trục', cau_xuyen: 'V = π/6·h³ (h = chiều cao lỗ khoan) – không phụ thuộc R', elip_xuyen: 'V = π∫(r²(z) − r₀²)dz', non_xuyen: 'V = V(nón) − V(nón nhỏ) − V(trụ)', tru_khoet: 'V = π(R² − r²)h', tru_xuyen_cau: 'V = V(cầu) + V(trụ) − V(phần chung)' };
  /* ---- bản 367: dựng mặt tròn xoay / mặt tham số (đỉnh ẩn tên "_…", mặt cong cùng nhóm thì giấu cạnh chung) ---- */
  const catmull = (Q, k) => { const out = []; for (let i = 0; i < Q.length - 1; i++) { const p0 = Q[Math.max(0, i - 1)], p1 = Q[i], p2 = Q[i + 1], p3 = Q[Math.min(Q.length - 1, i + 2)];
      for (let s = 0; s < k; s++) { const t = s / k, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(c => 0.5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3))); } }
    out.push(Q[Q.length - 1].slice()); return out; };
  function matXoay(P, F, prof, n, key, nhom, vao) {      // prof: [[r, z]] dưới → trên · vao: mặt hướng vào trục (thành lỗ khoan)
    const vong = prof.map(([r, z], i) => { if (r < 1e-9) { const t = '_' + key + i; P[t] = [0, 0, z]; return Array(n).fill(t); }
      return Array.from({ length: n }, (_, j) => { const t = '_' + key + i + '_' + j, g = 2 * Math.PI * j / n; P[t] = [r * Math.cos(g), r * Math.sin(g), z]; return t; }); });
    for (let i = 0; i + 1 < prof.length; i++) { const dr = prof[i + 1][0] - prof[i][0], dz = prof[i + 1][1] - prof[i][1], nr = vao ? -dz : dz, nz = vao ? dr : -dr;
      for (let j = 0; j < n; j++) { const j2 = (j + 1) % n; let v = [vong[i][j], vong[i][j2], vong[i + 1][j2], vong[i + 1][j]].filter((x, k, a) => a.indexOf(x) === k); if (v.length < 3) continue;
        const g = 2 * Math.PI * (j + 0.5) / n, mong = [nr * Math.cos(g), nr * Math.sin(g), nz]; if (dot(phap(v.map(t => P[t])), mong) < 0) v = v.reverse(); F.push({ v, loai: 'ben', tron: nhom, giu: 1 }); } }
    return vong; }
  function napTron(P, F, vong, len) { const v = vong.slice(); if (dot(phap(v.map(t => P[t])), [0, 0, len ? 1 : -1]) < 0) v.reverse(); F.push({ v, loai: len ? 'tren' : 'day', giu: 1 }); }
  function napVanh(P, F, ngoai, trong, len, nhom) { const n = ngoai.length; for (let j = 0; j < n; j++) { const j2 = (j + 1) % n; let v = [ngoai[j], ngoai[j2], trong[j2], trong[j]]; if (dot(phap(v.map(t => P[t])), [0, 0, len ? 1 : -1]) < 0) v.reverse(); F.push({ v, loai: len ? 'tren' : 'day', tron: nhom, giu: 1 }); } }
  const lay = (f, a, b, k) => Array.from({ length: k + 1 }, (_, i) => f(a + (b - a) * i / k));
  function matThamSo(P, F, key, nu, nv, fn, nhom) {      // fn(u ∈ [0,1], v ∈ [0,1)) → điểm; v khép vòng
    const ten0 = (i, j) => '_' + key + i + '_' + (j % nv), chuan = {}, goc = {};      // điểm trùng nhau (cực) dùng chung 1 tên → không vẽ "râu" ở cực
    for (let i = 0; i <= nu; i++) for (let j = 0; j < nv; j++) { const p = fn(i / nu, j / nv), k = p.map(v => Math.round(v * 1e7) + 0).join(','); if (!goc[k]) { goc[k] = ten0(i, j); P[goc[k]] = p; } chuan[ten0(i, j)] = goc[k]; }
    const ten = (i, j) => chuan[ten0(i, j)];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const v = [ten(i, j), ten(i + 1, j), ten(i + 1, j + 1), ten(i, j + 1)].filter((x, k, a) => a.findIndex(y => len(sub(P[y], P[x])) < 1e-9) === k); if (v.length >= 3) F.push({ v, loai: 'ben', tron: nhom }); } }
  function lamKhoi(m) {
    const P = {}, F = [], K0 = {}; let cay = 'chuoi';
    const lt = (B, h, sh, tron) => { const n = B.length, N = B.map((_, i) => tron ? '_a' + i : DINH[i]), N2 = N.map(a => tron ? a.replace('_a', '_b') : a + "'");
      B.forEach((p, i) => { P[N[i]] = p; P[N2[i]] = add(p, sh || [0, 0, h]); });
      F.push({ v: N.slice().reverse(), loai: 'day' }); N.forEach((a, i) => { const j = (i + 1) % n; F.push({ v: [a, N[j], N2[j], N2[i]], loai: 'ben', tron }); }); F.push({ v: N2.slice(), loai: 'tren' });
      if (tron) { P.O = [0, 0, 0]; P["O'"] = [0, 0, h]; } };
    const chop = (B, S, tron) => { const n = B.length, N = B.map((_, i) => tron ? '_a' + i : DINH[i]); B.forEach((p, i) => P[N[i]] = p); P.S = S;
      F.push({ v: N.slice().reverse(), loai: 'day' }); N.forEach((a, i) => F.push({ v: [a, N[(i + 1) % n], 'S'], loai: 'ben', tron })); if (tron) P.O = [0, 0, 0]; };
    const cut = (B, k, h, tron) => { const n = B.length, N = B.map((_, i) => tron ? '_a' + i : DINH[i]), N2 = N.map(a => tron ? a.replace('_a', '_b') : a + "'");
      B.forEach((p, i) => { P[N[i]] = p; P[N2[i]] = [p[0] * k, p[1] * k, h]; });
      F.push({ v: N.slice().reverse(), loai: 'day' }); N.forEach((a, i) => { const j = (i + 1) % n; F.push({ v: [a, N[j], N2[j], N2[i]], loai: 'ben', tron }); }); F.push({ v: N2.slice(), loai: 'tren' });
      if (tron) { P.O = [0, 0, 0]; P["O'"] = [0, 0, h]; } };
    const NT = 40;
    if (m === 'lapphuong') lt([[-0.7, -0.7, 0], [0.7, -0.7, 0], [0.7, 0.7, 0], [-0.7, 0.7, 0]], 1.4);
    else if (m === 'hhcn') lt([[-1, -0.6, 0], [1, -0.6, 0], [1, 0.6, 0], [-1, 0.6, 0]], 1.0);
    else if (m === 'hinhhop') lt([[-1, -0.55, 0], [0.75, -0.55, 0], [1.05, 0.55, 0], [-0.7, 0.55, 0]], 1.1, [0.45, 0.35, 1.1]);
    else if (/^lt(\d)x$/.test(m)) { const n = +m[2]; lt(day(n, 0.9), 1.25, [0.55, 0.4, 1.25]); }
    else if (/^lt(\d)$/.test(m)) { const n = +m[2]; lt(day(n, n === 6 ? 0.8 : 0.9), 1.4); }
    else if (m === 'tudien') { const B = day(3, 1); chop(B, [0, 0, Math.sqrt(2 / 3) * Math.sqrt(3)]); cay = 'sao'; }
    else if (m === 'chop3vg') { const B = day(3, 1); chop(B, [B[0][0], B[0][1], 1.5]); cay = 'sao'; }
    else if (m === 'chop4hcn') { const B = [[-1, -0.6, 0], [1, -0.6, 0], [1, 0.6, 0], [-1, 0.6, 0]]; chop(B, [B[0][0], B[0][1], 1.4]); cay = 'sao'; }
    else if (/^chop(\d)$/.test(m)) { chop(day(+m[4], 1), [0, 0, 1.6]); cay = 'sao'; }
    else if (m === 'batdien') { const a = 1.05; [['A', [a, 0, 0]], ['B', [0, a, 0]], ['C', [-a, 0, 0]], ['D', [0, -a, 0]], ['S', [0, 0, a]], ['S\'', [0, 0, -a]]].forEach(([k, p]) => P[k] = p);
      const v = ['A', 'B', 'C', 'D']; v.forEach((x, i) => { const y = v[(i + 1) % 4]; F.push({ v: [x, y, 'S'], loai: i === 0 ? 'day' : 'ben' }); F.push({ v: [y, x, "S'"], loai: 'ben' }); }); cay = 'bfs'; }
    else if (m === 'chop4vg') { const B = [[-0.75, -0.75, 0], [0.75, -0.75, 0], [0.75, 0.75, 0], [-0.75, 0.75, 0]]; chop(B, [B[0][0], B[0][1], 1.5]); cay = 'sao'; }
    else if (/^cut(\d)/.test(m)) { const n = +m[3]; cut(day(n, 1), 0.5, 1.1); }
    else if (m === 'tru') lt(day(NT, 0.9), 1.6, null, true);
    else if (m === 'non') { chop(day(NT, 1), [0, 0, 1.7], true); }
    else if (m === 'noncut') cut(day(NT, 1), 0.55, 1.2, true);
    else if (m === 'cau') { const nu = 12, nv2 = 24, R = 1.05; const ten = (i, j) => i === 0 ? '_n' : i === nu ? '_s' : '_c' + i + '_' + (j % nv2);
      for (let i = 0; i <= nu; i++) for (let j = 0; j < nv2; j++) { const th = Math.PI * i / nu, ph = 2 * Math.PI * j / nv2; P[ten(i, j)] = [R * Math.sin(th) * Math.cos(ph), R * Math.sin(th) * Math.sin(ph), R * Math.cos(th)]; }
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv2; j++) { const v = [ten(i, j), ten(i + 1, j), ten(i + 1, j + 1), ten(i, j + 1)].filter((x, k, a) => a.indexOf(x) === k); F.push({ v: v.reverse(), loai: 'ben', tron: true }); }
      P.O = [0, 0, 0]; }
    else if (m === 'nem1' || m === 'nem2') {      // nửa trụ đáy y ≥ 0, R = 1; nêm 1: 0 ≤ z ≤ y·tanα · nêm 2: y·tanα ≤ z ≤ R·tanα
      const R = 1, ta = Math.tan(NEM_GOC * Math.PI / 180), h = R * ta, N = 32, cung = i => { const g = Math.PI * i / N; return [R * Math.cos(g), R * Math.sin(g)]; };
      const tB = i => i === 0 ? 'A' : i === N ? 'B' : i === N / 2 ? 'H' : '_b' + i, tC = i => i === 0 ? (m === 'nem1' ? 'A' : '_c0') : i === N ? (m === 'nem1' ? 'B' : '_cN') : i === N / 2 ? 'C' : '_c' + i, tT = i => i === 0 ? "A'" : i === N ? "B'" : i === N / 2 ? 'K' : '_t' + i;
      const tT2 = i => (m === 'nem2' && i === N / 2) ? 'C' : tT(i);
      for (let i = 0; i <= N; i++) { const [x, y] = cung(i); if (m === 'nem1') P[tB(i)] = [x, y, 0]; P[tC(i)] = [x, y, y * ta]; if (m === 'nem2') P[tT2(i)] = [x, y, h]; }
      P.O = [0, 0, 0];
      if (m === 'nem2') { P.A = P['_c0'].slice(); P.B = P['_cN'].slice(); }
      const nem = m === 'nem1';
      const mat = (v, mong, loai, tron) => { let w = v.filter((x, k, a) => a.indexOf(x) === k); if (dot(phap(w.map(t => P[t])), mong) < 0) w = w.reverse(); F.push({ v: w, loai, tron, giu: 1 }); };
      const lo = Array.from({ length: N + 1 }, (_, i) => nem ? tB(i) : tC(i)), hi = Array.from({ length: N + 1 }, (_, i) => nem ? tC(i) : tT2(i));
      mat(lo.slice(), [0, nem ? 0 : ta, nem ? -1 : -1], 'day'); mat(hi.slice(), [0, nem ? -ta : 0, 1], 'tren');
      if (!nem) mat(['A', 'B', "B'", "A'"], [0, -1, 0], 'ben');
      for (let i = 0; i < N; i++) { const g = Math.PI * (i + 0.5) / N; mat([lo[i], lo[i + 1], hi[i + 1], hi[i]], [Math.cos(g), Math.sin(g), 0], 'ben', 'cong'); }
      if (!nem) { delete P['_c0']; delete P['_cN']; F.forEach(f => { f.v = f.v.map(t => t === '_c0' ? 'A' : t === '_cN' ? 'B' : t); f.v = f.v.filter((x, k, a) => a.indexOf(x) === k); }); }
    }
    else if (/^(chom|chomcut|lohoa|parab|hypeb|cau_xuyen|elip_xuyen|non_xuyen|tru_khoet)$/.test(m)) {
      const n = 36; let prof, lo = null, R = 1;
      if (m === 'chom') { const a = 0.25; prof = lay(z => [Math.sqrt(Math.max(0, R * R - z * z)), z], a, R, 14); }
      else if (m === 'chomcut') prof = lay(z => [Math.sqrt(R * R - z * z), z], -0.45, 0.65, 14);
      else if (m === 'lohoa') prof = catmull([[0.42, 0], [0.72, 0.25], [0.88, 0.6], [0.72, 1.0], [0.38, 1.4], [0.32, 1.65], [0.42, 1.9], [0.52, 2.0]], 3);
      else if (m === 'parab') prof = lay(t => [Math.sqrt(t), 1.6 * t], 0, 1, 16);
      else if (m === 'hypeb') prof = lay(z => [0.55 * Math.sqrt(1 + z * z / 0.49), z], -1, 1, 16);
      else if (m === 'cau_xuyen') { lo = 0.5; const z1 = Math.sqrt(R * R - lo * lo); prof = lay(z => [Math.sqrt(Math.max(lo * lo, R * R - z * z)), z], -z1, z1, 18); }
      else if (m === 'elip_xuyen') { const a = 0.8, c = 1.35; lo = 0.32; const z1 = c * Math.sqrt(1 - lo * lo / (a * a)); prof = lay(z => [Math.max(lo, a * Math.sqrt(Math.max(0, 1 - z * z / (c * c)))), z], -z1, z1, 18); }
      else if (m === 'non_xuyen') { const H = 1.6; lo = 0.3; const z1 = H * (1 - lo / R); prof = lay(z => [R * (1 - z / H), z], 0, z1, 8); }
      else if (m === 'tru_khoet') { lo = 0.45; prof = [[0.95, 0], [0.95, 1.5]]; }
      const vg = matXoay(P, F, prof, n, 'a', 'ngoai', false), z0 = prof[0][1], z1 = prof[prof.length - 1][1];
      if (lo) { const vt = matXoay(P, F, [[lo, z0], [lo, z1]], n, 'b', 'trong', true);
        if (prof[0][0] > lo + 1e-6) napVanh(P, F, vg[0], vt[0], false, 'vd'); else { vt[0].forEach((t, j) => { P[t] = P[vg[0][j]]; }); }
        if (prof[prof.length - 1][0] > lo + 1e-6) napVanh(P, F, vg[vg.length - 1], vt[1], true, 'vt'); else { vt[1].forEach((t, j) => { P[t] = P[vg[vg.length - 1][j]]; }); } }
      else { if (prof[0][0] > 1e-9) napTron(P, F, vg[0], false); if (prof[prof.length - 1][0] > 1e-9) napTron(P, F, vg[vg.length - 1], true); }
      P.O = [0, 0, m === 'lohoa' || m === 'parab' || m === 'non_xuyen' || m === 'tru_khoet' ? 0 : (m === 'chom' ? 0.25 : 0)];
      if (m === 'parab') P.I = [0, 0, 1.6];
      if (m === 'chom') { P.M = [0, 0, 0]; P.O = [0, 0, 0.25]; K0.ma = (() => { const P2 = {}, F2 = []; matXoay(P2, F2, lay(z => [Math.sqrt(Math.max(0, R * R - z * z)), z], -R, 0.25, 16), n, 'm', 'ma', false); return { P: P2, F: F2 }; })(); K0.chom = { R, a: 0.25 }; }
      // bản 376: điểm trong khối (để biết nét bị che – khối lõm, có lỗ) + trục quay; elipsoid / đới cầu bị xuyên: trục nằm ngang
      const rN = z => { if (z <= prof[0][1]) return prof[0][0]; for (let i = 1; i < prof.length; i++) if (z <= prof[i][1]) { const [r0, z0_] = prof[i - 1], [r1, z1_] = prof[i]; return r0 + (r1 - r0) * (z - z0_) / ((z1_ - z0_) || 1); } return prof[prof.length - 1][0]; };
      const ngang = m === 'elip_xuyen' || m === 'cau_xuyen', ve3 = p => ngang ? [p[2], p[0], p[1]] : p, ve0 = q => ngang ? [q[1], q[2], q[0]] : q, dz = (z1 - z0) * 0.012;
      K0.truc = ngang ? [1, 0, 0] : [0, 0, 1];
      K0.trong = q => { const p = ve0(q), rr = Math.hypot(p[0], p[1]); return p[2] > z0 + dz && p[2] < z1 - dz && rr < rN(p[2]) * 0.985 && (!lo || rr > lo * 1.02); };
      if (ngang) Object.keys(P).forEach(k => { P[k] = ve3(P[k]); });
    }
    else if (m === 'elip') { const a = 1.2, b = 0.8, c = 0.65; matThamSo(P, F, 'e', 16, 36, (u, v) => { const ph = Math.PI * u, g = 2 * Math.PI * v; return [a * Math.sin(ph) * Math.cos(g), b * Math.sin(ph) * Math.sin(g), c * Math.cos(ph)]; }, 'e'); P.O = [0, 0, 0]; }
    else if (m === 'tru2chung') {      // phần chung: mặt cắt ngang z là hình vuông nửa cạnh w = √(R² − z²)
      const R = 0.9, nz = 16, k = 8; let ten = (i, j) => '_s' + i + '_' + j, Z = lay(t => -R * Math.cos(Math.PI * t), 0, 1, nz), vuong = w => { const out = []; for (let s = 0; s < 4; s++) for (let q = 0; q < k; q++) { const t = -1 + 2 * q / k, c = [[w, t * w], [-t * w, w], [-w, -t * w], [t * w, -w]][s]; out.push(c); } return out; };
      const ten1 = ten, cuc = {}; Z.forEach((z, i) => { const w = Math.sqrt(Math.max(0, R * R - z * z)); if (w < 1e-9) { cuc[i] = '_s' + i; P[cuc[i]] = [0, 0, z]; return; } vuong(w).forEach((c, j) => { P[ten1(i, j)] = [c[0], c[1], z]; }); });
      ten = (i, j) => cuc[i] || ('_s' + i + '_' + j);
      for (let i = 0; i < nz; i++) for (let j = 0; j < 4 * k; j++) { const j2 = (j + 1) % (4 * k), v = [ten(i, j), ten(i, j2), ten(i + 1, j2), ten(i + 1, j)].filter((x, kk, a) => a.findIndex(y => len(sub(P[y], P[x])) < 1e-9) === kk); if (v.length >= 3) F.push({ v, loai: 'ben', tron: 'm' + Math.floor(j / k) }); }
      P.O = [0, 0, 0]; }
    else if (m === 'tru2vg' || m === 'tru2xien') {      // bản 376: hợp 2 khối trụ bằng nhau, 2 trục cắt nhau tại O góc θ – chỉ dựng phần mặt NẰM NGOÀI khối kia, giao tuyến cong dùng chung đỉnh
      const th = (m === 'tru2vg' ? 90 : TRU_GOC) * Math.PI / 180, r = m === 'tru2vg' ? 0.55 : 0.5, n = 48, nt = 8, a1 = [1, 0, 0], a2 = [Math.cos(th), Math.sin(th), 0], c = Math.cos(th);
      const L = Math.max(1.25, r / Math.tan(th / 2) + 0.45, r * Math.tan(th / 2) + 0.45), mh = nv(sub(a1, a2)), lat = p => sub(p, mul(mh, 2 * dot(p, mh)));
      const ten = (k, i, j) => '_A' + k + '_' + i + '_' + j, cuoi = {};
      for (let j = 0; j < n; j++) { const g = 2 * Math.PI * j / n, w = [0, r * Math.cos(g), r * Math.sin(g)], wa = dot(w, a2), s1 = wa / (1 - c), s2 = -wa / (1 + c), lo = Math.min(s1, s2), hi = Math.max(s1, s2);
        for (let i = 0; i <= nt; i++) { P[ten(0, i, j)] = add(mul(a1, -L + (lo + L) * i / nt), w); P[ten(1, i, j)] = add(mul(a1, hi + (L - hi) * i / nt), w); }
        if (hi - lo < 1e-9) cuoi[ten(1, 0, j)] = ten(0, nt, j); }
      const goc = k => cuoi[k] || k, tru1 = [];
      for (let k = 0; k < 2; k++) for (let i = 0; i < nt; i++) for (let j = 0; j < n; j++) { const j2 = (j + 1) % n; const v = [ten(k, i, j), ten(k, i, j2), ten(k, i + 1, j2), ten(k, i + 1, j)].map(goc).filter((x, q, A) => A.indexOf(x) === q); if (v.length >= 3) tru1.push({ v, k: 'ben', j }); }
      tru1.push({ v: Array.from({ length: n }, (_, j) => goc(ten(0, 0, j))), k: 'day' }, { v: Array.from({ length: n }, (_, j) => goc(ten(1, nt, j))), k: 'tren' });
      Object.keys(P).forEach(t => { if (cuoi[t]) delete P[t]; });
      // khối trụ 2 = ảnh đối xứng của khối trụ 1 qua mặt phẳng phân giác (pháp tuyến a1 − a2); đỉnh nằm trên giao tuyến dùng lại tên cũ
      const bien = Object.keys(P).filter(t => /^_A[01]_(0|8)_/.test(t) && (t.indexOf('_A0_' + nt + '_') === 0 || t.indexOf('_A1_0_') === 0)), doi = {};
      Object.keys(P).filter(t => /^_A/.test(t)).forEach(t => { const q = lat(P[t]); let tr = null; for (const b of bien) if (len(sub(P[b], q)) < 1e-9) { tr = b; break; } doi[t] = tr || t.replace('_A', '_B'); if (!tr) P[doi[t]] = q; });
      const huong = (v, mong) => { let w = v.slice(); if (dot(phap(w.map(t => P[t])), mong) < 0) w.reverse(); return w; };
      tru1.forEach(f0 => { const q1 = f0.v.map(t => P[t]), c1 = tb(q1), ra1 = f0.k === 'ben' ? sub(c1, mul(a1, dot(c1, a1))) : mul(a1, f0.k === 'day' ? -1 : 1);
        F.push({ v: huong(f0.v, ra1), loai: f0.k, tron: f0.k === 'ben' ? 'tA' : undefined, giu: 1 });
        const v2 = f0.v.map(t => doi[t]), q2 = v2.map(t => P[t]), c2 = tb(q2), ra2 = f0.k === 'ben' ? sub(c2, mul(a2, dot(c2, a2))) : mul(a2, f0.k === 'day' ? -1 : 1);
        F.push({ v: huong(v2, ra2), loai: f0.k === 'ben' ? 'ben' : 'tren', tron: f0.k === 'ben' ? 'tB' : undefined, giu: 1 }); });
      P.O = [0, 0, 0];
      const trongTru = (q, a, k) => { const s = dot(q, a), d2 = dot(q, q) - s * s; return Math.abs(s) < L * k && d2 < r * r * k * k; };
      K0.trong = q => trongTru(q, a1, 0.985) || trongTru(q, a2, 0.985);
}
    else if (m === 'tru_xuyen_cau') {
      const tru = (key, r, L, truc, nhom) => { const n = 32, ten = (i, j) => '_' + key + i + '_' + j, diem = (x, g) => { const a = r * Math.cos(g), b = r * Math.sin(g); return truc === 'x' ? [x, a, b] : truc === 'y' ? [a, x, b] : [a, b, x]; };
        for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) P[ten(i, j)] = diem(i ? L : -L, 2 * Math.PI * j / n);
        for (let j = 0; j < n; j++) F.push({ v: [ten(0, j), ten(0, (j + 1) % n), ten(1, (j + 1) % n), ten(1, j)], loai: 'ben', tron: nhom });
        F.push({ v: Array.from({ length: n }, (_, j) => ten(0, j)), loai: 'day' }, { v: Array.from({ length: n }, (_, j) => ten(1, j)), loai: 'tren' }); };
      if (m === 'tru2vg') { tru('x', 0.55, 1.25, 'x', 'tx'); tru('y', 0.55, 1.25, 'y', 'ty'); }
      else { matThamSo(P, F, 'c', 14, 32, (u, v) => { const ph = Math.PI * u, g = 2 * Math.PI * v; return [Math.sin(ph) * Math.cos(g), Math.sin(ph) * Math.sin(g), Math.cos(ph)]; }, 'cau'); tru('z', 0.35, 1.45, 'z', 'tz'); }
      P.O = [0, 0, 0]; }
    // hướng mặt ra ngoài (theo tâm khối) – mặt đã định hướng sẵn (giu) thì giữ nguyên
    const G = tb(Object.keys(P).filter(k => !/^O/.test(k)).map(k => P[k]));
    F.forEach(f => { if (f.giu) return; const q = f.v.map(k => P[k]), n = phap(q); if (dot(n, sub(tb(q), G)) < 0) f.v.reverse(); });
    return Object.assign({ m, P, F, cay, hop: m === 'tru_xuyen_cau' }, K0);
  }
  function phap(q) { let n = [0, 0, 0]; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; n = add(n, [(a[1] - b[1]) * (a[2] + b[2]), (a[2] - b[2]) * (a[0] + b[0]), (a[0] - b[0]) * (a[1] + b[1])]); } return nv(n); }

  /* ================= 2. BỘ VẼ (chiếu song song, nét khuất đứt) ================= */
  function Cam(c, az, el, k, mx, my) {      // mx, my: tâm khung hình (theo toạ độ màn hình chưa phóng) → hình luôn nằm giữa khung
    mx = mx || 0; my = my || 0;
    const R = [-Math.sin(az), Math.cos(az), 0], U = [-Math.sin(el) * Math.cos(az), -Math.sin(el) * Math.sin(az), Math.cos(el)], C = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)];
    const cx = c.width / 2, cy = c.height / 2 + 8;
    return { R, U, C, k, az, el, P: p => [cx + k * (dot(p, R) - mx), cy - k * (dot(p, U) - my)], sau: p => dot(p, C),
      matPhang: (X, Y, z) => { const u = (X - cx) / k + mx, yu = (cy - Y) / k + my, w = (z * Math.cos(el) - yu) / Math.max(0.12, Math.sin(el)); return [-Math.sin(az) * u + Math.cos(az) * w, Math.cos(az) * u + Math.sin(az) * w, z]; } };
  }
  function vua(c, az, el, pts, zoom) {      // camera vừa khung cho tập điểm
    const R = [-Math.sin(az), Math.cos(az), 0], U = [-Math.sin(el) * Math.cos(az), -Math.sin(el) * Math.sin(az), Math.cos(el)];
    let a = 1e9, b = -1e9, d = 1e9, e = -1e9; pts.forEach(p => { const x = dot(p, R), y = dot(p, U); a = Math.min(a, x); b = Math.max(b, x); d = Math.min(d, y); e = Math.max(e, y); });
    const k = Math.min((c.width - 70) / Math.max(0.3, b - a), (c.height - 80) / Math.max(0.3, e - d)) * (zoom || 1);
    return Cam(c, az, el, k, (a + b) / 2, (d + e) / 2);
  }
  /* mặt: {q:[điểm 3D], fill, n:pháp tuyến ngoài, canh:[[i,j,kieu]] (kieu: 'thuong' | 'an' (không vẽ) | 'luon' (luôn liền)) , nhom} */
  function veCanh(x, cam, mats, nhan, opt) {
    opt = opt || {};
    const ms = mats.map(m => Object.assign(m, { d: dot(tb(m.q), cam.C), truoc: opt.haiMat || dot(m.n || phap(m.q), cam.C) > 1e-6 }));
    ms.slice().sort((a, b) => a.d - b.d).forEach(m => { x.beginPath(); [m.q].concat(m.lo || []).forEach(Q => { Q.map(cam.P).forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); }); x.fillStyle = m.fill || (XANH + (m.truoc ? '0.30)' : '0.16)')); x.fill('evenodd'); });
    // cạnh: gom theo toạ độ 2 đầu (sau khi biến đổi) để biết cạnh chung → nét liền nếu có mặt kề nhìn thấy
    const E = new Map(), k3 = p => p.map(v => Math.round(v * 1e4) + 0).join(',');
    ms.forEach(m => [m.q].concat(m.lo || []).forEach((Q, iq) => Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], ka = k3(a), kb = k3(b), key = ka < kb ? ka + '|' + kb : kb + '|' + ka; const kieu = iq ? 'luon' : ((m.canh && m.canh[i]) || 'thuong');
      const e = E.get(key) || { a, b, mats: [], kieu: [] }; e.mats.push(m); e.kieu.push(kieu); E.set(key, e); })));
    const lien = [], dut = [];
    E.forEach(e => {
      const anHet = e.kieu.every(k => k === 'an');
      if (anHet) { if (e.mats.length === 1) (e.mats[0].truoc ? lien : dut).push(e); else if (e.mats.length === 2 && e.mats[0].truoc !== e.mats[1].truoc) lien.push(e); return; }      // cạnh tự do (mép hình khai triển / mép phần đã quay) vẫn vẽ      // đường bao (mặt cong): chỉ vẽ ở chỗ chuyển thấy/khuất
      if (e.kieu.some(k => k === 'luon') || e.mats.some(m => m.truoc)) lien.push(e); else dut.push(e);
    });
    if (opt.che) for (let i = lien.length - 1; i >= 0; i--) { const e = lien[i]; if (opt.che(mul(add(e.a, e.b), 0.5))) { dut.push(e); lien.splice(i, 1); } }      // bản 376: khối lõm / có lỗ – nét bị phần khác che thì vẽ đứt
    x.lineCap = x.lineJoin = 'round';
    x.strokeStyle = NAVY; x.lineWidth = 1; x.setLineDash([5, 4]); x.beginPath(); dut.forEach(e => { const a = cam.P(e.a), b = cam.P(e.b); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); }); x.stroke();
    x.setLineDash([]); x.lineWidth = 1.8; x.beginPath(); lien.forEach(e => { const a = cam.P(e.a), b = cam.P(e.b); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); }); x.stroke();
    ms.filter(m => m.vien).forEach(m => { x.strokeStyle = m.vien; x.lineWidth = 2.2; x.beginPath(); [m.q].concat(m.lo || []).forEach(Q => { Q.map(cam.P).forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); }); x.stroke(); });
    // tên đỉnh (bỏ trùng chỗ)
    const daVe = []; x.font = 'italic bold 16px "Times New Roman",serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const tam = cam.P(tb(ms.flatMap(m => m.q)));
    (nhan || []).forEach(([t, p]) => { const s = cam.P(p); if (daVe.some(d => d[0] === t && Math.hypot(d[1] - s[0], d[2] - s[1]) < 6)) return; daVe.push([t, s[0], s[1]]);
      const dx = s[0] - tam[0], dy = s[1] - tam[1], L = Math.hypot(dx, dy) || 1, X = s[0] + dx / L * 13, Y = s[1] + dy / L * 13;
      x.lineWidth = 3; x.strokeStyle = '#fff'; x.strokeText(t, X, Y); x.fillStyle = NAVY; x.fillText(t, X, Y); x.fillStyle = NAVY; x.beginPath(); x.arc(s[0], s[1], 2.2, 0, 7); x.fill(); });
  }
  /* bản 376: phần "bóng" (vd phần mặt cầu ngoài chỏm cầu) – tô hồng rất nhạt, mọi nét (đường bao, mép) đều đứt */
  function veMa(x, cam, mats) {
    const ms = mats.map(m => Object.assign(m, { d: dot(tb(m.q), cam.C), truoc: dot(m.n || phap(m.q), cam.C) > 1e-6 }));
    ms.slice().sort((a, b) => a.d - b.d).forEach(m => { x.beginPath(); m.q.map(cam.P).forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fillStyle = 'rgba(244,143,177,0.10)'; x.fill(); });
    const E = new Map(), k3 = p => p.map(v => Math.round(v * 1e4) + 0).join(',');
    ms.forEach(m => m.q.forEach((a, i) => { const b = m.q[(i + 1) % m.q.length], ka = k3(a), kb = k3(b), key = ka < kb ? ka + '|' + kb : kb + '|' + ka; const e = E.get(key) || { a, b, mats: [] }; e.mats.push(m); E.set(key, e); }));
    x.save(); x.strokeStyle = '#c2185b'; x.lineWidth = 1; x.setLineDash([5, 4]); x.beginPath();
    E.forEach(e => { if (e.mats.length === 1 || (e.mats.length === 2 && e.mats[0].truoc !== e.mats[1].truoc)) { const a = cam.P(e.a), b = cam.P(e.b); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); } });
    x.stroke(); x.restore(); }
  const tenHien = t => !/^_/.test(t);

  /* ================= 3. TRẢI PHẲNG ================= */
  function cayTrai(K) {
    const F = K.F, cha = new Array(F.length).fill(-1), hinge = [], g = F.map(() => []);
    const ke = (i, j) => { const A = F[i].v, B = F[j].v; for (let a = 0; a < A.length; a++) { const p = A[a], q = A[(a + 1) % A.length]; for (let b = 0; b < B.length; b++) if (B[b] === q && B[(b + 1) % B.length] === p) return [p, q]; } return null; };
    const goc = F.findIndex(f => f.loai === 'day'), ben = F.map((f, i) => i).filter(i => F[i].loai === 'ben'), tren = F.findIndex(f => f.loai === 'tren');
    if (K.cay === 'bfs') { const da = [goc], hang = [goc]; cha[goc] = -1; while (hang.length) { const a = hang.shift(); F.forEach((f, j) => { if (da.includes(j)) return; const h = ke(a, j); if (h) { cha[j] = a; hinge[j] = h; da.push(j); hang.push(j); } }); } }
    else if (K.cay === 'sao') ben.forEach(i => { cha[i] = goc; hinge[i] = ke(goc, i); });
    else { ben.forEach((i, k) => { if (k === 0) { cha[i] = goc; hinge[i] = ke(goc, i); } else { cha[i] = ben[k - 1]; hinge[i] = ke(ben[k - 1], i); } }); if (tren >= 0) { cha[tren] = ben[0]; hinge[tren] = ke(ben[0], tren); } }
    // góc mở: góc giữa 2 pháp tuyến ngoài, dấu sao cho mặt con nằm ngoài khi phẳng
    const goc0 = F.map((f, i) => { if (cha[i] < 0 || !hinge[i]) return 0; const P = K.P, A = P[hinge[i][0]], u = nv(sub(P[hinge[i][1]], A)), n1 = phap(F[cha[i]].v.map(k => P[k])), n2 = phap(f.v.map(k => P[k]));
      const th = Math.acos(Math.max(-1, Math.min(1, dot(n1, n2)))), c = tb(f.v.map(k => P[k]));
      for (const s of [1, -1]) { const c2 = quay(c, A, u, s * th), n3 = phap(f.v.map(k => quay(P[k], A, u, s * th))); if (dot(n3, n1) > 0.999) return s * th; }
      return th; });
    return { cha, hinge, goc0, thu: thuTu(cha) };
  }
  function thuTu(cha) { const o = [], tham = {}; const di = i => { if (tham[i]) return; if (cha[i] >= 0) di(cha[i]); tham[i] = 1; o.push(i); }; cha.forEach((_, i) => di(i)); return o; }
  function traiPhang(K, T, t) {      // → mặt đã biến đổi
    const P = K.P, bd = [];      // bd[i] = hàm biến đổi điểm của mặt i
    T.thu.forEach(i => { const c = T.cha[i]; if (c < 0) { bd[i] = p => p; return; } const A = P[T.hinge[i][0]], u = nv(sub(P[T.hinge[i][1]], A)), g = T.goc0[i] * t, f = bd[c]; bd[i] = p => f(quay(p, A, u, g)); });
    return K.F.map((f, i) => ({ q: f.v.map(k => bd[i](P[k])), n: (() => { const q0 = f.v.map(k => P[k]), n0 = phap(q0), c0 = tb(q0); return nv(sub(bd[i](add(c0, n0)), bd[i](c0))); })(),
      canh: f.v.map((a, j) => { const b = f.v[(j + 1) % f.v.length]; return f.tron && laCanhTron(K, f, a, b) ? 'an' : 'thuong'; }), ten: f.v, bd: bd[i] }));
  }
  function laCanhTron(K, f, a, b) {      // bản 376: tra bảng cạnh → mặt (nhanh với lưới dày)
    if (!K._ek) { K._ek = new Map(); K.F.forEach(g => g.v.forEach((x, i) => { const y = g.v[(i + 1) % g.v.length], k = x < y ? x + '|' + y : y + '|' + x; if (!K._ek.has(k)) K._ek.set(k, []); K._ek.get(k).push(g); })); }
    const ds = K._ek.get(a < b ? a + '|' + b : b + '|' + a) || []; return ds.some(g => g !== f && g.tron && g.tron === f.tron); }      // bản 367: chỉ giấu cạnh chung của 2 mặt CÙNG mặt cong

  /* ================= 4. CẮT ĐÔI ================= */
  function catDoi(K, n, d, tach) {
    const P = K.P, A = [], B = [], diemCat = [], doan = [];
    if (Object.values(P).some(p => Math.abs(dot(n, p) - d) < 1e-7)) d += 2e-6;      // bản 367: mặt cắt đi đúng qua đỉnh lưới → dời rất nhỏ để các đoạn cắt nối liền
    K.F.forEach(f => { const q = f.v.map(k => P[k]), on = phap(q);
      const tren = [], duoi = [], cTren = [], cDuoi = [], cat1 = [];
      for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], fa = dot(n, a) - d, fb = dot(n, b) - d, canh = f.tron && laCanhTron(K, f, f.v[i], f.v[(i + 1) % q.length]) ? 'an' : 'thuong';
        if (fa >= 0) { tren.push(a); cTren.push(canh); } if (fa <= 0) { duoi.push(a); cDuoi.push(canh); }
        if (fa * fb < 0) { const t = fa / (fa - fb), p = add(a, mul(sub(b, a), t)); tren.push(p); cTren.push(fb >= 0 ? canh : 'luon'); duoi.push(p); cDuoi.push(fb <= 0 ? canh : 'luon'); diemCat.push(p); cat1.push(p); }
        else if (Math.abs(fa) < 1e-9) { diemCat.push(a); cat1.push(a); } }
      { const u = []; cat1.forEach(p => { if (!u.some(z => len(sub(z, p)) < 1e-9)) u.push(p); }); if (u.length === 2) doan.push(u); }
      if (tren.length >= 3) A.push({ q: tren, n: on, canh: cTren }); if (duoi.length >= 3) B.push({ q: duoi, n: on, canh: cDuoi }); });
    const U = []; diemCat.forEach(p => { if (!U.some(q => len(sub(p, q)) < 1e-7)) U.push(p); });
    let S = 0;
    /* bản 367: nối các đoạn cắt thành các vòng kín → mặt cắt lõm, nhiều mảnh, có lỗ (vành khuyên) vẫn đúng */
    const vongs = (() => { const kh = p => p.map(v => Math.round(v * 1e6) + 0).join(','), ke = new Map(); doan.forEach(([a, b]) => { const ka = kh(a), kb = kh(b); if (ka === kb) return; if (!ke.has(ka)) ke.set(ka, { p: a, n: [] }); if (!ke.has(kb)) ke.set(kb, { p: b, n: [] }); ke.get(ka).n.push(kb); ke.get(kb).n.push(ka); });
      const da = new Set(), out = []; for (const [k0] of ke) { if (da.has(k0)) continue; const L = [k0]; da.add(k0); let truoc = null, cur = k0;
        for (let g = 0; g < 100000; g++) { const nx = ke.get(cur).n.find(z => z !== truoc && !da.has(z)); if (!nx) break; L.push(nx); da.add(nx); truoc = cur; cur = nx; }
        if (L.length >= 3) out.push(L.map(k => ke.get(k).p)); } return out; })();
    if (vongs.length && (vongs.length > 1 || doan.length >= 3)) {
      const e1 = nv(Math.abs(n[2]) < 0.9 ? crs(n, [0, 0, 1]) : crs(n, [1, 0, 0])), e2 = crs(n, e1), p2 = p => [dot(p, e1), dot(p, e2)];
      const dt = Q => { const R2 = Q.map(p2); let s = 0; for (let i = 0; i < R2.length; i++) { const a = R2[i], b = R2[(i + 1) % R2.length]; s += a[0] * b[1] - a[1] * b[0]; } return s / 2; };
      const trong2 = (pt, Q) => { const R2 = Q.map(p2); let c = false; for (let i = 0, j = R2.length - 1; i < R2.length; j = i++) { const [xi, yi] = R2[i], [xj, yj] = R2[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
      const sau = K.hop ? vongs.map(() => 0) : vongs.map((Q, i) => vongs.reduce((t, Z, j) => t + (j !== i && trong2(p2(Q[0]), Z) ? 1 : 0), 0));      // khối ghép (hợp 2 khối) thì các vòng không phải lỗ
      vongs.forEach((Q, i) => { S += (sau[i] % 2 ? -1 : 1) * Math.abs(dt(Q)); }); if (K.hop) S = NaN;
      vongs.forEach((Q, i) => { if (sau[i] % 2) return; const lo = vongs.filter((Z, j) => sau[j] === sau[i] + 1 && trong2(p2(Z[0]), Q));
        A.push({ q: Q.slice(), lo: lo.map(z => z.slice()), n: mul(n, -1), fill: VANG_NEN, canh: Q.map(() => 'luon'), vien: VANG }); B.push({ q: Q.slice(), lo: lo.map(z => z.slice()), n, fill: VANG_NEN, canh: Q.map(() => 'luon'), vien: VANG }); });
    } else if (U.length >= 3) { const c = tb(U), e1 = nv(sub(U[0], c)), e2 = crs(n, e1); U.sort((a, b) => Math.atan2(dot(sub(a, c), e2), dot(sub(a, c), e1)) - Math.atan2(dot(sub(b, c), e2), dot(sub(b, c), e1)));
      for (let i = 0; i < U.length; i++) S += len(crs(sub(U[i], c), sub(U[(i + 1) % U.length], c))) / 2;
      A.push({ q: U.slice(), n: mul(n, -1), fill: VANG_NEN, canh: U.map(() => 'luon'), vien: VANG }); B.push({ q: U.slice(), n, fill: VANG_NEN, canh: U.map(() => 'luon'), vien: VANG }); }
    const dA = mul(n, tach), dB = mul(n, -tach);
    return { mats: A.map(m => Object.assign(m, { q: m.q.map(p => add(p, dA)), lo: m.lo ? m.lo.map(z => z.map(p => add(p, dA))) : undefined })).concat(B.map(m => Object.assign(m, { q: m.q.map(p => add(p, dB)), lo: m.lo ? m.lo.map(z => z.map(p => add(p, dB))) : undefined }))), dA, dB, S };
  }

  /* ================= 5. QUAY TẠO KHỐI TRÒN XOAY ================= */
  const HP = {
    hcn: { ten: 'Hình chữ nhật → hình TRỤ', q: [[0, 0], [0.9, 0], [0.9, 1.5], [0, 1.5]], nhan: ['O', 'A', 'B', "O'"] },
    tgv: { ten: 'Tam giác vuông → hình NÓN', q: [[0, 0], [1, 0], [0, 1.6]], nhan: ['O', 'A', 'S'] },
    thang: { ten: 'Hình thang vuông → hình NÓN CỤT', q: [[0, 0], [1, 0], [0.55, 1.2], [0, 1.2]], nhan: ['O', 'A', 'B', "O'"] },
    nua: { ten: 'Nửa hình tròn → MẶT CẦU', q: Array.from({ length: 25 }, (_, i) => { const t = -Math.PI / 2 + Math.PI * i / 24; return [Math.cos(t), Math.sin(t) + 1]; }), nhan: null },
    tgx: { ten: 'Tam giác có cạnh trên trục → 2 hình nón chung đáy', q: [[0, 0], [0.9, 0.7], [0, 1.6]], nhan: ['B', 'A', 'C'] }
  };
  function quayTX(hp, phi) {
    const q = hp.q, mats = [], g0c = [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length], N = Math.max(2, Math.ceil(phi / (Math.PI / 18))), pt = (r, z, g) => [r * Math.cos(g), r * Math.sin(g), z];
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if (a[0] < 1e-9 && b[0] < 1e-9) continue;      // cạnh nằm trên trục không tạo mặt
      for (let j = 0; j < N; j++) { const g0 = phi * j / N, g1 = phi * (j + 1) / N, Q = [pt(a[0], a[1], g0), pt(b[0], b[1], g0), pt(b[0], b[1], g1), pt(a[0], a[1], g1)].filter((p, k, arr) => arr.findIndex(z => len(sub(z, p)) < 1e-9) === k);
        if (Q.length >= 3) { const gm = (g0 + g1) / 2, trong = [g0c[0] * Math.cos(gm), g0c[0] * Math.sin(gm), g0c[1]]; let n = phap(Q); if (dot(n, sub(tb(Q), trong)) < 0) n = mul(n, -1); mats.push({ q: Q, n, fill: XANH + '0.20)', canh: Q.map(() => 'an') }); } } }
    return mats;
  }

  /* ================= 6. KÉO ĐỈNH GIỮ TÍNH CHẤT ================= */
  const DAY_KD = [['hbh', 'Hình bình hành'], ['hcn', 'Hình chữ nhật'], ['vuong', 'Hình vuông'], ['thoi', 'Hình thoi'], ['thang', 'Hình thang (AB ∥ CD)'], ['tgdeu', 'Tam giác đều'], ['tgvuong', 'Tam giác vuông tại A'], ['tuy', 'Tứ giác tuỳ ý']];
  const KIEU_KD = [['chop_vg', 'Chóp, SA ⊥ đáy'], ['chop_tam', 'Chóp, chân đường cao tại tâm đáy'], ['chop_tuy', 'Chóp, đỉnh S tuỳ ý'], ['lt_dung', 'Lăng trụ đứng'], ['lt_xien', 'Lăng trụ xiên']];
  function kdMoi(dayK) {
    if (dayK === 'tgdeu') return day(3, 1).map(p => p.slice());
    if (dayK === 'tgvuong') return [[-0.6, -0.6, 0], [0.9, -0.6, 0], [-0.6, 0.8, 0]];
    if (dayK === 'vuong') return [[-0.7, -0.7, 0], [0.7, -0.7, 0], [0.7, 0.7, 0], [-0.7, 0.7, 0]];
    if (dayK === 'hcn') return [[-0.9, -0.55, 0], [0.9, -0.55, 0], [0.9, 0.55, 0], [-0.9, 0.55, 0]];
    if (dayK === 'thoi') return [[-1, 0, 0], [0, -0.6, 0], [1, 0, 0], [0, 0.6, 0]];
    if (dayK === 'thang') return [[-1, -0.6, 0], [1, -0.6, 0], [0.5, 0.6, 0], [-0.5, 0.6, 0]];
    if (dayK === 'tuy') return [[-0.9, -0.6, 0], [0.8, -0.7, 0], [1, 0.6, 0], [-0.5, 0.7, 0]];
    return [[-1, -0.5, 0], [0.7, -0.5, 0], [1, 0.5, 0], [-0.7, 0.5, 0]];      // hình bình hành
  }
  function kdRang(B, i, p, dayK) {      // kéo đỉnh i của đáy tới p (mặt z=0) – giữ đúng tính chất
    const b = B.map(q => q.slice()); p = [p[0], p[1], 0];
    const n = b.length, quayQuanh = (O, s0, s1) => { const v0 = sub(s0, O), v1 = sub(s1, O), L0 = len(v0) || 1, k = len(v1) / L0, g = Math.atan2(v1[1], v1[0]) - Math.atan2(v0[1], v0[0]), c = Math.cos(g), s = Math.sin(g);
      return b.map(q => { const v = sub(q, O); return [O[0] + k * (v[0] * c - v[1] * s), O[1] + k * (v[0] * s + v[1] * c), 0]; }); };
    if (dayK === 'tuy') { b[i] = p; return b; }
    if (dayK === 'tgdeu' || dayK === 'vuong') return quayQuanh(tb(b), b[i], p);
    if (dayK === 'tgvuong') { if (i === 0) { const d = sub(p, b[0]); return b.map(q => add(q, d)); }      // kéo A: tịnh tiến
      const A = b[0], j = i === 1 ? 2 : 1, u = nv(sub(p, A)), Lj = len(sub(b[j], A)), w = [-u[1], u[0], 0], s = dot(sub(b[j], A), w) >= 0 ? 1 : -1; b[i] = p; b[j] = add(A, mul(w, s * Lj)); return b; }
    if (dayK === 'hbh') { b[i] = p; if (i === 2) b[3] = add(b[0], sub(b[2], b[1])); else b[2] = add(b[1], sub(b[3], b[0])); return b; }
    if (dayK === 'hcn') { if (i <= 1) { const W2 = len(sub(b[3], b[0])); b[i] = p; const u = nv(sub(b[1], b[0])), w = [-u[1], u[0], 0]; b[3] = add(b[0], mul(w, W2)); b[2] = add(b[1], mul(w, W2)); }
      else { const u = nv(sub(b[1], b[0])), w = [-u[1], u[0], 0], W2 = Math.max(0.15, dot(sub(p, b[0]), w)); b[3] = add(b[0], mul(w, W2)); b[2] = add(b[1], mul(w, W2)); } return b; }
    if (dayK === 'thoi') { const O = tb(b); if (i === 0 || i === 2) { b[i] = p; b[(i + 2) % 4] = sub(mul(O, 2), p); const u = nv(sub(b[2], b[0])), w = [-u[1], u[0], 0], h = len(sub(b[1], O)); b[1] = sub(O, mul(w, h)); b[3] = add(O, mul(w, h)); }
      else { const u = nv(sub(b[2], b[0])), w = [-u[1], u[0], 0], h = Math.max(0.1, Math.abs(dot(sub(p, O), w))), s = i === 1 ? -1 : 1, sg = Math.sign(dot(sub(p, O), w)) || s; b[i] = add(O, mul(w, h * sg)); b[(i + 2) % 4] = sub(O, mul(w, h * sg)); } return b; }
    if (dayK === 'thang') { const dCD = len(sub(b[2], b[3]));
      if (i <= 1) { b[i] = p; const u = nv(sub(b[1], b[0])); b[2] = add(b[3], mul(u, dCD)); }
      else if (i === 3) { b[3] = p; const u = nv(sub(b[1], b[0])); b[2] = add(b[3], mul(u, dCD)); }
      else { const u = nv(sub(b[1], b[0])), t = dot(sub(p, b[3]), u); b[2] = add(b[3], mul(u, Math.max(0.1, t))); } return b; }
    b[i] = p; return b;
  }
  function kdKhoi(st) {      // → {P, F} từ trạng thái kéo đỉnh
    const B = st.B, n = B.length, N = B.map((_, i) => DINH[i]), P = {}, F = [];
    B.forEach((p, i) => P[N[i]] = p);
    if (/^chop/.test(st.kieu)) {
      const H = st.kieu === 'chop_vg' ? B[0] : st.kieu === 'chop_tam' ? tb(B) : [st.S[0], st.S[1], 0];
      P.S = [H[0], H[1], st.h]; if (st.kieu !== 'chop_vg') P.H = [H[0], H[1], 0];
      F.push({ v: N.slice() }); N.forEach((a, i) => F.push({ v: [a, N[(i + 1) % n], 'S'] }));
    } else { const v = st.kieu === 'lt_dung' ? [0, 0, st.h] : [st.v[0], st.v[1], st.h]; N.forEach((a, i) => P[a + "'"] = add(B[i], v)); F.push({ v: N.slice() }, { v: N.map(a => a + "'") }); N.forEach((a, i) => { const j = (i + 1) % n; F.push({ v: [a, N[j], N[j] + "'", a + "'"] }); }); }
    const G = tb(Object.values(P)); F.forEach(f => { const q = f.v.map(k => P[k]); if (dot(phap(q), sub(tb(q), G)) < 0) f.v.reverse(); });
    return { P, F };
  }
  function kdMoTa(st) {
    const B = st.B, d2 = (a, b) => len(sub(a, b)), f = v => (Math.round(v * 100) / 100).toString().replace('.', ',');
    const t = { hbh: 'ABCD là hình bình hành: AB ∥ CD, AD ∥ BC', hcn: 'ABCD là hình chữ nhật: 4 góc vuông', vuong: 'ABCD là hình vuông', thoi: 'ABCD là hình thoi: AC ⊥ BD', thang: 'ABCD là hình thang: AB ∥ CD', tgdeu: 'ABC đều', tgvuong: 'ABC vuông tại A', tuy: 'Tứ giác tuỳ ý' }[st.day];
    const k = { chop_vg: 'SA ⊥ (đáy)', chop_tam: 'SH ⊥ (đáy), H là tâm đáy', chop_tuy: 'SH ⊥ (đáy), H tuỳ ý', lt_dung: 'cạnh bên ⊥ đáy', lt_xien: 'cạnh bên song song, bằng nhau' }[st.kieu];
    return `${t} · ${k} · AB = ${f(d2(B[0], B[1]))}, AC = ${f(d2(B[0], B[2]))}, chiều cao h = ${f(st.h)}`;
  }

  /* ================= 7. CỬA SỔ ================= */
  function moHinh() {
    const T = W.CCToan174; if (!T || !T._cuaSo) return;
    const w = T._cuaSo('cs175mh', '🧊 Mô hình 3D động', 860); if (!w) return;
    w.classList.add('oxy', 'mh'); const th = w.querySelector('.cs-than');
    const S = { che: 'cat', m: 'lapphuong', az: 0.55, el: 0.42, k: 1, tach: 0.35, catKieu: 'ngang', catGoc: 0, catNg: 35, catVT: 0, t3d: null, t: 0, hp: 'hcn', phi: 0, chay: false, toc: 60,
      kd: { day: 'hbh', kieu: 'chop_vg', B: kdMoi('hbh'), h: 1.4, S: [0, 0], v: [0.4, 0.3] }, keo: null };
    th.innerHTML = `<div class="o-trai">
        <div class="mh-tab">${[['cat', '🔪 Cắt đôi'], ['trai', '📐 Trải phẳng'], ['quay', '🌀 Quay tròn xoay'], ['kd', '✋ Kéo đỉnh']].map(([k, t]) => `<button data-mc="${k}">${t}</button>`).join('')}</div>
        <div class="mh-dk"></div><div class="o-kq mh-kq"></div></div>
      <div class="o-phai"><canvas></canvas><div class="o-zoom"><button data-mz="+">＋</button><button data-mz="-">－</button><button data-mz="0" title="Về góc nhìn ban đầu">⟲</button></div><small class="mh-goi">Kéo vùng trống để xoay · lăn chuột / chụm 2 ngón để phóng to</small></div>`;
    const cv = th.querySelector('canvas'), dk = th.querySelector('.mh-dk'), kq = th.querySelector('.mh-kq');
    let Wc = 540, Hc = 470; cv.width = Wc * 2; cv.height = Hc * 2; cv.style.width = Wc + 'px'; cv.style.height = Hc + 'px';
    // bản 179: cửa sổ kéo to / nhỏ ở các góc → khung hình 3D co giãn theo
    w._coGian = () => { const tr = th.querySelector('.o-trai'), cs = getComputedStyle(th), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      const canh = tr && tr.offsetTop === th.querySelector('.o-phai').offsetTop;      // 2 cột nằm cạnh nhau
      const rong = Math.max(260, (th.clientWidth - pad) - (canh ? tr.offsetWidth + 12 : 0)), cao = Math.max(220, w.clientHeight - (w.querySelector('.cs-dau').offsetHeight || 40) - 46 - (canh ? 0 : (tr ? tr.offsetHeight : 0)));
      const nW = Math.round(rong), nH = Math.round(Math.min(cao, W.innerHeight)); if (nW === Wc && nH === Hc) return; Wc = nW; Hc = nH;
      cv.width = Wc * 2; cv.height = Hc * 2; cv.style.width = Wc + 'px'; cv.style.height = Hc + 'px'; ve(); };
    let K = lamKhoi(S.m), TP = null;
    const chon = (ten, ds, gt) => `<select data-mo="${ten}">${ds.map(([k, t]) => `<option value="${k}"${k === gt ? ' selected' : ''}>${t}</option>`).join('')}</select>`;
    const thanh = (ten, nhan, a, b, buoc, gt) => `<label class="mh-sl"><span>${nhan} <b data-gt="${ten}">${gt}</b></span><input type="range" data-mo="${ten}" min="${a}" max="${b}" step="${buoc}" value="${gt}"></label>`;
    function veDK() {
      th.querySelectorAll('[data-mc]').forEach(b => b.classList.toggle('on', b.dataset.mc === S.che));
      const ds = S.che === 'trai' ? KHOI.filter(k => !KHONG_TRAI.has(k[0])) : KHOI;
      if (S.che === 'cat') { const ten = Object.keys(lamKhoi(S.m).P).filter(t => tenHien(t) && !/^O/.test(t)), tg = S.t3d || ten.slice(0, 3);
        const nem = /^nem/.test(S.m), kieuCat = (nem ? [['ssAB', S.m === 'nem2' ? "Song song với mặt (ABB'A') – tính tích phân" : 'Song song với mặt phẳng đứng qua AB – tính tích phân'], ['vgAB', 'Vuông góc với đường kính AB – tính tích phân']] : [])
          .concat([['ngang', 'Song song với đáy (mặt phẳng ngang)'], ['doc', K.truc && K.truc[0] ? 'Thẳng đứng – vuông góc / chứa trục (xoay được)' : 'Thẳng đứng / chứa trục – mặt chéo (xoay được)'], ['xien', 'Mặt phẳng xiên (chỉnh góc nghiêng)']]).concat(laCong(S.m) ? [] : [['3dinh', 'Qua 3 đỉnh tự chọn']]);
        if (!kieuCat.some(z => z[0] === S.catKieu)) S.catKieu = kieuCat[0][0];
        dk.innerHTML = chon('m', ds, S.m) + chon('catKieu', kieuCat, S.catKieu)
        + (S.catKieu === '3dinh' && !laCong(S.m) ? `<div class="o-nut">Qua ${[0, 1, 2].map(i => `<select data-mo="t3d${i}">${ten.map(t => `<option${t === tg[i] ? ' selected' : ''}>${t}</option>`).join('')}</select>`).join('')}</div>` : '')
        + (S.catKieu === 'doc' || S.catKieu === 'xien' ? thanh('catGoc', 'Hướng mặt cắt (°)', 0, 180, 1, S.catGoc) : '') + (S.catKieu === 'xien' ? thanh('catNg', 'Góc nghiêng so với đáy (°)', 5, 85, 1, S.catNg) : '')
        + (S.catKieu !== '3dinh' ? thanh('catVT', 'Vị trí mặt cắt (%)', -90, 90, 1, S.catVT) : '') + thanh('tach', 'Tách 2 nửa', 0, 1.2, 0.05, S.tach) + (/^nem/.test(S.m) ? thanh('nemGoc', 'Góc nêm α (°)', 15, 75, 1, NEM_GOC) : '') + (S.m === 'tru2xien' ? thanh('truGoc', 'Góc giữa 2 trục φ (°)', 30, 90, 1, TRU_GOC) : '') + (XOAY360.has(S.m) ? '<div class="mh-goi2">🔄 Kéo vùng trống để xoay hình tự do 360°.</div>' : ''); }
      else if (S.che === 'trai') dk.innerHTML = chon('m', ds, ds.some(k => k[0] === S.m) ? S.m : 'lapphuong') + thanh('t', 'Mở', 0, 100, 1, Math.round(S.t * 100)) + `<div class="o-nut"><button data-mb="mo" class="chinh">▶ Mở dần</button><button data-mb="gap">◀ Gấp lại</button><button data-mb="tren" title="Nhìn thẳng từ trên xuống">⬇ Nhìn từ trên</button></div>`;
      else if (S.che === 'quay') dk.innerHTML = chon('hp', Object.entries(HP).map(([k, o]) => [k, o.ten]), S.hp) + thanh('phi', 'Góc quay', 0, 360, 1, Math.round(S.phi)) + thanh('toc', 'Tốc độ (°/giây)', 10, 180, 5, S.toc)
        + `<div class="o-nut"><button data-mb="chay" class="chinh">${S.chay ? '⏸ Dừng' : '▶ Quay'}</button><button data-mb="0">↺ Về 0°</button><button data-mb="360">⟳ 360°</button></div>`;
      else dk.innerHTML = chon('kdDay', DAY_KD, S.kd.day) + chon('kdKieu', KIEU_KD, S.kd.kieu) + `<div class="mh-goi2">Kéo các đỉnh <b>A, B, C, D</b> (trên mặt đáy), kéo <b>S</b> / đỉnh mặt trên lên xuống để đổi chiều cao${S.kd.kieu === 'chop_tuy' || S.kd.kieu === 'lt_xien' ? ', kéo ngang để dời chân đường cao' : ''}.</div>`;
      if (S.che === 'trai' && KHONG_TRAI.has(S.m)) S.m = 'lapphuong';
      K = lamKhoi(S.m); TP = null; ve();
    }
    function ve(xc, op) {
      if (!(xc && xc.setTransform)) { xc = null; op = null; } const x = xc || cv.getContext('2d'), kk = op ? op.k : 2; x.setTransform(kk, 0, 0, kk, 0, 0); if (!op || !op.trong) { x.fillStyle = '#fff'; x.fillRect(0, 0, Wc, Hc); }
      const kc = { width: Wc, height: Hc };
      let cam;
      if (S.che === 'trai') { TP = TP || cayTrai(K); cam = vua(kc, S.az, S.el, traiPhang(K, TP, 0).concat(traiPhang(K, TP, 1)).flatMap(m => m.q), S.k); }
      else if (S.che === 'quay') { const pts = []; HP[S.hp].q.forEach(q => { for (let g = 0; g < 360; g += 30) pts.push([q[0] * Math.cos(g * Math.PI / 180), q[0] * Math.sin(g * Math.PI / 180), q[1]]); pts.push([0, 0, q[1] + 0.5], [0, 0, q[1] - 0.4]); }); cam = vua(kc, S.az, S.el, pts, S.k * 0.92); }
      else if (S.che === 'kd') { if (!S.keo || S.keo.xoay || !S.camKD) { const KD0 = kdKhoi(S.kd); S.camKD = vua(kc, S.az, S.el, Object.values(KD0.P).concat(Object.values(KD0.P).map(p => mul(p, 1.25))), S.k * 0.85); } cam = S.camKD; }
      else { const pts = Object.values(K.P).concat(K.ma ? Object.values(K.ma.P) : []).flatMap(p => [add(p, [0, 0, 0.9]), add(p, [0, 0, -0.9]), add(p, [0.6, 0.6, 0]), add(p, [-0.6, -0.6, 0])]); cam = vua(kc, S.az, S.el, pts, S.k * 1.1); }
      if (S.che === 'cat') {
        const zs = Object.values(K.P).map(p => p[2]), z0 = Math.min(...zs), z1 = Math.max(...zs), g = S.catGoc * Math.PI / 180;
        const ng = S.catNg * Math.PI / 180, tamK = tb(Object.entries(K.P).filter(([t]) => !/^O/.test(t)).map(([, p]) => p));
        let n = S.catKieu === 'ngang' ? [0, 0, 1] : S.catKieu === 'ssAB' ? [0, 1, 0] : S.catKieu === 'vgAB' ? [1, 0, 0] : S.catKieu === 'doc' ? [Math.cos(g), Math.sin(g), 0] : [Math.sin(ng) * Math.cos(g), Math.sin(ng) * Math.sin(g), Math.cos(ng)], d;
        if (S.catKieu === '3dinh' && !laCong(S.m)) { const ten = Object.keys(K.P).filter(t => tenHien(t) && !/^O/.test(t)), tg = (S.t3d || ten.slice(0, 3)).map(t => K.P[t]);
          const c3 = crs(sub(tg[1], tg[0]), sub(tg[2], tg[0])); if (len(c3) < 1e-9) { kq.innerHTML = '<span class="loi">3 đỉnh thẳng hàng – chọn 3 đỉnh khác.</span>'; veCanh(x, cam, K.F.map(f => ({ q: f.v.map(k => K.P[k]), n: phap(f.v.map(k => K.P[k])) })), []); return; } n = nv(c3); d = dot(n, tg[0]); }
        else { n = nv(n); const pr = Object.values(K.P).map(p => dot(n, p)), a = Math.min(...pr), b = Math.max(...pr); d = (a + b) / 2 + (S.catVT / 100) * (b - a) / 2; }
        const r = catDoi(K, n, d, S.tach), nh = [], dich = p => add(p, dot(n, p) - d >= -1e-9 ? r.dA : r.dB);
        Object.entries(K.P).forEach(([t, p]) => { if (!tenHien(t)) return; nh.push([t, dich(p)]); });
        if (K.ma) { const rm = catDoi(K.ma, n, d, S.tach); veMa(x, cam, rm.mats.filter(m => !m.vien)); }
        const che = K.trong ? (p => { for (let t = 0.025; t < 4.5; t += 0.025) { const pt = add(p, mul(cam.C, t)); for (const [dh, sg] of [[r.dA, 1], [r.dB, -1]]) { const q = sub(pt, dh); if (sg * (dot(n, q) - d) >= 0 && K.trong(q)) return true; } } return false; }) : null;
        veCanh(x, cam, r.mats, nh, { che });
        if (K.truc && (S.m === 'elip_xuyen' || S.m === 'cau_xuyen')) { x.save(); x.strokeStyle = '#c62828'; x.lineWidth = 1; x.setLineDash([10, 3, 2, 3]); x.beginPath(); for (let i = 0; i <= 64; i++) { const p = cam.P(dich(mul(K.truc, -1.75 + 3.5 * i / 64))); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke(); x.restore(); }
        if (K.chom) { const { R: R0, a: a0 } = K.chom, rr = Math.sqrt(R0 * R0 - a0 * a0), hg = nv([cam.R[0], cam.R[1], 0]), T0 = [0, 0, R0], O0 = [0, 0, a0], Q0 = [rr * hg[0], rr * hg[1], a0], M0 = [0, 0, 0];
          x.save(); x.strokeStyle = NAVY; x.lineWidth = 1.1; x.setLineDash([]); x.font = 'italic 16px "Times New Roman",serif'; x.fillStyle = NAVY; x.textAlign = 'center'; x.textBaseline = 'middle';
          [[O0, T0, 'h', [-10, 0]], [O0, Q0, 'a', [0, -10]], [M0, Q0, 'r', [6, 10]]].forEach(([A0, B0, t, o]) => { const a = cam.P(dich(A0)), b = cam.P(dich(B0)); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); x.lineWidth = 3; x.strokeStyle = '#fff'; x.strokeText(t, (a[0] + b[0]) / 2 + o[0], (a[1] + b[1]) / 2 + o[1]); x.fillText(t, (a[0] + b[0]) / 2 + o[0], (a[1] + b[1]) / 2 + o[1]); x.lineWidth = 1.1; x.strokeStyle = NAVY; });
          x.restore(); }
        const moTaTruc = () => { const c = Math.abs(dot(n, K.truc)); return c > 0.999 ? 'vuông góc với trục – là ' + (/xuyen|khoet/.test(S.m) ? 'hình vành khuyên' : 'hình tròn') : c < 1e-6 ? (Math.abs(d) < 1e-3 ? 'chứa trục' : 'song song với trục') : 'xiên so với trục'; };
        const nemCT = /^nem/.test(S.m) && (S.catKieu === 'ssAB' || S.catKieu === 'vgAB') ? (S.catKieu === 'ssAB' ? (S.m === 'nem2' ? "<br>Mặt cắt cách (ABB'A') một khoảng y là <b>hình chữ nhật</b>: S(y) = 2√(R² − y²)·(R − y)·tanα → V = ∫₀ᴿ S(y)dy = (π/2 − ⅔)R³tanα." : '<br>Mặt cắt cách mặt phẳng đứng qua AB một khoảng y là <b>hình chữ nhật</b>: S(y) = 2y·√(R² − y²)·tanα → V = ∫₀ᴿ S(y)dy = ⅔R³tanα.')
          : (S.m === 'nem2' ? '<br>Mặt cắt vuông góc AB tại hoành độ x là <b>hình thang vuông</b>: S(x) = √(R² − x²)·(R·tanα − ½√(R² − x²)·tanα) → V = ∫₋ᴿᴿ S(x)dx.' : '<br>Mặt cắt vuông góc AB tại hoành độ x là <b>tam giác vuông</b>: S(x) = ½(R² − x²)·tanα → V = ∫₋ᴿᴿ S(x)dx = ⅔R³tanα.')) : '';
        kq.innerHTML = `Mặt cắt (tô vàng) ${S.catKieu === 'ssAB' ? (S.m === 'nem2' ? "song song với mặt (ABB'A')" : 'song song với mặt phẳng đứng qua AB') : S.catKieu === 'vgAB' ? 'vuông góc với đường kính AB' : K.truc && K.truc[0] && S.catKieu !== '3dinh' ? moTaTruc() : S.catKieu === '3dinh' ? 'qua ' + (S.t3d || []).join(', ') : S.catKieu === 'ngang' ? 'song song với đáy' : S.catKieu === 'doc' ? (laCong(S.m) ? 'chứa trục – là ' + (S.m === 'tru' ? 'hình chữ nhật' : S.m === 'non' ? 'tam giác cân' : S.m === 'noncut' ? 'hình thang cân' : S.m === 'cau' ? 'hình tròn lớn' : /^nem/.test(S.m) ? 'tam giác vuông (vuông góc với đường kính đáy)' : 'mặt cắt qua trục') : 'thẳng đứng qua tâm') : 'xiên'}.<br>${isNaN(r.S) ? 'Mặt cắt gồm các phần chồng lên nhau của 2 khối.' : 'Diện tích mặt cắt ≈ ' + (Math.round(r.S * 1000) / 1000).toString().replace('.', ',') + ' (đơn vị mô hình).'}${nemCT}${CT_KHOI[S.m] ? `<br>📌 Bí kíp: <b>${CT_KHOI[S.m]}</b>` : ''}`;
      } else if (S.che === 'trai') {
        TP = TP || cayTrai(K); const ms = traiPhang(K, TP, S.t), nh = [];
        ms.forEach(m => m.ten.forEach((t, i) => { if (tenHien(t)) nh.push([t, m.q[i]]); }));
        veCanh(x, cam, ms, nh, { haiMat: S.t > 0.02 });
        kq.innerHTML = S.t >= 0.999 ? `✅ Hình khai triển của <b>${(KHOI.find(k => k[0] === S.m) || [])[1]}</b> gồm ${K.F.filter(f => !f.tron).length + (/tru|non/.test(S.m) ? (S.m === 'tru' ? 3 : S.m === 'non' ? 2 : 3) : 0)} mảnh${/tru/.test(S.m) ? ': 1 hình chữ nhật + 2 hình tròn' : S.m === 'non' ? ': 1 hình quạt + 1 hình tròn' : S.m === 'noncut' ? ': 1 hình vành khuyên (quạt) + 2 hình tròn' : ''}.` : `Đang mở ${Math.round(S.t * 100)}% – kéo thanh "Mở" hoặc bấm ▶ Mở dần.`;
      } else if (S.che === 'quay') {
        const hp = HP[S.hp], phi = S.phi * Math.PI / 180, ms = quayTX(hp, phi), zs = hp.q.map(q => q[1]), z0 = Math.min(...zs), z1 = Math.max(...zs);
        const hinh = g => hp.q.map(q => [q[0] * Math.cos(g), q[0] * Math.sin(g), q[1]]);
        ms.push({ q: hinh(phi), n: [-Math.sin(phi), Math.cos(phi), 0], fill: XANH + '0.70)', canh: hp.q.map(() => 'luon'), vien: NAVY });
        veCanh(x, cam, ms, []);
        // hình ban đầu (nét đứt) + trục + cung góc
        x.setLineDash([5, 4]); x.strokeStyle = '#607d8b'; x.lineWidth = 1; x.beginPath(); hinh(0).map(cam.P).forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.stroke(); x.setLineDash([]);
        const a = cam.P([0, 0, z0 - 0.35]), b = cam.P([0, 0, z1 + 0.45]); x.strokeStyle = '#c62828'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
        const g = Math.atan2(b[1] - a[1], b[0] - a[0]); x.fillStyle = '#c62828'; x.beginPath(); x.moveTo(b[0], b[1]); x.lineTo(b[0] - 10 * Math.cos(g - 0.35), b[1] - 10 * Math.sin(g - 0.35)); x.lineTo(b[0] - 10 * Math.cos(g + 0.35), b[1] - 10 * Math.sin(g + 0.35)); x.fill();
        x.font = 'italic 15px "Times New Roman",serif'; x.textAlign = 'left'; x.fillText('trục', b[0] + 8, b[1] + 6);
        // đường đi của các đỉnh (cung tròn)
        hp.q.forEach(q => { if (q[0] < 1e-9) return; x.strokeStyle = '#1565c0'; x.lineWidth = 1; const N = 60; for (let i = 0; i < N; i++) { const g0 = phi * i / N, g1 = phi * (i + 1) / N, p0 = [q[0] * Math.cos(g0), q[0] * Math.sin(g0), q[1]], p1 = [q[0] * Math.cos(g1), q[0] * Math.sin(g1), q[1]];
          x.setLineDash(dot(p0, cam.C) < 0 ? [4, 4] : []); const s0 = cam.P(p0), s1 = cam.P(p1); x.beginPath(); x.moveTo(s0[0], s0[1]); x.lineTo(s1[0], s1[1]); x.stroke(); } x.setLineDash([]); });
        if (hp.nhan) { x.font = 'italic bold 15px "Times New Roman",serif'; hp.nhan.forEach((t, i) => { const q = hp.q[i], p = cam.P([q[0] * Math.cos(phi), q[0] * Math.sin(phi), q[1]]); x.fillStyle = NAVY; x.fillText(t, p[0] + 6, p[1] - 6); }); }
        x.font = 'bold 15px "Be Vietnam Pro",Arial'; x.fillStyle = '#c62828'; x.textAlign = 'left'; x.fillText(`Góc quay: ${Math.round(S.phi)}°`, 14, 24);
        kq.innerHTML = `${hp.ten}. ${S.phi >= 359.5 ? '✅ Quay đủ 1 vòng (360°) → được khối tròn xoay.' : 'Kéo thanh hoặc bấm ▶ Quay.'}`;
      } else {
        const KD = kdKhoi(S.kd), ms = KD.F.map(f => ({ q: f.v.map(k => KD.P[k]), n: phap(f.v.map(k => KD.P[k])), canh: f.v.map(() => 'thuong') })), nh = Object.entries(KD.P).filter(([t]) => tenHien(t));
        veCanh(x, cam, ms, nh);
        const H = KD.P.H || (S.kd.kieu === 'chop_vg' ? null : null); if (KD.P.H) { const a = cam.P(KD.P.S), b = cam.P(KD.P.H); x.setLineDash([5, 4]); x.strokeStyle = NAVY; x.lineWidth = 1; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); x.setLineDash([]); }
        S.cam = cam; S.KD = KD;
        kq.innerHTML = kdMoTa(S.kd);
      }
      S.cam = cam;
    }
    // ----- điều khiển -----
    th.addEventListener('click', e => {
      const c = e.target.closest('[data-mc]'); if (c) { S.che = c.dataset.mc; S.chay = false; S.az = 0.55; S.el = S.che === 'quay' ? 0.3 : 0.42; S.k = 1; S.camKD = null; veDK(); return; }
      const z = e.target.closest('[data-mz]'); if (z) { if (z.dataset.mz === '0') { S.az = 0.55; S.el = 0.42; S.k = 1; } else S.k *= z.dataset.mz === '+' ? 1.15 : 1 / 1.15; ve(); return; }
      const b = e.target.closest('[data-mb]'); if (!b) return; const k = b.dataset.mb;
      if (k === 'mo' || k === 'gap') hoatHinh(k === 'mo' ? 1 : 0);
      else if (k === 'tren') { S.el = 1.5; S.az = -Math.PI / 2; ve(); }
      else if (k === 'chay') { S.chay = !S.chay; if (S.chay && S.phi >= 359.5) S.phi = 0; b.textContent = S.chay ? '⏸ Dừng' : '▶ Quay'; if (S.chay) lap(); }
      else if (k === '0' || k === '360') { S.phi = +k; capNhatThanh(); ve(); }
    });
    th.addEventListener('input', e => { const i = e.target.closest('[data-mo]'); if (!i) return; const k = i.dataset.mo, v = i.value;
      if (k === 'm') { S.m = v; K = lamKhoi(v); TP = null; S.t3d = null; if (/^nem/.test(v)) { S.az = 1.2; S.el = 0.85; S.catKieu = v === 'nem2' ? 'ssAB' : 'vgAB'; S.catVT = 0; } else if (S.catKieu === 'ssAB' || S.catKieu === 'vgAB') S.catKieu = 'ngang';
        if (v === 'elip_xuyen' || v === 'cau_xuyen') { S.catKieu = 'doc'; S.catGoc = 0; S.catVT = 0; S.az = -1.1; S.el = 0.38; }
        if (v === 'chom') { S.tach = 0; S.catVT = 0; } if (S.che === 'cat') { veDK(); return; } } else if (k === 'catKieu') { S.catKieu = v; veDK(); return; } else if (/^t3d\d$/.test(k)) { const ten = Object.keys(K.P).filter(t => tenHien(t) && !/^O/.test(t)); S.t3d = S.t3d || ten.slice(0, 3); S.t3d[+k[3]] = v; } else if (k === 'hp') S.hp = v;
      else if (k === 'kdDay') { S.kd.day = v; S.kd.B = kdMoi(v); } else if (k === 'kdKieu') { S.kd.kieu = v; veDK(); return; }
      else if (k === 't') S.t = +v / 100; else if (k === 'nemGoc') { NEM_GOC = +v; K = lamKhoi(S.m); } else if (k === 'truGoc') { TRU_GOC = +v; K = lamKhoi(S.m); } else S[k] = +v;
      const g = th.querySelector(`[data-gt="${k}"]`); if (g) g.textContent = v; ve(); });
    const capNhatThanh = () => { ['phi', 't'].forEach(k => { const i = th.querySelector(`input[data-mo="${k}"]`), g = th.querySelector(`[data-gt="${k}"]`), v = k === 't' ? Math.round(S.t * 100) : Math.round(S.phi); if (i) i.value = v; if (g) g.textContent = v; }); };
    let hen = 0;
    function hoatHinh(dich) { cancelAnimationFrame(hen); const t0 = performance.now(), a = S.t; const buoc = n => { const u = Math.min(1, (n - t0) / 1600); S.t = a + (dich - a) * (0.5 - Math.cos(Math.PI * u) / 2); capNhatThanh(); ve(); if (u < 1 && w.isConnected) hen = requestAnimationFrame(buoc); }; hen = requestAnimationFrame(buoc); }
    function lap() { let tr = performance.now(); const buoc = n => { if (!S.chay || !w.isConnected || S.che !== 'quay') return; S.phi = Math.min(360, S.phi + S.toc * (n - tr) / 1000); tr = n; capNhatThanh(); ve(); if (S.phi >= 360) { S.chay = false; const b = th.querySelector('[data-mb=chay]'); if (b) b.textContent = '▶ Quay'; return; } hen = requestAnimationFrame(buoc); }; hen = requestAnimationFrame(buoc); }
    w._dong = () => { S.chay = false; cancelAnimationFrame(hen); };
    // kéo: xoay hình / kéo đỉnh
    const ngon = new Map(); let d0 = 0, hv = 0;
    const toaDo = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * Wc / r.width, (e.clientY - r.top) * Hc / r.height]; };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); const p = toaDo(e); ngon.set(e.pointerId, p);
      if (ngon.size === 2) { const [a, b] = [...ngon.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); S.keo = null; return; }
      if (S.che === 'kd' && S.cam && S.KD) { let tot = null, dt = 16; Object.entries(S.KD.P).forEach(([t, q]) => { if (t === 'H') return; const s = S.cam.P(q), k = Math.hypot(s[0] - p[0], s[1] - p[1]); if (k < dt) { dt = k; tot = t; } });
        if (tot) { S.keo = { dinh: tot, p0: p, h0: S.kd.h, S0: S.kd.S.slice(), v0: S.kd.v.slice() }; return; } }
      S.keo = { xoay: 1, p0: p, az: S.az, el: S.el }; });
    cv.addEventListener('pointermove', e => { if (!ngon.has(e.pointerId)) return; const p = toaDo(e); ngon.set(e.pointerId, p);
      if (ngon.size === 2 && d0) { const [a, b] = [...ngon.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); S.k *= d / d0; d0 = d; cancelAnimationFrame(hv); hv = requestAnimationFrame(ve); return; }
      const K0 = S.keo; if (!K0) return;
      if (K0.xoay) { S.az = K0.az - (p[0] - K0.p0[0]) * 0.01; const el = K0.el + (p[1] - K0.p0[1]) * 0.01; S.el = S.che === 'cat' && XOAY360.has(S.m) ? Math.atan2(Math.sin(el), Math.cos(el)) : Math.max(0.12, Math.min(1.55, el)); }      // bản 376: một số khối xoay tự do 360°
      else { const cam = S.cam, t = K0.dinh, i = DINH.indexOf(t);
        if (/^[A-H]$/.test(t) && i < S.kd.B.length) S.kd.B = kdRang(S.kd.B, i, cam.matPhang(p[0], p[1], 0), S.kd.day);
        else { const dy = (K0.p0[1] - p[1]) / cam.k / Math.max(0.3, Math.cos(cam.el)), ngang = (S.kd.kieu === 'chop_tuy' && t === 'S') || (S.kd.kieu === 'lt_xien' && /'/.test(t));
          if (ngang && !e.shiftKey && Math.abs(p[0] - K0.p0[0]) > Math.abs(p[1] - K0.p0[1])) { const q = cam.matPhang(p[0], p[1], S.kd.h), q0 = cam.matPhang(K0.p0[0], K0.p0[1], S.kd.h);
            if (t === 'S') S.kd.S = [K0.S0[0] + q[0] - q0[0], K0.S0[1] + q[1] - q0[1]]; else S.kd.v = [K0.v0[0] + q[0] - q0[0], K0.v0[1] + q[1] - q0[1]]; }
          else S.kd.h = Math.max(0.3, Math.min(3, K0.h0 + dy)); } }
      cancelAnimationFrame(hv); hv = requestAnimationFrame(ve); });
    const tha = e => { ngon.delete(e.pointerId); if (ngon.size < 2) d0 = 0; S.keo = null; };
    cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
    cv.addEventListener('wheel', e => { e.preventDefault(); S.k *= e.deltaY > 0 ? 0.9 : 1.1; ve(); }, { passive: false });
    w._anh = () => (W.CCAnhNet ? W.CCAnhNet(Wc, Hc, (x, op) => ve(x, op)) : { src: cv.toDataURL('image/png'), w: cv.width, h: cv.height }); w._S = S;
    veDK();
  }
  W.CCMoHinh175 = { moHinh, veCanh, catDoi, cayTrai, traiPhang, phap, _thu: { lamKhoi, cayTrai, traiPhang, catDoi, kdRang, kdMoi } };
})(window);
