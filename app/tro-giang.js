/* =====================================================================
   APP GIÁO VIÊN – MỤC "TRỢ GIẢNG" (bản 192, 04/12/2026)
   • Nằm trên cùng thanh mục (trên "Kho đề & tài liệu").
   • Bấm vào → nhập mật khẩu trợ giảng → chọn LỚP 12, 11, 10… → danh sách đề VIP (mới nhất trên cùng; các phần của cùng
     1 bài đánh giá toàn diện gộp thành 1 thẻ) → bấm thẻ → BẢNG SHEET ĐỀ + ĐÁP ÁN BTVN của bài đó.
     Em nào có đề mà chưa có đáp án thì máy tự ghép nốt (giữ trang mở), rồi cập nhật bảng.
   • Bản 254 (07/12/2026): bấm thẻ đề → 2 PHẦN: (1) Bảng Sheet đề + đáp án BTVN · (2) Danh sách báo cáo chi tiết bài kiểm tra VIP
     (từng em: điểm từng phần, ĐTB, nút 📊 mở báo cáo giống bản gửi phụ huynh ngay trong app, có Tải PDF / Chia sẻ Zalo).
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
  main.insertAdjacentHTML('afterbegin', `<section id="tg" hidden><h1>Trợ giảng</h1><p class="sub">Lấy bảng <b>đề + đáp án BTVN</b> của từng em sau mỗi bài kiểm tra VIP.</p><div id="tgbd"></div></section>`);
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
  /* bảng Sheet đề + đáp án BTVN của 1 bài */
  async function moBang(goc, nut) {
    if (S.busy) { thongBao('⏳ Đang chuẩn bị bảng của bài khác – đợi xong nhé.'); return; }
    const o = S.bo[goc] || { bo: goc, ds: [goc], ten: goc }, k = layKey() || '';
    let box = document.getElementById('tgkq'); if (!box) { box = document.createElement('div'); box.id = 'tgkq'; }
    // bản 238: bảng thống kê + Sheet BTVN hiện NGAY DƯỚI đề vừa bấm (không còn nằm tít dưới cùng)
    if (nut) { nut.after(box); document.querySelectorAll('[data-tgbo]').forEach(x => x.classList.toggle('dangmo', x === nut)); }
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (!k) { veMatKhau(); return; }
    // bản 254: 2 phần – PHẦN 1 bảng Sheet đề + đáp án BTVN · PHẦN 2 danh sách báo cáo chi tiết bài kiểm tra VIP
    box.innerHTML = `<div id="tgkq1"></div><div id="tgkq2"></div>`;
    const b1 = box.querySelector('#tgkq1');
    veBaoCao(o, box.querySelector('#tgkq2'));
    const tieuDe = `<h2><span class="step">1</span>PHẦN 1 · BẢNG SHEET ĐỀ + ĐÁP ÁN BTVN</h2><p style="margin:0 0 6px"><b>${E(o.ten || goc)}</b>${o.ds.length > 1 ? ` <span class="hint">(${E(o.ds.join(', '))})</span>` : ''}</p>`;
    const st = h => { b1.innerHTML = `<div class="card tgkq">${tieuDe}${h}</div>`; };
    S.busy = true; let khoa = null;
    try { if (navigator.wakeLock) khoa = await navigator.wakeLock.request('screen'); } catch (e) { }
    try {
      st(`<div class="tgst">⏳ Đang tạo bảng… (vài giây)</div>`);
      let j = await goi({ a: 'gv_vip_bt_sheet', key: k, made: goc });
      if (!j || !j.ok) { st(`<div class="tgwarn">⚠ ${E((j && j.error) || 'Chưa tạo được bảng – bấm lại nhé.')}</div>`); if (j && /mật khẩu/i.test(j.error || '')) { datKey(''); capNhatNav(); } return; }
      const the = (j, them) => `<div class="so"><div><small>Học sinh</small><b>${j.so}</b></div><div><small>Có link ĐỀ</small><b>${j.coPhieu}</b></div><div><small>Có link ĐÁP ÁN</small><b>${j.coDa}</b></div></div>
        <a class="tgbtn" href="${E(j.url)}" target="_blank" rel="noopener">📄 MỞ BẢNG SHEET ĐỀ + ĐÁP ÁN BTVN</a>${them || ''}
        <p class="hint" style="margin-top:10px">Trong bảng: cột <b>Link ĐỀ BÀI BTVN</b> và <b>Link ĐÁP ÁN BTVN</b> – bấm link của em nào là mở được file PDF của em đó. Em ghi “(chưa có phiếu)” là chưa làm đủ các phần → nhắc em làm bù.</p>`;
      st(the(j, `<div class="tgst">🔎 Đang kiểm tra em nào còn thiếu đáp án…</div>`));
      // ghép nốt ĐÁP ÁN cho em đã có phiếu đề mà chưa có đáp án
      const lj = await goi({ a: 'gv_vip_bt_list', key: k, made: goc });
      if (lj && lj.ok) S.phieu[goc] = lj.phieu || [];
      const P = {}; ((lj && lj.phieu) || []).forEach(x => { if (x.link) P[x.ma] = P[x.ma] || x; if (x.linkDa) P[x.ma] = x; });
      const can = Object.values(P).filter(x => !x.linkDa).map(x => x.ma);
      if (can.length) {
        await new Promise((ok, no) => { if (window.BTVNWEB) return ok(); const s = document.createElement('script'); s.src = '/assets/btvn/btvn-web.js?v=220'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }).catch(() => { });
        if (window.BTVNWEB) {
          let ok = 0; const t0 = Date.now();
          for (let i = 0; i < can.length; i++) {
            const tb = i ? (Date.now() - t0) / i : 0, con = tb ? Math.ceil(tb * (can.length - i) / 60000) : 0;
            st(the(j, `<div class="tgst">🧩 Đang ghép đáp án <b>${i + 1}/${can.length}</b> · ${E((P[can[i]] || {}).ten || can[i])}${con ? ` · còn khoảng <b>${con} phút</b>` : ''}</div><div class="tgwarn">⚠ Giữ <b>trang này ở trên cùng</b>, không chuyển sang ứng dụng khác đến khi xong.</div>`));
            try { const r = await BTVNWEB.chuanBi({ post: b => goi(b), key: k, ma: can[i], made: goc }); if (r && r.linkDa) ok++; } catch (e) { }
          }
          const j2 = await goi({ a: 'gv_vip_bt_sheet', key: k, made: goc }); if (j2 && j2.ok) j = j2;
          const lj2 = await goi({ a: 'gv_vip_bt_list', key: k, made: goc }, 1); if (lj2 && lj2.ok) S.phieu[goc] = lj2.phieu || [];
          st(the(j, `<div class="tgst">✔ <b>XONG</b> – đã ghép thêm đáp án cho ${ok}/${can.length} em${ok < can.length ? ' (em chưa ghép được: báo thầy)' : ''}.</div>`));
          return;
        }
      }
      st(the(j, `<div class="tgst">✔ <b>Bảng đã đầy đủ.</b></div>`));
    } finally { S.busy = false; try { if (khoa) khoa.release(); } catch (e) { } }
  }
  /* =====================================================================
     BẢN 254 (07/12/2026) – PHẦN 2: DANH SÁCH BÁO CÁO CHI TIẾT BÀI KIỂM TRA VIP
     Mỗi em đã làm bài: điểm từng phần, điểm TB, nút 📊 → mở NGAY TRONG APP đúng bản báo cáo gửi phụ huynh
     (trang /?tgbc=<mã đề gốc>&hs=<mã số>, dựng bởi assets/giao-vien.js bản 254) – có Tải PDF / Chia sẻ Zalo.
     Dữ liệu: lệnh gv_vip (mật khẩu trợ giảng, máy chủ đổi sang quyền thầy) – tải 1 lần, giữ 3 phút, gửi sẵn cho khung báo cáo.
     ===================================================================== */
  const nso = s => { const x = parseFloat(String(s == null ? '' : s).replace(',', '.')); return isFinite(x) ? x : null; };
  const vn = x => String(Math.round(x * 100) / 100).replace('.', ',');
  const ngay = s => { const m = String(s || '').match(/(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+)(?::(\d+))?/); return m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)).getTime() : 0; };
  const mau = x => x == null ? '' : x < 5 ? 'r' : x < 6.5 ? 'o' : x < 8 ? 'b' : 'g';
  const css2 = document.createElement('style');
  css2.textContent = `#tg .tgbc-top{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}
#tg .tgbc-top input{flex:1;min-width:180px;font-size:16px;padding:10px 12px;border:1.5px solid #d9c27a;border-radius:12px}
#tg .tgbc-top select{font-size:15px;padding:9px 10px;border:1.5px solid #d9c27a;border-radius:12px;background:#fff}
#tg .tgbc-l{display:grid;gap:8px;margin-top:8px}
#tg .tgbc-r{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;background:#fff;border:1px solid #eadfba;border-radius:14px;padding:10px 12px}
#tg .tgbc-r .n>b{display:block;color:#0b1f3a;font-size:16px}#tg .tgbc-r .n small{color:#5d6678;display:block}
#tg .tgbc-r .n .d{font-size:13.5px;margin-top:3px;color:#1b2333}
#tg .tgbc-r .tb{text-align:center;min-width:64px;border-radius:12px;padding:4px 8px;font-size:12px;color:#5d6678;background:#f6f8fc}
#tg .tgbc-r .tb b{display:block;font-size:20px;color:#0b1f3a}
#tg .tgbc-r .tb.r{background:#fdecea}#tg .tgbc-r .tb.r b{color:#c62828}#tg .tgbc-r .tb.o{background:#fff4d6}#tg .tgbc-r .tb.o b{color:#a15c00}
#tg .tgbc-r .tb.b{background:#e3f2fd}#tg .tgbc-r .tb.b b{color:#1565c0}#tg .tgbc-r .tb.g{background:#e8f5e9}#tg .tgbc-r .tb.g b{color:#2e7d32}
#tg .tgbc-r button{border:0;border-radius:999px;padding:10px 14px;font:700 14px inherit;cursor:pointer;background:#0b1f3a;color:#f1d27a;white-space:nowrap}
#tg .tgbc-r.thieu{background:#fffaf0}
@media(max-width:600px){#tg .tgbc-r{grid-template-columns:1fr auto}#tg .tgbc-r button{grid-column:1/-1}}
#tgbcKhung{position:fixed;inset:0;z-index:9999;background:#0b1f3a;display:flex;flex-direction:column}
#tgbcKhung .bar{display:flex;gap:10px;align-items:center;padding:8px 10px;color:#f1d27a;border-bottom:2px solid #d4af37;padding-top:max(8px,env(safe-area-inset-top))}
#tgbcKhung .bar b{flex:1;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#tgbcKhung .bar button{border:0;border-radius:999px;padding:9px 16px;font:700 14px inherit;cursor:pointer;background:linear-gradient(180deg,#f3d77d,#c9a227);color:#0b1f3a}
#tgbcKhung iframe{flex:1;width:100%;border:0;background:#e9edf4}`;
  document.head.appendChild(css2);
  async function layVip(moi) {
    if (!moi && S.vip && Date.now() - S.vip.t < 180e3) return S.vip.j;
    if (!S.vipP) S.vipP = goi({ a: 'gv_vip', key: layKey() }, 2).then(j => { S.vipP = null; if (j && j.ok) S.vip = { t: Date.now(), j }; return j; }, () => { S.vipP = null; return null; });
    return S.vipP;
  }
  async function veBaoCao(o, el, moi) {
    if (!el) return;
    const goc = o.bo, parts = (o.ds && o.ds.length ? o.ds : [goc]).map(x => String(x).toUpperCase()).sort((a, b) => soVip(a) - soVip(b));
    const nhieu = parts.length > 1;
    const khung = h => { el.innerHTML = `<div class="card tgkq" style="margin-top:12px"><h2><span class="step">2</span>PHẦN 2 · BÁO CÁO CHI TIẾT BÀI KIỂM TRA VIP</h2>${h}</div>`; };
    khung(`<div class="tgst">⏳ Đang tải bài làm của cả lớp… (lần đầu có thể mất 10–20 giây)</div>`);
    const j = await layVip(moi);
    if (!el.isConnected) return;
    if (!j || !j.ok) {
      khung(`<div class="tgwarn">⚠ ${E((j && j.error) || 'Chưa tải được danh sách bài làm – mạng chập chờn.')}</div><p style="margin-top:10px"><button class="tgbtn line" data-tgbclai="${E(goc)}">↻ Tải lại</button></p>`);
      if (j && /mật khẩu/i.test(j.error || '')) { datKey(''); capNhatNav(); }
      return;
    }
    const H = {};
    (j.bai || []).forEach(b => {
      const i = parts.indexOf(String(b.made || '').toUpperCase()); if (i < 0) return;
      const h = H[b.ma] = H[b.ma] || { ma: String(b.ma), ten: b.ten || b.ma, p: [] };
      if (!h.p[i] || ngay(b.t) >= ngay(h.p[i].t)) h.p[i] = b;
      if (b.ten) h.ten = b.ten;
    });
    const L = Object.values(H).map(h => {
      const sc = h.p.filter(Boolean).map(b => nso(b.diem)).filter(x => x != null);
      return Object.assign(h, { so: h.p.filter(Boolean).length, tb: sc.length ? sc.reduce((a, b) => a + b, 0) / sc.length : null, luc: Math.max(0, ...h.p.filter(Boolean).map(b => ngay(b.t))) });
    });
    S.bc[goc] = { L, parts };
    if (!L.length) { khung(`<p class="hint">Chưa em nào nộp bài này.</p>`); return; }
    const du = L.filter(h => h.so === parts.length), tbs = du.map(h => h.tb).filter(x => x != null), tbLop = tbs.length ? tbs.reduce((a, b) => a + b, 0) / tbs.length : null;
    khung(`<div class="so"><div><small>Em đã làm</small><b>${L.length}</b></div>${nhieu ? `<div><small>Làm đủ ${parts.length} phần</small><b>${du.length}</b></div>` : ''}<div><small>Điểm TB lớp</small><b>${tbLop == null ? '–' : vn(tbLop)}</b></div><div><small>Dưới 5 điểm</small><b style="color:#c62828">${L.filter(h => h.tb != null && h.tb < 5).length}</b></div></div>
      <p class="hint" style="margin:4px 0 6px">Bấm <b>📊 Xem báo cáo</b> để mở báo cáo chi tiết của em – <b>giống bản gửi Gmail phụ huynh</b>: điểm từng phần, từng câu đúng/sai, điểm mạnh – điểm yếu, kiến thức cần khắc phục, quy trình ôn tập. Dùng để tư vấn phụ huynh và đôn đốc em; trong báo cáo có nút <b>Tải PDF</b> / <b>Chia sẻ Zalo</b>.</p>
      <div class="tgbc-top"><input type="search" data-tgbcloc="${E(goc)}" placeholder="🔎 Tìm tên hoặc mã số…"><select data-tgbcxep="${E(goc)}"><option value="tb">Điểm thấp → cao</option><option value="tbg">Điểm cao → thấp</option><option value="ten">Theo tên</option><option value="ma">Theo mã số</option></select><button class="tgbtn line" data-tgbclai="${E(goc)}" style="padding:9px 14px">↻ Tải lại</button></div>
      <div class="tgbc-l" data-tgbcl="${E(goc)}"></div>`);
    veDs(goc, el);
  }
  const tenRieng = s => String(s || '').trim().split(/\s+/).pop() || '';
  function veDs(goc, el) {
    const D = S.bc[goc]; if (!D) return;
    const box = el.querySelector('[data-tgbcl]'); if (!box) return;
    const q = ((el.querySelector('[data-tgbcloc]') || {}).value || '').trim().toLowerCase(), xep = (el.querySelector('[data-tgbcxep]') || {}).value || 'tb';
    const nhieu = D.parts.length > 1, vnc = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
    let L = D.L.filter(h => !q || vnc((h.ten + ' ' + h.ma).toLowerCase()).includes(vnc(q)));
    const cmpT = (a, b) => tenRieng(a.ten).localeCompare(tenRieng(b.ten), 'vi') || a.ten.localeCompare(b.ten, 'vi');
    L.sort(xep === 'ten' ? cmpT : xep === 'ma' ? (a, b) => a.ma.localeCompare(b.ma) : (a, b) => ((xep === 'tbg' ? -1 : 1) * ((a.tb == null ? 99 : a.tb) - (b.tb == null ? 99 : b.tb))) || cmpT(a, b));
    box.innerHTML = L.map((h, i) => {
      const d = D.parts.map((m, k) => { const b = h.p[k]; return nhieu ? `P${k + 1} <b>${b ? E(String(b.diem).replace('.', ',')) : '<span style="color:#b26a00">chưa làm</span>'}</b>` : `Điểm <b>${b ? E(String(b.diem).replace('.', ',')) : '–'}</b>`; }).join(' · ');
      const luc = h.luc ? new Date(h.luc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '';
      return `<div class="tgbc-r${nhieu && h.so < D.parts.length ? ' thieu' : ''}"><div class="n"><b>${i + 1}. ${E(h.ten)}</b><small>Mã ${E(h.ma)}${nhieu ? ` · ${h.so}/${D.parts.length} phần` : ''}${luc ? ' · nộp ' + E(luc) : ''}</small><div class="d">${d}</div></div>
        <div class="tb ${mau(h.tb)}">${nhieu ? 'ĐTB' : 'Điểm'}<b>${h.tb == null ? '–' : vn(h.tb)}</b></div><button type="button" data-tgbcxem="${E(h.ma)}" data-tgbcgoc="${E(goc)}" data-tgbcten="${E(h.ten)}">📊 Xem báo cáo</button></div>`;
    }).join('') || '<p class="hint">Không có em nào khớp.</p>';
  }
  /* mở báo cáo NGAY TRONG APP (khung toàn màn hình) – App gửi sẵn mật khẩu (2 phút) + dữ liệu đã tải cho trang báo cáo */
  function moBaoCao(goc, ma, ten) {
    try { localStorage.setItem('gv_tg_bc', JSON.stringify({ k: layKey(), t: Date.now() })); } catch (e) { }
    const cu = document.getElementById('tgbcKhung'); if (cu) cu.remove();
    const ov = document.createElement('div'); ov.id = 'tgbcKhung';
    ov.innerHTML = `<div class="bar"><b>📊 ${E(ten)} · ${E(ma)} · ${E(goc)}</b><button type="button" id="tgbcDong">✕ Đóng</button></div><iframe title="Báo cáo chi tiết" allow="web-share; clipboard-write" src="/?tgbc=${encodeURIComponent(goc)}&hs=${encodeURIComponent(ma)}"></iframe>`;
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    ov.querySelector('#tgbcDong').onclick = dongBaoCao;
    history.pushState({ tgbc: 1 }, '', location.href);
  }
  function dongBaoCao() {
    const ov = document.getElementById('tgbcKhung'); if (!ov) return;
    ov.remove(); document.body.style.overflow = ''; try { localStorage.removeItem('gv_tg_bc'); } catch (e) { }
    if (history.state && history.state.tgbc) history.back();
  }
  window.addEventListener('popstate', () => { const ov = document.getElementById('tgbcKhung'); if (ov) { ov.remove(); document.body.style.overflow = ''; try { localStorage.removeItem('gv_tg_bc'); } catch (e) { } } });
  window.addEventListener('message', ev => {
    if (ev.origin !== location.origin || !ev.data || !ev.data.tgbcCan) return;
    const f = document.querySelector('#tgbcKhung iframe'); if (!f || ev.source !== f.contentWindow) return;
    const goc = String(ev.data.goc || '');
    try { ev.source.postMessage({ tgbcData: { vip: S.vip && S.vip.j, phieu: S.phieu[goc] || null } }, location.origin); } catch (e) { }
  });
  bd().addEventListener('click', e => {
    const l = e.target.closest('[data-tglop]'); if (l && !l.disabled) { chonLop(l.dataset.tglop); return; }
    const x = e.target.closest('[data-tgbcxem]'); if (x) { moBaoCao(x.dataset.tgbcgoc, x.dataset.tgbcxem, x.dataset.tgbcten); return; }
    const r = e.target.closest('[data-tgbclai]'); if (r) { const g = r.dataset.tgbclai, el = r.closest('#tgkq2'); if (el) veBaoCao(S.bo[g] || { bo: g, ds: [g] }, el, true); return; }
    const b = e.target.closest('[data-tgbo]'); if (b) { moBang(b.dataset.tgbo, b); }
  });
  bd().addEventListener('input', e => { const t = e.target.closest('[data-tgbcloc],[data-tgbcxep]'); if (!t) return; const el = t.closest('#tgkq2'); if (el) veDs(t.dataset.tgbcloc || t.dataset.tgbcxep, el); });
  bd().addEventListener('change', e => { const t = e.target.closest('[data-tgbcxep]'); if (!t) return; const el = t.closest('#tgkq2'); if (el) veDs(t.dataset.tgbcxep, el); });
  capNhatNav();
  if (cheDoTG() || location.hash === '#tg') setTimeout(() => _show('tg'), 0);
})();
