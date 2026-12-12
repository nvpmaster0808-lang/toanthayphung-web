/* =====================================================================
   ĐỀ VIP (ĐỀ CÁ NHÂN HOÁ) – toanthayphung.vn – bản 328 (11/12/2026): tự kiểm tra dung lượng Google mỗi thứ Hai (cuối tệp) · bản 234 (06/12/2026): danh sách đề trả thêm "goc" (mã đề gốc của bộ nhiều phần) · bản 86 (26/11/2026) · bản 174 (03/12/2026): chỉ học sinh trong tab "HS VIP" · nút làm lại câu sai ngay · bản 147 (30/11/2026): chuyển lệnh vip_bt_ / gv_vip_bt_ sang tệp BTVN.gs · bản 191 (04/12/2026): em có trong "HS VIP" là học sinh VIP kể cả khi chưa đăng nhập lại (Gmail lấy ở HS VIP / tab cũ)
   · bản 210 (04/12/2026): TRỘN ĐỀ TỪ CÂU GỐC + 10 CÂU NHÂN BẢN (mỗi em mỗi câu 1 phiên bản ngẫu nhiên, chấm đúng phiên bản em nhận)
     · sửa lỗi Sheet tự đổi mã số thành NGÀY (09-0414 → "-542505", 11-0000 → "11-2000") làm mất bài, mất đề khắc phục, mất báo cáo
   ---------------------------------------------------------------------
   Tệp này chạy CHUNG dự án Apps Script chấm bài (Google Sheet "Danh sách tài liệu web"),
   dùng chung link /exec và chung MẬT KHẨU khu vực giáo viên (MAT_KHAU trong Code.gs).

   • Nội dung đề VIP nằm ở tab "Đề cá nhân hoá" (cùng cột với tab "Luyện đề"), KHÔNG công bố lên web.
     Cột Y–AE (dòng đầu của mỗi đề): Làm bài (Mở/Khoá) · Đáp án (Ẩn/Mở) · Hẹn giờ mở đáp án ·
     Mã số được làm lại · Mã đề gốc · Đã gửi Gmail · Ghi chú.
   • Pass làm bài nằm trong file Sheet RIÊNG TƯ (PASS_FILE_ID bên dưới), không ai khác mở được.
   • Học sinh nhập đúng pass mới nhận được câu hỏi; mỗi em 1 MÃ TRỘN riêng (đảo thứ tự câu trong
     từng phần + đảo phương án Phần I), xem lại vẫn đúng mã trộn đó.
   • Nộp bài: máy chủ chấm, CHỈ trả về điểm. Đáp án, lời giải, báo cáo chỉ mở khi thầy bấm
     "Mở đáp án" hoặc đến giờ hẹn. Mỗi mã số chỉ làm 1 lần, trừ khi thầy cấp quyền làm lại.

   CÀI ĐẶT (1 lần, khoảng 3 phút – giữ nguyên link /exec cũ, KHÔNG phải sửa web):
   1) Mở Google Sheet "Danh sách tài liệu web" → Tiện ích mở rộng → Apps Script.
   2) Bấm dấu + cạnh chữ "Tệp" → Tập lệnh → đặt tên DeVIP → xoá hết chữ có sẵn → dán TOÀN BỘ file này → 💾 Lưu.
   3) Mở file Code.gs:
      a) tìm dòng   function doGet(e){   → ngay DƯỚI dòng đó thêm đúng 1 dòng:
           if (e && e.parameter && e.parameter.vip) return vipGet_(e.parameter);
      b) tìm dòng   function doPost(e){  → ngay DƯỚI dòng đó thêm đúng 1 dòng:
           var _vip = vipPost_(e); if (_vip) return _vip;
      → 💾 Lưu.
   4) Ở thanh trên chọn hàm  vipKiemTra  → ▶ Chạy → cấp quyền (Gmail + Google Sheet) cho tài khoản của thầy.
      Nhật ký phải hiện "ĐÃ SẴN SÀNG".
   5) Triển khai → Quản lý các bản triển khai → bút chì (Chỉnh sửa) → Phiên bản: "Phiên bản mới" → Triển khai.
      (KHÔNG tạo bản triển khai mới – để giữ nguyên link /exec đang dùng trên web.)
   6) Kiểm tra: mở link  <link /exec>?vip=ping  → thấy {"ok":true,"vip":1,...} là xong.
   ===================================================================== */
var VIP_TAB = "Đề cá nhân hoá";
var VIP_TAB_BAI = "Bài làm HS";
var VIP_TAB_HS = "Học sinh";
var VIP_PASS_FILE_ID = "1gH_JKa0YlFFod2ohSMuGqO9AHbs2t7db0aQeVbPT3NE";   // file "Pass đề VIP – RIÊNG TƯ"
var VIP_WEB = "https://toanthayphung.vn";
var VIP_TZ = "Asia/Ho_Chi_Minh";
var VIP_PT = { I: 0.25, II: 1, III: 0.5 };
var VIP_GH = { SAI_PASS: 6, MO_DE_MOI_PHUT: 400, NOP_MOI_PHUT: 400, MAIL_HEN_MOI_LUOT: 8, CHUA_LAI_QUOTA: 10 };
var VIP_CHO_MAIL = "VIP – chờ mở đáp án";
var VIP_COL = { lam: 24, da: 25, hen: 26, lamLai: 27, goc: 28, mail: 29, ghiChu: 30 };   // chỉ số cột (0 = cột A)

/* ---------------- tiện ích ---------------- */
function vipOut_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function vipC_() { return CacheService.getScriptCache(); }
function vipNow_() { return Utilities.formatDate(new Date(), VIP_TZ, "dd/MM/yyyy HH:mm:ss"); }
function vipMin_() { return Math.floor(Date.now() / 60000); }
function vipCount_(k, ttl) { var C = vipC_(), n = (+C.get(k) || 0) + 1; C.put(k, String(n), ttl || 120); return n; }
function vipNorm_(s) { return String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim(); }
function vipSlug_(t) { return vipNorm_(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "de"; }
function vipVn_(x) { return String(Math.round(x * 100) / 100).replace(".", ","); }
function vipSafe_(s, max) { s = String(s == null ? "" : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max || 120); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function vipEsc_(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function vipMa_(s) { s = String(s || "").trim(); return /^\d{2}-\d{4,5}$/.test(s) ? s : ""; }
function vipMade_(s) { s = String(s || "").trim().toUpperCase(); return /^VIP\d{1,4}$/.test(s) ? s : ""; }
function vipMask_(g) { var m = String(g || "").match(/^(.{1,2})[^@]*(@.+)$/); return m ? m[1] + "***" + m[2] : ""; }
function vipPart_(p) {
  p = vipNorm_(p).replace(/phan|\s|\./g, "");
  if (["i", "1", "tn", "tracnghiem", "abcd"].indexOf(p) >= 0) return "I";
  if (["ii", "2", "ds", "dungsai", "dsds"].indexOf(p) >= 0) return "II";
  if (["iii", "3", "tln", "traloingan", "dien"].indexOf(p) >= 0) return "III";
  return "";
}
function vipTF_(s) { return String(s || "").toUpperCase().replace(/Đ/g, "D").replace(/[^DS]/g, "").split(""); }
function vipNum_(s) { s = String(s || "").trim().replace(/\s/g, "").replace(",", ".").replace(/[−–]/g, "-"); return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : null; }
function vipLv_(s, phan) {
  s = vipNorm_(s).replace(/[^a-z0-9]/g, "");
  if (/^(1|nb|nhanbiet)$/.test(s)) return "NB"; if (/^(2|th|thonghieu)$/.test(s)) return "TH";
  if (/^(3|vd|vandung)$/.test(s)) return "VD"; if (/^(4|vdc|vandungcao)$/.test(s)) return "VDC";
  return { I: "NB", II: "TH", III: "VD" }[phan] || "TH";
}
function vipSecret_() {
  var P = PropertiesService.getScriptProperties(), s = P.getProperty("vip_bi_mat");
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); P.setProperty("vip_bi_mat", s); }
  return s;
}
function vipSign_(txt) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(txt, vipSecret_())).replace(/=+$/, "").slice(0, 22); }
function vipShuffle_(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
function vipParseTime_(s) {   // "dd/mm/yyyy hh:mm" (giờ Việt Nam) → mili giây; sai định dạng → 0
  var m = String(s || "").trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2})[:h](\d{2}))?/);
  if (!m) return 0;
  var iso = m[3] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2) + "T" + ("0" + (m[4] || "0")).slice(-2) + ":" + (m[5] || "00") + ":00+07:00";
  var t = new Date(iso).getTime(); return isNaN(t) ? 0 : t;
}
function vipSS_() { return SpreadsheetApp.getActive(); }
function vipMatKhau_() { try { return typeof MAT_KHAU === "string" ? MAT_KHAU : ""; } catch (err) { return ""; } }
function vipGV_(key) {   // kiểm tra mật khẩu giáo viên (chung bộ đếm sai mật khẩu với Code.gs)
  var C = vipC_();
  if ((+C.get("sai_mk") || 0) >= 8) return "Nhập sai mật khẩu quá nhiều lần – thử lại sau 15 phút";
  var mk = vipMatKhau_();
  if (!mk || mk === "DOI_MAT_KHAU_NAY" || String(key || "") !== mk) {
    C.put("sai_mk", String((+C.get("sai_mk") || 0) + 1), 900); Utilities.sleep(700); return "Sai mật khẩu";
  }
  return "";
}

/* ---------------- đọc đề VIP từ tab "Đề cá nhân hoá" ---------------- */
function vipTab_() {
  var sh = vipSS_().getSheetByName(VIP_TAB);
  if (!sh) throw new Error("Chưa có tab " + VIP_TAB);
  return sh;
}
function vipAll_(force) {
  var C = vipC_();
  if (!force) { var c = vipCacheGet_(C, "vip_all_v1"); if (c) { try { return JSON.parse(c); } catch (err) { } } }
  var sh = vipTab_(), v = sh.getDataRange().getDisplayValues(), map = {}, order = [];
  for (var i = 1; i < v.length; i++) {
    var c2 = v[i].map(function (x) { return String(x == null ? "" : x).trim(); });
    while (c2.length < 31) c2.push("");
    var ma = vipMade_(c2[0]); if (!ma) continue;
    var e = map[ma];
    if (!e) { e = map[ma] = { ma: ma, row: i + 1, ten: "", lop: "", ct: "", tg: 0, pdf: "", date: "", dapan: "", note: "", muc: "", lam: "", da: "", hen: "", lamLai: "", goc: "", mail: "", qs: [] }; order.push(ma); }
    if (c2[1] && !e.ten) e.ten = c2[1];
    if (c2[2] && !e.lop) e.lop = c2[2].replace(/[^0-9]/g, "");
    if (c2[3] && !e.ct) e.ct = c2[3];
    if (c2[4] && !e.tg) e.tg = parseFloat(c2[4].replace(",", ".")) || 0;
    if (c2[5] && !e.pdf) e.pdf = c2[5];
    if (c2[6] && !e.date) e.date = c2[6];
    if (c2[21] && !e.dapan) e.dapan = c2[21];
    if (c2[22] && !e.note) e.note = c2[22];
    if (c2[23] && !e.muc) e.muc = c2[23];
    ["lam", "da", "hen", "lamLai", "goc", "mail"].forEach(function (k) { var x = c2[VIP_COL[k]]; if (x && !e[k]) { e[k] = x; e[k + "Row"] = i + 1; } });
    var phan = vipPart_(c2[7]); if (!phan) continue;
    var cau = c2[8] || String(e.qs.filter(function (q) { return q.phan === phan; }).length + 1);
    e.qs.push({ phan: phan, cau: cau, nd: c2[9], opts: [c2[10], c2[11], c2[12], c2[13]], da: c2[14], lg: c2[15], img: c2[16],
      cd: c2[17] || "Kiến thức chung", dang: c2[18] || ("Phần " + phan + " – câu " + cau), ct: c2[19] || "", md: vipLv_(c2[20], phan) });
  }
  var P = ["I", "II", "III"], out = {};
  order.forEach(function (ma) {
    var e = map[ma]; if (!e.qs.length) return;
    e.ten = e.ten || ma; e.tg = e.tg || 90;
    e.qs.sort(function (a, b) { return P.indexOf(a.phan) - P.indexOf(b.phan) || (parseFloat(a.cau) || 0) - (parseFloat(b.cau) || 0); });
    e.qs.forEach(function (q) { q.id = q.phan + "-" + q.cau; });
    e.cnt = { I: 0, II: 0, III: 0 }; e.qs.forEach(function (q) { e.cnt[q.phan]++; });
    e.max = e.cnt.I * VIP_PT.I + e.cnt.II * VIP_PT.II + e.cnt.III * VIP_PT.III;
    e.lamMo = vipNorm_(e.lam) !== "khoa";                        // để trống = Mở
    e.henT = vipParseTime_(e.hen);
    out[ma] = e;
  });
  try { vipCachePut_(C, "vip_all_v1", JSON.stringify(out), 300); } catch (err) { console.warn(err); }
  return out;
}
/* bản 321 (sửa khẩn 10/12/2026): trước đây chỉ lưu tạm khi dữ liệu < 95.000 ký tự → 22 đề VIP kèm lời giải vượt ngưỡng,
   KHÔNG lưu tạm được → mỗi lần mở web máy chủ đọc lại cả Sheet 14–37 giây → web bỏ chờ, học sinh không thấy đề VIP.
   Nay chia nhỏ thành nhiều mảnh 25.000 ký tự (an toàn giới hạn 100KB/mảnh của CacheService, kể cả chữ tiếng Việt 3 byte).
   Khoá "vip_all_v1" giữ dấu "#n:<số mảnh>:<tem>" → các chỗ cũ C.remove("vip_all_v1") vẫn xoá được bộ nhớ tạm như trước. */
var VIP_MANH = 25000;
function vipCacheGet_(C, k) {
  var h = C.get(k); if (!h) return null;
  if (h.charAt(0) !== "#") return h;                           // dạng cũ (1 mảnh)
  var m = h.split(":"), n = +m[1] || 0, tem = m[2] || ""; if (!n) return null;
  var keys = []; for (var i = 0; i < n; i++) keys.push(k + "_" + tem + "_" + i);
  var got = C.getAll(keys), s = "";
  for (var j = 0; j < n; j++) { var x = got[keys[j]]; if (x == null) return null; s += x; }
  return s;
}
function vipCachePut_(C, k, s, ttl) {
  var n = Math.ceil(s.length / VIP_MANH); if (!n || n > 400) return;
  var tem = String(Date.now() % 1e9), o = {};
  for (var i = 0; i < n; i++) o[k + "_" + tem + "_" + i] = s.substr(i * VIP_MANH, VIP_MANH);
  var ks = Object.keys(o);
  for (var a = 0; a < ks.length; a += 50) { var b = {}; ks.slice(a, a + 50).forEach(function (x) { b[x] = o[x]; }); C.putAll(b, ttl + 30); }
  C.put(k, "#n:" + n + ":" + tem, ttl);
}
function vipDaMo_(e) { return vipNorm_(e.da) === "mo" || !!(e.henT && Date.now() >= e.henT); }
/* bản 210: ô "Mã số" bị Google Sheet tự đổi thành NGÀY (09-0414 → tháng 9 năm 414, hiện "-542505"; 11-0000 → "11-2000")
   → đọc lại đúng mã. raw = getValues(), disp = getDisplayValues() của cùng ô. Ghi mã mới luôn kèm dấu ' để giữ dạng chữ. */
function vipMaO_(raw, disp) {
  var d = null;
  if (raw instanceof Date) d = new Date(raw.getTime() + 2 * 864e5);                       // +2 ngày: tránh lệch múi giờ / lịch cổ
  else if (typeof raw === "number" && isFinite(raw) && Math.abs(raw) >= 1) d = new Date(Date.UTC(1899, 11, 30) + Math.round(raw) * 864e5 + 432e5);
  if (!d || isNaN(d.getTime())) return String(disp == null ? (raw == null ? "" : raw) : disp).trim();
  var y = d.getUTCFullYear(), m = d.getUTCMonth() + 1;
  if (y >= 1930 && y <= 1999) y -= 1900; else if (y >= 2000 && y <= 2029) y -= 2000;       // Sheet đổi năm 2 chữ số: 00–29 → 20xx, 30–99 → 19xx
  return ("0" + m).slice(-2) + "-" + ("000" + y).slice(-4);
}
function vipMaGhi_(ma) { return "'" + String(ma || "").replace(/^'+/, ""); }

/* =====================================================================
   BẢN 210 – TRỘN ĐỀ TỪ CÂU GỐC + CÂU NHÂN BẢN (tab "VIP – Câu nhân bản", 10 bản/câu)
   • Lúc mở đề, mỗi câu của mỗi em được bốc NGẪU NHIÊN 1 trong (câu gốc + các bản nhân hợp lệ) → mỗi em 1 đề khác nhau.
   • Phiên bản em nhận lưu trong JSON trả lời (khoá "_v": {"I-3": 4, …}; 0/thiếu = câu gốc) → mọi nơi chấm (vipCham_) tự chấm đúng phiên bản.
   • Bản nhân hợp lệ để trộn: khác câu gốc, đủ đáp án, Phần I đủ 4 phương án, Phần II đủ 4 ý Đ/S, câu gốc có hình thì bản nhân phải có hình riêng.
   ===================================================================== */
var VIP_TAB_NB = "VIP – Câu nhân bản", VIP_NB_MEM = {};
// bản 355: ô "=" (giữ nguyên lời dẫn) bị Google Sheets hiểu nhầm là công thức → hiện "#ERROR!" (VIP24, VIP25 câu Phần I).
// Ô nào đọc ra mã lỗi của Sheets (#ERROR!, #NAME?, #REF!…) thì coi như "=" (cột P) / trống (cột Q, R) – không bao giờ đưa mã lỗi tới học sinh.
function vipTlnO_(v, macDinh) { var t = String(v == null ? "" : v).trim(); return /^#(ERROR!|NAME\?|REF!|VALUE!|N\/A|DIV\/0!|NUM!|NULL!)$/i.test(t) ? macDinh : t; }
function vipNbDe_(made) {   // { "I-1": [ {lan, nd, o:[4], da, lg, gy, img}, … ], … } – lưu đệm 6 giờ theo đề
  if (VIP_NB_MEM[made]) return VIP_NB_MEM[made];
  var C = vipC_(), k0 = "vnb355_" + made, n = C.get(k0), out = null;
  if (n === "0") out = {};
  else if (n) {
    var ks = []; for (var i = 0; i < +n; i++) ks.push(k0 + "_" + i);
    var g = C.getAll(ks), z = "";
    for (var j = 0; j < ks.length; j++) { if (g[ks[j]] == null) { z = null; break; } z += g[ks[j]]; }
    if (z) { try { out = JSON.parse(Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(z), "application/x-gzip")).getDataAsString()); } catch (err) { out = null; } }
  }
  if (!out) {
    out = {};
    var sh = vipSS_().getSheetByName(VIP_TAB_NB);
    if (sh && sh.getLastRow() >= 2) {
      var f = sh.getRange(2, 1, sh.getLastRow() - 1, 1).createTextFinder(made).matchEntireCell(true).findAll();
      if (f.length) {
        var r0 = f[0].getRow(), r1 = f[f.length - 1].getRow();
        f.forEach(function (x) { r0 = Math.min(r0, x.getRow()); r1 = Math.max(r1, x.getRow()); });
        sh.getRange(r0, 1, r1 - r0 + 1, Math.min(18, sh.getMaxColumns ? sh.getMaxColumns() : 15)).getDisplayValues().forEach(function (r) {
          if (vipMade_(r[0]) !== made) return; var c = String(r[1] || "").trim(); if (!c || !r[4]) return;
          (out[c] = out[c] || []).push({ lan: parseInt(r[2], 10) || 0, nd: r[4], o: [r[5], r[6], r[7], r[8]], da: r[9], lg: r[10], gy: r[11], img: r[13], dang: r[14] || "",
            tp: vipTlnO_(r[15], "="), tq: vipTlnO_(r[16], ""), tl: vipTlnO_(r[17], "") });   // bản 259: P = Trả lời ngắn – đề · Q = TLN – đáp án · R = TLN – lời giải (tuỳ chọn)
        });
        Object.keys(out).forEach(function (c) { out[c].sort(function (x, y) { return x.lan - y.lan; }); });
      }
    }
    try {
      var s = JSON.stringify(out);
      if (s.length < 3) C.put(k0, "0", 21600);
      else {
        var z2 = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(s, "application/json")).getBytes()), put = {}, m = 0;
        for (var p = 0; p < z2.length; p += 90000) put[k0 + "_" + (m++)] = z2.slice(p, p + 90000);
        if (m <= 60) { C.putAll(put, 21600); C.put(k0, String(m), 21500); }
      }
    } catch (err) { console.error(err); }
  }
  return (VIP_NB_MEM[made] = out);
}
function vipBoDau_(s) { return vipNorm_(s).replace(/\s+/g, ""); }
/* bản 253: "chữ kí" của 1 câu = lời dẫn + các phương án / ý (bỏ dấu, bỏ khoảng trắng). Hai câu chỉ TRÙNG khi trùng cả lời dẫn lẫn phương án:
   câu lí thuyết kiểu "Hàm số nào là hàm số lẻ?" có lời dẫn giống nhau nhưng 4 phương án khác nhau vẫn là câu tương tự hợp lệ (trước đây bị loại hết) */
function vipKy_(nd, o) { return vipBoDau_(String(nd || "") + "|" + (o || []).filter(function (x) { return String(x || "").trim() !== ""; }).join("|")); }
function vipPool_(e, q) {   // các bản nhân dùng được để TRỘN ĐỀ cho câu q
  var goc = vipKy_(q.nd, q.opts), L = vipNbDe_(e.ma)[q.id] || [], co = function (x) { return String(x || "").trim() !== ""; }, gap = {};
  return L.filter(function (c) {
    var ky = vipKy_(c.nd, c.o);   // bản 253: so cả lời dẫn + phương án (không chỉ lời dẫn), bỏ cả bản nhân trùng nhau
    if (!(c.lan > 0) || c.lan >= VIP_VA_LOI_LAN || !co(c.nd) || !co(c.da) || ky === goc || gap[ky]) return false;
    gap[ky] = 1;   // bản 236: Lần ≥ 100 = câu vá lỗi riêng từng em
    if (q.img && !co(c.img)) return false;
    if (q.phan === "I") return c.o.every(co) && "ABCD".indexOf(String(c.da).trim().toUpperCase().charAt(0)) >= 0;
    if (q.phan === "II") return c.o.every(co) && vipTF_(c.da).length === 4;
    return true;
  });
}
function vipBan_(e, q, lan) {   // câu q ở phiên bản lan (0 = câu gốc)
  lan = +lan || 0; if (!lan) return q;
  var c = (vipNbDe_(e.ma)[q.id] || []).filter(function (x) { return x.lan === lan; })[0]; if (!c) return q;
  var o = {}; Object.keys(q).forEach(function (k) { o[k] = q[k]; });
  o.nd = c.nd; o.opts = c.o.slice(); o.da = c.da; o.lg = c.lg || ""; o.img = c.img || ""; o.gy = c.gy || ""; o.lan = lan; if (c.dang) o.dang = c.dang; if (lan >= VIP_VA_LOI_LAN) o.vaLoi = true;
  return o;
}
function vipDeBan_(e, ver) {   // đề e theo các phiên bản em nhận
  if (!ver || typeof ver !== "object" || !Object.keys(ver).some(function (k) { return +ver[k]; })) return e;
  var x = {}; Object.keys(e).forEach(function (k) { x[k] = e[k]; });
  x.qs = e.qs.map(function (q) { return vipBan_(e, q, ver[q.id]); }); x._ban = true;
  return x;
}
/* ---------- bản 236: VÁ LỖI RIÊNG TỪNG EM (tab "VIP – Vá lỗi": Mã đề | Mã số | Phiên bản (JSON {"I-3":101,…}) | Ghi chú) ----------
   Câu vá lỗi = bản nhân câu em đã sai ở đề trước, ghi trong tab "VIP – Câu nhân bản" của ĐỀ MỚI với Lần ≥ 100 (cột O = dạng).
   Chỉ thay ô nhận biết – thông hiểu; khối vận dụng – vận dụng cao giữ chung cả lớp. Chấm, xem lại, báo cáo đi theo "_v" như bản 210. */
var VIP_VA_LOI_LAN = 100, VIP_TAB_VL = "VIP – Vá lỗi";
function vipVaLoi_(made, ma) {
  var C = vipC_(), k = "vipvl236_" + made, s = C.get(k), all = null;
  if (s) { try { all = JSON.parse(s); } catch (err) { all = null; } }
  if (!all) {
    all = {}; var sh = vipSS_().getSheetByName(VIP_TAB_VL);
    if (sh && sh.getLastRow() >= 2) sh.getRange(2, 1, sh.getLastRow() - 1, 3).getDisplayValues().forEach(function (r) {
      if (vipMade_(r[0]) !== made) return; var m = vipMa_(String(r[1]).replace(/^'+/, "")); if (!m) return;
      try { var v = JSON.parse(r[2] || "{}"); if (v && typeof v === "object") all[m] = v; } catch (err) { }
    });
    try { C.put(k, JSON.stringify(all), 600); } catch (err) { }
  }
  var v = all[ma] || {}, out = {}, nb = vipNbDe_(made);
  Object.keys(v).forEach(function (id) { var lan = +v[id]; if (lan >= VIP_VA_LOI_LAN && (nb[id] || []).some(function (c) { return c.lan === lan; })) out[id] = lan; });
  return out;
}
function vipVer_(ans) { return ans && typeof ans === "object" && ans._v && typeof ans._v === "object" ? ans._v : null; }
function vipLamLai_(e, ma) { return String(e.lamLai || "").split(/[,;\s]+/).filter(function (x) { return x.trim() === ma; }).length; }

/* ---------------- pass (file riêng tư) ---------------- */
function vipPassSheet_() {
  var ss = SpreadsheetApp.openById(VIP_PASS_FILE_ID), sh = ss.getSheetByName("Pass") || ss.getSheets()[0];
  return sh;
}
function vipPasses_() {
  var C = vipC_(), c = C.get("vip_pass_v1");
  if (c) { try { return JSON.parse(c); } catch (err) { } }
  var v = vipPassSheet_().getDataRange().getDisplayValues(), out = {};
  for (var i = 1; i < v.length; i++) { var ma = vipMade_(v[i][0]); if (ma) out[ma] = String(v[i][1] || "").trim(); }
  C.put("vip_pass_v1", JSON.stringify(out), 120);
  return out;
}
function vipSetPass_(made, pass) {
  var sh = vipPassSheet_(), v = sh.getDataRange().getDisplayValues(), r = -1;
  for (var i = 1; i < v.length; i++) if (vipMade_(v[i][0]) === made) { r = i + 1; break; }
  var row = [made, pass, vipNow_(), "đổi trên web"];
  if (r < 0) { sh.appendRow(row); r = sh.getLastRow(); }
  sh.getRange(r, 1, 1, 4).setNumberFormat("@").setValues([row]);
  vipC_().remove("vip_pass_v1");
}

/* ---------------- học sinh + bài làm ---------------- */
function vipHs_(ma) {
  /* bản 191: em có trong tab "HS VIP" là học sinh VIP – KỂ CẢ khi chưa đăng nhập lại từ bản 174 (chưa có dòng ở tab "Học sinh").
     Trước đây bắt buộc có dòng ở tab "Học sinh" mới → các em làm bài trước lúc đổi đăng nhập (tối 02/12) bị báo "chưa đăng ký":
     không ghép được đáp án BTVN, không gửi được báo cáo / Gmail làm lại câu sai. Gmail lấy ở "Học sinh", thiếu thì "HS VIP", rồi tab cũ. */
  if (!ma) return null;
  var ss = vipSS_(), shv = ss.getSheetByName("HS VIP"), vr = null;
  if (shv) {
    var nv = shv.getLastRow(); if (nv < 2) return null;
    var fv = shv.getRange(2, 1, nv - 1, 1).createTextFinder(ma).matchEntireCell(true).findNext(); if (!fv) return null;      // thầy xoá dòng ở HS VIP → mất quyền ngay
    var w = shv.getRange(fv.getRow(), 1, 1, 6).getDisplayValues()[0];
    vr = { ten: String(w[1] || "").trim(), gm: String(w[4] || "").trim(), gp: String(w[5] || "").trim() };
  }
  var sh = ss.getSheetByName(VIP_TAB_HS), f = null;
  if (sh) { var n = sh.getLastRow(); if (n >= 2) f = sh.getRange(2, 1, n - 1, 1).createTextFinder(ma).matchEntireCell(true).findNext(); }
  var cu = null, layCu = function () { if (cu === null) cu = vipHsCu_()[ma] || false; return cu || {}; };
  if (f) {
    var r = f.getRow(), v = sh.getRange(r, 1, 1, 7).getDisplayValues()[0];
    var gm = String(v[2] || "").trim() || (vr && vr.gm) || layCu().gm || "", gp = String(v[6] || "").trim() || (vr && vr.gp) || layCu().gp || "";
    return { row: r, ma: v[0], ten: v[1] || (vr && vr.ten) || "", gmail: gm, so: +v[4] || 0, gp: gp };
  }
  if (!vr) return null;
  return { row: 0, ma: ma, ten: vr.ten || layCu().ten || "", gmail: vr.gm || layCu().gm || "", so: 0, gp: vr.gp || layCu().gp || "" };
}
var VIP_HS_CU = null;
function vipHsCu_() {      // tab "Học sinh (cũ trước 174)": {mã: {ten, gm, gp}} – dòng sau đè dòng trước, ô trống không đè
  if (VIP_HS_CU) return VIP_HS_CU;
  var C = vipC_(), c = C.get("vip_hs_cu1"); if (c) { try { return (VIP_HS_CU = JSON.parse(c)); } catch (err) { } }
  var o = {}, sh = vipSS_().getSheetByName("Học sinh (cũ trước 174)");
  if (sh && sh.getLastRow() >= 2) sh.getRange(2, 1, sh.getLastRow() - 1, 7).getDisplayValues().forEach(function (v) {
    var m = vipMa_(v[0]); if (!m) return; var x = o[m] || (o[m] = { ten: "", gm: "", gp: "" });
    if (v[1]) x.ten = String(v[1]).trim(); if (/@/.test(v[2])) x.gm = String(v[2]).trim(); if (/@/.test(v[6])) x.gp = String(v[6]).trim(); });
  try { var js = JSON.stringify(o); if (js.length < 95000) C.put("vip_hs_cu1", js, 1800); } catch (err) { }
  return (VIP_HS_CU = o);
}
function vipBaiSheet_() {
  var ss = vipSS_(), sh = ss.getSheetByName(VIP_TAB_BAI);
  if (!sh) {
    sh = ss.insertSheet(VIP_TAB_BAI);
    sh.getRange(1, 1, 1, 12).setValues([["ID", "Thời gian nộp", "Mã số", "Họ và tên", "Mã đề", "Tên đề", "Điểm", "Thời gian làm (giây)", "Tự nộp do", "Gửi Gmail", "Trả lời (JSON)", "Hoán vị (JSON)"]]).setFontWeight("bold").setBackground("#dceafa");
    sh.setFrozenRows(1); sh.getRange("A:A").setNumberFormat("@"); sh.getRange("C:C").setNumberFormat("@");
  }
  return sh;
}
function vipBaiAll_(made) {   // các bài làm đề VIP (made rỗng = mọi đề VIP)
  var sh = vipBaiSheet_(), n = sh.getLastRow(); if (n < 2) return [];
  var v = sh.getRange(2, 1, n - 1, 12).getDisplayValues(), raw = sh.getRange(2, 3, n - 1, 1).getValues(), out = [];   // bản 210: cột Mã số đọc cả giá trị gốc
  for (var i = 0; i < v.length; i++) {
    var md = vipMade_(v[i][4]); if (!md || (made && md !== made)) continue;
    out.push({ row: i + 2, id: v[i][0], t: v[i][1], ma: vipMaO_(raw[i][0], v[i][2]), ten: v[i][3], made: md, tende: v[i][5], diem: v[i][6], giay: +v[i][7] || 0, cheat: v[i][8], mail: v[i][9], ans: v[i][10], perm: v[i][11] });
  }
  return out;
}

/* ---------------- chấm ---------------- */
function vipCham_(e, ANS) {
  var V = vipVer_(ANS); if (V && !e._ban) e = vipDeBan_(e, V);      // bản 210: chấm đúng phiên bản (gốc / nhân bản) em đã nhận
  var per = {}, sum = { I: { ok: 0, pt: 0, y: 0 }, II: { ok: 0, pt: 0, y: 0 }, III: { ok: 0, pt: 0, y: 0 } }, raw = 0;
  e.qs.forEach(function (q) {
    var a = ANS[q.id], st = "none", pt = 0, k = 0;
    if (q.phan === "I") { if (a) { var ok = a === String(q.da).trim().toUpperCase().charAt(0); st = ok ? "ok" : "bad"; pt = ok ? VIP_PT.I : 0; } }
    else if (q.phan === "II") { var key = vipTF_(q.da), my = a || []; if (my.some(Boolean)) { k = [0, 1, 2, 3].filter(function (i) { return my[i] && my[i] === key[i]; }).length; pt = [0, 0.1, 0.25, 0.5, 1][k]; st = k === 4 ? "ok" : k > 0 ? "part" : "bad"; } }
    else if (a && String(a).trim()) {
      var n = vipNum_(a), ok3 = String(q.da).split(/[;|]/).map(function (x) { return x.trim(); }).filter(Boolean).some(function (kk) { var kn = vipNum_(kk); return kn !== null && n !== null ? Math.abs(kn - n) < 1e-9 : vipNorm_(kk) === vipNorm_(a); });
      st = ok3 ? "ok" : "bad"; pt = ok3 ? VIP_PT.III : 0;
    }
    per[q.id] = { st: st, pt: pt, k: k }; sum[q.phan].y += k; sum[q.phan].pt += pt; raw += pt; if (st === "ok") sum[q.phan].ok++;
  });
  return { per: per, sum: sum, raw: raw, score: e.max ? Math.round(raw / e.max * 10 * 100) / 100 : 0 };
}
function vipSach_(e, ans) {
  var out = {}; ans = ans && typeof ans === "object" ? ans : {};
  e.qs.forEach(function (q) {
    var a = ans[q.id]; if (a == null || a === "") return;
    if (q.phan === "I") { var v = String(a).toUpperCase().charAt(0); if ("ABCD".indexOf(v) >= 0 && v) out[q.id] = v; }
    else if (q.phan === "II") { if (Array.isArray(a)) out[q.id] = [0, 1, 2, 3].map(function (i) { var x = String(a[i] || "").toUpperCase().replace("Đ", "D"); return x === "D" || x === "S" ? x : null; }); }
    else { var s = String(a).replace(/[|\n\r\u0000-\u001f]/g, " ").trim().slice(0, 24); if (s) out[q.id] = s; }
  });
  return out;
}
/* câu hỏi gửi cho học sinh lúc làm bài: KHÔNG có đáp án, lời giải, link đáp án */
function vipQsLam_(e) { return e.qs.map(function (q) { return { id: q.id, phan: q.phan, cau: q.cau, nd: q.nd, opts: q.opts, img: q.img, cd: q.cd, dang: q.dang, ct: q.ct, md: q.md, lgH: !!q.lg, lan: q.lan || 0 }; }); }
function vipQsDu_(e) { return e.qs.map(function (q) { return { id: q.id, phan: q.phan, cau: q.cau, nd: q.nd, opts: q.opts, img: q.img, cd: q.cd, dang: q.dang, ct: q.ct, md: q.md, da: q.da, lg: q.lg, lan: q.lan || 0 }; }); }
function vipTron_(e) {   // mã trộn riêng cho từng học sinh – bản 210: mỗi câu bốc 1 phiên bản trong (gốc + bản nhân)
  var ord = [], perm = {}, ver = {};
  e.qs.forEach(function (q) { var P = vipPool_(e, q), k = Math.floor(Math.random() * (P.length + 1)); if (k > 0) ver[q.id] = P[k - 1].lan; });
  e = vipDeBan_(e, ver);
  ["I", "II", "III"].forEach(function (p) { var qs = e.qs.filter(function (q) { return q.phan === p; }); vipShuffle_(qs.length).forEach(function (i) { ord.push(qs[i].id); }); });
  e.qs.forEach(function (q) { if (q.phan === "I" && q.opts.every(function (o) { return String(o || "").trim(); })) perm[q.id] = vipShuffle_(4); });
  var h = 0, s = JSON.stringify([ord, perm, ver]); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return { ord: ord, perm: perm, ver: ver, ma: String(100 + h % 900) };
}

/* =====================================================================
   CỔNG VÀO
   ===================================================================== */
function vipGet_(p) {
  try {
    var a = String(p.vip || "");
    if (a === "ping") return vipOut_({ ok: true, vip: 1, v: 355, tron: true, bt: typeof btPost_ === "function", tab: !!vipSS_().getSheetByName(VIP_TAB) });
    if (a === "ds") { var r = vipDs_(); try { vipHenGio_(); } catch (err) { console.error(err); } try { dlTuCai_(); } catch (err) { console.error("dlTuCai_: " + err); } return vipOut_(r); }
    return vipOut_({ ok: false, error: "Yêu cầu không hợp lệ" });
  } catch (err) { console.error(err); return vipOut_({ ok: false, busy: /Lock|timed out|too many/i.test(String(err)), error: "Máy chủ đề VIP đang bận, em thử lại sau ít phút." }); }
}
function vipPost_(e) {
  var body = e && e.postData && e.postData.contents || "";
  if (!body || body.charAt(0) !== "{" || body.indexOf('"vip_') < 0 && body.indexOf('"gv_vip') < 0) return null;
  var p; try { p = JSON.parse(body); } catch (err) { return null; }
  var a = String(p.a || ""); if (a.indexOf("vip_") !== 0 && a.indexOf("gv_vip") !== 0) return null;
  try {
    switch (a) {
      case "vip_mo": return vipOut_(vipMo_(p));
      case "vip_nop": return vipOut_(vipNop_(p));
      case "vip_xem": return vipOut_(vipXem_(p));
      case "gv_vip": return vipOut_(vipGvDs_(p));
      case "gv_vip_set": return vipOut_(vipGvSet_(p));
      case "gv_vip_mail": return vipOut_(vipGvMail_(p));
      case "gv_vip_xoa": return vipOut_(vipGvXoa_(p));      // bản 186: thầy / trợ giảng xoá bài làm → học sinh được làm lại
      case "vip_sai": return vipOut_(vipSai_(p));           // bản 174: làm lại câu sai NGAY sau khi nộp (không cần chờ mở đáp án)
      case "vip_sai_tra": return vipOut_(vipSaiTra_(p));
    }
    // bản 147: phiếu BTVN cá nhân hoá (tệp BTVN.gs) – học sinh vip_bt_…, giáo viên / trợ giảng gv_vip_bt_…
    if (a.indexOf("vip_bt_") === 0 || a.indexOf("gv_vip_bt_") === 0) {
      if (typeof btPost_ !== "function") return vipOut_({ ok: false, chua: true, error: "Máy chủ chưa cài tệp BTVN.gs (HUONG-DAN bản 147)." });
      return vipOut_(btPost_(p));
    }
    return vipOut_({ ok: false, error: "Yêu cầu không hợp lệ" });
  } catch (err) {
    console.error(err && err.stack || err);
    if (/Lock|timed out|too many|busy/i.test(String(err))) return vipOut_({ ok: false, busy: true, error: "Máy chủ đang bận, em thử lại sau vài giây." });
    return vipOut_({ ok: false, error: "Máy chủ gặp lỗi, em thử lại sau ít phút nhé." });
  }
}

/* ---------- danh sách đề VIP hiện trên web (không có đáp án, không có câu hỏi) ---------- */
function vipDs_() {
  var C = vipC_(), tem = C.get("vip_all_v1") || "";
  if (tem) { var c = C.get("vip_ds_v1"); if (c) { try { var o = JSON.parse(c); if (o.tem === tem) return o.r; } catch (err) { } } }
  var r = vipDs0_(); tem = C.get("vip_all_v1") || "";
  try { var s = JSON.stringify({ tem: tem, r: r }); if (tem && s.length < 90000) C.put("vip_ds_v1", s, 300); } catch (err) { }
  return r;
}
function vipDs0_() {
  var all = vipAll_(), de = Object.keys(all).map(function (ma) {
    var e = all[ma];
    return { ma: e.ma, ten: e.ten, lop: e.lop, ct: e.ct, tg: e.tg, date: e.date, note: e.note, muc: e.muc, cnt: e.cnt,
      parts: e.qs.map(function (q) { return q.phan; }), lam: e.lamMo, daMo: vipDaMo_(e), hen: e.henT ? e.hen : "",
      goc: vipMade_(e.goc) || "" };      // bản 234: mã đề gốc → App HS gom các phần cùng bộ, hiện điểm từng phần + điểm cả bài
  });
  return { ok: true, de: de, luc: vipNow_() };
}

/* ---------- học sinh mở đề: kiểm tra pass, cấp mã trộn + câu hỏi ---------- */
function vipMo_(p) {
  if (vipCount_("vipmo_" + vipMin_()) > VIP_GH.MO_DE_MOI_PHUT) return { ok: false, busy: true, error: "Đang có quá nhiều bạn vào làm bài, em thử lại sau 1 phút." };
  var ma = vipMa_(p.ma), made = vipMade_(p.made), pass = String(p.pass || "").replace(/\D/g, "");
  if (!ma) return { ok: false, error: "Mã số học sinh chưa đúng (dạng 11-0001)." };
  if (!made) return { ok: false, error: "Không có đề này." };
  var e = vipAll_()[made]; if (!e) return { ok: false, error: "Đề " + made + " không còn trên web." };
  if (!e.lamMo) return { ok: false, khoa: true, error: "Đề này đang KHOÁ, thầy chưa mở làm bài." };
  var hs = vipHs_(ma); if (!hs) return { ok: false, error: "Đề VIP chỉ dành cho học sinh VIP của thầy. Em đăng nhập bằng mã số thầy cấp (mục 👑 Học sinh VIP) nhé." };
  var C = vipC_(), kSai = "vipsai_" + made + "_" + ma;
  if ((+C.get(kSai) || 0) >= VIP_GH.SAI_PASS) return { ok: false, error: "Em nhập sai pass quá nhiều lần. Đợi 15 phút rồi thử lại, hoặc hỏi lại thầy pass đúng." };
  var dung = vipPasses_()[made];
  if (!dung) return { ok: false, error: "Đề này chưa được thầy đặt pass, em báo thầy nhé." };
  if (pass !== dung) { C.put(kSai, String((+C.get(kSai) || 0) + 1), 900); Utilities.sleep(500); return { ok: false, saiPass: true, error: "Pass làm bài chưa đúng. Em hỏi lại thầy pass của đề này nhé." }; }
  C.remove(kSai);
  var lam = vipBaiAll_(made).filter(function (b) { return b.ma === ma; }), duoc = 1 + vipLamLai_(e, ma);
  if (lam.length >= duoc) return { ok: false, daLam: true, diem: lam[lam.length - 1].diem, id: lam[lam.length - 1].id, error: "Em đã làm đề VIP này rồi (điểm " + lam[lam.length - 1].diem + "). Muốn làm lại, em xin thầy cấp quyền làm lại cho mã " + ma + "." };
  // đang làm dở (mở lại trang / đổi máy): giữ nguyên mã trộn và giờ bắt đầu
  var kBd = "vipbd_" + made + "_" + ma + "_" + (lam.length + 1), cu = null;
  try { cu = JSON.parse(C.get(kBd) || "null"); } catch (err) { }
  var now = Date.now();
  if (!cu || now - cu.t > (Math.max(e.tg, 80) + 10) * 60000)   /* bản 226: đề nhiều phần cộng dồn tới 80 phút */ { cu = vipTron_(e); var vl = vipVaLoi_(made, ma); Object.keys(vl).forEach(function (id) { cu.ver[id] = vl[id]; }); cu.t = now; cu.lan = lam.length + 1; C.put(kBd, JSON.stringify(cu), 21600); }
  var body = made + "." + ma + "." + cu.t + "." + cu.lan, tk = body + "." + vipSign_(body);
  var qs = vipQsLam_(vipDeBan_(e, cu.ver)), byId = {}; qs.forEach(function (q) { byId[q.id] = q; });
  return { ok: true, tk: tk, t: cu.t, now: now, tg: e.tg, maTron: cu.ma, ord: cu.ord, perm: cu.perm, lan: cu.lan, moLai: now - cu.t > 15000,
    qs: cu.ord.map(function (id) { return byId[id]; }).filter(Boolean), ten: e.ten };
}

/* ---------- học sinh nộp bài: chấm, lưu, CHỈ trả điểm ---------- */
function vipNop_(p) {
  if (vipCount_("vipnop_" + vipMin_()) > VIP_GH.NOP_MOI_PHUT) return { ok: false, busy: true, error: "Hệ thống đang bận, máy sẽ tự gửi lại." };
  var ma = vipMa_(p.ma), tk = String(p.tk || ""), i = tk.lastIndexOf("."), body = tk.slice(0, i), sig = tk.slice(i + 1);
  if (!ma || i < 0 || vipSign_(body) !== sig) return { ok: false, error: "Bài nộp không hợp lệ (thiếu vé làm bài). Em mở lại đề và nhập pass nhé." };
  var b = body.split("."); if (b.length !== 4) return { ok: false, error: "Vé làm bài không hợp lệ." };
  var made = vipMade_(b[0]), t0 = +b[2], lan = +b[3];
  if (!made || b[1] !== ma) return { ok: false, error: "Vé làm bài không đúng mã số của em." };
  var C = vipC_(), kXong = "vipxong_" + sig, xong = C.get(kXong); if (xong) return JSON.parse(xong);   // gửi trùng: trả kết quả cũ
  var e = vipAll_()[made]; if (!e) return { ok: false, error: "Đề " + made + " không còn trên web." };
  var hs = vipHs_(ma); if (!hs) return { ok: false, error: "Mã số " + ma + " chưa đăng ký." };
  var L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { ok: false, busy: true, error: "Hệ thống đang bận, máy sẽ tự gửi lại." };
  try {
    var lam = vipBaiAll_(made).filter(function (x) { return x.ma === ma; });
    if (lam.length >= lan) { var cuoi = lam[lam.length - 1], r0 = { ok: true, id: cuoi.id, diem: cuoi.diem, trung: true }; C.put(kXong, JSON.stringify(r0), 21600); return r0; }
    var kBd = "vipbd_" + made + "_" + ma + "_" + lan, cu = null; try { cu = JSON.parse(C.get(kBd) || "null"); } catch (err) { }
    var ans = vipSach_(e, p.ans);
    if (cu && cu.ver && Object.keys(cu.ver).length) ans._v = cu.ver;                  // bản 210: lưu phiên bản từng câu em nhận
    var kq = vipCham_(e, ans);
    var cheat = String(p.cheat || "").slice(0, 120), giay = Math.max(0, Math.min(6 * 3600, Math.round(+p.giay || 0)));
    var tre = Date.now() - t0 - e.tg * 60000;
    if (tre > 5 * 60000) console.warn("Đề " + made + " – mã " + ma + " nộp trễ " + Math.round(tre / 60000) + " phút");
    var id = Utilities.formatDate(new Date(), VIP_TZ, "yyMMddHHmmss") + "-" + Utilities.getUuid().replace(/-/g, "").slice(0, 6);
    var perm = cu ? { _ord: cu.ord, _tron: cu.ma } : {};
    if (cu) Object.keys(cu.perm || {}).forEach(function (k) { perm[k] = cu.perm[k]; });
    var t = vipNow_();
    vipBaiSheet_().appendRow([id, "'" + t, vipMaGhi_(ma), vipSafe_(hs.ten, 60), made, vipSafe_(e.ten, 200), vipVn_(kq.score), giay, vipSafe_(cheat, 160), VIP_CHO_MAIL, JSON.stringify(ans), JSON.stringify(perm)]);
    var shh = vipSS_().getSheetByName(VIP_TAB_HS); if (shh && hs.row) shh.getRange(hs.row, 5, 1, 2).setValues([[hs.so + 1, t]]);      // bản 191: em chưa có dòng ở tab Học sinh thì bỏ qua
    C.remove(kBd);
    var res = { ok: true, id: id, diem: vipVn_(kq.score), maTron: cu ? cu.ma : "" };
    C.put(kXong, JSON.stringify(res), 21600);
    try { if (typeof btDanhDau_ === "function") btDanhDau_(made); } catch (err) { }   // bản 257: báo máy chủ tự ghép phiếu + đáp án BTVN, cập nhật Sheet báo cáo
    return res;
  } finally { L.releaseLock(); }
}

/* ---------- học sinh xem lại: chỉ khi thầy đã mở đáp án / đến giờ hẹn ---------- */
function vipXem_(p) {
  var ma = vipMa_(p.ma), id = String(p.id || "");
  if (!ma || !/^[A-Za-z0-9-]{6,40}$/.test(id)) return { ok: false, error: "Thiếu thông tin bài làm." };
  var b = vipBaiAll_("").filter(function (x) { return x.id === id; })[0];
  if (!b) return { ok: false, error: "Không tìm thấy bài làm." };
  if (b.ma !== ma) return { ok: false, error: "Bài này không thuộc mã số của em." };
  var e = vipAll_()[b.made]; if (!e) return { ok: false, error: "Đề này hiện không còn trên web." };
  if (!vipDaMo_(e)) return { ok: false, khoa: true, diem: b.diem, hen: e.henT ? e.hen : "", error: "Thầy chưa mở đáp án đề VIP này." + (e.henT ? " Đáp án mở lúc " + e.hen + "." : "") + " Điểm của em: " + b.diem + "/10." };
  var ans = {}, perm = {}; try { ans = JSON.parse(b.ans || "{}"); } catch (err) { } try { perm = JSON.parse(b.perm || "{}"); } catch (err) { }
  e = vipDeBan_(e, vipVer_(ans));                                          // bản 210: đúng phiên bản em đã làm
  var keys = {}, lg = {}; e.qs.forEach(function (q) { keys[q.id] = q.da; if (q.lg) lg[q.id] = q.lg; });
  return { ok: true, bai: { id: b.id, t: b.t, made: b.made, ten: b.tende || e.ten, hoten: b.ten, diem: b.diem, giay: b.giay, cheat: b.cheat, ans: ans, perm: perm },
    qs: vipQsDu_(e), keys: keys, lg: lg, dapan: e.dapan || "", ord: perm._ord || null, maTron: perm._tron || "" };
}

/* =====================================================================
   GIÁO VIÊN
   ===================================================================== */
function vipGvDs_(p) {
  var loi = vipGV_(p.key); if (loi) return { ok: false, error: loi };
  var all = vipAll_(true), pass = vipPasses_(), bai = vipBaiAll_("");
  var hsMail = {};
  var de = Object.keys(all).map(function (ma) {
    var e = all[ma];
    return { ma: e.ma, ten: e.ten, lop: e.lop, ct: e.ct, tg: e.tg, date: e.date, muc: e.muc, dapan: e.dapan, note: e.note, qs: vipQsDu_(e), cnt: e.cnt,
      lam: e.lamMo, da: vipNorm_(e.da) === "mo", daMo: vipDaMo_(e), hen: e.henT ? e.hen : "", lamLai: e.lamLai, goc: e.goc, pass: pass[ma] || "" };
  });
  // bản 210: nội dung các phiên bản nhân bản em đã nhận (để máy thầy dựng báo cáo đúng câu từng em làm)
  var nbDung = {};
  bai.forEach(function (b) {
    var e = all[b.made], v = null; if (!e) return; try { v = vipVer_(JSON.parse(b.ans || "{}")); } catch (err) { } if (!v) return;
    e.qs.forEach(function (q) {
      var lan = +v[q.id] || 0; if (!lan) return;
      var d = nbDung[b.made] = nbDung[b.made] || {}, c = d[q.id] = d[q.id] || {}; if (c[lan]) return;
      var x = vipBan_(e, q, lan); if (x.lan) c[lan] = { nd: x.nd, opts: x.opts, da: x.da, lg: x.lg, img: x.img };
    });
  });
  de.forEach(function (d) { if (nbDung[d.ma]) d.nb = nbDung[d.ma]; });
  return { ok: true, de: de, bai: bai.map(function (b) { return { id: b.id, t: b.t, ma: b.ma, ten: b.ten, made: b.made, diem: b.diem, giay: b.giay, cheat: b.cheat, mail: b.mail, ans: b.ans, perm: b.perm }; }),
    quota: MailApp.getRemainingDailyQuota(), luc: vipNow_() };
}
function vipGvSet_(p) {
  var loi = vipGV_(p.key); if (loi) return { ok: false, error: loi };
  var made = vipMade_(p.made), all = vipAll_(true), e = all[made];
  if (!e) return { ok: false, error: "Không có đề " + made };
  var sh = vipTab_(), r = e.row, set = function (k, v) { sh.getRange(r, VIP_COL[k] + 1).setNumberFormat("@").setValue(v); };
  var L = LockService.getScriptLock(); if (!L.tryLock(15000)) return { ok: false, busy: true, error: "Máy chủ đang bận, thầy bấm lại sau vài giây." };
  try {
    if (p.pass !== undefined) { var ps = String(p.pass || "").replace(/\D/g, ""); if (!/^\d{4}$/.test(ps)) return { ok: false, error: "Pass phải gồm đúng 4 chữ số." }; vipSetPass_(made, ps); }
    if (p.lam !== undefined) set("lam", p.lam ? "Mở" : "Khoá");
    if (p.da !== undefined) set("da", p.da ? "Mở" : "Ẩn");
    if (p.hen !== undefined) {
      var h = String(p.hen || "").trim();
      if (h && !vipParseTime_(h)) return { ok: false, error: "Giờ hẹn chưa đúng dạng dd/mm/yyyy hh:mm." };
      set("hen", h);
    }
    if (p.lamLai !== undefined) {
      var m2 = vipMa_(p.lamLai); if (!m2) return { ok: false, error: "Mã số học sinh dạng 11-0001." };
      if (!vipHs_(m2)) return { ok: false, error: "Mã số " + m2 + " chưa đăng ký trên web." };
      set("lamLai", String(e.lamLai || "").split(/[,;\s]+/).filter(Boolean).concat([m2]).join(", "));
    }
    if (p.mailXong) set("mail", "Đã gửi " + vipNow_());
  } finally { L.releaseLock(); }
  vipC_().remove("vip_all_v1");
  return vipGvDs_(p);
}
/* bản 186: xoá một bài làm đề VIP (nút 🗑 Xoá ở trang Giáo viên) – xoá xong mã số đó được vào làm lại đề */
function vipGvXoa_(p) {
  var loi = vipGV_(p.key); if (loi) return { ok: false, error: loi };
  var id = String(p.id || "").trim(); if (!id) return { ok: false, error: "Thiếu mã bài làm cần xoá." };
  var L = LockService.getScriptLock(); if (!L.tryLock(15000)) return { ok: false, busy: true, error: "Máy chủ đang bận, thầy bấm lại sau vài giây." };
  try {
    var sh = vipBaiSheet_(), n = sh.getLastRow(); if (n < 2) return { ok: false, error: "Không tìm thấy bài " + id };
    var f = sh.getRange(2, 1, n - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
    if (!f) return { ok: false, error: "Bài này đã được xoá trước đó – thầy bấm Tải lại." };
    var v = sh.getRange(f.getRow(), 1, 1, 5).getDisplayValues()[0], ma = v[2], made = vipMade_(v[4]);
    sh.deleteRow(f.getRow());
    var C = vipC_(); for (var k = 1; k <= 12; k++) C.remove("vipbd_" + made + "_" + ma + "_" + k);   // xoá lượt đang mở dở để em vào làm lại từ đầu
  } finally { L.releaseLock(); }
  return vipGvDs_(p);
}
/* thầy bấm "Mở đáp án": máy thầy tạo PDF báo cáo đầy đủ cho từng em, máy chủ gửi về Gmail của em đó */
function vipGvMail_(p) {
  var loi = vipGV_(p.key); if (loi) return { ok: false, error: loi };
  var id = String(p.id || ""), b = vipBaiAll_("").filter(function (x) { return x.id === id; })[0];
  if (!b) return { ok: false, error: "Không tìm thấy bài " + id };
  if (/^Đã gửi/.test(b.mail)) return { ok: true, mail: true, da: true };
  var hs = vipHs_(b.ma); if (!hs || !hs.gmail) return { ok: false, error: "Không có Gmail của mã " + b.ma };
  if (MailApp.getRemainingDailyQuota() <= VIP_GH.CHUA_LAI_QUOTA) return { ok: false, het: true, error: "Hôm nay Gmail đã gửi gần hết số thư cho phép, mai thầy bấm gửi tiếp." };
  var pdf = null;
  try {
    var bytes = Utilities.base64Decode(String(p.pdf || ""));
    if (bytes.length > 100 && bytes.length < 9e6 && bytes[0] === 37 && bytes[1] === 80) pdf = Utilities.newBlob(bytes, "application/pdf", (String(p.ten || "Ket-qua").replace(/[^\w.-]/g, "").slice(0, 100) || "Ket-qua") + ".pdf");
  } catch (err) { }
  var e = vipAll_()[b.made] || { ten: b.tende, ma: b.made };
  vipGuiMail_(hs, b, e, pdf);
  vipBaiSheet_().getRange(b.row, 10).setValue("Đã gửi " + vipNow_().slice(0, 16) + (pdf ? "" : " (không kèm PDF)"));
  return { ok: true, mail: true, gm: vipMask_(hs.gmail), quota: MailApp.getRemainingDailyQuota() };
}
function vipGuiMail_(hs, b, e, pdf) {
  var diem = parseFloat(String(b.diem).replace(",", ".")) || 0, link = VIP_WEB + "/luyen-de/" + vipSlug_(e.ten);
  var xl = diem >= 8 ? "Giỏi" : diem >= 6.5 ? "Khá" : diem >= 5 ? "Trung bình" : diem >= 3.5 ? "Yếu" : "Kém";
  var html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1b2333;line-height:1.6">' +
    '<p>Chào <b>' + vipEsc_(hs.ten) + '</b> (mã số <b>' + vipEsc_(hs.ma) + '</b>),</p>' +
    '<p>Thầy đã <b>mở đáp án</b> đề VIP <b>' + vipEsc_(e.ten) + '</b> mà em làm lúc ' + vipEsc_(b.t) + '.</p>' +
    '<p style="font-size:18px">Điểm: <b style="color:#c00000">' + vipEsc_(b.diem) + '/10</b> – Xếp loại: <b>' + xl + '</b></p>' +
    (pdf ? '<p>File PDF <b>báo cáo kết quả chi tiết</b> (phân tích năng lực, kế hoạch học, kết quả từng mảng kiến thức) được gửi kèm thư này.</p>'
      : '<p>Em vào web để xem báo cáo chi tiết và tải file PDF.</p>') +
    '<p>Xem lại bài làm, đáp án và lời giải từng câu: vào <a href="' + link + '">' + vipEsc_(link) + '</a>, bấm “Nhập mã số”, nhập mã <b>' + vipEsc_(hs.ma) + '</b> → “Bài đã làm” → “Xem lại”.</p>' +
    '<p>Chúc em học tốt!<br><b>Th.S Nguyễn Văn Phùng</b> – Zalo 0365.201.693<br><a href="' + VIP_WEB + '">toanthayphung.vn</a></p>' +
    '<p style="font-size:12px;color:#888">Thư gửi tự động khi thầy mở đáp án đề VIP. Nếu em không làm bài này, hãy bỏ qua thư.</p></div>';
  var o = { to: hs.gmail, subject: "Đáp án & kết quả đề VIP: " + e.ten + " – " + b.diem + "/10", htmlBody: html, name: "Toán Thầy Phùng" };
  if (pdf) o.attachments = [pdf];
  MailApp.sendEmail(o);
}
/* đến giờ hẹn: tự gửi thư báo điểm + link xem lại (không kèm PDF) – chạy dần mỗi khi có người mở web */
function vipHenGio_() {
  var C = vipC_(); if (C.get("vip_hen_kt")) return; C.put("vip_hen_kt", "1", 120);
  var all = vipAll_(), can = Object.keys(all).filter(function (ma) { var e = all[ma]; return e.henT && Date.now() >= e.henT && !/^Đã gửi/.test(e.mail); });
  if (!can.length) return;
  var L = LockService.getScriptLock(); if (!L.tryLock(100)) return;
  try {
    var n = 0, sh = vipBaiSheet_();
    for (var i = 0; i < can.length && n < VIP_GH.MAIL_HEN_MOI_LUOT; i++) {
      var e = all[can[i]], list = vipBaiAll_(e.ma).filter(function (b) { return !/^Đã gửi/.test(b.mail); });
      for (var j = 0; j < list.length && n < VIP_GH.MAIL_HEN_MOI_LUOT; j++) {
        if (MailApp.getRemainingDailyQuota() <= VIP_GH.CHUA_LAI_QUOTA) return;
        var hs = vipHs_(list[j].ma); if (!hs || !hs.gmail) { sh.getRange(list[j].row, 10).setValue("Không có Gmail"); continue; }
        try { vipGuiMail_(hs, list[j], e, null); sh.getRange(list[j].row, 10).setValue("Đã gửi " + vipNow_().slice(0, 16) + " (hẹn giờ)"); n++; }
        catch (err) { sh.getRange(list[j].row, 10).setValue("Lỗi gửi: " + String(err).slice(0, 60)); }
      }
      if (!vipBaiAll_(e.ma).some(function (b) { return !/^(Đã gửi|Không có Gmail|Lỗi gửi)/.test(b.mail); })) {
        vipTab_().getRange(e.row, VIP_COL.mail + 1).setValue("Đã gửi " + vipNow_() + " (hẹn giờ)"); C.remove("vip_all_v1");
      }
    }
  } finally { L.releaseLock(); }
}

/* bản 210 – CHẠY TAY 1 LẦN: sửa các ô "Mã số" đã bị Google Sheet đổi thành NGÀY ở tab "Bài làm HS" và "VIP – Khắc phục"
   (09-0414 → "-542505", 11-0000 → "11-2000") thành lại mã đúng dạng chữ. Chọn hàm vipSuaMaSo → ▶ Chạy → xem Nhật ký. */
function vipSuaMaSo() {
  [[VIP_TAB_BAI, 3], ["VIP – Khắc phục", 2], ["VIP – Phiếu BTVN", 3], ["VIP – Phiếu ĐGTD", 3]].forEach(function (t) {
    var sh = vipSS_().getSheetByName(t[0]); if (!sh || sh.getLastRow() < 2) return;
    var rg = sh.getRange(2, t[1], sh.getLastRow() - 1, 1), raw = rg.getValues(), hien = rg.getDisplayValues(), n = 0;
    var moi = raw.map(function (r, i) { var v = r[0]; if (v instanceof Date || (typeof v === "number" && v !== 0)) { n++; return [vipMaO_(v, hien[i][0])]; } return [hien[i][0]]; });
    if (n) { rg.setNumberFormat("@"); rg.setValues(moi); }
    Logger.log(t[0] + ": đã sửa " + n + " ô mã số");
  });
  vipC_().remove("vip_all_v1");
}

/* chạy tay 1 lần sau khi dán để cấp quyền và kiểm tra */
function vipKiemTra() {
  var all = vipAll_(true), pass = vipPasses_();
  Logger.log("Tab '" + VIP_TAB + "': " + Object.keys(all).length + " đề VIP · file pass: " + Object.keys(pass).length + " pass · Gmail còn gửi được hôm nay: " + MailApp.getRemainingDailyQuota());
  Logger.log(vipMatKhau_() && vipMatKhau_() !== "DOI_MAT_KHAU_NAY" ? "Mật khẩu giáo viên: dùng chung MAT_KHAU của Code.gs – ĐÃ SẴN SÀNG" : "⚠ Chưa thấy MAT_KHAU trong Code.gs");
}


/* =====================================================================
   BẢN 174 – LÀM LẠI CÂU SAI NGAY SAU KHI NỘP ĐỀ VIP (không phải đợi thầy mở đáp án)
   • vip_sai: trả các câu em làm SAI / chưa đúng hết (chỉ nội dung câu hỏi – KHÔNG có đáp án, lời giải).
   • vip_sai_tra: em làm lại → máy chủ chỉ báo Đúng / Sai (Phần II: số ý đúng) – không lộ đáp án, không đổi điểm bài thi.
   ===================================================================== */
function vipBaiCua_(ma, id) {
  if (!ma || !/^[A-Za-z0-9-]{6,40}$/.test(id)) return { loi: "Thiếu thông tin bài làm." };
  var b = vipBaiAll_("").filter(function (x) { return x.id === id; })[0];
  if (!b) return { loi: "Không tìm thấy bài làm." };
  if (b.ma !== ma) return { loi: "Bài này không thuộc mã số của em." };
  if (!vipHs_(ma)) return { loi: "Đề VIP chỉ dành cho học sinh VIP của thầy." };
  var e = vipAll_()[b.made]; if (!e) return { loi: "Đề này hiện không còn trên web." };
  var ans = {}; try { ans = JSON.parse(b.ans || "{}") || {}; } catch (err) { }
  return { b: b, e: vipDeBan_(e, vipVer_(ans)), ans: ans };
}
function vipSai_(p) {
  var ma = vipMa_(p.ma), x = vipBaiCua_(ma, String(p.id || "")); if (x.loi) return { ok: false, error: x.loi };
  var kq = vipCham_(x.e, x.ans), qs = vipQsLam_(x.e).filter(function (q) { return kq.per[q.id] && kq.per[q.id].st !== "ok"; });
  return { ok: true, made: x.b.made, ten: x.e.ten, diem: x.b.diem, tong: x.e.qs.length, qs: qs.map(function (q) { q.st0 = kq.per[q.id].st; return q; }) };
}
function vipSaiTra_(p) {
  var ma = vipMa_(p.ma), x = vipBaiCua_(ma, String(p.id || "")); if (x.loi) return { ok: false, error: x.loi };
  var n = vipCount_("vsai_" + ma + "_" + vipMin_(), 120); if (n > 60) return { ok: false, busy: true, error: "Em làm chậm lại một chút nhé." };
  var ans = vipSach_(x.e, p.ans), ids = Object.keys(ans), sub = { qs: x.e.qs.filter(function (q) { return ids.indexOf(q.id) >= 0; }), max: 1 };
  var kq = vipCham_(sub, ans), out = {};
  ids.forEach(function (id) { var r = kq.per[id]; if (r) out[id] = { st: r.st, k: r.k }; });
  return { ok: true, kq: out };
}


/* =====================================================================
   BẢN 328 (11/12/2026) – KIỂM TRA DUNG LƯỢNG GOOGLE (Drive + Gmail + Photos) HẰNG TUẦN
   • Tự chạy sáng THỨ HAI khoảng 7h (giờ VN), không tốn hạn mức Claude.
   • Mỗi tuần ghi 1 dòng vào tab "Dung lượng Google" của Sheet này (Tổng · Drive · Thùng rác · Gmail + Photos).
   • Dùng ≥ 170 GB (hoặc ≥ 85% hạn mức) → gửi Gmail báo thầy, kèm 15 tệp nặng nhất để dọn.
   • Tự cài: lần đầu có người mở web đề VIP, máy chủ tự cài lịch tuần (không cần thầy bấm gì).
     Muốn chạy tay: chọn hàm dlKiemTraNgay → ▶ Chạy.
   ===================================================================== */
var DL = { HAM: "dlKiemTraTuan", HAM_DAU: "dlChayLanDau", NGUONG_GB: 170, NGUONG_PT: 0.85, TAB: "Dung lượng Google", MAIL: "nvpmaster0808@gmail.com", GIU: 120 };
function dlGB_(b) { return Math.round((+b || 0) / 1073741824 * 10) / 10; }
function dlCo_(b) { b = +b || 0; return b >= 1073741824 ? dlGB_(b) + " GB" : Math.max(1, Math.round(b / 1048576)) + " MB"; }
function dlTuCai_() {                                     // gọi khi có người mở web (vipGet_ ds) – 6 giờ mới xem lại 1 lần
  var C = vipC_(); if (C.get("dl_trig")) return; C.put("dl_trig", "1", 21600);
  var ts = ScriptApp.getProjectTriggers(), co = ts.filter(function (t) { return t.getHandlerFunction() === DL.HAM; });
  if (co.length > 1) co.slice(1).forEach(function (t) { ScriptApp.deleteTrigger(t); });
  if (co.length) return "đã có";
  ScriptApp.newTrigger(DL.HAM).timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(7).inTimezone(VIP_TZ).create();
  if (!ts.some(function (t) { return t.getHandlerFunction() === DL.HAM_DAU; })) ScriptApp.newTrigger(DL.HAM_DAU).timeBased().after(2 * 60 * 1000).create();
  return "vừa cài";
}
function dlCaiTuDong() { vipC_().remove("dl_trig"); console.log("Lịch kiểm tra dung lượng (thứ Hai 7h): " + (dlTuCai_() || "đã có")); }
function dlChayLanDau() {                                 // chạy 1 lần ngay sau khi cài để ghi dòng đầu tiên
  try { dlKiemTraTuan(); } finally { ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === DL.HAM_DAU) ScriptApp.deleteTrigger(t); }); }
}
function dlKiemTraNgay() { var r = dlKiemTraTuan(); console.log(JSON.stringify(r, null, 1)); }
function dlDoc_() {
  var h = { headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() }, muteHttpExceptions: true };
  var r = UrlFetchApp.fetch("https://www.googleapis.com/drive/v3/about?fields=storageQuota", h), q = null;
  if (r.getResponseCode() === 200) q = JSON.parse(r.getContentText()).storageQuota || null;
  if (!q) q = { usage: DriveApp.getStorageUsed(), usageInDrive: DriveApp.getStorageUsed(), usageInDriveTrash: 0, limit: DriveApp.getStorageLimit(), duPhong: true };
  var tep = [];
  try {
    var u = "https://www.googleapis.com/drive/v3/files?pageSize=15&orderBy=quotaBytesUsed%20desc&q=" + encodeURIComponent("'me' in owners and trashed=false") +
      "&fields=" + encodeURIComponent("files(name,quotaBytesUsed,webViewLink)");
    var f = UrlFetchApp.fetch(u, h); if (f.getResponseCode() === 200) tep = JSON.parse(f.getContentText()).files || [];
  } catch (err) { console.error("dlDoc_ tệp nặng: " + err); }
  return { tong: +q.usage || 0, han: +q.limit || 0, drive: +q.usageInDrive || 0, rac: +q.usageInDriveTrash || 0, tep: tep, duPhong: !!q.duPhong };
}
function dlKiemTraTuan() {
  var d = dlDoc_(), pt = d.han ? d.tong / d.han : 0, gmailPhotos = Math.max(0, d.tong - d.drive);
  var canh = dlGB_(d.tong) >= DL.NGUONG_GB || pt >= DL.NGUONG_PT, gap = pt >= 0.95 || dlGB_(d.tong) >= 190;
  var tt = gap ? "🔴 SẮP ĐẦY" : canh ? "🟠 Cần dọn" : "🟢 Ổn";
  var kq = { ok: true, tong: dlGB_(d.tong), han: dlGB_(d.han), drive: dlGB_(d.drive), rac: dlGB_(d.rac), gmailPhotos: dlGB_(gmailPhotos), pt: Math.round(pt * 1000) / 10, tt: tt, mail: false };
  try {                                                   // ghi nhật ký tuần vào Sheet (Claude đọc được, không cần chụp màn hình)
    var ss = vipSS_(), sh = ss.getSheetByName(DL.TAB);
    if (!sh) { sh = ss.insertSheet(DL.TAB); sh.appendRow(["Thời gian", "Tổng đã dùng (GB)", "Hạn mức (GB)", "% đã dùng", "Drive (GB)", "Thùng rác Drive (GB)", "Gmail + Photos (GB)", "Trạng thái", "Đã gửi Gmail", "3 tệp nặng nhất"]); sh.setFrozenRows(1); }
    var top3 = d.tep.slice(0, 3).map(function (f) { return f.name + " (" + dlCo_(f.quotaBytesUsed) + ")"; }).join(" · ");
    sh.appendRow([vipNow_(), kq.tong, kq.han, kq.pt + "%", kq.drive, kq.rac, kq.gmailPhotos, tt + (d.duPhong ? " (đọc dự phòng)" : ""), "", top3]);
    var n = sh.getLastRow(); if (n > DL.GIU + 1) sh.deleteRows(2, n - DL.GIU - 1);
    kq.row = sh.getLastRow();
  } catch (err) { console.error("dlKiemTraTuan ghi Sheet: " + err); }
  if (canh) {
    try {
      var ds = d.tep.map(function (f, i) { return "<tr><td>" + (i + 1) + "</td><td>" + (f.webViewLink ? '<a href="' + f.webViewLink + '">' + vipEsc_(f.name) + "</a>" : vipEsc_(f.name)) + '</td><td style="text-align:right">' + dlCo_(f.quotaBytesUsed) + "</td></tr>"; }).join("");
      var html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1b2333;line-height:1.6">' +
        "<p>Thầy ơi, dung lượng Google của thầy đang ở mức <b style=\"color:#c00000\">" + kq.tong + " GB / " + kq.han + " GB (" + kq.pt + "%)</b> – " + tt + ".</p>" +
        "<ul><li>Drive: <b>" + kq.drive + " GB</b> (trong đó Thùng rác: <b>" + kq.rac + " GB</b>)</li><li>Gmail + Google Photos: <b>" + kq.gmailPhotos + " GB</b></li></ul>" +
        "<p>Nếu bị đầy: Gmail ngừng gửi/nhận thư, Drive không lưu được tệp mới → sao lưu web, nạp hình kho, thư báo cáo đề VIP đều dừng.</p>" +
        "<p><b>Gợi ý dọn nhanh:</b> " + (kq.rac >= 1 ? "dọn sạch Thùng rác Drive (lấy lại ngay " + kq.rac + " GB) · " : "") + "xoá tệp zip trùng / bản sao lưu cũ · xem chi tiết tại <a href=\"https://one.google.com/storage\">one.google.com/storage</a>.</p>" +
        (ds ? "<p><b>15 tệp nặng nhất trên Drive:</b></p><table border=\"1\" cellpadding=\"4\" style=\"border-collapse:collapse;font-size:13px\"><tr style=\"background:#dbe9ff\"><th>#</th><th>Tệp</th><th>Dung lượng</th></tr>" + ds + "</table>" : "") +
        '<p style="font-size:12px;color:#888">Thư tự động từ máy chủ Đề VIP (kiểm tra mỗi sáng thứ Hai; báo khi dùng ≥ ' + DL.NGUONG_GB + " GB hoặc ≥ " + Math.round(DL.NGUONG_PT * 100) + "% hạn mức). Nhật ký: tab \"" + DL.TAB + "\".</p></div>";
      MailApp.sendEmail({ to: DL.MAIL, subject: (gap ? "🔴 GẤP – " : "🟠 ") + "Dung lượng Google " + kq.tong + "/" + kq.han + " GB – thầy dọn bớt giúp nhé", htmlBody: html, name: "Máy chủ toanthayphung.vn" });
      kq.mail = true;
      if (kq.row) vipSS_().getSheetByName(DL.TAB).getRange(kq.row, 9).setValue("Đã gửi " + vipNow_().slice(0, 16));
    } catch (err) { console.error("dlKiemTraTuan gửi thư: " + err); kq.loiMail = String(err); }
  }
  return kq;
}
