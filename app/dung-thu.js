/* =====================================================================
   APP GIÁO VIÊN – ĐĂNG NHẬP / ĐĂNG KÝ / DÙNG THỬ (bản 157, 30/11/2026)
   • Dùng thử: mỗi máy 10 lượt TẢI (tải file Word/PDF/zip, xuất đề, tạo đề online). Bấm Tạo / xem trước thì không tính lượt.
     Báo: "Thầy/cô còn n lần tải. Thầy/cô hãy đăng ký để được tải thêm 10 lần."
   • 📝 Đăng ký (Gmail + SĐT) ngay trong app → thêm 10 lượt tải theo tài khoản (máy chủ đếm; mỗi SĐT chỉ đi cùng 1 Gmail).
   • Bản 238: đăng ký Gmail + SĐT → máy chủ tự thêm vào thành viên VIP, DÙNG THỬ 1 TUẦN không giới hạn (mật khẩu gửi về Gmail);
     hết 1 tuần tự đóng + Gmail báo đăng ký gói. Mỗi Gmail / SĐT chỉ dùng thử 1 lần.
   • 🔑 Đăng nhập thành viên VIP (bản 171): CHỈ NHẬP GMAIL – Gmail có trong tab ThanhVien → không giới hạn + tải Word trên web.
   • Thoát đăng nhập: về chế độ dùng thử của máy.
   ===================================================================== */
(function () {
  'use strict';
  const API = 'https://script.google.com/macros/s/AKfycbzHEm_9kknwIUnZmxkwsy8iRltVT3ZY3H-Yv4_N49uKr5C8HTpEDzxEk_n7sHjPKK_U/exec';
  const LUOT = 10;
  const LINK_GOI = 'https://toanthayphung.vn/#goi-word', ZALO = 'https://zalo.me/0365201693', LINK_TV = '/app/thanh-vien/';
  const K = 'gvapp_may', KTV = 'gvapp_tv', CK = 'gvapp_may';
  const ld = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const sv = (k, o) => { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} };
  const ckGet = () => { const m = document.cookie.match(new RegExp('(?:^|; )' + CK + '=(\\d+)')); return m ? +m[1] : 0; };
  const ckSet = n => { try { document.cookie = `${CK}=${n}; max-age=${5 * 365 * 864e2}; path=/; SameSite=Lax; Secure`; } catch (e) {} };
  const M = Object.assign({ dung: 0 }, ld(K));
  M.dung = Math.max(Number(M.dung) || 0, ckGet());              // lấy số lớn hơn giữa 2 nơi lưu (xoá 1 nơi vẫn còn nơi kia)
  if (!M.ngay) M.ngay = new Date().toISOString();
  /* Bản 146: MÃ MÁY cố định cho mỗi trình duyệt (vd M7K2Q9XA) – để thầy thống kê ai vào app, tải file nào */
  const idCk = () => { const m = document.cookie.match(/(?:^|; )gvapp_id=(M[A-Z0-9]{6,10})/); return m ? m[1] : ''; };
  if (!/^M[A-Z0-9]{6,10}$/.test(M.id || '')) M.id = idCk() || ('M' + Array.from({ length: 7 }, () => '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 32)]).join(''));
  try { document.cookie = `gvapp_id=${M.id}; max-age=${5 * 365 * 864e2}; path=/; SameSite=Lax; Secure`; } catch (e) {}
  const luu = () => { sv(K, M); ckSet(M.dung); };
  luu();
  let TV = ld(KTV);                                             // {email, tv:true, tk, at} – bản 157: phải có phiên (tk) do máy chủ cấp
  if (TV && TV.tv && !TV.tk) { TV = {}; try { localStorage.removeItem(KTV); } catch (e) {} }   // phiên kiểu cũ (trang /thanh-vien/) → đăng nhập lại bằng Gmail
  const laTV = () => !!(TV && TV.tv && TV.email && TV.tk);
  /* bản 226: LOẠI MÁY – mỗi tài khoản 1 điện thoại + 1 máy tính bảng + 1 máy tính; đăng nhập máy mới cùng loại → máy cũ tự thoát */
  function loaiMay() { const u = navigator.userAgent || '', tp = navigator.maxTouchPoints || 0;
    if (/iPad/.test(u) || (/Macintosh/.test(u) && tp > 1) || (/Android/.test(u) && !/Mobile/.test(u)) || /Tablet|Kindle|Silk|PlayBook/.test(u)) return 'mtb';
    if (/iPhone|iPod|Android|Mobile|Windows Phone/.test(u)) return 'dt';
    return 'mt'; }
  const TEN_LOAI = { dt: 'điện thoại', mtb: 'máy tính bảng', mt: 'máy tính' };
  /* bản 226: NHỚ TÀI KHOẢN trên máy (kể cả sau khi thoát) – lần sau bấm 1 chạm là vào lại, không phải gõ lại */
  const KNHO = 'gvapp_tvnho';
  const nhoDs = () => { const o = ld(KNHO); return Array.isArray(o.ds) ? o.ds.filter(x => x && x.g) : []; };
  const nhoMk = g => { const x = nhoDs().find(y => y.g === g); try { return x && x.k ? decodeURIComponent(escape(atob(x.k))) : ''; } catch (e) { return ''; } };
  function nhoLuu(g, mk, giuMk) { const ds = nhoDs().filter(x => x.g !== g); let k = '';
    if (giuMk && mk) { try { k = btoa(unescape(encodeURIComponent(mk))); } catch (e) {} }
    ds.unshift({ g, k, t: Date.now() }); sv(KNHO, { ds: ds.slice(0, 5) }); }
  function nhoXoa(g) { sv(KNHO, { ds: g ? nhoDs().filter(x => x.g !== g) : [] }); }
  const KDK = 'gvapp_dk'; let DK = ld(KDK);                    // giáo viên đã đăng ký: {email, sdt, con, tran}
  const laDK = () => !laTV() && !!(DK && DK.email && DK.sdt);
  const conDK = () => laDK() ? Math.max(0, Number(DK.con) || 0) : 0;
  const DEM = v => /^Tải /.test(v) || /^Tạo đề online/.test(v);  // chỉ việc TẢI (và tạo đề online) mới trừ lượt
  const post = o => fetch(API, { method: 'POST', redirect: 'follow', body: JSON.stringify(o) }).then(r => r.json());
  const con = () => Math.max(0, LUOT - M.dung);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- giao diện ---------- */
  const css = `
.dt-ov{position:fixed;inset:0;z-index:9999;background:rgba(6,16,40,.72);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px}
.dt-md{width:100%;max-width:440px;background:#fffdf6;color:#0E2452;border-radius:18px;border:2px solid #C9A227;box-shadow:0 0 0 5px rgba(14,36,82,.9),0 24px 60px rgba(0,0,0,.45);padding:22px 22px 18px;font:15px/1.5 "Be Vietnam Pro",system-ui,sans-serif}
.dt-md h3{margin:0 0 4px;text-align:center;font:800 17px/1.35 "Be Vietnam Pro",system-ui,sans-serif;color:#0E2452;letter-spacing:.02em}
.dt-md .sub{margin:0 0 12px;text-align:center;color:#6b5a1e;font-size:13.5px}
.dt-md .big{font-size:40px;font-weight:800;text-align:center;color:#C00000;line-height:1.1;margin:6px 0}
.dt-md .acts{display:flex;gap:10px;margin-top:12px}
.dt-b{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:11px 14px;border-radius:12px;border:1px solid #8a6a14;cursor:pointer;font:800 14.5px "Be Vietnam Pro",system-ui,sans-serif;text-decoration:none!important;
  background:linear-gradient(180deg,#fff3c4 0%,#f1d27a 38%,#d4af37 72%,#b88d22 100%);color:#0b1f3a!important;text-shadow:0 1px 0 rgba(255,255,255,.55);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 4px 0 #7a5c10,0 6px 12px rgba(0,0,0,.25);transform:translateY(-2px);transition:transform .12s,box-shadow .12s}
.dt-b:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 0 #7a5c10,0 2px 4px rgba(0,0,0,.2)}
.dt-b.ghost{background:#fff;border-color:#c9b46a;box-shadow:0 3px 0 #c9b46a;color:#0E2452!important;text-shadow:none}
.dt-tb{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9998;max-width:min(560px,calc(100vw - 24px));background:#0E2452;color:#fff;border:2px solid #C9A227;border-radius:16px;box-shadow:0 14px 40px rgba(0,0,0,.4);padding:12px 14px 12px 16px;display:flex;align-items:center;gap:12px;font:14.5px/1.45 "Be Vietnam Pro",system-ui,sans-serif}
.dt-tb b{color:#F1D27A;font-size:16px}
.dt-tb .dt-b{flex:none;padding:8px 12px;font-size:13px}
.dt-tb .x{all:unset;cursor:pointer;color:#cfd7e6;font-size:20px;line-height:1;padding:0 2px}
.dt-chip{display:block;margin:8px 0 0;padding:5px 10px;border-radius:999px;border:1px solid rgba(201,162,39,.7);background:rgba(201,162,39,.14);color:#F1D27A;font-size:12px;font-weight:700;text-align:center;cursor:pointer}
.dt-tvlink{display:block;margin:6px 0 0;text-align:center;font-size:11.5px;color:#cfd7e6!important;text-decoration:underline}
@media(max-width:560px){.dt-tb{left:10px;right:10px;transform:none;max-width:none;flex-wrap:wrap;justify-content:center;text-align:center;bottom:76px}}
.dn-nho{margin:0 0 10px;padding:10px;border:1.5px dashed #C9A227;border-radius:12px;background:#fff7dc}.dn-nho-t{font-size:13px;font-weight:700;color:#6b5a1e;margin-bottom:6px;text-align:center}
.dn-nho-r{display:flex;align-items:center;gap:6px;margin-top:6px}.dn-nho-r .dt-b{flex:1;justify-content:flex-start;font-size:13.5px;padding:9px 12px;word-break:break-all}.dn-nho-r .dt-b small{font-weight:600;opacity:.8}
.dn-ck{display:flex!important;gap:8px;align-items:flex-start;margin:10px 0 0;font-size:13px;font-weight:600;color:#0E2452}.dn-ck input{width:auto!important;margin:2px 0 0}
.dt-acc{display:flex;gap:6px;justify-content:center;margin:8px 0 0;flex-wrap:wrap}
.dt-acc button{all:unset;cursor:pointer;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid rgba(201,162,39,.7);color:#F1D27A}
.dt-acc button.v{background:linear-gradient(180deg,#f1d27a,#d4af37);color:#0b1f3a;border-color:#b88d22}
.dt-mob{display:none}
@media(max-width:760px){.dt-mob{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:space-between;position:relative;margin:0 0 12px;padding:8px 10px;border-radius:0 0 12px 12px;background:#0E2452;border-bottom:2px solid #C9A227;color:#F1D27A;font:700 12.5px "Be Vietnam Pro",system-ui,sans-serif}
 html,body{overflow-anchor:none}
 .dt-mob .dt-acc{margin:0}.dt-mob small{display:block;color:#cfd7e6;font-weight:500}}
.dt-md label{display:block;font-weight:700;font-size:13.5px;margin:10px 0 4px}
.dt-md input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #c9b46a;border-radius:10px;font:15px "Be Vietnam Pro",system-ui,sans-serif;color:#0E2452;background:#fff}
.dt-md .err{color:#C00000;font-weight:700;font-size:13.5px;min-height:1.2em;margin:8px 0 0;text-align:center}
.dt-md .ok{color:#0a7a3d}
.dt-md .lk{all:unset;cursor:pointer;color:#0b5394;text-decoration:underline;font-size:13px}
.dt-tb .tv{color:#cfd7e6;font-size:12.5px;text-decoration:underline;flex-basis:100%;text-align:center;margin-top:-4px}`;
  function addCss() { if (document.getElementById('dtcss')) return; const st = document.createElement('style'); st.id = 'dtcss'; st.textContent = css; document.head.appendChild(st); }
  function modal(html) {
    addCss(); close();
    const ov = document.createElement('div'); ov.className = 'dt-ov'; ov.id = 'dtov';
    ov.innerHTML = `<div class="dt-md" role="dialog" aria-modal="true">${html}</div>`;
    ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-dt-x]')) close(); });
    document.body.appendChild(ov); return ov;
  }
  function close() { const o = document.getElementById('dtov'); if (o) o.remove(); }
  function chip() {
    addCss(); const br = document.querySelector('.rail .brand'); if (!br) return;
    let c = document.getElementById('dtchip'), l = document.getElementById('dttv'), a = document.getElementById('dtacc');
    if (!c) { c = document.createElement('span'); c.id = 'dtchip'; c.className = 'dt-chip'; c.onclick = () => { if (!laTV()) (tong() > 0 ? banner(tong()) : het()); }; br.appendChild(c); }
    if (!l) { l = document.createElement('span'); l.id = 'dttv'; l.className = 'dt-tvlink'; l.style.textDecoration = 'none'; br.appendChild(l); }
    if (!a) { a = document.createElement('div'); a.id = 'dtacc'; a.className = 'dt-acc'; br.appendChild(a);
      a.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (k === 'dn') dangNhap(); else if (k === 'dk') dangKy(); else if (k === 'thoat') thoat(); else if (k === 'mk') doiMk(TV.email); }); }
    let mb = document.getElementById('dtmob'); const mn = document.querySelector('main');
    if (!mb && mn) { mb = document.createElement('div'); mb.id = 'dtmob'; mb.className = 'dt-mob'; mn.prepend(mb);
      mb.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (k === 'dn') dangNhap(); else if (k === 'dk') dangKy(); else if (k === 'thoat') thoat(); else if (k === 'mk') doiMk(TV.email); }); }
    if (laTV()) { c.textContent = '👑 Thành viên – ' + hanChu(); l.textContent = TV.email; a.innerHTML = '<button data-k="mk">🔑 Đổi mật khẩu</button><button data-k="thoat">⎋ Thoát đăng nhập</button>';
      c.style.cssText = conNgay() !== null && conNgay() <= 15 ? 'background:rgba(192,0,0,.25);border-color:#ff8a8a;color:#ffd6d6' : ''; nhacHan(); }
    else if (laDK()) { c.textContent = `Giáo viên đã đăng ký: còn ${tong()} lượt tải`; l.textContent = DK.email; a.innerHTML = '<button class="v" data-k="dn">🔑 Đăng nhập VIP</button><button data-k="thoat">⎋ Thoát</button>'; }
    else { c.textContent = `Dùng thử: còn ${con()} / ${LUOT} lượt tải`; l.textContent = '🎁 Đăng ký Gmail + SĐT để được DÙNG THỬ VIP 1 TUẦN – tạo, tải không giới hạn'; a.innerHTML = '<button class="v" data-k="dk">📝 Đăng ký dùng thử 1 tuần</button><button data-k="dn">🔑 Đăng nhập</button>'; }
    if (mb) mb.innerHTML = `<span>${esc(c.textContent)}${l.textContent ? `<small>${esc(l.textContent)}</small>` : ''}</span><div class="dt-acc">${a.innerHTML}</div>`;
  }
  const tong = () => con() + conDK();
  // bản 173: HẠN DÙNG của thành viên (máy chủ trả về: het = "dd/MM/yyyy", con = số ngày còn lại)
  const conNgay = () => (TV && TV.het && TV.at) ? Math.round((Number(TV.con) || 0) - (Date.now() - TV.at) / 864e5) : null;
  const hanChu = () => TV && TV.het ? `hạn đến ${TV.het} (còn ${Math.max(0, conNgay())} ngày)` : (TV && 'het' in TV ? 'không thời hạn' : 'không giới hạn');
  function nhacHan() {
    const n = conNgay(); if (n === null || n > 15) return;
    try { const k = 'gvapp_nhachan_' + new Date().toDateString(); if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, 1); } catch (e) {}
    setTimeout(() => toast2(`⏳ Gói thành viên của thầy/cô còn ${Math.max(0, n)} ngày (hết hạn ${TV.het}). Nhắn Zalo 0365.201.693 để gia hạn – gia hạn nối tiếp, không mất ngày nào.`), 1500);
  }
  function het() {
    if (laDK()) modal(`<h3>THẦY/CÔ ĐÃ DÙNG HẾT LƯỢT TẢI MIỄN PHÍ</h3>
      <div class="big">0</div><p class="sub">Đăng ký gói thành viên VIP để tải không giới hạn.</p>
      <p style="text-align:center;margin:0 0 4px">Gói <b>Sở hữu App Giáo viên + File Word</b> · 500k/năm</p>
      <div class="acts"><a class="dt-b" href="${LINK_GOI}" target="_blank" rel="noopener">Đăng ký gói VIP</a><a class="dt-b ghost" href="${ZALO}" target="_blank" rel="noopener">Zalo 0365.201.693</a></div>
      <div class="acts"><button class="dt-b ghost" type="button" data-dn>Đã là VIP? Đăng nhập</button><button class="dt-b ghost" type="button" data-dt-x>Đóng</button></div>`);
    else modal(`<h3>MÁY NÀY ĐÃ DÙNG HẾT ${LUOT} LẦN TẢI MIỄN PHÍ</h3>
      <div class="big">0</div><p class="sub">Thầy/cô hãy đăng ký Gmail + SĐT để được <b>dùng thử VIP 1 tuần</b> – tạo, tải file không giới hạn.</p>
      <div class="acts"><button class="dt-b" type="button" data-dk>📝 Đăng ký ngay</button><button class="dt-b ghost" type="button" data-dn>🔑 Đăng nhập VIP</button></div>
      <div class="acts"><a class="dt-b ghost" href="${LINK_GOI}" target="_blank" rel="noopener">Gói VIP không giới hạn</a><button class="dt-b ghost" type="button" data-dt-x>Đóng</button></div>`);
    noiNut();
  }
  function noiNut(root) { const o = root || document.getElementById('dtov'); if (!o) return;
    o.querySelectorAll('[data-dk]').forEach(b => b.onclick = () => dangKy()); o.querySelectorAll('[data-dn]').forEach(b => b.onclick = () => dangNhap()); }
  let tbT = 0;
  function banner(n, head) {
    addCss(); const old = document.getElementById('dttb'); if (old) old.remove();
    const d = document.createElement('div'); d.className = 'dt-tb'; d.id = 'dttb'; d.setAttribute('role', 'status');
    d.innerHTML = laDK()
      ? `<span>${head ? head + ' ' : ''}Thầy/cô còn <b>${n}</b> lần tải. Đăng ký gói thành viên VIP để tải không giới hạn.</span><a class="dt-b" href="${LINK_GOI}" target="_blank" rel="noopener">Gói VIP</a><button class="x" type="button" aria-label="Đóng">×</button>`
      : `<span>${head ? head + ' ' : ''}Thầy/cô còn <b>${n}</b> lần tải. Thầy/cô hãy đăng ký Gmail + SĐT để được <b>dùng thử VIP 1 tuần</b> – tạo, tải không giới hạn.</span><button class="dt-b" type="button" data-dk>Đăng ký dùng thử</button><button class="x" type="button" aria-label="Đóng">×</button><button class="tv lk" type="button" data-dn style="all:unset;cursor:pointer;color:#cfd7e6;font-size:12.5px;text-decoration:underline;flex-basis:100%;text-align:center">Thành viên VIP? Đăng nhập để dùng không giới hạn</button>`;
    d.querySelector('.x').onclick = () => d.remove(); document.body.appendChild(d); noiNut(d);
    d.querySelectorAll('[data-dk],[data-dn]').forEach(b => b.addEventListener('click', () => d.remove()));
    clearTimeout(tbT); tbT = setTimeout(() => d.remove(), 9000);
  }
  const GM = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function dangKy() {
    const o = modal(`<h3>🎁 ĐĂNG KÝ DÙNG THỬ VIP 1 TUẦN</h3><p class="sub">Nhập <b>Gmail + số điện thoại</b> → thầy cô được <b>dùng thử App Giáo viên VIP 1 tuần</b>: tạo đề, phiếu, chuyên đề, giáo án và tải file Word/PDF <b>không giới hạn</b>.<br>Mật khẩu đăng nhập sẽ gửi về Gmail. Mỗi Gmail / số điện thoại chỉ dùng thử 1 lần.</p>
      <label for="dtg">Gmail</label><input id="dtg" type="email" autocomplete="email" placeholder="tencogiao@gmail.com" value="${esc(DK.email || '')}">
      <label for="dts">Số điện thoại</label><input id="dts" type="tel" inputmode="tel" autocomplete="tel" placeholder="0912345678" value="${esc(DK.sdt || '')}">
      <p class="err" id="dte"></p><div class="acts"><button class="dt-b" type="button" id="dtgo">Đăng ký &amp; vào App</button><button class="dt-b ghost" type="button" data-dt-x>Để sau</button></div>
      <p style="text-align:center;margin:10px 0 0"><button class="lk" type="button" data-dn>Thành viên VIP? Đăng nhập bằng Gmail</button></p>`);
    noiNut(o); const e = o.querySelector('#dte'), go = o.querySelector('#dtgo');
    const gui = async () => {
      const g = o.querySelector('#dtg').value.trim().toLowerCase(), sd = o.querySelector('#dts').value.replace(/\D/g, '').replace(/^84(\d{9})$/, '0$1');
      if (!GM.test(g)) { e.textContent = 'Gmail chưa đúng (vd tencogiao@gmail.com).'; return; }
      if (!/^0\d{9}$/.test(sd)) { e.textContent = 'Số điện thoại cần đủ 10 chữ số (vd 0912345678).'; return; }
      go.disabled = true; e.className = 'err'; e.textContent = 'Đang đăng ký…';
      try { const j = await post({ a: 'gv_dk', email: g, sdt: sd, may: M.id });
        if (j.vip) { e.className = 'err ok'; e.textContent = 'Gmail này là thành viên VIP – đang đăng nhập…'; return vaoTV(g, e, go); }
        if (!j.ok) { e.textContent = j.loi || 'Chưa đăng ký được.'; go.disabled = false; return; }
        DK = { email: j.email, sdt: j.sdt, con: j.con, tran: j.tran, at: Date.now() }; sv(KDK, DK); ghi('Đăng ký', j.email);
        if (j.thu) { ghi('Đăng ký dùng thử 1 tuần', j.email); close(); chip();   // bản 238: đã thành thành viên VIP dùng thử → mở khung đăng nhập
          return dangNhap(j.email, `✅ Đăng ký thành công! Thầy cô được dùng thử VIP đến hết ngày ${j.het}. Mật khẩu vừa gửi về Gmail ${j.email} – thầy cô mở Gmail (xem cả mục Thư rác/Quảng cáo) lấy mật khẩu rồi nhập vào đây.`); }
        close(); chip();
        banner(tong(), j.thuCu ? '✅ Đăng ký xong! (Gmail này đã dùng thử 1 tuần trước đây.)' : '✅ Đăng ký xong!');
      } catch (er) { e.textContent = 'Mạng chậm – thầy/cô thử lại.'; go.disabled = false; }
    };
    go.onclick = gui; o.querySelectorAll('input').forEach(i => i.addEventListener('keydown', ev => { if (ev.key === 'Enter') gui(); }));
  }
  // bản 174: đăng nhập thành viên bằng GMAIL + MẬT KHẨU (mật khẩu gửi về Gmail thành viên)
  async function vaoTV(g, e, go, mk) {
    if (mk === undefined) { dangNhap(g, 'Gmail này là thành viên VIP – thầy/cô nhập mật khẩu (đã gửi về Gmail) để đăng nhập.'); return; }
    go && (go.disabled = true); e.className = 'err'; e.textContent = 'Đang đăng nhập…';
    try { const j = await post({ a: 'tv_dn', email: g, mk: mk, may: M.id, tb: thietBi(), loai: loaiMay() });
      if (!j.ok) { e.className = 'err'; e.textContent = j.loi || 'Chưa đăng nhập được.'; go && (go.disabled = false); return; }
      TV = { email: j.email, tv: true, tk: j.tk, at: Date.now(), het: j.het || '', con: j.con }; sv(KTV, TV); ghi('Đăng nhập VIP', j.email);
      { const c = document.getElementById('dnnho'); nhoLuu(j.email || g, mk, !c || c.checked); }
      e.className = 'err ok'; e.textContent = 'Đăng nhập thành công' + (j.het ? ` – hạn dùng đến ${j.het}` : '') + ' – đang mở App…'; setTimeout(() => location.reload(), 700);
    } catch (er) { e.className = 'err'; e.textContent = 'Mạng chậm – thầy/cô thử lại.'; go && (go.disabled = false); }
  }
  function dangNhap(g0, loiDau) {
    const ds = nhoDs(), g1 = g0 || TV.email || (ds[0] && ds[0].g) || DK.email || '';
    const nhanh = ds.length ? `<div class="dn-nho"><div class="dn-nho-t">⚡ Tài khoản đã lưu trên máy này – bấm 1 chạm để vào</div>${ds.map(x => `<div class="dn-nho-r"><button type="button" class="dt-b" data-nho="${esc(x.g)}">▶ ${esc(x.g)}${x.k ? '' : ' <small>(cần mật khẩu)</small>'}</button><button type="button" class="lk" data-nhoxoa="${esc(x.g)}" title="Xoá tài khoản này khỏi máy">✕</button></div>`).join('')}</div>` : '';
    const o = modal(`<h3>🔑 ĐĂNG NHẬP THÀNH VIÊN VIP</h3><p class="sub">Nhập <b>Gmail thành viên</b> và <b>mật khẩu</b> (thầy Phùng đã gửi về Gmail đó)<br>→ dùng App không giới hạn và tải file Word trên web toanthayphung.vn.</p>
      ${nhanh}<form id="dnf" autocomplete="on" action="#" onsubmit="return false">
      <label for="dng">Gmail thành viên</label><input id="dng" name="username" type="email" autocomplete="username" inputmode="email" placeholder="tencogiao@gmail.com" value="${esc(g1)}" list="dnds"><datalist id="dnds">${ds.map(x => `<option value="${esc(x.g)}">`).join('')}</datalist>
      <label for="dnm">Mật khẩu</label><div style="position:relative"><input id="dnm" name="password" type="password" autocomplete="current-password" placeholder="8 ký tự trong thư gửi về Gmail" style="padding-right:64px" value="${esc(nhoMk(g1))}"><button type="button" class="lk" id="dnxem" style="position:absolute;right:8px;top:50%;transform:translateY(-50%)">Hiện</button></div>
      <label class="dn-ck"><input type="checkbox" id="dnnho" checked> Nhớ Gmail + mật khẩu trên máy này (thoát ra vẫn nhớ, lần sau vào 1 chạm)</label>
      <p class="err" id="dne"></p><div class="acts"><button class="dt-b" type="submit" id="dngo">Đăng nhập</button><button class="dt-b ghost" type="button" data-dt-x>Đóng</button></div></form>
      <p style="text-align:center;margin:8px 0 0;font-size:12.5px;color:#6b5a1e">Mỗi tài khoản dùng được <b>1 điện thoại + 1 máy tính bảng + 1 máy tính</b>. Đăng nhập máy mới cùng loại thì máy cũ tự thoát.</p>
      <p style="text-align:center;margin:10px 0 0"><button class="lk" type="button" id="dnquen">Quên / đổi mật khẩu (gửi mật khẩu mới về Gmail)</button></p>
      <p style="text-align:center;margin:6px 0 0"><button class="lk" type="button" data-dk>Chưa là thành viên? Đăng ký giáo viên (Gmail + SĐT)</button></p>`);
    noiNut(o); const e = o.querySelector('#dne'), go = o.querySelector('#dngo'), inp = o.querySelector('#dng'), pw = o.querySelector('#dnm');
    if (loiDau) { e.className = 'err ok'; e.textContent = loiDau; }
    o.querySelector('#dnxem').onclick = () => { pw.type = pw.type === 'password' ? 'text' : 'password'; o.querySelector('#dnxem').textContent = pw.type === 'password' ? 'Hiện' : 'Ẩn'; };
    o.querySelector('#dnquen').onclick = () => { const g = inp.value.trim().toLowerCase(); if (!GM.test(g)) { e.className = 'err'; e.textContent = 'Thầy/cô nhập Gmail thành viên trước.'; inp.focus(); return; } doiMk(g, e); };
    inp.addEventListener('change', () => { const m = nhoMk(inp.value.trim().toLowerCase()); if (m) pw.value = m; });
    const vao = () => { const g = inp.value.trim().toLowerCase(), mk = pw.value.trim();
      if (!GM.test(g)) { e.className = 'err'; e.textContent = 'Thầy/cô nhập đúng Gmail (vd tencogiao@gmail.com).'; return; }
      if (!mk) { e.className = 'err'; e.textContent = 'Thầy/cô nhập mật khẩu (trong thư gửi về Gmail thành viên).'; pw.focus(); return; }
      vaoTV(g, e, go, mk); };
    o.querySelector('#dnf').addEventListener('submit', ev => { ev.preventDefault(); vao(); });
    o.querySelectorAll('[data-nho]').forEach(b => b.onclick = () => { const g = b.dataset.nho, mk = nhoMk(g); inp.value = g; pw.value = mk; if (mk) vaoTV(g, e, go, mk); else { e.className = 'err ok'; e.textContent = 'Thầy/cô nhập mật khẩu cho ' + g + ' nhé.'; pw.focus(); } });
    o.querySelectorAll('[data-nhoxoa]').forEach(b => b.onclick = () => { if (!confirm('Xoá tài khoản ' + b.dataset.nhoxoa + ' khỏi danh sách đã lưu trên máy này?')) return; nhoXoa(b.dataset.nhoxoa); const r = b.closest('.dn-nho-r'); if (r) r.remove(); });
    setTimeout(() => (inp.value ? (pw.value ? go : pw) : inp).focus(), 50);
  }
  /* bản 174: quên / đổi mật khẩu → máy chủ tạo mật khẩu ngẫu nhiên mới, gửi về Gmail thành viên (chỉ Gmail trong danh sách) */
  async function doiMk(g, e) {
    if (!g) return;
    if (!confirm('Tạo mật khẩu MỚI cho ' + g + ' và gửi về Gmail này?\nMật khẩu cũ sẽ không dùng được nữa, mọi máy đang đăng nhập Gmail này phải đăng nhập lại.')) return;
    const bao = (t, ok) => { if (e) { e.className = ok ? 'err ok' : 'err'; e.textContent = t; } else toast2(t); };
    bao('Đang gửi mật khẩu mới…', true);
    try { const j = await post({ a: 'tv_mk', email: g, may: M.id });
      if (!j.ok) { bao(j.loi || 'Chưa đổi được mật khẩu.'); return; }
      bao('✅ Đã gửi mật khẩu mới về Gmail ' + (j.gm || g) + '. Thầy/cô mở Gmail lấy mật khẩu rồi đăng nhập lại.', true);
      if (laTV() && TV.email === g) { TV = {}; try { localStorage.removeItem(KTV); } catch (er) {} setTimeout(() => { chip(); dangNhap(g, '✅ Mật khẩu mới đã gửi về Gmail ' + (j.gm || g) + '. Thầy/cô nhập mật khẩu mới để đăng nhập lại.'); }, 600); }
    } catch (er) { bao('Mạng chậm – thầy/cô thử lại.'); }
  }
  function thoat() {
    if (!confirm('Thầy/cô thoát đăng nhập trên máy này?\n\n(Gmail + mật khẩu vẫn được nhớ trên máy – lần sau bấm 🔑 Đăng nhập là vào lại 1 chạm. Muốn xoá hẳn thì bấm ✕ cạnh tài khoản trong ô đăng nhập.)')) return;
    ghi('Thoát đăng nhập', (TV.email || DK.email || '')); TV = {}; DK = {};
    try { localStorage.removeItem(KTV); localStorage.removeItem(KDK); } catch (e) {}
    setTimeout(() => location.reload(), 300);
  }

  /* ---------- thành viên: kiểm tra lại Gmail trong Sheet (bị xoá khỏi danh sách thì quay về dùng thử) ---------- */
  let ktLuc = 0;
  async function xacNhanTV(nhanh) {
    if (laTV()) {
      /* bản 226: kiểm phiên mỗi 90 giây khi app đang mở + ngay khi quay lại app (máy cùng loại đăng nhập → máy này tự thoát) */
      if (Date.now() - ktLuc < (nhanh ? 20e3 : 80e3)) return; ktLuc = Date.now();
      try { const g0 = TV.email, j = await post({ a: 'tv_kt', email: TV.email, tk: TV.tk, may: M.id, loai: loaiMay(), tb: thietBi() });
        if (j && j.ok) { if (j.tv) { TV.at = Date.now(); TV.het = j.het || ''; TV.con = j.con; sv(KTV, TV); chip(); }
          else { TV = {}; try { localStorage.removeItem(KTV); } catch (e) {} chip();
            const ly = j.bi || 'Phiên đăng nhập đã hết (gói hết hạn hoặc Gmail không còn trong danh sách) – thầy/cô đăng nhập lại nhé.';
            if (j.bi) { document.querySelectorAll('#dtov').forEach(x => x.remove()); dangNhap(g0, '⚠ ' + ly); } else toast2(ly); } }
      } catch (e) { /* mất mạng: giữ nguyên */ }
    } else if (laDK()) {
      try { const j = await post({ a: 'gv_tt', email: DK.email, sdt: DK.sdt });
        if (j && j.ok) { if (j.dk) { DK.con = j.con; DK.tran = j.tran; sv(KDK, DK); } else { DK = {}; try { localStorage.removeItem(KDK); } catch (e) {} } chip(); }
      } catch (e) {}
    }
  }
  function toast2(m) { addCss(); const d = document.createElement('div'); d.className = 'dt-tb'; d.innerHTML = `<span>${esc(m)}</span>`; document.body.appendChild(d); setTimeout(() => d.remove(), 8000); }

  /* ---------- Bản 146: NHẬT KÝ SỬ DỤNG gửi về Sheet "Dùng thử App Giáo viên" (tab NhatKyApp) ----------
     Ghi: mở app (1 lần/phiên), mỗi lần TẠO, mỗi file TẢI (tên file), mỗi lần mở tài liệu trong Kho đề có sẵn.
     Sự kiện xếp hàng trong máy, gửi gộp; mất mạng thì giữ lại gửi lần sau. Không ảnh hưởng tốc độ app. */
  const KQ = 'gvapp_logq';
  let Q = (() => { try { const a = JSON.parse(localStorage.getItem(KQ)); return Array.isArray(a) ? a.slice(-200) : []; } catch (e) { return []; } })();
  const luuQ = () => { try { localStorage.setItem(KQ, JSON.stringify(Q.slice(-200))); } catch (e) {} };
  function thietBi() {
    const u = navigator.userAgent || '';
    const os = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad'
      : /Android/.test(u) ? (/Mobile/.test(u) ? 'Điện thoại Android' : 'Máy tính bảng Android') : /Windows/.test(u) ? 'Máy tính Windows'
      : /Mac OS X/.test(u) ? 'Máy Mac' : /CrOS/.test(u) ? 'Chromebook' : /Linux/.test(u) ? 'Máy Linux' : 'Thiết bị khác';
    const br = /Zalo/i.test(u) ? 'Zalo' : /FBAN|FBAV|FB_IAB/.test(u) ? 'Facebook' : /Edg\//.test(u) ? 'Edge' : /OPR\/|Opera/.test(u) ? 'Opera'
      : /CocCoc|coc_coc/i.test(u) ? 'Cốc Cốc' : /SamsungBrowser/.test(u) ? 'Samsung Internet' : /CriOS|Chrome\//.test(u) ? 'Chrome'
      : /FxiOS|Firefox\//.test(u) ? 'Firefox' : /Safari\//.test(u) ? 'Safari' : 'trình duyệt khác';
    return os + ' · ' + br;
  }
  function gvInfo() {                                            // thông tin thầy cô tự điền ở mục "Thông tin GV" (bỏ qua mẫu Nguyễn Văn A)
    try {
      const g = JSON.parse(localStorage.getItem('gvapp_gv')) || {};
      const ten = String(g.ten || '').trim(), sdt = String(g.sdt || '').trim(), dv = String(g.dv || '').trim();
      return { ten: ten === 'Nguyễn Văn A' ? '' : ten.slice(0, 80), sdt: sdt === '0900.000.000' ? '' : sdt.slice(0, 20), dv: dv.slice(0, 120) };
    } catch (e) { return { ten: '', sdt: '', dv: '' }; }
  }
  let gT = 0, dangGui = false;
  function ghi(loai, ct) {
    Q.push({ t: Date.now(), l: loai, c: String(ct || '').slice(0, 200), m: location.hash.slice(1) || 'xuat' });
    luuQ(); clearTimeout(gT); gT = setTimeout(gui, 1500);
  }
  function goi(beacon) {
    const ev = Q.slice(0, 40);
    return { ev, body: JSON.stringify(Object.assign({ a: 'log', may: M.id, gmail: laTV() ? TV.email : '', tb: thietBi(), ev }, gvInfo())), beacon };
  }
  async function gui() {
    if (dangGui || !Q.length || !navigator.onLine) return;
    dangGui = true;
    const { ev, body } = goi();
    Q = Q.slice(ev.length); luuQ();
    try { await fetch(API, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body }); }
    catch (e) { Q = ev.concat(Q); luuQ(); }                    // mất mạng: trả lại hàng đợi
    dangGui = false;
    if (Q.length) setTimeout(gui, 800);
  }
  function guiKhiRoi() {                                         // đóng tab / chuyển app: gửi nốt bằng sendBeacon
    if (!Q.length || !navigator.sendBeacon) return;
    const { ev, body } = goi(true);
    try { if (navigator.sendBeacon(API, new Blob([body], { type: 'text/plain;charset=utf-8' }))) { Q = Q.slice(ev.length); luuQ(); } } catch (e) {}
  }
  addEventListener('pagehide', guiKhiRoi);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') guiKhiRoi(); });
  addEventListener('online', gui);
  // mở tài liệu trong "Kho đề có sẵn" (Mở bài trên web / Word · Đề / Làm đề online)
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('#res a[href]'); if (!a) return;
    const t = a.closest('article'); const ten = t && t.querySelector('h3') ? t.querySelector('h3').textContent.trim() : '';
    ghi('Kho', a.textContent.trim() + ': ' + ten);
  }, true);

  function init() {
    try { if (!sessionStorage.getItem('gvapp_mo')) { sessionStorage.setItem('gvapp_mo', '1'); ghi('Mở app', document.referrer ? 'từ ' + document.referrer.replace(/^https?:\/\//, '').slice(0, 80) : ''); } else gui(); } catch (e) { ghi('Mở app', ''); }
    chip(); xacNhanTV();
    setInterval(() => { if (document.visibilityState === 'visible') xacNhanTV(); }, 90e3);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') xacNhanTV(true); });
    addEventListener('focus', () => xacNhanTV(true));
    if (/[?&]dn=1/.test(location.search) && !laTV()) { history.replaceState(null, '', location.pathname + location.hash); setTimeout(() => dangNhap(), 300); return; }
    if (laTV() || laDK()) return;
    if (!M.chao) { M.chao = 1; luu(); banner(con(), '🎁 Thầy cô được dùng thử miễn phí trên máy này.'); }
  }

  /* ---------- dùng trong app.js ---------- */
  window.DUNGTHU = {
    on: true,
    allow() { if (laTV() || tong() > 0) return true; het(); return false; },      // gọi TRƯỚC khi tải
    used(viec) {                                                                      // gọi SAU khi tạo/tải xong
      viec = String(viec || 'Tạo/tải');
      if (/^Tải /.test(viec)) ghi('Tải', viec.slice(4)); else ghi('Tạo', viec);       // nhật ký cho mọi người
      if (laTV() || !DEM(viec)) return;                                              // bản 157: chỉ TẢI (và tạo đề online) mới trừ lượt
      if (con() > 0) { M.dung++; luu(); }
      else if (laDK()) { DK.con = Math.max(0, conDK() - 1); sv(KDK, DK);
        post({ a: 'gv_dung', email: DK.email, sdt: DK.sdt, viec }).then(j => { if (j && j.ok && j.dk) { DK.con = j.con; sv(KDK, DK); chip(); } }).catch(() => {}); }
      chip();
      if (tong() <= 0) het(); else banner(tong());
    },
    laTV, tv: () => (laTV() ? { email: TV.email, tk: TV.tk, may: M.id } : null)   // bản 236: kèm mã máy (máy chủ kiểm phiên theo 3 máy)
  };
  // chặn trước các nút tải khi đã hết lượt (trước khi app bắt đầu dựng file)
  const NUT = '#xde,#xmt,#dlword,#dlpdf,#dlzipw,#dlzipp,#ltword,#ltpdf,#ltzipw,#ltzipp,#gaword,#gapdf,#gazip,#dtjson,#dtcsv,#cdword,#cdpdf,#cdzipw,#cdzipp';   // bản 157: chỉ chặn nút TẢI
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest(NUT); if (!b) return;
    if (!window.DUNGTHU.allow()) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  window.addEventListener('storage', e => { if (e.key === K) { Object.assign(M, ld(K)); chip(); } if (e.key === KTV) { TV = ld(KTV); chip(); } if (e.key === KDK) { DK = ld(KDK); chip(); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
