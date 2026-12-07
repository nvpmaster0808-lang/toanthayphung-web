/****************************************************************************************
 *  TÀI KHOẢN HỌC SINH – ĐỀ ONLINE TOANTHAYPHUNG.VN   (bản 6 – 174 – 03/12/2026)
 *  ------------------------------------------------------------------------------------
 *  Dự án Apps Script RIÊNG "Tài khoản học sinh – toanthayphung.vn" (link /exec giữ nguyên).
 *
 *  BẢN 6 (theo yêu cầu thầy 02/12/2026):
 *    • RESET toàn bộ tài khoản cũ: tab "Học sinh" cũ được đổi tên thành "Học sinh (cũ trước 174)",
 *      mọi máy đang nhớ tài khoản cũ đều phải đăng nhập lại theo cách mới.
 *    • HỌC SINH VIP: thầy nhập sẵn ở tab "HS VIP" (Mã số · Họ và tên · SĐT phụ huynh · Lớp/ghi chú).
 *      Em vào được khi gõ ĐÚNG cả 3: mã số + họ tên + SĐT phụ huynh; bắt buộc ghi Gmail học sinh và
 *      Gmail phụ huynh (không cần duy nhất). Thầy xoá dòng → em mất quyền đăng nhập ngay.
 *    • HỌC SINH TỰ DO (miễn phí): ghi danh Họ tên + Ngày sinh (chọn) + Gmail phụ huynh + SĐT phụ huynh
 *      (bắt buộc) → máy chủ tự cấp mã số dạng 11-50001 (không bao giờ trùng mã VIP 4 chữ số).
 *      Máy nào ghi lại đúng họ tên + ngày sinh + SĐT phụ huynh thì nhận lại đúng mã cũ.
 *      Danh sách ở tab "HS tự do", ngay cạnh tab "HS VIP".
 *    • Mỗi lần em vào web làm bài: cộng "Số lần vào web" + "Lần vào gần nhất".
 *    • Mọi lệnh cần "vé" (tok) máy chủ cấp lúc đăng nhập → biết mã số của bạn khác cũng không xem được bài.
 *    • Đề miễn phí: bài bị chấm cưỡng bức do vi phạm thì luôn được làm lại (bản 228: không giới hạn).
 *    • Thống kê tuần (Chủ nhật 19h): tab "Thống kê tuần" + thư gửi phụ huynh điểm các đề miễn phí con đã làm
 *      trong tuần (cả học sinh VIP làm đề miễn phí) + thư tổng hợp gửi thầy.
 *    • Tab "Học sinh" giữ cùng cột như cũ (tệp DeVIP / BTVN đọc tab này) – máy chủ tự đồng bộ từ 2 danh sách.
 *
 *  CÀI ĐẶT: dán đè toàn bộ tệp "Mã" → Lưu → chọn hàm caiDat → ▶ Chạy (cho phép quyền)
 *           → Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai.
 ****************************************************************************************/

const SHEET_ID = '1Q7EPeuyqbw7GeZ9M8q88-B_2MVRcw4pwR3m-_bnSGWI';   // Google Sheet "Danh sách tài liệu web"
const WEB = 'https://toanthayphung.vn';
const TZ = 'Asia/Ho_Chi_Minh';
const GV_MAIL = 'nvpmaster0808@gmail.com';
const MA_RE = /^\d{2}-\d{4,5}$/;              // VIP: 11-0001 (thầy cấp) · tự do: 11-50001 (máy cấp)
const GIOI_HAN = {
  MAIL_MOI_MA_MOI_NGAY: 15,
  DANG_KY_MOI_GIO: 400,
  CHUA_LAI_QUOTA: 10,
  SAI_DN_MOI_MA: 8,              // gõ sai mã/họ tên/SĐT VIP quá 8 lần / 30 phút → khoá 30 phút
  LUOT_VIP_MIEN_PHI: 3,         // bản 229: học sinh VIP làm mỗi đề online miễn phí tối đa 3 lần (lần đầu + 2 lần làm lại); tự do: 1 lần
  LAM_LAI_VI_PHAM: 9999          // bản 228: đề miễn phí bị chấm cưỡng bức (vi phạm 3 lần) → mỗi lần đều được làm lại (không giới hạn)
};
const PT = { I: 0.25, II: 1, III: 0.5 };
const TAB_HS = ['Học sinh', ['Mã số', 'Họ và tên', 'Gmail', 'Ngày đăng ký', 'Số bài đã làm', 'Lần làm gần nhất', 'Gmail phụ huynh', 'SĐT phụ huynh', 'Loại', 'Ngày sinh']];
const TAB_VIP = ['HS VIP', ['Mã số', 'Họ và tên', 'SĐT phụ huynh', 'Lớp / ghi chú', 'Gmail học sinh', 'Gmail phụ huynh', 'Lần đầu vào', 'Số lần vào web', 'Lần vào gần nhất', 'Số bài đã làm']];
const TAB_TD = ['HS tự do', ['Mã số', 'Họ và tên', 'Ngày sinh', 'Gmail phụ huynh', 'SĐT phụ huynh', 'Ngày ghi danh', 'Số lần vào web', 'Lần vào gần nhất', 'Số bài đã làm', 'Gmail học sinh']];
const TAB_LUOT = ['Lượt làm', ['Thời gian bắt đầu', 'Mã số', 'Mã đề']];
const TAB_CHO = ['Cho làm lại', ['Mã số', 'Mã đề (để trống = mọi đề)', 'Số lần được làm thêm', 'Ghi chú', 'Ngày cho phép']];
const TAB_BAI = ['Bài làm HS', ['ID', 'Thời gian nộp', 'Mã số', 'Họ và tên', 'Mã đề', 'Tên đề', 'Điểm', 'Thời gian làm (giây)', 'Tự nộp do', 'Gửi Gmail', 'Trả lời (JSON)', 'Hoán vị (JSON)']];
const TAB_TK = ['Thống kê tuần', ['Tuần', 'Mã số', 'Họ và tên', 'Loại', 'Số đề miễn phí đã làm', 'Điểm trung bình', 'Chi tiết (đề – điểm)', 'Gmail phụ huynh', 'Đã gửi thư']];

/* ============================================================ CÀI ĐẶT */
function caiDat() {
  const P = PropertiesService.getScriptProperties();
  if (!P.getProperty('BI_MAT')) P.setProperty('BI_MAT', Utilities.getUuid() + Utilities.getUuid());
  if (!P.getProperty('RESET_174')) { resetTaiKhoanCu_(); P.setProperty('RESET_174', now_()); }
  [TAB_VIP, TAB_TD, TAB_HS, TAB_BAI, TAB_LUOT, TAB_CHO, TAB_TK].forEach(tab_);
  const ss = SpreadsheetApp.openById(SHEET_ID), v = ss.getSheetByName(TAB_VIP[0]), t = ss.getSheetByName(TAB_TD[0]);
  try { ss.setActiveSheet(v); ss.moveActiveSheet(1); ss.setActiveSheet(t); ss.moveActiveSheet(2); } catch (e) { }
  ScriptApp.getProjectTriggers().forEach(tr => { if (['dongBoHs', 'baoCaoTuan'].indexOf(tr.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(tr); });
  ScriptApp.newTrigger('dongBoHs').timeBased().everyMinutes(10).create();
  ScriptApp.newTrigger('baoCaoTuan').timeBased().onWeekDay(ScriptApp.WeekDay.SUNDAY).atHour(19).create();
  dongBoHs();
  Logger.log('ĐÃ SẴN SÀNG. Thầy nhập học sinh VIP vào tab "HS VIP" (Mã số · Họ và tên · SĐT phụ huynh). Thư còn gửi được hôm nay: ' + MailApp.getRemainingDailyQuota());
}
/* đổi tên tab "Học sinh" cũ (tài khoản tự đăng ký từ trước) – các em phải đăng nhập lại theo cách mới */
function resetTaiKhoanCu_() {
  const ss = SpreadsheetApp.openById(SHEET_ID), sh = ss.getSheetByName(TAB_HS[0]);
  if (sh) { let ten = 'Học sinh (cũ trước 174)', i = 2; while (ss.getSheetByName(ten)) ten = 'Học sinh (cũ trước 174) ' + (i++); sh.setName(ten); }
}
function tab_(def) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(def[0]);
  if (!sh) {
    sh = ss.insertSheet(def[0]);
    sh.getRange(1, 1, 1, def[1].length).setValues([def[1]]).setFontWeight('bold').setBackground(def === TAB_VIP ? '#fff2cc' : def === TAB_TD ? '#d9ead3' : '#dceBfa');
    sh.setFrozenRows(1);
    sh.getRange('A:A').setNumberFormat('@');
    if (def === TAB_HS) { sh.getRange('C:C').setNumberFormat('@'); sh.getRange('G:H').setNumberFormat('@'); }
    if (def === TAB_VIP) {
      sh.getRange('C:C').setNumberFormat('@');
      sh.getRange('A1').setNote('Thầy nhập: Mã số (VD 11-0001), Họ và tên đầy đủ có dấu, SĐT phụ huynh (ghi cả bố và mẹ được: 0912345678 / 0987654321 – em gõ 1 trong các số là vào được). Học sinh phải gõ đúng cả 3 mới vào được. Xoá dòng = mất quyền đăng nhập.');
      sh.getRange('E1').setNote('Cột E → J máy chủ tự ghi khi em đăng nhập. Thầy không cần điền.');
      sh.setColumnWidth(2, 200); sh.setColumnWidth(5, 220); sh.setColumnWidth(6, 220);
    }
    if (def === TAB_TD) { sh.getRange('C:E').setNumberFormat('@'); sh.getRange('A1').setNote('Học sinh tự do (miễn phí) tự ghi danh trên web. Máy tự cấp mã số. Xoá dòng = em đó phải ghi danh lại.'); sh.setColumnWidth(2, 200); sh.setColumnWidth(4, 220); }
    if (def === TAB_LUOT) sh.getRange('A:C').setNumberFormat('@');
    if (def === TAB_CHO) { sh.getRange('A:B').setNumberFormat('@'); sh.getRange('A2').setNote('Thầy cho học sinh làm lại: ghi Mã số, Mã đề (để trống = mọi đề), Số lần được làm thêm.'); }
    if (def === TAB_BAI) sh.getRange('C:C').setNumberFormat('@');
  }
  return sh;
}

/* ============================================================ CỔNG VÀO */
function doGet(e) { return out_(route_((e && e.parameter) || {})); }
function doPost(e) {
  let p = {};
  try { p = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return out_({ ok: false, error: 'Dữ liệu gửi lên không đúng.' }); }
  return out_(route_(p));
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function route_(p) {
  try {
    const a = String(p.a || '');
    switch (a) {
      case 'ping': return { ok: true, v: 7, app: 'hoc-sinh' };
      case 'hs_app': return datMayHs_(tamDn_(apiAppDn_(p)), p);  // bản 193: APP HỌC SINH VIP (mã + SĐT PH + 2 Gmail, không cần họ tên) · bản 243: mở tạm
      case 'hs_vip': return datMayHs_(tamDn_(apiVipDn_(p)), p);  // học sinh VIP đăng nhập (mã + họ tên + SĐT PH + 2 Gmail) · bản 243: mở tạm
      case 'hs_td': return apiTuDo_(p);           // học sinh tự do ghi danh / đăng nhập lại
      case 'hs_kt': case 'hs_dk':
        return { ok: false, cu: true, error: 'Web đã đổi cách đăng nhập. Em tải lại trang (Ctrl + F5) rồi đăng nhập theo mẫu mới nhé.' };
    }
    /* các lệnh dưới đây cần vé đăng nhập */
    if (['hs_dn', 'hs_luu', 'hs_xem', 'hs_mail', 'hs_bd', 'hs_ph', 'hs_vao', 'hs_may'].indexOf(a) < 0) return { ok: false, error: 'Yêu cầu không hợp lệ.' };
    const ma = ma_(p.ma);
    if (!ma || !veOk_(ma, p.tok)) return { ok: false, khong: true, error: 'Em đăng nhập lại nhé (web đã đổi cách đăng nhập để bảo vệ tài khoản).' };
    const bi = biDayRa_(ma, p);                   // bản 248: mã này đã đăng nhập trên 2 máy khác mới hơn → máy này tự thoát
    if (bi) return { ok: false, khong: true, bi: true, error: bi };
    if (a === 'hs_may') return { ok: true };
    switch (a) {
      case 'hs_dn': {                             // bản 243: mỗi lần mở App HS VIP – học sinh quá hạn đang mở tạm bị trừ 1 lần
        const t = tamVao_(ma, true);
        if (t && t.het) return { ok: false, khong: true, tam: 0, error: TAM_HET };
        const r = apiDangNhap_(p);
        if (t && r && r.ok) { r.tam = t.con; r.tb = tamTb_(t.con); }
        return r;
      }
      case 'hs_vao': return apiVao_(p);
      case 'hs_luu': return apiLuuBai_(p);
      case 'hs_xem': return apiXemBai_(p);
      case 'hs_mail': return apiGuiMail_(p);
      case 'hs_bd': return apiBatDau_(p);
      case 'hs_ph': return apiThemPh_(p);
    }
    return { ok: false, error: 'Yêu cầu không hợp lệ.' };
  } catch (err) {
    console.error(err && err.stack || err);
    if (/Lock|timed out|Service invoked too many times/i.test(String(err))) return { ok: false, busy: true, error: 'Máy chủ đang bận, em thử lại sau vài giây.' };
    return { ok: false, error: 'Máy chủ gặp lỗi, em thử lại sau ít phút nhé.' };
  }
}

/* ============================================================ TIỆN ÍCH */
function now_() { return Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy HH:mm:ss'); }
function today_() { return Utilities.formatDate(new Date(), TZ, 'yyyyMMdd'); }
function vn_(x) { return String(Math.round(x * 100) / 100).replace('.', ','); }
function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function safe_(s) { s = String(s == null ? '' : s); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function norm_(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim(); }
function slug_(t) { return norm_(t).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'tai-lieu'; }
function mask_(g) { const m = String(g || '').match(/^(.{1,2})[^@]*(@.+)$/); return m ? m[1] + '***' + m[2] : ''; }
function dsMail_(hs) { const a = [hs.gmail, hs.gmailPh].map(x => String(x || '').trim().toLowerCase()).filter(gmailOk_); return a.filter((x, i) => a.indexOf(x) === i); }
function maskHs_(hs) { return dsMail_(hs).map(mask_).join(' và '); }
function ma_(s) { s = String(s || '').trim(); return MA_RE.test(s) ? s : ''; }
function sdt_(s) { let d = String(s || '').replace(/\D/g, ''); if (d.indexOf('84') === 0 && d.length >= 11) d = '0' + d.slice(2); return d; }
function sdtOk_(s) { return /^0\d{9,10}$/.test(sdt_(s)); }
function sdtCung_(a, b) { b = sdt_(b); return String(a || '').split(/[\/,;|]+/).some(x => { x = sdt_(x); return x.length >= 9 && b.length >= 9 && x.slice(-9) === b.slice(-9); }); }   // ô SĐT có thể ghi nhiều số: bố / mẹ
const VOWEL = /[aăâeêioôơuưyáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function chuanTen_(s) { return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase().split(' ').map(w => w ? w.charAt(0).toUpperCase() + w.slice(1) : '').join(' '); }
function loiTen_(s) {
  s = String(s || '').trim();
  if (!s || s.length > 60) return 'Em ghi họ và tên đầy đủ nhé.';
  if (/[^A-Za-zÀ-ỹĐđ\s]/.test(s)) return 'Họ và tên chỉ gồm chữ cái, không ghi số hay dấu chấm.';
  const w = s.split(/\s+/);
  if (w.length < 2) return 'Em ghi đầy đủ cả họ và tên (ví dụ: Nguyễn Văn An).';
  if (w.some(x => !VOWEL.test(x) || (x.length === 1 && !/^[yýỳỷỹỵ]$/i.test(x)))) return 'Em ghi đầy đủ, không viết tắt nhé.';
  return '';
}
function gmailOk_(s) { return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(String(s || '').trim()) && String(s).length <= 80; }
function ngaySinh_(s) {
  const m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (!m) return '';
  const d = +m[1], mo = +m[2], y = +m[3], nam = new Date().getFullYear();
  if (y < nam - 30 || y > nam - 4 || mo < 1 || mo > 12 || d < 1 || d > new Date(y, mo, 0).getDate()) return '';
  return ('0' + d).slice(-2) + '/' + ('0' + mo).slice(-2) + '/' + y;
}
/* vé đăng nhập: HMAC(mã số) – máy chủ cấp khi đăng nhập đúng, không đoán được */
function ve_(ma) {
  const k = PropertiesService.getScriptProperties().getProperty('BI_MAT') || 'chua-cai-dat';
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature('hs|' + ma, k)).slice(0, 24);
}
/* ---------- BẢN 226 (ĐÃ THAY bằng bản 248 ngay dưới: tối đa 2 máy bất kì): MỖI MÃ SỐ 3 MÁY THEO LOẠI ----------
   Lưu ở Script Properties "may_<mã>" = {dt:{id,t}, mtb:…, mt:…}. Đăng nhập máy mới cùng loại → thay máy cũ; máy cũ gửi lệnh
   bất kỳ (App HS VIP kiểm mỗi 90 giây) sẽ bị báo khong → tự thoát. Máy chưa có chỗ (đăng nhập từ trước bản 226) tự nhận chỗ.
   Thầy gỡ hết máy của 1 em: chạy goMayHs("09-0001") trong trình soạn Apps Script. */
const LOAI_MAY_HS = { dt: 'điện thoại', mtb: 'máy tính bảng', mt: 'máy tính' };
function mayIdHs_(p) { const id = String(p.may || ''); return /^[A-Za-z0-9]{8,24}$/.test(id) ? id : ''; }
function loaiHs_(p) { const l = String(p.loai || ''); return LOAI_MAY_HS[l] ? l : ''; }
function mayHs_(ma) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('may_' + ma) || '{}') || {}; } catch (e) { return {}; } }
function ghiMayHs_(ma, o) { PropertiesService.getScriptProperties().setProperty('may_' + ma, JSON.stringify(o)); }
/* ---------- BẢN 248 (thay luật 3 máy theo loại của bản 226): MỖI MÃ SỐ VIP TỐI ĐA 2 MÁY BẤT KÌ
   (1 máy của học sinh + 1 máy của phụ huynh – điện thoại, máy tính bảng hay máy tính đều tính là 1 máy).
   "may_<mã>" = {ds:[{id,n,t}, …]} xếp từ máy đăng nhập sớm nhất → muộn nhất. Máy thứ 3 đăng nhập → máy đăng nhập
   sớm nhất bị gạch khỏi danh sách và tự thoát ở lần kiểm kế tiếp (App HS VIP kiểm mỗi 90 giây + khi mở lại app).
   Máy đã có chỗ đăng nhập lại → chuyển thành máy mới nhất. Dữ liệu kiểu cũ (bản 226) tự chuyển: giữ 2 máy đăng nhập muộn nhất. */
const MAX_MAY_HS = 2;
function soNgay_(t) { const m = String(t || '').match(/^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})/); return m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +m[6]).getTime() : 0; }
function dsMayHs_(ma) {
  const o = mayHs_(ma);
  if (Array.isArray(o.ds)) return o.ds.filter(x => x && x.id);
  const L = Object.keys(LOAI_MAY_HS).map(k => o[k]).filter(x => x && x.id).map(x => ({ id: x.id, n: soNgay_(x.t), t: x.t || '' }));   // kiểu cũ bản 226
  L.sort((a, b) => a.n - b.n);
  return L.slice(-MAX_MAY_HS);
}
function datMayHs_(r, p) {                       // sau khi đăng nhập VIP thành công: máy này thành máy mới nhất; quá 2 máy → bỏ máy sớm nhất
  const lk = LockService.getScriptLock(); let khoa = false;
  try {
    const id = mayIdHs_(p), hs = r && r.ok && r.hs;
    if (!hs || hs.loai !== 'VIP' || !id) return r;
    khoa = lk.tryLock(8000);
    const L = dsMayHs_(hs.ma).filter(x => x.id !== id);
    L.push({ id: id, n: Date.now(), t: now_() });
    ghiMayHs_(hs.ma, { ds: L.slice(-MAX_MAY_HS) });
  } catch (e) { } finally { if (khoa) lk.releaseLock(); }
  return r;
}
function biDayRa_(ma, p) {
  const id = mayIdHs_(p); if (!id) return '';
  const o = mayHs_(ma), L = dsMayHs_(ma);
  if (L.some(x => x.id === id)) { if (!Array.isArray(o.ds)) { try { ghiMayHs_(ma, { ds: L }); } catch (e) { } } return ''; }
  if (L.length < MAX_MAY_HS) { L.push({ id: id, n: Date.now(), t: now_() }); try { ghiMayHs_(ma, { ds: L }); } catch (e) { } return ''; }   // còn chỗ (máy đăng nhập từ trước) → tự nhận chỗ
  return 'Mã số ' + ma + ' vừa đăng nhập trên máy thứ 3 nên máy này đã tự thoát. Mỗi mã số chỉ dùng tối đa 2 máy (1 máy của em + 1 máy của bố/mẹ). Đây là máy của em thì em đăng nhập lại nhé (máy đăng nhập sớm nhất còn lại sẽ tự thoát).';
}
function goMayHs(ma) { PropertiesService.getScriptProperties().deleteProperty('may_' + ma_(ma)); }
function veOk_(ma, tok) { return !!tok && String(tok) === ve_(ma); }
function doc_(def, cols) { const sh = tab_(def), n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, cols || def[1].length).getDisplayValues(); }

/* tìm học sinh trong 2 danh sách gốc */
function timVip_(ma) { const v = doc_(TAB_VIP); for (let i = 0; i < v.length; i++) if (String(v[i][0]).trim() === ma) return { row: i + 2, r: v[i] }; return null; }
function timTd_(ma) { const v = doc_(TAB_TD); for (let i = 0; i < v.length; i++) if (String(v[i][0]).trim() === ma) return { row: i + 2, r: v[i] }; return null; }
/* tìm học sinh (dùng cho mọi lệnh): còn trong danh sách gốc + dòng ở tab "Học sinh" (DeVIP/BTVN đọc tab này) */
function timHs_(ma) {
  let goc = timVip_(ma), loai = 'VIP';
  if (!goc) { goc = timTd_(ma); loai = 'Tự do'; }
  if (!goc) return null;
  const r = goc.r;
  const hs = loai === 'VIP'
    ? { ma, ten: r[1], gmail: r[4], gmailPh: r[5], sdt: r[2], loai, goc: goc.row, ns: '' }
    : { ma, ten: r[1], gmail: r[9], gmailPh: r[3], sdt: r[4], loai, goc: goc.row, ns: r[2] };
  const m = guong_(hs); hs.row = m.row; hs.so = m.so;
  return hs;
}
/* tab "Học sinh" (gương): cùng cột như cũ cho DeVIP / BTVN */
function guong_(hs) {
  const sh = tab_(TAB_HS), n = sh.getLastRow();
  const v = n < 2 ? [] : sh.getRange(2, 1, n - 1, 10).getDisplayValues();
  for (let i = 0; i < v.length; i++) if (v[i][0] === hs.ma) {
    const r = v[i];
    if (r[1] !== hs.ten || r[2] !== (hs.gmail || '') || r[6] !== (hs.gmailPh || '') || r[7] !== String(hs.sdt || '').trim() || r[8] !== hs.loai)
      sh.getRange(i + 2, 2, 1, 2).setValues([[safe_(hs.ten), safe_(hs.gmail || '')]]),
      sh.getRange(i + 2, 7, 1, 4).setValues([[safe_(hs.gmailPh || ''), "'" + String(hs.sdt || '').trim(), hs.loai, "'" + (hs.ns || '')]]);
    return { row: i + 2, so: +r[4] || 0 };
  }
  sh.appendRow(["'" + hs.ma, safe_(hs.ten), safe_(hs.gmail || ''), "'" + now_(), 0, '', safe_(hs.gmailPh || ''), "'" + String(hs.sdt || '').trim(), hs.loai, "'" + (hs.ns || '')]);
  return { row: sh.getLastRow(), so: 0 };
}
/* hẹn giờ 10 phút: xoá khỏi tab "Học sinh" các mã thầy đã xoá khỏi "HS VIP" / "HS tự do" (mất quyền cả đề VIP) */
function dongBoHs() {
  const L = LockService.getScriptLock(); if (!L.tryLock(20000)) return;
  try {
    const co = {}; doc_(TAB_VIP, 1).forEach(r => { if (r[0]) co[String(r[0]).trim()] = 1; }); doc_(TAB_TD, 1).forEach(r => { if (r[0]) co[String(r[0]).trim()] = 1; });
    const sh = tab_(TAB_HS), n = sh.getLastRow(); if (n < 2) return;
    const v = sh.getRange(2, 1, n - 1, 1).getDisplayValues();
    for (let i = v.length - 1; i >= 0; i--) if (v[i][0] && !co[v[i][0]]) sh.deleteRow(i + 2);
  } finally { L.releaseLock(); }
}
function goiHs_(hs) { return { ma: hs.ma, ten: hs.ten, loai: hs.loai, gm: maskHs_(hs), gs: gmailOk_(hs.gmail), gp: gmailOk_(hs.gmailPh), tok: ve_(hs.ma) }; }
function demVao_(hs) {
  const C = CacheService.getScriptCache(), k = 'vao_' + hs.ma; if (C.get(k)) return; C.put(k, '1', 1800);   // 30 phút tính 1 lần
  const tab = hs.loai === 'VIP' ? TAB_VIP : TAB_TD, sh = tab_(tab), cSo = hs.loai === 'VIP' ? 8 : 7;
  const cur = sh.getRange(hs.goc, cSo, 1, 2).getDisplayValues()[0];
  sh.getRange(hs.goc, cSo, 1, 2).setValues([[(+cur[0] || 0) + 1, "'" + now_()]]);
  if (hs.loai === 'VIP' && !sh.getRange(hs.goc, 7).getDisplayValue()) sh.getRange(hs.goc, 7).setValue("'" + now_());
}

/* ============================================================ BẢN 243: MỞ TẠM CHO HỌC SINH QUÁ HẠN
   Sheet trợ giảng: học sinh quá hạn dùng app, thầy bấm ô "Mở tạm 10 lần" → tệp DongBoHSVIP cộng 10 vào
   Script Properties "tam_<mã>" (cùng dự án nên dùng chung). Mỗi lần em mở App HS VIP (đăng nhập hoặc mở lại app;
   trong 30 phút chỉ tính 1 lần) trừ 1 và báo "Em còn n lần vào app…". Hết lượt → không vào được nữa.
   Không có khoá "tam_<mã>" = em còn hạn bình thường, không bị trừ gì. */
const TAM_NHAC = 'Em nhanh chóng hoàn thành học phí để tiếp tục vào app (nếu có gì sai sót em hãy liên hệ a/c hỗ trợ em!)';
const TAM_HET = '⛔ Em đã dùng hết số lần vào app tạm thời. ' + TAM_NHAC;
function tamTb_(n) { return n > 0 ? '⏳ Em còn ' + n + ' lần vào app. ' + TAM_NHAC : '⏳ Đây là lần vào app tạm thời cuối cùng của em. ' + TAM_NHAC; }
function tamVao_(ma, tru) {
  if (!ma) return null;
  const P = PropertiesService.getScriptProperties(), v = P.getProperty('tam_' + ma);
  if (v === null) return null;
  let n = Math.max(0, parseInt(v, 10) || 0);
  if (!tru) return n > 0 ? { con: n } : { het: true };
  const C = CacheService.getScriptCache(), k = 'tamv_' + ma;
  if (C.get(k)) return { con: n };                 // vừa tính trong 30 phút qua → không trừ thêm
  if (n <= 0) return { het: true };
  const L = LockService.getScriptLock(); L.waitLock(10000);
  try {
    n = Math.max(0, parseInt(P.getProperty('tam_' + ma), 10) || 0);
    if (n <= 0) return { het: true };
    n--; P.setProperty('tam_' + ma, String(n)); C.put(k, '1', 1800);
  } finally { L.releaseLock(); }
  return { con: n };
}
function tamDn_(r) {                               // sau khi đăng nhập VIP đúng thông tin
  try {
    const ma = r && r.ok && r.hs && r.hs.ma; if (!ma) return r;
    const t = tamVao_(ma, true); if (!t) return r;
    if (t.het) return { ok: false, tam: 0, error: TAM_HET };
    r.tam = t.con; r.tb = tamTb_(t.con);
  } catch (e) { }
  return r;
}

/* ============================================================ API ĐĂNG NHẬP */
function apiVipDn_(p) {
  const ma = ma_(p.ma), ten = chuanTen_(p.ten), sdt = sdt_(p.sdt);
  const gmail = String(p.gmail || '').trim().toLowerCase(), gmailPh = String(p.gmailPh || '').trim().toLowerCase();
  if (!ma) return { ok: false, o: 'ma', error: 'Mã số dạng 11-0001 (thầy đã cấp cho em).' };
  const lt = loiTen_(ten); if (lt) return { ok: false, o: 'ten', error: lt };
  if (!sdtOk_(sdt)) return { ok: false, o: 'sdt', error: 'Số điện thoại phụ huynh gồm 10 chữ số, ví dụ 0912345678.' };
  if (!gmailOk_(gmail)) return { ok: false, o: 'gm', error: 'Gmail của học sinh chưa đúng, ví dụ: tenem@gmail.com' };
  if (!gmailOk_(gmailPh)) return { ok: false, o: 'gp', error: 'Gmail của phụ huynh chưa đúng, ví dụ: tenbo.me@gmail.com' };
  const C = CacheService.getScriptCache(), kSai = 'sai_' + ma, sai = +C.get(kSai) || 0;
  if (sai >= GIOI_HAN.SAI_DN_MOI_MA) return { ok: false, error: 'Em nhập sai quá nhiều lần. Em đợi 30 phút rồi thử lại, hoặc nhắn thầy (Zalo 0365.201.693).' };
  const g = timVip_(ma);
  if (!g || norm_(g.r[1]) !== norm_(ten) || !sdtCung_(g.r[2], sdt)) {
    C.put(kSai, String(sai + 1), 1800);
    return { ok: false, error: 'Thông tin chưa khớp danh sách học sinh VIP của thầy. Em kiểm tra lại mã số, họ tên (có dấu) và SĐT phụ huynh đã đăng ký với thầy. Em không phải học sinh VIP thì chọn “Học sinh tự do”.' };
  }
  C.remove(kSai);
  const L = LockService.getScriptLock(); L.waitLock(15000);
  let hs;
  try {
    tab_(TAB_VIP).getRange(g.row, 5, 1, 2).setValues([[safe_(gmail), safe_(gmailPh)]]);
    hs = timHs_(ma); demVao_(hs);
  } finally { L.releaseLock(); }
  return { ok: true, hs: goiHs_(hs), bai: dsBai_(ma), luot: luot_(ma) };
}
/* bản 193: APP HỌC SINH VIP – đăng nhập bằng mã số + SĐT phụ huynh (đúng danh sách HS VIP) + Gmail học sinh + Gmail phụ huynh */
function apiAppDn_(p) {
  const ma = ma_(p.ma), sdt = sdt_(p.sdt);
  const gmail = String(p.gmail || '').trim().toLowerCase(), gmailPh = String(p.gmailPh || '').trim().toLowerCase();
  if (!ma) return { ok: false, o: 'ma', error: 'Mã số dạng 09-0001 (thầy đã cấp cho em).' };
  if (!sdtOk_(sdt)) return { ok: false, o: 'sdt', error: 'Số điện thoại phụ huynh gồm 10 chữ số, ví dụ 0912345678.' };
  if (!gmailOk_(gmail)) return { ok: false, o: 'gm', error: 'Gmail của học sinh chưa đúng, ví dụ: tenem@gmail.com' };
  if (!gmailOk_(gmailPh)) return { ok: false, o: 'gp', error: 'Gmail của phụ huynh chưa đúng, ví dụ: tenbo.me@gmail.com' };
  const C = CacheService.getScriptCache(), kSai = 'sai_' + ma, sai = +C.get(kSai) || 0;
  if (sai >= GIOI_HAN.SAI_DN_MOI_MA) return { ok: false, error: 'Em nhập sai quá nhiều lần. Em đợi 30 phút rồi thử lại, hoặc nhắn thầy (Zalo 0365.201.693).' };
  const g = timVip_(ma);
  if (!g || !sdtCung_(g.r[2], sdt)) {
    C.put(kSai, String(sai + 1), 1800);
    return { ok: false, error: 'Mã số và SĐT phụ huynh chưa khớp danh sách học sinh VIP của thầy. Em kiểm tra lại mã số thầy cấp và SĐT bố/mẹ đã đăng ký với thầy nhé.' };
  }
  C.remove(kSai);
  const L = LockService.getScriptLock(); L.waitLock(15000);
  let hs;
  try {
    tab_(TAB_VIP).getRange(g.row, 5, 1, 2).setValues([[safe_(gmail), safe_(gmailPh)]]);
    hs = timHs_(ma); demVao_(hs);
  } finally { L.releaseLock(); }
  return { ok: true, hs: goiHs_(hs), bai: dsBai_(ma), luot: luot_(ma) };
}
function apiTuDo_(p) {
  const ten = chuanTen_(p.ten), ns = ngaySinh_(p.ns), sdt = sdt_(p.sdt), gmailPh = String(p.gmailPh || '').trim().toLowerCase(), gmail = String(p.gmail || '').trim().toLowerCase();
  const lt = loiTen_(ten); if (lt) return { ok: false, o: 'ten', error: lt };
  if (!ns) return { ok: false, o: 'ns', error: 'Em chọn đủ ngày, tháng, năm sinh nhé.' };
  if (!gmailOk_(gmailPh)) return { ok: false, o: 'gp', error: 'Gmail của phụ huynh chưa đúng, ví dụ: tenbo.me@gmail.com' };
  if (!sdtOk_(sdt)) return { ok: false, o: 'sdt', error: 'Số điện thoại phụ huynh gồm 10 chữ số, ví dụ 0912345678.' };
  if (gmail && !gmailOk_(gmail)) return { ok: false, o: 'gm', error: 'Gmail của học sinh chưa đúng.' };
  const C = CacheService.getScriptCache(), kh = 'dk_' + Utilities.formatDate(new Date(), TZ, 'yyyyMMddHH');
  if ((+C.get(kh) || 0) >= GIOI_HAN.DANG_KY_MOI_GIO) return { ok: false, busy: true, error: 'Đang có quá nhiều lượt ghi danh, em thử lại sau ít phút.' };
  const L = LockService.getScriptLock(); L.waitLock(15000);
  let hs, moi = false;
  try {
    const sh = tab_(TAB_TD), v = doc_(TAB_TD);
    let row = -1;
    for (let i = 0; i < v.length; i++) if (norm_(v[i][1]) === norm_(ten) && v[i][2] === ns && sdtCung_(v[i][4], sdt)) { row = i + 2; break; }
    if (row > 0) {
      sh.getRange(row, 4).setValue(safe_(gmailPh));
      if (gmail) sh.getRange(row, 10).setValue(safe_(gmail));
      hs = timHs_(String(v[row - 2][0]).trim());
    } else {
      const P = PropertiesService.getScriptProperties();
      let so = +P.getProperty('SO_TU_DO') || 50000, ma;
      const co = {}; v.forEach(r => co[r[0]] = 1);
      do { so++; ma = ns.slice(-2) + '-' + String(so).padStart(5, '0'); } while (co[ma] || timVip_(ma));
      P.setProperty('SO_TU_DO', String(so));
      sh.appendRow(["'" + ma, safe_(ten), "'" + ns, safe_(gmailPh), "'" + sdt, "'" + now_(), 0, '', 0, safe_(gmail)]);
      moi = true; C.put(kh, String((+C.get(kh) || 0) + 1), 3700);
      hs = timHs_(ma);
    }
    demVao_(hs);
  } finally { L.releaseLock(); }
  return { ok: true, moi, hs: goiHs_(hs), bai: dsBai_(hs.ma), luot: luot_(hs.ma) };
}
function apiDangNhap_(p) {
  const ma = ma_(p.ma), hs = timHs_(ma);
  if (!hs) return { ok: false, khong: true, error: 'Tài khoản ' + ma + ' không còn trong danh sách. Em đăng nhập lại nhé.' };
  return { ok: true, hs: goiHs_(hs), bai: dsBai_(ma), luot: luot_(ma) };
}
function apiVao_(p) {
  const hs = timHs_(ma_(p.ma)); if (!hs) return { ok: false, khong: true, error: 'Em đăng nhập lại nhé.' };
  demVao_(hs); return { ok: true };
}
/* bổ sung Gmail (giữ để tương thích) */
function apiThemPh_(p) {
  const ma = ma_(p.ma), gmail = String(p.gmail || '').trim().toLowerCase(), gmailPh = String(p.gmailPh || '').trim().toLowerCase();
  if (gmail && !gmailOk_(gmail)) return { ok: false, error: 'Gmail của học sinh chưa đúng, ví dụ: tenem@gmail.com' };
  if (gmailPh && !gmailOk_(gmailPh)) return { ok: false, error: 'Gmail của phụ huynh chưa đúng, ví dụ: tenbo.me@gmail.com' };
  if (!gmail && !gmailPh) return { ok: false, error: 'Em nhập Gmail nhé.' };
  const L = LockService.getScriptLock(); L.waitLock(15000);
  try {
    let hs = timHs_(ma); if (!hs) return { ok: false, khong: true, error: 'Không tìm thấy mã số ' + ma + '.' };
    if (hs.loai === 'VIP') { const sh = tab_(TAB_VIP); if (gmail) sh.getRange(hs.goc, 5).setValue(safe_(gmail)); if (gmailPh) sh.getRange(hs.goc, 6).setValue(safe_(gmailPh)); }
    else { const sh = tab_(TAB_TD); if (gmail) sh.getRange(hs.goc, 10).setValue(safe_(gmail)); if (gmailPh) sh.getRange(hs.goc, 4).setValue(safe_(gmailPh)); }
    hs = timHs_(ma);
    return { ok: true, gm: maskHs_(hs), gs: gmailOk_(hs.gmail), gp: gmailOk_(hs.gmailPh) };
  } finally { L.releaseLock(); }
}

/* ============================================================ BÀI LÀM */
function dsBai_(ma) {
  const v = doc_(TAB_BAI, 9), sh = tab_(TAB_BAI), raw = v.length ? sh.getRange(2, 3, v.length, 1).getValues() : [], out = [];   // bản 210: đọc đúng mã bị đổi thành ngày
  for (let i = v.length - 1; i >= 0 && out.length < 300; i--) if (maChu_(raw[i][0], v[i][2]) === ma) out.push({ id: v[i][0], t: v[i][1], made: v[i][4], ten: v[i][5], diem: v[i][6], cheat: v[i][8] });
  return out;
}
/* ---------- mỗi mã số làm mỗi đề 1 lần; thầy cho thêm ở tab "Cho làm lại";
              bản 6: bài bị TỰ NỘP DO VI PHẠM thì được làm lại, tối đa 3 lần ---------- */
function maChu_(v, hien) {   // bản 210: Sheet tự đổi mã số thành NGÀY (09-0414 → tháng 9 năm 414 / "-542505"; 11-0000 → "11-2000") → đọc lại đúng
  let d = null;
  if (v instanceof Date) d = new Date(v.getTime() + 2 * 864e5);
  else if (typeof v === 'number' && isFinite(v) && Math.abs(v) >= 1) d = new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 864e5 + 432e5);
  if (!d || isNaN(d.getTime())) return String(hien != null ? hien : (v == null ? '' : v)).trim();
  let y = d.getUTCFullYear(); const m = d.getUTCMonth() + 1;
  if (y >= 1930 && y <= 1999) y -= 1900; else if (y >= 2000 && y <= 2029) y -= 2000;
  return ('0' + m).slice(-2) + '-' + ('000' + y).slice(-4);
}
function luot_(ma) {
  const m = {}, them = { '*': 0 }, vp = {};
  const cong = (made, k) => { made = String(made || '').trim(); if (!made) return; (m[made] = m[made] || { bd: 0, nop: 0 })[k]++; };
  const sh = tab_(TAB_BAI), n = sh.getLastRow();
  (n < 2 ? [] : sh.getRange(2, 1, n - 1, 9).getValues()).forEach(r => { if (maChu_(r[2]) === ma) { cong(r[4], 'nop'); if (String(r[8] || '').trim()) vp[r[4]] = (vp[r[4]] || 0) + 1; } });
  doc_(TAB_LUOT, 3).forEach(r => { if (maChu_(r[1]) === ma) cong(r[2], 'bd'); });
  doc_(TAB_CHO, 3).forEach(r => {
    if (maChu_(r[0]) !== ma) return;
    const k = String(r[1] || '').trim() || '*', n2 = r[2] === '' || r[2] == null ? 1 : Math.max(0, Math.floor(+r[2] || 0));
    them[k] = (them[k] || 0) + n2;
  });
  const goc = timVip_(ma) ? GIOI_HAN.LUOT_VIP_MIEN_PHI : 1;      // bản 229: VIP được 3 lượt mỗi đề miễn phí
  const out = { '*': { da: 0, duoc: goc + them['*'] } };
  const keys = {}; Object.keys(m).concat(Object.keys(them)).forEach(k => { if (k !== '*') keys[k] = 1; });
  Object.keys(keys).forEach(k => {
    const x = m[k] || { bd: 0, nop: 0 }, v = Math.min(GIOI_HAN.LAM_LAI_VI_PHAM, vp[k] || 0);
    out[k] = { da: Math.max(x.bd, x.nop), bd: x.bd, duoc: goc + them['*'] + (them[k] || 0) + v, vp: v, vpMax: GIOI_HAN.LAM_LAI_VI_PHAM };
  });
  return out;
}
function apiBatDau_(p) {
  const ma = ma_(p.ma), made = String(p.made || '').trim().slice(0, 60);
  if (!made) return { ok: false, error: 'Thiếu mã đề.' };
  if (!timHs_(ma)) return { ok: false, khong: true, error: 'Em đăng nhập lại nhé.' };
  const L = LockService.getScriptLock(); L.waitLock(15000);
  try {
    const lt = luot_(ma), x = lt[made] || { da: 0, duoc: lt['*'].duoc, vp: 0 };
    if (x.da >= x.duoc) return { ok: false, het: true, da: x.da, duoc: x.duoc, vp: x.vp || 0, vpMax: GIOI_HAN.LAM_LAI_VI_PHAM,
      error: (x.duoc > 1 ? 'Em đã làm đề này đủ ' + x.da + ' lần. ' : 'Em đã làm đề này rồi. ') + 'Muốn làm thêm, em nhắn thầy cho phép (Zalo 0365.201.693).' };
    const sh = tab_(TAB_LUOT), t = now_();
    for (let i = x.bd || 0; i < x.da; i++) sh.appendRow(["'" + t + ' (bù bài nộp trước)', "'" + ma, "'" + made]);
    sh.appendRow(["'" + t, "'" + ma, "'" + made]);
    return { ok: true, da: x.da + 1, duoc: x.duoc, vp: x.vp || 0, vpMax: GIOI_HAN.LAM_LAI_VI_PHAM };
  } finally { L.releaseLock(); }
}
function apiXemBai_(p) {
  const ma = ma_(p.ma), id = String(p.id || ''); if (!/^[A-Za-z0-9-]{6,40}$/.test(id)) return { ok: false, error: 'Thiếu thông tin bài làm.' };
  const sh = tab_(TAB_BAI), n = sh.getLastRow(); if (n < 2) return { ok: false, error: 'Không tìm thấy bài làm.' };
  const ids = sh.getRange(2, 1, n - 1, 1).getDisplayValues();
  let r = -1; for (let i = ids.length - 1; i >= 0; i--) if (ids[i][0] === id) { r = i + 2; break; }
  if (r < 0) return { ok: false, error: 'Không tìm thấy bài làm.' };
  const v = sh.getRange(r, 1, 1, 12).getDisplayValues()[0];
  if (v[2] !== ma) return { ok: false, error: 'Bài này không thuộc mã số của em.' };
  const de = deThi_(v[4]); if (!de) return { ok: false, error: 'Đề này hiện không còn trên web.' };
  let ans = {}, perm = {}; try { ans = JSON.parse(v[10] || '{}'); } catch (e) { } try { perm = JSON.parse(v[11] || '{}'); } catch (e) { }
  return { ok: true, bai: { id: v[0], t: v[1], hoten: v[3], made: v[4], ten: v[5], diem: v[6], giay: +v[7] || 0, cheat: v[8], ans, perm }, keys: de.keys, lg: de.lg, dapan: de.dapan };
}
function apiLuuBai_(p) {
  const ma = ma_(p.ma), made = String(p.made || '').slice(0, 60);
  const hs = timHs_(ma); if (!hs) return { ok: false, khong: true, error: 'Em đăng nhập lại nhé.' };
  const de = deThi_(made); if (!de) return { ok: false, error: 'Không tìm thấy đề ' + made + '.' };
  const ans = sachAns_(p.ans, de), perm = sachPerm_(p.perm, de);
  const C = CacheService.getScriptCache(), kLap = 'luu_' + ma + '_' + made, cu = C.get(kLap);
  if (cu) return JSON.parse(cu);
  const kq = cham_(de, ans);
  const giay = Math.max(0, Math.min(6 * 3600, Math.round(+p.giay || 0)));
  const cheat = String(p.cheat || '').slice(0, 120);
  const id = Utilities.formatDate(new Date(), TZ, 'yyMMddHHmmss') + '-' + Utilities.getUuid().slice(0, 6);
  const t = now_();
  const L = LockService.getScriptLock(); L.waitLock(20000);
  try {
    tab_(TAB_BAI).appendRow(["'" + id, "'" + t, "'" + ma, safe_(hs.ten), safe_(made), safe_(de.ten), vn_(kq.score), giay, safe_(cheat), '', JSON.stringify(ans), JSON.stringify(perm)]);
    tab_(TAB_HS).getRange(hs.row, 5, 1, 2).setValues([[hs.so + 1, "'" + t]]);
    const sh = tab_(hs.loai === 'VIP' ? TAB_VIP : TAB_TD), c = hs.loai === 'VIP' ? 10 : 9;
    sh.getRange(hs.goc, c).setValue((+sh.getRange(hs.goc, c).getDisplayValue() || 0) + 1);
  } finally { L.releaseLock(); }
  const lt = luot_(ma)[made] || {};
  const res = { ok: true, id, diem: vn_(kq.score), mail: false, gm: maskHs_(hs), vp: lt.vp || 0, vpMax: GIOI_HAN.LAM_LAI_VI_PHAM, da: lt.da || 1, duoc: lt.duoc || 1 };
  C.put(kLap, JSON.stringify(res), 90);
  return res;
}
function sachAns_(a, de) {
  const out = {}; if (!a || typeof a !== 'object') return out;
  de.qs.forEach(q => {
    const v = a[q.id]; if (v == null) return;
    if (q.phan === 'I') { const s = String(v).trim().toUpperCase(); if (/^[ABCD]$/.test(s)) out[q.id] = s; }
    else if (q.phan === 'II') { if (Array.isArray(v)) out[q.id] = [0, 1, 2, 3].map(i => (v[i] === 'D' || v[i] === 'S') ? v[i] : null); }
    else { const s = String(v).trim().slice(0, 20); if (s) out[q.id] = s; }
  });
  return out;
}
function sachPerm_(a, de) {
  const out = {}; if (!a || typeof a !== 'object') return out;
  de.qs.forEach(q => { const v = a[q.id]; if (Array.isArray(v) && v.length === 4 && v.slice().sort().join('') === '0123') out[q.id] = v.map(Number); });
  return out;
}
/* ---------- đọc đề từ tab "Luyện đề" ---------- */
function deThi_(made) {
  const C = CacheService.getScriptCache(), k = 'de_' + Utilities.base64EncodeWebSafe(made).slice(0, 200);
  const c = C.get(k); if (c) return JSON.parse(c);
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Luyện đề'); if (!sh) return null;
  const v = sh.getDataRange().getDisplayValues(), H = v[0].map(norm_);
  const col = name => { const n = norm_(name), i = H.indexOf(n); return i >= 0 ? i : H.findIndex(h => h.indexOf(n) === 0); };
  const cMa = col('Mã đề'), cTen = col('Tên đề'), cPhan = col('Phần'), cCau = col('Câu'), cDa = col('Đáp án'), cLg = col('Lời giải'),
    cDang = col('Dạng bài'), cMd = col('Mức độ'), cLink = col('Link đáp án chi tiết'), cA = col('A');
  let de = null;
  for (let i = 1; i < v.length; i++) {
    const r = v[i]; if (String(r[cMa]).trim() !== made) continue;
    if (!de) de = { ma: made, ten: r[cTen] || ('Đề ' + made), qs: [], keys: {}, lg: {}, dapan: '' };
    if (r[cTen] && !de.ten) de.ten = r[cTen];
    if (cLink >= 0 && /^https?:\/\//i.test(r[cLink] || '')) de.dapan = r[cLink];
    const phan = String(r[cPhan] || '').trim().toUpperCase(); if (['I', 'II', 'III'].indexOf(phan) < 0) continue;
    const cau = String(r[cCau] || '').trim() || String(de.qs.filter(q => q.phan === phan).length + 1);
    const q = { id: phan + '-' + cau, phan, cau, da: String(r[cDa] || '').trim(), dang: cDang >= 0 ? r[cDang] : '', md: cMd >= 0 ? r[cMd] : '',
      opts: cA >= 0 ? [r[cA], r[cA + 1], r[cA + 2], r[cA + 3]] : [] };
    de.qs.push(q); de.keys[q.id] = q.da; if (cLg >= 0 && r[cLg]) de.lg[q.id] = r[cLg];
  }
  if (!de) return null;
  const ord = { I: 0, II: 1, III: 2 };
  de.qs.sort((a, b) => ord[a.phan] - ord[b.phan] || (parseFloat(a.cau) || 0) - (parseFloat(b.cau) || 0));
  de.cnt = { I: 0, II: 0, III: 0 }; de.qs.forEach(q => de.cnt[q.phan]++);
  de.max = de.cnt.I * PT.I + de.cnt.II * PT.II + de.cnt.III * PT.III;
  try { const s = JSON.stringify(de); if (s.length < 95000) C.put(k, s, 600); } catch (e) { }
  return de;
}
/* ---------- chấm (giống hệt cách chấm trên web) ---------- */
function normTF_(s) { return String(s || '').toUpperCase().replace(/Đ/g, 'D').replace(/[^DS]/g, '').split(''); }
function num_(s) { s = String(s || '').trim().replace(/\s/g, '').replace(',', '.').replace(/[−–]/g, '-'); return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : null; }
function cham_(de, ans) {
  const per = {}, sum = { I: { ok: 0, pt: 0, y: 0 }, II: { ok: 0, pt: 0, y: 0 }, III: { ok: 0, pt: 0, y: 0 } }; let raw = 0;
  de.qs.forEach(q => {
    const a = ans[q.id]; let st = 'none', pt = 0, k = 0;
    if (q.phan === 'I') { if (a) { const ok = a === q.da.toUpperCase().charAt(0); st = ok ? 'ok' : 'bad'; pt = ok ? PT.I : 0; } }
    else if (q.phan === 'II') { const key = normTF_(q.da), my = a || []; if (my.some(Boolean)) { k = [0, 1, 2, 3].filter(i => my[i] && my[i] === key[i]).length; pt = [0, 0.1, 0.25, 0.5, 1][k]; st = k === 4 ? 'ok' : k > 0 ? 'part' : 'bad'; } }
    else if (a && String(a).trim()) {
      const n = num_(a), ok = q.da.split(/[;|]/).map(x => x.trim()).filter(Boolean).some(kk => { const kn = num_(kk); return kn !== null && n !== null ? Math.abs(kn - n) < 1e-9 : norm_(kk) === norm_(a); });
      st = ok ? 'ok' : 'bad'; pt = ok ? PT.III : 0;
    }
    per[q.id] = { st, pt, k }; sum[q.phan].y += k; raw += pt; sum[q.phan].pt += pt; if (st === 'ok') sum[q.phan].ok++;
  });
  return { per, sum, raw, score: de.max ? Math.round(raw / de.max * 10 * 100) / 100 : 0 };
}

/* ---------- gửi file PDF báo cáo (do web tạo) về Gmail ---------- */
function apiGuiMail_(p) {
  const ma = ma_(p.ma), id = String(p.id || '');
  if (!/^\d{12}-[0-9a-f]{6}$/.test(id)) return { ok: false, error: 'Thiếu thông tin bài làm.' };
  const hs = timHs_(ma); if (!hs) return { ok: false, error: 'Mã số chưa đăng ký.' };
  const sh = tab_(TAB_BAI), n = sh.getLastRow(); if (n < 2) return { ok: false, error: 'Không tìm thấy bài làm.' };
  const ids = sh.getRange(2, 1, n - 1, 1).getDisplayValues();
  let r = -1; for (let i = ids.length - 1; i >= 0; i--) if (ids[i][0] === id) { r = i + 2; break; }
  if (r < 0) return { ok: false, error: 'Không tìm thấy bài làm.' };
  const v = sh.getRange(r, 1, 1, 10).getDisplayValues()[0];
  if (v[2] !== ma) return { ok: false, error: 'Bài này không thuộc mã số của em.' };
  if (v[9]) return { ok: true, mail: /^Đã gửi/.test(v[9]), gm: maskHs_(hs), loiMail: /^Đã gửi/.test(v[9]) ? '' : v[9] };
  const m = id.match(/^(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)/), tNop = new Date(2000 + +m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
  const tNow = new Date(Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd'T'HH:mm:ss"));
  if (Math.abs(tNow - tNop) > 30 * 60000) return { ok: false, error: 'Bài đã nộp quá lâu, em tải file kết quả trên web nhé.' };
  const C = CacheService.getScriptCache(), kMail = 'mail_' + ma + '_' + today_(), da = +C.get(kMail) || 0;
  let loi = '';
  if (da >= GIOI_HAN.MAIL_MOI_MA_MOI_NGAY) loi = 'hôm nay mã số này đã nhận đủ ' + GIOI_HAN.MAIL_MOI_MA_MOI_NGAY + ' thư';
  else if (MailApp.getRemainingDailyQuota() < GIOI_HAN.CHUA_LAI_QUOTA + dsMail_(hs).length) loi = 'hôm nay hệ thống đã gửi hết số thư cho phép, mai sẽ gửi bình thường';
  let pdf = null;
  if (!loi && p.pdf) {
    try {
      const bytes = Utilities.base64Decode(String(p.pdf));
      if (bytes.length > 100 && bytes.length < 9e6 && bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70)
        pdf = Utilities.newBlob(bytes, 'application/pdf', (String(p.ten || '').replace(/[^\w.-]/g, '').slice(0, 100) || 'Ket-qua-luyen-de') + '.pdf');
    } catch (e) { }
  }
  if (!loi) {
    try { guiMail_(hs, { id: id, ten: v[5], diem: v[6], made: v[4], t: v[1] }, pdf); C.put(kMail, String(da + 1), 86400); }
    catch (err) { console.error(err); loi = 'lỗi gửi thư'; }
  }
  sh.getRange(r, 10).setValue(loi || ('Đã gửi ' + now_().slice(11, 16) + (pdf ? '' : ' (không kèm PDF)') + (dsMail_(hs).length > 1 ? ' – HS + phụ huynh' : '')));
  return { ok: true, mail: !loi, gm: maskHs_(hs), loiMail: loi };
}
function xepLoai_(s) { return s >= 8 ? 'Giỏi' : s >= 6.5 ? 'Khá' : s >= 5 ? 'Trung bình' : s >= 3.5 ? 'Yếu' : 'Kém'; }
function guiMail_(hs, b, pdf) {
  const link = WEB + '/luyen-de/' + slug_(b.ten), diem = parseFloat(String(b.diem).replace(',', '.')) || 0;
  const body = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1b2333;line-height:1.6">' +
    '<p>Chào <b>' + esc_(hs.ten) + '</b> (mã số <b>' + esc_(hs.ma) + '</b>),</p>' +
    '<p>Em vừa hoàn thành đề <b>' + esc_(b.ten) + '</b> trên toanthayphung.vn lúc ' + esc_(b.t) + '.</p>' +
    '<p style="font-size:18px">Điểm: <b style="color:#c00000">' + esc_(b.diem) + '/10</b> – Xếp loại: <b>' + xepLoai_(diem) + '</b></p>' +
    (pdf ? '<p>File PDF <b>báo cáo kết quả chi tiết</b> được gửi kèm thư này.</p>' : '<p>Em vào web để xem và tải file PDF báo cáo kết quả chi tiết.</p>') +
    '<p style="margin:14px 0 6px"><b>🔗 Vào thẳng bài của em:</b> <a href="' + link + '"><b>Xem lại bài làm, đáp án và lời giải chi tiết</b></a></p>' +
    '<p>Chúc em học tốt!<br><b>Th.S Nguyễn Văn Phùng</b> – Zalo 0365.201.693<br><a href="' + WEB + '">toanthayphung.vn</a></p></div>';
  const o = { to: dsMail_(hs).join(','), subject: 'Kết quả luyện đề: ' + b.ten + ' – ' + b.diem + '/10', htmlBody: body, name: 'Toán Thầy Phùng' };
  if (pdf) o.attachments = [pdf];
  MailApp.sendEmail(o);
}

/* ============================================================ THỐNG KÊ TUẦN (Chủ nhật 19h)
   Điểm các ĐỀ MIỄN PHÍ (không phải đề VIP) học sinh làm trong 7 ngày qua – cả học sinh VIP làm đề miễn phí.
   Ghi tab "Thống kê tuần"; gửi mỗi phụ huynh 1 thư; gửi thầy 1 thư tổng hợp. Hết hạn mức thư → hôm sau tự gửi tiếp. */
function baoCaoTuan() {
  const den = new Date(), tu = new Date(den.getTime() - 7 * 864e5);
  const tuan = Utilities.formatDate(tu, TZ, 'dd/MM') + ' – ' + Utilities.formatDate(den, TZ, 'dd/MM/yyyy');
  const sh = tab_(TAB_BAI), n = sh.getLastRow(); if (n < 2) return;
  const v = sh.getRange(2, 1, n - 1, 9).getDisplayValues(), by = {};
  v.forEach(r => {
    if (/^VIP\d/i.test(r[4])) return;
    const m = String(r[1]).match(/^(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d)/); if (!m) return;
    const t = new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5]); if (t < tu || t > den) return;
    (by[r[2]] = by[r[2]] || []).push({ ten: r[5], diem: r[6], t: r[1].slice(0, 16), vp: r[8] });
  });
  const tk = tab_(TAB_TK), rows = [], tongGv = [];
  Object.keys(by).forEach(ma => {
    const hs = timHs_(ma); if (!hs) return;
    const L = by[ma], tb = L.reduce((s, b) => s + (parseFloat(String(b.diem).replace(',', '.')) || 0), 0) / L.length;
    rows.push({ ma, hs, L, tb });
  });
  rows.sort((a, b) => b.tb - a.tb);
  rows.forEach(x => {
    let gui = '';
    if (gmailOk_(x.hs.gmailPh) && MailApp.getRemainingDailyQuota() > GIOI_HAN.CHUA_LAI_QUOTA) {
      try {
        const bang = x.L.map(b => '<tr><td style="padding:6px;border:1px solid #ddd">' + esc_(b.t) + '</td><td style="padding:6px;border:1px solid #ddd">' + esc_(b.ten) + (b.vp ? ' <i style="color:#c62828">(bị tự nộp)</i>' : '') + '</td><td style="padding:6px;border:1px solid #ddd;text-align:center"><b>' + esc_(b.diem) + '</b></td></tr>').join('');
        MailApp.sendEmail({ to: x.hs.gmailPh, name: 'Toán Thầy Phùng', subject: 'Kết quả luyện đề tuần ' + tuan + ' – ' + x.hs.ten,
          htmlBody: '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1b2333;line-height:1.6"><p>Kính gửi phụ huynh em <b>' + esc_(x.hs.ten) + '</b> (mã số ' + esc_(x.ma) + '),</p>' +
            '<p>Tuần ' + tuan + ' em đã làm <b>' + x.L.length + '</b> đề miễn phí trên toanthayphung.vn, điểm trung bình <b style="color:#c00000">' + vn_(x.tb) + '</b>/10.</p>' +
            '<table style="border-collapse:collapse;font-size:14px"><tr style="background:#dcebfa"><th style="padding:6px;border:1px solid #ddd">Thời gian</th><th style="padding:6px;border:1px solid #ddd">Đề</th><th style="padding:6px;border:1px solid #ddd">Điểm</th></tr>' + bang + '</table>' +
            '<p>Phụ huynh nhắc em vào web xem lại lời giải các câu sai nhé. Cần tư vấn lộ trình học, phụ huynh nhắn thầy qua Zalo 0365.201.693.</p><p><b>Th.S Nguyễn Văn Phùng</b><br><a href="' + WEB + '">toanthayphung.vn</a></p></div>' });
        gui = 'Đã gửi ' + now_().slice(0, 16);
      } catch (e) { gui = 'Lỗi gửi'; }
    } else gui = gmailOk_(x.hs.gmailPh) ? 'Hết hạn mức thư' : 'Chưa có Gmail PH';
    tk.appendRow([tuan, "'" + x.ma, x.hs.ten, x.hs.loai, x.L.length, vn_(x.tb), x.L.map(b => b.ten + ': ' + b.diem).join(' | ').slice(0, 4000), x.hs.gmailPh || '', gui]);
    tongGv.push('<tr><td>' + esc_(x.ma) + '</td><td>' + esc_(x.hs.ten) + '</td><td>' + x.hs.loai + '</td><td style="text-align:center">' + x.L.length + '</td><td style="text-align:center"><b>' + vn_(x.tb) + '</b></td></tr>');
  });
  try {
    MailApp.sendEmail({ to: GV_MAIL, name: 'Web Toán Thầy Phùng', subject: '[Thống kê tuần] ' + rows.length + ' học sinh làm đề miễn phí – ' + tuan,
      htmlBody: '<div style="font-family:Arial,sans-serif;font-size:14px"><p>Tuần ' + tuan + ': <b>' + rows.length + '</b> học sinh làm đề miễn phí (chi tiết ở tab "Thống kê tuần").</p>' +
        '<table border="1" cellpadding="5" style="border-collapse:collapse;font-size:13px"><tr style="background:#dcebfa"><th>Mã số</th><th>Họ tên</th><th>Loại</th><th>Số đề</th><th>Điểm TB</th></tr>' + tongGv.join('') + '</table></div>' });
  } catch (e) { }
}
