/* omml.js – Chuyển MathML (MathJax sinh từ LaTeX) sang công thức Word (OMML, "Word Equation").
   Công thức OMML sửa được trực tiếp trong Word và chuyển sang MathType bằng 1 lệnh:
   MathType → Convert Equations → Word 2007 and later equations → MathType equations (OLE objects).
   Viết riêng cho đầu ra của MathJax 3 (mrow, mi, mn, mo, mtext, mfrac, msup, msub, msubsup, msqrt, mroot,
   mover, munder, munderover, mtable, mstyle, mspace, menclose…). Không phụ thuộc thư viện ngoài. */
(function (G) {
  'use strict';
  const X = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const NARY = '∫∬∭∮∑∏∐⋃⋂⋁⋀';
  const ACC = { '→': '⃗', '⃗': '⃗', '⟶': '⃗', '^': '̂', 'ˆ': '̂', '̂': '̂', '~': '̃', '˜': '̃', '̃': '̃', '˙': '̇', '¨': '̈', 'ˇ': '̌', '←': '⃖', '´': '́', '`': '̀', '˘': '̆' };
  const BAR = '¯‾―_—‒−';
  const DS = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ', P: 'ℙ', H: 'ℍ' };
  const INVIS = /[⁡⁢⁣⁤​]/g;
  const kids = n => Array.from(n.childNodes).filter(c => c.nodeType === 1);
  const txt = n => (n.textContent || '').replace(INVIS, '');
  const nm = n => (n.localName || n.nodeName).replace(/^.*:/, '');

  function Conv(opt) {
    const sz = opt && opt.size ? opt.size : 0, bold = !!(opt && opt.bold), color = opt && opt.color;
    const wpr = st => (sz || bold || color || st === 'nor') ? `<w:rPr>${st === 'nor' ? '<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>' : '<w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/>'}${bold ? '<w:b/>' : ''}${color ? `<w:color w:val="${color}"/>` : ''}${sz ? `<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>` : ''}</w:rPr>` : '';
    // st: '' (mặc định Word: chữ nghiêng), 'p' (đứng), 'b' (đậm), 'nor' (chữ thường – text), 'ds' (tập số)
    function run(t, st) {
      t = String(t).replace(INVIS, ''); if (!t) return '';
      let mpr = '';
      if (st === 'p') mpr = '<m:rPr><m:sty m:val="p"/></m:rPr>';
      else if (st === 'b') mpr = '<m:rPr><m:sty m:val="b"/></m:rPr>';
      else if (st === 'bi') mpr = '<m:rPr><m:sty m:val="bi"/></m:rPr>';
      else if (st === 'nor') mpr = '<m:rPr><m:nor/></m:rPr>';
      else if (st === 'ds') mpr = '<m:rPr><m:scr m:val="double-struck"/><m:sty m:val="p"/></m:rPr>';
      else if (st === 'cal') mpr = '<m:rPr><m:scr m:val="script"/><m:sty m:val="p"/></m:rPr>';
      return `<m:r>${mpr}${wpr(st)}<m:t xml:space="preserve">${X(t)}</m:t></m:r>`;
    }
    const ctrl = () => `<m:ctrlPr>${wpr() || '<w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/></w:rPr>'}</m:ctrlPr>`;
    const arg = (inner, disp) => (disp ? '<m:argPr><m:scrLvl m:val="0"/></m:argPr>' : '') + (inner || '');

    function leaf(n) {
      const t = txt(n), tag = nm(n), mv = n.getAttribute && n.getAttribute('mathvariant');
      if (tag === 'mtext') return run(t.replace(/ /g, ' '), 'nor');
      if (mv === 'double-struck') return run([...t].map(c => DS[c] || c).join(''), 'p');
      if (mv === 'script' || mv === 'calligraphic') return run(t, 'cal');
      if (mv === 'bold') return run(t, tag === 'mi' && t.length === 1 ? 'bi' : 'b');
      if (mv === 'bold-italic') return run(t, 'bi');
      if (mv === 'normal') return run(t, 'p');
      if (tag === 'mi') return run(t, [...t].length > 1 ? 'p' : '');
      if (tag === 'mo') return run(t, /^[A-Za-z]{2,}$/.test(t) ? 'p' : '');
      return run(t, '');
    }
    const isOpMo = n => n && nm(n) === 'mo' && NARY.includes(txt(n).trim());
    const isTextOp = n => n && (nm(n) === 'mo' || nm(n) === 'mi') && /^[A-Za-z]{2,}$/.test(txt(n).trim());

    // Chuỗi con trong một hàng: gom phần sau dấu tích phân/tổng làm biểu thức dưới dấu (m:e)
    function seq(list, disp) {
      let out = '';
      for (let i = 0; i < list.length; i++) {
        const n = list[i], t = nm(n);
        const base = (t === 'msubsup' || t === 'munderover' || t === 'msub' || t === 'munder' || t === 'msup' || t === 'mover') ? kids(n)[0] : (t === 'mo' ? n : null);
        if (base && isOpMo(base)) {
          // tìm biểu thức dưới dấu: các phần tử tiếp theo đến dấu quan hệ hoặc hết hàng
          const body = []; let j = i + 1;
          for (; j < list.length; j++) { const s = list[j]; if (nm(s) === 'mo' && /^[=<>≤≥≠≈≡,;]$|^→$/.test(txt(s).trim())) break; body.push(s); }
          out += nary(n, body, disp); i = j - 1; continue;
        }
        out += node(n, disp);
      }
      return out;
    }
    function nary(n, body, disp) {
      const t = nm(n), k = kids(n), chr = txt(t === 'mo' ? n : k[0]).trim();
      let sub = '', sup = '', loc = /[∫∬∭∮]/.test(chr) ? 'subSup' : 'undOvr';
      if (t === 'msubsup' || t === 'munderover') { sub = node(k[1], false); sup = node(k[2], false); }
      else if (t === 'msub' || t === 'munder') sub = node(k[1], false);
      else if (t === 'msup' || t === 'mover') sup = node(k[1], false);
      return `<m:nary><m:naryPr><m:chr m:val="${X(chr)}"/><m:limLoc m:val="${loc}"/><m:grow m:val="on"/>${sub ? '' : '<m:subHide m:val="on"/>'}${sup ? '' : '<m:supHide m:val="on"/>'}${ctrl()}</m:naryPr><m:sub>${sub}</m:sub><m:sup>${sup}</m:sup><m:e>${seq(body, disp)}</m:e></m:nary>`;
    }
    function fenced(open, close, inner, disp) {
      return `<m:d><m:dPr><m:begChr m:val="${X(open)}"/><m:endChr m:val="${X(close)}"/><m:grow m:val="on"/>${ctrl()}</m:dPr><m:e>${inner}</m:e></m:d>`;
    }
    function table(n, disp, sys) {
      const rows = kids(n).filter(r => nm(r) === 'mtr' || nm(r) === 'mlabeledtr');
      const ncol = Math.max(1, ...rows.map(r => kids(r).filter(c => nm(c) === 'mtd').length));
      if (ncol === 1 || sys) {
        // hệ / ngoặc nhọn: dùng mảng phương trình (m:eqArr) – căn trái từng dòng như MathType
        return `<m:eqArr><m:eqArrPr><m:baseJc m:val="center"/>${ctrl()}</m:eqArrPr>${rows.map(r => `<m:e>${kids(r).filter(c => nm(c) === 'mtd').map(c => seq(kids(c), disp)).join(run('  ', 'nor'))}</m:e>`).join('')}</m:eqArr>`;
      }
      const al = (n.getAttribute('columnalign') || 'center').split(/\s+/);
      return `<m:m><m:mPr><m:baseJc m:val="center"/><m:plcHide m:val="on"/><m:mcs>${Array.from({ length: ncol }, (_, i) => `<m:mc><m:mcPr><m:count m:val="on"/><m:mcJc m:val="${al[i] || al[al.length - 1] || 'center'}"/></m:mcPr></m:mc>`).join('')}</m:mcs>${ctrl()}</m:mPr>${rows.map(r => `<m:mr>${kids(r).filter(c => nm(c) === 'mtd').map(c => `<m:e>${seq(kids(c), disp)}</m:e>`).join('')}</m:mr>`).join('')}</m:m>`;
    }
    function node(n, disp) {
      if (!n) return '';
      const t = nm(n), k = kids(n);
      switch (t) {
        case 'math': case 'semantics': case 'mpadded': case 'mrow': case 'TeXAtom': case 'mstyle': case 'mtd': {
          if (t === 'semantics') return node(k[0], disp);
          const d2 = t === 'mstyle' ? (n.getAttribute('displaystyle') === 'true' ? true : n.getAttribute('displaystyle') === 'false' ? false : disp) : disp;
          // \left … \right  → ngoặc co giãn
          if (t === 'mrow' && k.length >= 2 && nm(k[0]) === 'mo' && nm(k[k.length - 1]) === 'mo' && (k[0].getAttribute('data-mjx-texclass') === 'OPEN' || k[0].getAttribute('fence') === 'true') && (k[k.length - 1].getAttribute('data-mjx-texclass') === 'CLOSE' || k[k.length - 1].getAttribute('fence') === 'true')) {
            const inner = k.slice(1, -1), open = txt(k[0]).trim(), close = txt(k[k.length - 1]).trim();
            const sys = open === '{' && inner.length === 1 && nm(inner[0]) === 'mtable';
            return fenced(open, close, sys ? table(inner[0], d2, true) : seq(inner, d2), d2);
          }
          return seq(k, d2);
        }
        case 'mi': case 'mn': case 'mo': case 'mtext': case 'ms': return leaf(n);
        case 'mspace': { const w = parseFloat(n.getAttribute('width') || '0'); return w >= 0.9 ? run('  ', 'nor') : w >= 0.2 ? run(' ', 'nor') : w > 0 ? run(' ', 'nor') : ''; }
        case 'mphantom': return '';
        case 'mfrac': {
          const noBar = (n.getAttribute('linethickness') || '') === '0' || (n.getAttribute('linethickness') || '') === '0px';
          return `<m:f><m:fPr>${noBar ? '<m:type m:val="noBar"/>' : ''}${ctrl()}</m:fPr><m:num>${arg(node(k[0], disp), disp)}</m:num><m:den>${arg(node(k[1], disp), disp)}</m:den></m:f>`;
        }
        case 'msqrt': return `<m:rad><m:radPr><m:degHide m:val="on"/>${ctrl()}</m:radPr><m:deg/><m:e>${seq(k, disp)}</m:e></m:rad>`;
        case 'mroot': return `<m:rad><m:radPr>${ctrl()}</m:radPr><m:deg>${node(k[1], false)}</m:deg><m:e>${node(k[0], disp)}</m:e></m:rad>`;
        case 'msup': if (isOpMo(k[0])) return nary(n, [], disp); return `<m:sSup><m:sSupPr>${ctrl()}</m:sSupPr><m:e>${node(k[0], disp)}</m:e><m:sup>${node(k[1], false)}</m:sup></m:sSup>`;
        case 'msub': if (isOpMo(k[0])) return nary(n, [], disp); return `<m:sSub><m:sSubPr>${ctrl()}</m:sSubPr><m:e>${node(k[0], disp)}</m:e><m:sub>${node(k[1], false)}</m:sub></m:sSub>`;
        case 'msubsup': if (isOpMo(k[0])) return nary(n, [], disp); return `<m:sSubSup><m:sSubSupPr>${ctrl()}</m:sSubSupPr><m:e>${node(k[0], disp)}</m:e><m:sub>${node(k[1], false)}</m:sub><m:sup>${node(k[2], false)}</m:sup></m:sSubSup>`;
        case 'munder': {
          if (isOpMo(k[0])) return nary(n, [], disp);
          if (isTextOp(k[0])) return `<m:limLow><m:limLowPr>${ctrl()}</m:limLowPr><m:e>${run(txt(k[0]).trim(), 'p')}</m:e><m:lim>${node(k[1], false)}</m:lim></m:limLow>`;
          const u = txt(k[1]).trim();
          if (k[1] && nm(k[1]) === 'mo' && BAR.includes(u)) return `<m:bar><m:barPr><m:pos m:val="bot"/>${ctrl()}</m:barPr><m:e>${node(k[0], disp)}</m:e></m:bar>`;
          if (k[1] && nm(k[1]) === 'mo' && /^[⏟︸⎵]$/.test(u)) return `<m:groupChr><m:groupChrPr><m:chr m:val="${X(u)}"/>${ctrl()}</m:groupChrPr><m:e>${node(k[0], disp)}</m:e></m:groupChr>`;
          return `<m:limLow><m:limLowPr>${ctrl()}</m:limLowPr><m:e>${node(k[0], disp)}</m:e><m:lim>${node(k[1], false)}</m:lim></m:limLow>`;
        }
        case 'mover': {
          if (isOpMo(k[0])) return nary(n, [], disp);
          const o = txt(k[1]).trim(), base = node(k[0], disp), one = [...txt(k[0]).trim()].length <= 1;
          if (k[1] && nm(k[1]) === 'mo') {
            if (BAR.includes(o)) return `<m:bar><m:barPr><m:pos m:val="top"/>${ctrl()}</m:barPr><m:e>${base}</m:e></m:bar>`;
            if (o === '↔' && !one) return `<m:groupChr><m:groupChrPr><m:chr m:val="↔"/><m:pos m:val="top"/><m:vertJc m:val="bot"/>${ctrl()}</m:groupChrPr><m:e>${base}</m:e></m:groupChr>`;
            if (ACC[o]) return `<m:acc><m:accPr><m:chr m:val="${X(ACC[o])}"/>${ctrl()}</m:accPr><m:e>${base}</m:e></m:acc>`;
            if (/^[⏞︷⎴]$/.test(o)) return `<m:groupChr><m:groupChrPr><m:chr m:val="${X(o)}"/><m:pos m:val="top"/><m:vertJc m:val="bot"/>${ctrl()}</m:groupChrPr><m:e>${base}</m:e></m:groupChr>`;
          }
          return `<m:limUpp><m:limUppPr>${ctrl()}</m:limUppPr><m:e>${base}</m:e><m:lim>${node(k[1], false)}</m:lim></m:limUpp>`;
        }
        case 'munderover': {
          if (isOpMo(k[0])) return nary(n, [], disp);
          return `<m:limUpp><m:limUppPr>${ctrl()}</m:limUppPr><m:e><m:limLow><m:limLowPr>${ctrl()}</m:limLowPr><m:e>${node(k[0], disp)}</m:e><m:lim>${node(k[1], false)}</m:lim></m:limLow></m:e><m:lim>${node(k[2], false)}</m:lim></m:limUpp>`;
        }
        case 'mtable': return table(n, disp, false);
        case 'mtr': case 'mlabeledtr': return kids(n).map(c => node(c, disp)).join('');
        case 'menclose': {
          const nt = n.getAttribute('notation') || '';
          if (/box|roundedbox/.test(nt)) return `<m:borderBox><m:borderBoxPr>${ctrl()}</m:borderBoxPr><m:e>${seq(k, disp)}</m:e></m:borderBox>`;
          if (/strike/.test(nt)) return `<m:borderBox><m:borderBoxPr><m:hideTop m:val="on"/><m:hideBot m:val="on"/><m:hideLeft m:val="on"/><m:hideRight m:val="on"/>${/horizontal/.test(nt) ? '<m:strikeH m:val="on"/>' : ''}${/up/.test(nt) ? '<m:strikeBLTR m:val="on"/>' : ''}${/down/.test(nt) ? '<m:strikeTLBR m:val="on"/>' : ''}${ctrl()}</m:borderBoxPr><m:e>${seq(k, disp)}</m:e></m:borderBox>`;
          return seq(k, disp);
        }
        case 'mmultiscripts': return seq(k.filter(c => nm(c) !== 'mprescripts' && nm(c) !== 'none'), disp);
        case 'merror': return run(txt(n), 'nor');
        default: return k.length ? seq(k, disp) : (txt(n) ? run(txt(n), '') : '');
      }
    }
    return { node, run };
  }
  /* mml: chuỗi MathML; opt: {size: nửa-point, bold, color, display} → chuỗi <m:oMath> (hoặc <m:oMathPara> khi display) */
  function MML2OMML(mml, opt) {
    opt = opt || {};
    const P = new (G.DOMParser)();
    const doc = P.parseFromString(mml, 'application/xml');
    const root = doc.documentElement;
    if (!root || nm(root) === 'parsererror' || doc.getElementsByTagName('parsererror').length) throw new Error('MathML không hợp lệ');
    const c = Conv(opt), body = c.node(root, !!opt.display || !!opt.ds || root.getAttribute('display') === 'block');
    // gộp các run liền nhau cùng định dạng (vd S, A, B, C → "SABC") cho gọn, giống công thức gõ tay
    let b2 = body, prev;
    const RE = /<m:r>((?:<m:rPr>(?:(?!<\/m:rPr>)[\s\S])*<\/m:rPr>)?(?:<w:rPr>(?:(?!<\/w:rPr>)[\s\S])*<\/w:rPr>)?)<m:t xml:space="preserve">([^<]*)<\/m:t><\/m:r><m:r>\1<m:t xml:space="preserve">/g;
    do { prev = b2; b2 = b2.replace(RE, '<m:r>$1<m:t xml:space="preserve">$2'); } while (b2 !== prev);
    const om = `<m:oMath>${b2}</m:oMath>`;
    return opt.display ? `<m:oMathPara><m:oMathParaPr><m:jc m:val="center"/></m:oMathParaPr>${om}</m:oMathPara>` : om;
  }
  G.MML2OMML = MML2OMML;
  if (typeof module !== 'undefined') module.exports = MML2OMML;
})(typeof window !== 'undefined' ? window : globalThis);
