/* =====================================================================
   NÚT "QUAY LẠI BÀI ĐỌC" – toanthayphung.vn (bản 147, 30/11/2026)
   • Trong bài viết (/bai-viet/...), mỗi link có thuộc tính data-ve: bấm vào → nhớ bài đang đọc + đoạn đang đọc.
   • Sang trang/mục khác (trang chủ, đề online, App Giáo viên, trò chơi...) sẽ hiện nút nổi
     "⬅ Quay lại bài đọc" → bấm là về đúng đoạn đang đọc dở. Có nút × để ẩn.
   • Được nạp từ assets/menu-lop.js (mọi trang công khai) và app/index.html (App Giáo viên).
   ===================================================================== */
(function () {
  'use strict';
  if (window.__quayLai) return; window.__quayLai = 1;
  var K = 'qlbd', HAN = 3 * 3600e3;
  function doc() { try { var o = JSON.parse(sessionStorage.getItem(K)); return o && o.u && Date.now() - o.ts < HAN ? o : null; } catch (e) { return null; } }
  function xoa() { try { sessionStorage.removeItem(K); } catch (e) {} }
  var laBaiViet = /^\/bai-viet\/[^\/]+\/?$/.test(location.pathname);

  /* 1) Trong bài viết: ghi nhớ khi bấm link có data-ve */
  if (laBaiViet) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-ve]'); if (!a) return;
      var id = '', n = a;
      while (n && n !== document.body && !id) {                 // tìm mốc gần nhất phía trên link (thẻ có id)
        var p = n.previousElementSibling;
        while (p && !id) { if (p.id) id = p.id; else { var c = p.querySelector && p.querySelectorAll('[id]'); if (c && c.length) id = c[c.length - 1].id; } p = p.previousElementSibling; }
        if (!id && n.parentElement && n.parentElement.id) id = n.parentElement.id;
        n = n.parentElement;
      }
      var h1 = document.querySelector('h1');
      try {
        sessionStorage.setItem(K, JSON.stringify({ u: location.pathname + (id ? '#' + id : ''), p: location.pathname,
          t: (h1 ? h1.textContent : document.title).trim().slice(0, 90), ts: Date.now() }));
      } catch (er) {}
      if (a.target === '_blank') a.removeAttribute('target');     // mở cùng tab để nút quay lại hoạt động
    }, true);
  }

  /* 2) Ở trang khác: hiện nút quay lại */
  function hien() {
    var o = doc(); if (!o) return;
    if (location.pathname.replace(/\/$/, '') === String(o.p || '').replace(/\/$/, '')) { xoa(); return; }   // đã về bài
    if (document.getElementById('qlbd')) return;
    var st = document.createElement('style');
    st.textContent = '#qlbd{position:fixed;left:12px;bottom:84px;z-index:2147483000;display:flex;align-items:center;gap:8px;max-width:min(420px,calc(100vw - 24px));'
      + 'background:linear-gradient(160deg,#0b1f3a,#06142a);border:2px solid #d4af37;border-radius:16px;box-shadow:0 10px 28px rgba(0,0,0,.4);padding:8px 8px 8px 12px;'
      + 'font:14px/1.35 "Be Vietnam Pro",system-ui,sans-serif;color:#e8eefc;animation:qlbdIn .35s ease}'
      + '#qlbd a{display:flex;align-items:center;gap:9px;color:#e8eefc;text-decoration:none;min-width:0}'
      + '#qlbd .i{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:18px;font-weight:800;color:#0b1f3a;'
      + 'background:linear-gradient(180deg,#fbe7a6,#d4af37 60%,#b88d22);box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}'
      + '#qlbd b{display:block;color:#f1d27a;font-size:14.5px}#qlbd small{display:block;color:#b9c4d8;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px}'
      + '#qlbd button{all:unset;cursor:pointer;color:#b9c4d8;font-size:20px;line-height:1;padding:2px 6px}'
      + '@keyframes qlbdIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'
      + '@media print{#qlbd{display:none}}';
    document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'qlbd'; d.setAttribute('role', 'navigation'); d.setAttribute('aria-label', 'Quay lại bài đọc');
    var a = document.createElement('a'); a.href = o.u;
    a.innerHTML = '<span class="i">⬅</span><span><b>Quay lại bài đọc</b><small></small></span>';
    a.querySelector('small').textContent = o.t || '';
    var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Ẩn nút quay lại'); x.textContent = '×';
    x.onclick = function () { xoa(); d.remove(); };
    d.appendChild(a); d.appendChild(x); document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hien); else hien();
  window.addEventListener('pageshow', function (e) { if (e.persisted) { var o = doc(); var el = document.getElementById('qlbd'); if (!o && el) el.remove(); else hien(); } });
})();
