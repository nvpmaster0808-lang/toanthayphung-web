/* =====================================================================
   BẢN 181 (03/12/2026) – LÕI DÙNG CHUNG cho các công cụ Toán mới
   • Q: phân số chính xác · K: số dạng a + b√s (a, b ∈ Q) · Da: đa thức hệ số Q
   • phân tích biểu thức → cây (AST) → in KaTeX (HTML) và VẼ CÔNG THỨC THẬT trên canvas (phân số chồng, mũ, căn)
   • khung cửa sổ nhiều ô hình: mỗi ô có nút ✋ Kéo / 📌 Đặt / 📋 Chép riêng (kéo hình nào ra văn bản thì kéo)
   ===================================================================== */
(function (W) {
  'use strict';
  const D = document, NAVY = '#0b1f3a', VANG = '#d4af37', XANH = '#22D1FD', DO = '#d62828';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const T = () => W.CCToan174;
  const toast = t => { try { T().toast(t); } catch (e) { } };
  const ctx0 = () => { try { return T()._ctx(); } catch (e) { return null; } };

  /* ---------------- Q: phân số ---------------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  class Q {
    constructor(n, d) { d = d == null ? 1 : d; if (!d) throw Error('Chia cho 0'); if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; this.n = n / g; this.d = d / g; }
    static of(v) { if (v instanceof Q) return v; if (Number.isInteger(v)) return new Q(v, 1); const f = phanSoGan(v, 100000, 1e-11); if (!f) throw Error('Số không viết được dạng phân số: ' + v); return new Q(f[0], f[1]); }
    add(b) { b = Q.of(b); return new Q(this.n * b.d + b.n * this.d, this.d * b.d); }
    sub(b) { b = Q.of(b); return new Q(this.n * b.d - b.n * this.d, this.d * b.d); }
    mul(b) { b = Q.of(b); return new Q(this.n * b.n, this.d * b.d); }
    div(b) { b = Q.of(b); if (!b.n) throw Error('Chia cho 0'); return new Q(this.n * b.d, this.d * b.n); }
    neg() { return new Q(-this.n, this.d); }
    get v() { return this.n / this.d; }
    sign() { return Math.sign(this.n); }
    eq(b) { b = Q.of(b); return this.n === b.n && this.d === b.d; }
    isZ() { return this.d === 1; }
    str() { return (this.n < 0 ? '−' : '') + Math.abs(this.n) + (this.d > 1 ? '/' + this.d : ''); }
    tex() { return this.d === 1 ? String(this.n) : (this.n < 0 ? '-' : '') + `\\dfrac{${Math.abs(this.n)}}{${this.d}}`; }
  }
  function phanSoGan(v, M, tol) {
    if (!isFinite(v)) return null; let h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = v;
    for (let i = 0; i < 40; i++) { const a = Math.floor(b); [h1, h0] = [a * h1 + h0, h1]; [k1, k0] = [a * k1 + k0, k1]; if (k1 > M) return null;
      if (Math.abs(v - h1 / k1) <= tol * Math.max(1, Math.abs(v))) return [h1, k1]; const r = b - a; if (Math.abs(r) < 1e-15) break; b = 1 / r; }
    return Math.abs(v - h1 / k1) <= tol * Math.max(1, Math.abs(v)) && k1 <= M ? [h1, k1] : null;
  }
  // đọc số người dùng gõ: 3 ; -2,5 ; 3/4 ; -1/2
  function docQ(s) { s = String(s).trim().replace(/[−–]/g, '-').replace(',', '.'); if (!s) return null; const m = /^([+-]?\d+(?:\.\d+)?)(?:\s*\/\s*([+-]?\d+(?:\.\d+)?))?$/.exec(s); if (!m) return null; const a = Q.of(+m[1]); return m[2] ? a.div(Q.of(+m[2])) : a; }

  /* ---------------- K: a + b√s ---------------- */
  const SQF = n => { let k = 1, r = n; for (let d = 2; d * d <= r; d++) while (r % (d * d) === 0) { r /= d * d; k *= d; } return [k, r]; };   // n = k²·r
  class K {
    constructor(a, b, s) { this.a = Q.of(a); this.b = Q.of(b || 0); this.s = s || 1; if (this.s === 1 && this.b.n) { this.a = this.a.add(this.b); this.b = new Q(0); } if (!this.b.n) this.s = 1; }
    static of(x) { return x instanceof K ? x : new K(Q.of(x), 0, 1); }
    static can(q) { q = Q.of(q); if (q.n < 0) return null; const [k1, r1] = SQF(q.n * q.d); return new K(0, new Q(k1, q.d), r1); }   // √q
    hop(o) { if (this.s === 1) return o.s; if (o.s === 1 || o.s === this.s) return this.s; throw Error('khác căn'); }
    add(o) { o = K.of(o); const s = this.hop(o); return new K(this.a.add(o.a), this.b.add(o.b), s); }
    sub(o) { return this.add(K.of(o).neg()); }
    neg() { return new K(this.a.neg(), this.b.neg(), this.s); }
    mul(o) { o = K.of(o); const s = this.hop(o); return new K(this.a.mul(o.a).add(this.b.mul(o.b).mul(s)), this.a.mul(o.b).add(this.b.mul(o.a)), s); }
    div(o) { o = K.of(o); const s = this.hop(o), lh = new K(o.a, o.b.neg(), s), md = o.a.mul(o.a).sub(o.b.mul(o.b).mul(s)); const t = this.mul(lh); return new K(t.a.div(md), t.b.div(md), s); }
    get v() { return this.a.v + this.b.v * Math.sqrt(this.s); }
    isQ() { return this.s === 1 || !this.b.n; }
    // dạng hiển thị: (p + q√s)/r
    parts() { const L = this.a.d * this.b.d / gcd(this.a.d, this.b.d); return { p: this.a.n * (L / this.a.d), q: this.b.n * (L / this.b.d), r: L }; }
    str() { if (this.isQ()) return this.a.str(); const { p, q, r } = this.parts(); const g = gcd(gcd(p, q), r) || 1, P = p / g, Qq = q / g, R = r / g;
      const can = (c, lead) => (c < 0 ? (lead ? '−' : ' − ') : (lead ? '' : ' + ')) + (Math.abs(c) === 1 ? '' : Math.abs(c)) + '√' + this.s;
      let t = P ? (P < 0 ? '−' : '') + Math.abs(P) + can(Qq, false) : can(Qq, true); if (R === 1) return t; return P ? `(${t})/${R}` : `${t}/${R}`; }
    tex() { if (this.isQ()) return this.a.tex(); const { p, q, r } = this.parts(); const g = gcd(gcd(p, q), r) || 1, P = p / g, Qq = q / g, R = r / g;
      const can = (c, lead) => (c < 0 ? '-' : (lead ? '' : '+')) + (Math.abs(c) === 1 ? '' : Math.abs(c)) + `\\sqrt{${this.s}}`;
      const t = P ? P + can(Qq, false) : can(Qq, true); if (R === 1) return t;
      if (!P && Qq < 0) return `-\\dfrac{${can(-Qq, true)}}{${R}}`; return `\\dfrac{${t}}{${R}}`; }
  }

  /* ---------------- Da: đa thức hệ số Q (c[0] + c[1]x + …) ---------------- */
  class Da {
    constructor(c) { this.c = c.map(v => Q.of(v)); while (this.c.length > 1 && !this.c[this.c.length - 1].n) this.c.pop(); if (!this.c.length) this.c = [new Q(0)]; }
    get bac() { return this.c.length === 1 && !this.c[0].n ? -1 : this.c.length - 1; }
    get la() { return this.c[this.c.length - 1]; }
    add(o) { const n = Math.max(this.c.length, o.c.length), r = []; for (let i = 0; i < n; i++) r.push((this.c[i] || new Q(0)).add(o.c[i] || new Q(0))); return new Da(r); }
    sub(o) { return this.add(o.nhanSo(-1)); }
    nhanSo(k) { return new Da(this.c.map(v => v.mul(k))); }
    mul(o) { const r = Array(this.c.length + o.c.length - 1).fill(0).map(() => new Q(0)); this.c.forEach((a, i) => o.c.forEach((b, j) => { r[i + j] = r[i + j].add(a.mul(b)); })); return new Da(r); }
    chia(o) { if (o.bac < 0) throw Error('Chia cho 0'); let r = new Da(this.c), q = []; const n = o.bac; for (let k = r.bac - n; k >= 0; k--) { const h = (r.c[k + n] || new Q(0)).div(o.la); q[k] = h; if (h.n) r = r.sub(new Da([...Array(k).fill(0), ...o.c.map(v => v.mul(h))])); } for (let i = 0; i < q.length; i++) if (!q[i]) q[i] = new Q(0); return { q: new Da(q.length ? q : [0]), r }; }
    ucln(o) { let a = new Da(this.c), b = new Da(o.c); while (b.bac >= 0) { const r = a.chia(b).r; a = b; b = r; } return a.bac <= 0 ? new Da([1]) : a.nhanSo(new Q(1).div(a.la)); }
    dh() { return new Da(this.c.slice(1).map((v, i) => v.mul(i + 1))); }
    nguyenHam() { return new Da([0, ...this.c.map((v, i) => v.div(i + 1))]); }
    at(x) { if (x instanceof K) { let r = K.of(0); for (let i = this.c.length - 1; i >= 0; i--) r = r.mul(x).add(K.of(this.c[i])); return r; } if (x instanceof Q) { let r = new Q(0); for (let i = this.c.length - 1; i >= 0; i--) r = r.mul(x).add(this.c[i]); return r; } let r = 0; for (let i = this.c.length - 1; i >= 0; i--) r = r * x + this.c[i].v; return r; }
    ast(bien) { bien = bien || 'x'; const ts = []; for (let i = this.c.length - 1; i >= 0; i--) { const a = this.c[i]; if (!a.n) continue; const mu = i === 0 ? null : i === 1 ? V(bien) : P(V(bien), N(i)); const m = a.n < 0 ? a.neg() : a; let t;
      if (!mu) t = qAst(m); else if (m.eq(1)) t = mu; else t = M(qAst(m), mu); ts.push({ am: a.n < 0, t }); }
      if (!ts.length) return N(0); let r = ts[0].am ? Ng(ts[0].t) : ts[0].t; for (let i = 1; i < ts.length; i++) r = ts[i].am ? Tr(r, ts[i].t) : Co(r, ts[i].t); return r; }
  }
  // nghiệm chính xác của đa thức: trả về mảng K (nghiệm thực, tăng dần) + cờ 'gan' nếu phải tính gần đúng
  function nghiemDa(p) {
    let d = new Da(p.c); const out = []; let gan = false;
    if (d.bac <= 0) return { ng: [], gan };
    // lấy nghiệm 0
    while (d.bac > 0 && !d.c[0].n) { out.push(K.of(0)); d = new Da(d.c.slice(1)); }
    // nghiệm hữu tỉ (định lí nghiệm hữu tỉ, hệ số nguyên hoá)
    const thu = () => { if (d.bac <= 2) return false; let L = 1; d.c.forEach(v => { L = L * v.d / gcd(L, v.d); }); const z = d.c.map(v => v.n * (L / v.d)), a0 = Math.abs(z[0]), an = Math.abs(z[z.length - 1]);
      if (a0 > 1e6 || an > 1e6) return false; const uoc = n => { const r = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { r.push(i); if (i * i !== n) r.push(n / i); } return r; };
      for (const p0 of uoc(a0)) for (const q0 of uoc(an)) for (const s of [1, -1]) { const x = new Q(s * p0, q0); if (!d.at(x).n) { out.push(K.of(x)); d = d.chia(new Da([x.neg(), 1])).q; return true; } } return false; };
    while (thu());
    if (d.bac === 1) out.push(K.of(d.c[0].neg().div(d.c[1])));
    else if (d.bac === 2) { const [c, b, a] = d.c, dt = b.mul(b).sub(a.mul(c).mul(4)); if (dt.n >= 0) { const sq = K.can(dt), hai = a.mul(2); if (sq.isQ()) { const r = sq.a; [b.neg().sub(r).div(hai), b.neg().add(r).div(hai)].forEach(x => out.push(K.of(x))); } else { [new K(b.neg(), sq.b.neg(), sq.s), new K(b.neg(), sq.b, sq.s)].forEach(x => out.push(x.div(K.of(hai)))); } } }
    else if (d.bac > 2) { gan = true; nghiemSo(x => d.at(x), -1e3, 1e3).forEach(x => out.push({ v: x, gan: true, str: () => W.CCToan174._thu.dep(x, true), tex: () => W.CCToan174._thu.dep(x, true).replace(/√(\d+)/g, '\\sqrt{$1}').replace(/−/g, '-') })); }
    // gộp nghiệm bội, sắp tăng
    const r = []; out.sort((a, b) => a.v - b.v).forEach(x => { if (!r.some(y => Math.abs(y.v - x.v) < 1e-9)) r.push(x); }); return { ng: r, gan };
  }
  function nghiemSo(f, a, b, N) {     // nghiệm gần đúng trên [a, b] (đổi dấu + chạm trục)
    N = N || 4000; const r = []; let x0 = a, f0 = f(a);
    const tinh = (l, h) => { let fl = f(l); for (let i = 0; i < 80; i++) { const m = (l + h) / 2, fm = f(m); if (fl * fm <= 0) h = m; else { l = m; fl = fm; } } return (l + h) / 2; };
    for (let i = 1; i <= N; i++) { const x1 = a + (b - a) * i / N, f1 = f(x1); if (isFinite(f0) && isFinite(f1)) { if (f0 === 0) r.push(x0); else if (f0 * f1 < 0) { const z = tinh(x0, x1); if (Math.abs(f(z)) < 1e-6 * Math.max(1, Math.abs(f0), Math.abs(f1))) r.push(z); } } x0 = x1; f0 = f1; }
    // nghiệm kép: cực tiểu |f| ≈ 0
    for (let i = 1; i < N; i++) { const x = a + (b - a) * i / N, h = (b - a) / N; const y0 = Math.abs(f(x - h)), y1 = Math.abs(f(x)), y2 = Math.abs(f(x + h)); if (y1 <= y0 && y1 <= y2 && y1 < 1e-3) { let l = x - h, u = x + h; for (let k = 0; k < 60; k++) { const m1 = l + (u - l) / 3, m2 = u - (u - l) / 3; if (Math.abs(f(m1)) < Math.abs(f(m2))) u = m2; else l = m1; } const z = (l + u) / 2; if (Math.abs(f(z)) < 1e-9) r.push(z); } }
    const o = []; r.sort((p, q) => p - q).forEach(x => { if (!o.some(y => Math.abs(y - x) < 1e-7)) o.push(x); }); return o;
  }

  /* ---------------- AST: phân tích biểu thức ---------------- */
  const N = v => ({ t: 'n', v }), V = v => ({ t: 'v', v }), Co = (a, b) => ({ t: '+', a, b }), Tr = (a, b) => ({ t: '-', a, b }), M = (a, b) => ({ t: '*', a, b }), Ch = (a, b) => ({ t: '/', a, b }), P = (a, b) => ({ t: '^', a, b }), Ng = a => ({ t: 'neg', a }), F = (f, a) => ({ t: 'f', f, a });
  const qAst = q => { q = Q.of(q); const m = q.d === 1 ? N(Math.abs(q.n)) : Ch(N(Math.abs(q.n)), N(q.d)); return q.n < 0 ? Ng(m) : m; };
  const kAst = k => { if (k.ast) return k.ast(); if (k.gan) return docAst(k.str()); if (k.isQ()) return qAst(k.a); const { p, q, r } = k.parts(), g = gcd(gcd(p, q), r) || 1, P0 = p / g, Q0 = q / g, R0 = r / g;
    const can = c => Math.abs(c) === 1 ? F('sqrt', N(k.s)) : M(N(Math.abs(c)), F('sqrt', N(k.s)));
    let t = P0 ? (Q0 < 0 ? Tr(N0(P0), can(Q0)) : Co(N0(P0), can(Q0))) : (Q0 < 0 ? Ng(can(Q0)) : can(Q0));
    if (R0 === 1) return t; if (!P0 && Q0 < 0) return Ng(Ch(can(Q0), N(R0))); return Ch(t, N(R0)); };
  const N0 = n => n < 0 ? Ng(N(-n)) : N(n);
  const HAMS = ['arcsin', 'arccos', 'arctan', 'sqrt', 'cbrt', 'sin', 'cos', 'tan', 'cot', 'ln', 'log', 'exp', 'abs'];
  function docAst(s0) {
    const s = String(s0).replace(/[×·]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4')
      .replace(/√/g, ' sqrt ').replace(/,(?=\d)/g, '.').replace(/\|([^|]+)\|/g, ' abs($1) ').replace(/\btg\b/g, 'tan').replace(/\bcotg\b/g, 'cot');
    const T0 = []; let i = 0;
    while (i < s.length) { const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) { const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i))[0]; T0.push({ k: 'n', v: m }); i += m.length; continue; }
      if (/[a-zA-Z]/.test(c)) { const w = /^[a-zA-Z]+/.exec(s.slice(i))[0]; i += w.length; let j = 0;
        while (j < w.length) { let f = null; for (const h of HAMS.concat(['pi', 'e', 'x', 'y', 't', 'm', 'a', 'b', 'c'])) if (w.startsWith(h, j) && (!f || h.length > f.length)) f = h; if (!f) { f = w[j]; } j += f.length; T0.push(HAMS.includes(f) ? { k: 'f', v: f.replace(/^arc/, 'a') } : { k: 'id', v: f }); } continue; }
      if ('+-*/^()'.includes(c)) { T0.push({ k: c }); i++; continue; }
      throw Error('Kí tự lạ: ' + c); }
    let p = 0; const an = k => { if (T0[p] && T0[p].k === k) { p++; return true; } return false; }, bd = t => t && (t.k === 'n' || t.k === 'id' || t.k === 'f' || t.k === '(');
    function bt() { let a = hang(); for (;;) { if (an('+')) a = Co(a, hang()); else if (an('-')) a = Tr(a, hang()); else return a; } }
    function hang() { let a = mot(); for (;;) { if (an('*')) a = M(a, mot()); else if (an('/')) a = Ch(a, mot()); else if (bd(T0[p])) a = M(a, luy()); else return a; } }
    function mot() { if (an('-')) return Ng(mot()); if (an('+')) return mot(); return luy(); }
    function luy() { const a = goc(); if (an('^')) return P(a, mot()); return a; }
    function goc() { const t = T0[p++]; if (!t) throw Error('Biểu thức chưa đủ');
      if (t.k === 'n') return N(t.v); if (t.k === '(') { const a = bt(); if (!an(')')) throw Error('Thiếu dấu )'); return { t: '()', a }; }
      if (t.k === 'id') return V(t.v);
      if (t.k === 'f') { const a = an('(') ? (() => { const r = bt(); if (!an(')')) throw Error('Thiếu dấu )'); return r; })() : luy(); return F(t.v, a); }
      throw Error('Sai cú pháp gần "' + (t.v || t.k) + '"'); }
    const r = bt(); if (p < T0.length) throw Error('Thừa kí tự gần "' + (T0[p].v || T0[p].k) + '"'); return r;
  }
  const boN = a => a.t === '()' ? boN(a.a) : a;
  // tính số
  function tinhAst(a, env) { env = env || {}; switch (a.t) {
    case 'n': return +a.v; case 'v': return a.v === 'pi' ? Math.PI : a.v === 'e' ? Math.E : (env[a.v] != null ? env[a.v] : NaN);
    case '()': return tinhAst(a.a, env); case 'neg': return -tinhAst(a.a, env);
    case '+': return tinhAst(a.a, env) + tinhAst(a.b, env); case '-': return tinhAst(a.a, env) - tinhAst(a.b, env);
    case '*': return tinhAst(a.a, env) * tinhAst(a.b, env); case '/': return tinhAst(a.a, env) / tinhAst(a.b, env);
    case '^': { const b = tinhAst(a.a, env), m = tinhAst(a.b, env); if (b < 0 && Math.abs(m) < 1 && m) { const q = 1 / m; if (Math.abs(q - Math.round(q)) < 1e-9 && Math.round(q) % 2) return -Math.pow(-b, m); } return Math.pow(b, m); }
    case 'f': { const v = tinhAst(a.a, env); return ({ sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: z => 1 / Math.tan(z), asin: Math.asin, acos: Math.acos, atan: Math.atan, sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs })[a.f](v); } }
    return NaN; }
  // chuyển AST → phân thức P/Q (hệ số Q) nếu được
  function phanThuc(a) { a = boN(a); switch (a.t) {
    case 'n': return [new Da([Q.of(+a.v)]), new Da([1])];
    case 'v': if (a.v === 'x') return [new Da([0, 1]), new Da([1])]; return null;
    case 'neg': { const r = phanThuc(a.a); return r && [r[0].nhanSo(-1), r[1]]; }
    case '+': case '-': { const u = phanThuc(a.a), v = phanThuc(a.b); if (!u || !v) return null; const t = u[0].mul(v[1]), s = v[0].mul(u[1]); return [a.t === '+' ? t.add(s) : t.sub(s), u[1].mul(v[1])]; }
    case '*': { const u = phanThuc(a.a), v = phanThuc(a.b); return u && v && [u[0].mul(v[0]), u[1].mul(v[1])]; }
    case '/': { const u = phanThuc(a.a), v = phanThuc(a.b); if (!u || !v || v[0].bac < 0) return null; return [u[0].mul(v[1]), u[1].mul(v[0])]; }
    case '^': { const u = phanThuc(a.a), e = boN(a.b); if (!u || e.t !== 'n' || !Number.isInteger(+e.v) || +e.v < 0 || +e.v > 12) return null; let r = [new Da([1]), new Da([1])]; for (let i = 0; i < +e.v; i++) r = [r[0].mul(u[0]), r[1].mul(u[1])]; return r; } }
    return null; }
  function rutGon(pq) { let [p, q] = pq; const g = p.ucln(q); if (g.bac > 0) { p = p.chia(g).q; q = q.chia(g).q; } const k = q.la; return [p.nhanSo(new Q(1).div(k)), q.nhanSo(new Q(1).div(k))]; }
  // đạo hàm ký hiệu (cho hàm bất kì không phải phân thức)
  function dhAst(a) { a = boN(a); const z = N(0), mot = N(1); switch (a.t) {
    case 'n': return z; case 'v': return a.v === 'x' ? mot : z;
    case 'neg': return Ng(dhAst(a.a)); case '+': return Co(dhAst(a.a), dhAst(a.b)); case '-': return Tr(dhAst(a.a), dhAst(a.b));
    case '*': return Co(M(dhAst(a.a), a.b), M(a.a, dhAst(a.b)));
    case '/': return Ch(Tr(M(dhAst(a.a), a.b), M(a.a, dhAst(a.b))), P(a.b, N(2)));
    case '^': { const e = boN(a.b); if (!coX(e)) return M(M(e, P(a.a, Tr(e, mot))), dhAst(a.a)); if (!coX(a.a)) { const g = boN(a.a); if (g.t === 'v' && g.v === 'e') return M(a, dhAst(e)); return M(M(a, F('ln', a.a)), dhAst(e)); } return M(a, Co(M(dhAst(e), F('ln', a.a)), Ch(M(e, dhAst(a.a)), a.a))); }
    case 'f': { const u = a.a, du = dhAst(u); let g;
      switch (a.f) { case 'sin': g = F('cos', u); break; case 'cos': g = Ng(F('sin', u)); break; case 'tan': g = Ch(mot, P(F('cos', u), N(2))); break; case 'cot': g = Ng(Ch(mot, P(F('sin', u), N(2)))); break;
        case 'sqrt': g = Ch(mot, M(N(2), F('sqrt', u))); break; case 'ln': g = Ch(mot, u); break; case 'log': g = Ch(mot, M(u, F('ln', N(10)))); break; case 'exp': g = F('exp', u); break;
        case 'cbrt': g = Ch(mot, M(N(3), P(F('cbrt', u), N(2)))); break; case 'abs': g = Ch(u, F('abs', u)); break;
        case 'asin': g = Ch(mot, F('sqrt', Tr(mot, P(u, N(2))))); break; case 'acos': g = Ng(Ch(mot, F('sqrt', Tr(mot, P(u, N(2)))))); break; case 'atan': g = Ch(mot, Co(mot, P(u, N(2)))); break; default: g = z; }
      return M(g, du); } }
    return z; }
  const coX = a => { a = boN(a); if (a.t === 'v') return a.v === 'x'; if (a.t === 'n') return false; return ['a', 'b'].some(k => a[k] && coX(a[k])); };
  const laSo = a => (a = boN(a)).t === 'n';
  const giaTri = a => +boN(a).v;
  function gon(a) {      // rút gọn đơn giản
    a = boN(a); if (a.t === 'n' || a.t === 'v') return a;
    if (a.t === 'neg') { const u = gon(a.a); if (laSo(u)) return giaTri(u) === 0 ? N(0) : Ng(u); if (u.t === 'neg') return u.a; return Ng(u); }
    if (a.t === 'f') return F(a.f, gon(a.a));
    const u = gon(a.a), v = gon(a.b);
    const so = (x, y, f) => { const r = f(giaTri(x), giaTri(y)); return Number.isInteger(r) ? N0(r) : null; };
    switch (a.t) {
      case '+': if (laSo(u) && giaTri(u) === 0) return v; if (laSo(v) && giaTri(v) === 0) return u; if (laSo(u) && laSo(v)) return so(u, v, (p, q) => p + q) || Co(u, v); if (v.t === 'neg') return Tr(u, v.a); return Co(u, v);
      case '-': if (laSo(v) && giaTri(v) === 0) return u; if (laSo(u) && giaTri(u) === 0) return gon(Ng(v)); if (v.t === '*' && laSo(v.a) && giaTri(v.a) < 0) return Co(u, M(N(-giaTri(v.a)), v.b)); if (laSo(u) && laSo(v)) return so(u, v, (p, q) => p - q) || Tr(u, v); if (v.t === 'neg') return Co(u, v.a); return Tr(u, v);
      case '*': if ((laSo(u) && giaTri(u) === 0) || (laSo(v) && giaTri(v) === 0)) return N(0); if (laSo(u) && giaTri(u) === 1) return v; if (laSo(v) && giaTri(v) === 1) return u;
        if (laSo(u) && laSo(v)) return so(u, v, (p, q) => p * q) || M(u, v); if (laSo(v) && !laSo(u)) return gon(M(v, u)); if (u.t === 'neg') return gon(Ng(M(u.a, v))); if (v.t === 'neg') return gon(Ng(M(u, v.a)));
        if (laSo(u) && v.t === '*' && laSo(v.a)) return gon(M(N(giaTri(u) * giaTri(v.a)), v.b));
        if (u.t === '/') return gon(Ch(M(u.a, v), u.b)); if (v.t === '/') return gon(Ch(M(u, v.a), v.b)); return M(u, v);
      case '/': { if (laSo(u) && giaTri(u) === 0) return N(0); if (laSo(v) && giaTri(v) === 1) return u; if (u.t === 'neg') return gon(Ng(Ch(u.a, v))); if (v.t === 'neg') return gon(Ng(Ch(u, v.a)));
        const hs = t => t.t === '*' && laSo(t.a) ? [giaTri(t.a), t.b] : laSo(t) ? [giaTri(t), null] : [1, t];
        const [p, X] = hs(u), [q, Y] = hs(v); if (Number.isInteger(p) && Number.isInteger(q) && (p !== 1 || q !== 1)) { const g = gcd(p, q); if (g > 1) { const pp = p / g, qq = q / g, tu = X ? (pp === 1 ? X : M(N(pp), X)) : N(pp), mau = Y ? (qq === 1 ? Y : M(N(qq), Y)) : N(qq); return qq === 1 && !Y ? tu : Ch(tu, mau); } }
        return Ch(u, v); }
      case '^': if (laSo(v) && giaTri(v) === 1) return u; if (laSo(v) && giaTri(v) === 0) return N(1); return P(u, v); }
    return a;
  }
  // độ ưu tiên
  const UT = a => ({ '+': 1, '-': 1, neg: 1.5, '*': 2, '/': 3, '^': 4 })[a.t] || 5;
  function texAst(a) {
    switch (a.t) {
      case 'n': return String(a.v).replace('.', '{,}'); case 'v': return a.v === 'pi' ? '\\pi' : a.v;
      case '()': return texAst(a.a);
      case 'neg': return '-' + (UT(a.a) <= 1.5 ? `\\left(${texAst(a.a)}\\right)` : texAst(a.a));
      case '+': return texAst(a.a) + '+' + texAst(a.b);
      case '-': return texAst(a.a) + '-' + (UT(a.b) <= 1.5 ? `\\left(${texAst(a.b)}\\right)` : texAst(a.b));
      case '*': { const l = UT(a.a) < 2 ? `\\left(${texAst(a.a)}\\right)` : texAst(a.a), r = UT(a.b) < 2 ? `\\left(${texAst(a.b)}\\right)` : texAst(a.b); const ngam = !(laSo(a.b) || (a.b.t === '^' && laSo(a.b.a))); return l + (ngam ? '' : '\\cdot ') + r; }
      case '/': { const u = a.a.t === '()' ? a.a.a : a.a; if (u.t === 'neg') return `-\\dfrac{${texAst(u.a)}}{${texAst(a.b)}}`; return `\\dfrac{${texAst(a.a)}}{${texAst(a.b)}}`; }
      case '^': { const b = UT(a.a) < 5 || a.a.t === 'f' ? `\\left(${texAst(a.a)}\\right)` : texAst(a.a); return `${b}^{${texAst(a.b)}}`; }
      case 'f': if (a.f === 'sqrt') return `\\sqrt{${texAst(a.a)}}`; if (a.f === 'cbrt') return `\\sqrt[3]{${texAst(a.a)}}`; if (a.f === 'abs') return `\\left|${texAst(a.a)}\\right|`; if (a.f === 'exp') return `e^{${texAst(a.a)}}`;
        return `\\${({ asin: 'arcsin', acos: 'arccos', atan: 'arctan' })[a.f] || a.f}${a.f === 'cot' ? '' : ''}\\left(${texAst(a.a)}\\right)`.replace('\\cot', '\\cot'); }
    return '';
  }
  const tex = s => { try { return texAst(docAst(s)); } catch (e) { return String(s); } };
  const katex = (t, khoi) => { try { return W.katex ? W.katex.renderToString(t, { throwOnError: false, displayMode: !!khoi }) : esc(t); } catch (e) { return esc(t); } };

  /* ---------------- VẼ CÔNG THỨC TRÊN CANVAS (phân số chồng, mũ, căn) ---------------- */
  const FONT = (fs, it) => `${it ? 'italic ' : ''}${fs}px "Times New Roman",serif`;
  function hop(a, fs, x) {      // → {w, asc, des, ve(px, py)} (py = đường chân chữ)
    const txt = (s, it) => { x.font = FONT(fs, it); const w = x.measureText(s).width; return { w, asc: fs * 0.72, des: fs * 0.22, ve: (px, py, c) => { x.font = FONT(fs, it); x.fillText(s, px, py); } }; };
    const hang = (bs, gap) => { gap = gap || 0; const w = bs.reduce((s, b) => s + b.w, 0) + gap * (bs.length - 1), asc = Math.max(...bs.map(b => b.asc)), des = Math.max(...bs.map(b => b.des)); return { w, asc, des, ve: (px, py) => { let cx = px; bs.forEach(b => { b.ve(cx, py); cx += b.w + gap; }); } }; };
    const ngoac = b => { const h = b.asc + b.des, k = Math.max(1, h / (fs * 0.95)), lw = fs * 0.33 * Math.min(1.4, k); return { w: b.w + 2 * lw, asc: b.asc + 1, des: b.des + 1, ve: (px, py) => {
      x.save(); x.lineWidth = Math.max(1, fs / 16); x.beginPath(); const t = py - b.asc - 1, d = py + b.des + 1; x.moveTo(px + lw * 0.8, t); x.quadraticCurveTo(px + lw * 0.1, (t + d) / 2, px + lw * 0.8, d); x.moveTo(px + b.w + lw * 1.2, t); x.quadraticCurveTo(px + b.w + lw * 1.9, (t + d) / 2, px + b.w + lw * 1.2, d); x.stroke(); x.restore(); b.ve(px + lw, py); } }; };
    const op = s => { x.font = FONT(fs); const w = x.measureText(s).width + fs * 0.36; return { w, asc: fs * 0.5, des: fs * 0.1, ve: (px, py) => { x.font = FONT(fs); x.fillText(s, px + fs * 0.18, py); } }; };
    a = a.t === '()' ? a.a : a;
    switch (a.t) {
      case 'n': return txt(String(a.v).replace('.', ','));
      case 'v': return a.v === 'pi' ? txt('π') : txt(a.v, true);
      case 'neg': { const b = hop(a.a, fs, x); return hang([op('−').w > 0 ? txt('−') : null, UT(a.a) <= 1.5 ? ngoac(b) : b].filter(Boolean)); }
      case '+': return hang([hop(a.a, fs, x), op('+'), hop(a.b, fs, x)]);
      case '-': { const b = hop(a.b, fs, x); return hang([hop(a.a, fs, x), op('−'), UT(a.b) <= 1.5 ? ngoac(b) : b]); }
      case '*': { const l = hop(a.a, fs, x), r = hop(a.b, fs, x), L = UT(a.a) < 2 ? ngoac(l) : l, R = UT(a.b) < 2 ? ngoac(r) : r; const ngam = !(laSo(a.b) || (a.b.t === '^' && laSo(a.b.a))); return ngam ? hang([L, R], fs * 0.04) : hang([L, op('·'), R]); }
      case '/': { const u0 = a.a.t === '()' ? a.a.a : a.a; if (u0.t === 'neg') return hop(Ng(Ch(u0.a, a.b)), fs, x); const f2 = fs * 0.92, t = hop(a.a, f2, x), m = hop(a.b, f2, x), w = Math.max(t.w, m.w) + fs * 0.3, tr = fs * 0.3;
        return { w, asc: t.asc + t.des + tr + 2, des: m.asc + m.des - tr + 3, ve: (px, py) => { x.save(); x.lineWidth = Math.max(1, fs / 15); x.beginPath(); x.moveTo(px, py - tr); x.lineTo(px + w, py - tr); x.stroke(); x.restore(); t.ve(px + (w - t.w) / 2, py - tr - t.des - 2); m.ve(px + (w - m.w) / 2, py - tr + m.asc + 3); } }; }
      case '^': { const b0 = hop(a.a, fs, x), b = UT(a.a) < 5 || a.a.t === 'f' ? ngoac(b0) : b0, e = hop(a.b, fs * 0.66, x); return { w: b.w + e.w + 1, asc: Math.max(b.asc, b.asc * 0.55 + e.asc + e.des), des: b.des, ve: (px, py) => { b.ve(px, py); e.ve(px + b.w + 1, py - b.asc * 0.55 - e.des); } }; }
      case 'f': {
        if (a.f === 'sqrt' || a.f === 'cbrt') { const b = hop(a.a, fs, x), cw = fs * 0.6, h = b.asc + b.des + 3; return { w: b.w + cw + 3, asc: b.asc + 4, des: b.des + 1, ve: (px, py) => { x.save(); x.lineWidth = Math.max(1, fs / 16); x.beginPath(); const t = py - b.asc - 3; x.moveTo(px, py - h * 0.35); x.lineTo(px + cw * 0.3, py - h * 0.45); x.lineTo(px + cw * 0.55, py + b.des); x.lineTo(px + cw, t); x.lineTo(px + cw + b.w + 3, t); x.stroke(); if (a.f === 'cbrt') { x.font = FONT(fs * 0.5); x.fillText('3', px + cw * 0.05, py - h * 0.5); } x.restore(); b.ve(px + cw + 2, py); } }; }
        if (a.f === 'abs') { const b = hop(a.a, fs, x); return { w: b.w + fs * 0.5, asc: b.asc + 1, des: b.des + 1, ve: (px, py) => { x.save(); x.lineWidth = Math.max(1, fs / 16); x.beginPath(); x.moveTo(px + fs * 0.12, py - b.asc - 1); x.lineTo(px + fs * 0.12, py + b.des + 1); x.moveTo(px + b.w + fs * 0.38, py - b.asc - 1); x.lineTo(px + b.w + fs * 0.38, py + b.des + 1); x.stroke(); x.restore(); b.ve(px + fs * 0.25, py); } }; }
        if (a.f === 'exp') return hop(P(V('e'), a.a), fs, x);
        const ten = ({ asin: 'arcsin', acos: 'arccos', atan: 'arctan', log: 'log' })[a.f] || a.f, arg = hop(a.a, fs, x); return hang([txt(ten), ngoac(arg)], fs * 0.08); }
      case 'rel': return hang([hop(a.a, fs, x), op(a.op), hop(a.b, fs, x)]);
      case 'bo': { const ps = []; a.ds.forEach((d, i) => { if (i) { ps.push(txt(';')); ps.push({ w: fs * 0.25, asc: 0, des: 0, ve: () => { } }); } ps.push(hop(d, fs, x)); }); const tr = a.ten ? [txt(a.ten, true)] : []; return hang(tr.concat([ngoac(hang(ps))])); }
      case 'txt': return txt(a.v, a.it);
    }
    return txt('?');
  }
  // vẽ công thức: s = chuỗi (có thể "y = …", "2x + 3y ≤ 6") hoặc AST; trả về kích thước
  function docCT(s) { if (typeof s !== 'string') return s; { const m0 = /^\s*([A-Z][′']?\d*)?\s*\(([^;()]+(?:\([^)]*\)[^;()]*)*);([^;]+)\)\s*$/.exec(s); if (m0) return { t: 'bo', ten: m0[1] || '', ds: [docAst(m0[2]), docAst(m0[3])] }; } const m = /^(.*?)(<=|>=|≤|≥|<|>|=)(.*)$/.exec(s); if (m && m[1].trim() && m[3].trim()) { const op = ({ '<=': '≤', '>=': '≥' })[m[2]] || m[2]; return { t: 'rel', op, a: docAst(m[1]), b: docCT(m[3]) }; } return docAst(s); }
  function veCT(x, s, px, py, o) {
    o = o || {}; const fs = o.fs || 15; let a; try { a = docCT(s); } catch (e) { a = { t: 'txt', v: String(s) }; }
    x.save(); x.textBaseline = 'alphabetic'; x.textAlign = 'left'; const b = hop(a, fs, x); let X0 = px; if (o.al === 'right') X0 = px - b.w; else if (o.al === 'center') X0 = px - b.w / 2;
    let Y0 = py; if (o.bl === 'middle') Y0 = py + (b.asc - b.des) / 2;
    if (o.nen !== false) { x.fillStyle = o.nen || 'rgba(255,255,255,.88)'; x.fillRect(X0 - 2, Y0 - b.asc - 2, b.w + 4, b.asc + b.des + 4); }
    x.fillStyle = x.strokeStyle = o.mau || NAVY; b.ve(X0, Y0); x.restore(); return { x: X0, y: Y0 - b.asc, w: b.w, h: b.asc + b.des };
  }
  function doCT(x, s, fs) { let a; try { a = docCT(s); } catch (e) { a = { t: 'txt', v: String(s) }; } x.save(); const b = hop(a, fs || 15, x); x.restore(); return b; }

  /* ---------------- KHUNG CỬA SỔ NHIỀU Ô HÌNH ---------------- */
  // o = { id, ten, rong, cls, trai (HTML), duoi, o: [{ k, ten, w, h, coDinh, an, nut }] }
  function khung2(o) {
    const t = T(); if (!t || !t._cuaSo) return null; const w = t._cuaSo(o.id, o.ten, o.rong); if (!w) return null;
    return khungTao(w, o);
  }
  function khungTao(w, o) {
    w.classList.add('oxy', 'cc179', 'cc181'); if (o.cls) w.classList.add(o.cls); const th = w.querySelector('.cs-than');
    th.innerHTML = `<div class="o-trai">${o.trai}</div><div class="o-phai">${o.o.map(p => `<div class="c181-o" data-oo="${p.k}"${p.an ? ' hidden' : ''}>${o.o.length > 1 || p.nut ? `<div class="c181-dau"><b>${p.ten || ''}</b><span><button data-anh="keo" title="Giữ rồi kéo – thả lên trang">✋ Kéo</button><button data-anh="dat" title="Đặt lên trang">📌</button><button data-anh="chep" title="Sao chép ảnh">📋</button></span></div>` : ''}<canvas></canvas></div>`).join('')}${o.duoi || ''}</div>`;
    const K = { w, th, cv: {}, ve: {}, Wc: {}, Hc: {}, oo: o.o };
    K.dat = (k, a, b) => { K.Wc[k] = a; K.Hc[k] = b; const c = K.cv[k]; c.width = a * 2; c.height = b * 2; c.style.width = a + 'px'; c.style.height = b + 'px'; };
    o.o.forEach(p => { p.w0 = p.w; const cv = th.querySelector(`[data-oo="${p.k}"] canvas`); K.cv[p.k] = cv; K.ve[p.k] = () => { }; K.dat(p.k, p.w, p.h); });
    K.ctx = (k, xc, op) => { if (!(xc && xc.setTransform)) { xc = null; op = null; } const c = xc || K.cv[k].getContext('2d'), s = op ? op.k : 2; c.setTransform(s, 0, 0, s, 0, 0); if (!op || !op.trong) { c.fillStyle = '#fff'; c.fillRect(0, 0, K.Wc[k], K.Hc[k]); } else c.clearRect(0, 0, K.Wc[k], K.Hc[k]); return c; };
    K.toaDo = (k, e) => { const r = K.cv[k].getBoundingClientRect(); return [(e.clientX - r.left) * K.Wc[k] / r.width, (e.clientY - r.top) * K.Hc[k] / r.height]; };
    K.anh = k => W.CCAnhNet ? W.CCAnhNet(K.Wc[k], K.Hc[k], (x, op) => K.ve[k](x, op)) : { src: K.cv[k].toDataURL('image/png'), w: K.cv[k].width, h: K.cv[k].height };
    K.hien = k => !th.querySelector(`[data-oo="${k}"]`).hidden;
    K.anHien = (k, on) => { th.querySelector(`[data-oo="${k}"]`).hidden = !on; };
    w._anh = () => { const p = o.o.find(q => K.hien(q.k)) || o.o[0]; return K.anh(p.k); };
    K.veHet = () => o.o.forEach(p => { if (K.hien(p.k)) K.ve[p.k](); });
    th.querySelectorAll('.c181-o').forEach(box => { const k = box.dataset.oo; let bong = null;
      const bd = box.querySelector('[data-anh=dat]'); if (bd) bd.onclick = () => { const c = ctx0(), a = K.anh(k); if (c && a) { c.chen(a); toast('Đã đặt lên trang – kéo để di chuyển.'); } };
      const bc = box.querySelector('[data-anh=chep]'); if (bc) bc.onclick = async () => { const a = K.anh(k); try { const bl = await (await fetch(a.src)).blob(); await navigator.clipboard.write([new ClipboardItem({ 'image/png': bl })]); toast('Đã sao chép ảnh – bấm vào trang rồi Ctrl+V.'); } catch (e) { toast('Trình duyệt chưa cho sao chép – dùng 📌 hoặc ✋ nhé.'); } };
      const kb = box.querySelector('[data-anh=keo]'); if (!kb) return;
      const dich = e => { if (bong) { bong.style.left = e.clientX + 8 + 'px'; bong.style.top = e.clientY + 8 + 'px'; } };
      kb.addEventListener('pointerdown', e => { e.preventDefault(); const a = K.anh(k); try { kb.setPointerCapture(e.pointerId); } catch (er) { } bong = D.createElement('img'); bong.src = a.src; bong._a = a; bong.className = 'cs-bong'; bong.style.width = Math.min(260, a.w / 2) + 'px'; D.body.appendChild(bong); dich(e); });
      kb.addEventListener('pointermove', dich);
      kb.addEventListener('pointerup', e => { if (!bong) return; const a = bong._a; bong.remove(); bong = null; const r = w.getBoundingClientRect();
        if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { toast('Kéo ra ngoài cửa sổ rồi thả lên trang nhé.'); return; } const c = ctx0(); if (c) { c.chen(a, [e.clientX, e.clientY]); toast('Đã thả lên trang.'); } }); });
    w._coGian = () => { const tr = th.querySelector('.o-trai'), ph = th.querySelector('.o-phai'), canh = tr.offsetTop === ph.offsetTop, cs = getComputedStyle(th), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      const a = Math.round(Math.max(260, th.clientWidth - pad - (canh ? tr.offsetWidth + 14 : 0))); let doi = false;
      o.o.forEach(p => { if (!K.hien(p.k)) return; const b = p.coDinh ? p.h : Math.round(Math.max(150, Math.min(W.innerHeight * 0.8, p.h * a / p.w0)));
        if (a !== K.Wc[p.k] || b !== K.Hc[p.k]) { K.dat(p.k, a, b); doi = true; } }); if (doi) K.veHet(); };
    return K;
  }

  /* ---------------- tiện ích vẽ ---------------- */
  function muiTen(x, x1, y1, x2, y2, o) { o = o || {}; const a = Math.atan2(y2 - y1, x2 - x1), L = o.L || 10, r = o.r || 0.4; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); x.beginPath(); x.moveTo(x2, y2); x.lineTo(x2 - L * Math.cos(a - r), y2 - L * Math.sin(a - r)); x.lineTo(x2 - L * Math.cos(a + r), y2 - L * Math.sin(a + r)); x.closePath(); x.fillStyle = x.strokeStyle; x.fill(); }
  function nhan(x, t, X, Y, o) { o = o || {}; x.save(); x.font = o.font || 'italic 15px "Times New Roman",serif'; x.textAlign = o.al || 'center'; x.textBaseline = o.bl || 'middle'; if (o.vien !== false) { x.lineWidth = 3.5; x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineJoin = 'round'; x.strokeText(t, X, Y); } x.fillStyle = o.mau || NAVY; x.fillText(t, X, Y); x.restore(); }
  function soc(x, path, mau, buoc, goc) {     // kẻ sọc trong vùng path() (đã định nghĩa đường)
    x.save(); path(); x.clip(); x.strokeStyle = mau; x.lineWidth = 1.1; const n = 3000; buoc = buoc || 8; const g = goc == null ? Math.PI / 4 : goc, c = Math.cos(g), s = Math.sin(g);
    x.beginPath(); for (let t = -n; t <= n; t += buoc) { x.moveTo(t * s - n * c, -t * c - n * s); x.lineTo(t * s + n * c, -t * c + n * s); } x.stroke(); x.restore(); }
  const buocTruc = r => { const t = r / 10, p = Math.pow(10, Math.floor(Math.log10(t))), m = t / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
  const vn = (x, n) => { if (!isFinite(x)) return x > 0 ? '+∞' : x < 0 ? '−∞' : '—'; let s = String(+x.toFixed(n == null ? 3 : n)); return s.replace('-', '−').replace('.', ','); };
  const dep = (v, chat) => { try { return W.CCToan174._thu.dep(v, chat); } catch (e) { return vn(v); } };

  W.CC181 = { D, NAVY, VANG, XANH, DO, esc, toast, ctx0, gcd, Q, K, Da, docQ, nghiemDa, nghiemSo, phanSoGan, docAst, docCT, tinhAst, phanThuc, rutGon, dhAst, gon, coX, texAst, tex, katex, kAst, qAst, veCT, doCT, khung: khung2, muiTen, nhan, soc, buocTruc, vn, dep, AST: { N, V, Co, Tr, M, Ch, P, Ng, F } };
})(window);
