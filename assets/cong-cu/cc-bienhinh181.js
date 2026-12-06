/* =====================================================================
   BẢN 181 – CÔNG CỤ "CÁC PHÉP BIẾN HÌNH"
   • Chọn phép: tịnh tiến, đối xứng trục, đối xứng tâm, đối xứng qua mặt phẳng, vị tự, quay → hiện tuỳ chọn tiếp theo
   • Hình phẳng: điểm, đoạn thẳng, tam giác, đường tròn, tứ giác bất kì, hình vuông, chữ nhật, thang, thoi, elip, parabol,
     hypebol, hình tự vẽ (bấm điểm) – kéo đỉnh, tâm, đầu vectơ trực tiếp trên hình
   • Khối: lập phương, hộp chữ nhật, tứ diện, chóp tứ giác, cầu, trụ, nón – xoay hình 3D, nét khuất vẽ nét đứt
   • Bấm "Thực hiện" → hoạt hình biến hình, ảnh vẽ màu đỏ, toạ độ ảnh (A' B' …), công thức toạ độ của phép biến hình
   ===================================================================== */
(function (W) {
  'use strict';
  const C = W.CC181; if (!C) return;
  const { NAVY, esc, nhan, veCT, buocTruc, vn, dep, docAst, tinhAst, katex } = C;
  const PHEP = [['tt', 'Phép tịnh tiến'], ['dxt', 'Phép đối xứng trục'], ['dxtam', 'Phép đối xứng tâm'], ['dxmp', 'Phép đối xứng qua mặt phẳng'], ['vt', 'Phép vị tự'], ['quay', 'Phép quay']];
  const HINH2 = [['diem', 'Điểm'], ['doan', 'Đoạn thẳng'], ['tg', 'Tam giác'], ['tron', 'Đường tròn'], ['tug', 'Tứ giác bất kì'], ['vuong', 'Hình vuông'], ['hcn', 'Hình chữ nhật'], ['thang', 'Hình thang'], ['thoi', 'Hình thoi'], ['elip', 'Elip'], ['parabol', 'Parabol'], ['hypebol', 'Hypebol'], ['tay', 'Hình tự vẽ (bấm các điểm)']];
  const HINH3 = [['lp', 'Hình lập phương'], ['hop', 'Hình hộp chữ nhật'], ['tdien', 'Tứ diện'], ['chop', 'Hình chóp tứ giác đều'], ['cau', 'Hình cầu'], ['tru', 'Hình trụ'], ['non', 'Hình nón']];
  const so = s => { try { const v = tinhAst(docAst(String(s).trim() || '0')); return isFinite(v) ? v : NaN; } catch (e) { return NaN; } };
  const bo = s => String(s).replace(/[()]/g, '').split(/[;,]/).map(so);
  const d = v => dep(Math.abs(v) < 1e-10 ? 0 : v, true);
  const v3 = { c: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], t: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], k: (a, k) => [a[0] * k, a[1] * k, a[2] * k], vo: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], co: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l: a => Math.hypot(...a) };
  // ma trận quay quanh trục đơn vị u góc g (Rodrigues)
  const quayTruc = (u, g) => { const L = v3.l(u); u = v3.k(u, 1 / L); const c = Math.cos(g), s = Math.sin(g), [x, y, z] = u; return p => [p[0] * (c + x * x * (1 - c)) + p[1] * (x * y * (1 - c) - z * s) + p[2] * (x * z * (1 - c) + y * s), p[0] * (y * x * (1 - c) + z * s) + p[1] * (c + y * y * (1 - c)) + p[2] * (y * z * (1 - c) - x * s), p[0] * (z * x * (1 - c) - y * s) + p[1] * (z * y * (1 - c) + x * s) + p[2] * (c + z * z * (1 - c))]; };
  function bienHinh() {
    const K = C.khung({ id: 'cs181bh', ten: '🔁 Các phép biến hình', rong: 1080, cls: 'bh181', trai: `
      <label class="c-o">Phép biến hình <select data-b="phep">${PHEP.map(p => `<option value="${p[0]}">${p[1]}</option>`).join('')}</select></label>
      <label class="c-o">Hình <select data-b="hinh"><optgroup label="Hình phẳng (Oxy)">${HINH2.map(h => `<option value="${h[0]}">${h[1]}</option>`).join('')}</optgroup><optgroup label="Khối (Oxyz)">${HINH3.map(h => `<option value="${h[0]}">${h[1]}</option>`).join('')}</optgroup></select></label>
      <div class="c181-tuy" data-b="thamhinh"></div>
      <div class="c181-tuy" data-b="thamphep"></div>
      <div class="o-nut"><button data-b="chay" class="chinh">▶ Thực hiện phép biến hình</button><button data-b="lai">↺ Làm lại</button></div>
      <label class="o-ck"><input type="checkbox" data-b="noi" checked> Đường nối điểm – ảnh</label><label class="o-ck"><input type="checkbox" data-b="td" checked> Ghi toạ độ trên hình</label><label class="o-ck"><input type="checkbox" data-b="luoi" checked> Lưới ô vuông</label>
      <div class="c181-goi">Kéo các điểm xanh trên hình để đổi hình, tâm, vectơ. Khối 3D: kéo nền để xoay, lăn chuột phóng to.</div>
      <div class="o-kq c-kq"></div>`, o: [{ k: 'h', ten: 'Hình', w: 640, h: 540, nut: true }] });
    if (!K) return; const { th } = K, kq = th.querySelector('.c-kq'), cv = K.cv.h, b = k => th.querySelector(`[data-b=${k}]`); cv.style.touchAction = 'none';
    const S = { v: { x0: -6, x1: 6, y0: -5, y1: 5 }, t: 0, anim: 0, xong: false, az: -0.6, el: 0.42, zoom: 1, tay: [], keo: null };
    const la3 = () => HINH3.some(h => h[0] === b('hinh').value);
    /* ---------- tham số hình, phép ---------- */
    const MAC = { diem: 'A(1; 2)', doan: 'A(-1; 1), B(2; 3)', tg: 'A(1; 3), B(-1; 1), C(2; 0)', tug: 'A(-1; 1), B(2; 0), C(3; 2), D(0; 3)', vuong: 'A(0; 0), B(2; 0)', hcn: 'A(0; 0), B(3; 0)', thang: 'A(-1; 0), B(3; 0)', thoi: 'A(0; 0), B(2; 0)' };
    function thamHinh() { const h = b('hinh').value; let t = '';
      if (MAC[h]) t = `<label class="c-o">Các đỉnh <input class="c-in" data-th="dinh" value="${MAC[h]}"></label>`;
      if (h === 'hcn') t += `<div class="c181-hang">Chiều rộng AD = <input data-th="p" value="2" style="width:60px"></div>`;
      if (h === 'thang') t += `<div class="c181-hang">Đáy nhỏ DC = <input data-th="p" value="2" style="width:60px"> chiều cao <input data-th="q" value="2" style="width:60px"></div>`;
      if (h === 'thoi') t += `<div class="c181-hang">Góc A (độ) = <input data-th="p" value="60" style="width:60px"></div>`;
      if (h === 'tron') t = `<div class="c181-hang">Tâm K <input data-th="tam" value="(1; 1)" style="width:80px"> bán kính R = <input data-th="r" value="1,5" style="width:60px"></div>`;
      if (h === 'elip') t = `<div class="c181-hang">x²/a² + y²/b² = 1: a = <input data-th="p" value="3" style="width:50px"> b = <input data-th="q" value="2" style="width:50px"></div>`;
      if (h === 'parabol') t = `<label class="c-o">y = <input class="c-in" data-th="ham" value="0,5x^2 - 1"></label>`;
      if (h === 'hypebol') t = `<div class="c181-hang">x²/a² − y²/b² = 1: a = <input data-th="p" value="1,5" style="width:50px"> b = <input data-th="q" value="1" style="width:50px"></div>`;
      if (h === 'tay') t = `<div class="c181-goi">Bấm lên hình để thêm điểm (A, B, C…). <button data-b="xoatay">Xoá các điểm</button> <label class="o-ck"><input type="checkbox" data-th="kin" checked> Nối kín</label></div>`;
      if (h === 'lp') t = `<div class="c181-hang">Đỉnh A <input data-th="goc" value="(0; 0; 0)" style="width:90px"> cạnh a = <input data-th="p" value="2" style="width:50px"></div>`;
      if (h === 'hop') t = `<div class="c181-hang">Đỉnh A <input data-th="goc" value="(0; 0; 0)" style="width:90px"> kích thước <input data-th="p" value="3" style="width:40px">×<input data-th="q" value="2" style="width:40px">×<input data-th="r" value="1,5" style="width:40px"></div>`;
      if (h === 'tdien') t = `<label class="c-o">A, B, C, D <input class="c-in" data-th="dinh" value="(0;0;0), (3;0;0), (0;2;0), (0;0;2)"></label>`;
      if (h === 'chop') t = `<div class="c181-hang">Tâm đáy <input data-th="goc" value="(0; 0; 0)" style="width:90px"> cạnh đáy <input data-th="p" value="2" style="width:40px"> cao <input data-th="q" value="2,5" style="width:40px"></div>`;
      if (h === 'cau') t = `<div class="c181-hang">Tâm <input data-th="goc" value="(0; 0; 0)" style="width:90px"> R = <input data-th="p" value="1,5" style="width:50px"></div>`;
      if (h === 'tru' || h === 'non') t = `<div class="c181-hang">Tâm đáy <input data-th="goc" value="(0; 0; 0)" style="width:90px"> R = <input data-th="p" value="1" style="width:40px"> cao h = <input data-th="q" value="2,5" style="width:40px"></div>`;
      b('thamhinh').innerHTML = '<b style="font-size:12.5px">Hình</b>' + t; }
    function thamPhep() { const p = b('phep').value, d3 = la3(); let t = '';
      if (p === 'tt') t = `<label class="c-o">Vectơ tịnh tiến v⃗ = <input class="c-in" data-tp="v" value="${d3 ? '(2; 1; 1)' : '(3; -2)'}"></label>`;
      if (p === 'dxt') t = d3 ? `<label class="c-o">Trục <select data-tp="truc"><option value="x">Ox</option><option value="y">Oy</option><option value="z" selected>Oz</option></select></label>`
        : `<label class="c-o">Trục d <select data-tp="truc"><option value="oy">Oy (x = 0)</option><option value="ox">Ox (y = 0)</option><option value="yx">y = x</option><option value="y-x">y = −x</option><option value="tu">tự nhập</option></select></label><label class="c-o" data-tp="tuW" hidden>d: <input class="c-in" data-tp="pt" value="x - y + 1 = 0"></label>`;
      if (p === 'dxtam') t = `<label class="c-o">Tâm I <input class="c-in" data-tp="i" value="${d3 ? '(1; 1; 1)' : '(0; 0)'}"></label>`;
      if (p === 'dxmp') t = `<label class="c-o">Mặt phẳng <select data-tp="mp"><option value="z">(Oxy): z = 0</option><option value="x">(Oyz): x = 0</option><option value="y">(Oxz): y = 0</option><option value="tu">tự nhập</option></select></label><label class="c-o" data-tp="tuW" hidden>(P): <input class="c-in" data-tp="pt" value="x + y + z - 3 = 0"></label>`;
      if (p === 'vt') t = `<div class="c181-hang">Tâm I <input data-tp="i" value="${d3 ? '(0; 0; 0)' : '(0; 0)'}" style="width:90px"> tỉ số k = <input data-tp="k" value="-1/2" style="width:56px"></div>`;
      if (p === 'quay') t = d3 ? `<div class="c181-hang">Trục <select data-tp="truc"><option value="x">Ox</option><option value="y">Oy</option><option value="z" selected>Oz</option></select> góc φ = <input data-tp="g" value="90" style="width:50px">°</div>`
        : `<div class="c181-hang">Tâm O <input data-tp="i" value="(0; 0)" style="width:80px"> góc φ = <input data-tp="g" value="90" style="width:50px">° <small>(+ ngược chiều kim đồng hồ)</small></div>`;
      b('thamphep').innerHTML = '<b style="font-size:12.5px">' + PHEP.find(z => z[0] === p)[1] + '</b>' + t; }
    const tp = k => { const e = th.querySelector(`[data-tp=${k}]`); return e ? e.value : ''; }, thg = k => { const e = th.querySelector(`[data-th=${k}]`); return e ? e.value : ''; };
    /* ---------- dựng hình (toạ độ 3D, z = 0 cho hình phẳng) ---------- */
    function dinhs(s) { const r = []; const re = /([A-Z][′']?)?\s*\(([^)]*)\)/g; let m, i = 0; while ((m = re.exec(s))) { const v = bo(m[2]); r.push({ ten: m[1] || 'ABCDEFGH'[i], p: [v[0], v[1], v[2] || 0] }); i++; } return r; }
    function dung() {
      const h = b('hinh').value, H = { h, diem: [], net: [], cong: [], mat: null, khoi: null };
      const da = (ps, kin) => { H.diem = ps; for (let i = 0; i < ps.length - (kin ? 0 : 1); i++) H.net.push([i, (i + 1) % ps.length]); };
      if (h === 'diem' || h === 'doan' || h === 'tg' || h === 'tug') { const ps = dinhs(thg('dinh')); da(ps, h === 'tg' || h === 'tug'); if (h === 'diem') H.net = []; }
      if (h === 'vuong' || h === 'hcn' || h === 'thoi' || h === 'thang') { const [A, B] = dinhs(thg('dinh')).map(z => z.p); if (!A || !B) throw Error('Nhập 2 đỉnh A, B'); const u = v3.t(B, A), L = v3.l(u), n = [-u[1] / L, u[0] / L, 0];
        let D0, C0; if (h === 'vuong') { D0 = v3.c(A, v3.k(n, L)); C0 = v3.c(B, v3.k(n, L)); } else if (h === 'hcn') { const w = so(thg('p')); D0 = v3.c(A, v3.k(n, w)); C0 = v3.c(B, v3.k(n, w)); }
        else if (h === 'thoi') { const g = so(thg('p')) * Math.PI / 180, e = v3.k(u, 1 / L), dd = v3.c(v3.k(e, Math.cos(g) * L), v3.k(n, Math.sin(g) * L)); D0 = v3.c(A, dd); C0 = v3.c(B, dd); }
        else { const dn = so(thg('p')), hc = so(thg('q')), e = v3.k(u, 1 / L), m = v3.c(A, v3.k(e, (L - dn) / 2)); D0 = v3.c(m, v3.k(n, hc)); C0 = v3.c(D0, v3.k(e, dn)); }
        da([{ ten: 'A', p: A }, { ten: 'B', p: B }, { ten: 'C', p: C0 }, { ten: 'D', p: D0 }], true); }
      if (h === 'tron') { const I = bo(thg('tam')), R = so(thg('r')); H.diem = [{ ten: 'K', p: [I[0], I[1], 0] }]; H.tron = { I: 0, R }; H.cong.push(Array.from({ length: 121 }, (_, i) => { const t = 2 * Math.PI * i / 120; return [I[0] + R * Math.cos(t), I[1] + R * Math.sin(t), 0]; })); }
      if (h === 'elip') { const a = so(thg('p')), bb = so(thg('q')); H.cong.push(Array.from({ length: 121 }, (_, i) => { const t = 2 * Math.PI * i / 120; return [a * Math.cos(t), bb * Math.sin(t), 0]; })); H.diem = [{ ten: 'O', p: [0, 0, 0] }]; }
      if (h === 'parabol') { const A = docAst(thg('ham')); H.cong.push(Array.from({ length: 161 }, (_, i) => { const x = -4 + 8 * i / 160; return [x, tinhAst(A, { x }), 0]; }).filter(p => isFinite(p[1]) && Math.abs(p[1]) < 40)); }
      if (h === 'hypebol') { const a = so(thg('p')), bb = so(thg('q')); [1, -1].forEach(s => H.cong.push(Array.from({ length: 81 }, (_, i) => { const t = -2 + 4 * i / 80; return [s * a * Math.cosh(t), bb * Math.sinh(t), 0]; }))); }
      if (h === 'tay') { da(S.tay.map((p, i) => ({ ten: 'ABCDEFGHIJKLMN'[i] || 'P' + i, p: [p[0], p[1], 0] })), th.querySelector('[data-th=kin]') && th.querySelector('[data-th=kin]').checked && S.tay.length > 2); }
      // khối
      const G = () => { const g = bo(thg('goc') || '(0;0;0)'); return [g[0] || 0, g[1] || 0, g[2] || 0]; };
      if (h === 'lp' || h === 'hop') { const a = so(thg('p')), bb = h === 'lp' ? a : so(thg('q')), c = h === 'lp' ? a : so(thg('r')), O = G(); const L0 = [[0, 0, 0], [a, 0, 0], [a, bb, 0], [0, bb, 0], [0, 0, c], [a, 0, c], [a, bb, c], [0, bb, c]];
        H.diem = L0.map((p, i) => ({ ten: 'ABCDEFGH'[i], p: v3.c(O, p) })); H.net = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]; H.mat = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]; }
      if (h === 'tdien') { H.diem = dinhs(thg('dinh')).slice(0, 4).map((z, i) => ({ ten: 'ABCD'[i], p: z.p })); H.net = [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]]; H.mat = [[0, 1, 2], [0, 1, 3], [1, 2, 3], [2, 0, 3]]; }
      if (h === 'chop') { const a = so(thg('p')) / 2, hc = so(thg('q')), O = G(); H.diem = [[-a, -a, 0], [a, -a, 0], [a, a, 0], [-a, a, 0], [0, 0, hc]].map((p, i) => ({ ten: 'ABCDS'[i], p: v3.c(O, p) })); H.net = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]]; H.mat = [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]]; }
      if (h === 'cau' || h === 'tru' || h === 'non') { const O = G(), R = so(thg('p')), hc = h === 'cau' ? R : so(thg('q')); H.khoi = { loai: h, O, e1: [R, 0, 0], e2: [0, R, 0], e3: [0, 0, hc] }; H.diem = [{ ten: h === 'cau' ? 'I' : 'O', p: O }]; }
      return H;
    }
    /* ---------- phép biến hình: f(p, t) với t ∈ [0, 1] (hoạt hình), f1 = ảnh ---------- */
    function phep() {
      const p = b('phep').value, d3 = la3();
      if (p === 'tt') { const v = bo(tp('v')); const w = [v[0] || 0, v[1] || 0, d3 ? v[2] || 0 : 0]; return { f: (q, t) => v3.c(q, v3.k(w, t)), cong: `x' = x ${dau(w[0])}; \\; y' = y ${dau(w[1])}${d3 ? `; \\; z' = z ${dau(w[2])}` : ''}` }; }
      if (p === 'dxtam') { const I0 = bo(tp('i')), I = [I0[0] || 0, I0[1] || 0, d3 ? I0[2] || 0 : 0]; const R = quayTruc(d3 ? [0, 0, 1] : [0, 0, 1], 0);
        return { f: (q, t) => d3 ? v3.c(I, v3.k(v3.t(q, I), 1 - 2 * t)) : v3.c(I, quayTruc([0, 0, 1], Math.PI * t)(v3.t(q, I))), cong: `x' = ${hs2(2 * I[0])} - x; \\; y' = ${hs2(2 * I[1])} - y${d3 ? `; \\; z' = ${hs2(2 * I[2])} - z` : ''}`, tam: I }; }
      if (p === 'vt') { const I0 = bo(tp('i')), I = [I0[0] || 0, I0[1] || 0, d3 ? I0[2] || 0 : 0], k = so(tp('k')); if (!isFinite(k) || !k) throw Error('Tỉ số k phải khác 0');
        return { f: (q, t) => v3.c(I, v3.k(v3.t(q, I), 1 + (k - 1) * t)), cong: (z => `\\overrightarrow{${z}M'} = ${C.tex(d(k))}\\,\\overrightarrow{${z}M}`)(Math.hypot(...I) < 1e-12 ? 'O' : 'I'), tam: I, k }; }
      if (p === 'quay') { const g = so(tp('g')) * Math.PI / 180; if (d3) { const ax = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[tp('truc')]; return { f: (q, t) => quayTruc(ax, g * t)(q), cong: `\\text{quay quanh trục } O${tp('truc')} \\text{ góc } ${tp('g')}^\\circ`, truc3: ax }; }
        const I0 = bo(tp('i')), I = [I0[0] || 0, I0[1] || 0, 0], o0 = !I[0] && !I[1], g0 = `\\varphi = ${tp('g')}^\\circ:\\; `; return { f: (q, t) => v3.c(I, quayTruc([0, 0, 1], g * t)(v3.t(q, I))), cong: g0 + (o0 ? `x' = x\\cos\\varphi - y\\sin\\varphi;\\; y' = x\\sin\\varphi + y\\cos\\varphi` : `x' = ${hs2(I[0])} + (x ${dau(-I[0])})\\cos\\varphi - (y ${dau(-I[1])})\\sin\\varphi; \\; y' = ${hs2(I[1])} + (x ${dau(-I[0])})\\sin\\varphi + (y ${dau(-I[1])})\\cos\\varphi`), tam: I, goc: g }; }
      if (p === 'dxt') { if (d3) { const ax = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[tp('truc')]; return { f: (q, t) => quayTruc(ax, Math.PI * t)(q), cong: `\\text{đối xứng qua trục } O${tp('truc')}`, truc3: ax }; }
        let a, bb, c; const k = tp('truc'); if (k === 'oy') [a, bb, c] = [1, 0, 0]; else if (k === 'ox') [a, bb, c] = [0, 1, 0]; else if (k === 'yx') [a, bb, c] = [1, -1, 0]; else if (k === 'y-x') [a, bb, c] = [1, 1, 0];
        else { const m = /^(.*)=(.*)$/.exec(tp('pt')); if (!m) throw Error('Nhập d dạng ax + by + c = 0'); const L = docAst(m[1]), R = docAst(m[2]), F = (x, y) => tinhAst(L, { x, y }) - tinhAst(R, { x, y }); c = F(0, 0); a = F(1, 0) - c; bb = F(0, 1) - c; }
        const n2 = a * a + bb * bb; if (!n2) throw Error('Trục d không hợp lệ'); const P0 = [-a * c / n2, -bb * c / n2, 0], u = [-bb, a, 0];
        return { f: (q, t) => v3.c(P0, quayTruc(u, Math.PI * t)(v3.t(q, P0))), cong: `d: ${C.tex(ptStr(a, bb, c))} = 0`, truc2: { a, b: bb, c } }; }
      if (p === 'dxmp') { if (!d3) throw Error('Phép đối xứng qua mặt phẳng dùng cho khối trong không gian – chọn một khối (lập phương, hộp, chóp, cầu…).');
        let n, dd; const k = tp('mp'); if (k === 'z') { n = [0, 0, 1]; dd = 0; } else if (k === 'x') { n = [1, 0, 0]; dd = 0; } else if (k === 'y') { n = [0, 1, 0]; dd = 0; }
        else { const m = /^(.*)=(.*)$/.exec(tp('pt')); if (!m) throw Error('Nhập (P) dạng ax + by + cz + d = 0'); const L = docAst(m[1]), R = docAst(m[2]), F = (x, y, z) => tinhAst(L, { x, y, z }) - tinhAst(R, { x, y, z }); dd = F(0, 0, 0); n = [F(1, 0, 0) - dd, F(0, 1, 0) - dd, F(0, 0, 1) - dd]; }
        const nn = v3.vo(n, n); return { f: (q, t) => v3.t(q, v3.k(n, 2 * t * (v3.vo(n, q) + dd) / nn)), cong: `(P): ${C.tex(ptStr(n[0], n[1], dd, n[2]))} = 0`, mp: { n, d: dd } }; }
    }
    const dau = v => (v < 0 ? '- ' : '+ ') + C.tex(d(Math.abs(v)));
    const hs2 = v => C.tex(d(v));
    const ptStr = (a, bb, c, cz) => { const t = []; const m = (k, s) => { if (Math.abs(k) < 1e-12) return; t.push({ am: k < 0, s: (Math.abs(Math.abs(k) - 1) < 1e-12 && s ? '' : d(Math.abs(k))) + s }); }; m(a, 'x'); m(bb, 'y'); if (cz != null) m(cz, 'z'); m(c, ''); return t.map((z, i) => (i ? (z.am ? ' − ' : ' + ') : (z.am ? '−' : '')) + z.s).join('') || '0'; };
    /* ---------- chiếu ---------- */
    function chieu() { const Wc = K.Wc.h, Hc = K.Hc.h;
      if (!la3()) { const V = S.v, X = x => (x - V.x0) / (V.x1 - V.x0) * Wc, Y = y => Hc - (y - V.y0) / (V.y1 - V.y0) * Hc; return { p: q => [X(q[0]), Y(q[1])], d3: false, nguoc: (px, py) => [V.x0 + px / Wc * (V.x1 - V.x0), V.y0 + (Hc - py) / Hc * (V.y1 - V.y0), 0] }; }
      const ca = Math.cos(S.az), sa = Math.sin(S.az), ce = Math.cos(S.el), se = Math.sin(S.el), k = Math.min(Wc, Hc) / 11 * S.zoom, ox = Wc / 2, oy = Hc * 0.58;
      const cam = q => { const x1 = q[0] * ca - q[1] * sa, y1 = q[0] * sa + q[1] * ca; return [x1, y1 * se + q[2] * ce, -y1 * ce + q[2] * se]; };   // [ngang, dọc, sâu(hướng người xem)]
      return { p: q => { const c = cam(q); return [ox + c[0] * k, oy - c[1] * k]; }, d3: true, cam, k }; }
    /* ---------- vẽ ---------- */
    function veHinh(x, H, f, t, pr, mau, ten, phu) {
      const P = H.diem.map(z => f(z.p, t)), pp = P.map(q => pr.p(q)), nw = viewVec();
      // mặt khuất (khối đa diện)
      let anCanh = new Set();
      if (H.mat && pr.d3) { const tam = P.reduce((s, q) => v3.c(s, q), [0, 0, 0]).map(v => v / P.length), hien = new Set();
        H.mat.forEach(m => { const a = P[m[0]], bq = P[m[1]], c = P[m[2]], n = v3.co(v3.t(bq, a), v3.t(c, a)), g = m.reduce((s, i) => v3.c(s, P[i]), [0, 0, 0]).map(v => v / m.length); const ra = v3.vo(n, v3.t(g, tam)) > 0 ? n : v3.k(n, -1);
          if (v3.vo(ra, nw) > 1e-9) for (let i = 0; i < m.length; i++) hien.add([m[i], m[(i + 1) % m.length]].sort().join('-')); });
        H.net.forEach(e => { if (!hien.has([...e].sort().join('-'))) anCanh.add(e.join('-')); }); }
      x.save(); x.strokeStyle = mau; x.lineWidth = 2.2; x.lineJoin = x.lineCap = 'round';
      if (H.mat && pr.d3 && !phu) { x.fillStyle = mau + '18'; H.mat.forEach(m => { x.beginPath(); m.forEach((i, j) => j ? x.lineTo(...pp[i]) : x.moveTo(...pp[i])); x.closePath(); x.fill(); }); }
      H.net.forEach(e => { const an = anCanh.has(e.join('-')); x.setLineDash(an ? [6, 5] : []); x.lineWidth = an ? 1.3 : 2.2; x.beginPath(); x.moveTo(...pp[e[0]]); x.lineTo(...pp[e[1]]); x.stroke(); }); x.setLineDash([]);
      // đa giác phẳng tô nhạt
      if (!pr.d3 && H.net.length >= 3 && !phu) { x.fillStyle = mau + '1f'; x.beginPath(); pp.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); x.fill(); }
      H.cong.forEach(cg => { x.lineWidth = 2.2; x.beginPath(); cg.forEach((q, i) => { const s = pr.p(f(q, t)); i ? x.lineTo(...s) : x.moveTo(...s); }); x.stroke(); });
      if (H.khoi) veKhoi(x, H.khoi, f, t, pr, mau);
      x.restore();
      if (phu) return P;
      // đỉnh + tên
      P.forEach((q, i) => { const s = pp[i]; x.fillStyle = mau; x.beginPath(); x.arc(s[0], s[1], 3.6, 0, 7); x.fill(); const ten0 = H.diem[i].ten + (ten || '');
        const nh = th.querySelector('[data-b=td]').checked && !pr.d3 ? `${ten0}(${d(q[0])}; ${d(q[1])}${pr.d3 ? '; ' + d(q[2]) : ''})` : ten0;
        if (/\(/.test(nh) && !pr.d3) veCT(x, nh, s[0] + 7, s[1] - 7, { fs: 13, mau }); else nhan(x, nh, s[0] + 9, s[1] - 10, { al: 'left', font: 'bold italic 15px "Times New Roman",serif', mau }); });
      return P;
    }
    function viewVec() { const ca = Math.cos(S.az), sa = Math.sin(S.az), ce = Math.cos(S.el), se = Math.sin(S.el); // ngược của cam: trục "sâu" (0,0,1) trong toạ độ camera
      // cam: x1 = x ca − y sa; y1 = x sa + y ca; sâu = −y1·ce + z·se → hướng tới người xem w = (−sa·ce, −ca·ce, se)
      return [-sa * ce, -ca * ce, se]; }
    function veKhoi(x, kh, f, t, pr, mau) {
      const O = f(kh.O, t), A = v3.t(f(v3.c(kh.O, kh.e1), t), O), B = v3.t(f(v3.c(kh.O, kh.e2), t), O), Cc = v3.t(f(v3.c(kh.O, kh.e3), t), O), nw = viewVec();
      const vong = (T, n) => Array.from({ length: n + 1 }, (_, i) => { const g = 2 * Math.PI * i / n; return v3.c(T, v3.c(v3.k(A, Math.cos(g)), v3.k(B, Math.sin(g)))); });
      const veVong = (T, matHien, bk) => { const ps = vong(T, 96); for (let i = 0; i < 96; i++) { const g = 2 * Math.PI * (i + 0.5) / 96, ra = v3.c(v3.k(A, Math.cos(g)), v3.k(B, Math.sin(g))), hien = matHien || v3.vo(ra, nw) > 0; x.setLineDash(hien ? [] : [6, 5]); x.lineWidth = hien ? 2.2 : 1.3; x.beginPath(); x.moveTo(...pr.p(ps[i])); x.lineTo(...pr.p(ps[i + 1])); x.stroke(); } x.setLineDash([]); };
      if (kh.loai === 'cau') { const R = v3.l(A), c = pr.p(O); x.lineWidth = 2.2; x.beginPath(); x.arc(c[0], c[1], R * pr.k, 0, 7); x.stroke(); veVong(O, false); x.fillStyle = mau; x.beginPath(); x.arc(c[0], c[1], 3, 0, 7); x.fill(); return; }
      const n3 = v3.k(Cc, 1 / v3.l(Cc)), dayHien = v3.vo(v3.k(n3, -1), nw) > 0, T2 = v3.c(O, Cc);
      veVong(O, dayHien);
      if (kh.loai === 'tru') veVong(T2, v3.vo(n3, nw) > 0);
      // đường sinh biên: điểm trên đường tròn đáy có pháp tuyến vuông góc hướng nhìn
      for (let i = 0; i < 2; i++) { let best = null; const N = 360; let pv = null;
        for (let j = 0; j <= N; j++) { const g = 2 * Math.PI * j / N, ra = v3.c(v3.k(A, Math.cos(g)), v3.k(B, Math.sin(g))); let v;
          if (kh.loai === 'tru') v = v3.vo(ra, nw); else { const P = v3.c(O, ra), dir = v3.t(T2, P), tang = v3.c(v3.k(A, -Math.sin(g)), v3.k(B, Math.cos(g))), nm = v3.co(tang, dir); v = v3.vo(nm, nw); }
          if (pv != null && pv * v <= 0) { if (!best) best = []; best.push(g); } pv = v; }
        if (best) best.slice(0, 2).forEach(g => { const P = v3.c(O, v3.c(v3.k(A, Math.cos(g)), v3.k(B, Math.sin(g)))), Q2 = kh.loai === 'tru' ? v3.c(P, Cc) : T2; x.lineWidth = 2.2; x.beginPath(); x.moveTo(...pr.p(P)); x.lineTo(...pr.p(Q2)); x.stroke(); }); break; }
      // trục (nét đứt mảnh)
      x.save(); x.setLineDash([4, 4]); x.lineWidth = 1; x.beginPath(); x.moveTo(...pr.p(O)); x.lineTo(...pr.p(T2)); x.stroke(); x.restore();
    }
    K.ve.h = (xc, op) => {
      const x = K.ctx('h', xc, op), Wc = K.Wc.h, Hc = K.Hc.h, pr = chieu(); let H, F; S.loi = '';
      try { H = dung(); F = phep(); } catch (e) { S.loi = e.message; }
      // nền: lưới, trục
      if (!pr.d3) { const V = S.v, bx = buocTruc(V.x1 - V.x0), by = buocTruc(V.y1 - V.y0), X = q => pr.p([q, 0, 0])[0], Y = q => pr.p([0, q, 0])[1];
        if (th.querySelector('[data-b=luoi]').checked && !(op && op.trong)) { x.strokeStyle = '#e8eef6'; x.lineWidth = 1; x.beginPath(); for (let t = Math.ceil(V.x0 / bx) * bx; t <= V.x1; t += bx) { x.moveTo(X(t), 0); x.lineTo(X(t), Hc); } for (let t = Math.ceil(V.y0 / by) * by; t <= V.y1; t += by) { x.moveTo(0, Y(t)); x.lineTo(Wc, Y(t)); } x.stroke(); }
        x.strokeStyle = NAVY; x.lineWidth = 1.4; C.muiTen(x, 2, Y(0), Wc - 3, Y(0), { L: 9 }); C.muiTen(x, X(0), Hc - 2, X(0), 3, { L: 9 }); nhan(x, 'x', Wc - 10, Y(0) + 14, { font: 'italic 16px "Times New Roman",serif' }); nhan(x, 'y', X(0) + 12, 10, { font: 'italic 16px "Times New Roman",serif' }); nhan(x, 'O', X(0) - 9, Y(0) + 11, { font: 'italic 14px "Times New Roman",serif' });
        for (let t = Math.ceil(V.x0 / bx) * bx; t <= V.x1; t += bx) if (Math.abs(t) > bx / 2) nhan(x, vn(t), X(t), Y(0) + 12, { font: '11px "Times New Roman",serif', mau: '#607d8b' });
        for (let t = Math.ceil(V.y0 / by) * by; t <= V.y1; t += by) if (Math.abs(t) > by / 2) nhan(x, vn(t), X(0) - 9, Y(t), { font: '11px "Times New Roman",serif', mau: '#607d8b', al: 'right' }); }
      else { const L = 4.2; x.strokeStyle = '#455a64'; x.lineWidth = 1.3; [['x', [L, 0, 0]], ['y', [0, L, 0]], ['z', [0, 0, L]]].forEach(([t, e]) => { const a = pr.p([0, 0, 0]), b0 = pr.p(e); C.muiTen(x, a[0], a[1], b0[0], b0[1], { L: 9 }); nhan(x, t, b0[0] + 8, b0[1] - 6, { font: 'italic 16px "Times New Roman",serif' }); }); nhan(x, 'O', pr.p([0, 0, 0])[0] - 10, pr.p([0, 0, 0])[1] + 10, { font: 'italic 14px "Times New Roman",serif' }); }
      if (S.loi || !H) { nhan(x, S.loi || '', Wc / 2, 24, { font: '13px "Be Vietnam Pro",sans-serif', mau: '#c62828' }); kq.innerHTML = `<span class="loi">${esc(S.loi)}</span>`; return; }
      // yếu tố của phép
      veYeuTo(x, F, pr, Wc, Hc);
      const P0 = veHinh(x, H, (q, t) => q, 0, pr, '#1565c0', '');
      let P1 = null;
      if (S.t > 0) { if (S.t < 1) veHinh(x, H, F.f, S.t, pr, '#8e24aa', '', true);
        if (S.xong || S.t >= 1) { P1 = veHinh(x, H, F.f, 1, pr, '#d62828', "'"); if (th.querySelector('[data-b=noi]').checked) { x.save(); x.setLineDash([4, 4]); x.strokeStyle = 'rgba(96,125,139,.8)'; x.lineWidth = 1; P0.forEach((q, i) => { const a = pr.p(q), c = pr.p(P1[i]); x.beginPath(); x.moveTo(...a); x.lineTo(...c); x.stroke(); }); x.restore(); } } }
      // điểm kéo được
      if (!pr.d3) diemKeo().forEach(k0 => { const s = pr.p(k0.p); x.strokeStyle = '#1565c0'; x.fillStyle = '#fff'; x.lineWidth = 2; x.beginPath(); x.arc(s[0], s[1], 6, 0, 7); x.fill(); x.stroke(); });
      if (!xc) ketQua(H, F, P0, P1);
    };
    function veYeuTo(x, F, pr, Wc, Hc) {
      x.save(); x.strokeStyle = '#2e7d32'; x.fillStyle = '#2e7d32'; x.lineWidth = 2;
      const p = b('phep').value;
      if (p === 'tt') { const v = bo(tp('v')), w = [v[0] || 0, v[1] || 0, la3() ? v[2] || 0 : 0], g = [0, 0, 0], a = pr.p(g), c = pr.p(v3.c(g, w)); C.muiTen(x, a[0], a[1], c[0], c[1], { L: 11 }); nhan(x, 'v⃗', (a[0] + c[0]) / 2 - 10, (a[1] + c[1]) / 2 - 10, { font: 'bold italic 17px "Times New Roman",serif', mau: '#2e7d32' }); S.goc = { g, w }; }
      if (F.tam) { const s = pr.p(F.tam); x.beginPath(); x.arc(s[0], s[1], 4.5, 0, 7); x.fill(); nhan(x, Math.hypot(...F.tam) < 1e-12 ? 'O' : 'I', s[0] - 12, s[1] + 12, { font: 'bold italic 16px "Times New Roman",serif', mau: '#2e7d32' }); }
      if (F.truc2) { const { a, b: bb, c } = F.truc2, V = S.v, ps = Math.abs(bb) > 1e-12 ? [[V.x0, -(a * V.x0 + c) / bb], [V.x1, -(a * V.x1 + c) / bb]] : [[-c / a, V.y0], [-c / a, V.y1]], s1 = pr.p([...ps[0], 0]), s2 = pr.p([...ps[1], 0]); x.setLineDash([10, 6]); x.beginPath(); x.moveTo(...s1); x.lineTo(...s2); x.stroke(); x.setLineDash([]); nhan(x, 'd', s2[0] - 14, s2[1] + 16, { font: 'bold italic 17px "Times New Roman",serif', mau: '#2e7d32' }); }
      if (F.truc3) { const a = pr.p(v3.k(F.truc3, -4.5)), c = pr.p(v3.k(F.truc3, 4.5)); x.setLineDash([10, 6]); x.beginPath(); x.moveTo(...a); x.lineTo(...c); x.stroke(); x.setLineDash([]); }
      if (F.mp) { const { n, d: dd } = F.mp, nn = v3.vo(n, n), P0 = v3.k(n, -dd / nn), u = Math.abs(n[0]) < 0.9 ? v3.co(n, [1, 0, 0]) : v3.co(n, [0, 1, 0]), w = v3.co(n, u), uu = v3.k(u, 3.6 / v3.l(u)), ww = v3.k(w, 3.6 / v3.l(w));
        const g = [v3.c(v3.c(P0, uu), ww), v3.c(v3.t(P0, uu), ww), v3.t(v3.t(P0, uu), ww), v3.t(v3.c(P0, uu), ww)].map(q => pr.p(q)); x.fillStyle = 'rgba(46,125,50,.10)'; x.beginPath(); g.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); x.fill(); x.lineWidth = 1.2; x.stroke(); nhan(x, '(P)', g[0][0] - 18, g[0][1] + 14, { font: 'bold italic 16px "Times New Roman",serif', mau: '#2e7d32' }); }
      x.restore(); }
    function diemKeo() { const h = b('hinh').value, r = []; if (la3()) return r;
      try { if (MAC[h]) dinhs(thg('dinh')).slice(0, ['vuong', 'hcn', 'thang', 'thoi'].includes(h) ? 2 : 9).forEach((z, i) => r.push({ k: 'dinh', i, p: z.p }));
        if (h === 'tron') { const I = bo(thg('tam')); r.push({ k: 'tam', p: [I[0], I[1], 0] }); }
        const p = b('phep').value; if ((p === 'dxtam' || p === 'vt' || p === 'quay') && tp('i')) { const I = bo(tp('i')); r.push({ k: 'pi', p: [I[0], I[1], 0] }); }
        if (p === 'tt' && S.goc) r.push({ k: 'v', p: v3.c(S.goc.g, S.goc.w) }); } catch (e) { }
      return r; }
    function ketQua(H, F, P0, P1) {
      const L = [`<b>${PHEP.find(z => z[0] === b('phep').value)[1]}</b>: ${katex(F.cong)}`];
      if (F.k != null) L.push(`Tỉ số ${katex('k=' + C.tex(d(F.k)))}: ảnh của hình có kích thước gấp ${katex('|k|=' + C.tex(d(Math.abs(F.k))))} lần hình ban đầu.`);
      if (P1) { const ds = H.diem.map((z, i) => katex(`${z.ten}(${P0[i].slice(0, la3() ? 3 : 2).map(v => C.tex(d(v))).join(';\\,')}) \\mapsto ${z.ten}'(${P1[i].slice(0, la3() ? 3 : 2).map(v => C.tex(d(v))).join(';\\,')})`)); L.push(ds.join('<br>'));
        if (H.tron) { const k = F.k != null ? Math.abs(F.k) : 1; L.push(`Ảnh của đường tròn (K; ${d(H.tron.R)}) là đường tròn (K'; ${d(H.tron.R * k)}).`); }
        if (H.khoi) { const k = F.k != null ? Math.abs(F.k) : 1, R = v3.l(H.khoi.e1); L.push(`Ảnh là ${H.khoi.loai === 'cau' ? 'hình cầu' : H.khoi.loai === 'tru' ? 'hình trụ' : 'hình nón'} bán kính ${d(R * k)}${H.khoi.loai !== 'cau' ? `, chiều cao ${d(v3.l(H.khoi.e3) * k)}` : ''}.`); }
        L.push('<span class="c181-tt">Hình ban đầu màu <b style="color:#1565c0">xanh</b>, ảnh màu <b style="color:#d62828">đỏ</b>.</span>'); }
      else L.push('<i>Bấm “▶ Thực hiện phép biến hình” để xem ảnh.</i>');
      kq.innerHTML = L.join('<br>'); }
    function khung2D() { if (la3()) return; try { const H = dung(), F = phep(), ps = []; H.diem.forEach(z => { ps.push(z.p, F.f(z.p, 1)); }); H.cong.forEach(cg => cg.forEach((q, i) => { if (i % 8 === 0) { ps.push(q, F.f(q, 1)); } })); if (F.tam) ps.push(F.tam);
        let x0 = Math.min(0, ...ps.map(q => q[0])), x1 = Math.max(0, ...ps.map(q => q[0])), y0 = Math.min(0, ...ps.map(q => q[1])), y1 = Math.max(0, ...ps.map(q => q[1])); const m = Math.max(x1 - x0, y1 - y0) * 0.15 + 1; x0 -= m; x1 += m; y0 -= m; y1 += m;
        const Wc = K.Wc.h, Hc = K.Hc.h, k = Math.max((x1 - x0) / Wc, (y1 - y0) / Hc), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; S.v = { x0: cx - k * Wc / 2, x1: cx + k * Wc / 2, y0: cy - k * Hc / 2, y1: cy + k * Hc / 2 }; } catch (e) { } }
    function chay() { cancelAnimationFrame(S.anim); S.xong = false; const t0 = performance.now(); khung2D(); const buoc = t => { S.t = Math.min(1, (t - t0) / 1300); if (S.t >= 1) S.xong = true; K.ve.h(); if (S.t < 1) S.anim = requestAnimationFrame(buoc); }; S.anim = requestAnimationFrame(buoc); }
    const lai = () => { cancelAnimationFrame(S.anim); S.t = 0; S.xong = false; khung2D(); K.ve.h(); };
    // sự kiện
    th.addEventListener('change', e => { const t = e.target;
      if (t.dataset.b === 'phep') { if (t.value === 'dxmp' && !la3()) b('hinh').value = 'lp'; thamHinh(); thamPhep(); lai(); return; }
      if (t.dataset.b === 'hinh') { if (b('phep').value === 'dxmp' && !la3()) b('phep').value = 'dxtam'; thamHinh(); thamPhep(); lai(); return; }
      if (t.dataset.tp === 'truc' || t.dataset.tp === 'mp') { const w = th.querySelector('[data-tp=tuW]'); if (w) w.hidden = t.value !== 'tu'; }
      if (S.xong) K.ve.h(); else lai(); });
    let hen = 0; th.addEventListener('input', e => { if (e.target.dataset.th || e.target.dataset.tp) { clearTimeout(hen); hen = setTimeout(() => { if (S.xong) { khung2D(); K.ve.h(); } else lai(); }, 300); } });
    th.addEventListener('click', e => { const bt = e.target.closest('button[data-b]'); if (!bt) return; if (bt.dataset.b === 'chay') chay(); else if (bt.dataset.b === 'lai') lai(); else if (bt.dataset.b === 'xoatay') { S.tay = []; lai(); } });
    // kéo điểm (2D), xoay (3D), bấm điểm (hình tự vẽ)
    const ghiBo = (inp, i, p) => { const ds = dinhs(inp.value); ds[i].p = p; inp.value = ds.map(z => `${z.ten}(${d(z.p[0]).replace('−', '-')}; ${d(z.p[1]).replace('−', '-')})`).join(', '); };
    const lam = v => Math.round(v * 2) / 2;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); const [px, py] = K.toaDo('h', e), pr = chieu();
      if (pr.d3) { S.keo = { xoay: true, p: [px, py], az: S.az, el: S.el }; return; }
      const k0 = diemKeo().find(k => { const s = pr.p(k.p); return Math.hypot(s[0] - px, s[1] - py) < 12; }); if (k0) { S.keo = k0; return; }
      if (b('hinh').value === 'tay') { const q = pr.nguoc(px, py); S.tay.push([lam(q[0]), lam(q[1])]); S.t = 0; S.xong = false; K.ve.h(); return; }
      S.keo = { dich: true, p: [px, py], v: Object.assign({}, S.v) }; });
    cv.addEventListener('pointermove', e => { if (!S.keo) return; const [px, py] = K.toaDo('h', e), pr = chieu();
      if (S.keo.xoay) { S.az = S.keo.az + (px - S.keo.p[0]) * 0.01; S.el = Math.max(-1.4, Math.min(1.4, S.keo.el + (py - S.keo.p[1]) * 0.01)); K.ve.h(); return; }
      if (S.keo.dich) { const sx = (S.keo.v.x1 - S.keo.v.x0) / K.Wc.h, sy = (S.keo.v.y1 - S.keo.v.y0) / K.Hc.h; S.v = { x0: S.keo.v.x0 - (px - S.keo.p[0]) * sx, x1: S.keo.v.x1 - (px - S.keo.p[0]) * sx, y0: S.keo.v.y0 + (py - S.keo.p[1]) * sy, y1: S.keo.v.y1 + (py - S.keo.p[1]) * sy }; K.ve.h(); return; }
      const q = pr.nguoc(px, py).map(lam);
      if (S.keo.k === 'dinh') ghiBo(th.querySelector('[data-th=dinh]'), S.keo.i, q); else if (S.keo.k === 'tam') th.querySelector('[data-th=tam]').value = `(${q[0]}; ${q[1]})`.replace(/\./g, ',');
      else if (S.keo.k === 'pi') th.querySelector('[data-tp=i]').value = `(${q[0]}; ${q[1]})`.replace(/\./g, ',');
      else if (S.keo.k === 'v') { const w = v3.t(q, S.goc.g); th.querySelector('[data-tp=v]').value = `(${lam(w[0])}; ${lam(w[1])})`.replace(/\./g, ','); }
      S.keo.p = q; K.ve.h(); });
    cv.addEventListener('pointerup', () => { S.keo = null; K.ve.h(); });
    cv.addEventListener('wheel', e => { e.preventDefault(); const k = e.deltaY > 0 ? 1.12 : 0.89; if (la3()) S.zoom /= k; else { const c = [(S.v.x0 + S.v.x1) / 2, (S.v.y0 + S.v.y1) / 2]; S.v = { x0: c[0] + (S.v.x0 - c[0]) * k, x1: c[0] + (S.v.x1 - c[0]) * k, y0: c[1] + (S.v.y0 - c[1]) * k, y1: c[1] + (S.v.y1 - c[1]) * k }; } K.ve.h(); }, { passive: false });
    b('hinh').value = 'tg'; thamHinh(); thamPhep(); lai();
  }
  W.CCBienHinh181 = { bienHinh };
})(window);
