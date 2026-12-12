/* =====================================================================
   CÔNG CỤ TOÁN BẢN 174 – app Công cụ giảng dạy (Toán Thầy Phùng)
   • Máy tính "Toán Thầy Phùng" kiểu fx-580 (tính toán, phương trình bậc 2–4, hệ 2–3 ẩn, bảng giá trị, ∫, d/dx, SOLVE)
   • Đồ thị Oxy: tự chọn khung, giao trục, cực trị, giao điểm, tô vùng (màu / kẻ sọc) bằng cách bấm, kéo dời trục, phóng to
   • Không gian Oxyz: điểm, đường thẳng, mặt phẳng, mặt cầu – xoay, phóng to, giao điểm, phương trình, thiết diện
   Mọi cửa sổ: kéo tiêu đề để di chuyển, "✋ Kéo vào trang" (giữ – kéo – thả lên trang), 📌 Đặt lên trang, 📋 Sao chép ảnh.
   Chạy hoàn toàn offline.
   ===================================================================== */
(function (W) {
  'use strict';
  const D = document, NAVY = '#0b1f3a', VANG = '#d4af37';
  const MAU = ['#d62828', '#1565c0', '#2e7d32', '#8e24aa', '#ef6c00', '#00838f', '#6d4c41'];

  /* ================= 1. BỘ PHÂN TÍCH BIỂU THỨC (an toàn, không dùng eval) ================= */
  const HAM = { tp: 1, dh: 1, sin: 1, cos: 1, tan: 1, cot: 1, asin: 1, acos: 1, atan: 1, sqrt: 1, cbrt: 1, abs: 1, ln: 1, log: 1, exp: 1, floor: 1 };
  const TEN = ['tp', 'dh', 'arcsin', 'arccos', 'arctan', 'asin', 'acos', 'atan', 'sqrt', 'cbrt', 'cotg', 'sin', 'cos', 'tan', 'cot', 'tg', 'abs', 'ln', 'log', 'exp', 'floor', 'Ans', 'pi', 'x', 'y', 'z', 't', 'e'];
  const DOI = { arcsin: 'asin', arccos: 'acos', arctan: 'atan', tg: 'tan', cotg: 'cot' };
  function tach(s0) {
    const s = String(s0).replace(/[×·]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/√/g, ' sqrt ').replace(/∛/g, ' cbrt ').replace(/,(?=\d)/g, '.').replace(/;/g, ',');
    const T = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) { const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) throw Error('Số sai'); T.push({ k: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if (/[a-zA-Z]/.test(c)) {
        const m = /^[a-zA-Z]+/.exec(s.slice(i))[0]; i += m.length; let j = 0;
        while (j < m.length) { let f = null; for (const n of TEN) if (m.startsWith(n, j) && (!f || n.length > f.length)) f = n;
          if (!f) throw Error('Chưa hiểu "' + m.slice(j) + '"'); j += f.length; const n = DOI[f] || f; T.push(HAM[n] ? { k: 'f', v: n } : { k: 'id', v: n }); }
        continue;
      }
      if ('+-*/^()!,'.includes(c)) { T.push({ k: c }); i++; continue; }
      throw Error('Kí tự lạ: ' + c);
    }
    return T;
  }
  function dich(s) {
    const T = tach(s); let p = 0;
    const an = k => { if (T[p] && T[p].k === k) { p++; return true; } return false; };
    const batDau = t => t && (t.k === 'n' || t.k === 'id' || t.k === 'f' || t.k === '(');
    const tr = e => (e && e.deg ? Math.PI / 180 : 1);
    function bt() { let a = hang(); for (;;) { if (an('+')) { const l = a, r = hang(); a = e => l(e) + r(e); } else if (an('-')) { const l = a, r = hang(); a = e => l(e) - r(e); } else return a; } }
    function hang() { let a = mot(); for (;;) { if (an('*')) { const l = a, r = mot(); a = e => l(e) * r(e); } else if (an('/')) { const l = a, r = mot(); a = e => l(e) / r(e); } else if (batDau(T[p])) { const l = a, r = luy(); a = e => l(e) * r(e); } else return a; } }
    function mot() { if (an('-')) { const r = mot(); return e => -r(e); } if (an('+')) return mot(); return luy(); }
    function luy() { const a = hau(); if (an('^')) { const r = mot(); return e => { const b = a(e), m = r(e); if (b < 0 && Math.abs(m) < 1 && m !== 0) { const q = 1 / m; if (Math.abs(q - Math.round(q)) < 1e-9 && Math.round(q) % 2) return -Math.pow(-b, m); } return Math.pow(b, m); }; } return a; }
    function hau() { let a = goc(); while (an('!')) { const l = a; a = e => { const n = Math.round(l(e)); if (n < 0 || n > 170) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }; } return a; }
    function goc() {
      const t = T[p++]; if (!t) throw Error('Biểu thức chưa đủ');
      if (t.k === 'n') return () => t.v;
      if (t.k === '(') { const a = bt(); if (!an(')')) throw Error('Thiếu dấu )'); return a; }
      if (t.k === 'id') { const v = t.v; if (v === 'pi') return () => Math.PI; if (v === 'e') return () => Math.E; return e => { const r = e && e[v]; if (r == null) throw Error('Chưa có giá trị ' + v); return r; }; }
      if (t.k === 'f') {
        let g; if (an('(')) { g = [bt()]; while (an(',')) g.push(bt()); if (!an(')')) throw Error('Thiếu dấu )'); } else g = [luy()];
        const a = g[0], b = g[1];
        switch (t.v) {
          case 'sin': return e => Math.sin(a(e) * tr(e)); case 'cos': return e => Math.cos(a(e) * tr(e)); case 'tan': return e => Math.tan(a(e) * tr(e)); case 'cot': return e => 1 / Math.tan(a(e) * tr(e));
          case 'asin': return e => Math.asin(a(e)) / tr(e); case 'acos': return e => Math.acos(a(e)) / tr(e); case 'atan': return e => Math.atan(a(e)) / tr(e);
          case 'sqrt': return e => Math.sqrt(a(e)); case 'cbrt': return e => Math.cbrt(a(e)); case 'abs': return e => Math.abs(a(e)); case 'ln': return e => Math.log(a(e));
          case 'exp': return e => Math.exp(a(e)); case 'floor': return e => Math.floor(a(e));
          case 'log': return b ? e => Math.log(b(e)) / Math.log(a(e)) : e => Math.log10(a(e));
          case 'tp': { const c = g[2]; if (!b || !c) throw Error('∫( f ; a ; b ) – nhập đủ f, cận dưới, cận trên'); return e => tichPhan(x => a(Object.assign({}, e, { x })), b(e), c(e)); }
          case 'dh': { if (!b) throw Error('d/dx( f ; x₀ ) – nhập f và x₀'); return e => daoHam(x => a(Object.assign({}, e, { x })), b(e)); }
        }
      }
      throw Error('Sai cú pháp gần "' + (t.v || t.k) + '"');
    }
    const f = bt(); if (p < T.length) throw Error('Thừa kí tự gần "' + (T[p].v || T[p].k) + '"'); return f;
  }
  const tinh = (s, env) => dich(s)(env || {});

  /* ================= 2. HIỂN THỊ SỐ ĐẸP (phân số, căn, π) ================= */
  function phanSo(v, M, tol) {
    if (!isFinite(v)) return null; let h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = v;
    for (let i = 0; i < 40; i++) { const a = Math.floor(b); [h1, h0] = [a * h1 + h0, h1]; [k1, k0] = [a * k1 + k0, k1]; if (k1 > M) return null;
      if (Math.abs(v - h1 / k1) <= tol * Math.max(1, Math.abs(v))) return [h1, k1]; const r = b - a; if (Math.abs(r) < 1e-15) break; b = 1 / r; }
    return Math.abs(v - h1 / k1) <= tol * Math.max(1, Math.abs(v)) && k1 <= M ? [h1, k1] : null;
  }
  const SQF = []; for (let q = 2; q <= 300; q++) { let ok = true; for (let d = 2; d * d <= q; d++) if (q % (d * d) === 0) ok = false; if (ok) SQF.push(q); }
  const so = (v, n) => { if (!isFinite(v)) return isNaN(v) ? 'Lỗi toán' : (v > 0 ? '+∞' : '−∞'); if (Math.abs(v) < 1e-12) v = 0; let s = String(+v.toFixed(n == null ? 6 : n)); if (/e/.test(s)) s = v.toPrecision(8); return s.replace('.', ',').replace('-', '−'); };
  const pf = (a, b) => (a < 0 ? '−' : '') + Math.abs(a) + (b > 1 ? '/' + b : '');
  function dep(v, chat) {     // chat = true: số tính gần đúng (giao điểm, cực trị) → nhận dạng thận trọng
    if (!isFinite(v)) return so(v);
    const tol = chat ? 1e-7 : 1e-10;
    if (Math.abs(v - Math.round(v)) < (chat ? 1e-7 : 1e-10)) return String(Math.round(v)).replace('-', '−');
    let f = phanSo(v, chat ? 60 : 1000, tol); if (f) return pf(f[0], f[1]);
    const QS = chat ? SQF.filter(q => q <= 30) : SQF, MD = chat ? 12 : 200;
    for (const q of QS) { f = phanSo(v / Math.sqrt(q), MD, tol); if (f) return (f[0] < 0 ? '−' : '') + (Math.abs(f[0]) === 1 ? '' : Math.abs(f[0])) + '√' + q + (f[1] > 1 ? '/' + f[1] : ''); }
    const CM = chat ? 6 : 12, BM = chat ? 6 : 12;
    for (const q of SQF.filter(q => q <= (chat ? 30 : 50))) for (let c = 1; c <= CM; c++) for (let b = -BM; b <= BM; b++) { if (!b) continue;
      const a = v * c - b * Math.sqrt(q); if (Math.abs(a - Math.round(a)) < tol * c * 10 && Math.round(a) !== 0) {
        let A = Math.round(a), B = b, C = c; const g = gcd(gcd(Math.abs(A), Math.abs(B)), C); A /= g; B /= g; C /= g;
        const t = `${A < 0 ? '−' : ''}${Math.abs(A)} ${B < 0 ? '−' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}√${q}`; return C > 1 ? `(${t.replace(/^−/, '−')})/${C}` : t; } }
    f = phanSo(v / Math.PI, chat ? 12 : 200, tol); if (f) return (f[0] < 0 ? '−' : '') + (Math.abs(f[0]) === 1 ? '' : Math.abs(f[0])) + 'π' + (f[1] > 1 ? '/' + f[1] : '');
    return so(v);
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
  const deps = (v, chat) => { const d = dep(v, chat), s = so(v); return d === s || /^−?\d+$/.test(d) ? d : `${d} ≈ ${s}`; };

  /* ================= 3. CỬA SỔ NỔI CHUNG ================= */
  let CTX = null;
  function cuaSo(id, tieuDe, rong) {
    const cu = D.getElementById(id); if (cu) { cu.remove(); return null; }
    const w = D.createElement('div'); w.id = id; w.className = 'cc-cs174'; w.style.width = Math.min(rong, W.innerWidth - 16) + 'px';
    w.innerHTML = `<div class="cs-dau"><b>${tieuDe}</b><span class="cs-nut"><button data-cs="keo" class="cs-keo" title="Giữ nút này rồi kéo – thả lên trang để dán hình">✋ Kéo vào trang</button><button data-cs="dat" title="Đặt hình lên trang đang xem">📌 Đặt</button><button data-cs="chep" title="Sao chép ảnh (dán Ctrl+V vào trang hoặc Word, Zalo…)">📋</button><button data-cs="dong" title="Đóng">✕</button></span></div><div class="cs-than"></div>`;
    CTX.host().appendChild(w);
    const n = D.querySelectorAll('.cc-cs174').length; w.style.left = Math.max(8, Math.min(W.innerWidth - rong - 8, 90 + n * 30)) + 'px'; w.style.top = Math.max(70, 150 + n * 24) + 'px';
    const vua = () => { const h = w.offsetHeight; if (w.offsetTop + h > W.innerHeight - 8) w.style.top = Math.max(8, W.innerHeight - h - 8) + 'px'; };
    requestAnimationFrame(vua); if (W.ResizeObserver) new ResizeObserver(vua).observe(w);
    const dau = w.querySelector('.cs-dau'); let k0 = null;
    dau.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; k0 = [e.clientX - w.offsetLeft, e.clientY - w.offsetTop]; dau.setPointerCapture(e.pointerId); });
    dau.addEventListener('pointermove', e => { if (!k0) return; w.style.left = Math.max(-w.offsetWidth + 80, Math.min(W.innerWidth - 80, e.clientX - k0[0])) + 'px'; w.style.top = Math.max(0, Math.min(W.innerHeight - 40, e.clientY - k0[1])) + 'px'; });
    dau.addEventListener('pointerup', () => { k0 = null; });
    w.addEventListener('pointerdown', () => { D.querySelectorAll('.cc-cs174').forEach(x => x.style.zIndex = 60); w.style.zIndex = 61; });
    // bản 179: kéo 4 góc (và cạnh phải / dưới) để phóng to – thu nhỏ cửa sổ
    ['nw', 'ne', 'sw', 'se', 'e', 's'].forEach(g => { const h = D.createElement('i'); h.className = 'cs-goc ' + g; h.title = 'Kéo để phóng to / thu nhỏ cửa sổ'; w.appendChild(h); let k = null;
      h.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); h.setPointerCapture(e.pointerId); k = { x: e.clientX, y: e.clientY, L: w.offsetLeft, T: w.offsetTop, Wd: w.offsetWidth, H: w.offsetHeight }; w.classList.add('dang-co'); });
      h.addEventListener('pointermove', e => { if (!k) return; const dx = e.clientX - k.x, dy = e.clientY - k.y, minW = 300, minH = 220;
        if (/e/.test(g)) w.style.width = Math.max(minW, Math.min(W.innerWidth - k.L - 4, k.Wd + dx)) + 'px';
        if (/w/.test(g)) { const nw = Math.max(minW, k.Wd - dx); w.style.width = nw + 'px'; w.style.left = (k.L + k.Wd - nw) + 'px'; }
        if (/s/.test(g)) w.style.height = Math.max(minH, Math.min(W.innerHeight - k.T - 4, k.H + dy)) + 'px';
        if (/n/.test(g)) { const nh = Math.max(minH, k.H - dy); w.style.height = nh + 'px'; w.style.top = Math.max(0, k.T + k.H - nh) + 'px'; }
        if (w._coGian) w._coGian(); });
      const xong = () => { if (!k) return; k = null; w.classList.remove('dang-co'); if (w._coGian) w._coGian(true); }; h.addEventListener('pointerup', xong); h.addEventListener('pointercancel', xong); });
    w.querySelector('[data-cs=dong]').onclick = () => { if (w._dong) w._dong(); w.remove(); };
    w.querySelector('[data-cs=dat]').onclick = () => { const a = w._anh && w._anh(); if (a) { CTX.chen(a); CTX.toast('Đã đặt lên trang – kéo để di chuyển, kéo góc để phóng to.'); } };
    w.querySelector('[data-cs=chep]').onclick = async () => { const a = w._anh && w._anh(); if (!a) return;
      try { const bl = await (await fetch(a.src)).blob(); await navigator.clipboard.write([new ClipboardItem({ 'image/png': bl })]); CTX.toast('Đã sao chép ảnh – bấm vào trang rồi Ctrl+V để dán.'); }
      catch (e) { CTX.toast('Trình duyệt chưa cho sao chép ảnh – thầy cô dùng 📌 Đặt hoặc ✋ Kéo vào trang nhé.'); } };
    // ✋ giữ – kéo – thả lên trang
    const keo = w.querySelector('[data-cs=keo]'); let bong = null;
    keo.addEventListener('pointerdown', e => { e.preventDefault(); const a = w._anh && w._anh(); if (!a) return; keo.setPointerCapture(e.pointerId);
      bong = D.createElement('img'); bong.src = a.src; bong._a = a; bong.className = 'cs-bong'; bong.style.width = Math.min(260, a.w / 2) + 'px'; D.body.appendChild(bong); dich2(e); });
    const dich2 = e => { if (bong) { bong.style.left = e.clientX + 8 + 'px'; bong.style.top = e.clientY + 8 + 'px'; } };
    keo.addEventListener('pointermove', dich2);
    keo.addEventListener('pointerup', e => { if (!bong) return; const a = bong._a; bong.remove(); bong = null; const r = w.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) { CTX.toast('Thầy cô kéo ra ngoài cửa sổ, thả lên trang nhé.'); return; }
      CTX.chen(a, [e.clientX, e.clientY]); CTX.toast('Đã thả lên trang.'); });
    return w;
  }
  const ve2x = (rong, cao, ham) => { const c = D.createElement('canvas'); c.width = rong * 2; c.height = cao * 2; const x = c.getContext('2d'); x.scale(2, 2); ham(x); return { src: c.toDataURL('image/png'), w: c.width, h: c.height }; };
  function anhChu(dong, mau, tieuDe) {        // các dòng kết quả → thẻ ảnh khung Hoàng gia
    const F = '17px "Times New Roman",serif', m = D.createElement('canvas').getContext('2d'); m.font = F;
    const rong = Math.max(260, ...dong.map(d => m.measureText(d).width + 40)), cao = 24 * dong.length + (tieuDe ? 48 : 24);
    return ve2x(rong, cao, x => { x.fillStyle = '#fff'; bo(x, 1, 1, rong - 2, cao - 2, 10); x.fill(); x.strokeStyle = VANG; x.lineWidth = 2; x.stroke(); x.strokeStyle = NAVY; x.lineWidth = 1; bo(x, 5, 5, rong - 10, cao - 10, 7); x.stroke();
      let y = 14; if (tieuDe) { x.font = 'bold 15px "Be Vietnam Pro",Arial'; x.fillStyle = NAVY; x.textBaseline = 'top'; x.fillText(tieuDe, 18, y); y += 26; }
      x.font = F; x.textBaseline = 'top'; dong.forEach(d => { x.fillStyle = mau || NAVY; x.fillText(d, 20, y); y += 24; }); });
  }
  function bo(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* ================= 4. MÁY TÍNH "TOÁN THẦY PHÙNG" – BẢN 178: GẦN NHƯ CASIO fx-580VN X =================
     • Bàn phím xếp đúng như máy fx-580VN X: SHIFT (vàng) / ALPHA (đỏ), phím tròn ◀ ▶ ▲ ▼, MENU, OPTN, CALC,
       ∫▭, x, ▭/▭, √▭, x², x^▭, log▭▭, ln, (−), °'", x⁻¹, sin cos tan, STO, ENG, ( ), S⇔D, M+, số, DEL AC, ×10ˣ, Ans, =.
     • Màn hình "Math" hiển thị SÁCH GIÁO KHOA như máy thật: phân số 2 tầng, căn, mũ, |x|, ∫ có cận, d/dx có ô — có ô trống ▯,
       con trỏ đi vào từng ô bằng ◀ ▶ (▲ ▼ lên xuống tử / mẫu, cận trên / dưới). Kết quả: phân số, căn, π dạng sách; S⇔D đổi thập phân.
     • MENU: 1 Tính toán · 9 Bảng (Table) · A Phương trình / Hệ. SHIFT + CALC = SOLVE · CALC hỏi X? · SHIFT + MENU = SETUP (Deg / Rad).
     • Không dùng ô nhập chữ → iPad không bật bàn phím ảo. Bàn phím máy tính gõ thẳng được.
     • 📌 Đặt / ✋ Kéo vào trang: chỉ dán MÀN HÌNH LCD (biểu thức dạng sách + kết quả). */
  // [chữ, giá trị, SHIFT: [chữ, giá trị], ALPHA: [chữ, giá trị], lớp]
  const MK = [
    [['OPTN', '#optn', null, null, 'f2'], ['CALC', '#calc', ['SOLVE', '#solve'], ['=', '='], 'f2'], ['∫▭', '#int', ['d/dx▭', '#dx'], null, 'f2'], ['x', 'x', ['Σ', null], null, 'f2']],
    [['▭/▭', '#frac', ['▭▭/▭', '#hon'], null], ['√▭', '#sqrt', ['∛▭', '#cbrt'], null], ['x²', '#sq', ['x³', '#cube'], null], ['x▭', '#pow', ['▭√▭', '#root'], null], ['log▭▭', '#logb', ['10▭', '#p10'], null], ['ln', 'ln(', ['e▭', '#pe'], null]],
    [['(−)', '-', ['∠', null], ['A', 'A']], ['°\'"', '#dms', ['FACT', null], ['B', 'B']], ['x⁻¹', '#inv', ['x!', '!'], ['C', 'C']], ['sin', 'sin(', ['sin⁻¹', 'asin('], ['D', 'D']], ['cos', 'cos(', ['cos⁻¹', 'acos('], ['E', 'E']], ['tan', 'tan(', ['tan⁻¹', 'atan('], ['F', 'F']]],
    [['STO', '#sto', ['RCL', '#rcl'], null], ['ENG', '#eng', ['←', null], ['i', null]], ['(', '(', ['%', null], null], [')', ')', ['Abs', '#abs'], ['X', 'x']], ['S⇔D', '#sd', ['a b/c', null], ['Y', null]], ['M+', '#mplus', ['M−', '#mminus'], ['M', 'M']]]
  ];
  const MN = [['7', '7'], ['8', '8'], ['9', '9'], ['DEL', '#del', 'do', ['INS', null]], ['AC', '#ac', 'do', ['OFF', null]],
    ['4', '4'], ['5', '5'], ['6', '6'], ['×', '*'], ['÷', '/'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+'], ['−', '-'],
    ['0', '0', '', ['Rnd', null]], ['.', '.', '', ['Ran#', null]], ['×10ˣ', '#e10', '', ['π', 'π'], ['e', 'e']], ['Ans', 'Ans', '', ['DRG', null]], ['=', '#bang', 'vang']];
  const CHE = [['comp', 'COMP', 'Tính toán'], ['eqn', 'EQN', 'Phương trình'], ['sys', 'SYS', 'Hệ PT'], ['table', 'TABLE', 'Bảng'], ['solve', 'SOLVE', 'SOLVE']];
  /* ---------- biểu thức dạng cây (ô trống, phân số, căn, mũ …) ---------- */
  const KHE = { frac: ['a', 'b'], hon: ['w', 'a', 'b'], sqrt: ['a'], root: ['n', 'a'], pow: ['e'], abs: ['a'], log: ['b', 'a'], int: ['f', 'a', 'b'], dx: ['f', 'x'] };
  const laCT = t => t && typeof t === 'object';
  const TEXTOK = { '*': '\\times ', '/': '\\div ', '-': '-', '+': '+', 'π': '\\pi ', 'x': 'X', 'Ans': '\\mathrm{Ans}', 'sin(': '\\sin(', 'cos(': '\\cos(', 'tan(': '\\tan(', 'asin(': '\\sin^{-1}(', 'acos(': '\\cos^{-1}(', 'atan(': '\\tan^{-1}(', 'ln(': '\\ln(', '!': '!', 'e': '\\mathrm{e}', '×10': '\\times 10', 'M': 'M', '(': '(', ')': ')', '.': '.' };
  function texCay(arr, cur, o) {
    let s = '';
    const con = '\\htmlClass{m-con}{\\rule[-0.22em]{0.07em}{1.1em}}';
    if (!arr.length && cur && cur.arr === arr) return con;
    if (!arr.length) return '\\htmlClass{m-o}{\\square}';
    arr.forEach((t, i) => {
      if (cur && cur.arr === arr && cur.i === i) s += con;
      if (!laCT(t)) { s += TEXTOK[t] != null ? TEXTOK[t] : /^[A-F]$/.test(t) ? t : String(t).replace(/[{}\\]/g, ''); return; }
      const c = k => '{' + texCay(t[k], cur, o) + '}';
      if (t.k === 'frac') s += '\\dfrac' + c('a') + c('b');
      else if (t.k === 'hon') s += c('w') + '\\dfrac' + c('a') + c('b');
      else if (t.k === 'sqrt') s += '\\sqrt' + c('a');
      else if (t.k === 'root') s += '\\sqrt[' + texCay(t.n, cur, o) + ']' + c('a');
      else if (t.k === 'pow') s += '^' + c('e');
      else if (t.k === 'abs') s += '\\left|' + texCay(t.a, cur, o) + '\\right|';
      else if (t.k === 'log') s += '\\log_' + c('b') + '\\left(' + texCay(t.a, cur, o) + '\\right)';
      else if (t.k === 'int') s += '\\displaystyle\\int_' + c('a') + '^' + c('b') + texCay(t.f, cur, o) + '\\,\\mathrm{d}X';
      else if (t.k === 'dx') s += '\\dfrac{\\mathrm{d}}{\\mathrm{d}X}\\left(' + texCay(t.f, cur, o) + '\\right)\\Bigg|_{X=' + texCay(t.x, cur, o) + '}';
    });
    if (cur && cur.arr === arr && cur.i >= arr.length) s += con;
    return s;
  }
  function linCay(arr) {
    return arr.map(t => {
      if (!laCT(t)) return t === '×10' ? '*10' : t;
      const L = k => '(' + (linCay(t[k]) || '0') + ')';
      if (t.k === 'frac') return '(' + L('a') + '/' + L('b') + ')';
      if (t.k === 'hon') return '(' + L('w') + '+' + L('a') + '/' + L('b') + ')';
      if (t.k === 'sqrt') return '√' + L('a');
      if (t.k === 'root') return '(' + L('a') + '^(1/' + L('n') + '))';
      if (t.k === 'pow') return '^' + L('e');
      if (t.k === 'abs') return 'abs' + L('a');
      if (t.k === 'log') return '(ln' + L('a') + '/ln' + L('b') + ')';
      if (t.k === 'int') return 'tp(' + (linCay(t.f) || '0') + ';' + (linCay(t.a) || '0') + ';' + (linCay(t.b) || '0') + ')';
      if (t.k === 'dx') return 'dh(' + (linCay(t.f) || '0') + ';' + (linCay(t.x) || '0') + ')';
      return '';
    }).join('');
  }
  function timCha(goc, arr) {      // → [{cay (cấu trúc), khe, mang cha, vị trí}] từ gốc tới mảng arr
    const di = (a, duong) => { if (a === arr) return duong; for (let i = 0; i < a.length; i++) { const t = a[i]; if (!laCT(t)) continue; for (const k of KHE[t.k]) { const r = di(t[k], duong.concat([{ t, k, cha: a, i }])); if (r) return r; } } return null; };
    return di(goc, []) || [];
  }
  /* ---------- kết quả dạng sách (phân số, căn, π) ---------- */
  function texKq(str) {
    let t = String(str).replace(/−/g, '-').replace(/\s+/g, ' ').trim();
    if (/[^0-9.,\-+ √π/()eE×≈iX=]/.test(t)) return null;
    const mot = u => u.replace(/(\d*)√(\d+)/g, (m, a, b) => (a || '') + '\\sqrt{' + b + '}').replace(/π/g, '\\pi ').replace(/≈/g, '\\approx ').replace(/×10\^?\(?(-?\d+)\)?/g, '\\times 10^{$1}').replace(/,/g, '{,}');
    if (/≈/.test(t)) return t.split('≈').map(x => texKq(x.trim()) || mot(x)).join('\\approx ');
    let m = t.match(/^(-?)\((.+)\)\/(\d+)$/); if (m) return m[1] + '\\dfrac{' + mot(m[2]) + '}{' + m[3] + '}';
    m = t.match(/^(-?)([^/]+)\/(\d+)$/); if (m) return m[1] + '\\dfrac{' + mot(m[2]) + '}{' + m[3] + '}';
    return mot(t);
  }
  /* ================= BẢN 367: MÁY TÍNH "TOÁN THẦY PHÙNG" – GIAO DIỆN & HIỂN THỊ NHƯ MÁY fx-580 THẬT =================
     • Thân máy, màn hình LCD, bàn phím xếp đúng vị trí phím của máy thật (SHIFT vàng / ALPHA đỏ, bàn phím tròn ◀▶▲▼).
     • MENU: lưới 12 ứng dụng như máy thật (1 Tính toán · 9 Bảng · A Phương trình · B Bất phương trình · C Tỉ lệ; ứng dụng khác báo chưa có).
     • Phương trình / hệ: nhập hệ số trong BẢNG như máy thật (◀▶▲▼ đi giữa các ô, = để lưu ô), = để giải; nghiệm hiện từng màn, ▼ / = xem tiếp.
     • Bảng giá trị: f(x)= → Bắt đầu / Kết thúc / Bước → bảng x | f(x) có con trỏ, ▲▼ cuộn, giá trị ô đang chọn hiện to ở dưới.
     • Lỗi hiện đúng kiểu máy thật: "Math ERROR" / "Syntax ERROR", [AC]: Huỷ, [◀][▶]: Về chỗ sai. */
  const APP = [['1', 'Calculate', 'Tính toán', 'comp'], ['2', 'Complex', 'Số phức', null], ['3', 'Base-N', 'Hệ cơ số', null], ['4', 'Matrix', 'Ma trận', null],
    ['5', 'Vector', 'Vectơ', null], ['6', 'Statistics', 'Thống kê', null], ['7', 'Distribution', 'Phân phối', null], ['8', 'Spreadsheet', 'Bảng tính', null],
    ['9', 'Table', 'Bảng giá trị', 'table'], ['A', 'Equation/Func', 'Phương trình', 'eqn'], ['B', 'Inequality', 'Bất PT', 'ineq'], ['C', 'Ratio', 'Tỉ lệ', 'ratio']];
  const APP_IC = { comp: '⊞', table: '▦', eqn: 'x=', ineq: '>', ratio: 'A:B' };
  function mayTinh() {
    const w = cuaSo('cs174may', '🧮 Máy tính Toán', 368); if (!w) return;
    const S = { mode: 'comp', man: 'nhap', deg: false, sd: true, ans: 0, root: [], cur: null, kq: [], loi: null, shift: false, alpha: false, bien: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, M: 0, X: 0, Y: 0 }, sto: false, eng: 0, menuI: 0, daBang: false };
    S.cur = { arr: S.root, i: 0 };
    w.classList.add('may', 'm580', 'm580v2'); const th = w.querySelector('.cs-than');
    const nut = (k) => { const [t, v, sh, al, lop] = k; return `<div class="m-k ${lop || ''}"><span class="m-sa">${sh && sh[0] ? `<i class="sh">${esc(sh[0])}</i>` : '<i></i>'}${al && al[0] ? `<i class="al">${esc(al[0])}</i>` : ''}</span><button type="button" data-p="${esc(v || '')}" data-sh="${esc(sh && sh[1] || '')}" data-al="${esc(al && al[1] || '')}">${esc(t)}</button></div>`; };
    th.innerHTML = `<div class="m-dau"><div class="m-hieu"><b>TOÁN THẦY PHÙNG</b><small>MÁY TÍNH KHOA HỌC · 580</small></div><i class="m-pin" aria-hidden="true"></i></div>
      <div class="m-vien"><div class="m-man" tabindex="0" aria-label="Màn hình máy tính"><div class="m-tt"></div><div class="m-than-lcd"></div></div></div>
      <div class="m-tren">
        <div class="m-k f1"><span class="m-sa"></span><button type="button" data-p="#shift" class="shift">SHIFT</button></div>
        <div class="m-k f1"><span class="m-sa"></span><button type="button" data-p="#alpha" class="alpha">ALPHA</button></div>
        <div class="m-dpad"><button type="button" data-p="#len" class="u" aria-label="Lên">▲</button><button type="button" data-p="#trai" class="l" aria-label="Trái">◀</button><button type="button" data-p="#phai" class="r" aria-label="Phải">▶</button><button type="button" data-p="#xuong" class="d" aria-label="Xuống">▼</button><i></i></div>
        <div class="m-k f1"><span class="m-sa"><i class="sh">SETUP</i></span><button type="button" data-p="#menu" data-sh="#setup">MENU</button></div>
        <div class="m-k f1"><span class="m-sa"></span><button type="button" data-p="#ac" class="on">ON</button></div>
      </div>
      <div class="m-ham r4">${MK[0].map(nut).join('')}</div>
      ${MK.slice(1).map(r => `<div class="m-ham">${r.map(nut).join('')}</div>`).join('')}
      <div class="m-so">${MN.map(([t, v, l, sh, al]) => `<div class="m-k"><span class="m-sa">${sh && sh[0] ? `<i class="sh">${esc(sh[0])}</i>` : '<i></i>'}${al && al[0] ? `<i class="al">${esc(al[0])}</i>` : ''}</span><button type="button" data-p="${esc(v)}" data-sh="${esc(sh && sh[1] || '')}" data-al="${esc(al && al[1] || '')}" class="${l || ''}">${esc(t)}</button></div>`).join('')}</div>`;
    const man = th.querySelector('.m-man'), ttEl = th.querySelector('.m-tt'), lcd = th.querySelector('.m-than-lcd');
    const kt = (tex) => { try { return W.katex ? W.katex.renderToString(tex, { throwOnError: false, trust: true, strict: false }) : esc(tex); } catch (e) { return esc(tex); } };
    const gia = (s, x) => { const t = s.replace(/\b([A-FMY])\b/g, (m, c) => '(' + S.bien[c] + ')'); const v = tinh(t, { deg: S.deg, Ans: S.ans, x: x == null ? S.bien.X : x }); return v; };
    const loiMay = e => { const m = (e && e.message) || ''; return /Sai cú pháp|Thừa kí tự|Chưa hiểu|Số sai|nhập đủ|nhập f/.test(m) ? 'Syntax ERROR' : 'Math ERROR'; };
    const kqHien = v => { if (!isFinite(v)) throw Error('Math'); if (S.eng && v !== 0) { const e3 = Math.floor(Math.log10(Math.abs(v)) / 3) * 3, m = v / Math.pow(10, e3); return kt(so(m, 8).replace(/−/g, '-').replace(/,/g, '{,}') + '\\times 10^{' + e3 + '}'); }
      const d = S.sd ? dep(v) : so(v, 10), t = texKq(d); return t ? kt(t) : esc(d); };
    const kqDep = d => { const t = texKq(d); return t ? kt(t) : esc(d); };
    const datGoc = a => { S.root = a; S.cur = { arr: a, i: a.length }; };
    const rong = () => { datGoc([]); };
    /* ---------- con trỏ trong biểu thức dạng sách ---------- */
    function phai() { const { arr, i } = S.cur;
      if (i < arr.length && laCT(arr[i])) { const t = arr[i]; S.cur = { arr: t[KHE[t.k][0]], i: 0 }; return; }
      if (i < arr.length) { S.cur.i++; return; }
      const d = timCha(S.root, arr); if (!d.length) { S.cur = { arr: S.root, i: 0 }; return; } const p = d[d.length - 1], ks = KHE[p.t.k], j = ks.indexOf(p.k);
      if (j < ks.length - 1) S.cur = { arr: p.t[ks[j + 1]], i: 0 }; else S.cur = { arr: p.cha, i: p.i + 1 }; }
    function trai() { const { arr, i } = S.cur;
      if (i > 0 && laCT(arr[i - 1])) { const t = arr[i - 1], ks = KHE[t.k], a = t[ks[ks.length - 1]]; S.cur = { arr: a, i: a.length }; return; }
      if (i > 0) { S.cur.i--; return; }
      const d = timCha(S.root, arr); if (!d.length) { S.cur = { arr: S.root, i: S.root.length }; return; } const p = d[d.length - 1], ks = KHE[p.t.k], j = ks.indexOf(p.k);
      if (j > 0) { const a = p.t[ks[j - 1]]; S.cur = { arr: a, i: a.length }; } else S.cur = { arr: p.cha, i: p.i }; }
    function lenXuong(len) { const d = timCha(S.root, S.cur.arr);
      for (let k = d.length - 1; k >= 0; k--) { const p = d[k], doi = { frac: { a: 'b', b: 'a' }, hon: { a: 'b', b: 'a' }, int: { a: 'b', b: 'a' } }[p.t.k]; if (!doi || !doi[p.k]) continue;
        if ((p.t.k === 'int' ? (len ? p.k === 'a' : p.k === 'b') : (len ? p.k === 'b' : p.k === 'a'))) { const a = p.t[doi[p.k]]; S.cur = { arr: a, i: Math.min(S.cur.i, a.length) }; return true; } }
      return false; }
    function chen(t, vao) { S.cur.arr.splice(S.cur.i, 0, t); if (laCT(t) && vao) S.cur = { arr: t[vao], i: t[vao].length }; else S.cur.i++; }
    function xoa() { const { arr, i } = S.cur;
      if (i > 0) { const t = arr[i - 1]; if (laCT(t)) { const giu = t[KHE[t.k][t.k === 'pow' ? 0 : KHE[t.k].length - 1]] || []; arr.splice(i - 1, 1, ...(t.k === 'pow' ? [] : giu)); S.cur.i = i - 1 + (t.k === 'pow' ? 0 : giu.length); } else { arr.splice(i - 1, 1); S.cur.i--; } return; }
      const d = timCha(S.root, arr); if (!d.length) return; const p = d[d.length - 1];
      if (KHE[p.t.k].every(k => !p.t[k].length)) { p.cha.splice(p.i, 1); S.cur = { arr: p.cha, i: p.i }; } else trai(); }
    const CT = { '#frac': () => chen({ k: 'frac', a: [], b: [] }, 'a'), '#hon': () => chen({ k: 'hon', w: [], a: [], b: [] }, 'w'), '#sqrt': () => chen({ k: 'sqrt', a: [] }, 'a'),
      '#cbrt': () => chen({ k: 'root', n: ['3'], a: [] }, 'a'), '#root': () => chen({ k: 'root', n: [], a: [] }, 'n'), '#sq': () => chen({ k: 'pow', e: ['2'] }), '#cube': () => chen({ k: 'pow', e: ['3'] }),
      '#pow': () => chen({ k: 'pow', e: [] }, 'e'), '#inv': () => chen({ k: 'pow', e: ['-', '1'] }), '#logb': () => chen({ k: 'log', b: [], a: [] }, 'b'), '#abs': () => chen({ k: 'abs', a: [] }, 'a'),
      '#p10': () => { chen('1'); chen('0'); chen({ k: 'pow', e: [] }, 'e'); }, '#pe': () => { chen('e'); chen({ k: 'pow', e: [] }, 'e'); }, '#e10': () => { chen('×10'); chen({ k: 'pow', e: [] }, 'e'); },
      '#int': () => chen({ k: 'int', f: [], a: [], b: [] }, 'f'), '#dx': () => chen({ k: 'dx', f: [], x: [] }, 'f') };
    const laSoNhap = v => !/^#/.test(v) || !!CT[v];
    /* ---------- trạng thái các ứng dụng ---------- */
    const E = { kieu: null, n: 2, ten: [], o: [], r: 0, c: 0, nhap: false, kq: [], trang: 0 };      // bảng hệ số (phương trình, BPT, tỉ lệ)
    const T = { f: null, bd: ['1'], kt: ['5'], bu: ['1'], o: 0, ds: [], r: 0 };      // bảng giá trị
    function vaoApp(mode) {
      S.mode = mode; S.loi = null; S.daBang = false; S.kq = []; S.calc = null; S.solve = null; rong();
      if (mode === 'comp') S.man = 'nhap';
      else if (mode === 'table') { S.man = 'tb_f'; T.f ? datGoc(T.f) : rong(); }
      else if (mode === 'eqn') { S.man = 'chon'; S.chon = { tieu: '', ds: [['1', 'Simul Equation', 'Hệ phương trình', 'he'], ['2', 'Polynomial', 'Phương trình bậc cao', 'pt']] }; }
      else if (mode === 'ineq') { S.man = 'chon'; S.chon = { tieu: 'Polynomial', ds: [['2', 'aX² + bX + c', 'bậc 2', 2], ['3', 'aX³ + bX² + cX + d', 'bậc 3', 3]] }; }
      else if (mode === 'ratio') { S.man = 'chon'; S.chon = { tieu: '', ds: [['1', 'A:B = X:D', '', 1], ['2', 'A:B = C:X', '', 2]] }; }
      ve(); }
    function moBang(kieu, n) {      // bảng hệ số
      E.kieu = kieu; E.n = n; E.r = 0; E.c = 0; E.nhap = false; E.kq = []; E.trang = 0;
      if (kieu === 'he') { E.ten = (n === 2 ? 'abc' : n === 3 ? 'abcd' : 'abcde').split(''); E.o = Array.from({ length: n }, () => E.ten.map(() => 0)); }
      else if (kieu === 'pt' || kieu === 'bpt') { E.ten = 'abcde'.slice(0, n + 1).split(''); E.o = [E.ten.map(() => 0)]; }
      else { E.ten = ['A', 'B', E.n === 1 ? 'D' : 'C']; E.o = [[0, 0, 0]]; }
      S.man = 'bang'; rong(); ve(); }
    /* ---------- vẽ màn hình ---------- */
    let henAnh = 0;
    function veTT() { const it = [S.shift ? '<b class="nen">S</b>' : '', S.alpha ? '<b class="nen do">A</b>' : '', S.bien.M ? '<b>M</b>' : '', S.sto ? '<b>STO</b>' : '', `<b class="dr">${S.deg ? 'D' : 'R'}</b>`];
      const ten = { comp: '', table: 'TABLE', eqn: 'EQN', ineq: 'INEQ', ratio: 'RATIO' }[S.mode] || '';
      ttEl.innerHTML = `<span class="l">${it.join('')}</span><span class="r">${ten ? `<b class="app">${ten}</b>` : ''}<b>Math</b><b class="mt">${S.man === 'kqpt' && E.kq.length > 1 ? (E.trang > 0 ? '▲' : '') + (E.trang < E.kq.length - 1 ? '▼' : '') : '▲'}</b></span>`; }
    function veLoi() { lcd.innerHTML = `<div class="m-loi"><b>${S.loi}</b><div>[AC] :Huỷ</div><div>[◀][▶]:Về chỗ sai</div></div>`; }
    function ve() {
      veTT(); w.classList.toggle('dang-shift', S.shift); w.classList.toggle('dang-alpha', S.alpha);
      th.querySelector('.shift').classList.toggle('bat', S.shift); th.querySelector('.alpha').classList.toggle('bat', S.alpha);
      if (S.loi) { veLoi(); return; }
      const conTro = S.daBang ? null : S.cur;
      if (S.man === 'menu') { lcd.innerHTML = `<div class="m-menu">${APP.map(([k, en, vi, m], i) => `<div class="m-app${i === S.menuI ? ' chon' : ''}${m ? '' : ' mo'}"><i>${APP_IC[m] || '▢'}</i><span>${k}:${esc(en)}</span></div>`).join('')}</div>`; return; }
      if (S.man === 'chon') { const C = S.chon; lcd.innerHTML = `<div class="m-chon">${C.tieu ? `<div class="t">${esc(C.tieu)}</div>` : ''}${C.ds.map(([k, a, b]) => `<div>${k}:${esc(a)}${b ? ` <small>(${esc(b)})</small>` : ''}</div>`).join('')}</div>`; return; }
      if (S.man === 'chon_bpt') { const n = E.n, v = n === 2 ? 'aX²+bX+c' : 'aX³+bX²+cX+d'; lcd.innerHTML = `<div class="m-chon">${['>', '<', '≥', '≤'].map((s, i) => `<div>${i + 1}:${v} ${s} 0</div>`).join('')}</div>`; return; }
      if (S.man === 'bang') { veBang(); return; }
      if (S.man === 'kqpt') { const r = E.kq[E.trang] || ['', '']; lcd.innerHTML = `<div class="m-noi">${r[0]}</div><div class="m-kq">${r[1]}</div>`; vuaMan(); return; }
      if (S.man === 'tb_f') { lcd.innerHTML = `<div class="m-noi"><span class="m-nhan">f(x)=</span>${kt(texCay(S.root, conTro))}</div><div class="m-kq"></div>`; vuaMan(); return; }
      if (S.man === 'tb_khoang') { const L = [['Start', 'bd'], ['End', 'kt'], ['Step', 'bu']]; lcd.innerHTML = `<div class="m-chon m-khoang"><div class="t">Table Range</div>${L.map(([t, k], i) => `<div class="${i === T.o ? 'chon' : ''}">${t}:${kt(texCay(i === T.o ? S.root : T[k], i === T.o ? conTro : null))}</div>`).join('')}</div>`; return; }
      if (S.man === 'tb_bang') { const n0 = Math.max(0, Math.min(T.r - 1, T.ds.length - 4)), vis = T.ds.slice(n0, n0 + 4);
        lcd.innerHTML = `<table class="m-tb"><tr><th></th><th>x</th><th>f(x)</th></tr>${vis.map((d, i) => `<tr class="${n0 + i === T.r ? 'chon' : ''}"><td>${n0 + i + 1}</td><td>${esc(so(d[0], 6))}</td><td>${isFinite(d[1]) ? esc(so(d[1], 6)) : 'ERROR'}</td></tr>`).join('')}</table><div class="m-kq nho">${T.ds[T.r] && isFinite(T.ds[T.r][1]) ? kqDep(dep(T.ds[T.r][1])) : 'ERROR'}</div>`; return; }
      if (S.man === 'hoi') { const H = S.hoi; lcd.innerHTML = `<div class="m-noi"><span class="m-nhan">${esc(H.nhan)}</span>${kt(texCay(S.root, conTro))}</div><div class="m-kq nho">${H.goi || ''}</div>`; return; }
      // tính toán thường
      lcd.innerHTML = `<div class="m-noi">${kt(texCay(S.root, conTro))}</div><div class="m-kq">${S.kq.map(d => `<div class="m-dong">${d}</div>`).join('')}</div>`;
      vuaMan();
    }
    /* chữ / phân số cao quá màn hình thì tự thu nhỏ cho vừa (như máy thật luôn hiện đủ phân số) */
    function vuaMan() { const noi = lcd.querySelector('.m-noi'), kq = lcd.querySelector('.m-kq'); [noi, kq].forEach(el => { if (el) el.style.fontSize = ''; });
      const can = () => (noi ? Math.max(noi.scrollHeight, noi.offsetHeight) : 0) + (kq ? kq.scrollHeight : 0) + 4;
      for (let k = 0; k < 10; k++) { if (can() <= lcd.clientHeight) break; [noi, kq].forEach(el => { if (!el) return; const f = parseFloat(getComputedStyle(el).fontSize); el.style.fontSize = Math.max(10, f * 0.88) + 'px'; }); }
      if (noi) noi.scrollLeft = noi.scrollWidth; }
    function veBang() {
      const G = E, n = G.ten.length, rows = G.o.length, vis0 = Math.max(0, Math.min(G.r - 1, rows - 3)), dang = G.nhap ? kt(texCay(S.root, S.cur)) : '';
      const tde = G.kieu === 'he' ? 'Simul Equation' : G.kieu === 'pt' ? 'Polynomial' : G.kieu === 'bpt' ? 'Inequality' : 'Ratio';
      const so2 = v => esc(dep(v).replace(/√/g, '√').slice(0, 7));
      lcd.innerHTML = `<table class="m-he"><tr><th></th>${G.ten.map(t => `<th>${t}</th>`).join('')}</tr>${G.o.slice(vis0, vis0 + 3).map((r, ii) => { const i = vis0 + ii; return `<tr><td class="so">${rows > 1 ? i + 1 : ''}</td>${r.map((v, j) => `<td class="${i === G.r && j === G.c ? 'chon' : ''}">${i === G.r && j === G.c && G.nhap ? '' : so2(v)}</td>`).join('')}</tr>`; }).join('')}</table>
        <div class="m-kq nho m-onhap">${G.nhap ? dang : kqDep(dep(G.o[G.r][G.c]))}</div><div class="m-goi">${esc(tde)} · ◀▶▲▼ chọn ô · = lưu ô · ô trống bấm = để giải</div>`; }
    /* ---------- giải ---------- */
    function giaiBang() {
      const G = E, v = G.o; G.kq = []; G.trang = 0;
      const nhan = t => kt(t);
      if (G.kieu === 'he') { const n = G.n, A = v.map(r => r.slice(0, n)), B = v.map(r => r[n]), x = gauss(A, B);
        if (!x) { G.kq = [[nhan('\\text{Infinite Solution}'), ''], [nhan('\\text{hoặc No Solution}'), '']]; }
        else G.kq = x.map((z, i) => [nhan('xyzt'[i] + '='), kqDep(dep(z))]); }
      else if (G.kieu === 'pt') { const h = v[0]; if (!h[0]) throw Error('Math'); const ng = nghiemDT(h.slice()), thuc = ng.filter(z => Math.abs(z.im) < 1e-8);
        G.kq = ng.map((z, i) => [nhan('x_' + (i + 1) + '='), Math.abs(z.im) < 1e-8 ? kqDep(dep(z.re, true)) : esc(phuc(z))]);
        if (h.length === 3) { const [a, b, c] = h; G.kq.push([nhan('x\\text{-Value ' + (a > 0 ? 'Minimum' : 'Maximum') + '}='), kqDep(dep(-b / (2 * a)))], [nhan('y\\text{-Value ' + (a > 0 ? 'Minimum' : 'Maximum') + '}='), kqDep(dep(c - b * b / (4 * a)))]); }
        if (!thuc.length && h.length !== 3) G.kq.unshift([nhan('\\text{Không có nghiệm thực}'), '']); }
      else if (G.kieu === 'bpt') { const h = v[0]; if (!h[0]) throw Error('Math'); const ng = nghiemDT(h.slice()).filter(z => Math.abs(z.im) < 1e-8).map(z => z.re).sort((a, b) => a - b), ds = [...new Set(ng.map(x => +x.toFixed(10)))];
        const f = x => h.reduce((s, c) => s * x + c, 0), dau = S.bpt, ok = y => dau === 0 ? y > 0 : dau === 1 ? y < 0 : dau === 2 ? y >= -1e-12 : y <= 1e-12, bang = dau >= 2;
        const moc = [-Infinity, ...ds, Infinity], kq = []; for (let i = 0; i + 1 < moc.length; i++) { const a = moc[i], b = moc[i + 1], g = !isFinite(a) ? b - 1 : !isFinite(b) ? a + 1 : (a + b) / 2; if (ok(f(g))) kq.push([a, b]); }
        const gop = []; kq.forEach(k => { const L = gop[gop.length - 1]; if (L && bang && L[1] === k[0]) L[1] = k[1]; else gop.push(k.slice()); });
        const st = x => dep(x, true), ky = bang ? '\\le ' : '<';
        let dong = gop.map(([a, b]) => !isFinite(a) && !isFinite(b) ? '\\text{All Real Numbers}' : !isFinite(a) ? `x${ky}${texKq(st(b))}` : !isFinite(b) ? `${texKq(st(a))}${ky}x` : `${texKq(st(a))}${ky}x${ky}${texKq(st(b))}`);
        if (bang) ds.forEach(r => { if (!gop.some(([a, b]) => r >= a && r <= b)) dong.push(`x=${texKq(st(r))}`); });
        if (!dong.length) dong = ['\\text{No Solution}'];
        G.kq = [[nhan(['>', '<', '\\ge', '\\le'][dau] + '0'), dong.map(d => `<div>${kt(d)}</div>`).join('')]]; }
      else { const [A, B, C] = v[0]; if (!A || !B) throw Error('Math'); const X = G.n === 1 ? A * C / B : B * C / A; G.kq = [[nhan('X='), kqDep(dep(X))]]; }
      S.man = 'kqpt'; ve(); }
    function tinhBangGT() { const f = dich(linCay(T.f) || 'x'), a = gia(linCay(T.bd)), b = gia(linCay(T.kt)), h = gia(linCay(T.bu)); if (!(h > 0) || b < a) throw Error('Math');
      const n = Math.min(45, Math.floor((b - a) / h + 1e-9) + 1); T.ds = Array.from({ length: n }, (_, i) => { const x = a + i * h; let y; try { y = f({ x, deg: S.deg, Ans: S.ans }); } catch (e) { y = NaN; } return [x, y]; }); T.r = 0; S.man = 'tb_bang'; }
    function bang() {
      S.loi = null;
      try {
        if (S.man === 'menu') { const a = APP[S.menuI]; if (!a[3]) { CTX.toast(`${a[1]} (${a[2]}) chưa có trên bản web – dùng 1, 9, A, B, C nhé.`); return; } vaoApp(a[3]); return; }
        if (S.man === 'bang') { const G = E; if (G.nhap) { G.o[G.r][G.c] = gia(linCay(S.root)); G.nhap = false; rong(); G.c++; if (G.c >= G.ten.length) { G.c = 0; G.r = Math.min(G.o.length - 1, G.r + 1); } ve(); return; } giaiBang(); return; }
        if (S.man === 'kqpt') { if (E.trang < E.kq.length - 1) { E.trang++; ve(); } else { S.man = 'bang'; ve(); } return; }
        if (S.man === 'tb_f') { if (!linCay(S.root).trim()) { CTX.toast('Nhập f(x) trước rồi bấm ='); return; } T.f = S.root; T.o = 0; T.moi = true; datGoc(T.bd.slice()); S.man = 'tb_khoang'; ve(); return; }
        if (S.man === 'tb_khoang') { const k = ['bd', 'kt', 'bu'][T.o]; if (linCay(S.root).trim()) { gia(linCay(S.root)); T[k] = S.root; } if (T.o < 2) { T.o++; T.moi = true; datGoc(T[['bd', 'kt', 'bu'][T.o]].slice()); ve(); return; } tinhBangGT(); ve(); return; }
        if (S.man === 'tb_bang') { S.man = 'tb_f'; datGoc(T.f); ve(); return; }
        if (S.man === 'hoi') { const H = S.hoi, x = linCay(S.root).trim() ? gia(linCay(S.root)) : (H.mac != null ? H.mac : 0); H.xong(x); return; }
        if (S.mode === 'comp') { const s = linCay(S.root); if (!s.trim()) return; const v = gia(s); if (!isFinite(v)) throw Error('Math'); S.ans = v; S.v = v; S.eng = 0; S.kq = [kqHien(v)]; S.daBang = true; ve(); return; }
      } catch (e) { S.loi = loiMay(e); ve(); }
    }
    function phim(v) {
      if (!v) { S.shift = S.alpha = false; ve(); return; }
      if (v === '#shift') { S.shift = !S.shift; S.alpha = false; ve(); return; }
      if (v === '#alpha') { S.alpha = !S.alpha; S.shift = false; ve(); return; }
      S.shift = false; S.alpha = false;
      if (S.loi) { if (v === '#ac') { S.loi = null; if (S.mode === 'comp') { S.daBang = false; S.kq = []; rong(); } ve(); return; } if (v === '#trai' || v === '#phai') { S.loi = null; S.daBang = false; S.kq = []; ve(); return; } ve(); return; }
      if (S.sto) { S.sto = false; const k = v === 'x' ? 'X' : v; if (/^[A-FMXY]$/.test(k)) { S.bien[k] = S.ans; CTX.toast(`Ans → ${k}`); } ve(); return; }
      if (v === '#menu') { S.man = 'menu'; S.menuI = Math.max(0, APP.findIndex(a => a[3] === S.mode)); ve(); return; }
      if (v === '#setup') { S.deg = !S.deg; ve(); CTX.toast(S.deg ? 'SETUP: đơn vị góc Độ (D)' : 'SETUP: đơn vị góc Radian (R)'); return; }
      if (v === '#bang') return bang();
      if (S.man === 'menu') { if (v === '#ac') { S.man = S.mode === 'comp' ? 'nhap' : S.man; vaoApp(S.mode); return; }
        if (v === '#trai' || v === '#phai') { S.menuI = (S.menuI + (v === '#phai' ? 1 : 11)) % 12; ve(); return; } if (v === '#len' || v === '#xuong') { S.menuI = (S.menuI + (v === '#xuong' ? 4 : 8)) % 12; ve(); return; }
        const k = v === '-' ? 'A' : v === '!' || v === '#dms' ? 'B' : v === '#inv' ? 'C' : v, i = APP.findIndex(a => a[0] === k); if (i >= 0) { S.menuI = i; bang(); } return; }
      if (S.man === 'chon') { if (v === '#ac') return; const c = S.chon.ds.find(d => d[0] === v); if (!c) return;
        if (S.mode === 'eqn') { if (c[3] === 'he') S.chon = { tieu: 'Number of Unknowns?', ds: [['2', '2 ẩn', ''], ['3', '3 ẩn', ''], ['4', '4 ẩn', '']], sau: 'he' }; else if (c[3] === 'pt') S.chon = { tieu: 'Polynomial Degree?', ds: [['2', 'aX² + bX + c', ''], ['3', 'aX³ + … + d', ''], ['4', 'aX⁴ + … + e', '']], sau: 'pt' }; else moBang(S.chon.sau, +c[0]); ve(); return; }
        if (S.mode === 'ineq') { E.n = c[3]; S.man = 'chon_bpt'; ve(); return; }
        if (S.mode === 'ratio') { E.n = c[3]; moBang('ratio', c[3]); return; } return; }
      if (S.man === 'chon_bpt') { const i = ['1', '2', '3', '4'].indexOf(v); if (i < 0) return; S.bpt = i; moBang('bpt', E.n); return; }
      if (S.man === 'kqpt') { if (v === '#xuong') { if (E.trang < E.kq.length - 1) E.trang++; ve(); return; } if (v === '#len') { if (E.trang > 0) E.trang--; ve(); return; } if (v === '#ac') { S.man = 'bang'; ve(); } return; }
      if (S.man === 'tb_bang') { if (v === '#xuong') { T.r = Math.min(T.ds.length - 1, T.r + 1); ve(); return; } if (v === '#len') { T.r = Math.max(0, T.r - 1); ve(); return; } if (v === '#ac') { S.man = 'tb_f'; datGoc(T.f); ve(); } return; }
      if (S.man === 'tb_khoang' && T.moi && laSoNhap(v)) { T.moi = false; rong(); }      // gõ số mới thì thay giá trị cũ (như máy thật)
      if (S.man === 'tb_khoang' && (v === '#len' || v === '#xuong')) { T.moi = true; const k = ['bd', 'kt', 'bu']; if (linCay(S.root).trim()) T[k[T.o]] = S.root; T.o = Math.max(0, Math.min(2, T.o + (v === '#xuong' ? 1 : -1))); datGoc(T[k[T.o]].slice()); ve(); return; }
      if (S.man === 'bang') { const G = E;
        if (!G.nhap && ['#trai', '#phai', '#len', '#xuong'].includes(v)) { if (v === '#trai') G.c = Math.max(0, G.c - 1); if (v === '#phai') G.c = Math.min(G.ten.length - 1, G.c + 1); if (v === '#len') G.r = Math.max(0, G.r - 1); if (v === '#xuong') G.r = Math.min(G.o.length - 1, G.r + 1); ve(); return; }
        if (v === '#ac') { if (G.nhap) { G.nhap = false; rong(); } else G.o = G.o.map(r => r.map(() => 0)); ve(); return; }
        if (!G.nhap && laSoNhap(v)) { G.nhap = true; rong(); } }
      if (S.mode === 'comp' && S.man === 'nhap') {
        if (v === '#sd') { S.sd = !S.sd; S.eng = 0; if (S.daBang && S.v != null) S.kq = [kqHien(S.v)]; ve(); return; }
        if (v === '#eng') { if (S.daBang && S.v != null) { S.eng = 1; S.kq = [kqHien(S.v)]; ve(); } return; }
        if (v === '#dms') { if (S.daBang && S.v != null) { const a = Math.abs(S.v), d = Math.floor(a), m = Math.floor((a - d) * 60), s2 = ((a - d) * 60 - m) * 60; S.kq = [kt(`${S.v < 0 ? '-' : ''}${d}^{\\circ}${m}'${(Math.round(s2 * 100) / 100).toString().replace('.', '{,}')}''`)]; ve(); } return; }
        if (v === '#sto') { S.sto = true; ve(); CTX.toast('STO: bấm phím biến (A – F, X, Y, M) để lưu Ans'); return; }
        if (v === '#rcl') { CTX.toast(Object.entries(S.bien).map(([k, x]) => k + ' = ' + so(x)).join(' · ')); return; }
        if (v === '#mplus' || v === '#mminus') { try { const x = S.daBang ? S.v : (linCay(S.root).trim() ? gia(linCay(S.root)) : 0); if (!S.daBang && linCay(S.root).trim()) { S.v = x; S.ans = x; S.kq = [kqHien(x)]; S.daBang = true; } S.bien.M += v === '#mplus' ? x : -x; } catch (e) { S.loi = loiMay(e); } ve(); return; }
        if (v === '#calc') { if (!linCay(S.root).trim()) return; const goc = S.root, lin = linCay(goc); S.man = 'hoi'; S.hoi = { nhan: 'X?', mac: S.bien.X, goi: 'nhập giá trị X rồi bấm =', xong: x => { S.bien.X = x; S.man = 'nhap'; datGoc(goc); try { const r = gia(lin, x); S.ans = r; S.v = r; S.kq = [kqHien(r)]; S.daBang = true; } catch (e) { S.loi = loiMay(e); } ve(); } }; rong(); S.daBang = false; ve(); return; }
        if (v === '#solve') { if (!linCay(S.root).trim()) return; const goc = S.root, lin = linCay(goc); S.man = 'hoi'; S.hoi = { nhan: 'Solve for X  X=', mac: S.bien.X, goi: 'nhập giá trị X ban đầu rồi bấm =', xong: x0 => { S.man = 'nhap'; datGoc(goc);
            try { const f0 = dich(lin), f = x => f0({ x, deg: S.deg, Ans: S.ans }); let ds = []; for (const [a, b] of [[-10, 10], [-100, 100], [-1e4, 1e4]]) { ds = nghiemTren(f, a, b); if (ds.length) break; }
              if (!ds.length) throw Error('Math'); const x = ds.reduce((t, z) => Math.abs(z - x0) < Math.abs(t - x0) ? z : t, ds[0]); S.bien.X = x; S.ans = x; S.v = x; S.daBang = true; S.kq = [`<div class="m-dong">${kt('X=')} ${kqDep(dep(x, true))}</div>`, `<div class="m-dong nho">${kt('L-R=0')}</div>`]; } catch (e) { S.loi = loiMay(e); } ve(); } }; rong(); S.daBang = false; ve(); return; }
        if (v === '#optn') { CTX.toast('OPTN: SHIFT + ) để lấy |x| · SHIFT + ∫ để lấy d/dx · MENU 9 để lập bảng giá trị.'); return; }
      }
      if (v === '#ac') { if (S.man === 'hoi') { S.man = 'nhap'; } if (S.mode === 'comp') { S.calc = null; rong(); S.kq = []; S.daBang = false; ve(); } else if (S.man === 'tb_f' || S.man === 'tb_khoang') { rong(); ve(); } return; }
      if (S.mode === 'comp' && S.man === 'nhap' && S.daBang) { S.daBang = false; S.kq = []; S.eng = 0;
        if (/^[+\-*/!]$/.test(v) || ['#sq', '#cube', '#pow', '#inv'].includes(v)) datGoc(['Ans']); else if (laSoNhap(v)) rong(); else S.cur = { arr: S.root, i: S.root.length }; }
      if (v === '#trai') { trai(); ve(); return; }
      if (v === '#phai') { phai(); ve(); return; }
      if (v === '#len' || v === '#xuong') { lenXuong(v === '#len'); ve(); return; }
      if (v === '#del') { xoa(); ve(); return; }
      if (/^#(sd|eng|dms|sto|rcl|mplus|mminus|calc|solve|optn)$/.test(v)) return;
      if (CT[v]) CT[v](); else if (!/^#/.test(v)) chen(v);
      ve();
    }
    th.addEventListener('click', e => {
      const b = e.target.closest('[data-p]'); if (!b) return;
      let v = b.dataset.p; if (S.shift && b.dataset.sh) v = b.dataset.sh; else if (S.alpha && b.dataset.al) v = b.dataset.al;
      else if ((S.shift || S.alpha) && v !== '#shift' && v !== '#alpha' && !/^[0-9.]$|^#(del|ac|trai|phai|len|xuong|bang)$|^[+\-*/]$/.test(v)) { S.shift = S.alpha = false; ve(); CTX.toast('Phím này chưa có chức năng phụ trên bản web'); return; }
      phim(v);
    });
    const banPhim = e => {
      if (!w.isConnected) { W.removeEventListener('keydown', banPhim); return; }
      const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (D.activeElement && !w.contains(D.activeElement) && D.activeElement !== D.body) return;
      const k = e.key, map = { Enter: '#bang', '=': '#bang', Backspace: '#del', Delete: '#del', Escape: '#ac', ArrowLeft: '#trai', ArrowRight: '#phai', ArrowUp: '#len', ArrowDown: '#xuong', x: 'x', X: 'x', '*': '*', '/': '#frac', '+': '+', '-': '-', '^': '#pow', '(': '(', ')': ')', '.': '.', ',': '.', '!': '!', p: 'π', s: 'sin(', c: 'cos(', t: 'tan(', r: '#sqrt', m: '#menu' };
      const v = /^\d$/.test(k) ? k : map[k]; if (!v) return; e.preventDefault(); phim(v);
    };
    W.addEventListener('keydown', banPhim);
    w._anh = () => { try { w.classList.add('m-chup'); const c = chupDom(man, 3); w.classList.remove('m-chup'); return { src: c.toDataURL('image/png'), w: c.width, h: c.height }; } catch (e) { w.classList.remove('m-chup'); const c = D.createElement('canvas'); c.width = 10; c.height = 10; return { src: c.toDataURL('image/png'), w: 10, h: 10 }; } };
    vaoApp('comp');
  }
  /* bản 178: chụp một khối HTML (có công thức KaTeX) thành ảnh canvas bằng cách VẼ LẠI chữ / nét / nền (không cần html2canvas) */
  function chupDom(el, k) {
    const R = el.getBoundingClientRect(), c = D.createElement('canvas'); c.width = Math.ceil(R.width * k); c.height = Math.ceil(el.scrollHeight > R.height ? el.scrollHeight * k : R.height * k);
    const x = c.getContext('2d'); x.scale(k, k);
    const rgbaOk = v => v && !/rgba\(0, 0, 0, 0\)|transparent/.test(v);
    const nodes = [el, ...el.querySelectorAll('*')];
    for (const e of nodes) {
      if (e.closest('.katex-mathml')) continue;
      const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (e.tagName === 'svg') { const r = e.getBoundingClientRect(); let cl = r; for (let a = e.parentElement, i = 0; a && i < 4; a = a.parentElement, i++) if (getComputedStyle(a).overflow !== 'visible') { const q = a.getBoundingClientRect(); cl = { left: Math.max(r.left, q.left), top: Math.max(r.top, q.top), right: Math.min(r.right, q.right), bottom: Math.min(r.bottom, q.bottom) }; break; }
        const vb = (e.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number); if (vb.length !== 4) continue; const sx = r.width / vb[2], sy = r.height / vb[3], par = e.getAttribute('preserveAspectRatio') || ''; let s1 = sx, s2 = sy; if (/slice/.test(par)) s1 = s2 = Math.max(sx, sy);
        x.save(); x.beginPath(); x.rect(cl.left - R.left, cl.top - R.top, (cl.right - cl.left), (cl.bottom - cl.top)); x.clip(); x.translate(r.left - R.left - vb[0] * s1, r.top - R.top - vb[1] * s2); x.scale(s1, s2); x.fillStyle = cs.color;
        e.querySelectorAll('path').forEach(pth => x.fill(new Path2D(pth.getAttribute('d')))); x.restore(); continue; }
      if (e.closest('svg')) continue;
      const rects = cs.display === 'inline' ? [...e.getClientRects()] : [e.getBoundingClientRect()];
      rects.forEach(r => { const X = r.left - R.left, Y = r.top - R.top;
        if (rgbaOk(cs.backgroundColor)) { x.fillStyle = cs.backgroundColor; const rad = parseFloat(cs.borderTopLeftRadius) || 0; x.beginPath(); if (x.roundRect && rad) x.roundRect(X, Y, r.width, r.height, rad); else x.rect(X, Y, r.width, r.height); x.fill(); }
        [['Top', X, Y, r.width, 0], ['Bottom', X, Y + r.height, r.width, 0], ['Left', X, Y, 0, r.height], ['Right', X + r.width, Y, 0, r.height]].forEach(([s2, a, b, ww, hh]) => { const bw = parseFloat(cs['border' + s2 + 'Width']) || 0; if (!bw || cs['border' + s2 + 'Style'] === 'none' || !rgbaOk(cs['border' + s2 + 'Color'])) return; x.fillStyle = cs['border' + s2 + 'Color'];
          if (s2 === 'Top') x.fillRect(a, b, ww, bw); else if (s2 === 'Bottom') x.fillRect(a, b - bw, ww, bw); else if (s2 === 'Left') x.fillRect(a, b, bw, hh); else x.fillRect(a - bw, b, bw, hh); }); });
    }
    const tw = D.createTreeWalker(el, NodeFilter.SHOW_TEXT), rg = D.createRange(); let n;
    while ((n = tw.nextNode())) {
      const p = n.parentElement; if (!p || p.closest('.katex-mathml,svg')) continue; const cs = getComputedStyle(p); if (cs.visibility === 'hidden') continue;
      x.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; x.fillStyle = cs.color; x.textBaseline = 'alphabetic';
      const asc = x.measureText('Hg').fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
      const s = n.nodeValue; let run = '', rx = 0, rt = null;
      const xa = () => { if (run.trim()) x.fillText(run, rx, rt + asc); run = ''; };
      for (let i = 0; i < s.length; i++) { rg.setStart(n, i); rg.setEnd(n, i + 1); const r = rg.getBoundingClientRect(); if (!r.width && !r.height) continue;
        const X = r.left - R.left, T = r.top - R.top; if (rt == null || Math.abs(T - rt) > 1.5) { xa(); rx = X; rt = T; } run += s[i]; }
      xa();
    }
    return c;
  }
  function veManHinh(S, noi, kqEl) {      // chỉ màn hình LCD (biểu thức + kết quả) → ảnh dán lên trang
    const dong1 = (noi.innerText || noi.textContent || '').replace(/\s+/g, ' ').trim(), kqs = String(kqEl.innerText || kqEl.textContent || '').split('\n').map(t => t.replace(/\t/g, '   ').trim()).filter(Boolean).slice(0, 14);
    const m = D.createElement('canvas').getContext('2d'); m.font = '26px "Cambria Math","Times New Roman",serif'; const w1 = m.measureText(dong1).width; m.font = 'bold 34px "Cambria Math","Times New Roman",serif';
    const nhieu = kqs.length > 1, wk = Math.max(...kqs.map(t => { m.font = nhieu ? '24px "Cambria Math","Times New Roman",serif' : 'bold 34px "Cambria Math","Times New Roman",serif'; return m.measureText(t).width; }), 0);
    const R = Math.max(360, Math.min(900, Math.max(w1, wk) + 60)), H = 70 + (nhieu ? kqs.length * 32 + 10 : 54);
    return ve2x(R, H, x => {
      x.fillStyle = '#d9e2cc'; bo(x, 2, 2, R - 4, H - 4, 10); x.fill(); x.strokeStyle = '#4b5a3c'; x.lineWidth = 2.5; x.stroke();
      x.fillStyle = '#1d2b14'; x.font = 'bold 12px Arial'; x.textBaseline = 'top'; x.textAlign = 'left'; x.fillText((S.deg ? 'D' : 'R') + '      ' + CHE.find(c => c[0] === S.che)[1], 16, 10); x.textAlign = 'right'; x.fillText('Math ▲', R - 16, 10);
      x.textAlign = 'left'; x.font = '26px "Cambria Math","Times New Roman",serif'; x.fillText(dong1, 18, 30);
      x.textAlign = 'right'; if (nhieu) { x.font = '24px "Cambria Math","Times New Roman",serif'; kqs.forEach((t, i) => x.fillText(t, R - 18, 70 + i * 32)); }
      else { x.font = 'bold 34px "Cambria Math","Times New Roman",serif'; x.fillText(kqs[0] || '', R - 18, 70); }
    });
  }
  function canGon(n) { let k = 1, m = n; for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; } return { k, m }; }
  const phuc = z => Math.abs(z.im) < 1e-9 ? dep(z.re) : `${Math.abs(z.re) < 1e-12 ? '' : dep(z.re) + ' '}${z.im < 0 ? '−' : (Math.abs(z.re) < 1e-12 ? '' : '+')} ${dep(Math.abs(z.im))}i`.trim();
  function nghiemDT(h) {       // Durand–Kerner cho đa thức bậc ≤ 4
    const n = h.length - 1, a = h.map(v => v / h[0]); let z = Array.from({ length: n }, (_, i) => ({ re: Math.cos(0.4 + 2 * Math.PI * i / n) * 0.9 + 0.1, im: Math.sin(0.4 + 2 * Math.PI * i / n) * 0.9 }));
    const nhan = (p, q) => ({ re: p.re * q.re - p.im * q.im, im: p.re * q.im + p.im * q.re }), chia = (p, q) => { const d = q.re * q.re + q.im * q.im; return { re: (p.re * q.re + p.im * q.im) / d, im: (p.im * q.re - p.re * q.im) / d }; };
    const P = t => { let r = { re: 1, im: 0 }; for (let i = 1; i <= n; i++) r = { re: nhan(r, t).re + a[i], im: nhan(r, t).im }; return r; };
    for (let it = 0; it < 500; it++) { let max = 0; z = z.map((zi, i) => { let m = { re: 1, im: 0 }; z.forEach((zj, j) => { if (i !== j) m = nhan(m, { re: zi.re - zj.re, im: zi.im - zj.im }); }); const d = chia(P(zi), m); max = Math.max(max, Math.hypot(d.re, d.im)); return { re: zi.re - d.re, im: zi.im - d.im }; }); if (max < 1e-14) break; }
    z = z.map(t => { const r = { re: t.re, im: Math.abs(t.im) < 1e-9 ? 0 : t.im }; if (!r.im) { let x = r.re; for (let k = 0; k < 6; k++) { let p = 1, dp = 0; for (let i = 1; i <= n; i++) { dp = dp * x + p; p = p * x + a[i]; } if (dp) x -= p / dp; } r.re = x; } return r; });
    return z.sort((p, q) => (Math.abs(p.im) > 1e-9) - (Math.abs(q.im) > 1e-9) || p.re - q.re || p.im - q.im);
  }
  function gauss(A, B) { const n = A.length, M = A.map((r, i) => [...r, B[i]]);
    for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; if (Math.abs(M[p][c]) < 1e-12) return null; [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const k = M[r][c] / M[c][c]; for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j]; } }
    return M.map((r, i) => r[n] / r[i]); }
  function tichPhan(f, a, b) {      // Simpson thích nghi (chính xác cả khi có |…| gãy khúc) – dùng cho ∫ của máy tính
    const S0 = (a, b, fa, fm, fb) => (b - a) / 6 * (fa + 4 * fm + fb);
    const de = (a, b, fa, fm, fb, whole, eps, d) => { const m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2, flm = f(lm), frm = f(rm), L = S0(a, m, fa, flm, fm), R = S0(m, b, fm, frm, fb);
      if (d <= 0 || Math.abs(L + R - whole) <= 15 * eps) return L + R + (L + R - whole) / 15; return de(a, m, fa, flm, fm, L, eps / 2, d - 1) + de(m, b, fm, frm, fb, R, eps / 2, d - 1); };
    if (a === b) return 0; const n = 64, h = (b - a) / n; let t = 0;
    for (let i = 0; i < n; i++) { const x0 = a + i * h, x1 = x0 + h, f0 = f(x0), f1 = f(x1), fm = f((x0 + x1) / 2); t += de(x0, x1, f0, fm, f1, S0(x0, x1, f0, fm, f1), 1e-12, 40); }
    return t;
  }
  function simpson(f, a, b) { const N = 2000, h = (b - a) / N; let s = f(a) + f(b); for (let i = 1; i < N; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
  const daoHam = (f, x) => { const h = 1e-4; return (-f(x + 2 * h) + 8 * f(x + h) - 8 * f(x - h) + f(x - 2 * h)) / (12 * h); };
  function chiaDoi(g, a, b) { let fa = g(a); for (let i = 0; i < 80; i++) { const m = (a + b) / 2, fm = g(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; }
  function nghiemTren(f, a, b, N) {
    N = N || 1200; const r = [], h = (b - a) / N; let x0 = a, y0 = f(a);
    for (let i = 1; i <= N; i++) { const x1 = a + i * h, y1 = f(x1);
      if (isFinite(y0) && isFinite(y1)) { if (y0 === 0) r.push(x0); else if (y0 * y1 < 0) { const z = chiaDoi(f, x0, x1); if (Math.abs(f(z)) < 1e-6 * Math.max(1, Math.abs(y0), Math.abs(y1))) r.push(z); } }
      x0 = x1; y0 = y1; }
    if (isFinite(y0) && y0 === 0) r.push(b);
    // nghiệm kép (chạm trục): cực trị có |f| ≈ 0
    cucTri(f, a, b, N).forEach(c => { if (Math.abs(f(c.x)) < 1e-7 && !r.some(t => Math.abs(t - c.x) < 1e-5)) r.push(c.x); });
    return r.sort((p, q) => p - q).filter((v, i, m) => !i || Math.abs(v - m[i - 1]) > 1e-7);
  }
  function cucTri(f, a, b, N) {
    N = N || 1200; const g = x => daoHam(f, x), h = (b - a) / N, r = []; let x0 = a + h * 0.5, d0 = g(x0);
    for (let i = 1; i < N; i++) { const x1 = a + h * (i + 0.5), d1 = g(x1);
      if (isFinite(d0) && isFinite(d1) && d0 * d1 < 0) { const xc = chiaDoi(g, x0, x1), y = f(xc); if (isFinite(y) && Math.abs(f(xc - h) - y) < Math.abs(b - a) * 50) r.push({ x: xc, y, loai: d0 > 0 ? 'CĐ' : 'CT' }); }
      x0 = x1; d0 = d1; }
    return r;
  }

  /* ================= 5. ĐỒ THỊ Oxy ================= */
  /* bản 179: ảnh đồ thị để chép / kéo ra văn bản: vẽ lại ở độ phân giải 4×, nền trong suốt, cắt sát nét */
  function anhNet(Wc, Hc, veF) {
    const k = 4, c = D.createElement('canvas'); c.width = Wc * k; c.height = Hc * k; const x = c.getContext('2d'); veF(x, { k, trong: true });
    try { const d = x.getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
      for (let y = 0; y < c.height; y += 2) for (let xx = 0; xx < c.width; xx += 2) if (d[(y * c.width + xx) * 4 + 3] > 8) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 > x0 && y1 > y0) { const p = 6 * k; x0 = Math.max(0, x0 - p); y0 = Math.max(0, y0 - p); x1 = Math.min(c.width, x1 + p); y1 = Math.min(c.height, y1 + p);
        const c2 = D.createElement('canvas'); c2.width = x1 - x0; c2.height = y1 - y0; c2.getContext('2d').drawImage(c, -x0, -y0); return { src: c2.toDataURL('image/png'), w: c2.width / 2, h: c2.height / 2 }; } } catch (e) { }
    return { src: c.toDataURL('image/png'), w: c.width / 2, h: c.height / 2 };
  }
  W.CCAnhNet = anhNet;
  function doThi() {
    const w = cuaSo('cs174oxy', '📈 Đồ thị Oxy', 760); if (!w) return;
    const th = w.querySelector('.cs-than'); w.classList.add('oxy');
    th.innerHTML = `<div class="o-trai"><textarea spellcheck="false" placeholder="Mỗi dòng một đối tượng, ví dụ:\ny = x^3 - 3x + 1\ny = 2x - 1\nx = 2\nA(1; 2)"></textarea>
      <div class="o-nut"><button data-o="ve" class="chinh">▶ Vẽ</button><button data-o="tudong" title="Tự chọn khung nhìn để thấy rõ mọi điểm đặc biệt">⌖ Khung tự động</button><button data-o="11" title="Đơn vị trục x và y bằng nhau">1:1</button></div>
      <label class="o-ck"><input type="checkbox" data-o="db" checked> Điểm đặc biệt (giao trục, cực trị, giao điểm)</label><label class="o-ck"><input type="checkbox" data-o="luoi" checked> Lưới ô vuông</label><label class="o-ck"><input type="checkbox" data-o="nhanbt" checked> Nhãn biểu thức hàm số (phân thức viết dạng phân số)</label>
      <div class="o-to"><button data-o="to" title="Bật rồi bấm vào vùng cần tô">🪣 Tô vùng</button><input type="color" value="#22d1fd" data-o="mau"><label class="o-ck"><input type="checkbox" data-o="soc"> Kẻ sọc</label><button data-o="xoato">↺ Bỏ tô</button></div>
      <div class="o-kq"></div></div>
      <div class="o-phai"><canvas></canvas><div class="o-zoom"><button data-o="+">＋</button><button data-o="-">－</button></div><small>Kéo đồ thị để dời trục · lăn chuột / chụm 2 ngón để phóng to</small></div>`;
    const ta = th.querySelector('textarea'), cv = th.querySelector('canvas'), kqEl = th.querySelector('.o-kq');
    ta.value = 'y = x^3 - 3x + 1';
    const Wc = 520, Hc = 420; cv.width = Wc * 2; cv.height = Hc * 2; cv.style.width = Wc + 'px'; cv.style.height = Hc + 'px';
    const S = { ds: [], v: { x0: -5, x1: 5, y0: -4, y1: 4 }, vung: [], to: false, kq: [] };
    function docVao() {
      const ds = []; let mi = 0;
      ta.value.split('\n').forEach(dong => { const s = dong.trim(); if (!s) return; let m;
        if ((m = /^([A-Z][′']?)\s*\((.+)\)$/.exec(s))) { const p = m[2].split(/;|,(?=\s)/); if (p.length !== 2) throw Error('Điểm viết dạng A(1; 2)'); ds.push({ k: 'd', ten: m[1], x: tinh(p[0]), y: tinh(p[1]) }); return; }
        if ((m = /^x\s*=\s*([^xy]+)$/.exec(s))) { ds.push({ k: 'x', a: tinh(m[1]), nhan: s, mau: MAU[mi++ % MAU.length] }); return; }
        m = /^(?:y|[a-zA-Z]\s*\(\s*x\s*\))\s*=\s*(.+)$/.exec(s); const bt = m ? m[1] : s, f0 = dich(bt);
        ds.push({ k: 'y', f: x => { try { return f0({ x }); } catch (e) { return NaN; } }, nhan: m ? s : 'y = ' + s, mau: MAU[mi++ % MAU.length] }); });
      S.ds = ds;
    }
    const X = x => (x - S.v.x0) / (S.v.x1 - S.v.x0) * Wc, Y = y => Hc - (y - S.v.y0) / (S.v.y1 - S.v.y0) * Hc;
    const nguocX = px => S.v.x0 + px / Wc * (S.v.x1 - S.v.x0), nguocY = py => S.v.y0 + (Hc - py) / Hc * (S.v.y1 - S.v.y0);
    const buoc = r => { const t = r / 10, p = Math.pow(10, Math.floor(Math.log10(t))), m = t / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; };
    function diemDB() {     // điểm đặc biệt trong khung đang xem
      const out = [], { x0, x1 } = S.v, fs = S.ds.filter(o => o.k === 'y');
      fs.forEach(o => {
        nghiemTren(o.f, x0, x1, 900).forEach(x => out.push({ x, y: 0, mau: o.mau, loai: 'g' }));
        if (x0 < 0 && x1 > 0 && isFinite(o.f(0))) out.push({ x: 0, y: o.f(0), mau: o.mau, loai: 'g' });
        cucTri(o.f, x0, x1, 900).forEach(c => out.push({ x: c.x, y: c.y, mau: o.mau, loai: c.loai }));
      });
      for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) nghiemTren(x => fs[i].f(x) - fs[j].f(x), x0, x1, 900).forEach(x => out.push({ x, y: fs[i].f(x), mau: '#111', loai: 'gd' }));
      S.ds.filter(o => o.k === 'x').forEach(l => fs.forEach(o => { const y = o.f(l.a); if (isFinite(y)) out.push({ x: l.a, y, mau: '#111', loai: 'gd' }); }));
      const kq = []; out.forEach(p => { if (!kq.some(q => Math.abs(q.x - p.x) < 1e-6 && Math.abs(q.y - p.y) < 1e-6)) kq.push(p); });
      return kq;
    }
    function khungTuDong() {
      try { docVao(); } catch (e) { kqEl.innerHTML = `<span class="loi">${esc(e.message)}</span>`; return; }
      const xs = [0], ys = [0], fs = S.ds.filter(o => o.k === 'y');
      fs.forEach(o => { nghiemTren(o.f, -20, 20, 2000).forEach(x => xs.push(x)); cucTri(o.f, -20, 20, 2000).forEach(c => { xs.push(c.x); ys.push(c.y); }); const y0 = o.f(0); if (isFinite(y0)) ys.push(y0); });
      S.ds.forEach(o => { if (o.k === 'x') xs.push(o.a); if (o.k === 'd') { xs.push(o.x); ys.push(o.y); } });
      let a = Math.min(...xs), b = Math.max(...xs); if (b - a < 4) { const c = (a + b) / 2; a = c - 2; b = c + 2; } const mx = (b - a) * 0.3 + 0.5; a -= mx; b += mx;
      // giao điểm giữa các đồ thị cũng là điểm đặc biệt
      for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) nghiemTren(x => fs[i].f(x) - fs[j].f(x), a, b, 1500).forEach(x => ys.push(fs[i].f(x)));
      S.ds.filter(o => o.k === 'x').forEach(l => fs.forEach(o => { const y = o.f(l.a); if (isFinite(y)) ys.push(y); }));
      if (ys.length < 3) fs.forEach(o => { for (let i = 0; i <= 200; i++) { const y = o.f(a + (b - a) * i / 200); if (isFinite(y) && Math.abs(y) < 1e6) ys.push(y); } });
      ys.sort((p, q) => p - q); const ly = ys.length > 30 ? [ys[Math.floor(ys.length * 0.04)], ys[Math.floor(ys.length * 0.96)]] : [ys[0], ys[ys.length - 1]];
      let c = Math.min(ly[0], 0), d = Math.max(ly[1], 0); if (d - c < 3) { const m = (c + d) / 2; c = m - 1.5; d = m + 1.5; } const my = (d - c) * 0.25 + 0.5;
      S.v = { x0: a, x1: b, y0: c - my, y1: d + my };
      // ưu tiên tỉ lệ 1:1 nếu không méo quá
      const kx = (b - a) / Wc, ky = (S.v.y1 - S.v.y0) / Hc; if (ky / kx < 1.8 && kx / ky < 1.8) motMot();
      ve();
    }
    function motMot() { const k = (S.v.x1 - S.v.x0) / Wc, cy = (S.v.y0 + S.v.y1) / 2, ky = (S.v.y1 - S.v.y0) / Hc;
      if (ky > k) { const cx = (S.v.x0 + S.v.x1) / 2, r = ky * Wc / 2; S.v.x0 = cx - r; S.v.x1 = cx + r; } else { S.v.y0 = cy - k * Hc / 2; S.v.y1 = cy + k * Hc / 2; } }
    function rao(x, w2) {    // vẽ các đường biên lên x (toạ độ CSS px)
      x.lineWidth = w2; x.strokeStyle = '#000'; x.beginPath(); x.rect(0, 0, Wc, Hc); x.stroke();
      if (S.v.y0 < 0 && S.v.y1 > 0) { x.beginPath(); x.moveTo(0, Y(0)); x.lineTo(Wc, Y(0)); x.stroke(); }
      if (S.v.x0 < 0 && S.v.x1 > 0) { x.beginPath(); x.moveTo(X(0), 0); x.lineTo(X(0), Hc); x.stroke(); }
      S.ds.forEach(o => { if (o.k === 'x') { x.beginPath(); x.moveTo(X(o.a), 0); x.lineTo(X(o.a), Hc); x.stroke(); } if (o.k === 'y') duong(x, o.f); });
    }
    function duong(x, f) { x.beginPath(); let co = false, py = 0; const N = Wc * 2;
      for (let i = 0; i <= N; i++) { const px = i / 2, y = f(nguocX(px)), sy = Y(y);
        if (!isFinite(sy) || sy < -Hc * 5 || sy > Hc * 6 || (co && Math.abs(sy - py) > Hc * 1.2)) { co = false; py = sy; continue; }
        if (co) x.lineTo(px, sy); else x.moveTo(px, sy); co = true; py = sy; }
      x.stroke(); }
    function matNa(vg) {     // tô loang từ điểm hạt giống → mặt nạ + diện tích gần đúng
      const c = D.createElement('canvas'); c.width = Wc; c.height = Hc; const x = c.getContext('2d'); rao(x, 2);
      const d = x.getImageData(0, 0, Wc, Hc).data, M = new Uint8Array(Wc * Hc), sx = Math.round(X(vg.x)), sy = Math.round(Y(vg.y));
      if (sx < 1 || sy < 1 || sx >= Wc - 1 || sy >= Hc - 1) return null; const chan = i => d[i * 4 + 3] > 40;
      if (chan(sy * Wc + sx)) return null; const st = [sy * Wc + sx]; let n = 0;
      while (st.length) { const i = st.pop(); if (M[i] || chan(i)) continue; M[i] = 1; n++; const px = i % Wc; if (px > 0) st.push(i - 1); if (px < Wc - 1) st.push(i + 1); if (i >= Wc) st.push(i - Wc); if (i < Wc * (Hc - 1)) st.push(i + Wc); }
      return { M, S: n * ((S.v.x1 - S.v.x0) / Wc) * ((S.v.y1 - S.v.y0) / Hc) };
    }
    function ve(xc, op) {      // bản 179: ve(ctx, {k, trong}) → vẽ nét ở độ phân giải cao, NỀN TRONG SUỐT (để chép / kéo ra văn bản)
      if (!(xc && xc.setTransform)) { xc = null; op = null; } const x = xc || cv.getContext('2d'), kk = op ? op.k : 2; x.setTransform(kk, 0, 0, kk, 0, 0); if (!op || !op.trong) { x.fillStyle = '#fff'; x.fillRect(0, 0, Wc, Hc); }
      const bx = buoc(S.v.x1 - S.v.x0), by = buoc(S.v.y1 - S.v.y0), luoi = th.querySelector('[data-o=luoi]').checked && !(op && op.trong);
      if (luoi) { x.strokeStyle = '#e3e9f2'; x.lineWidth = 1; x.beginPath(); for (let v = Math.ceil(S.v.x0 / bx) * bx; v <= S.v.x1; v += bx) { x.moveTo(X(v), 0); x.lineTo(X(v), Hc); } for (let v = Math.ceil(S.v.y0 / by) * by; v <= S.v.y1; v += by) { x.moveTo(0, Y(v)); x.lineTo(Wc, Y(v)); } x.stroke(); }
      // vùng tô
      const vk = []; S.vung.forEach((vg, i) => { const m = matNa(vg); if (!m) return; vk.push(`Vùng ${i + 1}: S ≈ ${so(m.S, 3)} (đvdt)`);
        const c = D.createElement('canvas'); c.width = Wc; c.height = Hc; const cx = c.getContext('2d'), im = cx.createImageData(Wc, Hc), r = parseInt(vg.mau.slice(1, 3), 16), g = parseInt(vg.mau.slice(3, 5), 16), b = parseInt(vg.mau.slice(5, 7), 16);
        for (let j = 0; j < m.M.length; j++) if (m.M[j]) { const px = j % Wc, py = (j / Wc) | 0; if (vg.soc && ((px + py) % 9) > 1.5) continue; im.data[j * 4] = r; im.data[j * 4 + 1] = g; im.data[j * 4 + 2] = b; im.data[j * 4 + 3] = vg.soc ? 230 : 110; }
        cx.putImageData(im, 0, 0); x.drawImage(c, 0, 0, Wc, Hc); });
      // trục
      x.strokeStyle = NAVY; x.fillStyle = NAVY; x.lineWidth = 1.4; const oy = Math.max(0, Math.min(Hc, Y(0))), ox = Math.max(0, Math.min(Wc, X(0)));
      x.beginPath(); x.moveTo(0, oy); x.lineTo(Wc - 2, oy); x.moveTo(ox, Hc); x.lineTo(ox, 2); x.stroke();
      x.beginPath(); x.moveTo(Wc - 1, oy); x.lineTo(Wc - 11, oy - 4); x.lineTo(Wc - 11, oy + 4); x.fill(); x.beginPath(); x.moveTo(ox, 1); x.lineTo(ox - 4, 11); x.lineTo(ox + 4, 11); x.fill();
      x.font = 'italic 15px "Times New Roman",serif'; x.fillText('x', Wc - 12, oy + (oy > Hc - 20 ? -8 : 17)); x.fillText('y', ox + (ox > Wc - 20 ? -14 : 8), 14);
      x.font = '12px "Times New Roman",serif'; x.textAlign = 'center';
      for (let v = Math.ceil(S.v.x0 / bx) * bx; v <= S.v.x1; v += bx) { if (Math.abs(v) < bx / 2) continue; const px = X(v); if (px < 8 || px > Wc - 18) continue; x.beginPath(); x.moveTo(px, oy - 3); x.lineTo(px, oy + 3); x.stroke(); nhanTrang(x, so(v, 3), px, oy + (oy > Hc - 18 ? -6 : 15)); }
      x.textAlign = 'right';
      for (let v = Math.ceil(S.v.y0 / by) * by; v <= S.v.y1; v += by) { if (Math.abs(v) < by / 2) continue; const py = Y(v); if (py < 18 || py > Hc - 8) continue; x.beginPath(); x.moveTo(ox - 3, py); x.lineTo(ox + 3, py); x.stroke(); nhanTrang(x, so(v, 3), ox - 6, py + 4, ox < 30 ? 'left' : 'right'); }
      if (S.v.x0 < 0 && S.v.x1 > 0 && S.v.y0 < 0 && S.v.y1 > 0) { x.textAlign = 'right'; x.font = 'italic 13px "Times New Roman",serif'; nhanTrang(x, 'O', X(0) - 4, Y(0) + 14, 'right'); }
      // đồ thị
      S.ds.forEach(o => { x.strokeStyle = o.mau; x.lineWidth = 2.2; x.lineJoin = x.lineCap = 'round';
        if (o.k === 'y') duong(x, o.f); else if (o.k === 'x') { x.beginPath(); x.moveTo(X(o.a), 0); x.lineTo(X(o.a), Hc); x.stroke(); } });
      // nhãn đồ thị
      const hop = []; x.font = 'italic 14px "Times New Roman",serif';
      const coNhan = !th.querySelector('[data-o=nhanbt]') || th.querySelector('[data-o=nhanbt]').checked;
      if (coNhan) S.ds.forEach(o => { if (o.k !== 'y' && o.k !== 'x') return; if (o.k === 'x') { if (W.CC181) W.CC181.veCT(x, o.nhan, X(o.a) + 5, 18, { fs: 15, mau: o.mau }); return; } for (let t = 0.92; t > 0.3; t -= 0.04) { const xv = S.v.x0 + (S.v.x1 - S.v.x0) * t, py = Y(o.f(xv)); if (py > 30 && py < Hc - 30) { x.fillStyle = o.mau; x.textAlign = 'right'; if (W.CC181) W.CC181.veCT(x, o.nhan, X(xv) - 6, py - 10, { fs: 15, al: 'right', mau: o.mau }); else nhanTrang(x, o.nhan, X(xv) - 6, py - 8, 'right', o.mau); break; } } });
      // điểm đặc biệt
      S.kq = [];
      if (th.querySelector('[data-o=db]').checked) diemDB().forEach(p => { const px = X(p.x), py = Y(p.y); if (px < 0 || px > Wc || py < 0 || py > Hc) return;
        if (p.loai === 'CĐ' || p.loai === 'CT') { x.setLineDash([4, 3]); x.strokeStyle = '#607d8b'; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px, Y(0)); x.moveTo(px, py); x.lineTo(X(0), py); x.stroke(); x.setLineDash([]); }
        x.fillStyle = p.mau; x.beginPath(); x.arc(px, py, 3.6, 0, 7); x.fill();
        const t = `(${dep(p.x, true)}; ${dep(p.y, true)})`; S.kq.push((p.loai === 'CĐ' ? 'Cực đại ' : p.loai === 'CT' ? 'Cực tiểu ' : p.loai === 'gd' ? 'Giao điểm ' : 'Giao trục ') + t);
        x.font = '12px "Times New Roman",serif'; const tw = x.measureText(t).width; let lx = px + 6, ly = py + (p.loai === 'CT' ? 16 : -7); if (lx + tw > Wc - 4) lx = px - 6 - tw;
        if (!hop.some(h => lx < h[0] + h[2] && lx + tw > h[0] && ly - 11 < h[1] && ly > h[1] - 11)) { hop.push([lx, ly, tw]); x.textAlign = 'left'; nhanTrang(x, t, lx, ly, 'left', '#111'); } });
      S.ds.filter(o => o.k === 'd').forEach(p => { const px = X(p.x), py = Y(p.y); x.fillStyle = '#111'; x.beginPath(); x.arc(px, py, 3.6, 0, 7); x.fill(); x.font = 'italic 14px "Times New Roman",serif'; x.textAlign = 'left'; nhanTrang(x, `${p.ten}(${dep(p.x)}; ${dep(p.y)})`, px + 6, py - 7, 'left', '#111'); });
      kqEl.innerHTML = [...S.kq, ...vk].map(esc).join('<br>');
    }
    function nhanTrang(x, t, px, py, al, mau) { x.save(); if (al) x.textAlign = al; x.lineWidth = 3.5; x.strokeStyle = 'rgba(255,255,255,.92)'; x.lineJoin = 'round'; x.strokeText(t, px, py); x.fillStyle = mau || NAVY; x.fillText(t, px, py); x.restore(); }
    const chay = () => { try { docVao(); ve(); } catch (e) { kqEl.innerHTML = `<span class="loi">${esc(e.message)}</span>`; } };
    th.addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; const k = b.dataset.o;
      if (k === 've') chay(); else if (k === 'tudong') khungTuDong(); else if (k === '11') { motMot(); ve(); }
      else if (k === '+' || k === '-') { phong(k === '+' ? 0.7 : 1.4, Wc / 2, Hc / 2); }
      else if (k === 'to') { S.to = !S.to; b.classList.toggle('on', S.to); cv.style.cursor = S.to ? 'crosshair' : 'grab'; if (S.to) CTX.toast('Bấm vào vùng cần tô (vùng giới hạn bởi đồ thị, trục, đường x = a).'); }
      else if (k === 'xoato') { S.vung = []; ve(); }
      else if (k === 'db' || k === 'luoi' || k === 'nhanbt') ve(); });
    function phong(k, px, py) { const cx = nguocX(px), cy = nguocY(py); S.v = { x0: cx + (S.v.x0 - cx) * k, x1: cx + (S.v.x1 - cx) * k, y0: cy + (S.v.y0 - cy) * k, y1: cy + (S.v.y1 - cy) * k }; ve(); }
    // kéo dời trục / chụm phóng to / bấm tô vùng
    const ngon = new Map(); let keo = null, d0 = 0, hen = 0;
    const toaDo = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * Wc / r.width, (e.clientY - r.top) * Hc / r.height]; };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ngon.set(e.pointerId, toaDo(e));
      if (S.to) { const [px, py] = toaDo(e); S.vung.push({ x: nguocX(px), y: nguocY(py), mau: th.querySelector('[data-o=mau]').value, soc: th.querySelector('[data-o=soc]').checked }); ve(); return; }
      if (ngon.size === 1) keo = { p: toaDo(e), v: Object.assign({}, S.v) }; else { const [a, b] = [...ngon.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); keo = null; } });
    cv.addEventListener('pointermove', e => { if (!ngon.has(e.pointerId)) return; ngon.set(e.pointerId, toaDo(e));
      if (ngon.size === 2 && d0) { const [a, b] = [...ngon.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > 0) { phong(d0 / d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); d0 = d; } return; }
      if (!keo) return; const [px, py] = toaDo(e), dx = (px - keo.p[0]) / Wc * (keo.v.x1 - keo.v.x0), dy = (py - keo.p[1]) / Hc * (keo.v.y1 - keo.v.y0);
      S.v = { x0: keo.v.x0 - dx, x1: keo.v.x1 - dx, y0: keo.v.y0 + dy, y1: keo.v.y1 + dy }; cancelAnimationFrame(hen); hen = requestAnimationFrame(ve); });
    const tha = e => { ngon.delete(e.pointerId); if (ngon.size < 2) d0 = 0; keo = null; };
    cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
    cv.addEventListener('wheel', e => { e.preventDefault(); const [px, py] = toaDo(e); phong(e.deltaY > 0 ? 1.15 : 0.87, px, py); }, { passive: false });
    w._anh = () => anhNet(Wc, Hc, (x, op) => ve(x, op));
    khungTuDong();
  }

  /* ================= 6. KHÔNG GIAN Oxyz ================= */
  const v3 = { tru: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cong: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], nhan: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
    vo: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], co: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dai: a => Math.hypot(a[0], a[1], a[2]) };
  function nguyen(arr) {     // nhân để các hệ số thành số nguyên tối giản (nếu được)
    let L = 1; for (const v of arr) { const f = phanSo(v, 1000, 1e-9); if (!f) return arr; L = L * f[1] / gcd(L, f[1]); if (L > 1e6) return arr; }
    let a = arr.map(v => Math.round(v * L)); const g = a.reduce((s, v) => gcd(s, v), 0) || 1; a = a.map(v => v / g); const dau = a.find(v => v !== 0); return dau < 0 ? a.map(v => -v) : a;
  }
  const vt = a => `(${a.map(v => dep(v)).join('; ')})`;
  function ptMp(n, d) { const h = nguyen([...n, d]), t = ['x', 'y', 'z', '']; let s = '';
    h.forEach((c, i) => { if (Math.abs(c) < 1e-12) return; const ab = Math.abs(c), so0 = typeof c === 'number' && Number.isInteger(c) ? String(ab) : dep(ab); s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + (i < 3 && ab === 1 ? '' : so0) + t[i]; });
    return (s || '0') + ' = 0'; }
  function oxyz() {
    const w = cuaSo('cs174oxyz', '🧊 Không gian Oxyz', 820); if (!w) return;
    const th = w.querySelector('.cs-than'); w.classList.add('oxy');
    th.innerHTML = `<div class="o-trai"><textarea spellcheck="false"></textarea>
      <div class="o-nut"><button data-z="ve" class="chinh">▶ Vẽ & tính</button><button data-z="goc" title="Về góc nhìn SGK">⟲ Góc SGK</button><button data-z="mau" title="Xem cú pháp mẫu">❔ Cú pháp</button></div>
      <div class="o-nut"><button data-z="datkq" title="Đặt bảng kết quả lên trang">📌 Đặt kết quả</button></div>
      <div class="o-kq"></div></div>
      <div class="o-phai"><canvas></canvas><div class="o-zoom"><button data-z="+">＋</button><button data-z="-">－</button></div><small>Kéo để xoay · lăn chuột / chụm để phóng to</small></div>`;
    const MAU_VAO = 'A(1; 2; 3)\nB(3; 0; -1)\nC(0; 3; 1)\nI(1; 1; 1)\n(P): A, B, C\nd: A, (1; -1; 2)\n(S): I, 3';
    const ta = th.querySelector('textarea'), cv = th.querySelector('canvas'), kqEl = th.querySelector('.o-kq'); ta.value = MAU_VAO;
    const Wc = 520, Hc = 460; cv.width = Wc * 2; cv.height = Hc * 2; cv.style.width = Wc + 'px'; cv.style.height = Hc + 'px';
    const S = { az: 25 * Math.PI / 180, el: 18 * Math.PI / 180, k: 1, P: {}, ob: [], kq: [] };
    const tachTren = s => { const r = []; let d = 0, c = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { r.push(c.trim()); c = ''; } else c += ch; } if (c.trim()) r.push(c.trim()); return r; };
    const PHAY = s => { const t = String(s).trim(); if (t.includes(';')) return t; return (t.match(/,/g) || []).length === 2 ? t.replace(/,/g, ';') : t; };
    const vec = s => { const m = /^\(?\s*([^;]+);([^;]+);([^;)]+)\)?$/.exec(PHAY(String(s).replace(/^[a-z→⃗]*\s*=\s*/i, ''))); if (!m) return null; return [tinh(m[1]), tinh(m[2]), tinh(m[3])]; };
    const diem = s => { s = String(s).trim(); if (S.P[s]) return S.P[s]; const m = /^[A-Z][′']?\d?\s*(\(.+\))$/.exec(s); return vec(m ? m[1] : s); };
    const coT = s => /(^|[^a-zA-Z])t([^a-zA-Z]|$)/.test(s.replace(/tâm|tan|cot|sqrt|abs/g, ''));
    const tachPT = s => { const r = []; let d = 0, c = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if ((ch === ';' || ch === '\n') && !d) { r.push(c.trim()); c = ''; } else c += ch; } if (c.trim()) r.push(c.trim()); return r.filter(Boolean); };
    function phanTich(eq) {      // "vế trái = vế phải" → {loai:'mp', n, d} | {loai:'cau', I, R}
      const k = eq.indexOf('='); const l = eq.slice(0, k), r = eq.slice(k + 1), f0 = dich(`(${l})-(${r})`), f = (x, y, z) => f0({ x, y, z }), e = f(0, 0, 0);
      const t = [0, 1, 2].map(i => { const u = [0, 0, 0]; u[i] = 1; const p = f(...u), q = f(...u.map(v => -v)); return { a: (p + q - 2 * e) / 2, b: (p - q) / 2 }; });
      const thu = [1.3, -0.7, 2.1], du = f(...thu) - (e + t.reduce((s, o, i) => s + o.b * thu[i] + o.a * thu[i] * thu[i], 0));
      if (Math.abs(du) > 1e-7) throw Error('phương trình có tích chéo (xy, yz…) hoặc không phải bậc 1 / bậc 2 – kiểm tra lại');
      if (t.every(o => Math.abs(o.a) < 1e-12)) { const n = t.map(o => o.b); if (v3.dai(n) < 1e-12) throw Error('phương trình không chứa x, y, z'); return { loai: 'mp', n, d: e }; }
      const a = t[0].a; if (t.some(o => Math.abs(o.a - a) > 1e-9)) throw Error(`không phải mặt cầu: hệ số của x², y², z² phải bằng nhau (đang là ${t.map(o => so(o.a)).join('; ')}) – thầy cô xem có gõ nhầm, ví dụ x^2 hai lần?`);
      const I = t.map(o => -o.b / (2 * a)), R2 = v3.vo(I, I) - e / a; if (R2 <= 1e-12) throw Error('phương trình không phải mặt cầu (R² ≤ 0)'); return { loai: 'cau', I, R: Math.sqrt(R2) };
    }
    function dtHaiMp(m1, m2) {      // giao tuyến 2 mặt phẳng
      const u = v3.co(m1.n, m2.n); if (v3.dai(u) < 1e-12) throw Error('2 mặt phẳng song song – không có giao tuyến');
      const A = gauss([m1.n, m2.n, u], [-m1.d, -m2.d, 0]); return { A, u };
    }
    const MP_TRUC = { oxy: { n: [0, 0, 1], d: 0 }, oyz: { n: [1, 0, 0], d: 0 }, oxz: { n: [0, 1, 0], d: 0 }, ozx: { n: [0, 1, 0], d: 0 } };
    function docVao() {
      S.P = {}; S.ob = []; const loi = [], dem = { d: 0, P: 0, S: 0 };
      const themDt = (ten, A, u) => { if (!A || !u || v3.dai(u) < 1e-12) throw Error('chưa xác định được đường thẳng'); S.ob.push({ k: 'dt', ten: ten || tenMoi('d'), A, u }); };
      const coTen = t => S.ob.some(o => o.ten === t), tenMoi = (c, bao) => { let t; do { t = bao ? `(${c}${++dem[c]})` : c + (++dem[c]); } while (coTen(t)); return t; };
      const themMp = (ten, n, d) => S.ob.push({ k: 'mp', ten: ten ? `(${ten})` : tenMoi('P', 1), n, d });
      const themCau = (ten, I, R, tenI) => S.ob.push({ k: 'cau', ten: ten ? `(${ten})` : tenMoi('S', 1), I, R, tenI });
      ta.value.split('\n').forEach((dong, so0) => { let s = dong.trim().replace(/[−–]/g, '-').replace(/：/g, ':'); if (!s || /^\/\//.test(s)) return; let m;
        try {
          // điểm: A(1; 2; 3) · A = (1, 2, 3)
          if ((m = /^([A-Z][′']?\d?)\s*=?\s*\((.+)\)$/.exec(s)) && !/[xyz]/.test(m[2])) { const p = vec('(' + m[2] + ')'); if (!p) throw Error('điểm viết dạng A(1; 2; 3)'); S.P[m[1]] = p; return; }
          let ten = '', ve0 = s;
          if ((m = /^\(?([A-Za-zΔα-ωα-ω][′'\w]*)\)?\s*:\s*(.+)$/.exec(s))) { ten = m[1]; ve0 = m[2].trim(); }
          const mt = MP_TRUC[ve0.replace(/[()\s]/g, '').toLowerCase()]; if (mt) { themMp(ten || ve0.replace(/[()\s]/g, ''), mt.n, mt.d); return; }
          const laCauTen = /tâm|đường\s*kính|bán\s*kính/i.test(ve0), soBang = laCauTen ? 0 : (ve0.match(/=/g) || []).length;
          // đường thẳng tham số: x = 1 + 2t; y = 2 - t; z = 3t
          if (soBang >= 2 && coT(ve0)) { const ps = tachPT(ve0.replace(/,(?=\s*[xyz]\s*=)/g, ';')), g = {};
            ps.forEach(p => { const mm = /^\s*([xyz])\s*=\s*(.+)$/.exec(p); if (mm) g[mm[1]] = dich(mm[2]); });
            if (!g.x || !g.y || !g.z) throw Error('đường thẳng tham số viết: x = …t; y = …t; z = …t');
            const P0 = ['x', 'y', 'z'].map(c => g[c]({ t: 0 })), P1 = ['x', 'y', 'z'].map(c => g[c]({ t: 1 })), P2 = ['x', 'y', 'z'].map(c => g[c]({ t: 2 })), u = v3.tru(P1, P0);
            if (v3.dai(v3.tru(v3.tru(P2, P0), v3.nhan(u, 2))) > 1e-9) throw Error('x, y, z phải là biểu thức bậc nhất theo t'); themDt(ten, P0, u); return; }
          // 2 phương trình tách bởi ";" (hoặc ",") → giao tuyến 2 mặt phẳng
          if (soBang === 2 && /[;,]/.test(ve0.replace(/\([^)]*\)/g, ''))) { const ps = tachPT(ve0.replace(/,(?![^(]*\))/g, ';')); if (ps.length === 2) { const a = phanTich(ps[0]), b = phanTich(ps[1]); if (a.loai !== 'mp' || b.loai !== 'mp') throw Error('giao tuyến cần 2 phương trình mặt phẳng'); const r = dtHaiMp(a, b); themDt(ten, r.A, r.u); return; } }
          // chính tắc: (x-1)/2 = (y+1)/3 = (z-2)/(-1)
          if (soBang >= 2) { const ps = ve0.split('='); const m1 = phanTich(ps[0] + '=' + ps[1]), m2 = phanTich(ps[1] + '=' + ps[2]); if (m1.loai !== 'mp' || m2.loai !== 'mp') throw Error('phương trình chính tắc phải bậc nhất'); const r = dtHaiMp(m1, m2); themDt(ten, r.A, r.u); return; }
          // 1 phương trình: mặt phẳng (tổng quát, đoạn chắn…) hoặc mặt cầu
          if (soBang === 1) { const r = phanTich(ve0); if (r.loai === 'mp') themMp(ten, r.n, r.d); else themCau(ten, r.I, r.R); return; }
          if (!ten && !laCauTen) throw Error('chưa hiểu dòng này – xem ❔ Cú pháp');
          // mặt cầu: tâm I(1;2;3), R = 3 · I, 3 · I, A · đường kính AB
          let mm;
          if ((mm = /^đường\s*kính\s*([A-Z][′']?)([A-Z][′']?)$/i.exec(ve0))) { const A = S.P[mm[1]], B = S.P[mm[2]]; if (!A || !B) throw Error('chưa có điểm ' + mm[1] + ', ' + mm[2]); themCau(ten, v3.nhan(v3.cong(A, B), 0.5), v3.dai(v3.tru(B, A)) / 2); return; }
          if (laCauTen || /^[SC]/.test(ten)) { const v1 = ve0.replace(/tâm/ig, '').replace(/bán\s*kính|R\s*=/ig, ',').replace(/\s+/g, ' ');
            const ps = tachTren(v1).filter(Boolean); let I = null, tenI = '';
            const mI = /^([A-Z][′']?)\s*(\(.+\))?$/.exec(ps[0] || ''); if (mI) { tenI = mI[1]; if (mI[2]) { I = vec(mI[2]); S.P[tenI] = I; } else I = S.P[tenI]; } else I = vec(ps[0]);
            if (!I) throw Error('mặt cầu viết: (S): tâm I(1; 2; 3), R = 3'); const q = ps[1] && S.P[ps[1].trim()];
            const R = q ? v3.dai(v3.tru(q, I)) : tinh(ps[1] || ''); if (!(R > 0)) throw Error('bán kính phải dương'); themCau(ten, I, R, tenI); return; }
          const ps = tachTren(ve0);
          if (/^[dΔa-z]/.test(ten)) { let A, u;
            if (ps.length === 1 && /^[A-Z][′']?[A-Z][′']?$/.test(ps[0])) { const [a, b] = ps[0].match(/[A-Z][′']?/g); A = S.P[a]; u = A && S.P[b] && v3.tru(S.P[b], A); }
            else { A = diem(ps[0]); const q = diem(ps[1]); u = S.P[(ps[1] || '').trim()] ? v3.tru(q, A) : q; }
            if (!A || !u) throw Error('đường thẳng: d: A, B · d: AB · d: A, (1; 2; 3) · x = 1 + 2t; y = …; z = … · (x-1)/2 = (y+1)/3 = z/(-1)'); themDt(ten, A, u); return; }
          if (ps.length === 3) { const [A, B, C] = ps.map(diem); if (!A || !B || !C) throw Error('chưa có điểm'); const n = v3.co(v3.tru(B, A), v3.tru(C, A)); if (v3.dai(n) < 1e-12) throw Error('3 điểm thẳng hàng'); themMp(ten, n, -v3.vo(n, A)); return; }
          if (ps.length === 2) { const A = diem(ps[0]), n = vec(ps[1]); if (!A || !n) throw Error('mặt phẳng: (P): A, B, C · (P): A, (n1; n2; n3) · 2x - y + z - 3 = 0 · x/3 + y/4 + z/4 = 1'); themMp(ten, n, -v3.vo(n, A)); return; }
          throw Error('chưa hiểu dòng này – xem ❔ Cú pháp');
        } catch (e) { loi.push(`Dòng ${so0 + 1}: ${e.message}`); } });
      return loi;
    }
    function tinhKQ() {
      const L = [], P = S.P, ob = S.ob;
      ob.forEach(o => {
        if (o.k === 'mp') L.push(`${o.ten}: ${ptMp(o.n, o.d)}  · VTPT n = ${vt(nguyen(o.n))}`);
        if (o.k === 'dt') { const u = nguyen(o.u), A = o.A, tp = i => { const a0 = Math.abs(A[i]) < 1e-12 ? '' : dep(A[i]), c = u[i], k = Math.abs(c) === 1 ? '' : dep(Math.abs(c)); if (Math.abs(c) < 1e-12) return a0 || '0'; return a0 ? `${a0} ${c < 0 ? '−' : '+'} ${k}t` : `${c < 0 ? '−' : ''}${k}t`; };
          L.push(`${o.ten}: x = ${tp(0)}; y = ${tp(1)}; z = ${tp(2)}  · VTCP u = ${vt(u)}`); }
        if (o.k === 'cau') L.push(`${o.ten}: tâm ${o.tenI || 'I'}${vt(o.I)}, R = ${deps(o.R)}  ·  ${o.I.map((c, i) => `(${'xyz'[i]}${c ? (c > 0 ? ' − ' : ' + ') + dep(Math.abs(c)) : ''})²`.replace(/\((\w)\)²/, '$1²')).join(' + ')} = ${dep(o.R * o.R)}`);
      });
      // khoảng cách điểm – mặt phẳng
      ob.filter(o => o.k === 'mp').forEach(p => Object.entries(P).forEach(([t, A]) => { const h = (v3.vo(p.n, A) + p.d) / v3.dai(p.n); if (Math.abs(h) > 1e-9) L.push(`d(${t}, ${p.ten}) = ${deps(Math.abs(h))}`); }));
      for (let i = 0; i < ob.length; i++) for (let j = i + 1; j < ob.length; j++) {
        let a = ob[i], b = ob[j]; if (a.k > b.k) [a, b] = [b, a];      // thứ tự: cau < dt < mp
        if (a.k === 'dt' && b.k === 'mp') { const un = v3.vo(a.u, b.n); if (Math.abs(un) < 1e-9) L.push(Math.abs(v3.vo(b.n, a.A) + b.d) < 1e-9 ? `${a.ten} nằm trong ${b.ten}` : `${a.ten} ∥ ${b.ten}`);
          else { const t = -(v3.vo(b.n, a.A) + b.d) / un, M = v3.cong(a.A, v3.nhan(a.u, t)); L.push(`${a.ten} ∩ ${b.ten} = M${vt(M)}`); S.giao.push(M); const sn = Math.abs(un) / v3.dai(a.u) / v3.dai(b.n); L.push(`Góc (${a.ten}, ${b.ten}) ≈ ${so(Math.asin(Math.min(1, sn)) * 180 / Math.PI, 2)}°`); } }
        if (a.k === 'mp' && b.k === 'mp') { const c = v3.co(a.n, b.n); if (v3.dai(c) < 1e-9) L.push(`${a.ten} ∥ hoặc trùng ${b.ten}`); else { const cs = Math.abs(v3.vo(a.n, b.n)) / v3.dai(a.n) / v3.dai(b.n); L.push(`${a.ten} ∩ ${b.ten}: giao tuyến có VTCP ${vt(nguyen(c))}; góc ≈ ${so(Math.acos(Math.min(1, cs)) * 180 / Math.PI, 2)}°`); } }
        if (a.k === 'cau' && b.k === 'mp') { const h = (v3.vo(b.n, a.I) + b.d) / v3.dai(b.n), H = v3.tru(a.I, v3.nhan(b.n, h / v3.dai(b.n)));
          if (Math.abs(h) > a.R + 1e-9) L.push(`${b.ten} không cắt ${a.ten} (d = ${deps(Math.abs(h))} > R)`);
          else if (Math.abs(Math.abs(h) - a.R) < 1e-9) L.push(`${b.ten} tiếp xúc ${a.ten} tại H${vt(H)}`);
          else { const r = Math.sqrt(a.R * a.R - h * h); L.push(`Thiết diện ${b.ten} ∩ ${a.ten}: đường tròn tâm H${vt(H)}, bán kính r = ${deps(r)}`); S.tron.push({ H, r, n: b.n, I: a.I }); } }
        if (a.k === 'cau' && b.k === 'dt') { const AI = v3.tru(b.A, a.I), A2 = v3.vo(b.u, b.u), B2 = 2 * v3.vo(b.u, AI), C2 = v3.vo(AI, AI) - a.R * a.R, dt = B2 * B2 - 4 * A2 * C2;
          if (dt < -1e-9) L.push(`${b.ten} không cắt ${a.ten}`); else { const ts = dt < 1e-9 ? [-B2 / (2 * A2)] : [(-B2 - Math.sqrt(dt)) / (2 * A2), (-B2 + Math.sqrt(dt)) / (2 * A2)]; ts.forEach(t => S.giao.push(v3.cong(b.A, v3.nhan(b.u, t)))); L.push(`${b.ten} ∩ ${a.ten}: ${ts.map(t => vt(v3.cong(b.A, v3.nhan(b.u, t)))).join(' và ')}`); } }
        if (a.k === 'dt' && b.k === 'dt') { const c = v3.co(a.u, b.u), AB = v3.tru(b.A, a.A);
          if (v3.dai(c) < 1e-9) L.push(v3.dai(v3.co(AB, a.u)) < 1e-9 ? `${a.ten} trùng ${b.ten}` : `${a.ten} ∥ ${b.ten}, khoảng cách ${deps(v3.dai(v3.co(AB, a.u)) / v3.dai(a.u))}`);
          else { const h = Math.abs(v3.vo(c, AB)) / v3.dai(c); if (h < 1e-9) { const t = v3.vo(v3.co(AB, b.u), c) / v3.vo(c, c), M = v3.cong(a.A, v3.nhan(a.u, t)); S.giao.push(M); L.push(`${a.ten} cắt ${b.ten} tại ${vt(M)}`); } else L.push(`${a.ten} và ${b.ten} chéo nhau, khoảng cách ${deps(h)}`);
            const cs = Math.abs(v3.vo(a.u, b.u)) / v3.dai(a.u) / v3.dai(b.u); L.push(`Góc (${a.ten}, ${b.ten}) ≈ ${so(Math.acos(Math.min(1, cs)) * 180 / Math.PI, 2)}°`); } }
      }
      return L;
    }
    const cam = () => [Math.cos(S.el) * Math.cos(S.az), Math.cos(S.el) * Math.sin(S.az), Math.sin(S.el)], Rv = () => [-Math.sin(S.az), Math.cos(S.az), 0], Uv = () => [-Math.sin(S.el) * Math.cos(S.az), -Math.sin(S.el) * Math.sin(S.az), Math.cos(S.el)];
    let Lm = 5, K = 40;
    const C = p => { const r = Rv(), u = Uv(); return [Wc / 2 + v3.vo(p, r) * K, Hc / 2 + 20 - v3.vo(p, u) * K]; };
    function ve(xc, op) {
      if (!(xc && xc.setTransform)) { xc = null; op = null; } const x = xc || cv.getContext('2d'), kk = op ? op.k : 2; x.setTransform(kk, 0, 0, kk, 0, 0); if (!op || !op.trong) { x.fillStyle = '#fff'; x.fillRect(0, 0, Wc, Hc); } x.lineCap = x.lineJoin = 'round';
      const ns = [3]; Object.values(S.P).forEach(p => p.forEach(v => ns.push(Math.abs(v)))); S.ob.forEach(o => { if (o.k === 'cau') { o.I.forEach(v => ns.push(Math.abs(v) + o.R)); } });
      Lm = Math.ceil(Math.max(...ns) * 1.25); K = Math.min(Wc, Hc) / (2.5 * Lm) * S.k;
      const c = cam();
      // trục toạ độ
      const truc = (e, ten) => { const a = C(v3.nhan(e, -Lm * 0.35)), b = C(v3.nhan(e, Lm)); x.strokeStyle = '#455a64'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke();
        const g = Math.atan2(b[1] - a[1], b[0] - a[0]); x.fillStyle = '#455a64'; x.beginPath(); x.moveTo(...b); x.lineTo(b[0] - 10 * Math.cos(g - 0.35), b[1] - 10 * Math.sin(g - 0.35)); x.lineTo(b[0] - 10 * Math.cos(g + 0.35), b[1] - 10 * Math.sin(g + 0.35)); x.fill();
        x.font = 'italic 16px "Times New Roman",serif'; x.fillStyle = NAVY; x.fillText(ten, b[0] + 6 * Math.cos(g) - 4, b[1] + 6 * Math.sin(g) + 12);
        if (Lm <= 12) for (let i = 1; i < Lm; i++) { const p = C(v3.nhan(e, i)); x.fillStyle = '#90a4ae'; x.beginPath(); x.arc(p[0], p[1], 1.6, 0, 7); x.fill(); } };
      truc([1, 0, 0], 'x'); truc([0, 1, 0], 'y'); truc([0, 0, 1], 'z'); const O = C([0, 0, 0]); x.font = 'italic 14px "Times New Roman",serif'; x.fillStyle = NAVY; x.fillText('O', O[0] - 14, O[1] + 14);
      // mặt phẳng (cắt hộp)
      S.ob.filter(o => o.k === 'mp').forEach((p, i) => { const B = Lm * 0.9, ds = [];
        for (let a = 0; a < 3; a++) for (const s1 of [-B, B]) for (const s2 of [-B, B]) { const i1 = (a + 1) % 3, i2 = (a + 2) % 3, q = [0, 0, 0]; q[i1] = s1; q[i2] = s2; if (Math.abs(p.n[a]) < 1e-12) continue; const t = -(p.d + p.n[i1] * s1 + p.n[i2] * s2) / p.n[a]; if (t >= -B - 1e-9 && t <= B + 1e-9) { q[a] = t; ds.push(q); } }
        if (ds.length < 3) return; const g = ds.reduce((s, q) => v3.cong(s, q), [0, 0, 0]).map(v => v / ds.length), e1 = v3.tru(ds[0], g), e2 = v3.co(p.n, e1);
        ds.sort((a, b) => Math.atan2(v3.vo(v3.tru(a, g), e2), v3.vo(v3.tru(a, g), e1)) - Math.atan2(v3.vo(v3.tru(b, g), e2), v3.vo(v3.tru(b, g), e1)));
        const m = MAU[(i + 1) % MAU.length]; x.fillStyle = m + '22'; x.strokeStyle = m; x.lineWidth = 1.2; x.beginPath(); ds.forEach((q, j) => { const s = C(q); j ? x.lineTo(...s) : x.moveTo(...s); }); x.closePath(); x.fill(); x.stroke();
        const s = C(ds.reduce((a, q) => v3.vo(q, Uv()) > v3.vo(a, Uv()) ? q : a, ds[0])); x.fillStyle = m; x.font = 'italic 15px "Times New Roman",serif'; x.fillText(p.ten, s[0] + 4, s[1] + 16); });
      // mặt cầu
      S.ob.filter(o => o.k === 'cau').forEach(o => { const s = C(o.I), r = o.R * K, g = x.createRadialGradient(s[0] - r * 0.35, s[1] - r * 0.35, r * 0.1, s[0], s[1], r);
        g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(34,209,253,.35)'); x.fillStyle = g; x.beginPath(); x.arc(s[0], s[1], r, 0, 7); x.fill(); x.strokeStyle = NAVY; x.lineWidth = 1.6; x.stroke();
        tronKG(x, o.I, o.R, [0, 0, 1], o.I, '#1565c0'); });
      S.tron.forEach(t => tronKG(x, t.H, t.r, t.n, t.I, '#d62828', true));
      // đường thẳng
      S.ob.filter(o => o.k === 'dt').forEach((d, i) => { let t0 = -1e9, t1 = 1e9; const B = Lm;
        for (let a = 0; a < 3; a++) { if (Math.abs(d.u[a]) < 1e-12) continue; let p = (-B - d.A[a]) / d.u[a], q = (B - d.A[a]) / d.u[a]; if (p > q) [p, q] = [q, p]; t0 = Math.max(t0, p); t1 = Math.min(t1, q); }
        if (t0 > t1) return; const a = C(v3.cong(d.A, v3.nhan(d.u, t0))), b = C(v3.cong(d.A, v3.nhan(d.u, t1))), m = MAU[(i + 3) % MAU.length];
        x.strokeStyle = m; x.lineWidth = 2; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); x.fillStyle = m; x.font = 'italic 15px "Times New Roman",serif'; x.fillText(d.ten, b[0] + 4, b[1] - 4); });
      // điểm
      const dsD = Object.entries(S.P).map(([t, p]) => [t, p]).concat(S.giao.map((p, i) => [S.giao.length > 1 ? 'M' + (i + 1) : 'M', p]));
      dsD.forEach(([t, p]) => { const s = C(p); x.fillStyle = /^M/.test(t) ? '#d62828' : '#111'; x.beginPath(); x.arc(s[0], s[1], 3.4, 0, 7); x.fill(); x.font = 'italic 15px "Times New Roman",serif'; x.lineWidth = 3; x.strokeStyle = '#fff'; x.strokeText(t, s[0] + 5, s[1] - 5); x.fillText(t, s[0] + 5, s[1] - 5); });
    }
    function tronKG(x, H, r, n, I, mau, sau) {    // đường tròn trong không gian: nửa trước nét liền, nửa sau nét đứt
      const nn = v3.nhan(n, 1 / v3.dai(n)), t = Math.abs(nn[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], e1 = v3.co(nn, t), e1n = v3.nhan(e1, 1 / v3.dai(e1)), e2 = v3.co(nn, e1n), c = cam();
      const N = 96, P = []; for (let i = 0; i <= N; i++) { const g = i / N * 2 * Math.PI, q = v3.cong(H, v3.cong(v3.nhan(e1n, r * Math.cos(g)), v3.nhan(e2, r * Math.sin(g)))); P.push({ s: C(q), tr: v3.vo(v3.tru(q, I), c) >= -1e-9 }); }
      x.strokeStyle = mau; x.lineWidth = 1.5;
      for (let i = 0; i < N; i++) { x.setLineDash(P[i].tr ? [] : [5, 4]); x.beginPath(); x.moveTo(...P[i].s); x.lineTo(...P[i + 1].s); x.stroke(); }
      x.setLineDash([]); }
    const chay = () => { const loi = docVao(); S.giao = []; S.tron = []; S.kq = tinhKQ(); ve(); kqEl.innerHTML = loi.map(l => `<span class="loi">${esc(l)}</span>`).join('<br>') + (loi.length ? '<br>' : '') + S.kq.map(esc).join('<br>'); };
    th.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; const k = b.dataset.z;
      if (k === 've') chay(); else if (k === 'goc') { S.az = 25 * Math.PI / 180; S.el = 18 * Math.PI / 180; S.k = 1; ve(); }
      else if (k === '+' || k === '-') { S.k *= k === '+' ? 1.2 : 1 / 1.2; ve(); }
      else if (k === 'mau') kqEl.innerHTML = esc('Cú pháp (mỗi dòng một đối tượng, tên có thể bỏ):\n• Điểm: A(1; 2; 3) · A = (1, 2, 3)\n• Mặt phẳng: (P): 2x - y + z - 3 = 0 · (P): x/3 + y/4 + z/4 = 1 (đoạn chắn) · (P): A, B, C · (P): A, (2; -1; 1) · (Oxy)\n• Đường thẳng: d: x = 1 + 2t; y = 2 - t; z = 3t (tham số) · d: (x-1)/2 = (y+1)/3 = z/(-1) (chính tắc) · d: x + y - z = 1; 2x - y + z = 3 (giao 2 mặt) · d: A, B · d: A, (1; -1; 2)\n• Mặt cầu: (S): (x-1)^2 + (y+2)^2 + z^2 = 9 · (S): x^2 + y^2 + z^2 - 2x + 4y - 4 = 0 · (S): tâm I(1; 2; 3), R = 3 · (S): I, A · (S): đường kính AB').replace(/\n/g, '<br>');
      else if (k === 'datkq') { if (!S.kq.length) return; CTX.chen(anhChu(S.kq, NAVY, 'Kết quả Oxyz')); CTX.toast('Đã đặt bảng kết quả lên trang.'); } });
    const ngon = new Map(); let keo = null, d0 = 0, hen = 0;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ngon.set(e.pointerId, [e.clientX, e.clientY]); if (ngon.size === 1) keo = { p: [e.clientX, e.clientY], az: S.az, el: S.el }; else { const [a, b] = [...ngon.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); keo = null; } });
    cv.addEventListener('pointermove', e => { if (!ngon.has(e.pointerId)) return; ngon.set(e.pointerId, [e.clientX, e.clientY]);
      if (ngon.size === 2 && d0) { const [a, b] = [...ngon.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); S.k *= d / d0; d0 = d; cancelAnimationFrame(hen); hen = requestAnimationFrame(ve); return; }
      if (!keo) return; S.az = keo.az - (e.clientX - keo.p[0]) * 0.01; S.el = Math.max(-1.5, Math.min(1.5, keo.el + (e.clientY - keo.p[1]) * 0.01)); cancelAnimationFrame(hen); hen = requestAnimationFrame(ve); });
    const tha = e => { ngon.delete(e.pointerId); if (ngon.size < 2) d0 = 0; keo = null; };
    cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
    cv.addEventListener('wheel', e => { e.preventDefault(); S.k *= e.deltaY > 0 ? 0.9 : 1.1; ve(); }, { passive: false });
    w._anh = () => anhNet(Wc, Hc, (x, op) => ve(x, op));
    S.giao = []; S.tron = []; chay();
  }


  /* ================= 7. GIẢI TOÁN TỪNG BƯỚC (bản 175 – việc 28, chạy offline) =================
     Gõ / dán đề: phương trình đa thức (bậc 1–4, trùng phương), hệ phương trình bậc nhất 2–3 ẩn,
     khảo sát cực trị y = f(x) (đa thức), đạo hàm, tích phân đa thức → lời giải "Bước 1, Bước 2, … Kết luận". */
  function heSo(f, bacMax) {      // f là đa thức bậc ≤ bacMax? → mảng hệ số [c0, c1, …] (null nếu không phải)
    const n = bacMax + 1, xs = Array.from({ length: n }, (_, i) => i - 1), A = xs.map(x => Array.from({ length: n }, (_, j) => Math.pow(x, j))), B = xs.map(f);
    if (B.some(v => !isFinite(v))) return null; const c = gauss(A, B); if (!c) return null;
    const P = x => c.reduce((s, v, j) => s + v * Math.pow(x, j), 0);
    if ([-2.3, 1.7, 3.1, 4.9].some(x => { const y = f(x); return !isFinite(y) || Math.abs(P(x) - y) > 1e-7 * Math.max(1, Math.abs(y)); })) return null;
    const r = c.map(v => { const q = phanSo(v, 1000, 1e-9); return q ? q[0] / q[1] : v; }); while (r.length > 1 && Math.abs(r[r.length - 1]) < 1e-12) r.pop(); return r;
  }
  function daThuc(c, bien) {      // [c0, c1, …] → "2x³ − 3x + 1"
    bien = bien || 'x'; const mu = ['', '', '²', '³', '⁴', '⁵']; let s = '';
    for (let j = c.length - 1; j >= 0; j--) { const v = c[j]; if (Math.abs(v) < 1e-12) continue; const a = Math.abs(v), d0 = dep(a), so0 = (a === 1 && j > 0) ? '' : (j > 0 && /[\/√ ]/.test(d0) ? '(' + d0 + ')' : d0);
      s += (s ? (v < 0 ? ' − ' : ' + ') : (v < 0 ? '−' : '')) + so0 + (j > 0 ? bien + mu[j] : ''); }
    return s || '0';
  }
  const ds = arr => arr.map(v => dep(v)).join('; ');
  function giaiBai(de) {
    const L = [], buoc = t => L.push({ k: 'b', t: `Bước ${L.filter(x => x.k === 'b').length + 1}: ${t}` }), dong = t => L.push({ k: 'd', t }), ketLuan = t => L.push({ k: 'kl', t: 'Kết luận: ' + t });
    let s = String(de || '').trim().replace(/[−–]/g, '-').replace(/\s+/g, ' ');
    if (!s) throw Error('Thầy cô gõ đề vào ô trên nhé.');
    // —— tích phân: "tích phân từ 0 đến 2 của x^2" / "∫(0,2) x^2 dx" / "∫ 0 2 x^2"
    let m = /^(?:∫|tích phân)\s*(?:từ)?\s*\(?\s*(-?[\d.,π\/]+)\s*(?:[,;]|đến)\s*(-?[\d.,π\/]+)\s*\)?\s*(?:của)?\s*(.+?)\s*(?:dx)?$/i.exec(s);
    if (m) { const a = tinh(m[1]), b = tinh(m[2]), f0 = dich(m[3]), f = x => f0({ x }), c = heSo(f, 6);
      if (c) { const F = [0].concat(c.map((v, j) => v / (j + 1))), Fx = x => F.reduce((t, v, j) => t + v * Math.pow(x, j), 0);
        buoc(`Tìm một nguyên hàm của f(x) = ${daThuc(c)}`); dong(`F(x) = ${daThuc(F)}`);
        buoc(`Áp dụng công thức Newton – Leibniz: ∫ từ a đến b f(x)dx = F(b) − F(a)`); dong(`F(${dep(b)}) = ${dep(Fx(b))};  F(${dep(a)}) = ${dep(Fx(a))}`);
        dong(`∫ từ ${dep(a)} đến ${dep(b)} (${daThuc(c)})dx = ${dep(Fx(b))} − (${dep(Fx(a))}) = ${dep(Fx(b) - Fx(a))}`);
        ketLuan(`Tích phân bằng ${dep(Fx(b) - Fx(a))}.`); }
      else { const v = simpson(f, a, b); buoc('Hàm không phải đa thức – tính gần đúng bằng công thức Simpson (2000 đoạn).'); ketLuan(`Tích phân ≈ ${so(v, 6)}.`); }
      return L; }
    // —— đạo hàm
    m = /^(?:đạo hàm|tính đạo hàm|y'|f'\(x\))\s*(?:của)?\s*(?:y\s*=|f\(x\)\s*=)?\s*(.+)$/i.exec(s);
    if (m) { const f0 = dich(m[1]), f = x => f0({ x }), c = heSo(f, 6); if (!c) throw Error('Em mới tính đạo hàm từng bước được cho hàm đa thức.');
      buoc(`Áp dụng (xⁿ)' = n·xⁿ⁻¹ và (c)' = 0 cho từng hạng tử của y = ${daThuc(c)}`); const d = c.slice(1).map((v, j) => v * (j + 1));
      ketLuan(`y' = ${daThuc(d)}.`); return L; }
    // —— hệ phương trình: các phương trình cách nhau ";" hoặc xuống dòng
    const phan = s.split(/\s*[;\n]\s*|\s+và\s+/).filter(Boolean);
    if (phan.length >= 2 && phan.every(p => p.includes('='))) {
      const bien = ['x', 'y', 'z'].slice(0, phan.length), A = [], B = [];
      phan.forEach(p => { const [l, r] = p.split('='), g = dich(`(${l})-(${r})`), e = o => g(Object.assign({ x: 0, y: 0, z: 0 }, o)), c0 = e({}); A.push(bien.map(v => e({ [v]: 1 }) - c0)); B.push(-c0);
        const kt = e({ x: 1.3, y: -0.7, z: 2.1 }) - (c0 + A[A.length - 1].reduce((t, v, j) => t + v * [1.3, -0.7, 2.1][j], 0)); if (Math.abs(kt) > 1e-9) throw Error('Em mới giải từng bước được hệ phương trình bậc nhất.'); });
      const n = bien.length, det = M => n === 2 ? M[0][0] * M[1][1] - M[0][1] * M[1][0] : M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
      const Dt = det(A); buoc(`Viết hệ dưới dạng chuẩn và tính định thức chính D (quy tắc Cramer)`); dong(`D = ${dep(Dt)}`);
      if (Math.abs(Dt) < 1e-12) { ketLuan('D = 0 nên hệ vô nghiệm hoặc có vô số nghiệm (cần xét thêm).'); return L; }
      const nghiem = bien.map((v, j) => { const M = A.map((r, i) => r.map((x, k) => k === j ? B[i] : x)); const Dj = det(M); dong(`D${v} = ${dep(Dj)}  →  ${v} = D${v} : D = ${dep(Dj / Dt)}`); return Dj / Dt; });
      buoc('Thử lại: thay nghiệm vào từng phương trình, thấy thoả mãn.');
      ketLuan(`Hệ có nghiệm duy nhất (${bien.join('; ')}) = (${ds(nghiem)}).`); return L; }
    // —— khảo sát cực trị: "y = …" / "cực trị của …"
    m = /^(?:tìm cực trị(?: của hàm số)?|cực trị(?: của)?|khảo sát)?\s*(?:y|f\(x\))\s*=\s*(.+)$/i.exec(s) || /^(?:tìm cực trị(?: của hàm số)?|cực trị(?: của)?)\s+(.+)$/i.exec(s);
    if (m && !/=/.test(m[1])) { const f0 = dich(m[1]), f = x => f0({ x }), c = heSo(f, 4); if (!c || c.length < 3) throw Error('Em mới khảo sát cực trị từng bước được cho hàm đa thức bậc 2 – 4.');
      const d = c.slice(1).map((v, j) => v * (j + 1)), ng = nghiemDT(d.slice().reverse()).filter(z => Math.abs(z.im) < 1e-9).map(z => z.re).sort((p, q) => p - q).filter((v, i, a) => !i || Math.abs(v - a[i - 1]) > 1e-9);
      buoc('Tập xác định: D = ℝ.'); buoc(`Tính đạo hàm: y' = ${daThuc(d)}.`);
      buoc(ng.length ? `Giải y' = 0, được x ∈ {${ds(ng)}}.` : "y' = 0 vô nghiệm.");
      const dau = []; const mau = [-1e3].concat(ng.slice(0, -1).map((v, i) => (v + ng[i + 1]) / 2)).concat(ng.length ? [ng[ng.length - 1] + 1e3] : []); const dh = x => d.reduce((t, v, j) => t + v * Math.pow(x, j), 0);
      if (ng.length) { const khoang = ['(−∞; ' + dep(ng[0]) + ')'].concat(ng.slice(1).map((v, i) => `(${dep(ng[i])}; ${dep(v)})`)).concat([`(${dep(ng[ng.length - 1])}; +∞)`]);
        const thu = [ng[0] - 1].concat(ng.slice(1).map((v, i) => (ng[i] + v) / 2)).concat([ng[ng.length - 1] + 1]);
        buoc('Xét dấu y\'' ); khoang.forEach((k, i) => dong(`Trên ${k}: y' ${dh(thu[i]) > 0 ? '> 0, hàm số đồng biến' : '< 0, hàm số nghịch biến'}`));
        const kl = []; ng.forEach((x0, i) => { const tr = dh(thu[i]), sa = dh(thu[i + 1]); if (tr > 0 && sa < 0) kl.push(`đạt cực đại tại x = ${dep(x0)}, y_CĐ = ${dep(f(x0))}`); else if (tr < 0 && sa > 0) kl.push(`đạt cực tiểu tại x = ${dep(x0)}, y_CT = ${dep(f(x0))}`); });
        ketLuan(kl.length ? 'Hàm số ' + kl.join('; ') + '.' : 'Hàm số không có cực trị.'); }
      else ketLuan('Hàm số không có cực trị.');
      return L; }
    // —— phương trình 1 ẩn
    if (s.includes('=')) { const [l, r] = s.split('='), f0 = dich(`(${l})-(${r})`), f = x => f0({ x }), c = heSo(f, 4);
      if (!c) { const ng = nghiemTren(f, -50, 50, 6000); buoc('Phương trình không phải đa thức – tìm nghiệm gần đúng trên [−50; 50] bằng phương pháp chia đôi.'); ketLuan(ng.length ? `Phương trình có ${ng.length} nghiệm: x ≈ ${ng.map(v => so(v, 6)).join('; ')}.` : 'Không tìm thấy nghiệm trên [−50; 50].'); return L; }
      const bac = c.length - 1; buoc(`Chuyển vế, đưa về dạng ${daThuc(c)} = 0.`);
      if (bac === 0) { ketLuan(Math.abs(c[0]) < 1e-12 ? 'Phương trình nghiệm đúng với mọi x.' : 'Phương trình vô nghiệm.'); return L; }
      if (bac === 1) { buoc(`Phương trình bậc nhất: ${c[1] === 1 ? '' : c[1] === -1 ? '−' : dep(c[1])}x = ${dep(-c[0])}.`); dong(`x = ${dep(-c[0])} : ${dep(c[1])} = ${dep(-c[0] / c[1])}`); ketLuan(`Phương trình có nghiệm x = ${dep(-c[0] / c[1])}.`); return L; }
      const giai2 = (a, b, cc, bien) => { bien = bien || 'x'; const dt = b * b - 4 * a * cc; dong(`a = ${dep(a)}, b = ${dep(b)}, c = ${dep(cc)};  Δ = b² − 4ac = ${dep(dt)}`);
        if (dt < -1e-12) { dong('Δ < 0 nên phương trình vô nghiệm.'); return []; }
        if (Math.abs(dt) < 1e-12) { const x = -b / (2 * a); dong(`Δ = 0 nên phương trình có nghiệm kép ${bien} = −b/(2a) = ${dep(x)}`); return [x]; }
        const x1 = (-b - Math.sqrt(dt)) / (2 * a), x2 = (-b + Math.sqrt(dt)) / (2 * a); dong(`Δ > 0 nên có 2 nghiệm phân biệt: ${bien}₁ = (−b − √Δ)/(2a) = ${dep(Math.min(x1, x2))};  ${bien}₂ = (−b + √Δ)/(2a) = ${dep(Math.max(x1, x2))}`); return [x1, x2].sort((p, q) => p - q); };
      if (bac === 2) { buoc('Phương trình bậc hai – tính biệt thức Δ.'); const ng = giai2(c[2], c[1], c[0]); ketLuan(ng.length ? `Tập nghiệm S = {${ds(ng)}}.` : 'Phương trình vô nghiệm, S = ∅.'); return L; }
      if (bac === 4 && Math.abs(c[1]) < 1e-12 && Math.abs(c[3]) < 1e-12) {
        buoc('Phương trình trùng phương: đặt t = x² (t ≥ 0).'); dong(`Được ${daThuc([c[0], c[2], c[4]], 't')} = 0`); buoc('Giải phương trình ẩn t.'); const ts = giai2(c[4], c[2], c[0], 't');
        const tot = ts.filter(t => t >= -1e-12); buoc(tot.length ? `Nhận t ≥ 0: t ∈ {${ds(tot)}}; loại t < 0 (nếu có).` : 'Không có t ≥ 0.');
        const ng = []; tot.forEach(t => { if (Math.abs(t) < 1e-12) ng.push(0); else { ng.push(-Math.sqrt(t), Math.sqrt(t)); dong(`x² = ${dep(t)} → x = ± ${dep(Math.sqrt(t))}`); } });
        ng.sort((p, q) => p - q); ketLuan(ng.length ? `Tập nghiệm S = {${ds(ng)}}.` : 'Phương trình vô nghiệm, S = ∅.'); return L; }
      // bậc 3, 4: nhẩm nghiệm hữu tỉ rồi chia đa thức
      const hs = c.slice().reverse(); let thuong = hs, ng = [];
      const nhamThu = p => { const n = p.length - 1, cands = []; for (let q = 1; q <= 12; q++) for (let k = -60; k <= 60; k++) cands.push(k / q); return cands.find(r => Math.abs(p.reduce((t, v) => t * r + v, 0)) < 1e-9 * Math.max(1, ...p.map(Math.abs))); };
      while (thuong.length - 1 > 2) { const r = nhamThu(thuong); if (r == null) break;
        const moi = [thuong[0]]; for (let i = 1; i < thuong.length - 1; i++) moi.push(thuong[i] + moi[i - 1] * r);
        buoc(`Nhẩm thấy x = ${dep(r)} là nghiệm. Chia đa thức cho (x ${r < 0 ? '+' : '−'} ${dep(Math.abs(r))}) (sơ đồ Horner):`);
        dong(`${daThuc(thuong.slice().reverse())} = (x ${r < 0 ? '+' : '−'} ${dep(Math.abs(r))})(${daThuc(moi.slice().reverse())})`); ng.push(r); thuong = moi; }
      if (thuong.length - 1 === 2) { buoc(`Giải ${daThuc(thuong.slice().reverse())} = 0.`); ng = ng.concat(giai2(thuong[0], thuong[1], thuong[2])); }
      else if (thuong.length - 1 === 1) ng.push(-thuong[1] / thuong[0]);
      else { const z = nghiemDT(thuong).filter(q => Math.abs(q.im) < 1e-9).map(q => q.re); buoc('Không nhẩm được nghiệm hữu tỉ – tính nghiệm gần đúng.'); ng = ng.concat(z); }
      ng = ng.sort((p, q) => p - q).filter((v, i, a) => !i || Math.abs(v - a[i - 1]) > 1e-9);
      ketLuan(ng.length ? `Tập nghiệm S = {${ng.map(v => dep(v, true)).join('; ')}}.` : 'Phương trình vô nghiệm, S = ∅.'); return L;
    }
    // —— chỉ là biểu thức: tính giá trị
    const v = tinh(s); buoc(`Tính giá trị biểu thức ${s}.`); ketLuan(`= ${deps(v)}.`); return L;
  }
  /* ---- bản 176: đọc đề từ ẢNH bằng Gemini qua máy chủ App Giáo viên (chỉ thành viên) ---- */
  const API_GV = 'https://script.google.com/macros/s/AKfycbzHEm_9kknwIUnZmxkwsy8iRltVT3ZY3H-Yv4_N49uKr5C8HTpEDzxEk_n7sHjPKK_U/exec';
  const ldJ = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const phienTV = () => { const t = ldJ('gvapp_tv'); return t && t.tv && t.email && t.tk ? t : null; };
  function maMayTV() {
    const m = document.cookie.match(/(?:^|; )gvapp_id=(M[A-Z0-9]{6,10})/); if (m) return m[1];
    const a = ldJ('gvapp_may'); if (/^M[A-Z0-9]{6,10}$/.test(a.id || '')) return a.id;
    let id = 'M'; for (let i = 0; i < 7; i++) id += '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 32)];
    try { document.cookie = 'gvapp_id=' + id + '; max-age=' + (5 * 365 * 864e2) + '; path=/; SameSite=Lax; Secure'; } catch (e) { } return id;
  }
  const postGV = o => fetch(API_GV, { method: 'POST', redirect: 'follow', body: JSON.stringify(o) }).then(r => r.json());
  function thuNho(src, max) {      // ảnh → PNG/JPEG cạnh dài ≤ max (giảm dung lượng gửi đi)
    return new Promise((ok, loi) => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = D.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', 0.9)); }; im.onerror = loi; im.src = src; });
  }
  let GIAI = null;      // cửa sổ giải toán đang mở (để nút 🤖 Giải trên thanh chọn vùng gửi ảnh vào)
  function giaiToan(anhVao) {
    if (GIAI && GIAI.w.isConnected) { if (anhVao) GIAI.datAnh(anhVao, true); return; }
    const w = cuaSo('cs175giai', '🤖 Giải toán từng bước', 640); if (!w) return;
    w.classList.add('oxy', 'giai'); const th = w.querySelector('.cs-than');
    th.innerHTML = `<div class="o-trai" style="flex:1 1 100%">
      <div class="g-anh" tabindex="0"><div class="g-anh-tt">📷 <b>Đề dạng ảnh</b> – thả ảnh vào đây, dán Ctrl + V, <label class="g-chon">chọn ảnh<input type="file" accept="image/*" hidden></label>, hoặc dùng <b>⬚ Chọn</b> khoanh vùng đề trên trang rồi bấm <b>🤖 Giải</b>.</div><div class="g-xem" hidden><img alt="Ảnh đề"><button data-g="boanh" title="Bỏ ảnh">✕</button></div></div>
      <textarea spellcheck="false" placeholder="…hoặc gõ / dán đề, ví dụ:\n2x^2 - 3x + 1 = 0\nx + 2y = 5; 3x - y = 1\ny = x^3 - 3x + 1   (tìm cực trị)\ntích phân từ 0 đến 2 của x^2 + 1\n(Có ảnh: ô này để ghi chú thêm, vd \"chỉ giải câu 3\")"></textarea>
      <div class="o-nut"><button data-g="giai" class="chinh">▶ Giải</button><label class="o-ck">Lớp <select data-g="lop"><option value="">–</option>${[6, 7, 8, 9, 10, 11, 12].map(l => `<option>${l}</option>`).join('')}</select></label><button data-g="giu" class="giu" title="Giữ nút 1 giây để dán lời giải lên trang">📌 Giữ 1 giây để dán lên trang</button></div>
      <div class="g-dn" hidden></div>
      <div class="o-kq g-kq"></div>
      <small class="g-chu">Đề gõ dạng phương trình, hệ, cực trị, đạo hàm, tích phân: giải ngay trên máy (offline). Đề dạng ảnh hoặc đề lời văn: AI Gemini đọc và giải (cần mạng, dành cho thành viên).</small></div>`;
    const ta = th.querySelector('textarea'), kqEl = th.querySelector('.g-kq'), xem = th.querySelector('.g-xem'), dn = th.querySelector('.g-dn'); let LG = null, ANH = null, DE = '';
    const datAnh = async (src, chay) => { try { ANH = await thuNho(src, 1600); } catch (e) { CTX.toast('Chưa đọc được ảnh này.'); return; } xem.hidden = false; xem.querySelector('img').src = ANH; if (chay) giai(); };
    const hienLG = () => { kqEl.innerHTML = (DE ? `<div class="g-de">Đề: ${esc(dpDe(DE))}</div>` : '') + LG.map(x => `<div class="g-${x.k}">${esc(x.t)}</div>`).join(''); };
    function moDangNhap(loi) {
      dn.hidden = false; dn.innerHTML = `<b>🔑 Đăng nhập thành viên để dùng AI đọc đề</b><div class="g-dn-o"><input type="email" placeholder="Gmail thành viên" autocomplete="email"><input type="password" placeholder="Mật khẩu (đã gửi về Gmail)" autocomplete="current-password"><button data-g="dn" class="chinh">Đăng nhập</button></div><small class="loi">${esc(loi || '')}</small>`;
      const t0 = ldJ('gvapp_tv'), nho = (ldJ('gvapp_tvnho').ds || [])[0] || {}, g0 = t0.email || nho.g || ''; if (g0) dn.querySelector('input[type=email]').value = g0;
      try { if (nho.g && nho.g === g0 && nho.k) dn.querySelector('input[type=password]').value = decodeURIComponent(escape(atob(nho.k))); } catch (er) { }   // bản 226: nhớ tài khoản – không phải gõ lại
    }
    async function giaiAI() {
      const tv = phienTV(); if (!tv) { moDangNhap(); kqEl.innerHTML = '<span class="loi">Đề dạng ảnh / lời văn cần AI – thầy cô đăng nhập Gmail thành viên ở ô trên nhé.</span>'; return; }
      kqEl.innerHTML = '<div class="g-cho">⏳ Gemini đang đọc đề và giải… (thường 10 – 40 giây)</div>'; const nut = th.querySelector('[data-g=giai]'); nut.disabled = true;
      try {
        const j = await postGV({ a: 'ai_giai', email: tv.email, tk: tv.tk, may: maMayTV(), anh: ANH || '', de: ta.value.trim(), lop: th.querySelector('[data-g=lop]').value });
        if (j && !j.ok && /Yêu cầu không hợp lệ/.test(j.loi || '')) j.loi = 'Máy chủ App Giáo viên chưa bật phần AI: thầy mở dự án "Máy chủ dùng thử App Giáo viên" → Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai.';
        if (!j || !j.ok) { if (j && j.het) { try { localStorage.removeItem('gvapp_tv'); } catch (e) { } moDangNhap(j.loi); } kqEl.innerHTML = `<span class="loi">${esc((j && j.loi) || 'Máy chủ đang bận – thầy cô thử lại nhé.')}</span>`; return; }
        DE = j.de || ta.value.trim(); LG = j.buoc.map(t => ({ k: /^(Bước|Câu)\s*\d+/i.test(t) ? 'b' : 'd', t })); if (j.ket_luan) LG.push({ k: 'kl', t: /^Kết luận/i.test(j.ket_luan) ? j.ket_luan : 'Kết luận: ' + j.ket_luan });
        hienLG(); kqEl.insertAdjacentHTML('beforeend', `<small class="g-chu">🤖 ${esc(j.mau)}${j.con != null ? ` · hôm nay còn ${j.con} lượt` : ''} · AI có thể nhầm – thầy cô soát lại trước khi dùng.</small>`);
      } catch (e) { kqEl.innerHTML = '<span class="loi">Chưa kết nối được máy chủ – thầy cô kiểm tra mạng rồi thử lại.</span>'; }
      finally { nut.disabled = false; }
    }
    function giai() {
      LG = null; DE = '';
      if (ANH) { giaiAI(); return; }
      try { DE = ta.value.trim(); LG = giaiBai(ta.value); hienLG(); }
      catch (e) { if (ta.value.trim().length > 3) giaiAI(); else kqEl.innerHTML = `<span class="loi">${esc(e.message || 'Chưa hiểu đề')}</span>`; }
    }
    th.addEventListener('click', async e => { const b = e.target.closest('[data-g]'); if (!b) return; const k = b.dataset.g;
      if (k === 'giai') giai();
      else if (k === 'boanh') { ANH = null; xem.hidden = true; }
      else if (k === 'dn') { const [ge, mk] = dn.querySelectorAll('input'), sm = dn.querySelector('small'); sm.textContent = '⏳ Đang đăng nhập…';
        try { const j = await postGV({ a: 'tv_dn', email: ge.value.trim().toLowerCase(), mk: mk.value.trim(), may: maMayTV(), loai: (window.TV_LOAI_MAY ? window.TV_LOAI_MAY() : ''), tb: ((navigator.userAgent || '').replace(/^.*?\(([^)]*)\).*$/, '$1').slice(0, 40)) + ' · Công cụ' });
          if (j && j.ok && j.tk) { try { localStorage.setItem('gvapp_tv', JSON.stringify({ tv: true, email: j.email, tk: j.tk, ten: j.ten || '', at: Date.now(), het: j.het || '', con: j.con })); } catch (er) { } try { const o = ldJ('gvapp_tvnho'), ds = (Array.isArray(o.ds) ? o.ds : []).filter(x => x && x.g !== j.email); ds.unshift({ g: j.email, k: btoa(unescape(encodeURIComponent(mk.value.trim()))), t: Date.now() }); localStorage.setItem('gvapp_tvnho', JSON.stringify({ ds: ds.slice(0, 5) })); } catch (er) { } dn.hidden = true; CTX.toast('✅ Đã đăng nhập thành viên.'); giai(); }
          else sm.textContent = (j && j.loi) || 'Chưa đăng nhập được.'; } catch (er) { sm.textContent = 'Chưa kết nối được máy chủ.'; } } });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) giai(); });
    const hop = th.querySelector('.g-anh');
    th.querySelector('.g-chon input').addEventListener('change', e => { const f = e.target.files[0]; if (f) datAnh(URL.createObjectURL(f)); });
    hop.addEventListener('dragover', e => { e.preventDefault(); hop.classList.add('keo'); }); hop.addEventListener('dragleave', () => hop.classList.remove('keo'));
    hop.addEventListener('drop', e => { e.preventDefault(); hop.classList.remove('keo'); const f = [...(e.dataTransfer.files || [])].find(f => /^image\//.test(f.type)); if (f) datAnh(URL.createObjectURL(f)); });
    w.addEventListener('paste', e => { const it = [...((e.clipboardData || {}).items || [])].find(i => /^image\//.test(i.type)); if (it) { e.preventDefault(); e.stopPropagation(); datAnh(URL.createObjectURL(it.getAsFile())); } });
    w._anh = () => { if (!LG) return null; return anhLG(DE || ta.value.trim(), LG); };
    const giu = th.querySelector('[data-g=giu]'); let hen = 0;
    giu.addEventListener('pointerdown', () => { if (!LG) { CTX.toast('Bấm ▶ Giải trước nhé.'); return; } giu.classList.add('dang'); hen = setTimeout(() => { giu.classList.remove('dang'); const a = w._anh(); if (a) { CTX.chen(a); CTX.toast('Đã dán lời giải lên trang.'); } }, 1000); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => giu.addEventListener(k, () => { clearTimeout(hen); giu.classList.remove('dang'); }));
    GIAI = { w, datAnh };
    if (anhVao) datAnh(anhVao, true);
  }
  const dpDe = t => String(t).replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/\^4/g, '⁴').replace(/\*/g, '·').replace(/(\s)-(\s)/g, '$1−$2').replace(/^-/, '−');
  function anhLG(de, LG) {      // lời giải → ảnh: đề in đậm, "Bước" màu xanh, "Kết luận" màu đỏ
    const m = D.createElement('canvas').getContext('2d'), F = '17px "Times New Roman",serif', rongMax = 680; m.font = F;
    const xuong = (t, f) => { m.font = f; const tu = t.split(' '), out = []; let d = ''; tu.forEach(w => { const th = d ? d + ' ' + w : w; if (m.measureText(th).width > rongMax && d) { out.push(d); d = w; } else d = th; }); out.push(d); return out; };
    const dongs = []; if (de) xuong('Đề: ' + dpDe(de), 'bold ' + F).forEach(t => dongs.push([t, 'bold ' + F, NAVY]));
    LG.forEach(x => xuong(x.t, x.k === 'd' ? F : 'bold ' + F).forEach(t => dongs.push([t, x.k === 'd' ? F : 'bold ' + F, x.k === 'b' ? '#1565c0' : x.k === 'kl' ? '#c62828' : '#111'])));
    const rong = Math.min(rongMax + 40, Math.max(300, ...dongs.map(([t, f]) => { m.font = f; return m.measureText(t).width + 40; }))), cao = dongs.length * 25 + 28;
    return ve2x(rong, cao, x => { x.fillStyle = '#fff'; bo(x, 1, 1, rong - 2, cao - 2, 10); x.fill(); x.strokeStyle = VANG; x.lineWidth = 2; x.stroke(); x.strokeStyle = NAVY; x.lineWidth = 1; bo(x, 5, 5, rong - 10, cao - 10, 7); x.stroke();
      x.textBaseline = 'top'; dongs.forEach(([t, f, c], i) => { x.font = f; x.fillStyle = c; x.fillText(t, 20, 14 + i * 25); }); });
  }

  W.CCToan174 = { gan: ctx => { CTX = ctx; }, _ctx: () => CTX, toast: t => { if (CTX) CTX.toast(t); }, _cuaSo: cuaSo, mayTinh, doThi, oxyz, giaiToan, _thu: { giaiBai, tinh, dep, nghiemDT, gauss, nghiemTren, cucTri, simpson, ptMp, nguyen } };
})(window);
