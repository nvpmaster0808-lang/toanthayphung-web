/* =====================================================================
   BẢN 181 – CÔNG CỤ "PHÉP TOÁN TẬP HỢP"
   • Nhập A, B, C: khoảng, đoạn, nửa khoảng, ±∞, ℝ, ℚ, 𝕀 (số vô tỉ), ∅, tập hữu hạn {…}, hợp nhiều khoảng (∪)
     – ô trống = không có tập đó. Phép toán: giao, hợp, hiệu, phần bù và biểu thức tự gõ, vd (A ∪ B) \ C, C_R A.
   • 3 cách xem: Trục số (kiểu SGK: gạch bỏ phần không thuộc, hoặc tô đậm) · Giản đồ Ven 2 / 3 tập (tô vùng của phép toán,
     ghi phần tử từng vùng) · Công thức đếm n(A ∪ B), n(A ∪ B ∪ C) – nhập số đã biết, tự tính các vùng còn lại.
   ===================================================================== */
(function (W) {
  'use strict';
  const C = W.CC181; if (!C) return;
  const { D, NAVY, esc, toast, docAst, tinhAst, texAst, katex, veCT, doCT, nhan, soc, Q } = C;
  const MAU = { A: '#1565c0', B: '#d62828', C: '#2e7d32', R: '#8a6a00' };

  /* ---------- đầu mút ---------- */
  const VC = { v: Infinity }, AVC = { v: -Infinity };
  function dauMut(s) {
    s = s.trim().replace(/[−–]/g, '-').replace(/\s+/g, '');
    if (/^\+?(∞|oo|vôcùng|inf)$/i.test(s)) return { v: Infinity, tex: '+\\infty', s: '+∞' };
    if (/^-(∞|oo|vôcùng|inf)$/i.test(s)) return { v: -Infinity, tex: '-\\infty', s: '−∞' };
    const a = docAst(s), v = tinhAst(a); if (!isFinite(v)) throw Error('Không hiểu đầu mút "' + s + '"');
    const vo = /"(sqrt|cbrt|pi)"/.test(JSON.stringify(a)) && !C.phanSoGan(v, 10000, 1e-12);
    return { v, tex: texAst(a), a, s: s.replace(/-/g, '−'), vo };
  }
  /* ---------- tập hợp con của ℝ: danh sách khoảng { a, b, la, lb } (a, b là đầu mút) ---------- */
  const kh = (a, b, la, lb) => ({ a, b, la: la && isFinite(a.v), lb: lb && isFinite(b.v) });
  function chuan(L) {
    const r = L.filter(k => k.a.v < k.b.v || (k.a.v === k.b.v && k.la && k.lb)).sort((p, q) => p.a.v - q.a.v || (q.la - p.la)); const o = [];
    r.forEach(k => { const t = o[o.length - 1];
      if (t && (k.a.v < t.b.v || (k.a.v === t.b.v && (t.lb || k.la)))) { if (k.b.v > t.b.v) { t.b = k.b; t.lb = k.lb; } else if (k.b.v === t.b.v) t.lb = t.lb || k.lb; if (k.a.v === t.a.v) t.la = t.la || k.la; }
      else o.push(Object.assign({}, k)); });
    return o;
  }
  const hop = (X, Y) => chuan(X.concat(Y));
  function giao(X, Y) { const r = []; X.forEach(p => Y.forEach(q => { let a, la, b, lb;
    if (p.a.v > q.a.v) { a = p.a; la = p.la; } else if (p.a.v < q.a.v) { a = q.a; la = q.la; } else { a = p.a; la = p.la && q.la; }
    if (p.b.v < q.b.v) { b = p.b; lb = p.lb; } else if (p.b.v > q.b.v) { b = q.b; lb = q.lb; } else { b = p.b; lb = p.lb && q.lb; }
    if (a.v < b.v || (a.v === b.v && la && lb)) r.push(kh(a, b, la, lb)); })); return chuan(r); }
  const R_ = () => [kh(AVC, VC, false, false)];
  function bu(X) { const r = []; let a = { v: -Infinity, tex: '-\\infty', s: '−∞' }, la = false; X.forEach(k => { if (k.a.v > a.v || (k.a.v === a.v && la && !k.la && isFinite(a.v))) r.push(kh(a, k.a, la, !k.la)); a = k.b; la = !k.lb; });
    r.push(kh(a, { v: Infinity, tex: '+\\infty', s: '+∞' }, la, false)); return chuan(r.filter(k => k.a.v < k.b.v || (k.a.v === k.b.v && k.la && k.lb))); }
  const hieu = (X, Y) => giao(X, bu(Y));
  const bang = (X, Y) => X.length === Y.length && X.every((p, i) => p.a.v === Y[i].a.v && p.b.v === Y[i].b.v && p.la === Y[i].la && p.lb === Y[i].lb);
  /* ---------- tập có phần hữu tỉ q và phần vô tỉ i ---------- */
  const T_ = (q, i) => ({ q, i });
  const tHop = (X, Y) => T_(hop(X.q, Y.q), hop(X.i, Y.i)), tGiao = (X, Y) => T_(giao(X.q, Y.q), giao(X.i, Y.i)), tBu = X => T_(bu(X.q), bu(X.i)), tHieu = (X, Y) => T_(hieu(X.q, Y.q), hieu(X.i, Y.i));
  function docTap(s0) {
    let s = String(s0 || '').trim(); if (!s) return null;
    s = s.replace(/\s*(∪|\bU\b|hợp)\s*/g, '∪');
    const parts = s.split('∪'); let q = [], i = [];
    parts.forEach(p0 => { const p = p0.trim(); let m;
      if (/^(ℝ|R|\(\s*-\s*∞\s*;\s*\+?\s*∞\s*\))$/i.test(p)) { q = hop(q, R_()); i = hop(i, R_()); return; }
      if (/^(ℚ|Q)$/.test(p)) { q = hop(q, R_()); return; }
      if (/^(𝕀|I|ℝ\s*\\\s*ℚ|R\s*\\\s*Q)$/.test(p)) { i = hop(i, R_()); return; }
      if (/^(∅|rỗng|\{\s*\}|Ø|ø)$/i.test(p)) return;
      if ((m = /^\{(.*)\}$/.exec(p))) { m[1].split(/[;]/).map(t => t.trim()).filter(Boolean).forEach(t => { const d = dauMut(t); const k = [kh(d, d, true, true)]; if (d.vo) i = hop(i, k); else q = hop(q, k); }); return; }
      if ((m = /^([\[\(\]])\s*([^;]+);([^;]+?)\s*([\]\)\[])$/.exec(p))) { const a = dauMut(m[2]), b = dauMut(m[3]); if (a.v > b.v) throw Error(`Khoảng ${p}: đầu mút trái phải nhỏ hơn đầu mút phải`); const k = [kh(a, b, m[1] === '[', m[4] === ']')]; q = hop(q, k); i = hop(i, k); return; }
      // dạng bất phương trình: x > 2 ; -1 <= x < 3 ; x ≠ 2
      const b0 = p.replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/!=/g, '≠');
      if ((m = /^x\s*([<>≤≥≠=])\s*(.+)$/.exec(b0)) || (m = /^(.+?)\s*([<>≤≥])\s*x$/.exec(b0))) { let op = m[1] === 'x' || b0.startsWith('x') ? m[1] : null; let d, o;
        if (b0.startsWith('x')) { o = m[1]; d = dauMut(m[2]); } else { d = dauMut(m[1]); o = ({ '<': '>', '>': '<', '≤': '≥', '≥': '≤' })[m[2]]; }
        let k; if (o === '>') k = [kh(d, VC_(), false, false)]; else if (o === '≥') k = [kh(d, VC_(), true, false)]; else if (o === '<') k = [kh(AVC_(), d, false, false)]; else if (o === '≤') k = [kh(AVC_(), d, false, true)]; else if (o === '=') k = [kh(d, d, true, true)]; else k = bu([kh(d, d, true, true)]);
        q = hop(q, k); i = hop(i, k); return; }
      if ((m = /^(.+?)\s*([<≤])\s*x\s*([<≤])\s*(.+)$/.exec(b0))) { const a = dauMut(m[1]), b = dauMut(m[4]); const k = [kh(a, b, m[2] === '≤', m[3] === '≤')]; q = hop(q, k); i = hop(i, k); return; }
      throw Error(`Chưa hiểu "${p}". Viết dạng (1; 5], [2; +∞), {1; 2; 3}, ℝ, ℚ, 𝕀, ∅ hoặc x ≥ 2`); });
    return T_(q, i);
  }
  const VC_ = () => ({ v: Infinity, tex: '+\\infty', s: '+∞' }), AVC_ = () => ({ v: -Infinity, tex: '-\\infty', s: '−∞' });
  /* ---------- hiển thị ---------- */
  const laDiem = L => L.length && L.every(k => k.a.v === k.b.v);
  function texL(L) {
    if (!L.length) return '\\varnothing';
    if (L.length === 1 && !isFinite(L[0].a.v) && !isFinite(L[0].b.v)) return '\\mathbb{R}';
    // tách điểm lẻ
    const kh0 = L.filter(k => k.a.v !== k.b.v), d = L.filter(k => k.a.v === k.b.v);
    const t = kh0.map(k => `${k.la ? '\\left[' : '\\left('}${k.a.tex};\\,${k.b.tex}${k.lb ? '\\right]' : '\\right)'}`);
    if (d.length) t.push(`\\left\\{${d.map(k => k.a.tex).join(';\\,')}\\right\\}`);
    // ℝ \ {a}
    if (kh0.length >= 2 && !d.length && !isFinite(kh0[0].a.v) && !isFinite(kh0[kh0.length - 1].b.v) && kh0.every((k, i) => i === 0 || (kh0[i - 1].b.v === k.a.v && !kh0[i - 1].lb && !k.la))) return `\\mathbb{R}\\setminus\\left\\{${kh0.slice(1).map(k => k.a.tex).join(';\\,')}\\right\\}`;
    return t.join('\\cup ');
  }
  // tách tập (phần hữu tỉ q, phần vô tỉ i) thành: base = phần ℝ thật (gồm điểm lẻ đúng loại), chiQ / chiI = khoảng chỉ lấy số hữu tỉ / vô tỉ
  const voTi = d => !!d.vo;
  function thuc(S) {
    const chung = giao(S.q, S.i), qr = hieu(S.q, S.i), ir = hieu(S.i, S.q);
    const dq = qr.filter(k => k.a.v === k.b.v && !voTi(k.a)), di = ir.filter(k => k.a.v === k.b.v && voTi(k.a));
    return { base: chuan(chung.concat(dq, di)), chiQ: qr.filter(k => k.a.v !== k.b.v), chiI: ir.filter(k => k.a.v !== k.b.v) };
  }
  function texT(S) {
    const t = thuc(S), parts = [];
    if (t.base.length || (!t.chiQ.length && !t.chiI.length)) parts.push(texL(t.base));
    if (t.chiQ.length) parts.push(bang(t.chiQ, R_()) ? '\\mathbb{Q}' : `\\left(\\mathbb{Q}\\cap ${texL(t.chiQ)}\\right)`);
    if (t.chiI.length) parts.push(bang(t.chiI, R_()) ? '\\mathbb{I}' : `\\left(\\mathbb{I}\\cap ${texL(t.chiI)}\\right)`);
    return parts.join('\\cup ');
  }
  /* ---------- biểu thức tập hợp ---------- */
  function docBT(s) {
    s = s.replace(/\s+/g, '').replace(/∖/g, '\\').replace(/C_?R|C_?ℝ|∁/g, '~').replace(/hop|hợp/gi, '∪').replace(/giao/gi, '∩').replace(/U(?=[ABC(])/g, '∪').replace(/n(?=[ABC(])/g, '∩');
    let p = 0; const cur = () => s[p];
    function bt() { let a = mot(); while (p < s.length && '∪∩\\'.includes(cur())) { const o = s[p++]; const b = mot(); a = { o, a, b }; } return a; }
    function mot() { let a; if (cur() === '~') { p++; a = { o: '~', a: mot() }; } else if (cur() === '(') { p++; a = bt(); if (s[p++] !== ')') throw Error('Thiếu dấu )'); } else if (/[ABC]/.test(cur())) a = { t: s[p++] }; else throw Error('Biểu thức: dùng A, B, C, ∩, ∪, \\, C_R (phần bù) và dấu ngoặc');
      while (cur() === "'") { p++; a = { o: '~', a }; } return a; }
    const r = bt(); if (p < s.length) throw Error('Thừa kí tự trong biểu thức'); return r;
  }
  const btTap = (e, S) => e.t ? (S[e.t] || (() => { throw Error(`Chưa nhập tập ${e.t}`); })()) : e.o === '~' ? tBu(btTap(e.a, S)) : e.o === '∪' ? tHop(btTap(e.a, S), btTap(e.b, S)) : e.o === '∩' ? tGiao(btTap(e.a, S), btTap(e.b, S)) : tHieu(btTap(e.a, S), btTap(e.b, S));
  const btBool = (e, z) => e.t ? z[e.t] : e.o === '~' ? !btBool(e.a, z) : e.o === '∪' ? btBool(e.a, z) || btBool(e.b, z) : e.o === '∩' ? btBool(e.a, z) && btBool(e.b, z) : btBool(e.a, z) && !btBool(e.b, z);
  const btTex = e => e.t ? e.t : e.o === '~' ? `C_{\\mathbb{R}}${e.a.t ? e.a.t : `\\left(${btTex(e.a)}\\right)`}` : `${e.a.o && e.a.o !== '~' ? `\\left(${btTex(e.a)}\\right)` : btTex(e.a)}${({ '∪': '\\cup ', '∩': '\\cap ', '\\': '\\setminus ' })[e.o]}${e.b.o && e.b.o !== '~' ? `\\left(${btTex(e.b)}\\right)` : btTex(e.b)}`;
  const coTap = (e, k) => e.t ? e.t === k : coTap(e.a, k) || (e.b ? coTap(e.b, k) : false);

  /* ---------- giải hệ đếm Ven ---------- */
  // vùng (3 tập): bit A=1, B=2, C=4 → 1..7 (0 = ngoài)
  const NHAN = { 'A': [1, 3, 5, 7], 'B': [2, 3, 6, 7], 'C': [4, 5, 6, 7], 'A∩B': [3, 7], 'A∩C': [5, 7], 'B∩C': [6, 7], 'A∩B∩C': [7], 'A∪B': [1, 2, 3, 5, 6, 7], 'A∪B∪C': [1, 2, 3, 4, 5, 6, 7], 'U': [0, 1, 2, 3, 4, 5, 6, 7] };
  function giaiDem(biet, ba) {
    const vung = ba ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3], co = vung.map(() => null), pt = [];
    Object.entries(biet).forEach(([k, v]) => { let ds = NHAN[k]; if (!ba) { if (/C/.test(k)) return; ds = ds.filter(z => z < 4); if (k === 'A∪B') ds = [1, 2, 3]; } pt.push({ ds: ds.map(z => vung.indexOf(z)), v: Q.of(v) }); });
    // Gauss trên số hữu tỉ
    const n = vung.length, Ma = pt.map(e => { const r = Array(n).fill(0).map(() => new Q(0)); e.ds.forEach(j => { r[j] = new Q(1); }); return { r, v: e.v }; });
    let h = 0; const tru = [];
    for (let c = 0; c < n && h < Ma.length; c++) { const piv = Ma.findIndex((e, i) => i >= h && e.r[c].n); if (piv < 0) continue; [Ma[h], Ma[piv]] = [Ma[piv], Ma[h]]; const k = Ma[h].r[c]; Ma[h].r = Ma[h].r.map(x => x.div(k)); Ma[h].v = Ma[h].v.div(k);
      Ma.forEach((e, i) => { if (i !== h && e.r[c].n) { const f = e.r[c]; e.r = e.r.map((x, j) => x.sub(Ma[h].r[j].mul(f))); e.v = e.v.sub(Ma[h].v.mul(f)); } }); tru.push(c); h++; }
    if (Ma.some(e => e.r.every(x => !x.n) && e.v.n)) return { loi: 'Các số đã nhập mâu thuẫn nhau.' };
    Ma.forEach(e => { const nz = e.r.map((x, j) => x.n ? j : -1).filter(j => j >= 0); if (nz.length === 1) co[nz[0]] = e.v; });
    return { co, vung };
  }

  /* ---------- công cụ ---------- */
  function tapHop() {
    const K = C.khung({ id: 'cs181th', ten: '⋂ Phép toán tập hợp', rong: 980, cls: 'th181', trai: `
      <div class="c181-tab" data-nhom="che"><button data-che="truc" class="on">📏 Trục số</button><button data-che="ven">◎ Giản đồ Ven</button><button data-che="dem">🔢 Công thức đếm</button></div>
      <div class="c181-ky">${['[', ']', '(', ')', ';', '−∞', '+∞', '∪', '∅', 'ℝ', 'ℚ', '𝕀', '√', '{', '}'].map(k => `<button data-ky="${k}">${k}</button>`).join('')}</div>
      <div class="c181-nhap">${['A', 'B', 'C'].map(k => `<label><b style="color:${MAU[k]}">${k} =</b><input data-tap="${k}" placeholder="${k === 'C' ? 'để trống nếu không có tập C' : ''}" value="${({ A: '(−2; 3]', B: '[1; +∞)', C: '' })[k]}"></label>`).join('')}</div>
      <div class="c181-goi">Ví dụ: <code>(−∞; 2)</code> · <code>[−1; √2)</code> · <code>(1; 5] ∪ {7}</code> · <code>{1; 2; 3}</code> · <code>ℝ</code> · <code>ℚ</code> · <code>𝕀</code> · <code>x ≥ 2</code> · ô trống = không có tập.</div>
      <div class="c181-pt">${['A∩B', 'A∪B', 'A\\B', 'B\\A', "C_R A", "C_R B", 'A∩B∩C', 'A∪B∪C', '(A∪B)∩C', '(A∩B)∪C', 'A\\(B∪C)', "C_R (A∩B)"].map(k => `<button data-pt="${k}">${k.replace(/C_R /, 'C<sub>ℝ</sub>')}</button>`).join('')}</div>
      <label class="c-o">Biểu thức (tự gõ) <input data-bt value="A∩B"></label>
      <div class="c181-tuy" data-cho="truc"><label class="o-ck"><input type="radio" name="kt181" value="sgk" checked> Gạch bỏ phần không thuộc (kiểu SGK)</label><label class="o-ck"><input type="radio" name="kt181" value="to"> Tô đậm phần thuộc tập</label><label class="o-ck"><input type="checkbox" data-hang checked> Vẽ cả trục của A, B, C</label></div>
      <div class="c181-tuy" data-cho="ven" hidden><label class="o-ck"><input type="checkbox" data-socven> Kẻ sọc vùng (thay cho tô màu)</label><label class="o-ck">Màu vùng <input type="color" data-mauven value="#22d1fd"></label><label class="o-ck"><input type="checkbox" data-phantu checked> Ghi phần tử / số lượng vào từng vùng</label><label class="o-ck"><input type="checkbox" data-ba> Luôn vẽ 3 tập</label></div>
      <div class="c181-tuy c181-dem" data-cho="dem" hidden>
        <div class="c181-goi">Nhập các số đã biết (để trống ô chưa biết) – em tự tính các vùng còn lại và ghi lên giản đồ Ven.</div>
        <div class="c181-luoi">${['U', 'A', 'B', 'C', 'A∩B', 'A∩C', 'B∩C', 'A∩B∩C', 'A∪B', 'A∪B∪C'].map(k => `<label>n(${k === 'U' ? 'U' : k}) <input data-n="${k}" inputmode="numeric"></label>`).join('')}</div>
        <div class="o-nut"><button data-mau-dem="2">Ví dụ 2 tập</button><button data-mau-dem="3">Ví dụ 3 tập</button><button data-xoa-dem>Xoá số</button></div></div>
      <div class="o-kq c-kq"></div>`, o: [{ k: 'h', ten: 'Hình', w: 560, h: 420 }] });
    if (!K) return; const { th } = K, kq = th.querySelector('.c-kq'); const cv = K.cv.h;
    const S = { che: 'truc', bt: 'A∩B', o: null };
    let o_ = th.querySelector('[data-tap=A]');
    th.addEventListener('focusin', e => { if (e.target.matches('input[data-tap],input[data-bt],input[data-n]')) o_ = e.target; });
    function doc() { const r = {}; ['A', 'B', 'C'].forEach(k => { const v = th.querySelector(`[data-tap=${k}]`).value; const t = docTap(v); if (t) r[k] = t; }); return r; }
    const huuHan = t => t && laDiem(t.q) && laDiem(t.i.length ? t.i : t.q) && (bang(t.q, t.i) || !t.i.length || !t.q.length || true) && laDiem(hop(t.q, t.i));
    function tinh() {
      let Ts, e, R, loi = '';
      try { Ts = doc(); } catch (er) { loi = er.message; }
      try { e = docBT(th.querySelector('[data-bt]').value || 'A'); } catch (er) { loi = loi || er.message; }
      if (!loi && e) try { R = btTap(e, Ts); } catch (er) { loi = er.message; }
      S.Ts = Ts || {}; S.e = e; S.R = R; S.loi = loi;
      // kết quả chữ
      const L = []; if (loi) L.push(`<span class="loi">${esc(loi)}</span>`);
      if (R) L.push(`<div class="c181-kqc">${katex(btTex(e) + '=' + texT(R))}</div>`);
      const co = ['A', 'B', 'C'].filter(k => S.Ts[k]);
      co.forEach(k => L.push(katex(`${k}=${texT(S.Ts[k])}`)));
      const ps = []; for (let i = 0; i < co.length; i++) for (let j = i + 1; j < co.length; j++) { const a = co[i], b = co[j], X = S.Ts[a], Y = S.Ts[b];
        ps.push(`${a}\\cap ${b}=${texT(tGiao(X, Y))}`, `${a}\\cup ${b}=${texT(tHop(X, Y))}`, `${a}\\setminus ${b}=${texT(tHieu(X, Y))}`, `${b}\\setminus ${a}=${texT(tHieu(Y, X))}`); }
      co.forEach(k => ps.push(`C_{\\mathbb{R}}${k}=${texT(tBu(S.Ts[k]))}`));
      if (co.length === 3) ps.push(`A\\cap B\\cap C=${texT(tGiao(tGiao(S.Ts.A, S.Ts.B), S.Ts.C))}`, `A\\cup B\\cup C=${texT(tHop(tHop(S.Ts.A, S.Ts.B), S.Ts.C))}`);
      if (ps.length) L.push('<div class="c181-ds">' + ps.map(t => katex(t)).join('<br>') + '</div>');
      if (S.che === 'dem') L.push(...demKQ());
      kq.innerHTML = L.join('<br>');
      K.ve.h();
    }
    /* ----- trục số ----- */
    function veTruc(x, op) {
      const Wc = K.Wc.h, Hc = K.Hc.h, Ts = S.Ts || {}, co = ['A', 'B', 'C'].filter(k => Ts[k]), hang = th.querySelector('[data-hang]').checked, sgk = th.querySelector('input[name=kt181]:checked').value === 'sgk';
      const rows = (hang ? co.map(k => ({ ten: k, T: Ts[k], mau: MAU[k] })) : []).concat(S.R ? [{ ten: 'KQ', T: S.R, mau: MAU.R, tex: btTex(S.e) }] : []);
      if (!rows.length) { nhan(x, 'Nhập tập A, B (C nếu có) ở bên trái.', Wc / 2, Hc / 2, { font: '15px "Be Vietnam Pro",sans-serif', mau: '#607d8b' }); return; }
      // các đầu mút hữu hạn của mọi tập
      const mut = []; rows.forEach(r => [r.T.q, r.T.i].forEach(L => L.forEach(k => [k.a, k.b].forEach(d => { if (isFinite(d.v) && !mut.some(m => Math.abs(m.v - d.v) < 1e-12)) mut.push(d); }))));
      mut.sort((a, b) => a.v - b.v);
      const x0 = 70, x1 = Wc - 30, n = mut.length, pos = v => { if (v === -Infinity) return x0 - 10; if (v === Infinity) return x1 + 10; if (!n) return (x0 + x1) / 2; const i = mut.findIndex(m => Math.abs(m.v - v) < 1e-12); if (i >= 0) return x0 + 40 + (x1 - x0 - 80) * (n === 1 ? 0.5 : i / (n - 1)); return (x0 + x1) / 2; };
      const hR = Math.min(90, (Hc - 20) / rows.length);
      rows.forEach((r, ri) => { const y = 20 + hR * ri + hR * 0.55;
        // nhãn hàng
        if (r.tex) { x.save(); x.fillStyle = r.mau; x.font = 'bold 15px "Times New Roman",serif'; x.textAlign = 'left'; x.fillText(r.ten === 'KQ' ? (S.btTxt || 'KQ') : r.ten, 6, y - hR * 0.42); x.restore(); } else nhan(x, r.ten, 18, y - 2, { font: 'bold italic 18px "Times New Roman",serif', mau: r.mau });
        // trục
        x.strokeStyle = NAVY; x.lineWidth = 1.4; C.muiTen(x, x0 - 26, y, x1 + 22, y, { L: 9 });
        const tt = thuc(r.T), L = chuan(tt.base.concat(tt.chiQ, tt.chiI)), laQ = tt.chiQ.length || tt.chiI.length;
        // vẽ
        const yy = y;
        if (sgk) {     // gạch bỏ phần không thuộc
          bu(L).forEach(k => { const a = pos(k.a.v), b = pos(k.b.v); if (b - a < 1) return; x.save(); x.beginPath(); x.rect(Math.max(x0 - 26, a), yy - 12, Math.min(x1 + 14, b) - Math.max(x0 - 26, a), 12); x.clip(); x.strokeStyle = '#37474f'; x.lineWidth = 1.2; x.beginPath(); for (let t = a - 20; t < b + 20; t += 6) { x.moveTo(t, yy); x.lineTo(t + 9, yy - 12); } x.stroke(); x.restore(); });
        } else { x.save(); x.strokeStyle = r.mau; x.lineWidth = 6; x.lineCap = 'butt'; if (laQ) x.setLineDash([3, 3]); L.forEach(k => { const a = pos(k.a.v), b = pos(k.b.v); x.beginPath(); x.moveTo(Math.max(x0 - 24, a), yy); x.lineTo(Math.min(x1 + 16, b), yy); x.stroke(); }); x.restore(); }
        // ngoặc và điểm
        L.forEach(k => { if (k.a.v === k.b.v) { const p = pos(k.a.v); x.fillStyle = r.mau; x.beginPath(); x.arc(p, yy, 4.5, 0, 7); x.fill(); return; }
          [[k.a, k.la, true], [k.b, k.lb, false]].forEach(([d, kin, trai]) => { if (!isFinite(d.v)) return; const p = pos(d.v); x.save(); x.strokeStyle = r.mau; x.lineWidth = 2.4;
            x.beginPath(); if (kin) { const s = trai ? 1 : -1; x.moveTo(p + 5 * s, yy - 9); x.lineTo(p, yy - 9); x.lineTo(p, yy + 9); x.lineTo(p + 5 * s, yy + 9); } else { const s = trai ? 1 : -1; x.moveTo(p + 6 * s, yy - 10); x.quadraticCurveTo(p - 1 * s, yy, p + 6 * s, yy + 10); } x.stroke(); x.restore(); }); });
        // đầu mút
        mut.forEach(m => { const p = pos(m.v); if (!L.some(k => k.a.v === m.v || k.b.v === m.v)) return; veCT(x, m.a || m.s, p, yy + 26, { al: 'center', fs: 14, mau: NAVY }); });
        if (laQ) nhan(x, tt.chiQ.length && !tt.chiI.length ? '(phần nét đứt: chỉ lấy số hữu tỉ ℚ)' : tt.chiI.length && !tt.chiQ.length ? '(phần nét đứt: chỉ lấy số vô tỉ 𝕀)' : '(có phần chỉ lấy số hữu tỉ / vô tỉ – xem kết quả bên trái)', (x0 + x1) / 2, yy + 44, { font: 'italic 12px "Be Vietnam Pro",sans-serif', mau: '#8a6a00' });
      });
    }
    /* ----- giản đồ Ven ----- */
    function veVen(x, op) {
      const Wc = K.Wc.h, Hc = K.Hc.h, Ts = S.Ts || {}, dem = S.che === 'dem';
      const ba = th.querySelector('[data-ba]').checked || (dem ? demCo3() : !!Ts.C || (S.e && coTap(S.e, 'C')));
      const r = Math.min(Wc, Hc) * (ba ? 0.24 : 0.28), cx = Wc / 2, cy = Hc / 2 + (ba ? 6 : 0);
      const tam = ba ? [[cx - r * 0.62, cy - r * 0.38], [cx + r * 0.62, cy - r * 0.38], [cx, cy + r * 0.62]] : [[cx - r * 0.6, cy], [cx + r * 0.6, cy]];
      const ten = ba ? ['A', 'B', 'C'] : ['A', 'B'];
      // khung U
      const ux = 24, uy = 18, uw = Wc - 48, uh = Hc - 36; x.strokeStyle = NAVY; x.lineWidth = 1.6; x.strokeRect(ux, uy, uw, uh); nhan(x, dem ? 'U' : 'ℝ', ux + 16, uy + 16, { font: 'bold italic 18px "Times New Roman",serif' });
      // tô vùng của biểu thức
      if (S.e && !dem) { const mau = th.querySelector('[data-mauven]').value, socV = th.querySelector('[data-socven]').checked;
        const k = op ? op.k : 2, cw = Wc * k, ch = Hc * k, c = D.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d'), im = g.createImageData(cw, ch), rr = parseInt(mau.slice(1, 3), 16), gg = parseInt(mau.slice(3, 5), 16), bb = parseInt(mau.slice(5, 7), 16);
        for (let py = 0; py < ch; py++) for (let px = 0; px < cw; px++) { const X = px / k, Y = py / k; if (X < ux || X > ux + uw || Y < uy || Y > uy + uh) continue;
          const z = { A: false, B: false, C: false }; tam.forEach((t, i) => { if ((X - t[0]) ** 2 + (Y - t[1]) ** 2 <= r * r) z[ten[i]] = true; });
          let v; try { v = btBool(S.e, z); } catch (er) { v = false; } if (!v) continue; if (socV && ((px + py) % Math.round(9 * k / 2)) > k) continue;
          const j = (py * cw + px) * 4; im.data[j] = rr; im.data[j + 1] = gg; im.data[j + 2] = bb; im.data[j + 3] = socV ? 255 : 120; }
        g.putImageData(im, 0, 0); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(c, 0, 0); x.restore(); const kk = op ? op.k : 2; x.setTransform(kk, 0, 0, kk, 0, 0); }
      // đường tròn
      tam.forEach((t, i) => { x.strokeStyle = MAU[ten[i]]; x.lineWidth = 2.4; x.beginPath(); x.arc(t[0], t[1], r, 0, 7); x.stroke();
        const g = [[-0.78, -0.78], [0.78, -0.78], [0, 1.08]][i], gx = ba ? g : (i ? [0.8, -0.8] : [-0.8, -0.8]); nhan(x, ten[i], t[0] + gx[0] * r, t[1] + gx[1] * r, { font: 'bold italic 20px "Times New Roman",serif', mau: MAU[ten[i]] }); });
      // vị trí giữa từng vùng
      const giua = ba ? { 1: [cx - r * 1.05, cy - r * 0.62], 2: [cx + r * 1.05, cy - r * 0.62], 4: [cx, cy + r * 1.1], 3: [cx, cy - r * 0.82], 5: [cx - r * 0.55, cy + r * 0.32], 6: [cx + r * 0.55, cy + r * 0.32], 7: [cx, cy - r * 0.05], 0: [ux + uw - 50, uy + uh - 22] }
        : { 1: [cx - r * 1.0, cy], 2: [cx + r * 1.0, cy], 3: [cx, cy], 0: [ux + uw - 50, uy + uh - 22] };
      const ghi = th.querySelector('[data-phantu]').checked;
      if (dem) { const g = S.dem; if (g && !g.loi) g.vung.forEach((z, i) => { const v = g.co[i]; if (!(z in giua) || (!z && !v)) return; nhan(x, v ? v.str() : '?', giua[z][0], giua[z][1], { font: 'bold 18px "Times New Roman",serif', mau: v ? '#111' : '#b0bec5' }); }); }
      else if (ghi) {      // tập hữu hạn → ghi phần tử từng vùng
        const ht = ten.every(k => !Ts[k] || laDiem(hop(Ts[k].q, Ts[k].i)));
        if (ht && ten.some(k => Ts[k])) { const tat = []; ten.forEach(k => { if (Ts[k]) hop(Ts[k].q, Ts[k].i).forEach(d => { if (!tat.some(t => Math.abs(t.v - d.a.v) < 1e-12)) tat.push(d.a); }); });
          const theo = {}; tat.forEach(d => { let z = 0; ten.forEach((k, i) => { if (Ts[k] && hop(Ts[k].q, Ts[k].i).some(t => Math.abs(t.a.v - d.v) < 1e-12)) z |= 1 << i; }); (theo[z] = theo[z] || []).push(d); });
          Object.entries(theo).forEach(([z, ds]) => { const g = giua[z]; if (!g) return; ds.forEach((d, j) => { const cot = Math.ceil(Math.sqrt(ds.length)), hx = (j % cot - (cot - 1) / 2) * 26, hy = (Math.floor(j / cot) - (Math.ceil(ds.length / cot) - 1) / 2) * 22; veCT(x, d.a || d.s, g[0] + hx, g[1] + hy, { al: 'center', bl: 'middle', fs: 15, nen: false, mau: '#111' }); }); }); }
        else if (!ht) nhan(x, 'Tập vô hạn: vùng tô màu là kết quả của phép toán', Wc / 2, Hc - 30, { font: 'italic 12px "Be Vietnam Pro",sans-serif', mau: '#607d8b' }); }
      if (S.e && !dem && !op) { const t = S.btTxt; if (t) nhan(x, t, Wc / 2, uy + 14, { font: 'bold 15px "Times New Roman",serif', mau: MAU.R }); }
    }
    /* ----- công thức đếm ----- */
    const demCo3 = () => ['C', 'A∩C', 'B∩C', 'A∩B∩C', 'A∪B∪C'].some(k => th.querySelector(`[data-n="${k}"]`).value.trim());
    function demKQ() {
      const biet = {}; th.querySelectorAll('[data-n]').forEach(i => { const q = C.docQ(i.value); if (q) biet[i.dataset.n] = q; });
      const ba = demCo3(); S.dem = Object.keys(biet).length ? giaiDem(biet, ba) : null; const g = S.dem, L = [];
      if (!g) return ['<i>Nhập các số đã biết ở ô n(…).</i>'];
      if (g.loi) return [`<span class="loi">${g.loi}</span>`];
      const v = z => g.co[g.vung.indexOf(z)], tong = zs => { let s = new Q(0); for (const z of zs) { const a = v(z); if (!a) return null; s = s.add(a); } return s; };
      const ds = ba ? ['A', 'B', 'C', 'A∩B', 'A∩C', 'B∩C', 'A∩B∩C', 'A∪B∪C'] : ['A', 'B', 'A∩B', 'A∪B'];
      L.push('<b>Công thức:</b>');
      L.push(katex(ba ? 'n(A\\cup B\\cup C)=n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)' : 'n(A\\cup B)=n(A)+n(B)-n(A\\cap B)'));
      const gt = k => { const t = tong(ba ? NHAN[k] : NHAN[k].filter(z => z < 4 && z > 0 || (k === 'U' && z < 4)).filter(z => k === 'U' || z > 0)); return t; };
      const thay = ba ? (() => { const a = ['A', 'B', 'C', 'A∩B', 'B∩C', 'A∩C', 'A∩B∩C'].map(gt); return a.every(Boolean) ? `n(A\\cup B\\cup C)=${a[0].str()}+${a[1].str()}+${a[2].str()}-${a[3].str()}-${a[4].str()}-${a[5].str()}+${a[6].str()}=${gt('A∪B∪C').str()}` : null; })()
        : (() => { const a = ['A', 'B', 'A∩B'].map(gt); return a.every(Boolean) ? `n(A\\cup B)=${a[0].str()}+${a[1].str()}-${a[2].str()}=${gt('A∪B').str()}` : null; })();
      if (thay) L.push(katex(thay.replace(/−/g, '-').replace(/\+-/g, '-')));
      L.push('<b>Kết quả:</b> ' + ds.map(k => { const t = gt(k); return katex(`n(${k.replace(/∩/g, '\\cap ').replace(/∪/g, '\\cup ')})=${t ? t.str() : '?'}`); }).join(' &nbsp; '));
      const chiA = v(1), chiB = v(2); L.push(`Chỉ thuộc A: <b>${chiA ? chiA.str() : '?'}</b> · chỉ thuộc B: <b>${chiB ? chiB.str() : '?'}</b>${ba ? ` · chỉ thuộc C: <b>${v(4) ? v(4).str() : '?'}</b>` : ''}${v(0) ? ` · không thuộc tập nào: <b>${v(0).str()}</b>` : ''}`);
      if (g.co.some(c => c && c.n < 0)) L.push('<span class="loi">Có vùng ra số âm – kiểm tra lại số đã nhập.</span>');
      if (g.co.some((c, i) => !c && (g.vung[i] || biet.U))) L.push('<i>Còn vùng “?” chưa đủ dữ kiện để tính.</i>');
      return L;
    }
    K.ve.h = (xc, op) => { const x = K.ctx('h', xc, op); if (S.che === 'truc') veTruc(x, op); else veVen(x, op); };
    function datBT(t) { th.querySelector('[data-bt]').value = t; th.querySelectorAll('[data-pt]').forEach(b => b.classList.toggle('on', b.dataset.pt === t)); S.btTxt = t.replace(/C_R ?/g, 'C_R '); tinh(); }
    th.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.che) { S.che = b.dataset.che; th.querySelectorAll('[data-che]').forEach(z => z.classList.toggle('on', z === b)); th.querySelectorAll('[data-cho]').forEach(z => { z.hidden = !(z.dataset.cho === S.che || (S.che === 'dem' && z.dataset.cho === 'ven')); }); tinh(); return; }
      if (b.dataset.ky) { const i = o_ || th.querySelector('[data-tap=A]'); const k = b.dataset.ky, s = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, s) + k + i.value.slice(i.selectionEnd ?? s); i.focus(); i.selectionStart = i.selectionEnd = s + k.length; tinh(); return; }
      if (b.dataset.pt) { datBT(b.dataset.pt); return; }
      if (b.dataset.mauDem) { th.querySelectorAll('[data-n]').forEach(i => { i.value = ''; }); const v = b.dataset.mauDem === '2' ? { U: 40, A: 25, B: 18, 'A∩B': 10 } : { A: 20, B: 18, C: 15, 'A∩B': 7, 'A∩C': 6, 'B∩C': 5, 'A∩B∩C': 3 }; Object.entries(v).forEach(([k, n]) => { th.querySelector(`[data-n="${k}"]`).value = n; }); tinh(); return; }
      if (b.hasAttribute('data-xoa-dem')) { th.querySelectorAll('[data-n]').forEach(i => { i.value = ''; }); tinh(); } });
    let hen = 0; th.addEventListener('input', () => { clearTimeout(hen); hen = setTimeout(() => { S.btTxt = th.querySelector('[data-bt]').value; tinh(); }, 250); });
    th.addEventListener('change', () => tinh());
    S.btTxt = 'A∩B'; datBT('A∩B');
  }
  W.CCTapHop181 = { tapHop, _thu: { docTap, texT, docBT, btTap, tGiao, tHop, tHieu, tBu, giaiDem } };
})(window);
