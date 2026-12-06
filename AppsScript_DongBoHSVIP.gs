/**
 * ======================================================================
 *  ĐỒNG BỘ DANH SÁCH HỌC SINH VIP  –  Sheet trợ giảng  →  App HS VIP
 *  (tệp riêng trong dự án Apps Script "Tài khoản học sinh – toanthayphung.vn")
 *  Bản 2 – 06/12/2026: thêm cột E "Hạn dùng App HS VIP".
 *  Bản 3 – 06/12/2026: thêm "Ngày đóng học phí" + "Gói học phí" (tự tính hạn) và ô "Mở tạm 10 lần".
 *  Máy nhận cột theo TÊN CỘT ở dòng 1 (không theo vị trí), chỉ A–D là cố định.
 * ----------------------------------------------------------------------
 *  Mỗi tab lớp: A Mã số · B Họ và tên · C SĐT phụ huynh · D Khoá / hạn học
 *               E Ngày đóng học phí · F Gói học phí (1/3/6/12 tháng) · G Hạn dùng App HS VIP
 *               H Mở tạm 10 lần (ô bấm) · I Trạng thái (máy tự ghi)
 *  • Có ngày đóng + gói → máy tự ghi hạn = ngày đóng + số tháng của gói − 1 ngày
 *    (vd đóng 01/12/2026 gói 1 tháng → hạn 31/12/2026). Không có thì giữ hạn gõ tay.
 *  • Thêm một dòng → em đó được ghi vào tab "HS VIP" của Sheet web → vào được App HS VIP.
 *  • Xoá dòng → em đó bị xoá khỏi tab "HS VIP" → không vào app được nữa.
 *  • QUA NGÀY ở cột E (hết ngày đó) → em đó bị gỡ khỏi "HS VIP" → không vào được app,
 *    cả máy đang đăng nhập cũng tự thoát. Dòng của em chuyển lên ĐẦU tab, tô đỏ,
 *    cột F ghi "⛔ Học sinh quá hạn vào app".
 *  • Gia hạn: sửa ngày ở cột E → khoảng 1 phút sau em vào lại được, máy trả lại
 *    Gmail, số lần vào web… như cũ (máy cất giữ khi em bị gỡ).
 *  • Cột E để trống → vẫn vào được, cột trạng thái nhắc bổ sung hạn.
 *  • MỞ TẠM: em quá hạn mà cần vào app (lấy BTVN…) → bấm ô cột F → máy cộng thêm 10 lần vào app
 *    (lưu ở Script Properties "tam_<mã>", tệp "Mã" trừ 1 mỗi lần em mở app và báo "Em còn n lần…").
 *    Dòng chuyển màu cam "⏳ Đang mở tạm – còn n lần". Hết lượt → lại đỏ, không vào được.
 *    Gia hạn cột E → máy tự xoá lượt mở tạm, em vào bình thường.
 *  • Chạy ngay khi trợ giảng sửa Sheet + chạy lại mỗi 15 phút (qua 0h là tự khoá).
 *  • Các dòng thầy tự thêm thẳng vào "HS VIP" (vd tài khoản DEMO …-0000)
 *    KHÔNG bị đụng tới: máy chỉ xoá những mã từng có trong Sheet trợ giảng.
 *  • An toàn: nếu một lần mà mất quá nhiều em (≥ 30 em và ≥ 30% danh sách)
 *    máy DỪNG, không xoá, và gửi thư báo thầy. Thầy kiểm tra xong, nếu đúng
 *    là muốn xoá nhiều thì chạy tay hàm dbhsDongBoBatBuoc.
 *  KHÔNG cần Triển khai lại web app (tệp này chỉ chạy bằng trình kích hoạt).
 * ======================================================================
 */

var DBHS_NGUON_ID = '1zOR-h13GcvkVUlg7sqSsVixXhebOjA2plFgy5rdgFRU'; // Sheet trợ giảng
var DBHS_DICH_ID  = '1Q7EPeuyqbw7GeZ9M8q88-B_2MVRcw4pwR3m-_bnSGWI'; // Sheet "Danh sách tài liệu web"
var DBHS_DICH_TAB = 'HS VIP';
var DBHS_TAB_HD   = 'HƯỚNG DẪN';
var DBHS_THU      = 'nvpmaster0808@gmail.com';
var DBHS_MA_RE    = /^\d{2}-\d{4}$/;
var DBHS_TZ       = 'Asia/Ho_Chi_Minh';
var DBHS_QUA_HAN  = '⛔ Học sinh quá hạn vào app';
var DBHS_TAM_LUOT = 10;   // mỗi lần bấm ô "Mở tạm" cộng thêm bấy nhiêu lần vào app

/* ---------------------------- CÀI ĐẶT ---------------------------- */
function dbhsCaiDat() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    var f = t.getHandlerFunction();
    if (f === 'dbhsKhiSua' || f === 'dbhsDongBo') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('dbhsKhiSua').forSpreadsheet(DBHS_NGUON_ID).onChange().create();
  ScriptApp.newTrigger('dbhsDongBo').timeBased().everyMinutes(15).create();
  dbhsDinhDang_();
  var kq = dbhsChay_(false);
  Logger.log('Cài đặt xong. ' + kq);
}

function dbhsKhiSua(e) { dbhsChay_(false); }
function dbhsDongBo()   { dbhsChay_(false); }
/** Chạy tay khi máy báo "dừng vì xoá nhiều" mà thầy xác nhận là đúng. */
function dbhsDongBoBatBuoc() { Logger.log(dbhsChay_(true)); }

/* ---------------------------- NGÀY ---------------------------- */
/** Trả về khoá ngày 'yyyy-MM-dd' từ ô hạn (Date hoặc chữ 31/12/2026, 31-12-2026); '' nếu trống; null nếu sai dạng. */
function dbhsKhoaNgay_(v) {
  if (v === '' || v === null || v === undefined) return '';
  if (Object.prototype.toString.call(v) === '[object Date]') {
    if (isNaN(v.getTime())) return null;
    return Utilities.formatDate(v, DBHS_TZ, 'yyyy-MM-dd');
  }
  return dbhsKhoaNgayChu_(String(v));
}
function dbhsKhoaNgayChu_(s) {
  s = String(s || '').trim();
  if (!s) return '';
  var m = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/.exec(s);
  if (!m) return null;
  var d = +m[1], mo = +m[2], y = +m[3];
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return y + '-' + ('0' + mo).slice(-2) + '-' + ('0' + d).slice(-2);
}
function dbhsHienNgay_(k) { var p = k.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }

/* ---------------------------- ĐỌC MỘT TAB ---------------------------- */
function dbhsTimCot_(hd, re) { for (var i = 0; i < hd.length; i++) if (re.test(String(hd[i]))) return i + 1; return 0; }
/** Số tháng của gói: "3 tháng" → 3; '' nếu trống / không hiểu. */
function dbhsSoThang_(v) { var m = /(\d+)\s*th/i.exec(String(v || '')); return m ? +m[1] : ''; }
/** Hạn = ngày đóng + n tháng − 1 ngày (ngày cuối tháng được giữ đúng, vd 31/01 + 1 tháng → 27/02). */
function dbhsTinhHan_(ngay, n) {
  var k = dbhsKhoaNgay_(ngay); if (!k || !n) return null;
  var p = k.split('-'), y = +p[0], mo = +p[1] - 1, d = +p[2];
  var cuoi = new Date(y, mo + n + 1, 0).getDate();
  return new Date(y, mo + n, Math.min(d, cuoi) - 1);
}
function dbhsDocTab_(sh, homNay) {
  var lc = Math.max(sh.getLastColumn(), 5);
  var hd = sh.getRange(1, 1, 1, lc).getDisplayValues()[0];
  var cHan = dbhsTimCot_(hd, /hạn dùng/i), cTam = dbhsTimCot_(hd, /mở tạm/i);
  var cNgay = dbhsTimCot_(hd, /ngày đóng/i), cGoi = dbhsTimCot_(hd, /gói/i);
  var cTT = dbhsTimCot_(hd, /trạng thái/i);
  var soCot = Math.max(4, cHan, cTam, cNgay, cGoi);
  if (!cTT || cTT <= soCot) cTT = soCot + 1;
  else soCot = cTT - 1;
  var n = sh.getLastRow();
  var hien = n >= 2 ? sh.getRange(2, 1, n - 1, soCot).getDisplayValues() : [];
  var tho  = n >= 2 ? sh.getRange(2, 1, n - 1, soCot).getValues() : [];
  var rows = hien.map(function (r, i) {
    var han = cHan ? dbhsKhoaNgay_(tho[i][cHan - 1]) : '';
    if (cHan && cNgay && cGoi) {                 // có ngày đóng + gói → máy tự tính hạn
      var moi = dbhsTinhHan_(tho[i][cNgay - 1], dbhsSoThang_(tho[i][cGoi - 1]));
      if (moi) {
        var kMoi = dbhsKhoaNgay_(moi);
        if (kMoi !== han) { sh.getRange(i + 2, cHan).setValue(moi); tho[i][cHan - 1] = moi; han = kMoi; }
      }
    }
    return [r[0], r[1], r[2], r[3], han, cTam ? tho[i][cTam - 1] === true : false];
  });
  return { ten: sh.getName(), rows: rows, tho: tho, sh: sh, cHan: cHan, cTam: cTam, soCot: soCot, cotTT: cTT };
}

/* ---------------------------- CHẠY ---------------------------- */
function dbhsChay_(batBuoc) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return 'Đang có lượt đồng bộ khác chạy.';
  try {
    var nguon = SpreadsheetApp.openById(DBHS_NGUON_ID);
    var dich  = SpreadsheetApp.openById(DBHS_DICH_ID).getSheetByName(DBHS_DICH_TAB);
    if (!dich) throw new Error('Không thấy tab "' + DBHS_DICH_TAB + '"');
    var homNay = Utilities.formatDate(new Date(), DBHS_TZ, 'yyyy-MM-dd');

    // 1) Đọc Sheet trợ giảng – nhận cột theo tên ở dòng 1
    var tabs = [];
    nguon.getSheets().forEach(function (sh) {
      if (sh.getName() === DBHS_TAB_HD) return;
      var t = dbhsDocTab_(sh, homNay);
      if (t) tabs.push(t);
    });

    // 1b) Ô "Mở tạm" vừa được bấm → cộng lượt cho em quá hạn, rồi bỏ dấu tích
    var props = PropertiesService.getScriptProperties();
    var tam = dbhsDocTam_(props);
    tabs.forEach(function (t) {
      if (!t.cTam) return;
      t.rows.forEach(function (r, i) {
        if (!r[5]) return;
        var ma = String(r[0] || '').trim().toUpperCase();
        if (DBHS_MA_RE.test(ma) && r[4] && r[4] < homNay) {
          tam[ma] = (tam[ma] || 0) + DBHS_TAM_LUOT;
          props.setProperty('tam_' + ma, String(tam[ma]));
        }
        t.sh.getRange(i + 2, t.cTam).setValue(false);
        t.tho[i][t.cTam - 1] = false; r[5] = false;
      });
    });

    // 2) Đọc tab HS VIP
    var nd = dich.getLastRow();
    var dichRows = nd >= 2 ? dich.getRange(2, 1, nd - 1, 4).getDisplayValues() : [];

    var cu = props.getProperty('dbhs_ds');
    var snapshot = cu ? JSON.parse(cu) : null;

    var kq = dbhsTinh_(tabs, dichRows, snapshot, homNay, tam);
    // em đã gia hạn (không còn quá hạn) → xoá lượt mở tạm để không bị trừ nữa
    kq.boTam.forEach(function (ma) { props.deleteProperty('tam_' + ma); });

    // 3) Chặn xoá hàng loạt
    if (!batBuoc && kq.xoa.length >= 30 && kq.xoa.length >= 0.3 * kq.soCuTrongDich) {
      dbhsBaoDung_(kq.xoa.length);
      dbhsGhiTrangThai_(tabs, kq, nguon, '⛔ ĐANG DỪNG: Sheet mất ' + kq.xoa.length +
        ' em cùng lúc nên máy chưa xoá ai. Thầy kiểm tra rồi chạy dbhsDongBoBatBuoc.');
      return 'Dừng: định xoá ' + kq.xoa.length + ' em.';
    }

    // 4) Cất Gmail / số lần vào… của các em sắp bị gỡ, rồi xoá (từ dưới lên)
    kq.xoa.forEach(function (x) {
      try {
        var v = dich.getRange(x.dong, 5, 1, 6).getDisplayValues()[0];
        if (v.join('')) props.setProperty('dbhs_luu_' + x.ma, JSON.stringify(v));
      } catch (e) { }
    });
    kq.xoa.map(function (x) { return x.dong; }).sort(function (a, b) { return b - a; })
      .forEach(function (r) { dich.deleteRow(r); });

    // 5) Sửa họ tên / SĐT / ghi chú (đọc lại vị trí sau khi xoá)
    nd = dich.getLastRow();
    var maCot = nd >= 2 ? dich.getRange(2, 1, nd - 1, 1).getDisplayValues() : [];
    var viTri = {};
    maCot.forEach(function (r, i) { var m = String(r[0]).trim(); if (m) viTri[m] = i + 2; });
    kq.sua.forEach(function (s) {
      var r = viTri[s[0]]; if (!r) return;
      var rg = dich.getRange(r, 2, 1, 3);
      dich.getRange(r, 3).setNumberFormat('@');
      rg.setValues([[s[1], s[2], s[3]]]);
    });

    // 6) Thêm mới – chèn ngay trên các dòng DEMO (nếu có), không thì thêm cuối; trả lại dữ liệu đã cất
    if (kq.them.length) {
      var demo = 0;
      maCot.forEach(function (r, i) { if (!demo && /-0000$/.test(String(r[0]).trim())) demo = i + 2; });
      var dong;
      if (demo) { dich.insertRowsBefore(demo, kq.them.length); dong = demo; }
      else { dong = dich.getLastRow() + 1; }
      var rg = dich.getRange(dong, 1, kq.them.length, 4);
      dich.getRange(dong, 1, kq.them.length, 1).setNumberFormat('@');
      dich.getRange(dong, 3, kq.them.length, 1).setNumberFormat('@');
      rg.setValues(kq.them);
      kq.them.forEach(function (t, i) {
        var luu = props.getProperty('dbhs_luu_' + t[0]);
        if (!luu) return;
        try {
          var v = JSON.parse(luu);
          var o = dich.getRange(dong + i, 5, 1, 6);
          o.setNumberFormat('@');
          o.setValues([v]);
          props.deleteProperty('dbhs_luu_' + t[0]);
        } catch (e) { }
      });
    }

    props.setProperty('dbhs_ds', JSON.stringify(kq.dsMoi));
    dbhsXepQuaHanLenDau_(tabs, kq);
    dbhsGhiTrangThai_(tabs, kq, nguon, '');
    return 'Đồng bộ xong: ' + kq.dsMoi.length + ' HS · quá hạn ' + kq.soQuaHan + ' · mở tạm ' + kq.soTam + ' · thêm ' + kq.them.length +
      ' · gỡ ' + kq.xoa.length + ' · sửa ' + kq.sua.length;
  } finally {
    lock.releaseLock();
  }
}

/**
 * Phần tính toán thuần (không gọi Google) – kiểm thử được.
 * tabs: [{ten, rows:[[ma, ten, sdt, ghichu, khoaHan]]}] (khoaHan: 'yyyy-MM-dd' | '' | null)
 * dichRows: các dòng A:D của HS VIP (từ dòng 2); snapshot: mảng mã lần trước (null nếu lần đầu)
 * homNay: 'yyyy-MM-dd' theo giờ Việt Nam. Hết hạn khi hạn < hôm nay (vẫn dùng được hết ngày ghi hạn).
 */
function dbhsTinh_(tabs, dichRows, snapshot, homNay, tam) {
  tam = tam || {};
  var hopLe = {}, thuTu = [], trangThai = [], quaHan = [], soQuaHan = 0, soTam = 0, daGap = {}, boTam = [];
  tabs.forEach(function (t, ti) {
    var m = /mã\s*(\d{2})-/i.exec(t.ten); var dauTab = m ? m[1] : null;
    var st = [], qh = [];
    t.rows.forEach(function (r, ri) {
      var ma = String(r[0] || '').trim().toUpperCase();
      var ten = String(r[1] || '').replace(/\s+/g, ' ').trim();
      var sdt = String(r[2] || '').trim();
      var gc = String(r[3] || '').trim();
      var han = r[4];
      qh.push(false);
      if (!ma && !ten && !sdt && !gc && !han) { st.push(''); return; }
      if (!ma) { st.push('⚠ Thiếu mã số – chưa vào được app'); return; }
      if (!DBHS_MA_RE.test(ma)) { st.push('⚠ Mã sai dạng (đúng mẫu: 09-0123) – chưa vào được app'); return; }
      if (/-0000$/.test(ma)) { st.push('⚠ Mã …-0000 dành cho tài khoản demo của thầy – chọn mã khác'); return; }
      if (daGap[ma]) { st.push('⚠ Trùng mã với dòng ' + daGap[ma].dong + ' tab "' + daGap[ma].tab + '" – dòng này chưa vào app'); return; }
      daGap[ma] = { tab: t.ten, dong: ri + 2 };
      var dangTam = false;
      if (han && homNay && han < homNay) {
        qh[ri] = true;
        if (!(tam[ma] > 0)) {
          st.push(DBHS_QUA_HAN + ' (hết hạn ' + dbhsHienNgay_(han) + ') – không vào được App HS VIP' +
            (tam[ma] === 0 ? ' · đã dùng hết lần mở tạm' : ''));
          soQuaHan++;
          return;                                // không đưa vào danh sách hợp lệ → bị gỡ khỏi HS VIP
        }
        dangTam = true; soTam++;                 // quá hạn nhưng đang mở tạm → vẫn vào được
      } else if (tam[ma] !== undefined) {
        boTam.push(ma);
      }
      hopLe[ma] = { tab: t.ten, dong: ri + 2, row: [ma, ten, sdt, gc] };
      thuTu.push(ma);
      var s = dangTam
        ? '⏳ Đang mở tạm – còn ' + tam[ma] + ' lần vào app (hết hạn ' + dbhsHienNgay_(han) + ')'
        : '✅ Vào được App HS VIP';
      if (!ten) s = '⚠ Thiếu họ tên – thầy/trợ giảng bổ sung';
      else if (!sdt) s = '⚠ Thiếu SĐT phụ huynh – em chưa đăng nhập được';
      else if (han === null) s += ' · ⚠ hạn dùng app ghi sai dạng (đúng mẫu 31/12/2026)';
      else if (!han && t.cHan) s += ' · ⚠ chưa ghi hạn dùng app (điền ngày đóng + gói)';
      if (dauTab && ma.slice(0, 2) !== dauTab) s += ' (lưu ý: mã ' + ma.slice(0, 3) + ' không phải lớp của tab này)';
      st.push(s);
    });
    trangThai[ti] = st; quaHan[ti] = qh;
  });

  var trongDich = {}, soCu = 0;
  dichRows.forEach(function (r, i) {
    var ma = String(r[0] || '').trim().toUpperCase();
    if (!ma) return;
    if (!trongDich[ma]) trongDich[ma] = { dong: i + 2, row: r };
    if (!/-0000$/.test(ma)) soCu++;
  });

  var xoa = [];
  if (snapshot) {
    snapshot.forEach(function (ma) {
      if (!hopLe[ma] && trongDich[ma] && !/-0000$/.test(ma)) xoa.push({ dong: trongDich[ma].dong, ma: ma });
    });
  }
  var sua = [], them = [];
  thuTu.forEach(function (ma) {
    var moi = hopLe[ma].row;
    if (trongDich[ma]) {
      var c = trongDich[ma].row;
      var khac = String(c[1]).trim() !== moi[1] ||
                 dbhsSo_(c[2]) !== dbhsSo_(moi[2]) ||
                 String(c[3]).trim() !== moi[3];
      if (khac) sua.push(moi);
    } else {
      them.push(moi);
    }
  });
  return { xoa: xoa, sua: sua, them: them, dsMoi: thuTu, trangThai: trangThai, quaHan: quaHan,
           soQuaHan: soQuaHan, soTam: soTam, boTam: boTam, soCuTrongDich: soCu };
}

/** Đọc toàn bộ lượt mở tạm: { mã: số lần còn } từ Script Properties "tam_<mã>". */
function dbhsDocTam_(props) {
  var all = props.getProperties(), o = {};
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('tam_') === 0) o[k.slice(4)] = Math.max(0, parseInt(all[k], 10) || 0);
  });
  return o;
}

function dbhsSo_(s) { return String(s || '').replace(/\D/g, '').replace(/^0+/, ''); }

/** Thứ tự mới của các dòng: em quá hạn lên đầu (giữ thứ tự cũ), rồi các em còn lại; null nếu không cần đổi. */
function dbhsThuTuMoi_(qh) {
  var a = [], b = [];
  qh.forEach(function (q, i) { (q ? a : b).push(i); });
  var moi = a.concat(b);
  for (var i = 0; i < moi.length; i++) if (moi[i] !== i) return moi;
  return null;
}

/* ---------------------------- XẾP EM QUÁ HẠN LÊN ĐẦU ---------------------------- */
function dbhsXepQuaHanLenDau_(tabs, kq) {
  tabs.forEach(function (t, ti) {
    if (!t.cHan || !t.tho.length) return;
    var moi = dbhsThuTuMoi_(kq.quaHan[ti] || []);
    if (!moi) return;
    var tho = moi.map(function (i) { return t.tho[i]; });
    t.sh.getRange(2, 1, tho.length, t.soCot).setValues(tho);   // A → cột trước "Trạng thái" 
    kq.trangThai[ti] = moi.map(function (i) { return kq.trangThai[ti][i]; });
    kq.quaHan[ti] = moi.map(function (i) { return kq.quaHan[ti][i]; });
  });
}

/* ---------------------------- GHI TRẠNG THÁI ---------------------------- */
function dbhsGhiTrangThai_(tabs, kq, nguon, chung) {
  var gio = Utilities.formatDate(new Date(), DBHS_TZ, 'HH:mm dd/MM/yyyy');
  tabs.forEach(function (t, ti) {
    var c = t.cotTT;
    t.sh.getRange(1, c).setValue('Trạng thái (máy tự ghi · ' + gio + ')');
    var st = kq.trangThai[ti] || [];
    if (st.length) t.sh.getRange(2, c, st.length, 1)
      .setValues(st.map(function (s) { return [chung && s ? chung : s]; }));
    var n = t.sh.getMaxRows();
    if (n > st.length + 1) t.sh.getRange(st.length + 2, c, n - st.length - 1, 1).clearContent();
  });
  var hd = nguon.getSheetByName(DBHS_TAB_HD);
  if (hd) hd.getRange('A3').setValue(chung ? chung :
    '🔄 Đồng bộ gần nhất: ' + gio + ' · ' + kq.dsMoi.length + ' học sinh đang vào được App HS VIP · ' +
    kq.soQuaHan + ' học sinh quá hạn (dòng đỏ ở đầu mỗi tab) · ' + (kq.soTam || 0) + ' học sinh đang mở tạm (dòng cam)');
}

function dbhsBaoDung_(n) {
  var p = PropertiesService.getScriptProperties();
  var lan = Number(p.getProperty('dbhs_thu') || 0);
  if (Date.now() - lan < 6 * 3600 * 1000) return;  // tối đa 1 thư / 6 tiếng
  p.setProperty('dbhs_thu', String(Date.now()));
  MailApp.sendEmail(DBHS_THU, '⛔ Đồng bộ HS VIP tạm dừng – Sheet trợ giảng mất ' + n + ' em',
    'Thầy ơi, Sheet "DANH SÁCH HỌC SINH VIP – BGO (trợ giảng quản lý)" vừa mất ' + n +
    ' học sinh cùng lúc (xoá dòng hoặc quá hạn dùng app) nên máy KHÔNG gỡ ai khỏi App HS VIP để phòng nhầm.\n\n' +
    '• Nếu xoá nhầm / ghi nhầm hạn: vào Sheet sửa lại, hoặc Tệp → Nhật ký phiên bản → khôi phục bản trước.\n' +
    '• Nếu đúng là muốn gỡ: mở Apps Script "Tài khoản học sinh" → chọn hàm dbhsDongBoBatBuoc → ▶ Chạy.\n\n' +
    'https://docs.google.com/spreadsheets/d/' + DBHS_NGUON_ID + '/edit');
}

/* ---------------------------- ĐỊNH DẠNG SHEET TRỢ GIẢNG ---------------------------- */
function dbhsDinhDang_() {
  var ss = SpreadsheetApp.openById(DBHS_NGUON_ID);
  ss.getSheets().forEach(function (sh) {
    if (sh.getName() === DBHS_TAB_HD) return;
    var t = dbhsDocTab_(sh, '');
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, t.cotTT).setBackground('#1F3864').setFontColor('#FFD966')
      .setFontWeight('bold').setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
    sh.setRowHeight(1, 40);
    sh.getRange('A2:A').setNumberFormat('@').setHorizontalAlignment('center');
    sh.getRange('C2:C').setNumberFormat('@');
    sh.getRange(2, t.cotTT, sh.getMaxRows() - 1, 1).setBackground('#F3F3F3').setFontStyle('italic').setFontSize(9);
    sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function (p) {
      if (p.getDescription() === 'Cột máy tự ghi') p.remove();
    });
    sh.getRange(1, t.cotTT, sh.getMaxRows(), 1).protect().setDescription('Cột máy tự ghi').setWarningOnly(true);
  });
}
