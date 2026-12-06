/* =====================================================================
   TƯƠNG TÁC WEB toanthayphung.vn – 👍 Thích · ❤️ Tym · ↗ Chia sẻ · 👁 Lượt xem (22/11/2026)
   CÁCH CÀI (chỉ 1 lần, khoảng 3 phút – giữ nguyên link /exec cũ):
   1) Mở Google Sheet có Apps Script chấm bài luyện đề → Tiện ích mở rộng → Apps Script.
   2) Bấm dấu + cạnh chữ "Tệp" → Tập lệnh → đặt tên TuongTac → xoá hết chữ có sẵn → dán TOÀN BỘ file này → Lưu.
   3) Mở file Code.gs (file cũ), tìm dòng   function doGet(e){
      ngay DƯỚI dòng đó thêm đúng 1 dòng:
        if (e && e.parameter && e.parameter.tt) return tuongTac_(e.parameter);
      → Lưu.
   4) Triển khai → Quản lý các bản triển khai → bút chì (Chỉnh sửa) → Phiên bản: "Phiên bản mới" → Triển khai.
      (KHÔNG tạo bản triển khai mới – để giữ nguyên link /exec đang dùng trên web.)
   5) Kiểm tra: mở link  <link /exec>?tt=tatca  → thấy {"ok":true,"tt":1,"m":{...}} là xong.
   Số liệu nằm ở tab "Tuong tac" (tự tạo): Mã bài | Tên bài | Lượt xem | Thích | Tym | Chia sẻ | Cập nhật.
   Mã bài: tl:… = tài liệu, bv:… = bài viết, ld:… = đề online.
   ===================================================================== */
var TT_TAB = "Tuong tac";

function tuongTac_(p) {
  var out;
  try { out = ttXuLy_(p); } catch (err) { out = { ok: false, tt: 1, error: String(err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function ttSheet_() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(TT_TAB);
  if (!sh) {
    sh = ss.insertSheet(TT_TAB);
    sh.getRange(1, 1, 1, 7).setValues([["Mã bài", "Tên bài", "Lượt xem", "Thích", "Tym", "Chia sẻ", "Cập nhật"]]).setFontWeight("bold");
    sh.setFrozenRows(1); sh.setColumnWidth(1, 320); sh.setColumnWidth(2, 380);
  }
  return sh;
}

// Bảng đếm toàn bộ { "tl:slug": [xem, thich, tym, chiase] } – nhớ đệm 2 phút cho nhanh
function ttTatCa_(sh) {
  var cache = CacheService.getScriptCache(), c = cache.get("tt_all");
  if (c) { try { return JSON.parse(c); } catch (e) {} }
  var m = {}, last = sh.getLastRow();
  if (last > 1) {
    var v = sh.getRange(2, 1, last - 1, 6).getValues();
    for (var i = 0; i < v.length; i++) if (v[i][0]) m[v[i][0]] = [Number(v[i][2]) || 0, Number(v[i][3]) || 0, Number(v[i][4]) || 0, Number(v[i][5]) || 0];
  }
  try { cache.put("tt_all", JSON.stringify(m), 120); } catch (e) {}
  return m;
}

function ttXuLy_(p) {
  var a = String(p.tt || ""), sh = ttSheet_();
  if (a === "tatca") return { ok: true, tt: 1, m: ttTatCa_(sh) };
  var k = String(p.k || "").slice(0, 120);
  if (!/^(tl|bv|ld):[a-z0-9][a-z0-9-]*$/.test(k)) return { ok: false, tt: 1, error: "Mã bài không hợp lệ" };
  if (a === "lay") { var r0 = ttTatCa_(sh)[k] || [0, 0, 0, 0]; return { ok: true, tt: 1, k: k, xem: r0[0], thich: r0[1], tym: r0[2], chiase: r0[3] || 0 }; }
  var cot = { xem: 0, thich: 1, tym: 2, chiase: 3 }[a];
  if (cot === undefined) return { ok: false, tt: 1, error: "Yêu cầu không hợp lệ" };
  var d = (a === "xem" || a === "chiase") ? 1 : (String(p.d) === "-1" ? -1 : 1);
  var ten = String(p.t || "").slice(0, 200);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var last = sh.getLastRow(), row = 0;
    if (last > 1) {
      var keys = sh.getRange(2, 1, last - 1, 1).getValues();
      for (var i = 0; i < keys.length; i++) if (keys[i][0] === k) { row = i + 2; break; }
    }
    if (!row) { row = last + 1; sh.getRange(row, 1, 1, 7).setValues([[k, ten, 0, 0, 0, 0, new Date()]]); }
    var rg = sh.getRange(row, 2, 1, 6), v = rg.getValues()[0];      // [tên, xem, thích, tym, chia sẻ, cập nhật]
    var so = [Number(v[1]) || 0, Number(v[2]) || 0, Number(v[3]) || 0, Number(v[4]) || 0];
    so[cot] = Math.max(0, so[cot] + d);
    rg.setValues([[v[0] || ten, so[0], so[1], so[2], so[3], new Date()]]);
    // cập nhật luôn bảng nhớ đệm
    var cache = CacheService.getScriptCache(), c = cache.get("tt_all");
    if (c) { try { var m = JSON.parse(c); m[k] = so; cache.put("tt_all", JSON.stringify(m), 120); } catch (e) { cache.remove("tt_all"); } }
    return { ok: true, tt: 1, k: k, xem: so[0], thich: so[1], tym: so[2], chiase: so[3] };
  } finally { lock.releaseLock(); }
}
