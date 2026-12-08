/* =====================================================================
   APP GIÁO VIÊN – MỤC "TRỢ GIẢNG" (bản 192, 04/12/2026)
   • Nằm trên cùng thanh mục (trên "Kho đề & tài liệu").
   • Bấm vào → nhập mật khẩu trợ giảng → chọn LỚP 12, 11, 10… → danh sách đề VIP (mới nhất trên cùng; các phần của cùng
     1 bài đánh giá toàn diện gộp thành 1 thẻ) → bấm thẻ → BẢNG SHEET ĐỀ + ĐÁP ÁN BTVN của bài đó.
     Em nào có đề mà chưa có đáp án thì máy tự ghép nốt (giữ trang mở), rồi cập nhật bảng.
   • Bản 256 (08/12/2026): bấm thẻ đề → hiện NGAY nút "MỞ SHEET: ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP" + 📥 Tải về (Excel);
     Sheet có điểm từng em, báo cáo cả lớp, cột link BÁO CÁO CHI TIẾT từng em. Bỏ PHẦN 2 (danh sách báo cáo trong App, bản 254).
   • Đang ở chế độ trợ giảng: KHÔNG bấm được mục nào khác của App Giáo viên.
   • Thành viên VIP (đăng nhập Gmail, không phải thầy) KHÔNG bấm được mục Trợ giảng.
   • Tài khoản thầy (nvpmaster0808@gmail.com) dùng được tất cả.
   Máy chủ: dự án Apps Script đề VIP (DeVIP + BTVN + TroGiang) – mật khẩu trợ giảng kiểm tra trên máy chủ.
   ===================================================================== */
(function () {
  'use strict';
  const API = 'https://script.google.com/macros/s/AKfycbzdZxYVjfmJ23RgHkxqKGISIrNpRSdiq7gpGeULKcvzTYle3wnHI21fTro0_KAQGJnO/exec';
  const nav = document.getElementById('nav'), main = document.getElementById('view'), A = window.__app || {};
  const show = A.show, VIEWS = A.VIEWS, laAdmin = A.laAdmin, toast = A.toast;
  if (!nav || !main || typeof show !== 'function' || !Array.isArray(VIEWS)) return;
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const thongBao = m => (typeof toast === 'function' ? toast(m) : alert(m));
  const tv = () => { try { return JSON.parse(localStorage.getItem('gvapp_tv') || '{}') || {}; } catch (e) { return {}; } };
  const laThay = () => typeof laAdmin === 'function' && laAdmin();
  const laTVVip = () => { const t = tv(); return !!(t.tv && t.tk) && !laThay(); };
  const KEY = 'gvapp_tg_key';
  const layKey = () => { try { return sessionStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const datKey = k => { try { k ? sessionStorage.setItem(KEY, k) : sessionStorage.removeItem(KEY); } catch (e) { } };
  const cheDoTG = () => !!layKey() && !laThay();          // trợ giảng đang dùng → khoá các mục khác
  const post = b => fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(r => r.json());
  async function goi(b, lan) { for (let k = 0; k < (lan || 3); k++) { try { const j = await post(b); if (j && j.busy) { await new Promise(r => setTimeout(r, 2500)); continue; } return j; } catch (e) { await new Promise(r => setTimeout(r, 1500 * (k + 1))); } } return null; }

  /* ---------- giao diện ---------- */
  const css = document.createElement('style');
  css.textContent = `
#navtg{position:relative}#navtg[aria-disabled=true]{opacity:.45;filter:grayscale(.7)}
#nav.tgkhoa button:not(#navtg),#nav.tgkhoa a{opacity:.35;filter:grayscale(.8)}
#tg .tgpass{display:flex;gap:10px;flex-wrap:wrap;align-items:center}#tg .tgpass input{flex:1;min-width:200px;font-size:18px;padding:12px 14px;border:1.5px solid #d9c27a;border-radius:12px}
#tg .tgbtn{border:0;border-radius:999px;padding:12px 20px;font:700 16px inherit;cursor:pointer;background:linear-gradient(180deg,#f3d77d,#c9a227);color:#0b1f3a;box-shadow:0 4px 14px rgba(201,162,39,.35)}
#tg .tgbtn.navy{background:#0b1f3a;color:#f1d27a}#tg .tgbtn.line{background:#fff;border:1.5px solid #c9a227;box-shadow:none}
#tg .tglop{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}
#tg .tglop button{border:2px solid #d4af37;border-radius:16px;background:linear-gradient(135deg,#fffaf0,#fff1cc);padding:16px 10px;font:800 20px inherit;color:#0b1f3a;cursor:pointer}
#tg .tglop button small{display:block;font:500 13px inherit;color:#6b5a1e;margin-top:4px}#tg .tglop button[aria-pressed=true]{background:#0b1f3a;color:#f1d27a;border-color:#0b1f3a}#tg .tglop button[aria-pressed=true] small{color:#f1d27a}
#tg .tglop button:disabled{opacity:.4;cursor:default}
#tg .tgde{display:grid;gap:12px}#tg .tgde button{text-align:left;border:2px solid #e6d7a8;border-radius:16px;background:#fff;padding:14px 16px;cursor:pointer;font:inherit}
#tg .tgde button b{display:block;font-size:17px;color:#0b1f3a}#tg .tgde button small{color:#5d6678}#tg .tgde button.moi{border-color:#d4af37;box-shadow:0 0 0 3px rgba(212,175,55,.25)}
#tg .tgde .bdg{display:inline-block;background:#c62828;color:#fff;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700;margin-left:6px;vertical-align:middle}
#tg .tgde button.dangmo{border-color:#0b1f3a;box-shadow:0 0 0 3px rgba(11,31,58,.18)}#tg .tgde #tgkq .tgkq{margin:-4px 0 6px}
#tg .tgkq{border:2px solid #d4af37;border-radius:18px;background:linear-gradient(135deg,#fffaf0,#fff3d6);padding:16px}
#tg .tgkq .so{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0}#tg .tgkq .so div{flex:1;min-width:130px;background:#fff;border:1px solid #e6dcc2;border-radius:12px;padding:8px 12px;text-align:center}
#tg .tgkq .so b{display:block;font-size:28px;color:#0b1f3a}#tg .tgkq a.tgbtn{display:inline-block;text-decoration:none;font-size:18px;padding:14px 22px}
#tg .tgwarn{background:#fdecea;border:1px solid #f5c6cb;border-radius:12px;padding:10px 12px;margin-top:10px;color:#7a1b12}
#tg .tgst{margin-top:10px;font-size:15px}#tg .tgtop{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between}`;
  document.head.appendChild(css);
  nav.insertAdjacentHTML('afterbegin', `<button data-v="tg" id="navtg" title="Dành cho trợ giảng: lấy bảng đề + đáp án BTVN của đề VIP"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.9-3.6 3.4-5.5 6.5-5.5s5.6 1.9 6.5 5.5"/><path d="M16 4.5l1.6 1.6L21 2.7M15.5 11h6M15.5 15h4"/></svg><span>Trợ giảng</span></button>`);
  main.insertAdjacentHTML('afterbegin', `<section id="tg" hidden><h1>Trợ giảng</h1><p class="sub">Bấm đề VIP → mở <b>1 Sheet: đề + đáp án BTVN + báo cáo cả lớp</b> (có link báo cáo từng em) → tải về là xong.</p><div id="tgbd"></div></section>`);
  VIEWS.push('tg');
  const bd = () => document.getElementById('tgbd');
  const BOK = 'gvapp_tg_bo';      // nhớ cách gom phần → bài (12 giờ) để lần sau mở ngay
  const S = { lop: '', ds: null, bo: (() => { try { const o = JSON.parse(localStorage.getItem(BOK) || 'null'); return o && Date.now() - o.t < 12 * 3600e3 ? o.bo : {}; } catch (e) { return {}; } })(), busy: false, phieu: {}, vip: null, vipP: null, bc: {} };
  const nhoBo = () => { try { localStorage.setItem(BOK, JSON.stringify({ t: Date.now(), bo: S.bo })); } catch (e) { } };

  function capNhatNav() {
    const b = document.getElementById('navtg'); b.setAttribute('aria-disabled', laTVVip() ? 'true' : 'false');
    nav.classList.toggle('tgkhoa', cheDoTG());
  }
  /* chặn: thành viên VIP bấm Trợ giảng · trợ giảng bấm mục khác */
  nav.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return;
    if (b.dataset.v === 'tg' && laTVVip()) { e.stopImmediatePropagation(); e.preventDefault(); thongBao('🔒 Mục Trợ giảng chỉ dành cho trợ giảng của thầy Phùng.'); return; }
    if (b.dataset.v !== 'tg' && cheDoTG()) { e.stopImmediatePropagation(); e.preventDefault(); thongBao('🔒 Đang ở chế độ Trợ giảng – chỉ dùng được mục Trợ giảng.'); show('tg'); }
  }, true);
  document.addEventListener('click', e => {      // các nút khác ngoài thanh mục (thẻ giáo viên…)
    if (!cheDoTG()) return; const t = e.target.closest('#gvchip,[data-v]'); if (!t || t.id === 'navtg' || t.closest('#tg')) return;
    e.stopImmediatePropagation(); e.preventDefault(); thongBao('🔒 Đang ở chế độ Trợ giảng – chỉ dùng được mục Trợ giảng.');
  }, true);
  window.addEventListener('hashchange', () => { if (cheDoTG() && location.hash !== '#tg') show('tg'); if (location.hash === '#tg' && laTVVip()) show('xuat'); });
  const _show = show;
  /* vẽ mục khi mở */
  const obs = new MutationObserver(() => { const s = document.getElementById('tg'); if (s && !s.hidden && !s.dataset.ve) { s.dataset.ve = 1; ve(); } if (s && s.hidden) delete s.dataset.ve; });
  obs.observe(document.getElementById('tg'), { attributes: true, attributeFilter: ['hidden'] });

  function ve() {
    capNhatNav();
    if (laTVVip()) { bd().innerHTML = `<div class="card"><p>🔒 Mục này chỉ dành cho trợ giảng của thầy Phùng.</p></div>`; return; }
    if (!layKey()) { veMatKhau(); return; }
    veLop();
  }
  function veMatKhau(loi) {
    bd().innerHTML = `<div class="card"><h2><span class="step">1</span>Mật khẩu trợ giảng</h2>
      <div class="tgpass"><input type="password" id="tgpw" placeholder="Nhập mật khẩu trợ giảng" autocomplete="current-password"><button class="tgbtn" id="tgvao">🔑 Vào</button></div>
      <p class="hint" id="tgmsg" style="margin:8px 0 0;color:${loi ? '#c62828' : ''}">${E(loi || 'Mật khẩu do thầy Phùng cấp cho trợ giảng.')}</p></div>`;
    const ip = document.getElementById('tgpw'); ip.focus();
    const vao = async () => {
      const k = ip.value.trim(); if (!k) { ip.focus(); return; }
      const nhom = JSON.parse(localStorage.getItem('gvapp_tg_sai') || '{"n":0,"t":0}');
      if (nhom.n >= 3 && Date.now() - nhom.t < 5 * 60000) { veMatKhau('Nhập sai nhiều lần – đợi 5 phút rồi thử lại.'); return; }
      document.getElementById('tgvao').disabled = true; document.getElementById('tgmsg').textContent = 'Đang kiểm tra…';
      const ds = await layDs(); const m = ds && ds[0] && ds[0].ma;
      const j = m ? await goi({ a: 'gv_vip_bt_list', key: k, made: m }, 2) : null;
      if (j && j.ok) { localStorage.removeItem('gvapp_tg_sai'); datKey(k); capNhatNav(); thongBao('✔ Đã vào chế độ Trợ giảng'); veLop(); return; }
      const sai = !j || /mật khẩu|quá nhiều/i.test(j.error || '');
      if (sai && j) localStorage.setItem('gvapp_tg_sai', JSON.stringify({ n: (nhom.n >= 3 ? 0 : nhom.n) + 1, t: Date.now() }));
      veMatKhau(j ? (j.error || 'Mật khẩu chưa đúng') : 'Mạng chập chờn – bấm lại nhé.');
    };
    document.getElementById('tgvao').onclick = vao; ip.onkeydown = e => { if (e.key === 'Enter') vao(); };
  }
  async function layDs() {
    if (S.ds) return S.ds;
    try { const r = await fetch(API + '?vip=ds'); const j = await r.json(); if (j && j.ok) { S.ds = (j.de || []).filter(d => /^VIP\d/i.test(d.ma)); return S.ds; } } catch (e) { }
    return null;
  }
  const soVip = m => parseInt(String(m).replace(/\D/g, ''), 10) || 0;
  async function veLop() {
    bd().innerHTML = `<div class="card"><div class="tgtop"><h2 style="margin:0"><span class="step">1</span>Chọn lớp</h2><button class="tgbtn line" id="tgthoat">🚪 Thoát trợ giảng</button></div><div class="tglop" id="tglop" style="margin-top:12px"><p class="hint">Đang tải danh sách đề VIP…</p></div></div><div id="tgde"></div><div id="tgkq"></div>`;
    document.getElementById('tgthoat').onclick = () => { datKey(''); S.lop = ''; capNhatNav(); thongBao('Đã thoát chế độ Trợ giảng'); ve(); };
    const ds = await layDs(); const w = document.getElementById('tglop'); if (!w) return;
    if (!ds) { w.innerHTML = `<p class="hint">📡 Chưa tải được danh sách đề – kiểm tra mạng rồi bấm lại mục Trợ giảng.</p>`; return; }
    const dem = {}; ds.forEach(d => { const l = String(d.lop || ''); dem[l] = (dem[l] || 0) + 1; });
    w.innerHTML = [12, 11, 10, 9, 8, 7, 6].map(l => `<button data-tglop="${l}" ${dem[l] ? '' : 'disabled'} aria-pressed="${S.lop === String(l)}">LỚP ${l}<small>${dem[l] ? dem[l] + ' đề VIP' : 'chưa có đề VIP'}</small></button>`).join('');
    if (S.lop) chonLop(S.lop);
  }
  /* gộp các phần của cùng 1 bài đánh giá toàn diện: hỏi máy chủ bộ của từng đề (vip_bt_tt) */
  async function boCua(made) {
    if (S.bo[made]) return S.bo[made];
    const j = await goi({ a: 'vip_bt_tt', ma: '00-0000', made }, 2);
    const o = j && j.ok ? { bo: j.bo || made, ds: j.ds || [made], ten: j.tenBo || '', co: !!j.co } : { bo: made, ds: [made], ten: '', co: false };
    if (j && j.ok) { o.ds.forEach(m => { S.bo[m] = o; }); nhoBo(); } return o;
  }
  async function chonLop(l) {
    S.lop = String(l); document.querySelectorAll('[data-tglop]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tglop === S.lop));
    const box = document.getElementById('tgde'); { const kq = document.getElementById('tgkq'); if (kq) { kq.innerHTML = ''; bd().appendChild(kq); } }   // bản 238: đưa khung kết quả về chỗ cũ trước khi vẽ lại danh sách
    box.innerHTML = `<div class="card"><h2><span class="step">2</span>Đề VIP lớp ${E(l)}</h2><p class="hint">Đang gom các phần của từng bài…</p></div>`;
    const de = (S.ds || []).filter(d => String(d.lop) === S.lop).sort((a, b) => soVip(b.ma) - soVip(a.ma));
    const hang = de.slice(); const bo = {}; let xong = 0;
    const tien = () => { const p = box.querySelector('.hint'); if (p) p.textContent = `Đang gom các phần của từng bài… ${xong}/${de.length}`; };
    await Promise.all(Array.from({ length: 4 }, async () => { while (hang.length) { const d = hang.shift(); const o = await boCua(d.ma); bo[o.bo] = o; xong++; tien(); } }));
    if (S.lop !== String(l)) return;
    const L = Object.values(bo).sort((a, b) => Math.max(...b.ds.map(soVip)) - Math.max(...a.ds.map(soVip)));
    const ten = o => o.ten || ((de.find(d => d.ma === o.bo) || {}).ten || o.bo);
    box.innerHTML = `<div class="card"><h2><span class="step">2</span>Đề VIP lớp ${E(l)} <span class="hint" style="font-weight:400">– mới nhất ở trên cùng</span></h2><div class="tgde">${L.map((o, i) =>
      `<button data-tgbo="${E(o.bo)}" class="${i ? '' : 'moi'}"><b>${E(ten(o))}${i ? '' : '<span class="bdg">MỚI NHẤT</span>'}</b><small>${o.ds.length > 1 ? `Bài đánh giá toàn diện ${o.ds.length} phần: ${E(o.ds.join(', '))}` : `Đề ${E(o.ds[0])}`}${o.co ? '' : ' · ⚠ chưa có nguồn BTVN'}</small></button>`).join('') || '<p class="hint">Chưa có đề VIP.</p>'}</div></div>`;
  }
  /* =====================================================================
     BẢN 256 (08/12/2026) – thầy chốt: bấm đề VIP → hiện NGAY 1 nút "MỞ SHEET: ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP"
     (1 file duy nhất: điểm từng em + báo cáo cả lớp + cột LINK BÁO CÁO từng em + link đề / đáp án BTVN) + nút 📥 Tải về Excel.
     Bỏ PHẦN 2 (danh sách báo cáo trong App, bản 254) – báo cáo từng em mở từ cột link trong Sheet.
     Link Sheet nhớ trên máy → lần sau nút sáng ngay; máy chủ vẫn cập nhật lại Sheet ngầm mỗi lần bấm.
     ===================================================================== */
  const SHK = 'gvapp_tg_sheet';
  const nhoSheet = (goc, url) => { try { const o = JSON.parse(localStorage.getItem(SHK) || '{}') || {}; o[goc] = url; localStorage.setItem(SHK, JSON.stringify(o)); } catch (e) { } };
  const sheetCu = goc => { try { return (JSON.parse(localStorage.getItem(SHK) || '{}') || {})[goc] || ''; } catch (e) { return ''; } };
  const idSheet = u => (String(u || '').match(/\/d\/([-\w]{20,})/) || [])[1] || '';
  const css3 = document.createElement('style');
  css3.textContent = `#tg .tgsh{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0 4px}
#tg .tgsh a.tgbtn{font-size:17px;padding:15px 22px;line-height:1.25}#tg .tgsh a.tgbtn.tai{background:#0b1f3a;color:#f1d27a;font-size:15px;padding:12px 18px}
#tg .tgsh a.tgbtn[aria-disabled=true]{opacity:.5;pointer-events:none;filter:grayscale(.4)}
#tg .tgmini{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 0;font-size:14px}#tg .tgmini span{background:#fff;border:1px solid #e6dcc2;border-radius:999px;padding:4px 12px}
@media(max-width:600px){#tg .tgsh a.tgbtn{width:100%;text-align:center}}`;
  document.head.appendChild(css3);
  async function moBang(goc, nut) {
    const o = S.bo[goc] || { bo: goc, ds: [goc], ten: goc }, k = layKey() || '';
    let box = document.getElementById('tgkq'); if (!box) { box = document.createElement('div'); box.id = 'tgkq'; }
    if (nut) { nut.after(box); document.querySelectorAll('[data-tgbo]').forEach(x => x.classList.toggle('dangmo', x === nut)); }
    if (!k) { veMatKhau(); return; }
    let url = sheetCu(goc), so = null, msg = '';
    const ve2 = () => {
      const id = idSheet(url), tai = id ? `https://docs.google.com/spreadsheets/d/${id}/export?format=xlsx` : '';
      box.innerHTML = `<div class="card tgkq"><p style="margin:0 0 4px"><b>${E(o.ten || goc)}</b>${o.ds.length > 1 ? ` <span class="hint">(${E(o.ds.join(', '))})</span>` : ''}</p>
        <div class="tgsh"><a class="tgbtn" href="${E(url || '#')}" target="_blank" rel="noopener" aria-disabled="${!url}">${url ? '📄' : '⏳'} MỞ SHEET: ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP</a>
        <a class="tgbtn tai" href="${E(tai || '#')}" target="_blank" rel="noopener" aria-disabled="${!tai}">📥 Tải về (Excel)</a></div>
        ${so ? `<div class="tgmini"><span>👥 <b>${so.so}</b> em đã làm</span><span>📗 Có đề BTVN: <b>${so.coPhieu}</b></span><span>📕 Có đáp án BTVN: <b>${so.coDa}</b></span></div>` : ''}
        ${msg}
        <p class="hint" style="margin:10px 0 0">Trong Sheet: dòng đầu là <b>báo cáo cả lớp</b> (điểm TB, cao nhất, thấp nhất, số em dưới 5…); mỗi em có <b>điểm</b>, cột <b>📊 BÁO CÁO CHI TIẾT</b> (bấm → báo cáo giống bản gửi phụ huynh → Tải PDF / Chia sẻ Zalo), <b>link đề</b> và <b>link đáp án BTVN</b>. Em ghi “(chưa có phiếu)” là chưa làm đủ các phần → nhắc em làm bù.</p></div>`;
    };
    msg = `<div class="tgst">⏳ ${url ? 'Đang cập nhật Sheet mới nhất…' : 'Đang chuẩn bị Sheet… (vài giây)'}</div>`; ve2();
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (S.busy) { msg = `<div class="tgst">⏳ Máy đang ghép đáp án cho bài khác – Sheet bài này vẫn mở được bằng nút trên.</div>`; if (!url) { const lj = await goi({ a: 'gv_vip_bt_list', key: k, made: goc }, 2); if (lj && lj.ok && lj.sheet) { url = lj.sheet; nhoSheet(goc, url); } } ve2(); return; }
    S.busy = true; let khoa = null;
    try { if (navigator.wakeLock) khoa = await navigator.wakeLock.request('screen'); } catch (e) { }
    try {
      let j = await goi({ a: 'gv_vip_bt_sheet', key: k, made: goc });
      if (!j || !j.ok) {
        if (j && /mật khẩu/i.test(j.error || '')) { datKey(''); capNhatNav(); }
        msg = `<div class="tgwarn">⚠ ${E((j && j.error) || 'Chưa cập nhật được Sheet – bấm lại đề nhé.')}</div>`; ve2(); return;
      }
      url = j.url; nhoSheet(goc, url); so = j;
      const cu = j.bc ? '' : (laThay() ? `<div class="tgwarn">Máy chủ chưa chạy bản 256 nên Sheet chưa có cột điểm + link báo cáo – thầy dán lại tệp <b>BTVN</b> trong Apps Script và triển khai phiên bản mới.</div>` : '');
      msg = `<div class="tgst">🔎 Đang kiểm tra em nào còn thiếu đáp án BTVN…</div>${cu}`; ve2();
      // ghép nốt ĐÁP ÁN cho em đã có phiếu đề mà chưa có đáp án (như bản 238)
      const lj = await goi({ a: 'gv_vip_bt_list', key: k, made: goc });
      if (lj && lj.ok) S.phieu[goc] = lj.phieu || [];
      const P = {}; ((lj && lj.phieu) || []).forEach(x => { if (x.link) P[x.ma] = P[x.ma] || x; if (x.linkDa) P[x.ma] = x; });
      const can = Object.values(P).filter(x => !x.linkDa).map(x => x.ma);
      if (can.length) {
        await new Promise((ok, no) => { if (window.BTVNWEB) return ok(); const s = document.createElement('script'); s.src = '/assets/btvn/btvn-web.js?v=259'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }).catch(() => { });
        if (window.BTVNWEB) {
          let ok = 0; const t0 = Date.now();
          for (let i = 0; i < can.length; i++) {
            const tb = i ? (Date.now() - t0) / i : 0, con = tb ? Math.ceil(tb * (can.length - i) / 60000) : 0;
            msg = `<div class="tgst">🧩 Đang ghép đáp án BTVN <b>${i + 1}/${can.length}</b> · ${E((P[can[i]] || {}).ten || can[i])}${con ? ` · còn khoảng <b>${con} phút</b>` : ''}</div><div class="tgwarn">⚠ Giữ <b>trang này ở trên cùng</b> đến khi xong (Sheet vẫn mở xem được).</div>${cu}`; ve2();
            try { const r = await BTVNWEB.chuanBi({ post: b => goi(b), key: k, ma: can[i], made: goc }); if (r && r.linkDa) ok++; } catch (e) { }
          }
          const j2 = await goi({ a: 'gv_vip_bt_sheet', key: k, made: goc }); if (j2 && j2.ok) { so = j2; url = j2.url; }
          msg = `<div class="tgst">✔ <b>XONG</b> – Sheet đã cập nhật, ghép thêm đáp án cho ${ok}/${can.length} em${ok < can.length ? ' (em chưa ghép được: báo thầy)' : ''}.</div>${cu}`; ve2();
          return;
        }
      }
      msg = `<div class="tgst">✔ <b>Sheet đã đầy đủ, mới nhất.</b></div>${cu}`; ve2();
    } finally { S.busy = false; try { if (khoa) khoa.release(); } catch (e) { } }
  }
  bd().addEventListener('click', e => {
    const l = e.target.closest('[data-tglop]'); if (l && !l.disabled) { chonLop(l.dataset.tglop); return; }
    const a = e.target.closest('#tgkq a[aria-disabled=true]'); if (a) { e.preventDefault(); thongBao('⏳ Sheet đang chuẩn bị – đợi vài giây nhé.'); return; }
    const b = e.target.closest('[data-tgbo]'); if (b) { moBang(b.dataset.tgbo, b); }
  });
  capNhatNav();
  if (cheDoTG() || location.hash === '#tg') setTimeout(() => _show('tg'), 0);
})();
