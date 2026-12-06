/* =====================================================================
   BẢN 181 – CÔNG CỤ "BẢNG BIẾN THIÊN + ĐỒ THỊ + CÁC BƯỚC KHẢO SÁT"
   • Hàm bậc 1, 2, 3, 4 · phân thức bậc 1/1, bậc 2/1 · hàm bất kì (căn, mũ, lôgarit, lượng giác…)
   • Bên trái: các bước khảo sát (TXĐ, y', giới hạn – tiệm cận, BBT, kết luận, điểm đặc biệt) – số đúng dạng phân số, căn
   • Bên phải: 2 ô riêng – BẢNG BIẾN THIÊN và ĐỒ THỊ, ô nào cũng ✋ kéo / 📌 đặt / 📋 chép ra văn bản riêng
   • Đồ thị: tiệm cận đứng / ngang / xiên vẽ nét đứt mảnh; ẩn hiện miền giới hạn bởi các đường (tô màu / kẻ sọc / chọn màu)
   ===================================================================== */
(function (W) {
  'use strict';
  const C = W.CC181; if (!C) return;
  const { NAVY, esc, Q, K: Kn, Da, docQ, nghiemDa, nghiemSo, docAst, tinhAst, phanThuc, rutGon, dhAst, gon, texAst, katex, veCT, nhan, buocTruc, vn, dep } = C;
  const { V, P: Pw, Ch, F } = C.AST;
  const LOAI = [
    ['b1', 'Bậc nhất  y = ax + b', ['a', 'b'], '2; -1'],
    ['b2', 'Bậc hai  y = ax² + bx + c', ['a', 'b', 'c'], '1; -4; 3'],
    ['b3', 'Bậc ba  y = ax³ + bx² + cx + d', ['a', 'b', 'c', 'd'], '1; -3; 0; 2'],
    ['b4', 'Bậc bốn  y = ax⁴ + bx³ + cx² + dx + e', ['a', 'b', 'c', 'd', 'e'], '1; 0; -2; 0; 0'],
    ['p11', 'Phân thức  y = (ax + b)/(cx + d)', ['a', 'b', 'c', 'd'], '2; -1; 1; 1'],
    ['p21', 'Phân thức  y = (ax² + bx + c)/(dx + e)', ['a', 'b', 'c', 'd', 'e'], '1; -2; 2; 1; -1'],
    ['bk', 'Hàm bất kì  y = f(x)', [], '']
  ];
  /* ---------- giá trị hiển thị ---------- */
  const VO = s => ({ v: s > 0 ? Infinity : -Infinity, tex: () => s > 0 ? '+\\infty' : '-\\infty', ct: () => s > 0 ? '+∞' : '−∞', inf: s });
  const gK = k => k.gan ? gS(k.v) : { v: k.v, tex: () => k.tex(), ct: () => k.str() };
  const gS = v => { if (!isFinite(v)) return VO(v > 0 ? 1 : -1); const s = dep(v, true); return { v, tex: () => C.tex(s), ct: () => s, gan: !/^[−-]?\d+$/.test(s) && /,/.test(s) }; };
  const texK = g => g.tex();
  /* ---------- PHÂN TÍCH: phân thức / đa thức (chính xác) ---------- */
  function ptChinhXac(P0, Q0, astHT) {
    const [P, Qd] = rutGon([P0, Q0]), R = { exact: true, ast: astHT };
    const fN = x => P.at(x) / Qd.at(x);
    const cuc = nghiemDa(Q0).ng, cucRG = nghiemDa(Qd).ng;     // nghiệm mẫu ban đầu (TXĐ) và mẫu đã rút gọn (tiệm cận)
    const lo = cuc.filter(z => !cucRG.some(w => Math.abs(w.v - z.v) < 1e-9));   // điểm bị khoét (rút gọn được)
    R.f = x => { if (cuc.some(z => Math.abs(z.v - x) < 1e-12)) return NaN; return fN(x); };
    R.TXD = cuc.length ? `D=\\mathbb{R}\\setminus\\left\\{${cuc.map(z => z.tex()).join(';\\,')}\\right\\}` : 'D=\\mathbb{R}';
    const N = P.dh().mul(Qd).sub(P.mul(Qd.dh()));
    R.dhTex = Qd.bac <= 0 ? texAst(gon(P.dh().nhanSo(new Q(1).div(Qd.c[0])).ast())) : `\\dfrac{${texAst(N.ast())}}{${Qd.bac === 1 && Qd.c[1].eq(1) ? `\\left(${texAst(Qd.ast())}\\right)^2` : `\\left(${texAst(Qd.ast())}\\right)^2`}}`;
    R.dhN = N; R.dhF = x => N.at(x) / Math.pow(Qd.at(x), 2);
    const ng = nghiemDa(N); R.gan = ng.gan;
    const crit = ng.ng.filter(z => !cuc.some(w => Math.abs(w.v - z.v) < 1e-9));
    R.crit = crit.map(z => ({ x: gK(z), k: z, y: z.gan ? gS(fN(z.v)) : gK(P.at(z).div(Qd.at(z))) }));
    // cột BBT
    const cot = [];
    cuc.forEach(z => { const laLo = lo.includes(z); const e = 1e-7 * Math.max(1, Math.abs(z.v));
      const ben = s => { if (laLo) { const g = Qd.at(z); const v = P.at(z).div(g); return gK(v); } const y = fN(z.v + s * e); return VO(Math.sign(y)); };
      cot.push({ x: gK(z), k: laLo ? 'h' : 'p', trai: ben(-1), phai: ben(1) }); });
    R.crit.forEach(c => cot.push({ x: c.x, k: 'c', val: c.y }));
    cot.sort((a, b) => a.x.v - b.x.v);
    // giới hạn vô cực
    const dp = P.bac, dq = Qd.bac, lc = P.la.div(Qd.la).v;
    const gh = s => dp > dq ? VO(Math.sign(lc) * (((dp - dq) % 2 === 0) ? 1 : s)) : dp === dq ? gK(Kn.of(P.la.div(Qd.la))) : gK(Kn.of(0));
    R.ghT = gh(-1); R.ghP = gh(1);
    R.cot = [{ x: VO(-1), k: 'L', val: R.ghT }, ...cot, { x: VO(1), k: 'R', val: R.ghP }];
    // tiệm cận
    R.tcd = cuc.filter(z => !lo.includes(z)).map(z => gK(z));
    R.tcn = dq > 0 && dp <= dq ? [dp < dq ? gK(Kn.of(0)) : gK(Kn.of(P.la.div(Qd.la)))] : [];
    R.tcx = dq > 0 && dp === dq + 1 ? [P.chia(Qd).q] : [];
    R.lo = lo.map(z => ({ x: gK(z), y: gK(P.at(z).div(Qd.at(z))) }));
    // giao trục
    R.oy = cuc.some(z => Math.abs(z.v) < 1e-12) ? null : gK(Kn.of(P.c[0].div(Qd.c[0])));
    R.ox = nghiemDa(P).ng.filter(z => !cuc.some(w => Math.abs(w.v - z.v) < 1e-9)).map(z => gK(z));
    // tâm đối xứng
    if (dq <= 0 && dp === 3) { const a = P.c[3], b = P.c[2], x0 = b.neg().div(a.mul(3)); R.tam = { x: gK(Kn.of(x0)), y: gK(Kn.of(P.at(x0).div(Qd.c[0]))), ten: 'điểm uốn' }; }
    if (dq === 1 && dp === 1) { const x0 = Qd.c[0].neg().div(Qd.c[1]); R.tam = { x: gK(Kn.of(x0)), y: gK(Kn.of(P.c[1].div(Qd.c[1]))), ten: 'giao điểm hai tiệm cận' }; }
    if (dq === 1 && dp === 2) { const x0 = Qd.c[0].neg().div(Qd.c[1]), q = P.chia(Qd).q; R.tam = { x: gK(Kn.of(x0)), y: gK(Kn.of(q.at(x0))), ten: 'giao điểm hai tiệm cận' }; }
    R.da = { P, Qd };
    return R;
  }
  /* ---------- PHÂN TÍCH: hàm bất kì (số) ---------- */
  function ptSo(ast) {
    const f = x => { const v = tinhAst(ast, { x }); return isFinite(v) ? v : NaN; }, d1 = gon(dhAst(ast)), fp = x => { const v = tinhAst(d1, { x }); return isFinite(v) ? v : (f(x + 1e-6) - f(x - 1e-6)) / 2e-6; };
    const R = { exact: false, ast, f, dhF: fp }; R.dhTex = texAst(d1);
    // tập xác định trên [-L, L]
    const L = 60, N = 24000, h = 2 * L / N, xs = []; for (let i = 0; i <= N; i++) xs.push(-L + i * h);
    const co = xs.map(x => isFinite(f(x)));
    const bien = (a, b) => { for (let i = 0; i < 70; i++) { const m = (a + b) / 2; if (isFinite(f(m)) === isFinite(f(a))) a = m; else b = m; } return (a + b) / 2; };
    const doan = []; let st = null; co.forEach((ok, i) => { if (ok && st == null) st = i; if (!ok && st != null) { doan.push([st, i - 1]); st = null; } }); if (st != null) doan.push([st, N]);
    const nh = doan.map(([i, j]) => { const a = i === 0 ? -Infinity : bien(xs[i], xs[i - 1]), b = j === N ? Infinity : bien(xs[j], xs[j + 1]); return [a, b]; });
    // gộp khoảng cách nhau đúng 1 điểm (điểm bị loại, vd x ≠ 0)
    const kh = []; nh.forEach(k => { const t = kh[kh.length - 1]; if (t && Math.abs(k[0] - t[1]) < 1e-6) { t.diem = (t.diem || []).concat([(t[1] + k[0]) / 2]); t[1] = k[1]; } else kh.push(Object.assign([k[0], k[1]], { diem: [] })); });
    if (!kh.length) throw Error('Hàm số không xác định trên đoạn [−60; 60].');
    const gd = x => { const s = dep(x, true); return C.tex(s); };
    const dongMo = x => isFinite(f(x)) ? 'kín' : 'mở';
    const khTex = kh.map(k => { const a = k[0], b = k[1], ta = isFinite(a) ? (isFinite(f(a)) ? '\\left[' : '\\left(') + gd(a) : '\\left(-\\infty', tb = isFinite(b) ? gd(b) + (isFinite(f(b)) ? '\\right]' : '\\right)') : '+\\infty\\right)'; return ta + ';\\,' + tb; });
    const diemLoai = kh.flatMap(k => k.diem);
    R.TXD = 'D=' + (kh.length === 1 && !isFinite(kh[0][0]) && !isFinite(kh[0][1]) ? '\\mathbb{R}' : khTex.join('\\cup ')) + (diemLoai.length ? `\\setminus\\left\\{${diemLoai.map(gd).join(';\\,')}\\right\\}` : '');
    // cực trị, cột
    const cot = []; R.crit = []; R.tcd = []; R.tcn = []; R.tcx = []; R.lo = [];
    const ghTai = (x0, s) => { const ys = [1e-4, 1e-6, 1e-8].map(e => f(x0 + s * e * Math.max(1, Math.abs(x0)))); const y = ys[2]; if (!isFinite(y)) return null; if (Math.abs(y) > 1e7 || (Math.abs(ys[2]) > Math.abs(ys[1]) * 5 && Math.abs(ys[1]) > Math.abs(ys[0]) * 5)) return VO(Math.sign(y)); return gS(Math.abs(ys[2] - ys[1]) < 1e-5 ? Math.round(ys[2] * 1e6) / 1e6 : ys[2]); };
    const f0 = x => tinhAst(ast, { x }), ghVC = s => { const a = [1e3, 1e4, 1e5, 1e6].map(t => f0(s * t)); if (a.some(v => isNaN(v))) return null; if (a.some(v => v === Infinity || v === -Infinity)) { const z = a.find(v => !isFinite(v)); return VO(Math.sign(z)); } if (Math.abs(a[3]) > 1e5 && Math.abs(a[3]) > Math.abs(a[2]) * 1.5) return VO(Math.sign(a[3])); return gS(Math.round(a[3] * 1e5) / 1e5); };
    kh.forEach((k, ki) => {
      const a = k[0], b = k[1], aa = isFinite(a) ? a : -L, bb = isFinite(b) ? b : L;
      const ng = nghiemSo(x => fp(x), aa + 1e-7, bb - 1e-7, 6000).filter(x => !k.diem.some(d => Math.abs(d - x) < 1e-6));
      const dau = isFinite(a) ? { x: gS(a), k: 'L', val: isFinite(f(a)) ? gS(f(a)) : ghTai(a, 1) } : { x: VO(-1), k: 'L', val: ghVC(-1) };
      if (ki > 0) dau.k = 'L2'; cot.push(dau);
      if (isFinite(a) && !isFinite(f(a)) && dau.val && dau.val.inf) R.tcd.push(gS(a));
      const trong = ng.map(x => ({ x: gS(x), k: 'c', val: gS(f(x)) })).concat(k.diem.map(d => { const t = ghTai(d, -1), p = ghTai(d, 1); if ((t && t.inf) || (p && p.inf)) R.tcd.push(gS(d)); else R.lo.push({ x: gS(d), y: t }); return { x: gS(d), k: (t && t.inf) || (p && p.inf) ? 'p' : 'h', trai: t || gS(0), phai: p || gS(0) }; }));
      trong.sort((p, q) => p.x.v - q.x.v).forEach(z => { cot.push(z); if (z.k === 'c') R.crit.push({ x: z.x, y: z.val }); });
      const cuoi = isFinite(b) ? { x: gS(b), k: 'R', val: isFinite(f(b)) ? gS(f(b)) : ghTai(b, -1) } : { x: VO(1), k: 'R', val: ghVC(1) };
      if (ki < kh.length - 1) cuoi.k = 'R2'; cot.push(cuoi);
      if (isFinite(b) && !isFinite(f(b)) && cuoi.val && cuoi.val.inf) R.tcd.push(gS(b));
    });
    R.cot = cot;
    // tiệm cận ngang / xiên
    [-1, 1].forEach(s => { if (!kh.some(k => (s < 0 ? !isFinite(k[0]) : !isFinite(k[1])))) return; const g = ghVC(s); if (g && !g.inf) { if (!R.tcn.some(t => Math.abs(t.v - g.v) < 1e-6)) R.tcn.push(g); return; }
      const a1 = f(s * 1e6) / (s * 1e6), a2 = f(s * 1e5) / (s * 1e5); if (!isFinite(a1) || Math.abs(a1 - a2) > 1e-3 || Math.abs(a1) < 1e-6) return; const a = Math.round(a1 * 1e4) / 1e4, b1 = f(s * 1e6) - a * s * 1e6, b2 = f(s * 1e5) - a * s * 1e5;
      if (Math.abs(b1 - b2) < 1e-2 && isFinite(b1)) { const b = Math.round(b1 * 1e3) / 1e3; if (!R.tcx.some(t => Math.abs(t.a - a) < 1e-6 && Math.abs(t.b - b) < 1e-6)) R.tcx.push({ a, b }); } });
    R.ghT = cot[0].val; R.ghP = cot[cot.length - 1].val;
    R.oy = isFinite(f(0)) ? gS(f(0)) : null;
    R.ox = []; kh.forEach(k => { const xs0 = nghiemSo(f, isFinite(k[0]) ? k[0] : -L, isFinite(k[1]) ? k[1] : L, 6000); [k[0], k[1]].forEach(e => { if (isFinite(e) && Math.abs(f(e)) < 1e-9) xs0.push(e); }); xs0.forEach(x => { if (!R.ox.some(z => Math.abs(z.v - x) < 1e-6)) R.ox.push(gS(x)); }); }); R.ox.sort((p, q) => p.v - q.v);
    return R;
  }
  const daStr = q => { let t = ''; for (let i = q.c.length - 1; i >= 0; i--) { const a = q.c[i]; if (!a.n) continue; const m = a.n < 0 ? a.neg() : a, he = i && m.eq(1) ? '' : m.str(); t += (t ? (a.n < 0 ? ' − ' : ' + ') : (a.n < 0 ? '−' : '')) + he + (i ? (i === 1 ? 'x' : 'x^' + i) : ''); } return t || '0'; };
  /* ---------- dấu y' trên từng khoảng ---------- */
  function dauKhoang(R) {
    const c = R.cot, out = [];
    for (let i = 0; i < c.length - 1; i++) { const a = c[i], b = c[i + 1];
      if (a.k === 'R2' && b.k === 'L2') { out.push({ gap: true }); continue; }
      const l = isFinite(a.x.v) ? a.x.v : (isFinite(b.x.v) ? b.x.v - 1 - Math.abs(b.x.v) : -1), r = isFinite(b.x.v) ? b.x.v : (isFinite(a.x.v) ? a.x.v + 1 + Math.abs(a.x.v) : 1);
      const t = !isFinite(a.x.v) ? r - 1 - Math.abs(r) * 0.5 : !isFinite(b.x.v) ? l + 1 + Math.abs(l) * 0.5 : (l + r) / 2; const d = R.dhF(t);
      out.push({ s: Math.abs(d) < 1e-12 ? 0 : Math.sign(d) }); }
    return out;
  }
  /* ---------- VẼ BẢNG BIẾN THIÊN ---------- */
  function veBBT(x, R, Wc, Hc, o) {
    o = o || {}; const fs = o.fs || 16, c = R.cot, dk = R.dk, nh = R.tenDh || "y'", Lc = 52, top = 6, h1 = 40, h2 = 40, h3 = Math.max(110, Hc - top - h1 - h2 - 8), y1 = top + h1, y2 = y1 + h2, y3 = y2 + h3;
    const n = c.length, xL = Lc + 34, xR = Wc - 34, X = i => n === 1 ? (xL + xR) / 2 : xL + (xR - xL) * i / (n - 1);
    x.strokeStyle = NAVY; x.lineWidth = 1.5; x.strokeRect(4, top, Wc - 8, y3 - top); x.beginPath(); x.moveTo(4, y1); x.lineTo(Wc - 4, y1); x.moveTo(4, y2); x.lineTo(Wc - 4, y2); x.moveTo(Lc, top); x.lineTo(Lc, y3); x.stroke();
    nhan(x, 'x', Lc / 2 + 2, top + h1 / 2, { font: `italic ${fs + 1}px "Times New Roman",serif` }); nhan(x, nh, Lc / 2 + 2, y1 + h2 / 2, { font: `italic ${fs + 1}px "Times New Roman",serif` }); nhan(x, 'y', Lc / 2 + 2, y2 + h3 / 2, { font: `italic ${fs + 1}px "Times New Roman",serif` });
    const ghi = (g, px, py, al) => { if (!g) return null; return veCT(x, g.ct(), px, py, { fs, al: al || 'center', bl: 'middle', nen: false, mau: '#111' }); };
    // hàng x
    c.forEach((z, i) => ghi(z.x, X(i), top + h1 / 2));
    // vùng không xác định (giữa 2 khoảng của TXĐ)
    dk.forEach((d, i) => { if (!d.gap) return; const a = X(i) + 14, b = X(i + 1) - 14; C.soc(x, () => { x.beginPath(); x.rect(a, y1 + 1, b - a, y3 - y1 - 2); }, 'rgba(55,71,79,.6)', 7); });
    // hàng y': dấu
    dk.forEach((d, i) => { if (d.gap) return; nhan(x, d.s > 0 ? '+' : d.s < 0 ? '−' : '0', (X(i) + X(i + 1)) / 2, y1 + h2 / 2, { font: `bold ${fs + 3}px "Times New Roman",serif`, mau: '#111', vien: false }); });
    c.forEach((z, i) => { if (z.k === 'c') nhan(x, '0', X(i), y1 + h2 / 2, { font: `${fs}px "Times New Roman",serif`, mau: '#111', vien: false });
      if (z.k === 'p' || z.k === 'h' || z.k === 'R2' || z.k === 'L2') { if (z.k === 'R2' || z.k === 'L2') return; x.save(); x.strokeStyle = '#111'; x.lineWidth = 1.3; [-2.5, 2.5].forEach(d => { x.beginPath(); x.moveTo(X(i) + d, y1); x.lineTo(X(i) + d, y3); x.stroke(); }); x.restore(); } });
    // hàng y: vị trí giá trị
    const yT = y2 + 20, yB = y3 - 16, yM = (y2 + y3) / 2;
    const muc = (g, sL, sR) => { if (g && g.inf) return g.inf > 0 ? yT : yB; if (sL == null) return sR > 0 ? yB : sR < 0 ? yT : yM; if (sR == null) return sL > 0 ? yT : sL < 0 ? yB : yM; if (sL > 0 && sR < 0) return yT; if (sL < 0 && sR > 0) return yB; return yM; };
    const diem = [];     // {i, ben:'L'|'R'|'C', y, w}
    c.forEach((z, i) => { const sL = i > 0 && !dk[i - 1].gap ? dk[i - 1].s : null, sR = i < dk.length && !dk[i].gap ? dk[i].s : null;
      if (z.k === 'p' || z.k === 'h') { const yl = muc(z.trai, sL, null), yr = muc(z.phai, null, sR); const bl = ghi(z.trai, X(i) - 7, yl, 'right'), br = ghi(z.phai, X(i) + 7, yr, 'left'); diem.push({ i, ben: 'L', y: yl, x: X(i) - 7 - (bl ? bl.w : 0) / 2, w: bl ? bl.w : 0, rx: X(i) - 7 - (bl ? bl.w : 0), h: bl ? bl.h : 0 }, { i, ben: 'R', y: yr, x: X(i) + 7, w: br ? br.w : 0, h: br ? br.h : 0 }); }
      else { const yy = muc(z.val, sL, sR); const b = ghi(z.val, X(i), yy); diem.push({ i, ben: 'C', y: yy, w: b ? b.w : 0, h: b ? b.h : 0 }); } });
    // mũi tên
    x.save(); x.strokeStyle = '#111'; x.lineWidth = 1.3;
    for (let i = 0; i < n - 1; i++) { if (dk[i].gap) continue; const a = diem.find(d => d.i === i && (d.ben === 'C' || d.ben === 'R')), b = diem.find(d => d.i === i + 1 && (d.ben === 'C' || d.ben === 'L')); if (!a || !b) continue;
      const ax = a.ben === 'R' ? a.x + a.w + 4 : X(i) + a.w / 2 + 5, bx = b.ben === 'L' ? X(i + 1) - 7 - b.w - 4 : X(i + 1) - b.w / 2 - 5;
      const dy = (b.y - a.y), ay = a.y + (dy > 0 ? a.h * 0.45 : dy < 0 ? -a.h * 0.45 : 0), by = b.y - (dy > 0 ? b.h * 0.55 : dy < 0 ? -b.h * 0.55 : 0);
      if (bx - ax > 8) C.muiTen(x, ax, ay, bx, by, { L: 9, r: 0.35 }); }
    x.restore();
  }
  /* ---------- công cụ ---------- */
  function bangBienThien() {
    const K = C.khung({ id: 'cs181bbt', ten: '📊 Bảng biến thiên – đồ thị – các bước khảo sát', rong: 1120, cls: 'bbt181', trai: `
      <label class="c-o">Loại hàm số <select data-loai>${LOAI.map(l => `<option value="${l[0]}">${l[1]}</option>`).join('')}</select></label>
      <div class="c181-he" data-he></div>
      <label class="c-o" data-bk hidden>y = <input class="c-in" data-bt value="x*e^(-x)" placeholder="vd: sqrt(4 - x^2), x + 1/x, ln(x)/x, x*e^x"></label>
      <div class="o-nut"><button data-chay class="chinh">▶ Khảo sát</button><label class="o-ck"><input type="checkbox" data-fx> Viết f'(x) thay cho y'</label></div>
      <div class="c181-tuy"><b style="font-size:12.5px">Đồ thị</b>
        <label class="o-ck"><input type="checkbox" data-o="tc" checked> Đường tiệm cận (nét đứt mảnh)</label>
        <label class="o-ck"><input type="checkbox" data-o="db" checked> Điểm đặc biệt (cực trị, giao trục)</label>
        <label class="o-ck"><input type="checkbox" data-o="luoi"> Lưới ô vuông</label>
        <label class="o-ck"><input type="checkbox" data-o="mien"> Hiện miền giới hạn bởi các đường</label>
        <div class="c181-hang" data-mien hidden>đồ thị, y = <input data-g value="0" style="width:70px">, x = <input data-a style="width:56px">, x = <input data-b style="width:56px">
          <select data-kieu><option value="to">tô màu</option><option value="soc">kẻ sọc</option><option value="ca">tô + sọc</option></select><input type="color" data-mau value="#22d1fd"></div></div>
      <div class="o-kq c181-buoc"></div>`,
      o: [{ k: 'b', ten: 'Bảng biến thiên', w: 640, h: 220, coDinh: true }, { k: 'd', ten: 'Đồ thị', w: 640, h: 440 }] });
    if (!K) return; const { th } = K, buoc = th.querySelector('.c181-buoc'), heEl = th.querySelector('[data-he]');
    const S = { R: null, v: { x0: -4, x1: 4, y0: -3, y1: 3 } };
    function datLoai() { const l = LOAI.find(z => z[0] === th.querySelector('[data-loai]').value); th.querySelector('[data-bk]').hidden = l[0] !== 'bk';
      heEl.innerHTML = l[2].map((k, i) => `<label>${k} = <input data-h="${k}" value="${l[3].split(';')[i].trim()}"></label>`).join(''); chay(); }
    function chay() {
      const loai = th.querySelector('[data-loai]').value; let R;
      try {
        if (loai === 'bk') { const s = th.querySelector('[data-bt]').value.replace(/^\s*y\s*=\s*/, ''); const a = docAst(s), pq = phanThuc(a); R = pq && pq[0].bac >= 0 ? ptChinhXac(pq[0], pq[1], a) : ptSo(a); }
        else { const h = [...heEl.querySelectorAll('[data-h]')].map(i => { const q = docQ(i.value); if (!q) throw Error(`Hệ số ${i.dataset.h} chưa đúng (vd 2, -1/2, 0,5)`); return q; });
          if (!h[0].n) throw Error('Hệ số a phải khác 0');
          let P, Qd; if (loai[0] === 'b') { P = new Da(h.slice().reverse()); Qd = new Da([1]); } else if (loai === 'p11') { P = new Da([h[1], h[0]]); Qd = new Da([h[3], h[2]]); if (!h[2].n) throw Error('c phải khác 0 (nếu c = 0 hàm là bậc nhất)'); if (!h[0].mul(h[3]).sub(h[1].mul(h[2])).n) throw Error('ad − bc = 0: hàm số là hàm hằng (trừ một điểm)'); } else { P = new Da([h[2], h[1], h[0]]); Qd = new Da([h[4], h[3]]); if (!h[3].n) throw Error('d phải khác 0'); }
          R = ptChinhXac(P, Qd, Qd.bac <= 0 ? P.ast() : Ch(P.ast(), Qd.ast())); }
      } catch (e) { buoc.innerHTML = `<span class="loi">${esc(e.message)}</span>`; S.R = null; K.veHet(); return; }
      R.dk = dauKhoang(R); R.tenDh = th.querySelector('[data-fx]').checked ? "f'(x)" : "y'"; S.R = R; viet(); khungTD(); macDinhMien(); K.veHet(); }
    /* ----- các bước khảo sát ----- */
    function viet() {
      const R = S.R, yD = R.tenDh === "f'(x)" ? "f'(x)" : "y'", L = [], k = katex, fx = texAst(R.ast);
      L.push(`<b class="bb">Hàm số:</b> ${k('y=' + fx)}`);
      L.push(`<b class="bb">Bước 1.</b> Tập xác định: ${k(R.TXD)}.`);
      const cs = R.crit;
      L.push(`<b class="bb">Bước 2.</b> Đạo hàm: ${k(yD + '=' + R.dhTex)}.`);
      if (cs.length) L.push(`&nbsp;&nbsp;${k(yD + '=0')} khi ${cs.map(c => k('x=' + c.x.tex())).join('; ')}${R.gan || cs.some(c => c.x.gan) ? ' (giá trị gần đúng)' : ''}.`);
      else { const ds = R.dk.filter(d => !d.gap).map(d => d.s); L.push(`&nbsp;&nbsp;${k(yD)} ${ds.every(s => s > 0) ? k('>0') : ds.every(s => s < 0) ? k('<0') : 'không đổi dấu'} với mọi ${k('x\\in D')}.`); }
      // giới hạn, tiệm cận
      const gl = [], tc = [];
      R.cot.forEach(z => { if (z.k === 'L' && !isFinite(z.x.v)) gl.push(`\\lim\\limits_{x\\to-\\infty}y=${z.val ? z.val.tex() : '?'}`); if (z.k === 'R' && !isFinite(z.x.v)) gl.push(`\\lim\\limits_{x\\to+\\infty}y=${z.val ? z.val.tex() : '?'}`);
        if (z.k === 'p') gl.push(`\\lim\\limits_{x\\to\\left(${z.x.tex()}\\right)^-}y=${z.trai.tex()};\\ \\lim\\limits_{x\\to\\left(${z.x.tex()}\\right)^+}y=${z.phai.tex()}`); });
      R.tcd.forEach(z => tc.push(`đường thẳng ${k('x=' + z.tex())} là <b>tiệm cận đứng</b>`));
      R.tcn.forEach(z => tc.push(`đường thẳng ${k('y=' + z.tex())} là <b>tiệm cận ngang</b>`));
      R.tcx.forEach(q => tc.push(`đường thẳng ${k('y=' + (q instanceof Da ? texAst(q.ast()) : C.tex(`${dep(q.a)}x + ${dep(q.b)}`).replace(/\+-/g, '-')))} là <b>tiệm cận xiên</b>`));
      L.push(`<b class="bb">Bước 3.</b> Giới hạn${tc.length ? ', tiệm cận' : ''}: ${gl.map(t => k(t)).join('; ') || '—'}.`);
      if (tc.length) L.push('&nbsp;&nbsp;Suy ra ' + tc.join('; ') + ' của đồ thị hàm số.');
      L.push(`<b class="bb">Bước 4.</b> Bảng biến thiên (ô bên phải).`);
      // kết luận
      const db = [], nb = []; R.dk.forEach((d, i) => { if (d.gap || !d.s) return; const a = R.cot[i], b = R.cot[i + 1], t = `\\left(${a.x.tex()};\\,${b.x.tex()}\\right)`; (d.s > 0 ? db : nb).push(k(t)); });
      L.push(`<b class="bb">Bước 5.</b> <span class="kl">Kết luận:</span> ${db.length ? 'hàm số đồng biến trên ' + db.join(' và ') : ''}${db.length && nb.length ? '; ' : ''}${nb.length ? 'nghịch biến trên ' + nb.join(' và ') : ''}.`);
      const cd = [], ct = []; R.cot.forEach((z, i) => { if (z.k !== 'c') return; const sL = R.dk[i - 1] && R.dk[i - 1].s, sR = R.dk[i] && R.dk[i].s; if (sL > 0 && sR < 0) cd.push(z); else if (sL < 0 && sR > 0) ct.push(z); });
      cd.forEach(z => L.push(`&nbsp;&nbsp;Hàm số đạt <b>cực đại</b> tại ${k('x=' + z.x.tex())}, ${k('y_{CĐ}=' + z.val.tex())}.`));
      ct.forEach(z => L.push(`&nbsp;&nbsp;Hàm số đạt <b>cực tiểu</b> tại ${k('x=' + z.x.tex())}, ${k('y_{CT}=' + z.val.tex())}.`));
      if (!cd.length && !ct.length) L.push('&nbsp;&nbsp;Hàm số không có cực trị.');
      // điểm đặc biệt
      const dd = []; if (R.oy) dd.push(`giao với Oy tại ${k(`\\left(0;\\,${R.oy.tex()}\\right)`)}`); if (R.ox.length) dd.push(`giao với Ox tại ${R.ox.map(z => k(`\\left(${z.tex()};\\,0\\right)`)).join(', ')}`);
      if (R.tam) dd.push(`nhận ${R.tam.ten} ${k(`I\\left(${R.tam.x.tex()};\\,${R.tam.y.tex()}\\right)`)} làm tâm đối xứng`);
      if (R.lo.length) dd.push(`có điểm bị khoét ${R.lo.map(z => k(`\\left(${z.x.tex()};\\,${z.y ? z.y.tex() : '?'}\\right)`)).join(', ')}`);
      L.push(`<b class="bb">Bước 6.</b> Đồ thị${dd.length ? ': ' + dd.join('; ') : ''}.`);
      buoc.innerHTML = L.join('<br>');
    }
    /* ----- đồ thị ----- */
    function khungTD() { const R = S.R; if (!R) return; const xs = [0], ys = [0];
      R.crit.forEach(c => { if (isFinite(c.x.v)) { xs.push(c.x.v); ys.push(c.y.v); } }); R.ox.forEach(z => xs.push(z.v)); if (R.oy) ys.push(R.oy.v); R.tcd.forEach(z => xs.push(z.v)); R.tcn.forEach(z => ys.push(z.v)); if (R.tam) { xs.push(R.tam.x.v); ys.push(R.tam.y.v); }
      R.cot.forEach(z => { if (isFinite(z.x.v)) xs.push(z.x.v); });
      let a = Math.min(...xs), b = Math.max(...xs); const w = Math.max(2.5, b - a); a -= w * 0.35 + 0.8; b += w * 0.35 + 0.8;
      const yd = ys.filter(isFinite); if (yd.length < 3) for (let i = 0; i <= 40; i++) { const y = R.f(a + (b - a) * i / 40); if (isFinite(y) && Math.abs(y) < 30) yd.push(y); }
      let c = Math.min(...yd), d = Math.max(...yd); const h = Math.max(2.5, d - c); c -= h * 0.35 + 0.8; d += h * 0.35 + 0.8;
      S.v = { x0: a, x1: b, y0: c, y1: d };
      // ưu tiên 1:1 nếu không méo quá
      const kx = (b - a) / K.Wc.d, ky = (d - c) / K.Hc.d; if (kx / ky < 2.2 && ky / kx < 2.2) { const k0 = Math.max(kx, ky), cx = (a + b) / 2, cy = (c + d) / 2; S.v = { x0: cx - k0 * K.Wc.d / 2, x1: cx + k0 * K.Wc.d / 2, y0: cy - k0 * K.Hc.d / 2, y1: cy + k0 * K.Hc.d / 2 }; } }
    function macDinhMien() { const R = S.R; if (!R) return; const a = th.querySelector('[data-a]'), b = th.querySelector('[data-b]'); if (a.dataset.tay) return; const r = R.ox.filter(z => isFinite(z.v)).map(z => z.v).sort((p, q) => p - q);
      let u, v; if (r.length >= 2) { u = r[0]; v = r[1]; } else if (r.length === 1) { u = r[0]; v = r[0] + 2; } else { u = 0; v = 2; } a.value = dep(u).replace('−', '-'); b.value = dep(v).replace('−', '-'); }
    K.ve.b = (xc, op) => { const x = K.ctx('b', xc, op); if (!S.R) return; veBBT(x, S.R, K.Wc.b, K.Hc.b, {}); };
    K.ve.d = (xc, op) => {
      const x = K.ctx('d', xc, op), R = S.R, Wc = K.Wc.d, Hc = K.Hc.d, V = S.v; if (!R) return;
      const X = t => (t - V.x0) / (V.x1 - V.x0) * Wc, Y = t => Hc - (t - V.y0) / (V.y1 - V.y0) * Hc, nX = p => V.x0 + p / Wc * (V.x1 - V.x0), chk = k => th.querySelector(`[data-o=${k}]`).checked;
      const bx = buocTruc(V.x1 - V.x0), by = buocTruc(V.y1 - V.y0);
      if (chk('luoi') && !(op && op.trong)) { x.strokeStyle = '#e8eef6'; x.lineWidth = 1; x.beginPath(); for (let t = Math.ceil(V.x0 / bx) * bx; t <= V.x1; t += bx) { x.moveTo(X(t), 0); x.lineTo(X(t), Hc); } for (let t = Math.ceil(V.y0 / by) * by; t <= V.y1; t += by) { x.moveTo(0, Y(t)); x.lineTo(Wc, Y(t)); } x.stroke(); }
      // miền giới hạn
      if (chk('mien')) { try { const g = docAst(th.querySelector('[data-g]').value || '0'), a = tinhAst(docAst(th.querySelector('[data-a]').value)), b = tinhAst(docAst(th.querySelector('[data-b]').value)), G = t => tinhAst(g, { x: t });
        if (isFinite(a) && isFinite(b) && a !== b) { const lo = Math.min(a, b), hi = Math.max(a, b), N = 300, duong = () => { x.beginPath(); for (let i = 0; i <= N; i++) { const t = lo + (hi - lo) * i / N, y = R.f(t); if (!isFinite(y)) continue; i ? x.lineTo(X(t), Y(y)) : x.moveTo(X(t), Y(y)); } for (let i = N; i >= 0; i--) { const t = lo + (hi - lo) * i / N; x.lineTo(X(t), Y(G(t))); } x.closePath(); };
          const kieu = th.querySelector('[data-kieu]').value, mau = th.querySelector('[data-mau]').value; if (kieu !== 'soc') { duong(); x.fillStyle = mau + '70'; x.fill(); } if (kieu !== 'to') C.soc(x, duong, mau, 7);
          let s = 0; const M = 2000; for (let i = 0; i < M; i++) { const t = lo + (hi - lo) * (i + 0.5) / M; s += Math.abs(R.f(t) - G(t)); } S.dt = s * (hi - lo) / M; } } catch (e) { S.dt = null; } } else S.dt = null;
      // trục
      x.strokeStyle = NAVY; x.lineWidth = 1.4; const oy = Math.max(1, Math.min(Hc - 1, Y(0))), ox = Math.max(1, Math.min(Wc - 1, X(0)));
      C.muiTen(x, 2, oy, Wc - 3, oy, { L: 9 }); C.muiTen(x, ox, Hc - 2, ox, 3, { L: 9 }); nhan(x, 'x', Wc - 10, oy + 15, { font: 'italic 16px "Times New Roman",serif' }); nhan(x, 'y', ox + 12, 10, { font: 'italic 16px "Times New Roman",serif' });
      for (let t = Math.ceil(V.x0 / bx) * bx; t <= V.x1; t += bx) { if (Math.abs(t) < bx / 2) continue; const px = X(t); if (px < 10 || px > Wc - 20) continue; x.beginPath(); x.moveTo(px, oy - 3); x.lineTo(px, oy + 3); x.stroke(); nhan(x, vn(t), px, oy + 13, { font: '12px "Times New Roman",serif' }); }
      for (let t = Math.ceil(V.y0 / by) * by; t <= V.y1; t += by) { if (Math.abs(t) < by / 2) continue; const py = Y(t); if (py < 18 || py > Hc - 8) continue; x.beginPath(); x.moveTo(ox - 3, py); x.lineTo(ox + 3, py); x.stroke(); nhan(x, vn(t), ox - 6, py, { al: 'right', font: '12px "Times New Roman",serif' }); }
      if (V.x0 < 0 && V.x1 > 0 && V.y0 < 0 && V.y1 > 0) nhan(x, 'O', X(0) - 9, Y(0) + 11, { font: 'italic 14px "Times New Roman",serif' });
      // tiệm cận (nét đứt mảnh)
      if (chk('tc')) { x.save(); x.strokeStyle = '#455a64'; x.lineWidth = 1; x.setLineDash([6, 5]);
        R.tcd.forEach(z => { x.beginPath(); x.moveTo(X(z.v), 0); x.lineTo(X(z.v), Hc); x.stroke(); veCT(x, `x = ${z.ct()}`, X(z.v) + 5, 16, { fs: 13, mau: '#455a64' }); });
        R.tcn.forEach(z => { x.beginPath(); x.moveTo(0, Y(z.v)); x.lineTo(Wc, Y(z.v)); x.stroke(); veCT(x, `y = ${z.ct()}`, Wc - 6, Y(z.v) - 6, { fs: 13, al: 'right', mau: '#455a64' }); });
        R.tcx.forEach(q => { const g = q instanceof Da ? (t => q.at(t)) : (t => q.a * t + q.b); x.beginPath(); x.moveTo(0, Y(g(V.x0))); x.lineTo(Wc, Y(g(V.x1))); x.stroke(); const t = V.x0 + (V.x1 - V.x0) * 0.12; veCT(x, 'y = ' + (q instanceof Da ? daStr(q) : `${dep(q.a)}x + ${dep(q.b)}`.replace('+ −', '− ')), X(t) + 4, Y(g(t)) - 8, { fs: 13, mau: '#455a64' }); });
        x.restore(); }
      // đồ thị
      x.save(); x.strokeStyle = '#d62828'; x.lineWidth = 2.3; x.lineJoin = x.lineCap = 'round'; x.beginPath(); let co = false, py0 = 0; const N = Wc * 3;
      for (let i = 0; i <= N; i++) { const t = nX(i / 3), y = R.f(t), sy = Y(y); if (!isFinite(sy) || sy < -Hc * 4 || sy > Hc * 5 || (co && Math.abs(sy - py0) > Hc * 1.5)) { co = false; py0 = sy; continue; } co ? x.lineTo(i / 3, sy) : x.moveTo(i / 3, sy); co = true; py0 = sy; }
      x.stroke(); x.restore();
      R.lo.forEach(z => { if (!z.y) return; x.fillStyle = '#fff'; x.strokeStyle = '#d62828'; x.lineWidth = 1.8; x.beginPath(); x.arc(X(z.x.v), Y(z.y.v), 4.5, 0, 7); x.fill(); x.stroke(); });
      // điểm đặc biệt
      if (chk('db')) { const ds = R.crit.map(c => ({ x: c.x, y: c.y, ct: true })); if (R.oy) ds.push({ x: { v: 0, ct: () => '0' }, y: R.oy }); R.ox.forEach(z => ds.push({ x: z, y: { v: 0, ct: () => '0' } }));
        const hop = []; ds.forEach(p => { const px = X(p.x.v), py = Y(p.y.v); if (!isFinite(px) || !isFinite(py) || px < 0 || px > Wc || py < 0 || py > Hc) return;
          if (p.ct) { x.save(); x.setLineDash([4, 3]); x.strokeStyle = '#78909c'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px, Y(0)); x.moveTo(px, py); x.lineTo(X(0), py); x.stroke(); x.restore(); }
          x.fillStyle = '#0b1f3a'; x.beginPath(); x.arc(px, py, 3.4, 0, 7); x.fill(); if (hop.some(h => Math.abs(h[0] - px) < 30 && Math.abs(h[1] - py) < 16)) return; hop.push([px, py]);
          veCT(x, `(${p.x.ct()}; ${p.y.ct()})`, px + (px > Wc - 110 ? -6 : 6), py + (p.ct && p.y.v < (R.f(p.x.v + 1e-3) || 0) ? 20 : -8), { fs: 13, al: px > Wc - 110 ? 'right' : 'left', mau: '#0b1f3a' }); }); }
      // nhãn hàm
      const dB = R.crit.map(c => [X(c.x.v), Y(c.y.v)]).concat(R.ox.map(z => [X(z.v), Y(0)]), R.oy ? [[X(0), Y(R.oy.v)]] : []);
      for (const t of [0.85, 0.75, 0.92, 0.65, 0.3, 0.2, 0.55]) { const xv = V.x0 + (V.x1 - V.x0) * t, y = R.f(xv), py = Y(y); if (isFinite(py) && py > 30 && py < Hc - 30 && !dB.some(q => Math.abs(q[0] - X(xv)) < 90 && Math.abs(q[1] - py) < 40)) { veCT(x, { t: 'rel', op: '=', a: C.AST.V('y'), b: R.ast }, X(xv) - 4, py - 10, { fs: 15, al: 'right', mau: '#d62828' }); break; } }
      if (S.dt != null && chk('mien')) { const t = `S ≈ ${vn(S.dt, 4)}`; nhan(x, t, Wc - 8, Hc - 14, { al: 'right', font: 'bold 14px "Times New Roman",serif', mau: '#8a6a00' }); }
    };
    // sự kiện
    th.addEventListener('change', e => { const t = e.target; if (t.dataset.loai != null) { datLoai(); return; } if (t.dataset.o === 'mien') th.querySelector('[data-mien]').hidden = !t.checked; if (t.dataset.a != null || t.dataset.b != null) t.dataset.tay = '1'; if (t.dataset.fx != null) { chay(); return; } K.veHet(); });
    let hen = 0; th.addEventListener('input', e => { const t = e.target; if (t.dataset.h || t.dataset.bt != null) { clearTimeout(hen); hen = setTimeout(chay, 450); } else if (t.dataset.g != null || t.dataset.a != null || t.dataset.b != null) { if (t.dataset.a != null) th.querySelector('[data-a]').dataset.tay = '1'; K.ve.d(); } });
    th.addEventListener('click', e => { if (e.target.closest('[data-chay]')) chay(); });
    // kéo, phóng to đồ thị
    const cv = K.cv.d; cv.style.touchAction = 'none'; let keo = null;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); keo = { p: K.toaDo('d', e), v: Object.assign({}, S.v) }; });
    cv.addEventListener('pointermove', e => { if (!keo) return; const [px, py] = K.toaDo('d', e), dx = (px - keo.p[0]) / K.Wc.d * (keo.v.x1 - keo.v.x0), dy = (py - keo.p[1]) / K.Hc.d * (keo.v.y1 - keo.v.y0); S.v = { x0: keo.v.x0 - dx, x1: keo.v.x1 - dx, y0: keo.v.y0 + dy, y1: keo.v.y1 + dy }; K.ve.d(); });
    cv.addEventListener('pointerup', () => { keo = null; });
    cv.addEventListener('wheel', e => { e.preventDefault(); const [px, py] = K.toaDo('d', e), cx = S.v.x0 + px / K.Wc.d * (S.v.x1 - S.v.x0), cy = S.v.y0 + (K.Hc.d - py) / K.Hc.d * (S.v.y1 - S.v.y0), k = e.deltaY > 0 ? 1.15 : 0.87;
      if (!e.altKey) { S.v.x0 = cx + (S.v.x0 - cx) * k; S.v.x1 = cx + (S.v.x1 - cx) * k; } if (!e.shiftKey) { S.v.y0 = cy + (S.v.y0 - cy) * k; S.v.y1 = cy + (S.v.y1 - cy) * k; } K.ve.d(); }, { passive: false });
    th.querySelector('[data-loai]').value = 'b3'; datLoai();
  }
  W.CCBBT181 = { bangBienThien, _thu: { ptChinhXac, ptSo, dauKhoang, veBBT } };
})(window);
