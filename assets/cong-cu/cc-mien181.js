/* =====================================================================
   BẢN 181 – CÔNG CỤ "MIỀN NGHIỆM BẤT PHƯƠNG TRÌNH BẬC NHẤT HAI ẨN"
   • Mẫu 1 BPT, hệ 2 → 10 BPT (sửa tự do) · khung Oxy đóng khung, đổi riêng TRỤC x và TRỤC y (ô nhập, kéo, lăn chuột:
     Shift = chỉ trục x, Alt = chỉ trục y) · kẻ sọc phần bị loại (kiểu SGK) / tô màu miền nghiệm / cả hai
   • giao điểm các đường, đỉnh miền nghiệm – toạ độ luôn ở dạng PHÂN SỐ · ẩn / hiện nhãn bất phương trình
   • tìm GTLN – GTNN của F = ax + by trên miền nghiệm (bài toán tối ưu)
   ===================================================================== */
(function (W) {
  'use strict';
  const C = W.CC181; if (!C) return;
  const { NAVY, esc, Q, docAst, tinhAst, veCT, nhan, katex, buocTruc, vn } = C;
  const MAU = ['#d62828', '#1565c0', '#2e7d32', '#8e24aa', '#ef6c00', '#00838f', '#6d4c41', '#c2185b', '#5d4037', '#283593'];
  const MAU_SAN = [
    ['2x + 3y ≤ 6'],
    ['x + y ≤ 4', 'x − y ≥ −2'],
    ['x ≥ 0', 'y ≥ 0', 'x + 2y ≤ 8'],
    ['x ≥ 0', 'y ≥ 0', 'x + y ≤ 6', '2x + y ≤ 8'],
    ['x ≥ 0', 'y ≥ 0', 'x + y ≤ 6', '2x + y ≤ 8', 'y ≤ 5'],
    ['x ≥ 0', 'y ≥ 0', 'x + y ≤ 7', '2x + y ≤ 10', 'y ≤ 5', 'x + 2y ≥ 2'],
    ['x ≥ 0', 'y ≥ 0', 'x + y ≤ 7', '2x + y ≤ 10', 'y ≤ 5', 'x + 2y ≥ 2', 'x − y ≤ 4'],
    ['x ≥ 0', 'y ≥ 0', 'x + y ≤ 7', '2x + y ≤ 10', 'y ≤ 5', 'x + 2y ≥ 2', 'x − y ≤ 4', '−x + 2y ≤ 9'],
    ['x ≥ 0', 'y ≥ 0', 'x + y ≤ 7', '2x + y ≤ 10', 'y ≤ 5', 'x + 2y ≥ 2', 'x − y ≤ 4', '−x + 2y ≤ 9', '3x + y ≥ 1'],
    ['x ≥ 0', 'y ≥ 0', 'x + y ≤ 7', '2x + y ≤ 10', 'y ≤ 5', 'x + 2y ≥ 2', 'x − y ≤ 4', '−x + 2y ≤ 9', '3x + y ≥ 1', 'x ≤ 4,5']
  ];
  /* ---------- đọc BPT: a x + b y + c (op) 0 ---------- */
  function docBPT(s0) {
    const s = s0.replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/=</g, '≤').replace(/=>/g, '≥'); const m = /^(.*?)(≤|≥|<|>)(.*)$/.exec(s);
    if (!m || !m[1].trim() || !m[3].trim()) throw Error(`"${s0}" chưa có dấu <, >, ≤, ≥`);
    const L = docAst(m[1]), R = docAst(m[3]), f = (x, y) => tinhAst(L, { x, y }) - tinhAst(R, { x, y });
    const c = f(0, 0), a = f(1, 0) - c, b = f(0, 1) - c;
    [[2, 3], [-1.5, 0.7], [5, -4]].forEach(([x, y]) => { if (Math.abs(f(x, y) - (a * x + b * y + c)) > 1e-7 * (1 + Math.abs(f(x, y)))) throw Error(`"${s0}" không phải bất phương trình bậc nhất hai ẩn`); });
    if (Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12) throw Error(`"${s0}" không chứa x, y`);
    let op = m[2]; const A = Q.of(a), B = Q.of(b), Cc = Q.of(c);
    return { a: A, b: B, c: Cc, op, cht: op === '<' || op === '>', g: op === '>' || op === '≥', nhan: s0.replace(/\s+/g, ' ').trim() };
  }
  const thoa = (p, x, y, kin) => { const v = p.a.v * x + p.b.v * y + p.c.v; const e = 1e-9; return p.g ? (kin ? v >= -e : v > e) : (kin ? v <= e : v < -e); };
  function catDa(P, p, giu) {      // Sutherland–Hodgman: giữ phía thoả p (giu = true) hoặc phía ngược lại
    const f = q => { const v = p.a.v * q[0] + p.b.v * q[1] + p.c.v; return (p.g ? v : -v) * (giu ? 1 : -1); }, out = [];
    for (let i = 0; i < P.length; i++) { const A = P[i], B = P[(i + 1) % P.length], fa = f(A), fb = f(B);
      if (fa >= -1e-12) out.push(A); if ((fa > 1e-12 && fb < -1e-12) || (fa < -1e-12 && fb > 1e-12)) { const t = fa / (fa - fb); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); } }
    return out;
  }
  function giaoQ(p, q) { const d = p.a.mul(q.b).sub(p.b.mul(q.a)); if (!d.n) return null; const x = p.b.mul(q.c).sub(q.b.mul(p.c)).div(d), y = q.a.mul(p.c).sub(p.a.mul(q.c)).div(d); return [x, y]; }
  const ptDuong = p => { const t = []; const m = (q, s) => { if (!q.n) return; const ab = q.n < 0 ? q.neg() : q; t.push({ am: q.n < 0, s: (ab.eq(1) && s ? '' : ab.str().replace('−', '')) + s }); }; m(p.a, 'x'); m(p.b, 'y'); m(p.c, '');
    return t.map((z, i) => (i ? (z.am ? ' − ' : ' + ') : (z.am ? '−' : '')) + z.s).join('') + ' = 0'; };

  const texBPT = s => { const m = /^(.*?)(≤|≥|<|>)(.*)$/.exec(s); return m ? C.tex(m[1]) + ({ '≤': '\\le ', '≥': '\\ge ', '<': '<', '>': '>' })[m[2]] + C.tex(m[3]) : C.tex(s); };
  function mienNghiem() {
    const K = C.khung({ id: 'cs181mn', ten: '▦ Miền nghiệm bất phương trình bậc nhất hai ẩn', rong: 1000, cls: 'mn181', trai: `
      <div class="c181-goi">Mẫu nhanh:</div>
      <div class="c181-pt">${MAU_SAN.map((_, i) => `<button data-mau="${i}">${i ? 'Hệ ' + (i + 1) : '1 BPT'}</button>`).join('')}</div>
      <div class="c181-bpt"></div>
      <div class="o-nut"><button data-them>＋ Thêm BPT</button><button data-bot>－ Bớt</button><button data-ve class="chinh">▶ Vẽ</button></div>
      <div class="c181-tuy"><b style="font-size:12.5px">Cách biểu diễn miền nghiệm</b>
        <label class="o-ck"><input type="radio" name="kmn181" value="soc" checked> Gạch sọc phần bị loại (kiểu SGK)</label>
        <label class="o-ck"><input type="radio" name="kmn181" value="to"> Tô màu miền nghiệm</label>
        <label class="o-ck"><input type="radio" name="kmn181" value="ca"> Cả hai</label>
        <label class="o-ck">Màu miền nghiệm <input type="color" data-mau-mn value="#22d1fd"></label></div>
      <div class="c181-tuy">
        <label class="o-ck"><input type="checkbox" data-o="nhan" checked> Hiện nhãn bất phương trình</label>
        <label class="o-ck"><input type="checkbox" data-o="dinh" checked> Đỉnh miền nghiệm (toạ độ phân số)</label>
        <label class="o-ck"><input type="checkbox" data-o="giao"> Mọi giao điểm của các đường</label>
        <label class="o-ck"><input type="checkbox" data-o="luoi" checked> Lưới ô vuông</label></div>
      <div class="c181-tuy"><b style="font-size:12.5px">Khung Oxy (đổi riêng từng trục)</b>
        <div class="c181-hang">x từ <input type="number" data-k="x0" step="1"> đến <input type="number" data-k="x1" step="1"></div>
        <div class="c181-hang">y từ <input type="number" data-k="y0" step="1"> đến <input type="number" data-k="y1" step="1"></div>
        <div class="o-nut"><button data-tudong>⌖ Khung tự động</button><button data-motmot>1 : 1</button></div>
        <div class="c181-goi">Kéo hình để dời · lăn chuột phóng to · <b>Shift</b> + lăn: chỉ trục x · <b>Alt</b> + lăn: chỉ trục y</div></div>
      <label class="c-o">Tìm GTLN – GTNN của F(x; y) = <input class="c-in" data-f placeholder="vd: 3x + 2y (để trống nếu không cần)"></label>
      <div class="o-kq c-kq"></div>`, o: [{ k: 'h', ten: 'Miền nghiệm', w: 600, h: 520, nut: true }] });
    if (!K) return; const { th } = K, kq = th.querySelector('.c-kq'), cv = K.cv.h, ds = th.querySelector('.c181-bpt');
    const S = { v: { x0: -2, x1: 8, y0: -2, y1: 7 }, ps: [], loi: [] };
    function hangBPT(t, i) { const d = document.createElement('label'); d.innerHTML = `<i style="background:${MAU[i % MAU.length]}"></i><b>(${i + 1})</b><input value="${esc(t)}"><input type="checkbox" checked title="Hiện / ẩn bất phương trình này">`; return d; }
    function datMau(i) { ds.innerHTML = ''; MAU_SAN[i].forEach((t, j) => ds.appendChild(hangBPT(t, j))); th.querySelectorAll('[data-mau]').forEach(b => b.classList.toggle('on', +b.dataset.mau === i)); doc(); khungTD(); }
    function doc() { S.loi = []; S.ps = [];
      [...ds.querySelectorAll('label')].forEach((l, i) => { const [inp, ck] = l.querySelectorAll('input'); if (!inp.value.trim() || !ck.checked) return; try { const p = docBPT(inp.value); p.i = i; p.mau = MAU[i % MAU.length]; S.ps.push(p); } catch (e) { S.loi.push(`(${i + 1}) ${e.message}`); } });
      tinh(); }
    function tinh() {
      const BIG = 1e6; let P = [[-BIG, -BIG], [BIG, -BIG], [BIG, BIG], [-BIG, BIG]]; S.ps.forEach(p => { P = catDa(P, p, true); });
      S.mien = P; S.bichan = P.length >= 3 && P.every(q => Math.abs(q[0]) < BIG * 0.99 && Math.abs(q[1]) < BIG * 0.99);
      // đỉnh chính xác: cặp đường đi qua đỉnh
      S.dinh = []; const gd = [];
      for (let i = 0; i < S.ps.length; i++) for (let j = i + 1; j < S.ps.length; j++) { const g = giaoQ(S.ps[i], S.ps[j]); if (g) gd.push({ g, i, j }); }
      S.giao = gd;
      gd.forEach(z => { const x = z.g[0].v, y = z.g[1].v; if (S.ps.every(p => thoa(p, x, y, true)) && !S.dinh.some(d => d.g[0].eq(z.g[0]) && d.g[1].eq(z.g[1]))) S.dinh.push(z); });
      ve();
    }
    const nhanQ = q => q.str().replace('−', '-');
    function khungTD() {
      const xs = [0], ys = [0]; const nguon = S.dinh.length >= 2 ? S.dinh : S.giao; nguon.forEach(z => { if (Math.abs(z.g[0].v) < 1e3 && Math.abs(z.g[1].v) < 1e3) { xs.push(z.g[0].v); ys.push(z.g[1].v); } });
      if (S.dinh.length < 2) S.ps.forEach(p => { if (p.a.n && Math.abs(p.c.v / p.a.v) < 1e3) xs.push(-p.c.v / p.a.v); if (p.b.n && Math.abs(p.c.v / p.b.v) < 1e3) ys.push(-p.c.v / p.b.v); });
      if (!S.bichan && S.dinh.length) { const mx0 = Math.max(...xs) - Math.min(...xs) + 2, my0 = Math.max(...ys) - Math.min(...ys) + 2; xs.push(Math.max(...xs) + mx0 * 0.3); ys.push(Math.max(...ys) + my0 * 0.3); }
      let a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys); if (b - a < 4) { a -= 2; b += 2; } if (d - c < 4) { c -= 2; d += 2; }
      const mx = (b - a) * 0.18 + 0.5, my = (d - c) * 0.18 + 0.5; S.v = { x0: Math.floor(a - mx), x1: Math.ceil(b + mx), y0: Math.floor(c - my), y1: Math.ceil(d + my) }; dien(); ve(); }
    function dien() { ['x0', 'x1', 'y0', 'y1'].forEach(k => { th.querySelector(`[data-k=${k}]`).value = +S.v[k].toFixed(2); }); }
    function ve() { K.ve.h(); ketQua(); }
    K.ve.h = (xc, op) => {
      const x = K.ctx('h', xc, op), Wc = K.Wc.h, Hc = K.Hc.h, m = 30, V = S.v, X = t => m + (t - V.x0) / (V.x1 - V.x0) * (Wc - 2 * m), Y = t => Hc - m - (t - V.y0) / (V.y1 - V.y0) * (Hc - 2 * m);
      const kieu = th.querySelector('input[name=kmn181]:checked').value, mauMN = th.querySelector('[data-mau-mn]').value, chk = k => th.querySelector(`[data-o=${k}]`).checked;
      const khung = [[V.x0, V.y0], [V.x1, V.y0], [V.x1, V.y1], [V.x0, V.y1]], duongKhung = Pp => { x.beginPath(); Pp.forEach((q, i) => i ? x.lineTo(X(q[0]), Y(q[1])) : x.moveTo(X(q[0]), Y(q[1]))); x.closePath(); };
      x.save(); x.beginPath(); x.rect(m, m, Wc - 2 * m, Hc - 2 * m); x.clip();
      const bx = buocTruc(V.x1 - V.x0), by = buocTruc(V.y1 - V.y0);
      if (chk('luoi') && !(op && op.trong)) { x.strokeStyle = '#e8eef6'; x.lineWidth = 1; x.beginPath(); for (let t = Math.ceil(V.x0 / bx) * bx; t <= V.x1; t += bx) { x.moveTo(X(t), m); x.lineTo(X(t), Hc - m); } for (let t = Math.ceil(V.y0 / by) * by; t <= V.y1; t += by) { x.moveTo(m, Y(t)); x.lineTo(Wc - m, Y(t)); } x.stroke(); }
      // tô miền nghiệm
      if (kieu !== 'soc' && S.ps.length) { let P = khung; S.ps.forEach(p => { P = catDa(P, p, true); }); if (P.length >= 3) { duongKhung(P); x.fillStyle = mauMN + '66'; x.fill(); } }
      // gạch sọc phần bị loại của từng BPT
      if (kieu !== 'to') S.ps.forEach((p, i) => { const P = catDa(khung, p, false); if (P.length < 3) return; const goc = [Math.PI / 4, -Math.PI / 4, Math.PI / 3, -Math.PI / 3, Math.PI / 6, -Math.PI / 6][i % 6];
        C.soc(x, () => duongKhung(P), 'rgba(55,71,79,.55)', 7, goc); });
      // trục
      x.restore();
      x.strokeStyle = NAVY; x.lineWidth = 1.6; x.strokeRect(m, m, Wc - 2 * m, Hc - 2 * m);
      const oy = Math.max(m, Math.min(Hc - m, Y(0))), ox = Math.max(m, Math.min(Wc - m, X(0)));
      x.lineWidth = 1.4; x.strokeStyle = NAVY; C.muiTen(x, m, oy, Wc - m + 14, oy, { L: 9 }); C.muiTen(x, ox, Hc - m, ox, m - 14, { L: 9 });
      nhan(x, 'x', Wc - m + 12, oy + 14, { font: 'italic 16px "Times New Roman",serif' }); nhan(x, 'y', ox - 12, m - 10, { font: 'italic 16px "Times New Roman",serif' });
      x.font = '12px "Times New Roman",serif'; x.fillStyle = NAVY; x.textAlign = 'center';
      for (let t = Math.ceil(V.x0 / bx) * bx; t <= V.x1 + 1e-9; t += bx) { if (Math.abs(t) < bx / 2) continue; const px = X(t); x.beginPath(); x.moveTo(px, oy - 3); x.lineTo(px, oy + 3); x.stroke(); nhan(x, vn(t), px, oy + 13, { font: '12px "Times New Roman",serif' }); }
      for (let t = Math.ceil(V.y0 / by) * by; t <= V.y1 + 1e-9; t += by) { if (Math.abs(t) < by / 2) continue; const py = Y(t); x.beginPath(); x.moveTo(ox - 3, py); x.lineTo(ox + 3, py); x.stroke(); nhan(x, vn(t), ox - 6, py, { al: 'right', font: '12px "Times New Roman",serif' }); }
      if (V.x0 < 0 && V.x1 > 0 && V.y0 < 0 && V.y1 > 0) nhan(x, 'O', X(0) - 9, Y(0) + 11, { font: 'italic 14px "Times New Roman",serif' });
      // đường biên
      x.save(); x.beginPath(); x.rect(m, m, Wc - 2 * m, Hc - 2 * m); x.clip();
      const doan = p => { const P = []; if (Math.abs(p.b.v) > 1e-12) { [V.x0, V.x1].forEach(t => P.push([t, -(p.a.v * t + p.c.v) / p.b.v])); } else { const t = -p.c.v / p.a.v; P.push([t, V.y0], [t, V.y1]); } return P; };
      S.ps.forEach(p => { const [A, B] = doan(p); x.strokeStyle = p.mau; x.lineWidth = 2.2; x.setLineDash(p.cht ? [8, 6] : []); x.beginPath(); x.moveTo(X(A[0]), Y(A[1])); x.lineTo(X(B[0]), Y(B[1])); x.stroke(); x.setLineDash([]); });
      x.restore();
      const da = [];
      // giao điểm / đỉnh
      const ve1 = (z, dam) => { const px = X(z.g[0].v), py = Y(z.g[1].v); if (px < m - 1 || px > Wc - m + 1 || py < m - 1 || py > Hc - m + 1) return; x.fillStyle = dam ? '#c62828' : '#455a64'; x.beginPath(); x.arc(px, py, dam ? 4.2 : 3.2, 0, 7); x.fill();
        const r = veCT(x, `(${nhanQ(z.g[0])}; ${nhanQ(z.g[1])})`, px + (px > Wc - 120 ? -6 : 6), py + (py < m + 30 ? 20 : -6), { fs: 13, al: px > Wc - 120 ? 'right' : 'left', mau: dam ? '#b71c1c' : '#37474f' }); da.push([r.x, r.y, r.w, r.h], [px - 5, py - 5, 10, 10]); };
      if (chk('giao')) S.giao.forEach(z => { if (!S.dinh.includes(z)) ve1(z, false); });
      if (chk('dinh')) S.dinh.forEach(z => ve1(z, true));
      // nhãn BPT
      if (chk('nhan')) { S.ps.forEach((p, k) => { const [A, B] = doan(p); for (const t of [0.78, 0.6, 0.85, 0.3, 0.45, 0.15, 0.92]) { const px = X(A[0]) + (X(B[0]) - X(A[0])) * t, py = Y(A[1]) + (Y(B[1]) - Y(A[1])) * t; if (px < m + 20 || px > Wc - m - 20 || py < m + 14 || py > Hc - m - 10) continue;
        const b = C.doCT(x, p.nhan, 15); const L = px + 6, T = py - 8 - b.asc; if (da.some(d => L < d[0] + d[2] && L + b.w > d[0] && T < d[1] + d[3] && T + b.asc + b.des > d[1])) continue; da.push([L, T, b.w, b.asc + b.des]);
        veCT(x, p.nhan, L, py - 8, { fs: 15, mau: p.mau }); break; } }); }
    };
    function ketQua() {
      const L = S.loi.map(t => `<span class="loi">${esc(t)}</span>`);
      S.ps.forEach(p => L.push(`<span style="color:${p.mau}">■</span> (${p.i + 1}) ${katex(texBPT(p.nhan))} → đường biên d<sub>${p.i + 1}</sub>: ${katex(C.tex(ptDuong(p).replace(' = 0', '')) + '=0')} ${p.cht ? '(nét đứt – không lấy bờ)' : '(nét liền – lấy cả bờ)'}`));
      if (S.ps.length && S.mien.length < 3) L.push('<b class="loi">Hệ vô nghiệm (miền nghiệm rỗng).</b>');
      else if (S.ps.length) {
        L.push(`<b>Miền nghiệm:</b> ${S.bichan ? `đa giác ${S.dinh.length} đỉnh` : 'miền không bị chặn'}${S.dinh.length ? ' – các đỉnh: ' + S.dinh.map(z => katex(`(${z.g[0].tex()};\\,${z.g[1].tex()})`)).join(', ') : ''}.`);
        const f = th.querySelector('[data-f]').value.trim(); if (f) { try { const A = docAst(f), F = (x, y) => tinhAst(A, { x, y }); const c0 = F(0, 0), a = Q.of(F(1, 0) - c0), b = Q.of(F(0, 1) - c0), c = Q.of(c0);
          const gt = S.dinh.map(z => ({ z, v: a.mul(z.g[0]).add(b.mul(z.g[1])).add(c) })); if (!gt.length) throw Error('miền nghiệm không có đỉnh');
          L.push(`<b>F = ${esc(f)}</b> tại các đỉnh: ` + gt.map(g => katex(`F\\left(${g.z.g[0].tex()};${g.z.g[1].tex()}\\right)=${g.v.tex()}`)).join(' · '));
          const mx = gt.reduce((p, q) => q.v.v > p.v.v ? q : p), mn = gt.reduce((p, q) => q.v.v < p.v.v ? q : p);
          if (S.bichan) L.push(`<span class="c181-tt">GTLN của F là <b>${mx.v.str()}</b> tại (${mx.z.g[0].str()}; ${mx.z.g[1].str()}); GTNN của F là <b>${mn.v.str()}</b> tại (${mn.z.g[0].str()}; ${mn.z.g[1].str()}).</span>`);
          else L.push('<i>Miền nghiệm không bị chặn: F có thể không đạt GTLN hoặc GTNN – xét thêm hướng không bị chặn.</i>'); } catch (e) { L.push(`<span class="loi">F: ${esc(e.message)}</span>`); } }
      }
      kq.innerHTML = L.join('<br>');
    }
    // sự kiện
    th.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.mau != null) datMau(+b.dataset.mau);
      else if (b.hasAttribute('data-them')) { const n = ds.children.length; if (n >= 10) { C.toast('Tối đa 10 bất phương trình.'); return; } ds.appendChild(hangBPT('', n)); ds.lastChild.querySelector('input').focus(); }
      else if (b.hasAttribute('data-bot')) { if (ds.lastChild) ds.lastChild.remove(); doc(); }
      else if (b.hasAttribute('data-ve')) doc();
      else if (b.hasAttribute('data-tudong')) khungTD();
      else if (b.hasAttribute('data-motmot')) { const kx = (S.v.x1 - S.v.x0) / (K.Wc.h - 60), cy = (S.v.y0 + S.v.y1) / 2, r = kx * (K.Hc.h - 60) / 2; S.v.y0 = cy - r; S.v.y1 = cy + r; dien(); ve(); } });
    let hen = 0; th.addEventListener('input', e => { const t = e.target; if (t.dataset.k) { const v = +t.value; if (isFinite(v)) { S.v[t.dataset.k] = v; if (S.v.x1 > S.v.x0 && S.v.y1 > S.v.y0) K.ve.h(); } return; } clearTimeout(hen); hen = setTimeout(doc, 350); });
    th.addEventListener('change', e => { if (e.target.type === 'radio' || e.target.type === 'checkbox' || e.target.type === 'color') doc(); });
    // kéo dời, lăn phóng to (riêng trục)
    let keo = null; const ngoc = (px, py) => { const m = 30, Wc = K.Wc.h, Hc = K.Hc.h; return [S.v.x0 + (px - m) / (Wc - 2 * m) * (S.v.x1 - S.v.x0), S.v.y0 + (Hc - m - py) / (Hc - 2 * m) * (S.v.y1 - S.v.y0)]; };
    cv.style.touchAction = 'none';
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); keo = { p: K.toaDo('h', e), v: Object.assign({}, S.v) }; });
    cv.addEventListener('pointermove', e => { if (!keo) return; const [px, py] = K.toaDo('h', e), sx = (keo.v.x1 - keo.v.x0) / (K.Wc.h - 60), sy = (keo.v.y1 - keo.v.y0) / (K.Hc.h - 60), dx = (px - keo.p[0]) * sx, dy = (py - keo.p[1]) * sy;
      S.v = { x0: keo.v.x0 - dx, x1: keo.v.x1 - dx, y0: keo.v.y0 + dy, y1: keo.v.y1 + dy }; dien(); K.ve.h(); });
    cv.addEventListener('pointerup', () => { keo = null; });
    cv.addEventListener('wheel', e => { e.preventDefault(); const [cx, cy] = ngoc(...K.toaDo('h', e)), k = e.deltaY > 0 ? 1.15 : 0.87;
      if (!e.altKey) { S.v.x0 = cx + (S.v.x0 - cx) * k; S.v.x1 = cx + (S.v.x1 - cx) * k; } if (!e.shiftKey) { S.v.y0 = cy + (S.v.y0 - cy) * k; S.v.y1 = cy + (S.v.y1 - cy) * k; } dien(); K.ve.h(); }, { passive: false });
    datMau(3);
  }
  W.CCMien181 = { mienNghiem, _thu: { docBPT, giaoQ, catDa } };
})(window);
