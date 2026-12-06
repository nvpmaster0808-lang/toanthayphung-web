/* =====================================================================
   BẢN 214 (04/12/2026) – 📸 CHỤP CỬA SỔ MÁY TÍNH → DÁN VÀO TRANG / VĂN BẢN
   • Dùng cho giả lập VINACAL (cửa sổ riêng) hoặc BẤT KỲ cửa sổ máy tính nào (Casio, GeoGebra…).
   • Lần đầu: thầy cô chọn cửa sổ máy tính trong hộp "Chia sẻ" của trình duyệt (chỉ chọn 1 lần cho cả buổi),
     kéo khung chọn vùng màn hình máy tính → ảnh được ĐẶT LÊN TRANG + CHÉP VÀO BỘ NHỚ (Ctrl+V dán vào Word, Zalo…).
   • Các lần sau: bấm "📸 Chụp" trên thanh nhỏ là chụp lại đúng vùng đó và dán ngay (không phải chọn lại).
   • Ảnh chỉ xử lý trên máy, không gửi đi đâu.
   ===================================================================== */
(function (W) {
  'use strict';
  const D = document, KHOA = 'cc_chupmay_vung';
  let CTX = { chen: null, toast: t => alert(t) }, S = null;   // S = { st: MediaStream, v: <video> }

  const host = () => D.fullscreenElement || D.body;
  const docVung = () => { try { const v = JSON.parse(localStorage.getItem(KHOA) || 'null'); return v && v.w > 0.02 && v.h > 0.02 ? v : null; } catch (e) { return null; } };
  const ghiVung = v => { try { localStorage.setItem(KHOA, JSON.stringify(v)); } catch (e) { } };

  function css() {
    if (D.getElementById('ccChupCss')) return;
    const s = D.createElement('style'); s.id = 'ccChupCss';
    s.textContent = `
.cm-bar{position:fixed;right:14px;bottom:14px;z-index:99990;display:flex;gap:6px;align-items:center;background:#0b1f3a;border:2px solid #d4af37;border-radius:14px;padding:6px 8px;box-shadow:0 6px 22px rgba(0,0,0,.35);font:600 14px 'Be Vietnam Pro',system-ui,sans-serif;color:#fff;touch-action:none}
.cm-bar .cm-tay{cursor:grab;padding:0 4px;color:#d4af37;user-select:none}
.cm-bar button{font:inherit;border:0;border-radius:10px;padding:8px 12px;cursor:pointer;background:#1c355e;color:#fff}
.cm-bar button.cm-chup{background:#d4af37;color:#0b1f3a;font-size:15px}
.cm-bar button:hover{filter:brightness(1.12)}
.cm-hop{position:fixed;inset:0;z-index:99995;background:rgba(5,12,28,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;font:500 14px 'Be Vietnam Pro',system-ui,sans-serif;color:#fff}
.cm-hop p{margin:0;max-width:900px;text-align:center}
.cm-hop canvas{max-width:92vw;max-height:72vh;cursor:crosshair;border:2px solid #d4af37;border-radius:6px;background:#000;touch-action:none}
.cm-hop .cm-nut{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.cm-hop .cm-nut button{font:600 14px inherit;font-family:inherit;border:0;border-radius:10px;padding:9px 16px;cursor:pointer;background:#1c355e;color:#fff}
.cm-hop .cm-nut button.vang{background:#d4af37;color:#0b1f3a}
.cm-hop label{display:flex;gap:6px;align-items:center;cursor:pointer}`;
    D.head.appendChild(s);
  }

  /* ---------- 1. Bắt đầu chia sẻ cửa sổ máy tính ---------- */
  async function batDau() {
    if (S) return true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      CTX.toast('Máy này (iPad / điện thoại) chưa cho trang web chụp cửa sổ khác. Trên VINACAL thầy cô bấm chụp màn hình LCD (chép vào bộ nhớ) rồi quay lại trang, chạm giữ → Dán / Ctrl+V nhé.');
      return false;
    }
    let st;
    try {
      st = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'window', frameRate: 5 }, audio: false, preferCurrentTab: false, selfBrowserSurface: 'exclude', surfaceSwitching: 'include' });
    } catch (e) { CTX.toast('Chưa chọn cửa sổ nào – bấm 📸 lần nữa và chọn cửa sổ máy tính (VINACAL) nhé.'); return false; }
    const v = D.createElement('video'); v.muted = true; v.playsInline = true; v.srcObject = st;
    try { await v.play(); } catch (e) { }
    await new Promise(r => { if (v.videoWidth) r(); else v.onloadedmetadata = () => r(); setTimeout(r, 1500); });
    S = { st, v };
    st.getVideoTracks()[0].addEventListener('ended', dung);
    veBar(); return true;
  }
  function dung() {
    if (S) { S.st.getTracks().forEach(t => t.stop()); S = null; }
    const b = D.getElementById('ccChupBar'); if (b) b.remove();
  }

  /* ---------- 2. Lấy 1 khung hình ---------- */
  async function khung() {
    if (!S) return null;
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));   // đợi khung mới nhất sau khi bấm máy
    const v = S.v, c = D.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
    if (!c.width) return null; c.getContext('2d').drawImage(v, 0, 0); return c;
  }
  function cat(c, g) {
    const x = Math.round(g.x * c.width), y = Math.round(g.y * c.height), w = Math.max(4, Math.round(g.w * c.width)), h = Math.max(4, Math.round(g.h * c.height));
    const o = D.createElement('canvas'); o.width = w; o.height = h; o.getContext('2d').drawImage(c, x, y, w, h, 0, 0, w, h); return o;
  }

  /* ---------- 3. Dán: đặt lên trang + chép vào bộ nhớ ---------- */
  async function dan(c) {
    const src = c.toDataURL('image/png');
    if (CTX.chen) { try { CTX.chen({ src, w: c.width, h: c.height }); } catch (e) { } }
    let chep = false;
    try { const bl = await new Promise(r => c.toBlob(r, 'image/png')); await navigator.clipboard.write([new ClipboardItem({ 'image/png': bl })]); chep = true; } catch (e) { }
    CTX.toast(CTX.chen ? (chep ? '📸 Đã dán ảnh máy tính lên trang và chép vào bộ nhớ – sang Word / Zalo bấm Ctrl+V là dán được.' : '📸 Đã dán ảnh máy tính lên trang.')
      : (chep ? '📸 Đã chép ảnh máy tính – bấm Ctrl+V để dán.' : 'Trình duyệt chưa cho chép ảnh.'));
  }

  /* ---------- 4. Hộp chọn vùng (kéo khung quanh màn hình LCD) ---------- */
  function chonVung(c) {
    return new Promise(res => {
      css(); const hop = D.createElement('div'); hop.className = 'cm-hop';
      hop.innerHTML = `<p><b>✂ Kéo chuột / ngón tay</b> vẽ khung quanh phần muốn dán (vd màn hình LCD). Không kéo = lấy cả cửa sổ.</p>
        <canvas></canvas>
        <div class="cm-nut"><label><input type="checkbox" checked> Nhớ vùng này cho các lần chụp sau</label></div>
        <div class="cm-nut"><button type="button" data-x="huy">Huỷ</button><button type="button" data-x="ca">Lấy cả cửa sổ</button><button type="button" class="vang" data-x="ok">📸 Dán vùng đã chọn</button></div>`;
      host().appendChild(hop);
      const cv = hop.querySelector('canvas'), x = cv.getContext('2d'); cv.width = c.width; cv.height = c.height;
      let g = docVung(), k = null;
      const ve = () => { x.drawImage(c, 0, 0); if (!g) return; const r = [g.x * c.width, g.y * c.height, g.w * c.width, g.h * c.height];
        x.save(); x.fillStyle = 'rgba(0,0,0,.55)'; x.beginPath(); x.rect(0, 0, c.width, c.height); x.rect(r[0], r[1], r[2], r[3]); x.fill('evenodd');
        x.strokeStyle = '#d4af37'; x.lineWidth = Math.max(2, c.width / 400); x.setLineDash([10, 6]); x.strokeRect(r[0], r[1], r[2], r[3]); x.restore(); };
      const td = e => { const b = cv.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), Math.min(1, Math.max(0, (e.clientY - b.top) / b.height))]; };
      cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); k = td(e); g = null; ve(); });
      cv.addEventListener('pointermove', e => { if (!k) return; const p = td(e); g = { x: Math.min(k[0], p[0]), y: Math.min(k[1], p[1]), w: Math.abs(p[0] - k[0]), h: Math.abs(p[1] - k[1]) }; ve(); });
      cv.addEventListener('pointerup', () => { k = null; if (g && (g.w < 0.02 || g.h < 0.02)) g = null; ve(); });
      ve();
      const xong = kq => { hop.remove(); res(kq); };
      hop.querySelector('[data-x=huy]').onclick = () => xong(null);
      hop.querySelector('[data-x=ca]').onclick = () => xong({ x: 0, y: 0, w: 1, h: 1 });
      hop.querySelector('[data-x=ok]').onclick = () => { const v = g || { x: 0, y: 0, w: 1, h: 1 }; if (hop.querySelector('input').checked && g) ghiVung(g); xong(v); };
    });
  }

  /* ---------- 5. Thanh nhỏ khi đang chia sẻ ---------- */
  function veBar() {
    css(); let b = D.getElementById('ccChupBar'); if (b) { host().appendChild(b); return; }
    b = D.createElement('div'); b.id = 'ccChupBar'; b.className = 'cm-bar';
    b.innerHTML = `<span class="cm-tay" title="Kéo để dời thanh">⠿</span><button type="button" class="cm-chup" data-c="chup" title="Chụp lại vùng máy tính đã chọn và dán ngay">📸 Chụp & dán</button><button type="button" data-c="vung" title="Chọn lại vùng cần chụp">✂ Vùng</button><button type="button" data-c="dung" title="Dừng chia sẻ cửa sổ">⏹</button>`;
    host().appendChild(b);
    b.querySelector('[data-c=chup]').onclick = () => chup(false);
    b.querySelector('[data-c=vung]').onclick = () => chup(true);
    b.querySelector('[data-c=dung]').onclick = () => { dung(); CTX.toast('Đã dừng chụp cửa sổ máy tính.'); };
    const tay = b.querySelector('.cm-tay'); let k = null;
    tay.addEventListener('pointerdown', e => { tay.setPointerCapture(e.pointerId); const r = b.getBoundingClientRect(); k = [e.clientX - r.left, e.clientY - r.top]; });
    tay.addEventListener('pointermove', e => { if (!k) return; b.style.left = Math.max(0, Math.min(innerWidth - b.offsetWidth, e.clientX - k[0])) + 'px'; b.style.top = Math.max(0, Math.min(innerHeight - b.offsetHeight, e.clientY - k[1])) + 'px'; b.style.right = 'auto'; b.style.bottom = 'auto'; });
    tay.addEventListener('pointerup', () => { k = null; });
  }

  /* ---------- 6. Chụp ---------- */
  async function chup(chonLai) {
    if (!(await batDau())) return;
    const c = await khung(); if (!c) { CTX.toast('Chưa lấy được hình cửa sổ – thầy cô bấm 📸 lần nữa nhé.'); return; }
    let g = chonLai ? null : docVung();
    if (!g) { g = await chonVung(c); if (!g) return; }
    await dan(cat(c, g));
  }

  W.CCChupMay = {
    gan(o) { CTX = Object.assign(CTX, o || {}); },
    mo(o) { this.gan(o); return chup(false); },
    chup, dung, dangChup: () => !!S
  };
})(window);
