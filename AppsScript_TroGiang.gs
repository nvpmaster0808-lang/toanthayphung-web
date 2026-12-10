/* =====================================================================
   TRỢ GIẢNG + TẢI NHANH KHU VỰC GIÁO VIÊN – toanthayphung.vn (bản 101, 27/11/2026 · bản 309: APP TRỢ GIẢNG 10/12/2026)
   ---------------------------------------------------------------------
   BẢN 309 – APP TRỢ GIẢNG (toanthayphung.vn/tro-giang/):
   • Mỗi trợ giảng 1 tài khoản riêng: tự đăng ký (Họ tên, Gmail, SĐT, hình thức) → tab "Danh sách trợ giảng"
     (trạng thái Chờ duyệt) → thầy duyệt / khoá / đổi hình thức ngay trong app (mục Thầy quản lý, mật khẩu của thầy)
     hoặc sửa thẳng trên tab. Đăng nhập: Gmail + mật khẩu = số điện thoại.
   • Hình thức: Hành chính (đề VIP như khu vực giáo viên, theo lớp) · Chuyên môn (Sheet đề + đáp án BTVN + báo cáo) · Cả hai.
   • Mật khẩu trợ giảng dùng chung (MAT_KHAU_TRO_GIANG) thôi dùng – thay bằng tài khoản riêng từng người.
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
  if (trgTk_(key)) return "tg";                                   // bản 309: tài khoản trợ giảng riêng (App trợ giảng)
  return "";
}

/* =====================================================================
   BẢN 309 – APP TRỢ GIẢNG: danh sách trợ giảng (tab "Danh sách trợ giảng"), đăng ký, đăng nhập, thầy quản lý.
   Khoá phiên của trợ giảng: "TG1:<gmail>:<số điện thoại>" – máy chủ kiểm với danh sách mỗi lần gọi (thầy khoá là mất quyền ngay).
   ===================================================================== */
const TRG_DS_TAB = "Danh sách trợ giảng";
const TRG_DS_COT = ["Thời gian đăng ký", "Họ và tên", "Gmail", "Số điện thoại", "Hình thức", "Trạng thái", "Đăng nhập gần nhất", "Ghi chú"];
const TRG_HT = ["Hành chính", "Chuyên môn", "Cả hai"];
function trgGmail_(s) { return String(s || "").trim().toLowerCase(); }
function trgSdt_(s) { let d = String(s || "").replace(/\D/g, ""); if (/^84\d{9}$/.test(d)) d = "0" + d.slice(2); if (/^\d{9}$/.test(d)) d = "0" + d; return d; }
function trgDuyet_(tt) { return /đã duyệt|hoạt động|duyet/i.test(String(tt || "")); }
function trgHtChuan_(h) { h = String(h || ""); return /cả|ca hai|hai/i.test(h) ? "Cả hai" : /chuyên|chuyen/i.test(h) ? "Chuyên môn" : /hành|hanh/i.test(h) ? "Hành chính" : "Cả hai"; }
function trgDsTab_() {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(TRG_DS_TAB);
  if (!sh) {
    sh = ss.insertSheet(TRG_DS_TAB); sh.getRange(1, 1, 1, TRG_DS_COT.length).setValues([TRG_DS_COT]).setFontWeight("bold").setBackground("#0b1f3a").setFontColor("#f1d27a");
    sh.setFrozenRows(1); sh.getRange("D:D").setNumberFormat("@"); sh.setColumnWidths(1, 8, 150);
  }
  return sh;
}
function trgDsDoc_() {   // [{dong, t, ten, gmail, sdt, ht, tt, dn, gc}]
  const sh = trgDsTab_(), n = sh.getLastRow() - 1; if (n < 1) return [];
  return sh.getRange(2, 1, n, 8).getDisplayValues().map(function (r, i) {
    return { dong: i + 2, t: r[0], ten: r[1], gmail: trgGmail_(r[2]), sdt: trgSdt_(r[3]), ht: trgHtChuan_(r[4]), tt: r[5] || "Chờ duyệt", dn: r[6], gc: r[7] };
  }).filter(function (o) { return o.gmail; });
}
function trgDsMap_() {
  const c = CacheService.getScriptCache(), hit = c.get("tg_ds_v1");
  if (hit) { try { return JSON.parse(hit); } catch (err) { } }
  const m = {}; trgDsDoc_().forEach(function (o) { m[o.gmail] = { ten: o.ten, sdt: o.sdt, ht: o.ht, tt: o.tt }; });
  try { c.put("tg_ds_v1", JSON.stringify(m), 120); } catch (err) { }
  return m;
}
function trgDsXoaCache_() { try { CacheService.getScriptCache().remove("tg_ds_v1"); } catch (err) { } }
function trgTk_(key) {    // tài khoản trợ giảng đang hoạt động ứng với khoá phiên, hoặc null
  key = String(key == null ? "" : key); if (key.indexOf("TG1:") !== 0) return null;
  const i = key.lastIndexOf(":"); if (i < 5) return null;
  const g = trgGmail_(key.slice(4, i)), s = trgSdt_(key.slice(i + 1)); if (!g || s.length < 9) return null;
  let r; try { r = trgDsMap_()[g]; } catch (err) { return null; }
  if (!r || r.sdt !== s || !trgDuyet_(r.tt)) return null;
  return { gmail: g, ten: r.ten, ht: r.ht, tt: r.tt };
}
function trgDem_(k, ttl) { const c = CacheService.getScriptCache(), n = (+c.get(k) || 0) + 1; c.put(k, String(n), ttl || 900); return n; }
function trgApp_(p) {
  const a = String(p.a || ""), c = CacheService.getScriptCache();
  if (a === "tgapp_dk") {                                        // trợ giảng tự đăng ký
    const ten = String(p.ten || "").replace(/\s+/g, " ").trim().slice(0, 60), g = trgGmail_(p.gmail), s = trgSdt_(p.sdt), ht = trgHtChuan_(p.ht);
    if (ten.length < 4) return { ok: false, error: "Em ghi đầy đủ họ và tên nhé." };
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(g)) return { ok: false, error: "Gmail chưa đúng (VD: tentrogiang@gmail.com)." };
    if (!/^0\d{9,10}$/.test(s)) return { ok: false, error: "Số điện thoại chưa đúng (10 số, VD 0912345678)." };
    if (trgDem_("tg_dk_" + Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "yyyyMMddHH"), 3700) > 40) return { ok: false, error: "Đang có nhiều lượt đăng ký – em thử lại sau ít phút." };
    const L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { ok: false, busy: true, error: "Máy chủ đang bận, em bấm lại nhé." };
    try {
      const cu = trgDsDoc_().filter(function (o) { return o.gmail === g; })[0];
      if (cu) {
        if (cu.sdt !== s) return { ok: false, error: "Gmail này đã đăng ký với số điện thoại khác – em nhắn thầy Phùng để sửa." };
        return { ok: true, daCo: true, tt: cu.tt, ten: cu.ten };
      }
      const sh = trgDsTab_();
      sh.appendRow([Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm"), ten, g, "'" + s, ht, "Chờ duyệt", "", ""]);
      trgDsXoaCache_();
      return { ok: true, tt: "Chờ duyệt", ten: ten };
    } finally { L.releaseLock(); }
  }
  if (a === "tgapp_dn") {                                        // đăng nhập: Gmail + số điện thoại
    const g = trgGmail_(p.gmail), s = trgSdt_(p.sdt), ks = "tg_sai_" + trgHash_(g).slice(0, 12);
    if ((+c.get(ks) || 0) >= 6) return { ok: false, error: "Sai nhiều lần – tài khoản tạm khoá 15 phút." };
    trgDsXoaCache_();
    const r = trgDsMap_()[g];
    if (!r || r.sdt !== s) { trgDem_(ks, 900); Utilities.sleep(600); return { ok: false, error: "Gmail hoặc số điện thoại chưa đúng (hoặc em chưa đăng ký)." }; }
    if (/khoá|khoa/i.test(r.tt)) return { ok: false, error: "Tài khoản đang bị khoá – em liên hệ thầy Phùng." };
    if (!trgDuyet_(r.tt)) return { ok: false, cho: true, error: "Thầy Phùng chưa duyệt tài khoản – em đợi thầy duyệt rồi đăng nhập lại nhé." };
    c.remove(ks);
    try { const o = trgDsDoc_().filter(function (x) { return x.gmail === g; })[0]; if (o) trgDsTab_().getRange(o.dong, 7).setValue(Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm")); } catch (err) { }
    return { ok: true, tok: "TG1:" + g + ":" + s, ten: r.ten, ht: r.ht, gmail: g };
  }
  if (a === "tgapp_toi") {                                       // kiểm khoá phiên còn dùng được (mở lại app)
    const t = trgTk_(p.key); return t ? { ok: true, ten: t.ten, ht: t.ht, gmail: t.gmail } : { ok: false, error: "Phiên đăng nhập hết hạn hoặc tài khoản đã bị khoá." };
  }
  if (a === "tgapp_ql") {                                        // thầy quản lý (mật khẩu của thầy)
    if (trgKhoa_()) return { ok: false, error: "Nhập sai mật khẩu quá nhiều – đợi 15 phút." };
    const mk = trgMk_();
    if (!mk || mk === "DOI_MAT_KHAU_NAY" || String(p.key || "") !== mk) { trgDem_("sai_mk", 900); Utilities.sleep(800); return { ok: false, error: "Mật khẩu của thầy chưa đúng." }; }
    const lenh = String(p.lenh || "ds");
    if (lenh !== "ds") {
      const L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { ok: false, busy: true, error: "Máy chủ đang bận, thầy bấm lại nhé." };
      try {
        const g = trgGmail_(p.gmail), o = trgDsDoc_().filter(function (x) { return x.gmail === g; })[0];
        if (!o) return { ok: false, error: "Không thấy trợ giảng " + g };
        const sh = trgDsTab_();
        if (lenh === "xoa") sh.deleteRow(o.dong);
        else {
          if (p.tt) sh.getRange(o.dong, 6).setValue(/^đã duyệt$/i.test(String(p.tt).trim()) ? "Đã duyệt" : /^kho[áa]$/i.test(String(p.tt).trim()) ? "Khoá" : "Chờ duyệt");
          if (p.ht) sh.getRange(o.dong, 5).setValue(trgHtChuan_(p.ht));
        }
        trgDsXoaCache_();
      } finally { L.releaseLock(); }
    }
    return { ok: true, ds: trgDsDoc_().map(function (o) { return { t: o.t, ten: o.ten, gmail: o.gmail, sdt: o.sdt, ht: o.ht, tt: o.tt, dn: o.dn, gc: o.gc }; }) };
  }
  return { ok: false, error: "Lệnh không đúng." };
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
  if (body && body.charAt(0) === "{" && body.indexOf('"tgapp_') > 0) {           // bản 309: App trợ giảng
    let q; try { q = JSON.parse(body); } catch (err) { q = null; }
    if (q && String(q.a || "").indexOf("tgapp_") === 0) { try { return trgOut_(trgApp_(q)); } catch (err) { return trgOut_({ ok: false, error: "Máy chủ lỗi: " + String(err.message || err).slice(0, 160) }); } }
  }
  if (!body || body.charAt(0) !== "{" || body.indexOf('"gv_vip') < 0) return null;
  let p; try { p = JSON.parse(body); } catch (err) { return null; }
  const a = String(p.a || ""); if (a.indexOf("gv_vip") !== 0) return null;
  if (trgKhoa_() || trgQuyen_(p.key) !== "tg") return null;
  const tk = trgTk_(p.key);                                     // bản 309: trợ giảng CHUYÊN MÔN không đổi cài đặt / gửi thư / xoá bài đề VIP
  if (tk && tk.ht === "Chuyên môn" && /^gv_vip_(set|mail|xoa)$/.test(a)) return trgOut_({ ok: false, error: "Tài khoản trợ giảng chuyên môn chỉ xem – việc này dành cho trợ giảng hành chính." });
  if (typeof vipPost_ !== "function") return trgOut_({ ok: false, error: "Dự án chưa có tệp DeVIP.gs." });
  if (a !== "gv_vip") trgGhi_(p);
  p.key = trgMk_();
  return vipPost_({ postData: { contents: JSON.stringify(p), type: "text/plain" }, parameter: (e && e.parameter) || {} });
}
function trgGhi_(p) {   // nhật ký thao tác của trợ giảng (thầy mở tab "Nhật ký trợ giảng" để xem)
  try {
    const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName("Nhật ký trợ giảng");
    if (!sh) { sh = ss.insertSheet("Nhật ký trợ giảng"); sh.appendRow(["Thời gian", "Việc", "Mã đề", "Chi tiết", "Trợ giảng"]); sh.setFrozenRows(1); }
    else if (!sh.getRange(1, 5).getValue()) sh.getRange(1, 5).setValue("Trợ giảng");
    const tk = trgTk_(p.key), ai = tk ? tk.ten + " (" + tk.gmail + ")" : "Mật khẩu trợ giảng chung";
    const viec = { gv_vip_set: "Đổi cài đặt đề VIP", gv_vip_mail: "Gửi Gmail báo cáo", gv_vip_xoa: "Xoá bài làm" }[p.a] || p.a;
    const ct = []; ["pass", "lam", "da", "hen", "lamLai", "mailXong", "id", "lai"].forEach(function (k) { if (p[k] !== undefined && p[k] !== "") ct.push(k + "=" + String(p[k]).slice(0, 40)); });
    sh.appendRow([Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss"), viec, String(p.made || ""), "'" + ct.join(" · "), ai]);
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
