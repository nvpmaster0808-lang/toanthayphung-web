/* =====================================================================
   PHẢN HỒI TỪNG BƯỚC LỜI GIẢI – toanthayphung.vn (23/11/2026)
   Trên web, khi học sinh xem lời giải sau khi nộp bài, mỗi bước có 2 nút: 👍 Dễ hiểu · 🤔 Khó hiểu
   (bấm Khó hiểu thì có ô "Em chưa hiểu chỗ nào?" không bắt buộc). Tệp này ghi số liệu vào tab
   "Phan hoi loi giai" của Google Sheet. Khi em bấm Khó hiểu, web hiện NGAY phần "Giải thích chi tiết
   bước này" lấy từ tab "Giai thich buoc" (Claude soạn sẵn cho mọi bước của mọi đề online; bước nào bị
   bấm Khó hiểu mà chưa có thì được đánh dấu "Cần sửa" và Claude soạn ưu tiên trong lượt chạy tự động kế tiếp).

   CÁCH CÀI (chỉ 1 lần, khoảng 3 phút – giữ nguyên link /exec cũ, KHÔNG phải sửa web):
   1) Mở Google Sheet "Danh sách tài liệu web" → Tiện ích mở rộng → Apps Script.
   2) Bấm dấu + cạnh chữ "Tệp" → Tập lệnh → đặt tên PhanHoiLoiGiai → xoá hết chữ có sẵn → dán TOÀN BỘ file này → 💾 Lưu.
   3) Mở file Code.gs, tìm dòng   function doGet(e){
      ngay DƯỚI dòng đó (cạnh dòng tuongTac_ đã thêm hôm 22/11) thêm đúng 1 dòng:
        if (e && e.parameter && e.parameter.ph) return phanHoi_(e.parameter);
      → 💾 Lưu.
   4) Triển khai → Quản lý các bản triển khai → bút chì (Chỉnh sửa) → Phiên bản: "Phiên bản mới" → Triển khai.
      (KHÔNG tạo bản triển khai mới – để giữ nguyên link /exec đang dùng trên web.)
   5) Kiểm tra: mở link  <link /exec>?ph=1  → thấy {"ok":false,"ph":1,...} là đã cài xong.

   Tab "Phan hoi loi giai" (tự tạo nếu chưa có):
   Khóa | Mã đề | Tên đề | Câu | Dòng | Nội dung bước | Dễ hiểu | Khó hiểu | % khó hiểu | Góp ý của HS | Trạng thái | Cập nhật | Ghi chú
   Tab "Giai thich buoc": Khóa | Mã đề | Câu | Nội dung bước | Giải thích chi tiết | Ngày soạn
   ===================================================================== */
var PH_TAB = "Phan hoi loi giai";
var PH_HEAD = ["Khóa", "Mã đề", "Tên đề", "Câu", "Dòng", "Nội dung bước", "Dễ hiểu", "Khó hiểu", "% khó hiểu", "Góp ý của HS", "Trạng thái", "Cập nhật", "Ghi chú"];
var GT_TAB = "Giai thich buoc";   // giải thích chi tiết từng bước (Claude soạn): Khóa | Mã đề | Câu | Nội dung bước | Giải thích chi tiết | Ngày soạn

/* Tra giải thích chi tiết của 1 bước – nhớ đệm 10 phút */
function phGiaiThich_(key) {
  var C = CacheService.getScriptCache(), ck = "gt_" + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, key, Utilities.Charset.UTF_8));
  var hit = C.get(ck); if (hit !== null) return hit;
  var sh = SpreadsheetApp.getActive().getSheetByName(GT_TAB), txt = "";
  if (sh && sh.getLastRow() > 1) {
    var cell = sh.getRange(2, 1, sh.getLastRow() - 1, 1).createTextFinder(key).matchEntireCell(true).matchCase(true).findNext();
    if (cell) txt = String(sh.getRange(cell.getRow(), 5).getDisplayValue() || "");
  }
  try { C.put(ck, txt, txt ? 600 : 120); } catch (e) {}
  return txt;
}

function phanHoi_(p) {
  var out;
  try { out = phXuLy_(p); } catch (err) { out = { ok: false, ph: 1, error: String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* Mã của 1 bước – GIỐNG HỆT hàm phHash trên web */
function phHash_(s) {
  s = String(s).trim(); var h = 5381;
  for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
/* Tách lời giải thành các bước – GIỐNG HỆT hàm phChunks trên web */
function phChunks_(lg) {
  var out = [], cur = null, st = 0, lines = String(lg || "").split(/\r?\n/);
  for (var i = 0; i < lines.length; i++) {
    if (cur === null) { cur = lines[i]; st = i; } else cur += "\n" + lines[i];
    var z = cur.replace(/\\\$/g, ""), dd = z.split("$$").length - 1, sg = z.replace(/\$\$/g, "").split("$").length - 1;
    if (dd % 2 === 0 && sg % 2 === 0) { out.push({ t: cur, i: st }); cur = null; }
  }
  if (cur !== null) out.push({ t: cur, i: st });
  return out;
}

function phSheet_() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(PH_TAB);
  if (!sh) {
    sh = ss.insertSheet(PH_TAB);
    sh.getRange(1, 1, 1, PH_HEAD.length).setValues([PH_HEAD]).setFontWeight("bold");
    sh.setFrozenRows(1); sh.setColumnWidth(1, 210); sh.setColumnWidth(6, 420); sh.setColumnWidth(10, 260); sh.setColumnWidth(13, 420);
  }
  return sh;
}
function phSafe_(s) { s = String(s == null ? "" : s); return /^[=+\-@]/.test(s) ? "'" + s : s; }

function phXuLy_(p) {
  var C = CacheService.getScriptCache(), m = Math.floor(Date.now() / 60000);
  // chống bấm ảo: mỗi máy tối đa 40 lượt / phút, toàn web tối đa 3000 lượt / phút
  var vid = String(p.vid || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 40);
  if (vid) { var kv = "ph_" + vid + "_" + m, nv = (+C.get(kv) || 0) + 1; C.put(kv, String(nv), 120); if (nv > 40) return { ok: false, ph: 1, error: "Gửi quá nhanh" }; }
  var ka = "ph_all_" + m, na = (+C.get(ka) || 0) + 1; C.put(ka, String(na), 120); if (na > 3000) return { ok: false, ph: 1, busy: 1 };

  var v = String(p.v || "");
  if (["de", "kho", "gy", "gt"].indexOf(v) < 0) return { ok: false, ph: 1, error: "Yêu cầu không hợp lệ" };
  if (v === "gt") {                                     // chỉ xem giải thích chi tiết, không đếm
    var gk = String(p.ma || "").slice(0, 60) + "|" + String(p.q || "").slice(0, 20) + "|" + String(p.h || "").slice(0, 16);
    return { ok: true, ph: 1, gt: phGiaiThich_(gk) };
  }
  var ex = getExam_(p.ma);                               // hàm có sẵn trong Code.gs (đọc tab "Luyện đề")
  if (!ex) return { ok: false, ph: 1, error: "Không có đề" };
  var qid = String(p.q || "").slice(0, 20), q = null;
  for (var i = 0; i < ex.qs.length; i++) if (ex.qs[i].id === qid) q = ex.qs[i];
  if (!q || !q.lg) return { ok: false, ph: 1, error: "Không có câu" };
  var h = String(p.h || "").slice(0, 16), ch = null, all = phChunks_(q.lg);
  for (var j = 0; j < all.length; j++) if (phHash_(all[j].t) === h) { ch = all[j]; break; }
  if (!ch) return { ok: false, ph: 1, error: "Bước này đã được viết lại" };

  var key = ex.ma + "|" + qid + "|" + h;
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = phSheet_(), last = sh.getLastRow(), row = 0;
    if (last > 1) {
      var keys = sh.getRange(2, 1, last - 1, 1).getValues();
      for (var r = 0; r < keys.length; r++) if (keys[r][0] === key) { row = r + 2; break; }
    }
    if (!row) {
      row = last + 1;
      var cau = "Phần " + q.phan + " – Câu " + q.cau;
      sh.getRange(row, 1, 1, PH_HEAD.length).setValues([[key, phSafe_(ex.ma), phSafe_(ex.ten), cau, ch.i + 1, phSafe_(ch.t), 0, 0, "", "", "", new Date(), ""]]);
    }
    var rg = sh.getRange(row, 7, 1, 6), x = rg.getValues()[0];   // [dễ, khó, %, góp ý, trạng thái, cập nhật]
    var de = Number(x[0]) || 0, kho = Number(x[1]) || 0, gy = String(x[3] || ""), tt = String(x[4] || "");
    var bo = String(p.bo || "");
    if (v === "de") { de++; if (bo === "kho") kho = Math.max(0, kho - 1); }
    if (v === "kho") { kho++; if (bo === "de") de = Math.max(0, de - 1); }
    if (v === "gy") {
      var t = String(p.gy || "").replace(/[\u0000-\u001f\u007f<>]/g, " ").trim().slice(0, 150);
      if (t) gy = (Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM") + ": " + t + (gy ? "\n" + gy : "")).slice(0, 1500);
    }
    if (kho > 0 && !tt) tt = "Cần sửa";
    var pct = de + kho ? Math.round(kho / (de + kho) * 100) + "%" : "";
    rg.setValues([[de, kho, pct, gy, tt, new Date()]]);
    return { ok: true, ph: 1, de: de, kho: kho };
  } finally { lock.releaseLock(); }
}
