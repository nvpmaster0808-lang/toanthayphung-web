/* =====================================================================
   THƯ VIỆN TÀI LIỆU VIẾT TAY (bản 169) – trang chủ app Công cụ
   • Thư mục → tài liệu (sổ viết tay của giáo viên), mỗi tài liệu có bìa (10 mẫu) + tên bắt buộc
   • Tự động lưu NGAY TRÊN MÁY của thầy cô (IndexedDB của trình duyệt / app đã cài) – không gửi đi đâu
   • File gốc .ccv (định dạng của app): gửi qua Zalo, Messenger, Telegram, Gmail… người nhận mở lại để viết tiếp
   ===================================================================== */
(function (W, D) {
  'use strict';
  const $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  const toast = m => { let t = $('#cctoast'); const h = D.fullscreenElement || D.body; if (!t || t.parentNode !== h) { if (t) t.remove(); t = D.createElement('div'); t.id = 'cctoast'; h.appendChild(t); } t.textContent = m; t.className = 'on'; clearTimeout(toast.h); toast.h = setTimeout(() => t.className = '', 3200); };

  /* ---------------- KHO DỮ LIỆU TRÊN MÁY (IndexedDB) ---------------- */
  let dbP = null, DBH = null;      // DBH: kho đã mở sẵn → lưu được ngay trong cùng nhịp (kể cả lúc đóng app)
  function db() {
    if (dbP) return dbP;
    dbP = new Promise((ok, no) => { if (!W.indexedDB) return no(new Error('Trình duyệt không hỗ trợ lưu trên máy'));
      const r = indexedDB.open('cc-tailieu', 1);
      r.onupgradeneeded = () => { const d = r.result; ['thumuc', 'meta', 'noidung', 'anh'].forEach(n => { if (!d.objectStoreNames.contains(n)) d.createObjectStore(n, { keyPath: 'id' }); }); };
      r.onsuccess = () => { DBH = r.result; ok(r.result); }; r.onerror = () => no(r.error); });
    return dbP;
  }
  const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  /* bản 189: nội dung lưu dạng chuỗi JSON mỗi trang (sj, p0j) → đọc ra thì đổi lại thành mảng nét như cũ */
  function giaiND(nd) { if (!nd) return nd; try { if (nd.p0j != null) { nd.p0 = JSON.parse(nd.p0j); delete nd.p0j; } (nd.trang || []).forEach(t => { if (t.sj != null) { t.strokes = JSON.parse(t.sj); delete t.sj; } }); } catch (e) { console.warn(e); } return nd; }
  async function lay(kho, id) { const d = await db(); const r = await req(d.transaction(kho).objectStore(kho).get(id)); return kho === 'noidung' ? giaiND(r) : r; }
  async function tatCa(kho) { const d = await db(); return req(d.transaction(kho).objectStore(kho).getAll()); }
  async function ghi(kho, v) { const d = await db(); return new Promise((ok, no) => { const t = d.transaction(kho, 'readwrite'); t.objectStore(kho).put(v); t.oncomplete = () => ok(); t.onerror = () => no(t.error); }); }
  async function xoa(kho, id) { const d = await db(); return new Promise((ok, no) => { const t = d.transaction(kho, 'readwrite'); t.objectStore(kho).delete(id); t.oncomplete = () => ok(); t.onerror = () => no(t.error); }); }
  async function giuDuLieu() { try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) {} }

  /* ---------------- 10 MẪU BÌA ---------------- */
  const DS = [['hoanggia', 'Hoàng gia'], ['bangxanh', 'Bảng phấn xanh'], ['hinhhoc', 'Hình học sắc màu'], ['pastel', 'Hồng pastel'], ['xanhngoc', 'Sóng xanh ngọc'],
    ['vutru', 'Vũ trụ'], ['hoala', 'Hoa lá'], ['congthuc', 'Công thức Toán'], ['vohs', 'Vở học sinh'], ['toithieu', 'Tối giản'], ['khong', 'Không bìa']];
  function ngauNhien(seed) { let s = seed || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function dongChu(x, t, max) { const tu = String(t || '').split(/\s+/), L = []; let d = ''; tu.forEach(w => { const th = d ? d + ' ' + w : w; if (x.measureText(th).width > max && d) { L.push(d); d = w; } else d = th; }); if (d) L.push(d); return L; }
  function tieuDe(x, b, o) {      // o: {cx, y, max, co, mau, font, mauPhu, canh}
    const k = o.k, ten = b.ten || 'Tài liệu', fn = o.font || '"Be Vietnam Pro","Segoe UI",Arial,sans-serif'; let co = o.co * k;
    x.textAlign = o.canh || 'center'; x.textBaseline = 'alphabetic'; let L;
    for (let lan = 0; lan < 6; lan++) { x.font = `${o.dam || 800} ${co}px ${fn}`; L = dongChu(x, ten, o.max * k); if (L.length <= 3) break; co *= 0.86; }
    L = L.slice(0, 4); const lh = co * 1.18; let y = o.y * k - (L.length - 1) * lh / 2;
    x.fillStyle = o.mau; if (o.bong) { x.shadowColor = o.bong; x.shadowBlur = 18 * k; }
    L.forEach(l => { x.fillText(l, o.cx * k, y); y += lh; }); x.shadowColor = 'transparent'; x.shadowBlur = 0;
    if (b.phu) { x.font = `600 ${o.coPhu || 28 * k}px "Be Vietnam Pro","Segoe UI",Arial,sans-serif`; x.fillStyle = o.mauPhu || o.mau; x.fillText(b.phu, o.cx * k, y + 18 * k); }
    return y;
  }
  function chanTrang(x, w, h, b, mau) {
    const k = w / 800; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = mau;
    if (b.gv) { x.font = `700 ${26 * k}px "Be Vietnam Pro","Segoe UI",Arial,sans-serif`; x.fillText(b.gv, w / 2, h - 92 * k); }
    x.font = `500 ${15 * k}px "Be Vietnam Pro","Segoe UI",Arial,sans-serif`; x.globalAlpha = 0.65; x.fillText('Công cụ Toán · toanthayphung.vn', w / 2, h - 46 * k); x.globalAlpha = 1;
  }
  function ve(x, w, h, b) {
    const k = w / 800, m = b.m || 'hoanggia'; x.save(); x.setLineDash([]); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    const nen = (c1, c2) => { const g = x.createLinearGradient(0, 0, w * 0.4, h); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, w, h); };
    if (m === 'hoanggia') {
      nen('#0b1f3a', '#173a6e'); x.strokeStyle = 'rgba(212,175,55,.07)'; x.lineWidth = 1.2 * k; for (let i = -h; i < w; i += 22 * k) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); }
      x.strokeStyle = '#d4af37'; x.lineWidth = 4 * k; x.strokeRect(30 * k, 30 * k, w - 60 * k, h - 60 * k); x.lineWidth = 1.6 * k; x.strokeRect(44 * k, 44 * k, w - 88 * k, h - 88 * k);
      x.fillStyle = '#f1d27a'; [[44, 44], [w / k - 44, 44], [44, h / k - 44], [w / k - 44, h / k - 44]].forEach(([a, c]) => { x.save(); x.translate(a * k, c * k); x.rotate(Math.PI / 4); x.fillRect(-9 * k, -9 * k, 18 * k, 18 * k); x.restore(); });
      x.font = `700 ${22 * k}px "Be Vietnam Pro",Arial,sans-serif`; x.textAlign = 'center'; x.fillStyle = '#f1d27a'; x.fillText('✦  T À I   L I Ệ U  ✦', w / 2, 190 * k);
      tieuDe(x, b, { k, cx: 400, y: 470, max: 600, co: 62, mau: '#f1d27a', mauPhu: '#e8eef8', font: '"Playfair Display","Times New Roman",serif', bong: 'rgba(241,210,122,.35)' });
      x.strokeStyle = '#d4af37'; x.lineWidth = 1.5 * k; x.beginPath(); x.moveTo(250 * k, 690 * k); x.lineTo(550 * k, 690 * k); x.stroke(); x.fillStyle = '#d4af37'; x.font = `${26 * k}px serif`; x.fillText('✦', w / 2, 700 * k);
      chanTrang(x, w, h, b, '#f1d27a');
    } else if (m === 'bangxanh') {
      x.fillStyle = '#23503d'; x.fillRect(0, 0, w, h); const r = ngauNhien(11);
      for (let i = 0; i < 1800; i++) { x.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.05})`; x.fillRect(r() * w, r() * h, 1.5 * k, 1.5 * k); }
      x.font = `${30 * k}px "Segoe Print","Comic Sans MS","Be Vietnam Pro",cursive`; x.fillStyle = 'rgba(255,255,255,.17)';
      ['π', '∫', '√2', 'a² + b² = c²', 'Δ = b² − 4ac', 'sin²x + cos²x = 1', 'lim', '∑', 'y = ax + b', 'V = ⅓Bh', '∞', 'log'].forEach((t, i) => { x.save(); x.translate((90 + (i % 3) * 270 + r() * 60) * k, (150 + Math.floor(i / 3) * 250 + r() * 80) * k); x.rotate((r() - 0.5) * 0.5); x.fillText(t, 0, 0); x.restore(); });
      x.strokeStyle = 'rgba(255,255,255,.18)'; x.lineWidth = 2 * k; x.beginPath(); x.moveTo(600 * k, 900 * k); x.lineTo(720 * k, 1000 * k); x.lineTo(560 * k, 1010 * k); x.closePath(); x.stroke(); x.beginPath(); x.arc(150 * k, 960 * k, 55 * k, 0, 7); x.stroke();
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#9a6332'); g.addColorStop(1, '#5e3817'); x.fillStyle = g; const bb = 26 * k; x.fillRect(0, 0, w, bb); x.fillRect(0, h - bb, w, bb); x.fillRect(0, 0, bb, h); x.fillRect(w - bb, 0, bb, h);
      tieuDe(x, b, { k, cx: 400, y: 520, max: 620, co: 66, mau: '#ffffff', mauPhu: '#d9f2e4', font: '"Be Vietnam Pro","Segoe UI",sans-serif', bong: 'rgba(255,255,255,.35)' });
      x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3 * k; x.beginPath(); x.moveTo(200 * k, 690 * k); x.quadraticCurveTo(400 * k, 670 * k, 600 * k, 692 * k); x.stroke();
      chanTrang(x, w, h, b, '#ffffff');
    } else if (m === 'hinhhoc') {
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); const r = ngauNhien(5), mau = ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#8338ec', '#ff7f50'];
      for (let i = 0; i < 34; i++) { const cx = r() * w, cy = (r() < 0.5 ? r() * 0.28 : 0.72 + r() * 0.28) * h, s = (30 + r() * 80) * k; x.fillStyle = mau[i % 6]; x.globalAlpha = 0.55 + r() * 0.3; x.beginPath();
        const loai = i % 3; if (loai === 0) x.arc(cx, cy, s / 2, 0, 7); else if (loai === 1) { x.moveTo(cx, cy - s / 2); x.lineTo(cx + s / 2, cy + s / 2); x.lineTo(cx - s / 2, cy + s / 2); } else { x.save(); x.translate(cx, cy); x.rotate(r()); x.rect(-s / 2, -s / 2, s, s); x.restore(); } x.fill(); }
      x.globalAlpha = 1; x.fillStyle = '#fff'; x.strokeStyle = '#0b1f3a'; x.lineWidth = 4 * k; x.beginPath(); x.roundRect ? x.roundRect(90 * k, 360 * k, 620 * k, 400 * k, 28 * k) : x.rect(90 * k, 360 * k, 620 * k, 400 * k); x.fill(); x.stroke();
      tieuDe(x, b, { k, cx: 400, y: 540, max: 540, co: 58, mau: '#0b1f3a', mauPhu: '#118ab2' }); chanTrang(x, w, h, b, '#0b1f3a');
    } else if (m === 'pastel') {
      nen('#ffd1dc', '#ffe8cc'); x.fillStyle = 'rgba(255,255,255,.4)'; [[120, 160, 140], [690, 260, 180], [180, 980, 200], [650, 960, 120], [420, 120, 60]].forEach(([a, c, rr]) => { x.beginPath(); x.arc(a * k, c * k, rr * k, 0, 7); x.fill(); });
      x.shadowColor = 'rgba(214,80,120,.3)'; x.shadowBlur = 30 * k; x.fillStyle = '#fff'; x.beginPath(); x.roundRect ? x.roundRect(100 * k, 380 * k, 600 * k, 360 * k, 40 * k) : x.rect(100 * k, 380 * k, 600 * k, 360 * k); x.fill(); x.shadowColor = 'transparent';
      tieuDe(x, b, { k, cx: 400, y: 540, max: 520, co: 56, mau: '#9c1f52', mauPhu: '#d9708f' }); x.font = `${40 * k}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; x.textAlign = 'center'; x.fillText('🌸', 400 * k, 350 * k); chanTrang(x, w, h, b, '#9c1f52');
    } else if (m === 'xanhngoc') {
      nen('#0f766e', '#22c3b0'); for (let j = 0; j < 4; j++) { x.fillStyle = `rgba(255,255,255,${0.08 + j * 0.05})`; x.beginPath(); x.moveTo(0, h); for (let X = 0; X <= w; X += 10) x.lineTo(X, h * (0.7 + j * 0.07) + Math.sin(X / w * Math.PI * (2 + j) + j) * 30 * k); x.lineTo(w, h); x.closePath(); x.fill(); }
      tieuDe(x, b, { k, cx: 400, y: 430, max: 620, co: 64, mau: '#ffffff', mauPhu: '#d7fff8', bong: 'rgba(0,0,0,.25)' }); chanTrang(x, w, h, b, '#ffffff');
    } else if (m === 'vutru') {
      const g = x.createRadialGradient(w * 0.3, h * 0.25, 10, w * 0.5, h * 0.5, h * 0.8); g.addColorStop(0, '#2b2d6e'); g.addColorStop(1, '#070a1f'); x.fillStyle = g; x.fillRect(0, 0, w, h); const r = ngauNhien(23);
      for (let i = 0; i < 380; i++) { const a = r(); x.fillStyle = `rgba(255,255,255,${0.3 + a * 0.7})`; x.beginPath(); x.arc(r() * w, r() * h, (0.5 + a * 1.6) * k, 0, 7); x.fill(); }
      const pc = [620 * k, 930 * k], pr = 110 * k, pg2 = x.createRadialGradient(pc[0] - 40 * k, pc[1] - 40 * k, 10, pc[0], pc[1], pr); pg2.addColorStop(0, '#ffcf7a'); pg2.addColorStop(1, '#c2410c'); x.fillStyle = pg2; x.beginPath(); x.arc(pc[0], pc[1], pr, 0, 7); x.fill();
      x.strokeStyle = 'rgba(255,230,180,.8)'; x.lineWidth = 6 * k; x.beginPath(); x.ellipse(pc[0], pc[1], pr * 1.7, pr * 0.42, -0.35, 0, 7); x.stroke();
      tieuDe(x, b, { k, cx: 400, y: 440, max: 620, co: 64, mau: '#e0f2ff', mauPhu: '#9ad8ff', bong: 'rgba(120,200,255,.8)' }); chanTrang(x, w, h, b, '#cfe8ff');
    } else if (m === 'hoala') {
      x.fillStyle = '#fbf5e6'; x.fillRect(0, 0, w, h); const r = ngauNhien(31);
      const la = (cx, cy, s, g) => { x.save(); x.translate(cx, cy); x.rotate(g); x.fillStyle = ['#4f9d69', '#6fbf73', '#2e7d4f'][Math.floor(r() * 3)]; x.beginPath(); x.ellipse(0, 0, s, s * 0.38, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 1.5 * k; x.beginPath(); x.moveTo(-s, 0); x.lineTo(s, 0); x.stroke(); x.restore(); };
      const hoa = (cx, cy, s, c) => { x.fillStyle = c; for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5; x.beginPath(); x.arc(cx + Math.cos(a) * s * 0.55, cy + Math.sin(a) * s * 0.55, s * 0.45, 0, 7); x.fill(); } x.fillStyle = '#ffd166'; x.beginPath(); x.arc(cx, cy, s * 0.3, 0, 7); x.fill(); };
      [[0, 0], [w, 0], [0, h], [w, h]].forEach(([a, c]) => { for (let i = 0; i < 9; i++) la(a + (r() - 0.5) * 300 * k, c + (r() - 0.5) * 300 * k, (40 + r() * 40) * k, r() * 6.3); for (let i = 0; i < 3; i++) hoa(a + (r() - 0.5) * 240 * k, c + (r() - 0.5) * 240 * k, (26 + r() * 18) * k, ['#f48fb1', '#ff8a65', '#ce93d8'][i]); });
      tieuDe(x, b, { k, cx: 400, y: 540, max: 560, co: 60, mau: '#1f5134', mauPhu: '#4f9d69', font: '"Playfair Display","Times New Roman",serif' }); chanTrang(x, w, h, b, '#1f5134');
    } else if (m === 'congthuc') {
      nen('#102a43', '#1d4e89'); const r = ngauNhien(41); x.fillStyle = 'rgba(255,255,255,.08)'; x.font = `italic ${24 * k}px "Times New Roman",serif`;
      const ct = ['sin²x + cos²x = 1', '∫₀¹ x² dx = ⅓', 'a² + b² = c²', 'Δ = b² − 4ac', 'eⁱᵖ + 1 = 0', 'Sₙ = n(u₁+uₙ)/2', 'lim (1+1/n)ⁿ = e', 'V = πr²h', 'C(n,k)', 'f′(x) = 0', 'log₂8 = 3', '∑ k = n(n+1)/2'];
      for (let i = 0; i < 46; i++) { x.save(); x.translate(r() * w, r() * h); x.rotate((r() - 0.5) * 0.6); x.fillText(ct[i % ct.length], 0, 0); x.restore(); }
      x.strokeStyle = '#f1d27a'; x.lineWidth = 3 * k; x.fillStyle = 'rgba(11,31,58,.78)'; x.beginPath(); x.roundRect ? x.roundRect(80 * k, 360 * k, 640 * k, 400 * k, 18 * k) : x.rect(80 * k, 360 * k, 640 * k, 400 * k); x.fill(); x.stroke();
      tieuDe(x, b, { k, cx: 400, y: 540, max: 560, co: 58, mau: '#f1d27a', mauPhu: '#e8eef8' }); chanTrang(x, w, h, b, '#f1d27a');
    } else if (m === 'vohs') {
      x.fillStyle = '#e8f2ff'; x.fillRect(0, 0, w, h); x.fillStyle = '#1565c0'; x.fillRect(0, 0, w, 110 * k); x.fillStyle = '#ffffff'; x.font = `900 ${54 * k}px "Be Vietnam Pro",Arial,sans-serif`; x.textAlign = 'center'; x.fillText('VỞ GHI BÀI', w / 2, 76 * k);
      x.strokeStyle = 'rgba(21,101,192,.22)'; x.lineWidth = 1; for (let y = 140 * k; y < h; y += 8 * k) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
      x.fillStyle = '#fff'; x.strokeStyle = '#1565c0'; x.lineWidth = 5 * k; x.beginPath(); x.roundRect ? x.roundRect(110 * k, 330 * k, 580 * k, 420 * k, 30 * k) : x.rect(110 * k, 330 * k, 580 * k, 420 * k); x.fill(); x.stroke(); x.lineWidth = 1.5 * k; x.beginPath(); x.roundRect ? x.roundRect(126 * k, 346 * k, 548 * k, 388 * k, 22 * k) : x.rect(126 * k, 346 * k, 548 * k, 388 * k); x.stroke();
      x.textAlign = 'left'; x.fillStyle = '#0b1f3a'; const dong = (nhan, gt, y) => { x.font = `600 ${24 * k}px "Be Vietnam Pro",Arial,sans-serif`; x.fillText(nhan, 160 * k, y * k); const w0 = x.measureText(nhan).width; x.font = `800 ${28 * k}px "Be Vietnam Pro",Arial,sans-serif`;
        const L = dongChu(x, gt || '', 480 * k - w0); x.fillText(L[0] || '', 160 * k + w0 + 10 * k, y * k); x.setLineDash([3 * k, 5 * k]); x.strokeStyle = '#90a4c0'; x.beginPath(); x.moveTo(160 * k + w0 + 6 * k, (y + 10) * k); x.lineTo(650 * k, (y + 10) * k); x.stroke(); x.setLineDash([]); };
      dong('Tài liệu:', b.ten, 450); dong('Môn / lớp:', b.phu, 560); dong('Giáo viên:', b.gv, 670);
      x.textAlign = 'center'; x.fillStyle = '#1565c0'; x.font = `500 ${15 * k}px "Be Vietnam Pro",Arial,sans-serif`; x.fillText('Công cụ Toán · toanthayphung.vn', w / 2, h - 46 * k);
    } else if (m === 'toithieu') {
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#d62828'; x.fillRect(0, 0, 110 * k, h); x.fillStyle = '#0b1f3a'; x.fillRect(110 * k, 0, 14 * k, h);
      tieuDe(x, b, { k, cx: 180, y: 470, max: 560, co: 66, mau: '#111111', mauPhu: '#6b7280', canh: 'left' }); x.fillStyle = '#d62828'; x.fillRect(180 * k, 600 * k, 120 * k, 8 * k);
      if (b.gv) { x.textAlign = 'left'; x.fillStyle = '#111'; x.font = `700 ${26 * k}px "Be Vietnam Pro",Arial,sans-serif`; x.fillText(b.gv, 180 * k, h - 120 * k); }
      x.textAlign = 'left'; x.fillStyle = '#6b7280'; x.font = `500 ${15 * k}px "Be Vietnam Pro",Arial,sans-serif`; x.fillText('Công cụ Toán · toanthayphung.vn', 180 * k, h - 60 * k);
    } else { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); }
    x.restore();
  }
  W.CCBia = { DS, ve };

  /* ---------------- FILE GỐC .ccv ---------------- */
  const thanhDataURL = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
  const tuDataURL = async u => (await fetch(u)).blob();
  const tenFile = t => (String(t || 'tai-lieu').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') || 'tai-lieu').slice(0, 80);
  async function taoFileGoc(meta, d, layBlob) {
    const trang = [];
    for (const t of d.trang) { const c = Object.assign({}, t); if (t.anhId) { const b = await layBlob(t.anhId); if (b) c.anh = await thanhDataURL(b); } trang.push(c); }
    const goi = { app: 'cong-cu-toan', phienBan: 1, tao: new Date().toISOString(), ten: meta.ten || 'Tài liệu', bia: meta.bia || null, nen: meta.nen || null, p0: d.p0 || null, trang };
    return { blob: new Blob([JSON.stringify(goi)], { type: 'application/octet-stream' }), ten: tenFile(meta.ten) + '.ccv' };
  }

  /* ---------------- LƯU / MỞ TÀI LIỆU ---------------- */
  const henG = {};
  const ranh = f => (W.requestIdleCallback ? W.requestIdleCallback(f, { timeout: 2500 }) : setTimeout(f, 50));      // lưu lúc máy rảnh – không làm giật nét đang viết
  function henLuu(meta, but) { clearTimeout(henG[meta.id]); daLuu(meta, 'dang'); henG[meta.id] = setTimeout(() => ranh(() => luuNgay(meta, but, true)), 1200); }      // bản 189: 1,2 s sau nét cuối
  async function luuNgay(meta, but, nen, dong) {
    clearTimeout(henG[meta.id]); delete henG[meta.id]; if (!but) return;
    if (nen && !dong && but.dangViet && but.dangViet()) { henG[meta.id] = setTimeout(() => ranh(() => luuNgay(meta, but, true)), 900); return; }      // bản 189: đang đặt bút → để sau, không chen vào lúc viết
    let d; try { d = but.xuatJS ? but.xuatJS() : but.xuat(); } catch (e) { try { d = but.xuat(); } catch (e2) { return; } }
    const nd = { id: meta.id, p0: d.p0, trang: d.trang.map(t => Object.assign({}, t)) }; if (d.p0j != null) nd.p0j = d.p0j;
    if (dong) { try { localStorage.setItem('cc_cho:' + meta.id, JSON.stringify({ t: Date.now(), p0: nd.p0, p0j: nd.p0j, trang: nd.trang })); } catch (e) {} }      // đóng app / tải lại: chép tạm ngay (đồng bộ) phòng giao dịch kho chưa kịp xong
    if (!meta.congCu) { meta.sua = Date.now(); meta.soTrang = d.trang.length; if (!nen || !meta.thumb || Date.now() - (meta._anh || 0) > 120000) { try { const c = but.anhTrang(0, 240); if (c) { meta.thumb = c.toDataURL('image/jpeg', 0.8); meta._anh = Date.now(); } } catch (e) {} } }
    try {
      const h = DBH || await db();      // 1 giao dịch duy nhất, mở ngay lập tức
      await new Promise((ok, no) => { const t = h.transaction(['anh', 'noidung', 'meta'], 'readwrite');
        d.anh.forEach(a => { if (!a.daLuu && a.blob) t.objectStore('anh').put({ id: a.id, blob: a.blob }); }); t.objectStore('noidung').put(nd); if (!meta.congCu) t.objectStore('meta').put(Object.assign({}, meta));
        t.oncomplete = () => { d.anh.forEach(a => a.danhDau()); try { localStorage.removeItem('cc_cho:' + meta.id); } catch (e) {} ok(); }; t.onerror = () => no(t.error); t.onabort = () => no(t.error); });
      daLuu(meta, 'xong');
    } catch (e) { console.warn(e); daLuu(meta, 'loi'); }
  }
  function daLuu(meta, tt) { const el = $('#ccluu'); if (!el) return; el.dataset.tt = tt; el.textContent = tt === 'dang' ? '● Đang lưu…' : tt === 'loi' ? '⚠ Chưa lưu được (máy hết dung lượng?)' : '✓ Đã lưu trên máy ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); }
  async function moNoiDung(id) {
    let nd = await lay('noidung', id);
    try { const cho = JSON.parse(localStorage.getItem('cc_cho:' + id) || 'null'); if (cho && cho.trang) nd = giaiND({ id, p0: cho.p0, p0j: cho.p0j, trang: cho.trang }); } catch (e) {}      // còn bản chép tạm lúc đóng app → dùng bản mới hơn
    if (!nd) return null; const trang = [];
    for (const t of nd.trang || []) { const c = Object.assign({}, t); if (t.anhId) { const a = await lay('anh', t.anhId); if (a && a.blob) { c.imgBlob = a.blob; c.img = await new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = URL.createObjectURL(a.blob); }); } if (!c.img) { delete c.anhId; } } trang.push(c); }
    return { p0: nd.p0 || null, trang };
  }
  async function taoTaiLieu(o) {      // o: {ten, thumuc, bia:{m}, phu, gv, nen}
    await giuDuLieu(); const id = uid(), bia = o.bia === 'khong' ? null : { m: o.bia, ten: o.ten, phu: o.phu || '', gv: o.gv || '' };
    const meta = { id, ten: o.ten, thumuc: o.thumuc || '', bia, nen: o.nen || 'dong', tao: Date.now(), sua: Date.now(), soTrang: bia ? 2 : 1, thumb: null };
    const trang = []; if (bia) trang.push({ bia, nen: 'trong', ar: 1.414, strokes: [] }); if (!o.khongTrang) trang.push({ nen: meta.nen, strokes: [] });
    await ghi('noidung', { id, trang }); await ghi('meta', meta); return meta;
  }
  async function xoaTaiLieu(id) { const nd = await lay('noidung', id); if (nd) for (const t of nd.trang || []) if (t.anhId) await xoa('anh', t.anhId); await xoa('noidung', id); await xoa('meta', id); }
  async function nhanBan(id) {
    const m = await lay('meta', id), nd = await lay('noidung', id); if (!m || !nd) return; const moi = Object.assign({}, m, { id: uid(), ten: m.ten + ' (bản sao)', tao: Date.now(), sua: Date.now() });
    if (moi.bia) moi.bia = Object.assign({}, moi.bia, { ten: moi.ten }); const trang = [];
    for (const t of nd.trang) { const c = Object.assign({}, t); if (c.bia) c.bia = moi.bia; if (t.anhId) { const a = await lay('anh', t.anhId); if (a) { c.anhId = uid(); await ghi('anh', { id: c.anhId, blob: a.blob }); } } trang.push(c); }
    await ghi('noidung', { id: moi.id, p0: nd.p0 || null, trang }); await ghi('meta', moi); return moi;
  }
  async function nhapFileGoc(f, thumuc) {
    const g = JSON.parse(await f.text()); if (!g || g.app !== 'cong-cu-toan' || !Array.isArray(g.trang)) throw new Error('Không phải file gốc của app Công cụ');
    const id = uid(), trang = [];
    for (const t of g.trang) { const c = Object.assign({}, t); delete c.anh; if (t.anh) { c.anhId = uid(); await ghi('anh', { id: c.anhId, blob: await tuDataURL(t.anh) }); } trang.push(c); }
    let ten = g.ten || f.name.replace(/\.ccv$/i, ''); const ds = await tatCa('meta'); if (ds.some(m => m.ten === ten)) ten += ' (nhận ' + new Date().toLocaleDateString('vi-VN') + ')';
    const bia = g.bia ? Object.assign({}, g.bia, { ten }) : null; trang.forEach(t => { if (t.bia) t.bia = bia; });
    const meta = { id, ten, thumuc: thumuc || '', bia, nen: g.nen || 'dong', tao: Date.now(), sua: Date.now(), soTrang: trang.length, thumb: null };
    await ghi('noidung', { id, p0: g.p0 || null, trang }); await ghi('meta', meta); return meta;
  }
  async function fileGocTuKho(id) { const m = await lay('meta', id), nd = await lay('noidung', id); return taoFileGoc(m, nd, async aid => { const a = await lay('anh', aid); return a && a.blob; }); }

  /* ---------------- GIAO DIỆN THƯ VIỆN ---------------- */
  const CD = () => { try { return JSON.parse(localStorage.getItem('cc_tv') || '{}'); } catch (e) { return {}; } };
  const luuTV = o => { try { localStorage.setItem('cc_tv', JSON.stringify(Object.assign(CD(), o))); } catch (e) {} };
  const ngay = t => { const d = new Date(t); return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); };
  let goc = null;
  async function veTV(el) {
    goc = el || goc; if (!goc || !goc.isConnected) return;
    let tms = [], ms = []; try { [tms, ms] = await Promise.all([tatCa('thumuc'), tatCa('meta')]); } catch (e) { goc.innerHTML = `<div class="tv"><p class="tv-rong">Trình duyệt này không cho lưu tài liệu trên máy (chế độ ẩn danh?). Thầy cô mở bằng trình duyệt thường hoặc cài app nhé.</p></div>`; return; }
    if (!tms.length && !ms.length) { const tm = { id: uid(), ten: 'Tài liệu của tôi', tao: Date.now() }; await ghi('thumuc', tm); tms = [tm]; luuTV({ tm: tm.id }); }
    tms.sort((a, b) => a.tao - b.tao); ms.sort((a, b) => b.sua - a.sua);
    let chon = CD().tm || ''; if (chon && chon !== '_' && !tms.some(t => t.id === chon)) chon = '';
    const loc = (CD().q || ''), kd = s => (W.CCkd ? W.CCkd(s) : String(s).toLowerCase());
    const ds = ms.filter(m => (!chon || (chon === '_' ? !tms.some(t => t.id === m.thumuc) : m.thumuc === chon)) && (!loc || kd(m.ten).includes(kd(loc))));
    const dem = id => ms.filter(m => m.thumuc === id).length, le = ms.filter(m => !tms.some(t => t.id === m.thumuc)).length;
    let dung = ''; try { const e = await navigator.storage.estimate(); dung = (e.usage / 1048576).toFixed(1).replace('.', ',') + ' MB'; } catch (e) {}
    goc.innerHTML = `<div class="tv"><div class="tv-dau"><div><h2>📒 Tài liệu viết tay của tôi</h2><small>Tự động lưu ngay trên máy này${dung ? ' · đang dùng ' + dung : ''} · gửi file gốc để mở trên máy khác</small><small class="tv-meo">💡 PDF từ Telegram / Zalo trên iPad: mở file → bấm Chia sẻ → <b>Lưu vào Tệp</b> → về đây bấm <b>📄 Mở PDF / ảnh</b> → mục <b>Gần đây</b> là thấy ngay.</small></div>
      <div class="tv-nut"><button data-tv="moi" class="vang">＋ Tài liệu mới</button><label class="tv-btn">📄 Mở PDF / ảnh<input type="file" data-tv="pdf" accept="application/pdf,.pdf,image/*" multiple hidden></label><button data-tv="thumuc">📁 Thư mục mới</button><button data-tv="xem182" title="Máy tính nhận màn viết từ iPad (dạy Zoom: share màn hình máy tính)">📺 Nhận màn iPad</button><label class="tv-btn" title="Mở file .ccv thầy cô / đồng nghiệp gửi qua Zalo, Messenger, Gmail…">📥 Mở file gốc<input type="file" data-tv="goc" accept=".ccv,application/octet-stream,application/json" multiple hidden></label></div></div>
      <div class="tv-tm"><button data-tm="" aria-pressed="${!chon}">🗂 Tất cả <i>${ms.length}</i></button>${tms.map(t => `<span class="tv-tmc"><button data-tm="${t.id}" aria-pressed="${chon === t.id}">📁 ${esc(t.ten)} <i>${dem(t.id)}</i></button><button class="tv-3c" data-tmmenu="${t.id}" title="Đổi tên / xoá thư mục">⋯</button></span>`).join('')}${le ? `<button data-tm="_" aria-pressed="${chon === '_'}">📂 Chưa xếp <i>${le}</i></button>` : ''}
      <input type="search" class="tv-q" placeholder="Tìm tài liệu…" value="${esc(loc)}" aria-label="Tìm tài liệu"></div>
      <div class="tv-luoi">${ds.map(m => `<div class="tv-the" data-id="${m.id}"><a class="tv-anh" href="#tl=${m.id}" title="Mở tài liệu">${m.thumb ? `<img src="${m.thumb}" alt="">` : `<canvas data-bia="${m.id}" width="240" height="339"></canvas>`}</a>
        <div class="tv-chu"><b title="${esc(m.ten)}">${esc(m.ten)}</b><small>${ngay(m.sua)} · ${m.soTrang || 1} trang</small></div><button class="tv-3c" data-menu="${m.id}" title="Tuỳ chọn">⋯</button></div>`).join('')}
      <button class="tv-the tv-them" data-tv="moi"><span>＋</span><b>Tài liệu mới</b></button></div>
      ${!ds.length && ms.length ? '<p class="tv-rong">Thư mục này chưa có tài liệu.</p>' : ''}</div>`;
    $$('canvas[data-bia]', goc).forEach(c => { const m = ms.find(z => z.id === c.dataset.bia); const x = c.getContext('2d'); if (m && m.bia) ve(x, c.width, c.height, m.bia); else { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } });
    goc.onclick = async e => {
      const t = e.target.closest('[data-tm]'); if (t) { luuTV({ tm: t.dataset.tm }); veTV(); return; }
      const b = e.target.closest('[data-tv]'); if (b && b.tagName !== 'INPUT' && b.tagName !== 'LABEL') { const k = b.dataset.tv;
        if (k === 'moi') hopMoi({ thumuc: chon && chon !== '_' ? chon : '' });
        else if (k === 'thumuc') { const ten = (prompt('Tên thư mục mới (ví dụ: Toán 12 – Chương 3, Lớp 12A1…):') || '').trim(); if (!ten) return; const tm = { id: uid(), ten, tao: Date.now() }; await ghi('thumuc', tm); luuTV({ tm: tm.id }); veTV(); }
        return; }
      const mm = e.target.closest('[data-menu]'); if (mm) { e.preventDefault(); menuThe(mm, ms.find(m => m.id === mm.dataset.menu), tms); return; }
      const tm = e.target.closest('[data-tmmenu]'); if (tm) { menuTM(tm, tms.find(t => t.id === tm.dataset.tmmenu)); }
    };
    $('.tv-q', goc).oninput = e => { clearTimeout(veTV.q); veTV.q = setTimeout(() => { luuTV({ q: e.target.value }); veTV().then(() => { const q = $('.tv-q', goc); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }); }, 300); };
    $('[data-tv=pdf]', goc).onchange = e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) hopMoi({ thumuc: chon && chon !== '_' ? chon : '', tep: fs }); };
    // bản 184: kéo thả file PDF / ảnh / .ccv (từ Telegram, Zalo, Tệp… khi chia đôi màn hình iPad) hoặc dán vào thư viện → mở ngay thành tài liệu
    const nhanTep = async fs => { fs = [...fs]; if (!fs.length) return; const goc2 = fs.filter(f => /\.ccv$/i.test(f.name)), con = fs.filter(f => !/\.ccv$/i.test(f.name) && (/pdf$/i.test(f.type) || /\.pdf$/i.test(f.name) || /^image\//.test(f.type)));
      for (const f of goc2) { try { await nhapFileGoc(f, chon && chon !== '_' ? chon : ''); } catch (er) { toast('"' + f.name + '" không phải file gốc của app Công cụ.'); } } if (goc2.length) veTV();
      if (con.length) hopMoi({ thumuc: chon && chon !== '_' ? chon : '', tep: con }); else if (!goc2.length) toast('Chỉ nhận file PDF, ảnh hoặc file gốc .ccv.'); };
    goc.ondragover = e => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; goc.classList.add('tv-tha'); } };
    goc.ondragleave = e => { if (e.target === goc) goc.classList.remove('tv-tha'); };
    goc.ondrop = e => { goc.classList.remove('tv-tha'); if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) { e.preventDefault(); nhanTep(e.dataTransfer.files); } };
    if (!W.__tvDan) { W.__tvDan = 1; D.addEventListener('paste', e => { if (!$('.tv', D) || location.hash.length > 1) return; const fs = (e.clipboardData && e.clipboardData.files) || []; if (fs.length) { e.preventDefault(); W.__tvNhan && W.__tvNhan(fs); } }); }
    W.__tvNhan = nhanTep;
    $('[data-tv=goc]', goc).onchange = async e => { const fs = [...e.target.files]; e.target.value = ''; let n = 0, cuoi = null;
      for (const f of fs) { try { cuoi = await nhapFileGoc(f, chon && chon !== '_' ? chon : ''); n++; } catch (er) { toast('"' + f.name + '" không phải file gốc của app Công cụ.'); } }
      if (n) { toast('Đã mở ' + n + ' file gốc vào thư viện.'); veTV(); } };
  }
  function popMenu(nut, html, xuLy) {
    $$('.tv-pop').forEach(p => p.remove()); const p = D.createElement('div'); p.className = 'tv-pop'; p.innerHTML = html; D.body.appendChild(p);
    const r = nut.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(W.innerWidth - p.offsetWidth - 8, r.right - p.offsetWidth)) + 'px'; p.style.top = Math.min(W.innerHeight - p.offsetHeight - 8, r.bottom + 6) + 'px';
    const dong = ev => { if (ev && p.contains(ev.target)) return; p.remove(); D.removeEventListener('pointerdown', dong, true); }; setTimeout(() => D.addEventListener('pointerdown', dong, true), 0);
    p.onclick = ev => { const b = ev.target.closest('[data-a]'); if (!b) return; dong(); xuLy(b.dataset.a, b); };
  }
  function menuThe(nut, m, tms) {
    popMenu(nut, `<button data-a="mo">📖 Mở</button><button data-a="ten">✏️ Đổi tên</button><button data-a="bia">🎨 Đổi bìa</button><button data-a="chuyen">📁 Chuyển thư mục</button><button data-a="nhan">⧉ Nhân bản</button>
      <button data-a="pdf">📄 Gửi file PDF</button><button data-a="goc">📦 Gửi file gốc (.ccv)</button><button data-a="taigoc">⬇ Tải file gốc về máy</button><button data-a="xoa" class="do">🗑 Xoá tài liệu</button>`, async a => {
      if (a === 'mo') location.hash = 'tl=' + m.id;
      else if (a === 'ten') { const t = (prompt('Tên mới cho tài liệu:', m.ten) || '').trim(); if (!t) return; m.ten = t; if (m.bia) m.bia = Object.assign({}, m.bia, { ten: t }); await doiBiaKho(m); await ghi('meta', m); veTV(); }
      else if (a === 'bia') hopBia(m);
      else if (a === 'chuyen') { const ds = tms.map((t, i) => `${i + 1}. ${t.ten}`).join('\n'), r = prompt('Chuyển "' + m.ten + '" sang thư mục số:\n' + ds); const t = tms[(+r || 0) - 1]; if (!t) return; m.thumuc = t.id; await ghi('meta', m); toast('Đã chuyển sang "' + t.ten + '".'); veTV(); }
      else if (a === 'nhan') { await nhanBan(m.id); toast('Đã nhân bản tài liệu.'); veTV(); }
      else if (a === 'xoa') { if (!confirm('Xoá hẳn tài liệu "' + m.ten + '" khỏi máy? Không khôi phục được.')) return; await xoaTaiLieu(m.id); toast('Đã xoá.'); veTV(); }
      else if (a === 'goc' || a === 'taigoc') { toast('Đang đóng gói…'); const { blob, ten } = await fileGocTuKho(m.id); if (a === 'taigoc') { taiVe(blob, ten); toast('Đã tải ' + ten); } else await guiTep(blob, ten, 'application/octet-stream', 'goc'); }
      else if (a === 'pdf') { location.hash = 'tl=' + m.id + '?gui=pdf'; }
    });
  }
  function menuTM(nut, t) {
    popMenu(nut, `<button data-a="ten">✏️ Đổi tên thư mục</button><button data-a="xoa" class="do">🗑 Xoá thư mục</button>`, async a => {
      if (a === 'ten') { const s = (prompt('Tên mới cho thư mục:', t.ten) || '').trim(); if (!s) return; t.ten = s; await ghi('thumuc', t); veTV(); }
      else if (a === 'xoa') { const ms = (await tatCa('meta')).filter(m => m.thumuc === t.id); if (!confirm(ms.length ? `Xoá thư mục "${t.ten}"? ${ms.length} tài liệu bên trong được giữ lại ở mục "Chưa xếp".` : `Xoá thư mục "${t.ten}"?`)) return; await xoa('thumuc', t.id); luuTV({ tm: '' }); veTV(); }
    });
  }
  async function doiBiaKho(m) { const nd = await lay('noidung', m.id); if (!nd) return; nd.trang.forEach(t => { if (t.bia) t.bia = m.bia; }); await ghi('noidung', nd); m.thumb = null; }
  function chonBiaHTML(dang) { return `<div class="tv-bia">${DS.map(([k, t]) => `<label><input type="radio" name="bia" value="${k}"${k === dang ? ' checked' : ''}><canvas data-mau="${k}" width="120" height="170"></canvas><span>${t}</span></label>`).join('')}</div>`; }
  function veMauBia(hop, ten, phu, gv) { $$('canvas[data-mau]', hop).forEach(c => { const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); if (c.dataset.mau === 'khong') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = '#cbd5e1'; x.strokeRect(.5, .5, c.width - 1, c.height - 1); x.fillStyle = '#94a3b8'; x.font = '13px sans-serif'; x.textAlign = 'center'; x.fillText('Không bìa', c.width / 2, c.height / 2); return; } ve(x, c.width, c.height, { m: c.dataset.mau, ten: ten || 'Tên tài liệu', phu, gv }); }); }
  function hopBia(m) {
    const hop = moHop(`<h3>🎨 Đổi bìa – ${esc(m.ten)}</h3>${chonBiaHTML(m.bia ? m.bia.m : 'khong')}<div class="tv-hn"><button type="button" data-huy>Huỷ</button><button type="submit" class="vang">Lưu bìa</button></div>`);
    veMauBia(hop, m.ten, m.bia && m.bia.phu, m.bia && m.bia.gv);
    $('form', hop).onsubmit = async e => { e.preventDefault(); const v = $('input[name=bia]:checked', hop).value; const nd = await lay('noidung', m.id); if (!nd) return;
      if (v === 'khong') { nd.trang = nd.trang.filter(t => !t.bia); m.bia = null; } else { m.bia = Object.assign({ ten: m.ten, phu: '', gv: CD().gv || '' }, m.bia || {}, { m: v }); if (nd.trang.some(t => t.bia)) nd.trang.forEach(t => { if (t.bia) t.bia = m.bia; }); else nd.trang.unshift({ bia: m.bia, nen: 'trong', ar: 1.414, strokes: [] }); }
      m.thumb = null; m.soTrang = nd.trang.length; await ghi('noidung', nd); await ghi('meta', m); hop.remove(); veTV(); };
  }
  function moHop(html) {
    const hop = D.createElement('div'); hop.className = 'tv-nen'; hop.innerHTML = `<form class="tv-hop" novalidate>${html}</form>`; (D.fullscreenElement || D.body).appendChild(hop);
    hop.addEventListener('click', e => { if (e.target === hop || e.target.closest('[data-huy]')) hop.remove(); }); return hop;
  }
  /* bắt buộc đặt tên khi tạo / mở tài liệu mới */
  async function hopMoi(o) {
    o = o || {}; const tms = await tatCa('thumuc').catch(() => []), cd = CD(), tenGoi = o.tep && o.tep[0] ? o.tep[0].name.replace(/\.(pdf|png|jpe?g|webp|heic)$/i, '') : '';
    const NEN = (W.CCViet && W.CCViet.NEN) || [];
    const hop = moHop(`<h3>${o.tep ? '📄 Mở PDF / ảnh thành tài liệu' : '＋ Tạo tài liệu mới'}</h3>
      <label class="tv-o"><span>Tên tài liệu <b class="bb">*bắt buộc</b></span><input name="ten" maxlength="120" placeholder="VD: Bài 3 – Thể tích khối chóp (12A1)" value="${esc(tenGoi)}" autocomplete="off"><em class="tv-loi" hidden>Thầy cô đặt tên cho tài liệu trước khi mở nhé.</em></label>
      <div class="tv-2"><label class="tv-o"><span>Dòng phụ trên bìa (môn, lớp…)</span><input name="phu" maxlength="60" placeholder="Toán 12 · Chương 3" value="${esc(cd.phu || '')}"></label>
      <label class="tv-o"><span>Giáo viên</span><input name="gv" maxlength="60" placeholder="Th.S Nguyễn Văn A" value="${esc(cd.gv || '')}"></label></div>
      <div class="tv-2"><label class="tv-o"><span>Thư mục</span><select name="thumuc">${tms.map(t => `<option value="${t.id}"${t.id === o.thumuc ? ' selected' : ''}>${esc(t.ten)}</option>`).join('')}<option value="">(Chưa xếp)</option></select></label>
      ${o.tep ? '' : `<label class="tv-o"><span>Mẫu giấy các trang</span><select name="nen">${NEN.map(([t, ds]) => `<optgroup label="${t}">${ds.map(([id, ten]) => `<option value="${id}"${id === (cd.nen || 'dong') ? ' selected' : ''}>${ten}</option>`).join('')}</optgroup>`).join('')}</select></label>`}</div>
      <div class="tv-o"><span>Chọn bìa</span>${chonBiaHTML(o.tep ? 'khong' : (cd.bia || 'hoanggia'))}</div>
      <div class="tv-hn"><button type="button" data-huy>Huỷ</button><button type="submit" class="vang">${o.tep ? 'Mở tài liệu' : 'Tạo và mở'}</button></div>`);
    const iTen = $('[name=ten]', hop), cn = () => veMauBia(hop, iTen.value.trim(), $('[name=phu]', hop).value.trim(), $('[name=gv]', hop).value.trim());
    cn(); ['ten', 'phu', 'gv'].forEach(n => $(`[name=${n}]`, hop).addEventListener('input', () => { clearTimeout(cn.h); cn.h = setTimeout(cn, 200); $('.tv-loi', hop).hidden = true; }));
    setTimeout(() => iTen.focus(), 50);
    $('form', hop).onsubmit = async e => { e.preventDefault(); const ten = iTen.value.trim(); if (!ten) { $('.tv-loi', hop).hidden = false; iTen.focus(); return; }
      const v = { ten, phu: $('[name=phu]', hop).value.trim(), gv: $('[name=gv]', hop).value.trim(), thumuc: $('[name=thumuc]', hop).value, bia: $('input[name=bia]:checked', hop).value, nen: o.tep ? 'dong' : $('[name=nen]', hop).value, khongTrang: !!o.tep };
      luuTV({ phu: v.phu, gv: v.gv, nen: o.tep ? cd.nen : v.nen, bia: o.tep ? cd.bia : v.bia, tm: v.thumuc });
      try { const m = await taoTaiLieu(v); hop.remove(); if (o.tep) W.__ccTepCho = o.tep; location.hash = 'tl=' + m.id; } catch (er) { toast('Chưa tạo được – máy hết dung lượng hoặc đang ở chế độ ẩn danh.'); } };
  }
  function taiVe(blob, ten) { const a = D.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ten; D.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  async function guiTep(blob, ten, kieu, loai) {
    const tep = W.File ? new File([blob], ten, { type: kieu }) : null;
    if (tep && navigator.canShare) { let ok = false; try { ok = navigator.canShare({ files: [tep] }); } catch (e) {}
      if (ok) { try { await navigator.share({ files: [tep], title: ten, text: loai === 'goc' ? 'Tài liệu viết tay – mở bằng app Công cụ (toanthayphung.vn/cong-cu) để xem và viết tiếp.' : '' }); toast('Đã gửi.'); return; } catch (e) { if (e && e.name === 'AbortError') return; } } }
    taiVe(blob, ten); toast('Máy này chưa gửi thẳng được – em đã tải file "' + ten + '" về máy, thầy cô đính kèm vào Zalo / Messenger / Telegram / Gmail nhé.');
  }

  W.CCTV = { db, lay, ghi, tatCa, veTV, hopMoi, henLuu, luuNgay, moNoiDung, taoFileGoc, nhapFileGoc, tenFile, guiTep, taiVe, layMeta: id => lay('meta', id), ghiMeta: m => ghi('meta', m) };
})(window, document);
