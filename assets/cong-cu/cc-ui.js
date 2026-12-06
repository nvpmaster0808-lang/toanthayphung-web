/* =====================================================================
   CÔNG CỤ GIẢNG DẠY – giao diện: danh mục, trang công cụ (bước giảng, sửa số liệu, bút viết, trình chiếu, chia sẻ)
   ===================================================================== */
(function (W, D) {
  'use strict';
  const CC = W.CC, T = CC.TOOLS, $ = (s, r) => (r || D).querySelector(s), $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MUC = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' };
  const root = $('#cc');
  const toast = m => { let t = $('#cctoast'); const h = D.fullscreenElement || D.body; if (!t || t.parentNode !== h) { if (t) t.remove(); t = D.createElement('div'); t.id = 'cctoast'; h.appendChild(t); } t.textContent = m; t.className = 'on'; clearTimeout(toast.h); toast.h = setTimeout(() => t.className = '', 2600); };
  const math = el => { if (W.renderMathInElement) try { W.renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {} };

  /* ---------------- DANH MỤC ---------------- */
  function danhMuc() {
    D.title = 'Công cụ giảng dạy Toán – bài giảng từng bước có hình động | Toán Thầy Phùng';
    const nDang = new Set(T.map(t => t.dang)).size, lop = localStorage.getItem('cc_lop') || '';
    root.className = 'cc-dm';
    root.innerHTML = `<section class="cc-hero"><div class="wrap"><div class="eyebrow">Miễn phí cho thầy cô và học sinh</div>
      <h1>Công cụ giảng dạy <span>Toán</span></h1>
      <p>Mỗi dạng toán là một bài giảng từng bước có <b>hình động</b>: xoay hình, kéo mặt cắt, quay đường sinh, cho xe chạy… Bấm <b>Sửa số liệu</b> là đề và lời giải tự tính lại – chiếu lên bảng, viết trực tiếp lên màn hình.</p>
      <div class="cc-stat"><div><b>${T.length}</b><span>công cụ</span></div><div><b>${nDang}</b><span>dạng giảng từng bước</span></div><div><b>2</b><span>mảng đầu: Tích phân thực tế · Hình không gian</span></div></div></div></section>
      <section class="cc-tvsec"><div class="wrap" id="cctv"></div></section>
      <div class="wrap"><h2 class="cc-tvh">🎬 Bài giảng hình động <small>xoay hình, sửa số liệu, giảng từng bước</small></h2><div class="cc-loc"><div class="chips">${[['', 'Tất cả'], ['12', 'Toán 12'], ['11', 'Toán 11']].map(([v, t]) => `<button data-lop="${v}" aria-pressed="${v === lop}">${t}</button>`).join('')}</div>
      <button type="button" class="cc-bangbtn" data-tvmoi title="Tạo tài liệu viết tay mới: chọn bìa, đặt tên – tự lưu trên máy">🖊 Tài liệu viết mới</button>
      <label class="cc-bangbtn pdf" title="Mở tệp PDF (đề, phiếu, sách) hoặc ảnh để viết, vẽ trực tiếp lên – tự lưu trên máy">📄 Mở PDF để viết<input type="file" id="ccpdf" accept="application/pdf,.pdf,image/*" multiple hidden></label>
      <input type="search" id="ccq" placeholder="Tìm công cụ: thùng rượu, khoảng cách, góc…" autocomplete="off" aria-label="Tìm công cụ"></div><div id="ccds"></div>
      <p class="cc-sap">Đang soạn thêm: đồ thị – cực trị, lượng giác thực tế (vòng quay, dao động), toạ độ Oxyz… Thầy cô cần dạng nào, nhắn Zalo <a href="https://zalo.me/0365201693" target="_blank" rel="noopener">0365.201.693</a>.</p></div>`;
    $('#ccpdf').onchange = e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) W.CCTV.hopMoi({ tep: fs }); };
    const ve = () => {
      const L = $('[data-lop][aria-pressed=true]') ? $('[data-lop][aria-pressed=true]').dataset.lop : '', k = (W.CCkd || (s => s.toLowerCase()))($('#ccq').value.trim());
      const nhom = {}; T.forEach(t => t.noi.forEach(no => { if (L && String(no.lop) !== L) return; if (k && !kd(t.ten + ' ' + t.dang + ' ' + t.mo + ' ' + no.bai).includes(k)) return;
        const key = `Toán ${no.lop}||${no.chuong}||${no.bai}`; (nhom[key] = nhom[key] || []).push(t); }));
      const keys = Object.keys(nhom).sort((a, b) => { const la = parseInt(a.slice(5)), lb = parseInt(b.slice(5)); return la !== lb ? lb - la : a.localeCompare(b, 'vi', { numeric: true }); });
      let h = '', cur = ''; keys.forEach(key => { const [l, c, b] = key.split('||'); if (l + c !== cur) { h += `<h2 class="cc-ch"><small>${esc(l)}</small>${esc(c)}</h2>`; cur = l + c; }
        h += `<h3 class="cc-bai">${esc(b)}</h3><div class="cc-grid">${nhom[key].map(t => `<a class="cc-card" href="#${t.id}"><canvas data-th="${t.id}" aria-hidden="true"></canvas><div><span class="muc m-${t.muc}">${MUC[t.muc]}</span><b>${esc(t.ten)}</b><small>${esc(t.dang)}</small><p>${esc(t.mo)}</p></div></a>`).join('')}</div>`; });
      $('#ccds').innerHTML = h || '<p class="cc-rong">Chưa có công cụ phù hợp – thầy cô thử từ khoá khác.</p>';
      requestAnimationFrame(() => $$('canvas[data-th]').forEach(cv => { try { const t = T.find(x => x.id === cv.dataset.th), B = t.build(Object.assign({}, t.presets[0].p)), V = new CC.View(cv); Object.assign(V, t.view || {}); V.thumb = true; V.size();
        const s = {}; (B.sliders || []).forEach(x => s[x.k] = x.v); B.scene(V, 1, s); } catch (e) { console.warn(e); } }));
    };
    root.onclick = e => { if (e.target.closest('[data-tvmoi]')) { W.CCTV.hopMoi({}); return; } const b = e.target.closest('[data-lop]'); if (!b) return; $$('[data-lop]').forEach(x => x.setAttribute('aria-pressed', x === b)); localStorage.setItem('cc_lop', b.dataset.lop); ve(); };
    $('#ccq').addEventListener('input', () => { clearTimeout(ve.t); ve.t = setTimeout(ve, 150); });
    ve(); W.scrollTo(0, 0); if (W.CCTV) W.CCTV.veTV($('#cctv'));
  }
  const kd = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  W.CCkd = kd;

  /* ---------------- TRANG CÔNG CỤ ---------------- */
  let S = null;
  function docHash() { const h = decodeURIComponent(location.hash.slice(1)), [id, qs] = h.split('?'); const p = {}; (qs || '').split('&').filter(Boolean).forEach(kv => { const [k, v] = kv.split('='); p[k] = decodeURIComponent(v || ''); }); return { id, p }; }
  function congCu(t, pUrl) {
    const pre = Object.assign({}, t.presets[0].p), p = Object.assign(pre, pUrl);
    S = { t, p, st: 0, sl: {}, but: null }; root.onclick = null;
    D.title = t.ten + ' – Công cụ giảng dạy Toán | Toán Thầy Phùng';
    root.className = 'cc-tool';
    root.innerHTML = `<div class="cc-bar"><a class="cc-back" href="#" title="Danh mục công cụ">‹ Công cụ</a><h1>${esc(t.ten)}</h1>
      <div class="cc-acts"><select id="ccpre" aria-label="Chọn đề mẫu">${t.presets.map((x, i) => `<option value="${i}">${esc(x.ten)}</option>`).join('')}<option value="-1" hidden>Số liệu tự sửa</option></select>
      <button id="ccsua">✎ Sửa số liệu</button><button id="ccviet" title="Viết lên màn hình (phím W)">🖊 Viết</button><button id="ccchieu" class="vang" title="Trình chiếu toàn màn hình (phím F)">⛶ Trình chiếu</button><button id="ccchia" title="Sao chép link công cụ với số liệu đang dùng">🔗 Chia sẻ</button><span class="cc-zctl" title="Phóng to / thu nhỏ giao diện (Ctrl + lăn chuột, hoặc 2 ngón trên iPad)"><button id="cczm" aria-label="Thu nhỏ">−</button><button id="cczv" title="Về 100%">100%</button><button id="cczp" aria-label="Phóng to">＋</button></span></div></div>
      <div class="cc-main" id="ccmain"><div class="cc-zw" id="cczw"><div class="cc-zoom" id="cczoom"><div class="cc-trai" id="cctrai"></div><div class="cc-phai"><div class="cc-hinh"><canvas id="cccv"></canvas><div class="cc-tip">Kéo để xoay hình · <button id="ccgoc">↺ Góc nhìn chuẩn</button></div><div class="cc-hinhbtn"><button id="ccchephinh" title="Sao chép hình đang xoay (kèm nét viết) để dán sang GoodNotes, Word, Zalo">📋 Chép hình</button><img id="cckeo" alt="Kéo hình" title="Kéo thả hình này sang ứng dụng khác (iPad: chạm giữ rồi kéo sang GoodNotes)" draggable="true"><button id="ccchiahinh" title="Chia sẻ ảnh hình">📤</button></div></div><div class="cc-sl" id="ccsl"></div></div>
      <canvas class="cc-ink base" id="ccpen"></canvas><canvas class="cc-ink cc-live live" id="ccpenlive"></canvas></div></div></div>
      <div class="cc-nav"><button id="ccprev" aria-label="Bước trước">‹</button><div id="ccsteps"></div><button id="ccnext" class="vang" aria-label="Bước tiếp">Tiếp ›</button></div><div class="cc-trang" id="cctrang"></div>`;
    const V = new CC.View($('#cccv')); S.V = V; Object.assign(V, t.view || {}); S.view0 = { yaw: V.yaw, pitch: V.pitch };
    dung(); keoXoay(V);
    S.zoom = 1; zoomMain();
    S.but = W.CCViet.init({ root, main: $('#cczoom'), zoomMain: { get: () => S.zoom, set: (k, m) => datZoom(k, m), cuon: (dx, dy) => { const mm = $('#ccmain'); mm.scrollLeft += dx; mm.scrollTop += dy; } }, base: $('#ccpen'), live: $('#ccpenlive'), trang: $('#cctrang'), fig: () => $('#cccv'), nut: $('#ccviet'), chepHinh: $('#ccchephinh'), chiaHinh: $('#ccchiahinh'), keo: $('#cckeo'), toast, ten: () => S && S.t.ten, id: () => S && S.t.id, doi: () => { if (S && S.luuMeta && W.CCTV) W.CCTV.henLuu(S.luuMeta, S.but); } });
    if (W.CCTV) { const meta = { id: 'cc:' + t.id, congCu: true }, but = S.but; W.CCTV.moNoiDung(meta.id).then(d => { if (S && S.but === but) { if (d) but.nap(d); S.luuMeta = meta; S.luu = dong => W.CCTV.luuNgay(meta, but, false, dong); } }).catch(() => { if (S && S.but === but) { S.luuMeta = meta; S.luu = dong => W.CCTV.luuNgay(meta, but, false, dong); } }); }
    $('#ccpre').onchange = e => { const i = +e.target.value; if (i < 0) return; S.p = Object.assign({}, t.presets[i].p); dung(true); };
    $('#ccsua').onclick = suaSoLieu; $('#ccchia').onclick = chiaSe; $('#ccchieu').onclick = chieu; $('#ccgoc').onclick = () => { Object.assign(V, S.view0); V.zoom = 1; ve(); };
    $('#ccprev').onclick = () => buoc(S.st - 1); $('#ccnext').onclick = () => buoc(S.st + 1);
    W.scrollTo(0, 0);
  }
  function dung(giuBuoc) {
    const t = S.t; let B;
    try { const loi = t.kiem && t.kiem(S.p); if (loi) throw new Error(loi); B = t.build(S.p); } catch (e) { toast(e.message || 'Số liệu chưa hợp lệ'); return false; }
    S.B = B; const n = B.steps.length; if (!giuBuoc) S.st = 0; S.st = Math.min(S.st, n + 1);
    S.sl = {}; (B.sliders || []).forEach(x => S.sl[x.k] = x.v);
    const pi = t.presets.findIndex(x => Object.keys(x.p).every(k => String(x.p[k]) === String(S.p[k]))); $('#ccpre').value = String(pi);
    $('#ccsteps').innerHTML = [`<button data-b="0">Đề</button>`, ...B.steps.map((s, i) => `<button data-b="${i + 1}" title="${esc(s.t)}">${i + 1}</button>`), `<button data-b="${n + 1}">Đáp số</button>`].join('');
    $$('#ccsteps [data-b]').forEach(b => b.onclick = () => buoc(+b.dataset.b));
    const qs = Object.keys(S.p).map(k => k + '=' + encodeURIComponent(S.p[k])).join('&'); history.replaceState(null, '', '#' + t.id + '?' + qs);
    $('.cc-tip').hidden = !!B.hai;
    buoc(S.st, true); return true;
  }
  function buoc(i, force) {
    const B = S.B, n = B.steps.length; i = Math.max(0, Math.min(n + 1, i)); if (i === S.st && !force) return; S.st = i;
    let h = `<div class="cc-de"><b>Đề.</b> ${B.de}</div>`;
    B.steps.slice(0, Math.min(i, n)).forEach((s, k) => { h += `<div class="cc-buoc${k === i - 1 ? ' moi' : ''}"><h3><span>${k + 1}</span>${esc(s.t)}</h3><div>${s.h}</div></div>`; });
    if (i > n) h += `<div class="cc-dap moi"><h3>Đáp số</h3><div>${B.dap}</div></div>`;
    const L = $('#cctrai'); L.innerHTML = h; math(L);
    const moi = $('.moi', L), cuon = getComputedStyle(L).overflowY !== 'visible'; if (cuon) L.scrollTop = moi && i > 0 ? moi.offsetTop - 8 : 0;   // điện thoại: không tự cuộn trang để hình luôn ở trên
    $$('#ccsteps [data-b]').forEach(b => b.setAttribute('aria-current', +b.dataset.b === i));
    $('#ccprev').disabled = i === 0; $('#ccnext').textContent = i > n ? 'Xong ✓' : i === n ? 'Đáp số ›' : 'Tiếp ›'; $('#ccnext').disabled = i > n;
    // thanh trượt
    $('#ccsl').innerHTML = (B.sliders || []).filter(x => !x.tu || i >= x.tu).map(x => `<label><span>${esc(x.ten)}</span><input type="range" data-sl="${x.k}" min="${x.min}" max="${x.max}" step="${x.buoc}" value="${S.sl[x.k]}"><output id="o_${x.k}">${esc(x.fmt ? x.fmt(+S.sl[x.k]) : S.sl[x.k])}</output></label>`).join('');
    $$('#ccsl [data-sl]').forEach(r => r.oninput = () => { S.sl[r.dataset.sl] = +r.value; const x = B.sliders.find(y => y.k === r.dataset.sl); $('#o_' + x.k).textContent = x.fmt ? x.fmt(+r.value) : r.value; ve(); });
    ve();
  }
  /* ---------- phóng to / thu nhỏ giao diện chính (bản 163) ---------- */
  function apZoom() {
    if (!S) return; const m = $('#ccmain'), zw = $('#cczw'), z = $('#cczoom'); if (!m || !z) return; const k = S.zoom;
    W.CC.zoomRes = Math.max(1, k); z.style.transform = 'none'; z.style.width = ''; z.style.height = '';
    const mob = W.innerWidth <= 900, W0 = m.clientWidth; z.style.width = W0 + 'px'; z.style.height = mob ? 'auto' : m.clientHeight + 'px';
    const H0 = z.offsetHeight; z.style.transform = k === 1 ? 'none' : `scale(${k})`; zw.style.width = (k === 1 ? W0 : W0 * k) + 'px'; zw.style.height = H0 * k + 'px';
    m.classList.toggle('zoomed', k !== 1); const v = $('#cczv'); if (v) v.textContent = Math.round(k * 100) + '%';
  }
  function datZoom(k, moc) {
    const m = $('#ccmain'), cu = S.zoom; k = Math.max(0.5, Math.min(3, Math.round(k * 100) / 100)); if (k === cu) return;
    const r = m.getBoundingClientRect(), mx = moc ? moc[0] - r.left : m.clientWidth / 2, my = moc ? moc[1] - r.top : m.clientHeight / 2;
    const cx = (m.scrollLeft + mx) / cu, cy = (m.scrollTop + my) / cu; S.zoom = k; apZoom();
    m.scrollLeft = cx * k - mx; m.scrollTop = cy * k - my;
    // bản 169: trong lúc chụm / lăn chỉ phóng bằng GPU (mượt); dừng tay 0,15 giây mới vẽ lại nét sắc
    const s0 = S; clearTimeout(S.zh); S.zh = setTimeout(() => { if (S !== s0) return; ve(); if (S.but) S.but.ve(true); }, 150);
  }
  function zoomMain() {
    const m = $('#ccmain'); $('#cczm').onclick = () => datZoom(S.zoom / 1.2); $('#cczp').onclick = () => datZoom(S.zoom * 1.2); $('#cczv').onclick = () => datZoom(1);
    m.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); datZoom(S.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1), [e.clientX, e.clientY]); }, { passive: false });
    let p0 = null;   // 2 ngón trên iPad (khi không bật bút): chụm / mở để thu nhỏ / phóng to
    m.addEventListener('touchstart', e => { if (e.touches.length === 2) { const [a, b] = e.touches; p0 = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), k: S.zoom }; } }, { passive: true });
    m.addEventListener('touchmove', e => { if (e.target.closest && e.target.closest('.cc-live.on')) return; if (e.touches.length === 2 && p0) { e.preventDefault(); const [a, b] = e.touches; datZoom(p0.k * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / p0.d, [(a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2]); } }, { passive: false });
    m.addEventListener('touchend', e => { if (e.touches.length < 2) p0 = null; });
    apZoom();
  }
  function ve() { if (!S || !S.B) return; const V = S.V; V.size(); try { S.B.scene(V, S.st, S.sl); } catch (e) { console.error(e); } }
  function keoXoay(V) {
    const cv = V.cv; let d = null;
    cv.addEventListener('pointerdown', e => { d = [e.clientX, e.clientY, V.yaw, V.pitch]; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!d) return; V.yaw = d[2] + (e.clientX - d[0]) * 0.01; V.pitch = Math.max(-0.25, Math.min(1.3, d[3] + (e.clientY - d[1]) * 0.008)); ve(); });
    cv.addEventListener('pointerup', () => { d = null; }); cv.addEventListener('pointercancel', () => { d = null; });
    cv.addEventListener('wheel', e => { if (!e.ctrlKey && !e.altKey) return; e.preventDefault(); V.zoom = Math.max(0.5, Math.min(2.5, V.zoom * (e.deltaY < 0 ? 1.1 : 0.9))); ve(); }, { passive: false });
  }
  W.addEventListener('resize', () => { if (S) apZoom(); ve(); if (S && S.but) S.but.ve(); });

  /* ---------------- SỬA SỐ LIỆU ---------------- */
  function suaSoLieu() {
    const t = S.t, ov = D.createElement('div'); ov.className = 'cc-ov';
    ov.innerHTML = `<div class="cc-md" role="dialog" aria-modal="true" aria-label="Sửa số liệu"><h2>Sửa số liệu</h2><div class="cc-f">${t.params.map(x => {
      const v = esc(S.p[x.k]);
      if (x.kieu === 'chon') return `<label><span>${esc(x.ten)}</span><select data-k="${x.k}">${x.opts.map(o => `<option ${String(o) === String(S.p[x.k]) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
      if (x.kieu === 'heso') return `<label><span>${esc(x.ten)}</span><input data-k="${x.k}" value="${v}" autocomplete="off"></label>`;
      return `<label><span>${esc(x.ten)}</span><div class="cc-num"><button type="button" data-tru="${x.k}">−</button><input data-k="${x.k}" inputmode="decimal" value="${v}"><button type="button" data-cong="${x.k}">+</button></div></label>`; }).join('')}</div>
      <p class="cc-loi" id="ccloi"></p><div class="cc-mb"><button data-huy>Huỷ</button><button class="vang" data-ok>Dùng đề này</button></div></div>`;
    (D.fullscreenElement || D.body).appendChild(ov); const md = $('.cc-md', ov), get = k => $(`[data-k="${k}"]`, md);
    md.addEventListener('click', e => { const a = e.target.closest('[data-tru],[data-cong]'); if (!a) return; const k = a.dataset.tru || a.dataset.cong, x = t.params.find(y => y.k === k), el = get(k);
      let v = parseFloat(el.value.replace(',', '.')) || 0; v += (a.dataset.tru ? -1 : 1) * (x.buoc || 1); if (x.min != null) v = Math.max(x.min, v); el.value = String(Math.round(v * 1000) / 1000).replace('.', ','); });
    const dong = () => ov.remove();
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-huy]')) dong(); });
    $('[data-ok]', md).onclick = () => { const cu = S.p, moi = Object.assign({}, cu);
      for (const x of t.params) { let v = get(x.k).value.trim(); if (x.kieu === 'so') { v = v.replace(',', '.'); if (!/^-?\d*\.?\d+$/.test(v) || (x.min != null && +v < x.min)) { $('#ccloi').textContent = `${x.ten}: số chưa hợp lệ.`; return; } } moi[x.k] = v; }
      S.p = moi; try { const loi = t.kiem && t.kiem(moi); if (loi) throw new Error(loi); t.build(moi); } catch (e) { S.p = cu; $('#ccloi').textContent = e.message; return; }
      dong(); dung(); toast('Đã cập nhật đề và lời giải theo số liệu mới.'); };
    D.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { dong(); D.removeEventListener('keydown', k); } });
    const f = $('input,select', md); if (f) f.focus();
  }
  function chiaSe() { const u = location.href; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast('Đã sao chép link – dán vào Zalo / Messenger để gửi.')).catch(() => prompt('Sao chép link:', u)); }
  function chieu() {
    const on = !D.fullscreenElement && !root.classList.contains('chieu');
    if (on) { root.classList.add('chieu'); if (root.requestFullscreen) root.requestFullscreen().catch(() => {}); $('#ccchieu').textContent = '⛶ Thoát chiếu'; }
    else { root.classList.remove('chieu'); if (D.fullscreenElement) D.exitFullscreen().catch(() => {}); $('#ccchieu').textContent = '⛶ Trình chiếu'; }
    setTimeout(() => { apZoom(); ve(); if (S.but) S.but.ve(); }, 120);
  }
  D.addEventListener('fullscreenchange', () => { if (!D.fullscreenElement && root.classList.contains('chieu')) { root.classList.remove('chieu'); const b = $('#ccchieu'); if (b) b.textContent = '⛶ Trình chiếu'; setTimeout(ve, 100); } });

  D.addEventListener('keydown', e => { if (!S || root.className.indexOf('cc-tool') < 0 || /input|select|textarea/i.test(e.target.tagName) || $('.cc-ov')) return;
    if (S.but && S.but.phim(e)) { e.preventDefault(); return; }
    if (S.bang) { if (e.key === 'f' || e.key === 'F') chieu(); else if ((e.key === 'w' || e.key === 'W') && !e.ctrlKey && !e.metaKey) $('#ccviet').click(); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); buoc(S.st + 1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); buoc(S.st - 1); }
    else if (e.key === 'f' || e.key === 'F') chieu(); else if ((e.key === 'w' || e.key === 'W') && !e.ctrlKey && !e.metaKey && S.but) $('#ccviet').click(); });

  /* ---------------- ĐIỀU HƯỚNG ---------------- */
  /* ---------- TÀI LIỆU VIẾT TAY (bản 169): mở 1 tài liệu trong thư viện, tự lưu trên máy ---------- */
  async function moTaiLieu(id, p) {
    root.onclick = null; let meta = null, tai = null;
    try { meta = await W.CCTV.layMeta(id); tai = meta ? await W.CCTV.moNoiDung(id) : null; } catch (e) {}
    if (!meta) { toast('Không tìm thấy tài liệu này trên máy.'); location.hash = ''; return; }
    D.title = meta.ten + ' – Công cụ Toán'; root.className = 'cc-tool cc-bang';
    root.innerHTML = `<div class="cc-bar"><a class="cc-back" href="#" title="Về thư viện tài liệu">‹ Thư viện</a><h1><button type="button" id="cctentl" title="Bấm để đổi tên">📒 ${esc(meta.ten)}</button></h1>
      <div class="cc-acts"><span class="cc-luu" id="ccluu" data-tt="xong">✓ Đã lưu trên máy</span><button id="ccviet" title="Bật / tắt bút (phím W)">🖊 Viết</button><button id="ccchieu" class="vang" title="Trình chiếu toàn màn hình (phím F)">⛶ Trình chiếu</button></div></div>
      <div class="cc-trang" id="cctrang"></div>`;
    S = { bang: 1, tl: meta, t: { ten: meta.ten, id: 'tl' } };
    const but = S.but = W.CCViet.init({ root, main: null, trang: $('#cctrang'), nut: $('#ccviet'), toast, tai: (tai && tai.trang.length) || W.__ccTepCho ? (tai || { trang: [] }) : { trang: [{ nen: meta.nen || 'dong', strokes: [] }] }, ten: () => meta.ten, id: () => W.CCTV.tenFile(meta.ten), meta: () => meta,
      doi: () => W.CCTV.henLuu(meta, but), doiBia: b => { meta.bia = b; } });
    S.luu = dong => W.CCTV.luuNgay(meta, but, false, dong);
    but.bat(true); $('#ccchieu').onclick = chieu; W.scrollTo(0, 0);
    $('#cctentl').onclick = async () => { const t = (prompt('Tên tài liệu:', meta.ten) || '').trim(); if (!t || t === meta.ten) return; meta.ten = t; S.t.ten = t; if (meta.bia) { meta.bia = Object.assign({}, meta.bia, { ten: t }); but.datBia({ ten: t }); } $('#cctentl').textContent = '📒 ' + t; D.title = t + ' – Công cụ Toán'; await W.CCTV.luuNgay(meta, but); };
    if (W.__ccTepCho) { const fs = W.__ccTepCho; W.__ccTepCho = null; await but.nhap(fs); W.CCTV.luuNgay(meta, but); }
    if (p && p.gui === 'pdf') { history.replaceState(null, '', '#tl=' + id); const c = $('[data-k=csds]'); if (c) c.click(); toast('Bấm "📄 Gửi file PDF" để gửi qua Zalo, Messenger, Gmail…'); }
  }
  function route() { const { id, p } = docHash(), t = T.find(x => x.id === id);
    if (S && S.luu) { try { S.luu(); } catch (e) {} }      // rời trang: lưu ngay
    if (id && id.startsWith('xem=') && W.CCChieu182) { S = null; root.onclick = null; W.CCChieu182.xem(id.slice(4), root); return; }      // bản 182: máy tính nhận màn chiếu từ iPad
    if (id && id.startsWith('tl=')) { const tid = id.slice(3); if (!S || !S.tl || S.tl.id !== tid) moTaiLieu(tid, p); return; }
    if (id === 'bang') { S = null; danhMuc(); W.CCTV.hopMoi({}); return; } if (t) { if (!S || S.bang || S.t !== t || root.className.indexOf('cc-tool') < 0) congCu(t, p); } else { S = null; danhMuc(); } }
  W.addEventListener('hashchange', route);
  const luuGap = () => { if (S && S.luu) { try { S.luu(true); } catch (e) {} } };      // bản 169: mọi nét đã tự lưu trên máy – không cần hỏi khi rời trang
  D.addEventListener('visibilitychange', () => { if (D.visibilityState === 'hidden') luuGap(); }); W.addEventListener('pagehide', luuGap); W.addEventListener('beforeunload', luuGap);
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', route); else route();
})(window, document);
