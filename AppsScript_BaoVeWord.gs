/* =====================================================================
   BẢO VỆ FILE WORD – toanthayphung.vn (bản 81, 24/11/2026)
   ---------------------------------------------------------------------
   Rà MỌI thư mục tài liệu trong tab "Tai lieu" (cột Link Google Drive):
     - File Word (.docx/.doc) nằm ngay trong thư mục công khai -> chuyển vào thư mục con "Word (riêng tư)".
     - Thư mục "Word (riêng tư)" được TẮT KẾ THỪA QUYỀN từ thư mục cha -> chỉ thầy mở được.
     - Gỡ luôn quyền "Bất kỳ ai có đường liên kết" nếu file Word được chia sẻ riêng lẻ.
   File PDF giữ nguyên, vẫn công khai như cũ.

   CÀI ĐẶT (1 lần, khoảng 3 phút):
     1) Mở Google Sheet "Danh sách tài liệu web" → Tiện ích mở rộng → Apps Script.
     2) Bấm dấu + cạnh "Tệp" → Tập lệnh → đặt tên BaoVeWord → dán TOÀN BỘ file này → Lưu (Ctrl+S).
     3) Cột trái, mục "Dịch vụ" → bấm + → chọn "Drive API" (phiên bản v3) → Thêm.
     4) Ở thanh trên chọn hàm  baoVeWord  → bấm ▶ Chạy → cấp quyền cho tài khoản của thầy.
        Mỗi lượt chạy tối đa ~5 phút; nếu chưa xong, script TỰ hẹn chạy tiếp sau 1 phút cho đến khi hết.
     5) Chọn hàm  caiTuDongHangNgay  → ▶ Chạy một lần: từ nay mỗi sáng script tự rà lại,
        file Word nào lỡ để công khai sẽ được khóa ngay.
   Xem kết quả: menu "Lần thực thi" (Executions) ở cột trái, hoặc hàm xemKetQua.
   ===================================================================== */
const BVW_SHEET_ID = "1Q7EPeuyqbw7GeZ9M8q88-B_2MVRcw4pwR3m-_bnSGWI";
const BVW_GID = 778906149;              // tab "Tai lieu"
const BVW_SUB = "Word (riêng tư)";
const BVW_MAX_MS = 4.5 * 60 * 1000;     // dừng sớm trước giới hạn 6 phút của Google

function laWord_(f) {
  const n = f.getName(), t = f.getMimeType();
  return /\.(docx?|docm|dotx)$/i.test(n) || /wordprocessingml|msword/.test(t);
}
function khoaThuMuc_(folder) {
  const meta = Drive.Files.get(folder.getId(), { fields: "inheritedPermissionsDisabled" });
  if (!meta.inheritedPermissionsDisabled) Drive.Files.update({ inheritedPermissionsDisabled: true }, folder.getId());
  try { folder.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) { }
}
function boHenTiep_() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === "baoVeWordTiep") ScriptApp.deleteTrigger(t); });
}

function baoVeWord() {
  const P = PropertiesService.getScriptProperties();
  P.deleteProperty("BVW_I"); P.setProperty("BVW_MOVED", "0"); P.setProperty("BVW_FOLDERS", "0");
  chay_();
}
function baoVeWordTiep() { chay_(); }

function chay_() {
  const t0 = Date.now(), P = PropertiesService.getScriptProperties();
  boHenTiep_();
  const sh = SpreadsheetApp.openById(BVW_SHEET_ID).getSheets().filter(s => s.getSheetId() === BVW_GID)[0];
  if (!sh) throw new Error("Không thấy tab Tai lieu");
  const links = sh.getRange(2, 5, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(r => String(r[0] || ""));
  let moved = +(P.getProperty("BVW_MOVED") || 0), nFolders = +(P.getProperty("BVW_FOLDERS") || 0);
  const done = {};
  for (let i = +(P.getProperty("BVW_I") || 0); i < links.length; i++) {
    if (Date.now() - t0 > BVW_MAX_MS) {
      P.setProperty("BVW_I", String(i)); P.setProperty("BVW_MOVED", String(moved)); P.setProperty("BVW_FOLDERS", String(nFolders));
      ScriptApp.newTrigger("baoVeWordTiep").timeBased().after(60 * 1000).create();
      Logger.log("Tạm dừng ở dòng " + (i + 2) + ", đã chuyển " + moved + " file. Tự chạy tiếp sau 1 phút.");
      return;
    }
    const m = links[i].match(/\/folders\/([\w-]{10,})/); if (!m || done[m[1]]) continue;
    done[m[1]] = 1;
    let folder; try { folder = DriveApp.getFolderById(m[1]); } catch (e) { continue; }
    const words = [], it = folder.getFiles();
    while (it.hasNext()) { const f = it.next(); if (laWord_(f)) words.push(f); }
    const si = folder.getFoldersByName(BVW_SUB);
    let sub = si.hasNext() ? si.next() : null;
    if (!words.length && !sub) continue;
    if (!sub) sub = folder.createFolder(BVW_SUB);
    khoaThuMuc_(sub);
    words.forEach(f => {
      f.moveTo(sub);
      try { f.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) { }
      moved++;
    });
    // file Word đã nằm sẵn trong "Word (riêng tư)" nhưng bị chia sẻ riêng lẻ -> gỡ
    const it2 = sub.getFiles();
    while (it2.hasNext()) { const f = it2.next(); if (f.getSharingAccess() !== DriveApp.Access.PRIVATE) { try { f.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) { } } }
    if (words.length) nFolders++;
  }
  P.deleteProperty("BVW_I");
  const msg = "XONG: đã chuyển " + moved + " file Word của " + nFolders + " thư mục vào \"" + BVW_SUB + "\" (riêng tư). " + new Date().toLocaleString("vi-VN");
  P.setProperty("BVW_KQ", msg);
  Logger.log(msg);
}

function xemKetQua() { Logger.log(PropertiesService.getScriptProperties().getProperty("BVW_KQ") || "Chưa chạy xong lần nào."); }

/* Chạy 1 lần: mỗi sáng 6–7h tự rà và khóa file Word mới đăng */
function caiTuDongHangNgay() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === "baoVeWord") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("baoVeWord").timeBased().everyDays(1).atHour(6).create();
  Logger.log("Đã cài: mỗi ngày 6–7h sáng tự khóa file Word công khai.");
}
