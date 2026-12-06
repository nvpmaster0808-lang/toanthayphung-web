/* =====================================================================
   TRỢ GIẢNG + TẢI NHANH KHU VỰC GIÁO VIÊN – toanthayphung.vn (bản 101, 27/11/2026)
   ---------------------------------------------------------------------
   Tệp MỚI, dán thêm vào dự án Apps Script chấm bài (dự án có Code.gs và DeVIP.gs).
   KHÔNG sửa Code.gs / DeVIP.gs đang chạy, chỉ thêm 2 dòng gọi (xem bước 3).

   • MẬT KHẨU CỦA THẦY (MAT_KHAU trong Code.gs) GIỮ NGUYÊN, vẫn toàn quyền như cũ.
   • MAT_KHAU_TRO_GIANG (dòng dưới): mật khẩu riêng cho trợ giảng.
     Trợ giảng làm THAY THẦY toàn bộ khu vực giáo viên: xem mọi thống kê, tải PDF / Excel, đổi pass đề VIP,
     mở/khoá làm bài, mở/ẩn đáp án, hẹn giờ, cấp quyền làm lại, gửi Gmail báo cáo, xoá bài để em làm lại.
     Trợ giảng KHÔNG biết mật khẩu của thầy. Mọi thao tác thay đổi của trợ giảng ghi ở tab "Nhật ký trợ giảng".
     Muốn thu hồi quyền trợ giảng: đổi MAT_KHAU_TRO_GIANG sang mật khẩu khác → Lưu → Triển khai phiên bản mới.
   • Tải nhanh: web chỉ tải các bài nộp MỚI kể từ lần trước (trước đây lần nào cũng tải lại toàn bộ tab "Kết quả").

   CÀI ĐẶT (khoảng 3 phút):
   1. Google Sheet "Danh sách tài liệu web" → Tiện ích mở rộng → Apps Script.
   2. Bấm + cạnh "Tệp" → Tập lệnh → đặt tên TroGiang → dán TOÀN BỘ tệp này → sửa dòng MAT_KHAU_TRO_GIANG
      thành mật khẩu thầy muốn đưa trợ giảng (KHÁC mật khẩu của thầy) → 💾 Lưu.
   3. Mở Code.gs, thêm 2 dòng (đặt NGAY DƯỚI dòng mở đầu của hàm, TRÊN các dòng _vip đã có):
        ngay dưới   function doGet(e){    thêm:   var _trg = trgGet_(e); if (_trg) return _trg;
        ngay dưới   function doPost(e){   thêm:   var _trg = trgPost_(e); if (_trg) return _trg;
      → 💾 Lưu.
   4. Chọn hàm trgKiemTra → ▶ Chạy (lần đầu Google hỏi quyền thì cho phép) → nhật ký hiện "SẴN SÀNG".
   5. Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản: Phiên bản mới → Triển khai (link /exec giữ nguyên).
   ===================================================================== */
const MAT_KHAU_TRO_GIANG = "DOI_MAT_KHAU_TRO_GIANG";   // ← mật khẩu cho trợ giảng (khác mật khẩu của thầy)

// Link /exec các lộ trình đề cá nhân hoá mà trợ giảng được xem (giống CAU_HINH_GV.LO_TRINH trong assets/giao-vien.js).
// Máy chủ đọc hộ bằng mật khẩu của thầy, mật khẩu không bao giờ gửi về máy trợ giảng. Thêm lộ trình mới: thêm 1 dòng.
const TRG_LO_TRINH = [
  "https://script.google.com/macros/s/AKfycbyEQ_O8v3AZtwGKNw8bmpCifkCo2iICgTz-Zcja6PYs9xCIi5dRJ-DRvmf2xxpdAd1Y/exec"
];
const TRG_SAI_TOI_DA = 8;   // chung bộ đếm sai mật khẩu với Code.gs (khoá 15 phút)

function trgMk_() { try { return typeof MAT_KHAU === "string" ? MAT_KHAU : ""; } catch (err) { return ""; } }
function trgQuyen_(key) {   // "admin" = thầy · "tg" = trợ giảng · "" = sai
  key = String(key == null ? "" : key);
  const mk = trgMk_(), tg = String(MAT_KHAU_TRO_GIANG || "");
  if (mk && mk !== "DOI_MAT_KHAU_NAY" && key === mk) return "admin";
  if (tg && tg !== "DOI_MAT_KHAU_TRO_GIANG" && tg !== mk && tg.length >= 4 && key === tg) return "tg";
  return "";
}
function trgKhoa_() { return (+CacheService.getScriptCache().get("sai_mk") || 0) >= TRG_SAI_TOI_DA; }
function trgOut_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function trgHash_(s) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, s, Utilities.Charset.UTF_8)).replace(/=+$/, ""); }
function trgTab_() {
  if (typeof tab_ === "function") return tab_();
  return SpreadsheetApp.getActive().getSheetByName(typeof TEN_TAB === "string" ? TEN_TAB : "Kết quả");
}
function trgPutBig_(k, s, ttl) { if (typeof putBig_ === "function") putBig_(k, s, ttl); else if (s.length < 95000) CacheService.getScriptCache().put(k, s, ttl); }
function trgGetBig_(k) { return typeof getBig_ === "function" ? getBig_(k) : CacheService.getScriptCache().get(k); }

/* ---------------- GET: khu vực giáo viên (?key=…) ----------------
   Sai mật khẩu / đang bị khoá → trả null để Code.gs xử lý y như cũ (đếm sai, báo lỗi). */
function trgGet_(e) {
  const p = (e && e.parameter) || {};
  if (p.key === undefined || trgKhoa_()) return null;
  const q = trgQuyen_(p.key); if (!q) return null;
  if (p.lt !== undefined) return trgOut_(trgLoTrinh_(p.lt));
  if (p.ping) return trgOut_({ ok: true, role: q });

  try { if (typeof xaHang_ === "function") xaHang_(); } catch (err) { }   // ghi nốt bài đang chờ trong hàng đợi (Code.gs bản 3)
  const sh = trgTab_(), last = sh ? sh.getLastRow() : 0;
  const head = typeof TIEU_DE_KQ !== "undefined" && TIEU_DE_KQ.length ? TIEU_DE_KQ.slice() : null;
  const nc = head ? head.length : (sh ? Math.max(9, sh.getLastColumn()) : 9);
  const tu = parseInt(p.tu, 10) || 0;
  let rows = null, inc = false, h = "";
  if (sh && tu >= 2 && tu <= last && p.h) {                       // máy đã có đến dòng tu: kiểm dòng đó còn đúng không
    const r = sh.getRange(tu, 1, 1, nc).getDisplayValues()[0];
    if (trgHash_(JSON.stringify(r)) === String(p.h)) {
      inc = true; h = String(p.h);
      rows = tu < last ? sh.getRange(tu + 1, 1, last - tu, nc).getDisplayValues() : [];
    }
  }
  if (!inc) {   // tải đủ: hàng tiêu đề + tối đa 5.000 bài mới nhất (giống Code.gs; 2 giờ sáng tab được dọn → tự tải đủ lại)
    const n = Math.min(5000, Math.max(0, last - 1));
    const hd = head || (sh && last ? sh.getRange(1, 1, 1, nc).getDisplayValues()[0] : []);
    rows = [hd].concat(n ? sh.getRange(last - n + 1, 1, n, nc).getDisplayValues() : []);
    if (n) h = trgHash_(JSON.stringify(rows[rows.length - 1]));
  } else if (rows.length) h = trgHash_(JSON.stringify(rows[rows.length - 1]));

  let keys = {};
  try { if (typeof allExams_ === "function") { const all = allExams_(); Object.keys(all).forEach(function (ma) { keys[ma] = keysOf_(all[ma]).keys; }); } } catch (err) { }
  const kh = trgHash_(JSON.stringify(keys));
  const o = { ok: true, role: q, inc: inc, n: last, h: h, kh: kh, rows: rows, tongDong: Math.max(0, last - 1) };
  if (String(p.kh || "") !== kh) o.keys = keys;                    // đáp án không đổi thì không gửi lại
  return trgOut_(o);
}

/* lộ trình cá nhân hoá: chỉ đọc hộ các link có trong TRG_LO_TRINH (giữ 60 giây cho nhanh) */
function trgLoTrinh_(u) {
  u = String(u || "").trim();
  if (TRG_LO_TRINH.map(function (x) { return String(x).trim(); }).indexOf(u) < 0) return { ok: false, loi: "Lộ trình này chưa có trong danh sách TRG_LO_TRINH (tệp TroGiang.gs) – thầy thêm link /exec của lộ trình vào đó." };
  const ck = "trg_lt_" + trgHash_(u).slice(0, 16), hit = trgGetBig_(ck);
  if (hit) { try { return JSON.parse(hit); } catch (err) { } }
  const r = UrlFetchApp.fetch(u + (u.indexOf("?") >= 0 ? "&" : "?") + "action=gv&key=" + encodeURIComponent(trgMk_()), { muteHttpExceptions: true, followRedirects: true });
  const t = r.getContentText();
  let j; try { j = JSON.parse(t); } catch (err) { return { ok: false, loi: "Apps Script của lộ trình chưa trả lời đúng." }; }
  if (j && j.ok) trgPutBig_(ck, t, 60);
  return j;
}

/* ---------------- POST: đề VIP của trợ giảng ----------------
   Trợ giảng làm được MỌI việc như thầy trong khu vực giáo viên: đổi pass, mở/khoá làm bài, mở/ẩn đáp án, hẹn giờ,
   cấp quyền làm lại, gửi Gmail báo cáo, xoá bài để em làm lại. Máy chủ thay mật khẩu trợ giảng bằng mật khẩu của thầy
   rồi chuyển cho DeVIP.gs (mật khẩu thầy không gửi về máy trợ giảng). Mỗi thao tác thay đổi được ghi vào tab "Nhật ký trợ giảng".
   Mật khẩu thầy / học sinh / sai mật khẩu → trả null, DeVIP.gs xử lý như cũ. */
function trgPost_(e) {
  const body = e && e.postData && e.postData.contents || "";
  if (!body || body.charAt(0) !== "{" || body.indexOf('"gv_vip') < 0) return null;
  let p; try { p = JSON.parse(body); } catch (err) { return null; }
  const a = String(p.a || ""); if (a.indexOf("gv_vip") !== 0) return null;
  if (trgKhoa_() || trgQuyen_(p.key) !== "tg") return null;
  if (typeof vipPost_ !== "function") return trgOut_({ ok: false, error: "Dự án chưa có tệp DeVIP.gs." });
  if (a !== "gv_vip") trgGhi_(p);
  p.key = trgMk_();
  return vipPost_({ postData: { contents: JSON.stringify(p), type: "text/plain" }, parameter: (e && e.parameter) || {} });
}
function trgGhi_(p) {   // nhật ký thao tác của trợ giảng (thầy mở tab "Nhật ký trợ giảng" để xem)
  try {
    const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName("Nhật ký trợ giảng");
    if (!sh) { sh = ss.insertSheet("Nhật ký trợ giảng"); sh.appendRow(["Thời gian", "Việc", "Mã đề", "Chi tiết"]); sh.setFrozenRows(1); }
    const viec = { gv_vip_set: "Đổi cài đặt đề VIP", gv_vip_mail: "Gửi Gmail báo cáo", gv_vip_xoa: "Xoá bài làm" }[p.a] || p.a;
    const ct = []; ["pass", "lam", "da", "hen", "lamLai", "mailXong", "id", "lai"].forEach(function (k) { if (p[k] !== undefined && p[k] !== "") ct.push(k + "=" + String(p[k]).slice(0, 40)); });
    sh.appendRow([Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss"), viec, String(p.made || ""), "'" + ct.join(" · ")]);
  } catch (err) { }
}

/* chạy tay 1 lần sau khi dán để kiểm tra */
function trgKiemTra() {
  const mk = trgMk_(), tg = String(MAT_KHAU_TRO_GIANG || "");
  Logger.log(mk && mk !== "DOI_MAT_KHAU_NAY" ? "Mật khẩu của thầy (MAT_KHAU trong Code.gs): đã có – giữ nguyên." : "⚠ Chưa thấy MAT_KHAU trong Code.gs");
  if (!tg || tg === "DOI_MAT_KHAU_TRO_GIANG") Logger.log("⚠ Thầy chưa đặt MAT_KHAU_TRO_GIANG (dòng đầu tệp TroGiang.gs).");
  else if (tg === mk) Logger.log("⚠ Mật khẩu trợ giảng đang TRÙNG mật khẩu của thầy – thầy đặt mật khẩu khác.");
  else if (tg.length < 4) Logger.log("⚠ Mật khẩu trợ giảng quá ngắn (tối thiểu 4 kí tự).");
  else Logger.log("Mật khẩu trợ giảng: đã đặt (" + tg.length + " kí tự).");
  const sh = trgTab_(); Logger.log("Tab kết quả: " + (sh ? (sh.getLastRow() - 1) + " bài nộp" : "chưa có"));
  Logger.log("Đề VIP: " + (typeof vipGvDs_ === "function" ? "có DeVIP.gs" : "chưa có DeVIP.gs"));
  TRG_LO_TRINH.forEach(function (u, i) {
    try { const j = trgLoTrinh_(u); Logger.log("Lộ trình " + (i + 1) + ": " + (j && j.ok ? "đọc được (" + ((j.giao || []).length) + " bài)" : "lỗi – " + ((j && (j.loi || j.error)) || "?"))); }
    catch (err) { Logger.log("Lộ trình " + (i + 1) + ": lỗi – " + err); }
  });
  Logger.log("Kiểm tra 2 dòng gọi trong Code.gs: sau khi Triển khai phiên bản mới, mở <link /exec>?key=<mật khẩu trợ giảng>&ping=1 → thấy \"role\":\"tg\" là xong. SẴN SÀNG.");
}
