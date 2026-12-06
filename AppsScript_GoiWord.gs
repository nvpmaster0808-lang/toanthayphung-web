/* =====================================================================
   GÓI "SỞ HỮU TOÀN BỘ FILE WORD – 500K/NĂM" – toanthayphung.vn
   Soạn cho Th.S Nguyễn Văn Phùng – 27/11/2026 · BẢN 10 (01/12/2026)
   BẢN 10: NÚT TẢI WORD GHÉP THEO THƯ MỤC DRIVE CỦA BÀI (không theo tên bài) → đổi tên bài bao nhiêu lần cũng không mất nút.
     Lỗi cũ: 28/11 đổi tên đồng bộ 537 bài → 526 bài mất danh sách file Word (cột H trống) dù file vẫn trong kho.
     Nhật ký "_Kho Word – đã chép" có thêm cột F "Thư mục bài"; bài cũ được tra qua tab "Đường dẫn cũ" (tên cũ ↔ link Drive).
     Bài mà thư mục không có file Word: tự tìm file .docx cùng tên với file PDF của bài ở chỗ khác trên Drive rồi chép vào kho.
     Chặn lỗi CHÉP LẶP (bản trong kho bị chép tiếp thành bản mới – 411 bản thừa, riêng Đề thi thử số 14 bị chép 218 lần):
     file đã là bản trong kho thì không chép nữa; GW_caiDat dọn các bản thừa vào Thùng rác (khôi phục được trong 30 ngày).
   Nâng cấp: dán đè cả file → Lưu → chạy GW_caiDat 1 lần (tự ghép lại nút cho mọi bài + chép bù file thiếu).
   BẢN 9: KHÔNG CÒN CHIA SẺ CẢ KHO WORD cho thành viên. Thành viên vào bài nào trên web thì tải Word bài đó
   (nút ⬇ Đề / Đáp án / Dãn dòng / Tải cả bộ Word của bài), đăng nhập chỉ bằng Gmail – máy chủ App Giáo viên kiểm tra
   Gmail (tab ThanhVien hoặc tab này đã tích "Đã nhận tiền", còn hạn) rồi gửi file. Kho Word chỉ thầy mở được.
   Nâng cấp: dán đè cả file → Lưu → chạy GW_caiDat 1 lần (tự gỡ mọi quyền xem kho đã chia sẻ trước đây).
   ---------------------------------------------------------------------
   CÀI ĐẶT (làm 1 lần, khoảng 3 phút):
     1) Mở Google Sheet "Danh sách tài liệu web" → Tiện ích mở rộng → Apps Script.
     2) Bấm dấu + cạnh "Tệp" → Tập lệnh → đặt tên GoiWord → xoá hết chữ có sẵn,
        dán TOÀN BỘ file này vào → bấm 💾 Lưu.
     3) Ở ô chọn hàm phía trên, chọn GW_caiDat → bấm ▶ Chạy → cấp quyền
        (Nâng cao → Đi tới… → Cho phép).
     4) Tải lại Google Sheet: trên thanh menu có thêm mục "👑 Gói Word".

   CÁCH DÙNG HẰNG NGÀY (thầy hoặc trợ giảng):
     - Khách đăng ký trên web → tự hiện 1 dòng mới ở tab "Thành viên Word"
       (trạng thái "Chờ chuyển khoản"), thầy nhận email báo.
     - Thấy tiền về (nội dung CK: WORD + SĐT) → tích ô "✅ Đã nhận tiền" ở dòng đó.
       Trong tối đa 10 phút: gói được kích hoạt (tải Word từng bài trên web + App Giáo viên), khách nhận
       email chào mừng, cột Ngày bắt đầu / Ngày hết hạn tự điền.
     - Khách mua trực tiếp qua Zalo: tự thêm 1 dòng (Họ tên, SĐT, Gmail, Số năm)
       rồi tích "Đã nhận tiền" là xong.
     - Gia hạn: thêm 1 dòng mới cùng Gmail, tích "Đã nhận tiền" → hạn được cộng
       nối tiếp, không mất ngày nào.
     - Muốn cắt quyền sớm: gõ "Huỷ" vào cột Trạng thái.
   TỰ ĐỘNG:
     - Mỗi 10 phút: chuyển đăng ký mới từ web sang, mở quyền cho người đã đóng tiền.
     - Mỗi ngày 7h: email nhắc gia hạn trước 7 ngày; đến hạn tự cắt quyền.
     - Mỗi giờ: chép file Word (.docx, *_WORD.zip) của các tài liệu trong tab "Tai lieu"
       vào kho: Toán <lớp> / <Tên tài liệu> / … (mỗi lần ~2 phút, quét dần cả danh sách).
     - BẢN 8: tối Chủ nhật 20h gửi thư tổng hợp tài liệu mới trong tuần (kèm Excel) cho thành viên
       còn hạn, gửi qua tài khoản Brevo riêng (không tốn lượt Gmail). Xem phần cuối file.
   NÂNG CẤP TỪ BẢN 7 LÊN BẢN 8: dán đè cả file → Lưu → chạy GW_caiDat 1 lần (cấp thêm quyền
   "kết nối dịch vụ bên ngoài" để gửi qua Brevo) → menu 👑 Gói Word → Cài khoá Brevo thư tuần.
   ===================================================================== */

const GW = {
  SHEET_ID: "1Q7EPeuyqbw7GeZ9M8q88-B_2MVRcw4pwR3m-_bnSGWI",
  TAB: "Thành viên Word",
  TAB_DK: "Đăng ký học",
  TAB_LOG: "_Kho Word – đã chép",
  KHO_ID: "1E3FRZsafEWpZwH6dELT3VE1_dRIHR74f",          // thư mục "KHO WORD THÀNH VIÊN – toanthayphung.vn"
  GIA_1_NAM: 500000,
  EMAIL_THAY: "nvpmaster0808@gmail.com",
  TEN_THAY: "Th.S Nguyễn Văn Phùng",
  ZALO: "0365.201.693",
  NHAC_TRUOC_NGAY: 7,
  // Không chép vào kho các file có tên (hoặc thư mục cha) chứa những chữ này (tài liệu nội bộ)
  BO_QUA: /bgo|vip|noi[ _-]?bo|rieng[ _-]?tu|ca[ _-]?nhan|tro[ _-]?giang/i,
  // File không đưa vào kho bán: file up web (có đáp án đề online), form, nháp
  KHONG_BAN: /up[ _-]?web|form[ _-]?de|~\$|^\./i
};
// Cột của tab "Thành viên Word" (đếm từ 1)
const GC = { TG: 1, TEN: 2, SDT: 3, GMAIL: 4, VAITRO: 5, NAM: 6, TIEN: 7, DADONG: 8, BATDAU: 9, HETHAN: 10, TT: 11, GHICHU: 12, NK: 13, KONHAN: 14 };
const GW_TT = { CHO: "Chờ chuyển khoản", DUNG: "Đang dùng", SAP: "Sắp hết hạn", HET: "Hết hạn", HUY: "Huỷ", GIAHAN: "Đã gia hạn (xem dòng mới)", LOI: "Lỗi" };

/* ------------------------------ cài đặt ------------------------------ */
function GW_goChiaSeKho() {                              // BẢN 9: gỡ mọi quyền xem / sửa kho Word (chỉ còn chủ kho)
  const kho = DriveApp.getFolderById(GW.KHO_ID), chu = (kho.getOwner() && kho.getOwner().getEmail() || "").toLowerCase(); let n = 0;
  kho.getViewers().concat(kho.getEditors()).forEach(u => { const g = (u.getEmail() || "").toLowerCase(); if (!g || g === chu || g === GW.EMAIL_THAY) return;
    try { kho.removeViewer(g); } catch (e) { } try { kho.removeEditor(g); } catch (e) { } n++; });
  try { kho.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) { }
  Logger.log("Đã gỡ quyền kho Word của " + n + " Gmail."); return n;
}
function GW_donBanChepLap() {                            // BẢN 10: bản thừa do chép lặp → Thùng rác + xoá dòng nhật ký (từ dưới lên)
  const ss = SpreadsheetApp.openById(GW.SHEET_ID), log = ss.getSheetByName(GW.TAB_LOG); if (!log || log.getLastRow() < 2) return 0;
  const L = log.getRange(2, 1, log.getLastRow() - 1, 4).getValues(), banKho = new Set(L.map(r => String(r[3]).trim()));
  const xoa = []; L.forEach((r, k) => { if (banKho.has(String(r[0]).trim())) xoa.push(k + 2); });
  let n = 0, t0 = Date.now();
  for (let i = xoa.length - 1; i >= 0; i--) {
    if (Date.now() - t0 > 4 * 60 * 1000) { Logger.log("Còn " + (i + 1) + " bản – chạy lại GW_donBanChepLap."); break; }
    const id = String(L[xoa[i] - 2][3]).trim();
    try { const f = DriveApp.getFileById(id); if (GW_trongKho_(f)) f.setTrashed(true); } catch (e) { }
    log.deleteRow(xoa[i]); n++;
  }
  Logger.log("Đã dọn " + n + " bản Word chép lặp vào Thùng rác."); return n;
}
function GW_caiDat() {
  try { GW_goChiaSeKho(); } catch (e) { Logger.log("gỡ chia sẻ kho: " + e); }
  try { GW_donBanChepLap(); } catch (e) { Logger.log("dọn bản lặp: " + e); }
  try { GW_capNhatNutTai(); } catch (e) { Logger.log("ghép nút Word: " + e); }        // BẢN 10: ghép lại nút tải Word cho mọi bài ngay
  const ss = SpreadsheetApp.openById(GW.SHEET_ID);
  ScriptApp.getProjectTriggers().forEach(t => { if (/^GW_/.test(t.getHandlerFunction())) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("GW_moi10Phut").timeBased().everyMinutes(10).create();
  ScriptApp.newTrigger("GW_hangNgay").timeBased().atHour(7).everyDays(1).inTimezone("Asia/Ho_Chi_Minh").create();
  ScriptApp.newTrigger("GW_dongBoKho").timeBased().everyHours(1).create();
  ScriptApp.newTrigger("GW_tinTuan").timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(GW_TIN.GIO).inTimezone("Asia/Ho_Chi_Minh").create();
  ScriptApp.newTrigger("GW_menu").forSpreadsheet(ss).onOpen().create();
  GW_tab_();
  GW_moi10Phut();
  SpreadsheetApp.getActive() && GW_menu();
  GW_ttTab_();
  Logger.log("Đã cài xong Gói Word (bản 8c). Kho: https://drive.google.com/drive/folders/" + GW.KHO_ID +
    " · Thư tuần: tối Chủ nhật " + GW_TIN.GIO + "h · Brevo thư tuần: " + ((c => !c ? "CHƯA ĐỌC ĐƯỢC KHOÁ (tab Brevo file Pass đề VIP)" : c.rieng ? "khoá riêng" : "dùng chung khoá đề VIP, chừa " + GW_TIN.CHUA_VIP + " lượt cho đề VIP")(GW_brevo_())));
}
function GW_menu() {
  try {
    SpreadsheetApp.getUi().createMenu("👑 Gói Word")
      .addItem("Xử lý ngay (mở quyền / chuyển đăng ký mới)", "GW_moi10Phut")
      .addItem("Kiểm tra hạn + gửi nhắc ngay", "GW_hangNgay")
      .addItem("Chép file Word mới vào kho ngay", "GW_dongBoKho")
      .addItem("Cập nhật nút tải Word trên web", "GW_capNhatNutTai")
      .addSeparator()
      .addItem("📬 Cài khoá Brevo riêng cho thư tuần (khi mở tài khoản thứ 2)", "GW_caiBrevo")
      .addItem("📬 Gửi thử thư tuần về Gmail thầy", "GW_thuTinTuan")
      .addItem("📬 Gửi thư tuần ngay cho thành viên", "GW_tinTuanNgay")
      .addSeparator()
      .addItem("Mở kho Word", "GW_moKho")
      .addItem("Thống kê gói Word", "GW_thongKe")
      .addToUi();
  } catch (e) { }
}
function GW_moKho() {
  const url = "https://drive.google.com/drive/folders/" + GW.KHO_ID;
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(`<p style="font-family:Arial"><a href="${url}" target="_blank">Bấm để mở kho Word</a></p>`).setWidth(300).setHeight(80), "Kho Word");
}
function GW_tab_() {
  const ss = SpreadsheetApp.openById(GW.SHEET_ID);
  let sh = ss.getSheetByName(GW.TAB);
  if (!sh) {
    sh = ss.insertSheet(GW.TAB);
    sh.getRange(1, 1, 1, 13).setValues([["Thời gian đăng ký", "Họ tên", "SĐT / Zalo", "Gmail", "Vai trò", "Số năm", "Số tiền (đ)", "✅ Đã nhận tiền", "Ngày bắt đầu", "Ngày hết hạn", "Trạng thái", "Ghi chú", "Nhật ký tự động"]]);
    sh.setFrozenRows(1);
    sh.getRange(2, GC.DADONG, 999, 1).insertCheckboxes();
  }
  if (sh.getMaxColumns() < GC.KONHAN) sh.insertColumnsAfter(sh.getMaxColumns(), GC.KONHAN - sh.getMaxColumns());   // tab cũ chỉ có 13 cột (A–M)
  if (!String(sh.getRange(1, GC.KONHAN).getValue()).trim()) {   // bản 8: cột N – thành viên không muốn nhận thư tuần
    sh.getRange(1, GC.KONHAN).setValue("🔕 Không nhận tin tuần");
    sh.getRange(2, GC.KONHAN, Math.max(sh.getMaxRows() - 1, 1), 1).insertCheckboxes();
  }
  return sh;
}

/* ------------------------------ tiện ích ------------------------------ */
const GW_tz = () => "Asia/Ho_Chi_Minh";
const GW_fmt = d => Utilities.formatDate(d, GW_tz(), "dd/MM/yyyy");
const GW_now = () => Utilities.formatDate(new Date(), GW_tz(), "dd/MM/yyyy HH:mm");
function GW_ngay_(v) {
  if (v instanceof Date) return v;
  const m = String(v || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
}
function GW_congNam_(d, n) { const x = new Date(d.getTime()); x.setFullYear(x.getFullYear() + n); return x; }
function GW_homNay_() { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function GW_gmail_(s) { return String(s || "").trim().toLowerCase().replace(/\s+/g, ""); }
// Dòng trống đầu tiên (xét cột Họ tên, SĐT, Gmail – cột ô tích không tính)
function GW_dongTrong_(sh) {
  const n = Math.max(sh.getLastRow(), 1), v = sh.getRange(1, 2, n, 3).getValues();
  let last = 1; v.forEach((x, i) => { if (x.join("").trim()) last = i + 1; });
  if (last + 1 > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 100);
  return last + 1;
}
function GW_log_(sh, r, msg) {
  const c = sh.getRange(r, GC.NK), old = String(c.getValue() || "");
  c.setValue((GW_now() + " · " + msg + (old ? "\n" + old : "")).slice(0, 2000));
}
function GW_giaTien_(nam) { nam = Math.max(1, +nam || 1); const giam = [0, 0, 0.10, 0.20]; let t = 0; for (let i = 1; i <= nam; i++) t += GW.GIA_1_NAM * (1 - (giam[i] != null ? giam[i] : 0.2)); return t; }
function GW_khoaTrung_(f) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;
  try { f(); } finally { lock.releaseLock(); }
}

/* ------------------------- chạy mỗi 10 phút ------------------------- */
function GW_moi10Phut() { GW_khoaTrung_(() => { GW_layDangKyWeb_(); GW_moQuyen_(); }); }

// Đăng ký từ web (form gửi vào tab "Đăng ký học" với Khóa học "SỞ HỮU FILE WORD…") → sang tab Thành viên Word
function GW_layDangKyWeb_() {
  const ss = SpreadsheetApp.openById(GW.SHEET_ID), dk = ss.getSheetByName(GW.TAB_DK), sh = GW_tab_();
  if (!dk || dk.getLastRow() < 2) return;
  const head = dk.getRange(1, 1, 1, dk.getLastColumn()).getValues()[0].map(String);
  const col = k => head.findIndex(h => h.normalize("NFC").toLowerCase().indexOf(k.normalize("NFC")) >= 0);
  const cTG = col("thời gian"), cTen = col("họ tên"), cSdt = col("sđt"), cKh = col("khóa học"), cGc = col("ghi chú"), cTT = col("trạng thái");
  if (cKh < 0 || cTT < 0) return;
  const data = dk.getRange(2, 1, dk.getLastRow() - 1, head.length).getValues();
  data.forEach((row, i) => {
    if (!/file word/i.test(String(row[cKh])) || String(row[cTT]).trim() !== "Mới") return;
    const gc = String(row[cGc] || "");
    const gmail = GW_gmail_((gc.match(/Gmail:\s*([^|\s]+)/i) || [])[1]);
    const vaitro = ((gc.match(/Vai trò:\s*([^|]+)/i) || [])[1] || "").trim();
    const nam = +((gc.match(/Số năm:\s*(\d)/i) || [])[1] || 1);
    const r = GW_dongTrong_(sh);
    sh.getRange(r, 1, 1, 13).setValues([[row[cTG] || GW_now(), row[cTen], "'" + String(row[cSdt]).replace(/^'/, ""), gmail, vaitro, nam, GW_giaTien_(nam), false, "", "", GW_TT.CHO, "Đăng ký từ web", GW_now() + " · nhận đăng ký từ web"]]);
    sh.getRange(r, GC.DADONG).insertCheckboxes();
    dk.getRange(i + 2, cTT + 1).setValue("Đã chuyển sang tab Thành viên Word");
  });
}

// Mở quyền cho các dòng đã tích "Đã nhận tiền" mà chưa có ngày bắt đầu; xử lý "Huỷ"
function GW_moQuyen_() {
  const sh = GW_tab_(), n = sh.getLastRow() - 1;
  if (n < 1) return;
  const kho = DriveApp.getFolderById(GW.KHO_ID);
  const rows = sh.getRange(2, 1, n, 13).getValues();
  rows.forEach((row, i) => {
    const r = i + 2, tt = String(row[GC.TT - 1]).trim(), gmail = GW_gmail_(row[GC.GMAIL - 1]);
    if (/^huỷ$|^hủy$/i.test(tt) && !/đã cắt/.test(String(row[GC.NK - 1]))) {
      if (gmail && !GW_conDongKhacDangDung_(rows, i, gmail)) GW_catQuyen_(kho, gmail);
      GW_log_(sh, r, "đã cắt quyền (thầy huỷ)"); return;
    }
    if (row[GC.DADONG - 1] !== true || row[GC.BATDAU - 1] || !(String(row[GC.TEN - 1]) + gmail).trim()) return;
    if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(gmail)) { sh.getRange(r, GC.TT).setValue(GW_TT.LOI + ": Gmail không hợp lệ"); return; }
    const nam = Math.max(1, +row[GC.NAM - 1] || 1);
    // Gia hạn: nếu Gmail đang còn hạn ở dòng khác → nối tiếp từ ngày hết hạn cũ
    let batDau = GW_homNay_(), dongCu = -1;
    rows.forEach((x, j) => {
      if (j === i || GW_gmail_(x[GC.GMAIL - 1]) !== gmail) return;
      const hh = GW_ngay_(x[GC.HETHAN - 1]), t = String(x[GC.TT - 1]);
      if (hh && hh >= batDau && /Đang dùng|Sắp hết hạn/.test(t)) { batDau = hh; dongCu = j; }
    });
    const hetHan = GW_congNam_(batDau, nam);
    // BẢN 9: không chia sẻ kho – máy chủ App Giáo viên tự nhận Gmail đã đóng tiền ở tab này
    if (dongCu >= 0) { sh.getRange(dongCu + 2, GC.TT).setValue(GW_TT.GIAHAN); GW_log_(sh, dongCu + 2, "đã gia hạn ở dòng " + r); }
    if (!row[GC.TIEN - 1]) sh.getRange(r, GC.TIEN).setValue(GW_giaTien_(nam));
    sh.getRange(r, GC.BATDAU, 1, 3).setValues([[batDau, hetHan, GW_TT.DUNG]]);
    sh.getRange(r, GC.BATDAU, 1, 2).setNumberFormat("dd/MM/yyyy");
    GW_log_(sh, r, (dongCu >= 0 ? "gia hạn" : "kích hoạt") + " gói (tải Word từng bài + App) đến " + GW_fmt(hetHan));
    GW_guiMail_(gmail, row[GC.TEN - 1], hetHan, dongCu >= 0);
  });
}
function GW_conDongKhacDangDung_(rows, i, gmail) {
  return rows.some((x, j) => j !== i && GW_gmail_(x[GC.GMAIL - 1]) === gmail && /Đang dùng|Sắp hết hạn/.test(String(x[GC.TT - 1])));
}
function GW_catQuyen_(kho, gmail) { try { kho.removeViewer(gmail); } catch (e) { } }

/* ------------------------------ hằng ngày 7h ------------------------------ */
function GW_hangNgay() {
  GW_khoaTrung_(() => {
    const sh = GW_tab_(), n = sh.getLastRow() - 1;
    if (n < 1) return;
    const kho = DriveApp.getFolderById(GW.KHO_ID), today = GW_homNay_();
    const rows = sh.getRange(2, 1, n, 13).getValues();
    rows.forEach((row, i) => {
      const r = i + 2, tt = String(row[GC.TT - 1]), hh = GW_ngay_(row[GC.HETHAN - 1]), gmail = GW_gmail_(row[GC.GMAIL - 1]);
      if (!hh || !/Đang dùng|Sắp hết hạn/.test(tt)) return;
      const con = Math.round((hh - today) / 86400000);
      if (con <= 0) {
        if (!GW_conDongKhacDangDung_(rows, i, gmail)) GW_catQuyen_(kho, gmail);
        sh.getRange(r, GC.TT).setValue(GW_TT.HET); rows[i][GC.TT - 1] = GW_TT.HET;
        GW_log_(sh, r, "hết hạn – đã đóng quyền tải Word");
        GW_mail_(gmail, "Gói file Word toanthayphung.vn đã hết hạn",
          `<p>Chào ${row[GC.TEN - 1] || "thầy/cô"},</p><p>Gói <b>Sở hữu toàn bộ file Word</b> trên toanthayphung.vn đã hết hạn ngày <b>${GW_fmt(hh)}</b>. Quyền tải file Word trên web và App Giáo viên đã tạm đóng.</p><p>Để gia hạn, thầy/cô chuyển khoản với nội dung <b>WORD ${String(row[GC.SDT - 1]).replace(/^'/, "")}</b> hoặc nhắn Zalo ${GW.ZALO}. Gia hạn 2 năm giảm 10% năm thứ 2, 3 năm giảm 20% năm thứ 3.</p>`);
      } else if (con <= GW.NHAC_TRUOC_NGAY && !/Sắp hết hạn/.test(tt)) {
        sh.getRange(r, GC.TT).setValue(GW_TT.SAP);
        GW_log_(sh, r, "đã gửi email nhắc gia hạn (còn " + con + " ngày)");
        GW_mail_(gmail, "Gói file Word toanthayphung.vn sắp hết hạn",
          `<p>Chào ${row[GC.TEN - 1] || "thầy/cô"},</p><p>Gói <b>Sở hữu toàn bộ file Word</b> của thầy/cô còn <b>${con} ngày</b> (hết hạn ${GW_fmt(hh)}).</p><p>Gia hạn ngay để không bị gián đoạn: chuyển khoản <b>500.000đ</b> với nội dung <b>WORD ${String(row[GC.SDT - 1]).replace(/^'/, "")}</b> (thời hạn mới được cộng nối tiếp, không mất ngày nào), hoặc nhắn Zalo ${GW.ZALO}.</p>`);
      }
    });
    try { GW_guiTinTuan_(); } catch (e) { Logger.log("thư tuần: " + e); }   // bản 8: gửi tiếp thư tuần còn chờ (quá 280/ngày)
  });
}

/* ------------------------------ email ------------------------------ */
function GW_mail_(to, subject, body) {
  if (!to) return;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;border:3px double #c9a227;border-radius:12px;overflow:hidden">
    <div style="background:#0b1f3a;color:#f2cc59;padding:14px 18px;font-size:18px;font-weight:bold">👑 TOÁN THẦY PHÙNG · toanthayphung.vn</div>
    <div style="padding:16px 18px;color:#0b1f3a;line-height:1.6">${body}<p style="margin-top:18px">Trân trọng,<br><b>${GW.TEN_THAY}</b><br>Hotline/Zalo: ${GW.ZALO}</p></div></div>`;
  try { MailApp.sendEmail({ to, subject, htmlBody: html, name: "Toán Thầy Phùng", replyTo: GW.EMAIL_THAY }); } catch (e) { Logger.log("mail lỗi " + e); }
}
function GW_guiMail_(gmail, ten, hetHan, giaHan) {
  const web = "https://toanthayphung.vn", app = "https://toanthayphung.vn/app/";
  GW_mail_(gmail, giaHan ? "Đã gia hạn gói App Giáo viên + File Word – toanthayphung.vn" : "Chào mừng thành viên gói App Giáo viên + File Word – toanthayphung.vn",
    `<p>Chào ${ten || "thầy/cô"},</p><p>${giaHan ? "Thầy đã gia hạn" : "Thầy đã kích hoạt"} gói <b>Sở hữu App Giáo viên + File Word</b> cho Gmail <b>${gmail}</b>, sử dụng đến hết ngày <b>${GW_fmt(hetHan)}</b>.</p>
     <p style="text-align:center;margin:18px 0"><a href="${web}" style="background:#c9a227;color:#0b1f3a;padding:12px 22px;border-radius:999px;font-weight:bold;text-decoration:none">🌐 VÀO WEB TẢI WORD</a>
     &nbsp; <a href="${app}" style="background:#0b1f3a;color:#f2cc59;padding:12px 22px;border-radius:999px;font-weight:bold;text-decoration:none">📱 MỞ APP GIÁO VIÊN</a></p>
     <ul><li>Vào bài tài liệu nào trên toanthayphung.vn → khung <b>👑 File Word</b> → bấm <b>⬇ Đề / Đáp án / Dãn dòng</b> hoặc <b>Tải cả bộ Word của bài</b>.</li>
     <li>Lần đầu web hỏi Gmail: thầy/cô nhập <b>${gmail}</b> là tải được, App Giáo viên cũng tự đăng nhập theo. Không cần mật khẩu.</li>
     <li>Mỗi Gmail dùng tối đa 3 máy (máy tính, điện thoại, máy ở trường).</li></ul>
     <p>File chỉ dùng cho cá nhân thầy/cô và học sinh của mình, vui lòng không chia sẻ lại.</p>`);
  GW_mail_(GW.EMAIL_THAY, "[Gói Word] " + (giaHan ? "Gia hạn" : "Thành viên mới") + ": " + (ten || gmail), `<p>${ten || ""} – ${gmail} – đến ${GW_fmt(hetHan)}</p>`);
}

/* ------------------------- chép file Word vào kho ------------------------- */
function GW_lop_(name) {
  const s = String(name).replace(/[–-]/g, "_");
  const m = s.match(/(?:Toan|Toán|Lop|Lớp|HSG|L)[ _]?(1[0-2]|[6-9])(?!\d)/i);
  return m ? "Toán " + m[1] : "Khác";
}
function GW_thuMucCon_(kho, ten) { const it = kho.getFoldersByName(ten); return it.hasNext() ? it.next() : kho.createFolder(ten); }
// Lấy file Word (.docx, .doc, *_WORD.zip) trong thư mục tài liệu + thư mục con (vd "Word (riêng tư)"), sâu tối đa 2 cấp
function GW_fileWord_(folder, depth, out) {
  const files = folder.getFiles();
  while (files.hasNext()) {
    const f = files.next(), n = f.getName();
    if (GW.KHONG_BAN.test(n)) continue;
    if (/\.docx?$/i.test(n) || (/\.zip$/i.test(n) && /word/i.test(n))) out.push(f);
  }
  if (depth <= 0) return out;
  const subs = folder.getFolders();
  while (subs.hasNext()) { const d = subs.next(); if (!/h[ìi]nh|[ảa]nh|image|pdf/i.test(d.getName())) GW_fileWord_(d, depth - 1, out); }
  return out;
}
function GW_wordTheoPdf_(folder) {                      // BẢN 10: thư mục bài chỉ có PDF → tìm .docx cùng tên ở chỗ khác trên Drive
  const pdfs = [], out = [], seen = {};
  (function quet(d, depth) {
    const it = d.getFiles(); while (it.hasNext()) { const f = it.next(); if (/\.pdf$/i.test(f.getName())) pdfs.push(f.getName()); }
    if (depth > 0) { const sb = d.getFolders(); while (sb.hasNext()) quet(sb.next(), depth - 1); }
  })(folder, 1);
  pdfs.forEach(n => {
    const goc = n.replace(/\.pdf$/i, "").replace(/_khong_banner$/i, "").trim(); if (!goc || seen[goc]) return; seen[goc] = 1;
    try {
      const it = DriveApp.searchFiles('title = "' + goc.replace(/["\\]/g, "") + '.docx" and trashed = false');
      while (it.hasNext()) { const f = it.next(); if (!GW.KHONG_BAN.test(f.getName()) && !GW_trongKho_(f)) { out.push(f); break; } }
    } catch (e) { }
  });
  return out;
}
function GW_trongKho_(f) {
  try { let ps = [f.getParents()]; for (let k = 0; k < 4 && ps.length; k++) { const sau = []; for (const it of ps) while (it.hasNext()) { const p = it.next(); if (p.getId() === GW.KHO_ID) return true; sau.push(p.getParents()); } ps = sau; } } catch (e) { }
  return false;
}
/* Chép file Word của các tài liệu trên web (tab "Tai lieu") vào kho: KHO/Toán <lớp>/<Tên tài liệu>/…
   Mỗi lần chạy tối đa ~2 phút (giữ trong hạn mức 90 phút/ngày của Apps Script miễn phí):
   ưu tiên tài liệu đăng trong 3 ngày gần nhất, sau đó quét dần cả danh sách theo con trỏ, hết thì quay vòng. */
function GW_dongBoKho() { GW_khoaTrung_(() => GW_dongBoKho_(2 * 60 * 1000)); }
function GW_dongBoKho_(budget) {
  const t0 = Date.now(), ss = SpreadsheetApp.openById(GW.SHEET_ID), props = PropertiesService.getScriptProperties();
  let log = ss.getSheetByName(GW.TAB_LOG);
  if (!log) { log = ss.insertSheet(GW.TAB_LOG); log.appendRow(["ID file gốc", "Tên file", "Thư mục kho", "ID bản trong kho", "Thời gian", "Thư mục bài"]); log.hideSheet(); }
  if (String(log.getRange(1, 6).getValue()) !== "Thư mục bài") log.getRange(1, 6).setValue("Thư mục bài");
  const LG = log.getLastRow() > 1 ? log.getRange(2, 1, log.getLastRow() - 1, 4).getValues() : [];
  const done = new Set(LG.map(r => String(r[0]))), banKho = new Set(LG.map(r => String(r[3])));   // bản 10: bản trong kho không bao giờ là "file gốc"
  const tl = ss.getSheetByName("Tai lieu"); if (!tl || tl.getLastRow() < 2) return;
  const rows = tl.getRange(2, 1, tl.getLastRow() - 1, 6).getValues();
  const kho = DriveApp.getFolderById(GW.KHO_ID), lopDir = {}, them = [], today = GW_homNay_();
  const moi = [], n = rows.length;
  rows.forEach((r, i) => { const d = GW_ngay_(r[5]); if (d && (today - d) / 86400000 <= 3) moi.push(i); });
  let cur = +(props.getProperty("GW_CURSOR") || 0) % n;
  const order = moi.concat(Array.from({ length: n }, (_, k) => (cur + k) % n));
  const seen = new Set(); let lastDone = cur;
  for (const i of order) {
    if (Date.now() - t0 > budget) break;
    if (seen.has(i)) continue; seen.add(i);
    const [ten, lop, , , link] = rows[i];
    const m = String(link || "").match(/folders\/([\w-]{20,})/);
    if (m) {
      try {
        const thuMuc = DriveApp.getFolderById(m[1]);
        let tatCa = GW_fileWord_(thuMuc, 2, []);
        if (!tatCa.length && !props.getProperty("GW_PDF_" + m[1])) { tatCa = GW_wordTheoPdf_(thuMuc); props.setProperty("GW_PDF_" + m[1], "1"); }
        const files = tatCa.filter(f => !done.has(f.getId()) && !banKho.has(f.getId()) && !GW_trongKho_(f));
        if (files.length) {
          const tenLop = /^(6|7|8|9|10|11|12)$/.test(String(lop).trim()) ? "Toán " + String(lop).trim() : GW_lop_(ten);
          const dl = lopDir[tenLop] || (lopDir[tenLop] = GW_thuMucCon_(kho, tenLop));
          const dDoc = GW_thuMucCon_(dl, String(ten).replace(/[\\/:*?"<>|]/g, " ").trim().slice(0, 150) || "Tài liệu");
          for (const f of files) {
            if (Date.now() - t0 > budget) break;
            const ban = f.makeCopy(f.getName(), dDoc);
            them.push([f.getId(), f.getName(), tenLop + " / " + ten, ban.getId(), GW_now(), m[1]]); done.add(f.getId()); banKho.add(ban.getId());
          }
        }
      } catch (e) { Logger.log("Bỏ qua dòng " + (i + 2) + ": " + e.message); }
    }
    if (Date.now() - t0 <= budget && i === (lastDone) % n) lastDone = (i + 1) % n;
  }
  props.setProperty("GW_CURSOR", String(lastDone));
  if (them.length) log.getRange(log.getLastRow() + 1, 1, them.length, 6).setValues(them);
  Logger.log("Đã chép " + them.length + " file Word vào kho. Con trỏ ở dòng " + (lastDone + 2) + "/" + (n + 1) + ".");
  GW_ghiCotWord_(ss, tl, log);
}
/* Ghi cột H "Word thành viên (tự động)" của tab "Tai lieu": mỗi dòng "tên file|ID bản trong kho".
   Web đọc cột này để hiện nút tải từng file Word cho thành viên (file vẫn riêng tư: chỉ Gmail thành viên tải được). */
function GW_ghiCotWord_(ss, tl, log) {                   // BẢN 10: ghép theo THƯ MỤC DRIVE của bài (tên bài đổi vẫn đúng)
  const n = tl.getLastRow() - 1; if (n < 1 || log.getLastRow() < 2) return;
  const fid = s => { const m = String(s || "").match(/folders\/([\w-]{20,})/); return m ? m[1] : ""; };
  const rows = tl.getRange(2, 1, n, 5).getValues();
  const ten2f = {}; rows.forEach(r => { const t = String(r[0]).trim(), f = fid(r[4]); if (t && f) ten2f[t] = f; });
  const cu = ss.getSheetByName("Đường dẫn cũ");                 // tên cũ ↔ link Drive (từ lần đổi tên đồng bộ 28/11)
  if (cu && cu.getLastRow() > 1) cu.getRange(2, 3, cu.getLastRow() - 1, 2).getValues().forEach(r => { const t = String(r[1]).trim(), f = fid(r[0]); if (t && f && !ten2f[t]) ten2f[t] = f; });
  const L = log.getRange(2, 1, log.getLastRow() - 1, 6).getValues(), boSung = [];
  const banKho = new Set(L.map(r => String(r[3]).trim()));               // dòng chép lặp (gốc là bản kho) → bỏ
  const map = {};
  L.forEach((r, k) => {
    const file = String(r[1]), id = String(r[3]).trim(); if (!id || /ccc\.docx?$/i.test(file) || banKho.has(String(r[0]).trim())) return;
    let f = String(r[5] || "").trim();
    if (!f) { f = ten2f[String(r[2]).split(" / ").slice(1).join(" / ").trim()] || ""; if (f) boSung.push([k + 2, f]); }
    if (!f) return;
    (map[f] = map[f] || []).push({ file, id, nhan: GW_nhan_(file) });
  });
  boSung.forEach(([row, f]) => log.getRange(row, 6).setValue(f));      // nhớ luôn thư mục bài vào nhật ký (lần sau không cần tra tên)
  const thuTu = x => ({ De: 0, Dap_an: 1, Dan_dong: 2 }[x.nhan] ?? (/\.zip$/.test(x.nhan) ? 4 : 3));
  const out = rows.map(r => {
    const a = map[fid(r[4])]; if (!a) return [""];
    const dung = {}, daCo = {};
    return [a.sort((x, y) => thuTu(x) - thuTu(y) || x.file.localeCompare(y.file)).filter(x => !daCo[x.id] && (daCo[x.id] = 1)).map(x => {
      let t = x.nhan; if (dung[t]) t = t + "_" + (dung[t] + 1); dung[x.nhan] = (dung[x.nhan] || 0) + 1;
      return t.replace(/\|/g, " ") + "|" + x.id;
    }).join("\n").slice(0, 45000)];
  });
  tl.getRange(1, 8).setValue("Word thành viên (tự động)");
  tl.getRange(2, 8, n, 1).setValues(out);
  Logger.log("Cột H: " + out.filter(x => x[0]).length + "/" + n + " bài có nút tải Word.");
}
// Nhãn nút tải trên web: De → "📝 Đề", Dap_an → "✅ Đáp án chi tiết", Dan_dong → "✍️ File dãn dòng"
function GW_nhan_(name) {
  const n = String(name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
  if (/\.zip$/.test(n)) return "Tron_bo_Word.zip";
  if (/dap[ _-]?an|loi[ _-]?giai/.test(n)) return "Dap_an";
  if (/dan[ _-]?dong/.test(n)) return "Dan_dong";
  if (/de[ _-]?bai|(^|[_ -])de\.docx?$|^de_|_1_de\b/.test(n)) return "De";
  return String(name).replace(/\.docx?$/i, "");
}
function GW_capNhatNutTai() {
  const ss = SpreadsheetApp.openById(GW.SHEET_ID);
  GW_ghiCotWord_(ss, ss.getSheetByName("Tai lieu"), ss.getSheetByName(GW.TAB_LOG));
}

/* ------------------------------ thống kê ------------------------------ */
function GW_thongKe() {
  const sh = GW_tab_(), n = sh.getLastRow() - 1, rows = n > 0 ? sh.getRange(2, 1, n, 13).getValues() : [];
  const dem = k => rows.filter(r => String(r[GC.TT - 1]).indexOf(k) === 0).length;
  const tien = rows.filter(r => r[GC.DADONG - 1] === true).reduce((s, r) => s + (+r[GC.TIEN - 1] || 0), 0);
  SpreadsheetApp.getUi().alert("👑 Gói Word",
    `Đang dùng: ${dem("Đang dùng")}\nSắp hết hạn: ${dem("Sắp hết hạn")}\nChờ chuyển khoản: ${dem("Chờ")}\nHết hạn: ${dem("Hết hạn")}\nTổng tiền đã nhận: ${tien.toLocaleString("vi-VN")}đ`,
    SpreadsheetApp.getUi().ButtonSet.OK);
}

/* =====================================================================
   BẢN 8 (27/11/2026) – THƯ TỔNG HỢP TÀI LIỆU MỚI HẰNG TUẦN CHO THÀNH VIÊN WORD
   ---------------------------------------------------------------------
   - Tối Chủ nhật 20h: gom các tài liệu có "Ngày đăng" trong 7 ngày (thứ Hai → Chủ nhật),
     tạo file Excel xếp đúng thư mục web (Toán 12 → Toán 6, theo thứ tự mục trên thanh menu),
     gửi 1 thư cho mỗi thành viên Word đang còn hạn (Đang dùng / Sắp hết hạn), kèm file Excel.
     Tiêu đề: "Tài liệu mới được cập nhật trong 1 tuần vừa qua từ ngày … đến ngày …".
   - BẢN 8c (thầy Phùng chọn "dùng hết 390 thư rồi tính sau"): gửi qua TÀI KHOẢN BREVO ĐANG CÓ của đề VIP
     (khoá ở file "Pass đề VIP – RIÊNG TƯ", tab Brevo: A2 = khoá, B2 = thaytoan@toanthayphung.vn), KHÔNG dùng lượt Gmail.
     Luôn CHỪA CHO ĐỀ VIP: trước khi gửi hỏi Brevo hôm nay còn bao nhiêu lượt, còn ≤ 150 lượt thì dừng, mai gửi tiếp.
     Sau này nếu mở thêm tài khoản Brevo thứ hai: menu 👑 Gói Word → Cài khoá Brevo riêng → thư tuần chuyển sang
     tài khoản mới, đề VIP giữ nguyên 390 lượt.
   - CHIA ĐỀU TRONG TUẦN (thầy Phùng 27/11/2026): không gửi dồn 1 lúc. Script tự tính
       số thành viên / ngày = số thành viên còn hạn ÷ 7 (làm tròn lên), ít nhất 5, nhiều nhất 280
       → luôn gửi xong trong 7 ngày, trước khi thư tuần sau được tạo.
       Vd: 20 thành viên → 5/ngày (xong sau 4 ngày) · 70 → 10/ngày · 700 → 100/ngày.
       Đợt 1 gửi ngay tối Chủ nhật 20h, các đợt sau 7h sáng mỗi ngày. Bản lưu của thầy luôn gửi đầu tiên,
       không tính vào số trên. Thứ tự thành viên đổi vòng mỗi tuần để không ai luôn nhận sau cùng.
       Tab "Tin tuần Word" có cột "Dự kiến gửi ngày" cho từng người.
   - Thành viên không muốn nhận: tích ô cột N "🔕 Không nhận tin tuần" ở tab Thành viên Word.
   - Mục trên web lấy trực tiếp từ file menu của web (assets/menu-lop.js) nên luôn khớp với web.
   ===================================================================== */
const GW_TT_TAB = "Tin tuần Word";
const GW_TIN = { MOI_NGAY: 280, TOI_THIEU_NGAY: 5, SO_NGAY: 7, CHUA_VIP: 150, VIP_PASS_FILE_ID: "1gH_JKa0YlFFod2ohSMuGqO9AHbs2t7db0aQeVbPT3NE", GIO: 20, WEB: "https://toanthayphung.vn", MENU_JS: "https://toanthayphung.vn/assets/menu-lop.js", THU_MUC_LUU: "Tin tuần gói Word (bản lưu Excel)" };
const GW_LOP_THU_TU = ["12", "11", "10", "9", "8", "7", "6"];

/* ---------- cài khoá Brevo (chỉ lưu trong Thuộc tính tập lệnh, không nằm trên Sheet) ---------- */
function GW_caiBrevo() {
  const ui = SpreadsheetApp.getUi(), P = PropertiesService.getScriptProperties();
  const a = ui.prompt("Cài khoá Brevo gửi thư tuần (1/2)", "Dán API key của tài khoản Brevo RIÊNG cho thư tuần (bắt đầu bằng xkeysib-…):", ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  const key = a.getResponseText().trim();
  if (!/^xkeysib-/.test(key)) { ui.alert("Khoá chưa đúng: khoá API của Brevo bắt đầu bằng xkeysib-"); return; }
  const b = ui.prompt("Cài khoá Brevo gửi thư tuần (2/2)", "Email người gửi đã xác minh trong Brevo (vd thongbao@toanthayphung.vn hoặc Gmail đã đăng ký Brevo):", ui.ButtonSet.OK_CANCEL);
  if (b.getSelectedButton() !== ui.Button.OK) return;
  const from = b.getResponseText().trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(from)) { ui.alert("Email người gửi chưa đúng."); return; }
  const r = UrlFetchApp.fetch("https://api.brevo.com/v3/account", { headers: { "api-key": key, accept: "application/json" }, muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) { ui.alert("Brevo không nhận khoá này (mã " + r.getResponseCode() + "). Thầy kiểm tra lại khoá API."); return; }
  P.setProperty("GW_BREVO_KEY", key); P.setProperty("GW_BREVO_FROM", from);
  let acc = ""; try { acc = JSON.parse(r.getContentText()).email || ""; } catch (e) { }
  ui.alert("✅ Đã cài khoá Brevo thư tuần" + (acc ? " (tài khoản " + acc + ")" : "") + ".\nNgười gửi: " + from + "\nThư đang chờ (nếu có) sẽ được gửi ngay.");
  GW_khoaTrung_(() => GW_guiTinTuan_());
}
// Khoá Brevo cho thư tuần: ưu tiên khoá riêng (nếu thầy cài), không có thì dùng chung khoá của đề VIP
function GW_brevo_() {
  const P = PropertiesService.getScriptProperties(), key = P.getProperty("GW_BREVO_KEY"), from = P.getProperty("GW_BREVO_FROM");
  if (key && from) return { key, from, rieng: true };
  try {
    const sh = SpreadsheetApp.openById(GW_TIN.VIP_PASS_FILE_ID).getSheetByName("Brevo");
    const v = sh ? sh.getRange(2, 1, 1, 2).getValues()[0].map(x => String(x || "").trim()) : [];
    if (/^xkeysib-/.test(v[0]) && /@/.test(v[1])) return { key: v[0], from: v[1].toLowerCase(), rieng: false };
  } catch (e) { Logger.log("Không đọc được khoá Brevo của đề VIP: " + e); }
  return null;
}
// Số lượt Brevo còn lại hôm nay (gói miễn phí 300/ngày). Không đọc được thì trả về -1.
function GW_brevoConLai_(cfg) {
  try {
    const r = UrlFetchApp.fetch("https://api.brevo.com/v3/account", { headers: { "api-key": cfg.key, accept: "application/json" }, muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return -1;
    const plan = (JSON.parse(r.getContentText()).plan || []).filter(p => p.creditsType === "sendLimit")[0];
    return plan && plan.credits != null ? +plan.credits : -1;
  } catch (e) { return -1; }
}

/* ---------- chạy tự động tối Chủ nhật ---------- */
function GW_tinTuan() {
  GW_khoaTrung_(() => {
    const den = GW_homNay_(), tu = new Date(den.getFullYear(), den.getMonth(), den.getDate() - 6);
    GW_taoTinTuan_(tu, den);
    GW_guiTinTuan_();
  });
}
// Menu: gửi ngay thư của 7 ngày gần nhất (tính đến hôm nay) cho mọi thành viên
function GW_tinTuanNgay() { GW_tinTuan(); try { SpreadsheetApp.getUi().alert("Đã tạo thư tuần. Xem kết quả ở tab \"" + GW_TT_TAB + "\"."); } catch (e) { } }
// Menu: chỉ gửi thử 1 thư cho thầy (không vào hàng đợi). Có Brevo thì gửi bằng Brevo, chưa có thì gửi bằng Gmail (tốn 1 lượt).
function GW_thuTinTuan() {
  const den = GW_homNay_(), tu = new Date(den.getFullYear(), den.getMonth(), den.getDate() - 6);
  const docs = GW_taiLieuTuan_(tu, den);
  if (!docs.length) { SpreadsheetApp.getUi().alert("7 ngày qua chưa có tài liệu mới nào trong tab Tai lieu."); return; }
  const f = GW_excelTuan_(docs, tu, den), cfg = GW_brevo_();
  const th = GW_thuTuan_(GW.TEN_THAY, docs, tu, den);
  let kq;
  if (cfg) kq = GW_guiBrevo_(cfg, GW.EMAIL_THAY, GW.TEN_THAY, th.subject, th.html, f);
  else { MailApp.sendEmail({ to: GW.EMAIL_THAY, subject: "[Thử] " + th.subject, htmlBody: th.html, name: "Toán Thầy Phùng", attachments: [f.getBlob()] }); kq = { ok: true }; }
  SpreadsheetApp.getUi().alert(kq.ok ? "✅ Đã gửi thử về " + GW.EMAIL_THAY + (cfg ? " (qua Brevo)" : " (qua Gmail vì chưa cài Brevo)") + ": " + docs.length + " tài liệu." : "❌ Brevo báo lỗi: " + kq.loi);
}

/* ---------- 1) lấy tài liệu đăng trong tuần + phân mục đúng như web ---------- */
function GW_norm_(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim(); }
function GW_slug_(t) { return GW_norm_(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "tai-lieu"; }
// Tải file menu của web và chạy để có đúng hàm phân mục (phanMucTaiLieu, tenMucSGK, MENU_LOP) như trên web
function GW_menuWeb_() {
  try {
    const src = UrlFetchApp.fetch(GW_TIN.MENU_JS + "?t=" + Date.now(), { muteHttpExceptions: true }).getContentText();
    if (src.indexOf("phanMucTaiLieu") < 0) return null;
    const f = new Function("window", "document", "location", "localStorage", "fetch", src + "\n;return window;");
    const w = f({}, { readyState: "loading", addEventListener: function () { } }, { pathname: "/x", search: "", hash: "" },
      { getItem: function () { return null; }, setItem: function () { } }, function () { throw new Error("no fetch"); });
    return w && w.phanMucTaiLieu ? w : null;
  } catch (e) { Logger.log("Không đọc được menu web: " + e); return null; }
}
// Tên mục + vị trí trên menu (giống nút "quay về mục" trên trang tài liệu)
function GW_mucWeb_(w, ten, cd, loai, lop) {
  const goc = { ten: String(cd || loai || "Tài liệu").trim(), thuTu: 999, href: GW_TIN.WEB + "/?lop=" + lop + "#tai-lieu" };
  if (!w || !lop) return goc;
  let keys = []; try { keys = (w.phanMucTaiLieu(ten, cd || "", loai || "", lop) || []).filter(Boolean); } catch (e) { return goc; }
  let key = keys.filter(k => /:/.test(k))[0] || keys[0] || "", name = "", thuTu = 999;
  try { name = (w.tenMucSGK && w.tenMucSGK(lop, key)) || ""; } catch (e) { }
  const ds = (w.MENU_LOP && w.MENU_LOP[lop]) || [], baseK = key.split(":")[0];
  const vt = ds.findIndex(x => String(x.muc || "").split(",").indexOf(baseK) >= 0);
  if (vt >= 0) {
    thuTu = vt;
    if (!name) {
      const m = ds[vt]; name = m.t;
      const sub = (m.sub || m.subTL || []).filter(x => x.muc === key)[0];
      if (sub) name = name + " · " + sub.t;   // vd "Đề thi HSG · Đề cấp cụm"
    }
  } else if (name) {
    const vt2 = ds.findIndex(x => x.chuong && x.chuong === key.slice(0, 2));   // "to:c4" → Đề tổng ôn theo chương, "cd:b9" → Chuyên đề
    if (vt2 >= 0) thuTu = vt2;
  }
  if (!name) return goc;
  // thứ tự phụ: chương/bài theo số (Chương II đứng sau Chương I)
  const so = (key.match(/:[cb](\d+)$/) || [])[1];
  return { ten: name.replace(/^Đề HSG\b/, "Đề thi HSG"), thuTu: thuTu + (so ? +so / 100 : 0), href: GW_TIN.WEB + "/?lop=" + encodeURIComponent(lop) + (key ? "&muc=" + encodeURIComponent(key) : "") + "#tai-lieu" };
}
function GW_taiLieuTuan_(tu, den) {
  const ss = SpreadsheetApp.openById(GW.SHEET_ID), tl = ss.getSheetByName("Tai lieu");
  if (!tl || tl.getLastRow() < 2) return [];
  const rows = tl.getRange(2, 1, tl.getLastRow() - 1, 8).getValues();
  return GW_locTuan_(rows, tu, den, GW_menuWeb_());
}
// Phần thuần dữ liệu (chạy thử được ngoài Apps Script)
function GW_locTuan_(rows, tu, den, w) {
  const used = {}, out = [], t0 = tu.getTime(), t1 = den.getTime();
  rows.forEach(r => {
    const ten = String(r[0] == null ? "" : r[0]).trim(); if (!ten) return;
    let b = GW_slug_(ten), k = b, i = 2; while (used[k]) k = b + "-" + (i++); used[k] = 1;   // slug giống web (thứ tự dòng)
    const d = GW_ngay_(r[5]); if (!d) return;
    const dd = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    if (dd < t0 || dd > t1) return;
    const lop = String(r[1] == null ? "" : r[1]).replace(/[^0-9]/g, ""), cd = String(r[2] || "").trim(), loai = String(r[3] || "").trim();
    const muc = GW_mucWeb_(w, ten, cd, loai, lop);
    const word = String(r[7] || "").split("\n").map(x => x.split("|")).filter(x => x.length === 2 && x[1].trim()).map(x => ({ nhan: x[0].trim(), id: x[1].trim() }));
    out.push({ ten, lop, cd, loai, ngay: new Date(dd), slug: k, muc, word, moTa: String(r[6] || "").trim() });
  });
  const lopTT = l => { const i = GW_LOP_THU_TU.indexOf(l); return i < 0 ? 99 : i; };
  out.sort((a, b) => lopTT(a.lop) - lopTT(b.lop) || a.muc.thuTu - b.muc.thuTu || a.muc.ten.localeCompare(b.muc.ten, "vi") || b.ngay - a.ngay || a.ten.localeCompare(b.ten, "vi"));
  return out;
}

/* ---------- 2) file Excel ---------- */
const GW_COT_WORD = [["De", "📝 Đề (Word)"], ["Dap_an", "✅ Đáp án (Word)"], ["Dan_dong", "✍️ Dãn dòng (Word)"]];
function GW_bangTuan_(docs, tu, den) {   // trả về các dòng (mảng 2 chiều, công thức HYPERLINK) + vị trí dòng tiêu đề lớp
  const H = (url, t) => url ? '=HYPERLINK("' + String(url).replace(/"/g, '""') + '","' + String(t).replace(/"/g, '""') + '")' : "";
  const dem = {}; docs.forEach(d => { dem[d.lop || "?"] = (dem[d.lop || "?"] || 0) + 1; });
  const tom = Object.keys(dem).sort((a, b) => GW_LOP_THU_TU.indexOf(a) - GW_LOP_THU_TU.indexOf(b)).map(l => (l === "?" ? "Khác" : "Toán " + l) + ": " + dem[l]).join(" · ");
  const head = ["STT", "Lớp", "Mục trên web (thư mục)", "Tên tài liệu", "Ngày đăng", "Xem trên web", "📝 Đề (Word)", "✅ Đáp án (Word)", "✍️ Dãn dòng (Word)", "Các file Word khác"];
  const rows = [
    ["TÀI LIỆU MỚI ĐƯỢC CẬP NHẬT TRONG 1 TUẦN VỪA QUA TỪ NGÀY " + GW_fmt(tu) + " ĐẾN NGÀY " + GW_fmt(den), "", "", "", "", "", "", "", "", ""],
    ["Tổng " + docs.length + " tài liệu · " + tom + "   |   toanthayphung.vn · " + GW.TEN_THAY + " · Zalo " + GW.ZALO, "", "", "", "", "", "", "", "", ""],
    head
  ];
  const nhom = [], kho = "https://drive.google.com/drive/folders/" + GW.KHO_ID;
  let lopTruoc = null, stt = 0;
  docs.forEach(d => {
    if (d.lop !== lopTruoc) { lopTruoc = d.lop; nhom.push(rows.length + 1); rows.push([(d.lop ? "TOÁN " + d.lop : "KHÁC") + "  (" + dem[d.lop || "?"] + " tài liệu)", "", "", "", "", "", "", "", "", ""]); }
    const w = {}; const khac = [];
    d.word.forEach(x => { const c = GW_COT_WORD.find(c => c[0] === x.nhan); if (c && !w[c[0]]) w[c[0]] = x.id; else khac.push(x); });
    const trang = GW_TIN.WEB + "/tai-lieu/" + d.slug, link = id => trang;     // bản 9: tải Word ngay trên trang bài (không mở kho)
    rows.push([++stt, d.lop ? "Toán " + d.lop : "", H(d.muc.href, d.muc.ten), d.ten, GW_fmt(d.ngay), H(GW_TIN.WEB + "/tai-lieu/" + d.slug, "Mở trang"),
      w.De ? H(link(w.De), "Tải Đề") : "", w.Dap_an ? H(link(w.Dap_an), "Tải Đáp án") : "", w.Dan_dong ? H(link(w.Dan_dong), "Tải Dãn dòng") : "",
      khac.length ? (khac.length === 1 ? H(link(khac[0].id), khac[0].nhan.replace(/_/g, " ")) : H(trang, khac.length + " file – tải trên web")) : (d.word.length ? "" : "Đang chép vào kho")]);
  });
  return { rows, nhom };
}
function GW_excelTuan_(docs, tu, den) {
  const ten = "Tai_lieu_moi_" + Utilities.formatDate(tu, GW_tz(), "dd-MM") + "_den_" + Utilities.formatDate(den, GW_tz(), "dd-MM-yyyy");
  const { rows, nhom } = GW_bangTuan_(docs, tu, den);
  const ss = SpreadsheetApp.create(ten), sh = ss.getSheets()[0];
  ss.setSpreadsheetLocale("en_US");   // công thức HYPERLINK dùng dấu phẩy
  sh.setName("Tài liệu mới");
  sh.getRange(1, 1, rows.length, 10).setValues(rows);
  sh.getRange(1, 1, rows.length, 10).setFontFamily("Arial").setFontSize(11).setVerticalAlignment("middle");
  sh.getRange(1, 1, 1, 10).merge().setFontSize(15).setFontWeight("bold").setFontColor("#f2cc59").setBackground("#0b1f3a").setHorizontalAlignment("center");
  sh.getRange(2, 1, 1, 10).merge().setFontStyle("italic").setFontColor("#0b1f3a").setBackground("#fbf3d5").setHorizontalAlignment("center");
  sh.getRange(3, 1, 1, 10).setFontWeight("bold").setFontColor("#0b1f3a").setBackground("#c9a227").setHorizontalAlignment("center").setWrap(true);
  nhom.forEach(r => sh.getRange(r, 1, 1, 10).merge().setFontWeight("bold").setFontSize(12).setFontColor("#ffffff").setBackground("#1f4e79"));
  sh.getRange(4, 1, rows.length - 3, 10).setBorder(true, true, true, true, true, true, "#9fb3c8", SpreadsheetApp.BorderStyle.SOLID);
  sh.getRange(4, 4, rows.length - 3, 1).setWrap(true); sh.getRange(4, 3, rows.length - 3, 1).setWrap(true);
  sh.getRange(4, 1, rows.length - 3, 2).setHorizontalAlignment("center"); sh.getRange(4, 5, rows.length - 3, 6).setHorizontalAlignment("center");
  [6, 9, 34, 60, 12, 12, 12, 13, 14, 16].forEach((w, i) => sh.setColumnWidth(i + 1, w * 7.5));
  sh.setRowHeight(1, 34); sh.setFrozenRows(3);
  SpreadsheetApp.flush();
  const url = "https://docs.google.com/spreadsheets/d/" + ss.getId() + "/export?format=xlsx";
  const blob = UrlFetchApp.fetch(url, { headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() } }).getBlob().setName(ten + ".xlsx");
  const it = DriveApp.getFoldersByName(GW_TIN.THU_MUC_LUU), luu = it.hasNext() ? it.next() : DriveApp.createFolder(GW_TIN.THU_MUC_LUU);
  const f = luu.createFile(blob);
  DriveApp.getFileById(ss.getId()).setTrashed(true);
  return f;
}

/* ---------- 3) nội dung thư ---------- */
function GW_thuTuan_(ten, docs, tu, den) {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const subject = "Tài liệu mới được cập nhật trong 1 tuần vừa qua từ ngày " + GW_fmt(tu) + " đến ngày " + GW_fmt(den);
  const theoLop = {}; docs.forEach(d => { const l = d.lop ? "Toán " + d.lop : "Khác"; (theoLop[l] = theoLop[l] || {}); theoLop[l][d.muc.ten] = (theoLop[l][d.muc.ten] || 0) + 1; });
  const bang = Object.keys(theoLop).map(l => {
    const ms = Object.keys(theoLop[l]), tong = ms.reduce((s, m) => s + theoLop[l][m], 0);
    return '<tr><td style="padding:6px 10px;border:1px solid #d8c27a;font-weight:bold;white-space:nowrap;vertical-align:top">' + l + " (" + tong + ")</td>" +
      '<td style="padding:6px 10px;border:1px solid #d8c27a">' + ms.map(m => esc(m) + ": <b>" + theoLop[l][m] + "</b>").join(" · ") + "</td></tr>";
  }).join("");
  const kho = "https://drive.google.com/drive/folders/" + GW.KHO_ID;
  const body = `<p>Chào ${esc(ten || "thầy/cô")},</p>
    <p>Trong tuần từ <b>${GW_fmt(tu)}</b> đến <b>${GW_fmt(den)}</b>, toanthayphung.vn đã cập nhật <b>${docs.length} tài liệu mới</b>. Thầy/cô vào từng bài trên web, bấm nút Word để tải bản Word của bài đó.</p>
    <table style="border-collapse:collapse;width:100%;font-size:14px;margin:8px 0 14px">${bang}</table>
    <p>📎 File Excel đính kèm liệt kê đủ từng tài liệu, xếp theo đúng thư mục trên web (Toán 12 → Toán 6), mỗi dòng có link mở trang web và link tải Word (Đề · Đáp án · Dãn dòng).</p>
    <p style="text-align:center;margin:18px 0"><a href="${GW_TIN.WEB}" style="background:#c9a227;color:#0b1f3a;padding:12px 22px;border-radius:999px;font-weight:bold;text-decoration:none">🌐 VÀO WEB TẢI WORD</a></p>
    <p style="font-size:13px;color:#555">Web hỏi Gmail thì nhập đúng Gmail đã đăng ký gói. Không muốn nhận thư tổng hợp hằng tuần, thầy/cô trả lời thư này với chữ <b>KHÔNG NHẬN</b>.</p>`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:620px;border:3px double #c9a227;border-radius:12px;overflow:hidden">
    <div style="background:#0b1f3a;color:#f2cc59;padding:14px 18px;font-size:18px;font-weight:bold">👑 TOÁN THẦY PHÙNG · toanthayphung.vn</div>
    <div style="padding:16px 18px;color:#0b1f3a;line-height:1.6">${body}<p style="margin-top:18px">Trân trọng,<br><b>${GW.TEN_THAY}</b><br>Hotline/Zalo: ${GW.ZALO}</p></div></div>`;
  return { subject, html };
}
function GW_guiBrevo_(cfg, to, ten, subject, html, file, b64) {
  const att = { name: file.getName(), content: b64 || Utilities.base64Encode(file.getBlob().getBytes()) };
  const r = UrlFetchApp.fetch("https://api.brevo.com/v3/smtp/email", {
    method: "post", contentType: "application/json", muteHttpExceptions: true,
    headers: { "api-key": cfg.key, accept: "application/json" },
    payload: JSON.stringify({ sender: { name: "Toán Thầy Phùng", email: cfg.from }, to: [{ email: to, name: String(ten || "").slice(0, 70) || to }],
      replyTo: { email: GW.EMAIL_THAY, name: GW.TEN_THAY }, subject, htmlContent: html, attachment: [att], tags: ["tin-tuan-word"] })
  });
  const code = r.getResponseCode();
  if (code >= 200 && code < 300) return { ok: true };
  return { ok: false, code, dung: code === 401 || code === 402 || code === 403 || code === 429, loi: code + " " + r.getContentText().slice(0, 160) };
}

/* ---------- 4) hàng đợi trong tab "Tin tuần Word" ---------- */
// Cột: Tuần | Gmail | Họ tên | Trạng thái | Thời gian gửi | ID file Excel | Số tài liệu | Dự kiến gửi ngày
function GW_ttTab_() {
  const ss = SpreadsheetApp.openById(GW.SHEET_ID);
  let sh = ss.getSheetByName(GW_TT_TAB);
  if (!sh) {
    sh = ss.insertSheet(GW_TT_TAB);
    sh.getRange(1, 1, 1, 7).setValues([["Tuần", "Gmail", "Họ tên", "Trạng thái", "Thời gian gửi", "ID file Excel", "Số tài liệu"]]).setFontWeight("bold").setBackground("#fbf3d5");
    sh.setFrozenRows(1);
  }
  if (!String(sh.getRange(1, 8).getValue()).trim()) sh.getRange(1, 8).setValue("Dự kiến gửi ngày").setFontWeight("bold").setBackground("#fbf3d5");
  return sh;
}
function GW_nguoiNhanTuan_() {
  const sh = GW_tab_(), n = sh.getLastRow() - 1; if (n < 1) return [];
  const rows = sh.getRange(2, 1, n, 14).getValues(), seen = {}, out = [];
  // gmail nào từng tích "Không nhận" ở bất kỳ dòng nào thì bỏ
  rows.forEach(r => { if (r[GC.KONHAN - 1] === true) seen[GW_gmail_(r[GC.GMAIL - 1])] = 1; });
  rows.forEach(r => {
    const g = GW_gmail_(r[GC.GMAIL - 1]);
    if (!g || seen[g] || !/Đang dùng|Sắp hết hạn/.test(String(r[GC.TT - 1])) || !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(g)) return;
    seen[g] = 1; out.push({ gmail: g, ten: String(r[GC.TEN - 1] || "").trim() });
  });
  return out;
}
function GW_taoTinTuan_(tu, den) {
  const tuan = GW_fmt(tu) + " – " + GW_fmt(den), sh = GW_ttTab_();
  const cu = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues() : [];
  if (cu.some(r => String(r[0]) === tuan)) { Logger.log("Tuần " + tuan + " đã tạo thư rồi."); return; }
  const nhan = GW_nguoiNhanTuan_();
  const docs = GW_taiLieuTuan_(tu, den);
  if (!docs.length) { sh.appendRow([tuan, "", "", "Tuần này không có tài liệu mới – không gửi", GW_now(), "", 0]); return; }
  if (!nhan.length) { sh.appendRow([tuan, "", "", "Chưa có thành viên còn hạn – không gửi", GW_now(), "", docs.length]); return; }
  const f = GW_excelTuan_(docs, tu, den);
  // thầy nhận 1 bản đầu tiên để lưu / kiểm tra
  // Chia đều trong tuần: số thành viên / ngày; đổi vòng thứ tự mỗi tuần
  let tv = nhan.filter(x => x.gmail !== GW.EMAIL_THAY);
  const moiNgay = GW_moiNgay_(tv.length);
  const lech = tv.length ? Math.floor(den.getTime() / (7 * 86400000)) % tv.length : 0;
  tv = tv.slice(lech).concat(tv.slice(0, lech));
  PropertiesService.getScriptProperties().setProperty("GW_TT_MOINGAY", String(moiNgay));
  const ngayGui = k => GW_fmt(new Date(den.getFullYear(), den.getMonth(), den.getDate() + k));   // k=0: tối Chủ nhật, k=1: 7h thứ Hai…
  const ghi = [[tuan, GW.EMAIL_THAY, GW.TEN_THAY + " (bản lưu)", "Chờ gửi", "", f.getId(), docs.length, ngayGui(0)]]
    .concat(tv.map((x, i) => [tuan, x.gmail, x.ten, "Chờ gửi", "", f.getId(), docs.length, ngayGui(Math.floor(i / moiNgay))]));
  sh.getRange(sh.getLastRow() + 1, 1, ghi.length, 8).setValues(ghi);
  Logger.log("Thư tuần " + tuan + ": " + docs.length + " tài liệu · " + tv.length + " thành viên · " + moiNgay + " người/ngày · xong sau " + Math.max(1, Math.ceil(tv.length / moiNgay)) + " ngày.");
  PropertiesService.getScriptProperties().setProperty("GW_TT_HTML_" + f.getId(), JSON.stringify({ tu: tu.getTime(), den: den.getTime() }));
}
// Số thành viên gửi mỗi ngày: chia đều trong 7 ngày, ít nhất 5, nhiều nhất 280 (Brevo miễn phí 300/ngày)
function GW_moiNgay_(n) { return Math.min(GW_TIN.MOI_NGAY, Math.max(GW_TIN.TOI_THIEU_NGAY, Math.ceil((n || 0) / GW_TIN.SO_NGAY))); }
// Gửi các thư "Chờ gửi" theo số người/ngày đã tính. Gọi lúc tạo thư, lúc cài khoá Brevo và 7h sáng mỗi ngày.
function GW_guiTinTuan_() {
  const sh = GW_ttTab_(); if (sh.getLastRow() < 2) return;
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 7).getValues();
  const cho = rows.map((r, i) => ({ r, i })).filter(x => x.r[3] === "Chờ gửi");
  if (!cho.length) return;
  const cfg = GW_brevo_(), P = PropertiesService.getScriptProperties();
  if (!cfg) {   // chưa có Brevo: KHÔNG dùng Gmail cho thành viên; báo thầy 1 lần / tuần (tốn 1 lượt Gmail)
    const k = "GW_TT_BAO_" + cho[0].r[0];
    if (!P.getProperty(k)) { P.setProperty(k, "1"); GW_mail_(GW.EMAIL_THAY, "[Gói Word] Thư tuần đang chờ – chưa đọc được khoá Brevo", `<p>Thư tổng hợp tuần <b>${cho[0].r[0]}</b> đã sẵn sàng cho ${cho.length} người nhận nhưng chưa gửi vì script không đọc được khoá Brevo (file "Pass đề VIP – RIÊNG TƯ", tab Brevo, ô A2 và B2).</p><p>Thầy kiểm tra lại 2 ô đó; có khoá rồi thì 7h sáng hôm sau thư tự gửi.</p>`); }
    return;
  }
  const homNay = Utilities.formatDate(new Date(), GW_tz(), "yyyy-MM-dd"), kDem = "GW_TT_DEM_" + homNay;
  let daGui = +(P.getProperty(kDem) || 0);   // số thành viên đã gửi hôm nay (bản lưu của thầy không tính)
  // hạn mức hôm nay: theo tuần mới nhất; còn thư tuần cũ tồn (Brevo lỗi…) thì tính lại để vẫn xong trong 7 ngày
  const moiNgay = Math.max(+(P.getProperty("GW_TT_MOINGAY") || 0), GW_moiNgay_(cho.length));
  const cache = {}, t0 = Date.now();
  // Dùng chung Brevo với đề VIP: chỉ gửi khi hôm nay còn nhiều hơn mức chừa cho đề VIP
  let conLai = cfg.rieng ? 99999 : GW_brevoConLai_(cfg);
  if (!cfg.rieng && conLai >= 0 && conLai <= GW_TIN.CHUA_VIP) { Logger.log("Brevo hôm nay còn " + conLai + " lượt – chừa cho đề VIP, mai gửi tiếp thư tuần."); return; }
  for (const x of cho) {
    const banLuu = String(x.r[1]) === GW.EMAIL_THAY && /bản lưu/.test(String(x.r[2]));
    if (Date.now() - t0 > 4.5 * 60 * 1000) break;
    if (!cfg.rieng && conLai >= 0 && conLai <= GW_TIN.CHUA_VIP) break;
    if (!banLuu && daGui >= moiNgay) continue;   // đủ người hôm nay: để mai gửi tiếp
    const fid = String(x.r[5]);
    if (!cache[fid]) {
      try {
        const f = DriveApp.getFileById(fid), info = JSON.parse(P.getProperty("GW_TT_HTML_" + fid) || "{}");
        const tu = new Date(info.tu), den = new Date(info.den);
        cache[fid] = { f, b64: Utilities.base64Encode(f.getBlob().getBytes()), tu, den, docs: GW_taiLieuTuan_(tu, den) };
      } catch (e) { sh.getRange(x.i + 2, 4).setValue("Lỗi: không mở được file Excel"); continue; }
    }
    const c = cache[fid], th = GW_thuTuan_(x.r[2], c.docs, c.tu, c.den);
    const kq = GW_guiBrevo_(cfg, x.r[1], x.r[2], th.subject, th.html, c.f, c.b64);
    if (kq.ok) { sh.getRange(x.i + 2, 4, 1, 2).setValues([["Đã gửi", GW_now()]]); if (!banLuu) daGui++; if (conLai > 0) conLai--; }
    else if (kq.dung) { sh.getRange(x.i + 2, 5).setValue("Brevo tạm dừng: " + kq.loi); if (kq.code === 401) GW_mail_(GW.EMAIL_THAY, "[Gói Word] Khoá Brevo thư tuần bị từ chối", "<p>Brevo báo khoá API không hợp lệ (401). Thầy cài lại khoá ở menu 👑 Gói Word → Cài khoá Brevo thư tuần.</p>"); break; }
    else sh.getRange(x.i + 2, 4, 1, 2).setValues([["Lỗi: " + kq.loi, GW_now()]]);
  }
  P.setProperty(kDem, String(daGui));
}
