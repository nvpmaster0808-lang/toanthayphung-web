/* =====================================================================
   BẢN 181 – CHIA NHÓM ĐỒ VẬT (mẫu giáo, tiền tiểu học, lớp 1) + ĐỔI ĐƠN VỊ ĐO
   • Chia nhóm: chọn đồ vật (cá, hoa, đồ dùng học tập, rau, củ, quả, xe cộ, nhà bếp, phòng khách, phòng ngủ, phòng tắm),
     số lượng, mỗi nhóm mấy cái / chia mấy nhóm → tự chia (có hoạt hình), tổng kết số nhóm, dư, tổng.
     Học sinh tự làm: KÉO THẢ đồ vật vào vòng nhóm, hoặc TỰ VẼ KHOANH quanh các hình – app tự đếm.
   • Đổi đơn vị: độ dài, khối lượng, diện tích, thể tích – dung tích, thời gian, vận tốc, góc; bảng đơn vị bậc thang
     (dời dấu phẩy), các bước giải thích, dạng hỗn hợp (3 m 5 cm), luyện tập chấm điểm.
   ===================================================================== */
(function (W) {
  'use strict';
  const C = W.CC181; if (!C) return;
  const { NAVY, esc, Q, nhan, katex } = C;
  /* ===================== CHIA NHÓM ===================== */
  const DO = {
    ca: ['Các loài cá', '🐟🐠🐡🦈🐋🐬'], hoa: ['Hoa', '🌸🌼🌻🌷🌹🌺'], hoctap: ['Đồ dùng học tập', '✏️📏📐✂️📚🖍️🎒📒'], rau: ['Rau', '🥬🥦🥒🫑🌿'], cu: ['Củ', '🥕🥔🧅🧄🍠'],
    qua: ['Quả', '🍎🍊🍌🍇🍓🍉🍐🍑🥭🍍'], xe: ['Phương tiện giao thông', '🚗🚌🚲🛵✈️🚢🚂🚕'], bep: ['Nhà bếp', '🍳🥄🍴🫖🥣🧂🍶'], khach: ['Phòng khách', '🛋️📺🪴🖼️🕰️💡'],
    ngu: ['Phòng ngủ', '🛏️🧸⏰👕🧦🪞'], tam: ['Phòng tắm', '🛁🚿🧼🪥🧴🧽']
  };
  const tach = s => [...new Intl.Segmenter ? new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(s) : s].map(z => z.segment || z);
  const MAU = ['#e53935', '#1e88e5', '#43a047', '#fb8c00', '#8e24aa', '#00897b', '#f4511e', '#3949ab', '#c0ca33', '#6d4c41'];
  function chiaNhom() {
    const K = C.khung({ id: 'cs181cn', ten: '🧺 Chia nhóm đồ vật (mẫu giáo – lớp 1)', rong: 1040, cls: 'cn181', trai: `
      <label class="c-o">Đồ vật <select data-c="loai">${Object.entries(DO).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select></label>
      <label class="o-ck"><input type="checkbox" data-c="tron"> Trộn nhiều đồ vật khác nhau</label>
      <div class="c181-hang">Số đồ vật <input type="number" data-c="n" min="1" max="60" value="13"></div>
      <div class="c181-hang"><select data-c="kieu"><option value="moi">Mỗi nhóm có</option><option value="so">Chia đều thành</option></select><input type="number" data-c="k" min="1" max="20" value="3"> <span data-c="dv">đồ vật</span></div>
      <div class="o-nut"><button data-c="rai">🔀 Rải đồ vật</button><button data-c="chia" class="chinh">✨ Chia nhóm</button></div>
      <div class="c181-tuy"><b style="font-size:12.5px">Học sinh tự làm</b>
        <div class="o-nut"><button data-c="keo">🖐 Kéo thả vào vòng</button><button data-c="ve">✏️ Tự khoanh</button><button data-c="xoave">🧽 Xoá nét khoanh</button></div>
        <div class="c181-goi">Kéo thả: kéo từng hình vào các vòng nhóm. Tự khoanh: dùng chuột / bút vẽ vòng quanh các hình – app tự đếm mỗi vòng.</div></div>
      <label class="o-ck"><input type="checkbox" data-c="so" checked> Ghi số đếm cạnh mỗi nhóm</label>
      <div class="o-kq c-kq"></div>`, o: [{ k: 'h', ten: 'Chia nhóm', w: 640, h: 520, nut: true }] });
    if (!K) return; const { th } = K, kq = th.querySelector('.c-kq'), cv = K.cv.h; cv.style.touchAction = 'none';
    const S = { it: [], vong: [], net: [], che: 'tu', dang: null, anim: 0 };
    const v = k => th.querySelector(`[data-c=${k}]`), so = k => Math.max(1, Math.min(+v(k).max || 99, Math.round(+v(k).value) || 1));
    const icon = () => tach(DO[v('loai').value][1]);
    function rai() { const n = so('n'), ic = icon(), Wc = K.Wc.h, Hc = K.Hc.h, tron = v('tron').checked, cot = Math.ceil(Math.sqrt(n * 1.6)), hang = Math.ceil(n / cot);
      S.it = Array.from({ length: n }, (_, i) => { const c = i % cot, r = Math.floor(i / cot); const x = 50 + (Wc - 100) * (cot > 1 ? c / (cot - 1) : 0.5) + (Math.random() - 0.5) * 18, y = Hc * 0.55 + (hang > 1 ? (r / (hang - 1) - 0.5) : 0) * Hc * 0.5 + (Math.random() - 0.5) * 14; return { e: tron ? ic[(i * 7 + 3) % ic.length] : ic[0], x, y, g: -1 }; });
      S.vong = []; S.net = []; S.che = 'tu'; ve(); tongKet(); }
    function oVong(k, tren) { const Wc = K.Wc.h, Hc = K.Hc.h, cot = Math.min(k, Math.max(2, Math.ceil(Math.sqrt(k * 1.8)))), hang = Math.ceil(k / cot), h = tren ? Hc * 0.62 : Hc * 0.92, rw = (Wc - 20) / cot, rh = (h - 10) / hang;
      return Array.from({ length: k }, (_, i) => ({ x: 10 + rw * (i % cot) + rw / 2, y: 12 + rh * Math.floor(i / cot) + rh / 2, rx: rw / 2 - 8, ry: rh / 2 - 8, mau: MAU[i % MAU.length] })); }
    function viTriTrong(V, j, m) { const c = Math.ceil(Math.sqrt(m * V.rx / V.ry)), r = Math.ceil(m / c), i = j % c, h = Math.floor(j / c); return [V.x + (c > 1 ? (i / (c - 1) - 0.5) * V.rx * 1.2 : 0), V.y + (r > 1 ? (h / (r - 1) - 0.5) * V.ry * 1.1 : 0)]; }
    function chia() {
      const n = S.it.length, k = so('k'), moi = v('kieu').value === 'moi', ng = moi ? Math.floor(n / k) : k, m = moi ? k : Math.floor(n / k);
      if (!ng || !m) { C.toast(moi ? 'Không đủ đồ vật để tạo một nhóm.' : 'Số nhóm nhiều hơn số đồ vật.'); }
      S.vong = oVong(Math.max(ng, 0), true); S.che = 'tu'; S.net = [];
      const du = n - ng * m, dich = S.it.map((t, i) => { if (i < ng * m) { const g = Math.floor(i / m); t.g = g; const [x, y] = viTriTrong(S.vong[g], i % m, m); return [x, y]; } t.g = -1; const j = i - ng * m, Wc = K.Wc.h; return [Wc / 2 + (j - (du - 1) / 2) * 46, K.Hc.h * 0.86]; });
      const tu = S.it.map(t => [t.x, t.y]), t0 = performance.now(); cancelAnimationFrame(S.anim);
      const buoc = t => { const u = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - u, 3); S.it.forEach((it, i) => { it.x = tu[i][0] + (dich[i][0] - tu[i][0]) * e; it.y = tu[i][1] + (dich[i][1] - tu[i][1]) * e; }); ve(); if (u < 1) S.anim = requestAnimationFrame(buoc); else tongKet(); };
      S.anim = requestAnimationFrame(buoc); }
    function cheKeo() { const k = so('k'), moi = v('kieu').value === 'moi', n = S.it.length, ng = moi ? Math.max(1, Math.floor(n / k)) : k; S.vong = oVong(ng, true); S.it.forEach((t, i) => { t.g = -1; }); rai2(); S.che = 'keo'; S.net = []; ve(); tongKet(); C.toast('Kéo từng hình vào các vòng nhóm nhé!'); }
    function rai2() { const n = S.it.length, Wc = K.Wc.h, Hc = K.Hc.h, cot = Math.min(n, 12); S.it.forEach((t, i) => { t.x = 34 + (Wc - 68) * (cot > 1 ? (i % cot) / (cot - 1) : 0.5); t.y = Hc * 0.72 + Math.floor(i / cot) * 40; }); }
    const trongVong = (V, x, y) => ((x - V.x) / V.rx) ** 2 + ((y - V.y) / V.ry) ** 2 <= 1;
    const trongDa = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c; return c; };
    function demNhom() { if (S.che === 've') return S.net.map(P => S.it.filter(t => trongDa(P, t.x, t.y)).length); return S.vong.map(V => S.it.filter(t => (S.che === 'keo' ? trongVong(V, t.x, t.y) : t.g === S.vong.indexOf(V))).length); }
    function ve() { K.ve.h(); }
    K.ve.h = (xc, op) => { const x = K.ctx('h', xc, op), dem = demNhom(), ghi = v('so').checked;
      S.vong.forEach((V, i) => { x.save(); x.strokeStyle = V.mau; x.lineWidth = 3; x.setLineDash([10, 6]); x.fillStyle = V.mau + '14'; x.beginPath(); x.ellipse(V.x, V.y, V.rx, V.ry, 0, 0, 7); x.fill(); x.stroke(); x.restore();
        if (ghi) nhan(x, String(dem[i]), V.x + V.rx * 0.78, V.y - V.ry * 0.82, { font: 'bold 22px "Be Vietnam Pro",sans-serif', mau: V.mau }); });
      if (S.che === 'tu' && S.vong.length && S.it.some(t => t.g < 0)) nhan(x, 'Thừa ra', K.Wc.h / 2, K.Hc.h * 0.86 - 34, { font: 'bold 16px "Be Vietnam Pro",sans-serif', mau: '#b71c1c' });
      S.net.forEach((P, i) => { x.save(); x.strokeStyle = MAU[i % MAU.length]; x.lineWidth = 3.2; x.lineJoin = x.lineCap = 'round'; x.beginPath(); P.forEach((p, j) => j ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); if (!S.dangVe || i < S.net.length - 1) x.closePath(); x.stroke(); x.restore();
        if (ghi && (!S.dangVe || i < S.net.length - 1)) { const mx = Math.max(...P.map(p => p[0])), my = Math.min(...P.map(p => p[1])); nhan(x, String(dem[i]), mx, my, { font: 'bold 22px "Be Vietnam Pro",sans-serif', mau: MAU[i % MAU.length] }); } });
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '34px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; S.it.forEach(t => x.fillText(t.e, t.x, t.y)); };
    function tongKet() {
      const n = S.it.length, dem = demNhom(), ten = DO[v('loai').value][0].toLowerCase(), k = so('k'), moi = v('kieu').value === 'moi', L = [];
      L.push(`<b>Tổng số đồ vật: ${n}</b>`);
      if (S.che === 'tu' && S.vong.length) { const m = dem[0] || 0, ng = S.vong.length, du = n - ng * m;
        L.push(`Có <b>${ng}</b> nhóm, mỗi nhóm <b>${m}</b> đồ vật, còn thừa <b>${du}</b> đồ vật.`);
        L.push(`<span class="c181-tt">${ng} nhóm × ${m} = ${ng * m}; ${ng * m} + ${du} = ${n}</span>`);
        L.push(`<span class="c181-tt">Phép chia: ${n} : ${moi ? k : ng} = ${moi ? ng : m}${du ? ` (dư ${du})` : ''}</span>`); }
      else if (S.che !== 'tu') { const tong = dem.reduce((a, b) => a + b, 0); L.push(dem.map((d, i) => `<span style="color:${MAU[i % MAU.length]}">Nhóm ${i + 1}: <b>${d}</b></span>`).join(' · ') || '<i>Chưa có nhóm nào.</i>');
        L.push(`Đã xếp vào nhóm: <b>${tong}</b> · còn ở ngoài: <b>${n - tong}</b>`);
        if (dem.length) { const deu = dem.every(d => d === dem[0]) && dem[0] > 0; L.push(deu ? `<span class="c181-tt dung">✔ Các nhóm đều có ${dem[0]} đồ vật${n - tong ? `, thừa ${n - tong}` : ''}.</span>` : `<span class="c181-tt sai">Các nhóm chưa bằng nhau – con kiểm tra lại nhé!</span>`);
          if (moi && S.che === 'keo') L.push(`<small>Yêu cầu: mỗi nhóm có ${k} đồ vật.</small>`); } }
      kq.innerHTML = L.join('<br>'); }
    // tương tác chuột
    cv.addEventListener('pointerdown', e => { const [px, py] = K.toaDo('h', e); cv.setPointerCapture(e.pointerId);
      if (S.che === 've') { S.net.push([[px, py]]); S.dangVe = true; ve(); return; }
      if (S.che === 'keo') { for (let i = S.it.length - 1; i >= 0; i--) { const t = S.it[i]; if (Math.abs(t.x - px) < 22 && Math.abs(t.y - py) < 22) { S.dang = { t, dx: t.x - px, dy: t.y - py }; S.it.push(S.it.splice(i, 1)[0]); return; } } } });
    cv.addEventListener('pointermove', e => { const [px, py] = K.toaDo('h', e);
      if (S.dangVe) { const P = S.net[S.net.length - 1], l = P[P.length - 1]; if (Math.hypot(px - l[0], py - l[1]) > 3) { P.push([px, py]); ve(); } return; }
      if (S.dang) { S.dang.t.x = px + S.dang.dx; S.dang.t.y = py + S.dang.dy; ve(); } });
    const tha = () => { if (S.dangVe) { S.dangVe = false; const P = S.net[S.net.length - 1]; if (P.length < 8) S.net.pop(); ve(); tongKet(); } if (S.dang) { S.dang = null; ve(); tongKet(); } };
    cv.addEventListener('pointerup', tha); cv.addEventListener('pointercancel', tha);
    th.addEventListener('click', e => { const b = e.target.closest('button[data-c]'); if (!b) return; const k = b.dataset.c;
      if (k === 'rai') rai(); else if (k === 'chia') { if (!S.it.length) rai(); chia(); } else if (k === 'keo') { if (!S.it.length) rai(); cheKeo(); }
      else if (k === 've') { if (!S.it.length) rai(); S.vong = []; S.it.forEach(t => { t.g = -1; }); S.che = 've'; S.net = []; ve(); tongKet(); C.toast('Vẽ vòng khoanh quanh các hình – mỗi vòng là một nhóm.'); }
      else if (k === 'xoave') { S.net = []; ve(); tongKet(); } });
    th.addEventListener('change', e => { const k = e.target.dataset.c; if (k === 'kieu') v('dv').textContent = e.target.value === 'moi' ? 'đồ vật' : 'nhóm'; if (k === 'loai' || k === 'tron' || k === 'n') rai(); else if (k === 'so') ve(); });
    rai();
  }

  /* ===================== ĐỔI ĐƠN VỊ ===================== */
  const q = (a, b) => new Q(a, b || 1);
  const DL = {
    dai: { ten: 'Độ dài', bang: 1, dv: [['km', q(1000)], ['hm', q(100)], ['dam', q(10)], ['m', q(1)], ['dm', q(1, 10)], ['cm', q(1, 100)], ['mm', q(1, 1000)]], meo: 'Mỗi đơn vị đo độ dài gấp 10 lần đơn vị bé hơn liền sau – mỗi đơn vị ứng với 1 chữ số.' },
    kl: { ten: 'Khối lượng', bang: 1, dv: [['tấn', q(1000000)], ['tạ', q(100000)], ['yến', q(10000)], ['kg', q(1000)], ['hg', q(100)], ['dag', q(10)], ['g', q(1)]], meo: 'Mỗi đơn vị đo khối lượng gấp 10 lần đơn vị bé hơn liền sau – mỗi đơn vị ứng với 1 chữ số.' },
    dt: { ten: 'Diện tích', bang: 2, dv: [['km²', q(1000000)], ['hm² (ha)', q(10000)], ['dam² (a)', q(100)], ['m²', q(1)], ['dm²', q(1, 100)], ['cm²', q(1, 10000)], ['mm²', q(1, 1000000)]], meo: 'Mỗi đơn vị đo diện tích gấp 100 lần đơn vị bé hơn liền sau – mỗi đơn vị ứng với 2 chữ số. 1 ha = 1 hm², 1 a = 1 dam².' },
    tt: { ten: 'Thể tích – dung tích', bang: 3, dv: [['m³', q(1)], ['dm³ (lít)', q(1, 1000)], ['cm³ (ml)', q(1, 1000000)], ['mm³', q(1, 1000000000)]], phu: [['lít', q(1, 1000)], ['ml', q(1, 1000000)]], meo: 'Mỗi đơn vị đo thể tích gấp 1000 lần đơn vị bé hơn liền sau – mỗi đơn vị ứng với 3 chữ số. 1 dm³ = 1 lít, 1 cm³ = 1 ml.' },
    tg: { ten: 'Thời gian', dv: [['tuần', q(604800)], ['ngày', q(86400)], ['giờ', q(3600)], ['phút', q(60)], ['giây', q(1)]], phu2: [['thế kỉ', q(1200)], ['năm', q(12)], ['tháng', q(1)]], meo: '1 tuần = 7 ngày; 1 ngày = 24 giờ; 1 giờ = 60 phút; 1 phút = 60 giây · 1 thế kỉ = 100 năm; 1 năm = 12 tháng.' },
    vt: { ten: 'Vận tốc', dv: [['km/giờ', q(1000, 3600)], ['km/phút', q(1000, 60)], ['m/phút', q(1, 60)], ['m/giây', q(1)]], meo: '1 km/giờ = 1000 m : 60 phút = 50/3 m/phút = 1000 m : 3600 giây = 5/18 m/giây.' },
    goc: { ten: 'Góc', dv: [['độ (°)', q(3600)], ['phút (′)', q(60)], ['giây (″)', q(1)], ['radian', null]], meo: '1° = 60′; 1′ = 60″; 180° = π rad.' }
  };
  const dsDV = k => { const d = DL[k]; return d.dv.concat(d.phu || [], d.phu2 || []); };
  const nhomTG = t => DL.tg.phu2.some(z => z[0] === t) ? 2 : 1;
  function soTP(x) {     // Q → chuỗi thập phân (nếu hữu hạn) hoặc phân số
    let d = x.d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; if (d !== 1) return { tp: false, s: x.str() };
    const am = x.n < 0, n = Math.abs(x.n);
    let p = 0, D = x.d; while (D !== 1) { if (D % 10 === 0) D /= 10; else if (D % 2 === 0) D /= 2; else D /= 5; p++; } const f = 10 ** p / x.d, v = BigInt(n) * BigInt(Math.round(f)), sv = v.toString().padStart(p + 1, '0');
    const nguyen = p ? sv.slice(0, -p) : sv, le = p ? sv.slice(-p).replace(/0+$/, '') : ''; return { tp: true, s: (am ? '−' : '') + nhomSo(nguyen) + (le ? ',' + le : '') };
  }
  const nhomSo = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  function docSoDo(s, k) {     // "3 m 5 cm" hoặc "2,5" → Q theo đơn vị gốc; trả về {tong, phan:[[so, dv]]}
    const ds = dsDV(k).map(z => z[0].split(' ')[0]).sort((a, b) => b.length - a.length);
    const re = new RegExp(`([+-]?\\d+(?:[.,]\\d+)?(?:\\/\\d+)?)\\s*(${ds.map(z => z.replace(/[()]/g, '\\$&')).join('|')})?`, 'g'); const ph = []; let m;
    const t = s.replace(/[−–]/g, '-').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2'); while ((m = re.exec(t))) { if (!m[1]) continue; ph.push([C.docQ(m[1].replace('.', ',')), m[2] || null]); }
    return ph;
  }
  function doiDonVi() {
    const K = C.khung({ id: 'cs181dv', ten: '⚖️ Đổi đơn vị đo', rong: 1000, cls: 'dv181', trai: `
      <label class="c-o">Đại lượng <select data-d="dl">${Object.entries(DL).map(([k, v]) => `<option value="${k}">${v.ten}</option>`).join('')}</select></label>
      <label class="c-o">Số đo (vd: 2,5 · 3 m 5 cm · 1/4) <input class="c-in" data-d="so" value="2,5"></label>
      <div class="c181-hang">Từ <select data-d="tu"></select> sang <select data-d="sang"></select> <button data-d="dao" title="Đổi chiều">⇄</button></div>
      <div class="o-kq c-kq c181-buoc" data-d="kq"></div>
      <div class="c181-tuy"><b style="font-size:12.5px">🎯 Luyện tập</b>
        <div class="o-nut"><button data-d="cau" class="chinh">Câu hỏi mới</button><select data-d="muc"><option value="1">Dễ (số tự nhiên)</option><option value="2">Vừa (số thập phân)</option><option value="3">Khó (hỗn hợp, phân số)</option></select></div>
        <div data-d="de" class="c181-tt"></div><div class="c181-hang"><input class="c-in" data-d="tl" placeholder="Nhập đáp số" style="flex:1"><button data-d="kt">Kiểm tra</button></div>
        <div data-d="nx" class="c181-tt"></div><div data-d="diem" class="c181-goi"></div></div>`, o: [{ k: 'h', ten: 'Bảng đơn vị', w: 620, h: 300, nut: true }] });
    if (!K) return; const { th } = K, d = k => th.querySelector(`[data-d=${k}]`);
    const S = { diem: 0, cau: 0, de: null };
    function datDL() { const k = d('dl').value, ds = dsDV(k); d('tu').innerHTML = d('sang').innerHTML = ds.map(z => `<option>${z[0]}</option>`).join(''); const mac = { dai: ['km', 'm'], kl: ['kg', 'g'], dt: ['m²', 'dm²'], tt: ['m³', 'dm³ (lít)'], tg: ['giờ', 'phút'], vt: ['km/giờ', 'm/giây'], goc: ['độ (°)', 'radian'] }[k]; d('tu').value = mac[0]; d('sang').value = mac[1]; tinh(); }
    const heSo = (k, t) => (dsDV(k).find(z => z[0] === t) || [])[1];
    function doi(k, x, tu, sang) { if (k === 'goc' && (tu === 'radian' || sang === 'radian')) { if (tu === sang) return { v: x, pi: tu === 'radian' }; if (sang === 'radian') return { v: x.mul(heSo(k, tu)).div(648000), pi: true }; return { v: x.mul(648000).div(heSo(k, sang)), pi: false }; }
      if (k === 'tg' && nhomTG(tu) !== nhomTG(sang)) throw Error('Không đổi trực tiếp giữa (giây, phút, giờ, ngày, tuần) và (tháng, năm, thế kỉ) vì số ngày của tháng, năm không cố định.');
      return { v: x.mul(heSo(k, tu)).div(heSo(k, sang)) }; }
    const ten = t => t.split(' ')[0];
    function tinh() {
      const k = d('dl').value, tu = d('tu').value, sang = d('sang').value, L = []; S.r = null;
      try { const ph = docSoDo(d('so').value, k); if (!ph.length || ph.some(p => !p[0])) throw Error('Chưa đọc được số đo.');
        let x = new Q(0); const pt = []; ph.forEach(([so, dv]) => { const u = dv ? dsDV(k).find(z => ten(z[0]) === dv)[0] : tu; const r = doi(k, so, u, tu); x = x.add(r.v); pt.push(`${soTP(so).s} ${ten(u)}`); });
        const r = doi(k, x, tu, sang); S.r = { x, v: r.v, tu, sang, k, pi: r.pi };
        const goc = `${pt.join(' ')}`, kq = r.pi ? `${r.v.n === 1 ? '' : r.v.n === -1 ? '−' : String(r.v.n).replace('-', '−')}π${r.v.d > 1 ? '/' + r.v.d : ''} rad` : `${soTP(r.v).s} ${ten(sang)}`; const tp = soTP(r.v);
        L.push(`<b style="font-size:17px">${esc(goc)} = <span style="color:#c62828">${esc(kq)}</span></b>${!tp.tp && !r.pi ? ` ≈ ${C.vn(r.v.v, 4)} ${ten(sang)}` : ''}`);
        // giải thích
        const a = heSo(k, tu), b = heSo(k, sang);
        const coDV = ph.some(p => p[1]);
        if (coDV && !r.pi) { const tung = ph.map(([so, dv]) => { const u = dv ? dsDV(k).find(z => ten(z[0]) === dv)[0] : tu; return { so, u, v: doi(k, so, u, sang).v }; });
          L.push(`<b class="bb">Bước 1.</b> Đổi từng phần sang ${ten(sang)}: ` + tung.map(t => `${soTP(t.so).s} ${ten(t.u)} = ${soTP(t.v).s} ${ten(sang)}`).join('; ') + '.');
          if (tung.length > 1) L.push(`<b class="bb">Bước 2.</b> Cộng lại: ${tung.map(t => soTP(t.v).s).join(' + ')} = ${soTP(r.v).s} ${ten(sang)}.`); }
        else if (a && b && tu !== sang) { const t = a.div(b); const st = ph.length > 1 ? 'Bước 2.' : 'Bước 1.';
          if (t.v >= 1) L.push(`<b class="bb">${st}</b> 1 ${ten(tu)} = ${soTP(t).s} ${ten(sang)} nên ${soTP(x).s} ${ten(tu)} = ${soTP(x).s} × ${soTP(t).s} = ${soTP(r.v).s} ${ten(sang)}.`);
          else { const t2 = b.div(a); L.push(`<b class="bb">${st}</b> 1 ${ten(sang)} = ${soTP(t2).s} ${ten(tu)} nên ${soTP(x).s} ${ten(tu)} = ${soTP(x).s} : ${soTP(t2).s} = ${soTP(r.v).s} ${ten(sang)}.`); } }
        if (r.pi !== undefined && tu !== sang) L.push(`<b class="bb">Bước 1.</b> 180° = π rad nên ${sang === 'radian' ? `${soTP(x).s}${ten(tu) === 'độ' ? '°' : ' ' + ten(tu)} = ${soTP(x).s} × π/180 = ${kq}` : `${soTP(x).s}π rad = ${soTP(x).s} × 180° = ${soTP(r.v).s} ${ten(sang)}`}.`);
        // dạng hỗn hợp
        if (DL[k].bang && tp.tp && !r.pi) { const us = [...new Set(ph.map(p => p[1] ? dsDV(k).find(z => ten(z[0]) === p[1])[0] : tu))], hs = us.map(u => heSo(k, u)).filter(h => h.v > heSo(k, sang).v), U = hs.length ? hs.reduce((p, q) => q.v > p.v ? q : p) : null;
          if (U) { const tong = r.v.mul(heSo(k, sang)), n = Math.floor(tong.div(U).v + 1e-12), du = tong.sub(U.mul(n)).div(heSo(k, sang)), tU = ten(dsDV(k).find(z => z[1] && z[1].eq(U))[0]); if (n > 0) L.push(`Dạng hỗn hợp: <b>${n} ${tU}${du.n ? ' ' + soTP(du).s + ' ' + ten(sang) : ''}</b>`); } }
        L.push(`<span class="c181-goi">💡 ${DL[k].meo}</span>`);
      } catch (e) { L.push(`<span class="loi">${esc(e.message)}</span>`); }
      d('kq').innerHTML = L.join('<br>'); K.ve.h();
    }
    K.ve.h = (xc, op) => { const x = K.ctx('h', xc, op), Wc = K.Wc.h, Hc = K.Hc.h, k = d('dl').value, dl = DL[k], r = S.r;
      if (!dl.bang) { // sơ đồ chuỗi
        const ds = (k === 'tg' && r && nhomTG(r.tu) === 2) ? DL.tg.phu2 : dl.dv.filter(z => z[1]); const n = ds.length, w = (Wc - 40) / n;
        ds.forEach((z, i) => { const cx = 20 + w * i + w / 2, cy = Hc * 0.42, on = r && (z[0] === r.tu || z[0] === r.sang); x.fillStyle = on ? (z[0] === r.tu ? '#e3f2fd' : '#ffebee') : '#f5f7fb'; x.strokeStyle = on ? (z[0] === r.tu ? '#1565c0' : '#c62828') : '#90a4ae'; x.lineWidth = on ? 2.5 : 1.4;
          x.beginPath(); x.roundRect ? x.roundRect(cx - w * 0.4, cy - 26, w * 0.8, 52, 10) : x.rect(cx - w * 0.4, cy - 26, w * 0.8, 52); x.fill(); x.stroke(); nhan(x, ten(z[0]), cx, cy, { font: 'bold 18px "Times New Roman",serif', vien: false });
          if (i < n - 1) { const t = z[1].div(ds[i + 1][1]); x.strokeStyle = '#8a6a00'; x.lineWidth = 1.6; C.muiTen(x, cx + w * 0.42, cy, cx + w * 0.58, cy, { L: 8 }); nhan(x, '× ' + soTP(t).s, cx + w / 2, cy - 40, { font: 'bold 14px "Times New Roman",serif', mau: '#8a6a00' }); nhan(x, ': ' + soTP(t).s, cx + w / 2, cy + 42, { font: '13px "Times New Roman",serif', mau: '#607d8b' }); } });
        nhan(x, 'Đổi sang đơn vị bé hơn: nhân · đổi sang đơn vị lớn hơn: chia', Wc / 2, Hc - 22, { font: 'italic 13px "Be Vietnam Pro",sans-serif', mau: '#455a64' }); return; }
      // bảng đơn vị bậc thang, dời dấu phẩy
      const ds = dl.dv, n = ds.length, cs = dl.bang, w = (Wc - 20) / n, top = 18, hh = 34, cot = i => 10 + w * i;
      ds.forEach((z, i) => { const on = r && (z[0] === r.tu || z[0] === r.sang) ; x.fillStyle = r && z[0] === r.tu ? '#e3f2fd' : r && z[0] === r.sang ? '#ffebee' : (i % 2 ? '#f7f9fc' : '#fff'); x.fillRect(cot(i), top, w, Hc - top - 50);
        x.strokeStyle = '#90a4ae'; x.lineWidth = 1; x.strokeRect(cot(i), top, w, Hc - top - 50); x.fillStyle = '#0b1f3a'; x.fillRect(cot(i), top, w, hh); nhan(x, ten(z[0]), cot(i) + w / 2, top + hh / 2, { font: 'bold 16px "Times New Roman",serif', mau: '#f1d27a', vien: false });
        if (i < n - 1) nhan(x, `= ${cs === 1 ? 10 : cs === 2 ? 100 : 1000} ${ten(ds[i + 1][0])}`, cot(i) + w / 2, top + hh + 14, { font: '11px "Times New Roman",serif', mau: '#607d8b' }); });
      if (!r) return; const tp = soTP(r.x); if (!tp.tp) { nhan(x, 'Số đo không viết được dạng số thập phân hữu hạn.', Wc / 2, Hc / 2, { font: '14px "Be Vietnam Pro"' }); return; }
      // viết các chữ số của số đo (đơn vị "từ") vào bảng
      const s = tp.s.replace(/\./g, '').replace('−', ''), [ng, le = ''] = s.split(','), iTu = ds.findIndex(z => z[0] === r.tu), iSang = ds.findIndex(z => z[0] === r.sang); if (iTu < 0 || iSang < 0) return;
      const chu = []; // {cot, chu}
      const ngP = ng.split('').reverse(); ngP.forEach((c, j) => chu.push({ i: iTu - Math.floor(j / cs), vt: cs - 1 - (j % cs), c }));
      le.split('').forEach((c, j) => chu.push({ i: iTu + 1 + Math.floor(j / cs), vt: j % cs, c }));
      // bù số 0 tới cột đích
      const iMin = Math.min(...chu.map(z => z.i), iSang), iMax = Math.max(...chu.map(z => z.i), iSang);
      for (let i = iMin; i <= iMax; i++) for (let v = 0; v < cs; v++) if (!chu.some(z => z.i === i && z.vt === v)) { const truoc = chu.some(z => z.i < i || (z.i === i && z.vt < v)), sau = chu.some(z => z.i > i || (z.i === i && z.vt > v)); if ((i <= iSang && truoc) || (i > iTu && !sau && i <= iSang)) chu.push({ i, vt: v, c: '0', bu: true }); }
      const yC = top + hh + 60; chu.forEach(z => { if (z.i < 0 || z.i >= n) return; const px = cot(z.i) + w * (z.vt + 0.5) / cs; nhan(x, z.c, px, yC, { font: `bold ${cs === 3 ? 20 : 24}px "Times New Roman",serif`, mau: z.bu ? '#c62828' : '#0b1f3a', vien: false }); });
      // dấu phẩy cũ (sau cột "từ") và mới (sau cột "sang")
      const phay = (i, mau, chu0) => { const px = cot(i) + w - 2; x.fillStyle = mau; x.beginPath(); x.arc(px, yC + 8, 4.5, 0, 7); x.fill(); x.beginPath(); x.moveTo(px + 1, yC + 10); x.quadraticCurveTo(px + 1, yC + 18, px - 4, yC + 20); x.lineWidth = 2.5; x.strokeStyle = mau; x.stroke(); nhan(x, chu0, px, yC + 40, { font: 'bold 12px "Be Vietnam Pro",sans-serif', mau }); };
      if (le) phay(iTu, '#90a4ae', 'phẩy cũ'); phay(iSang, '#c62828', iTu === iSang ? 'dấu phẩy' : 'phẩy mới');
      if (iTu !== iSang) { x.strokeStyle = '#c62828'; x.lineWidth = 2; x.setLineDash([6, 4]); C.muiTen(x, cot(iTu) + w - 2, yC + 62, cot(iSang) + w - 2, yC + 62, { L: 9 }); x.setLineDash([]); nhan(x, `dời dấu phẩy sang ${iSang > iTu ? 'phải' : 'trái'} ${Math.abs(iSang - iTu) * cs} chữ số`, (cot(iTu) + cot(iSang)) / 2 + w, yC + 80, { font: 'italic 13px "Be Vietnam Pro",sans-serif', mau: '#c62828' }); }
      nhan(x, 'Xanh: đơn vị ban đầu · Đỏ: đơn vị cần đổi · chữ số đỏ: thêm chữ số 0', Wc / 2, Hc - 18, { font: 'italic 12px "Be Vietnam Pro",sans-serif', mau: '#455a64' }); };
    // luyện tập
    function cauMoi() { const k = d('dl').value, muc = +d('muc').value, ds = dsDV(k).filter(z => z[1] && !(k === 'tg' && nhomTG(z[0]) === 2)), ng = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
      let a = ds[ng(0, ds.length - 1)][0], b; do { b = ds[ng(0, ds.length - 1)][0]; } while (b === a);
      let so, txt; if (muc === 1) { so = q(ng(2, 99)); txt = `${so.n} ${ten(a)}`; } else if (muc === 2) { so = q(ng(11, 999), 10); txt = `${soTP(so).s} ${ten(a)}`; }
      else { const i = ds.findIndex(z => z[0] === a), j = Math.min(ds.length - 1, i + 1); const b2 = ds[j][0]; if (b2 !== a) { const x1 = ng(1, 9), x2 = ng(1, 9); txt = `${x1} ${ten(a)} ${x2} ${ten(b2)}`; so = q(x1).add(q(x2).mul(heSo(k, b2)).div(heSo(k, a))); } else { so = q(ng(1, 9), 4); txt = `${so.str()} ${ten(a)}`; } }
      const dap = doi(k, so, a, b).v; S.de = { txt, b, dap }; d('de').innerHTML = `<b>Câu ${++S.cau}:</b> ${esc(txt)} = <b>?</b> ${esc(ten(b))}`; d('tl').value = ''; d('nx').innerHTML = ''; d('tl').focus(); }
    function kiemTra() { if (!S.de) { cauMoi(); return; } const t = C.docQ(d('tl').value.replace(/\./g, '')) || C.docQ(d('tl').value); const dung = t && t.eq(S.de.dap);
      if (dung) S.diem++; d('nx').innerHTML = dung ? `<span class="dung">✔ Đúng rồi! ${esc(S.de.txt)} = ${soTP(S.de.dap).s} ${esc(ten(S.de.b))}</span>` : `<span class="sai">✘ Chưa đúng. Đáp số: ${soTP(S.de.dap).s} ${esc(ten(S.de.b))}</span>`;
      d('diem').textContent = `Điểm: ${S.diem} / ${S.cau}`; S.de = null; }
    th.addEventListener('change', e => { const k = e.target.dataset.d; if (k === 'dl') datDL(); else if (k === 'tu' || k === 'sang') tinh(); });
    th.addEventListener('input', e => { if (e.target.dataset.d === 'so') tinh(); });
    th.addEventListener('keydown', e => { if (e.target.dataset.d === 'tl' && e.key === 'Enter') kiemTra(); });
    th.addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (!b) return; const k = b.dataset.d; if (k === 'dao') { const t = d('tu').value; d('tu').value = d('sang').value; d('sang').value = t; tinh(); } else if (k === 'cau') cauMoi(); else if (k === 'kt') kiemTra(); });
    datDL();
  }
  W.CCNhom181 = { chiaNhom, doiDonVi, _thu: { soTP, docSoDo } };
})(window);
