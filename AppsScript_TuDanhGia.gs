/* =====================================================================
   TỰ ĐÁNH GIÁ + CỘNG THỜI GIAN DƯ CHO ĐỀ VIP CHIA PHẦN – toanthayphung.vn – bản 125 (28/11/2026)
   ---------------------------------------------------------------------
   Tệp này chạy CHUNG dự án Apps Script chấm bài (dự án có tệp DeVIP), dùng lại các hàm vip…_ của DeVIP.
   KHÔNG sửa tệp DeVIP đang chạy.

   1) Hai nút cho học sinh ở mỗi câu đề VIP: "🤔 Không chắc chắn" và "🙈 Chưa biết làm".
      Nộp bài xong, web gửi các lựa chọn này lên đây; máy chủ ghép với kết quả chấm thành 5 nhóm
      (Đúng–chắc, Đúng–không chắc, Sai–không chắc, Chưa biết làm, Sai–chắc chắn) và ghi vào tab
      "VIP – Tự đánh giá" (mỗi bài một dòng, kèm danh sách câu + dạng của từng nhóm) để thầy/trợ giảng
      lọc, xuất Excel, lập bản đồ lỗ hổng.
   2) Đề chia phần (cột "VIP – Mã đề gốc" của mọi phần ghi mã VIP của phần 1): khi học sinh mở phần sau,
      máy chủ tính thời gian còn dư của các phần trước em ĐÃ NỘP:
        cộng thêm = (tổng thời gian quy định các phần đã làm) − (tổng thời gian em thực làm), không âm.

   CÀI ĐẶT (1 lần, khoảng 2 phút – giữ nguyên link /exec):
   1) Mở Apps Script của dự án chấm bài (dự án có tệp DeVIP).
   2) Bấm + cạnh "Tệp" → Tập lệnh → đặt tên TuDanhGia → xoá chữ có sẵn → dán TOÀN BỘ tệp này → 💾 Lưu.
   3) Mở Code.gs, tìm dòng  function doPost(e){  → ngay DƯỚI dòng đó (TRÊN dòng _vip đã có) thêm đúng 1 dòng:
           var _tt = ttPost_(e); if (_tt) return _tt;
      → 💾 Lưu.
   4) Chọn hàm  ttKiemTra  → ▶ Chạy → nhật ký hiện "TỰ ĐÁNH GIÁ: ĐÃ SẴN SÀNG".
   5) Triển khai → Quản lý các bản triển khai → bút chì → Phiên bản: "Phiên bản mới" → Triển khai.
   ===================================================================== */
var TT_TAB = "VIP – Tự đánh giá";
var TT_HEAD = ["Thời gian", "ID bài làm", "Mã số", "Họ và tên", "Mã đề", "Bộ đề", "Điểm",
  "Đúng – chắc", "Đúng – không chắc", "Sai – không chắc", "Chưa biết làm", "Sai – chắc chắn", "Chưa làm",
  "Câu SAI – CHẮC CHẮN (ưu tiên vá)", "Câu CHƯA BIẾT LÀM", "Câu SAI – KHÔNG CHẮC", "Câu ĐÚNG – KHÔNG CHẮC", "Câu CHƯA LÀM", "Cờ (JSON)"];

function ttOut_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function ttPost_(e) {
  var body = e && e.postData && e.postData.contents || "";
  if (!body || body.charAt(0) !== "{" || body.indexOf('"tt_') < 0) return null;
  var p; try { p = JSON.parse(body); } catch (err) { return null; }
  var a = String(p.a || "");
  if (a !== "tt_tg" && a !== "tt_luu") return null;
  try { return ttOut_(a === "tt_tg" ? ttTg_(p) : ttLuu_(p)); }
  catch (err) { console.error(err && err.stack || err); return ttOut_({ ok: false, busy: /Lock|timed out|too many/i.test(String(err)), error: "Máy chủ đang bận." }); }
}

function ttSo_(ma) { var m = String(ma || "").match(/(\d+)$/); return m ? +m[1] : 0; }

/* các phần cùng bộ với đề made, xếp theo số mã VIP */
function ttBo_(all, made) {
  var e = all[made]; if (!e) return null;
  var goc = vipMade_(e.goc) || "";
  if (!goc) return null;
  var ds = Object.keys(all).filter(function (k) { return k === goc || vipMade_(all[k].goc) === goc; });
  ds.sort(function (a, b) { return ttSo_(a) - ttSo_(b); });
  return ds.length > 1 ? { goc: goc, ds: ds } : null;
}

/* thời gian cộng thêm (giây) khi mở phần made */
function ttTg_(p) {
  var ma = vipMa_(p.ma), made = vipMade_(p.made);
  if (!ma || !made) return { ok: false, error: "Thiếu mã số hoặc mã đề." };
  var all = vipAll_(), bo = ttBo_(all, made);
  if (!bo) return { ok: true, giay: 0 };
  var idx = bo.ds.indexOf(made), cho = 0, dung = 0, phan = [];
  for (var i = 0; i < idx; i++) {
    var m = bo.ds[i], lam = vipBaiAll_(m).filter(function (b) { return b.ma === ma; });
    if (!lam.length) continue;
    var b = lam[lam.length - 1], tgm = (all[m].tg || 0) * 60;
    cho += tgm; dung += Math.min(+b.giay || 0, tgm * 3);
    phan.push(m);
  }
  return { ok: true, giay: Math.max(0, Math.round(cho - dung)), bo: bo.goc, tu: phan };
}

function ttSheet_() {
  var ss = vipSS_(), sh = ss.getSheetByName(TT_TAB);
  if (!sh) {
    sh = ss.insertSheet(TT_TAB);
    sh.getRange(1, 1, 1, TT_HEAD.length).setValues([TT_HEAD]).setFontWeight("bold").setBackground("#fde9b0").setWrap(true);
    sh.setFrozenRows(1); sh.getRange("B:C").setNumberFormat("@");
  }
  return sh;
}

/* lưu cờ tự đánh giá của một bài vừa nộp */
function ttLuu_(p) {
  var ma = vipMa_(p.ma), tk = String(p.tk || ""), i = tk.lastIndexOf("."), body = tk.slice(0, i), sig = tk.slice(i + 1);
  if (!ma || i < 0 || vipSign_(body) !== sig) return { ok: false, error: "Vé làm bài không hợp lệ." };
  var b = body.split("."), made = vipMade_(b[0]);
  if (!made || b[1] !== ma) return { ok: false, error: "Vé không đúng mã số." };
  var all = vipAll_(), e = all[made]; if (!e) return { ok: false, error: "Không còn đề này." };
  var bai = vipBaiAll_(made).filter(function (x) { return x.ma === ma; });
  if (!bai.length) return { ok: false, error: "Chưa thấy bài làm." };
  var bl = bai[bai.length - 1], ans = {};
  try { ans = JSON.parse(bl.ans || "{}") || {}; } catch (err) { }
  var kq = vipCham_(e, ans), tt = (p.tt && typeof p.tt === "object") ? p.tt : {};
  var N = { dc: [], dk: [], sk: [], cb: [], sc: [], cl: [] }, co = {};
  e.qs.forEach(function (q) {
    var st = (kq.per[q.id] || {}).st || "none", f = String(tt[q.id] || "");
    if (f === "kc" || f === "cb") co[q.id] = f;
    var ten = "Phần " + q.phan + " câu " + q.cau + " – " + (q.dang || "");
    if (f === "cb" && st === "none") N.cb.push(ten);
    else if (st === "none") N.cl.push(ten);
    else if (st === "ok") (f === "kc" ? N.dk : N.dc).push(ten);
    else (f === "kc" ? N.sk : N.sc).push(ten);
  });
  var bo = ttBo_(all, made), hs = vipHs_(ma);
  var row = [vipNow_(), bl.id, ma, (hs && hs.ten) || bl.ten || "", made, bo ? bo.goc : "", bl.diem,
    N.dc.length, N.dk.length, N.sk.length, N.cb.length, N.sc.length, N.cl.length,
    N.sc.join("\n"), N.cb.join("\n"), N.sk.join("\n"), N.dk.join("\n"), N.cl.join("\n"), JSON.stringify(co)];
  var L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { ok: false, busy: true };
  try {
    var sh = ttSheet_(), n = sh.getLastRow(), r = 0;
    if (n >= 2) { var ids = sh.getRange(2, 2, n - 1, 1).getDisplayValues(); for (var k = 0; k < ids.length; k++) if (ids[k][0] === bl.id) { r = k + 2; break; } }
    if (r) sh.getRange(r, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
  } finally { L.releaseLock(); }
  return { ok: true, nhom: { dc: N.dc.length, dk: N.dk.length, sk: N.sk.length, cb: N.cb.length, sc: N.sc.length, cl: N.cl.length } };
}

function ttKiemTra() {
  var can = ["vipAll_", "vipBaiAll_", "vipCham_", "vipSign_", "vipMa_", "vipMade_", "vipHs_", "vipNow_", "vipSS_"];
  var thieu = can.filter(function (f) { return typeof this[f] !== "function"; }, this);
  if (thieu.length) { console.log("THIẾU HÀM (chưa có tệp DeVIP trong dự án?): " + thieu.join(", ")); return; }
  ttSheet_();
  var all = vipAll_(), bo = 0; Object.keys(all).forEach(function (k) { if (ttBo_(all, k)) bo++; });
  console.log("TỰ ĐÁNH GIÁ: ĐÃ SẴN SÀNG – " + Object.keys(all).length + " đề VIP, " + bo + " đề thuộc bộ chia phần.");
}
