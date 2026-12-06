/* BẢN 226 – KIỂM PHIÊN THÀNH VIÊN (App Công cụ, trang web dùng chung Gmail thành viên với App Giáo viên)
   Mỗi tài khoản: 1 điện thoại + 1 máy tính bảng + 1 máy tính. Máy khác CÙNG LOẠI đăng nhập → máy này tự thoát
   (kiểm mỗi 90 giây khi trang đang mở + ngay khi quay lại trang). */
(function () {
  'use strict';
  var API = 'https://script.google.com/macros/s/AKfycbzHEm_9kknwIUnZmxkwsy8iRltVT3ZY3H-Yv4_N49uKr5C8HTpEDzxEk_n7sHjPKK_U/exec';
  function ld(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function loai() { var u = navigator.userAgent || '', tp = navigator.maxTouchPoints || 0;
    if (/iPad/.test(u) || (/Macintosh/.test(u) && tp > 1) || (/Android/.test(u) && !/Mobile/.test(u)) || /Tablet|Kindle|Silk|PlayBook/.test(u)) return 'mtb';
    if (/iPhone|iPod|Android|Mobile|Windows Phone/.test(u)) return 'dt'; return 'mt'; }
  function may() { var m = document.cookie.match(/(?:^|; )gvapp_id=(M[A-Z0-9]{6,10})/); if (m) return m[1]; var a = ld('gvapp_may'); return /^M[A-Z0-9]{6,10}$/.test(a.id || '') ? a.id : ''; }
  window.TV_LOAI_MAY = loai;
  var luc = 0;
  function bao(t) { var d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;max-width:min(560px,calc(100vw - 24px));background:#0E2452;color:#fff;border:2px solid #C9A227;border-radius:16px;box-shadow:0 14px 40px rgba(0,0,0,.4);padding:12px 16px;font:14.5px/1.5 system-ui,sans-serif';
    d.textContent = '⚠ ' + t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 12000); }
  function kiem(nhanh) {
    var t = ld('gvapp_tv'), m = may(); if (!t.tv || !t.email || !t.tk || !m) return;
    if (Date.now() - luc < (nhanh ? 20e3 : 80e3)) return; luc = Date.now();
    fetch(API, { method: 'POST', redirect: 'follow', body: JSON.stringify({ a: 'tv_kt', email: t.email, tk: t.tk, may: m, loai: loai() }) })
      .then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.ok || j.tv) return;
        try { localStorage.removeItem('gvapp_tv'); } catch (e) { }
        bao(j.bi || 'Phiên đăng nhập thành viên đã hết – thầy/cô đăng nhập lại nhé.');
      }).catch(function () { });
  }
  setInterval(function () { if (document.visibilityState === 'visible') kiem(); }, 90e3);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') kiem(true); });
  setTimeout(function () { kiem(true); }, 3000);
})();
