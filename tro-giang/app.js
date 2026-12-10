/* =====================================================================
   APP TRỢ GIẢNG – toanthayphung.vn/tro-giang/ (bản 309, 10/12/2026 · bản 310: nhớ đăng nhập mãi, nút Đăng nhập / Thoát, cài app)
   • Thầy bấm nút "👥 App trợ giảng" ở cuối trang web → app này: link gửi trợ giảng (sao chép / Zalo),
     đăng nhập, đăng ký, và mục "Thầy quản lý" (mật khẩu của thầy) để duyệt / khoá / đổi hình thức / xoá trợ giảng.
   • Trợ giảng tự đăng ký: Họ và tên, Gmail, Số điện thoại, hình thức (Hành chính / Chuyên môn / Cả hai)
     → tab "Danh sách trợ giảng" (Chờ duyệt) → thầy duyệt → đăng nhập bằng Gmail + mật khẩu = số điện thoại.
   • Sau khi đăng nhập có 2 nút:
       1) TRỢ GIẢNG HÀNH CHÍNH: chọn Lớp 12 → 6 → đề VIP của lớp đó, làm việc như khu vực giáo viên
          (trang /giao-vien?tglop=<lớp> mở trong khung).
       2) TRỢ GIẢNG CHUYÊN MÔN: như mục Trợ giảng cũ của App Giáo viên (chọn lớp → đề VIP → Sheet đề + đáp án BTVN
          + báo cáo cả lớp, tự ghép đáp án BTVN còn thiếu).
   Máy chủ: AppsScript_TroGiang.gs (lệnh tgapp_…) trong dự án Apps Script đề VIP. Khoá phiên: TG1:<gmail>:<sđt>.
   ===================================================================== */
(function () {
  'use strict';
  const API = 'https://script.google.com/macros/s/AKfycbzdZxYVjfmJ23RgHkxqKGISIrNpRSdiq7gpGeULKcvzTYle3wnHI21fTro0_KAQGJnO/exec';
  const LINK_DK = 'https://toanthayphung.vn/tro-giang/?dk=1';
  const $ = s => document.querySelector(s), V = () => $('#v');
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let tmT; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tmT); tmT = setTimeout(() => t.classList.remove('on'), 3200); };
  const post = b => fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(r => r.json());
  async function goi(b, lan) { for (let k = 0; k < (lan || 3); k++) { try { const j = await post(b); if (j && j.busy) { await new Promise(r => setTimeout(r, 2500)); continue; } return j; } catch (e) { await new Promise(r => setTimeout(r, 1500 * (k + 1))); } } return null; }
  const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const SS = { get(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }, set(k, v) { try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch (e) { } } };
  // phiên trợ giảng (giữ trên máy đến khi bấm Đăng xuất) – trang /giao-vien?tglop=… và link báo cáo trong Sheet đọc cùng khoá này
  const KK = 'tg_app_k';
  // bản 310: đăng nhập 1 lần là máy nhớ MÃI (localStorage + cookie 400 ngày + IndexedDB dự phòng), chỉ mất khi bấm 🚪 Thoát
  const CK = 'tgk';
  const ckGet = () => { try { const m = document.cookie.match(/(?:^|;\s*)tgk=([^;]+)/); return m ? JSON.parse(decodeURIComponent(m[1])) : null; } catch (e) { return null; } };
  const ckSet = o => { try { document.cookie = CK + '=' + (o ? encodeURIComponent(JSON.stringify(o)) + ';max-age=34560000' : ';max-age=0') + ';path=/;SameSite=Lax;Secure'; } catch (e) { } };
  const idbP = () => new Promise((ok, no) => { try { const r = indexedDB.open('tg_app', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } });
  const idbSet = o => idbP().then(db => { const t = db.transaction('kv', 'readwrite'); o ? t.objectStore('kv').put(o, 'phien') : t.objectStore('kv').delete('phien'); }).catch(() => { });
  const idbGet = () => idbP().then(db => new Promise(ok => { const q = db.transaction('kv').objectStore('kv').get('phien'); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); })).catch(() => null);
  const phien = () => { let o = LS.get(KK); if (!(o && o.k)) { o = ckGet(); if (o && o.k) LS.set(KK, o); } return o && o.k ? o : null; };
  const datPhien = o => { LS.set(KK, o); ckSet(o); idbSet(o); SS.set('gv_pass', o ? o.k : ''); };
  const thoat = () => { if (!confirm('Thoát tài khoản trợ giảng trên máy này?\nLần sau em phải đăng nhập lại bằng Gmail + số điện thoại.')) return; const p0 = phien(); if (p0 && p0.gmail) LS.set('tg_app_gmail', p0.gmail); datPhien(null); S.lop = ''; S.tab = 'dn'; veDau(); toast('🚪 Đã thoát tài khoản'); };
  const moDn = () => { S.tab = 'dn'; veDau(); setTimeout(() => { const i = $('#dnG'); if (i) { i.scrollIntoView({ behavior: 'smooth', block: 'center' }); (i.value ? $('#dnP') : i).focus(); } }, 50); };
  const coHC = p => p && p.ht !== 'Chuyên môn', coCM = p => p && p.ht !== 'Hành chính';
  const Q = (() => { try { return new URLSearchParams(location.search); } catch (e) { return new URLSearchParams(''); } })();
  const S = { tab: Q.has('dk') ? 'dk' : 'dn', ds: null, bo: {}, lop: '', busy: false, phieu: {} };

  function veTop() {
    const p = phien();
    $('#topU').innerHTML = p ? `<span class="chip">👤 ${E(p.ten)}</span><button class="btn sm" id="tOut" type="button">🚪 Thoát</button>` : `<button class="btn sm" id="tIn" type="button">🔑 Đăng nhập</button>`;
    const b = $('#tOut'); if (b) b.onclick = thoat;
    const i = $('#tIn'); if (i) i.onclick = moDn;
  }
  const len = () => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } };

  /* ---------------- 1. MÀN ĐẦU: link gửi trợ giảng + đăng nhập / đăng ký ---------------- */
  function veDau(loi) {
    veTop();
    const moiDk = Q.has('dk');
    V().innerHTML = `${moiDk ? '' : `<div class="card gold"><h2>📨 Link gửi trợ giảng</h2>
        <p class="hint" style="margin:0">Thầy gửi link này cho trợ giảng: trợ giảng mở link → <b>tự ghi tên</b> (Họ và tên, Gmail, Số điện thoại, hình thức trợ giảng) → thầy <b>duyệt</b> trong mục <b>Thầy quản lý</b> ở cuối trang → trợ giảng đăng nhập bằng <b>Gmail + mật khẩu là số điện thoại</b>.</p>
        <div class="linkbox"><code id="lk">${E(LINK_DK)}</code><button class="btn sm" type="button" id="lkCopy">📋 Sao chép</button><button class="btn sm navy" type="button" id="lkShare">📤 Gửi (Zalo…)</button></div></div>`}
      <div class="card"><div class="tabs"><button type="button" data-tab="dn" aria-pressed="${S.tab === 'dn'}">🔑 Đăng nhập</button><button type="button" data-tab="dk" aria-pressed="${S.tab === 'dk'}">📝 Đăng ký trợ giảng</button></div><div id="frm"></div></div>
      ${moiDk ? '' : `<div class="card"><h2>👨‍🏫 Thầy quản lý danh sách trợ giảng</h2><p class="hint" style="margin:0 0 10px">Duyệt, khoá, đổi hình thức, xoá trợ giảng (cần mật khẩu khu vực giáo viên của thầy).</p><button class="btn navy" type="button" id="goQl">Mở danh sách trợ giảng</button></div>`}
      <p class="foot">Toán Thầy Phùng · Hotline / Zalo 0365.201.693</p>`;
    V().querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; veDau(); });
    const c = $('#lkCopy'); if (c) c.onclick = () => saoChep(LINK_DK);
    const sh = $('#lkShare'); if (sh) sh.onclick = () => chiaSe('Link đăng ký App trợ giảng – Toán Thầy Phùng', 'Em mở link này để đăng ký tài khoản trợ giảng nhé:', LINK_DK);
    const q = $('#goQl'); if (q) q.onclick = () => veQl();
    S.tab === 'dk' ? veDk() : veDn(loi);
  }
  async function saoChep(t) {
    try { await navigator.clipboard.writeText(t); toast('✔ Đã sao chép link'); }
    catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); toast('✔ Đã sao chép link'); } catch (e2) { prompt('Sao chép link:', t); } a.remove(); }
  }
  async function chiaSe(title, text, url) {
    if (navigator.share) { try { await navigator.share({ title, text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    saoChep(url); toast('✔ Đã sao chép link – thầy dán vào Zalo gửi trợ giảng');
  }
  function veDn(loi) {
    const nho = LS.get('tg_app_gmail') || '';
    $('#frm').innerHTML = `<label class="f" for="dnG">Gmail</label><input class="i" id="dnG" type="email" autocomplete="username" placeholder="tentrogiang@gmail.com" value="${E(nho)}">
      <label class="f" for="dnP">Mật khẩu (số điện thoại đã đăng ký)</label><input class="i" id="dnP" type="password" inputmode="numeric" autocomplete="current-password" placeholder="VD: 0912345678">
      <div style="margin-top:14px"><button class="btn" type="button" id="dnGo">🔑 Đăng nhập</button></div><div class="msg ${loi ? 'err' : ''}" id="dnMsg">${E(loi || '')}</div>
      <p class="hint" style="margin:10px 0 0">💾 Đăng nhập <b>1 lần</b> là máy này <b>tự nhớ mãi</b> – mở app là vào thẳng, chỉ thoát khi em bấm <b>🚪 Thoát</b>.</p>`;
    const go = async () => {
      const g = $('#dnG').value.trim(), s = $('#dnP').value.trim(), m = $('#dnMsg');
      if (!g || !s) { m.className = 'msg err'; m.textContent = 'Nhập Gmail và mật khẩu (số điện thoại) nhé.'; return; }
      $('#dnGo').disabled = true; m.className = 'msg'; m.textContent = '⏳ Đang kiểm tra…';
      const j = await goi({ a: 'tgapp_dn', gmail: g, sdt: s }, 2);
      $('#dnGo').disabled = false;
      if (!j) { m.className = 'msg err'; m.textContent = 'Mạng chập chờn – bấm lại nhé.'; return; }
      if (!j.ok) { m.className = 'msg err'; m.textContent = j.error || 'Chưa đăng nhập được.'; return; }
      LS.set('tg_app_gmail', j.gmail || g); datPhien({ k: j.tok, ten: j.ten, ht: j.ht, gmail: j.gmail || g, t: Date.now() });
      toast('✔ Xin chào ' + j.ten); veHome();
    };
    $('#dnGo').onclick = go; ['#dnG', '#dnP'].forEach(s => $(s).onkeydown = e => { if (e.key === 'Enter') go(); });
  }
  function veDk() {
    $('#frm').innerHTML = `<p class="hint" style="margin:0 0 4px">Điền thông tin để thầy Phùng thêm em vào danh sách trợ giảng. Mật khẩu đăng nhập chính là <b>số điện thoại</b> em ghi dưới đây.</p>
      <label class="f" for="dkT">Họ và tên</label><input class="i" id="dkT" autocomplete="name" placeholder="Nguyễn Văn A">
      <label class="f" for="dkG">Gmail</label><input class="i" id="dkG" type="email" autocomplete="email" placeholder="tentrogiang@gmail.com">
      <label class="f" for="dkS">Số điện thoại</label><input class="i" id="dkS" type="tel" inputmode="numeric" autocomplete="tel" placeholder="0912345678">
      <label class="f">Lựa chọn hình thức trợ giảng</label>
      <div class="ht">
        <label><input type="radio" name="dkH" value="Hành chính"><span><b>🗂 Trợ giảng hành chính</b><small>Quản lý đề VIP theo lớp: pass, mở/khoá làm bài, đáp án, hẹn giờ, gửi báo cáo…</small></span></label>
        <label><input type="radio" name="dkH" value="Chuyên môn"><span><b>📊 Trợ giảng chuyên môn</b><small>Sheet đề + đáp án BTVN + báo cáo cả lớp của từng đề VIP</small></span></label>
        <label><input type="radio" name="dkH" value="Cả hai" checked><span><b>⭐ Cả hai</b><small>Làm cả hành chính và chuyên môn</small></span></label>
      </div>
      <div style="margin-top:14px"><button class="btn" type="button" id="dkGo">📝 Gửi đăng ký</button></div><div class="msg" id="dkMsg"></div>`;
    const s = $('#dkS'); s.oninput = () => { s.value = s.value.replace(/[^\d+]/g, '').slice(0, 13); };
    $('#dkGo').onclick = async () => {
      const ten = $('#dkT').value.trim(), g = $('#dkG').value.trim(), sdt = $('#dkS').value.trim(), ht = (document.querySelector('[name=dkH]:checked') || {}).value || 'Cả hai', m = $('#dkMsg');
      if (ten.length < 4) { m.className = 'msg err'; m.textContent = 'Em ghi đầy đủ họ và tên nhé.'; return; }
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(g)) { m.className = 'msg err'; m.textContent = 'Gmail chưa đúng.'; return; }
      if (sdt.replace(/\D/g, '').length < 9) { m.className = 'msg err'; m.textContent = 'Số điện thoại chưa đúng.'; return; }
      $('#dkGo').disabled = true; m.className = 'msg'; m.textContent = '⏳ Đang gửi đăng ký…';
      const j = await goi({ a: 'tgapp_dk', ten, gmail: g, sdt, ht }, 2);
      $('#dkGo').disabled = false;
      if (!j) { m.className = 'msg err'; m.textContent = 'Mạng chập chờn – bấm gửi lại nhé.'; return; }
      if (!j.ok) { m.className = 'msg err'; m.textContent = j.error || 'Chưa gửi được.'; return; }
      LS.set('tg_app_gmail', g.toLowerCase());
      const duyet = /đã duyệt|hoạt động/i.test(j.tt || '');
      $('#frm').innerHTML = `<div class="card gold" style="margin:0"><h2>${duyet ? '✅ Tài khoản đã được duyệt' : '🎉 Đã gửi đăng ký'}</h2>
        <p>${j.daCo ? 'Gmail này đã có trong danh sách trợ giảng. ' : ''}${duyet ? 'Em đăng nhập được ngay bằng <b>Gmail</b> + mật khẩu là <b>số điện thoại</b>.' : 'Thầy Phùng sẽ <b>duyệt</b> tài khoản của em. Sau khi thầy duyệt, em đăng nhập bằng <b>Gmail</b> + mật khẩu là <b>số điện thoại</b> đã ghi.'}</p>
        <button class="btn" type="button" id="dkDn">🔑 Sang đăng nhập</button></div>`;
      $('#dkDn').onclick = () => { S.tab = 'dn'; veDau(); };
    };
  }

  /* ---------------- 2. THẦY QUẢN LÝ ---------------- */
  async function veQl(loi) {
    veTop(); len();
    const mk = SS.get('tg_app_ql');
    if (!mk) {
      V().innerHTML = `<div class="card"><div class="bar2"><h2>👨‍🏫 Thầy quản lý trợ giảng</h2><button class="btn line sm" type="button" id="qBack">← Quay lại</button></div>
        <label class="f" for="qMk">Mật khẩu khu vực giáo viên của thầy</label><input class="i" id="qMk" type="password" autocomplete="current-password" placeholder="Mật khẩu của thầy">
        <div style="margin-top:14px"><button class="btn navy" type="button" id="qGo">Mở danh sách</button></div><div class="msg ${loi ? 'err' : ''}" id="qMsg">${E(loi || '')}</div></div>`;
      $('#qBack').onclick = () => veDau();
      const go = async () => { const k = $('#qMk').value.trim(); if (!k) return; $('#qGo').disabled = true; $('#qMsg').textContent = '⏳ Đang mở…'; await taiQl(k); };
      $('#qGo').onclick = go; $('#qMk').onkeydown = e => { if (e.key === 'Enter') go(); }; $('#qMk').focus();
      return;
    }
    V().innerHTML = `<div class="card"><p class="hint">⏳ Đang tải danh sách trợ giảng…</p></div>`;
    await taiQl(mk);
  }
  async function taiQl(mk, lenh) {
    const j = await goi(Object.assign({ a: 'tgapp_ql', key: mk, lenh: 'ds' }, lenh || {}), 2);
    if (!j) { if (lenh) toast('Mạng chập chờn – bấm lại nhé'); else veQl('Mạng chập chờn – bấm lại nhé.'); return; }
    if (!j.ok) { if (/mật khẩu|sai/i.test(j.error || '')) { SS.set('tg_app_ql', ''); veQl(j.error); } else toast(j.error || 'Chưa làm được'); return; }
    SS.set('tg_app_ql', mk); veDsQl(j.ds || [], mk);
    if (lenh) toast('✔ Đã lưu');
  }
  function veDsQl(ds, mk) {
    const tt = t => /đã duyệt|hoạt động/i.test(t) ? 'd' : /khoá|khoa/i.test(t) ? 'k' : 'c';
    const n = { d: 0, c: 0, k: 0 }; ds.forEach(o => n[tt(o.tt)]++);
    ds = ds.slice().sort((a, b) => ({ c: 0, d: 1, k: 2 }[tt(a.tt)] - { c: 0, d: 1, k: 2 }[tt(b.tt)]));
    V().innerHTML = `<div class="card gold"><h2>📨 Link gửi trợ giảng</h2><div class="linkbox"><code>${E(LINK_DK)}</code><button class="btn sm" type="button" id="lkCopy">📋 Sao chép</button><button class="btn sm navy" type="button" id="lkShare">📤 Gửi (Zalo…)</button></div></div>
      <div class="card"><div class="bar2"><h2>👨‍🏫 Danh sách trợ giảng</h2><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn line sm" type="button" id="qRe">↻ Tải lại</button><button class="btn line sm" type="button" id="qOut">Thoát quản lý</button><button class="btn line sm" type="button" id="qBack">← Về app</button></span></div>
      <div class="sum"><span>👥 Tổng <b>${ds.length}</b></span><span>🟡 Chờ duyệt <b>${n.c}</b></span><span>✅ Đã duyệt <b>${n.d}</b></span><span>⛔ Khoá <b>${n.k}</b></span></div>
      ${ds.length ? `<div class="scroll"><table class="tbl"><tr><th>#</th><th>Họ và tên</th><th>Gmail</th><th>Số điện thoại</th><th>Hình thức</th><th>Trạng thái</th><th>Thao tác</th><th>Đăng ký / Đăng nhập gần nhất</th></tr>
        ${ds.map((o, i) => { const t = tt(o.tt); return `<tr><td>${i + 1}</td><td><b>${E(o.ten)}</b></td><td>${E(o.gmail)}</td><td><a href="tel:${E(o.sdt)}">${E(o.sdt)}</a></td>
          <td><select data-ht="${E(o.gmail)}">${['Hành chính', 'Chuyên môn', 'Cả hai'].map(h => `<option ${h === o.ht ? 'selected' : ''}>${h}</option>`).join('')}</select></td>
          <td><span class="tt ${t}">${t === 'd' ? '✅ Đã duyệt' : t === 'k' ? '⛔ Khoá' : '🟡 Chờ duyệt'}</span></td>
          <td style="white-space:nowrap">${t !== 'd' ? `<button class="btn sm" type="button" data-tt="Đã duyệt" data-g="${E(o.gmail)}">✔ Duyệt</button> ` : ''}${t !== 'k' ? `<button class="btn sm line" type="button" data-tt="Khoá" data-g="${E(o.gmail)}">⛔ Khoá</button> ` : ''}<button class="btn sm red" type="button" data-xoa="${E(o.gmail)}" data-ten="${E(o.ten)}">🗑</button></td>
          <td><small>${E(o.t)}${o.dn ? '<br>🔑 ' + E(o.dn) : ''}</small></td></tr>`; }).join('')}</table></div>`
        : `<p class="hint">Chưa có trợ giảng nào đăng ký. Thầy gửi link ở trên cho trợ giảng nhé.</p>`}
      <p class="hint" style="margin:12px 0 0">Danh sách nằm ở tab <b>“Danh sách trợ giảng”</b> trong Google Sheet kết quả (thầy sửa trực tiếp ở đó cũng được). Mỗi thao tác của trợ giảng ghi ở tab <b>“Nhật ký trợ giảng”</b>. Khoá tài khoản là trợ giảng mất quyền ngay.</p></div>`;
    $('#lkCopy').onclick = () => saoChep(LINK_DK);
    $('#lkShare').onclick = () => chiaSe('Link đăng ký App trợ giảng – Toán Thầy Phùng', 'Em mở link này để đăng ký tài khoản trợ giảng nhé:', LINK_DK);
    $('#qRe').onclick = () => taiQl(mk);
    $('#qOut').onclick = () => { SS.set('tg_app_ql', ''); veDau(); };
    $('#qBack').onclick = () => phien() ? veHome() : veDau();
    V().querySelectorAll('[data-tt]').forEach(b => b.onclick = () => { b.disabled = true; taiQl(mk, { lenh: 'sua', gmail: b.dataset.g, tt: b.dataset.tt }); });
    V().querySelectorAll('[data-ht]').forEach(s => s.onchange = () => taiQl(mk, { lenh: 'sua', gmail: s.dataset.ht, ht: s.value }));
    V().querySelectorAll('[data-xoa]').forEach(b => b.onclick = () => { if (confirm('Xoá trợ giảng ' + b.dataset.ten + ' khỏi danh sách?')) taiQl(mk, { lenh: 'xoa', gmail: b.dataset.xoa }); });
  }

  /* ---------------- 3. SAU KHI ĐĂNG NHẬP: 2 NÚT ---------------- */
  const cai = (() => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone; } catch (e) { return false; } })();
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.cai = e; if ($('#hOut')) veHome(); });
  function veHome() {
    const p = phien(); if (!p) { veDau(); return; }
    veTop(); len();
    V().innerHTML = `<div class="card"><h2>Xin chào ${E(p.ten)} 👋</h2><p class="hint" style="margin:0">Hình thức trợ giảng: <b>${E(p.ht)}</b>. Chọn công việc:</p></div>
      <div class="big2">
        <button type="button" id="goHC" ${coHC(p) ? '' : 'disabled'}><span class="ic">🗂</span><b>Trợ giảng hành chính</b><small>${coHC(p) ? 'Đề VIP theo lớp (12 → 6): pass, mở/khoá làm bài, đáp án, hẹn giờ, cấp quyền làm lại, gửi báo cáo Gmail, tin nhắn Zalo, thống kê.' : '🔒 Thầy chưa giao hình thức này cho em.'}</small></button>
        <button type="button" id="goCM" class="n2" ${coCM(p) ? '' : 'disabled'}><span class="ic">📊</span><b>Trợ giảng chuyên môn</b><small>${coCM(p) ? 'Chọn lớp → đề VIP → mở Sheet đề + đáp án BTVN + báo cáo cả lớp (link báo cáo từng em).' : '🔒 Thầy chưa giao hình thức này cho em.'}</small></button>
      </div>
      <div class="card" style="margin-top:16px"><p class="hint" style="margin:0 0 10px">💾 Máy này đang <b>nhớ đăng nhập</b> của em – lần sau mở app là vào thẳng.${cai ? '' : ' Thêm app ra màn hình chính để mở nhanh như ứng dụng: <b>iPhone</b> bấm Chia sẻ ⬆ → “Thêm vào MH chính”; <b>Android</b> bấm ⋮ → “Thêm vào màn hình chính”.'}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">${S.cai ? `<button class="btn navy" type="button" id="hCai">📲 Cài app lên máy</button>` : ''}<button class="btn red" type="button" id="hOut">🚪 Thoát tài khoản</button></div></div>
      <p class="foot">Mọi thao tác được ghi vào nhật ký trợ giảng của thầy Phùng.</p>`;
    $('#hOut').onclick = thoat;
    const hc = $('#hCai'); if (hc) hc.onclick = async () => { const ev = S.cai; S.cai = null; try { ev.prompt(); await ev.userChoice; } catch (e) { } veHome(); };
    $('#goHC').onclick = () => veLop('hc'); $('#goCM').onclick = () => veLop('cm');
    // kiểm lại phiên ngầm (thầy khoá / đổi hình thức → cập nhật ngay)
    goi({ a: 'tgapp_toi', key: p.k }, 1).then(j => {
      if (!j) return;
      if (!j.ok) { if (!/hết hạn|khoá|khoa/i.test(j.error || '')) return;   // máy chủ lỗi tạm thời → vẫn giữ đăng nhập
        datPhien(null); veDau(j.error || 'Phiên đăng nhập đã hết – em đăng nhập lại nhé.'); return; }
      if (j.ht !== p.ht || j.ten !== p.ten) { datPhien(Object.assign({}, p, { ten: j.ten, ht: j.ht })); if (!$('#goHC')) return; veHome(); }
    });
  }
  async function layDs() {
    if (S.ds) return S.ds;
    try { const r = await fetch(API + '?vip=ds'); const j = await r.json(); if (j && j.ok) { S.ds = (j.de || []).filter(d => /^VIP\d/i.test(d.ma)); return S.ds; } } catch (e) { }
    return null;
  }
  const soVip = m => parseInt(String(m).replace(/\D/g, ''), 10) || 0;
  const lopCua = d => String(d.lop || '').replace(/\D/g, '');
  async function veLop(che) {
    const p = phien(); if (!p) { veDau(); return; }
    if ((che === 'hc' && !coHC(p)) || (che === 'cm' && !coCM(p))) { toast('🔒 Thầy chưa giao hình thức này cho em'); return; }
    S.che = che; len();
    V().innerHTML = `<div class="card"><div class="bar2"><h2>${che === 'hc' ? '🗂 Trợ giảng hành chính' : '📊 Trợ giảng chuyên môn'}</h2><button class="btn line sm" type="button" id="lBack">← 2 nút chính</button></div>
      <h2 style="font-size:17px"><span class="step">1</span>Chọn lớp</h2><div class="lop" id="lop"><p class="hint">⏳ Đang tải danh sách đề VIP…</p></div></div><div id="tgde"></div><div id="tgkq"></div>`;
    $('#lBack').onclick = () => veHome();
    const ds = await layDs(); const w = $('#lop'); if (!w) return;
    if (!ds) { w.innerHTML = `<p class="hint">📡 Chưa tải được danh sách đề – kiểm tra mạng rồi bấm lại.</p>`; return; }
    const dem = {}; ds.forEach(d => { const l = lopCua(d); dem[l] = (dem[l] || 0) + 1; });
    w.innerHTML = [12, 11, 10, 9, 8, 7, 6].map(l => `<button type="button" data-lop="${l}" ${dem[l] ? '' : 'disabled'} aria-pressed="false">LỚP ${l}<small>${dem[l] ? dem[l] + ' đề VIP' : 'chưa có đề VIP'}</small></button>`).join('');
    w.querySelectorAll('[data-lop]').forEach(b => b.onclick = () => { w.querySelectorAll('[data-lop]').forEach(x => x.setAttribute('aria-pressed', x === b)); che === 'hc' ? moHC(b.dataset.lop) : chonLop(b.dataset.lop); });
    if (S.lop && dem[S.lop] && che === 'cm') { const b = w.querySelector(`[data-lop="${S.lop}"]`); if (b) b.click(); }
  }

  /* ---------------- 3a. HÀNH CHÍNH: khu vực giáo viên (chỉ đề VIP của lớp) trong khung ---------------- */
  function moHC(l) {
    const p = phien(); if (!p) { veDau(); return; }
    S.lop = String(l); SS.set('gv_pass', p.k); len();
    V().innerHTML = `<div class="bar2"><h2 style="margin:0;color:var(--navy)">🗂 Đề VIP lớp ${E(l)}</h2><span style="display:flex;gap:8px;flex-wrap:wrap">
        ${[12, 11, 10, 9, 8, 7, 6].map(x => `<button class="btn sm ${String(x) === S.lop ? 'navy' : 'line'}" type="button" data-hcl="${x}">Lớp ${x}</button>`).join('')}
        <button class="btn line sm" type="button" id="hBack">← 2 nút chính</button></span></div>
      <iframe class="khung" id="hcF" title="Đề VIP lớp ${E(l)}" src="/giao-vien?tglop=${encodeURIComponent(l)}&t=${Date.now()}"></iframe>`;
    $('#hBack').onclick = () => veHome();
    V().querySelectorAll('[data-hcl]').forEach(b => b.onclick = () => moHC(b.dataset.hcl));
  }

  /* ---------------- 3b. CHUYÊN MÔN (chuyển từ mục Trợ giảng của App Giáo viên, bản 256) ---------------- */
  const BOK = 'gvapp_tg_bo';
  S.bo = (() => { const o = LS.get(BOK); return o && Date.now() - o.t < 12 * 3600e3 ? o.bo : {}; })();
  const nhoBo = () => LS.set(BOK, { t: Date.now(), bo: S.bo });
  async function boCua(made) {
    if (S.bo[made]) return S.bo[made];
    const j = await goi({ a: 'vip_bt_tt', ma: '00-0000', made }, 2);
    const o = j && j.ok ? { bo: j.bo || made, ds: j.ds || [made], ten: j.tenBo || '', co: !!j.co } : { bo: made, ds: [made], ten: '', co: false };
    if (j && j.ok) { o.ds.forEach(m => { S.bo[m] = o; }); nhoBo(); } return o;
  }
  async function chonLop(l) {
    S.lop = String(l);
    const box = $('#tgde'); { const kq = $('#tgkq'); if (kq) { kq.innerHTML = ''; V().appendChild(kq); } }
    box.innerHTML = `<div class="card"><h2><span class="step">2</span>Đề VIP lớp ${E(l)}</h2><p class="hint">Đang gom các phần của từng bài…</p></div>`;
    const de = (S.ds || []).filter(d => lopCua(d) === S.lop).sort((a, b) => soVip(b.ma) - soVip(a.ma));
    const hang = de.slice(), bo = {}; let xong = 0;
    const tien = () => { const p = box.querySelector('.hint'); if (p) p.textContent = `Đang gom các phần của từng bài… ${xong}/${de.length}`; };
    await Promise.all(Array.from({ length: 4 }, async () => { while (hang.length) { const d = hang.shift(); const o = await boCua(d.ma); bo[o.bo] = o; xong++; tien(); } }));
    if (S.lop !== String(l) || !$('#tgde')) return;
    const L = Object.values(bo).sort((a, b) => Math.max(...b.ds.map(soVip)) - Math.max(...a.ds.map(soVip)));
    const ten = o => o.ten || ((de.find(d => d.ma === o.bo) || {}).ten || o.bo);
    box.innerHTML = `<div class="card"><h2><span class="step">2</span>Đề VIP lớp ${E(l)} <span class="hint" style="font-weight:400">– mới nhất ở trên cùng</span></h2><div class="tgde">${L.map((o, i) =>
      `<button type="button" data-tgbo="${E(o.bo)}" class="${i ? '' : 'moi'}"><b>${E(ten(o))}${i ? '' : '<span class="bdg">MỚI NHẤT</span>'}</b><small>${o.ds.length > 1 ? `Bài đánh giá toàn diện ${o.ds.length} phần: ${E(o.ds.join(', '))}` : `Đề ${E(o.ds[0])}`}${o.co ? '' : ' · ⚠ chưa có nguồn BTVN'}</small></button>`).join('') || '<p class="hint">Chưa có đề VIP.</p>'}</div></div>`;
    box.querySelectorAll('[data-tgbo]').forEach(b => b.onclick = () => moBang(b.dataset.tgbo, b));
  }
  const SHK = 'gvapp_tg_sheet';
  const nhoSheet = (goc, url) => { const o = LS.get(SHK) || {}; o[goc] = url; LS.set(SHK, o); };
  const sheetCu = goc => (LS.get(SHK) || {})[goc] || '';
  const idSheet = u => (String(u || '').match(/\/d\/([-\w]{20,})/) || [])[1] || '';
  async function moBang(goc, nut) {
    const p = phien(); if (!p) { veDau(); return; }
    const o = S.bo[goc] || { bo: goc, ds: [goc], ten: goc }, k = p.k;
    let box = $('#tgkq'); if (!box) { box = document.createElement('div'); box.id = 'tgkq'; }
    if (nut) { nut.after(box); document.querySelectorAll('[data-tgbo]').forEach(x => x.classList.toggle('dangmo', x === nut)); }
    let url = sheetCu(goc), so = null, msg = '';
    const ve2 = () => {
      const id = idSheet(url), tai = id ? `https://docs.google.com/spreadsheets/d/${id}/export?format=xlsx` : '';
      box.innerHTML = `<div class="tgkq"><p style="margin:0 0 4px"><b>${E(o.ten || goc)}</b>${o.ds.length > 1 ? ` <span class="hint">(${E(o.ds.join(', '))})</span>` : ''}</p>
        <div class="tgsh"><a class="btn" href="${E(url || '#')}" target="_blank" rel="noopener" aria-disabled="${!url}">${url ? '📄' : '⏳'} MỞ SHEET: ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP</a>
        <a class="btn navy" href="${E(tai || '#')}" target="_blank" rel="noopener" aria-disabled="${!tai}">📥 Tải về (Excel)</a></div>
        ${so ? `<div class="tgmini"><span>👥 <b>${so.so}</b> em đã làm</span><span>📗 Có đề BTVN: <b>${so.coPhieu}</b></span><span>📕 Có đáp án BTVN: <b>${so.coDa}</b></span></div>` : ''}
        ${msg}
        <p class="hint" style="margin:10px 0 0">Trong Sheet: dòng đầu là <b>báo cáo cả lớp</b> (điểm TB, cao nhất, thấp nhất, số em dưới 5…); mỗi em có <b>điểm</b>, cột <b>📊 BÁO CÁO CHI TIẾT</b> (bấm → báo cáo giống bản gửi phụ huynh → Tải PDF / Chia sẻ Zalo), <b>link đề</b> và <b>link đáp án BTVN</b>. Em ghi “(chưa có phiếu)” là chưa làm đủ các phần → nhắc em làm bù.</p></div>`;
      box.querySelectorAll('a[aria-disabled=true]').forEach(a => a.onclick = e => { e.preventDefault(); toast('⏳ Sheet đang chuẩn bị – đợi vài giây nhé.'); });
    };
    msg = `<div class="tgst">⏳ ${url ? 'Đang cập nhật Sheet mới nhất…' : 'Đang chuẩn bị Sheet… (vài giây)'}</div>`; ve2();
    try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { }
    if (S.busy) { msg = `<div class="tgst">⏳ Máy đang ghép đáp án cho bài khác – Sheet bài này vẫn mở được bằng nút trên.</div>`; if (!url) { const lj = await goi({ a: 'gv_vip_bt_list', key: k, made: goc }, 2); if (lj && lj.ok && lj.sheet) { url = lj.sheet; nhoSheet(goc, url); } } ve2(); return; }
    S.busy = true; let khoa = null;
    try { if (navigator.wakeLock) khoa = await navigator.wakeLock.request('screen'); } catch (e) { }
    try {
      let j = await goi({ a: 'gv_vip_bt_sheet', key: k, made: goc });
      if (!j || !j.ok) {
        if (j && /mật khẩu/i.test(j.error || '')) { datPhien(null); veDau('Phiên đăng nhập hết hạn hoặc tài khoản đã bị khoá – em đăng nhập lại nhé.'); return; }
        msg = `<div class="tgwarn">⚠ ${E((j && j.error) || 'Chưa cập nhật được Sheet – bấm lại đề nhé.')}</div>`; ve2(); return;
      }
      url = j.url; nhoSheet(goc, url); so = j;
      msg = `<div class="tgst">🔎 Đang kiểm tra em nào còn thiếu đáp án BTVN…</div>`; ve2();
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
            msg = `<div class="tgst">🧩 Đang ghép đáp án BTVN <b>${i + 1}/${can.length}</b> · ${E((P[can[i]] || {}).ten || can[i])}${con ? ` · còn khoảng <b>${con} phút</b>` : ''}</div><div class="tgwarn">⚠ Giữ <b>trang này ở trên cùng</b> đến khi xong (Sheet vẫn mở xem được).</div>`; ve2();
            try { const r = await BTVNWEB.chuanBi({ post: b => goi(b), key: k, ma: can[i], made: goc }); if (r && r.linkDa) ok++; } catch (e) { }
          }
          const j2 = await goi({ a: 'gv_vip_bt_sheet', key: k, made: goc }); if (j2 && j2.ok) { so = j2; url = j2.url; }
          msg = `<div class="tgst">✔ <b>XONG</b> – Sheet đã cập nhật, ghép thêm đáp án cho ${ok}/${can.length} em${ok < can.length ? ' (em chưa ghép được: báo thầy)' : ''}.</div>`; ve2();
          return;
        }
      }
      msg = `<div class="tgst">✔ <b>Sheet đã đầy đủ, mới nhất.</b></div>`; ve2();
    } finally { S.busy = false; try { if (khoa) khoa.release(); } catch (e) { } }
  }

  /* ---------------- mở app ---------------- */
  if (phien()) { const p = phien(); datPhien(p); veHome(); }
  else idbGet().then(o => { if (o && o.k) { datPhien(o); veHome(); } else veDau(); });
  if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('/tro-giang/sw.js', { scope: '/tro-giang/' }).catch(() => { }); } catch (e) { } }
})();
