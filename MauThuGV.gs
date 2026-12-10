/* =====================================================================
   THƯ TỰ ĐỘNG – LỚP HỌC CỦA TÔI · App Giáo viên Toán (toanthayphung.vn) – bản 305, 10/12/2026
   MAU_SHEET: 1OCvfJ_-gKLNIxkOIoBjn6pbo2zBiT3N4GeVIgYac_PA
   ---------------------------------------------------------------------
   Mã này nằm trong Sheet mẫu "Thư tự động – Lớp học của tôi" (GitHub tự gắn vào Sheet qua Bộ cập nhật máy chủ).
   Giáo viên bấm link /copy → có BẢN SAO riêng (kèm mã này) trong Drive của họ → menu 📧 Thư tự động → Kích hoạt (dán mã).
   Từ đó cứ 10 phút: hỏi máy chủ App Giáo viên các thư đang chờ của lớp họ → gửi bằng MailApp (Gmail CỦA GIÁO VIÊN)
   → báo lại đã gửi → ghi tab "Nhật ký thư". Không đọc hộp thư, không gửi gì khác.
   ===================================================================== */
var API = "https://script.google.com/macros/s/AKfycbzHEm_9kknwIUnZmxkwsy8iRltVT3ZY3H-Yv4_N49uKr5C8HTpEDzxEk_n7sHjPKK_U/exec";

function onOpen() {
  SpreadsheetApp.getUi().createMenu("📧 Thư tự động")
    .addItem("① Kích hoạt (dán mã)", "kichHoat")
    .addItem("Gửi ngay các thư đang chờ", "guiNgay")
    .addSeparator()
    .addItem("Tạm tắt thư tự động", "tamTat")
    .addToUi();
}
function goi_(o) {
  var r = UrlFetchApp.fetch(API, { method: "post", contentType: "text/plain;charset=utf-8", payload: JSON.stringify(o), muteHttpExceptions: true, followRedirects: true });
  try { return JSON.parse(r.getContentText()); } catch (e) { return { ok: false, loi: "Máy chủ đang bận (mã " + r.getResponseCode() + "), thử lại sau ít phút." }; }
}
function toi_() { try { return Session.getEffectiveUser().getEmail() || ""; } catch (e) { return ""; } }
function quota_() { try { return MailApp.getRemainingDailyQuota(); } catch (e) { return 0; } }
function trangThai_(s) { try { var sh = SpreadsheetApp.getActive().getSheetByName("Hướng dẫn"); if (sh) sh.getRange("B14").setValue("TRẠNG THÁI: " + s); } catch (e) { } }
function nhatKy_(rows) {
  if (!rows.length) return;
  try {
    var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName("Nhật ký thư") || ss.insertSheet("Nhật ký thư");
    if (sh.getLastRow() < 1) sh.appendRow(["Thời gian", "Gửi tới", "CC", "Tiêu đề", "Kết quả"]);
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, 5).setValues(rows);
    if (sh.getLastRow() > 3000) sh.deleteRows(2, sh.getLastRow() - 3000);
  } catch (e) { }
}
function datLich_() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "guiThu") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("guiThu").timeBased().everyMinutes(10).create();
}
function kichHoat() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt("Kích hoạt thư tự động", "Dán MÃ KÍCH HOẠT (App Giáo viên → Lớp học của tôi → ✉️ Thư tự động):", ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var k = String(r.getResponseText() || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
  if (k.length < 8) { ui.alert("Mã chưa đúng – thầy cô chép lại mã ở App Giáo viên nhé."); return; }
  var me = toi_(), j = goi_({ a: "lp_thu_on", k: k, g: me, quota: quota_() });
  if (!j || !j.ok) { ui.alert((j && j.loi) || "Chưa kết nối được máy chủ, thầy cô thử lại."); return; }
  PropertiesService.getScriptProperties().setProperties({ K: k, G: me });
  datLich_();
  try {
    MailApp.sendEmail({ to: me, name: j.ten || "Lớp học của tôi", subject: "✅ Đã bật thư tự động – Lớp học của tôi (App Giáo viên Toán)",
      htmlBody: '<div style="font:15px/1.6 Arial,sans-serif;color:#0b1f3a"><p>Thư tự động đã hoạt động.</p><p>Từ giờ, mỗi khi học sinh lớp thầy cô nộp bài đề online (giao theo lớp), thư kết quả sẽ tự gửi từ Gmail này (<b>' + me + '</b>) tới học sinh và phụ huynh, khoảng 10 phút một lần.</p><p>Xem các thư đã gửi ở tab <b>Nhật ký thư</b> trong file "Thư tự động – Lớp học của tôi" trên Google Drive.</p><p style="color:#5d6678;font-size:13px">App Giáo viên Toán · toanthayphung.vn</p></div>' });
  } catch (e) { }
  trangThai_("ĐANG HOẠT ĐỘNG – gửi từ " + me + " (kích hoạt " + Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm") + ")");
  guiThu();
  ui.alert("✅ Đã bật thư tự động!\n\nCứ 10 phút file này tự gửi thư kết quả bằng Gmail " + me + ".\nThầy cô có thể đóng file – không cần mở thường xuyên.");
}
function guiNgay() { var n = guiThu(); SpreadsheetApp.getUi().alert(n == null ? "Thầy cô cần Kích hoạt trước." : "Đã gửi " + n + " thư."); }
function tamTat() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "guiThu") ScriptApp.deleteTrigger(t); });
  trangThai_("ĐÃ TẠM TẮT – muốn bật lại: menu 📧 Thư tự động → ① Kích hoạt");
  SpreadsheetApp.getUi().alert("Đã tạm tắt. Muốn bật lại: menu 📧 Thư tự động → ① Kích hoạt (dán lại mã).");
}
/* chạy 10 phút / lần */
function guiThu() {
  var P = PropertiesService.getScriptProperties(), k = P.getProperty("K"); if (!k) return null;
  var L = LockService.getScriptLock(); if (!L.tryLock(5000)) return 0;
  try {
    var q = quota_(), j = goi_({ a: "lp_thu", k: k, g: toi_(), quota: q });
    if (!j || !j.ok) { trangThai_("LỖI: " + ((j && j.loi) || "không kết nối được máy chủ") + " – " + new Date().toLocaleString()); return 0; }
    if (j.tat) { trangThai_("ĐANG TẮT (bật lại trong App Giáo viên hoặc menu Kích hoạt)"); return 0; }
    var ok = [], loi = [], log = [], now = new Date();
    (j.thu || []).forEach(function (t) {
      try {
        var o = { to: t.to, subject: t.su, htmlBody: t.html, name: j.ten || "Thầy/cô" }; if (t.cc) o.cc = t.cc;
        MailApp.sendEmail(o); ok.push(t.id); log.push([now, t.to, t.cc || "", t.su, "Đã gửi"]);
      } catch (e) { loi.push({ id: t.id, e: String(e && e.message || e) }); log.push([now, t.to, t.cc || "", t.su, "Lỗi: " + String(e && e.message || e).slice(0, 120)]); }
    });
    if (ok.length || loi.length) goi_({ a: "lp_thu_xong", k: k, ok: ok, loi: loi, quota: quota_() });
    nhatKy_(log);
    return ok.length;
  } finally { L.releaseLock(); }
}
