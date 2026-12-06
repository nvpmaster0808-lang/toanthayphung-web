/* =====================================================================
   BẢN 243 (07/12/2026) – THANH TIÊU ĐỀ APP CÔNG CỤ MANG THÔNG TIN CỦA CHÍNH GIÁO VIÊN ĐANG DÙNG
   • Không còn ghi cố định "Th.S Nguyễn Văn Phùng": tên, chức danh, ảnh lấy từ hồ sơ giáo viên
     của App Giáo viên trên máy này (localStorage "gvapp_gv" – cùng trang toanthayphung.vn),
     nên giáo viên đăng ký tài khoản / nhập hồ sơ ở App Giáo viên thì banner Công cụ tự là của họ.
   • Chưa có hồ sơ → hiện "Công cụ giảng dạy Toán"; bấm vào khung tên để nhập tên, chức danh, ảnh.
   • Sửa ở đây cũng lưu vào cùng hồ sơ → banner, đề, giáo án của App Giáo viên cập nhật theo.
   ===================================================================== */
(function () {
  'use strict';
  if (window.__ccGV243) return; window.__ccGV243 = 1;
  var KEY = 'gvapp_gv', MAC_DINH = 'Nguyễn Văn A', ICON = '/cong-cu/icon-192.png';
  function doc() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function ghi(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function coTen(g) { var t = String(g.ten || '').trim(); return t && t !== MAC_DINH ? t : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ve() {
    var g = doc(), ten = coTen(g);
    var a = document.getElementById('ccGV'); if (!a) return;
    var im = document.getElementById('ccGvAnh'), cd = document.getElementById('ccGvCd'), b = document.getElementById('ccGvTen');
    im.src = g.anh || ICON; im.alt = ten || 'Công cụ giảng dạy Toán';
    cd.textContent = ten ? (g.cd || 'Giáo viên Toán') : 'Công cụ giảng dạy';
    b.textContent = ten || 'Toán – bấm để ghi tên thầy/cô';
    var h = document.getElementById('ccHeadHien'); if (h) h.textContent = '▼ ' + (ten || 'Công cụ Toán');
  }
  function suaHoSo() {
    var g = doc(), ten = coTen(g);
    var w = document.createElement('div'); w.className = 'ccgv-nen';
    w.innerHTML = '<div class="ccgv-hop" role="dialog" aria-label="Thông tin giáo viên">'
      + '<h3>Thông tin giáo viên trên thanh tiêu đề</h3>'
      + '<label>Họ và tên<input id="ccgvTen" maxlength="60" placeholder="VD: Th.S Trần Thị B" value="' + esc(ten) + '"></label>'
      + '<label>Chức danh<input id="ccgvCd" maxlength="40" placeholder="Giáo viên Toán" value="' + esc(g.cd || '') + '"></label>'
      + '<label>Ảnh chân dung<input id="ccgvAnh" type="file" accept="image/*"></label>'
      + '<p class="ccgv-n">Thông tin chỉ lưu trên máy này và dùng chung với App Giáo viên (banner đề, giáo án).</p>'
      + '<div class="ccgv-nut"><button type="button" data-x>Huỷ</button><button type="button" data-luu class="ccgv-luu">Lưu</button></div></div>';
    document.body.appendChild(w);
    var anhMoi = null;
    w.querySelector('#ccgvAnh').onchange = function (e) {
      var f = e.target.files[0]; if (!f) return; var i = new Image();
      i.onload = function () { var c = document.createElement('canvas'), s = Math.min(1, 320 / Math.max(i.width, i.height)); c.width = i.width * s; c.height = i.height * s; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); anhMoi = c.toDataURL('image/jpeg', .86); URL.revokeObjectURL(i.src); };
      i.src = URL.createObjectURL(f);
    };
    w.onclick = function (e) {
      if (e.target === w || e.target.hasAttribute('data-x')) { w.remove(); return; }
      if (e.target.hasAttribute('data-luu')) {
        var o = doc(); o.ten = w.querySelector('#ccgvTen').value.trim() || MAC_DINH; var cd = w.querySelector('#ccgvCd').value.trim(); if (cd) o.cd = cd;
        if (anhMoi) o.anh = anhMoi; ghi(o); w.remove(); ve();
      }
    };
    setTimeout(function () { w.querySelector('#ccgvTen').focus(); }, 30);
  }
  var st = document.createElement('style');
  st.textContent = '.ccgv-nen{position:fixed;inset:0;z-index:9999;background:rgba(6,14,32,.55);display:flex;align-items:center;justify-content:center;padding:16px}'
    + '.ccgv-hop{background:#fff;color:#0b1f3a;border-radius:16px;border:2px solid #d4af37;max-width:380px;width:100%;padding:18px 18px 14px;box-shadow:0 18px 50px rgba(0,0,0,.35);font:15px/1.45 system-ui,sans-serif}'
    + '.ccgv-hop h3{margin:0 0 10px;font-size:17px;color:#0b2e83}.ccgv-hop label{display:block;margin:8px 0;font-weight:600}'
    + '.ccgv-hop input{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:8px 10px;border:1px solid #cfd6e4;border-radius:9px;font:inherit;font-weight:400}'
    + '.ccgv-n{font-size:12.5px;color:#5b6577;margin:6px 0 10px}.ccgv-nut{display:flex;justify-content:flex-end;gap:8px}'
    + '.ccgv-nut button{border:1px solid #cfd6e4;background:#fff;border-radius:9px;padding:7px 16px;font-weight:700;cursor:pointer}'
    + '.ccgv-nut .ccgv-luu{background:linear-gradient(180deg,#f1d27a,#d4af37);border-color:#b88d22;color:#0b1f3a}'
    + '#ccGV{cursor:pointer}#ccGV .avatar img{object-fit:cover}';
  document.head.appendChild(st);
  function start() {
    ve();
    var a = document.getElementById('ccGV'); if (a) a.addEventListener('click', function (e) { e.preventDefault(); suaHoSo(); });
    window.addEventListener('storage', function (e) { if (e.key === KEY) ve(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
