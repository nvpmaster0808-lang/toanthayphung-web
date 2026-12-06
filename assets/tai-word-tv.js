/* =====================================================================
   TẢI FILE WORD TRÊN WEB CHO THÀNH VIÊN – toanthayphung.vn (bản 171, 01/12/2026)
   • Bấm nút "⬇ Đề / Đáp án / Dãn dòng" (khung 📥 Thành viên tải từng file Word):
       – Đã đăng nhập App Giáo viên bằng Gmail thành viên (cùng trình duyệt) → tải thẳng file Word, không cần Google Drive.
       – Chưa đăng nhập → hiện ô "Nhập Gmail thành viên" (một lần là xong cho cả web lẫn App).
   • Thành viên KHÔNG vào được cả kho Word: vào bài nào tải Word bài đó (từng file, hoặc nút "Tải cả bộ Word của bài này" → 1 file .zip).
     Nút "📂 Mở kho Word" cũ được ẩn đi.
   • Gmail thành viên = Gmail có trong tab ThanhVien (Sheet "Dùng thử App Giáo viên") còn hạn,
     hoặc đã đóng tiền ở tab "Thành viên Word". Máy chủ kiểm tra file nằm trong kho Word mới cho tải.
   ===================================================================== */
(function () {
  'use strict';
  if (typeof document === 'undefined' || window.__taiWordTV) return; window.__taiWordTV = 1;
  var API = 'https://script.google.com/macros/s/AKfycbzHEm_9kknwIUnZmxkwsy8iRltVT3ZY3H-Yv4_N49uKr5C8HTpEDzxEk_n7sHjPKK_U/exec';
  var KTV = 'gvapp_tv', ZALO = 'https://zalo.me/0365201693';
  var GM = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function ld(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function sv(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function phien() { var t = ld(KTV); return t && t.tv && t.email && t.tk ? t : null; }
  function maMay() {                                       // dùng chung mã máy với App Giáo viên (cookie gvapp_id)
    var m = document.cookie.match(/(?:^|; )gvapp_id=(M[A-Z0-9]{6,10})/); if (m) return m[1];
    var a = ld('gvapp_may'); if (/^M[A-Z0-9]{6,10}$/.test(a.id || '')) return a.id;
    var id = 'M'; for (var i = 0; i < 7; i++) id += '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 32)];
    try { document.cookie = 'gvapp_id=' + id + '; max-age=' + (5 * 365 * 864e2) + '; path=/; SameSite=Lax; Secure'; } catch (e) { }
    return id;
  }
  function post(o) { return fetch(API, { method: 'POST', redirect: 'follow', body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }

  var css = '.tw-ov{position:fixed;inset:0;z-index:10050;background:rgba(6,16,40,.72);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.tw-md{width:100%;max-width:430px;background:#fffdf6;color:#0E2452;border-radius:18px;border:2px solid #C9A227;box-shadow:0 0 0 5px rgba(14,36,82,.9),0 24px 60px rgba(0,0,0,.45);padding:22px;font:15px/1.5 "Be Vietnam Pro",system-ui,sans-serif}' +
    '.tw-md .tw-h{margin:0 0 4px;text-align:center;font:800 17px/1.35 "Be Vietnam Pro",system-ui,sans-serif}.tw-md .sub{margin:0 0 10px;text-align:center;color:#6b5a1e;font-size:13.5px}' +
    '.tw-md label{display:block;font-weight:700;font-size:13.5px;margin:8px 0 4px}.tw-md input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #c9b46a;border-radius:10px;font:15px "Be Vietnam Pro",system-ui,sans-serif}' +
    '.tw-md .err{color:#C00000;font-weight:700;font-size:13.5px;min-height:1.2em;margin:8px 0 0;text-align:center}.tw-md .ok{color:#0a7a3d}' +
    '.tw-acts{display:flex;gap:10px;margin-top:12px}.tw-b{flex:1;display:inline-flex;align-items:center;justify-content:center;padding:11px 14px;border-radius:12px;border:1px solid #8a6a14;cursor:pointer;font:800 14.5px "Be Vietnam Pro",system-ui,sans-serif;text-decoration:none!important;' +
    'background:linear-gradient(180deg,#fff3c4 0%,#f1d27a 38%,#d4af37 72%,#b88d22 100%);color:#0b1f3a!important;box-shadow:0 4px 0 #7a5c10}.tw-b.gh{background:#fff;border-color:#c9b46a;box-shadow:0 3px 0 #c9b46a}' +
    '.tw-tb{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:10040;max-width:min(520px,calc(100vw - 24px));background:#0E2452;color:#fff;border:2px solid #C9A227;border-radius:14px;padding:11px 16px;font:14.5px/1.45 "Be Vietnam Pro",system-ui,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.4)}' +
    '.gw-f1.tw-dang,.tw-bo.tw-dang{opacity:.6;pointer-events:none}' +
    '.gw-files .tw-bo{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;box-sizing:border-box;margin:8px 0 4px;padding:11px 14px;border-radius:12px;border:1px solid #8a6a14;cursor:pointer;' +
    'font:800 14.5px "Be Vietnam Pro",system-ui,sans-serif;background:linear-gradient(180deg,#fff3c4 0%,#f1d27a 38%,#d4af37 72%,#b88d22 100%);color:#0b1f3a;box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 4px 0 #7a5c10;transform:translateY(-2px)}' +
    '.gw-files .tw-bo:active{transform:translateY(2px);box-shadow:0 0 0 #7a5c10}';
  function addCss() { if (document.getElementById('twcss')) return; var st = document.createElement('style'); st.id = 'twcss'; st.textContent = css; document.head.appendChild(st); }
  function dong() { var o = document.getElementById('twov'); if (o) o.remove(); }
  var tT = 0;
  function bao(m, ms) { addCss(); var d = document.getElementById('twtb'); if (!d) { d = document.createElement('div'); d.id = 'twtb'; d.className = 'tw-tb'; document.body.appendChild(d); }
    d.innerHTML = m; clearTimeout(tT); if (ms !== 0) tT = setTimeout(function () { d.remove(); }, ms || 6000); }

  function hoiGmail(sau) {
    addCss(); dong();
    var ov = document.createElement('div'); ov.className = 'tw-ov'; ov.id = 'twov';
    ov.innerHTML = '<div class="tw-md" role="dialog" aria-modal="true"><div class="tw-h">👑 THÀNH VIÊN TẢI BẢN WORD</div>' +
      '<p class="sub">Thầy/cô nhập <b>Gmail thành viên + mật khẩu</b> (đã gửi về Gmail đó) là tải được bản Word.<br>Đăng nhập 1 lần trên máy này, App Giáo viên cũng tự đăng nhập luôn.</p>' +
      '<label for="twg">Gmail thành viên</label><input id="twg" type="email" inputmode="email" autocomplete="username" placeholder="tencogiao@gmail.com">' +
      '<label for="twm">Mật khẩu</label><input id="twm" type="password" autocomplete="current-password" placeholder="8 ký tự trong thư gửi về Gmail">' +
      '<p style="margin:6px 0 0;font-size:13px"><a href="#" id="twquen">Quên / đổi mật khẩu? Gửi mật khẩu mới về Gmail</a></p>' +
      '<p class="err" id="twe"></p><div class="tw-acts"><button class="tw-b" type="button" id="twgo">Đăng nhập &amp; tải</button><button class="tw-b gh" type="button" data-x>Đóng</button></div>' +
      '<p style="text-align:center;margin:12px 0 0;font-size:13px">Chưa là thành viên? <a href="#goi-word" data-gw-open>Đăng ký gói 500k/năm</a> · <a href="' + ZALO + '" target="_blank" rel="noopener">Zalo 0365.201.693</a></p></div>';
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-x]')) dong(); if (e.target.closest('[data-gw-open]')) dong(); });
    document.body.appendChild(ov);
    var inp = ov.querySelector('#twg'), pw = ov.querySelector('#twm'), e = ov.querySelector('#twe'), go = ov.querySelector('#twgo');
    ov.querySelector('#twquen').onclick = function (ev) { ev.preventDefault(); var g = inp.value.trim().toLowerCase();
      if (!GM.test(g)) { e.className = 'err'; e.textContent = 'Thầy/cô nhập Gmail thành viên trước.'; inp.focus(); return; }
      if (!confirm('Tạo mật khẩu MỚI cho ' + g + ' và gửi về Gmail này? Mật khẩu cũ sẽ không dùng được nữa.')) return;
      e.className = 'err'; e.textContent = 'Đang gửi…';
      post({ a: 'tv_mk', email: g, may: maMay() }).then(function (j) { e.className = j.ok ? 'err ok' : 'err'; e.textContent = j.ok ? '✅ Đã gửi mật khẩu mới về Gmail ' + (j.gm || g) + '. Thầy/cô mở Gmail lấy mật khẩu rồi nhập vào ô trên.' : (j.loi || 'Chưa gửi được.'); })
        .catch(function () { e.textContent = 'Mạng chậm – thầy/cô thử lại.'; }); };
    var ap = ld('gvapp_dk'); if (ap.email) inp.value = ap.email;
    function vao() {
      var g = inp.value.trim().toLowerCase(), mk = pw.value.trim();
      if (!GM.test(g)) { e.className = 'err'; e.textContent = 'Thầy/cô nhập đúng Gmail (vd tencogiao@gmail.com).'; return; }
      if (!mk) { e.className = 'err'; e.textContent = 'Thầy/cô nhập mật khẩu (trong thư gửi về Gmail thành viên).'; pw.focus(); return; }
      go.disabled = true; e.className = 'err'; e.textContent = 'Đang kiểm tra…';
      post({ a: 'tv_dn', email: g, mk: mk, may: maMay(), loai: (function () { var u = navigator.userAgent || '', tp = navigator.maxTouchPoints || 0; return (/iPad/.test(u) || (/Macintosh/.test(u) && tp > 1) || (/Android/.test(u) && !/Mobile/.test(u)) || /Tablet|Kindle|Silk/.test(u)) ? 'mtb' : /iPhone|iPod|Android|Mobile/.test(u) ? 'dt' : 'mt'; })(), tb: (navigator.userAgent || '').replace(/^.*?\(([^)]*)\).*$/, '$1').slice(0, 60) + ' · web' }).then(function (j) {
        if (!j.ok) { e.textContent = j.loi || 'Chưa đăng nhập được.'; go.disabled = false; return; }
        sv(KTV, { email: j.email, tv: true, tk: j.tk, at: Date.now(), het: j.het || '', con: j.con });
        e.className = 'err ok'; e.textContent = '✅ Đăng nhập thành công' + (j.het ? ' (hạn dùng đến ' + j.het + ')' : '') + ' – đang tải file…';
        setTimeout(function () { dong(); sau(); }, 500);
      }).catch(function () { e.textContent = 'Mạng chậm – thầy/cô thử lại.'; go.disabled = false; });
    }
    go.onclick = vao; [inp, pw].forEach(function (x) { x.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') vao(); }); });
    setTimeout(function () { inp.focus(); }, 50);
  }

  function luuFile(j) {
    var bin = atob(j.b64), u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    var url = URL.createObjectURL(new Blob([u8], { type: j.mime || 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }));
    var a = document.createElement('a'); a.href = url; a.download = j.ten || 'tai-lieu.docx'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 4000);
  }
  function idCua(a) { var m = a.href.match(/[?&]id=([\w-]{20,})/) || a.href.match(/\/d\/([\w-]{20,})/); return m ? m[1] : ''; }
  function tenBai() { var h = document.querySelector('h1'); return (h && h.textContent.trim()) || document.title.replace(/\s*[|–-].*$/, '') || 'Bo_Word'; }
  function taiBo(box, nut) {
    var ids = [].map.call(box.querySelectorAll('a.gw-f1[href*="drive.google.com"]'), idCua).filter(Boolean);
    var t = phien(); if (!t) { hoiGmail(function () { taiBo(box, nut); }); return; }
    nut.classList.add('tw-dang'); bao('⏳ Đang gom ' + ids.length + ' file Word của bài thành 1 file .zip…', 0);
    post({ a: 'tv_word_bo', email: t.email, tk: t.tk, ids: ids, ten: tenBai(), may: maMay() }).then(function (j) {
      nut.classList.remove('tw-dang');
      if (j.ok) { luuFile(j); bao('✅ Đã tải <b>' + esc(j.ten) + '</b>'); return; }
      if (j.het) { try { localStorage.removeItem(KTV); } catch (e) { } hoiGmail(function () { taiBo(box, nut); }); return; }
      bao('⚠️ ' + esc(j.loi || 'Chưa tải được.'), 9000);
    }).catch(function () { nut.classList.remove('tw-dang'); bao('Mạng chậm – thầy/cô bấm tải lại nhé.'); });
  }
  // Ẩn "Mở kho Word" (thành viên không vào cả kho) + thêm nút "Tải cả bộ Word của bài này"
  var KHO = '1E3FRZsafEWpZwH6dELT3VE1_dRIHR74f';
  function sua() {
    if (document.querySelector('.gw-files')) addCss();
    document.querySelectorAll('.gw-gia small').forEach(function (x) { if (/kho Word/.test(x.textContent)) x.textContent = x.textContent.replace(/toàn bộ kho Word|toàn bộ kho/, 'Word của mọi bài'); });
    document.querySelectorAll('a[href*="' + KHO + '"]').forEach(function (a) { a.style.display = 'none'; });
    document.querySelectorAll('.gw-box li').forEach(function (li) { if (/kho Word theo lớp/i.test(li.textContent)) li.textContent = 'Vào bài nào tải Word bài đó: Đề · Đáp án · Dãn dòng, hoặc cả bộ 1 lần'; });
    document.querySelectorAll('.gw-files').forEach(function (box) {
      if (box.querySelector('.tw-bo') || box.querySelectorAll('a.gw-f1').length < 2) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tw-bo'; b.textContent = '📦 Tải cả bộ Word của bài này (' + box.querySelectorAll('a.gw-f1').length + ' file)';
      b.onclick = function () { taiBo(box, b); };
      var ft = box.querySelector('.gw-ft'); if (ft && ft.nextSibling) box.insertBefore(b, ft.nextSibling); else box.appendChild(b);
    });
  }
  var sT; new MutationObserver(function () { clearTimeout(sT); sT = setTimeout(sua, 80); }).observe(document.documentElement, { childList: true, subtree: true });
  sua();
  function tai(id, nut) {
    var t = phien(); if (!t) { hoiGmail(function () { tai(id, nut); }); return; }
    nut && nut.classList.add('tw-dang'); bao('⏳ Đang tải file Word…', 0);
    post({ a: 'tv_word', email: t.email, tk: t.tk, id: id, may: maMay() }).then(function (j) {
      nut && nut.classList.remove('tw-dang');
      if (j.ok) { luuFile(j); bao('✅ Đã tải <b>' + esc(j.ten) + '</b>'); return; }
      if (j.het) { try { localStorage.removeItem(KTV); } catch (e) { } bao(esc(j.loi), 3000); hoiGmail(function () { tai(id, nut); }); return; }
      if (j.link) { window.open(j.link, '_blank', 'noopener'); bao(esc(j.loi)); return; }
      bao('⚠️ ' + esc(j.loi || 'Chưa tải được file.') + ' Thầy/cô nhắn Zalo 0365.201.693 giúp em nhé.', 9000);
    }).catch(function () { nut && nut.classList.remove('tw-dang'); bao('Mạng chậm – thầy/cô bấm tải lại nhé.'); });
  }
  // bắt nút tải Word của khung thành viên (goi-word.js) – trước khi trình duyệt mở Google Drive
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.gw-f1[href*="drive.google.com"]'); if (!a) return;
    var id = idCua(a); if (!id) return;
    e.preventDefault(); e.stopImmediatePropagation(); tai(id, a);
  }, true);
  window.TAI_WORD_TV = { tai: tai, dangNhap: function () { hoiGmail(function () { bao('✅ Đã đăng nhập thành viên – bấm nút Word để tải.'); }); } };
})();
