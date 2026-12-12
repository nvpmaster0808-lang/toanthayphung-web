/* =====================================================================
   PHIẾU BTVN CÁ NHÂN HOÁ SAU ĐỀ VIP – toanthayphung.vn – bản 257 (08/12/2026): MÁY CHỦ TỰ GHÉP PHIẾU + ĐÁP ÁN, TỰ CẬP NHẬT SHEET (xem cuối tệp) · bản 147 · 149 · 150 · 154 (01/12/2026) · bản 210 (04/12/2026): khắc phục lỗi sai NGAY sau khi nộp (chưa mở đáp án: chỉ báo Đúng/Sai, khoá lời giải), không ra lại đúng phiên bản em đã thi, đọc đúng mã số bị Sheet đổi thành ngày
   ---------------------------------------------------------------------
   Tệp này chạy CHUNG dự án Apps Script chấm bài (dự án có DeVIP + TuDanhGia), dùng lại các hàm vip…_ / tt…_.
   Mọi yêu cầu đi qua vipPost_ của DeVIP bản 147 (tên bắt đầu vip_bt_ / gv_vip_bt_) nên KHÔNG phải sửa Code.gs,
   trợ giảng dùng được luôn (TroGiang chuyển mọi lệnh gv_vip…).

   HỌC SINH (không cần mật khẩu, chỉ mã số đã đăng ký):
     vip_bt_tt  – trạng thái 2 nút: bộ đề, các phần đã nộp, nguồn BTVN có chưa, phiếu tuần này / tuần trước
     vip_bt_ds  – nộp đủ các phần của bộ → máy chủ chấm lại, chọn câu (btChon, cố định theo mã số + bộ), trả mã nguồn
                  để trình duyệt ghép phiếu PDF; đã có phiếu thì trả luôn link
     vip_bt_luu – lưu phiếu PDF trình duyệt vừa ghép lên Drive (thư mục _Phieu_BTVN_VIP), ghi tab "VIP – Phiếu BTVN"
     vip_bt_cu  – phiếu BTVN của bộ đề VIP gần nhất trước bộ này (tuần trước)
   GIÁO VIÊN / TRỢ GIẢNG (mật khẩu khu vực giáo viên):
     gv_vip_bt_ds / gv_vip_bt_luu – như trên, thêm mã nguồn đáp án để máy thầy ghép luôn ĐÁP ÁN phiếu
     gv_vip_bt_mail – gửi MỘT thư cho em (Gmail học sinh, CC Gmail phụ huynh): báo cáo kết quả (PDF) + phiếu BTVN (PDF)
     gv_vip_bt_list – danh sách phiếu đã tạo của một bộ
   BẢN 149 (30/11/2026):
     gv_vip_bt_sheet – "📥 TẢI BTVN CẢ LỚP": tạo / cập nhật 1 Google Sheet cho bộ đề (Mã số · Họ tên · Link ĐỀ BÀI BTVN ·
                       Link ĐÁP ÁN BTVN · …), ai có link xem được – trợ giảng dùng trong buổi bổ trợ thứ 7
     gv_vip_bt_moda  – "🔓 MỞ ĐÁP ÁN BTVN": mở (hoặc khoá lại) đáp án phiếu BTVN của bộ cho học sinh, tuỳ chọn gửi Gmail link đáp án
     (bản 186: bấm MỞ thì máy chủ tự bật chia sẻ "ai có link xem được" cho file đáp án từng em; KHOÁ thì trả về riêng tư)
     vip_bt_dacu     – học sinh: đáp án phiếu BTVN tuần trước (chỉ trả link khi thầy / trợ giảng đã mở)
     Tab "VIP – Nguồn BTVN" thêm cột H "Mở đáp án BTVN" và cột I "Sheet BTVN cả lớp" (máy chủ tự ghi).
   BẢN 154 (01/12/2026) – PHIẾU BTVN DUY NHẤT, CỐ ĐỊNH cho mỗi em (thầy chốt 30/11/2026):
     Ngay khi em nộp PHẦN CUỐI (lệnh vip_bt_tt màn hình kết quả gọi ngay sau khi nộp), máy chủ CHỐT bộ câu của em
     (mã nguồn, mã đáp án, ngày, điểm, danh sách câu) vào cột L "Câu chọn (cố định)" tab "VIP – Phiếu BTVN";
     trình duyệt của em ngầm ghép phiếu PDF và lưu Drive (btvn-web.js bản 154). Từ đó em bấm hay thầy / trợ giảng bấm
     đều chỉ GỌI RA đúng phiếu đó: không chọn lại câu, kể cả khi đổi nguồn BTVN, em làm lại 1 phần hay sửa tự đánh giá.
     Đáp án phiếu của thầy cũng ghép từ đúng bộ câu đã chốt. Em chưa nộp đủ mọi phần thì không ai tạo được phiếu.

   CÀI ĐẶT (1 lần, ~3 phút, giữ nguyên link /exec):
   1) Apps Script của dự án chấm bài → tệp DeVIP: xoá hết, dán TOÀN BỘ AppsScript_DeVIP.gs bản 147 → 💾 Lưu.
   2) Có tệp BTVN cũ thì mở tệp đó, xoá hết; chưa có thì bấm + cạnh "Tệp" → Tập lệnh → đặt tên BTVN.
      Dán TOÀN BỘ tệp này → 💾 Lưu.
   3) Chọn hàm  btKiemTra  → ▶ Chạy → cấp quyền (thêm quyền Google Drive để lưu phiếu) → nhật ký hiện
      "BTVN: ĐÃ SẴN SÀNG – … nguồn BTVN đọc được".
   4) Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai.
   ===================================================================== */
var BT_TAB_NGUON = "VIP – Nguồn BTVN";
var BT_TAB_PHIEU = "VIP – Phiếu BTVN";
var BT_TAB_TT = "VIP – Tự đánh giá";
var BT_FOLDER = "1o5qfBc_xE3ZWLC2f9laUBnjMCO6P8ynf";      // thư mục Drive "_Phieu_BTVN_VIP"
var BT_PHIEU_HEAD = ["Thời gian", "Bộ", "Mã số", "Họ và tên", "Link phiếu", "Link đáp án", "ID phiếu", "ID đáp án", "Đã gửi Gmail", "Ghi chú", "Đã gửi đáp án", "Câu chọn (cố định – không sửa)"];
var BT_COT_CHOT = 12;                                     // cột L: bộ câu đã chốt của em (JSON)
var BT_GH = { MOI_PHUT: 300, PDF_MAX: 15e6 };

/* ---------- cổng: DeVIP bản 147 gọi hàm này cho mọi lệnh vip_bt_… / gv_vip_bt_… ---------- */
function btPost_(x) {
  /* BẢN 150 – tương thích dòng cũ trong Code.gs (cài BTVN ngày 28/11):  var _bt = btPost_(e); if (_bt) return _bt;
     Được gọi với sự kiện doPost(e) → chỉ nhận lệnh vip_bt_… / gv_vip_bt_…, lệnh khác trả null để Code.gs xử lý như cũ
     (trước đây trả về đối tượng thường nên MỌI yêu cầu POST bị lỗi "returned value is not a supported return type").
     Được gọi từ DeVIP bản 147 với đối tượng lệnh p → trả kết quả như cũ. */
  if (x && (x.postData || x.parameter) && x.a === undefined) {
    var b = (x.postData && x.postData.contents) || "", q = null;
    if (b.charAt(0) !== "{") return null;
    try { q = JSON.parse(b); } catch (err) { return null; }
    var c = String((q && q.a) || "");
    if (c.indexOf("vip_bt_") !== 0 && c.indexOf("gv_vip_bt_") !== 0) return null;
    return vipOut_(btXuLy_(q));
  }
  return btXuLy_(x || {});
}
/* bản 150: lệnh BTVN của trợ giảng có thể bị trgPost_ (TroGiang.gs) chuyển cho DeVIP bản cũ (chưa biết lệnh vip_bt_…)
   → bọc trgPost_: lệnh vip_bt_ / gv_vip_bt_ xử lý tại đây trước. Không có TroGiang thì bỏ qua. */
(function () {
  try {
    if (typeof trgPost_ === "function" && !trgPost_.__bt) {
      var cu = trgPost_;
      trgPost_ = function (e) { var r = btPost_(e); return r ? r : cu(e); };
      trgPost_.__bt = 1;
    }
  } catch (err) { }
})();
function btXuLy_(p) {
  var a = String(p.a || "");
  if (a.indexOf("vip_bt_kp_") === 0) return kpXuLy_(p);   // bản 199: ĐỀ KHẮC PHỤC LỖI SAI kiểu game (câu nhân bản)
  if (vipCount_("bt_" + vipMin_()) > BT_GH.MOI_PHUT) return { ok: false, busy: true, error: "Đang có nhiều bạn tạo phiếu, em thử lại sau 1 phút nhé." };
  if (a.indexOf("gv_") === 0) {
    // bản 150: trợ giảng (mật khẩu trợ giảng, tệp TroGiang.gs) dùng được mọi nút BTVN mà không cần DeVIP bản 147
    try { if (typeof trgQuyen_ === "function" && typeof trgKhoa_ === "function" && typeof trgMk_ === "function" && !trgKhoa_() && trgQuyen_(p.key) === "tg") { if (typeof trgGhi_ === "function" && a !== "gv_vip_bt_list") trgGhi_(p); p.key = trgMk_(); } } catch (err) { }
    var loi = vipGV_(p.key); if (loi) return { ok: false, error: loi };
  }
  switch (a) {
    case "vip_bt_tt": return btTt_(p);
    case "vip_bt_ds": return btDs_(p, false);
    case "gv_vip_bt_ds": return btDs_(p, true);
    case "vip_bt_luu": return btLuu_(p, false);
    case "gv_vip_bt_luu": return btLuu_(p, true);
    case "vip_bt_cu": return btCu_(p);
    case "gv_vip_bt_mail": return btMail_(p);
    case "gv_vip_bt_list": return btList_(p);
    case "gv_vip_bt_sheet": return btSheet_(p);
    case "gv_vip_bt_moda": return btMoDa_(p);
    case "vip_bt_dacu": return btDaCu_(p);
    case "vip_bt_app": return btHsApp_(p);      // bản 193: APP HỌC SINH VIP – BTVN + đáp án của em theo từng bộ đề
    case "vip_bt_ver": return { ok: true, btvn: 285, daTuMo: true, tuDong: true, kpKhoa: true, kp: true, tdluu: true, tonghop: typeof thSauTaiPhieu_ === "function" };   // kiểm tra máy chủ đã chạy bản 196 chưa
    case "gv_vip_bt_tdluu": return btTdLuu_(p);   // bản 196: lưu file PDF phiếu đánh giá toàn diện của 1 em lên Drive
    case "gv_vip_bt_thnay": return typeof thSauTaiPhieu_ === "function" ? thSauTaiPhieu_(vipMade_(p.made)) : { ok: false, chuaCai: true, error: "Chưa cài tệp TongHopDGTD trong Apps Script." };   // bản 196: cập nhật Sheet tổng hợp + gửi link
  }
  return { ok: false, error: "Yêu cầu BTVN không hợp lệ" };
}

/* ---------- bộ đề, nguồn, phiếu ---------- */
function btBo_(all, made) {
  var bo = (typeof ttBo_ === "function") ? ttBo_(all, made) : null;
  if (bo) return bo;
  return all[made] ? { goc: made, ds: [made] } : null;
}
function btNguonAll_() {
  var sh = vipSS_().getSheetByName(BT_TAB_NGUON); if (!sh) return {};
  var v = sh.getDataRange().getDisplayValues(), out = {}, thuTu = 0;
  for (var i = 1; i < v.length; i++) {
    var bo = vipMade_(v[i][0]); if (!bo || !v[i][1]) continue;
    out[bo] = { bo: bo, token: String(v[i][1]).trim(), ten: v[i][2], ngay: v[i][3], tuan: v[i][4], tokenDa: String(v[i][6] || "").trim(), thu: ++thuTu,
      moDa: String(v[i][7] || "").trim(), sheet: String(v[i][8] || "").trim(), row: i + 1 };
    // bản 358 (12/12/2026 – thầy chốt): cột H ghi "Khoá …" = KHOÁ CỨNG đáp án BTVN của bộ – thắng cả luật tự mở khi nộp bài VIP tuần sau
    if (/^kho[áa]/i.test(out[bo].moDa)) { out[bo].khoa = out[bo].moDa; out[bo].moDa = ""; }
  }
  return out;
}
function btPhieuSheet_() {
  var ss = vipSS_(), sh = ss.getSheetByName(BT_TAB_PHIEU);
  if (!sh) { sh = ss.insertSheet(BT_TAB_PHIEU); sh.getRange(1, 1, 1, BT_PHIEU_HEAD.length).setValues([BT_PHIEU_HEAD]).setFontWeight("bold").setBackground("#fde9b0"); sh.setFrozenRows(1); sh.getRange("C:C").setNumberFormat("@"); }
  else if (!sh.getRange(1, BT_COT_CHOT).getDisplayValue()) sh.getRange(1, BT_COT_CHOT).setValue(BT_PHIEU_HEAD[BT_COT_CHOT - 1]).setFontWeight("bold").setBackground("#fde9b0");
  return sh;
}
function btPhieuAll_() {
  var sh = btPhieuSheet_(), n = sh.getLastRow(); if (n < 2) return [];
  var raw = sh.getRange(2, 3, n - 1, 1).getValues();   // bản 210: mã số bị Sheet đổi thành ngày → đọc lại đúng
  return sh.getRange(2, 1, n - 1, BT_COT_CHOT).getDisplayValues().map(function (r, i) {
    return { row: i + 2, t: r[0], bo: r[1], ma: vipMaO_(raw[i][0], r[2]), ten: r[3], link: r[4], linkDa: r[5], id: r[6], idDa: r[7], mail: r[8], ghi: r[9], daMo: r[10], chot: r[11] };
  });
}
function btPhieu_(bo, ma) { return btPhieuAll_().filter(function (x) { return x.bo === bo && x.ma === ma && x.link; }).pop() || null; }
/* bản 154: dòng của em trong tab Phiếu (có link thì lấy dòng có link, chưa có thì dòng đã chốt câu) */
function btHang_(bo, ma) {
  var ds = btPhieuAll_().filter(function (x) { return x.bo === bo && x.ma === ma; });
  return ds.filter(function (x) { return x.link; }).pop() || ds.filter(function (x) { return x.chot; }).pop() || ds.pop() || null;
}
function btDocChot_(x) {
  if (!x || !x.chot) return null;
  try { var o = JSON.parse(x.chot); return o && o.chon && o.tk ? o : null; } catch (err) { return null; }
}
/* bản 154: CHỐT bộ câu của em – chỉ khi em đã nộp ĐỦ mọi phần; đã chốt thì luôn trả đúng bản đã chốt */
/* bản 261: điểm bài VIP gần nhất TRƯỚC bộ này của em (đọc ô "chốt" các phiếu BTVN đã có) – để chọn phiếu theo trung bình có trọng số */
function btDiemTruoc_(ma, boGoc) {
  try {
    var ds = btPhieuAll_().filter(function (x) { return x.ma === ma && x.bo !== boGoc && x.chot; }), d = null;
    ds.forEach(function (x) { var c = btDocChot_(x); if (c && c.diem != null && c.diem !== "" && !isNaN(+((c.chon && c.chon.diem0 != null) ? c.chon.diem0 : c.diem))) d = +((c.chon && c.chon.diem0 != null) ? c.chon.diem0 : c.diem); });
    return d;
  } catch (err) { return null; }
}
function btChot_(all, bo, ma, n) {
  var x = btHang_(bo.goc, ma), c = btDocChot_(x);
  if (c) return { c: c };
  var k = btKq_(all, bo, ma);
  if (!k.du) return { chua: true, k: k };
  var it = btItems_(n.token), gioi = k.diem >= 10, muc9 = !gioi && k.diem >= 8;   // bản 236: 3 mức Phần 1 (thầy chốt 06/12/2026)
  try {   // bản 312: nguồn có câu "vl2" (câu khó chương trước) → thêm kết quả bài VIP tuần trước của em (vd VIP19:III-6)
    var vt = {}; it.forEach(function (x) { if (x[10] === "vl2" && x[3]) vt[x[3]] = 1; });
    Object.keys(vt).forEach(function (v) { var b2 = btBo_(all, v); if (!b2) return; var k2 = btKq_(all, b2, ma); Object.keys(k2.kq).forEach(function (kk) { if (!(kk in k.kq)) k.kq[kk] = k2.kq[kk]; }); });
  } catch (err) { console.error(err); }
  var o = { tk: n.token, tkDa: n.tokenDa || "", ngay: Utilities.formatDate(new Date(), VIP_TZ, "dd/MM/yyyy"), diem: k.diem, gioi: gioi,
    muc9: muc9, chon: btChon(it, k.kq, ma + "|" + bo.goc, { gioi: gioi, muc9: muc9, diem: k.diem, diemTruoc: btDiemTruoc_(ma, bo.goc) }), t: vipNow_() };   // bản 261: phiếu theo 0,6 × bài này + 0,4 × bài tuần trước   // bản 258: Phần 2 / 3 theo ngưỡng 7 / 8
  var L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { busy: true };
  try {
    x = btHang_(bo.goc, ma); c = btDocChot_(x);
    if (c) return { c: c };                              // máy khác vừa chốt trước → dùng bản đó
    var sh = btPhieuSheet_(), s = JSON.stringify(o);
    if (x) sh.getRange(x.row, BT_COT_CHOT).setValue(s);   // phiếu cũ (trước bản 154) chưa có cột chốt
    else { var hs = vipHs_(ma); sh.appendRow([vipNow_(), bo.goc, vipMaGhi_(ma), vipSafe_(hs ? hs.ten : "", 60), "", "", "", "", "",
      "Điểm " + String(k.diem).replace(".", ",") + (o.chon.diemTruoc != null ? " (tuần trước " + String(o.chon.diemTruoc).replace(".", ",") + " → điểm phiếu " + String(o.chon.diem).replace(".", ",") + ")" : "") + (" · phiếu " + ({ A: "A (0 – 5 điểm, 50 câu)", B: "B (5 – 7 điểm, 55 câu)", C: "C (7 – dưới 8, 55 câu)", D: "D (8 – dưới 10, 65 câu)", E: "E (10 điểm, 70 câu)" }[o.chon.k5] || "cũ")) + " · đã chốt câu, đang lưu file", "", s]); }
    return { c: o, moi: true };
  } finally { L.releaseLock(); }
}

/* ---------- câu nguồn của bộ (it.json trên web, nén gzip trong bộ nhớ đệm) ---------- */
function btItems_(token) {
  var C = vipC_(), k = "bt_it_" + token, c = C.get(k);
  if (c) { try { return JSON.parse(Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(c), "application/x-gzip")).getDataAsString()); } catch (err) { } }
  var r = UrlFetchApp.fetch(VIP_WEB + "/btvn/" + token + "/it.json", { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error("Không đọc được nguồn BTVN " + token + " (HTTP " + r.getResponseCode() + ")");
  var s = r.getContentText(), it = JSON.parse(s);
  try { var z = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(s, "application/json")).getBytes()); if (z.length < 95000) C.put(k, z, 21600); } catch (err) { }
  return it;
}

/* ---------- cờ tự đánh giá của các bài làm ---------- */
function btCo_() {
  var sh = vipSS_().getSheetByName(BT_TAB_TT); if (!sh) return {};
  var n = sh.getLastRow(); if (n < 2) return {};
  var v = sh.getRange(2, 2, n - 1, 18).getDisplayValues(), out = {};
  v.forEach(function (r) { try { out[r[0]] = JSON.parse(r[17] || "{}") || {}; } catch (err) { } });
  return out;
}

/* ---------- chấm lại cả bộ cho một mã số → kết quả từng câu + điểm bộ ---------- */
function btKq_(all, bo, ma) {
  var kq = {}, raw = 0, max = 0, ord = 0, xong = [], thieu = [], ids = [], co = btCo_();
  bo.ds.forEach(function (m) {
    var e = all[m]; if (!e) return;
    max += e.max;
    var lam = vipBaiAll_(m).filter(function (b) { return b.ma === ma; });
    if (!lam.length) { thieu.push(m); e.qs.forEach(function (q) { kq[m + ":" + q.id] = { st: "none", f: "", ord: ++ord }; }); return; }
    var b = lam[lam.length - 1], ans = {}; try { ans = JSON.parse(b.ans || "{}") || {}; } catch (err) { }
    var r = vipCham_(e, ans), f = co[b.id] || {};
    var V = vipVer_(ans) || {};
    e.qs.forEach(function (q) {
      var o = { st: (r.per[q.id] || {}).st || "none", f: f[q.id] || "", ord: ++ord }, lan = +V[q.id] || 0;
      if (lan >= VIP_VA_LOI_LAN) { kq[m + ":" + q.id + "#" + lan] = o; kq[m + ":" + q.id] = { st: "vl", f: "", ord: o.ord }; }   // bản 312: ô vá lỗi riêng → họ "slot#lần" trong nguồn BTVN
      else kq[m + ":" + q.id] = o;
    });
    raw += r.raw; xong.push(m); ids.push(b.id);
  });
  return { kq: kq, xong: xong, thieu: thieu, ids: ids, du: !thieu.length, diem: max ? Math.round(raw / max * 1000) / 100 : 0 };
}


/* ---------- bản 152: điểm từng phần + điểm trung bình các phần (bộ đánh giá toàn diện) ---------- */
function btDiemPhan_(all, bo, ma) {
  var ds = bo.ds.map(function (m) {
    var e = all[m], ten = (e && (e.ten || e.tieu_de)) || m;
    var lam = vipBaiAll_(m).filter(function (b) { return b.ma === ma; });
    if (!e || !lam.length) return { ma: m, ten: ten, xong: false };
    var b = lam[lam.length - 1], ans = {}; try { ans = JSON.parse(b.ans || "{}") || {}; } catch (err) { }
    var r = vipCham_(e, ans);
    return { ma: m, ten: ten, xong: true, diem: e.max ? Math.round(r.raw / e.max * 1000) / 100 : 0 };
  });
  var xs = ds.filter(function (x) { return x.xong; }), tb = xs.length ? Math.round(xs.reduce(function (a, x) { return a + x.diem; }, 0) / xs.length * 100) / 100 : 0;
  return { phan: ds, tb: tb, n: ds.length, xong: xs.length };
}

/* ---------- trạng thái 2 nút của học sinh ---------- */
/* bản 278 (09/12/2026 – sau lỗi VIP21: đề đăng 06/12 nhưng chưa dựng nguồn, học sinh nộp bài không thấy BTVN):
   em nộp đủ các phần mà bộ đề CHƯA có dòng ở tab "VIP – Nguồn BTVN" → gửi ngay thư cảnh báo cho thầy (mỗi bộ tối đa 1 thư / 3 giờ),
   kèm danh sách mã số đã nộp đang chờ phiếu. Dựng nguồn xong (ghi dòng tab Nguồn), các em chỉ cần bấm lại "BTVN TUẦN NÀY". */
var BT_THU_THAY = "nvpmaster0808@gmail.com";
function btBaoThieuNguon_(bo, ma) {
  if ((+String(bo).replace(/\D/g, "") || 0) < 11) return;      // VIP1–VIP10 có từ trước khi có hệ BTVN tự động – không báo
  var C = CacheService.getScriptCache(), kCho = "btcho_" + bo, ds = (C.get(kCho) || "").split(",").filter(String);
  if (ds.indexOf(ma) < 0) ds.push(ma); C.put(kCho, ds.join(","), 21600);
  if (C.get("btthu_" + bo)) return;
  if (MailApp.getRemainingDailyQuota() < 5) return;
  C.put("btthu_" + bo, "1", 10800);
  MailApp.sendEmail(BT_THU_THAY, "⚠ Đề " + bo + " CHƯA có nguồn BTVN – học sinh nộp bài chưa nhận được phiếu",
    "Thầy ơi, đề " + bo + " đang có học sinh nộp bài nhưng tab \"VIP – Nguồn BTVN\" chưa có dòng của bộ này, nên máy chủ chưa tạo được phiếu BTVN.\n\n" +
    "Mã số đã nộp đang chờ phiếu (trong 6 giờ gần nhất): " + ds.join(", ") + "\n\n" +
    "Thầy nhắn Claude: \"Dựng nguồn BTVN cho " + bo + "\". Dựng xong, các em chỉ cần bấm lại nút \"BTVN TUẦN NÀY\" là có phiếu, không phải làm lại bài.\n\n" +
    "(Thư tự động từ máy chủ BTVN toanthayphung.vn – mỗi bộ đề tối đa 1 thư / 3 giờ.)");
}
function btTt_(p) {
  var ma = vipMa_(p.ma), made = vipMade_(p.made);
  if (!ma || !made) return { ok: false, error: "Thiếu mã số hoặc mã đề." };
  var all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var ng = btNguonAll_(), n = ng[bo.goc], daLam = {};
  var gp = [];      // bản 226: số giây em đã dùng ở từng phần (đồng hồ cộng dồn đề VIP nhiều phần)
  bo.ds.forEach(function (m) { var bl = vipBaiAll_(m).filter(function (b) { return b.ma === ma; }); daLam[m] = bl.length > 0; gp.push(bl.length ? (+bl[0].giay || 0) : null); });
  var con = bo.ds.filter(function (m) { return !daLam[m]; }).length, ph = n ? btPhieu_(bo.goc, ma) : null, chot = !!ph;
  // bản 154: em vừa nộp phần cuối → chốt ngay bộ câu cố định (trình duyệt ngầm ghép + lưu file sau đó)
  if (n && !con && !ph) { try { var rc = btChot_(all, bo, ma, n); chot = !!rc.c; } catch (err) { } }
  if (!n && !con) { try { btBaoThieuNguon_(bo.goc, ma); } catch (err) { } }      // bản 278: em nộp xong mà bộ chưa có nguồn BTVN → báo ngay cho thầy
  var dp = bo.ds.length > 1 ? btDiemPhan_(all, bo, ma) : null;      // bản 152: điểm từng phần + điểm trung bình
  return { ok: true, bo: bo.goc, ds: bo.ds, con: con, du: !con, co: !!n, tenBo: n ? n.ten : "", phieu: ph ? { link: ph.link, t: ph.t } : null, chot: chot, daCu: btDaCuOf_(ma, bo.goc, ng, btSoDaNop_(ma, all), all),
    phan: dp ? dp.phan : null, tb: dp ? dp.tb : null, gp: gp,
    td: (function () { try { var x = btTdAll_().filter(function (r) { return r.bo === bo.goc && r.ma === ma; }).pop(); return x ? x.link : ""; } catch (err) { return ""; } })() };      // bản 207: link PDF phiếu đánh giá toàn diện (App HS VIP – Báo cáo toàn diện)
}

/* ---------- chọn câu + dữ liệu để trình duyệt ghép phiếu ---------- */
function btDs_(p, gv) {
  var ma = vipMa_(p.ma), made = vipMade_(p.made);
  if (!ma || !made) return { ok: false, error: "Thiếu mã số hoặc mã đề." };
  var all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var n = btNguonAll_()[bo.goc]; if (!n) return { ok: false, chua: true, error: "Bộ đề " + bo.goc + " chưa có nguồn BTVN." };
  var hs = vipHs_(ma); if (!hs) return { ok: false, error: "Mã số " + ma + " chưa đăng ký." };
  var ph = btPhieu_(bo.goc, ma);
  if (ph && (!gv || ph.linkDa || !n.tokenDa)) return { ok: true, co: true, link: ph.link, linkDa: gv ? ph.linkDa : "", bo: bo.goc };
  // bản 154: KHÔNG chọn lại câu – lấy đúng bộ câu đã chốt lúc em nộp phần cuối (chưa chốt thì chốt ngay bây giờ)
  var r = btChot_(all, bo, ma, n);
  if (r.busy) return { ok: false, busy: true, error: "Máy chủ đang bận, em bấm lại sau vài giây." };
  if (r.chua) {
    if (!r.k.xong.length) return { ok: false, error: "Em chưa nộp phần nào của bộ đề này." };
    return { ok: true, du: false, con: r.k.thieu.length };
  }
  var c = r.c;
  var out = { ok: true, du: true, token: c.tk, chon: c.chon, hs: { ten: hs.ten, ma: ma }, ngay: c.ngay,
    tenBo: n.ten, bo: bo.goc, diem: c.diem, gioi: c.gioi, coPhieu: !!ph, chot: true };
  if (gv) out.tokenDa = c.tkDa || n.tokenDa;
  return out;
}

/* ---------- lưu phiếu (và đáp án nếu là thầy) lên Drive ---------- */
function btBlob_(b64, ten) {
  var bytes = Utilities.base64Decode(String(b64 || ""));
  if (bytes.length < 100 || bytes.length > BT_GH.PDF_MAX || bytes[0] !== 37 || bytes[1] !== 80) return null;
  return Utilities.newBlob(bytes, "application/pdf", ten);
}
function btFile_(blob) {
  var f = DriveApp.getFolderById(BT_FOLDER).createFile(blob);
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return { id: f.getId(), link: "https://drive.google.com/file/d/" + f.getId() + "/view" };
}
function btLuu_(p, gv) {
  var ma = vipMa_(p.ma), made = vipMade_(p.made);
  if (!ma || !made) return { ok: false, error: "Thiếu mã số hoặc mã đề." };
  var all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var hs = vipHs_(ma); if (!hs) return { ok: false, error: "Mã số " + ma + " chưa đăng ký." };
  if (!gv && !btKq_(all, bo, ma).du) return { ok: false, error: "Em nộp đủ các phần của bộ đề thì mới có phiếu BTVN nhé." };
  var L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { ok: false, busy: true, error: "Máy chủ đang bận, em bấm lại sau vài giây." };
  try {
    var sh = btPhieuSheet_(), ph = btHang_(bo.goc, ma), ten = "BTVN-" + bo.goc + "-" + ma + "-" + vipSlug_(hs.ten);   // bản 154: ghi vào dòng đã chốt câu
    var row = ph ? ph.row : 0, link = ph ? ph.link : "", id = ph ? ph.id : "", linkDa = ph ? ph.linkDa : "", idDa = ph ? ph.idDa : "", moi = !link;
    if (!link) { var b = btBlob_(p.pdf, ten + ".pdf"); if (!b) return { ok: false, error: "File phiếu chưa đúng, em bấm lại nhé." }; var f = btFile_(b); link = f.link; id = f.id; }
    if (gv && !linkDa && p.pdfDa) { var bd = btBlob_(p.pdfDa, "DAP-AN-" + ten + ".pdf"); if (bd) { var fd = DriveApp.getFolderById(BT_FOLDER).createFile(bd); idDa = fd.getId(); linkDa = "https://drive.google.com/file/d/" + idDa + "/view"; } }
    var ghi = vipSafe_(String(p.ghi || ""), 120);
    if (!row) { sh.appendRow([vipNow_(), bo.goc, vipMaGhi_(ma), vipSafe_(hs.ten, 60), link, linkDa, id, idDa, "", ghi, ""]); }
    else {
      sh.getRange(row, 5, 1, 4).setValues([[link, linkDa, id, idDa]]);
      if (moi) { sh.getRange(row, 1).setValue(vipNow_()); sh.getRange(row, 10).setValue(ghi || String(ph.ghi || "").replace(" · đã chốt câu, đang lưu file", "")); }
    }
    return { ok: true, link: link, linkDa: gv ? linkDa : "", bo: bo.goc };
  } finally { L.releaseLock(); }
}

/* ---------- BTVN tuần trước: phiếu của bộ VIP gần nhất trước bộ đang mở ---------- */
function btCu_(p) {
  var ma = vipMa_(p.ma), made = vipMade_(p.made);
  if (!ma) return { ok: false, error: "Thiếu mã số." };
  var all = vipAll_(), bo = made ? btBo_(all, made) : null, goc = bo ? bo.goc : "", ng = btNguonAll_();
  var soGoc = goc ? (parseInt(goc.replace(/\D/g, ""), 10) || 1e9) : 1e9;
  var cu = btPhieuAll_().filter(function (x) { return x.ma === ma && x.link && x.bo !== goc; });
  if (cu.length) { var x = cu[cu.length - 1]; return { ok: true, link: x.link, bo: x.bo, ten: (ng[x.bo] || {}).ten || x.bo, t: x.t }; }
  // chưa tạo phiếu tuần trước: tìm bộ có nguồn gần nhất (trước bộ này) mà em đã làm → trình duyệt ghép
  var ds = Object.keys(ng).filter(function (k) { return k !== goc && (parseInt(k.replace(/\D/g, ""), 10) || 0) < soGoc; })
    .sort(function (a, b) { return (parseInt(b.replace(/\D/g, ""), 10) || 0) - (parseInt(a.replace(/\D/g, ""), 10) || 0); });
  for (var i = 0; i < ds.length; i++) {
    var b2 = btBo_(all, ds[i]); if (!b2) continue;
    if (b2.ds.some(function (m) { return vipBaiAll_(m).some(function (b) { return b.ma === ma; }); })) return { ok: true, build: true, made: ds[i], ten: ng[ds[i]].ten };
  }
  return { ok: true, none: true };
}

/* ---------- thầy gửi 1 thư: báo cáo + phiếu BTVN ---------- */
function btMail_(p) {
  var ma = vipMa_(p.ma), made = vipMade_(p.made);
  if (!ma || !made) return { ok: false, error: "Thiếu mã số hoặc mã đề." };
  var all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var hs = vipHs_(ma); if (!hs || !hs.gmail) return { ok: false, error: "Không có Gmail của mã " + ma };
  if (MailApp.getRemainingDailyQuota() <= VIP_GH.CHUA_LAI_QUOTA) return { ok: false, het: true, error: "Hôm nay Gmail đã gửi gần hết số thư cho phép, mai thầy bấm gửi tiếp." };
  var gp = hs.gp || "";      // bản 191: Gmail phụ huynh lấy sẵn trong vipHs_ (cả em chưa có dòng ở tab Học sinh)
  var ph = btPhieu_(bo.goc, ma), ng = btNguonAll_()[bo.goc] || {}, k = btKq_(all, bo, ma);
  // bản 152: bộ nhiều phần – chỉ gửi báo cáo TỔNG HỢP khi em đã nộp đủ mọi phần (không gửi báo cáo từng phần riêng lẻ)
  if (bo.ds.length > 1 && k.thieu.length && !p.ep) return { ok: false, chuaDu: true, error: "Mã " + ma + " chưa nộp đủ các phần (còn " + k.thieu.join(", ") + ")." };
  var dp = bo.ds.length > 1 ? btDiemPhan_(all, bo, ma) : null;
  var att = [], rp = btBlob_(p.pdf, "Bao-cao-" + bo.goc + "-" + ma + ".pdf"); if (rp) att.push(rp);
  if (rp && bo.ds.length > 1 && !k.thieu.length) { try { btTdGhi_(bo.goc, ma, hs.ten, rp.copyBlob()); } catch (err) { console.error(err); } }   // bản 196: giữ file phiếu ĐGTD
  if (ph && ph.id) { try { att.push(DriveApp.getFileById(ph.id).getBlob().setName("BTVN-" + bo.goc + "-" + ma + ".pdf")); } catch (err) { } }
  var tenBo = ng.ten || (all[bo.goc] || {}).ten || bo.goc, xem = VIP_WEB + "/luyen-de/" + vipSlug_((all[bo.ds[0]] || {}).ten || "");
  var html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1b2333;line-height:1.6">' +
    '<p>Chào <b>' + vipEsc_(hs.ten) + '</b> (mã số <b>' + vipEsc_(ma) + '</b>),</p>' +
    '<p>Thầy đã <b>mở đáp án</b> bài <b>' + vipEsc_(tenBo) + '</b>' + (bo.ds.length > 1 ? ' (' + bo.ds.length + ' phần: ' + vipEsc_(bo.ds.join(", ")) + ')' : '') + '.</p>' +
    (dp ? '<table style="border-collapse:collapse;margin:6px 0 10px;font-size:14px"><tr><th style="background:#0E2452;color:#F1D27A;padding:6px 10px;text-align:left">Phần</th><th style="background:#0E2452;color:#F1D27A;padding:6px 10px">Điểm</th></tr>' +
      dp.phan.map(function (x, i) { return '<tr><td style="border:1px solid #e6dcc2;padding:5px 10px">Phần ' + (i + 1) + ' – ' + vipEsc_(x.ten) + '</td><td style="border:1px solid #e6dcc2;padding:5px 10px;text-align:center"><b>' + (x.xong ? vipVn_(x.diem) : 'chưa làm') + '</b></td></tr>'; }).join('') +
      '</table><p style="font-size:18px">Điểm trung bình qua ' + dp.n + ' phần: <b style="color:#c00000">' + vipVn_(dp.tb) + '/10</b></p>'
    : '<p style="font-size:18px">Điểm: <b style="color:#c00000">' + vipVn_(k.diem) + '/10</b>' + (k.thieu.length ? ' <small>(em chưa nộp: ' + vipEsc_(k.thieu.join(", ")) + ')</small>' : '') + '</p>') +
    (rp ? '<p>📊 File PDF <b>báo cáo kết quả ' + (dp ? 'TỔNG HỢP ' + dp.n + ' phần' : 'chi tiết') + '</b> (có link + mã QR phiếu BTVN và link xem lại bài) gửi kèm thư này.</p>' : '') +
    (ph ? '<p>📗 <b>Phiếu BTVN cá nhân hoá</b> của em: <a href="' + ph.link + '">' + vipEsc_(ph.link) + '</a> (file PDF cũng gửi kèm). Em làm hết <b>PHẦN 1</b> là hoàn thành BTVN; đáp án phiếu tự mở trên App Học sinh VIP ngay khi em nộp xong bài VIP tuần sau.</p>' : '') +
    '<p>Xem lại bài làm, đáp án và lời giải từng câu: <a href="' + xem + '">' + vipEsc_(xem) + '</a> → nhập mã <b>' + vipEsc_(ma) + '</b> → “Bài đã làm” → “Xem lại”.</p>' +
    '<p>Chúc em học tốt!<br><b>Th.S Nguyễn Văn Phùng</b> – Zalo 0365.201.693<br><a href="' + VIP_WEB + '">toanthayphung.vn</a></p></div>';
  var o = { to: hs.gmail, subject: (dp ? "Báo cáo tổng hợp + BTVN: " : "Báo cáo kết quả + BTVN: ") + tenBo + " – " + vipVn_(dp ? dp.tb : k.diem) + "/10", htmlBody: html, name: "Toán Thầy Phùng", attachments: att };
  if (gp && /@/.test(gp) && gp.toLowerCase() !== hs.gmail.toLowerCase()) o.cc = gp;
  MailApp.sendEmail(o);
  var t = "Đã gửi " + vipNow_().slice(0, 16) + (rp ? "" : " (không kèm báo cáo)") + (ph ? " + BTVN" : "");
  var sh = vipBaiSheet_(), ids = (p.ids && p.ids.length ? p.ids : k.ids);
  vipBaiAll_("").forEach(function (b) { if (ids.indexOf(b.id) >= 0) sh.getRange(b.row, 10).setValue(t); });
  if (ph) btPhieuSheet_().getRange(ph.row, 9).setValue("Đã gửi " + vipNow_().slice(0, 16));
  return { ok: true, mail: true, gm: vipMask_(hs.gmail), cc: !!o.cc, btvn: !!ph, quota: MailApp.getRemainingDailyQuota() };
}
function btList_(p) {
  var made = vipMade_(p.made), all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var n = btNguonAll_()[bo.goc];
  return { ok: true, bo: bo.goc, ds: bo.ds, co: !!n, ten: n ? n.ten : "", moDa: n ? n.moDa : "", sheet: n ? n.sheet : "", phieu: btPhieuAll_().filter(function (x) { return x.bo === bo.goc && x.link; }).map(function (x) { return { ma: x.ma, ten: x.ten, link: x.link, linkDa: x.linkDa, mail: x.mail, t: x.t }; }) };
}

/* ---------- chạy tay 1 lần để cấp quyền và kiểm tra ---------- */
function btKiemTra() {
  var can = ["vipAll_", "vipBaiAll_", "vipCham_", "vipHs_", "vipGV_", "ttBo_"];
  var thieu = can.filter(function (f) { return typeof this[f] !== "function"; }, this);
  if (thieu.length) { console.log("THIẾU HÀM (chưa có DeVIP / TuDanhGia?): " + thieu.join(", ")); return; }
  btPhieuSheet_(); DriveApp.getFolderById(BT_FOLDER).getName();
  var ng = btNguonAll_(), ok = 0, loi = [];
  Object.keys(ng).forEach(function (k) { try { var it = btItems_(ng[k].token); if (it.length) ok++; } catch (err) { loi.push(k + ": " + err.message); } });
  console.log("BTVN: ĐÃ SẴN SÀNG – " + ok + "/" + Object.keys(ng).length + " nguồn BTVN đọc được" + (loi.length ? " · LỖI: " + loi.join(" | ") : "") + " · Gmail còn gửi: " + MailApp.getRemainingDailyQuota());
}

/* =====================================================================
   btChon – CHÉP NGUYÊN từ assets/btvn/btvn-chon.js (giữ hai bản giống hệt)
   ===================================================================== */
/* =====================================================================
   CHỌN CÂU CHO PHIẾU BTVN CÁ NHÂN HOÁ – toanthayphung.vn (bản 147, 30/11/2026)
   Dùng chung cho máy chủ (Apps Script, tệp BTVN.gs chép nguyên hàm này) và thử nghiệm trên máy.
   items: [id, goc, ban, vip, cau, code, lv, loai, chuong(số), bai(số), src]
   kq:    { "VIP11:I-1": { st: "ok|part|bad|none", f: "kc|cb|" , ord: số thứ tự } }
   opt.gioi = true (điểm bài ≥ 9): PHẦN 1 chỉ gồm 20 bài VẬN DỤNG – bản nhân các câu VD em làm sai
     + 10 câu dự trữ (src "p1x": cùng mức VD, cùng mảng, KHÁC dạng các câu đã kiểm tra, trích đề mới nhất toanmath)
     + câu VD kho chung thuộc các mảng được kiểm tra (ưu tiên dạng chưa có trong phiếu). Phần 2, 3 giữ nguyên.
   ===================================================================== */
/* =====================================================================
   BẢN 261 (09/12/2026) – MA TRẬN BTVN 5 PHIẾU THEO THANG NĂNG LỰC "VỪA SỨC + 1" (thầy duyệt 09/12/2026)
   Điểm chọn phiếu x = 0,6 × bài tuần này + 0,4 × bài tuần trước (chưa có bài trước thì x = bài tuần này) → không nhảy phiếu vì 1 bài làm ẩu.
   ⭐ = câu thử thách vượt cấp (+2 nấc). Mọi phần xếp dễ → khó. Mỗi mẫu tối đa 1 câu (không 2 câu chỉ khác số).
   Phiếu  Điểm x        Mục tiêu      Phần 1 – bắt buộc (20)                          Phần 2 – cả chương đang học             Phần 3                                                     Tổng
   A      0 – 5         lên 6–7       vá lỗi + NB, TH đủ dạng + 3 câu M7               M6: 8 · M7: 10 · ⭐M8: 2               ôn chương trước M6: 5 · M7: 5                               50
   B      5 < x ≤ 7     lên 8         vá lỗi + TH + 5 câu M8                           M7: 6 · M8: 10 · ⭐M8,5: 4             ôn chương trước M7: 5 · M8: 7 · ⭐M9: 3                     55
   C      7 < x < 8     lên 8,5       vá lỗi + VD M8 + 3 câu M8,5 + 2 câu M9           M8: 6 · M8,5: 10 · ⭐M9: 4             chương trước M8: 5 · M9: 7 · ⭐M9,5: 3                      55
   D      8 ≤ x < 10    lên 9,5       vá lỗi + VD M8,5–9 + 3 câu VDC M9,5              M8,5: 6 · M9: 8 · M9,5: 4 · ⭐M10: 2   3A M9: 5 · M9,5: 5 · M10: 3 · 3B HSG8: 5 · HSG9: 5 · ⭐HSG10: 2   65
   E      10            giữ 10, HSG   VD–VDC M9–10 bài đang học                        M9,5: 8 · M10: 12                      3A M10: 10 · 3B HSG8: 4 · HSG9: 10 · ⭐HSG10: 6               70
   Nguồn: p1d (bài vừa học) · pool (cả chương đang học) · p3r (ôn xoắn ốc chương trước, mức 6–9) · p3a (câu điểm cao các chương, "hk") · p3b (HSG).
   Mức câu = cột 13 của it.json (6…10); thiếu thì suy NB 6 · TH 7 · VD 8,5 (VD "hk" 8) · VDC 9,5 (VDC HSG 10). Thiếu đúng mức thì lấy mức gần nhất.
   ===================================================================== */
function btChon5(items, kq, seedStr, opt) {
  opt = opt || {};
  var h = 2166136261; for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  var s = h || 1;
  function rnd() { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function tron(a) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  var LVn = { NB: 0, TH: 1, VD: 2, VDC: 3 };
  var D0 = (opt.diem == null || opt.diem === "" || isNaN(+opt.diem)) ? 0 : +opt.diem;
  var DT = (opt.diemTruoc == null || opt.diemTruoc === "" || isNaN(+opt.diemTruoc)) ? null : +opt.diemTruoc;
  var D = DT === null ? D0 : Math.round((0.6 * D0 + 0.4 * DT) * 100) / 100;   // điểm chọn phiếu (trung bình có trọng số)
  var band = D >= 10 ? "E" : D >= 8 ? "D" : D > 7 ? "C" : D > 5 ? "B" : "A";
  var KH = {   // [mức, số câu, ⭐]
    A: { n1: 20, them: [[7, 3]], p2: [[6, 8], [7, 10], [8, 2, 1]], on: [[6, 5], [7, 5]], p3: [], h3: [] },
    B: { n1: 20, them: [[8, 5]], p2: [[7, 6], [8, 10], [8.5, 4, 1]], on: [[7, 5], [8, 7], [9, 3, 1]], p3: [], h3: [] },
    C: { n1: 20, them: [[8.5, 3], [9, 2]], p2: [[8, 6], [8.5, 10], [9, 4, 1]], on: [[8, 5], [9, 7], [9.5, 3, 1]], p3: [], h3: [] },
    D: { n1: 20, them: [[9.5, 3]], p2: [[8.5, 6], [9, 8], [9.5, 4], [10, 2, 1]], on: [], p3: [[9, 5], [9.5, 5], [10, 3]], h3: [[8, 5], [9, 5], [10, 2, 1]] },
    E: { n1: 20, them: [], p2: [[9.5, 8], [10, 12]], on: [], p3: [[10, 10]], h3: [[8, 4], [9, 10], [10, 6, 1]] }
  }[band];
  // nguồn đời cũ (bản 147–152: kho · p1x · p3 · p3t) → quy về cùng khung: bài vừa học = p1d, cùng chương = pool, chương khác = p3r (ôn xoắn ốc)
  var ch0 = {}, bai0 = {}; items.forEach(function (x) { if (x[10] === "vip" && String(x[4]).indexOf("#") < 0) { ch0[x[8]] = 1; bai0[x[8] + "|" + x[9]] = 1; } });   // bản 312: họ "slot#lần" (vá lỗi chương trước) không tính là chương đang học
  var all = items.map(function (x) {
    var lv = x[6], nh = x[11] || "", src = x[10], m = +x[12];
    if (src === "p1x") src = "p1d"; else if (src === "p3t") { src = "p3a"; nh = nh || "hk"; } else if (src === "kho") src = bai0[x[8] + "|" + x[9]] ? "p1d" : ch0[x[8]] ? "pool" : "p3r";
    if (!(m >= 1)) m = lv === "NB" ? 6 : lv === "TH" ? 7 : lv === "VD" ? (nh === "hk" ? 8 : 8.5) : lv === "VDC" ? ((nh === "hsg" || src === "p3b") ? 10 : 9.5) : 7;
    return { id: x[0], goc: x[1] || x[0], ban: x[2], vip: x[3], cau: x[4], code: x[5], lv: lv, ch: x[8], bai: x[9], src: src, nh: nh, m: m,
      hsg: nh === "hsg" || src === "p3b" || src === "p3" };
  });
  var dung = {}, mau = {};
  function lay(ds, ok) { for (var j = 0; j < ds.length; j++) { var it = ds[j]; if (!dung[it.id] && !mau[it.goc] && (!ok || ok(it))) { dung[it.id] = 1; mau[it.goc] = 1; return it; } } return null; }
  function layMuc(ds, m, ok) {   // đúng mức trước, rồi mức gần nhất (lệch ≤ 0,5 → ≤ 1 → bất kì)
    var r = lay(ds, function (x) { return x.m === m && (!ok || ok(x)); }); if (r) return r;
    var c = ds.filter(function (x) { return !dung[x.id] && !mau[x.goc] && (!ok || ok(x)); }).sort(function (a, b) { return Math.abs(a.m - m) - Math.abs(b.m - m); });
    return c.length ? lay([c[0]]) : null;
  }
  var chHoc = {}; all.forEach(function (x) { if (x.src === "vip" && String(x.cau).indexOf("#") < 0) chHoc[x.ch] = 1; });
  var nhan = {}; all.forEach(function (it) { if (it.src === "vip" && it.ban > 0) { var k = it.vip + ":" + it.cau; (nhan[k] = nhan[k] || []).push(it); } });
  Object.keys(nhan).forEach(function (k) { nhan[k] = tron(nhan[k]); });
  var RK = function (r) { if (!r) return 9; var bad = r.st === "bad" || r.st === "part"; if (bad && r.f !== "kc") return 0; if (r.f === "cb") return 1; if (bad) return 2; if (r.st === "none") return 3; return 9; };
  var sai = Object.keys(nhan).map(function (k) { return { k: k, r: RK(kq[k]), o: (kq[k] && kq[k].ord) || 0, it0: nhan[k][0] }; })
    .filter(function (e) { return e.r < 9; }).sort(function (a, b) { return a.r - b.r || a.o - b.o; });
  var p1d = tron(all.filter(function (x) { return x.src === "p1d"; })), pool = tron(all.filter(function (x) { return x.src === "pool"; }));
  var p3s = tron(all.filter(function (x) { return /^p3/.test(x.src); }));
  var bai = p1d.concat(pool);                 // bài đang học (phiếu lý thuyết cơ bản + mở rộng)
  /* ---------- PHẦN 1 ---------- */
  var P1 = [], dangSai = {}, N1 = KH.n1;
  var them = KH.them;
  var giu = them.reduce(function (a, t) { return a + t[1]; }, 0);
  if (band !== "E") sai.forEach(function (e) {
    if (P1.length >= N1 - giu) return; dangSai[e.it0.code] = 1;
    var c = (band !== "D" && LVn[e.it0.lv] >= 3)   // câu VDC sai ở phiếu A, B, C → câu bổ sung cùng dạng mức ≤ VD
      ? (lay(p1d, function (x) { return x.code === e.it0.code && LVn[x.lv] <= 2; }) || lay(nhan[e.k]))
      : lay(nhan[e.k]);
    if (c) P1.push(c);
  });
  them.forEach(function (t) { for (var q = 0; q < t[1]; q++) { var c = layMuc(bai, t[0], function (x) { return t[0] >= 9.5 ? LVn[x.lv] >= 3 : true; }); if (c) P1.push(c); } });
  var codes = []; p1d.forEach(function (x) { if (codes.indexOf(x.code) < 0) codes.push(x.code); });
  var hop = band === "A" ? function (x) { return LVn[x.lv] <= 1; } : band === "B" ? function (x) { return x.lv === "TH"; }
    : band === "C" ? function (x) { return x.lv === "VD" && x.m <= 8.5; } : band === "D" ? function (x) { return x.lv === "VD"; } : function (x) { return x.m >= 9; };
  var nguon1 = band === "C" || band === "D" || band === "E" ? bai : p1d;
  for (var v = 0; v < 80 && P1.length < N1; v++) {   // trải đều các dạng của ca lý thuyết, dạng em sai trước
    var dem = function (c) { return P1.filter(function (x) { return x.code === c; }).length; };
    var cand = codes.filter(function (c) { return nguon1.some(function (x) { return x.code === c && hop(x) && !dung[x.id] && !mau[x.goc]; }); })
      .sort(function (a, b) { return dem(a) - dem(b) || (dangSai[b] ? 1 : 0) - (dangSai[a] ? 1 : 0); });
    var it = cand.length ? lay(nguon1, function (x) { return x.code === cand[0] && hop(x); }) : (lay(nguon1, hop) || lay(Object.keys(nhan).reduce(function (a, k) { return a.concat(nhan[k]); }, []), hop));
    if (!it) break; P1.push(it);
  }
  var hop2 = band === "D" || band === "E" ? function (x) { return LVn[x.lv] >= 2; } : band === "C" ? function (x) { return LVn[x.lv] >= 1; } : function (x) { return LVn[x.lv] <= 2; };
  while (P1.length < N1) { var it9 = lay(bai, hop2); if (!it9) break; P1.push(it9); }   // nguồn thiếu câu đúng mức → bù câu gần mức nhất của bài đang học
  /* ---------- PHẦN 2: cả chương đang học (không lấy câu Phần 3, không lấy câu chương khác) ---------- */
  var nguon2 = pool.concat(p1d).filter(function (x) { return !Object.keys(chHoc).length || chHoc[x.ch]; });
  var P2 = [];
  /* bản 312: câu KHÓ của chương trước em làm sai (src "vl2", cột vip:cau = câu đề VIP tuần trước) → 1 câu cùng dạng vào Phần 2, thế chỗ câu cùng mức */
  var vl2 = {}; all.forEach(function (x) { if (x.src === "vl2") { var k = x.vip + ":" + x.cau; (vl2[k] = vl2[k] || []).push(x); } });
  var q2 = KH.p2.map(function (t) { return t[1]; }), vlG = KH.p2.map(function () { return []; });
  if (band !== "E") tron(Object.keys(vl2).filter(function (k) { return RK(kq[k]) <= 2; })).slice(0, { A: 2, B: 3, C: 3, D: 4 }[band]).forEach(function (k) {
    var c = lay(tron(vl2[k]), band === "A" ? function (x) { return x.m <= 9; } : null); if (!c) return;
    var bi = -1; KH.p2.forEach(function (t, i) { if (!t[2] && q2[i] > 0 && (bi < 0 || Math.abs(t[0] - c.m) < Math.abs(KH.p2[bi][0] - c.m))) bi = i; });
    if (bi < 0) return; q2[bi]--; vlG[bi].push(c);
  });
  KH.p2.forEach(function (t, i0) { var g = { m: t[0], sao: !!t[2], ds: vlG[i0].slice() }; for (var q = 0; q < q2[i0]; q++) { var c = layMuc(nguon2, t[0], function (x) { return !x.hsg; }) || layMuc(nguon2, t[0]); if (c) g.ds.push(c); } if (g.ds.length) P2.push(g); });
  /* ---------- PHẦN 3: A, B, C = ôn xoắn ốc chương trước (vừa sức + thử thách) · D, E = 3A câu điểm cao các chương + 3B HSG ---------- */
  var p3o = [], p3a = [], p3b = [], khac = function (x) { return !chHoc[x.ch]; };
  var nguon3 = tron(p3s.concat(pool, p1d).filter(function (x) { return !dung[x.id]; }));   // thiếu câu chương khác thì bù bằng câu cùng chương còn lại
  var onTap = nguon3.filter(function (x) { return !x.hsg && khac(x); }).sort(function (a, b) { return (b.src === "p3r" ? 1 : 0) - (a.src === "p3r" ? 1 : 0); });
  KH.on.forEach(function (t) { var g = { m: t[0], sao: !!t[2], ds: [] }; for (var q = 0; q < t[1]; q++) { var c = layMuc(onTap, t[0]) || layMuc(nguon3, t[0], function (x) { return !x.hsg; }); if (c) g.ds.push(c); } if (g.ds.length) p3o.push(g); });
  var thuong = nguon3.filter(function (x) { return !x.hsg && x.src !== "p3r"; });
  var hsg = nguon3.filter(function (x) { return x.hsg; }).sort(function (x, y) { return (chHoc[y.ch] ? 1 : 0) - (chHoc[x.ch] ? 1 : 0) || (+y.ch || 0) - (+x.ch || 0); });
  KH.p3.forEach(function (t) { var g = { m: t[0], sao: !!t[2], ds: [] }; for (var q = 0; q < t[1]; q++) { var c = layMuc(thuong, t[0]) || layMuc(nguon3, t[0], function (x) { return !x.hsg; }); if (c) g.ds.push(c); } if (g.ds.length) p3a.push(g); });
  KH.h3.forEach(function (t) { var g = { m: t[0], sao: !!t[2], ds: [] }; for (var q = 0; q < t[1]; q++) { var c = layMuc(hsg, t[0]); if (c) g.ds.push(c); } if (g.ds.length) p3b.push(g); });
  /* ---------- xếp: Phần 1 theo dạng (dễ → khó), Phần 2 / 3 theo mức tăng dần ---------- */
  var gp = {}; P1.forEach(function (x) { (gp[x.code] = gp[x.code] || []).push(x); });
  var cmp = function (a, b) { var A = a.split("."), B = b.split("."); for (var i = 0; i < 4; i++) { var d = (+A[i] || 0) - (+B[i] || 0); if (d) return d; } return 0; };
  var ids = function (a) { return a.slice().sort(function (x, y) { return x.m - y.m || LVn[x.lv] - LVn[y.lv]; }).map(function (x) { return x.id; }); };
  var mucG = function (gs) { return gs.map(function (g) { return { m: g.m, sao: g.sao ? 1 : 0, ids: ids(g.ds) }; }); };
  var tm = function (a) { return a.map(function (t) { return String(t[0]).replace(".", ","); }).join(", "); };
  var MT = { A: "LÊN MỨC 6 – 7", B: "LÊN MỨC 8", C: "LÊN MỨC 8,5", D: "LÊN MỨC 9,5", E: "GIỮ 10 – VƯƠN TỚI HSG" }[band];
  var TEN = {
    p1: "PHẦN 1. " + N1 + " BÀI BẮT BUỘC – " + (band === "E" ? "VẬN DỤNG, VẬN DỤNG CAO BÀI ĐANG HỌC" : "VÁ LỖI SAI VÀ CỦNG CỐ BÀI VỪA HỌC"),
    p2: "PHẦN 2. MỞ RỘNG CẢ CHƯƠNG ĐANG HỌC – MỨC " + tm(KH.p2),
    p3: KH.on.length ? "PHẦN 3. ÔN XOẮN ỐC CÁC CHƯƠNG ĐÃ HỌC – MỨC " + tm(KH.on) : "PHẦN 3. CHINH PHỤC ĐIỂM CAO VÀ HỌC SINH GIỎI – CÁC CHƯƠNG TỪ ĐẦU NĂM",
    p3a: "3A. Câu điểm cao các chương đã học – mức " + tm(KH.p3),
    p3b: "3B. Câu học sinh giỏi – mức " + tm(KH.h3),
    mt: "Mục tiêu tuần này: " + MT
  };
  return {
    k5: band, ten5: TEN, diem: D, loi: sai.length, gioi: band === "E", muc9: band === "D",
    p1: Object.keys(gp).sort(cmp).map(function (c) { return { code: c, ids: ids(gp[c]) }; }),
    p2: [], p2m: mucG(P2), p3o: mucG(p3o), p3a: mucG(p3a), p3b: mucG(p3b), diem0: D0, diemTruoc: DT,
    p3: [].concat.apply([], mucG(p3o).concat(mucG(p3a), mucG(p3b)).map(function (g) { return g.ids; })),
    tong: P1.length + P2.reduce(function (a, g) { return a + g.ds.length; }, 0) + p3o.concat(p3a, p3b).reduce(function (a, g) { return a + g.ds.length; }, 0)
  };
}

function btChon(items, kq, seedStr, opt) {
  opt = opt || {};
  if (!opt.cu && opt.diem != null && opt.diem !== "" && !isNaN(+opt.diem)) return btChon5(items, kq, seedStr, opt);   // bản 260: 5 phiếu theo điểm (opt.cu = cách chọn cũ)
  var N1 = opt.n1 || 20, NG = opt.nhomP2 || 3, N2 = opt.n2 || 10, N3 = opt.n3 || 30, N3VDC = opt.n3vdc || 0;   // bản 152: Phần 3 = 30 câu trích đề thi thử TN THPT + đề HSG (không lấy bản nhân đề)
  var h = 2166136261; for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul ? Math.imul(h, 16777619) >>> 0 : (h * 16777619) >>> 0; }
  var s = h || 1;
  function rnd() { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function tron(a) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  var LV = { NB: 0, TH: 1, VD: 2, VDC: 3 };
  /* bản 212 (04/12/2026): CẤU TRÚC BTVN LỚP 10 (skill bgo-tao-btvn-lop-10) – tự bật khi nguồn có câu src "pool"/"p3a"
     PHẦN 1 (20 bài, ≤ mức 8): mỗi câu sai của đề VIP → ĐÚNG 1 bản nhân (câu VDC sai → câu bổ sung cùng dạng mức ≤ VD) + bổ sung đủ mọi dạng
       của phiếu lý thuyết cơ bản (src "p1d"), rồi thêm câu "p1d" ưu tiên dạng em sai; xếp theo dạng, dễ → khó.
     Em đạt 9 – 10 điểm (opt.gioi): KHÔNG vá lỗi – PHẦN 1 = 20 câu VẬN DỤNG (src "pool", mức VD), mỗi MẪU (cột goc) tối đa 1 câu.
     PHẦN 2: 20 câu VD – VDC (src "pool", nhóm dạng ở cột cau = g1…g4), khác mẫu với Phần 1, mỗi nhóm ~5 câu, VD trước VDC.
     PHẦN 3: 3A = toàn bộ câu src "p3a", 3B = toàn bộ câu src "p3b" (giữ thứ tự nguồn), nhóm theo dạng (cột code). */
  if (items.some(function (x) { return x[10] === "pool" || x[10] === "p3a"; })) {
    var LVa = { NB: 0, TH: 1, VD: 2, VDC: 3 }, dung = {}, dungMau = {}, T = {};
    items.forEach(function (x) { T[x[0]] = { id: x[0], goc: x[1], ban: x[2], vip: x[3], cau: x[4], code: x[5], lv: x[6], src: x[10], nh: x[11] || "", ch: x[8] }; });   // bản 258: cột 12 = nhãn nguồn ("hk": trích đề GHK/HK/KSCL/thi thử · "hsg": trích đề HSG)
    var all = items.map(function (x) { return T[x[0]]; });
    var nhan = {}; all.forEach(function (it) { if (it.src === "vip" && it.ban > 0) { var k = it.vip + ":" + it.cau; (nhan[k] = nhan[k] || []).push(it); } });
    Object.keys(nhan).forEach(function (k) { nhan[k] = tron(nhan[k]); });
    var RK = function (r) { if (!r) return 9; var bad = r.st === "bad" || r.st === "part"; if (bad && r.f !== "kc") return 0; if (r.f === "cb") return 1; if (bad) return 2; if (r.st === "none") return 3; return 9; };
    var sai = Object.keys(nhan).map(function (k) { return { k: k, r: RK(kq[k]), o: (kq[k] && kq[k].ord) || 0, it0: nhan[k][0] }; })
      .filter(function (e) { return e.r < 9; }).sort(function (a, b) { return a.r - b.r || a.o - b.o; });
    var p1d = tron(all.filter(function (it) { return it.src === "p1d"; })), pool = tron(all.filter(function (it) { return it.src === "pool"; }));
    var lay1 = function (ds, ok) { for (var j = 0; j < ds.length; j++) { var it = ds[j]; if (!dung[it.id] && !dungMau[it.goc] && (!ok || ok(it))) { dung[it.id] = 1; dungMau[it.goc] = 1; return it; } } return null; };
    var P1 = [], GIOI1 = !!opt.gioi, MUC9 = !GIOI1 && !!opt.muc9, dangSai = {};   // bản 236: 3 mức Phần 1 (< 8 · 8 – dưới 10 · 10 điểm)
    if (GIOI1) {
      var nh = ["g1", "g2", "g3", "g4"], z = 0;
      while (P1.length < N1 && z < 400) { var it = lay1(pool, (function (g) { return function (x) { return x.lv === "VD" && x.cau === g; }; })(nh[z % 4])); if (it) P1.push(it); z++; }
      while (P1.length < N1) { var it2 = lay1(pool, function (x) { return x.lv === "VD"; }) || lay1(pool); if (!it2) break; P1.push(it2); }
    } else {
      sai.forEach(function (e) {
        if (P1.length >= N1) return; dangSai[e.it0.code] = 1;
        var c = (MUC9 && e.it0.lv === "NB") ? (lay1(p1d.concat(pool), function (x) { return x.code === e.it0.code && LVa[x.lv] >= 2; }) || lay1(p1d, function (x) { return x.code === e.it0.code && x.lv === "TH"; }) || lay1(p1d.concat(pool), function (x) { return x.code.split(".").slice(0, 2).join(".") === e.it0.code.split(".").slice(0, 2).join(".") && LVa[x.lv] >= 2; }) || lay1(nhan[e.k])) :   // mức 9: câu NB sai → nâng lên câu VD cùng dạng
          (MUC9 || LVa[e.it0.lv] <= 2) ? lay1(nhan[e.k]) : (lay1(p1d, function (x) { return x.code === e.it0.code; }) || lay1(p1d, function (x) { return x.code.split(".").slice(0, 2).join(".") === e.it0.code.split(".").slice(0, 2).join("."); }));
        if (c) P1.push(c);
      });
      if (MUC9) {   // bản 236 – mức 9: sau bản nhân câu sai (giữ mức gốc) chỉ lấy câu VẬN DỤNG: dạng em sai trước, rồi trải đều các dạng; không có câu nhận biết
        var vd = function (x) { return LVa[x.lv] >= 2; }, ds9 = p1d.concat(pool);
        ds9.filter(function (x) { return vd(x) && dangSai[x.code]; }).forEach(function () { if (P1.length < N1) { var t = lay1(ds9, function (x) { return vd(x) && dangSai[x.code]; }); if (t) P1.push(t); } });
        for (var v9 = 0; v9 < 80 && P1.length < N1; v9++) { var t2 = lay1(p1d, function (x) { return vd(x) && !P1.some(function (y) { return y.code === x.code; }); }) || lay1(p1d, vd) || lay1(pool, function (x) { return x.lv === "VD"; }) || lay1(pool, vd); if (!t2) break; P1.push(t2); }
      } else {
      var codes1 = []; p1d.forEach(function (x) { if (codes1.indexOf(x.code) < 0) codes1.push(x.code); });
      codes1.sort(function (a, b) { var A = a.split("."), B2 = b.split("."); for (var i = 1; i < 4; i++) { var d = (+A[i] || 0) - (+B2[i] || 0); if (d) return d; } return 0; });
      codes1.forEach(function (c) { if (P1.length < N1 && !P1.some(function (x) { return x.code === c; })) { var it = lay1(p1d, function (x) { return x.code === c && x.lv === "TH"; }) || lay1(p1d, function (x) { return x.code === c; }); if (it) P1.push(it); } });
      // thêm câu bổ sung: mỗi lần chọn dạng đang ít bài nhất (ưu tiên dạng em sai), mỗi MẪU tối đa 1 câu – không có 2 câu chỉ khác số liệu
      for (var vg = 0; vg < 60 && P1.length < N1; vg++) {
        var dem = function (c) { return P1.filter(function (x) { return x.code === c; }).length; };
        var cand = codes1.filter(function (c) { return p1d.some(function (x) { return x.code === c && !dung[x.id] && !dungMau[x.goc]; }); })
          .sort(function (a, b) { return dem(a) - dem(b) || (dangSai[b] ? 1 : 0) - (dangSai[a] ? 1 : 0); });
        if (!cand.length) break; var it3 = lay1(p1d, function (x) { return x.code === cand[0]; }); if (it3) P1.push(it3);
      }
      // hết mẫu bổ sung: thêm bản nhân các câu khác của đề VIP (mức ≤ VD), mỗi câu tối đa 1 bản
      tron(Object.keys(nhan)).forEach(function (k) { if (P1.length < N1 && LVa[nhan[k][0].lv] <= 2) { var it4 = lay1(nhan[k]); if (it4) P1.push(it4); } });
      }
    }
    var gp = {}, ma1 = GIOI1 ? function (x) { return x.cau; } : function (x) { return x.code; };
    P1.forEach(function (x) { (gp[ma1(x)] = gp[ma1(x)] || []).push(x); });
    var k1 = Object.keys(gp).sort(function (a, b) { var A = a.replace(/^g/, "").split("."), B2 = b.replace(/^g/, "").split("."); for (var i = 0; i < 4; i++) { var d = (+A[i] || 0) - (+B2[i] || 0); if (d) return d; } return 0; });
    /* bản 258 (thầy chốt 08/12/2026 – quy định chung BTVN BGO): Phần 2 / Phần 3 theo điểm bài kiểm tra (opt.diem)
       < 7 điểm: Phần 2 = câu mức 7, 8, 8+ (câu bổ sung TH – VD theo dạng phiếu cơ bản, dạng em sai trước) + khoảng 5 câu lên mức 9 (VD, không trích HSG); KHÔNG Phần 3.
       7 – dưới 8: Phần 2 = CHỈ câu trích đề GHK / HK / KSCL / thi thử (nhãn "hk") mức 8, 9, 10 – không câu HSG; KHÔNG Phần 3.
       từ 8 trở lên: Phần 2, Phần 3 như cũ. */
    var DIEM = (opt.diem == null || opt.diem === "" || isNaN(+opt.diem)) ? null : +opt.diem, T7 = DIEM !== null && DIEM < 7, T78 = DIEM !== null && DIEM >= 7 && DIEM < 8, KO3 = T7 || T78;
    var P2 = [], NN2 = opt.n2 || 20, nhom2 = ["g1", "g2", "g3", "g4"], z3 = 0, chon2 = {}, p2k = T7 ? "p2y" : T78 ? "p2k" : "p2", p2nhom = null;
    var cmpC = function (a, b) { var A = String(a).replace(/^(g|p3a\.|p3b\.)/, "").split("."), B2 = String(b).replace(/^(g|p3a\.|p3b\.)/, "").split("."); var pa = /^p3/.test(a) ? 1 : 0, pb = /^p3/.test(b) ? 1 : 0; if (pa !== pb) return pa - pb; for (var i = 0; i < 4; i++) { var d = (+A[i] || 0) - (+B2[i] || 0); if (d) return d; } return 0; };
    var sx = function (a, b) { return (a.m9 ? 1 : 0) - (b.m9 ? 1 : 0) || LVa[a.lv] - LVa[b.lv]; }, ids = function (a) { return a.sort(sx).map(function (x) { return x.id; }); };
    if (T7) {
      var N9 = Math.min(5, NN2), N78 = NN2 - N9, cds = [];
      p1d.forEach(function (x) { if (cds.indexOf(x.code) < 0) cds.push(x.code); });
      cds.sort(cmpC); var cdsS = cds.slice().sort(function (a, b) { return (dangSai[b] ? 1 : 0) - (dangSai[a] ? 1 : 0) || cmpC(a, b); });
      for (var v7 = 0; v7 < 40 && P2.length < N78; v7++) {
        var them7 = 0;
        cdsS.forEach(function (c) { if (P2.length < N78) { var t = lay1(p1d, function (x) { return x.code === c && x.lv === "TH"; }) || lay1(p1d, function (x) { return x.code === c && x.lv === "VD"; }); if (t) { P2.push(t); them7++; } } });
        if (!them7) break;
      }
      tron(Object.keys(nhan)).forEach(function (k) { if (P2.length < N78) { var t = lay1(nhan[k], function (x) { return x.lv === "TH" || x.lv === "VD"; }); if (t) P2.push(t); } });
      while (P2.length < NN2) { var t9 = lay1(pool, function (x) { return x.lv === "VD" && x.nh !== "hsg" && dangSai[x.code]; }) || lay1(pool, function (x) { return x.lv === "VD" && x.nh !== "hsg"; }); if (!t9) break; t9.m9 = 1; P2.push(t9); }
      p2nhom = function (x) { return x.code; };
    } else if (T78) {
      var hk = function (lv) { return function (x) { return x.nh === "hk" && x.lv === lv; }; }, NVD = Math.round(NN2 * 0.65);
      for (z3 = 0; P2.length < NVD && z3 < 400; z3++) { var gg = nhom2[z3 % 4], t8 = lay1(pool, (function (g) { return function (x) { return x.cau === g && x.nh === "hk" && x.lv === "VD"; }; })(gg)); if (t8) P2.push(t8); }
      while (P2.length < NVD) { var t8b = lay1(pool, hk("VD")); if (!t8b) break; P2.push(t8b); }
      var chBai = {}; all.forEach(function (x) { if (x.src === "vip") chBai[x.ch] = 1; });   // ưu tiên câu thuộc các chương của bài kiểm tra
      var p3aBai = all.filter(function (x) { return x.src === "p3a" && chBai[x.ch]; }), p3aKhac = all.filter(function (x) { return x.src === "p3a" && !chBai[x.ch]; });
      var hk2 = function (x) { return x.nh === "hk"; };
      while (P2.length < NN2) { var t10 = lay1(pool, hk("VDC")) || lay1(p3aBai, hk2) || lay1(pool, hk("VD")) || lay1(p3aKhac, hk("VD")) || lay1(p3aKhac, hk2); if (!t10) break; P2.push(t10); }
      p2nhom = function (x) { return x.src === "pool" ? x.cau : x.code; };
    } else {
      while (P2.length < NN2 && z3 < 400) { var g = nhom2[z3 % 4]; if ((chon2[g] || 0) < Math.ceil(NN2 / 4)) { var it5 = lay1(pool, function (x) { return x.cau === g; }); if (it5) { P2.push(it5); chon2[g] = (chon2[g] || 0) + 1; } } z3++; }
      while (P2.length < NN2) { var it6 = lay1(pool); if (!it6) break; P2.push(it6); }
      p2nhom = function (x) { return x.cau; };
    }
    var g2 = {}; P2.forEach(function (x) { var k = p2nhom(x); (g2[k] = g2[k] || []).push(x); });
    var nhomP3 = function (src) { var o = [], m = {}; if (KO3) return o; items.forEach(function (x) { if (x[10] === src) { if (!m[x[5]]) { m[x[5]] = { code: x[5], ids: [] }; o.push(m[x[5]]); } m[x[5]].ids.push(x[0]); } }); return o; };
    var p3a = nhomP3("p3a"), p3b = nhomP3("p3b");
    return {
      p1: k1.map(function (c) { return { code: c, ids: ids(gp[c]) }; }),
      p2: Object.keys(g2).sort(cmpC).map(function (g) { return { code: g, ids: ids(g2[g]) }; }), p2k: p2k,
      p3: [].concat.apply([], p3a.concat(p3b).map(function (g) { return g.ids; })), p3a: p3a, p3b: p3b,
      loi: sai.length, gioi: GIOI1, muc9: MUC9, l10: true, diem: DIEM, ko3: KO3
    };
  }
  var used = {}, byKey = {}, byCode = {}, byCh = {}, byId = {}, keyLv = {}, keyCode = {}, keyCh = {};
  items.forEach(function (x) {
    var it = { id: x[0], goc: x[1], ban: x[2], vip: x[3], cau: x[4], code: x[5], lv: x[6], loai: x[7], ch: x[8], bai: x[9], src: x[10] };
    byId[it.id] = it;
    if (it.src === "vip" && it.ban > 0) { var key = it.vip + ":" + it.cau; (byKey[key] = byKey[key] || []).push(it); keyLv[key] = it.lv; keyCode[key] = it.code; keyCh[key] = it.ch; }
    (byCode[it.code] = byCode[it.code] || []).push(it);
    if (it.src !== "p3" && it.src !== "p3t" && it.src !== "p1x") (byCh[it.ch] = byCh[it.ch] || []).push(it);
  });
  Object.keys(byKey).forEach(function (k) { byKey[k] = tron(byKey[k]); });
  Object.keys(byCode).forEach(function (k) { byCode[k] = tron(byCode[k]); });
  Object.keys(byCh).forEach(function (k) { byCh[k] = tron(byCh[k]); });
  function lay(list, ok) { for (var j = 0; j < (list || []).length; j++) { var it = list[j]; if (!used[it.id] && (!ok || ok(it))) { used[it.id] = 1; return it; } } return null; }
  // 1) xếp các câu gốc theo mức độ cần vá
  var RANK = function (r) {
    if (!r) return 9;
    var bad = r.st === "bad" || r.st === "part";
    if (bad && r.f !== "kc") return 0;          // sai – chắc chắn (hoặc sai không đánh dấu)
    if (r.f === "cb") return 1;                  // chưa biết làm
    if (bad) return 2;                           // sai – không chắc
    if (r.st === "none") return 3;               // chưa làm
    if (r.f === "kc") return 4;                  // đúng – không chắc
    return 9;
  };
  var E = Object.keys(byKey).map(function (k) { return { k: k, r: RANK(kq[k]), o: (kq[k] && kq[k].ord) || 0 }; })
    .filter(function (e) { return e.r < 9; }).sort(function (a, b) { return a.r - b.r || a.o - b.o; });
  // 2) PHẦN 1: 20 bài – bản nhân của câu sai + câu cùng dạng khác cách hỏi (mức TH–VD)
  var p1 = [], vong = 0, vua = function (it) { return it.lv === "TH" || it.lv === "VD"; };
  var GIOI = !!opt.gioi, laVD = function (it) { return it.lv === "VD"; };
  if (GIOI) {   // bản 147: học sinh đạt 9–10 điểm – PHẦN 1 = 20 bài vận dụng
    var EV = E.filter(function (e) { return keyLv[e.k] === "VD"; }), daCode = {};
    for (var r1 = 0; r1 < 2 && p1.length < 10; r1++) EV.forEach(function (e) { if (p1.length < 10) { var c = lay(byKey[e.k]); if (c) { p1.push(c); daCode[c.code] = 1; } } });
    tron(items.filter(function (x) { return x[10] === "p1x"; }).map(function (x) { return x[0]; })).forEach(function (id) {
      if (p1.length < N1 && !used[id]) { var x = byId[id]; used[id] = 1; p1.push(x); daCode[x.code] = 1; } });
    var chs1 = Object.keys(byCh), z1 = 0;
    for (var luot = 0; luot < 2 && p1.length < N1; luot++) {   // lượt 1: dạng mới; lượt 2: dạng nào cũng được
      z1 = 0; while (p1.length < N1 && z1 < chs1.length * 60) { var it1 = lay(byCh[chs1[z1 % chs1.length]], function (x) { return laVD(x) && (luot || !daCode[x.code]); }); if (it1) { p1.push(it1); daCode[it1.code] = 1; } z1++; }
    }
  }
  while (!GIOI && p1.length < N1 && E.length && vong < 6) {
    var them = 0;
    for (var a = 0; a < E.length && p1.length < N1; a++) {
      var e = E[a], c = lay(byKey[e.k]);
      if (c && LV[c.lv] <= 2) { p1.push(c); them++; } else if (c) used[c.id] = 0;   // bản 147: câu VDC sai không vào Phần 1 (đã có ở Phần 3)
      if (p1.length >= N1) break;
      var d = lay(byCode[keyCode[e.k]], function (it) { return vua(it) && it.goc !== (byKey[e.k][0] || {}).goc && !(it.src === "vip" && it.vip + ":" + it.cau === e.k); });
      if (d) { p1.push(d); them++; }
    }
    vong++; if (!them) break;
  }
  if (!GIOI && p1.length < N1) {   // em làm tốt: thêm câu TH–VD trải đều các chương của bộ
    var chs = Object.keys(byCh), z = 0;
    while (p1.length < N1 && z < 400) { var it2 = lay(byCh[chs[z % chs.length]], vua); if (it2) p1.push(it2); z++; }
  }
  // 3) PHẦN 2: 2–3 mảng (chương) yếu nhất, mỗi mảng ≥ 10 bài VD–VDC
  var w = {}; E.forEach(function (e) { var ch = keyCh[e.k]; w[ch] = (w[ch] || 0) + (5 - e.r) * (1 + LV[keyLv[e.k]]); });
  var nhom = Object.keys(byCh).filter(function (ch) { return byCh[ch].filter(function (it) { return !used[it.id] && LV[it.lv] >= 2; }).length >= N2; })
    .sort(function (a, b) { return (w[b] || 0) - (w[a] || 0) || a - b; });
  var soNhom = E.length ? Math.min(NG, Math.max(2, Object.keys(w).length)) : 2;
  nhom = nhom.slice(0, soNhom);
  var p2 = nhom.map(function (ch) {
    var ds = [];
    E.forEach(function (e) { if (ds.length < 4 && keyCh[e.k] == ch && LV[keyLv[e.k]] >= 2) { var c = lay(byKey[e.k]); if (c) ds.push(c); } });
    while (ds.length < N2) { var it = lay(byCh[ch], function (x) { return LV[x.lv] >= 2; }); if (!it) break; ds.push(it); }
    ds.sort(function (a, b) { return LV[a.lv] - LV[b.lv] || a.bai - b.bai; });
    return { ch: +ch, ids: ds.map(function (x) { return x.id; }) };
  });
  // 4) PHẦN 3 (bản 152): 30 câu trích đề thi thử TN THPT + đề HSG trường/cụm/tỉnh (VDC trước), thiếu thì câu VDC kho cùng chương
  var p3 = [], vdcKeys = Object.keys(byKey).filter(function (k) { return keyLv[k] === "VDC"; });
  vdcKeys.sort(function (a, b) { return RANK(kq[a]) - RANK(kq[b]); });
  tron(vdcKeys.filter(function (k) { return RANK(kq[k]) === 9; })).forEach(function (k) { vdcKeys.splice(vdcKeys.indexOf(k), 1); vdcKeys.push(k); });
  for (var v = 0; v < vdcKeys.length && p3.length < N3VDC; v++) { var c3 = lay(byKey[vdcKeys[v]]); if (c3) p3.push(c3); }
  // bản 152b: 15 câu đề thi thử / chính thức TN THPT (src p3t, xếp trước) + 15 câu đề HSG (src p3); nhóm nào thiếu thì nhóm kia bù
  var N3T = opt.n3t || 15, lvR = { VDC: 0, VD: 1, TH: 2, NB: 3 };
  var nhom = function (src) { var a = items.filter(function (x) { return x[10] === src; }), out = [];
    [0, 1, 2, 3].forEach(function (r) { out = out.concat(tron(a.filter(function (x) { return (lvR[x[6]] == null ? 3 : lvR[x[6]]) === r; }).map(function (x) { return x[0]; }))); }); return out; };
  var dsT = nhom("p3t"), dsH = nhom("p3"), p3t = [], p3h = [];
  dsT.forEach(function (id) { if (p3t.length < N3T && !used[id]) { used[id] = 1; p3t.push({ id: id }); } });
  dsH.forEach(function (id) { if (p3t.length + p3h.length < N3 && !used[id]) { used[id] = 1; p3h.push({ id: id }); } });
  dsT.forEach(function (id) { if (p3t.length + p3h.length < N3 && !used[id]) { used[id] = 1; p3t.push({ id: id }); } });
  var lvOf = {}; items.forEach(function (x) { lvOf[x[0]] = lvR[x[6]] == null ? 3 : lvR[x[6]]; });
  var deTruoc = function (a, b) { return lvOf[b.id] - lvOf[a.id]; };   // trong mỗi nhóm: câu dễ trước, khó sau
  p3 = p3.concat(p3t.sort(deTruoc), p3h.sort(deTruoc));
  if (p3.length < N3) Object.keys(byCh).forEach(function (ch) { var it = lay(byCh[ch], function (x) { return x.lv === "VDC"; }); if (it && p3.length < N3) p3.push(it); });
  // nhóm Phần 1 theo dạng (thứ tự bài học), trong dạng dễ trước khó sau
  var g = {}; p1.forEach(function (x) { (g[x.code] = g[x.code] || []).push(x); });
  var codes = Object.keys(g).sort(function (a, b) { var A = a.split("."), B = b.split("."); for (var i = 1; i < 4; i++) { var d = (+A[i] || 0) - (+B[i] || 0); if (d) return d; } return 0; });
  return {
    p1: codes.map(function (c) { return { code: c, ids: g[c].sort(function (a, b) { return LV[a.lv] - LV[b.lv]; }).map(function (x) { return x.id; }) }; }),
    p2: p2, p3: p3.map(function (x) { return x.id; }),
    loi: E.length, gioi: GIOI
  };
}


/* =====================================================================
   BẢN 149 (30/11/2026) – BTVN CẢ LỚP (Google Sheet cho trợ giảng) · MỞ ĐÁP ÁN BTVN · ĐÁP ÁN BTVN TUẦN TRƯỚC CHO HỌC SINH
   ===================================================================== */
function btSoBo_(bo) { return parseInt(String(bo || "").replace(/\D/g, ""), 10) || 0; }
/* phiếu BTVN "tuần trước" của một mã số = phiếu gần nhất thuộc bộ KHÁC bộ đang mở (bộ có số nhỏ hơn) */
function btPhieuCu_(ma, goc) {
  var so = goc ? btSoBo_(goc) : 1e9;
  var ds = btPhieuAll_().filter(function (x) { return x.ma === ma && x.link && x.bo !== goc && btSoBo_(x.bo) < so; });
  ds.sort(function (a, b) { return btSoBo_(a.bo) - btSoBo_(b.bo); });
  return ds.length ? ds[ds.length - 1] : null;
}
/* bản 285 (11/12/2026 – thầy chốt): đáp án phiếu BTVN của bộ X TỰ MỞ cho riêng em ngay khi em nộp xong bài VIP
   của tuần sau (một bộ VIP số lớn hơn X, nộp đủ mọi phần). Nút "🔓 Mở đáp án BTVN" của thầy / trợ giảng vẫn mở được sớm cho cả lớp.
   bản 356 (12/12/2026 – thầy chốt): bộ VIP tuần sau phải CÙNG KHỐI LỚP với bộ X (cột Lớp của đề VIP) – em làm đề VIP khối khác
   (vd em lớp 12 làm thử đề lớp 11) không mở đáp án BTVN của khối mình.
   btSoDaNop_: { "12": số bộ VIP lớp 12 lớn nhất em đã nộp ĐỦ mọi phần, …, "": bộ không ghi lớp } (thiếu = 0). */
function btLopBo_(all, goc) { return String(((all || vipAll_())[goc] || {}).lop || "").replace(/\D/g, ""); }
function btSoDaNop_(ma, all, bai) {
  all = all || vipAll_(); var lam = {}, max = {}, xet = {};
  (bai || vipBaiAll_("")).forEach(function (b) { if (b.ma === ma) lam[b.made] = 1; });
  Object.keys(lam).forEach(function (m) {
    var bo = btBo_(all, m); if (!bo || xet[bo.goc]) return; xet[bo.goc] = 1;
    if (!bo.ds.every(function (d) { return lam[d]; })) return;
    var l = btLopBo_(all, bo.goc), so = btSoBo_(bo.goc);
    max[l] = Math.max(max[l] || 0, so);
  });
  return max;
}
function btMoCho_(n, bo, soDaNop, all) {
  if (n && n.khoa) return false;                         // bản 358: thầy đã khoá cứng
  if (n && n.moDa) return true;
  var sd = soDaNop || {}, l = btLopBo_(all, bo), so = btSoBo_(bo);
  if (l) return (sd[l] || 0) > so;                       // cùng khối lớp
  return Object.keys(sd).some(function (k) { return sd[k] > so; });   // bộ cũ không ghi lớp: giữ như bản 285
}
function btDaCuOf_(ma, goc, ng, soDaNop, all) {
  var x = btPhieuCu_(ma, goc); if (!x) return null;
  all = all || vipAll_();
  if (soDaNop == null) soDaNop = btSoDaNop_(ma, all);
  var n = (ng || btNguonAll_())[x.bo] || {}, mo = btMoCho_(n, x.bo, soDaNop, all);
  return { bo: x.bo, ten: n.ten || x.bo, mo: mo, co: !!x.linkDa, link: mo && x.linkDa ? x.linkDa : "" };
}
function btDaCu_(p) {                                     // học sinh bấm "📕 ĐÁP ÁN BTVN TUẦN TRƯỚC"
  var ma = vipMa_(p.ma), made = vipMade_(p.made); if (!ma) return { ok: false, error: "Thiếu mã số." };
  var goc = "";
  if (made) { var bo = btBo_(vipAll_(), made); goc = bo ? bo.goc : made; }
  var d = btDaCuOf_(ma, goc, null);
  if (!d) return { ok: true, none: true };
  return { ok: true, bo: d.bo, ten: d.ten, mo: d.mo, link: d.link, co: d.co };
}
/* danh sách học sinh của một bộ: mọi em đã nộp ít nhất 1 phần, kèm phiếu (nếu có) */
function btHsBo_(bo) {
  var hs = {}, ph = {};
  vipBaiAll_("").forEach(function (b) {
    if (bo.ds.indexOf(b.made) < 0) return; var o = hs[b.ma] || (hs[b.ma] = { ma: b.ma, ten: b.ten, phan: {}, diem: {}, luc: {} });
    // bản 256: nhớ điểm lần nộp MỚI NHẤT của từng phần (cho Sheet báo cáo cả lớp)
    var lc = btLuc_(b.t); if (!o.phan[b.made] || lc >= (o.luc[b.made] || 0)) { o.diem[b.made] = b.diem; o.luc[b.made] = lc; }
    o.phan[b.made] = 1; if (b.ten) o.ten = b.ten;
  });
  btPhieuAll_().forEach(function (x) { if (x.bo === bo.goc && x.link) { ph[x.ma] = x; if (!hs[x.ma]) hs[x.ma] = { ma: x.ma, ten: x.ten, phan: {}, diem: {}, luc: {} }; } });
  return Object.keys(hs).sort().map(function (m) { var o = hs[m], x = ph[m] || null; o.ph = x; o.du = bo.ds.every(function (d) { return o.phan[d]; }); return o; });
}
function btLuc_(t) { var m = /(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+)(?::(\d+))?/.exec(String(t || "")); return m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)).getTime() : 0; }
function btSo_(x) { var v = parseFloat(String(x == null ? "" : x).replace(",", ".")); return isFinite(v) ? v : null; }
/* =====================================================================
   BẢN 256 (08/12/2026) – 1 SHEET DUY NHẤT: ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP (thầy chốt 08/12/2026)
   App Giáo viên → Trợ giảng → bấm đề VIP → nút "MỞ SHEET: ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP" (bỏ PHẦN 2 trong App).
   • Dòng 2: báo cáo cả lớp – số em đã làm, làm đủ các phần, điểm TB lớp, cao nhất, thấp nhất, số em dưới 5 / từ 8 trở lên.
   • Mỗi em: điểm từng phần (bài nhiều phần) + điểm TB (tô màu), cột LINK BÁO CÁO CHI TIẾT (mở trang báo cáo giống bản
     gửi phụ huynh, có nút Tải PDF / Chia sẻ Zalo), cột FILE PDF đánh giá toàn diện (nếu đã tạo), link đề + đáp án BTVN.
   • Trợ giảng tải cả Sheet về (Excel) bằng nút 📥 trong App là xong.
   ===================================================================== */
function btSheet_(p) {                                    // 📥 SHEET ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP
  var made = vipMade_(p.made), all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var ng = btNguonAll_(), n = ng[bo.goc]; if (!n) return { ok: false, error: "Bộ đề " + bo.goc + " chưa có nguồn BTVN." };
  var ds = btHsBo_(bo); if (!ds.length) return { ok: false, error: "Chưa có học sinh nào nộp bài bộ " + bo.goc + "." };
  var L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { ok: false, busy: true, error: "Máy chủ đang bận, thầy bấm lại sau vài giây." };
  try {
    var tenFile = "Đề + đáp án BTVN + báo cáo cả lớp – " + bo.goc + " – " + (n.ten || "").slice(0, 80);
    var ss = null, url = n.sheet;
    if (url) { try { ss = SpreadsheetApp.openByUrl(url); } catch (err) { ss = null; } }
    if (!ss) {
      ss = SpreadsheetApp.create(tenFile);
      var f = DriveApp.getFileById(ss.getId());
      try { DriveApp.getFolderById(BT_FOLDER).addFile(f); DriveApp.getRootFolder().removeFile(f); } catch (err) { }
      f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      url = ss.getUrl();
      var sn = vipSS_().getSheetByName(BT_TAB_NGUON);
      if (sn.getRange(1, 8).getDisplayValue() === "") sn.getRange(1, 8, 1, 2).setValues([["Mở đáp án BTVN", "Sheet BTVN cả lớp"]]).setFontWeight("bold");
      sn.getRange(n.row, 9).setValue(url);
    } else { try { if (ss.getName() !== tenFile) ss.rename(tenFile); } catch (err) { } }
    var sh = ss.getSheets()[0]; sh.setName("Báo cáo + BTVN " + bo.goc);
    var nhieu = bo.ds.length > 1, td = {};
    try { btTdAll_().forEach(function (x) { if (x.bo === bo.goc && x.link) td[x.ma] = x.link; }); } catch (err) { }
    var link = function (u, nhan) { return u && /^https?:\/\//.test(u) ? { u: String(u), t: nhan } : (u || ""); };   // ô link: chữ gọn + gắn link (RichText – không phụ thuộc dấu , ; của công thức)
    var head = ["STT", "Mã số HS", "Họ và tên"]
      .concat(nhieu ? bo.ds.map(function (m, i) { return "Điểm P" + (i + 1) + " (" + m + ")"; }) : [])
      .concat([nhieu ? "Điểm TB" : "Điểm", "📊 BÁO CÁO CHI TIẾT từng em (mở → Tải PDF)"])
      .concat(nhieu ? ["File PDF đánh giá toàn diện"] : [])
      .concat(["Link ĐỀ BÀI BTVN", "Link ĐÁP ÁN BTVN", "Đã làm đủ các phần", "Đáp án đã mở cho HS", "Đã gửi Gmail", "Ghi chú"]);
    var cTB = 3 + (nhieu ? bo.ds.length : 0), tbs = [], tbDu = [];
    var rows = ds.map(function (o, i) {
      var x = o.ph, sc = bo.ds.map(function (m) { return o.phan[m] ? btSo_(o.diem[m]) : null; });
      var co = sc.filter(function (v) { return v != null; }), tb = co.length ? Math.round(co.reduce(function (a, b) { return a + b; }, 0) / co.length * 100) / 100 : null;
      if (tb == null) { var d = x && /Điểm\s*([\d,\.]+)/.exec(x.ghi || ""); tb = d ? btSo_(d[1]) : null; }
      tbs.push(tb); if (o.du && tb != null) tbDu.push(tb);
      var bc = VIP_WEB + "/?tgbc=" + encodeURIComponent(bo.goc) + "&hs=" + encodeURIComponent(o.ma);
      return [i + 1, o.ma, o.ten]
        .concat(nhieu ? sc.map(function (v) { return v == null ? "chưa làm" : v; }) : [])
        .concat([tb == null ? "" : tb, link(bc, "📊 Báo cáo của " + (String(o.ten || o.ma).trim().split(/\s+/).pop() || o.ma))])
        .concat(nhieu ? [td[o.ma] ? link(td[o.ma], "📄 PDF đánh giá toàn diện") : (o.du ? "(chưa tạo PDF)" : "(làm đủ các phần mới có)")] : [])
        .concat([x ? link(x.link, "📗 Đề BTVN") : "(chưa có phiếu)", x && x.linkDa ? link(x.linkDa, "📕 Đáp án BTVN") : (x ? "(chưa ghép đáp án)" : ""),
          o.du ? "✔" : "Thiếu " + bo.ds.filter(function (m) { return !o.phan[m]; }).join(", "), n.khoa ? "🔒 " + n.khoa : n.moDa ? "✔ " + n.moDa : "Tự mở khi em nộp bài VIP tuần sau", x ? x.mail : "", x ? x.ghi : ""]);
    });
    var lop = tbs.filter(function (v) { return v != null; });   // mọi em đã làm (em thiếu phần: điểm TB các phần đã làm)
    var vn = function (v) { return String(Math.round(v * 100) / 100).replace(".", ","); };
    var soDu = ds.filter(function (o) { return o.du; }).length;
    var tomTat = "📈 BÁO CÁO CẢ LỚP: " + ds.length + " em đã làm" + (nhieu ? " · " + soDu + " em làm đủ " + bo.ds.length + " phần" : "") +
      (lop.length ? " · Điểm TB lớp " + vn(lop.reduce(function (a, b) { return a + b; }, 0) / lop.length) + " · Cao nhất " + vn(Math.max.apply(null, lop)) + " · Thấp nhất " + vn(Math.min.apply(null, lop)) +
        " · Dưới 5: " + lop.filter(function (v) { return v < 5; }).length + " em · Từ 8 trở lên: " + lop.filter(function (v) { return v >= 8; }).length + " em" : "") +
      "  —  Bấm 📊 Báo cáo của em nào → mở báo cáo chi tiết (giống bản gửi Gmail phụ huynh) → 📥 Tải PDF / 📤 Chia sẻ Zalo (nhập mật khẩu trợ giảng lần đầu).";
    sh.clear(); try { sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).breakApart(); } catch (err) { }
    sh.getRange(1, 1).setValue("ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP – " + bo.goc + (nhieu ? " (" + bo.ds.join(", ") + ")" : "") + " – " + (n.ten || "") + " · cập nhật " + vipNow_().slice(0, 16));
    sh.getRange(1, 1).setFontWeight("bold").setFontSize(13).setFontColor("#0b1f3a");
    sh.getRange(2, 1, 1, Math.min(head.length, 10)).merge().setValue(tomTat).setFontWeight("bold").setFontColor("#7a5a00").setBackground("#fff3d6").setWrap(true);
    sh.setRowHeight(2, 46);
    sh.getRange(3, 1, 1, head.length).setValues([head]).setFontWeight("bold").setBackground("#0b1f3a").setFontColor("#f1d27a").setWrap(true).setVerticalAlignment("middle");
    sh.getRange(4, 2, rows.length, 1).setNumberFormat("@");
    sh.getRange(4, 1, rows.length, head.length).setValues(rows.map(function (r) { return r.map(function (c) { return c && typeof c === "object" ? c.t : c; }); })).setVerticalAlignment("middle");
    for (var c = 0; c < head.length; c++) {
      if (!rows.some(function (r) { return r[c] && typeof r[c] === "object"; })) continue;
      sh.getRange(4, c + 1, rows.length, 1).setRichTextValues(rows.map(function (r) {
        var x = r[c], b = SpreadsheetApp.newRichTextValue();
        return [x && typeof x === "object" ? b.setText(x.t).setLinkUrl(x.u).build() : b.setText(String(x == null ? "" : x)).build()];
      }));
    }
    var mauTB = tbs.map(function (v) { return [v == null ? "#ffffff" : v < 5 ? "#fdecea" : v < 6.5 ? "#fff4d6" : v < 8 ? "#e3f2fd" : "#e8f5e9"]; });
    sh.getRange(4, cTB + 1, rows.length, 1).setBackgrounds(mauTB).setFontWeight("bold").setHorizontalAlignment("center");
    if (nhieu) sh.getRange(4, 4, rows.length, bo.ds.length).setHorizontalAlignment("center");
    sh.setFrozenRows(3);
    head.forEach(function (h, i) { sh.setColumnWidth(i + 1, i === 0 ? 45 : i === 1 ? 90 : i === 2 ? 190 : /^Điểm/.test(h) ? 80 : /BÁO CÁO/.test(h) ? 210 : /PDF|Link/.test(h) ? 170 : 130); });
    var co = ds.filter(function (o) { return o.ph; }).length, coDa = ds.filter(function (o) { return o.ph && o.ph.linkDa; }).length;
    return { ok: true, bc: 256, url: url, id: ss.getId(), so: ds.length, coPhieu: co, coDa: coDa, du: soDu, thieu: ds.filter(function (o) { return !o.ph || !o.ph.linkDa; }).map(function (o) { return o.ma; }) };
  } finally { L.releaseLock(); }
}
function btMoDa_(p) {                                     // 🔓 MỞ / 🔒 KHOÁ ĐÁP ÁN BTVN của một bộ (+ Gmail tuỳ chọn)
  var made = vipMade_(p.made), all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var ng = btNguonAll_(), n = ng[bo.goc]; if (!n) return { ok: false, error: "Bộ đề " + bo.goc + " chưa có nguồn BTVN." };
  var sn = vipSS_().getSheetByName(BT_TAB_NGUON);
  if (sn.getRange(1, 8).getDisplayValue() === "") sn.getRange(1, 8, 1, 2).setValues([["Mở đáp án BTVN", "Sheet BTVN cả lớp"]]).setFontWeight("bold");
  var mo = p.mo !== false && p.mo !== "0", t = vipNow_().slice(0, 16);
  sn.getRange(n.row, 8).setValue(mo ? "Đã mở " + t : "Khoá " + t);      // bản 358: khoá = khoá cứng (không tự mở nữa)
  var ps = btPhieuAll_().filter(function (x) { return x.bo === bo.goc && x.link; }), psh = btPhieuSheet_(), gui = 0, loi = [], het = false;
  ps.forEach(function (x) { psh.getRange(x.row, 11).setValue(mo ? (x.linkDa ? "Đã mở " + t : "Đã mở – chưa có đáp án") : ""); });
  // bản 186: mở đáp án = tự bật "Bất kỳ ai có đường liên kết – Người xem" cho file ĐÁP ÁN từng em (khoá lại = trả về riêng tư);
  // file PHIẾU đề luôn để ai có link xem được. Thầy không phải mở thủ công từng file nữa.
  var chiaSe = 0, loiCs = [];
  ps.forEach(function (x) {
    var idDa = x.idDa || ((String(x.linkDa).match(/\/d\/([-\w]{20,})/) || [])[1] || "");
    var id = x.id || ((String(x.link).match(/\/d\/([-\w]{20,})/) || [])[1] || "");
    try { if (id) DriveApp.getFileById(id).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) { }
    if (!idDa) return;
    try {
      var fd = DriveApp.getFileById(idDa);
      if (mo) fd.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); else fd.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
      chiaSe++;
    } catch (err) { loiCs.push(x.ma); }
  });
  if (mo && p.mail) {
    ps.forEach(function (x) {
      if (het || !x.linkDa) return;
      if (MailApp.getRemainingDailyQuota() <= VIP_GH.CHUA_LAI_QUOTA) { het = true; return; }
      var hs = vipHs_(x.ma); if (!hs || !hs.gmail) { loi.push(x.ma); return; }
      var gp = hs.gp || "";      // bản 191: Gmail phụ huynh lấy sẵn trong vipHs_ (cả em chưa có dòng ở tab Học sinh)
      var html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1b2333;line-height:1.6"><p>Chào <b>' + vipEsc_(hs.ten) + '</b> (mã số <b>' + vipEsc_(x.ma) + '</b>),</p>' +
        '<p>Thầy đã mở <b>đáp án phiếu BTVN</b> bài <b>' + vipEsc_(n.ten || bo.goc) + '</b>.</p>' +
        '<p>📕 Đáp án và lời giải chi tiết phiếu BTVN của em: <a href="' + x.linkDa + '">' + vipEsc_(x.linkDa) + '</a></p>' +
        '<p>Em tự chấm bài, câu nào sai em chữa lại bằng bút đỏ và đánh dấu để hỏi thầy / trợ giảng trong buổi bổ trợ nhé.</p>' +
        '<p>Phiếu đề của em (xem lại): <a href="' + x.link + '">' + vipEsc_(x.link) + '</a></p>' +
        '<p>Chúc em học tốt!<br><b>Th.S Nguyễn Văn Phùng</b> – Zalo 0365.201.693<br><a href="' + VIP_WEB + '">toanthayphung.vn</a></p></div>';
      var o = { to: hs.gmail, subject: "Đáp án BTVN: " + (n.ten || bo.goc), htmlBody: html, name: "Toán Thầy Phùng" };
      if (gp && /@/.test(gp) && gp.toLowerCase() !== hs.gmail.toLowerCase()) o.cc = gp;
      try { MailApp.sendEmail(o); gui++; psh.getRange(x.row, 11).setValue("Đã mở + gửi Gmail " + t); } catch (err) { loi.push(x.ma); }
    });
  }
  return { ok: true, mo: mo, bo: bo.goc, ten: n.ten, so: ps.length, coDa: ps.filter(function (x) { return x.linkDa; }).length,
    thieuDa: ps.filter(function (x) { return !x.linkDa; }).map(function (x) { return x.ma; }), gui: gui, loi: loi, het: het, chiaSe: chiaSe, loiChiaSe: loiCs };
}

/* =====================================================================
   BẢN 193 (04/12/2026) – APP HỌC SINH VIP: danh sách BTVN + đáp án BTVN của một em, bộ mới nhất trên cùng
   Trả về mọi bộ đề có nguồn BTVN thuộc lớp của em (theo cột Lớp của đề VIP) hoặc em đã làm ít nhất 1 phần.
   Đáp án trả link khi em đã nộp xong bài VIP tuần sau (bản 285, tự mở) hoặc thầy / trợ giảng đã bấm "🔓 Mở đáp án BTVN" của bộ đó.
   ===================================================================== */
function btHsApp_(p) {
  var ma = vipMa_(p.ma); if (!ma) return { ok: false, error: "Thiếu mã số." };
  var lop = String(p.lop || "").replace(/\D/g, "");
  var all = vipAll_(), ng = btNguonAll_(), lam = {}, ps = btPhieuAll_().filter(function (x) { return x.ma === ma; });
  var bai = vipBaiAll_("");
  bai.forEach(function (b) { if (b.ma === ma) lam[b.made] = b.diem; });
  var soDaNop = btSoDaNop_(ma, all, bai);      // bản 285: nộp xong bài VIP tuần sau → đáp án BTVN tuần trước tự mở
  var out = [];
  Object.keys(ng).forEach(function (goc) {
    var n = ng[goc], bo = btBo_(all, goc) || { goc: goc, ds: [goc] }, e = all[goc] || {};
    var xong = bo.ds.filter(function (m) { return lam.hasOwnProperty(m); });
    var lopDe = String(e.lop || "").replace(/\D/g, "");
    if (!xong.length && lop && lopDe && lopDe !== lop) return;
    var x = ps.filter(function (r) { return r.bo === goc && r.link; }).pop() || null;
    out.push({ bo: goc, ten: n.ten || e.ten || goc, ngay: n.ngay || e.date || "", lop: lopDe, ds: bo.ds,
      phan: bo.ds.map(function (m) { return { ma: m, ten: (all[m] || {}).ten || m, xong: lam.hasOwnProperty(m), diem: lam[m] || "" }; }),
      xong: xong.length, du: xong.length === bo.ds.length, link: x ? x.link : "", mo: btMoCho_(n, goc, soDaNop, all), da: (btMoCho_(n, goc, soDaNop, all) && x && x.linkDa) ? x.linkDa : "", coDa: !!(x && x.linkDa) });
  });
  out.sort(function (a, b) { return btSoBo_(b.bo) - btSoBo_(a.bo); });
  return { ok: true, bo: out, luc: vipNow_() };
}

/* =====================================================================
   BẢN 196 (04/12/2026) – LƯU FILE PDF PHIẾU ĐÁNH GIÁ TOÀN DIỆN CỦA TỪNG EM
   Phiếu do máy thầy / trợ giảng ghép (nút 📨 GỬI BÁO CÁO VÀ MỞ ĐÁP ÁN hoặc 📚 TẢI PHIẾU ĐÁNH GIÁ TOÀN DIỆN CẢ LỚP)
   → lưu Drive (thư mục _Phieu_DGTD trong _Phieu_BTVN_VIP, ai có link xem được) + tab "VIP – Phiếu ĐGTD".
   Sheet tổng hợp ĐGTD (TongHopDGTD.gs) lấy link ở tab này cho cột "File PDF đánh giá toàn diện".
   ===================================================================== */
var BT_TAB_TD = "VIP – Phiếu ĐGTD";
function btTdSheet_() {
  var ss = vipSS_(), sh = ss.getSheetByName(BT_TAB_TD);
  if (!sh) { sh = ss.insertSheet(BT_TAB_TD); sh.getRange(1, 1, 1, 6).setValues([["Thời gian", "Bộ", "Mã số", "Họ và tên", "Link PDF phiếu đánh giá toàn diện", "ID file"]]).setFontWeight("bold").setBackground("#fde9b0"); sh.setFrozenRows(1); sh.getRange("C:C").setNumberFormat("@"); }
  return sh;
}
function btTdThuMuc_() {
  var cha = DriveApp.getFolderById(BT_FOLDER), it = cha.getFoldersByName("_Phieu_DGTD");
  return it.hasNext() ? it.next() : cha.createFolder("_Phieu_DGTD");
}
function btTdAll_() {
  var sh = vipSS_().getSheetByName(BT_TAB_TD); if (!sh || sh.getLastRow() < 2) return [];
  var raw = sh.getRange(2, 3, sh.getLastRow() - 1, 1).getValues();
  return sh.getRange(2, 1, sh.getLastRow() - 1, 6).getDisplayValues().map(function (r, i) { return { row: i + 2, t: r[0], bo: r[1], ma: vipMaO_(raw[i][0], r[2]), ten: r[3], link: r[4], id: r[5] }; });
}
function btTdGhi_(goc, ma, ten, blob) {
  var sh = btTdSheet_(), cu = btTdAll_().filter(function (x) { return x.bo === goc && x.ma === ma; }).pop() || null;
  blob.setName("Phieu-danh-gia-toan-dien-" + goc + "-" + ma + "-" + vipSlug_(ten || "") + ".pdf");
  var f = btTdThuMuc_().createFile(blob); f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  var link = "https://drive.google.com/file/d/" + f.getId() + "/view";
  if (cu) { try { if (cu.id) DriveApp.getFileById(cu.id).setTrashed(true); } catch (err) { } sh.getRange(cu.row, 1, 1, 6).setValues([[vipNow_(), goc, vipMaGhi_(ma), vipSafe_(ten, 60), link, f.getId()]]); }
  else sh.appendRow([vipNow_(), goc, vipMaGhi_(ma), vipSafe_(ten, 60), link, f.getId()]);
  return link;
}
function btTdLuu_(p) {
  var ma = vipMa_(p.ma), made = vipMade_(p.made); if (!ma || !made) return { ok: false, error: "Thiếu mã số hoặc mã đề." };
  var all = vipAll_(), bo = btBo_(all, made); if (!bo) return { ok: false, error: "Không có đề " + made };
  var hs = vipHs_(ma), b = btBlob_(p.pdf, "x.pdf"); if (!b) return { ok: false, error: "File PDF chưa đúng." };
  var L = LockService.getScriptLock(); if (!L.tryLock(20000)) return { ok: false, busy: true, error: "Máy chủ đang bận." };
  try { return { ok: true, link: btTdGhi_(bo.goc, ma, hs ? hs.ten : (p.ten || ""), b) }; } finally { L.releaseLock(); }
}

/* =====================================================================
   BẢN 199 (04/12/2026) – ĐỀ KHẮC PHỤC LỖI SAI KIỂU GAME (như Vạn Giới Toán Tiên)
   Câu em làm sai → mỗi câu là 1 "ải": máy ra 1 câu NHÂN BẢN tương tự (tab "VIP – Câu nhân bản", 10 bản/câu, soạn lúc dựng đề VIP);
   sai thì ra bản tương tự khác (tối đa 10), đúng mới qua ải → sang dạng sai tiếp theo. Trắc nghiệm được đảo phương án mỗi lần.
   Mỗi lần trả lời ghi tab "VIP – Khắc phục" (Thời gian · Mã số · Mã đề · Câu · Lần · Kết quả · Trả lời); câu đã làm Đúng tính là đã khắc phục.
   Lệnh (học sinh, không cần mật khẩu): vip_bt_kp_ds · vip_bt_kp_cau · vip_bt_kp_tra
   ===================================================================== */
var KP_TAB_NB = "VIP – Câu nhân bản", KP_TAB_LOG = "VIP – Khắc phục";
function kpXuLy_(p) {
  var a = String(p.a || ""), ma = vipMa_(p.ma);
  if (!ma) return { ok: false, error: "Thiếu mã số." };
  if (vipCount_("kp_" + ma + "_" + vipMin_(), 120) > 90) return { ok: false, busy: true, error: "Em làm chậm lại một chút nhé." };
  try {
    if (a === "vip_bt_kp_ds") return kpDs_(p, ma);
    if (a === "vip_bt_kp_cau") return kpCau_(p, ma);
    if (a === "vip_bt_kp_tra") return kpTra_(p, ma);
  } catch (err) { console.error(err && err.stack || err); return { ok: false, busy: /Lock|timed out|too many/i.test(String(err)), error: "Máy chủ đang bận, em thử lại sau ít giây nhé." }; }
  return { ok: false, error: "Yêu cầu khắc phục không hợp lệ" };
}
/* câu nhân bản theo mã đề + câu – bản 210: dùng chung bộ đệm với phần TRỘN ĐỀ của DeVIP (vipNbDe_) */
function kpNb_(made, id) { return (vipNbDe_(made)[id] || []).filter(function (c) { return !(c.lan >= 100); }); }   // bản 236: bỏ câu vá lỗi riêng (Lần ≥ 100)
function kpDaXong_(ma) {   // câu đã khắc phục (đã làm Đúng) của em: { "VIP16|I-5": 1 }
  var sh = vipSS_().getSheetByName(KP_TAB_LOG), o = {}; if (!sh || sh.getLastRow() < 2) return o;
  var n = sh.getLastRow() - 1, v = sh.getRange(2, 1, n, 6).getDisplayValues(), raw = sh.getRange(2, 2, n, 1).getValues();
  v.forEach(function (r, i) { if (vipMaO_(raw[i][0], r[1]) === ma && /^Đúng/i.test(r[5])) o[vipMade_(r[2]) + "|" + String(r[3]).trim()] = 1; });
  return o;
}
function kpDs_(p, ma) {
  if (!vipHs_(ma)) return { ok: false, error: "Đề khắc phục lỗi sai chỉ dành cho học sinh VIP của thầy." };
  var all = vipAll_(), bai = vipBaiAll_("").filter(function (b) { return b.ma === ma; }), cuoi = {};
  bai.forEach(function (b) { cuoi[b.made] = b; });
  var chon = [];
  if (p.bai) { var ids = String(p.bai).split(","); chon = bai.filter(function (b) { return ids.indexOf(b.id) >= 0; }); }
  else if (p.bo) { var bo = btBo_(all, vipMade_(p.bo)); if (bo) chon = bo.ds.map(function (m) { return cuoi[m]; }).filter(Boolean); }
  else chon = Object.keys(cuoi).map(function (m) { return cuoi[m]; }).sort(function (x, y) { return btSoBo_(y.made) - btSoBo_(x.made); }).slice(0, 6);
  var xong = kpDaXong_(ma), C = vipC_(), luu = {};
  var out = chon.map(function (b) {
    var e0 = all[b.made]; if (!e0) return null;
    var ans = {}; try { ans = JSON.parse(b.ans || "{}") || {}; } catch (err) { }
    var v = vipVer_(ans) || {}, e = vipDeBan_(e0, v), kq = vipCham_(e, ans);
    luu["kpv_" + ma + "_" + b.made] = JSON.stringify(v);                  // phiên bản em đã thi → không ra lại đúng câu đó
    var cau = e.qs.filter(function (q) { return kq.per[q.id] && kq.per[q.id].st !== "ok"; })
      .map(function (q) {
        var o = { id: q.id, phan: q.phan, cau: q.cau, dang: q.dang, md: q.md, st: kq.per[q.id].st, xong: !!xong[b.made + "|" + q.id] };
        if (q.phan === "II") { var key = vipTF_(q.da), my = Array.isArray(ans[q.id]) ? ans[q.id] : []; o.y = [0, 1, 2, 3].filter(function (i) { return String(my[i] || "").toUpperCase().replace("Đ", "D") !== key[i]; }); }   // bản 259: các ý em làm sai
        return o; });
    // bản 210: làm khắc phục được NGAY sau khi nộp; chưa mở đáp án thì khoá lời giải (chỉ báo Đúng / Sai)
    return { id: b.id, made: b.made, ten: e.ten, t: b.t, diem: b.diem, mo: true, khoa: !vipDaMo_(e0), cau: cau };
  }).filter(Boolean);
  try { if (Object.keys(luu).length) C.putAll(luu, 21600); } catch (err) { }
  return { ok: true, bai: out, thieu: [] };
}
function kpVerEm_(ma, made) {   // phiên bản từng câu em đã nhận ở lần làm gần nhất
  var h = vipC_().get("kpv_" + ma + "_" + made); if (h) { try { return JSON.parse(h) || {}; } catch (err) { } }
  var b = vipBaiAll_(made).filter(function (x) { return x.ma === ma; }).pop(), v = {};
  if (b) { try { v = vipVer_(JSON.parse(b.ans || "{}")) || {}; } catch (err) { } }
  try { vipC_().put("kpv_" + ma + "_" + made, JSON.stringify(v), 21600); } catch (err) { }
  return v;
}
function kpDaThu_(ma, made, id) {   // bản 253: các phiên bản em đã làm ở phần khắc phục của câu này (theo thời gian) – đệm 5 phút, kpTra_ xoá đệm khi ghi
  var C = vipC_(), key = "kpthu253_" + ma, h = C.get(key), m = null;
  if (h) { try { m = JSON.parse(h); } catch (err) { m = null; } }
  if (!m) {
    m = {}; var sh = vipSS_().getSheetByName(KP_TAB_LOG);
    if (sh && sh.getLastRow() >= 2) {
      var last = sh.getLastRow(), n = Math.min(last - 1, 6000), r0 = last - n + 1;
      var v = sh.getRange(r0, 2, n, 4).getDisplayValues(), raw = sh.getRange(r0, 2, n, 1).getValues();
      v.forEach(function (r, i) {
        if (vipMaO_(raw[i][0], r[0]) !== ma) return;
        var t = /Nhân bản\s*(\d+)/i.exec(r[3]), l = t ? +t[1] : (/^\s*Câu gốc/i.test(r[3]) ? 0 : null); if (l === null) return;
        var kk = vipMade_(r[1]) + "|" + String(r[2]).trim(); (m[kk] = m[kk] || []).push(l);
      });
    }
    try { C.put(key, JSON.stringify(m), 300); } catch (err) { }
  }
  return m[made + "|" + id] || [];
}
function kpCau_(p, ma) {
  var made = vipMade_(p.made), id = String(p.id || ""), lan = Math.max(1, parseInt(p.lan, 10) || 1);
  var e = vipAll_()[made]; if (!e) return { ok: false, error: "Đề này hiện không còn trên web." };
  var q0 = e.qs.filter(function (q) { return q.id === id; })[0]; if (!q0) return { ok: false, error: "Không tìm thấy câu " + id + "." };
  // bản 213: phần LÀM LẠI CÂU SAI luôn mở đáp án + lời giải của bài tương tự (kể cả khi đề VIP chưa mở đáp án) → máy em chấm NGAY.
  // Chỉ CÂU GỐC của đề VIP là còn khoá cho tới khi thầy mở đáp án (để không lộ đáp án đề thật).
  var deKhoa = !vipDaMo_(e), khoa = false, daThi = +(kpVerEm_(ma, made)[id]) || 0;
  // bản 253: (1) so trùng theo cả lời dẫn + phương án (vipKy_), bỏ bản nhân trùng nhau; (2) bỏ mọi bản em ĐÃ làm ở phần khắc phục
  // (đọc nhật kí "VIP – Khắc phục") → mở lại cửa sổ / tải lại trang / đổi máy cũng KHÔNG ra lại câu vừa làm.
  var goc = vipKy_(q0.nd, q0.opts), gap = {}, k = 0, c;
  var ds = kpNb_(made, id).filter(function (x) { var ky = vipKy_(x.nd, x.o); if (x.lan === daThi || ky === goc || gap[ky]) return false; gap[ky] = 1; return true; });   // bỏ bản trùng câu gốc + bản em đã thi + bản trùng nhau
  // bản 259: đề VIP mới có cột "Trả lời ngắn" (P, Q) → chữa câu sai Phần I, II bằng TỰ GÕ ĐÁP SỐ (không bấm bừa được)
  var tln = (q0.phan === "I" || q0.phan === "II") && ds.some(function (x) { return x.tp; });
  if (tln) ds = ds.filter(function (x) { return x.tp; });
  if (daThi && !deKhoa && !tln) ds.push({ lan: 0, nd: q0.nd, o: q0.opts, da: q0.da, lg: q0.lg, gy: "", img: q0.img });       // em thi bản nhân → câu gốc cũng là bài tương tự (chỉ khi đã mở đáp án)
  var thu = kpDaThu_(ma, made, id), daLam = {}; thu.forEach(function (l) { daLam[l] = 1; });
  var con = ds.filter(function (x) { return !daLam[x.lan]; });
  if (!con.length && ds.length > 1) { var cuoi = thu[thu.length - 1]; con = ds.filter(function (x) { return x.lan !== cuoi; }); }   // đã làm hết các bản → quay vòng nhưng tránh bản vừa làm
  if (!con.length) con = ds;
  if (con.length) { k = (((lan - 1 - (ds.length - con.length)) % con.length) + con.length) % con.length; c = con[k]; } else { c = { lan: daThi ? 0 : 1, nd: q0.nd, o: q0.opts, da: q0.da, lg: q0.lg, gy: "", img: q0.img }; khoa = deKhoa; }   // không có bản nhân → câu gốc: chỉ mở khi đề đã mở đáp án
  var phan = q0.phan, opts = (c.o || []).slice(), da = String(c.da || "").trim(), lg = khoa ? "" : (c.lg || "");
  if (phan === "I") {
    var di = "ABCD".indexOf(da.toUpperCase().charAt(0)); if (di < 0) di = 0;
    var perm = vipShuffle_(4); opts = perm.map(function (i) { return c.o[i]; }); da = "ABCD".charAt(perm.indexOf(di));
  }
  var tk = Utilities.getUuid().replace(/-/g, "").slice(0, 24);
  if (tln && c.tp) return kpCauTln_(p, ma, made, id, q0, c, ds, lan, tk);
  vipC_().put("kptk_" + tk, JSON.stringify({ ma: ma, made: made, id: id, lan: c.lan, phan: phan, da: da, lg: lg, khoa: khoa, o: phan === "I" ? opts : [] }), 21600);
  // bản 200: gửi kèm khoá chấm (mã hoá XOR theo tk) để máy em chấm NGAY. Bản 210: chưa mở đáp án → KHÔNG gửi khoá, máy chủ chấm, chỉ báo Đúng/Sai
  var keyDS = phan === "II" ? vipTF_(da) : [], keys3 = String(da).split(/[;|]/).map(function (x) { return x.trim(); }).filter(Boolean);
  var hien = phan === "II" ? keyDS.map(function (v, i) { return "abcd".charAt(i) + ") " + (v === "D" ? "Đúng" : "Sai"); }).join(" · ") : phan === "III" ? (keys3[0] || da) : da;
  var kk = khoa ? "" : kpMa_(JSON.stringify({ phan: phan, da: phan === "II" ? keyDS : da, keys: keys3, hien: hien, lg: lg }), tk);
  // bản 253: lan = số thứ tự máy em xin (để máy em đếm tiếp), so = bản thứ mấy trong bộ câu tương tự (để hiện "bản so/tong")
  return { ok: true, q: { phan: phan, nd: c.nd, opts: phan === "III" ? [] : opts, img: c.img || "", dang: q0.dang, gy: c.gy || "" }, tk: tk, tong: ds.length || 1, lan: lan, so: (ds.indexOf(c) + 1) || 1, kk: kk, khoa: khoa };
}
function kpMa_(str, tk) {   // UTF-8 → XOR theo tk → base64 (trình duyệt giải bằng kpGiai)
  var u = unescape(encodeURIComponent(str)), out = [];
  for (var i = 0; i < u.length; i++) out.push(((u.charCodeAt(i) ^ tk.charCodeAt(i % tk.length)) << 24) >> 24);
  return Utilities.base64Encode(out);
}
function kpTra_(p, ma) {
  var h = vipC_().get("kptk_" + String(p.tk || "").replace(/[^a-z0-9]/gi, "")), x = null; try { x = JSON.parse(h || "null"); } catch (err) { }
  if (!x) return { ok: false, error: "Câu này đã quá lâu – em bấm ☰ Danh sách lỗi sai rồi làm lại ải này nhé." };
  if (x.ma !== ma) return { ok: false, error: "Câu này không thuộc mã số của em." };
  var a = p.ans, dung = false, hien = x.da, tl = "";
  if (x.kieu) { var r9 = kpChamTln_(x, a); dung = r9.dung; hien = r9.hien; tl = r9.tl; }
  else if (x.phan === "I") { tl = String(a || "").toUpperCase().charAt(0); dung = tl === x.da; }
  else if (x.phan === "II") {
    var key = vipTF_(x.da), my = (Array.isArray(a) ? a : []).map(function (s) { return String(s || "").toUpperCase().replace("Đ", "D"); });
    dung = key.length === 4 && [0, 1, 2, 3].every(function (i) { return my[i] === key[i]; });
    hien = key.map(function (v, i) { return "abcd".charAt(i) + ") " + (v === "D" ? "Đúng" : "Sai"); }).join(" · "); tl = my.join("");
  } else {
    tl = String(a || "").replace(/[|\n\r]/g, " ").trim().slice(0, 24); var n = vipNum_(tl);
    var keys = String(x.da).split(/[;|]/).map(function (s) { return s.trim(); }).filter(Boolean);
    dung = keys.some(function (kk) { var kn = vipNum_(kk); return kn !== null && n !== null ? Math.abs(kn - n) < 1e-9 : vipNorm_(kk) === vipNorm_(tl); });
    hien = keys[0] || x.da;
  }
  // bản 259: câu không ra số được (giữ trắc nghiệm / còn ý Đúng-Sai) phải đúng "can" bản LIÊN TIẾP mới qua ải; máy chủ tự đếm chuỗi
  var can = Math.max(1, +x.can || 1), chuoi = dung ? 1 : 0, qua = dung;
  if (can > 1) {
    var kc = "kpch259_" + ma + "_" + x.made + "_" + x.id;
    try { chuoi = dung ? (parseInt(vipC_().get(kc), 10) || 0) + 1 : 0; vipC_().put(kc, String(chuoi), 21600); } catch (err) { }
    qua = dung && chuoi >= can;
  }
  try {
    var ss = vipSS_(), sh = ss.getSheetByName(KP_TAB_LOG);
    if (!sh) { sh = ss.insertSheet(KP_TAB_LOG); sh.getRange(1, 1, 1, 7).setValues([["Thời gian", "Mã số", "Mã đề", "Câu", "Lần", "Kết quả", "Trả lời"]]).setFontWeight("bold"); sh.getRange("B:B").setNumberFormat("@"); }
    try { vipC_().remove("kpthu253_" + ma); } catch (err) { }   // bản 253: câu vừa làm tính ngay là "đã làm"
    sh.appendRow([vipNow_(), vipMaGhi_(ma), x.made, x.id, (x.lan ? "Nhân bản " + x.lan : "Câu gốc") + " · thử " + (parseInt(p.thu, 10) || 1) + (x.khoa ? " · chưa mở đáp án" : "") + (x.kieu ? " · " + KP_TLN_TEN[x.kieu] : ""), !dung ? "Sai" : qua ? "Đúng" : "Chuỗi đúng " + chuoi + "/" + can, vipSafe_(tl, 30)]);
  } catch (err) { console.error(err); }
  if (x.khoa) return { ok: true, dung: dung, qua: qua, chuoi: chuoi, can: can, khoa: true, da: "", lg: "", het: !dung && (parseInt(p.thu, 10) || 0) >= 10 };   // bản 210: chưa mở đáp án → chỉ báo Đúng / Sai
  return { ok: true, dung: dung, qua: qua, chuoi: chuoi, can: can, da: hien, lg: x.lg, het: !dung && (parseInt(p.thu, 10) || 0) >= 10 };
}
/* =====================================================================
   BẢN 259 (08/12/2026) – CHỮA CÂU SAI BẰNG TRẢ LỜI NGẮN (thầy chốt 08/12/2026)
   Trắc nghiệm / đúng sai bấm bừa vẫn trúng (1/4, 1/2; lại có 10 bản để bấm thử) → em qua ải mà không biết làm.
   Đề VIP MỚI (từ 08/12/2026) có thêm 3 cột ở tab "VIP – Câu nhân bản":
     P "TLN – đề"      Phần I : lời dẫn viết lại thành câu hỏi ra số ("=" = giữ nguyên lời dẫn cột E; "KHÔNG" = câu không ra số được)
                       Phần II: 4 câu hỏi ra số cho ý a, b, c, d, ngăn bởi "||" (ý nào "KHÔNG"/để trống → ý đó giữ Đúng/Sai)
     Q "TLN – đáp án"  Phần I : đáp số (nhiều cách viết ngăn bởi ";", ≤ 4 kí tự theo chuẩn TN THPT)
                       Phần II: 4 đáp số ngăn bởi "||" (ý "KHÔNG" để trống)
     R "TLN – lời giải" (tuỳ chọn) – không có thì dùng lời giải cột K.
   Luật qua ải: câu tự gõ đáp số → gõ ĐÚNG 1 bản là qua. Câu "KHÔNG" (giữ trắc nghiệm) hoặc Phần II còn ý Đúng/Sai
   → phải đúng 3 bản LIÊN TIẾP (bấm bừa chỉ còn ~1/64). Phần II chỉ hỏi lại những ý em làm sai.
   Đề VIP cũ (chưa có cột P) giữ nguyên cách cũ.
   ===================================================================== */
var KP_TLN_CAN = 3, KP_TLN_TEN = { tln: "trả lời ngắn", tn3: "trắc nghiệm 3 bản liên tiếp", ds: "đúng sai → trả lời ngắn" };
function kpKhong_(s) { var t = String(s || "").trim(); return !t || vipNorm_(t).replace(/[^a-z]/g, "") === "khong"; }
function kpKeys_(s) { return String(s || "").split(";").map(function (x) { return x.trim(); }).filter(Boolean); }
function kpNum_(s) {   // số thập phân (dấu phẩy / chấm) hoặc phân số a/b
  s = String(s == null ? "" : s).trim().replace(/\s/g, "").replace(/[−–]/g, "-");
  var m = /^([-+]?\d+)\/(\d+)$/.exec(s); if (m && +m[2]) return +m[1] / +m[2];
  return vipNum_(s);
}
function kpKhop_(keys, a) {
  var n = kpNum_(a);
  return keys.some(function (k) { var kn = kpNum_(k); return kn !== null && n !== null ? Math.abs(kn - n) < 1e-9 : vipNorm_(k).replace(/\s/g, "") === vipNorm_(a).replace(/\s/g, ""); });
}
function kpCauTln_(p, ma, made, id, q0, c, ds, lan, tk) {
  var phan = q0.phan, lg = c.tl || c.lg || "", so = (ds.indexOf(c) + 1) || 1, x, q, kk, ml = 4;
  if (phan === "I" && kpKhong_(c.tp)) {                                      // không ra số được → giữ trắc nghiệm, đúng 3 bản liên tiếp
    var di = "ABCD".indexOf(String(c.da || "").toUpperCase().charAt(0)); if (di < 0) di = 0;
    var perm = vipShuffle_(4), opts = perm.map(function (i) { return c.o[i]; }), da = "ABCD".charAt(perm.indexOf(di));
    x = { kieu: "tn3", da: da, can: KP_TLN_CAN };
    q = { phan: "I", kieu: "tn3", nd: c.nd, opts: opts };
    kk = { phan: "I", kieu: "tn3", da: da, hien: da, can: KP_TLN_CAN };
  } else if (phan === "I") {                                                 // tự gõ đáp số
    var keys = kpKeys_(c.tq); keys.forEach(function (k) { ml = Math.max(ml, k.length); });
    x = { kieu: "tln", keys: keys, can: 1 };
    q = { phan: "I", kieu: "tln", nd: c.tp === "=" ? c.nd : kpGhepDe_(c.nd, c.tp), opts: [] };
    kk = { phan: "I", kieu: "tln", keys: keys, hien: keys[0] || "", can: 1 };
  } else {                                                                   // Phần II: chỉ hỏi lại các ý em làm sai
    var tp = c.tp.split("||"), tq = String(c.tq || "").split("||"), tf = vipTF_(c.da);
    var y = String(p.y || "").split(",").map(function (v) { return parseInt(v, 10); }).filter(function (v) { return v >= 0 && v <= 3; });
    if (!y.length) y = [0, 1, 2, 3];
    var ys = y.map(function (i) {
      var t = String(tp[i] || "").trim();
      if (kpKhong_(t) || !kpKeys_(tq[i]).length) return { i: i, loai: "ds", nd: c.o[i] || "", da: tf[i] || "" };
      var k2 = kpKeys_(tq[i]); k2.forEach(function (k) { ml = Math.max(ml, k.length); });
      return { i: i, loai: "so", nd: t === "=" ? (c.o[i] || "") : t, keys: k2 };
    });
    var can = ys.some(function (v) { return v.loai === "ds"; }) ? KP_TLN_CAN : 1;
    var hien = ys.map(function (v) { return "abcd".charAt(v.i) + ") " + (v.loai === "so" ? v.keys[0] : v.da === "D" ? "Đúng" : "Sai"); }).join(" · ");
    x = { kieu: "ds", ys: ys, can: can };
    q = { phan: "II", kieu: "ds", nd: c.nd, opts: [], ys: ys.map(function (v) { return { i: v.i, loai: v.loai, nd: v.nd }; }) };
    kk = { phan: "II", kieu: "ds", ys: ys.map(function (v) { return { i: v.i, loai: v.loai, keys: v.keys || [], da: v.da || "" }; }), hien: hien, can: can };
  }
  x.ma = ma; x.made = made; x.id = id; x.lan = c.lan; x.phan = phan; x.lg = lg; x.khoa = false; x.hien = kk.hien;
  vipC_().put("kptk_" + tk, JSON.stringify(x), 21600);
  kk.lg = lg;
  q.img = c.img || ""; q.dang = q0.dang; q.gy = c.gy || ""; q.can = x.can; q.ml = ml;
  return { ok: true, q: q, tk: tk, tong: ds.length || 1, lan: lan, so: so, kk: kpMa_(JSON.stringify(kk), tk), khoa: false };
}
/* bản 379 (12/12/2026): cột P "TLN – đề" nhiều câu chỉ ghi CÂU HỎI (vd "Tính diện tích $S$ của tam giác $ABC$.") mà không chép lại dữ kiện
   → học sinh thấy đề thiếu dữ liệu (VIP22 Câu I.7). Nếu câu hỏi TLN không tự chứa dữ kiện thì ghép: dữ kiện của lời dẫn (cột E) + câu hỏi TLN.
   Lời dẫn trắc nghiệm thường kết thúc bằng mệnh đề hỏi dở ("… bằng", "… là") → bỏ mệnh đề hỏi đó nếu nó không chứa số liệu. */
function kpGhepDe_(nd, tp) {
  nd = String(nd || "").trim(); tp = String(tp || "").trim();
  if (!nd) return tp; if (!tp) return nd;
  var gon = function (x) { return String(x).replace(/\s+/g, ""); };
  var toks = function (x) { var o = (x.match(/\$[^$]+\$/g) || []).map(gon); x.replace(/\$[^$]*\$/g, " ").replace(/\d+(?:[.,]\d+)?/g, function (m) { o.push(m); return m; }); return o; };
  var dl = toks(nd), tg = gon(tp), co = dl.filter(function (t) { return tg.indexOf(t) >= 0; }).length;
  if (/^(cho|trong|mot|biet)\b/.test(vipNorm_(tp)) || !dl.length || co >= 0.6 * dl.length) return tp;   // câu TLN đã tự đủ dữ kiện
  var lead = nd;
  if (!/[.?!:]\s*$/.test(lead)) {   // bỏ mệnh đề hỏi dở cuối lời dẫn ("… bằng", "… là")
    var m = /^([\s\S]*[.;:!?])\s+([^.;:!?]*)$/.exec(lead);
    if (m && m[1].trim().length > 15 && !/[\d=<>]|\\(?:frac|dfrac|sqrt|widehat|vec|overrightarrow)/.test(m[2])) lead = m[1].trim();   // mệnh đề hỏi chỉ có tên điểm / kí hiệu ($S$, $ABC$) thì bỏ
  }
  return lead + (/[.?!:]$/.test(lead) ? " " : ". ") + tp;
}
function kpChamTln_(x, a) {
  if (x.kieu === "tn3") { var t = String(a || "").toUpperCase().charAt(0); return { dung: t === x.da, hien: x.da, tl: t }; }
  if (x.kieu === "tln") { var s = String(a || "").replace(/[|\n\r]/g, " ").trim().slice(0, 24); return { dung: kpKhop_(x.keys || [], s), hien: x.hien, tl: s }; }
  var m = a && typeof a === "object" ? a : {}, tl = [];
  var dung = (x.ys || []).every(function (v) {
    var g = String(m[v.i] == null ? "" : m[v.i]).trim().slice(0, 24); tl.push("abcd".charAt(v.i) + ":" + g);
    return v.loai === "so" ? kpKhop_(v.keys || [], g) : g.toUpperCase().replace("Đ", "D").charAt(0) === v.da;
  });
  return { dung: dung, hien: x.hien, tl: tl.join(" ") };
}

/* =====================================================================
   BẢN 257 (08/12/2026) – MÁY CHỦ TỰ GHÉP PHIẾU + ĐÁP ÁN BTVN, TỰ CẬP NHẬT SHEET BÁO CÁO CẢ LỚP (thầy chốt 08/12/2026)
   Trước: phiếu do MÁY HỌC SINH ghép ngầm sau khi nộp (em đóng trang / tắt màn hình là mất), đáp án chỉ ghép khi
   thầy / trợ giảng bấm "📥 TẢI BTVN CẢ LỚP". Nay máy chủ tự làm hết, không cần ai bấm:
   • Em nộp bài (DeVIP gọi btDanhDau_) → trong khoảng 1 phút, trình kích hoạt btTuDong (mỗi phút) tự:
       chốt bộ câu (em đã nộp ĐỦ mọi phần) → ghép PHIẾU (nếu máy em chưa ghép) + ĐÁP ÁN phiếu ngay trên máy chủ
       (pdf-lib + fontkit + btvn.js tải từ toanthayphung.vn, chạy trong Apps Script) → lưu Drive, ghi tab "VIP – Phiếu BTVN"
       → cập nhật Sheet "ĐỀ + ĐÁP ÁN BTVN + BÁO CÁO CẢ LỚP" của bộ đó (có điểm em vừa nộp).
   • App Giáo viên → Trợ giảng đọc cùng tab nên link phiếu + đáp án hiện luôn.
   • Lưới an toàn: cứ 30 phút quét lại mọi bài nộp trong 10 ngày gần nhất, em nào thiếu phiếu / đáp án thì ghép bù.
   • Máy học sinh vẫn ghép phiếu như cũ (em thấy phiếu ngay); máy chủ thấy đã có phiếu thì chỉ ghép đáp án.
   Cài: chạy hàm  btCaiTuDong  1 lần (máy chủ cũng tự cài lại nếu thiếu, kiểm tra 6 giờ / lần khi có em nộp bài).
   Thử: chạy hàm  btThuTuDong  → nhật ký ghi từng em đã ghép + thời gian.
   ===================================================================== */
var BT_TD = { HAM: "btTuDong", MAX_MS: 4.5 * 60 * 1000, QUET_PHUT: 30, NGAY: 10, V: "259" };
var BT_LIB_ = null;
function btDanhDau_(made) {                               // DeVIP gọi ngay sau khi lưu 1 bài nộp (nhanh, không lỗi ra ngoài)
  try {
    var C = vipC_(); C.put("bt_can", "1", 21600);
    var moi = {}; try { moi = JSON.parse(C.get("bt_bo_moi") || "{}") || {}; } catch (err) { }
    if (made) { moi[vipMade_(made)] = 1; C.put("bt_bo_moi", JSON.stringify(moi), 21600); }
    if (!C.get("bt_trig")) { C.put("bt_trig", "1", 21600); btCaiTuDong_(false); }
  } catch (err) { console.error("btDanhDau_: " + err); }
}
function btCaiTuDong_(lam) {
  var co = ScriptApp.getProjectTriggers().filter(function (t) { return t.getHandlerFunction() === BT_TD.HAM; });
  if (lam && co.length > 1) co.slice(1).forEach(function (t) { ScriptApp.deleteTrigger(t); });
  if (!co.length) ScriptApp.newTrigger(BT_TD.HAM).timeBased().everyMinutes(1).create();
  return co.length ? "đã có" : "vừa cài";
}
function btCaiTuDong() { console.log("Trình kích hoạt tự ghép BTVN (mỗi phút): " + btCaiTuDong_(true)); vipC_().put("bt_can", "1", 21600); }
/* trình kích hoạt mỗi phút: không có việc thì thoát ngay (gần như không tốn thời gian chạy) */
async function btTuDong() {
  var C = vipC_();
  if (!C.get("bt_can") && C.get("bt_quet")) return;
  if (C.get("bt_chay")) return;                            // lượt trước còn đang chạy
  C.put("bt_chay", "1", 330);
  try { await btTuGhep_(null); } catch (err) { console.error("btTuDong: " + (err && err.stack || err)); }
  finally { C.remove("bt_chay"); }
}
async function btThuTuDong() { vipC_().remove("bt_chay"); var r = await btTuGhep_(null); console.log(JSON.stringify(r)); return r; }

/* ---------- thư viện ghép PDF (cùng tệp trình duyệt dùng) ---------- */
function btTai_(path, chu) {
  var r = UrlFetchApp.fetch(VIP_WEB + path + (path.indexOf("?") < 0 ? "?" : "&") + "v=" + BT_TD.V, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error("Không tải được " + path + " (HTTP " + r.getResponseCode() + ")");
  return chu ? r.getContentText("UTF-8") : new Uint8Array(r.getContent());
}
function btLib_() {
  if (BT_LIB_) return BT_LIB_;
  var g = {}, shim = "var setTimeout = function (f) { Promise.resolve().then(f); return 0; }, clearTimeout = function () {}, window, self, module, exports, define;\n";
  var L = new Function(shim + btTai_("/assets/vendor/pdf-lib.min.js", 1) + "\n;" + btTai_("/assets/vendor/fontkit.umd.min.js", 1) + "\n;return { PDFLib: this.PDFLib, fontkit: this.fontkit };").call(g);
  var B = new Function("var window, module;\n" + btTai_("/assets/btvn/btvn.js", 1) + "\n;return globalThis.BTVN;").call(g);
  if (!L.PDFLib || !L.fontkit || !B) throw new Error("Thư viện ghép phiếu chưa nạp được.");
  BT_LIB_ = { PDFLib: L.PDFLib, fontkit: L.fontkit, BTVN: B, fonts: { b: btTai_("/assets/btvn/termes-bold.ttf"), bi: btTai_("/assets/btvn/termes-bolditalic.ttf"), i: btTai_("/assets/btvn/termes-italic.ttf"), r: btTai_("/assets/btvn/termes-regular.ttf") },
    tpl: btTai_("/assets/btvn/mau-trang.pdf?v=220"), nguon: {}, da: {}, vui: null };
  try { BT_LIB_.vui = JSON.parse(btTai_("/assets/btvn/vui.json", 1)); } catch (err) { console.error("vui.json: " + err); }   // bản 259: trẻ hoá phiếu
  return BT_LIB_;
}
function btNguonPdf_(tk) {
  var X = btLib_(); if (X.nguon[tk]) return X.nguon[tk];
  return (X.nguon[tk] = { map: JSON.parse(btTai_("/btvn/" + tk + "/map.json", 1)), de: btTai_("/btvn/" + tk + "/de.pdf"), head: btTai_("/btvn/" + tk + "/head.pdf") });
}
function btNguonDa_(tkDa) {
  var X = btLib_(); if (X.da[tkDa]) return X.da[tkDa];
  return (X.da[tkDa] = { lg: JSON.parse(btTai_("/btvn/" + tkDa + "/map_lg.json", 1)).lg, da: btTai_("/btvn/" + tkDa + "/dapan.pdf") });
}
async function btGhepPdf_(c, hs, tenBo, kieu) {           // c = bộ câu đã chốt; kieu "de" | "da"
  var X = btLib_(), n = btNguonPdf_(c.tk), map = n.map, manh = n.de;
  if (kieu === "da") { var d = btNguonDa_(c.tkDa); map = Object.assign({}, n.map, { lg: d.lg }); manh = d.da; }
  var r = await X.BTVN.tao({ PDFLib: X.PDFLib, fontkit: X.fontkit, fonts: X.fonts, tpl: X.tpl, manh: manh, head: n.head, map: map, chon: c.chon, kieu: kieu,
    hs: { ten: hs.ten, ma: hs.ma }, ngay: c.ngay, ten: map.ten || {}, boTen: tenBo, vui: X.vui });
  var a = new Array(r.pdf.length); for (var i = 0; i < r.pdf.length; i++) a[i] = r.pdf[i] > 127 ? r.pdf[i] - 256 : r.pdf[i];
  return { b64: Utilities.base64Encode(a), trang: r.trang, so: r.so };
}

/* ---------- việc chính: tìm em thiếu phiếu / đáp án → ghép → lưu → cập nhật Sheet ---------- */
async function btTuGhep_(chiBo) {
  var C = vipC_(), t0 = Date.now(), quetDay = !C.get("bt_quet");
  var moi = {}; try { moi = JSON.parse(C.get("bt_bo_moi") || "{}") || {}; } catch (err) { }
  C.remove("bt_can"); C.remove("bt_bo_moi");
  var all = vipAll_(), ng = btNguonAll_(), han = Date.now() - BT_TD.NGAY * 864e5, sua = {}, kq = { ghep: [], loi: [], sheet: [], con: 0 };
  // các (bộ, mã số) có bài nộp gần đây
  var nhom = {}, daNop = {}, bai = vipBaiAll_("");
  bai.forEach(function (b) { daNop[b.ma + "|" + b.made] = 1; });
  bai.forEach(function (b) {
    if (btLuc_(b.t) < han) return;
    var bo = btBo_(all, b.made); if (!bo || !ng[bo.goc] || (chiBo && bo.goc !== chiBo)) return;
    if (!quetDay && !moi[b.made] && !moi[bo.goc]) return;    // không phải lượt quét đầy đủ: chỉ xét bộ vừa có bài nộp
    var o = nhom[bo.goc] || (nhom[bo.goc] = { bo: bo, hs: {} }); (o.hs[b.ma] = o.hs[b.ma] || {})[b.made] = 1;
  });
  Object.keys(moi).forEach(function (m) { var bo = btBo_(all, m); if (bo && ng[bo.goc]) sua[bo.goc] = 1; });   // bộ vừa có bài nộp → Sheet cập nhật điểm
  var ps = btPhieuAll_();
  for (var goc in nhom) {
    var bo = nhom[goc].bo, n = ng[goc];
    for (var ma in nhom[goc].hs) {
      if (Date.now() - t0 > BT_TD.MAX_MS) { kq.con++; continue; }
      if (!bo.ds.every(function (m) { return daNop[ma + "|" + m]; })) continue;   // chưa nộp đủ các phần
      var x = ps.filter(function (r) { return r.bo === goc && r.ma === ma && r.link; }).pop() || null;
      if (x && (x.linkDa || !n.tokenDa)) continue;          // đã đủ phiếu + đáp án
      try {
        var r = btChot_(all, bo, ma, n); if (r.busy) { kq.con++; continue; } if (!r.c) continue;
        var c = r.c; c.tkDa = c.tkDa || n.tokenDa;
        var hs = vipHs_(ma); if (!hs) continue; hs.ma = ma;
        var tenBo = n.ten || (all[goc] || {}).ten || goc, de = null, da = null, t1 = Date.now();
        if (!x) de = await btGhepPdf_(c, hs, tenBo, "de");
        if (c.tkDa) { try { da = await btGhepPdf_(c, hs, tenBo, "da"); } catch (err) { kq.loi.push(ma + " (đáp án): " + err.message); } }
        var p = { ma: ma, made: goc, pdfDa: da ? da.b64 : "" };
        if (de) { p.pdf = de.b64; p.ghi = "Điểm " + String(c.diem).replace(".", ",") + (c.gioi ? " · phiếu 9–10" : "") + " · " + de.so + " bài · máy chủ ghép"; }
        var s = btLuu_(p, true);
        if (s && s.busy) { Utilities.sleep(3000); s = btLuu_(p, true); }
        if (!s || !s.ok) { kq.loi.push(ma + ": " + ((s && s.error) || "chưa lưu được")); continue; }
        kq.ghep.push(goc + " " + ma + (de ? " phiếu" : "") + (da ? " + đáp án" : "") + " (" + Math.round((Date.now() - t1) / 1000) + " giây)");
        sua[goc] = 1;
      } catch (err) { kq.loi.push(ma + ": " + (err && err.message || err)); }
    }
  }
  if (kq.con) C.put("bt_can", "1", 21600);                  // còn việc → phút sau làm tiếp
  if (quetDay) C.put("bt_quet", "1", BT_TD.QUET_PHUT * 60);
  var lai = {};                                            // Sheet chưa cập nhật được (máy chủ bận) → phút sau làm lại
  for (var g in sua) {
    try { var j = btSheet_({ made: g }); if (j && j.ok) kq.sheet.push(g); else lai[g] = 1; }
    catch (err) { lai[g] = 1; kq.loi.push("Sheet " + g + ": " + err.message); }
  }
  if (Object.keys(lai).length) { C.put("bt_can", "1", 21600); C.put("bt_bo_moi", JSON.stringify(lai), 21600); }
  if (kq.ghep.length || kq.loi.length) console.log("Tự ghép BTVN: " + JSON.stringify(kq));
  return kq;
}
