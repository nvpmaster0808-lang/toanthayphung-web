/* =====================================================================
   APP GIÁO VIÊN – MỤC "GÓP TÀI LIỆU" (bản 317, 10/12/2026)
   • Kho của tôi → Góp tài liệu. Thầy cô (thành viên / dùng thử) tải file lên (Word, PDF, ảnh, zip, PowerPoint…, tối đa 20 MB/file).
   • Tài liệu đã góp hiện ngay trong mục, trạng thái 🟡 Chưa duyệt → ✅ Đã duyệt / ✖ Không dùng. Thầy cô KHÔNG xoá được.
   • Tài khoản admin (thầy Phùng): thấy mọi tài liệu + người góp, 👁 Xem file (Drive), Duyệt / Bỏ duyệt / Không dùng, 🗑 Xoá,
     và ô LỆNH CHO CLAUDE (vd "chỉ lấy câu vận dụng cao") → 💾 lưu vào hàng chờ + 🤖 mở Claude với lệnh soạn sẵn.
   Máy chủ: AppsScript_DungThuApp.gs (gtl_gui / gtl_ds / gtl_sua), tab "GopTaiLieu" của Sheet "Dùng thử App Giáo viên".
   ===================================================================== */
(function () {
  'use strict';
  const nav = document.getElementById('nav'), main = document.getElementById('view'), A = window.__app || {};
  if (!nav || !main || !Array.isArray(A.VIEWS) || !A.API_ONL) return;
  const API_ONL = A.API_ONL;
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tb = (m, ms) => { try { A.toast(m, ms); } catch (e) { alert(m); } };
  const tk = () => { try { return A.tlTk(); } catch (e) { return null; } };
  const post = o => fetch(API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify(Object.assign(o, tk() || {})) }).then(r => r.json());
  const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const ngay = t => { if (!t) return ''; const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} ${d.toLocaleDateString('vi-VN')}`; };
  const SHEET = '19wvs6PCnFx8mds5L2GTtfWoaYq6XXSviPka0h78-f5o';
  const LOAI = ['Đề thi / kiểm tra', 'Đề cương ôn tập', 'Chuyên đề', 'Phiếu bài tập', 'Giáo án / bài giảng', 'Sách / tài liệu khác'];
  const MAU = ['Giải toàn bộ, lời giải chi tiết, lên kho + App + game', 'Chỉ lấy các câu vận dụng cao (điểm 9–10), giải chi tiết, lên kho + App + game',
    'Chỉ lấy câu vận dụng + vận dụng cao, giải chi tiết', 'Gõ lại + giải, xuất Word/PDF mẫu Hoàng Gia + đăng web', 'Chọn câu hay để đưa vào BTVN tuần tới'];
  const S = { ds: null, admin: false, loc: 'tat', busy: false, mo: {} };

  const css = document.createElement('style');
  css.textContent = `#gop .gup{border:2px dashed var(--gold);border-radius:16px;background:var(--soft);padding:20px;text-align:center;cursor:pointer}
#gop .gup b{font-size:17px}#gop .gup.keo{background:var(--mark)}
#gop .grow{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}#gop .grow>div{flex:1;min-width:160px}
#gop label.gl{display:block;font-weight:700;font-size:13.5px;margin:0 0 4px}
#gop input.gi,#gop select.gi,#gop textarea.gi{width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);font:inherit}
#gop textarea.gi{min-height:70px;resize:vertical}
#gop .gfl{margin:10px 0 0;font-size:14px}#gop .gfl div{display:flex;gap:8px;justify-content:space-between;padding:5px 0;border-bottom:1px dashed var(--line)}
#gop .gloc{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}#gop .gloc button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600;font-family:inherit;cursor:pointer}
#gop .gloc button[aria-pressed=true]{background:var(--navy);color:#F1D27A;border-color:var(--navy)}
#gop .git{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 10px;background:var(--panel)}
#gop .git .t{display:flex;gap:10px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}
#gop .git .t b{font-size:15.5px}#gop .git .m{font-size:13px;color:var(--mute);margin-top:3px}
#gop .bd{display:inline-block;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:700;white-space:nowrap}
#gop .bd.c{background:#FFF4D6;color:#8A6200}#gop .bd.d{background:#E6F4EA;color:#1B7A3D}#gop .bd.k{background:#FDECEA;color:#B71C1C}
#gop .bd.cl{background:#E8EEFF;color:#1A3A7A;margin-left:4px}
#gop .gac{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#gop .gac .btn{padding:7px 12px;font-size:13.5px}
#gop .gcl{margin-top:10px;border-top:1px dashed var(--line);padding-top:10px}
#gop .gcl .chip{border:1px solid var(--gold);background:var(--soft);color:var(--ink);border-radius:999px;padding:4px 10px;font-size:12.5px;font-weight:600;font-family:inherit;cursor:pointer;margin:0 6px 6px 0}
#gop .btn.red{background:none;border:1px solid #f0b4b0;color:var(--red)!important}
#gop .gkq{margin-top:6px;font-size:13px;background:var(--soft);border-radius:10px;padding:6px 10px}`;
  document.head.appendChild(css);

  nav.insertAdjacentHTML('beforeend', `<button data-v="gop" title="Góp tài liệu cho thầy Phùng duyệt"><svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg><span>Góp tài liệu</span></button>`);
  main.insertAdjacentHTML('beforeend', `<section id="gop" hidden><h1>Góp tài liệu</h1>
    <p class="sub">Thầy cô góp đề thi, đề cương, chuyên đề, phiếu bài tập… (Word, PDF, ảnh, PowerPoint, zip). Tài liệu hiện ngay ở danh sách dưới với trạng thái <b>Chưa duyệt</b>; thầy Phùng xem và duyệt để đưa vào kho chung của App.</p>
    <div class="card"><h2><span class="step">1</span>Tải tài liệu lên</h2>
      <div class="gup" id="gopPick" role="button" tabindex="0"><b>📤 Bấm để chọn file – hoặc kéo thả vào đây</b><br><span class="hint">Chọn được nhiều file cùng lúc · tối đa 20 MB mỗi file</span></div>
      <input type="file" id="gopF" multiple hidden accept=".doc,.docx,.pdf,.png,.jpg,.jpeg,.webp,.heic,.zip,.rar,.ppt,.pptx,.rtf,.odt,.tex,.txt,.xlsx">
      <div id="gopForm" hidden>
        <div class="gfl" id="gopDs"></div>
        <div class="grow"><div id="gopTenW"><label class="gl" for="gopTen">Tên tài liệu</label><input class="gi" id="gopTen" maxlength="160" placeholder="VD: Đề thi thử TN THPT Sở Quảng Ninh lần 1"></div></div>
        <div class="grow"><div><label class="gl" for="gopLop">Lớp</label><select class="gi" id="gopLop"><option value="">— Chọn lớp —</option>${[12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(l => `<option>${l}</option>`).join('')}<option value="Nhiều lớp">Nhiều lớp</option></select></div>
          <div><label class="gl" for="gopLoai">Loại tài liệu</label><select class="gi" id="gopLoai">${LOAI.map(x => `<option>${x}</option>`).join('')}</select></div></div>
        <div class="grow"><div><label class="gl" for="gopGhi">Ghi chú cho thầy Phùng (không bắt buộc)</label><textarea class="gi" id="gopGhi" maxlength="500" placeholder="VD: đề có đáp án ở cuối file, câu 48–50 rất hay…"></textarea></div></div>
        <div class="grow"><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold" type="button" id="gopGo">📤 Gửi góp tài liệu</button><button class="btn ghost" type="button" id="gopHuy">Huỷ</button></div></div>
      </div>
      <p class="hint" id="gopSt" style="margin:10px 0 0"></p></div>
    <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><h2 style="margin:0" id="gopH">📚 Tài liệu thầy cô đã góp</h2><button class="btn ghost" type="button" id="gopRe">↻ Tải lại</button></div>
      <div id="gopL" style="margin-top:12px"><p class="hint">Đang tải…</p></div></div></section>`);
  A.VIEWS.push('gop');
  const $g = s => document.querySelector('#gop ' + s);

  /* ---------- tải lên ---------- */
  let F = [];
  const veChon = () => {
    $g('#gopForm').hidden = !F.length;
    $g('#gopDs').innerHTML = F.map((f, i) => `<div><span>📄 ${E(f.name)} <small class="hint">(${(f.size / 1048576).toFixed(f.size > 1048576 ? 1 : 2)} MB)</small></span><button class="btn ghost" type="button" data-gbo="${i}" style="padding:2px 10px">✕</button></div>`).join('');
    $g('#gopTenW').hidden = F.length > 1;
    if (F.length === 1 && !$g('#gopTen').value) $g('#gopTen').value = F[0].name.replace(/\.\w+$/, '').replace(/[_]+/g, ' ');
    const m = (F[0] && F[0].name.match(/(?:lop|lớp|toan|toán)\s*_?(\d{1,2})\b/i)); if (m && !$g('#gopLop').value && +m[1] >= 1 && +m[1] <= 12) $g('#gopLop').value = m[1];
  };
  const them = list => {
    const moi = [...(list || [])].filter(Boolean), qua = moi.filter(f => f.size > 20 * 1048576);
    if (qua.length) tb('File quá 20 MB: ' + qua.map(f => f.name).join(', ') + ' – thầy cô nén hoặc tách file nhé.', 5000);
    F = F.concat(moi.filter(f => f.size <= 20 * 1048576 && f.size > 0)).slice(0, 20); veChon();
  };
  $g('#gopPick').onclick = () => $g('#gopF').click();
  $g('#gopPick').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $g('#gopF').click(); } };
  $g('#gopF').onchange = e => { them(e.target.files); e.target.value = ''; };
  const dz = $g('#gopPick');
  ['dragenter', 'dragover'].forEach(t => dz.addEventListener(t, e => { e.preventDefault(); dz.classList.add('keo'); }));
  ['dragleave', 'drop'].forEach(t => dz.addEventListener(t, e => { e.preventDefault(); dz.classList.remove('keo'); }));
  dz.addEventListener('drop', e => them(e.dataTransfer && e.dataTransfer.files));
  $g('#gopDs').onclick = e => { const b = e.target.closest('[data-gbo]'); if (b) { F.splice(+b.dataset.gbo, 1); veChon(); } };
  $g('#gopHuy').onclick = () => { F = []; $g('#gopTen').value = ''; veChon(); $g('#gopSt').textContent = ''; };
  $g('#gopGo').onclick = async () => {
    if (!F.length || S.busy) return;
    if (!tk()) { $g('#gopSt').innerHTML = '<b style="color:var(--red)">Thầy cô đăng nhập Gmail thành viên (hoặc đăng ký dùng thử) ở thanh bên trái rồi góp tài liệu nhé.</b>'; return; }
    const lop = $g('#gopLop').value, loai = $g('#gopLoai').value, ghi = $g('#gopGhi').value.trim(), ten1 = $g('#gopTen').value.trim();
    if (!lop) { tb('Thầy cô chọn lớp giúp em nhé'); $g('#gopLop').focus(); return; }
    S.busy = true; $g('#gopGo').disabled = true; let ok = 0; const loi = [];
    let gv = {}; try { const g = A.GVx ? A.GVx() : (A.GV && A.GV()); if (g) gv = { ten: g.ten && g.ten !== 'Nguyễn Văn A' ? g.ten : '', sdt: g.sdt && g.sdt !== '0900.000.000' ? g.sdt : '', dv: g.dv || '' }; } catch (e) { }
    for (let i = 0; i < F.length; i++) {
      const f = F[i];
      $g('#gopSt').innerHTML = `<span class="busy"></span> Đang gửi <b>${i + 1}/${F.length}</b>: ${E(f.name)}…`;
      try {
        const j = await post({ a: 'gtl_gui', fn: f.name, ten: F.length === 1 && ten1 ? ten1 : f.name.replace(/\.\w+$/, '').replace(/[_]+/g, ' '), lop, loai, ghi, gv, f: b64(new Uint8Array(await f.arrayBuffer())) });
        if (j && j.ok) ok++; else { loi.push(f.name + ': ' + ((j && j.loi) || 'lỗi')); if (j && j.het) break; }
      } catch (e) { loi.push(f.name + ': mạng chập chờn'); }
    }
    S.busy = false; $g('#gopGo').disabled = false;
    $g('#gopSt').innerHTML = (ok ? `✅ Đã góp <b>${ok}</b> tài liệu – đang chờ thầy Phùng duyệt. Cảm ơn thầy cô! 💛` : '') + (loi.length ? `<br><b style="color:var(--red)">Chưa gửi được:</b> ${E(loi.join(' · '))}` : '');
    if (ok) { F = []; $g('#gopTen').value = ''; $g('#gopGhi').value = ''; veChon(); tai(); }
  };

  /* ---------- danh sách ---------- */
  const ttCls = t => /Đã duyệt/.test(t) ? 'd' : /Không/.test(t) ? 'k' : 'c';
  const ttTen = t => /Đã duyệt/.test(t) ? '✅ Đã duyệt' : /Không/.test(t) ? '✖ Không dùng' : '🟡 Chưa duyệt';
  const lenhClaude = x => `Xử lý tài liệu góp ${x.ma} (App Giáo viên → Góp tài liệu).\nTài liệu: ${x.tl}${x.lop ? ' – Toán ' + x.lop : ''} – ${x.loai} – file "${x.fn}" (Drive id ${x.fid}).\nLệnh của thầy: ${x.lenh || '(chưa ghi lệnh)'}\n(Nguồn: Sheet ${SHEET}, tab GopTaiLieu.)`;
  async function tai() {
    const L = $g('#gopL');
    if (!tk()) { L.innerHTML = `<p class="hint">Thầy cô <b>đăng nhập Gmail thành viên</b> (hoặc đăng ký dùng thử 1 tuần) để góp tài liệu và xem các tài liệu đã góp.</p>`; return; }
    if (!S.ds) L.innerHTML = '<p class="hint">⏳ Đang tải…</p>';
    let j = null; try { j = await post({ a: 'gtl_ds' }); } catch (e) { }
    if (!j || !j.ok) { L.innerHTML = `<p class="hint" style="color:var(--red)">${E((j && j.loi) || 'Mạng chập chờn – bấm ↻ Tải lại nhé.')}</p>`; return; }
    S.ds = j.ds || []; S.admin = !!j.admin; ve();
  }
  function ve() {
    const L = $g('#gopL'), ds = S.ds || [];
    $g('#gopH').textContent = S.admin ? `📚 Tài liệu giáo viên góp (${ds.length})` : `📚 Tài liệu thầy cô đã góp (${ds.length})`;
    const dem = { c: 0, d: 0, k: 0, cl: 0 }; ds.forEach(x => { dem[ttCls(x.tt)]++; if (/Chờ|đang làm/.test(x.cl)) dem.cl++; });
    const loc = x => S.loc === 'tat' || (S.loc === 'cl' ? /Chờ|đang làm/.test(x.cl) : ttCls(x.tt) === S.loc);
    const hien = ds.filter(loc);
    L.innerHTML = (S.admin ? `<div class="gloc">${[['tat', 'Tất cả ' + ds.length], ['c', '🟡 Chưa duyệt ' + dem.c], ['d', '✅ Đã duyệt ' + dem.d], ['k', '✖ Không dùng ' + dem.k], ['cl', '🤖 Chờ Claude ' + dem.cl]]
      .map(([k, t]) => `<button type="button" data-gloc="${k}" aria-pressed="${S.loc === k}">${t}</button>`).join('')}</div>` : '')
      + (hien.length ? hien.map(x => item(x)).join('') : `<p class="hint">${ds.length ? 'Không có tài liệu nào ở mục này.' : 'Chưa có tài liệu nào. Thầy cô bấm ô vàng ở trên để góp tài liệu đầu tiên nhé!'}</p>`);
  }
  function item(x) {
    const ad = S.admin;
    return `<div class="git" data-gma="${E(x.ma)}"><div class="t"><div><b>${E(x.tl)}</b>
        <div class="m">${x.lop ? 'Lớp ' + E(x.lop) + ' · ' : ''}${E(x.loai)} · 📄 ${E(x.fn)}${x.kb ? ' · ' + (x.kb > 1024 ? (x.kb / 1024).toFixed(1) + ' MB' : x.kb + ' KB') : ''} · góp lúc ${ngay(x.t)} · mã ${E(x.ma)}</div>
        ${ad ? `<div class="m">👤 <b>${E(x.ten || '(chưa ghi tên)')}</b> · ${E(x.g)}${x.sdt ? ' · ' + E(x.sdt) : ''}${x.dv ? ' · ' + E(x.dv) : ''}</div>` : ''}
        ${x.ghi ? `<div class="m">💬 ${E(x.ghi)}</div>` : ''}</div>
        <div><span class="bd ${ttCls(x.tt)}">${ttTen(x.tt)}</span>${x.cl ? `<span class="bd cl">🤖 ${E(x.cl)}</span>` : ''}</div></div>
      ${x.kq ? `<div class="gkq">📌 Kết quả: ${E(x.kq)}</div>` : ''}
      ${ad ? `<div class="gac">${x.link ? `<a class="btn gold" href="${E(x.link)}" target="_blank" rel="noopener">👁 Xem file</a>` : ''}
        ${/Đã duyệt/.test(x.tt) ? `<button class="btn ghost" type="button" data-gtt="Chưa duyệt">↩ Bỏ duyệt</button>` : `<button class="btn gold" type="button" data-gtt="Đã duyệt">✔ Duyệt</button>`}
        ${/Không/.test(x.tt) ? '' : `<button class="btn ghost" type="button" data-gtt="Không dùng">✖ Không dùng</button>`}
        <button class="btn ghost" type="button" data-gcl>🤖 Lệnh cho Claude</button>
        <button class="btn red" type="button" data-gxoa>🗑 Xoá</button></div>
      <div class="gcl" ${S.mo[x.ma] ? '' : 'hidden'}><label class="gl">🤖 Lệnh cho Claude – thầy muốn xử lý tài liệu này thế nào?</label>
        <div>${MAU.map(m => `<button type="button" class="chip" data-gmau="${E(m)}">${E(m)}</button>`).join('')}</div>
        <textarea class="gi" data-glenh maxlength="1500" placeholder="VD: Chỉ lấy câu vận dụng cao, giải chi tiết, lên kho + App + game">${E(x.lenh)}</textarea>
        <div class="gac"><button class="btn gold" type="button" data-gluu>💾 Lưu lệnh vào hàng chờ Claude</button><button class="btn" type="button" data-ggui>🤖 Lưu + mở Claude</button><button class="btn ghost" type="button" data-gchep>📋 Chép lệnh</button>
          ${x.cl ? `<button class="btn ghost" type="button" data-gclxong>${/xong/.test(x.cl) ? '↩ Chờ Claude lại' : '✔ Đánh dấu Claude đã xong'}</button>` : ''}</div>
        <p class="hint" style="margin:6px 0 0">Lệnh lưu ở hàng chờ: thầy nhắn Claude <b>“Xử lý tài liệu góp”</b> là Claude làm hết các tài liệu đang chờ theo đúng lệnh. Nút <b>🤖 Lưu + mở Claude</b> mở luôn Claude với lệnh soạn sẵn.</p></div>` : ''}</div>`;
  }
  async function sua(ma, o, nut) {
    if (nut) nut.disabled = true;
    let j = null; try { j = await post(Object.assign({ a: 'gtl_sua', ma }, o)); } catch (e) { }
    if (nut) nut.disabled = false;
    if (!j || !j.ok) { tb((j && j.loi) || 'Mạng chập chờn – bấm lại nhé'); return null; }
    if (j.xoa) S.ds = S.ds.filter(x => x.ma !== ma); else if (j.it) S.ds = S.ds.map(x => x.ma === ma ? j.it : x);
    ve(); return j;
  }
  const chep = async t => { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (er) { } a.remove(); if (!ok) prompt('Sao chép lệnh:', t); return ok; } };
  $g('#gopL').addEventListener('click', async e => {
    const lc = e.target.closest('[data-gloc]'); if (lc) { S.loc = lc.dataset.gloc; ve(); return; }
    const it = e.target.closest('[data-gma]'); if (!it) return; const ma = it.dataset.gma, x = (S.ds || []).find(z => z.ma === ma); if (!x) return;
    const b = e.target.closest('button'); if (!b) return;
    const ta = it.querySelector('[data-glenh]'), lenh = ta ? ta.value.trim() : '';
    if (b.dataset.gtt) { const j = await sua(ma, { tt: b.dataset.gtt }, b); if (j) tb(b.dataset.gtt === 'Đã duyệt' ? '✔ Đã duyệt' : '✔ Đã lưu'); return; }
    if (b.hasAttribute('data-gxoa')) { if (confirm(`Xoá tài liệu "${x.tl}" (${x.fn})?\nFile sẽ chuyển vào thùng rác Google Drive của thầy.`)) { if (await sua(ma, { xoa: 1 }, b)) tb('🗑 Đã xoá'); } return; }
    if (b.hasAttribute('data-gcl')) { S.mo[ma] = !S.mo[ma]; ve(); const t2 = document.querySelector(`#gop [data-gma="${ma}"] [data-glenh]`); if (t2 && S.mo[ma]) t2.focus(); return; }
    if (b.dataset.gmau) { if (ta) { ta.value = b.dataset.gmau; ta.focus(); } return; }
    if (b.hasAttribute('data-gluu')) { if (!lenh) { tb('Thầy gõ lệnh trước nhé'); ta.focus(); return; } if (await sua(ma, { lenh }, b)) tb('💾 Đã lưu vào hàng chờ – thầy nhắn Claude "Xử lý tài liệu góp" là xong'); return; }
    if (b.hasAttribute('data-ggui')) {
      if (!lenh) { tb('Thầy gõ lệnh trước nhé'); ta.focus(); return; }
      const w = window.open('about:blank', '_blank');                       // mở tab ngay lúc bấm (tránh bị chặn cửa sổ bật lên)
      const j = await sua(ma, { lenh }, b); const it2 = j && j.it ? j.it : Object.assign({}, x, { lenh });
      const txt = lenhClaude(it2); await chep(txt);
      const u = 'https://claude.ai/new?q=' + encodeURIComponent(txt);
      if (w) w.location.href = u; else location.href = u;
      tb('🤖 Đã mở Claude với lệnh soạn sẵn (lệnh cũng đã chép – nếu Claude chưa hiện chữ, thầy dán vào là được)', 6000); return;
    }
    if (b.hasAttribute('data-gchep')) { const ok = await chep(lenhClaude(Object.assign({}, x, { lenh: lenh || x.lenh }))); if (ok) tb('📋 Đã chép lệnh – dán vào Claude là xong'); return; }
    if (b.hasAttribute('data-gclxong')) { await sua(ma, { cl: /xong/.test(x.cl) ? 'Chờ Claude' : 'Claude đã xong' }, b); return; }
  });
  $g('#gopRe').onclick = () => tai();

  /* vẽ khi mở mục */
  const sec = document.getElementById('gop');
  new MutationObserver(() => { if (!sec.hidden && !sec.dataset.mo) { sec.dataset.mo = 1; tai(); } if (sec.hidden) delete sec.dataset.mo; }).observe(sec, { attributes: true, attributeFilter: ['hidden'] });
  if (location.hash === '#gop') setTimeout(() => A.show('gop'), 0);
})();
