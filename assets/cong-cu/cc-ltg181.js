/* =====================================================================
   BẢN 181 – ĐƯỜNG TRÒN LƯỢNG GIÁC (thay bản 179)
   • Nhãn góc to, đậm, đen (chọn cỡ chữ) · điểm góc đặc biệt màu xanh (chọn màu) · trục cos, sin có mũi tên
   • Tuỳ chọn trục tang (mũi tên trên cùng), trục côtang (mũi tên bên phải), đường thẳng OM kéo dài cắt trục tan, cot
   • MÔ HÌNH ĐỘNG: trên là đường tròn, dưới là đồ thị sin, cos, tan, cot (chọn) – M đi đến đâu đồ thị hiện ra đến đó
   ===================================================================== */
(function (W) {
  'use strict';
  const C = W.CC181; if (!C || !W.CCCongCu179) return;
  const { NAVY, nhan, veCT, vn } = C, T179 = W.CCCongCu179._thu;
  const MAUH = { sin: '#2e7d32', cos: '#1565c0', tan: '#8e24aa', cot: '#ef6c00' };
  const DB = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  function duongTronLG() {
    const o = { k: 'h', ten: 'Đường tròn lượng giác', w: 600, h: 560, nut: true };
    const K = C.khung({ id: 'cs181lg', ten: '◯ Đường tròn lượng giác', rong: 1000, cls: 'lg181', trai: `
      <div class="c181-goi">Kéo điểm <b style="color:#c62828">M</b> trên đường tròn (tự bắt góc đặc biệt) hoặc nhập góc.</div>
      <label class="c-o">Góc α (độ) <input data-l="goc" type="number" value="60" step="1"></label>
      <div class="o-nut"><button data-l="-15">− 15°</button><button data-l="+15">+ 15°</button><button data-l="-90">− 90°</button><button data-l="+90">+ 90°</button></div>
      <div class="c181-tuy"><b style="font-size:12.5px">Hiển thị</b>
        <label class="o-ck"><input type="checkbox" data-o="dacbiet" checked> Các điểm góc đặc biệt</label>
        <div class="c181-hang">Nhãn góc theo <select data-o="donvi"><option value="rad">radian (π/6…)</option><option value="do">độ (30°…)</option></select></div>
        <div class="c181-hang">Cỡ chữ nhãn <select data-o="co">${[12, 14, 16, 18, 20, 22, 24, 28].map(n => `<option ${n === 18 ? 'selected' : ''}>${n}</option>`).join('')}</select>
          <label class="o-ck"><input type="checkbox" data-o="dam" checked> Đậm, đen</label></div>
        <div class="c181-hang">Màu điểm <input type="color" data-o="maudiem" value="#1565c0"> Màu nhãn <input type="color" data-o="maunhan" value="#000000"></div>
        <label class="o-ck"><input type="checkbox" data-o="tan" checked> Trục tang (tan)</label>
        <label class="o-ck"><input type="checkbox" data-o="cot" checked> Trục côtang (cot)</label>
        <label class="o-ck"><input type="checkbox" data-o="om" checked> Đường thẳng OM kéo dài (bản chất tan, cot)</label>
        <label class="o-ck"><input type="checkbox" data-o="chieu" checked> Hình chiếu sin α, cos α</label></div>
      <div class="c181-tuy"><b style="font-size:12.5px">🎬 Mô hình động</b>
        <label class="o-ck"><input type="checkbox" data-o="dong"> Bật: trên là đường tròn, dưới là đồ thị</label>
        <div class="c181-hang">${['sin', 'cos', 'tan', 'cot'].map(f => `<label class="o-ck"><input type="checkbox" data-f="${f}" ${f === 'sin' ? 'checked' : ''}> <b style="color:${MAUH[f]}">y = ${f} x</b></label>`).join('')}</div>
        <div class="o-nut"><button data-chay>▶ Chạy M một vòng</button><select data-o="toc"><option value="40">chậm</option><option value="80" selected>vừa</option><option value="160">nhanh</option></select><button data-ve0>↺ Về 0</button></div>
        <label class="o-ck"><input type="checkbox" data-o="mo" checked> Hiện mờ cả đồ thị để đối chiếu</label></div>
      <div class="o-kq c-kq"></div>`, o: [o] });
    if (!K) return; const { th } = K, kq = th.querySelector('.c-kq'), cv = K.cv.h; cv.style.touchAction = 'none';
    const S = { d: 60, keo: false, anim: 0 };
    const chk = k => th.querySelector(`[data-o=${k}]`).checked, val = k => th.querySelector(`[data-o=${k}]`).value;
    const hamChon = () => ['sin', 'cos', 'tan', 'cot'].filter(f => th.querySelector(`[data-f=${f}]`).checked);
    const nhanGoc = g => val('donvi') === 'do' ? g + '°' : T179.radPi(g);
    function hinh() { const Wc = K.Wc.h, Hc = K.Hc.h, dong = chk('dong'), Ht = dong ? Math.min(Hc * 0.56, Wc * 0.75) : Hc, R = Math.min(Wc, Ht) * (dong ? 0.33 : 0.32); return { Wc, Hc, dong, Ht, R, cx: Wc / 2, cy: Ht / 2 + (dong ? 4 : 0) }; }
    K.ve.h = (xc, op) => {
      const x = K.ctx('h', xc, op), G = hinh(), { Wc, Ht, R, cx, cy } = G, a = S.d * Math.PI / 180, M = [cx + R * Math.cos(a), cy - R * Math.sin(a)];
      const fs = +val('co'), dam = chk('dam'), mauN = dam ? '#000' : val('maunhan'), fN = `${dam ? 'bold ' : ''}${fs}px "Times New Roman",serif`, fT = `${dam ? 'bold ' : ''}italic ${fs}px "Times New Roman",serif`;
      const L = R * 1.5;
      // trục cos, sin có mũi tên
      x.strokeStyle = '#37474f'; x.lineWidth = 1.5; C.muiTen(x, cx - L, cy, cx + L, cy, { L: 11 }); C.muiTen(x, cx, cy + L * (G.dong ? 0.95 : 1), cx, cy - L, { L: 11 });
      nhan(x, 'cos', cx + L - 6, cy + fs * 0.95, { font: fT, mau: mauN }); nhan(x, 'sin', cx + fs * 1.4, cy - L + 6, { font: fT, mau: mauN });
      // đường tròn
      x.lineWidth = 2.2; x.strokeStyle = NAVY; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
      // trục tan, cot
      const tanOn = chk('tan'), cotOn = chk('cot');
      if (tanOn) { x.strokeStyle = MAUH.tan; x.lineWidth = 1.5; C.muiTen(x, cx + R, cy + L * 0.95, cx + R, cy - L, { L: 10 }); nhan(x, 'tan', cx + R + fs * 1.3, cy - L + 8, { font: fT, mau: MAUH.tan }); }
      if (cotOn) { x.strokeStyle = MAUH.cot; x.lineWidth = 1.5; C.muiTen(x, cx - L, cy - R, cx + L, cy - R, { L: 10 }); nhan(x, 'cot', cx + L - 4, cy - R - fs * 0.85, { font: fT, mau: MAUH.cot }); }
      // điểm đặc biệt
      if (chk('dacbiet')) { const md = val('maudiem'); DB.forEach(g => { const b = g * Math.PI / 180, px = cx + R * Math.cos(b), py = cy - R * Math.sin(b); x.fillStyle = md; x.beginPath(); x.arc(px, py, 3.8, 0, 7); x.fill();
        if (g === 0) return; const k = 1 + (fs + 10) / R * 0.9, lx = cx + R * k * Math.cos(b), ly = cy - R * k * Math.sin(b); let lx2 = lx, ly2 = ly; if (tanOn && Math.abs(lx - (cx + R)) < fs * 1.3) lx2 = cx + R + fs * 1.5; if (cotOn && Math.abs(ly - (cy - R)) < fs * 1.2 && g > 0 && g < 180) ly2 = cy - R - fs * 1.25; const dd = ((g - S.d) % 180 + 180) % 180; if (dd < 1e-9 && (chk('om') || Math.abs(g - (((S.d % 360) + 360) % 360)) < 1e-9)) { const b2 = b + 0.26; lx2 = cx + R * (k + 0.05) * Math.cos(b2); ly2 = cy - R * (k + 0.05) * Math.sin(b2); if (tanOn && Math.abs(lx2 - (cx + R)) < fs * 1.3) lx2 = cx + R + fs * 1.5; }
        const t = nhanGoc(g); if (/π/.test(t) && /\//.test(t)) veCT(x, t, lx2, ly2, { fs, al: 'center', bl: 'middle', nen: 'rgba(255,255,255,.85)', mau: mauN }); else nhan(x, t, lx2, ly2, { font: fN, mau: mauN }); }); }
      // cung α
      x.strokeStyle = '#d4af37'; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, R * 0.2, 0, -a, a > 0); x.stroke(); nhan(x, 'α', cx + R * 0.3 * Math.cos(a / 2), cy - R * 0.3 * Math.sin(a / 2), { font: `bold italic ${fs}px "Times New Roman",serif`, mau: '#8a6a00' });
      // hình chiếu
      if (chk('chieu')) { x.setLineDash([5, 4]); x.lineWidth = 1.4; x.strokeStyle = MAUH.cos; x.beginPath(); x.moveTo(M[0], M[1]); x.lineTo(M[0], cy); x.stroke(); x.strokeStyle = MAUH.sin; x.beginPath(); x.moveTo(M[0], M[1]); x.lineTo(cx, M[1]); x.stroke(); x.setLineDash([]);
        x.lineWidth = 5; x.strokeStyle = MAUH.cos; x.beginPath(); x.moveTo(cx, cy); x.lineTo(M[0], cy); x.stroke(); x.strokeStyle = MAUH.sin; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, M[1]); x.stroke();
        const s = Math.sin(a), c = Math.cos(a); nhan(x, 'cos α', M[0], cy + (s >= 0 ? fs : -fs), { mau: MAUH.cos, font: `italic ${fs - 2}px "Times New Roman",serif` }); nhan(x, 'sin α', cx + (c >= 0 ? -fs * 1.7 : fs * 1.7), M[1], { mau: MAUH.sin, font: `italic ${fs - 2}px "Times New Roman",serif` }); }
      // OM kéo dài → T (trên trục tan), C' (trên trục cot)
      const ca = Math.cos(a), sa = Math.sin(a);
      if (chk('om')) { x.save(); x.strokeStyle = 'rgba(142,36,170,.75)'; x.lineWidth = 1.4; x.setLineDash([7, 4]); const t1 = L * 1.05; x.beginPath(); x.moveTo(cx - ca * t1, cy + sa * t1); x.lineTo(cx + ca * t1, cy - sa * t1); x.stroke(); x.restore(); }
      if (tanOn && Math.abs(ca) > 1e-6) { const tv = sa / ca; if (Math.abs(tv) * R < L) { const Tp = [cx + R, cy - R * tv]; x.strokeStyle = MAUH.tan; x.lineWidth = 4; x.beginPath(); x.moveTo(cx + R, cy); x.lineTo(Tp[0], Tp[1]); x.stroke(); x.fillStyle = MAUH.tan; x.beginPath(); x.arc(Tp[0], Tp[1], 5, 0, 7); x.fill(); nhan(x, 'T', Tp[0] + fs * 0.8, Tp[1] - 2, { font: fT, mau: MAUH.tan }); nhan(x, 'tan α', Tp[0] + fs * 2.6, Tp[1] + fs * 0.1, { font: `italic ${fs - 2}px "Times New Roman",serif`, mau: MAUH.tan }); } }
      if (cotOn && Math.abs(sa) > 1e-6) { const cg = ca / sa; if (Math.abs(cg) * R < L) { const Cp = [cx + R * cg, cy - R]; x.strokeStyle = MAUH.cot; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, cy - R); x.lineTo(Cp[0], Cp[1]); x.stroke(); x.fillStyle = MAUH.cot; x.beginPath(); x.arc(Cp[0], Cp[1], 5, 0, 7); x.fill(); nhan(x, 'C', Cp[0] + 2, Cp[1] - fs * 0.9, { font: fT, mau: MAUH.cot }); nhan(x, 'cot α', Cp[0], Cp[1] - fs * 1.9, { font: `italic ${fs - 2}px "Times New Roman",serif`, mau: MAUH.cot }); } }
      // OM, M
      x.lineWidth = 2.2; x.strokeStyle = '#c62828'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(M[0], M[1]); x.stroke(); x.fillStyle = '#c62828'; x.beginPath(); x.arc(M[0], M[1], 6.5, 0, 7); x.fill();
      nhan(x, 'M', M[0] - (fs * 1.1) * Math.cos(a - 0.35), M[1] + (fs * 1.1) * Math.sin(a - 0.35), { font: fT, mau: '#c62828' }); nhan(x, 'O', cx - fs * 0.7, cy + fs * 0.8, { font: fT, mau: mauN }); nhan(x, 'A', cx + R + fs * 0.6, cy + fs * 0.8, { font: fT, mau: mauN });
      // đồ thị động
      if (G.dong) veDoThi(x, G, fs);
    };
    function veDoThi(x, G, fs) {
      const { Wc, Hc, Ht } = G, hs = hamChon(), top = Ht + 14, bot = Hc - 22, l = 46, r = Wc - 22, coTC = hs.some(f => f === 'tan' || f === 'cot'), ym = coTC ? 3 : 1.35;
      const lo = Math.min(0, Math.floor(S.d / 360) * 2 * Math.PI, S.d * Math.PI / 180), hi = Math.max(2 * Math.PI, S.d * Math.PI / 180 + 0.0001), X = t => l + (t - lo) / (hi - lo) * (r - l), cy = (top + bot) / 2, Y = v => cy - v / ym * (bot - top) / 2;
      x.strokeStyle = '#cfd8e3'; x.lineWidth = 1; x.strokeRect(l - 30, top - 6, r - l + 44, bot - top + 18);
      // lưới π/2
      x.save(); x.strokeStyle = '#eceff5'; x.beginPath(); for (let k = Math.ceil(lo / (Math.PI / 2)); k * Math.PI / 2 <= hi + 1e-9; k++) { const px = X(k * Math.PI / 2); x.moveTo(px, top); x.lineTo(px, bot); } x.stroke(); x.restore();
      x.strokeStyle = NAVY; x.lineWidth = 1.4; C.muiTen(x, l - 24, cy, r + 16, cy, { L: 9 }); C.muiTen(x, X(0), bot + 6, X(0), top - 4, { L: 9 });
      nhan(x, 'x', r + 12, cy + 14, { font: 'italic 15px "Times New Roman",serif' }); nhan(x, 'y', X(0) + 12, top + 4, { font: 'italic 15px "Times New Roman",serif' });
      for (let k = Math.ceil(lo / (Math.PI / 2)); k * Math.PI / 2 <= hi + 1e-9; k++) { if (!k) continue; const px = X(k * Math.PI / 2); x.beginPath(); x.moveTo(px, cy - 3); x.lineTo(px, cy + 3); x.stroke(); const t = T179.radPi(k * 90); if (/\//.test(t)) veCT(x, t, px, cy + 22, { fs: 13, al: 'center', bl: 'middle', nen: 'rgba(255,255,255,.85)' }); else nhan(x, t, px, cy + 14, { font: '13px "Times New Roman",serif' }); }
      [1, -1].concat(coTC ? [2, -2] : []).forEach(v => { const py = Y(v); x.beginPath(); x.moveTo(X(0) - 3, py); x.lineTo(X(0) + 3, py); x.stroke(); nhan(x, String(v).replace('-', '−'), X(0) - 12, py, { font: '12px "Times New Roman",serif' }); });
      const F = { sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: t => 1 / Math.tan(t) }, aR = S.d * Math.PI / 180, ban = Math.min(0, aR), het = Math.max(0, aR);
      x.save(); x.beginPath(); x.rect(l - 30, top - 6, r - l + 44, bot - top + 18); x.clip();
      const duong = (f, a, b, mau, w, mo) => { x.strokeStyle = mau; x.lineWidth = w; x.globalAlpha = mo ? 0.22 : 1; x.beginPath(); let co = false, py0 = 0; const N = Math.max(2, Math.round((X(b) - X(a)) * 2));
        for (let i = 0; i <= N; i++) { const t = a + (b - a) * i / N, v = F[f](t), py = Y(v); if (!isFinite(py) || Math.abs(v) > ym * 1.6 || (co && Math.abs(py - py0) > (bot - top))) { co = false; py0 = py; continue; } co ? x.lineTo(X(t), py) : x.moveTo(X(t), py); co = true; py0 = py; } x.stroke(); x.globalAlpha = 1; };
      hs.forEach(f => { if (chk('mo')) duong(f, lo, hi, MAUH[f], 1.5, true); duong(f, ban, het, MAUH[f], 2.6, false);
        const v = F[f](aR); if (isFinite(v) && Math.abs(v) <= ym * 1.2) { x.fillStyle = MAUH[f]; x.beginPath(); x.arc(X(aR), Y(v), 4.6, 0, 7); x.fill(); } });
      x.setLineDash([5, 4]); x.strokeStyle = '#c62828'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(X(aR), top); x.lineTo(X(aR), bot); x.stroke(); x.setLineDash([]);
      x.restore();
      hs.forEach((f, i) => nhan(x, `y = ${f} x`, X(0) + 26 + i * 96, top + 10, { al: 'left', font: 'bold italic 14px "Times New Roman",serif', mau: MAUH[f] }));
    }
    function ketQua() {
      const a = S.d * Math.PI / 180, v = T179.gtDep(S.d), s = Math.sin(a), c = Math.cos(a), tq = ((S.d % 360) + 360) % 360, gp = [0, 90, 180, 270].includes(tq) ? 'trên trục' : 'góc phần tư thứ ' + ['I', 'II', 'III', 'IV'][Math.floor(tq / 90)];
      const cotT = Math.abs(s) < 1e-9 ? 'không xác định' : v && v[2] !== 'không xác định' && v[2] !== '0' ? (({ '1': '1', '−1': '−1', '√3': '√3/3', '−√3': '−√3/3', '√3/3': '√3', '−√3/3': '−√3' })[v[2]] || vn(c / s, 4)) : Math.abs(c) < 1e-9 ? '0' : vn(c / s, 4);
      kq.innerHTML = `<b>α = ${vn(S.d, 2)}° = ${Number.isInteger(S.d) ? T179.radPi(S.d) : vn(a, 4)}</b> (rad) · M ở ${gp}<br>
        <span style="color:${MAUH.sin}">sin α = <b>${v ? v[0] : vn(s, 4)}</b></span> · <span style="color:${MAUH.cos}">cos α = <b>${v ? v[1] : vn(c, 4)}</b></span><br>
        <span style="color:${MAUH.tan}">tan α = <b>${v ? v[2] : Math.abs(c) < 1e-9 ? 'không xác định' : vn(s / c, 4)}</b></span> · <span style="color:${MAUH.cot}">cot α = <b>${cotT}</b></span><br>
        <small>tan α = tung độ điểm T (giao của OM với trục tan) · cot α = hoành độ điểm C (giao của OM với trục cot).</small>`;
    }
    const datGoc = d => { S.d = Math.round(d * 100) / 100; th.querySelector('[data-l=goc]').value = S.d; K.ve.h(); ketQua(); };
    const doiCao = () => { const dong = chk('dong'); o.h = dong ? Math.round(o.w * 1.42) : 560; K.dat('h', K.Wc.h, Math.round(K.Wc.h * o.h / o.w)); if (K.w._coGian) K.w._coGian(); K.ve.h(); };
    th.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.l) datGoc(S.d + (+b.dataset.l));
      else if (b.hasAttribute('data-ve0')) { cancelAnimationFrame(S.anim); S.anim = 0; th.querySelector('[data-chay]').textContent = '▶ Chạy M một vòng'; datGoc(0); }
      else if (b.hasAttribute('data-chay')) { if (S.anim) { cancelAnimationFrame(S.anim); S.anim = 0; b.textContent = '▶ Chạy M một vòng'; return; }
        if (!chk('dong')) { th.querySelector('[data-o=dong]').checked = true; doiCao(); } const toc = +val('toc'); let t0 = null; const d0 = S.d >= 360 || S.d < 0 ? 0 : S.d; b.textContent = '⏸ Dừng';
        const buoc = t => { if (t0 == null) t0 = t; const d = d0 + (t - t0) / 1000 * toc; if (d >= 360) { datGoc(360); S.anim = 0; b.textContent = '▶ Chạy M một vòng'; return; } datGoc(d); S.anim = requestAnimationFrame(buoc); }; S.anim = requestAnimationFrame(buoc); } });
    th.addEventListener('change', e => { const t = e.target; if (t.dataset.l === 'goc') datGoc(+t.value || 0); else if (t.dataset.o === 'dong') doiCao(); else { K.ve.h(); } });
    th.addEventListener('input', e => { if (e.target.type === 'color') K.ve.h(); });
    cv.addEventListener('pointerdown', e => { const [px, py] = K.toaDo('h', e), G = hinh(); if (py > G.Ht + 6) return; S.keo = true; cv.setPointerCapture(e.pointerId); keo(e); });
    const keo = e => { if (!S.keo) return; const [px, py] = K.toaDo('h', e), G = hinh(); let d = Math.atan2(G.cy - py, px - G.cx) * 180 / Math.PI; if (d < 0) d += 360; const g = DB.concat([360]).find(z => Math.abs(z - d) < 3.5); datGoc(g != null ? g % 360 : Math.round(d)); };
    cv.addEventListener('pointermove', keo); cv.addEventListener('pointerup', () => { S.keo = false; });
    datGoc(60);
  }
  W.CCCongCu179.duongTronLG = duongTronLG; W.CCLtg181 = { duongTronLG };
})(window);
