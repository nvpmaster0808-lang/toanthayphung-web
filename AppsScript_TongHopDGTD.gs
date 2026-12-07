/* =====================================================================
   TỔNG HỢP ĐÁNH GIÁ TOÀN DIỆN (ĐGTD) – TỰ ĐỘNG – toanthayphung.vn – bản 247 (07/12/2026: tính cả em quá hạn App HS VIP)
   Cột "File PDF đánh giá toàn diện": link file phiếu của từng em (tab "VIP – Phiếu ĐGTD", BTVN.gs bản 196 ghi khi
   thầy / trợ giảng bấm 📨 GỬI BÁO CÁO hoặc 📚 TẢI PHIẾU ĐGTD CẢ LỚP – máy ghép phiếu trên trình duyệt rồi lưu Drive).
   ---------------------------------------------------------------------
   Chạy CHUNG dự án Apps Script chấm bài (dự án có DeVIP + BTVN + TuDanhGia), dùng lại các hàm vip…_ / bt…_ / tt…_.

   MỖI BỘ ĐGTD (đề VIP nhiều phần, vd VIP16–VIP18) có 1 Google Sheet tổng hợp, TỰ CẬP NHẬT MỖI GIỜ
   (em nào làm thêm là tự có thêm dòng), gồm 5 tab:
     1) Tổng quan đánh giá   – điểm từng phần, ĐTB, xếp hạng, xếp loại, điểm mạnh / cần củng cố / lỗ hổng,
                                lời nhắn gửi phụ huynh, cột "Ghi chú làm việc với PH" (thầy / trợ giảng gõ – máy GIỮ NGUYÊN)
     2) Điểm thành phần      – từng phần: điểm, TN đúng/tổng, ĐS ý đúng/tổng, TLN đúng/tổng, thời gian làm
     3) Phiếu BTVN chữa bệnh – link phiếu BTVN cá nhân hoá của từng em
     4) Đáp án BTVN chữa bệnh– link đáp án phiếu của từng em
     5) Báo cáo lớp          – thống kê từng phần, câu sai nhiều nhất, dạng cả lớp cần chữa, em cần lưu ý
   Sheet chia sẻ (quyền chỉnh sửa) cho các Gmail ở TH_MAIL; link Sheet ghi ở cột J tab "VIP – Nguồn BTVN".

   NÚT "📚 TẢI PHIẾU ĐÁNH GIÁ TOÀN DIỆN CẢ LỚP" (khu giáo viên): máy lưu file PDF từng em → gọi lệnh gv_vip_bt_thnay →
     Sheet cập nhật NGAY (cột File PDF đánh giá toàn diện có link) + thư "ĐÃ CÓ FILE PDF" (kèm Excel) gửi các Gmail ở TH_MAIL.
   THƯ TỰ ĐỘNG gửi các Gmail ở TH_MAIL:
     • Lần đầu Sheet được tạo: thư "ĐÃ TẠO SHEET TỔNG HỢP" (kèm link – Sheet tự tăng người khi có em làm thêm).
     • Khi bộ đã ỔN ĐỊNH: không có bài nộp mới trong TH_GIO_ON_DINH giờ (mặc định 48 giờ = 2 ngày)
       → thư "HOÀN TẤT" nhắc lại, kèm số liệu cả lớp + file Excel của Sheet. Mỗi bộ chỉ gửi 1 lần.

   CÀI ĐẶT (1 lần, ~3 phút):
   1) Mở Sheet "Danh sách tài liệu web" → Tiện ích mở rộng → Apps Script (dự án chấm bài có tệp DeVIP, BTVN).
   2) Bấm + cạnh "Tệp" → Tập lệnh → đặt tên TongHopDGTD → dán TOÀN BỘ tệp này → 💾 Lưu.
   3) Chọn hàm  thCaiDat  → ▶ Chạy → cấp quyền (Drive, Gmail, kết nối ngoài để xuất Excel).
      Nhật ký hiện "TỔNG HỢP ĐGTD: ĐÃ CÀI – chạy mỗi giờ". Máy chạy ngay 1 lượt cho các bộ đang làm.
   Không phải Triển khai lại (chạy bằng hẹn giờ, không qua web). Muốn tắt: chạy hàm thTat.
   ===================================================================== */
var TH_MAIL = ["nvpmaster0808@gmail.com", "ceo.blackgold@gmail.com"];
var TH_GIO_ON_DINH = 48;           // giờ không có bài nộp mới thì coi là xong, gửi thư hoàn tất
var TH_NGAY_THEO_DOI = 21;         // chỉ cập nhật các bộ có bài nộp trong 21 ngày gần nhất
var TH_COT_SHEET = 10;             // cột J tab "VIP – Nguồn BTVN"
var TH_TAB = ["Tổng quan đánh giá", "Điểm thành phần", "Phiếu BTVN chữa bệnh", "Đáp án BTVN chữa bệnh", "Báo cáo lớp"];
var TH_NAVY = "#0b1f3a", TH_GOLD = "#f1d27a";
var TH_DS_HS_ID = "1zOR-h13GcvkVUlg7sqSsVixXhebOjA2plFgy5rdgFRU";   // Sheet "DANH SÁCH HỌC SINH VIP – BGO (trợ giảng quản lý)"
var TH_BO_QUA = /-0000$|^00-|^09-0001$/;                            // tài khoản demo / thử của thầy

function thCaiDat() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "thChayDinhKy") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("thChayDinhKy").timeBased().everyHours(1).create();
  var kq = thChayDinhKy();
  Logger.log("TỔNG HỢP ĐGTD: ĐÃ CÀI – chạy mỗi giờ. " + JSON.stringify(kq));
}
function thTat() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "thChayDinhKy") ScriptApp.deleteTrigger(t); });
  Logger.log("Đã tắt tự động tổng hợp ĐGTD.");
}

/* ---------- lượt chạy mỗi giờ ---------- */
function thChayDinhKy() {
  var L = LockService.getScriptLock(); if (!L.tryLock(30000)) return { busy: true };
  try {
    var all = vipAll_(true), bai = vipBaiAll_(""), ng = btNguonAll_(), P = PropertiesService.getScriptProperties(), out = [];
    var boDa = {};
    Object.keys(all).forEach(function (m) { var bo = btBo_(all, m); if (bo && bo.ds.length > 1) boDa[bo.goc] = bo; });
    Object.keys(boDa).forEach(function (goc) { var r = thMotBo_(all, boDa[goc], bai, ng, P, false); if (r) { delete r.d; out.push(r); } });
    return out;
  } finally { L.releaseLock(); }
}
/* một bộ: cập nhật Sheet + thư (ep = bấm từ khu giáo viên: luôn cập nhật, không chờ giờ) */
function thMotBo_(all, bo, bai, ng, P, ep) {
  var goc = bo.goc, ds = bai.filter(function (b) { return bo.ds.indexOf(b.made) >= 0; });
  if (!ds.length) return null;
  var cuoi = Math.max.apply(null, ds.map(function (b) { return thNgay_(b.t); })), gio = (Date.now() - cuoi) / 36e5;
  if (!ep && gio > TH_NGAY_THEO_DOI * 24 && P.getProperty("th_xong_" + goc)) return null;      // bộ cũ đã xong: thôi cập nhật
  var d = thDuLieu_(all, bo, ds, ng[goc]);
  var r = thGhiSheet_(bo, d, ng[goc]);
  var xongNay = gio >= TH_GIO_ON_DINH && !P.getProperty("th_xong_" + goc);
  if (!P.getProperty("th_mo_" + goc)) { if (!xongNay && !ep) thThu_(d, r.url, false); P.setProperty("th_mo_" + goc, new Date().toISOString()); }   // đã ổn định ngay lần đầu: chỉ gửi 1 thư HOÀN TẤT
  if (xongNay) { thThu_(d, r.url, true, r.id); P.setProperty("th_xong_" + goc, new Date().toISOString()); }
  return { bo: goc, hs: d.hs.length, du: d.du, pdf: d.hs.filter(function (o) { return o.pdf; }).length, url: r.url, id: r.id, gioTuBaiCuoi: Math.round(gio), d: d, daGuiHoanTat: xongNay };
}
/* bấm "📚 TẢI PHIẾU ĐÁNH GIÁ TOÀN DIỆN CẢ LỚP" xong: máy thầy đã lưu file từng em → cập nhật Sheet NGAY + gửi link cho 2 thầy */
function thSauTaiPhieu_(made) {
  var all = vipAll_(true), bo = btBo_(all, made); if (!bo || bo.ds.length < 2) return { ok: false, error: "Đề " + made + " không phải bộ đánh giá toàn diện." };
  var L = LockService.getScriptLock(); if (!L.tryLock(30000)) return { ok: false, busy: true, error: "Máy chủ đang bận, thầy bấm lại sau ít phút." };
  try {
    var r = thMotBo_(all, bo, vipBaiAll_(""), btNguonAll_(), PropertiesService.getScriptProperties(), true);
    if (!r) return { ok: false, error: "Bộ " + bo.goc + " chưa có bài nộp." };
    if (!r.daGuiHoanTat) thThu_(r.d, r.url, "pdf", r.id);
    return { ok: true, url: r.url, hs: r.hs, du: r.du, pdf: r.pdf, mail: TH_MAIL.join(", ") };
  } finally { L.releaseLock(); }
}
function thNgay_(s) {   // "dd/MM/yyyy HH:mm:ss" -> ms
  var m = String(s || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  return m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)).getTime() : 0;
}

/* ---------- tính số liệu ---------- */
function thTenPhan_(e, i) {
  var t = String(e.ten || e.ma), m = t.match(/PH[ẦA]N\s*(\d+)\s*[:\-–]\s*(.+)$/i);
  var ten = m ? m[2] : t; ten = ten.charAt(0).toUpperCase() + ten.slice(1).toLowerCase();
  return "P" + (i + 1) + " " + ten;
}
function thHsVip_() {
  var sh = vipSS_().getSheetByName("HS VIP"), o = {};
  if (sh && sh.getLastRow() >= 2) sh.getRange(2, 1, sh.getLastRow() - 1, 6).getDisplayValues().forEach(function (r) { var m = String(r[0]).trim(); if (m) o[m] = { ten: r[1], sdt: r[2], gmailPh: r[5] }; });
  // bản 247 (07/12/2026): em QUÁ HẠN App HS VIP bị gỡ khỏi "HS VIP" nhưng vẫn là học sinh của lớp → lấy thêm từ Sheet trợ giảng
  try {
    SpreadsheetApp.openById(TH_DS_HS_ID).getSheets().forEach(function (t) {
      if (!/^Lớp/i.test(t.getName()) || t.getLastRow() < 2) return;
      t.getRange(2, 1, t.getLastRow() - 1, 3).getDisplayValues().forEach(function (r) { var m = String(r[0]).trim(); if (m && !o[m]) o[m] = { ten: r[1], sdt: r[2], gmailPh: "" }; });
    });
  } catch (err) { }
  return o;
}
function thXepLoai_(x) { return x >= 9 ? "Xuất sắc" : x >= 8 ? "Giỏi" : x >= 6.5 ? "Khá" : x >= 5 ? "Trung bình" : "Cần cố gắng"; }
function thR2_(x) { return Math.round(x * 100) / 100; }
function thCatChuong_(s) { return String(s || "").replace(/^Chương\s+[IVXLC]+\.\s*/i, "").replace(/\s+/g, " ").trim(); }

function thDuLieu_(all, bo, ds, n) {
  var vip = thHsVip_(), phanTen = bo.ds.map(function (m, i) { return thTenPhan_(all[m], i); });
  var lam = {};                                   // lam[ma][made] = bài cuối
  // bản 247: MỌI em đã nộp bài đều vào tổng hợp (kể cả em quá hạn app / chưa có trong danh sách) – chỉ bỏ tài khoản demo, thử
  var tenBai = {}; ds.forEach(function (b) { if (TH_BO_QUA.test(b.ma)) return; tenBai[b.ma] = b.ten; (lam[b.ma] = lam[b.ma] || {})[b.made] = b; });
  var pdf = {}; try { (typeof btTdAll_ === "function" ? btTdAll_() : []).forEach(function (x) { if (x.bo === bo.goc && x.link) pdf[x.ma] = x.link; }); } catch (err) { }
  var phieu = {};
  btPhieuAll_().forEach(function (x) { if (x.bo !== bo.goc || !x.link) return; var c = phieu[x.ma]; phieu[x.ma] = { link: x.link, linkDa: x.linkDa || (c && c.linkDa) || "" }; });
  var cau = {};                                   // thống kê từng câu: cau[made][id] = {n, dung}
  var hs = Object.keys(lam).map(function (ma) {
    var hv = vip[ma] || {}, o = { ma: ma, ten: hv.ten || tenBai[ma] || "", sdt: hv.sdt || "", gmailPh: hv.gmailPh || "", phan: [], thieu: [], cd: {}, hong: [] };
    bo.ds.forEach(function (m, i) {
      var b = lam[ma][m], e = all[m];
      if (!b || !e) { o.phan.push(null); o.thieu.push("P" + (i + 1)); return; }
      var ans = {}; try { ans = JSON.parse(b.ans || "{}") || {}; } catch (err) { }
      var r = vipCham_(e, ans), tn = [0, 0], dsy = [0, 0], tl = [0, 0];
      e.qs.forEach(function (q) {
        var p = r.per[q.id], ty = q.phan === "II" ? p.k / 4 : (p.st === "ok" ? 1 : 0);
        if (q.phan === "I") { tn[1]++; if (p.st === "ok") tn[0]++; } else if (q.phan === "II") { dsy[1] += 4; dsy[0] += p.k; } else { tl[1]++; if (p.st === "ok") tl[0]++; }
        var c = (cau[m] = cau[m] || {}), s = (c[q.id] = c[q.id] || { n: 0, dung: 0, sai: 0, q: q });
        s.n++; s.dung += ty; if (ty < 0.5) s.sai++;
        var k = phanTen[i], cd = (o.cd[k] = o.cd[k] || [0, 0]); cd[0] += ty; cd[1]++;
        if (ty < 0.5) o.hong.push({ p: i, md: q.md, dang: q.dang });
      });
      o.phan.push({ diem: r.score, tn: tn, ds: dsy, tl: tl, phut: Math.round((b.giay || 0) / 60), cheat: b.cheat, t: b.t });
    });
    var xs = o.phan.filter(Boolean);
    o.so = xs.length; o.du = o.so === bo.ds.length;
    o.tb = xs.length ? thR2_(xs.reduce(function (a, x) { return a + x.diem; }, 0) / xs.length) : 0;
    o.loai = o.du ? thXepLoai_(o.tb) : "(tạm tính)";
    var manh = [], cung = [], hongCd = [];
    Object.keys(o.cd).forEach(function (k) { var v = o.cd[k], t = v[0] / v[1]; (t >= 0.8 ? manh : t >= 0.5 ? cung : hongCd).push(k.replace(/^P\d+\s*/, "") + " (" + Math.round(t * 100) + "%)"); });
    o.manh = manh.join("; "); o.cung = cung.join("; ");
    var lv = { NB: 0, TH: 1, VD: 2, VDC: 3 }, seen = {};
    o.hong.sort(function (a, b) { return (lv[a.md] || 0) - (lv[b.md] || 0) || a.p - b.p; });
    var hd = []; o.hong.forEach(function (h) { var k = h.dang; if (seen[k] || hd.length >= 6) return; seen[k] = 1; hd.push(h.dang + " (" + h.md + ")"); });
    o.lohong = (hongCd.length ? "Chương yếu: " + hongCd.join("; ") + ". " : "") + (hd.length ? "Dạng sai: " + hd.join("; ") : "");
    var ph = phieu[ma] || null; o.link = ph ? ph.link : ""; o.linkDa = ph ? ph.linkDa : ""; o.pdf = pdf[ma] || "";
    o.nhan = thNhan_(o);
    return o;
  });
  hs.sort(function (a, b) { return (b.du - a.du) || (b.tb - a.tb) || a.ma.localeCompare(b.ma); });
  var hang = 0; hs.forEach(function (o, i) { o.hang = o.du ? ++hang : ""; });
  var du = hs.filter(function (o) { return o.du; });
  return { bo: bo, ten: (n && n.ten) || ("Đánh giá toàn diện " + bo.ds.join(", ")), phanTen: phanTen, hs: hs, du: du.length, cau: cau, all: all,
    tbLop: du.length ? thR2_(du.reduce(function (a, o) { return a + o.tb; }, 0) / du.length) : 0 };
}
function thNhan_(o) {
  var s = "Con đã làm " + o.so + "/" + o.phan.length + " phần, điểm trung bình " + String(o.tb).replace(".", ",") + "/10" + (o.du ? " (" + o.loai + ")" : " (tạm tính, con còn thiếu " + o.thieu.join(", ") + ")") + ". ";
  if (o.manh) s += "Con làm tốt: " + o.manh.replace(/ \(\d+%\)/g, "") + ". ";
  if (o.lohong) s += "Cần chữa ngay: " + o.lohong.replace(/ \((NB|TH|VD|VDC|\d+%)\)/g, "").replace(/^Chương yếu: /, "").slice(0, 260) + ". ";
  s += o.du ? "Tuần này con làm phiếu BTVN chữa bệnh và làm lại câu sai trên App HS VIP (toanthayphung.vn/hs)." : "Con làm bù các phần còn thiếu trên App HS VIP để nhận phiếu BTVN chữa bệnh.";
  return s;
}

/* ---------- ghi Sheet ---------- */
function thGhiSheet_(bo, d, n) {
  var sn = vipSS_().getSheetByName(BT_TAB_NGUON), url = "", ss = null;
  if (sn && n) { url = String(sn.getRange(n.row, TH_COT_SHEET).getDisplayValue() || "").trim(); }
  if (url) { try { ss = SpreadsheetApp.openByUrl(url); } catch (err) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create("TỔNG HỢP ĐGTD – " + d.ten);
    try { var f = DriveApp.getFileById(ss.getId()); DriveApp.getFolderById(BT_FOLDER).addFile(f); DriveApp.getRootFolder().removeFile(f); } catch (err) { }
    url = ss.getUrl();
    if (sn && n) {
      if (!sn.getRange(1, TH_COT_SHEET).getDisplayValue()) sn.getRange(1, TH_COT_SHEET).setValue("Sheet tổng hợp ĐGTD").setFontWeight("bold");
      sn.getRange(n.row, TH_COT_SHEET).setValue(url);
    }
  }
  var me = Session.getEffectiveUser().getEmail();
  TH_MAIL.forEach(function (m) { if (m && m !== me) { try { ss.addEditor(m); } catch (err) { } try { DriveApp.getFolderById(BT_FOLDER).addViewer(m); } catch (err) { } } });
  var gio = Utilities.formatDate(new Date(), VIP_TZ, "dd/MM/yyyy HH:mm");
  var dong2 = "Cập nhật " + gio + " · " + d.hs.length + " em đã làm, " + d.du + " em đủ " + d.bo.ds.length + " phần · ĐTB lớp (em đủ phần): " + String(d.tbLop).replace(".", ",") + " · Sheet tự cập nhật mỗi giờ";
  var tab = function (i) { var t = TH_TAB[i], sh = ss.getSheetByName(t); if (!sh) { sh = i === 0 && ss.getSheets().length === 1 && ss.getSheets()[0].getLastRow() === 0 ? ss.getSheets()[0].setName(t) : ss.insertSheet(t); } return sh; };

  // 1) Tổng quan – giữ cột ghi chú theo mã số
  var sh = tab(0), ghi = {};
  if (sh.getLastRow() >= 4) { var lc = sh.getLastColumn(); sh.getRange(4, 1, sh.getLastRow() - 3, lc).getDisplayValues().forEach(function (r) { if (r[1] && r[lc - 1]) ghi[r[1]] = r[lc - 1]; }); }
  var h1 = ["STT", "Mã số", "Họ và tên", "SĐT phụ huynh", "Gmail phụ huynh", "Đã làm"].concat(d.phanTen, ["ĐTB", "Xếp hạng", "Xếp loại", "File PDF đánh giá toàn diện", "Điểm mạnh", "Cần củng cố", "Lỗ hổng cần chữa ngay", "Còn thiếu", "Lời nhắn gửi phụ huynh", "Ghi chú làm việc với PH (thầy / trợ giảng ghi)"]);
  var r1 = d.hs.map(function (o, i) {
    return [i + 1, o.ma, o.ten, o.sdt, o.gmailPh, o.so + "/" + o.phan.length].concat(o.phan.map(function (p) { return p ? p.diem : "–"; }),
      [o.tb, o.hang, o.loai, o.pdf || (o.du ? "Chưa tạo – bấm 📚 TẢI PHIẾU ĐGTD CẢ LỚP hoặc 📨 GỬI BÁO CÁO ở khu giáo viên" : "Em chưa làm đủ phần"), o.manh, o.cung, o.lohong, o.thieu.join(", "), o.nhan, ghi[o.ma] || ""]);
  });
  thBang_(sh, "TỔNG QUAN ĐÁNH GIÁ – " + d.ten.toUpperCase(), dong2, h1, r1, [45, 80, 180, 110, 190, 60].concat(d.phanTen.map(function () { return 70; }), [60, 65, 95, 300, 220, 220, 320, 80, 420, 260]));

  // 2) Điểm thành phần
  var h2 = ["STT", "Mã số", "Họ và tên"]; d.phanTen.forEach(function (t) { h2.push(t + " · Điểm", "TN đúng", "ĐS ý đúng", "TLN đúng", "Phút làm"); }); h2.push("ĐTB");
  var r2 = d.hs.map(function (o, i) {
    var r = [i + 1, o.ma, o.ten];
    o.phan.forEach(function (p) { if (!p) r.push("chưa làm", "", "", "", ""); else r.push(p.diem, p.tn[1] ? p.tn[0] + "/" + p.tn[1] : "–", p.ds[1] ? p.ds[0] + "/" + p.ds[1] : "–", p.tl[1] ? p.tl[0] + "/" + p.tl[1] : "–", p.phut); });
    r.push(o.tb); return r;
  });
  thBang_(tab(1), "ĐIỂM THÀNH PHẦN – " + d.ten.toUpperCase(), dong2, h2, r2, [45, 80, 180].concat([].concat.apply([], d.phanTen.map(function () { return [95, 65, 70, 65, 60]; })), [60]));

  // 3) Phiếu BTVN, 4) Đáp án BTVN
  var r3 = d.hs.map(function (o, i) {
    return [i + 1, o.ma, o.ten, o.tb, o.link || "", o.link ? "✔ Có phiếu" : (o.du ? "Chưa có – em mở lại màn hình kết quả (hoặc thầy bấm 📥 TẢI BTVN CẢ LỚP)" : "Chưa có – em còn thiếu " + o.thieu.join(", "))];
  });
  thBang_(tab(2), "PHIẾU BTVN CHỮA BỆNH – " + d.ten.toUpperCase(), dong2, ["STT", "Mã số", "Họ và tên", "ĐTB", "Link phiếu BTVN chữa bệnh", "Trạng thái"], r3, [45, 80, 180, 60, 420, 360]);
  var r4 = d.hs.map(function (o, i) {
    return [i + 1, o.ma, o.ten, o.linkDa || "", o.linkDa ? "✔ Có đáp án" : (o.link ? "Chưa ghép đáp án – thầy / trợ giảng bấm 📥 TẢI BTVN CẢ LỚP ở khu giáo viên" : "Chưa có phiếu")];
  });
  thBang_(tab(3), "ĐÁP ÁN BTVN CHỮA BỆNH – " + d.ten.toUpperCase(), dong2, ["STT", "Mã số", "Họ và tên", "Link đáp án BTVN chữa bệnh", "Trạng thái"], r4, [45, 80, 180, 420, 420]);

  // 5) Báo cáo lớp
  thBaoCao_(tab(4), d, dong2);
  return { url: url, id: ss.getId() };
}
function thBang_(sh, tieuDe, dong2, head, rows, w) {
  sh.clear(); sh.clearConditionalFormatRules();
  sh.getRange(1, 1).setValue(tieuDe).setFontWeight("bold").setFontSize(14).setFontColor(TH_NAVY);
  sh.getRange(2, 1).setValue(dong2).setFontStyle("italic").setFontColor("#5b6886");
  sh.getRange(3, 1, 1, head.length).setValues([head]).setFontWeight("bold").setBackground(TH_NAVY).setFontColor(TH_GOLD).setWrap(true).setVerticalAlignment("middle").setHorizontalAlignment("center");
  if (rows.length) {
    sh.getRange(4, 2, rows.length, 1).setNumberFormat("@");
    head.forEach(function (h, i) { if (/SĐT|Gmail/i.test(h)) sh.getRange(4, i + 1, rows.length, 1).setNumberFormat("@"); });   // giữ số 0 đầu SĐT
    sh.getRange(4, 1, rows.length, head.length).setValues(rows).setVerticalAlignment("middle").setWrap(true);
    sh.getRange(4, 1, rows.length, head.length).setBorder(true, true, true, true, true, true, "#c9d2e3", SpreadsheetApp.BorderStyle.SOLID);
    for (var i = 0; i < rows.length; i += 2) sh.getRange(4 + i, 1, 1, head.length).setBackground("#f4f7fc");
  }
  sh.setFrozenRows(3); if (head.length > 3) sh.setFrozenColumns(3);
  w.forEach(function (x, i) { if (i < head.length) sh.setColumnWidth(i + 1, x); });
}
function thBaoCao_(sh, d, dong2) {
  sh.clear();
  var rows = [], fmt = [];      // fmt: [dòng, kiểu]
  var add = function (r, k) { rows.push(r); if (k) fmt.push([rows.length, k]); };
  add(["BÁO CÁO LỚP – " + d.ten.toUpperCase()], "title"); add([dong2], "note"); add([""]);
  var du = d.hs.filter(function (o) { return o.du; }), tbs = du.map(function (o) { return o.tb; });
  add(["A. TỔNG QUAN"], "sec");
  add(["Số em đã làm", d.hs.length]); add(["Số em làm đủ " + d.bo.ds.length + " phần", du.length]);
  add(["ĐTB lớp (em đủ phần)", d.tbLop]); add(["Cao nhất", tbs.length ? Math.max.apply(null, tbs) : ""]); add(["Thấp nhất", tbs.length ? Math.min.apply(null, tbs) : ""]);
  ["Xuất sắc", "Giỏi", "Khá", "Trung bình", "Cần cố gắng"].forEach(function (l) { add(["Xếp loại " + l + " (" + { "Xuất sắc": "≥ 9", "Giỏi": "8 – dưới 9", "Khá": "6,5 – dưới 8", "Trung bình": "5 – dưới 6,5", "Cần cố gắng": "dưới 5" }[l] + ")", du.filter(function (o) { return o.loai === l; }).length]); });
  add([""]);
  add(["B. KẾT QUẢ TỪNG PHẦN"], "sec");
  add(["Phần", "Số em làm", "ĐTB", "Cao nhất", "Thấp nhất", "% đúng TN", "% ý đúng ĐS", "% đúng TLN"], "head");
  d.bo.ds.forEach(function (m, i) {
    var xs = d.hs.map(function (o) { return o.phan[i]; }).filter(Boolean); if (!xs.length) { add([d.phanTen[i], 0]); return; }
    var sum = function (f) { return xs.reduce(function (a, p) { return a + f(p); }, 0); }, pc = function (a, b) { return b ? Math.round(a / b * 100) + "%" : "–"; };
    var ds = xs.map(function (p) { return p.diem; });
    add([d.phanTen[i], xs.length, thR2_(sum(function (p) { return p.diem; }) / xs.length), Math.max.apply(null, ds), Math.min.apply(null, ds),
      pc(sum(function (p) { return p.tn[0]; }), sum(function (p) { return p.tn[1]; })), pc(sum(function (p) { return p.ds[0]; }), sum(function (p) { return p.ds[1]; })), pc(sum(function (p) { return p.tl[0]; }), sum(function (p) { return p.tl[1]; }))]);
  });
  add([""]);
  var cs = []; d.bo.ds.forEach(function (m, i) { var c = d.cau[m] || {}; Object.keys(c).forEach(function (id) { var s = c[id]; cs.push({ p: i, q: s.q, ty: s.n ? s.dung / s.n : 0, sai: s.sai, n: s.n }); }); });
  cs.sort(function (a, b) { return a.ty - b.ty; });
  add(["C. 12 CÂU CẢ LỚP LÀM SAI NHIỀU NHẤT (chữa trước)"], "sec");
  add(["Phần", "Câu", "Dạng", "Mức độ", "% làm đúng", "Số em sai"], "head");
  cs.slice(0, 12).forEach(function (x) { add([d.phanTen[x.p], "Phần " + x.q.phan + " – câu " + x.q.cau, x.q.dang, x.q.md, Math.round(x.ty * 100) + "%", x.sai + "/" + x.n]); });
  add([""]);
  var dg = {}; cs.forEach(function (x) { var k = d.phanTen[x.p] + "|" + x.q.dang, g = dg[k] || (dg[k] = { p: d.phanTen[x.p], dang: x.q.dang, t: 0, c: 0, sai: 0 }); g.t += x.ty; g.c++; g.sai = Math.max(g.sai, x.sai); });
  var dl = Object.keys(dg).map(function (k) { var g = dg[k]; g.ty = g.t / g.c; return g; }).filter(function (g) { return g.ty < 0.5; }).sort(function (a, b) { return a.ty - b.ty; });
  add(["D. DẠNG CẢ LỚP CẦN CHỮA (tỉ lệ đúng dưới 50%)"], "sec");
  add(["Phần", "Dạng", "% làm đúng", "Số em sai (nhiều nhất)"], "head");
  if (!dl.length) add(["(Không có dạng nào dưới 50%)"]);
  dl.forEach(function (g) { add([g.p, g.dang, Math.round(g.ty * 100) + "%", g.sai]); });
  add([""]);
  add(["E. HỌC SINH CẦN LƯU Ý"], "sec");
  add(["Mã số", "Họ và tên", "ĐTB", "Lí do"], "head");
  d.hs.forEach(function (o) {
    var ly = []; if (o.du && o.tb < 5) ly.push("ĐTB dưới 5"); if (!o.du) ly.push("Còn thiếu " + o.thieu.join(", "));
    var tu = o.phan.filter(function (p) { return p && p.cheat; }); if (tu.length) ly.push("Bị tự nộp " + tu.length + " phần (rời màn hình)");
    if (ly.length) add([o.ma, o.ten, o.tb, ly.join("; ")]);
  });
  var w = 8; rows = rows.map(function (r) { while (r.length < w) r.push(""); return r; });
  sh.getRange(1, 1, rows.length, w).setValues(rows).setVerticalAlignment("middle").setWrap(true);
  sh.getRange(1, 1, rows.length, 1).setNumberFormat("@");
  fmt.forEach(function (f) {
    var g = sh.getRange(f[0], 1, 1, w);
    if (f[1] === "title") sh.getRange(f[0], 1).setFontWeight("bold").setFontSize(14).setFontColor(TH_NAVY).setWrap(false);
    else if (f[1] === "note") sh.getRange(f[0], 1).setFontStyle("italic").setFontColor("#5b6886").setWrap(false);
    else if (f[1] === "sec") sh.getRange(f[0], 1).setFontWeight("bold").setFontSize(12).setFontColor("#b8860b").setWrap(false);
    else if (f[1] === "head") g.setFontWeight("bold").setBackground(TH_NAVY).setFontColor(TH_GOLD);
  });
  [230, 130, 300, 90, 95, 95, 100, 100].forEach(function (x, i) { sh.setColumnWidth(i + 1, x); });
}

/* ---------- thư ---------- */
function thThu_(d, url, xong, id) {
  var pdfThu = xong === "pdf"; if (pdfThu) xong = false;
  var tieuDe = (pdfThu ? "📎 ĐÃ CÓ FILE PDF ĐÁNH GIÁ TOÀN DIỆN TỪNG EM – " : xong ? "✅ HOÀN TẤT – " : "📊 ĐÃ TẠO SHEET TỔNG HỢP – ") + d.ten;
  var bang = d.bo.ds.map(function (m, i) {
    var xs = d.hs.map(function (o) { return o.phan[i]; }).filter(Boolean);
    var tb = xs.length ? thR2_(xs.reduce(function (a, p) { return a + p.diem; }, 0) / xs.length) : "–";
    return "<tr><td style='padding:4px 10px;border:1px solid #c9d2e3'>" + d.phanTen[i] + "</td><td style='padding:4px 10px;border:1px solid #c9d2e3;text-align:center'>" + xs.length + "</td><td style='padding:4px 10px;border:1px solid #c9d2e3;text-align:center'>" + String(tb).replace(".", ",") + "</td></tr>";
  }).join("");
  var coPhieu = d.hs.filter(function (o) { return o.link; }).length, coDa = d.hs.filter(function (o) { return o.linkDa; }).length, coPdf = d.hs.filter(function (o) { return o.pdf; }).length;
  var thieuDa = d.hs.filter(function (o) { return o.link && !o.linkDa; }).length;
  var html = "<div style='font-family:Arial,sans-serif;font-size:14px;color:#0b1f3a;line-height:1.55'>" +
    "<h2 style='color:#0b1f3a;margin:0 0 6px'>" + tieuDe + "</h2>" +
    (pdfThu ? "<p>Thầy / trợ giảng vừa bấm <b>📚 TẢI PHIẾU ĐÁNH GIÁ TOÀN DIỆN CẢ LỚP</b>: file PDF phiếu của từng em đã lưu và đã có link ở cột <b>File PDF đánh giá toàn diện</b> (tab Tổng quan đánh giá). Link mở được ngay, gửi phụ huynh qua Zalo được.</p>" : "") +
    (pdfThu ? "" : xong ? "<p>Đã " + TH_GIO_ON_DINH + " giờ không có bài nộp mới – số liệu đã ổn định. Đây là thư nhắc lại bản tổng hợp cuối.</p>"
          : "<p>Sheet tổng hợp đã được tạo và <b>tự cập nhật mỗi giờ</b>: em nào làm thêm là tự có thêm dòng. Khi số liệu ổn định (" + TH_GIO_ON_DINH + " giờ không có bài mới), máy gửi thêm thư HOÀN TẤT.</p>") +
    "<p style='margin:14px 0'><a href='" + url + "' style='background:#0b1f3a;color:#f1d27a;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold'>📄 MỞ SHEET TỔNG HỢP</a></p>" +
    "<p><b>" + d.hs.length + "</b> em đã làm · <b>" + d.du + "</b> em đủ " + d.bo.ds.length + " phần · ĐTB lớp (em đủ phần): <b>" + String(d.tbLop).replace(".", ",") + "</b><br>" +
    "File PDF đánh giá toàn diện: " + coPdf + "/" + d.du + " em đủ phần" + (coPdf < d.du ? " <span style='color:#c00000'>(thiếu thì thầy / trợ giảng bấm 📚 TẢI PHIẾU ĐGTD CẢ LỚP ở khu giáo viên – máy lưu file từng em)</span>" : "") + "<br>Phiếu BTVN chữa bệnh: " + coPhieu + " em có phiếu · Đáp án: " + coDa + " em có đáp án" + (thieuDa ? " · <span style='color:#c00000'>" + thieuDa + " em chưa ghép đáp án – thầy / trợ giảng bấm 📥 TẢI BTVN CẢ LỚP ở khu giáo viên</span>" : "") + "</p>" +
    "<table style='border-collapse:collapse;margin:8px 0'><tr style='background:#0b1f3a;color:#f1d27a'><th style='padding:4px 10px'>Phần</th><th style='padding:4px 10px'>Số em</th><th style='padding:4px 10px'>ĐTB</th></tr>" + bang + "</table>" +
    "<p>Sheet gồm 5 tab: Tổng quan đánh giá · Điểm thành phần · Phiếu BTVN chữa bệnh · Đáp án BTVN chữa bệnh · Báo cáo lớp.<br>" +
    "Cột cuối tab Tổng quan (Ghi chú làm việc với PH) thầy / trợ giảng gõ tự do – máy cập nhật vẫn giữ nguyên.</p>" +
    "<p style='color:#5b6886;font-size:12px'>Thư tự động – toanthayphung.vn · Th.S Nguyễn Văn Phùng</p></div>";
  var tep = [];
  if ((xong || pdfThu) && id) {
    try {
      var r = UrlFetchApp.fetch("https://docs.google.com/spreadsheets/d/" + id + "/export?format=xlsx", { headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
      if (r.getResponseCode() === 200) tep.push(r.getBlob().setName("TONG_HOP_DGTD_" + d.bo.goc + ".xlsx"));
    } catch (err) { }
  }
  MailApp.sendEmail({ to: TH_MAIL.join(","), subject: "[Toán Thầy Phùng] " + tieuDe, htmlBody: html, attachments: tep, name: "Toán Thầy Phùng" });
}
