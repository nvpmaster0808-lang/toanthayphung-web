/* =====================================================================
   doc-up.js – ĐỌC FILE WORD CỦA THẦY CÔ (bản 301, 10/12/2026) – chạy hoàn toàn trên máy, không gọi AI
   • Công thức MathType (OLE "Equation.DSMT4/6/7", Equation 3.0) → đọc luồng "Equation Native" (MTEF) → LaTeX
   • Công thức Word Equation (OMML) → LaTeX
   • Ảnh PNG/JPG giữ nguyên; ảnh WMF/EMF (hình vẽ cũ, ảnh xem trước công thức) → SVG nhờ vendor/wmf-emf.mjs
   • Tách câu: PHẦN I/II/III/IV, "Câu n.", A. B. C. D., a) b) c) d), Lời giải, Đáp án, bảng đáp án cuối file,
     phương án đúng gạch chân / tô đỏ / tô nền.
   Kết quả: câu hỏi đúng định dạng kho của App Giáo viên { nd, op, da, lg, loai, img } để trộn đề, xuất Word/PDF.
   ===================================================================== */
(function (G) {
  'use strict';

  /* ---------------- 1. ĐỌC FILE OLE (Compound File Binary) ---------------- */
  function cfbStreams(u8) {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    if (u8.length < 512 || dv.getUint32(0, true) !== 0xE011CFD0) return null;
    const ss = 1 << dv.getUint16(0x1E, true), mss = 1 << dv.getUint16(0x20, true);
    const cutoff = dv.getUint32(0x38, true), nFat = dv.getUint32(0x2C, true);
    const sec = n => (n + 1) * ss;
    const difat = [];
    for (let i = 0; i < 109 && difat.length < nFat; i++) difat.push(dv.getInt32(0x4C + i * 4, true));
    let ds = dv.getInt32(0x44, true), guard = 0;
    while (ds >= 0 && difat.length < nFat && guard++ < 1000) {
      const o = sec(ds); if (o + ss > u8.length) break;
      for (let i = 0; i < ss / 4 - 1 && difat.length < nFat; i++) difat.push(dv.getInt32(o + i * 4, true));
      ds = dv.getInt32(o + ss - 4, true);
    }
    const fat = [];
    difat.forEach(s => { const o = sec(s); if (s < 0 || o + ss > u8.length) return; for (let i = 0; i < ss / 4; i++) fat.push(dv.getInt32(o + i * 4, true)); });
    const chain = (start, tab) => { const out = []; let s = start, g = 0; while (s >= 0 && s < tab.length && g++ < 100000) { out.push(s); s = tab[s]; } return out; };
    const readBig = (start, size) => { const out = new Uint8Array(size); let p = 0; for (const s of chain(start, fat)) { const o = sec(s), n = Math.min(ss, size - p); if (n <= 0) break; out.set(u8.subarray(o, o + n), p); p += n; } return out; };
    // thư mục
    const dirStart = dv.getInt32(0x30, true), ents = [];
    for (const s of chain(dirStart, fat)) {
      const o = sec(s);
      for (let k = 0; k < ss / 128; k++) {
        const e = o + k * 128; if (e + 128 > u8.length) break;
        const nl = dv.getUint16(e + 64, true); let name = '';
        for (let i = 0; i < Math.max(0, nl / 2 - 1); i++) name += String.fromCharCode(dv.getUint16(e + i * 2, true));
        ents.push({ name, type: u8[e + 66], start: dv.getInt32(e + 116, true), size: dv.getUint32(e + 120, true) });
      }
    }
    const root = ents.find(e => e.type === 5);
    let mini = null, minifat = null;
    const getMini = () => {
      if (mini) return;
      mini = root ? readBig(root.start, root.size) : new Uint8Array(0);
      const mfs = dv.getInt32(0x3C, true), arr = [];
      for (const s of chain(mfs, fat)) { const o = sec(s); for (let i = 0; i < ss / 4; i++) arr.push(dv.getInt32(o + i * 4, true)); }
      minifat = arr;
    };
    const read = e => {
      if (e.size < cutoff) {
        getMini(); const out = new Uint8Array(e.size); let p = 0;
        for (const s of chain(e.start, minifat)) { const o = s * mss, n = Math.min(mss, e.size - p); if (n <= 0) break; out.set(mini.subarray(o, o + n), p); p += n; }
        return out;
      }
      return readBig(e.start, e.size);
    };
    const out = {};
    ents.forEach(e => { if (e.type === 2 && e.name && !(e.name in out)) { try { out[e.name] = read(e); } catch (err) { } } });
    return out;
  }

  /* ---------------- 2. KÝ TỰ → LaTeX ---------------- */
  const GREEK = { 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'varepsilon', 'ϵ': 'epsilon', 'ζ': 'zeta', 'η': 'eta', 'θ': 'theta', 'ϑ': 'vartheta', 'ι': 'iota', 'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'ξ': 'xi', 'π': 'pi', 'ϖ': 'varpi', 'ρ': 'rho', 'ϱ': 'varrho', 'σ': 'sigma', 'ς': 'varsigma', 'τ': 'tau', 'υ': 'upsilon', 'φ': 'varphi', 'ϕ': 'phi', 'χ': 'chi', 'ψ': 'psi', 'ω': 'omega',
    'Γ': 'Gamma', 'Δ': 'Delta', '∆': 'Delta', 'Θ': 'Theta', 'Λ': 'Lambda', 'Ξ': 'Xi', 'Π': 'Pi', 'Σ': 'Sigma', 'Υ': 'Upsilon', 'Φ': 'Phi', 'Ψ': 'Psi', 'Ω': 'Omega', 'Ω': 'Omega' };
  const SYM = { '−': '-', '–': '-', '±': '\\pm ', '∓': '\\mp ', '×': '\\times ', '÷': '\\div ', '·': '\\cdot ', '⋅': '\\cdot ', '∙': '\\cdot ', '∗': '*',
    '≤': '\\le ', '⩽': '\\le ', '≥': '\\ge ', '⩾': '\\ge ', '≠': '\\ne ', '≈': '\\approx ', '≡': '\\equiv ', '∼': '\\sim ', '≃': '\\simeq ', '≅': '\\cong ', '∝': '\\propto ', '≪': '\\ll ', '≫': '\\gg ',
    '∞': '\\infty ', '∈': '\\in ', '∉': '\\notin ', '∋': '\\ni ', '⊂': '\\subset ', '⊃': '\\supset ', '⊆': '\\subseteq ', '⊇': '\\supseteq ', '⊄': '\\not\\subset ', '∪': '\\cup ', '∩': '\\cap ', '∅': '\\varnothing ', '⌀': '\\varnothing ',
    '∀': '\\forall ', '∃': '\\exists ', '¬': '\\neg ', '∧': '\\wedge ', '∨': '\\vee ', '→': '\\to ', '⟶': '\\longrightarrow ', '←': '\\leftarrow ', '↔': '\\leftrightarrow ', '⇒': '\\Rightarrow ', '⟹': '\\Rightarrow ', '⇐': '\\Leftarrow ', '⇔': '\\Leftrightarrow ', '⟺': '\\Leftrightarrow ', '↑': '\\uparrow ', '↓': '\\downarrow ', '↗': '\\nearrow ', '↘': '\\searrow ', '↦': '\\mapsto ',
    '∠': '\\angle ', '∡': '\\measuredangle ', '⊥': '\\perp ', '∥': '\\parallel ', '//': '\\parallel ', '°': '^{\\circ}', '∘': '\\circ ', '△': '\\triangle ', '▵': '\\triangle ', '∂': '\\partial ', '∇': '\\nabla ', '∫': '\\int ', '∬': '\\iint ', '∭': '\\iiint ', '∮': '\\oint ', '∑': '\\sum ', '∏': '\\prod ', '√': '\\surd ',
    '…': '\\ldots ', '⋯': '\\cdots ', '⋮': '\\vdots ', '⋱': '\\ddots ', '′': "'", '″': "''", '‴': "'''", 'ℝ': '\\mathbb{R}', 'ℕ': '\\mathbb{N}', 'ℤ': '\\mathbb{Z}', 'ℚ': '\\mathbb{Q}', 'ℂ': '\\mathbb{C}', '∖': '\\setminus ', '\\': '\\backslash ',
    '⟨': '\\langle ', '⟩': '\\rangle ', '〈': '\\langle ', '〉': '\\rangle ', '⌊': '\\lfloor ', '⌋': '\\rfloor ', '⌈': '\\lceil ', '⌉': '\\rceil ', '‖': '\\| ', '{': '\\{', '}': '\\}', '%': '\\%', '#': '\\#', '&': '\\&', '$': '\\$', '_': '\\_', '~': '\\sim ', '^': '\\hat{}',
    '∣': '|', '⁄': '/', '∕': '/', '∶': ':', '⋮': '\\vdots ', '⋰': '\\iddots ', '⊕': '\\oplus ', '⊗': '\\otimes ', '⊙': '\\odot ', '∎': '\\blacksquare ', '□': '\\square ', '■': '\\blacksquare ', '◊': '\\lozenge ', '★': '\\bigstar ', '♦': '\\diamondsuit ',
    '⁡': '', '⁢': '', '⁣': '', '⁤': '', '​': '', ' ': '~', ' ': '\\,', ' ': '\\ ', ' ': '\\quad ', ' ': '\\:', ' ': '\\,', ' ': '\\,', ' ': '\\;', '“': '``', '”': "''" };
  function chTex(c) {
    if (c in SYM) return SYM[c];
    if (c in GREEK) return '\\' + GREEK[c] + ' ';
    const n = c.codePointAt(0);
    if (n >= 0xE000 && n <= 0xF8FF) return '';           // ký tự riêng của MathType/Symbol chưa biết → bỏ
    return c;
  }
  // chữ trong công thức: \text{…}; ký tự đặc biệt tách ra thành lệnh toán (không lồng $ – app tách công thức theo dấu $)
  const SPC = { '\\': '\\backslash ', '{': '\\{', '}': '\\}', '$': '\\$', '%': '\\%', '#': '\\#', '&': '\\&', '_': '\\_', '^': '\\hat{}', '~': '\\sim ' };
  const TXT = s => String(s).split(/([\\{}$%#&_^~])/).filter(x => x !== '').map(x => SPC[x] || '\\text{' + x + '}').join('');
  const TXT_ESC = s => s;
  const FN = new Set(['sin', 'cos', 'tan', 'cot', 'tg', 'cotg', 'sec', 'csc', 'arcsin', 'arccos', 'arctan', 'arccot', 'sinh', 'cosh', 'tanh', 'coth', 'log', 'ln', 'lg', 'exp', 'lim', 'max', 'min', 'sup', 'inf', 'det', 'deg', 'gcd', 'arg', 'dim', 'ker', 'Pr', 'hom']);
  const FN_TEX = { tg: '\\tan ', cotg: '\\cot ', arccot: '\\operatorname{arccot}', lg: '\\lg ' };
  const fnTex = w => FN_TEX[w] || (FN.has(w) ? '\\' + w + ' ' : '\\mathrm{' + w + '}');

  /* ---------------- 3. MTEF (MathType) → LaTeX ---------------- */
  function mtef2tex(u8) {
    let p = 0;
    const u = () => { if (p >= u8.length) throw new Error('eof'); return u8[p++]; };
    const u16 = () => { const v = u() | (u() << 8); return v; };
    const ui = () => { const b = u(); return b === 255 ? u16() : b; };   // số nguyên MTEF: 1 byte, hoặc 0xFF + 2 byte
    const cstr = () => { let s = ''; for (let c = u(); c; c = u()) s += String.fromCharCode(c); return s; };
    const ver = u(); if (ver !== 5 && ver !== 3 && ver !== 4) throw new Error('MTEF v' + ver);
    u(); u(); u(); u();
    if (ver >= 4) { cstr(); u(); }
    const nudge = () => { const a = u(), b = u(); if (a === 128 && b === 128) { u16(); u16(); } };
    const ruler = () => { const n = u(); for (let i = 0; i < n; i++) { u(); u16(); } };
    const dims = () => { const n = u(); let k = 0, hi = true, cur = 0; const nib = () => { if (hi) { cur = u(); hi = false; return cur >> 4; } hi = true; return cur & 15; };
      while (k < n) { nib(); let x; do { x = nib(); } while (x !== 15); k++; } };
    // v3: thẻ = loại (4 bit thấp) + tuỳ chọn (4 bit cao)
    function rec(tag) {
      const T = ver === 3 ? tag & 15 : tag, o3 = ver === 3 ? tag >> 4 : 0;
      switch (T) {
        case 1: { // LINE
          const o = ver === 3 ? o3 : u();
          if (o & 8) nudge(); if (o & 4) u16(); if (o & 2) ruler();
          return { t: 'line', o: (o & 1) ? [] : list() };
        }
        case 2: { // CHAR
          const o = ver === 3 ? o3 : u();
          if (o & 8) nudge();
          const tf = u() - 128; let ch = 0;
          if (ver === 3) { ch = u16(); if (o & 2) return { t: 'ch', tf, c: ch, e: list() }; return { t: 'ch', tf, c: ch, e: [] }; }
          if (!(o & 0x20)) ch = u16();
          if (o & 0x04) { const b = u(); if (o & 0x20) ch = b; }
          if (o & 0x10) { const w = u16(); if (o & 0x20) ch = w; }
          return { t: 'ch', tf, c: ch, e: (o & 1) ? list() : [], fs: !!(o & 2) };
        }
        case 3: { // TMPL
          const o = ver === 3 ? o3 : u();
          if (o & 8) nudge();
          const sel = u(); let vr = u(); if (ver !== 3 && (vr & 0x80)) vr = (vr & 0x7F) | (u() << 8);
          u(); // template options
          return { t: 'tm', s: sel, v: vr, k: list() };
        }
        case 4: { // PILE
          const o = ver === 3 ? o3 : u();
          if (o & 8) nudge(); const ha = u(); u(); if (o & 2) ruler();
          return { t: 'pile', ha, k: list() };
        }
        case 5: { // MATRIX
          const o = ver === 3 ? o3 : u();
          if (o & 8) nudge(); u(); u(); u();
          const r = u(), c = u(), rp = [], cp = [];
          const parts = (n, arr) => { const nb = Math.ceil(n * 2 / 8); const bytes = []; for (let i = 0; i < nb; i++) bytes.push(u()); for (let i = 0; i < n; i++) arr.push((bytes[i >> 2] >> ((i & 3) * 2)) & 3); };
          parts(r + 1, rp); parts(c + 1, cp);
          return { t: 'mx', r, c, rp, cp, k: list() };
        }
        case 6: { const o = ver === 3 ? o3 : u(); if (o & 8) nudge(); return { t: 'em', e: u() }; } // EMBELL
        case 7: ruler(); return null;
        case 8: if (ver === 3) { u(); u(); cstr(); } else { ui(); u(); } return null;  // FONT (v3) / FONT_STYLE_DEF
        case 9: { const b = u(); if (b === 101) u16(); else if (b === 100) { u(); u16(); } else u(); return null; } // SIZE
        case 10: case 11: case 12: case 13: case 14: return null;
        case 15: ui(); return null;                                    // COLOR
        case 16: { const o = u(); for (let i = 0; i < ((o & 1) ? 4 : 3); i++) u16(); if (o & 4) cstr(); return null; } // COLOR_DEF
        case 17: ui(); cstr(); return null;                            // FONT_DEF
        case 18: { u(); dims(); dims(); const n = u(); for (let i = 0; i < n; i++) { if (u()) u(); } return null; } // EQN_PREFS
        case 19: cstr(); return null;                                 // ENCODING_DEF
        default:
          if (T >= 100) { const n = ui(); p += n; return null; }
          throw new Error('record ' + T);
      }
    }
    function list() { const out = []; for (; ;) { if (p >= u8.length) return out; const tag = u(); if ((ver === 3 ? tag & 15 : tag) === 0) return out; const r = rec(tag); if (r) out.push(r); } }
    const top = list();
    return emitTop(top);
  }
  const EMB = { 2: '\\dot', 3: '\\ddot', 4: '\\dddot', 8: '\\tilde', 9: '\\hat', 10: '\\not', 11: '\\overrightarrow', 12: '\\overleftarrow', 13: '\\overleftrightarrow', 14: '\\overrightarrow', 15: '\\overleftarrow', 17: '\\overline', 19: '\\overset{\\frown}', 20: '\\overset{\\smile}', 29: '\\underline', 30: '\\underset{\\sim}' };
  const PRIME = { 5: "'", 6: "''", 7: '`', 18: "'''" };
  function emitTop(objs) {
    const lines = objs.filter(o => o.t === 'line' || o.t === 'pile' || o.t === 'mx' || o.t === 'tm' || o.t === 'ch');
    if (objs.length === 1 && objs[0].t === 'line') return tidy(emitObjs(objs[0].o, 0));
    return tidy(lines.map(o => o.t === 'line' ? emitObjs(o.o, 0) : emitObjs([o], 0)).join(' '));
  }
  const tidy = s => s.replace(/\^\{\s*\^\{\\circ\}\s*\}/g, '^{\\circ}').replace(/\s+/g, ' ').replace(/\s*([{}^_])\s*/g, '$1').replace(/\\([a-zA-Z]+)([{}^_])/g, '\\$1$2').trim();
  function slotTex(o, d) {
    if (!o) return '';
    if (o.t === 'line') return emitObjs(o.o, d);
    return emitObjs([o], d);
  }
  function emitObjs(objs, d) {
    let out = '', i = 0;
    const last = () => out.replace(/\s+$/, '');
    while (i < objs.length) {
      const o = objs[i];
      if (o.t === 'ch') {
        // gom nhóm chữ văn bản (TEXT) và tên hàm (FUNCTION)
        if (o.tf === 1 || o.tf === 12) {
          let s = ''; while (i < objs.length && objs[i].t === 'ch' && (objs[i].tf === 1 || objs[i].tf === 12) && !(objs[i].e && objs[i].e.length)) { s += String.fromCodePoint(objs[i].c || 32); i++; }
          if (s) {
            if (/^[\s0-9.,;:()[\]+\-=<>/|!?']*$/.test(s) || /^[A-Za-z0-9.,;:()[\]+\-=<>/|!?']+$/.test(s)) out += s.replace(/[\\{}$%#&_^~]/g, ch => chTex(ch));
            else out += TXT(s);
            continue;
          }
        }
        if (o.tf === 2 && !(o.e && o.e.length)) {
          let s = ''; const st = i;
          while (i < objs.length && objs[i].t === 'ch' && objs[i].tf === 2 && !(objs[i].e && objs[i].e.length) && /[A-Za-z]/.test(String.fromCharCode(objs[i].c))) { s += String.fromCharCode(objs[i].c); i++; }
          if (s.length > 1 || (s.length === 1 && FN.has(s))) { out += fnTex(s); continue; }
          if (s.length === 1) { out += s; continue; }
          i = st;
        }
        let t = o.c ? chTex(String.fromCodePoint(o.c)) : '';
        if (o.tf === 24) t = o.c >= 0xEF04 ? '\\quad ' : '\\,';        // khoảng trắng MathType
        if (o.tf === 7 && /^[A-Za-z]$/.test(t)) t = '\\mathbf{' + t + '}';
        (o.e || []).forEach(e => { if (EMB[e.e]) t = EMB[e.e] + '{' + t + '}'; else if (PRIME[e.e]) t = t + PRIME[e.e]; });
        out += t; i++; continue;
      }
      if (o.t === 'tm') {
        const sel = o.s;
        if (sel === 27 || sel === 28 || sel === 29) {             // chỉ số dưới / trên
          const sl = o.k.filter(k => k.t === 'line' || k.t === 'pile');
          const sub = slotTex(sl[0], d + 1).trim(), sup = slotTex(sl[1], d + 1).trim();
          let b = last(); if (!b || /[\^_]\{[^{}]*\}$/.test(b) && /\}$/.test(b) && (/\^\{[^{}]*\}$/.test(b) && sup || /_\{[^{}]*\}$/.test(b) && sub)) out += '{}';
          if (!last()) out += '{}';
          if (sub) out += '_{' + sub + '}'; if (sup) out += '^{' + sup + '}';
          i++; continue;
        }
        out += ' ' + tmTex(o, d) + ' '; i++; continue;
      }
      if (o.t === 'pile') { out += ' ' + pileTex(o, d) + ' '; i++; continue; }
      if (o.t === 'mx') { out += ' ' + mxTex(o, d) + ' '; i++; continue; }
      if (o.t === 'line') { out += emitObjs(o.o, d); i++; continue; }
      i++;
    }
    return out;
  }
  function pileTex(o, d) {
    const L = o.k.filter(k => k.t === 'line' || k.t === 'pile' || k.t === 'mx').map(k => slotTex(k, d).trim());
    if (L.length <= 1) return L[0] || '';
    const al = { 1: 'l', 2: 'c', 3: 'r' }[o.ha] || 'l';
    return '\\begin{array}{' + al + '}' + L.join(' \\\\ ') + '\\end{array}';
  }
  function mxTex(o, d) {
    const L = o.k.filter(k => k.t === 'line' || k.t === 'pile').map(k => slotTex(k, d).trim());
    let spec = ''; for (let c = 0; c < o.c; c++) { if (o.cp[c]) spec += '|'; spec += 'c'; } if (o.cp[o.c]) spec += '|';
    const rows = [];
    for (let r = 0; r < o.r; r++) rows.push((o.rp[r] ? '\\hline ' : '') + L.slice(r * o.c, r * o.c + o.c).join(' & '));
    return '\\begin{array}{' + spec + '}' + rows.join(' \\\\ ') + (o.rp[o.r] ? ' \\\\ \\hline' : '') + '\\end{array}';
  }
  const FENCE = { 0: ['\\langle ', '\\rangle '], 1: ['(', ')'], 2: ['\\{', '\\}'], 3: ['[', ']'], 4: ['|', '|'], 5: ['\\|', '\\|'], 6: ['\\lfloor ', '\\rfloor '], 7: ['\\lceil ', '\\rceil '], 8: ['[\\![', ']\\!]'] };
  const FCH = { 0x28: '(', 0x29: ')', 0x5B: '[', 0x5D: ']', 0x7B: '\\{', 0x7D: '\\}', 0x7C: '|', 0x2016: '\\|', 0x2329: '\\langle ', 0x232A: '\\rangle ', 0x27E8: '\\langle ', 0x27E9: '\\rangle ', 0x230A: '\\lfloor ', 0x230B: '\\rfloor ', 0x2308: '\\lceil ', 0x2309: '\\rceil ' };
  function tmTex(o, d) {
    const S = o.k.filter(k => k.t === 'line' || k.t === 'pile' || k.t === 'mx'), C = o.k.filter(k => k.t === 'ch');
    const L = i => slotTex(S[i], d).trim(), Ld = i => slotTex(S[i], d + 1).trim(), v = o.v;
    switch (o.s) {
      case 0: case 1: case 2: case 3: case 4: case 5: case 6: case 7: case 8: {
        let [l, r] = FENCE[o.s];
        if (C[0] && FCH[C[0].c]) l = FCH[C[0].c]; if (C[1] && FCH[C[1].c]) r = FCH[C[1].c];
        const hasL = (v & 1) || !(v & 3), hasR = (v & 2) || !(v & 3);
        let inner = L(0);
        if (!hasR && (o.s === 2 || o.s === 3) && !/^\\begin\{array\}/.test(inner)) inner = '\\begin{array}{l}' + inner + '\\end{array}';
        return '\\left' + (hasL ? l : '.') + ' ' + inner + ' \\right' + (hasR ? r : '.');
      }
      case 9: { const lc = ['(', ')', '[', ']'][v & 3], rc = ['(', ')', '[', ']'][(v >> 4) & 3]; return '\\left' + lc + ' ' + L(0) + ' \\right' + rc; }
      case 10: { const idx = Ld(1); return idx ? '\\sqrt[' + idx + ']{' + L(0) + '}' : '\\sqrt{' + L(0) + '}'; }
      case 11: return (v & 2) ? L(0) + '/' + L(1) : (d > 0 || (v & 1) ? '\\frac{' : '\\dfrac{') + Ld(0) + '}{' + Ld(1) + '}';
      case 12: return '\\underline{' + L(0) + '}';
      case 13: return '\\overline{' + L(0) + '}';
      case 14: { const up = Ld(0), dn = Ld(1); return '\\xrightarrow' + (dn ? '[' + dn + ']' : '') + '{' + up + '}'; }
      case 15: {
        const n = v & 3, loop = v & 0x0C, op = loop ? '\\oint' : n === 2 ? '\\iint' : n === 3 ? '\\iiint' : '\\int';
        const lo = Ld(1), hi = Ld(2); return op + (lo ? '_{' + lo + '}' : '') + (hi ? '^{' + hi + '}' : '') + ' ' + L(0);
      }
      case 16: case 17: case 18: case 19: case 20: {
        const op = { 16: '\\sum', 17: '\\prod', 18: '\\coprod', 19: '\\bigcup', 20: '\\bigcap' }[o.s];
        const lo = Ld(1), hi = Ld(2); return op + '\\limits' + (lo ? '_{' + lo + '}' : '') + (hi ? '^{' + hi + '}' : '') + ' ' + L(0);
      }
      case 21: case 22: { const op = o.s === 21 ? '\\int' : '\\sum'; const a = Ld(0), b = Ld(1); return op + (b ? '_{' + b + '}' : '') + (a ? '^{' + a + '}' : ''); }
      case 23: { const m = L(0) || '\\lim', lo = Ld(1), hi = Ld(2); return (/^\\lim\b/.test(m) ? '\\lim\\limits' : '\\mathop{' + m + '}\\limits') + (lo ? '_{' + lo + '}' : '') + (hi ? '^{' + hi + '}' : ''); }
      case 24: return (v & 1) ? '\\overbrace{' + L(0) + '}^{' + Ld(1) + '}' : '\\underbrace{' + L(0) + '}_{' + Ld(1) + '}';
      case 25: return (v & 1) ? '\\overbrace{' + L(0) + '}^{' + Ld(1) + '}' : '\\underbrace{' + L(0) + '}_{' + Ld(1) + '}';
      case 26: return L(1) + '\\,\\big)\\overline{' + L(0) + '}';
      case 30: return '\\left\\langle ' + L(0) + ' \\middle| ' + L(1) + ' \\right\\rangle ';
      case 31: { const a = (v & 3) === 3 ? '\\overleftrightarrow' : (v & 1) ? '\\overleftarrow' : '\\overrightarrow'; return a + '{' + L(0) + '}'; }
      case 32: return '\\widetilde{' + L(0) + '}';
      case 33: return '\\widehat{' + L(0) + '}';
      case 34: return '\\overset{\\frown}{' + L(0) + '}';
      case 35: return L(0);
      case 36: return '\\cancel{' + L(0) + '}';
      case 37: return '\\boxed{' + L(0) + '}';
      default: return S.map((_, i) => L(i)).join(' ');
    }
  }
  function mathTypeTex(oleBytes) {
    const st = cfbStreams(oleBytes); if (!st) return null;
    const en = st['Equation Native']; if (!en || en.length < 30) return null;
    const hl = en[0] | (en[1] << 8);
    return mtef2tex(en.subarray(hl >= 20 && hl < 64 ? hl : 28));
  }

  /* ---------------- 4. OMML (Word Equation) → LaTeX ---------------- */
  const kidsE = n => { const a = []; for (let c = n.firstChild; c; c = c.nextSibling) if (c.nodeType === 1) a.push(c); return a; };
  const nn = n => n.nodeName;
  const kid = (n, name) => kidsE(n).find(c => nn(c) === name);
  const attr = (n, a) => n && n.getAttribute ? (n.getAttribute(a) || '') : '';
  const prV = (pr, name) => { const x = pr && kid(pr, name); return x ? (attr(x, 'm:val') || attr(x, 'w:val') || 'on') : null; };
  function omRun(r) {
    const pr = kid(r, 'm:rPr'), sty = prV(pr, 'm:sty'), nor = pr && kid(pr, 'm:nor'), scr = prV(pr, 'm:scr');
    let t = ''; kidsE(r).forEach(c => { if (nn(c) === 'm:t' || nn(c) === 'w:t') t += c.textContent; });
    if (!t) return '';
    if (nor || (sty === 'p' && /[a-zA-ZÀ-ỹ]{2,}/.test(t) && /\s/.test(t))) return TXT(t);
    if (/[À-ỹ]/.test(t) && /[a-zA-ZÀ-ỹ]{2,}/.test(t)) return TXT(t);
    if (scr === 'double-struck') return [...t].map(c => /[A-Za-z]/.test(c) ? '\\mathbb{' + c + '}' : chTex(c)).join('');
    if (scr === 'script') return [...t].map(c => /[A-Za-z]/.test(c) ? '\\mathcal{' + c + '}' : chTex(c)).join('');
    if (sty === 'p') {
      return t.replace(/[A-Za-z]{2,}|[^A-Za-z]/g, w => /^[A-Za-z]{2,}$/.test(w) ? fnTex(w) : chTex(w));
    }
    if (sty === 'b' || sty === 'bi') return '\\boldsymbol{' + [...t].map(chTex).join('') + '}';
    return [...t].map(chTex).join('');
  }
  const ACC = { '̂': '\\widehat', '^': '\\widehat', '̃': '\\widetilde', '~': '\\widetilde', '⃗': '\\overrightarrow', '→': '\\overrightarrow', '⃖': '\\overleftarrow', '⃡': '\\overleftrightarrow', '̅': '\\overline', '¯': '\\overline', '̇': '\\dot', '̈': '\\ddot', '̌': '\\check', '́': '\\acute', '̀': '\\grave', '̆': '\\breve', '̑': '\\overset{\\frown}', '⌢': '\\overset{\\frown}', '⏜': '\\overset{\\frown}' };
  const DLM = c => ({ '': '.', '(': '(', ')': ')', '[': '[', ']': ']', '{': '\\{', '}': '\\}', '|': '|', '‖': '\\|', '⟨': '\\langle ', '⟩': '\\rangle ', '〈': '\\langle ', '〉': '\\rangle ', '⌊': '\\lfloor ', '⌋': '\\rfloor ', '⌈': '\\lceil ', '⌉': '\\rceil ', '⟦': '[\\![', '⟧': ']\\!]' })[c] ?? '.';
  const NARY = { '∫': '\\int', '∬': '\\iint', '∭': '\\iiint', '∮': '\\oint', '∑': '\\sum', '∏': '\\prod', '∐': '\\coprod', '⋃': '\\bigcup', '⋂': '\\bigcap', '⋁': '\\bigvee', '⋀': '\\bigwedge' };
  function om(n, d) {      // phần tử OMML → LaTeX
    if (!n) return '';
    const name = nn(n), K = kidsE(n), sub = nm => { const x = kid(n, nm); return x ? omKids(x, d + 1) : ''; }, arg = nm => { const x = kid(n, nm); return x ? omKids(x, d) : ''; };
    switch (name) {
      case 'm:r': return omRun(n);
      case 'm:f': { const pr = kid(n, 'm:fPr'), ty = prV(pr, 'm:type'); const a = sub('m:num'), b = sub('m:den');
        if (ty === 'lin') return a + '/' + b; if (ty === 'noBar') return '\\genfrac{}{}{0pt}{}{' + a + '}{' + b + '}'; return (d > 0 ? '\\frac{' : '\\dfrac{') + a + '}{' + b + '}'; }
      case 'm:sSup': return grp(arg('m:e')) + '^{' + sub('m:sup') + '}';
      case 'm:sSub': return grp(arg('m:e')) + '_{' + sub('m:sub') + '}';
      case 'm:sSubSup': return grp(arg('m:e')) + '_{' + sub('m:sub') + '}^{' + sub('m:sup') + '}';
      case 'm:sPre': return '{}_{' + sub('m:sub') + '}^{' + sub('m:sup') + '}' + grp(arg('m:e'));
      case 'm:rad': { const pr = kid(n, 'm:radPr'), hide = prV(pr, 'm:degHide'), dg = sub('m:deg'); return (hide && hide !== '0' && hide !== 'off') || !dg.trim() ? '\\sqrt{' + arg('m:e') + '}' : '\\sqrt[' + dg + ']{' + arg('m:e') + '}'; }
      case 'm:d': {
        const pr = kid(n, 'm:dPr'); let b = prV(pr, 'm:begChr'), e = prV(pr, 'm:endChr'), sp = prV(pr, 'm:sepChr');
        if (b === null) b = '('; if (e === null) e = ')'; if (b === 'on') b = '('; if (e === 'on') e = ')'; if (sp === null || sp === 'on') sp = '|';
        const es = K.filter(c => nn(c) === 'm:e').map(c => omKids(c, d));
        let inner = es.join(sp === '|' ? ' \\mid ' : sp === ',' ? ', ' : ' ' + chTex(sp) + ' ');
        if ((b === '{' || b === '[') && !e && es.length === 1 && !/\\begin\{array\}/.test(inner)) inner = '\\begin{array}{l}' + inner + '\\end{array}';
        return '\\left' + DLM(b) + ' ' + inner + ' \\right' + DLM(e);
      }
      case 'm:eqArr': return '\\begin{array}{l}' + K.filter(c => nn(c) === 'm:e').map(c => omKids(c, d).replace(/(^|[^\\])&/g, '$1')).join(' \\\\ ') + '\\end{array}';
      case 'm:nary': {
        const pr = kid(n, 'm:naryPr'); let c = prV(pr, 'm:chr'); if (!c || c === 'on') c = '∫';
        const op = NARY[c] || chTex(c), lo = sub('m:sub'), hi = sub('m:sup'), lim = prV(pr, 'm:limLoc'), big = /sum|prod|cup|cap|coprod|vee|wedge/.test(op);
        return op + (big && lim !== 'subSup' ? '\\limits' : '') + (lo.trim() ? '_{' + lo + '}' : '') + (hi.trim() ? '^{' + hi + '}' : '') + ' ' + arg('m:e');
      }
      case 'm:func': { const f = kid(n, 'm:fName'); let fn = f ? omKids(f, d).trim() : ''; if (/^\\mathrm\{([a-z]+)\}$/.test(fn)) fn = fnTex(RegExp.$1); if (/^[a-z]{2,}$/.test(fn)) fn = fnTex(fn); return fn + ' ' + grp(arg('m:e')); }
      case 'm:limLow': { const e = arg('m:e').trim(), l = sub('m:lim'); return /^\\lim\b|^lim$/.test(e) ? '\\lim\\limits_{' + l + '}' : /^\\(max|min|sup|inf)\b/.test(e) ? e + '\\limits_{' + l + '}' : '\\underset{' + l + '}{' + e + '}'; }
      case 'm:limUpp': return '\\overset{' + sub('m:lim') + '}{' + arg('m:e') + '}';
      case 'm:acc': { const pr = kid(n, 'm:accPr'); let c = prV(pr, 'm:chr'); if (!c || c === 'on') c = '̂'; const a = ACC[c] || '\\widehat'; return a + '{' + arg('m:e') + '}'; }
      case 'm:bar': { const pr = kid(n, 'm:barPr'), pos = prV(pr, 'm:pos'); return (pos === 'top' ? '\\overline{' : '\\underline{') + arg('m:e') + '}'; }
      case 'm:groupChr': { const pr = kid(n, 'm:groupChrPr'); let c = prV(pr, 'm:chr'); const pos = prV(pr, 'm:pos'); if (!c || c === 'on') c = '⏟';
        if (c === '⏟' || c === '︸') return '\\underbrace{' + arg('m:e') + '}'; if (c === '⏞' || c === '︷') return '\\overbrace{' + arg('m:e') + '}';
        return (pos === 'top' ? '\\overset{' : '\\underset{') + chTex(c) + '}{' + arg('m:e') + '}'; }
      case 'm:box': return arg('m:e');
      case 'm:borderBox': return '\\boxed{' + arg('m:e') + '}';
      case 'm:phant': return arg('m:e');
      case 'm:m': { const rows = K.filter(c => nn(c) === 'm:mr').map(r => kidsE(r).filter(c => nn(c) === 'm:e').map(c => omKids(c, d)).join(' & ')); const nc = Math.max(1, ...K.filter(c => nn(c) === 'm:mr').map(r => kidsE(r).filter(c => nn(c) === 'm:e').length)); return '\\begin{array}{' + 'c'.repeat(nc) + '}' + rows.join(' \\\\ ') + '\\end{array}'; }
      case 'm:oMath': return omKids(n, d);
      case 'm:e': case 'm:num': case 'm:den': case 'm:sub': case 'm:sup': case 'm:deg': case 'm:lim': case 'm:fName': return omKids(n, d);
      case 'w:r': { let t = ''; kidsE(n).forEach(c => { if (nn(c) === 'w:t') t += c.textContent; }); return t ? TXT(t) : ''; }
      default: return /Pr$/.test(name) ? '' : omKids(n, d);
    }
  }
  const grp = s => { s = s.trim(); return !s ? '{}' : /^(\\[a-zA-Z]+|[A-Za-z0-9])$/.test(s) || /^\\left[\s\S]*\\right.?$/.test(s) && !/\\right[\s\S]*\\left/.test(s.slice(5, -7)) ? s : '{' + s + '}'; };
  function omKids(n, d) { return kidsE(n).map(c => om(c, d)).join(''); }
  const omml2tex = (n) => tidy(om(n, 0));


  /* ---------------- 5. ĐỌC FILE WORD (.docx) ---------------- */
  const M1 = '\u0001', M2 = '\u0002', IK = '\u0003', PH = '\u0005';
  const SYMF = (() => { const m = { 0x22: '∀', 0x24: '∃', 0x27: '∋', 0x2D: '−', 0x40: '≅', 0x5C: '∴', 0x5E: '⊥', 0x7C: '|', 0xA2: '′', 0xA3: '≤', 0xA5: '∞', 0xAB: '↔', 0xAC: '←', 0xAD: '↑', 0xAE: '→', 0xAF: '↓', 0xB0: '°', 0xB1: '±', 0xB2: '″', 0xB3: '≥', 0xB4: '×', 0xB5: '∝', 0xB6: '∂', 0xB7: '•', 0xB8: '÷', 0xB9: '≠', 0xBA: '≡', 0xBB: '≈', 0xBC: '…', 0xC4: '⊗', 0xC5: '⊕', 0xC6: '∅', 0xC7: '∩', 0xC8: '∪', 0xC9: '⊃', 0xCA: '⊇', 0xCB: '⊄', 0xCC: '⊂', 0xCD: '⊆', 0xCE: '∈', 0xCF: '∉', 0xD0: '∠', 0xD1: '∇', 0xD5: '∏', 0xD6: '√', 0xD7: '⋅', 0xD9: '∧', 0xDA: '∨', 0xDB: '⇔', 0xDC: '⇐', 0xDD: '⇑', 0xDE: '⇒', 0xDF: '⇓', 0xE0: '◊', 0xE5: '∑', 0xF2: '∫' };
    const lo = 'αβχδεφγηιϕκλμνοπθρστυϖωξψζ', up = 'ΑΒΧΔΕΦΓΗΙϑΚΛΜΝΟΠΘΡΣΤΥςΩΞΨΖ';
    for (let i = 0; i < 26; i++) { m[0x61 + i] = lo[i]; m[0x41 + i] = up[i]; } return m; })();
  const redish = h => { if (!/^[0-9A-F]{6}$/i.test(h || '')) return false; const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16); return r >= 0xB0 && g <= 0x70 && b <= 0x70; };
  const desc = (n, q) => n && n.getElementsByTagName ? Array.from(n.getElementsByTagName(q)) : [];
  const stripM = s => String(s || '').replace(/[\u0001\u0002]/g, '');
  const LETTER = { upperLetter: n => String.fromCharCode(64 + ((n - 1) % 26) + 1), lowerLetter: n => String.fromCharCode(96 + ((n - 1) % 26) + 1),
    upperRoman: n => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][n] || String(n), lowerRoman: n => (['', 'i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'][n] || String(n)) };

  async function parseDocx(ab, opt = {}) {
    const JZ = opt.JSZip || G.JSZip, DP = opt.DOMParser || G.DOMParser;
    const zip = await JZ.loadAsync(ab);
    const rd = async f => { const x = zip.file(f); return x ? x.async('string') : ''; };
    const xml = await rd('word/document.xml'); if (!xml) throw new Error('File không phải Word .docx (không thấy word/document.xml).');
    const dom = new DP().parseFromString(xml, 'application/xml');
    const rels = {}; (await rd('word/_rels/document.xml.rels')).replace(/<Relationship\b[^>]*>/g, t => {
      const id = (t.match(/\bId="([^"]+)"/) || [])[1], tg = (t.match(/\bTarget="([^"]+)"/) || [])[1]; if (!id || !tg || /TargetMode="External"/.test(t)) return t;
      let path = tg.startsWith('/') ? tg.slice(1) : 'word/' + tg; while (/[^/]+\/\.\.\//.test(path)) path = path.replace(/[^/]+\/\.\.\//, ''); rels[id] = path; return t; });
    // đánh số tự động (Câu 1., A., a) …)
    const NUM = {}, ABS = {};
    try { const nx = await rd('word/numbering.xml'); if (nx) { const nd = new DP().parseFromString(nx, 'application/xml');
      desc(nd, 'w:abstractNum').forEach(a => { const L = {}; desc(a, 'w:lvl').forEach(l => { const g = x => attr(desc(l, x)[0], 'w:val'); L[attr(l, 'w:ilvl')] = { fmt: g('w:numFmt') || 'decimal', text: g('w:lvlText'), start: +(g('w:start') || 1) }; }); ABS[attr(a, 'w:abstractNumId')] = L; });
      desc(nd, 'w:num').forEach(n => { const a = desc(n, 'w:abstractNumId')[0]; NUM[attr(n, 'w:numId')] = attr(a, 'w:val'); }); } } catch (e) { }
    const CNT = {};
    const numLabel = (numId, ilvl) => {
      const L = ABS[NUM[numId]]; if (!L || !L[ilvl]) return '';
      const key = NUM[numId], c = CNT[key] || (CNT[key] = {}); c[ilvl] = (c[ilvl] || (L[ilvl].start - 1)) + 1;
      Object.keys(c).forEach(k => { if (+k > +ilvl) delete c[k]; });
      const f = (lv, n) => { const fm = (L[lv] || {}).fmt || 'decimal'; return fm === 'bullet' ? '' : (LETTER[fm] ? LETTER[fm](n) : String(n)); };
      return (L[ilvl].text || '').replace(/%(\d)/g, (m, k) => { const lv = String(+k - 1); return f(lv, lv === String(ilvl) ? c[ilvl] : (c[lv] || 1)); });
    };
    const ST = { mt: 0, mtBad: 0, om: 0, img: 0, imgBad: 0 }, IMGS = [], WARN = [];
    const imgOf = async (rid) => {
      const path = rels[rid]; if (!path || !zip.file(path)) return null;
      const ext = (path.split('.').pop() || '').toLowerCase(), b = await zip.file(path).async('uint8array');
      const id = (opt.prefix || 'UP') + '-' + (IMGS.length + 1);
      if (/^(png|jpe?g|gif|bmp|webp)$/.test(ext)) { IMGS.push({ id, ext, b }); ST.img++; return id; }
      if (/^(wmf|emf)$/.test(ext) && opt.metaToSvg) { try { const svg = await opt.metaToSvg(b, ext); if (svg) { IMGS.push({ id, ext: 'svg', svg }); ST.img++; return id; } } catch (e) { } }
      ST.imgBad++; IMGS.push({ id, ext, b, bad: true }); return id;
    };
    async function runSegs(node, segs, mk) {
      for (const c of kidsE(node)) {
        const n = nn(c);
        if (n === 'w:r') {
          const pr = kid(c, 'w:rPr');
          if (pr && kid(pr, 'w:vanish')) continue;
          let m = mk;
          if (pr) { const uu = kid(pr, 'w:u'), col = kid(pr, 'w:color'), hl = kid(pr, 'w:highlight'), sh = kid(pr, 'w:shd');
            if ((uu && attr(uu, 'w:val') !== 'none') || (col && redish(attr(col, 'w:val'))) || (hl && attr(hl, 'w:val') && attr(hl, 'w:val') !== 'none') || (sh && /^[0-9A-F]{6}$/i.test(attr(sh, 'w:fill')) && !/^FFFFFF$/i.test(attr(sh, 'w:fill')))) m = true; }
          for (const x of kidsE(c)) {
            const xn = nn(x);
            if (xn === 'w:t') segs.push({ k: 't', s: x.textContent.normalize('NFC'), m });
            else if (xn === 'w:tab' || xn === 'w:ptab') segs.push({ k: 't', s: '\t', m: false });
            else if (xn === 'w:br' || xn === 'w:cr') { if (attr(x, 'w:type') !== 'page' && attr(x, 'w:type') !== 'column') segs.push({ k: 't', s: '\n', m: false }); }
            else if (xn === 'w:noBreakHyphen') segs.push({ k: 't', s: '-', m });
            else if (xn === 'w:sym') { const ch = parseInt(attr(x, 'w:char'), 16) & 0xFF, f = attr(x, 'w:font'); const u = /symbol/i.test(f) ? SYMF[ch] : ''; if (u) segs.push({ k: 't', s: u, m }); }
            else if (xn === 'w:object') {
              const ole = desc(x, 'o:OLEObject')[0], prog = attr(ole, 'ProgID'), rid = attr(ole, 'r:id');
              const prev = desc(x, 'v:imagedata')[0];
              if (/Equation/i.test(prog) && rels[rid] && zip.file(rels[rid])) {
                let tex = null; try { tex = mathTypeTex(await zip.file(rels[rid]).async('uint8array')); } catch (e) { tex = null; }
                if (tex != null && !String(tex).trim()) { ST.mt++; continue; }   // công thức trống
                if (tex) { ST.mt++; segs.push({ k: 'm', s: tex, m }); continue; }
                ST.mtBad++;
              }
              if (prev) { const id = await imgOf(attr(prev, 'r:id')); if (id) segs.push({ k: 'i', s: id, m: false, eq: /Equation/i.test(prog) }); }
            }
            else if (xn === 'w:drawing' || xn === 'w:pict' || xn === 'mc:AlternateContent') {
              const bl = desc(x, 'a:blip').map(b => attr(b, 'r:embed')).concat(desc(x, 'v:imagedata').map(v => attr(v, 'r:id'))).filter(Boolean);
              const seen = new Set(); for (const rid of bl) { if (seen.has(rels[rid])) continue; seen.add(rels[rid]); const id = await imgOf(rid); if (id) segs.push({ k: 'i', s: id, m: false }); }
              if (!bl.length && (desc(x, 'wps:wsp').length || desc(x, 'v:shape').length || desc(x, 'wpg:wgp').length)) segs.push({ k: 't', s: '\u0004', m: false });   // bản 312: đánh dấu câu có shape
              if (!bl.length && (desc(x, 'wps:wsp').length || desc(x, 'v:shape').length || desc(x, 'wpg:wgp').length)) WARN.push('Có hình vẽ bằng công cụ vẽ của Word (shape) – app chưa đọc được, thầy cô chèn lại hình dạng ảnh.');
              // chữ trong khung văn bản
              for (const tb of desc(x, 'w:txbxContent').slice(0, 1)) for (const pp of kidsE(tb).filter(pp => nn(pp) === 'w:p')) { segs.push({ k: 't', s: '\n', m: false }); await runSegs(pp, segs, m); }
            }
          }
        } else if (n === 'm:oMath') { segs.push({ k: 'm', s: omml2tex(c), m: mk }); ST.om++; }
        else if (n === 'm:oMathPara') { desc(c, 'm:oMath').forEach(o => { segs.push({ k: 'm', s: omml2tex(o), m: mk, d: true }); ST.om++; }); }
        else if (/^w:(hyperlink|ins|smartTag|sdt|sdtContent|fldSimple|customXml|moveTo|dir|bdo)$/.test(n)) await runSegs(c, segs, mk);
      }
    }
    function joinSegs(segs) {
      // gộp công thức liền nhau; bọc phần được đánh dấu (gạch chân / đỏ / tô nền)
      const out = []; for (const s of segs) { const L = out[out.length - 1]; if (L && s.k === 'm' && L.k === 'm' && !L.d && !s.d && L.m === s.m) L.s += ' ' + s.s; else if (L && s.k === 't' && L.k === 't' && L.m === s.m) L.s += s.s; else out.push(Object.assign({}, s)); }
      let t = '', on = false;
      out.forEach(s => {
        const want = s.m && !(s.k === 't' && !s.s.trim());
        if (want && !on) { t += M1; on = true; } else if (!want && on && !(s.k === 't' && !s.s.trim())) { t += M2; on = false; }
        if (s.k === 'm' && !s.d && /[0-9A-Za-zÀ-ỹ.,:;)]$/.test(t) && !/\$$/.test(t)) t += ' ';
        if (s.k === 't' && /\$$/.test(t) && /^[0-9A-Za-zÀ-ỹ(]/.test(s.s)) t += ' ';
        t += s.k === 't' ? s.s : s.k === 'm' ? (s.d ? '$$' + s.s + '$$' : '$' + s.s + '$') : IK + s.s + IK;
      });
      if (on) t += M2;
      return t;
    }
    async function para(p) {
      const segs = [], pPr = kid(p, 'w:pPr');
      let pre = ''; const np = pPr && kid(pPr, 'w:numPr');
      if (np) { const il = attr(kid(np, 'w:ilvl'), 'w:val') || '0', id = attr(kid(np, 'w:numId'), 'w:val'); if (id && id !== '0') pre = numLabel(id, il); if (pre) pre = pre.trim() + ' '; }
      await runSegs(p, segs, false);
      return pre + joinSegs(segs);
    }
    // bảng
    async function table(tb) {
      const rows = [];
      for (const tr of kidsE(tb).filter(x => nn(x) === 'w:tr')) {
        const cells = [];
        for (const tc of kidsE(tr).filter(x => nn(x) === 'w:tc' || nn(x) === 'w:sdt')) {
          const ps = []; for (const x of desc(tc, 'w:p')) ps.push(await para(x)); cells.push(ps.join('\n'));
        }
        rows.push(cells);
      }
      return rows;
    }
    const LINES = [];
    async function block(nodes) {
      for (const c of nodes) {
        const n = nn(c);
        if (n === 'w:p') LINES.push({ t: await para(c) });
        else if (n === 'w:tbl') LINES.push({ tbl: await table(c) });
        else if (n === 'w:sdt') { const sc = kid(c, 'w:sdtContent'); if (sc) await block(kidsE(sc)); }
        else if (n === 'w:customXml') await block(kidsE(c));
      }
    }
    const body = desc(dom, 'w:body')[0]; if (!body) throw new Error('File Word trống.');
    await block(kidsE(body));
    if (opt.debug) opt.debug(LINES);
    return Object.assign(splitQ(LINES, opt), { imgs: IMGS, st: ST, warnDoc: [...new Set(WARN)] });
  }

  /* ---------------- 6. TÁCH CÂU HỎI ---------------- */
  const romanN = { I: 1, II: 2, III: 3, IV: 4, '1': 1, '2': 2, '3': 3, '4': 4 };
  const PART_BY_N = { 1: 'TN', 2: 'DS', 3: 'TLN', 4: 'TL' };
  function partOf(line) {
    const s = stripM(line).replace(/\$[^$]*\$/g, '').trim(), k = s.toLowerCase();
    if (s.length > 260) return null;
    let m = s.match(/^PH[ẦẨAÂ]N\s*(IV|I{1,3}|[1-4])\b/i);
    const kw = /nhiều (phương án|lựa chọn)|trắc nghiệm khách quan|nhiều phương án/.test(k) ? 'TN' : /đúng[\s\-–/]*sai/.test(k) ? 'DS' : /trả lời ngắn|điền đáp án|điền kết quả/.test(k) ? 'TLN' : /tự luận/.test(k) ? 'TL' : /trắc nghiệm/.test(k) ? 'TN' : null;
    if (m) return kw || PART_BY_N[romanN[m[1].toUpperCase()]] || null;
    m = s.match(/^(?:[A-D]|IV|I{1,3}|V)\s*[.:\-–]\s*(?:PH[ẦA]N\s*)?(TRẮC NGHIỆM|TỰ LUẬN)/i);
    if (m) return kw || (/^t[ựu]/i.test(m[1]) ? 'TL' : 'TN');
    if (/^(PH[ẦA]N\s*)?(TRẮC NGHIỆM|TỰ LUẬN)\b/.test(s) && s.length < 120) return kw;
    return null;
  }
  const SOL_HEAD = /^(ĐÁP ÁN|HƯỚNG DẪN GIẢI|HƯỚNG DẪN CHẤM|LỜI GIẢI|BẢNG ĐÁP ÁN|HƯỚNG DẪN|GIẢI CHI TIẾT)\b/;
  const Q_RE = /^\s*[\u0001\u0002]*\s*(Câu|CÂU|Bài|BÀI|Question|Ví dụ|VÍ DỤ)\s*[\u0001\u0002]*\s*(\d{1,3})\s*[\u0001\u0002]*\s*(?:\([^)]{0,40}\))?\s*[\u0001\u0002]*\s*[.:)]?\s*[\u0001\u0002]*/;
  const LG_RE = /^\s*[\u0001\u0002]*\s*(Lời giải chi tiết|Lời giải|LỜI GIẢI|Hướng dẫn giải|HƯỚNG DẪN GIẢI|Hướng dẫn chấm|Hướng dẫn|HDG|Giải)\s*[\u0001\u0002]*\s*(?:[.:]|$)\s*/;
  const ANS_LINE = /^\s*[\u0001\u0002]*\s*(Chọn|CHỌN|Đáp án|ĐÁP ÁN|Đáp số|Trả lời|ĐS)\b/;
  const ANS_ONLY = /^\s*(?:(?:Chọn|CHỌN)\s*(?:đáp án|phương án)?\s*[:.]?\s*\$?\s*[A-D]\s*\$?\s*\.?\s*$|(?:Đáp án|ĐÁP ÁN|Đáp số|ĐÁP SỐ|Trả lời|ĐS|Kết quả)\s*(?:đúng)?\s*[:.]\s*\S)/;
  function keyFromCells(rows) {   // bảng đáp án → [{n, v}]
    const out = [], txt = c => stripM(c).replace(/\$/g, '').replace(/\\text\{([^{}]*)\}/g, '$1').trim();
    const R = rows.map(r => r.map(txt));
    for (let i = 0; i + 1 < R.length; i++) {        // hàng "Câu | 1 | 2 …" + hàng "Đáp án | A | B …"
      if (/^(câu|cau)/i.test(R[i][0] || '') && /^(đáp án|đa|chọn|kết quả)/i.test(R[i + 1][0] || '')) {
        for (let j = 1; j < R[i].length; j++) { const n = parseInt(R[i][j], 10), v = R[i + 1][j]; if (n && v) out.push({ n, v }); }
        i++;
      }
    }
    for (let i = 0; i + 1 < R.length; i++) {        // hàng số câu 1 2 3 … rồi hàng đáp án A D B …
      const a = R[i].filter(Boolean), b = R[i + 1];
      if (a.length >= 3 && a.every(x => /^\d{1,3}$/.test(x)) && b.filter(Boolean).length && b.filter(Boolean).every(x => /^([A-D]|[ĐS]{4}|[-\d,./]{1,6})$/.test(x))) {
        R[i].forEach((x, j) => { const n = parseInt(x, 10), v = b[j]; if (n && v) out.push({ n, v }); }); i++;
      }
    }
    if (out.length) return out;
    R.flat().forEach(c => { const re = /(?:Câu\s*)?(\d{1,3})\s*[.:\-–)]?\s*([A-D]|[ĐS]{4}(?![A-Za-zÀ-ỹ]))(?![A-Za-zÀ-ỹ])/g; let m; while ((m = re.exec(c))) out.push({ n: +m[1], v: m[2] }); });
    return out;
  }
  function tableLines(rows) {
    const flat = rows.flat();
    const isKey = rows.length >= 1 && (rows.some((r, i) => i + 1 < rows.length && r.filter(c => stripM(c).trim()).length >= 3 && r.filter(c => stripM(c).trim()).every(c => /^\s*\d{1,3}\s*$/.test(stripM(c))) && rows[i + 1].filter(c => stripM(c).trim()).every(c => /^\s*([A-D]|[ĐS]{4})\s*$/.test(stripM(c)))) || flat.filter(c => /^\s*\d{1,3}\s*[.:\-–)]?\s*[A-D]\s*$/.test(stripM(c))).length >= 3 || (rows.length >= 2 && /^câu/i.test(stripM(rows[0][0] || '').trim()) && /^(đáp án|đa)/i.test(stripM((rows[1] || [])[0] || '').trim())));
    if (isKey) return { key: keyFromCells(rows) };
    const opt = flat.filter(c => /^\s*[\u0001\u0002]*[A-D][\u0001\u0002]*\s*[.)]/.test(c)).length >= 2;
    const dsT = rows.filter(r => /^\s*[\u0001\u0002]*[a-d][\u0001\u0002]*\s*\)/.test(r.find(c => stripM(c).trim()) || '')).length >= 2;
    if (dsT) return { lines: rows.filter(r => !r.every(c => /^\s*(Đ|S|Đúng|Sai|ĐÚNG|SAI|Mệnh đề|Ý|Nội dung)?\s*$/i.test(stripM(c)))).map(r => r.filter(c => stripM(c).trim() && !/^\s*[\u0001\u0002]*\s*(Đ|S|X|x|✓|✔)?\s*[\u0001\u0002]*\s*$/.test(c) || /^\s*[\u0001\u0002]*[a-d]/.test(c)).join(' ')) };
    const longC = flat.some(c => stripM(c).length > 90 || /\n/.test(c) || /\u0003/.test(c) || Q_RE.test(c));
    if (opt || longC || rows.length === 1 && rows[0].length === 1) return { lines: rows.map(r => r.filter(c => stripM(c).trim()).join('\t')).join('\n').split('\n') };
    // bảng số liệu → mảng LaTeX có kẻ khung (app xuất ra bảng Word thật)
    const nc = Math.max(...rows.map(r => r.length));
    const cell = c => { c = stripM(c).trim(); if (!c) return ''; return c.split(/(\$[^$]*\$)/).filter(Boolean).map(x => /^\$/.test(x) ? x.slice(1, -1) : x.trim() ? TXT(x) : '').join(''); };
    return { lines: ['$$\\begin{array}{|' + 'c|'.repeat(nc) + '}\\hline ' + rows.map(r => Array.from({ length: nc }, (_, j) => cell(r[j] || '')).join(' & ') + ' \\\\ \\hline').join(' ') + '\\end{array}$$'] };
  }
  function protect(s) { const st = []; return { p: s.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, m => { st.push(m); return PH + (st.length - 1) + PH; }), st }; }
  const unprot = (s, st) => s.replace(new RegExp(PH + '(\\d+)' + PH, 'g'), (m, i) => st[+i]);
  function findSeq(P, labels, tail) {
    const res = [];
    for (let i = 0; i < labels.length; i++) {
      const re = new RegExp('(^|[\\n\\t]| {2,}|[\\u0001\\u0002])([\\u0001\\u0002]*)(' + labels[i] + ')([\\u0001\\u0002]*)\\s*' + tail, 'g');
      re.lastIndex = i ? res[i - 1].end : 0;
      const m = re.exec(P); if (!m) return null;
      res.push({ start: m.index + m[1].length, end: re.lastIndex, mark: /\u0001/.test(m[1] + m[2] + m[4]) });
    }
    return res;
  }
  function splitOpts(P, labels, tail) {
    // chọn bộ nhãn A–D (a–d) cuối cùng thoả thứ tự – tránh nhầm "A." trong đề bài
    let best = null, from = 0;
    for (let g = 0; g < 8; g++) {
      const sub = P.slice(from), s = findSeq(sub, labels, tail); if (!s) break;
      s.forEach(x => { x.start += from; x.end += from; }); best = s; from = s[0].end;
    }
    if (!best) return null;
    const ops = best.map((x, i) => { const raw = P.slice(x.end, i + 1 < best.length ? best[i + 1].start : P.length); return { raw, mark: x.mark || /\u0001/.test(raw) }; });
    return { stem: P.slice(0, best[0].start), ops };
  }
  const cleanOp = s => stripM(s).replace(/^[\s\t]+|[\s\t;]+$/g, '').replace(/\t+/g, ' ').replace(/\n+/g, '\n');
  const plainAns = s => stripM(s).replace(/\$/g, '').replace(/\\text\{([^{}]*)\}/g, '$1').replace(/\\(?:left|right)/g, '').replace(/[{}]/g, '').replace(/\\dfrac(\d)(\d)/g, '$1/$2').trim();
  function splitQ(LINES, opt) {
    const Q = [], keys = [];
    let part = null, mode = 'de', cur = null, any = false, docDS = false, toc = false;
    let kind = 'C';
    const find = (pt, no) => Q.find(q => q.part === pt && q.no === no && q.kind === kind) || (pt ? null : Q.find(q => q.no === no && q.kind === kind));
    const lines = [];
    LINES.forEach(L => { if (L.tbl) { const r = tableLines(L.tbl); if (r.key) { keys.push(...r.key); lines.push({ key: true }); } else r.lines.forEach(t => lines.push({ t })); } else String(L.t).split('\n').forEach(t => lines.push({ t })); });
    let lop = '', title = '';
    for (const L of lines.slice(0, 40)) { const s = stripM(L.t || ''); if (!lop) { const m = s.match(/(?:lớp|LỚP|Toán|TOÁN|khối|KHỐI)\s*(1[0-2]|[6-9])\b/); if (m) lop = m[1]; } if (!title && /ĐỀ|KIỂM TRA|ÔN TẬP|THI/.test(s) && s === s.toUpperCase() && s.length > 6 && s.length < 160 && !/^PH[ẦA]N/.test(s)) title = s.replace(/\$[^$]*\$/g, '').trim(); }
    // bản 312: tiêu đề bài học "Bài 1. Tính đơn điệu…" (phiếu học, sách, đề cương) không phải câu hỏi – nhận ra nhờ dòng sau là "A. Kiến thức…", "Dạng 1.", "I. …"
    lines.forEach((L, i) => { if (L.key || L.t == null) return; const s = stripM(L.t).trim(), m = s.match(/^(Bài|BÀI)\s*\d{1,3}\s*[.:]\s*(.+)$/); if (!m || /[$?]|điểm|\.$|:$/.test(m[2]) || m[2].length > 90) return;
      for (let k = i + 1; k < Math.min(lines.length, i + 4); k++) { const n2 = lines[k].t == null ? '' : stripM(lines[k].t).trim(); if (!n2) continue; if (/^(A\.\s*(Kiến thức|Lý thuyết|Tóm tắt|Trọng tâm|Kiến thức cần nhớ)|I\.\s+\S|Dạng\s*\d+\s*[.:]|KIẾN THỨC|LÝ THUYẾT|TÓM TẮT)/i.test(n2)) L.head = true; break; } });
    for (const L of lines) {
      if (L.key) { cur = null; continue; }
      const raw = L.t, s = stripM(raw).trim();
      if (!s && !/\u0003/.test(raw)) { if (cur) (cur.inSol ? cur.sol : cur.lines).push(''); continue; }
      if (/^M[ỤU]C L[ỤU]C$/i.test(s)) { toc = true; continue; }                       // bản 312: bỏ qua mục lục (dòng kết thúc bằng tab + số trang)
      if (toc) { if (/\t\s*\d{0,4}\s*$/.test(raw)) continue; toc = false; }
      if (/đúng[\s\-–/]*sai/i.test(s) && s.length < 200) docDS = true;
      if (L.head || /^(Dạng|DẠNG)\s*\d+\s*[.:]/.test(s) || /^(Bài tập tự luyện|BÀI TẬP TỰ LUYỆN|Bài tập vận dụng|Bài tập rèn luyện|Ví dụ minh hoạ|VÍ DỤ MINH HOẠ)\s*:?$/.test(s)) { cur = null; continue; }   // bản 312: tiêu đề mục, không phải câu
      const pt = partOf(raw);
      if (pt !== null || /^PH[ẦẨA]N\s*(IV|I{1,3}|[1-4])\b/i.test(s)) { part = pt || part; cur = null; continue; }
      if (SOL_HEAD.test(s) && s === s.toUpperCase() && s.length < 90 && any) { mode = /^BẢNG ĐÁP ÁN/.test(s) ? 'key' : 'sol'; cur = null; continue; }
      if (/^[-–—_\s.]*HẾT[-–—_\s.!]*$/i.test(s)) { cur = null; continue; }
      if (any && mode !== 'sol' && /^\s*Mã đề\s*(thi)?\s*[:.]?\s*\d{2,4}\b/i.test(s) && s.length < 60) { mode = 'skip'; cur = null; continue; }   // bản 312: đề nhiều mã → chỉ lấy mã đầu
      if (mode === 'skip') { if (SOL_HEAD.test(s) && s === s.toUpperCase() && s.length < 120) { mode = /^BẢNG ĐÁP ÁN/.test(s) ? 'key' : 'sol'; cur = null; } continue; }
      const lead = (raw.match(/^(?:\s*\u0003[^\u0003]*\u0003)+/) || [''])[0], qm = raw.slice(lead.length).match(Q_RE);
      if (qm && stripM(qm[0]).trim()) {
        kind = /^b/i.test(qm[1]) ? 'B' : /^v/i.test(qm[1]) ? 'V' : 'C'; const no = +qm[2], rest = raw.slice(lead.length + qm[0].length) + (lead ? '\n' + lead.trim() : '');
        let target = find(part, no);
        if (mode === 'de' && target) {   // "Câu n" lặp lại: chỉ coi là bắt đầu phần lời giải khi quay lại câu đầu tiên của phần
          const first = Q.filter(x => x.part === part && x.kind === kind)[0];
          if (first && first.no === no && Q.length > 1) mode = 'sol';
          else { if (cur) (cur.inSol ? cur.sol : cur.lines).push(raw); continue; }
        }
        if (mode === 'de') { cur = { part: part || (kind === 'B' && Q.some(x => x.kind === 'C') ? 'TL' : null), kind, no, lines: [rest], sol: [], inSol: false, block: [] }; Q.push(cur); any = true; }
        else if (target) { cur = target; cur.inSol = true; cur.solMode = true; cur.block.push(rest); }
        else { cur = null; }
        if (mode === 'key') mode = 'sol';
        continue;
      }
      if (mode === 'key' || (!cur && mode === 'sol')) { const re = /(\d{1,3})\s*[.:\-–)]?\s*([A-D])(?![A-Za-zÀ-ỹ])/g; let m; while ((m = re.exec(s))) keys.push({ n: +m[1], v: m[2] }); continue; }
      if (!cur) continue;
      if (cur.solMode) { cur.block.push(raw); continue; }
      const lg = raw.match(LG_RE);
      if (lg && (stripM(lg[0]).trim().length > 4 || /^\s*[\u0001\u0002]*\s*(Giải|HDG)\s*[\u0001\u0002]*\s*[.:]?\s*$/.test(raw))) { cur.inSol = true; const r = raw.slice(lg[0].length); if (stripM(r).trim()) cur.sol.push(r); continue; }
      if (!cur.inSol && ANS_ONLY.test(stripM(raw))) { cur.inSol = true; cur.sol.push(raw); continue; }   // bản 312: "Đáp số: 55", "Chọn B." ngay sau đề
      if (!cur.inSol && ANS_LINE.test(raw) && cur.lines.length > 1 && !/^\s*(Chọn|CHỌN)\s+(khẳng định|mệnh đề|phương án|câu|đáp án)\s+(đúng|sai)/.test(stripM(raw))) { cur.inSol = true; cur.sol.push(raw); continue; }
      (cur.inSol ? cur.sol : cur.lines).push(raw);
    }
    // dựng câu
    const out = [], n = { TN: 0, DS: 0, TLN: 0, TL: 0 };
    Q.forEach((q, qi) => {
      const warn = [];
      // khối lời giải tách rời (phần ĐÁP ÁN cuối file): bỏ phần chép lại đề nếu có nhãn "Lời giải"
      let solRaw = q.sol.join('\n'), blockOps = null;
      if (q.block.length) {
        const B = q.block.join('\n'), lg = B.split('\n').findIndex(x => LG_RE.test(x) && stripM(x.match(LG_RE)[0]).trim().length > 4);
        if (lg >= 0) { const bl = B.split('\n'); const pre = bl.slice(0, lg).join('\n'); const after = [bl[lg].replace(LG_RE, '')].concat(bl.slice(lg + 1)).join('\n'); solRaw = [solRaw, after].filter(x => stripM(x).trim()).join('\n'); const pp = protect(pre); blockOps = splitOpts(pp.p, ['A', 'B', 'C', 'D'], '[.)]'); }
        else solRaw = [solRaw, B].filter(x => stripM(x).trim()).join('\n');
      }
      let md = '';
      if (q.lines.length) q.lines[0] = q.lines[0].replace(/^\s*[\u0001\u0002]*\s*[\[(]\s*(?:Mức độ|MĐ|Mức)\s*(\d)\s*[\])]\s*[\u0001\u0002]*\s*/i, (m, k) => { md = ['', 'NB', 'TH', 'VD', 'VDC'][+k] || ''; return ''; })
        .replace(/^\s*[\[(]\s*(NB|TH|VDC|VD)\s*[\])]\s*/, (m, k) => { md = k; return ''; }).replace(/^\s*\(\s*\d+([,.]\d+)?\s*(điểm|đ)\s*\)\s*/i, '');
      let stemRaw = q.lines.join('\n').replace(/^\n+|\n+$/g, '');
      if (/\u0004/.test(stemRaw)) { warn.push('Câu này có hình vẽ bằng công cụ vẽ (shape) của Word – app chưa lấy được hình, thầy cô chụp hình đó dán lại dạng ảnh.'); stemRaw = stemRaw.replace(/\u0004/g, ''); }
      const pr = protect(stemRaw);
      let loai = null, nd = '', op = [], da = '', marks = [];
      const tn = splitOpts(pr.p, ['A', 'B', 'C', 'D'], '[.)]');
      const ds = tn ? null : splitOpts(pr.p, ['a', 'b', 'c', 'd'], '\\)');
      if (tn && q.part !== 'TL') { loai = 'TN'; nd = unprot(tn.stem, pr.st); op = tn.ops.map(o => unprot(o.raw, pr.st)); marks = tn.ops.map(o => o.mark); }
      else if (ds && (q.part === 'DS' || (!q.part && (docDS || /\b[a-d]\)\s*(Đúng|Sai|Đ|S)\b/.test(stripM(solRaw)))))) { loai = 'DS'; nd = unprot(ds.stem, pr.st); op = ds.ops.map(o => unprot(o.raw, pr.st)); marks = ds.ops.map(o => o.mark); }
      else { loai = q.part === 'TN' || q.part === 'DS' ? (q.part === 'TN' ? 'TL' : 'TL') : q.part || null; nd = stemRaw;
        if (!loai) loai = /(Đáp án|Đáp số|Trả lời|ĐS)\s*[:.]\s*\S{1,12}\s*$/m.test(stripM(solRaw)) ? 'TLN' : 'TL';
        if (q.part === 'TN') warn.push('Không tách được 4 phương án A, B, C, D – app để câu này ở dạng tự luận.');
        if (q.part === 'DS') warn.push('Không tách được 4 ý a), b), c), d) – app để câu này ở dạng tự luận.'); }
      const solP = stripM(solRaw);
      // đáp án
      if (loai === 'TN') {
        const mk = marks.map((x, i) => x ? i : -1).filter(i => i >= 0);
        if (mk.length === 1) da = 'ABCD'[mk[0]];
        if (!da && blockOps) { const bm = blockOps.ops.map((o, i) => o.mark ? i : -1).filter(i => i >= 0); if (bm.length === 1) da = 'ABCD'[bm[0]]; }
        if (!da) { const re = /(?:Chọn|CHỌN|chọn)\s*(?:đáp án|phương án|câu)?\s*[:.]?\s*\$?\s*(?:\\text\{)?\s*([A-D])\b|Đáp án\s*(?:đúng)?\s*(?:là)?\s*[:.]?\s*\$?\s*([A-D])\b/g; let m, last = null; while ((m = re.exec(solP))) last = m[1] || m[2]; if (last) da = last; }
      } else if (loai === 'DS') {
        const r = ['', '', '', ''];
        const re = /\b([a-d])\)\s*(?:[-–:]\s*)?(?:là\s*)?(Đúng|ĐÚNG|đúng|Sai|SAI|sai|Đ|S|đ|s)(?![A-Za-zÀ-ỹ])/g; let m; while ((m = re.exec(solP))) r['abcd'.indexOf(m[1])] = /^[ĐđĐ]/.test(m[2]) ? 'Đ' : 'S';
        if (r.join('').length === 4) da = r.join('');
        if (!da) { const m2 = solP.match(/Đáp án\s*[:.]?\s*([ĐS])[\s\-–,;]*([ĐS])[\s\-–,;]*([ĐS])[\s\-–,;]*([ĐS])(?![A-Za-zÀ-ỹ])/); if (m2) da = m2.slice(1, 5).join(''); }
      } else if (loai === 'TLN') {
        const m = solP.match(/(?:Đáp án|Đáp số|Trả lời|ĐS|Kết quả)\s*[:.]\s*([^\n]{1,40})\s*$/m); if (m) da = plainAns(m[1]).replace(/[.;]$/, '');
      }
      if (!da) { const ln = loai === 'TN' ? 'TN' : loai === 'DS' ? 'DS' : loai === 'TLN' ? 'TLN' : null; }
      // lời giải: bỏ dòng "Chọn B" / "Đáp án: B" (trộn phương án sẽ đổi chữ cái – app tự ghi lại đáp án đúng)
      let lg = solRaw.replace(/\u0004/g, '').split('\n').map(x => stripM(x)).filter(x => !/^\s*(FB|Facebook)\b|^\s*(GV|Gv|Giáo viên)\s*(làm|soạn|giải|phản biện|PB|SB)\b|^\s*(GVSB|GVPB|Người giải|Người phản biện|Tác giả|Phản biện)\s*[:.]|^\s*(Câu\s*\d+\s*)?(Giải chi tiết|Lời giải chi tiết|Đáp án)\s*\(?\s*(giải thích)?\s*\)?\s*$/i.test(x) && !((loai === 'TLN') && /^\s*(Đáp án|Đáp số|Trả lời|ĐS|Kết quả)\s*[:.]\s*[^\s]{1,12}\s*\.?\s*$/.test(x))).filter(x => !(loai === 'TN' && /^\s*(Chọn|CHỌN|Đáp án|ĐÁP ÁN)\s*(đáp án|phương án)?\s*[:.]?\s*\$?\s*[A-D]\s*\$?\s*[.]?\s*$/.test(x))).map(x => loai === 'TN' ? x.replace(/[\s.,;:→⇒]*(?:\b[Vv]ậy\s+)?(?:Chọn|chọn|CHỌN|Đáp án|đáp án|ĐÁP ÁN)\s*(?:đúng)?\s*(?:là)?\s*(?:đáp án|phương án)?\s*[:.]?\s*\$?\s*[A-D]\s*\$?\s*\.?\s*$/, m => /^[\s]*$/.test(m) ? m : '.').replace(/^\.$/, '').replace(/([^.])\.\.$/, '$1.') : x).join('\n').replace(/^\n+|\n+$/g, '').replace(/\n{3,}/g, '\n\n');
      lg = lg.replace(/^\s*Đề bài\s*[:.][\s\S]*?\n\s*(?:d\)|D\.)[^\n]*(?:\n|$)/, '').replace(/^\n+/, '');   // bản 312: lời giải chép lại đề (mẫu đáp án chi tiết) – app đã in đề ngay trên lời giải
      out.push({ part: q.part, no: q.no, loai, md: md || (q.part === 'TLN' ? 'VD' : 'TH'), nd: stripM(nd).replace(/^[\s\t]+|[\s\t]+$/g, '').replace(/\t+/g, ' '), op: op.map(cleanOp), da, lg, warn });
    });
    // bảng đáp án: gán theo thứ tự câu trong từng loại
    if (keys.length) {
      const by = { TN: [], DS: [], TLN: [] }; keys.forEach(k => { const v = String(k.v).trim(); const t = /^[A-D]$/.test(v) ? 'TN' : /^[ĐS]{4}$/.test(v) ? 'DS' : 'TLN'; by[t].push({ n: k.n, v }); });
      ['TN', 'DS', 'TLN'].forEach(t => { const qs = out.filter(q => q.loai === t); by[t].forEach(k => { const q = qs.find(x => x.no === k.n) || null; if (q && !q.da) q.da = k.v; }); });
    }
    out.forEach(q => { if (!q.da && (q.loai === 'TN' || q.loai === 'DS' || q.loai === 'TLN')) q.warn.push(q.loai === 'TN' ? 'Chưa nhận ra đáp án đúng – thầy cô chọn giúp.' : q.loai === 'DS' ? 'Chưa nhận ra Đúng/Sai của 4 ý – thầy cô chọn giúp.' : 'Chưa có đáp số – thầy cô điền giúp.'); if (!q.nd.trim()) q.warn.push('Đề bài trống.'); n[q.loai]++; });
    return { qs: out, lop, title, dem: n };
  }

  G.DOCUP = { parse: parseDocx, splitQ };

  G.DOCUP_CORE = { cfbStreams, mtef2tex, mathTypeTex, omml2tex, chTex, TXT_ESC, tidy };
})(typeof window !== 'undefined' ? window : globalThis);
