/* =====================================================================
   APP GIÁO VIÊN – "CÔNG VIỆC CẦN XỬ LÝ" (bản 344, 11/12/2026) – chỉ tài khoản admin (thầy Phùng)
   • Nơi gom các ma trận + bản đặc tả giáo viên tải lên mà kho CHƯA ĐỦ câu (app tự đề xuất) và các yêu cầu
     🚨 LIÊN HỆ KHẨN CẤP (kèm Gmail báo thầy, link thẳng /app/?cv=MÃ#congviec mở đúng công việc).
   • Mỗi công việc: file gốc giáo viên tải (Drive), tóm tắt phần còn thiếu (theo bài · hình thức · mức độ · yêu cầu cần đạt),
     🤖 Giao Claude soạn bổ sung (mở Claude với lệnh soạn sẵn – skill bo-sung-ma-tran-dac-ta), 🔄 Mở ma trận (soạn thử),
     ✅ Đã bổ sung – báo giáo viên (Gmail giáo viên có nút 🔄 Soạn lại), ✖ Không xử lý.
   Máy chủ: AppsScript_DungThuApp.gs (mtb_ds / mtb_sua / mtb_lay), tab "MaTranBoSung" của Sheet "Dùng thử App Giáo viên".
   ===================================================================== */
(function () {
  'use strict';
  const nav = document.getElementById('nav'), main = document.getElementById('view'), A = window.__app || {};
  if (!nav || !main || !Array.isArray(A.VIEWS) || !A.API_ONL || typeof A.laAdmin !== 'function') return;
  if (!A.laAdmin()) { const t = setInterval(() => { if (A.laAdmin()) { clearInterval(t); mount(); } }, 3000); return; }   // thầy đăng nhập sau khi mở app
  mount();
  function mount() {
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tb = (m, ms) => { try { A.toast(m, ms); } catch (e) { alert(m); } };
  const tk = () => { try { return A.tlTk(); } catch (e) { return null; } };
  const post = o => fetch(A.API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify(Object.assign(o, tk() || {})) }).then(r => r.json());
  const SHEET = '19wvs6PCnFx8mds5L2GTtfWoaYq6XXSviPka0h78-f5o';
  const DANG = ['Chờ xử lý', 'Đã giao Claude', 'Claude đang soạn'];
  const S = { ds: null, loc: 'cho', mo: {}, hl: new URLSearchParams(location.search).get('cv') || '' };

  const css = document.createElement('style');
  css.textContent = `#congviec .cvloc{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}#congviec .cvloc button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600;font-family:inherit;cursor:pointer}
#congviec .cvloc button[aria-pressed=true]{background:var(--navy);color:#F1D27A;border-color:var(--navy)}
#congviec .cvi{border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:0 0 12px;background:var(--panel)}#congviec .cvi.khan{border:2px solid #B71C1C}#congviec .cvi.hl{box-shadow:0 0 0 4px rgba(201,162,39,.55)}
#congviec .cvi .t{display:flex;gap:10px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}#congviec .cvi .t b{font-size:15.5px}#congviec .cvi .m{font-size:13px;color:var(--mute);margin-top:3px}
#congviec .bd{display:inline-block;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:700;white-space:nowrap;margin-left:4px}#congviec .bd.c{background:#FFF4D6;color:#8A6200}#congviec .bd.d{background:#E6F4EA;color:#1B7A3D}#congviec .bd.k{background:#EEE;color:#555}#congviec .bd.cl{background:#E8EEFF;color:#1A3A7A}#congviec .bd.r{background:#B71C1C;color:#fff}
#congviec pre{white-space:pre-wrap;font-family:inherit;font-size:13px;line-height:1.55;background:var(--soft);border-radius:10px;padding:8px 10px;margin:8px 0 0;max-height:360px;overflow:auto}
#congviec .cvac{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#congviec .cvac .btn{padding:7px 12px;font-size:13.5px}
#congviec textarea{width:100%;box-sizing:border-box;min-height:54px;border:1px solid var(--line);border-radius:10px;padding:8px 10px;font:inherit;background:var(--panel);color:var(--ink);margin-top:8px}
#nav .cvn{display:inline-block;min-width:18px;padding:0 5px;border-radius:999px;background:#B71C1C;color:#fff;font-size:11px;font-weight:700;line-height:18px;margin-left:4px;text-align:center}`;
  document.head.appendChild(css);
  nav.insertAdjacentHTML('beforeend', `<button data-v="congviec" title="Công việc cần xử lý (chỉ admin)"><svg viewBox="0 0 24 24"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg><span>Công việc cần xử lý<span class="cvn" id="cvn" hidden></span></span></button>`);
  main.insertAdjacentHTML('beforeend', `<section id="congviec" hidden><h1>Công việc cần xử lý</h1>
    <p class="sub">Ma trận + bản đặc tả giáo viên tải lên mà kho <b>chưa đủ câu</b> (app tự đề xuất) và các yêu cầu <b style="color:#B71C1C">🚨 liên hệ khẩn cấp</b>. Thầy bấm <b>🤖 Giao Claude soạn bổ sung</b> – Claude soạn đúng phần thiếu theo yêu cầu cần đạt, nạp kho + App + game; xong bấm <b>✅ Đã bổ sung – báo giáo viên</b>, giáo viên nhận Gmail có nút <b>🔄 Soạn lại</b>.</p>
    <div class="card"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><div class="cvloc" id="cvloc"></div><button class="btn ghost" type="button" id="cvre">↻ Tải lại</button></div>
      <div id="cvL"><p class="hint">Đang tải…</p></div></div></section>`);
  A.VIEWS.push('congviec');
  const $c = s => document.querySelector('#congviec ' + s);
  const LOC = [['cho', 'Đang chờ'], ['khan', '🚨 Khẩn cấp'], ['xong', 'Đã bổ sung'], ['bo', 'Không xử lý'], ['tat', 'Tất cả']];
  const loc = x => S.loc === 'tat' ? true : S.loc === 'cho' ? DANG.includes(x.tt) : S.loc === 'khan' ? x.khan && DANG.includes(x.tt) : S.loc === 'xong' ? x.tt === 'Đã bổ sung' : x.tt === 'Không xử lý';
  const lenh = x => {
    const tom = String(x.tom || '').length > 2600 ? String(x.tom).slice(0, 2600) + '\n…(xem đủ ở cột tom_tat)' : String(x.tom || '');
    return `Bổ sung ma trận ${x.ma} (App Giáo viên → Công việc cần xử lý).\nĐề: ${x.ten} – Toán ${x.lop}${x.khan ? ' – 🚨 KHẨN CẤP' : ''} – giáo viên ${[x.ten_gv, x.g].filter(Boolean).join(' · ')}.\nFile gốc (Drive id): ${x.fids || '(không có)'} · dữ liệu ma trận (Drive id): ${x.fd}\nPhần cần bổ sung:\n${tom}\n(Nguồn: Sheet ${SHEET}, tab MaTranBoSung.)`;
  };
  async function tai() {
    const L = $c('#cvL');
    if (!tk()) { L.innerHTML = '<p class="hint">Thầy đăng nhập Gmail admin để xem công việc.</p>'; return; }
    let j = null; try { j = await post({ a: 'mtb_ds' }); } catch (e) { }
    if (!j || !j.ok) { L.innerHTML = `<p class="hint" style="color:var(--red)">${E((j && j.loi) || 'Mạng chập chờn – bấm ↻ Tải lại nhé.')}</p>`; return; }
    S.ds = j.ds || []; dem(); ve();
  }
  function dem() {
    const n = (S.ds || []).filter(x => DANG.includes(x.tt)).length, k = (S.ds || []).filter(x => x.khan && DANG.includes(x.tt)).length, el = document.getElementById('cvn'); if (el) { el.hidden = !n; el.textContent = n; }
    const sm = document.querySelector('#qhnav [data-gs="kho"]'); if (sm) { if (!sm.dataset.goc) sm.dataset.goc = sm.textContent; sm.innerHTML = n ? `${E(sm.dataset.goc)}<br><b style="color:${k ? '#FF8A80' : '#F1D27A'}">📮 ${n} việc cần xử lý${k ? ` · 🚨 ${k} khẩn` : ''}</b>` : E(sm.dataset.goc); }
  }
  function ve() {
    const ds = S.ds || [];
    $c('#cvloc').innerHTML = LOC.map(([k, t]) => `<button type="button" data-cl="${k}" aria-pressed="${S.loc === k}">${t} (${ds.filter(x => { const o = S.loc; S.loc = k; const r = loc(x); S.loc = o; return r; }).length})</button>`).join('');
    const v = ds.filter(loc);
    $c('#cvL').innerHTML = v.length ? v.map(item).join('') : '<p class="hint">Không có công việc nào ở mục này. 🎉</p>';
    if (S.hl) { const el = document.querySelector(`#congviec [data-ma="${S.hl}"]`); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
  }
  const ttCls = t => t === 'Đã bổ sung' ? 'd' : t === 'Không xử lý' ? 'k' : /Claude/.test(t) ? 'cl' : 'c';
  function item(x) {
    return `<div class="cvi${x.khan ? ' khan' : ''}${S.hl === x.ma ? ' hl' : ''}" data-ma="${E(x.ma)}"><div class="t"><div><b>${E(x.ma)} · ${E(x.ten)} – Toán ${E(x.lop)}</b>${x.khan ? '<span class="bd r">🚨 KHẨN CẤP</span>' : ''}<span class="bd ${ttCls(x.tt)}">${E(x.tt)}</span>
      <div class="m">${E(x.ngay)} · ${E([x.ten_gv, x.g, x.sdt, x.dv].filter(Boolean).join(' · '))}</div>
      <div class="m">Cần bổ sung: <b>${x.n} câu</b>${x.nyc ? ` + ${x.nyc} yêu cầu cần đạt chưa có câu khớp` : ''}${x.bao ? ' · ' + E(x.bao) : ''}</div></div>
      <div>${(x.links || []).map((u, i) => `<a class="btn ghost" style="padding:6px 10px;font-size:13px" href="${E(u)}" target="_blank" rel="noopener">👁 File gốc${x.links.length > 1 ? ' ' + (i + 1) : ''}</a>`).join(' ')}</div></div>
      <details${S.hl === x.ma || x.khan ? ' open' : ''}><summary class="hint" style="cursor:pointer;margin-top:6px">Phần cần bổ sung</summary><pre>${E(x.tom)}</pre></details>
      ${x.kq ? `<p class="hint" style="margin:6px 0 0"><b>Kết quả:</b> ${E(x.kq)}</p>` : ''}
      <textarea data-kq="${E(x.ma)}" placeholder="Ghi chú kết quả gửi giáo viên (vd: đã bổ sung 3 câu Đ–S ghép bài 1 + bài 2, 2 câu TLN Vận dụng bài 8)">${E(x.kq)}</textarea>
      <div class="cvac"><button class="btn gold" type="button" data-cv="claude" data-ma="${E(x.ma)}">🤖 Giao Claude soạn bổ sung</button><button class="btn ghost" type="button" data-cv="chep" data-ma="${E(x.ma)}">📋 Chép lệnh</button>
        <button class="btn ghost" type="button" data-cv="mo" data-ma="${E(x.ma)}">🔄 Mở ma trận (soạn thử)</button>
        <button class="btn" type="button" data-cv="xong" data-ma="${E(x.ma)}">✅ Đã bổ sung – báo giáo viên</button><button class="btn ghost" type="button" data-cv="bo" data-ma="${E(x.ma)}">✖ Không xử lý</button></div></div>`;
  }
  async function sua(ma, o, nut) {
    if (nut) nut.disabled = true; let j = null; try { j = await post(Object.assign({ a: 'mtb_sua', ma }, o)); } catch (e) { }
    if (nut) nut.disabled = false;
    if (!j || !j.ok) { tb((j && j.loi) || 'Mạng chập chờn – thầy bấm lại nhé.'); return null; }
    const i = S.ds.findIndex(x => x.ma === ma); if (i >= 0 && j.it) S.ds[i] = j.it; dem(); ve(); return j;
  }
  $c('#cvloc').addEventListener('click', e => { const b = e.target.closest('[data-cl]'); if (b) { S.loc = b.dataset.cl; ve(); } });
  $c('#cvre').onclick = tai;
  $c('#cvL').addEventListener('click', async e => {
    const b = e.target.closest('[data-cv]'); if (!b) return; const ma = b.dataset.ma, x = (S.ds || []).find(y => y.ma === ma); if (!x) return;
    const kq = (document.querySelector(`#congviec [data-kq="${ma}"]`) || {}).value || '';
    if (b.dataset.cv === 'chep' || b.dataset.cv === 'claude') {
      const txt = lenh(x); try { await navigator.clipboard.writeText(txt); } catch (er) { }
      if (b.dataset.cv === 'chep') { tb('📋 Đã chép lệnh – thầy dán vào Claude là xong.'); return; }
      await sua(ma, { tt: 'Đã giao Claude', lenh: txt }, b);
      window.open('https://claude.ai/new?q=' + encodeURIComponent(txt), '_blank', 'noopener');
      tb('🤖 Đã mở Claude với lệnh soạn sẵn (lệnh cũng đã chép – nếu Claude chưa hiện chữ, thầy dán vào là được).', 6000); return;
    }
    if (b.dataset.cv === 'mo') { location.href = location.pathname + '?mtl=' + encodeURIComponent(ma) + '#xuat'; return; }
    if (b.dataset.cv === 'xong') { const j = await sua(ma, { tt: 'Đã bổ sung', bao: 1, kq }, b); if (j) tb('✅ Đã đánh dấu bổ sung xong và gửi Gmail báo giáo viên (nút 🔄 Soạn lại).', 6000); return; }
    if (b.dataset.cv === 'bo') { if (!confirm('Đánh dấu "Không xử lý" công việc ' + ma + '?')) return; await sua(ma, { tt: 'Không xử lý', kq }, b); }
  });
  // mở thẳng từ Gmail: /app/?cv=MÃ#congviec
  const go = () => { A.show && A.show('congviec'); };
  if (S.hl) { S.loc = 'tat'; setTimeout(go, 0); }
  nav.addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.v === 'congviec') tai(); });
  tai(); setInterval(() => { if (document.visibilityState === 'visible') tai(); }, 300000);   // 5 phút cập nhật số việc
  }
})();
