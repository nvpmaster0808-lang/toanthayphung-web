/* =====================================================================
   APP GIÁO VIÊN – MÁY CHỦ DÙNG THỬ + THỐNG KÊ SỬ DỤNG – toanthayphung.vn (bản 238, 06/12/2026)
   ---------------------------------------------------------------------
   MỚI Ở BẢN 344 (11/12/2026) – 📮 MA TRẬN CẦN BỔ SUNG → "CÔNG VIỆC CẦN XỬ LÝ" CỦA ADMIN: mtb_gui / mtb_ds / mtb_lay / mtb_sua,
     tab "MaTranBoSung" (mã MTxxxxx). Giáo viên tải ma trận + đặc tả, kho thiếu câu → app tự gửi đề xuất; nút 🚨 Liên hệ khẩn cấp
     → Gmail admin có link thẳng /app/?cv=MÃ#congviec. Admin bấm 🤖 giao Claude (skill bo-sung-ma-tran-dac-ta); xong → "Đã bổ sung"
     → Gmail giáo viên link /app/?mtl=MÃ#xuat (bấm là 🔄 Soạn lại đúng ma trận đó).
   MỚI Ở BẢN 341 (11/12/2026) – 📐 ĐỌC MA TRẬN / BẢN ĐẶC TẢ TỪ PDF, ẢNH CHỤP: ai_doc nhận thêm kieu = "mt" (Gemini chép mọi bảng
     thành HTML giữ ô gộp, xem aiMtNhac_); chuyen_pdf nhận thêm ra = "docx" | "xlsx" (.doc/.rtf/.odt → .docx, .xls/.ods → .xlsx).
     Tính chung hạn mức AIDOC_NGAY trang/ngày. GitHub tự đẩy mã + triển khai lại, thầy không phải dán.
   MỚI Ở BẢN 238 – 🎁 ĐĂNG KÝ LÀ ĐƯỢC DÙNG THỬ VIP 1 TUẦN (tự động hoàn toàn):
   • Giáo viên bấm "Đăng ký" trong App, nhập Gmail + SĐT → máy chủ TỰ THÊM Gmail vào tab ThanhVien với hạn = hôm nay + 7 ngày,
     ghi chú "DÙNG THỬ 1 TUẦN … · SĐT …", tạo mật khẩu và gửi về Gmail đó → thầy cô đăng nhập là dùng như thành viên VIP.
   • Mỗi Gmail (và mỗi SĐT – vì 1 SĐT chỉ đi với 1 Gmail) chỉ được dùng thử 1 lần.
   • Hết 7 ngày: tự đóng (hết hạn → tự thoát đăng nhập) và mỗi giờ máy chủ tự gửi Gmail báo hết hạn, mời đăng ký gói
     "Sở hữu App Giáo viên + File Word" 500k/năm (ghi "đã báo hết hạn" vào ghi chú để không gửi lặp).
   • Thầy muốn cho ai thành thành viên chính thức: chỉ cần sửa ô het_han của dòng đó (vd 1 năm) – như mọi thành viên khác.
   • CÀI: dán đè file → Lưu → Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai (link /exec giữ nguyên).
     (Báo hết hạn chạy kèm lịch "dongBoThanhVien" mỗi giờ đã có sẵn – không phải cài thêm lịch.)
   • BẢN 238b – tab DungThu có thêm 2 cột: K "ngay_khoa_app" (ngày app tự khoá) và L "trang_thai_dung_thu"
     (Đang dùng thử – còn n ngày / Đã khoá / Thành viên VIP / Chưa dùng thử 1 tuần). Tự cập nhật mỗi giờ và mỗi khi có người đăng ký;
     cập nhật ngay: menu 📊 App Giáo viên → "Cập nhật ngày khoá app (tab DungThu)".
   • BẢN 238c – SỬA LỖI: người dùng thử mới bị ghi xuống tận dòng 1001 của tab ThanhVien (vì cột "Còn lại" có công thức kéo tới
     dòng 1000). Nay thêm dòng ngay sau thành viên cuối; các dòng đã lạc tự được gom lên (mỗi giờ) hoặc bấm menu
     📊 App Giáo viên → "Gom thành viên mới lên đúng chỗ (tab ThanhVien)".
   • Người đăng ký TRƯỚC bản 238 (chỉ được +10 lượt) chưa có ngày khoá. Muốn tặng họ 1 tuần dùng thử: menu 📊 App Giáo viên →
     "Cấp dùng thử 1 tuần cho người đã đăng ký trước" (máy chủ hỏi lại trước khi gửi Gmail mật khẩu cho họ).
   MỚI Ở BẢN 236 – 📁 TÀI LIỆU ĐÃ TẠO lưu theo tài khoản thành viên (mở App máy nào cũng thấy):
   • Sheet tự có tab "TaiLieuDaTao" (mỗi tài liệu 1 dòng: mã, Gmail, tên, loại, lớp, mô tả, số câu, ngày tạo/sửa, file dữ liệu, dung lượng).
   • Dữ liệu từng tài liệu (bản ghi nén vài chục KB) nằm trong thư mục Drive "APP GIÁO VIÊN – TÀI LIỆU ĐÃ TẠO (dữ liệu, không xoá)" – tự tạo lần đầu.
   • Mỗi Gmail tối đa 500 tài liệu; chỉ đúng chủ tài khoản (đã đăng nhập Gmail + mật khẩu) đọc / sửa / xoá được tài liệu của mình.
   • CÀI: dán đè file → Lưu → Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai (link /exec giữ nguyên).
     (Lần lưu đầu tiên Apps Script có thể hỏi thêm quyền Drive – nếu có, chạy hàm thuTaiLieuDaTao một lần để cấp quyền.)
   MỚI Ở BẢN 176 – 🤖 đọc đề từ ảnh + giải từng bước bằng Gemini (khoá ở Thuộc tính tập lệnh GEMINI_KEY). Chạy hàm thuAI để thử khoá.
   MỚI Ở BẢN 175 – CHẠY HÀM caiDat175 MỘT LẦN sau khi dán:
   • Cột mật khẩu chuyển về CỘT B (ngay cạnh Gmail) để thầy dễ theo dõi; máy chủ đọc cột theo TÊN nên thầy đổi chỗ cột vẫn chạy đúng.
   • Mỗi tài khoản đúng 3 thiết bị: ô cac_may ghi rõ "Máy 1: … · thiết bị · ngày", máy thứ 4 KHÔNG đăng nhập được.
     Thầy xoá 1 dòng máy trong ô → máy đó tự thoát (trong ≤ 1 giờ) và tài khoản được đăng nhập 1 máy mới.
   MỚI Ở BẢN 174 – GMAIL + MẬT KHẨU cho thành viên (bảo mật cao)
   • Tab ThanhVien có thêm cột J "mat_khau" và K "da_gui_mk". Thầy điền Gmail mới → máy chủ TỰ TẠO mật khẩu ngẫu nhiên
     8 ký tự, ghi vào cột J và GỬI VỀ ĐÚNG GMAIL ĐÓ. Thầy tự sửa ô mật khẩu (hoặc xoá ô để máy tạo mới) → mật khẩu mới tự gửi về
     Gmail thành viên, mọi máy đang đăng nhập Gmail đó bị thoát.
   • Đăng nhập App / tải Word trên web: Gmail + mật khẩu. Sai 5 lần / 15 phút → khoá 15 phút.
   • Nút "Quên / đổi mật khẩu": máy chủ tạo mật khẩu ngẫu nhiên mới gửi về Gmail – CHỈ Gmail có trong danh sách thành viên;
     Gmail tự do: báo không phải thành viên. Mỗi Gmail tối đa 3 lần / giờ.
   • CÀI: dán đè file → Lưu → chạy hàm caiDatMatKhau (tạo + gửi mật khẩu cho mọi thành viên chưa có) → Triển khai → Phiên bản mới.
   ---------------------------------------------------------------------
   MỚI Ở BẢN 146 – THỐNG KÊ AI VÀO APP, TẢI FILE NÀO + BÁO CÁO GMAIL HẰNG NGÀY
   • App gửi về mỗi lần: mở app, TẠO (đề / phiếu / chuyên đề / giáo án), TẢI file (tên file), mở tài liệu trong Kho đề.
     Mỗi máy có 1 MÃ MÁY cố định (vd M7K2Q9XA); thành viên thì kèm Gmail; thầy cô có điền tên/SĐT/đơn vị ở
     mục "Thông tin GV" của app thì kèm luôn để thầy biết là ai.
   • Sheet tự có thêm 4 tab:
       NhatKyApp – mỗi việc 1 dòng (thời gian, mã máy, Gmail, họ tên, SĐT, đơn vị, việc, chi tiết, mục, thiết bị).
       ThongKe   – BẢNG THỐNG KÊ NGƯỜI DÙNG: mỗi người 1 dòng (lần đầu/lần cuối vào, số ngày dùng, lượt mở, tạo, tải,
                   các file đã tải). Tự cập nhật mỗi giờ; muốn cập nhật ngay: menu 📊 App Giáo viên → Cập nhật bảng thống kê.
       TheoNgay  – mỗi ngày 1 dòng: số người dùng, người mới, lượt mở / tạo / tải.
       FileTai   – file nào được tải bao nhiêu lượt, bao nhiêu người.
   • 7h sáng mỗi ngày tự gửi BÁO CÁO NGÀY HÔM QUA về Gmail của thầy (kèm file Excel thống kê).

   MỚI Ở BẢN 173 – App hiện HẠN DÙNG của thành viên (đến ngày …, còn n ngày; ≤ 15 ngày nhắc gia hạn).
   MỚI Ở BẢN 172 – KHÔNG AI VÀO ĐƯỢC CẢ KHO WORD (mỗi giờ tự gỡ quyền); thành viên tải Word từng bài / cả bộ của bài (.zip).
   MỚI Ở BẢN 171 – ĐĂNG NHẬP CHỈ BẰNG GMAIL (bỏ mật khẩu) + TẢI WORD TRÊN WEB + CHỐNG DÙNG CHÙA
   • Tab ThanhVien: A gmail · B họ tên · C ghi chú · D hạn (▼ 1/2/3 năm) · E ma_phien (xoá = đăng xuất mọi máy) · F lần vào cuối
     · G các máy (tối đa 3, xoá ô = cho máy mới) · H kho Word (tự ghi) · I còn lại (công thức).
   • CÀI 1 LẦN: dán file → Lưu → chạy hàm caiDatDangNhapGmail → cho phép → Triển khai → Phiên bản mới.
   MỚI Ở BẢN 157 – ĐĂNG NHẬP / ĐĂNG KÝ NGAY TRONG APP (xem cuối tệp):
   • Thành viên VIP (tab ThanhVien) đăng nhập bằng Gmail + MẬT KHẨU. Bấm "Gửi mật khẩu về Gmail" → máy chủ tạo mật khẩu (cột mat_khau)
     và gửi về đúng Gmail đó – CHỈ Gmail có trong tab ThanhVien mới được gửi. Thầy đổi mật khẩu: sửa/xoá ô mat_khau (xoá = lần gửi sau tạo mới).
     Gmail admin nvpmaster0808@gmail.com luôn là thành viên.
   • Giáo viên dùng thử: mỗi máy 10 lượt TẢI; bấm "Đăng ký" (Gmail + SĐT) → thêm 10 lượt (tab DungThu, cột them_luot để thầy cộng thêm).
     Mỗi SĐT chỉ đi cùng 1 Gmail (và ngược lại).
   MỚI Ở BẢN 155: nút 🗑 xoá yêu cầu trong hàng đợi (sb_xoa).
   MỚI Ở BẢN 154 – HÀNG ĐỢI SOẠN BÀI (chỉ thầy Phùng, có MÃ THẦY): xem cuối tệp. Cài 1 lần: chạy hàm datMaThaySoan, lấy mã trong Nhật ký.

   MỚI Ở BẢN 152 – ĐỀ ONLINE CHO GIÁO VIÊN (không gửi Gmail từ máy chủ → không tốn lượt Gmail/Brevo của web)
   • Giáo viên điền Gmail nhận kết quả; chọn "hiện lời giải ngay" hoặc "giữ đáp án đến khi tôi mở"; máy chủ tự chấm.
   • Link quản lý (#MÃ~khoá): bảng điểm, thống kê từng câu, Mở/Khoá đáp án cả lớp, gửi đáp án cả lớp bằng Gmail của giáo viên.
   • Học sinh nhập Họ tên + Gmail; gửi kết quả về Gmail bằng Gmail của chính em (CC giáo viên); xem lại bài ở máy khác bằng Gmail.
   • Đề của thành viên 👑: báo cáo phân tích theo mức độ/dạng + luyện câu tương tự (từ kho app) cho câu sai.
   • Tab DeOnline thêm cột gmail_nhan_kq, che_do, vip, mo_dap_an; tab KetQuaOnline thêm gmail_hs, bai_lam (tự thêm).

   MỚI Ở BẢN 148 – "THÀNH ĐỀ ONLINE" TỪ APP GIÁO VIÊN
   • Trong app bấm "📝 Thành đề online" → đề được lưu thành 1 file trong thư mục Drive "Đề online – App Giáo viên"
     và 1 dòng ở tab DeOnline; app nhận về link làm bài ngắn (toanthayphung.vn/app/lam/#mã) + link xem kết quả.
   • Học sinh nộp bài → mỗi lần nộp 1 dòng ở tab KetQuaOnline (họ tên, điểm, số câu đúng, thời gian làm).
   • Báo cáo Gmail 7h sáng có thêm mục "Đề online tạo từ App" (đề mới tạo, lượt nộp bài).
   • Cập nhật: dán đè file này → Lưu → Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản mới → Triển khai.

   CÀI ĐẶT BẢN 146 (1 lần, khoảng 3 phút) – Sheet "Dùng thử App Giáo viên" đã có sẵn:
     1) Mở Sheet → Tiện ích mở rộng → Apps Script → xoá hết code cũ → dán TOÀN BỘ file này → Lưu (Ctrl+S).
     2) Trên thanh công cụ chọn hàm  caiDatBaoCaoHangNgay  → bấm ▶ Chạy → cấp quyền (Gmail, Drive, Sheet).
        → Script tự tạo lịch 7h sáng + lịch cập nhật mỗi giờ, và GỬI NGAY 1 BÁO CÁO THỬ về Gmail của thầy.
     3) Triển khai → Quản lý các bản triển khai → ✏️ → Phiên bản: "Phiên bản mới" → Triển khai
        (đường link /exec GIỮ NGUYÊN – app không phải sửa gì).
   Muốn gửi thêm Gmail khác: điền vào EMAIL_NHAN bên dưới (nhiều Gmail cách nhau dấu phẩy), Lưu là xong.

   PHẦN DÙNG THỬ (như cũ)
     • ThanhVien – thầy dán Gmail các thành viên đã đăng ký gói (cột gmail). Cột het_han (ngày, tuỳ chọn):
                   để trống = không hết hạn; có ngày = hết hạn sau ngày đó thì quay về dùng thử.
     • DungThu, NhatKy – của bản dùng thử có đăng nhập cũ (bản 124), giữ lại để không mất dữ liệu.
   ===================================================================== */
const LUOT_MIEN_PHI = 10;
const SHEET_ID = "19wvs6PCnFx8mds5L2GTtfWoaYq6XXSviPka0h78-f5o";   // Sheet "Dùng thử App Giáo viên" (để trống nếu dán script ngay trong Sheet)
const H_TV = ["gmail", "ho_ten", "ghi_chu", "het_han"];
const H_DT = ["gmail", "sdt", "ho_ten", "nam_sinh", "da_dung", "them_luot", "khoa", "ngay_dang_ky", "lan_cuoi", "viec_cuoi"];
const H_NK = ["thoi_gian", "gmail", "sdt", "viec", "con_lai"];
const REQ_MOI_PHUT = 600;   // chống gửi dồn dập toàn máy chủ

function doGet(e) {
  const p = (e && e.parameter) || {};
  let out;
  try {
    if (!demYeuCau_()) out = { ok: false, loi: "Máy chủ đang bận, thầy cô thử lại sau ít phút." };
    else if (p.a === "tt") out = trangThai_(p);
    else if (p.a === "dk") out = dangKy_(p);
    else if (p.a === "dung") out = dung_(p);
    else if (p.a === "log" && p.d) out = ghiLog_(JSON.parse(p.d));
    else if (p.a === "de") out = layDe_(p.id, p.k);
    else if (p.a === "xl") out = xemLai_(p.id, p.lan, p.g);
    else if (p.a === "kq") out = xemKetQua_(p.id, p.k);
    else if (p.a === "hs") out = lpHs_(p);                  // bản 305: học sinh nhập mã (đề giao theo lớp)
    else out = { ok: true, ten: "App Giáo viên – dùng thử", luot: LUOT_MIEN_PHI };
  } catch (err) { out = { ok: false, loi: String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- tiện ích ---------- */
function sh_(name, head) {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) { s = ss.insertSheet(name); s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold"); s.setFrozenRows(1); }
  return s;
}
function rows_(s, n) { const r = s.getLastRow(); return r < 2 ? [] : s.getRange(2, 1, r - 1, n).getValues(); }
function gmail_(x) { return String(x || "").trim().toLowerCase(); }
function sdt_(x) { let d = String(x || "").replace(/\D/g, ""); if (/^84\d{9}$/.test(d)) d = "0" + d.slice(2); return d; }
function an_(x) { x = String(x || "").trim().slice(0, 120); return /^[=+\-@]/.test(x) ? "'" + x : x; }  // chống chèn công thức
function demYeuCau_() {
  const c = CacheService.getScriptCache(), k = "rq" + Math.floor(Date.now() / 60000), n = Number(c.get(k) || 0) + 1;
  c.put(k, String(n), 120); return n <= REQ_MOI_PHUT;
}
const ADMIN_GM = "nvpmaster0808@gmail.com";   // bản 157: Gmail admin (thầy) luôn là thành viên VIP
function laThanhVien_(g, moi) {
  if (!g) return false;
  if (g === ADMIN_GM) return true;
  const now = new Date();
  if (tvRows_(sh_("ThanhVien", H_TV2)).some(r => {
    if (gmail_(r[0]) !== g) return false;
    const d = ngayVN_(r[3]); if (!d) return true;
    d.setHours(23, 59, 59); return d >= now;
  })) return true;
  return !!webTV_(moi)[g];                                // bản 171: thành viên đóng tiền trên web (tab "Thành viên Word") cũng được
}
// tìm dòng của Gmail + tính số lượt còn (theo cả Gmail lẫn số điện thoại)
function tinh_(g) {
  const s = sh_("DungThu", H_DT), all = rows_(s, H_DT.length);
  let i = all.findIndex(r => gmail_(r[0]) === g);
  if (i < 0) return { s, all, i: -1 };
  const r = all[i], sdt = sdt_(r[1]);
  const dungGmail = Number(r[4] || 0);
  const dungSdt = sdt ? all.reduce((t, x) => t + (sdt_(x[1]) === sdt ? Number(x[4] || 0) : 0), 0) : dungGmail;
  const tran = LUOT_MIEN_PHI + Number(r[5] || 0);
  const con = String(r[6] || "").trim() ? 0 : Math.max(0, tran - Math.max(dungGmail, dungSdt));
  return { s, all, i, r, con, tran, ten: String(r[2] || ""), sdt };
}

/* ---------- 3 việc ---------- */
function trangThai_(p) {
  const g = gmail_(p.email);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g)) return { ok: true, dk: false };
  if (laThanhVien_(g)) return { ok: true, tv: true };
  const t = tinh_(g);
  if (t.i < 0) return { ok: true, dk: false };
  return { ok: true, dk: true, con: t.con, tran: t.tran, ten: t.ten };
}

function dangKy_(p) {
  const g = gmail_(p.email), sdt = sdt_(p.sdt), ten = String(p.ten || "").trim(), ns = Number(p.ns);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g)) return { ok: false, loi: "Gmail chưa đúng." };
  if (laThanhVien_(g)) return { ok: true, tv: true };
  if (!/^0\d{9}$/.test(sdt)) return { ok: false, loi: "Số điện thoại cần đủ 10 chữ số (vd 0912345678)." };
  if (ten.length < 2) return { ok: false, loi: "Thầy cô điền họ và tên." };
  const nam = new Date().getFullYear();
  if (!(ns >= 1940 && ns <= nam - 18)) return { ok: false, loi: "Năm sinh chưa đúng (vd 1985)." };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    let t = tinh_(g);
    if (t.i < 0) {
      t.s.appendRow([g, "'" + sdt, an_(ten), ns, 0, "", "", new Date(), "", "đăng ký"]);
      sh_("NhatKy", H_NK).appendRow([new Date(), g, "'" + sdt, "Đăng ký dùng thử", ""]);
      t = tinh_(g);
    }
    const out = { ok: true, dk: true, con: t.con, tran: t.tran, ten: t.ten };
    if (t.con <= 0) out.tb = "Số điện thoại này đã dùng hết " + LUOT_MIEN_PHI + " lượt miễn phí.";
    return out;
  } finally { lock.releaseLock(); }
}

function dung_(p) {
  const g = gmail_(p.email), viec = an_(p.viec || "Tạo/tải");
  if (laThanhVien_(g)) return { ok: true, tv: true };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const t = tinh_(g);
    if (t.i < 0) return { ok: false, dk: false, loi: "Thầy cô cần đăng nhập dùng thử trước." };
    if (t.con <= 0) return { ok: false, dk: true, het: true, con: 0, tran: t.tran };
    const row = t.i + 2;
    t.s.getRange(row, 5).setValue(Number(t.r[4] || 0) + 1);
    t.s.getRange(row, 9, 1, 2).setValues([[new Date(), viec]]);
    const con = t.con - 1;
    sh_("NhatKy", H_NK).appendRow([new Date(), g, "'" + t.sdt, viec, con]);
    return { ok: true, dk: true, con, tran: t.tran };
  } finally { lock.releaseLock(); }
}


/* =====================================================================
   BẢN 146 – NHẬT KÝ SỬ DỤNG · BẢNG THỐNG KÊ · BÁO CÁO GMAIL HẰNG NGÀY
   ===================================================================== */
const TZ = "Asia/Ho_Chi_Minh";
const EMAIL_NHAN = "";          // để trống = gửi về Gmail chủ Sheet (Gmail của thầy). Thêm Gmail khác: "a@gmail.com, b@gmail.com"
const GIO_GUI = 7;              // 7h sáng gửi báo cáo ngày hôm qua
const H_LOG = ["thoi_gian", "ma_may", "gmail_thanh_vien", "ho_ten", "sdt", "don_vi", "viec", "chi_tiet", "muc", "thiet_bi"];
const LOAI_VIEC = { "Mở app": 1, "Tạo": 1, "Tải": 1, "Kho": 1 };
const MUC_APP = { kho: "Kho đề có sẵn", xuat: "Xuất đề theo ma trận", up: "Dành riêng cho Thầy/cô", dt: "Đề trộn", lt: "Lý thuyết + BTVN", cd: "Chuyên đề", ga: "Giáo án", gv: "Thông tin GV" };

/* ---------- app gửi nhật ký (POST text/plain) ---------- */
function doPost(e) {
  let out;
  try {
    if (!demYeuCau_()) out = { ok: false, loi: "bận" };
    else {
      const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
      out = !d ? { ok: false, loi: "Yêu cầu không hợp lệ." } : d.a === "log" ? ghiLog_(d) : d.a === "taode" ? taoDe_(d) : d.a === "nopbai" ? nopBai_(d)
        : d.a === "moda" ? moDapAn_(d)
        : d.a === "sb_kt" ? (sbOk_(d.ma) ? { ok: true } : { ok: false, loi: "Mã thầy không đúng." }) : d.a === "sb_gui" ? sbGui_(d) : d.a === "sb_ds" ? sbDs_(d) : d.a === "sb_xoa" ? sbXoa_(d)
        : d.a === "tv_mk" ? tvQuenMk_(d) : d.a === "tv_dn" ? tvDangNhap_(d) : d.a === "tv_kt" ? tvKiemTra_(d) : d.a === "tv_word" ? tvTaiWord_(d) : d.a === "tv_word_bo" ? tvTaiBo_(d)
        : d.a === "tl_ds" ? tlDs_(d) : d.a === "tl_luu" ? tlLuu_(d) : d.a === "tl_lay" ? tlLay_(d) : d.a === "tl_xoa" ? tlXoa_(d) : d.a === "tl_ten" ? tlTen_(d)
        : d.a === "gvu_gui" ? gvuGui_(d) : d.a === "gvu_ds" ? gvuDs_(d) : d.a === "gvu_lay" ? gvuLay_(d) : d.a === "gvu_tt" ? gvuTt_(d)
        : d.a === "dx_gui" ? dxGui_(d) : d.a === "dx_ds" ? dxDs_(d) : d.a === "dx_sua" ? dxSua_(d)
        : d.a === "gtl_gui" ? gtlGui_(d) : d.a === "gtl_ds" ? gtlDs_(d) : d.a === "gtl_sua" ? gtlSua_(d)
        : d.a === "mtb_gui" ? mtbGui_(d) : d.a === "mtb_ds" ? mtbDs_(d) : d.a === "mtb_lay" ? mtbLay_(d) : d.a === "mtb_sua" ? mtbSua_(d)
        : d.a === "dw_gui" ? dwGui_(d) : d.a === "dw_ds" ? dwDs_(d) : d.a === "dw_sua" ? dwSua_(d)
        : /^lp_/.test(String(d.a)) ? lpLenh_(d)
        : d.a === "ai_doc" ? aiDoc_(d) : d.a === "chuyen_pdf" ? chuyenPdf_(d)
        : d.a === "ai_giai" ? aiGiai_(d) : d.a === "gv_dk" ? gvDangKy_(d) : d.a === "gv_tt" ? gvTt_(d) : d.a === "gv_dung" ? gvDung_(d) : { ok: false, loi: "Yêu cầu không hợp lệ." };
    }
  } catch (err) { out = { ok: false, loi: String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function chu_(x, n) {                                   // làm sạch chữ + chống chèn công thức
  x = String(x == null ? "" : x).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n || 120);
  return /^[=+\-@]/.test(x) ? "'" + x : x;
}
function dsThanhVien_() {                               // Gmail thành viên còn hạn (nhớ 10 phút cho nhanh)
  const c = CacheService.getScriptCache(), k = "tv_ds";
  const v = c.get(k); if (v !== null) return v ? v.split("\n") : [];
  const now = new Date(), ds = [];
  tvRows_(sh_("ThanhVien", H_TV2)).forEach(r => {
    const g = gmail_(r[0]); if (!g) return;
    const d = ngayVN_(r[3]); if (d) { d.setHours(23, 59, 59); if (d < now) return; }
    ds.push(g);
  });
  Object.keys(webTV_()).forEach(g => { if (ds.indexOf(g) < 0) ds.push(g); });
  if (ds.indexOf(ADMIN_GM) < 0) ds.push(ADMIN_GM);
  c.put(k, ds.join("\n"), 600); return ds;
}

function ghiLog_(d) {
  const may = /^M[A-Z0-9]{6,10}$/.test(String(d.may || "")) ? String(d.may) : "?";
  let g = gmail_(d.gmail);
  if (g && !(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g) && dsThanhVien_().indexOf(g) >= 0)) g = "";   // chỉ nhận Gmail đúng là thành viên
  const ten = chu_(d.ten, 80), sdtRaw = chu_(d.sdt, 20), dv = chu_(d.dv, 120), tb = chu_(d.tb, 60);
  const sdt = sdtRaw ? "'" + sdtRaw.replace(/^'/, "") : "";
  const now = Date.now(), rows = [];
  (Array.isArray(d.ev) ? d.ev : []).slice(0, 40).forEach(x => {
    if (!x || !LOAI_VIEC[x.l]) return;
    let t = Number(x.t); if (!(t > now - 14 * 864e5 && t < now + 5 * 60e3)) t = now;          // giờ máy sai → lấy giờ máy chủ
    const m = String(x.m || "").replace(/[^a-z]/g, "").slice(0, 8);
    rows.push([new Date(t), may, g, ten, sdt, dv, x.l, chu_(x.c, 200), MUC_APP[m] || m, tb]);
  });
  if (!rows.length) return { ok: true, n: 0 };
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const s = sh_("NhatKyApp", H_LOG), r0 = s.getLastRow() + 1;
    s.getRange(r0, 1, rows.length, H_LOG.length).setValues(rows);
    s.getRange(r0, 1, rows.length, 1).setNumberFormat("dd/MM/yyyy HH:mm:ss");
  } finally { lock.releaseLock(); }
  return { ok: true, n: rows.length };
}

/* ---------- đọc nhật ký + tính thống kê ---------- */
const ngay_ = d => Utilities.formatDate(d, TZ, "yyyy-MM-dd");
const vn_ = s => s.slice(8, 10) + "/" + s.slice(5, 7) + "/" + s.slice(0, 4);           // 2026-11-30 → 30/11/2026
const gio_ = d => Utilities.formatDate(d, TZ, "HH:mm");
function docLog_() {
  return rows_(sh_("NhatKyApp", H_LOG), H_LOG.length).map(r => {
    const t = r[0] instanceof Date ? r[0] : new Date(r[0]); if (isNaN(t)) return null;
    return { t, ngay: ngay_(t), may: String(r[1] || "?"), g: gmail_(r[2]), ten: String(r[3] || ""), sdt: String(r[4] || ""), dv: String(r[5] || ""),
      viec: String(r[6] || ""), ct: String(r[7] || ""), muc: String(r[8] || ""), tb: String(r[9] || "") };
  }).filter(Boolean).sort((a, b) => a.t - b.t);
}
function loaiFile_(n) { const m = String(n).toLowerCase().match(/\.(docx|pdf|zip|json|csv|xlsx)$/); return m ? { docx: "Word", pdf: "PDF", zip: "Zip", json: "JSON", csv: "CSV", xlsx: "Excel" }[m[1]] : "Khác"; }
function gopNguoi_(L) {                                  // mỗi người dùng 1 mục: thành viên theo Gmail, còn lại theo mã máy
  const U = {};
  L.forEach(x => {
    const k = x.g || x.may;
    const u = U[k] || (U[k] = { k, g: x.g, may: {}, ten: "", sdt: "", dv: "", tb: "", dau: x.t, cuoi: x.t, ngays: {}, mo: 0, tao: 0, tai: 0, kho: 0, files: [], taoDs: [], khoDs: [] });
    u.may[x.may] = 1; if (x.ten) u.ten = x.ten; if (x.sdt) u.sdt = x.sdt; if (x.dv) u.dv = x.dv; if (x.tb) u.tb = x.tb;
    if (x.t < u.dau) u.dau = x.t; if (x.t > u.cuoi) u.cuoi = x.t; u.ngays[x.ngay] = 1;
    if (x.viec === "Mở app") u.mo++;
    else if (x.viec === "Tạo") { u.tao++; u.taoDs.push(x); }
    else if (x.viec === "Tải") { u.tai++; u.files.push(x); }
    else if (x.viec === "Kho") { u.kho++; u.khoDs.push(x); }
  });
  return Object.keys(U).map(k => U[k]).sort((a, b) => b.cuoi - a.cuoi);
}
const tenNguoi_ = u => u.ten || u.g || ("Khách " + Object.keys(u.may)[0]);
const loaiNguoi_ = u => u.g ? "👑 Thành viên" : "Dùng thử";
function theoNgay_(L) {
  const D = {}, dau = {};
  L.forEach(x => { const k = x.g || x.may; if (!(k in dau)) dau[k] = x.ngay; });
  L.forEach(x => {
    const k = x.g || x.may, d = D[x.ngay] || (D[x.ngay] = { ngay: x.ngay, nguoi: {}, moi: {}, mo: 0, tao: 0, tai: 0, kho: 0 });
    d.nguoi[k] = 1; if (dau[k] === x.ngay) d.moi[k] = 1;
    if (x.viec === "Mở app") d.mo++; else if (x.viec === "Tạo") d.tao++; else if (x.viec === "Tải") d.tai++; else if (x.viec === "Kho") d.kho++;
  });
  return Object.keys(D).sort().reverse().map(k => { const d = D[k]; d.nNguoi = Object.keys(d.nguoi).length; d.nMoi = Object.keys(d.moi).length; return d; });
}
function fileTai_(L) {
  const F = {};
  L.forEach(x => {
    if (x.viec !== "Tải") return;
    const f = F[x.ct] || (F[x.ct] = { ten: x.ct, n: 0, nguoi: {}, cuoi: x.t });
    f.n++; f.nguoi[x.g || x.may] = 1; if (x.t > f.cuoi) f.cuoi = x.t;
  });
  return Object.keys(F).map(k => { const f = F[k]; f.nNguoi = Object.keys(f.nguoi).length; return f; }).sort((a, b) => b.n - a.n || b.cuoi - a.cuoi);
}

/* ---------- ghi 3 tab thống kê ---------- */
function bangNguoiDung_(U) {
  return [["STT", "Người dùng", "Loại", "Gmail thành viên", "Mã máy", "SĐT", "Đơn vị", "Thiết bị", "Lần đầu vào", "Lần cuối vào", "Số ngày dùng",
    "Lượt mở app", "Lượt tạo", "Lượt tải file", "Mở tài liệu kho", "Các file đã tải (mới nhất trước)"]].concat(U.map((u, i) => [
    i + 1, tenNguoi_(u), loaiNguoi_(u), u.g, Object.keys(u.may).join(", "), u.sdt ? "'" + u.sdt.replace(/^'/, "") : "", u.dv, u.tb, u.dau, u.cuoi,
    Object.keys(u.ngays).length, u.mo, u.tao, u.tai, u.kho,
    u.files.slice().reverse().slice(0, 40).map(f => Utilities.formatDate(f.t, TZ, "dd/MM HH:mm") + " · " + f.ct).join("\n") + (u.files.length > 40 ? "\n… và " + (u.files.length - 40) + " file khác" : "")]));
}
function bangTheoNgay_(N) {
  return [["Ngày", "Số người dùng", "Người mới", "Lượt mở app", "Lượt tạo", "Lượt tải file", "Mở tài liệu kho"]]
    .concat(N.map(d => [vn_(d.ngay), d.nNguoi, d.nMoi, d.mo, d.tao, d.tai, d.kho]));
}
function bangFileTai_(F) {
  return [["STT", "Tên file", "Loại file", "Số lượt tải", "Số người tải", "Lần tải gần nhất"]]
    .concat(F.map((f, i) => [i + 1, f.ten, loaiFile_(f.ten), f.n, f.nNguoi, f.cuoi]));
}
function ghiBang_(s, data, dinhDang) {
  s.clear(); s.clearFormats && s.clearFormats();
  s.getRange(1, 1, data.length, data[0].length).setValues(data);
  s.getRange(1, 1, 1, data[0].length).setFontWeight("bold").setBackground("#0E2452").setFontColor("#F1D27A").setWrap(true).setVerticalAlignment("middle");
  s.setFrozenRows(1);
  if (data.length > 1) s.getRange(2, 1, data.length - 1, data[0].length).setVerticalAlignment("top");
  if (dinhDang) dinhDang(s, data.length);
}
function capNhatThongKe() {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  const L = docLog_(), U = gopNguoi_(L), N = theoNgay_(L), F = fileTai_(L);
  const tab = n => ss.getSheetByName(n) || ss.insertSheet(n);
  ghiBang_(tab("ThongKe"), bangNguoiDung_(U), (s, n) => {
    if (n > 1) { s.getRange(2, 9, n - 1, 2).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(2, 16, n - 1, 1).setWrap(true); }
    [45, 190, 105, 190, 105, 100, 170, 170, 120, 120, 70, 70, 70, 80, 80, 420].forEach((w, i) => s.setColumnWidth(i + 1, w));
  });
  ghiBang_(tab("TheoNgay"), bangTheoNgay_(N), s => [100, 100, 90, 90, 90, 100, 110].forEach((w, i) => s.setColumnWidth(i + 1, w)));
  ghiBang_(tab("FileTai"), bangFileTai_(F), (s, n) => {
    if (n > 1) s.getRange(2, 6, n - 1, 1).setNumberFormat("dd/MM/yyyy HH:mm");
    [45, 420, 70, 90, 100, 130].forEach((w, i) => s.setColumnWidth(i + 1, w));
  });
  return { L, U, N, F };
}

/* ---------- báo cáo Gmail ---------- */
function escH_(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function guiBaoCaoHangNgay(ngayBaoCao) {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  const D = typeof ngayBaoCao === "string" && /^\d{4}-\d{2}-\d{2}$/.test(ngayBaoCao) ? ngayBaoCao : ngay_(new Date(Date.now() - 864e5));
  const { L, U, N, F } = capNhatThongKe();
  const tr = new Date(D + "T12:00:00+07:00"), Dtruoc = ngay_(new Date(tr.getTime() - 864e5)), D7 = ngay_(new Date(tr.getTime() - 6 * 864e5));
  const LD = L.filter(x => x.ngay === D), UD = gopNguoi_(LD);
  const dauTien = {}; L.forEach(x => { const k = x.g || x.may; if (!(k in dauTien)) dauTien[k] = x.ngay; });
  const moi = UD.filter(u => dauTien[u.k] === D);
  const nD = N.find(d => d.ngay === D) || { nNguoi: 0, nMoi: 0, mo: 0, tao: 0, tai: 0, kho: 0 };
  const nT = N.find(d => d.ngay === Dtruoc) || { nNguoi: 0, mo: 0, tao: 0, tai: 0, kho: 0 };
  const F7 = fileTai_(L.filter(x => x.ngay >= D7 && x.ngay <= D)).slice(0, 10);
  const N7 = N.filter(d => d.ngay >= D7 && d.ngay <= D);
  const tongTV = U.filter(u => u.g).length, tongTai = L.filter(x => x.viec === "Tải").length;
  const ss_ = (a, b) => a === b ? '<span style="color:#888">= hôm trước</span>' : a > b ? `<span style="color:#1a7f37">▲ ${a - b} so với hôm trước</span>` : `<span style="color:#C00000">▼ ${b - a} so với hôm trước</span>`;

  const o = (n, t, sub) => `<td style="width:20%;padding:10px 6px;text-align:center;background:#fffdf6;border:1px solid #e6d79c;border-radius:10px">
      <div style="font-size:26px;font-weight:800;color:#0E2452;line-height:1.1">${n}</div><div style="font-size:12.5px;color:#6b5a1e;font-weight:700">${t}</div><div style="font-size:11.5px">${sub || ""}</div></td>`;
  const th = s => `<th style="background:#0E2452;color:#F1D27A;padding:7px 8px;border:1px solid #0E2452;text-align:left;font-size:13px">${s}</th>`;
  const td = (s, x) => `<td style="padding:6px 8px;border:1px solid #d9dfeb;vertical-align:top;font-size:13px;${x || ""}">${s}</td>`;
  const h2 = s => `<h2 style="margin:22px 0 8px;font-size:16px;color:#0E2452;border-left:5px solid #C9A227;padding-left:9px">${s}</h2>`;

  let nguoiHtml = '<p style="color:#666">Ngày này chưa có thầy cô nào vào App Giáo viên.</p>';
  if (UD.length) nguoiHtml = `<table style="border-collapse:collapse;width:100%">${"<tr>" + ["#", "Người dùng", "Thiết bị", "Giờ vào", "Mở", "Tạo", "Tải", "Đã tạo / tải / mở"].map(th).join("") + "</tr>"}` +
    UD.slice(0, 60).map((u, i) => {
      const ct = []
        .concat(u.taoDs.map(x => `🛠️ ${escH_(x.ct)}`))
        .concat(u.files.map(x => `⬇️ <b>${escH_(x.ct)}</b> <span style="color:#888">${gio_(x.t)}</span>`))
        .concat(u.khoDs.slice(0, 8).map(x => `📂 ${escH_(x.ct)}`));
      const ten = `<b>${escH_(tenNguoi_(u).replace(/^'/, ""))}</b>${dauTien[u.k] === D ? ' <span style="background:#1a7f37;color:#fff;border-radius:6px;padding:0 5px;font-size:11px">MỚI</span>' : ""}` +
        `<br><span style="color:#6b5a1e;font-size:12px">${loaiNguoi_(u)}${u.g && u.ten ? " · " + escH_(u.g) : ""}${u.sdt ? " · " + escH_(u.sdt.replace(/^'/, "")) : ""}${u.dv ? " · " + escH_(u.dv) : ""}</span>`;
      return `<tr${i % 2 ? ' style="background:#f6f8fc"' : ""}>${td(i + 1)}${td(ten)}${td(escH_(u.tb))}${td(gio_(u.dau) + (u.cuoi - u.dau > 60e3 ? "–" + gio_(u.cuoi) : ""))}${td(u.mo, "text-align:center")}${td(u.tao, "text-align:center")}${td("<b>" + u.tai + "</b>", "text-align:center")}${td(ct.join("<br>") || '<span style="color:#888">chỉ xem</span>')}</tr>`;
    }).join("") + "</table>" + (UD.length > 60 ? `<p>… và ${UD.length - 60} người dùng khác (xem file Excel đính kèm).</p>` : "");

  const fileHtml = F7.length ? `<table style="border-collapse:collapse;width:100%"><tr>${["#", "Tên file", "Loại", "Lượt tải", "Số người"].map(th).join("")}</tr>` +
    F7.map((f, i) => `<tr${i % 2 ? ' style="background:#f6f8fc"' : ""}>${td(i + 1)}${td(escH_(f.ten))}${td(loaiFile_(f.ten))}${td("<b>" + f.n + "</b>", "text-align:center")}${td(f.nNguoi, "text-align:center")}</tr>`).join("") + "</table>"
    : '<p style="color:#666">7 ngày qua chưa có file nào được tải.</p>';
  const ngayHtml = `<table style="border-collapse:collapse;width:100%"><tr>${["Ngày", "Người dùng", "Người mới", "Mở app", "Tạo", "Tải file"].map(th).join("")}</tr>` +
    (N7.length ? N7.map((d, i) => `<tr${i % 2 ? ' style="background:#f6f8fc"' : ""}>${td(vn_(d.ngay))}${td("<b>" + d.nNguoi + "</b>", "text-align:center")}${td(d.nMoi, "text-align:center")}${td(d.mo, "text-align:center")}${td(d.tao, "text-align:center")}${td(d.tai, "text-align:center")}</tr>`).join("")
      : `<tr>${td("Chưa có dữ liệu", 'colspan="6" style="color:#888"')}</tr>`) + "</table>";

  let deHtml = "";
  try {
    const O = deOnlineNgay_(D), ks = Object.keys(O.nop);
    if (O.moi.length || ks.length) {
      deHtml = h2("📝 Đề online tạo từ App ngày " + vn_(D)) +
        (O.moi.length ? `<p style="margin:4px 0">Đề mới tạo: <b>${O.moi.length}</b></p><table style="border-collapse:collapse;width:100%"><tr>${["Mã đề", "Tên đề", "Lớp", "Số câu", "Người tạo"].map(th).join("")}</tr>` +
          O.moi.map(x => `<tr>${td(x.id)}${td(escH_(x.t))}${td(escH_(x.lop))}${td(x.n, "text-align:center")}${td(escH_(x.gv))}</tr>`).join("") + "</table>" : "") +
        (ks.length ? `<p style="margin:10px 0 4px">Lượt nộp bài: <b>${ks.reduce((a, k) => a + O.nop[k].n, 0)}</b></p><table style="border-collapse:collapse;width:100%"><tr>${["Mã đề", "Tên đề", "Lượt nộp", "Điểm TB"].map(th).join("")}</tr>` +
          ks.map(k => `<tr>${td(k)}${td(escH_(O.nop[k].t))}${td(O.nop[k].n, "text-align:center")}${td((O.nop[k].tong / O.nop[k].n).toFixed(1), "text-align:center")}</tr>`).join("") + "</table>" : "") +
        `<p style="font-size:12.5px;color:#666">Tổng từ trước đến nay: ${O.tongDe} đề online, ${O.tongNop} lượt nộp (tab DeOnline, KetQuaOnline).</p>`;
    }
  } catch (e) { console.log("Đề online: " + e); }
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#1b2333;max-width:820px;margin:0 auto">
  <div style="background:#0E2452;background:linear-gradient(135deg,#08173A,#14306B);border:3px double #C9A227;border-radius:14px;padding:16px 20px;color:#fff">
    <div style="font-size:12px;letter-spacing:.12em;color:#F1D27A;font-weight:700">TOÁN THẦY PHÙNG · APP GIÁO VIÊN</div>
    <div style="font-size:21px;font-weight:800;margin-top:4px">📊 Báo cáo sử dụng ngày ${vn_(D)}</div>
    <div style="font-size:13px;color:#cfd7e6;margin-top:2px">Gửi tự động lúc ${GIO_GUI}h sáng · tính trọn ngày ${vn_(D)} (0h–24h)</div>
  </div>
  <table style="width:100%;border-collapse:separate;border-spacing:6px;margin-top:10px"><tr>
    ${o(nD.nNguoi, "Người dùng", ss_(nD.nNguoi, nT.nNguoi))}${o(moi.length, "Người mới", "")}${o(nD.mo, "Lượt mở app", ss_(nD.mo, nT.mo))}${o(nD.tao, "Lượt tạo", ss_(nD.tao, nT.tao))}${o(nD.tai, "File đã tải", ss_(nD.tai, nT.tai))}
  </tr></table>
  ${h2("👥 Thầy cô đã vào app ngày " + vn_(D) + " và tải những file nào")}${nguoiHtml}
  ${deHtml}
  ${h2("⬇️ File được tải nhiều nhất 7 ngày qua")}${fileHtml}
  ${h2("📅 7 ngày gần nhất")}${ngayHtml}
  <p style="margin:18px 0 6px;font-size:13.5px">Từ khi bắt đầu thống kê: <b>${U.length}</b> người dùng (trong đó <b>${tongTV}</b> thành viên 👑), <b>${tongTai}</b> lượt tải file.</p>
  <p style="font-size:13px;color:#555">Bảng thống kê đầy đủ (tab <b>ThongKe</b>, <b>TheoNgay</b>, <b>FileTai</b>, <b>NhatKyApp</b>): <a href="${ss.getUrl()}" style="color:#0b5394">mở Google Sheet</a> · file Excel đính kèm.</p>
  <p style="font-size:12px;color:#888">Ghi chú: thầy cô dùng thử không đăng nhập nên mỗi máy hiện theo <b>mã máy</b> (vd M7K2Q9XA); ai có điền tên ở mục "Thông tin GV" trong app thì hiện tên. Thành viên hiện theo Gmail.</p>
</div>`;

  const att = [];
  try { att.push(excel_(D, LD, U, N, F)); } catch (e) { console.log("Không tạo được Excel: " + e); }
  const to = EMAIL_NHAN.trim() || Session.getEffectiveUser().getEmail();
  MailApp.sendEmail({
    to, name: "App Giáo viên – Toán Thầy Phùng",
    subject: `📊 App Giáo viên ${vn_(D)}: ${nD.nNguoi} người dùng (${moi.length} mới) · ${nD.tai} file tải`,
    htmlBody: html, attachments: att
  });
  return "Đã gửi báo cáo ngày " + vn_(D) + " tới " + to;
}

function excel_(D, LD, U, N, F) {                        // file Excel đính kèm: tạo Sheet tạm → xuất .xlsx → xoá Sheet tạm
  const t = SpreadsheetApp.create("Thong_ke_App_GV_tam_" + D), id = t.getId();
  try {
    const put = (s, data) => { s.getRange(1, 1, data.length, data[0].length).setValues(data); s.getRange(1, 1, 1, data[0].length).setFontWeight("bold").setBackground("#0E2452").setFontColor("#F1D27A"); s.setFrozenRows(1); };
    const s1 = t.getSheets()[0]; s1.setName("Ngay_" + D.slice(8, 10) + "_" + D.slice(5, 7));
    put(s1, [["Thời gian", "Người dùng", "Loại", "Mã máy", "Gmail thành viên", "SĐT", "Đơn vị", "Việc", "Chi tiết", "Mục trong app", "Thiết bị"]]
      .concat(LD.map(x => [Utilities.formatDate(x.t, TZ, "dd/MM/yyyy HH:mm:ss"), x.ten || x.g || "Khách " + x.may, x.g ? "Thành viên" : "Dùng thử", x.may, x.g,
        x.sdt ? "'" + x.sdt.replace(/^'/, "") : "", x.dv, x.viec, x.ct, x.muc, x.tb])));
    put(t.insertSheet("Nguoi_dung"), bangNguoiDung_(U).map(r => r.map(v => v instanceof Date ? Utilities.formatDate(v, TZ, "dd/MM/yyyy HH:mm") : v)));
    put(t.insertSheet("Theo_ngay"), bangTheoNgay_(N));
    put(t.insertSheet("File_tai"), bangFileTai_(F).map(r => r.map(v => v instanceof Date ? Utilities.formatDate(v, TZ, "dd/MM/yyyy HH:mm") : v)));
    SpreadsheetApp.flush();
    const b = UrlFetchApp.fetch("https://docs.google.com/spreadsheets/d/" + id + "/export?format=xlsx",
      { headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (b.getResponseCode() !== 200) throw new Error("xuất xlsx lỗi " + b.getResponseCode());
    return b.getBlob().setName("Thong_ke_App_Giao_vien_" + vn_(D).replace(/\//g, "-") + ".xlsx");
  } finally { DriveApp.getFileById(id).setTrashed(true); }
}

/* ---------- cài đặt 1 lần + menu trong Sheet ---------- */
function caiDatBaoCaoHangNgay() {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(TZ);
  sh_("NhatKyApp", H_LOG);
  ScriptApp.getProjectTriggers().forEach(t => { if (["guiBaoCaoHangNgay", "capNhatThongKe"].indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("guiBaoCaoHangNgay").timeBased().atHour(GIO_GUI).nearMinute(0).everyDays(1).inTimezone(TZ).create();
  ScriptApp.newTrigger("capNhatThongKe").timeBased().everyHours(1).create();
  const kq = guiBaoCaoHangNgay(ngay_(new Date()));        // gửi ngay 1 báo cáo thử (số liệu hôm nay tính đến giờ này)
  console.log("Đã cài lịch gửi " + GIO_GUI + "h sáng hằng ngày + cập nhật bảng mỗi giờ. " + kq);
  return kq;
}
function guiBaoCaoHomNay() { return guiBaoCaoHangNgay(ngay_(new Date())); }
function onOpen() {
  try {
    SpreadsheetApp.getUi().createMenu("📊 App Giáo viên")
      .addItem("Cập nhật bảng thống kê", "capNhatThongKe")
      .addItem("Gửi báo cáo hôm qua về Gmail", "guiBaoCaoHangNgay")
      .addItem("Gửi báo cáo hôm nay (tính đến giờ này)", "guiBaoCaoHomNay")
      .addSeparator().addItem("Gom thành viên mới lên đúng chỗ (tab ThanhVien)", "gomThanhVien")
      .addItem("Cập nhật ngày khoá app (tab DungThu)", "capNhatNgayKhoa")
      .addItem("Cấp dùng thử 1 tuần cho người đã đăng ký trước", "capDungThuNguoiCu")
      .addSeparator().addItem("Cài lại lịch gửi 7h sáng", "caiDatBaoCaoHangNgay").addToUi();
  } catch (e) {}
}


/* =====================================================================
   BẢN 148 – ĐỀ ONLINE TẠO TỪ APP GIÁO VIÊN
   BẢN 152 – Gmail giáo viên nhận kết quả · chế độ "giữ đáp án đến khi giáo viên mở" · máy chủ tự chấm
             · giáo viên mở / khoá đáp án cho cả lớp · học sinh xem lại bài bằng Gmail ở máy khác
             · đề của thành viên 👑 mang theo câu tương tự để học sinh luyện sửa câu sai.
   KHÔNG GỬI GMAIL TỪ MÁY CHỦ: mọi thư (học sinh gửi kết quả, giáo viên gửi đáp án cả lớp) đều mở
   Gmail của chính người gửi → không tốn lượt gửi Gmail/Brevo của web toanthayphung.vn.
   ===================================================================== */
const H_DE = ["ma_de", "thoi_gian", "tieu_de", "lop", "so_cau", "nguoi_tao", "ma_may", "gmail", "file_id", "khoa_xem_kq", "luot_nop", "lan_nop_cuoi",
  "gmail_nhan_kq", "che_do", "vip", "mo_dap_an", "ma_lop", "cho_lam_lai"];   // bản 305: đề giao theo lớp
const H_KQ = ["thoi_gian", "ma_de", "tieu_de", "ho_ten", "diem", "dung", "tong_cau", "thoi_gian_lam_phut", "ma_may_hs", "chi_tiet", "ma_lan", "trang_thai",
  "gmail_hs", "bai_lam", "ma_hs"];   // bản 305: mã học sinh (đề giao theo lớp)
const THU_MUC_DE = "Đề online – App Giáo viên";
const KT_MA = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const W_ONL = { TN: 0.25, DS: 1, TLN: 0.5, TL: 1 };
function maNgauNhien_(n) { let s = ""; for (let i = 0; i < n; i++) s += KT_MA[Math.floor(Math.random() * KT_MA.length)]; return s; }
function thuMucDe_() {
  const it = DriveApp.getFoldersByName(THU_MUC_DE);
  return it.hasNext() ? it.next() : DriveApp.createFolder(THU_MUC_DE);
}
function hdr_(s, head) {                                  // tab cũ (bản 148) có ít cột hơn → bổ sung tên cột mới
  if (s.getLastColumn() < head.length) s.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold");
  return s;
}
const laEmail_ = g => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g);
function timDe_(id) {                                     // → {s, row, r} hoặc null
  id = String(id || "").toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 10); if (id.length < 5) return null;
  const s = hdr_(sh_("DeOnline", H_DE), H_DE), r = rows_(s, H_DE.length), i = r.findIndex(x => String(x[0]) === id);
  return i < 0 ? null : { s, row: i + 2, r: r[i], id };
}
function taoDe_(d) {
  const items = Array.isArray(d.items) ? d.items.slice(0, 160) : [];
  const nCau = items.filter(x => x && x.l).length;
  if (!nCau) return { ok: false, loi: "Đề chưa có câu hỏi." };
  const gvm = gmail_(d.gvmail);
  if (gvm && !laEmail_(gvm)) return { ok: false, loi: "Gmail nhận kết quả chưa đúng." };
  const vip = tvPhien_(gmail_(d.gmail), d.tk);   // bản 157: chỉ thành viên đã đăng nhập Gmail + mật khẩu
  if (!vip) items.forEach(x => { if (x) delete x.sx; });                 // câu tương tự chỉ dành cho đề của thành viên
  let maLop = "";                                                          // bản 305: giao đề cho 1 lớp của giáo viên
  if (d.lop) { const x = vip ? lpLop_(d.lop, gmail_(d.gmail)) : null; if (!x) return { ok: false, loi: "Chưa giao được đề cho lớp này: lớp không thuộc tài khoản đang đăng nhập hoặc gói App đã hết hạn." }; maLop = x.ma; }
  const che = d.che === "giu" ? "giu" : "hien";
  const body = JSON.stringify({ v: 2, t: chu_(d.t, 160) || "Đề luyện tập", L: chu_(d.L, 40), gv: chu_(d.gv, 80), tg: Math.max(0, Math.min(300, Number(d.tg) || 0)), che, vip: vip ? 1 : 0, items });
  if (body.length > 8e6) return { ok: false, loi: "Đề quá lớn, thầy cô bớt số câu có hình rồi thử lại." };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = hdr_(sh_("DeOnline", H_DE), H_DE), ids = rows_(s, 1).map(r => String(r[0]));
    let id = maNgauNhien_(6); while (ids.indexOf(id) >= 0) id = maNgauNhien_(6);
    const key = maNgauNhien_(8);
    const f = thuMucDe_().createFile(id + ".json", body, "application/json");
    s.appendRow([id, new Date(), chu_(d.t, 160), chu_(d.L, 40), nCau, chu_(d.gv, 80), chu_(d.may, 12), gmail_(d.gmail), f.getId(), key, 0, "", gvm, che, vip ? 1 : 0, "", maLop, ""]);
    s.getRange(s.getLastRow(), 2).setNumberFormat("dd/MM/yyyy HH:mm");
    try { if (body.length < 95000) CacheService.getScriptCache().put("de_" + id, body, 21600); } catch (e) {}
    return { ok: true, id, k: key, vip: vip ? 1 : 0, lop: maLop };
  } finally { lock.releaseLock(); }
}
function deDay_(t) {                                      // đề đầy đủ (có đáp án) – chỉ dùng trong máy chủ
  const c = CacheService.getScriptCache(), k = "de_" + t.id;
  let v = c.get(k);
  if (!v) { v = DriveApp.getFileById(String(t.r[8])).getBlob().getDataAsString("UTF-8"); try { if (v.length < 95000) c.put(k, v, 21600); } catch (e) {} }
  return JSON.parse(v);
}
const moDA_ = t => String(t.r[15]) === "1";
const giuDA_ = t => String(t.r[13]) === "giu" && !moDA_(t);
function anDapAn_(de) {                                   // bản gửi học sinh khi giáo viên đang giữ đáp án
  de.items = (de.items || []).map(x => { if (!x || !x.l) return x; const y = Object.assign({}, x); delete y.da; delete y.lg; delete y.sx; return y; });
  return de;
}
function thongTinDe_(de, t) { de.che = String(t.r[13] || "hien"); de.mo = moDA_(t) ? 1 : 0; de.vip = String(t.r[14]) === "1" ? 1 : (de.vip || 0); de.gvm = String(t.r[12] || "");
  if (String(t.r[16] || "")) { de.cl = 1; try { const l = lpLop_(String(t.r[16])); de.tlop = l ? String(l.r[2]) : ""; } catch (e) { } }   // bản 305: đề giao theo lớp → học sinh vào bằng mã
  return de; }
function layDe_(id, key) {
  const t = timDe_(id); if (!t) return { ok: false, loi: "Không tìm thấy đề này. Thầy cô kiểm tra lại link." };
  const de = thongTinDe_(deDay_(t), t);
  if (key && String(key) === String(t.r[9])) return { ok: true, de, gv: 1 };
  return { ok: true, de: giuDA_(t) ? anDapAn_(de) : de };
}

/* ---------- chấm (giống trang làm bài) ---------- */
function soHoa_(x) {
  let s = String(x || "").replace(/\$/g, "").replace(/\\dfrac|\\frac/g, "f").replace(/\s+/g, "").replace(/−/g, "-");
  const r = s.match(/^f\{(-?\d+)\}\{(-?\d+)\}$/) || s.match(/^(-?\d+)\/(-?\d+)$/); if (r) return +r[1] / +r[2];
  s = s.replace(/,/g, "."); return /^[-+]?\d*\.?\d+$/.test(s) ? parseFloat(s) : NaN;
}
function khopTLN_(a, k) {
  const x = soHoa_(a), y = soHoa_(k);
  if (!isNaN(x) && !isNaN(y)) return Math.abs(x - y) < 1e-6 * Math.max(1, Math.abs(y));
  const n = v => String(v || "").replace(/\$/g, "").replace(/\s+/g, "").toLowerCase();
  return !!n(a) && n(a) === n(k);
}
function chamBai_(de, ans, tc) {                           // → {diem, dung, tong, cho, st:[...], dem:{loai:{n,ok}}}
  const qs = (de.items || []).filter(x => x && x.l); let d = 0, w = 0, dung = 0, cho = 0; const st = [], dem = {};
  qs.forEach((q, i) => {
    const a = String(ans[i] == null ? "" : ans[i]), ww = W_ONL[q.l] || 0.5; let r;
    if (q.l === "TN") r = a === q.da ? ["ok", ww] : ["bad", 0];
    else if (q.l === "DS") { let c = 0; for (let j = 0; j < 4; j++) if (a[j] && a[j] === String(q.da || "")[j]) c++; r = [c === 4 ? "ok" : c === 0 ? "bad" : "half" + c, [0, .1, .25, .5, 1][c] * ww]; }
    else if (q.l === "TLN") r = khopTLN_(a, q.da) ? ["ok", ww] : ["bad", 0];
    else { const t = tc[i]; r = a === "chua" || t === "sai" ? ["bad", 0] : t === "dung" ? ["ok", ww] : ["wait", 0]; }
    st.push(r[0]); d += r[1]; w += ww; if (r[0] === "ok") dung++; if (r[0] === "wait") cho++;
    const o = dem[q.l] = dem[q.l] || { n: 0, ok: 0 }; o.n++; if (r[0] === "ok") o.ok++;
  });
  return { diem: w ? Math.round(d / w * 1000) / 100 : 0, dung, tong: qs.length, cho, st, dem };
}
function nopBai_(d) {                                   // mỗi lần làm 1 dòng; gửi lại cùng ma_lan (tự chấm tự luận) thì cập nhật dòng cũ
  const t = timDe_(d.id); if (!t) return { ok: false, loi: "Không tìm thấy đề." };
  const lan = String(d.lan || "").replace(/[^0-9A-Za-z]/g, "").slice(0, 16);
  const gm = gmail_(d.gmail);
  const lp = lpNop_(t, d, lan);                             // bản 305: đề giao theo lớp
  if (lp && lp.loi) return { ok: false, loi: lp.loi, daLam: lp.lan ? 1 : 0, lan: lp.lan || "" };
  const gmOk = lp ? lp.h.gh || "" : laEmail_(gm) ? gm : "";
  let kq, bai = "";
  if (d.ans && typeof d.ans === "object") {               // bản 152: máy chủ tự chấm
    const ans = {}, tc = {};
    Object.keys(d.ans).slice(0, 200).forEach(k => { ans[+k] = String(d.ans[k]).slice(0, 24); });
    Object.keys(d.tc || {}).slice(0, 200).forEach(k => { tc[+k] = d.tc[k] === "dung" ? "dung" : "sai"; });
    const kp = {};                                          // khắc phục câu sai (câu tương tự đã làm lại)
    Object.keys(d.kp || {}).slice(0, 200).forEach(k => { const o = d.kp[k] || {}; kp[+k] = {}; Object.keys(o).slice(0, 4).forEach(j => { kp[+k][+j] = o[j] === "ok" ? "ok" : "bad"; }); });
    kq = chamBai_(deDay_(t), ans, tc); bai = JSON.stringify({ ans, tc, kp });
  } else kq = { diem: Number(d.diem) || 0, dung: Number(d.dung) || 0, tong: Number(d.tong) || 0, cho: d.xong ? 0 : 1, st: (d.ct || []).map(x => x && x[2]) };
  const row = [new Date(), t.id, String(t.r[2]), lp ? lp.h.t : chu_(d.ten, 80), kq.diem, kq.dung, kq.tong,
    Math.round((Number(d.phut) || 0) * 10) / 10, chu_(d.may, 12), chu_(JSON.stringify(kq.st || []), 45000), lan, kq.cho ? "Chờ tự chấm tự luận" : "Đã chấm xong",
    gmOk, chu_(bai, 45000), lp ? lp.ma : ""];
  const out = { ok: true, diem: kq.diem, dung: kq.dung, tong: kq.tong, cho: kq.cho, dem: kq.dem };
  if (!giuDA_(t)) out.st = kq.st;                            // đang giữ đáp án: không lộ câu đúng/sai
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const k = hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), all = rows_(k, H_KQ.length);
    const i = lan ? all.findIndex(r => String(r[10]) === lan && String(r[1]) === t.id) : -1;
    if (i >= 0) { row[0] = all[i][0]; k.getRange(i + 2, 1, 1, H_KQ.length).setValues([row]); out.cap_nhat = true; }
    else {
      k.appendRow(row); k.getRange(k.getLastRow(), 1).setNumberFormat("dd/MM/yyyy HH:mm");
      t.s.getRange(t.row, 11, 1, 2).setValues([[Number(t.r[10] || 0) + 1, new Date()]]);
    }
  } finally { lock.releaseLock(); }
  if (lp) try { lpSauNop_(t, lp, kq, lan); } catch (e) { console.error("lpSauNop_", e); }   // bản 305: thư kết quả qua Gmail của giáo viên
  return out;
}
function dongKQ_(r) {
  let bai = {}; try { bai = JSON.parse(String(r[13] || "{}")) || {}; } catch (e) {}
  let st = []; try { st = JSON.parse(String(r[9] || "[]")) || []; } catch (e) {}
  return { t: r[0] instanceof Date ? r[0].getTime() : new Date(r[0]).getTime(), ten: String(r[3]), diem: Number(r[4]), dung: Number(r[5]), tong: Number(r[6]),
    phut: Number(r[7]), tt: String(r[11] || ""), g: String(r[12] || ""), lan: String(r[10] || ""), st: st.map(x => Array.isArray(x) ? x[2] : x), bai };
}
function xemLai_(id, lan, g) {                             // học sinh xem lại bài (link riêng #MÃ!lan hoặc nhập Gmail ở máy khác)
  const t = timDe_(id); if (!t) return { ok: false, loi: "Không tìm thấy đề." };
  lan = String(lan || "").replace(/[^0-9A-Za-z]/g, "").slice(0, 16); g = gmail_(g);
  if (!lan && !laEmail_(g)) return { ok: false, loi: "Con nhập đúng Gmail đã dùng khi làm bài nhé." };
  const ds = rows_(hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), H_KQ.length).filter(r => String(r[1]) === t.id && (lan ? String(r[10]) === lan : gmail_(r[12]) === g));
  if (!ds.length) return { ok: false, loi: lan ? "Không tìm thấy bài làm này." : "Chưa thấy bài làm nào dùng Gmail này cho đề này." };
  const x = dongKQ_(ds[ds.length - 1]), de = thongTinDe_(deDay_(t), t), giu = giuDA_(t);
  if (giu) x.st = [];
  return { ok: true, kq: x, de: giu ? anDapAn_(de) : de };
}
function xemKetQua_(id, key) {
  const t = timDe_(id); if (!t) return { ok: false, loi: "Không tìm thấy đề." };
  if (String(key || "") !== String(t.r[9])) return { ok: false, loi: "Link xem kết quả không đúng." };
  const ds = rows_(hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), H_KQ.length).filter(r => String(r[1]) === t.id).map(r => { const x = dongKQ_(r); x.kp = x.bai.kp || null; delete x.bai; return x; });
  return { ok: true, tieu_de: String(t.r[2]), lop: String(t.r[3]), so_cau: Number(t.r[4]), tao: t.r[1] instanceof Date ? t.r[1].getTime() : 0, ds,
    che: String(t.r[13] || "hien"), mo: moDA_(t) ? 1 : 0, vip: String(t.r[14]) === "1" ? 1 : 0, gvm: String(t.r[12] || ""), gv: String(t.r[5] || "") };
}
function moDapAn_(d) {                                    // giáo viên mở / khoá đáp án cho cả lớp (link kết quả)
  const t = timDe_(d.id); if (!t) return { ok: false, loi: "Không tìm thấy đề." };
  if (String(d.k || "") !== String(t.r[9])) return { ok: false, loi: "Link quản lý không đúng." };
  t.s.getRange(t.row, 16).setValue(d.mo ? "1" : "");
  if (d.mo) try { lpMoDa_(t); } catch (e) { console.error("lpMoDa_", e); }   // bản 305
  return { ok: true, mo: d.mo ? 1 : 0 };
}
function deOnlineNgay_(D) {                              // dùng cho báo cáo Gmail của thầy
  const de = rows_(sh_("DeOnline", H_DE), H_DE.length), kq = rows_(sh_("KetQuaOnline", H_KQ), H_KQ.length);
  const dd = x => x instanceof Date ? ngay_(x) : "";
  const moi = de.filter(r => dd(r[1]) === D).map(r => ({ id: String(r[0]), t: String(r[2]), lop: String(r[3]), n: Number(r[4]), gv: String(r[5]) || String(r[12]) || String(r[7]) || ("Máy " + r[6]) }));
  const nop = {}; kq.filter(r => dd(r[0]) === D).forEach(r => { const k = String(r[1]); (nop[k] = nop[k] || { t: String(r[2]), n: 0, tong: 0 }); nop[k].n++; nop[k].tong += Number(r[4]) || 0; });
  return { moi, nop, tongDe: de.length, tongNop: kq.length };
}

/* =====================================================================
   BẢN 154 – HÀNG ĐỢI SOẠN BÀI (CHỈ THẦY PHÙNG)
   App Giáo viên → thẻ Lý thuyết + BTVN → "Gửi phiếu cho em soạn": file + bài/dạng đã chọn được lưu vào
   thư mục Drive "Hàng đợi soạn bài – App Giáo viên" và tab HangDoiSoanBai. Thầy nhắn Claude "Soạn bài trong hàng đợi"
   → Claude soạn theo skill, ghi link kết quả vào tab, app hiện lại cho thầy.
   CHỈ THẦY: phải có MÃ THẦY (lưu trong Script Properties, KHÔNG nằm trong code). Cài 1 lần: chọn hàm datMaThaySoan → ▶ Chạy
   → xem mã trong Nhật ký thực thi → nhập mã đó vào app (một lần trên mỗi máy của thầy).
   ===================================================================== */
const H_SB = ["ma_yc", "thoi_gian", "lop", "bai", "dang", "viec", "ghi_chu", "file_ids", "file_names", "trang_thai", "ket_qua", "ghi_chu_claude", "ngay_xong"];
const THU_MUC_SB = "Hàng đợi soạn bài – App Giáo viên";
function datMaThaySoan() {
  const m = maNgauNhien_(8);
  PropertiesService.getScriptProperties().setProperty("MA_THAY_SOAN", m);
  console.log("MÃ THẦY (nhập vào App Giáo viên, giữ bí mật): " + m);
  return m;
}
function sbOk_(ma) {
  const m = PropertiesService.getScriptProperties().getProperty("MA_THAY_SOAN");
  return !!m && String(ma || "").trim().toUpperCase() === m;
}
function sbThuMuc_() { const it = DriveApp.getFoldersByName(THU_MUC_SB); return it.hasNext() ? it.next() : DriveApp.createFolder(THU_MUC_SB); }
function sbGui_(d) {
  if (!sbOk_(d.ma)) return { ok: false, loi: "Mã thầy không đúng – tính năng này chỉ dành cho thầy Phùng." };
  const files = Array.isArray(d.files) ? d.files.slice(0, 10) : [];
  if (!files.length && !chu_(d.ghi, 10)) return { ok: false, loi: "Thầy chọn file phiếu lý thuyết (hoặc ghi yêu cầu) trước nhé." };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = hdr_(sh_("HangDoiSoanBai", H_SB), H_SB), ids = rows_(s, 1).map(r => String(r[0]));
    let ma = "SB" + maNgauNhien_(5); while (ids.indexOf(ma) >= 0) ma = "SB" + maNgauNhien_(5);
    const dir = sbThuMuc_().createFolder(ma + " – " + chu_(d.lop, 20) + " – " + Utilities.formatDate(new Date(), TZ, "dd-MM-yyyy HH'h'mm"));
    const fid = [], fn = [];
    files.forEach(f => {
      const b = Utilities.newBlob(Utilities.base64Decode(String(f.d || "")), String(f.m || "application/octet-stream"), chu_(f.n, 120) || "file");
      const x = dir.createFile(b); fid.push(x.getId()); fn.push(x.getName());
    });
    const j = v => chu_(Array.isArray(v) ? v.join(" | ") : v, 2000);
    s.appendRow([ma, new Date(), chu_(d.lop, 20), j(d.bai), j(d.dang), j(d.viec), chu_(d.ghi, 2000), fid.join(","), fn.join(" | "), "Chờ soạn", dir.getUrl(), "", ""]);
    s.getRange(s.getLastRow(), 2).setNumberFormat("dd/MM/yyyy HH:mm");
    return { ok: true, ma, thu_muc: dir.getUrl(), n: fid.length };
  } finally { lock.releaseLock(); }
}
function sbDs_(d) {
  if (!sbOk_(d.ma)) return { ok: false, loi: "Mã thầy không đúng." };
  const r = rows_(hdr_(sh_("HangDoiSoanBai", H_SB), H_SB), H_SB.length).slice(-30).reverse();
  return { ok: true, ds: r.map(x => ({ ma: String(x[0]), t: x[1] instanceof Date ? x[1].getTime() : 0, lop: String(x[2]), bai: String(x[3]), viec: String(x[5]),
    tt: String(x[9] || ""), kq: String(x[10] || ""), ghi: String(x[11] || ""), xong: x[12] instanceof Date ? x[12].getTime() : String(x[12] || "") })) };
}

// Bản 155: thầy xoá 1 yêu cầu khỏi hàng đợi – xoá dòng tab HangDoiSoanBai + đưa thư mục của yêu cầu vào Thùng rác Drive (khôi phục được 30 ngày)
function sbXoa_(d) {
  if (!sbOk_(d.ma)) return { ok: false, loi: "Mã thầy không đúng." };
  const id = String(d.id || "").trim(); if (!/^SB[A-Z0-9]{5}$/.test(id)) return { ok: false, loi: "Mã yêu cầu không hợp lệ." };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = hdr_(sh_("HangDoiSoanBai", H_SB), H_SB), r = rows_(s, 1).map(x => String(x[0])), i = r.indexOf(id);
    if (i < 0) return { ok: false, loi: "Không tìm thấy yêu cầu " + id + " (có thể đã xoá)." };
    let rac = 0;
    try { const it = sbThuMuc_().getFolders(); while (it.hasNext()) { const f = it.next(); if (f.getName().indexOf(id + " ") === 0) { f.setTrashed(true); rac++; } } } catch (e) {}
    s.deleteRow(i + 2);
    return { ok: true, id, rac };
  } finally { lock.releaseLock(); }
}

/* =====================================================================
   BẢN 157 – ĐĂNG NHẬP THÀNH VIÊN VIP (Gmail + mật khẩu) · ĐĂNG KÝ GIÁO VIÊN (Gmail + SĐT) NGAY TRONG APP
   ===================================================================== */
const H_TV2 = ["gmail", "ho_ten", "ghi_chu", "het_han", "ma_phien", "ngay_vao_cuoi", "cac_may", "kho_word"];   // bản 171
/* BẢN 175: tab ThanhVien đọc / ghi theo TÊN CỘT (không theo vị trí) → thầy đổi chỗ cột thoải mái.
   Bố cục chuẩn: A gmail · B mat_khau · C ho_ten · D ghi_chu · E het_han · F ma_phien · G ngay_vao_cuoi · H cac_may · I kho_word · J còn lại · K da_gui_mk */
const TV_NHAN = {
  mat_khau: "mat_khau (sửa / xoá ô = tự gửi mật khẩu mới về Gmail)",
  cac_may: "cac_may (TỐI ĐA 3 MÁY – máy thứ 4 không đăng nhập được · xoá 1 dòng = cho đổi máy)"
};
const tvKhoa_ = h => String(h || "").trim().split(/[\s(]/)[0];
function tvCot_(s) {                                     // {ten_cot: số cột}
  const w = Math.max(1, s.getLastColumn()), h = s.getRange(1, 1, 1, w).getValues()[0], m = {};
  h.forEach((x, i) => { const k = tvKhoa_(x); if (k && !m[k]) m[k] = i + 1; });
  return m;
}
function tvChuan_(s) {                                   // thêm cột còn thiếu + đưa mat_khau về cột B (chạy được nhiều lần)
  let m = tvCot_(s);
  ["mat_khau", "da_gui_mk"].forEach(k => { if (!m[k]) { s.getRange(1, s.getLastColumn() + 1).setValue(k).setFontWeight("bold"); m = tvCot_(s); } });
  if (m.mat_khau !== 2) { s.moveColumns(s.getRange(1, m.mat_khau, 1, 1), 2); m = tvCot_(s); }
  Object.keys(TV_NHAN).forEach(k => { if (m[k] && String(s.getRange(1, m[k]).getValue()) !== TV_NHAN[k]) s.getRange(1, m[k]).setValue(TV_NHAN[k]).setFontWeight("bold").setWrap(true); });
  s.getRange(1, m.mat_khau).setBackground("#fde2e2"); s.getRange(1, m.cac_may).setBackground("#fff2cc");
  const nr = Math.max(1, s.getMaxRows() - 1);
  s.getRange(2, m.mat_khau, nr, 1).setNumberFormat("@").setFontFamily("Consolas").setFontWeight("bold");
  s.getRange(2, m.cac_may, nr, 1).setWrap(true);
  s.setColumnWidth(m.mat_khau, 110); s.setColumnWidth(m.cac_may, 300);
  return m;
}
function tvDocDong_(s, m, r, d) {                        // 1 dòng → mảng theo thứ tự H_TV2 (+ .mk, .gui)
  const o = H_TV2.map(k => m[k] ? r[m[k] - 1] : "");
  o.mk = m.mat_khau ? String(d[m.mat_khau - 1] || "").trim() : ""; o.gui = m.da_gui_mk ? String(d[m.da_gui_mk - 1] || "") : "";
  return o;
}
function tvRows_(s) {
  const m = tvCot_(s), n = s.getLastRow(); if (n < 2) return [];
  const rg = s.getRange(2, 1, n - 1, Math.max(1, s.getLastColumn())), v = rg.getValues(), d = rg.getDisplayValues();
  return v.map((r, i) => tvDocDong_(s, m, r, d[i]));
}
function tvDoc_(s, row) { const m = tvCot_(s), rg = s.getRange(row, 1, 1, Math.max(1, s.getLastColumn())); return tvDocDong_(s, m, rg.getValues()[0], rg.getDisplayValues()[0]); }
function tvGhi_(s, row, ten, val) { const m = tvCot_(s); if (m[ten]) s.getRange(row, m[ten]).setValue(val); }
function tvDongCuoiGmail_(s) {                          // bản 238c: dòng cuối có Gmail (cột "còn lại" có công thức kéo tới dòng 1000 nên getLastRow sai)
  const m = tvCot_(s), c = m.gmail || 1, n = s.getLastRow(); if (n < 2) return 1;
  const v = s.getRange(2, c, n - 1, 1).getDisplayValues(); let k = 1;
  v.forEach((r, i) => { if (String(r[0]).trim()) k = i + 2; });
  return k;
}
function gomThanhVien() {                                  // bản 238c: đưa các dòng thành viên nằm lạc phía dưới (vd dòng 1001) lên ngay sau dòng có Gmail
  const s = sh_("ThanhVien", H_TV2), m = tvCot_(s), c = m.gmail || 1, n = s.getLastRow(), w = Math.max(1, s.getLastColumn()); if (n < 3) return 0;
  const g = s.getRange(2, c, n - 1, 1).getDisplayValues().map(r => String(r[0]).trim());
  let dau = g.findIndex(x => !x); if (dau < 0) return 0;     // ô Gmail trống đầu tiên (chỉ số trong mảng)
  let doi = 0;
  for (let i = dau + 1; i < g.length; i++) {
    if (!g[i]) continue;
    while (dau < i && g[dau]) dau++;
    if (dau >= i) break;
    const nguon = s.getRange(i + 2, 1, 1, w), dich = s.getRange(dau + 2, 1, 1, w);
    const v = nguon.getValues()[0], f = nguon.getFormulas()[0], fd = dich.getFormulas()[0];
    v.forEach((x, k) => { if (!f[k] && !fd[k]) { s.getRange(dau + 2, k + 1).setValue(x); s.getRange(i + 2, k + 1).clearContent(); } });
    g[dau] = g[i]; g[i] = ""; doi++;
  }
  if (doi) { CacheService.getScriptCache().remove("tv_ds"); Logger.log("Đã gom " + doi + " dòng thành viên lên đúng chỗ."); }
  return doi;
}
function tvThem_(s, o) {                                 // thêm dòng mới (không đè cột công thức "còn lại")
  const m = tvCot_(s), row = tvDongCuoiGmail_(s) + 1; Object.keys(o).forEach(k => { if (m[k] && o[k] !== "" && o[k] != null) s.getRange(row, m[k]).setValue(o[k]); }); return row;
}
/* danh sách máy trong ô cac_may: mỗi máy 1 dòng "MXXXXXXX · thiết bị · ngày" (bản cũ: mã cách nhau dấu phẩy) */
const tvMay_ = v => String(v || "").split(/[\n,]+/).map(x => (x.match(/M[A-Z0-9]{6,10}/) || [""])[0]).filter(Boolean);
function caiDat175() {                                   // CHẠY 1 LẦN sau khi dán bản 175: chuyển mật khẩu về cột B, ghi rõ tối đa 3 máy
  const s = hdr_(sh_("ThanhVien", H_TV2), H_TV2); tvChuan_(s);
  const m = tvCot_(s), n = s.getLastRow();
  if (n > 1) {                                           // đổi ô cac_may cũ (mã cách dấu phẩy) sang mỗi máy 1 dòng, dễ nhìn
    const v = s.getRange(2, m.cac_may, n - 1, 1).getDisplayValues();
    v.forEach((r, i) => { const ds = tvMay_(r[0]); if (ds.length && !/\n|·/.test(r[0])) s.getRange(i + 2, m.cac_may).setValue(ds.map((x, k) => "Máy " + (k + 1) + ": " + x).join("\n")); });
  }
  CacheService.getScriptCache().remove("tv_ds");
  caiDatMatKhau();
  Logger.log("Xong bản 175: mật khẩu ở cột B, cột cac_may ghi rõ tối đa 3 máy.");
}
const KT_MK = "23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ";
function mkMoi_() { let s = ""; for (let i = 0; i < 8; i++) s += KT_MK[Math.floor(Math.random() * KT_MK.length)]; return s; }
function mkCot_(s) { const m = tvCot_(s); if (!m.mat_khau || !m.da_gui_mk) tvChuan_(s); }
function guiMk_(g, mk, lyDo) {                           // gửi mật khẩu về đúng Gmail thành viên
  MailApp.sendEmail({ to: g, name: "Toán Thầy Phùng", subject: "Mật khẩu thành viên App Giáo viên – Toán Thầy Phùng",
    htmlBody: '<div style="font:15px/1.6 Arial,sans-serif;color:#0E2452"><p>Chào thầy cô,</p><p>' + lyDo + '</p>'
      + '<p style="font-size:17px">Gmail: <b>' + g + '</b><br>Mật khẩu: <b style="font-size:22px;letter-spacing:2px;color:#b8860b;font-family:Consolas,monospace">' + mk + '</b></p>'
      + '<p>Đăng nhập tại <a href="https://toanthayphung.vn/app/">toanthayphung.vn/app</a> (App Giáo viên) hoặc nút ⬇ Word trên web toanthayphung.vn.</p>'
      + '<p>Vì bảo mật, thầy cô <b>không chia sẻ mật khẩu</b>. Quên mật khẩu: bấm "Quên / đổi mật khẩu" ở màn hình đăng nhập, mật khẩu mới sẽ gửi về Gmail này.</p>'
      + '<p>Toán Thầy Phùng – Zalo 0365.201.693</p></div>' });
}
function datMk_(s, row, g, mk, lyDo) {                   // ghi mật khẩu + đăng xuất mọi máy + gửi Gmail
  tvGhi_(s, row, "mat_khau", "'" + mk);
  tvGhi_(s, row, "ma_phien", "");                        // ma_phien trống = mọi máy đang đăng nhập phải nhập lại
  let gui = "";
  try { guiMk_(g, mk, lyDo); gui = "Đã gửi " + Utilities.formatDate(new Date(), TZ, "HH:mm dd/MM/yyyy"); } catch (e) { gui = "Lỗi gửi: " + String(e.message || e).slice(0, 60); }
  tvGhi_(s, row, "da_gui_mk", gui);
  CacheService.getScriptCache().remove("tv_ds");
}
/* chạy 1 lần (và mỗi giờ trong dongBoThanhVien): Gmail chưa có mật khẩu → tạo + gửi */
function caiDatMatKhau() {
  const s = hdr_(sh_("ThanhVien", H_TV2), H_TV2); tvChuan_(s);
  const v = tvRows_(s); let k = 0;
  v.forEach((r, i) => { const g = gmail_(r[0]); if (!laEmail_(g) || r.mk) return;
    if (MailApp.getRemainingDailyQuota() < 5) return;
    datMk_(s, i + 2, g, mkMoi_(), "Thầy Phùng đã cấp tài khoản thành viên App Giáo viên cho thầy cô. Từ nay đăng nhập bằng Gmail + mật khẩu dưới đây."); k++; });
  Logger.log("Đã tạo + gửi mật khẩu cho " + k + " thành viên.");
}
function tvQuenMk_(d) {                                  // bản 174: quên / đổi mật khẩu → mật khẩu ngẫu nhiên mới gửi về Gmail thành viên
  const g = gmail_(d.email);
  if (!laEmail_(g)) return { ok: false, loi: "Gmail chưa đúng (vd tencogiao@gmail.com)." };
  const c = CacheService.getScriptCache(), k = "qmk_" + g, n = Number(c.get(k) || 0);
  if (n >= 3) return { ok: false, loi: "Gmail này đã đổi mật khẩu 3 lần trong 1 giờ – thầy cô đợi một lúc rồi thử lại." };
  if (!laThanhVien_(g, true)) return { ok: false, loi: "Gmail này không có trong danh sách thành viên VIP nên không đổi được mật khẩu. Nhắn Zalo 0365.201.693 để đăng ký gói thành viên." };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const s = hdr_(sh_("ThanhVien", H_TV2), H_TV2); mkCot_(s);
    const t = tvDong_(g); if (!t) return { ok: false, loi: "Gmail này chưa có trong danh sách thành viên." };
    datMk_(t.s, t.row, g, mkMoi_(), "Thầy cô vừa yêu cầu đổi mật khẩu App Giáo viên. Mật khẩu MỚI (mật khẩu cũ không dùng được nữa):");
    c.put(k, String(n + 1), 3600);
    return { ok: true, gm: g.replace(/^(.{2})[^@]*/, "$1***"), loi: "" };
  } finally { lock.releaseLock(); }
}
function tvBiMat_() {
  const P = PropertiesService.getScriptProperties(); let k = P.getProperty("TV_BI_MAT");
  if (!k) { k = Utilities.getUuid() + Utilities.getUuid(); P.setProperty("TV_BI_MAT", k); }
  return k;
}
function tvTk_(g, mk) {
  const b = Utilities.computeHmacSha256Signature(g + "|" + String(mk).trim().toUpperCase(), tvBiMat_());
  return Utilities.base64EncodeWebSafe(b).replace(/=+$/, "").slice(0, 32);
}
function tvDong_(g) {                                    // dòng của Gmail trong tab ThanhVien (admin chưa có thì tự thêm)
  const s = hdr_(sh_("ThanhVien", H_TV2), H_TV2), all = tvRows_(s);
  let i = all.findIndex(r => gmail_(r[0]) === g);
  if (i < 0 && g === ADMIN_GM) { const row = tvThem_(s, { gmail: g, ho_ten: "Thầy Phùng (admin)", ghi_chu: "tự thêm bản 157" }); return { s, row, r: tvDoc_(s, row) }; }
  if (i < 0) { const w = webTV_(true)[g];                 // bản 171: thành viên web chưa có dòng → tự thêm vào ThanhVien
    if (w) { const row = tvThem_(s, { gmail: g, ho_ten: w.ten, ghi_chu: "tự thêm từ tab Thành viên Word (web)", het_han: w.het || "" }); return { s, row, r: tvDoc_(s, row) }; } }
  return i < 0 ? null : { s, row: i + 2, r: all[i] };
}
function tvPhien_(g, tk, may) {                          // phiên đăng nhập còn đúng? (xoá ô ma_phien / hết hạn / bị xoá / máy bị xoá khỏi cac_may → tự thoát)
  if (!g || !tk || !laThanhVien_(g)) return false;
  const d = tvDong_(g); if (!d || !String(d.r[4] || "").trim()) return false;
  if (!d.r.mk) return false;                              // bản 174: chưa có mật khẩu → phải đăng nhập lại
  if (may && g !== ADMIN_GM && tvMay_(d.r[6]).indexOf(String(may)) < 0) return false;   // bản 175: máy không còn trong 3 máy được phép
  return tvTk_(g, d.r[4]) === String(tk);
}
function tvGuiMk_(d) {                                   // bản 171: không dùng mật khẩu nữa (app cũ còn gọi thì báo)
  return { ok: false, loi: "Từ nay thầy cô chỉ cần nhập Gmail thành viên rồi bấm Đăng nhập – không cần mật khẩu." };
}
/* ---------- BẢN 171: ĐĂNG NHẬP CHỈ BẰNG GMAIL ----------
   Gmail có trong tab ThanhVien (còn hạn) hoặc đã đóng tiền ở tab "Thành viên Word" của web → vào App không giới hạn
   + tải file Word trên web. Mỗi Gmail tối đa MAX_MAY máy (cột cac_may, thầy xoá ô để cho đăng nhập máy mới).
   Cột ma_phien: xoá ô = mọi máy đang đăng nhập Gmail đó tự thoát. */
const MAX_MAY = 3;                                       // mỗi Gmail tối đa 3 máy (máy tính, điện thoại, máy ở trường)
const MAX_WORD_NGAY = 120;                               // mỗi Gmail tải tối đa 120 file Word / ngày (chống tải sạch kho)
const KHO_WORD_ID = "1E3FRZsafEWpZwH6dELT3VE1_dRIHR74f";            // thư mục "KHO WORD THÀNH VIÊN – toanthayphung.vn"
const WEB_SHEET_ID = "1Q7EPeuyqbw7GeZ9M8q88-B_2MVRcw4pwR3m-_bnSGWI"; // Sheet "Danh sách tài liệu web" (tab Thành viên Word)
function ngayVN_(h) {                                    // ô ngày: Date hoặc chữ "01/12/2027" → Date (null nếu trống / sai)
  if (!h) return null;
  if (h instanceof Date) return isNaN(h) ? null : new Date(h);
  const m = String(h).match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/);       // "01/12/2027" hoặc "1 năm → 01/12/2027"
  if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
  const d = new Date(h); return isNaN(d) ? null : d;
}
function webTV_(moi) {                                   // {gmail: {ten, het}} – thành viên Word web đã nhận tiền, còn hạn (nhớ 10 phút)
  const c = CacheService.getScriptCache(), k = "web_tv";
  if (!moi) { const v = c.get(k); if (v) try { return JSON.parse(v); } catch (e) {} }
  const o = {};
  try {
    const s = SpreadsheetApp.openById(WEB_SHEET_ID).getSheetByName("Thành viên Word");
    if (s && s.getLastRow() > 1) {
      const now = new Date();
      s.getRange(2, 1, s.getLastRow() - 1, 11).getValues().forEach(r => {
        const g = gmail_(r[3]); if (!laEmail_(g) || r[7] !== true) return;
        if (/huỷ|hủy|hết hạn/i.test(String(r[10] || ""))) return;
        const het = ngayVN_(r[9]); if (het) { het.setHours(23, 59, 59); if (het < now) return; }
        o[g] = { ten: String(r[1] || "").slice(0, 80), het: het ? Utilities.formatDate(het, TZ, "dd/MM/yyyy") : "" };
      });
    }
  } catch (e) { }
  c.put(k, JSON.stringify(o), 600); return o;
}
function goChiaSeKho_() {                                // KHÔNG ai được vào cả kho Word (chỉ chủ kho) – gỡ mọi quyền đã chia sẻ
  const kho = DriveApp.getFolderById(KHO_WORD_ID), chu = String(kho.getOwner() && kho.getOwner().getEmail() || "").toLowerCase(); let n = 0;
  kho.getViewers().concat(kho.getEditors()).forEach(u => { const g = String(u.getEmail() || "").toLowerCase(); if (!g || g === chu || g === ADMIN_GM) return;
    try { kho.removeViewer(g); } catch (e) { } try { kho.removeEditor(g); } catch (e) { } n++; });
  try { if (kho.getSharingAccess() !== DriveApp.Access.PRIVATE) kho.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE); } catch (e) { }
  return n;
}
function hanTV_(g) {                                     // bản 173: hạn dùng của thành viên → {het:"dd/MM/yyyy"|"", con:số ngày|null}
  if (g === ADMIN_GM) return { het: "", con: null };
  let d = null;
  tvRows_(sh_("ThanhVien", H_TV2)).forEach(r => { if (gmail_(r[0]) === g) { const x = ngayVN_(r[3]); if (x && (!d || x > d)) d = x; else if (!x && !String(r[3] || "").trim()) d = d || "vo_han"; } });
  if (d === "vo_han" || (!d && !webTV_()[g])) return { het: "", con: null };
  if (!d) d = ngayVN_(webTV_()[g].het);
  if (!d) return { het: "", con: null };
  const h = new Date(); h.setHours(0, 0, 0, 0); const x = new Date(d); x.setHours(0, 0, 0, 0);
  return { het: Utilities.formatDate(x, TZ, "dd/MM/yyyy"), con: Math.round((x - h) / 864e5) };
}
/* ---------- BẢN 226: MỖI TÀI KHOẢN 3 MÁY THEO LOẠI – 1 điện thoại + 1 máy tính bảng + 1 máy tính ----------
   Cột cac_may ghi 3 dòng "Điện thoại: M… · mô tả · ngày", "Máy tính bảng: …", "Máy tính: …".
   Đăng nhập máy mới cùng loại → THAY máy cũ (máy cũ tự thoát ở lần kiểm phiên tiếp theo, ~1,5 phút) và gửi thư báo chủ Gmail.
   Dùng chung cho App Giáo viên + App Công cụ + tải Word trên web (cùng mã máy trên cùng trình duyệt). */
const LOAI_MAY = { dt: "Điện thoại", mtb: "Máy tính bảng", mt: "Máy tính" };
function loaiMay_(l, tb) {
  l = String(l || "").toLowerCase(); if (LOAI_MAY[l]) return l;
  const s = String(tb || "");
  if (/iPad|tính bảng|Tablet|Kindle/i.test(s)) return "mtb";
  if (/iPhone|Điện thoại|Mobile|Phone/i.test(s)) return "dt";
  if (/Android/i.test(s)) return "mtb";
  return "mt";
}
function tvKhe_(v) {                                     // cac_may → {dt:{id,dong}, mtb:…, mt:…} (dòng kiểu cũ "Máy n:" bị bỏ khi đăng nhập theo luật mới)
  const o = {};
  String(v || "").split(/\n+/).map(x => x.trim()).filter(Boolean).forEach(x => {
    const id = (x.match(/M[A-Z0-9]{6,10}/) || [""])[0]; if (!id) return;
    const k = Object.keys(LOAI_MAY).find(l => x.indexOf(LOAI_MAY[l] + ":") === 0); if (k) o[k] = { id: id, dong: x };
  });
  return o;
}
function tvKiemTra_(d) {
  const g = gmail_(d.email), ok = tvPhien_(g, d.tk, d.may);
  if (ok) return Object.assign({ ok: true, tv: true }, hanTV_(g));
  let bi = "";
  try {
    if (d.may && laThanhVien_(g)) { const t = tvDong_(g);
      if (t && t.r.mk && String(t.r[4] || "").trim() && tvTk_(g, t.r[4]) === String(d.tk)) {
        const l = loaiMay_(d.loai, d.tb), k = tvKhe_(t.r[6]);
        bi = "Tài khoản " + g + " vừa đăng nhập trên " + (k[l] && k[l].id !== d.may ? "một " + LOAI_MAY[l].toLowerCase() + " khác" : "máy khác")
          + " nên máy này đã tự thoát. Mỗi tài khoản chỉ dùng 1 điện thoại, 1 máy tính bảng và 1 máy tính cùng lúc.";
      } }
  } catch (e) { }
  return { ok: true, tv: false, bi: bi };
}
function tvDangNhap_(d) {
  const g = gmail_(d.email), may = /^M[A-Z0-9]{6,10}$/.test(String(d.may || "")) ? String(d.may) : "";
  if (!laEmail_(g)) return { ok: false, loi: "Gmail chưa đúng (vd tencogiao@gmail.com)." };
  const c = CacheService.getScriptCache(), ck = "dn_" + (may || g), n = Number(c.get(ck) || 0);
  if (n >= 10) return { ok: false, loi: "Thử quá nhiều Gmail – thầy cô thử lại sau 15 phút." };
  const ckm = "mksai_" + g, sai = Number(c.get(ckm) || 0), mk = String(d.mk || "").trim();
  if (sai >= 5) return { ok: false, loi: "Nhập sai mật khẩu 5 lần – Gmail này tạm khoá 15 phút. Quên mật khẩu thì bấm “Quên / đổi mật khẩu”." };
  if (!mk) return { ok: false, canMk: true, loi: "Thầy cô nhập mật khẩu (đã gửi về Gmail thành viên). Chưa nhận được thì bấm “Quên / đổi mật khẩu”." };
  if (!laThanhVien_(g, true)) { c.put(ck, String(n + 1), 900);
    return { ok: false, loi: "Gmail này chưa là thành viên VIP (hoặc đã hết hạn). Thầy cô bấm Đăng ký để được tải thêm 10 lần, hoặc nhắn Zalo 0365.201.693 để đăng ký gói 500k/năm." }; }
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    hdr_(sh_("ThanhVien", H_TV2), H_TV2);
    const t = tvDong_(g); if (!t) return { ok: false, loi: "Gmail này chưa có trong danh sách thành viên." };
    mkCot_(t.s);
    const mkDung = t.r.mk;
    if (!mkDung) { datMk_(t.s, t.row, g, mkMoi_(), "Tài khoản thành viên App Giáo viên của thầy cô đã được bật mật khẩu."); return { ok: false, canMk: true, loi: "Mật khẩu vừa được gửi về Gmail " + g + ". Thầy cô mở Gmail lấy mật khẩu rồi đăng nhập lại nhé." }; }
    if (mk !== mkDung) { c.put(ckm, String(sai + 1), 900); return { ok: false, loi: "Mật khẩu chưa đúng (còn " + (4 - sai) + " lần thử). Quên mật khẩu thì bấm “Quên / đổi mật khẩu”." }; }
    c.remove(ckm);
    t.r = tvDoc_(t.s, t.row);
    if (!may && g !== ADMIN_GM) return { ok: false, loi: "Trình duyệt chưa có mã máy – thầy cô tải lại trang (Ctrl + F5) rồi đăng nhập lại nhé." };
    // bản 226: mỗi loại máy 1 chỗ – máy mới cùng loại thay máy cũ (không còn chặn "đủ 3 máy")
    const loai = loaiMay_(d.loai, d.tb), khe = tvKhe_(t.r[6]), cu = khe[loai];
    if (may && (!cu || cu.id !== may)) {
      Object.keys(khe).forEach(l => { if (l !== loai && khe[l].id === may) delete khe[l]; });   // 1 máy chỉ giữ 1 chỗ
      const moTa = (chu_(d.tb, 40) || "thiết bị").replace(/[\n,]/g, " ");
      khe[loai] = { id: may, dong: LOAI_MAY[loai] + ": " + may + " · " + moTa + " · " + Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy HH:mm") };
      tvGhi_(t.s, t.row, "cac_may", ["dt", "mtb", "mt"].filter(l => khe[l]).map(l => khe[l].dong).join("\n"));
      if (g !== ADMIN_GM && (cu || Object.keys(khe).length > 1)) baoMayMoi_(g, LOAI_MAY[loai].toLowerCase() + (cu ? " (thay " + LOAI_MAY[loai].toLowerCase() + " cũ – máy cũ đã tự thoát)" : ""), chu_(d.tb, 60));
    }
    let ph = String(t.r[4] || "").trim();
    if (!ph) { ph = maNgauNhien_(8); tvGhi_(t.s, t.row, "ma_phien", ph); }
    tvGhi_(t.s, t.row, "ngay_vao_cuoi", new Date());
    c.remove(ck);
    return Object.assign({ ok: true, tv: true, email: g, tk: tvTk_(g, ph), ten: String(t.r[1] || "") }, hanTV_(g));
  } finally { lock.releaseLock(); }
}
function baoMayMoi_(g, n, tb) {                          // thư ngắn báo chủ Gmail: có máy mới đăng nhập (chống cho mượn Gmail)
  try {
    MailApp.sendEmail({ to: g, subject: "Gmail thành viên vừa đăng nhập trên máy mới – Toán Thầy Phùng", name: "Toán Thầy Phùng",
      htmlBody: '<div style="font:15px/1.6 Arial,sans-serif;color:#0E2452"><p>Chào thầy cô,</p><p>Gmail <b>' + g + '</b> vừa đăng nhập App Giáo viên / App Công cụ / tải Word trên <b>' + (typeof n === "number" ? "máy thứ " + n : n) + '</b>'
        + (tb ? ' (' + tb + ')' : '') + ' lúc ' + Utilities.formatDate(new Date(), TZ, "HH:mm dd/MM/yyyy") + '.</p>'
        + '<p>Mỗi Gmail thành viên dùng được <b>1 điện thoại + 1 máy tính bảng + 1 máy tính</b>; đăng nhập máy mới cùng loại thì máy cũ tự thoát. Nếu không phải thầy cô đăng nhập, thầy cô nhắn ngay Zalo <b>0365.201.693</b> để thầy khoá máy lạ.</p><p>Toán Thầy Phùng</p></div>' });
  } catch (e) { }
}
function tvTaiWord_(d) {                                 // tải 1 file Word của web cho thành viên đã đăng nhập (không cần quyền Drive)
  const g = gmail_(d.email), id = String(d.id || "").replace(/[^\w-]/g, "").slice(0, 80);
  if (!tvPhien_(g, d.tk, d.may)) return { ok: false, het: true, loi: "Phiên đăng nhập đã hết – thầy cô nhập lại Gmail thành viên nhé." };
  if (id.length < 20) return { ok: false, loi: "File không hợp lệ." };
  const c = CacheService.getScriptCache(), kn = "wd_" + Utilities.formatDate(new Date(), TZ, "yyyyMMdd") + "_" + g, dem = Number(c.get(kn) || 0);
  if (g !== ADMIN_GM && dem >= MAX_WORD_NGAY) return { ok: false, loi: "Hôm nay Gmail này đã tải " + MAX_WORD_NGAY + " file Word (giới hạn mỗi ngày) – mai thầy cô tải tiếp nhé." };
  let f; try { f = DriveApp.getFileById(id); } catch (e) { return { ok: false, loi: "Không tìm thấy file (có thể file đã được thay mới)." }; }
  if (!trongKho_(f)) return { ok: false, loi: "File này không thuộc kho Word thành viên." };
  if (f.getSize() > 30 * 1024 * 1024) return { ok: false, link: "https://drive.google.com/uc?export=download&id=" + id, loi: "File lớn – mở bằng Drive." };
  const ten = f.getName();
  c.put(kn, String(dem + 1), 86400);
  try { sh_("NhatKyApp", H_LOG).appendRow([new Date(), /^M[A-Z0-9]{6,10}$/.test(String(d.may || "")) ? String(d.may) : "?", g, "", "", "", "Tải", "Word trên web: " + chu_(ten, 150), "Web", "web"]); } catch (e) { }
  return { ok: true, ten, mime: f.getMimeType(), b64: Utilities.base64Encode(f.getBlob().getBytes()) };
}
function tvTaiBo_(d) {                                   // "Tải cả bộ Word của bài này" → 1 file .zip (chỉ các file của đúng bài đó)
  const g = gmail_(d.email);
  if (!tvPhien_(g, d.tk, d.may)) return { ok: false, het: true, loi: "Phiên đăng nhập đã hết – thầy cô nhập lại Gmail thành viên nhé." };
  const ids = (Array.isArray(d.ids) ? d.ids : []).map(x => String(x || "").replace(/[^\w-]/g, "").slice(0, 80)).filter(x => x.length >= 20);
  const ds = ids.filter((x, i) => ids.indexOf(x) === i).slice(0, 30);
  if (!ds.length) return { ok: false, loi: "Bài này chưa có file Word." };
  const c = CacheService.getScriptCache(), kn = "wd_" + Utilities.formatDate(new Date(), TZ, "yyyyMMdd") + "_" + g, dem = Number(c.get(kn) || 0);
  if (g !== ADMIN_GM && dem + ds.length > MAX_WORD_NGAY) return { ok: false, loi: "Hôm nay Gmail này đã tải gần " + MAX_WORD_NGAY + " file Word (giới hạn mỗi ngày) – mai thầy cô tải tiếp nhé." };
  const blobs = [], ten = {}; let tong = 0;
  for (const id of ds) {
    let f; try { f = DriveApp.getFileById(id); } catch (e) { continue; }
    if (!trongKho_(f)) return { ok: false, loi: "Có file không thuộc kho Word thành viên." };
    tong += f.getSize(); if (tong > 35 * 1024 * 1024) return { ok: false, loi: "Bộ file quá lớn – thầy cô tải từng file giúp em nhé." };
    let n = f.getName(); if (ten[n]) n = n.replace(/(\.\w+)$/, "_" + (++ten[n]) + "$1"); else ten[n] = 1;
    blobs.push(f.getBlob().setName(n));
  }
  if (!blobs.length) return { ok: false, loi: "Không tìm thấy file (có thể file đã được thay mới)." };
  const tenZip = (String(d.ten || "Bo_Word").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^\w]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 80) || "Bo_Word") + "_WORD.zip";
  const zip = Utilities.zip(blobs, tenZip);
  c.put(kn, String(dem + blobs.length), 86400);
  try { sh_("NhatKyApp", H_LOG).appendRow([new Date(), /^M[A-Z0-9]{6,10}$/.test(String(d.may || "")) ? String(d.may) : "?", g, "", "", "", "Tải", "Bộ Word trên web: " + chu_(tenZip, 150) + " (" + blobs.length + " file)", "Web", "web"]); } catch (e) { }
  return { ok: true, ten: tenZip, mime: "application/zip", b64: Utilities.base64Encode(zip.getBytes()) };
}
function trongKho_(f) {                                  // file nằm trong kho Word (tìm ngược tối đa 4 tầng thư mục)
  let tang = [f.getParents()];
  for (let k = 0; k < 4 && tang.length; k++) {
    const sau = [];
    for (const it of tang) while (it.hasNext()) { const p = it.next(); if (p.getId() === KHO_WORD_ID) return true; sau.push(p.getParents()); }
    tang = sau;
  }
  return false;
}
/* Đồng bộ mỗi giờ + mỗi khi thầy sửa tab ThanhVien: thêm thành viên đã đóng tiền trên web vào ThanhVien,
   gỡ mọi quyền vào CẢ KHO Word (thành viên chỉ tải Word theo từng bài trên web). Cài 1 lần: chạy hàm caiDatDangNhapGmail. */
function caiDatDangNhapGmail() {
  ScriptApp.getProjectTriggers().forEach(t => { if (/^(dongBoThanhVien|tvKhiSua|capNhatChonHan)$/.test(t.getHandlerFunction())) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("dongBoThanhVien").timeBased().everyHours(1).create();
  ScriptApp.newTrigger("capNhatChonHan").timeBased().everyDays(1).atHour(0).nearMinute(5).inTimezone(TZ).create();
  capNhatChonHan();
  ScriptApp.newTrigger("tvKhiSua").forSpreadsheet(SHEET_ID).onEdit().create();
  dongBoThanhVien();
  Logger.log("Xong: đăng nhập bằng Gmail + tự mở kho Word đã bật.");
}
function capNhatChonHan() {                              // ô ▼ cột het_han: "1 năm → dd/mm/yyyy" … tính từ HÔM NAY (làm mới 0h05 mỗi ngày)
  const s = sh_("ThanhVien", H_TV2), now = new Date(), ds = [1, 2, 3].map(n => {
    const d = new Date(now.getFullYear() + n, now.getMonth(), now.getDate()); return n + " năm → " + Utilities.formatDate(d, TZ, "dd/MM/yyyy"); });
  s.getRange(2, tvCot_(s).het_han || 4, Math.max(s.getMaxRows() - 1, 1), 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(ds, true).setAllowInvalid(true).build());
}
function tvKhiSua(e) {
  try {
    if (!e || !e.range || e.range.getSheet().getName() !== "ThanhVien") return;
    const s = e.range.getSheet(), c0 = e.range.getColumn(), c1 = c0 + e.range.getNumColumns() - 1, m = tvCot_(s);
    if (e.range.getRow() < 2) return;
    if (c0 <= m.mat_khau && c1 >= m.mat_khau) {                       // bản 174: thầy tự sửa / xoá ô mật khẩu → gửi mật khẩu mới về Gmail đó
      mkCot_(s);
      for (let r = e.range.getRow(); r < e.range.getRow() + e.range.getNumRows(); r++) {
        if (r < 2) continue; const g = gmail_(s.getRange(r, m.gmail).getDisplayValue()); if (!laEmail_(g)) continue;
        const mk = String(s.getRange(r, m.mat_khau).getDisplayValue() || "").trim();
        datMk_(s, r, g, mk || mkMoi_(), mk ? "Thầy Phùng vừa đổi mật khẩu App Giáo viên cho thầy cô. Mật khẩu MỚI:" : "Mật khẩu App Giáo viên của thầy cô vừa được cấp lại. Mật khẩu MỚI:");
      }
    }
    if ([m.gmail, m.ho_ten, m.ghi_chu, m.het_han].some(c => c >= c0 && c <= c1)) { CacheService.getScriptCache().remove("tv_ds"); dongBoThanhVien(); caiDatMatKhau(); }
  } catch (er) { }
}
function dongBoThanhVien() {
  const lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return;
  try {
    try { gomThanhVien(); } catch (e) { }               // bản 238c: dòng thành viên lạc xuống dưới → gom lên
    const s = hdr_(sh_("ThanhVien", H_TV2), H_TV2), web = webTV_(true), now = new Date();
    let all = tvRows_(s);
    const co = {}; all.forEach(r => co[gmail_(r[0])] = 1);
    Object.keys(web).forEach(g => { if (!co[g]) { tvThem_(s, { gmail: g, ho_ten: web[g].ten, ghi_chu: "tự thêm từ tab Thành viên Word (web)", het_han: web[g].het }); co[g] = 1; } });
    all = tvRows_(s);
    const go = goChiaSeKho_();                             // ai còn quyền vào cả kho (chia sẻ cũ) → gỡ
    all.forEach((r, i) => {                                 // cột H: ghi cách tải để thầy nhìn
      const g = gmail_(r[0]); if (!laEmail_(g)) return;
      if (String(r[7] || "") !== "tải từng bài trên web") tvGhi_(s, i + 2, "kho_word", "tải từng bài trên web");
    });
    if (go) Logger.log("Đã gỡ quyền vào cả kho Word của " + go + " Gmail.");
    CacheService.getScriptCache().remove("tv_ds");
  } finally { lock.releaseLock(); }
  try { caiDatMatKhau(); } catch (e) { }                 // bản 174: thành viên mới (kể cả tự thêm từ web) → tạo + gửi mật khẩu
  try { hetHanDungThu(); } catch (e) { }                 // bản 238: báo Gmail khi hết 1 tuần dùng thử
}
// Giáo viên đăng ký (Gmail + SĐT): +10 lượt tải tính theo tài khoản; mỗi SĐT đi cùng đúng 1 Gmail
const an4_ = s => s.length > 4 ? s.slice(0, 2) + "***" + s.slice(-3) : s;
function gvDangKy_(d) {
  const g = gmail_(d.email), sdt = sdt_(d.sdt);
  if (!laEmail_(g)) return { ok: false, loi: "Gmail chưa đúng (vd tencogiao@gmail.com)." };
  if (!/^0\d{9}$/.test(sdt)) return { ok: false, loi: "Số điện thoại cần đủ 10 chữ số (vd 0912345678)." };
  if (laThanhVien_(g)) return { ok: true, vip: true };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    let t = tinh_(g);
    const khac = t.all.find(r => sdt_(r[1]) === sdt && gmail_(r[0]) !== g);
    if (khac) return { ok: false, loi: "Số điện thoại này đã đăng ký với Gmail khác (" + an4_(gmail_(khac[0]).split("@")[0]) + "@" + gmail_(khac[0]).split("@")[1] + "). Mỗi số điện thoại chỉ đi cùng 1 Gmail." };
    if (t.i >= 0 && t.sdt && t.sdt !== sdt) return { ok: false, loi: "Gmail này đã đăng ký với số điện thoại khác (" + an4_(t.sdt) + "). Thầy cô nhập đúng số đã đăng ký." };
    if (t.i < 0) {
      t.s.appendRow([g, "'" + sdt, "", "", 0, "", "", new Date(), "", "đăng ký trong app (" + chu_(d.may, 12) + ")"]);
      sh_("NhatKy", H_NK).appendRow([new Date(), g, "'" + sdt, "Đăng ký giáo viên trong App", ""]);
      t = tinh_(g);
    } else if (!t.sdt) { t.s.getRange(t.i + 2, 2).setValue("'" + sdt); t = tinh_(g); }
    const out = { ok: true, dk: true, email: g, sdt, con: t.con, tran: t.tran };
    try { Object.assign(out, thuTuan_(g, sdt)); } catch (e) { out.thuLoi = String(e && e.message || e).slice(0, 120); }
    return out;
  } finally { lock.releaseLock(); }
}
/* ---------- BẢN 238: DÙNG THỬ VIP 1 TUẦN ---------- */
const THU_NGAY = 7, THU_NHAN = "DÙNG THỬ 1 TUẦN";
function thuTuan_(g, sdt) {                               // → {thu:true, het} (mới cấp) | {thuCu:true, het} (đã dùng thử trước đây)
  const s = hdr_(sh_("ThanhVien", H_TV2), H_TV2); mkCot_(s);
  const cu = tvRows_(s).find(r => gmail_(r[0]) === g);
  if (cu) { const d = ngayVN_(cu[3]); return { thuCu: true, het: d ? Utilities.formatDate(d, TZ, "dd/MM/yyyy") : "" }; }
  const het = new Date(); het.setHours(0, 0, 0, 0); het.setDate(het.getDate() + THU_NGAY);
  const hetChu = Utilities.formatDate(het, TZ, "dd/MM/yyyy");
  const row = tvThem_(s, { gmail: g, ghi_chu: THU_NHAN + " – tự đăng ký " + Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy HH:mm") + " · SĐT " + sdt, het_han: het });
  CacheService.getScriptCache().remove("tv_ds");
  datMk_(s, row, g, mkMoi_(), "Cảm ơn thầy cô đã đăng ký <b>DÙNG THỬ VIP 1 TUẦN</b> App Giáo viên – Toán Thầy Phùng (đến hết ngày <b>" + hetChu
    + "</b>): tạo đề theo ma trận, phiếu lý thuyết + BTVN, chuyên đề, giáo án và tải file Word/PDF <b>không giới hạn</b>. Mật khẩu đăng nhập:");
  sh_("NhatKy", H_NK).appendRow([new Date(), g, "'" + sdt, "Đăng ký dùng thử VIP 1 tuần (đến " + hetChu + ")", ""]);
  try { capNhatNgayKhoa(); } catch (e) { }
  return { thu: true, het: hetChu };
}
/* ---------- BẢN 238b: tab DungThu hiện NGÀY KHOÁ APP + trạng thái dùng thử ---------- */
const DT_KHOA = 11, DT_TT = 12;                            // cột K, L của tab DungThu
function capNhatNgayKhoa() {
  const s = sh_("DungThu", H_DT);
  if (String(s.getRange(1, DT_KHOA).getValue()) !== "ngay_khoa_app" || String(s.getRange(1, DT_TT).getValue()) !== "trang_thai_dung_thu")
    s.getRange(1, DT_KHOA, 1, 2).setValues([["ngay_khoa_app", "trang_thai_dung_thu"]]).setFontWeight("bold");
  const n = s.getLastRow(); if (n < 2) return 0;
  const tv = {}; tvRows_(sh_("ThanhVien", H_TV2)).forEach(r => { const g = gmail_(r[0]); if (laEmail_(g)) tv[g] = { het: ngayVN_(r[3]), gc: String(r[2] || ""), trong: !String(r[3] || "").trim() }; });
  const hom = new Date(); hom.setHours(0, 0, 0, 0);
  const ra = s.getRange(2, 1, n - 1, 1).getValues().map(r => {
    const g = gmail_(r[0]), t = tv[g];
    if (!laEmail_(g)) return ["", ""];
    if (g === ADMIN_GM) return ["", "Admin (không khoá)"];
    if (!t) return ["", "Chưa dùng thử 1 tuần (đăng ký trước bản 238 – chỉ được +10 lượt)"];
    if (!t.het) return ["", t.trong ? "Thành viên VIP – không thời hạn" : "Thành viên VIP"];
    const h = new Date(t.het); h.setHours(0, 0, 0, 0); const con = Math.round((h - hom) / 864e5);
    const thu = t.gc.indexOf(THU_NHAN) >= 0;
    if (con < 0) return [t.het, (thu ? "Đã khoá – hết 1 tuần dùng thử" : "Đã khoá – hết hạn thành viên") + (t.gc.indexOf("đã báo hết hạn") >= 0 ? " · đã gửi Gmail báo" : "")];
    return [t.het, (thu ? "Đang dùng thử VIP" : "Thành viên VIP") + " – còn " + con + " ngày" + (con === 0 ? " (khoá cuối hôm nay)" : "")];
  });
  s.getRange(2, DT_KHOA, ra.length, 2).setValues(ra);
  s.getRange(2, DT_KHOA, ra.length, 1).setNumberFormat("dd/MM/yyyy");
  return ra.length;
}
function capDungThuNguoiCu() {                            // tặng 1 tuần cho người đăng ký trước bản 238 (hỏi lại trước khi gửi Gmail)
  const s = sh_("DungThu", H_DT), all = rows_(s, H_DT.length), tv = {};
  tvRows_(sh_("ThanhVien", H_TV2)).forEach(r => tv[gmail_(r[0])] = 1);
  const ds = all.filter(r => laEmail_(gmail_(r[0])) && !tv[gmail_(r[0])] && /^0\d{9}$/.test(sdt_(r[1])));
  if (!ds.length) { try { SpreadsheetApp.getUi().alert("Không còn ai cần cấp: mọi người đăng ký đã có ngày khoá."); } catch (e) { } return 0; }
  try {
    const ui = SpreadsheetApp.getUi();
    const ok = ui.alert("Cấp dùng thử VIP 1 tuần", "Sẽ cấp 1 tuần (khoá sau 7 ngày) và gửi Gmail mật khẩu cho " + ds.length + " giáo viên:\n" + ds.map(r => gmail_(r[0])).join("\n") + "\n\nĐồng ý?", ui.ButtonSet.YES_NO);
    if (ok !== ui.Button.YES) return 0;
  } catch (e) { }
  let n = 0; const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { ds.forEach(r => { try { if (thuTuan_(gmail_(r[0]), sdt_(r[1])).thu) n++; } catch (e) { Logger.log(e); } }); } finally { lock.releaseLock(); }
  capNhatNgayKhoa(); Logger.log("Đã cấp dùng thử 1 tuần cho " + n + " giáo viên."); return n;
}
function hetHanDungThu() {                                 // chạy mỗi giờ (kèm dongBoThanhVien): báo Gmail cho người hết hạn dùng thử
  const s = hdr_(sh_("ThanhVien", H_TV2), H_TV2), m = tvCot_(s), now = new Date(); let n = 0;
  tvRows_(s).forEach((r, i) => {
    const g = gmail_(r[0]), gc = String(r[2] || ""); if (!laEmail_(g) || gc.indexOf(THU_NHAN) < 0 || gc.indexOf("đã báo hết hạn") >= 0) return;
    const d = ngayVN_(r[3]); if (!d) return; d.setHours(23, 59, 59); if (d >= now) return;
    if (n >= 40) return;                                   // mỗi lượt tối đa 40 thư (giữ hạn mức Gmail)
    try {
      MailApp.sendEmail({ to: g, name: "Toán Thầy Phùng", subject: "Hết thời gian dùng thử App Giáo viên – Toán Thầy Phùng",
        htmlBody: '<div style="font:15px/1.6 Arial,sans-serif;color:#0E2452"><p>Chào thầy cô,</p>'
          + '<p>Thời gian <b>dùng thử VIP 1 tuần</b> App Giáo viên của tài khoản <b>' + g + '</b> đã kết thúc (hết ngày ' + Utilities.formatDate(d, TZ, "dd/MM/yyyy") + ').</p>'
          + '<p>Thầy cô hãy <b>đăng ký gói “Sở hữu App Giáo viên + File Word” (500k/năm)</b> để tiếp tục <b>tải, tạo file bài giảng không giới hạn</b>: đề theo ma trận, phiếu lý thuyết + BTVN, chuyên đề, giáo án (Word + PDF) và tải file Word trên web toanthayphung.vn.</p>'
          + '<p style="margin:18px 0"><a href="https://toanthayphung.vn/#goi-word" style="background:#C9A227;color:#0E2452;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:bold">Đăng ký gói thành viên</a></p>'
          + '<p>Hoặc nhắn Zalo <b>0365.201.693</b> (Th.S Nguyễn Văn Phùng) – kích hoạt ngay trong ngày, tài khoản và tài liệu đã tạo của thầy cô vẫn giữ nguyên.</p>'
          + '<p>Toán Thầy Phùng</p></div>' });
      tvGhi_(s, i + 2, "ghi_chu", gc + " · đã báo hết hạn " + Utilities.formatDate(now, TZ, "dd/MM/yyyy")); n++;
    } catch (e) { Logger.log("Lỗi gửi báo hết hạn " + g + ": " + e); }
  });
  if (n) { CacheService.getScriptCache().remove("tv_ds"); Logger.log("Đã báo hết hạn dùng thử cho " + n + " Gmail."); }
  try { capNhatNgayKhoa(); } catch (e) { }                // bản 238b: cột ngày khoá + trạng thái ở tab DungThu
  return n;
}
function gvDung_(d) {                                    // trừ 1 lượt tải của tài khoản đăng ký
  const g = gmail_(d.email), sdt = sdt_(d.sdt);
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const t = tinh_(g);
    if (t.i < 0 || (t.sdt && t.sdt !== sdt)) return { ok: false, dk: false };
    if (t.con <= 0) return { ok: true, dk: true, con: 0, tran: t.tran, het: true };
    const row = t.i + 2;
    t.s.getRange(row, 5).setValue(Number(t.r[4] || 0) + 1);
    t.s.getRange(row, 9, 1, 2).setValues([[new Date(), chu_(d.viec, 120)]]);
    sh_("NhatKy", H_NK).appendRow([new Date(), g, "'" + t.sdt, chu_(d.viec, 120), t.con - 1]);
    return { ok: true, dk: true, con: t.con - 1, tran: t.tran };
  } finally { lock.releaseLock(); }
}
function gvTt_(d) {
  const g = gmail_(d.email), sdt = sdt_(d.sdt), t = tinh_(g);
  if (t.i < 0 || (t.sdt && t.sdt !== sdt)) return { ok: true, dk: false };
  return { ok: true, dk: true, con: t.con, tran: t.tran };
}

/* =====================================================================
   BẢN 176 – 🤖 ĐỌC ĐỀ TỪ ẢNH + GIẢI TỪNG BƯỚC BẰNG GEMINI (chỉ thành viên đã đăng nhập Gmail + mật khẩu)
   • Khoá đặt ở Cài đặt dự án → Thuộc tính tập lệnh → GEMINI_KEY (khoá kiểu mới AQ.… hoặc kiểu cũ AIza… đều được).
   • Máy chủ tự hỏi Google danh sách mẫu Gemini, chọn mẫu "flash" mới nhất (nhớ 6 giờ); mẫu nào lỗi thì thử mẫu kế tiếp.
   • Mỗi Gmail tối đa AI_NGAY lượt / ngày (thầy – admin không giới hạn) để không vượt gói miễn phí.
   ===================================================================== */
const AI_NGAY = 60;
const AI_GOC = "https://generativelanguage.googleapis.com/v1beta/";
function aiKhoa_() { return String(PropertiesService.getScriptProperties().getProperty("GEMINI_KEY") || "").trim(); }
function aiMau_(key, moi) {
  const c = CacheService.getScriptCache(); if (!moi) { const v = c.get("ai_mau"); if (v) return JSON.parse(v); }
  let ds = [];
  try {
    const r = UrlFetchApp.fetch(AI_GOC + "models?pageSize=200", { headers: { "x-goog-api-key": key }, muteHttpExceptions: true });
    if (r.getResponseCode() === 200) {
      const so = n => { const m = /gemini-(\d+(?:\.\d+)?)/.exec(n); return m ? +m[1] : 0; };
      ds = (JSON.parse(r.getContentText()).models || [])
        .filter(m => (m.supportedGenerationMethods || []).indexOf("generateContent") >= 0)
        .map(m => String(m.name || "").replace(/^models\//, ""))
        .filter(n => /^gemini-/.test(n) && /flash/.test(n) && !/image|tts|audio|live|embed|vision-only|exp-\d/.test(n))
        .sort((a, b) => (/preview/.test(a) - /preview/.test(b)) || (/lite/.test(a) - /lite/.test(b)) || (so(b) - so(a)) || a.localeCompare(b));
    }
  } catch (e) { }
  ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash"].forEach(n => { if (ds.indexOf(n) < 0) ds.push(n); });
  ds = ds.slice(0, 6); c.put("ai_mau", JSON.stringify(ds), 21600); return ds;
}
function aiGiai_(d) {
  const g = gmail_(d.email);
  if (!tvPhien_(g, d.tk, d.may)) return { ok: false, het: true, loi: "Đọc đề từ ảnh dành cho thành viên – thầy cô đăng nhập Gmail + mật khẩu thành viên nhé." };
  const key = aiKhoa_(); if (!key) return { ok: false, loi: "Máy chủ chưa gắn khoá Gemini (Thuộc tính tập lệnh GEMINI_KEY)." };
  const anh = String(d.anh || "").replace(/^data:image\/[\w+.-]+;base64,/, ""), de = String(d.de || "").slice(0, 4000).trim(), lop = String(d.lop || "").replace(/\D/g, "").slice(0, 2);
  if (anh.length < 200 && !de) return { ok: false, loi: "Chưa có ảnh đề hay đề gõ." };
  if (anh.length > 7e6) return { ok: false, loi: "Ảnh quá lớn – thầy cô khoanh vùng nhỏ hơn (chỉ phần đề) nhé." };
  const c = CacheService.getScriptCache(), kn = "ai_" + Utilities.formatDate(new Date(), TZ, "yyyyMMdd") + "_" + g, dem = Number(c.get(kn) || 0);
  if (g !== ADMIN_GM && dem >= AI_NGAY) return { ok: false, loi: "Hôm nay Gmail này đã dùng " + AI_NGAY + " lượt đọc đề bằng AI – mai thầy cô dùng tiếp nhé." };
  const nhac = [
    "Bạn là giáo viên Toán Việt Nam giỏi, dạy theo SGK Kết nối tri thức với cuộc sống (2026).",
    anh.length >= 200 ? "Đọc CHÍNH XÁC đề toán trong ảnh (chép lại đủ, đúng số liệu, đúng các phương án nếu là trắc nghiệm)." : "Đề bài do giáo viên gõ ở dưới.",
    de ? "Đề / ghi chú giáo viên gõ thêm: " + de : "",
    lop ? "Học sinh lớp " + lop + "." : "",
    "Giải bằng cách tối ưu, ngắn gọn nhưng RẤT CHI TIẾT để học sinh yếu cũng hiểu, chia thành các bước \"Bước 1: …\", \"Bước 2: …\", cuối cùng là kết luận.",
    "Không dùng ký hiệu ⇔ hay ⇒: mỗi lần biến đổi viết thành một dòng mới.",
    "Viết công thức bằng ký hiệu Unicode thông thường (x², x³, √, π, ≤, ≥, ≠, ∈, ∞, Δ, ·, phân số a/b) – TUYỆT ĐỐI không dùng LaTeX, không dùng Markdown, không dùng dấu $ hay **.",
    "Nếu là câu trắc nghiệm: kết luận nêu kết quả cụ thể (ví dụ \"Chọn x = 2\"), KHÔNG ghi \"Chọn A/B/C/D\" vì thứ tự phương án có thể bị xáo.",
    "Nếu đề có nhiều câu, giải lần lượt từng câu (mỗi câu bắt đầu bằng \"Câu 1.\", \"Câu 2.\" trong mảng buoc).",
    "Chỉ trả về JSON đúng dạng: {\"de\": \"đề bài chép lại\", \"buoc\": [\"Bước 1: …\", \"…\"], \"ket_luan\": \"…\"}. Mỗi phần tử của buoc là một dòng."
  ].filter(Boolean).join("\n");
  const parts = [{ text: nhac }]; if (anh.length >= 200) parts.push({ inline_data: { mime_type: /^iVBOR/.test(anh) ? "image/png" : "image/jpeg", data: anh } });
  const body = JSON.stringify({ contents: [{ role: "user", parts }], generationConfig: { temperature: 0.2, responseMimeType: "application/json" } });
  let loiCuoi = "", ds = aiMau_(key);
  for (let lan = 0; lan < 2; lan++) {
    for (const m of ds) {
      let r; try { r = UrlFetchApp.fetch(AI_GOC + "models/" + m + ":generateContent", { method: "post", contentType: "application/json", headers: { "x-goog-api-key": key }, payload: body, muteHttpExceptions: true }); }
      catch (e) { loiCuoi = String(e.message || e); continue; }
      const code = r.getResponseCode(), txt = r.getContentText();
      if (code === 200) {
        let s = ""; try { const j = JSON.parse(txt); s = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(p => p.text || "").join(""); } catch (e) { }
        s = s.replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
        let o = null; try { o = JSON.parse(s); } catch (e) { const k = s.indexOf("{"), k2 = s.lastIndexOf("}"); if (k >= 0 && k2 > k) try { o = JSON.parse(s.slice(k, k2 + 1)); } catch (er) { } }
        if (!o) { o = { de: "", buoc: s.split(/\n+/).filter(Boolean), ket_luan: "" }; }
        const sach = t => String(t == null ? "" : t).replace(/\$+/g, "").replace(/\*\*/g, "").replace(/\\\(|\\\)|\\\[|\\\]/g, "").trim();
        c.put(kn, String(dem + 1), 86400);
        try { sh_("NhatKyApp", H_LOG).appendRow([new Date(), /^M[A-Z0-9]{6,10}$/.test(String(d.may || "")) ? String(d.may) : "?", g, "", "", "", "AI giải", chu_(sach(o.de), 150), "Công cụ", "web"]); } catch (e) { }
        return { ok: true, mau: m, de: sach(o.de), buoc: (Array.isArray(o.buoc) ? o.buoc : [o.buoc]).map(sach).filter(Boolean).slice(0, 80), ket_luan: sach(o.ket_luan), con: g === ADMIN_GM ? null : AI_NGAY - dem - 1 };
      }
      if (code === 429) return { ok: false, loi: "Gemini đang hết lượt miễn phí trong phút này – thầy cô đợi khoảng 1 phút rồi bấm lại nhé." };
      if (code === 401 || code === 403) { loiCuoi = "Khoá Gemini chưa dùng được (mã " + code + "): " + txt.slice(0, 160); if (/API_KEY_INVALID|PERMISSION_DENIED|SERVICE_DISABLED/.test(txt)) break; continue; }
      loiCuoi = "Mẫu " + m + " lỗi " + code + ": " + txt.slice(0, 160);      // 404 mẫu không còn / 400 … → thử mẫu kế tiếp
    }
    ds = aiMau_(key, true);      // làm mới danh sách mẫu rồi thử lại 1 lần
  }
  return { ok: false, loi: "Chưa gọi được Gemini. " + loiCuoi };
}
/* chạy thử trong trình soạn thảo: chọn hàm thuAI → ▶ Chạy → xem Nhật ký thực thi */
function thuAI() {
  const key = aiKhoa_(); if (!key) { Logger.log("Chưa có GEMINI_KEY trong Thuộc tính tập lệnh."); return; }
  const ds = aiMau_(key, true); Logger.log("Mẫu Gemini dùng được: " + ds.join(", "));
  for (const m of ds) {      // thử lần lượt: mẫu nào đang quá tải (503) thì sang mẫu kế tiếp – giống hệt lúc giải toán thật
    const r = UrlFetchApp.fetch(AI_GOC + "models/" + m + ":generateContent", { method: "post", contentType: "application/json", headers: { "x-goog-api-key": key }, muteHttpExceptions: true,
      payload: JSON.stringify({ contents: [{ parts: [{ text: "Giải phương trình x^2 - 5x + 6 = 0, trả lời ngắn bằng tiếng Việt." }] }] }) });
    const code = r.getResponseCode();
    if (code === 200) { let t = ""; try { t = JSON.parse(r.getContentText()).candidates[0].content.parts.map(p => p.text).join(""); } catch (e) { }
      Logger.log("✅ " + m + " – Mã trả về: 200. KHOÁ CHẠY TỐT. Gemini trả lời: " + t.slice(0, 400)); return; }
    Logger.log("⏭ " + m + " – mã " + code + " (" + (code === 503 ? "đang quá tải, thử mẫu khác" : r.getContentText().slice(0, 160)) + ")");
    if (code === 401 || code === 403) { Logger.log("❌ Khoá chưa dùng được – thầy chụp dòng này gửi em."); return; }
  }
  Logger.log("Mọi mẫu đang bận – thầy đợi vài phút rồi chạy lại thuAI.");
}

/* =====================================================================
   BẢN 236 – 📁 TÀI LIỆU ĐÃ TẠO (App Giáo viên): lưu bản ghi các đề / phiếu / chuyên đề / giáo án theo tài khoản thành viên
   ===================================================================== */
const H_TL = ["id", "gmail", "ten", "loai", "lop", "mo_ta", "so_cau", "tao_luc", "sua_luc", "file_id", "kich_thuoc"];
const TL_MAX = 500, TL_MAX_KT = 4 * 1024 * 1024, TL_LOAI = ["xuat", "lt", "cd", "ga"];
function tlThuMuc_() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty("TL_FOLDER");
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) { } }
  const f = DriveApp.createFolder("APP GIÁO VIÊN – TÀI LIỆU ĐÃ TẠO (dữ liệu, không xoá)"); p.setProperty("TL_FOLDER", f.getId()); return f;
}
function tlSh_() { const s = hdr_(sh_("TaiLieuDaTao", H_TL), H_TL); return s; }
function tlGmail_(d) { const g = gmail_(d.email); return tvPhien_(g, d.tk, d.may) ? g : ""; }
const TL_HET = { ok: false, het: true, loi: "Phiên đăng nhập đã hết – thầy cô đăng nhập lại Gmail thành viên nhé." };
function tlId_(x) { return String(x || "").replace(/[^\w-]/g, "").slice(0, 40); }
function tlMs_(x) { const t = x instanceof Date ? x.getTime() : new Date(x).getTime(); return isNaN(t) ? 0 : t; }
function tlTim_(s, id) { const r = rows_(s, H_TL.length), i = r.findIndex(x => String(x[0]) === id); return i < 0 ? null : { row: i + 2, r: r[i] }; }
function tlDs_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const ds = rows_(tlSh_(), H_TL.length).filter(r => r[0] && gmail_(r[1]) === g).map(r => ({
    id: String(r[0]), t: String(r[2]), loai: String(r[3]), L: String(r[4]), mo: String(r[5]), n: Number(r[6]) || 0,
    tao: tlMs_(r[7]), sua: tlMs_(r[8]), kt: Number(r[10]) || 0 }));
  ds.sort((a, b) => b.sua - a.sua);
  return { ok: true, ds };
}
function tlLuu_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const id = tlId_(d.id), data = String(d.data || ""), loai = TL_LOAI.indexOf(d.loai) >= 0 ? d.loai : "";
  if (id.length < 6 || !loai) return { ok: false, loi: "Tài liệu không hợp lệ." };
  if (!/^[ZJ]/.test(data)) return { ok: false, loi: "Dữ liệu tài liệu không hợp lệ." };
  if (data.length > TL_MAX_KT) return { ok: false, loi: "Tài liệu quá lớn để lưu (trên 4 MB)." };
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const s = tlSh_(), all = rows_(s, H_TL.length), i = all.findIndex(r => String(r[0]) === id);
    if (i >= 0 && gmail_(all[i][1]) !== g) return { ok: false, loi: "Mã tài liệu bị trùng – thầy cô bấm Tạo lại rồi lưu nhé." };
    if (i < 0 && all.filter(r => gmail_(r[1]) === g).length >= TL_MAX) return { ok: false, loi: "Tài khoản đã lưu " + TL_MAX + " tài liệu – thầy cô xoá bớt tài liệu cũ rồi lưu tiếp nhé." };
    const now = new Date(); let fid = i >= 0 ? String(all[i][9] || "") : "", f = null;
    if (fid) { try { f = DriveApp.getFileById(fid); if (f.isTrashed()) f = null; else f.setContent(data); } catch (e) { f = null; } }
    if (!f) { f = tlThuMuc_().createFile(id + ".txt", data, MimeType.PLAIN_TEXT); fid = f.getId(); }
    const tao0 = Number(d.tao), tao = i >= 0 ? all[i][7] : (tao0 > 1.6e12 && tao0 <= now.getTime() + 6e5 ? new Date(tao0) : now);
    const row = [id, g, chu_(d.t, 200) || "Tài liệu", loai, chu_(d.L, 12), chu_(d.mo, 300), Math.max(0, Math.min(9999, Number(d.n) || 0)), tao, now, fid, data.length];
    if (i >= 0) s.getRange(i + 2, 1, 1, H_TL.length).setValues([row]);
    else { const r0 = s.getLastRow() + 1; s.getRange(r0, 1, 1, H_TL.length).setValues([row]); s.getRange(r0, 5).setNumberFormat("@").setValue(chu_(d.L, 12)); }
    return { ok: true, id, sua: now.getTime() };
  } finally { lock.releaseLock(); }
}
function tlLay_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const x = tlTim_(tlSh_(), tlId_(d.id)); if (!x || gmail_(x.r[1]) !== g) return { ok: false, loi: "Không tìm thấy tài liệu này trong tài khoản." };
  try { return { ok: true, data: DriveApp.getFileById(String(x.r[9])).getBlob().getDataAsString() }; }
  catch (e) { return { ok: false, loi: "Không đọc được dữ liệu tài liệu (file dữ liệu có thể đã bị xoá khỏi Drive)." }; }
}
function tlXoa_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const s = tlSh_(), x = tlTim_(s, tlId_(d.id)); if (!x || gmail_(x.r[1]) !== g) return { ok: false, loi: "Không tìm thấy tài liệu này trong tài khoản." };
    try { DriveApp.getFileById(String(x.r[9])).setTrashed(true); } catch (e) { }
    s.deleteRow(x.row); return { ok: true };
  } finally { lock.releaseLock(); }
}
function tlTen_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const t = chu_(d.t, 200); if (!t) return { ok: false, loi: "Tên không được để trống." };
  const s = tlSh_(), x = tlTim_(s, tlId_(d.id)); if (!x || gmail_(x.r[1]) !== g) return { ok: false, loi: "Không tìm thấy tài liệu này trong tài khoản." };
  s.getRange(x.row, 3).setValue(t); return { ok: true };
}
function thuTaiLieuDaTao() {                              // chạy 1 lần nếu Apps Script cần cấp thêm quyền Drive cho mục Tài liệu đã tạo
  const f = tlThuMuc_(); tlSh_();
  Logger.log("Thư mục dữ liệu Tài liệu đã tạo: " + f.getUrl());
}



/* =====================================================================
   BẢN 301 – 🧑‍🏫 DÀNH RIÊNG CHO THẦY/CÔ: TÀI LIỆU GIÁO VIÊN GỬI – CHỜ UP KHO
   • App Giáo viên → "Dành riêng cho Thầy/cô": thầy cô tải file Word đề lên, app đọc + trộn đề ngay trên máy;
     đồng thời (nếu đã đăng nhập thành viên) gửi file Word gốc + dữ liệu đã đọc về máy chủ:
       – file Word gốc + dữ liệu (để mở lại trộn tiếp) → thư mục Drive "TÀI LIỆU GIÁO VIÊN GỬI – CHỜ UP KHO"
       – mỗi tài liệu 1 dòng ở tab "TaiLieuGVGui" (ngày, Gmail, họ tên, SĐT, đơn vị, lớp, tên, số câu, trạng thái…).
   • Mọi tài liệu ở trạng thái "Chờ giải lại": KHÔNG tự lên kho. Thầy Phùng nhắn Claude "Giải tài liệu giáo viên gửi" →
     Claude giải lại toàn bộ, nạp kho chung + App Giáo viên + game, đổi trạng thái "Đã lên kho".
   • Giáo viên chỉ thấy tài liệu của mình; tài khoản admin (thầy) thấy tất cả và đổi được trạng thái ngay trong App.
   ===================================================================== */
const H_GVU = ["ma", "thoi_gian", "gmail", "ho_ten", "sdt", "don_vi", "lop", "ten_tai_lieu", "so_cau", "chi_tiet", "thieu_dap_an", "file_word", "file_du_lieu", "link_word", "trang_thai", "ghi_chu", "ma_file", "ten_file", "cap_nhat"];
const GVU_TT = ["Chờ giải lại", "Đang giải lại", "Đã lên kho", "Bỏ qua"];
function gvuThuMuc_() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty("GVU_FOLDER");
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) { } }
  const f = DriveApp.createFolder("TÀI LIỆU GIÁO VIÊN GỬI – CHỜ UP KHO (App Giáo viên)"); p.setProperty("GVU_FOLDER", f.getId()); return f;
}
function gvuSh_() { const s = hdr_(sh_("TaiLieuGVGui", H_GVU), H_GVU); return s; }
function gvuGui_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const f64 = String(d.f || ""); if (!f64) return { ok: false, loi: "Thiếu file." };
  if (f64.length > 21e6) return { ok: false, loi: "File quá lớn (tối đa 15 MB)." };
  const h = String(d.h || "").replace(/[^0-9a-f]/gi, "").slice(0, 32), data = String(d.data || "");
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const s = gvuSh_(), all = rows_(s, H_GVU.length);
    const cu = h ? all.findIndex(r => gmail_(r[2]) === g && String(r[16]) === h) : -1;
    if (cu >= 0) return { ok: true, ma: String(all[cu][0]), cu: true };
    if (all.filter(r => gmail_(r[2]) === g && r[1] instanceof Date && Date.now() - r[1].getTime() < 864e5).length >= 30) return { ok: false, loi: "Mỗi ngày mỗi tài khoản gửi tối đa 30 file – thầy cô gửi tiếp vào ngày mai nhé." };
    const ids = all.map(r => String(r[0])); let ma = "GV" + maNgauNhien_(5); while (ids.indexOf(ma) >= 0) ma = "GV" + maNgauNhien_(5);
    const dir = gvuThuMuc_(), ten = chu_(d.ten, 160) || "Tài liệu", lop = chu_(d.lop, 6), fn = chu_(d.fn, 120) || "de.docx";
    const duoi = (fn.match(/\.(\w{2,5})$/) || ["", ""])[1].toLowerCase();   // bản 312: lưu đúng loại file (Word, PDF, ảnh, gói ảnh .zip…)
    const mime = { docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", doc: "application/msword", pdf: "application/pdf", zip: "application/zip", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", rtf: "application/rtf", odt: "application/vnd.oasis.opendocument.text", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", ppt: "application/vnd.ms-powerpoint" }[duoi] || "application/octet-stream";
    const fw = dir.createFile(Utilities.newBlob(Utilities.base64Decode(f64), mime, ma + " – Toán " + lop + " – " + fn));
    let fd = "";
    if (data && data.length < 4.5e6 && /^\{/.test(data)) fd = dir.createFile(ma + " – du-lieu.json.txt", data, MimeType.PLAIN_TEXT).getId();
    const gv = d.gv || {}, sdtRaw = chu_(gv.sdt, 20);
    const row = [ma, new Date(), g, chu_(gv.ten, 80), sdtRaw ? "'" + sdtRaw.replace(/^'/, "") : "", chu_(gv.dv, 120), lop, ten, Math.max(0, Math.min(999, Number(d.n) || 0)), chu_(d.ct, 200), Math.max(0, Number(d.thieu) || 0), fw.getId(), fd, fw.getUrl(), GVU_TT[0], "", h, fn, new Date()];
    const r0 = s.getLastRow() + 1; s.getRange(r0, 1, 1, H_GVU.length).setValues([row]);
    s.getRange(r0, 2).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 19).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 7).setNumberFormat("@").setValue(lop);
    return { ok: true, ma };
  } finally { lock.releaseLock(); }
}
function gvuDs_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const ad = g === ADMIN_GM;
  const ds = rows_(gvuSh_(), H_GVU.length).filter(r => r[0] && (ad || gmail_(r[2]) === g)).map(r => ({
    ma: String(r[0]), t: tlMs_(r[1]), g: ad ? String(r[2]) : "", ten: ad ? String(r[3]) : "", sdt: ad ? String(r[4]).replace(/^'/, "") : "", dv: ad ? String(r[5]) : "",
    lop: String(r[6]), tl: String(r[7]), n: Number(r[8]) || 0, ct: String(r[9]), tt: String(r[14] || GVU_TT[0]), ghi: String(r[15] || ""), du: !!String(r[12] || ""), url: ad ? String(r[13] || "") : "", fn: String(r[17] || "") }));
  ds.sort((a, b) => b.t - a.t);
  return { ok: true, admin: ad, ds: ds.slice(0, ad ? 500 : 200) };
}
function gvuLay_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const ma = String(d.ma || "").replace(/[^0-9A-Z]/gi, "").slice(0, 12).toUpperCase();
  const r = rows_(gvuSh_(), H_GVU.length).find(x => String(x[0]) === ma);
  if (!r || (gmail_(r[2]) !== g && g !== ADMIN_GM)) return { ok: false, loi: "Không tìm thấy tài liệu này trong tài khoản." };
  if (!String(r[12] || "")) return { ok: false, loi: "Tài liệu này không lưu dữ liệu để mở lại (file lớn) – thầy cô tải lại file Word nhé." };
  try { return { ok: true, data: DriveApp.getFileById(String(r[12])).getBlob().getDataAsString() }; }
  catch (e) { return { ok: false, loi: "Không đọc được dữ liệu tài liệu (file dữ liệu có thể đã bị xoá khỏi Drive)." }; }
}
function gvuTt_(d) {
  const g = tlGmail_(d); if (g !== ADMIN_GM) return { ok: false, loi: "Chỉ tài khoản admin được đổi trạng thái." };
  const ma = String(d.ma || "").replace(/[^0-9A-Z]/gi, "").slice(0, 12).toUpperCase(), tt = GVU_TT.indexOf(d.tt) >= 0 ? d.tt : "";
  if (!tt) return { ok: false, loi: "Trạng thái không hợp lệ." };
  const s = gvuSh_(), r = rows_(s, 1).map(x => String(x[0])), i = r.indexOf(ma); if (i < 0) return { ok: false, loi: "Không tìm thấy " + ma };
  s.getRange(i + 2, 15).setValue(tt); s.getRange(i + 2, 19).setValue(new Date()).setNumberFormat("dd/MM/yyyy HH:mm");
  return { ok: true };
}

/* =====================================================================
   BẢN 317 – GÓP TÀI LIỆU (App Giáo viên → Kho của tôi → Góp tài liệu)
   • Giáo viên (thành viên / dùng thử) tải file tài liệu lên: Word, PDF, ảnh, zip… → thư mục Drive "GÓP TÀI LIỆU – App Giáo viên"
     + tab "GopTaiLieu" (trạng thái "Chưa duyệt"). Giáo viên chỉ thấy tài liệu của mình và KHÔNG xoá được.
   • Admin (thầy): thấy tất cả, xem file (link Drive), Duyệt / Bỏ duyệt / Không dùng, Xoá (file vào thùng rác Drive),
     gõ LỆNH CHO CLAUDE (vd "chỉ lấy câu VDC, giải chi tiết, lên kho + App + game") → cột lenh_claude, trạng thái Claude "Chờ Claude".
   • Claude (skill xu-ly-tai-lieu-gop) đọc tab này, làm theo lệnh, ghi trang_thai_claude + ket_qua.
   ===================================================================== */
const H_GTL = ["ma", "thoi_gian", "gmail", "ho_ten", "sdt", "don_vi", "lop", "ten_tai_lieu", "loai", "ghi_chu_gv", "file_id", "link", "ten_file", "dung_luong",
  "trang_thai", "lenh_claude", "trang_thai_claude", "ket_qua", "cap_nhat", "da_xoa"];
const GTL_TT = ["Chưa duyệt", "Đã duyệt", "Không dùng"], GTL_CL = ["", "Chờ Claude", "Claude đang làm", "Claude đã xong"];
function gtlThuMuc_() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty("GTL_FOLDER");
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) { } }
  const f = DriveApp.createFolder("GÓP TÀI LIỆU – App Giáo viên (chờ thầy Phùng duyệt)"); p.setProperty("GTL_FOLDER", f.getId()); return f;
}
function gtlSh_() { return hdr_(sh_("GopTaiLieu", H_GTL), H_GTL); }
function gtlRa_(r, ad) {
  return { ma: String(r[0]), t: tlMs_(r[1]), g: ad ? String(r[2]) : "", ten: ad ? String(r[3]) : "", sdt: ad ? String(r[4]).replace(/^'/, "") : "", dv: ad ? String(r[5]) : "",
    lop: String(r[6]), tl: String(r[7]), loai: String(r[8]), ghi: String(r[9]), fid: ad ? String(r[10]) : "", link: ad ? String(r[11]) : "", fn: String(r[12]), kb: Number(r[13]) || 0,
    tt: String(r[14] || GTL_TT[0]), lenh: ad ? String(r[15] || "") : "", cl: String(r[16] || ""), kq: String(r[17] || ""), cn: tlMs_(r[18]) };
}
function gtlGui_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const f64 = String(d.f || ""); if (f64.length < 50) return { ok: false, loi: "Thiếu file." };
  if (f64.length > 27e6) return { ok: false, loi: "File quá lớn (tối đa 20 MB) – thầy cô nén hoặc tách file nhé." };
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const s = gtlSh_(), all = rows_(s, H_GTL.length);
    if (all.filter(r => gmail_(r[2]) === g && r[1] instanceof Date && Date.now() - r[1].getTime() < 864e5).length >= 30) return { ok: false, loi: "Mỗi ngày mỗi tài khoản góp tối đa 30 file – thầy cô gửi tiếp vào ngày mai nhé." };
    const ids = all.map(r => String(r[0])); let ma = "GT" + maNgauNhien_(5); while (ids.indexOf(ma) >= 0) ma = "GT" + maNgauNhien_(5);
    const fn = chu_(d.fn, 140) || "tai-lieu", duoi = (fn.match(/\.(\w{2,5})$/) || ["", ""])[1].toLowerCase();
    const mime = { docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", doc: "application/msword", pdf: "application/pdf", zip: "application/zip", rar: "application/vnd.rar",
      png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", heic: "image/heic", rtf: "application/rtf", odt: "application/vnd.oasis.opendocument.text", txt: "text/plain", tex: "text/plain",
      pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", ppt: "application/vnd.ms-powerpoint", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }[duoi] || "application/octet-stream";
    const lop = chu_(d.lop, 12), ten = chu_(d.ten, 160) || fn.replace(/\.\w+$/, ""), gv = d.gv || {}, sdt = chu_(gv.sdt, 20);
    const bytes = Utilities.base64Decode(f64);
    const fw = gtlThuMuc_().createFile(Utilities.newBlob(bytes, mime, ma + " – " + (lop ? "Toán " + lop + " – " : "") + fn));
    const row = [ma, new Date(), g, chu_(gv.ten, 80), sdt ? "'" + sdt.replace(/^'/, "") : "", chu_(gv.dv, 120), lop, ten, chu_(d.loai, 40), chu_(d.ghi, 500), fw.getId(), fw.getUrl(), fn,
      Math.round(bytes.length / 1024), GTL_TT[0], "", "", "", new Date(), ""];
    const r0 = s.getLastRow() + 1; s.getRange(r0, 1, 1, H_GTL.length).setValues([row]);
    s.getRange(r0, 2).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 19).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 7).setNumberFormat("@").setValue(lop);
    return { ok: true, ma };
  } finally { lock.releaseLock(); }
}
function gtlDs_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const ad = g === ADMIN_GM;
  const ds = rows_(gtlSh_(), H_GTL.length).filter(r => r[0] && !String(r[19] || "") && (ad || gmail_(r[2]) === g)).map(r => gtlRa_(r, ad));
  ds.sort((a, b) => b.t - a.t);
  return { ok: true, admin: ad, ds: ds.slice(0, ad ? 800 : 300) };
}
function gtlSua_(d) {                     // admin: duyệt / bỏ duyệt / không dùng · lệnh cho Claude · xoá
  const g = tlGmail_(d); if (!g) return TL_HET;
  if (g !== ADMIN_GM) return { ok: false, loi: "Chỉ tài khoản admin (thầy Phùng) được duyệt, xoá và giao lệnh cho Claude." };
  const ma = String(d.ma || "").replace(/[^0-9A-Z]/gi, "").slice(0, 12).toUpperCase();
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = gtlSh_(), all = rows_(s, H_GTL.length), i = all.findIndex(r => String(r[0]) === ma); if (i < 0) return { ok: false, loi: "Không tìm thấy " + ma };
    const row = i + 2, r = all[i];
    if (d.xoa) {
      try { DriveApp.getFileById(String(r[10])).setTrashed(true); } catch (e) { }
      s.getRange(row, 20).setValue("Đã xoá " + Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy HH:mm"));
    } else {
      if (d.tt != null) { if (GTL_TT.indexOf(d.tt) < 0) return { ok: false, loi: "Trạng thái không hợp lệ." }; s.getRange(row, 15).setValue(d.tt); }
      if (d.lenh != null) { const l = chu_(d.lenh, 1500); s.getRange(row, 16).setValue(l); s.getRange(row, 17).setValue(l ? GTL_CL[1] : ""); if (l && String(r[14]) === GTL_TT[0]) s.getRange(row, 15).setValue(GTL_TT[1]); }
      if (d.cl != null && GTL_CL.indexOf(d.cl) >= 0) s.getRange(row, 17).setValue(d.cl);
    }
    s.getRange(row, 19).setValue(new Date()).setNumberFormat("dd/MM/yyyy HH:mm");
    const r2 = s.getRange(row, 1, 1, H_GTL.length).getValues()[0];
    return { ok: true, xoa: !!d.xoa, it: d.xoa ? null : gtlRa_(r2, true) };
  } finally { lock.releaseLock(); }
}

/* =====================================================================
   BẢN 344 – MA TRẬN + ĐẶC TẢ CẦN BỔ SUNG (App Giáo viên → Đề thi → Soạn đề theo ma trận + bản đặc tả của thầy cô)
   • App đối chiếu từng dòng ma trận với kho: thiếu câu / câu đúng – sai ghép 2 bài / yêu cầu cần đạt chưa có câu khớp
     → mtb_gui (tự động, khan = 0) lưu file gốc + dữ liệu ma trận vào Drive "MA TRẬN GIÁO VIÊN GỬI – CẦN BỔ SUNG", 1 dòng tab "MaTranBoSung".
   • Giáo viên bấm 🚨 Liên hệ khẩn cấp (khan = 1) → Gmail admin, nút mở thẳng App Giáo viên → Công việc cần xử lý → đúng mã.
   • Admin (thầy) xem ở "Công việc cần xử lý": 🤖 Giao Claude (trạng thái "Đã giao Claude" + mở Claude với lệnh soạn sẵn),
     ✅ Đã bổ sung – báo giáo viên (Gmail giáo viên: link Soạn lại), ✖ Không xử lý. Claude (skill bo-sung-ma-tran-dac-ta) ghi kết quả.
   ===================================================================== */
const H_MTB = ["ma", "thoi_gian", "gmail", "ho_ten", "sdt", "don_vi", "lop", "ten_de", "tom_tat", "so_thieu", "so_yc", "khan", "trang_thai",
  "file_ids", "du_lieu_id", "link_file", "lenh_claude", "ket_qua", "cap_nhat", "bao_gv", "hash"];
const MTB_TT = ["Chờ xử lý", "Đã giao Claude", "Claude đang soạn", "Đã bổ sung", "Không xử lý"];
const MTB_WEB = "https://toanthayphung.vn/app/";
function mtbThuMuc_() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty("MTB_FOLDER");
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) { } }
  const f = DriveApp.createFolder("MA TRẬN GIÁO VIÊN GỬI – CẦN BỔ SUNG (App Giáo viên)"); p.setProperty("MTB_FOLDER", f.getId()); return f;
}
function mtbSh_() { return hdr_(sh_("MaTranBoSung", H_MTB), H_MTB); }
function mtbRa_(r, ad, g) {
  const ngay = r[1] instanceof Date ? Utilities.formatDate(r[1], TZ, "dd/MM/yyyy HH:mm") : String(r[1]);
  return { ma: String(r[0]), t: tlMs_(r[1]), ngay: ngay, g: ad ? String(r[2]) : "", ten_gv: ad ? String(r[3]) : "", sdt: ad ? String(r[4]).replace(/^'/, "") : "", dv: ad ? String(r[5]) : "",
    lop: String(r[6]), ten: String(r[7]), tom: String(r[8] || ""), n: Number(r[9]) || 0, nyc: Number(r[10]) || 0, khan: Number(r[11]) ? 1 : 0, tt: String(r[12] || MTB_TT[0]),
    links: ad ? String(r[15] || "").split("\n").filter(String) : [], fd: ad ? String(r[14] || "") : "", fids: ad ? String(r[13] || "") : "", lenh: ad ? String(r[16] || "") : "", kq: String(r[17] || ""), cn: tlMs_(r[18]), bao: String(r[19] || ""), cua: gmail_(r[2]) === g };
}
function mtbMailAdmin_(ma, row, g) {
  try {
    if (MailApp.getRemainingDailyQuota() < 3) return;
    const link = MTB_WEB + "?cv=" + ma + "#congviec", tom = escH_(String(row[8] || "")).replace(/\n/g, "<br>");
    MailApp.sendEmail({ to: ADMIN_GM, name: "App Giáo viên – Toán Thầy Phùng",
      subject: "🚨 Liên hệ khẩn cấp: ma trận cần bổ sung – " + ma + " – Toán " + row[6] + " – " + row[7],
      htmlBody: '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0E2452">'
        + "<p>Thầy ơi, có giáo viên vừa bấm <b style=\"color:#B71C1C\">🚨 Liên hệ khẩn cấp</b> khi soạn đề theo <b>ma trận + bản đặc tả</b> của họ: kho chưa đủ câu đúng ma trận.</p>"
        + '<table cellpadding="6" style="border-collapse:collapse;border:1px solid #C9A227">'
        + "<tr><td><b>Mã công việc</b></td><td><b>" + ma + "</b></td></tr><tr><td><b>Đề</b></td><td>" + escH_(row[7]) + " – Toán " + escH_(row[6]) + "</td></tr>"
        + "<tr><td><b>Cần bổ sung</b></td><td>" + (Number(row[9]) || 0) + " câu" + (Number(row[10]) ? " + " + row[10] + " yêu cầu cần đạt chưa có câu khớp" : "") + "</td></tr>"
        + "<tr><td><b>Giáo viên</b></td><td>" + escH_([row[3], g, String(row[4]).replace(/^'/, ""), row[5]].filter(String).join(" · ")) + "</td></tr></table>"
        + '<p style="margin-top:16px"><a href="' + link + '" style="background:#B71C1C;color:#fff;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Mở thẳng công việc này trong App Giáo viên</a></p>'
        + '<div style="margin-top:14px;padding:10px 12px;background:#FFF8E1;border-radius:8px;font-size:13.5px">' + tom + "</div>"
        + "<p style=\"font-size:13.5px\">Trong app thầy bấm <b>🤖 Giao Claude soạn bổ sung</b> – Claude soạn đúng phần còn thiếu, nạp kho + App + game; xong bấm <b>✅ Đã bổ sung – báo giáo viên</b> là giáo viên nhận Gmail có nút <b>🔄 Soạn lại</b>.</p></div>" });
  } catch (e) { console.log("Không gửi được Gmail báo khẩn ma trận: " + e); }
}
function mtbGui_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const h = String(d.h || "").replace(/[^0-9a-f]/gi, "").slice(0, 16), du = String(d.du || ""), khan = Number(d.khan) ? 1 : 0;
  if (!h || du.length < 20 || du.length > 4e6) return { ok: false, loi: "Dữ liệu ma trận không hợp lệ." };
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const s = mtbSh_(), all = rows_(s, H_MTB.length);
    const i = all.findIndex(r => gmail_(r[2]) === g && String(r[20]) === h && ["Đã bổ sung", "Không xử lý"].indexOf(String(r[12])) < 0);
    if (i >= 0) {                                           // đã gửi rồi: chỉ nâng lên khẩn cấp (gửi Gmail admin 1 lần)
      const row = i + 2, r = all[i];
      if (khan && !Number(r[11])) { s.getRange(row, 12).setValue(1); s.getRange(row, 19).setValue(new Date()).setNumberFormat("dd/MM/yyyy HH:mm"); r[11] = 1; mtbMailAdmin_(String(r[0]), r, g); }
      return { ok: true, ma: String(r[0]), cu: true, khan: Number(r[11]) ? 1 : 0 };
    }
    if (all.filter(r => gmail_(r[2]) === g && r[1] instanceof Date && Date.now() - r[1].getTime() < 864e5).length >= 20) return { ok: false, loi: "Mỗi ngày mỗi tài khoản gửi tối đa 20 yêu cầu bổ sung – thầy cô gửi tiếp vào ngày mai nhé." };
    const ids = all.map(r => String(r[0])); let ma = "MT" + maNgauNhien_(5); while (ids.indexOf(ma) >= 0) ma = "MT" + maNgauNhien_(5);
    const dir = mtbThuMuc_(), lop = chu_(d.lop, 6), ten = chu_(d.ten, 160) || "Đề theo ma trận", fids = [], links = [];
    (Array.isArray(d.files) ? d.files : []).slice(0, 3).forEach(f => {
      try { const fn = chu_(f.fn, 120) || "ma-tran", b = Utilities.base64Decode(String(f.f || "")); if (!b.length || b.length > 16e6) return;
        const duoi = (fn.match(/\.(\w{2,5})$/) || ["", ""])[1].toLowerCase(), mime = { pdf: "application/pdf", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", doc: "application/msword", xls: "application/vnd.ms-excel", csv: "text/csv" }[duoi] || "application/octet-stream";
        const fw = dir.createFile(Utilities.newBlob(b, mime, ma + " – Toán " + lop + " – " + fn)); fids.push(fw.getId()); links.push(fw.getUrl()); } catch (e) { }
    });
    const fd = dir.createFile(ma + " – du-lieu-ma-tran.json.txt", du, MimeType.PLAIN_TEXT).getId();
    const gv = d.gv || {}, sdt = chu_(gv.sdt, 20);
    const row = [ma, new Date(), g, chu_(gv.ten, 80), sdt ? "'" + sdt.replace(/^'/, "") : "", chu_(gv.dv, 120), lop, ten, String(d.tt || "").slice(0, 45000).replace(/^[=+\-@]/, "'$&"),
      Math.max(0, Math.min(999, Number(d.n) || 0)), Math.max(0, Math.min(999, Number(d.nyc) || 0)), khan, MTB_TT[0], fids.join(","), fd, links.join("\n"), "", "", new Date(), "", h];
    const r0 = s.getLastRow() + 1; s.getRange(r0, 1, 1, H_MTB.length).setValues([row]);
    s.getRange(r0, 2).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 19).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 7).setNumberFormat("@").setValue(lop);
    if (khan) mtbMailAdmin_(ma, row, g);
    return { ok: true, ma: ma, khan: khan };
  } finally { lock.releaseLock(); }
}
function mtbDs_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const ad = g === ADMIN_GM;
  const ds = rows_(mtbSh_(), H_MTB.length).filter(r => r[0] && (ad || gmail_(r[2]) === g)).map(r => mtbRa_(r, ad, g));
  const hang = x => (["Đã bổ sung", "Không xử lý"].indexOf(x.tt) >= 0 ? 2 : 0) + (x.khan ? 0 : 1);   // đang chờ + khẩn lên đầu, mới trước
  ds.sort((a, b) => hang(a) - hang(b) || b.t - a.t);
  return { ok: true, admin: ad, ds: ds.slice(0, ad ? 500 : 100) };
}
function mtbLay_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const ma = String(d.ma || "").replace(/[^0-9A-Z]/gi, "").slice(0, 12).toUpperCase();
  const r = rows_(mtbSh_(), H_MTB.length).find(x => String(x[0]) === ma);
  if (!r || (gmail_(r[2]) !== g && g !== ADMIN_GM)) return { ok: false, loi: "Không tìm thấy ma trận " + ma + " trong tài khoản này." };
  try { return { ok: true, du: DriveApp.getFileById(String(r[14])).getBlob().getDataAsString() }; }
  catch (e) { return { ok: false, loi: "Không đọc được dữ liệu ma trận (file có thể đã bị xoá khỏi Drive)." }; }
}
function mtbSua_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  if (g !== ADMIN_GM) return { ok: false, loi: "Chỉ tài khoản admin (thầy Phùng) được xử lý công việc này." };
  const ma = String(d.ma || "").replace(/[^0-9A-Z]/gi, "").slice(0, 12).toUpperCase();
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = mtbSh_(), all = rows_(s, H_MTB.length), i = all.findIndex(r => String(r[0]) === ma); if (i < 0) return { ok: false, loi: "Không tìm thấy " + ma };
    const row = i + 2, r = all[i];
    if (d.lenh != null) s.getRange(row, 17).setValue(chu_(d.lenh, 3000));
    if (d.kq != null) s.getRange(row, 18).setValue(chu_(d.kq, 1500));
    if (d.tt != null) { if (MTB_TT.indexOf(d.tt) < 0) return { ok: false, loi: "Trạng thái không hợp lệ." }; s.getRange(row, 13).setValue(d.tt); r[12] = d.tt; }
    if (r[12] === "Đã bổ sung" && d.bao && !String(r[19] || "")) {   // báo giáo viên: Gmail có nút Soạn lại
      try {
        if (MailApp.getRemainingDailyQuota() > 3) {
          const link = MTB_WEB + "?mtl=" + ma + "#xuat";
          MailApp.sendEmail({ to: String(r[2]), name: "App Giáo viên – Toán Thầy Phùng", subject: "✅ Đã bổ sung câu theo ma trận của thầy cô – " + ma + " – " + r[7],
            htmlBody: '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0E2452"><p>Kính gửi thầy cô' + (r[3] ? " <b>" + escH_(r[3]) + "</b>" : "") + ",</p>"
              + "<p>Phần câu hỏi còn thiếu so với <b>ma trận + bản đặc tả</b> thầy cô gửi (mã <b>" + ma + "</b> – " + escH_(r[7]) + " – Toán " + escH_(r[6]) + ") đã được bổ sung vào kho của App Giáo viên.</p>"
              + (d.kq || r[17] ? '<p style="background:#E6F4EA;border-radius:8px;padding:8px 12px">' + escH_(String(d.kq || r[17])) + "</p>" : "")
              + '<p style="margin-top:16px"><a href="' + link + '" style="background:#0E2452;color:#fff;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:bold">🔄 Soạn lại đề theo ma trận này</a></p>'
              + "<p>Bấm nút trên (hoặc vào App Giáo viên → Đề thi → mục \"Yêu cầu bổ sung của thầy cô\" → 🔄 Soạn lại), app mở lại đúng ma trận + đặc tả của thầy cô và soạn đề khớp từng dòng.</p>"
              + "<p>Trân trọng,<br>Toán Thầy Phùng – App Giáo viên</p></div>" });
          s.getRange(row, 20).setValue("Đã báo " + Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy HH:mm"));
        }
      } catch (e) { console.log("Không gửi được Gmail báo giáo viên: " + e); }
    }
    s.getRange(row, 19).setValue(new Date()).setNumberFormat("dd/MM/yyyy HH:mm");
    const r2 = s.getRange(row, 1, 1, H_MTB.length).getValues()[0];
    return { ok: true, it: mtbRa_(r2, true, g) };
  } finally { lock.releaseLock(); }
}

/* =====================================================================
   BẢN 305 – KHU VỰC LỚP HỌC CỦA GIÁO VIÊN (App Giáo viên → /app/lop/)
   • Giáo viên (thành viên gói + dùng thử 1 tuần) tạo LỚP + danh sách học sinh có MÃ (vd K7QX-07).
   • Đề online giao cho lớp: học sinh vào bằng mã → mỗi bài gom đúng về từng em → báo cáo từng em qua nhiều bài + báo cáo cả lớp.
   • Hết hạn gói: vẫn xem lại dữ liệu cũ, không tạo lớp / giao đề mới.
   • THƯ TỰ ĐỘNG GỬI BẰNG GMAIL CỦA CHÍNH GIÁO VIÊN (không tốn lượt thư của web):
     máy chủ chỉ XẾP thư vào tab HangThu; bản sao Sheet "Thư tự động" của giáo viên (MauThuGV.gs, kích hoạt 1 lần bằng MÃ KÍCH HOẠT)
     cứ 10 phút hỏi máy chủ lấy thư đang chờ → gửi bằng MailApp của Gmail giáo viên → báo lại đã gửi.
   ===================================================================== */
const H_LOP = ["ma_lop", "gmail_gv", "ten_lop", "khoi", "nam_hoc", "hoc_sinh", "so_hs", "tao_luc", "sua_luc", "trang_thai"];
const H_THUGV = ["gmail_gv", "khoa", "bat", "gui_kq", "cc_ph", "gui_mo_da", "ten_gui", "tao_luc", "kiem_luc", "gmail_gui", "quota", "da_gui"];
const H_HT = ["id", "thoi_gian", "gmail_gv", "loai", "gui_den", "cc", "tieu_de", "noi_dung", "trang_thai", "lay_luc", "gui_luc", "loi", "ma_de", "ma_hs", "ma_lan"];
const LP_MAX_LOP = 40, LP_MAX_HS = 90, LP_MAX_DE_BC = 60;
const LP_MAU_THU = "https://docs.google.com/spreadsheets/d/1OCvfJ_-gKLNIxkOIoBjn6pbo2zBiT3N4GeVIgYac_PA/copy";   // bản sao Sheet "Thư tự động" (thay ID khi tạo mẫu)
const LP_WEB = "https://toanthayphung.vn";
function lpChuHoa_(s) { return String(s || "").toUpperCase().replace(/[^0-9A-Z]/g, ""); }
/* giáo viên: phiên đăng nhập App (còn hạn → act=true; hết hạn nhưng đúng phiên → act=false, chỉ xem) */
function lpGv_(d) {
  const g = gmail_(d.gmail); if (!laEmail_(g) || !d.tk) return null;
  if (tvPhien_(g, d.tk)) return { g, act: true };
  try { const t = tvDong_(g); if (t && t.r.mk && String(t.r[4] || "").trim() && tvTk_(g, t.r[4]) === String(d.tk)) return { g, act: false }; } catch (e) { }
  return null;
}
const LP_LOI_DN = { ok: false, dn: true, loi: "Thầy cô đăng nhập App Giáo viên (Gmail thành viên) trước nhé." };
const LP_LOI_HAN = { ok: false, han: true, loi: "Gói App Giáo viên của thầy cô đã hết hạn – vẫn xem lại được dữ liệu cũ. Đăng ký gói để tạo lớp, giao đề mới: toanthayphung.vn/dang-ky-app" };
function lpHsDoc_(v) { try { const a = JSON.parse(String(v || "[]")); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function lpLopAll_() { const s = hdr_(sh_("LopHoc", H_LOP), H_LOP); return { s, all: rows_(s, H_LOP.length) }; }
function lpLop_(ma, g) {                                     // → {s,row,r,hs} (g: chỉ lớp của giáo viên đó)
  ma = lpChuHoa_(ma).slice(0, 6); if (ma.length < 4) return null;
  const L = lpLopAll_(), i = L.all.findIndex(r => String(r[0]) === ma && String(r[9]) !== "đã xoá");
  if (i < 0) return null;
  const r = L.all[i]; if (g && gmail_(r[1]) !== g) return null;
  return { s: L.s, row: i + 2, r, ma, hs: lpHsDoc_(r[5]) };
}
function lpLopRa_(x) { return { ma: x.ma || String(x.r[0]), ten: String(x.r[2]), khoi: String(x.r[3] || ""), nam: String(x.r[4] || ""), hs: x.hs || lpHsDoc_(x.r[5]), tao: x.r[7] instanceof Date ? x.r[7].getTime() : 0 }; }
function lpTimHs_(lop, ma) {                                  // nhận "K7QX-07", "07", "7"
  const s = String(ma || "").toUpperCase().replace(/\s+/g, ""), m = s.match(/^(?:([0-9A-Z]{4})[-_.]?)?0*(\d{1,3})$/);
  if (!m) return null; if (m[1] && m[1] !== lop.ma) return null;
  const so = String(+m[2]).padStart(2, "0");
  return lop.hs.find(h => String(h.m) === so && !h.x) || null;
}
const lpMaHs_ = (lop, h) => lop.ma + "-" + h.m;

/* ---------- danh sách lớp, đề, cài đặt thư của giáo viên ---------- */
function lpDs_(d) {
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN;
  const L = lpLopAll_(), lops = L.all.filter(r => gmail_(r[1]) === gv.g && String(r[9]) !== "đã xoá").map(r => lpLopRa_({ r }));
  const de = rows_(hdr_(sh_("DeOnline", H_DE), H_DE), H_DE.length).filter(r => gmail_(r[7]) === gv.g && String(r[16] || "")).slice(-400).reverse()
    .map(r => ({ id: String(r[0]), k: String(r[9]), t: String(r[2]), lop: String(r[16]), n: Number(r[4]) || 0, tao: r[1] instanceof Date ? r[1].getTime() : 0, nop: Number(r[10]) || 0, che: String(r[13] || "hien"), mo: String(r[15]) === "1" ? 1 : 0 }));
  return { ok: true, g: gv.g, act: gv.act, han: hanTV_(gv.g), lops, de, thu: lpThuRa_(lpThuDong_(gv.g)) };
}
function lpLuu_(d) {
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN; if (!gv.act) return LP_LOI_HAN;
  const o = d.lop || {}, ten = chu_(o.ten, 80); if (!ten) return { ok: false, loi: "Thầy cô đặt tên lớp (vd 10A1 – Ôn thi HK1)." };
  const vao = (Array.isArray(o.hs) ? o.hs : []).slice(0, LP_MAX_HS + 20);
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const L = lpLopAll_(); let x = o.ma ? lpLop_(o.ma, gv.g) : null;
    if (o.ma && !x) return { ok: false, loi: "Không tìm thấy lớp này." };
    if (!x && L.all.filter(r => gmail_(r[1]) === gv.g && String(r[9]) !== "đã xoá").length >= LP_MAX_LOP) return { ok: false, loi: "Mỗi tài khoản tối đa " + LP_MAX_LOP + " lớp." };
    const cu = x ? x.hs : [], theoM = {}; cu.forEach(h => theoM[h.m] = h);
    let max = cu.reduce((a, h) => Math.max(a, +h.m || 0), 0);
    const moi = [], dung = {};
    vao.forEach(v => {
      const t = chu_(v && v.t, 60); if (!t) return;
      const h = { t, gh: laEmail_(gmail_(v.gh)) ? gmail_(v.gh) : "", gp: laEmail_(gmail_(v.gp)) ? gmail_(v.gp) : "" };
      const m = String(v.m || ""); if (m && theoM[m] && !dung[m]) { h.m = m; dung[m] = 1; } else { max++; h.m = String(max).padStart(2, "0"); }
      moi.push(h);
    });
    cu.forEach(h => { if (!dung[h.m]) moi.push(Object.assign({}, h, { x: 1 })); });   // em bị xoá: giữ lại (ẩn) để lịch sử bài làm không lẫn
    if (moi.filter(h => !h.x).length > LP_MAX_HS) return { ok: false, loi: "Mỗi lớp tối đa " + LP_MAX_HS + " học sinh." };
    moi.sort((a, b) => (+a.m) - (+b.m));
    const now = new Date(), json = JSON.stringify(moi);
    if (x) {
      x.s.getRange(x.row, 3, 1, 7).setValues([[ten, chu_(o.khoi, 20), chu_(o.nam, 20), json, moi.filter(h => !h.x).length, x.r[7], now]]);
    } else {
      const ids = L.all.map(r => String(r[0])); let ma = maNgauNhien_(4); while (ids.indexOf(ma) >= 0) ma = maNgauNhien_(4);
      L.s.appendRow([ma, gv.g, ten, chu_(o.khoi, 20), chu_(o.nam, 20), json, moi.filter(h => !h.x).length, now, now, ""]);
      x = { ma, r: [ma, gv.g, ten, o.khoi || "", o.nam || "", json, 0, now] };
    }
    return { ok: true, lop: lpLopRa_({ ma: x.ma, r: [x.ma, gv.g, ten, chu_(o.khoi, 20), chu_(o.nam, 20), json, 0, x.r[7] || now], hs: moi }) };
  } finally { lock.releaseLock(); }
}
function lpXoa_(d) {
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN; if (!gv.act) return LP_LOI_HAN;
  const x = lpLop_(d.ma, gv.g); if (!x) return { ok: false, loi: "Không tìm thấy lớp." };
  x.s.getRange(x.row, 10).setValue("đã xoá"); return { ok: true };
}
/* gắn 1 đề online đã tạo (của chính giáo viên) vào lớp */
function lpGan_(d) {
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN; if (!gv.act) return LP_LOI_HAN;
  const x = lpLop_(d.ma, gv.g); if (!x) return { ok: false, loi: "Không tìm thấy lớp." };
  const t = timDe_(d.id); if (!t) return { ok: false, loi: "Không tìm thấy đề (kiểm tra lại link đề)." };
  if (gmail_(t.r[7]) !== gv.g && String(d.k || "").toUpperCase() !== String(t.r[9])) return { ok: false, loi: "Đề này không phải của thầy cô (dán link QUẢN LÝ của đề để gắn)." };
  if (String(t.r[16] || "") && String(t.r[16]) !== x.ma) return { ok: false, loi: "Đề này đã giao cho lớp khác." };
  t.s.getRange(t.row, 17).setValue(x.ma); if (gmail_(t.r[7]) !== gv.g) t.s.getRange(t.row, 8).setValue(gv.g);
  return { ok: true };
}
/* ---------- báo cáo lớp: đề của lớp + mọi bài làm (theo mã học sinh) ---------- */
function lpBc_(d) {
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN;
  const x = lpLop_(d.ma, gv.g); if (!x) return { ok: false, loi: "Không tìm thấy lớp." };
  const des = rows_(hdr_(sh_("DeOnline", H_DE), H_DE), H_DE.length).map((r, i) => ({ r, i })).filter(o => String(o.r[16] || "") === x.ma).slice(-LP_MAX_DE_BC);
  const ids = {}; des.forEach(o => ids[String(o.r[0])] = 1);
  const de = des.map(o => {
    const r = o.r, t = { r, id: String(r[0]) }; let qs = [];
    try { qs = (deDay_(t).items || []).filter(q => q && q.l).map(q => ({ l: q.l, dg: String(q.dg || "").slice(0, 90), md: q.md || "" })); } catch (e) { }
    return { id: String(r[0]), k: String(r[9]), t: String(r[2]), tao: r[1] instanceof Date ? r[1].getTime() : 0, n: Number(r[4]) || 0, che: String(r[13] || "hien"), mo: String(r[15]) === "1" ? 1 : 0, lai: String(r[17] || ""), qs };
  });
  const kq = rows_(hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), H_KQ.length).filter(r => ids[String(r[1])] && String(r[14] || "")).map(r => {
    const o = dongKQ_(r); return { id: String(r[1]), ma: String(r[14]), ten: o.ten, diem: o.diem, dung: o.dung, tong: o.tong, phut: o.phut, t: o.t, st: o.st, lan: o.lan, cho: /Chờ/.test(o.tt) ? 1 : 0 };
  });
  return { ok: true, act: gv.act, lop: lpLopRa_(x), de, kq };
}
function lpChoLai_(d) {                                      // cho 1 em làm lại đề (xoá lượt đã nộp khỏi luật "mỗi mã 1 lần")
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN; if (!gv.act) return LP_LOI_HAN;
  const t = timDe_(d.id); if (!t || gmail_(t.r[7]) !== gv.g) return { ok: false, loi: "Không tìm thấy đề." };
  const ma = lpChuHoa_(d.hs).replace(/^([0-9A-Z]{4})0*(\d+)$/, (a, b, c) => b + "-" + String(+c).padStart(2, "0"));
  const ds = String(t.r[17] || "").split(/[,\s]+/).filter(Boolean); if (ds.indexOf(ma) < 0) ds.push(ma);
  t.s.getRange(t.row, 18).setValue(ds.join(",")); return { ok: true };
}
/* ---------- học sinh: kiểm tra mã trên trang làm bài ---------- */
function lpHs_(p) {
  const t = timDe_(p.id); if (!t) return { ok: false, loi: "Không tìm thấy đề." };
  const lop = lpLop_(String(t.r[16] || "")); if (!lop) return { ok: false, loi: "Đề này không giao theo lớp." };
  const h = lpTimHs_(lop, p.ma); if (!h) return { ok: false, loi: "Mã học sinh chưa đúng. Con nhập đúng mã thầy cô đã gửi (vd " + lop.ma + "-07)." };
  const ma = lpMaHs_(lop, h), lai = String(t.r[17] || "").split(/[,\s]+/).indexOf(ma) >= 0;
  const cu = rows_(hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), H_KQ.length).filter(r => String(r[1]) === t.id && String(r[14]) === ma);
  return { ok: true, ma, ten: h.t, da: cu.length && !lai ? 1 : 0, lan: cu.length ? String(cu[cu.length - 1][10]) : "" };
}
/* gọi trong nopBai_: đề giao theo lớp → bắt buộc mã hợp lệ, tên/Gmail lấy từ danh sách lớp, mỗi mã 1 lần (trừ khi được cho làm lại) */
function lpNop_(t, d, lan) {
  const maLop = String(t.r[16] || ""); if (!maLop) return null;
  const lop = lpLop_(maLop); if (!lop) return null;
  const h = lpTimHs_(lop, d.ma); if (!h) return { loi: "Mã học sinh chưa đúng – con kiểm tra lại mã thầy cô đã gửi nhé." };
  const ma = lpMaHs_(lop, h), lai = String(t.r[17] || "").split(/[,\s]+/).filter(Boolean);
  const cu = rows_(hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), H_KQ.length).filter(r => String(r[1]) === t.id && String(r[14]) === ma && String(r[10]) !== lan);
  if (cu.length && lai.indexOf(ma) < 0) return { loi: "Con đã nộp đề này rồi (mỗi mã học sinh làm 1 lần). Muốn làm lại, con nhờ thầy cô bấm \"Cho làm lại\" nhé.", lan: String(cu[cu.length - 1][10]) };
  return { ma, h, lop, boLai: cu.length && lai.indexOf(ma) >= 0 };
}
function lpSauNop_(t, lp, kq, lan) {                           // sau khi lưu bài: bỏ quyền làm lại đã dùng + xếp thư kết quả
  if (lp.boLai) { const ds = String(t.r[17] || "").split(/[,\s]+/).filter(x => x && x !== lp.ma); t.s.getRange(t.row, 18).setValue(ds.join(",")); }
  if (kq.cho) return;                                          // còn chờ tự chấm tự luận → xếp thư khi chấm xong
  const gv = gmail_(t.r[7]), c = lpThuDong_(gv); if (!c || String(c.r[2]) !== "1" || String(c.r[3]) === "0") return;
  const to = lp.h.gh || "", cc = String(c.r[4]) === "0" ? "" : (lp.h.gp || ""); if (!to && !cc) return;
  const q = hdr_(sh_("HangThu", H_HT), H_HT);
  if (rows_(q, H_HT.length).some(r => String(r[3]) === "kq" && String(r[14]) === lan && String(r[12]) === t.id)) return;   // đã xếp thư cho lượt này
  const html = lpThuKQ_(t, lp, kq, lan, String(c.r[6] || "") || String(t.r[5] || ""));
  q.appendRow(["T" + Date.now().toString(36).toUpperCase() + maNgauNhien_(3), new Date(), gv, "kq", to || cc, to ? cc : "",
    chu_("[Kết quả] " + String(t.r[2]) + " – " + lp.h.t + ": " + String(kq.diem).replace(".", ",") + "/10", 200), html, "chờ", "", "", "", t.id, lp.ma, lan]);
}
const lpE_ = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lpD_ = x => String(Math.round(x * 100) / 100).replace(".", ",");
function lpThuKQ_(t, lp, kq, lan, gvTen) {
  const giu = giuDA_(t), de = (() => { try { return deDay_(t); } catch (e) { return { items: [] }; } })();
  const qs = (de.items || []).filter(q => q && q.l), st = kq.st || [], TL = { TN: "Trắc nghiệm", DS: "Đúng – sai", TLN: "Trả lời ngắn", TL: "Tự luận" };
  const loai = {}; qs.forEach((q, i) => { const o = loai[q.l] = loai[q.l] || { n: 0, ok: 0 }; o.n++; if (st[i] === "ok") o.ok++; });
  const sai = []; qs.forEach((q, i) => { if (st[i] && st[i] !== "ok") sai.push("Câu " + (i + 1) + (q.dg ? " – " + q.dg : "")); });
  const ls = rows_(hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), H_KQ.length).filter(r => String(r[14]) === lp.ma).slice(-7);
  const link = LP_WEB + "/app/lam/#" + t.id + "!" + lan, mau = kq.diem >= 8 ? "#1a7f37" : kq.diem >= 5 ? "#b8860b" : "#c00000";
  const nx = kq.diem >= 9 ? "Xuất sắc! Con giữ vững phong độ nhé." : kq.diem >= 8 ? "Rất tốt! Con xem lại vài câu sai để lần sau đạt điểm tối đa." : kq.diem >= 6.5 ? "Khá. Con dành thời gian làm lại các câu sai để chắc kiến thức." : kq.diem >= 5 ? "Đạt yêu cầu nhưng còn hổng kiến thức – con xem kỹ lời giải các câu sai nhé." : "Con cần ôn lại phần này – hãy xem lời giải từng câu và hỏi thầy cô chỗ chưa hiểu.";
  return '<div style="font:15px/1.6 Arial,sans-serif;color:#0b1f3a;max-width:640px;margin:auto;border:3px double #c9a227;border-radius:14px;overflow:hidden">'
    + '<div style="background:#0b1f3a;color:#f1d27a;padding:14px 18px"><div style="font-size:12px;letter-spacing:2px;color:#cfd7e6">KẾT QUẢ BÀI LÀM · LỚP ' + lpE_(String(lp.lop.r[2]).toUpperCase()) + '</div><div style="font-size:19px;font-weight:bold">' + lpE_(t.r[2]) + '</div></div>'
    + '<div style="padding:16px 18px"><p style="margin:0 0 6px">Học sinh: <b>' + lpE_(lp.h.t) + '</b> (mã ' + lpE_(lp.ma) + ')</p>'
    + '<p style="margin:0 0 10px;font-size:34px;font-weight:bold;color:' + mau + '">' + lpD_(kq.diem) + '<span style="font-size:16px;color:#5d6678">/10</span> <span style="font-size:15px;color:#0b1f3a">· đúng ' + kq.dung + '/' + kq.tong + ' câu</span></p>'
    + (giu ? '<p style="background:#fbf7ee;border-left:4px solid #c9a227;padding:8px 12px">🔒 Đây là bài kiểm tra: đáp án và lời giải sẽ mở khi thầy cô cho phép – khi đó con mở lại link bên dưới để xem.</p>'
      : '<table style="border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:14px"><tr style="background:#eaf1fb"><th style="text-align:left;padding:6px;border:1px solid #d5dbe6">Loại câu</th><th style="padding:6px;border:1px solid #d5dbe6">Đúng / tổng</th></tr>'
        + Object.keys(loai).map(l => '<tr><td style="padding:6px;border:1px solid #d5dbe6">' + (TL[l] || l) + '</td><td style="text-align:center;padding:6px;border:1px solid #d5dbe6">' + loai[l].ok + ' / ' + loai[l].n + '</td></tr>').join("") + '</table>'
        + (sai.length ? '<p style="margin:6px 0 2px"><b>Câu cần xem lại:</b></p><ul style="margin:0 0 10px;padding-left:20px;font-size:14px">' + sai.slice(0, 15).map(s => '<li>' + lpE_(s) + '</li>').join("") + (sai.length > 15 ? '<li>… và ' + (sai.length - 15) + ' câu nữa</li>' : '') + '</ul>' : '<p>🎉 Con làm đúng tất cả các câu!</p>'))
    + '<p style="margin:8px 0"><b>Nhận xét:</b> ' + nx + '</p>'
    + (ls.length > 1 ? '<p style="margin:10px 0 4px"><b>Các bài gần đây của con:</b></p><table style="border-collapse:collapse;width:100%;font-size:13.5px">' + ls.map(r => '<tr><td style="padding:5px;border:1px solid #e6dcc2">' + lpE_(String(r[2]).slice(0, 70)) + '</td><td style="padding:5px;border:1px solid #e6dcc2;text-align:center;font-weight:bold">' + lpD_(Number(r[4]) || 0) + '</td></tr>').join("") + '</table>' : '')
    + '<p style="margin:16px 0"><a href="' + link + '" style="background:#c9a227;color:#0b1f3a;padding:11px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Xem lại bài làm' + (giu ? '' : ' và lời giải') + '</a></p>'
    + '<p style="margin:0;color:#5d6678;font-size:13px">' + lpE_(gvTen || "Thầy/cô") + ' · thư gửi tự động từ Gmail của giáo viên qua Khu vực lớp học – App Giáo viên Toán (toanthayphung.vn)</p></div></div>';
}
/* ---------- thư tự động: cài đặt của giáo viên ---------- */
function lpThuDong_(g) { const s = hdr_(sh_("ThuGV", H_THUGV), H_THUGV), all = rows_(s, H_THUGV.length), i = all.findIndex(r => gmail_(r[0]) === g); return i < 0 ? null : { s, row: i + 2, r: all[i] }; }
function lpThuRa_(c) {
  if (!c) return { kh: 0 };
  const cho = rows_(hdr_(sh_("HangThu", H_HT), H_HT), H_HT.length).filter(r => gmail_(r[2]) === gmail_(c.r[0]) && /^(chờ|đang gửi)$/.test(String(r[8]))).length;
  return { kh: 1, khoa: String(c.r[1]), bat: String(c.r[2]) === "1" ? 1 : 0, gui_kq: String(c.r[3]) === "0" ? 0 : 1, cc_ph: String(c.r[4]) === "0" ? 0 : 1, gui_mo_da: String(c.r[5]) === "1" ? 1 : 0,
    ten: String(c.r[6] || ""), kiem: c.r[8] instanceof Date ? c.r[8].getTime() : 0, gui: String(c.r[9] || ""), quota: c.r[10] === "" ? null : Number(c.r[10]), da: Number(c.r[11]) || 0, cho, mau: LP_MAU_THU };
}
function lpThuKh_(d) {                                       // lấy / tạo MÃ KÍCH HOẠT thư tự động
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN;
  let c = lpThuDong_(gv.g);
  if (!c) { if (!gv.act) return LP_LOI_HAN; const s = hdr_(sh_("ThuGV", H_THUGV), H_THUGV); s.appendRow([gv.g, maNgauNhien_(10), "0", "1", "1", "0", "", new Date(), "", "", "", 0]); c = lpThuDong_(gv.g); }
  return { ok: true, thu: lpThuRa_(c) };
}
function lpThuCd_(d) {                                       // đổi cài đặt: gửi kết quả / CC phụ huynh / thư mở đáp án / tên người gửi / tạm tắt
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN;
  const c = lpThuDong_(gv.g); if (!c) return { ok: false, loi: "Thầy cô lấy mã kích hoạt trước." };
  const b = v => v ? "1" : "0";
  c.s.getRange(c.row, 4, 1, 4).setValues([[b(d.gui_kq), b(d.cc_ph), b(d.gui_mo_da), chu_(d.ten, 80)]]);
  if (d.tat) c.s.getRange(c.row, 3).setValue("0");
  if (d.doiKhoa) c.s.getRange(c.row, 2, 1, 2).setValues([[maNgauNhien_(10), "0"]]);
  return { ok: true, thu: lpThuRa_(lpThuDong_(gv.g)) };
}
function lpThuKhoa_(k) { k = lpChuHoa_(k); if (k.length < 8) return null; const s = hdr_(sh_("ThuGV", H_THUGV), H_THUGV), all = rows_(s, H_THUGV.length), i = all.findIndex(r => String(r[1]) === k); return i < 0 ? null : { s, row: i + 2, r: all[i] }; }
/* các lệnh dưới đây do bản sao Sheet "Thư tự động" của GIÁO VIÊN gọi (MauThuGV.gs) */
function lpThuOn_(d) {
  const c = lpThuKhoa_(d.k); if (!c) { Utilities.sleep(800); return { ok: false, loi: "Mã kích hoạt không đúng (lấy ở App Giáo viên → Lớp học của tôi → Thư tự động)." }; }
  c.s.getRange(c.row, 3).setValue("1"); c.s.getRange(c.row, 9, 1, 3).setValues([[new Date(), gmail_(d.g), d.quota == null ? "" : Number(d.quota) || 0]]);
  return { ok: true, gv: gmail_(c.r[0]), ten: String(c.r[6] || "") };
}
function lpThuLay_(d) {
  const c = lpThuKhoa_(d.k); if (!c) return { ok: false, loi: "Mã kích hoạt không đúng hoặc đã đổi – thầy cô kích hoạt lại." };
  c.s.getRange(c.row, 9, 1, 3).setValues([[new Date(), gmail_(d.g) || c.r[9], d.quota == null ? "" : Number(d.quota) || 0]]);
  if (String(c.r[2]) !== "1") return { ok: true, tat: 1, thu: [] };
  const gv = gmail_(c.r[0]), toi = Math.max(0, Math.min(40, (Number(d.quota) || 0) - 2)); if (!toi) return { ok: true, thu: [] };
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const q = hdr_(sh_("HangThu", H_HT), H_HT), all = rows_(q, H_HT.length), now = Date.now(), ra = [];
    all.forEach((r, i) => {
      if (ra.length >= toi || gmail_(r[2]) !== gv) return;
      const tt = String(r[8]), lay = r[9] instanceof Date ? r[9].getTime() : 0;
      if (!(tt === "chờ" || (tt === "đang gửi" && now - lay > 30 * 60000))) return;
      const ng = String(r[5] || "").split(",").filter(Boolean).length + 1; if (ra.reduce((a, x) => a + x.ng, 0) + ng > toi) return;
      q.getRange(i + 2, 9, 1, 2).setValues([["đang gửi", new Date()]]);
      ra.push({ id: String(r[0]), to: String(r[4]), cc: String(r[5] || ""), su: String(r[6]), html: String(r[7]), ng });
    });
    const ten = String(c.r[6] || "") || "Thầy/cô";
    return { ok: true, ten, thu: ra.map(x => ({ id: x.id, to: x.to, cc: x.cc, su: x.su, html: x.html })) };
  } finally { lock.releaseLock(); }
}
function lpThuXong_(d) {
  const c = lpThuKhoa_(d.k); if (!c) return { ok: false };
  const ok = {}, loi = {}; (d.ok || []).slice(0, 60).forEach(x => ok[String(x)] = 1); (d.loi || []).slice(0, 60).forEach(x => { if (x && x.id) loi[String(x.id)] = String(x.e || "lỗi").slice(0, 200); });
  const q = hdr_(sh_("HangThu", H_HT), H_HT), all = rows_(q, H_HT.length), gv = gmail_(c.r[0]); let n = 0;
  all.forEach((r, i) => {
    const id = String(r[0]); if (gmail_(r[2]) !== gv) return;
    if (ok[id]) { q.getRange(i + 2, 9).setValue("đã gửi"); q.getRange(i + 2, 11).setValue(new Date()); q.getRange(i + 2, 8).setValue(""); n++; }   // gửi xong: xoá nội dung cho nhẹ Sheet
    else if (loi[id]) { q.getRange(i + 2, 9).setValue(/quota|limit|vượt|hạn mức|Service invoked too many/i.test(loi[id]) ? "chờ" : "lỗi"); q.getRange(i + 2, 12).setValue(loi[id]); }
  });
  c.s.getRange(c.row, 12).setValue((Number(c.r[11]) || 0) + n); if (d.quota != null) c.s.getRange(c.row, 11).setValue(Number(d.quota) || 0);
  return { ok: true, n };
}
/* giáo viên tự gửi (báo cáo cá nhân cho phụ huynh, nhắc nộp bài…) – xếp vào hàng thư của chính giáo viên */
function lpGui_(d) {
  const gv = lpGv_(d); if (!gv) return LP_LOI_DN;
  const c = lpThuDong_(gv.g); if (!c || String(c.r[2]) !== "1") return { ok: false, chuaKh: true, loi: "Thầy cô chưa kích hoạt thư tự động (thẻ ✉️ Thư tự động)." };
  const q = hdr_(sh_("HangThu", H_HT), H_HT); let n = 0;
  (Array.isArray(d.thu) ? d.thu : []).slice(0, LP_MAX_HS).forEach(m => {
    const to = gmail_(m.to), cc = String(m.cc || "").split(/[,;\s]+/).map(gmail_).filter(laEmail_).slice(0, 3).join(",");
    if (!laEmail_(to)) return; const html = String(m.html || "").slice(0, 45000); if (!html) return;
    q.appendRow(["T" + Date.now().toString(36).toUpperCase() + maNgauNhien_(3), new Date(), gv.g, chu_(m.loai || "bc", 10), to, cc, chu_(m.su, 200), html, "chờ", "", "", "", chu_(m.id, 12), chu_(m.ma, 12), ""]); n++;
  });
  return { ok: true, n, thu: lpThuRa_(lpThuDong_(gv.g)) };
}
/* giáo viên mở đáp án đề giao theo lớp → (nếu bật) xếp thư báo từng em (không CC phụ huynh) */
function lpMoDa_(t) {
  if (!String(t.r[16] || "")) return; const gv = gmail_(t.r[7]), c = lpThuDong_(gv); if (!c || String(c.r[2]) !== "1" || String(c.r[5]) !== "1") return;
  const lop = lpLop_(String(t.r[16])); if (!lop) return;
  const q = hdr_(sh_("HangThu", H_HT), H_HT), da = {}; rows_(q, H_HT.length).forEach(r => { if (String(r[3]) === "mo" && String(r[12]) === t.id) da[String(r[13])] = 1; });
  const moi = {}; rows_(hdr_(sh_("KetQuaOnline", H_KQ), H_KQ), H_KQ.length).forEach(r => { if (String(r[1]) === t.id && String(r[14])) moi[String(r[14])] = String(r[10]); });
  Object.keys(moi).forEach(ma => {
    if (da[ma]) return; const h = lpTimHs_(lop, ma); if (!h || !h.gh) return;
    const link = LP_WEB + "/app/lam/#" + t.id + "!" + moi[ma];
    q.appendRow(["T" + Date.now().toString(36).toUpperCase() + maNgauNhien_(3), new Date(), gv, "mo", h.gh, "", chu_("[Đáp án] " + String(t.r[2]), 200),
      '<div style="font:15px/1.6 Arial,sans-serif;color:#0b1f3a"><p>Chào ' + lpE_(h.t) + ',</p><p>Thầy/cô đã mở <b>đáp án và lời giải chi tiết</b> đề "<b>' + lpE_(t.r[2]) + '</b>".</p><p><a href="' + link + '" style="background:#c9a227;color:#0b1f3a;padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:bold">Xem lại bài làm và lời giải</a></p><p style="color:#5d6678;font-size:13px">' + lpE_(String(c.r[6] || "") || String(t.r[5] || "") || "Thầy/cô") + ' · Khu vực lớp học – App Giáo viên Toán</p></div>',
      "chờ", "", "", "", t.id, ma, moi[ma]]);
  });
}
function lpLenh_(d) {
  const f = { lp_ds: lpDs_, lp_luu: lpLuu_, lp_xoa: lpXoa_, lp_gan: lpGan_, lp_bc: lpBc_, lp_cholai: lpChoLai_, lp_thu_kh: lpThuKh_, lp_thu_cd: lpThuCd_,
    lp_gui: lpGui_, lp_thu_on: lpThuOn_, lp_thu: lpThuLay_, lp_thu_xong: lpThuXong_ }[String(d.a)];
  return f ? f(d) : { ok: false, loi: "Yêu cầu không hợp lệ." };
}

/* =====================================================================
   BẢN 306 – ĐỌC ĐỀ BẤT KỲ (ảnh chụp, PDF, Word không chuẩn…) BẰNG GEMINI → câu hỏi có cấu trúc cho thẻ "Dành riêng cho Thầy/cô"
   Bản 314: tắt "suy nghĩ" của Gemini khi chép trang + app gửi nhiều trang cùng lúc → nhanh gấp nhiều lần.
   Bản 316: chia trang cho nhiều mẫu Gemini (mỗi mẫu một hạn mức riêng), mẫu hết lượt thì bỏ qua ngay không chờ.
   Gói Gemini MIỄN PHÍ chỉ ~10 lượt/phút mỗi mẫu – bật trả phí (Tier 1, ~1.000 lượt/phút) là đọc 8 trang cùng lúc.
   • App gửi TỪNG TRANG (ảnh JPEG) + ngữ cảnh trang trước; Gemini trả JSON: câu hỏi (LaTeX $…$), phương án, đáp án có sẵn trong đề,
     lời giải, khung hình vẽ (toạ độ 0–1000) để app cắt hình đúng chỗ.
   • Thành viên App (kể cả dùng thử 1 tuần); mỗi Gmail tối đa AIDOC_NGAY trang / ngày (admin không giới hạn).
   • chuyen_pdf: file .doc/.rtf/.odt/.ppt/.pptx… → Google Drive đổi sang PDF (xong xoá file tạm) để app đọc tiếp như PDF.
   ===================================================================== */
const AIDOC_NGAY = 120;
function aiDocNhac_(d) {
  let nc = {}; try { nc = JSON.parse(String(d.nc || "{}")) || {}; } catch (e) { }
  return [
    "Bạn là chuyên gia số hoá đề thi / tài liệu Toán Việt Nam (lớp 6–12). Ảnh là TRANG " + (Number(d.trang) || 1) + "/" + (Number(d.tong) || 1) + " của một tài liệu.",
    nc.khu ? "Ngữ cảnh trang trước: đang ở " + (nc.khu === "lg" ? "phần LỜI GIẢI / HƯỚNG DẪN GIẢI" : "phần ĐỀ BÀI") + (nc.phan ? ", phần " + nc.phan : "") + (nc.so ? ", câu cuối là câu " + nc.so : "") + "." : "",
    "Nhiệm vụ: chép lại CHÍNH XÁC, ĐẦY ĐỦ từng câu hỏi trên trang (không tóm tắt, không sửa số liệu, không bỏ chữ). Bỏ qua tiêu đề trang, chân trang, số trang, logo, hình mờ, quảng cáo, thông tin người soạn (GV, FB, GVSB, GVPB…).",
    "Công thức toán viết bằng LaTeX đặt trong $…$ (ví dụ $\\dfrac{1}{2}$, $\\sqrt{x}$, $x^2$, $\\vec{u}$, $\\left(\\dfrac{a}{b}\\right)$). Dùng \\dfrac cho phân số. Bảng (kể cả bảng biến thiên đơn giản) viết bằng $\\begin{array}…\\end{array}$; bảng phức tạp coi như hình vẽ. Không dùng Markdown, không dùng **.",
    "Mỗi câu: \"phan\" = I/II/III/IV theo đề (đề TN THPT: I trắc nghiệm, II đúng sai, III trả lời ngắn, IV tự luận; đề không chia phần thì để \"\"), \"so\" = số thứ tự câu ghi trong đề (số nguyên),",
    "\"loai\": TN (4 phương án A,B,C,D) | DS (4 ý a,b,c,d chọn Đúng/Sai) | TLN (trả lời ngắn bằng 1 số) | TL (tự luận / bài nhiều ý),",
    "\"nd\" = đề bài (không gồm chữ \"Câu 1.\"), \"op\" = mảng 4 phương án (TN) hoặc 4 ý a–d (DS), KHÔNG kèm \"A.\" \"a)\" ở đầu; tự luận nhiều ý a), b) thì để cả trong nd.",
    "\"da\" = đáp án CHỈ KHI tài liệu có ghi (phương án gạch chân / tô màu / in đậm khác thường, dòng \"Chọn B\", \"Đáp án: …\", bảng đáp án): TN = một chữ A–D; DS = 4 ký tự Đ/S theo a,b,c,d (ví dụ \"ĐSĐS\"); TLN = số (dấu phẩy thập phân). Tài liệu không ghi thì để \"\" – TUYỆT ĐỐI không tự giải để điền.",
    "\"lg\" = lời giải / hướng dẫn giải nếu có ngay trên trang (giữ nguyên các bước, mỗi bước 1 dòng, bỏ dòng \"Chọn B\"). \"md\" = mức độ nếu đề ghi (NB/TH/VD/VDC) không thì \"\".",
    "\"hinh\" = các khung hình vẽ / đồ thị / bảng biến thiên phức tạp thuộc đề bài của câu, dạng [ymin, xmin, ymax, xmax] theo thang 0–1000 của ảnh, khung bao TRỌN hình và nhãn chữ của hình nhưng không lấn sang chữ của đề; \"hinh_lg\" = khung hình nằm trong lời giải.",
    "Nếu đầu trang là PHẦN TIẾP của một câu ở trang trước (không có chữ \"Câu …\" mở đầu) thì đưa phần đó thành 1 phần tử có \"tiep\": true (so để null).",
    "Nếu trang thuộc phần HƯỚNG DẪN GIẢI / ĐÁP ÁN riêng cuối tài liệu (câu được nhắc lại kèm lời giải) thì KHÔNG đưa vào \"cau\" mà đưa vào \"loi_giai\": [{\"phan\",\"so\",\"da\",\"lg\",\"hinh_lg\"}]. Bảng đáp án dạng lưới thì đưa vào \"bang_da\": [{\"phan\",\"so\",\"da\"}].",
    "Trả về DUY NHẤT JSON: {\"tieu_de\": \"tên đề nếu thấy ở trang này\", \"lop\": \"số lớp nếu thấy\", \"cau\": [...], \"loi_giai\": [...], \"bang_da\": [...], \"khu_cuoi\": \"de\" hoặc \"lg\" (trang kết thúc ở phần nào), \"phan_cuoi\": \"…\"}."
  ].filter(Boolean).join("\n");
}
/* BẢN 341 – ĐỌC MA TRẬN / BẢN ĐẶC TẢ TỪ PDF, ẢNH CHỤP (mục Đề thi → "Soạn đề theo ma trận + bản đặc tả của thầy cô")
   App gửi từng trang (d.kieu = "mt") → Gemini chép MỌI BẢNG thành HTML (giữ rowspan/colspan) → app nhận diện ma trận như file Word. */
function aiMtNhac_(d) {
  return [
    "Bạn là chuyên gia số hoá văn bản giáo dục Việt Nam. Ảnh là TRANG " + (Number(d.trang) || 1) + "/" + (Number(d.tong) || 1) + " của file MA TRẬN và/hoặc BẢN ĐẶC TẢ đề kiểm tra môn Toán.",
    "Nhiệm vụ: chép lại CHÍNH XÁC, ĐẦY ĐỦ mọi BẢNG trên trang thành HTML: <table><tr><td>…</td></tr></table>. Giữ đúng cấu trúc ô gộp bằng rowspan / colspan (ô gộp chỉ ghi 1 lần), đúng thứ tự hàng, cột; không thêm, bớt, đổi chữ hay số; ô trống để <td></td>.",
    "Trong ô: xuống dòng dùng <br>; mỗi gạch đầu dòng (–, -, +, •) bắt đầu một dòng mới và giữ nguyên dấu gạch; chữ \"Nhận biết:\", \"Thông hiểu:\", \"Vận dụng:\", \"Vận dụng cao:\" giữ nguyên, mỗi chữ một dòng riêng. Công thức toán viết LaTeX trong $…$. Không dùng thẻ nào khác ngoài table, tr, td, th, br.",
    "Ô ghi số câu: chép đúng như trong ảnh (ví dụ 2 · Câu 1,2 · C3 · 1a,b · TN1 · C2d, Câu 5). Ô có nhiều dòng thì giữ <br> giữa các dòng. Không tự tính tổng, không đổi \"1,2\" thành số thập phân.",
    "Chép ĐỦ mọi hàng tiêu đề (vd hàng \"Mức độ nhận thức\", hàng \"DT1 | DT2 | DT3\" hoặc \"Phần I | Phần II\", hàng \"Biết | Hiểu | VD\") và các hàng \"Tổng\", \"Tỉ lệ\" ở cuối bảng.",
    "Nếu bảng ở ĐẦU trang là phần tiếp của bảng ở trang trước (không có hàng tiêu đề) thì vẫn chép, đặt \"tiep\": true.",
    "\"van_ban\" = các dòng chữ NGOÀI bảng trên trang (tiêu đề như MA TRẬN ĐỀ KIỂM TRA…, BẢN ĐẶC TẢ…, MÔN, KHỐI/LỚP, THỜI GIAN LÀM BÀI, NĂM HỌC), mỗi dòng cách nhau \\n; bỏ logo, số trang.",
    "Trả về DUY NHẤT JSON: {\"van_ban\": \"…\", \"lop\": \"số lớp nếu thấy\", \"bang\": [{\"html\": \"<table>…</table>\", \"tiep\": false}]}. Trang không có bảng thì \"bang\": []."
  ].join("\n");
}
function aiDoc_(d) {
  const g = gmail_(d.email);
  if (!tvPhien_(g, d.tk, d.may)) return { ok: false, het: true, loi: "Đọc file ảnh / PDF bằng AI dành cho thành viên App (kể cả dùng thử 1 tuần) – thầy cô đăng nhập hoặc bấm Đăng ký để dùng thử nhé." };
  const key = aiKhoa_(); if (!key) return { ok: false, loi: "Máy chủ chưa gắn khoá Gemini." };
  const anh = String(d.anh || "").replace(/^data:image\/[\w+.-]+;base64,/, "");
  if (anh.length < 500) return { ok: false, loi: "Trang trống." }; if (anh.length > 9e6) return { ok: false, loi: "Trang quá lớn." };
  const c = CacheService.getScriptCache(), kn = "aidoc_" + Utilities.formatDate(new Date(), TZ, "yyyyMMdd") + "_" + g, dem = Number(c.get(kn) || 0);
  if (g !== ADMIN_GM && dem >= AIDOC_NGAY) return { ok: false, loi: "Hôm nay tài khoản này đã đọc " + AIDOC_NGAY + " trang bằng AI – mai thầy cô dùng tiếp nhé." };
  const noiDung = [{ role: "user", parts: [{ text: d.kieu === "mt" ? aiMtNhac_(d) : aiDocNhac_(d) }, { inline_data: { mime_type: /^iVBOR/.test(anh) ? "image/png" : "image/jpeg", data: anh } }] }];
  // bản 314: TẮT / GIẢM "suy nghĩ" của Gemini khi chép đề (việc chép không cần suy luận) → mỗi trang nhanh gấp 3–5 lần.
  // Gemini 2.5: thinkingBudget 0 · Gemini 3 trở lên: thinkingLevel "minimal" (mẫu không nhận thì tự thử "low", rồi bỏ hẳn tuỳ chọn).
  const bodyCua = (m, muc) => {
    const gc = { temperature: 0.1, responseMimeType: "application/json", maxOutputTokens: 32768 };
    if (muc < 2) { const v = (/gemini-(\d+)/.exec(m) || [])[1]; if (/gemini-2\.5/.test(m)) gc.thinkingConfig = { thinkingBudget: 0 };
      else if (+v >= 3 || /latest/.test(m)) gc.thinkingConfig = { thinkingLevel: muc ? "low" : "minimal" }; }
    return JSON.stringify({ contents: noiDung, generationConfig: gc });
  };
  // bản 316: CHIA TRANG CHO NHIỀU MẪU GEMINI (mỗi mẫu có hạn mức lượt/phút riêng) – trang 1 mẫu 1, trang 2 mẫu 2…;
  // mẫu vừa báo hết lượt (429) được "để nguội" 40 giây, các trang khác bỏ qua mẫu đó ngay, không chờ.
  const xoay = a => { const k = ((Number(d.trang) || 1) - 1) % (a.length || 1); return a.slice(k).concat(a.slice(0, k)); };
  const nguoi = m => c.get("ai_nong_" + m.replace(/[^\w.-]/g, "")), datNong = m => c.put("ai_nong_" + m.replace(/[^\w.-]/g, ""), "1", 40);
  // bản 319: NHẬT KÝ từng lần gọi (tab "NhatKyAI": mẫu, mã trả về, số giây) để biết chính xác chậm ở đâu;
  // 429 vì HẾT LƯỢT TRONG NGÀY (gói miễn phí) → để nguội mẫu đó 3 giờ và báo rõ, không để app chờ mãi.
  const t0 = Date.now(), vet = [];
  const ghiNk = (kq, mau) => { try { const sh = sh_("NhatKyAI", ["thoi_gian", "gmail", "trang", "tong", "mau_dung", "giay", "ket_qua", "chi_tiet", "kb_anh"]);
    sh.appendRow([new Date(), g, Number(d.trang) || 0, Number(d.tong) || 0, mau || "", Math.round((Date.now() - t0) / 100) / 10, kq, vet.join(" · ").slice(0, 1500), Math.round(anh.length * 0.75 / 1024)]); } catch (e) { } };
  const datNgay = m => c.put("ai_nong_" + m.replace(/[^\w.-]/g, ""), "1", 10800);
  let loiCuoi = "", ds = aiMau_(key), hetNgay = 0;
  for (let lan = 0; lan < 2; lan++) {
    const ds2 = xoay(ds.filter(m => !nguoi(m))); if (!ds2.length) { loiCuoi = "Gemini đang quá tải lượt (429)"; break; }
    for (const m of ds2) {
      let r, code = 0, txt = ""; const t1 = Date.now();
      for (let muc = 0; muc < 3; muc++) {
        try { r = UrlFetchApp.fetch(AI_GOC + "models/" + m + ":generateContent", { method: "post", contentType: "application/json", headers: { "x-goog-api-key": key }, payload: bodyCua(m, muc), muteHttpExceptions: true }); }
        catch (e) { r = null; loiCuoi = String(e.message || e); break; }
        code = r.getResponseCode(); txt = r.getContentText();
        if (!(code === 400 && /thinking/i.test(txt))) break;          // mẫu không hỗ trợ mức suy nghĩ này → thử mức kế tiếp
      }
      if (!r) { vet.push(m + ":lỗi mạng"); continue; }
      vet.push(m + ":" + code + "(" + Math.round((Date.now() - t1) / 100) / 10 + "s)" + (code !== 200 ? " " + txt.replace(/\s+/g, " ").slice(0, 140) : ""));
      if (code === 200) {
        let s = ""; try { const j = JSON.parse(txt); s = ((((j.candidates || [])[0] || {}).content || {}).parts || []).filter(p => !p.thought).map(p => p.text || "").join(""); } catch (e) { }
        s = s.replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
        let o = null; try { o = JSON.parse(s); } catch (e) { const k = s.indexOf("{"), k2 = s.lastIndexOf("}"); if (k >= 0 && k2 > k) try { o = JSON.parse(s.slice(k, k2 + 1)); } catch (er) { } }
        if (!o) { loiCuoi = "AI trả về chưa đúng dạng"; continue; }
        c.put(kn, String(dem + 1), 86400);
        if (Number(d.trang) === 1) try { sh_("NhatKyApp", H_LOG).appendRow([new Date(), /^M[A-Z0-9]{6,10}$/.test(String(d.may || "")) ? String(d.may) : "?", g, "", "", "", "AI đọc " + (d.kieu === "mt" ? "ma trận / đặc tả" : "file đề"), chu_(String(d.ten || ""), 150) + " (" + (Number(d.tong) || 1) + " trang)", d.kieu === "mt" ? "Đề thi theo ma trận" : "Dành riêng cho Thầy/cô", "web"]); } catch (e) { }
        ghiNk("OK", m);
        return { ok: true, mau: m, giay: Math.round((Date.now() - t0) / 100) / 10, kq: o, con: g === ADMIN_GM ? null : AIDOC_NGAY - dem - 1 };
      }
      if (code === 429) { loiCuoi = "Gemini đang quá tải lượt (429)"; if (/per ?day|PerDay|daily/i.test(txt)) { datNgay(m); hetNgay++; } else datNong(m); continue; }
      if (code === 401 || code === 403) { loiCuoi = "Khoá Gemini chưa dùng được (mã " + code + ")"; if (/API_KEY_INVALID|PERMISSION_DENIED|SERVICE_DISABLED/.test(txt)) break; continue; }
      loiCuoi = "Mẫu " + m + " lỗi " + code + ": " + txt.slice(0, 160);
    }
    ds = aiMau_(key, true);
  }
  ghiNk(hetNgay ? "HẾT LƯỢT NGÀY" : /429/.test(loiCuoi) ? "QUÁ TẢI" : "LỖI", "");
  if (hetNgay && !ds.some(m => !nguoi(m))) return { ok: false, hetNgay: true, loi: "Khoá Gemini (gói miễn phí) đã hết lượt đọc hôm nay. Thầy Phùng bật thanh toán cho khoá Gemini là đọc ngay, không giới hạn." };
  return { ok: false, quaTai: /429/.test(loiCuoi), loi: /429/.test(loiCuoi) ? "AI đang quá nhiều người dùng – thầy cô đợi 1 phút rồi bấm đọc lại nhé." : "Chưa đọc được trang này. " + loiCuoi };
}
/* .doc / .rtf / .odt / .ppt / .pptx / .odp … → PDF qua Google Drive (file tạm, xoá ngay) */
function chuyenPdf_(d) {
  const g = gmail_(d.email); if (!tvPhien_(g, d.tk, d.may)) return { ok: false, het: true, loi: "Tính năng dành cho thành viên App (kể cả dùng thử)." };
  const b64 = String(d.f || ""); if (b64.length < 100 || b64.length > 28e6) return { ok: false, loi: "File trống hoặc quá lớn (tối đa ~20 MB)." };
  const ten = String(d.ten || "file").slice(0, 120), duoi = (ten.match(/\.(\w{2,5})$/) || ["", ""])[1].toLowerCase();
  const RA = { pdf: "application/pdf", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }, ra = RA[d.ra] ? d.ra : "pdf";   // bản 341
  const goc = { xls: "application/vnd.ms-excel", ods: "application/vnd.oasis.opendocument.spreadsheet", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", rtf: "application/rtf", odt: "application/vnd.oasis.opendocument.text", txt: "text/plain",
    ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", odp: "application/vnd.oasis.opendocument.presentation" }[duoi];
  if (!goc) return { ok: false, loi: "Chưa hỗ trợ đổi file ." + duoi + " – thầy cô lưu thành PDF rồi tải lên nhé." };
  const dich = /^(ppt|pptx|odp)$/.test(duoi) ? "application/vnd.google-apps.presentation" : /^(xls|ods)$/.test(duoi) ? "application/vnd.google-apps.spreadsheet" : "application/vnd.google-apps.document";
  if (ra === "xlsx" && !/^(xls|ods)$/.test(duoi) || ra === "docx" && /^(xls|ods|ppt|pptx|odp)$/.test(duoi)) return { ok: false, loi: "Không đổi được ." + duoi + " sang ." + ra + "." };
  const tok = ScriptApp.getOAuthToken(), bd = "tp" + Date.now();
  const payload = Utilities.newBlob("--" + bd + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify({ name: "tam_" + ten, mimeType: dich }) + "\r\n--" + bd + "\r\nContent-Type: " + goc + "\r\n\r\n").getBytes()
    .concat(Utilities.base64Decode(b64)).concat(Utilities.newBlob("\r\n--" + bd + "--").getBytes());
  const up = UrlFetchApp.fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id", { method: "post", contentType: "multipart/related; boundary=" + bd, payload, headers: { Authorization: "Bearer " + tok }, muteHttpExceptions: true });
  if (up.getResponseCode() >= 300) return { ok: false, loi: "Google Drive chưa đổi được file này (" + up.getResponseCode() + ") – thầy cô mở file và lưu thành PDF rồi tải lên nhé.", ct: up.getContentText().slice(0, 200) };
  const id = JSON.parse(up.getContentText()).id;
  try {
    const ex = UrlFetchApp.fetch("https://www.googleapis.com/drive/v3/files/" + id + "/export?mimeType=" + encodeURIComponent(RA[ra]), { headers: { Authorization: "Bearer " + tok }, muteHttpExceptions: true });
    if (ex.getResponseCode() >= 300) return { ok: false, loi: "Chưa xuất được ." + ra + " (" + ex.getResponseCode() + ")." };
    return { ok: true, ra, pdf: Utilities.base64Encode(ex.getContent()) };
  } finally { try { UrlFetchApp.fetch("https://www.googleapis.com/drive/v3/files/" + id, { method: "delete", headers: { Authorization: "Bearer " + tok }, muteHttpExceptions: true }); } catch (e) { } }
}


/* =====================================================================
   BẢN 331 – DẠNG TOÁN GIÁO VIÊN ĐỀ XUẤT (App Giáo viên → Giáo án dạy thêm → 📋 Xem dạng → ➕ Thêm dạng)
   Tab "DangDeXuat". Dạng mới khớp kiến thức bài (có câu của bài khớp từ khoá) → Gmail báo thầy kèm link
   https://toanthayphung.vn/app/?dx=<mã>#dt ; thầy bấm ✅ Thêm / 🗑 Xoá trong mục Dạng toán của app (dx_sua).
   dx_ds: ai cũng nhận dạng "Đã thêm" (app nạp vào danh mục dạng); thầy nhận tất cả; giáo viên nhận thêm dạng mình gửi.
   ===================================================================== */
const H_DX = ["ma", "thoi_gian", "gmail", "ho_ten", "sdt", "don_vi", "lop", "bai", "ten_bai", "id_dang", "ten_dang", "tu_khoa", "so_cau_khop", "trang_thai", "ngay_duyet", "chuong", "ma_kho", "ghi_sheet"];
// Bản 332: thầy bấm ✅ Thêm → tự ghi dạng vào tab "Dạng toán" của Sheet KHO CHUNG (mã kho <lớp>.<bài>.<n>, từ khoá, COUNTIF)
// và vào Sheet dạng toán của thầy (tab "LỚP <lớp>", đúng khối chương, đánh tiếp "Dạng n"); 🗑 Xoá dạng đã thêm → gỡ 2 dòng đó.
const DX_KHO_ID = "1G9N-QUV8QeIX5tLfKECbiTBA52Xapn7V6ElAbB6TxM4";      // Sheet "KHO CHUNG – NGÂN HÀNG CÂU HỎI TOÁN"
const DX_DANG_ID = "1BLhxHUVG0bzYXqAyTL0pd7noOGqnx_QVLjJ2cKKzncM";     // Sheet "DẠNG TOÁN THEO SÁCH MỚI THỐNG NHẤT 2026" của thầy
const DX_TT = ["Chờ duyệt", "Đã thêm", "Đã xoá"];
function dxSh_() { return hdr_(sh_("DangDeXuat", H_DX), H_DX); }
function dxKd_(x) { return String(x || "").replace(/[đĐ]/g, "d").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
function dxRa_(r, day) {
  const o = { ma: String(r[0]), L: String(r[6]), b: String(r[7]), bai: String(r[8]), id: String(r[16] || r[9]), uid: String(r[9]), t: String(r[10]), mk: String(r[16] || ""), gs: String(r[17] || ""),
    k: String(r[11] || "").split(";").map(function (x) { return x.trim(); }).filter(String), nq: Number(r[12]) || 0, tt: String(r[13] || DX_TT[0]) };
  if (day) { o.gmail = String(r[2]); o.gv = [r[3], r[5]].filter(String).join(" – "); o.ngay = r[1] instanceof Date ? Utilities.formatDate(r[1], TZ, "dd/MM/yyyy HH:mm") : String(r[1]); }
  return o;
}
function dxGui_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  const L = String(d.L || "").replace(/\D/g, ""), b = String(d.b || "").replace(/\D/g, ""), id = String(d.id || "");
  const t = chu_(d.t, 120), k = (Array.isArray(d.k) ? d.k : []).map(function (x) { return dxKd_(x).slice(0, 40); }).filter(String).slice(0, 10);
  if (!L || +L < 1 || +L > 12 || !b || !/^\d{1,2}\.\d{1,4}\.u[0-9a-z]{4,14}$/.test(id) || t.length < 4) return { ok: false, loi: "Dữ liệu dạng không hợp lệ." };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = dxSh_(), all = rows_(s, H_DX.length);
    const trung = all.find(function (r) { return String(r[6]) === L && String(r[7]) === b && dxKd_(r[10]) === dxKd_(t) && String(r[13]) !== "Đã xoá"; });
    if (trung) return { ok: true, ma: String(trung[0]), trung: true };
    if (all.filter(function (r) { return gmail_(r[2]) === g && r[1] instanceof Date && Date.now() - r[1].getTime() < 864e5; }).length >= 20) return { ok: false, loi: "Mỗi ngày mỗi tài khoản đề xuất tối đa 20 dạng." };
    const ids = all.map(function (r) { return String(r[0]); }); let ma = "DX" + maNgauNhien_(5); while (ids.indexOf(ma) >= 0) ma = "DX" + maNgauNhien_(5);
    const gv = d.gv || {}, sdt = chu_(gv.sdt, 20), bai = chu_(d.bai, 120);
    const row = [ma, new Date(), g, chu_(gv.ten, 80), sdt ? "'" + sdt.replace(/^'/, "") : "", chu_(gv.dv, 120), L, b, bai, id, t, k.join("; "), Math.max(0, Math.round(+d.nq || 0)), DX_TT[0], "", chu_(d.ch, 120), "", ""];
    const r0 = s.getLastRow() + 1; s.getRange(r0, 1, 1, H_DX.length).setValues([row]); s.getRange(r0, 2).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 7, 1, 2).setNumberFormat("@").setValues([[L, b]]);
    CacheService.getScriptCache().remove("dx_ok");
    try {
      if (g !== ADMIN_GM && MailApp.getRemainingDailyQuota() > 5) {
        const link = "https://toanthayphung.vn/app/?dx=" + ma + "#dt";
        MailApp.sendEmail({ to: ADMIN_GM, name: "App Giáo viên – Toán Thầy Phùng", subject: "🧩 Dạng toán mới chờ duyệt: " + t + " (Toán " + L + " – " + (bai || "Bài " + b) + ")",
          htmlBody: '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0E2452">'
            + "<p>Thầy ơi, có giáo viên vừa thêm <b>dạng toán mới</b> trong mục <b>Giáo án dạy thêm</b> của App Giáo viên:</p>"
            + '<table cellpadding="6" style="border-collapse:collapse;border:1px solid #C9A227">'
            + "<tr><td><b>Mã</b></td><td>" + ma + "</td></tr><tr><td><b>Lớp · Bài</b></td><td>Toán " + L + " · " + (bai || "Bài " + b) + "</td></tr>"
            + "<tr><td><b>Tên dạng</b></td><td><b>" + t + "</b></td></tr><tr><td><b>Từ khoá</b></td><td>" + k.join("; ") + "</td></tr>"
            + "<tr><td><b>Số câu đã xếp</b></td><td>" + row[12] + " câu của bài</td></tr><tr><td><b>Giáo viên</b></td><td>" + [row[3], g, sdt, row[5]].filter(String).join(" · ") + "</td></tr></table>"
            + '<p style="margin-top:16px"><a href="' + link + '" style="background:#0E2452;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Mở dạng này trong App Giáo viên</a></p>'
            + "<p>Trong app thầy bấm <b>✅ Thêm</b> để đưa dạng vào App Giáo viên cho mọi thầy cô, hoặc <b>🗑 Xoá</b> nếu dạng không phù hợp.</p></div>" });
      }
    } catch (e) { console.log("Không gửi được Gmail báo dạng mới: " + e); }
    return { ok: true, ma: ma };
  } finally { lock.releaseLock(); }
}
function dxDs_(d) {
  const g = d.email ? tlGmail_(d) : "", ad = g === ADMIN_GM;
  if (!g) {
    const c = CacheService.getScriptCache(), v = c.get("dx_ok"); if (v) return { ok: true, admin: false, ds: JSON.parse(v) };
    const ds = rows_(dxSh_(), H_DX.length).filter(function (r) { return r[0] && (String(r[13]) === "Đã thêm" || String(r[13]) === "Đã xoá"); }).map(function (r) { return dxRa_(r, false); });
    try { c.put("dx_ok", JSON.stringify(ds), 600); } catch (e) {}
    return { ok: true, admin: false, ds: ds };
  }
  const ds = rows_(dxSh_(), H_DX.length).filter(function (r) { return r[0] && (ad || String(r[13]) === "Đã thêm" || String(r[13]) === "Đã xoá" || gmail_(r[2]) === g); }).map(function (r) { return dxRa_(r, ad); });
  if (ad) ds.sort(function (a, b) { return (a.tt === "Chờ duyệt" ? 0 : 1) - (b.tt === "Chờ duyệt" ? 0 : 1); });
  return { ok: true, admin: ad, ds: ds };
}
function dxSua_(d) {
  const g = tlGmail_(d); if (!g) return TL_HET;
  if (g !== ADMIN_GM) return { ok: false, loi: "Chỉ thầy Phùng được duyệt dạng." };
  const tt = String(d.tt || ""); if (DX_TT.indexOf(tt) < 1) return { ok: false, loi: "Trạng thái không hợp lệ." };
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = dxSh_(), r = rows_(s, 1).map(function (x) { return String(x[0]); }), i = r.indexOf(String(d.ma || ""));
    if (i < 0) return { ok: false, loi: "Không thấy dạng " + chu_(d.ma, 20) + "." };
    const R = i + 2, row = s.getRange(R, 1, 1, H_DX.length).getValues()[0], out = { ok: true };
    s.getRange(R, 14, 1, 2).setValues([[tt, new Date()]]); s.getRange(R, 15).setNumberFormat("dd/MM/yyyy HH:mm");
    try {
      if (tt === "Đã thêm") { const kq = dxGhiSheet_(row); s.getRange(R, 17, 1, 2).setValues([[kq.mk, kq.ghi]]); out.mk = kq.mk; out.ghi = kq.ghi; }
      else if (row[16]) { out.ghi = dxGoSheet_(row); s.getRange(R, 18).setValue(out.ghi); }
    } catch (e) { out.canh = "Đã đổi trạng thái nhưng chưa ghi được Sheet dạng toán: " + (e && e.message || e); s.getRange(R, 18).setValue(out.canh); }
    CacheService.getScriptCache().remove("dx_ok");
    return out;
  } finally { lock.releaseLock(); }
}

/* ---- Bản 332: ghi / gỡ dạng ở Sheet KHO CHUNG (tab Dạng toán) và Sheet dạng toán của thầy (tab LỚP n) ---- */
function dxBaiCo_(txt, b) {          // "Bài 8, 9", "Bài 26, 27.", "Bài 23 (mở rộng)" … có nhắc bài b không
  const re = /Bài\s+([\d][\d,\s–-]*)/gi; let m;
  while ((m = re.exec(String(txt || "")))) { if (m[1].split(/[^\d]+/).indexOf(String(b)) >= 0) return true; }
  return false;
}
function dxSo_(x) { const m = String(x || "").match(/^\s*Bài\s+(\d+)/i); return m ? m[1] : ""; }
function dxGhiSheet_(r) {
  const L = String(r[6]), b = String(r[7]), ten = String(r[10]), k = String(r[11] || ""), ngay = Utilities.formatDate(new Date(), TZ, "dd/MM/yyyy");
  let bai = String(r[8] || ""), ch = String(r[15] || ""), mk = String(r[16] || "");
  // 1) KHO CHUNG – tab "Dạng toán": A Mã | B Lớp | C Chương | D Bài | E Tên | F Tiểu dạng | G Từ khoá | H Mức | I Người tạo | J Ngày | K Thứ tự | L Số câu
  const kh = SpreadsheetApp.openById(DX_KHO_ID).getSheetByName("Dạng toán");
  const kv = kh.getRange(2, 1, Math.max(1, kh.getLastRow() - 1), 11).getValues();
  if (!mk || !kv.some(function (x) { return String(x[0]) === mk; })) {
    let n = 0, tt = 0;
    kv.forEach(function (x) { const id = String(x[0]).split("."); if (id[0] !== L || id[1] !== b) return;
      if (id.length === 3) n = Math.max(n, Number(id[2]) || 0); tt = Math.max(tt, Number(x[10]) || 0);
      if (!ch && x[2]) ch = String(x[2]); if (!bai && x[3]) bai = String(x[3]); });
    if (!kv.some(function (x) { return String(x[0]).split(".")[0] === L && String(x[0]).split(".")[1] === b; })) {
      kv.forEach(function (x) { if (!ch && String(x[1]) === L && dxSo_(x[3]) === b && x[2]) ch = String(x[2]); }); }
    mk = L + "." + b + "." + (n + 1);
    const R = kh.getLastRow() + 1;
    kh.getRange(R, 1, 1, 11).setNumberFormat("@").setValues([[mk, L, ch, bai || ("Bài " + b), ten, "", k, "", "GV đề xuất", ngay, String(tt + 1)]]);
    kh.getRange(R, 12).setFormula("=COUNTIF('Câu hỏi'!G:G,A" + R + ")");
  }
  // 2) Sheet dạng toán của thầy – tab "LỚP <lớp>": A Chương | B Dạng n | C Tên dạng | D Bài | E Mức | F Ghi chú
  let ghi = "";
  const ss = SpreadsheetApp.openById(DX_DANG_ID), sh = ss.getSheetByName("LỚP " + L);
  if (!sh) ghi = "Kho: " + mk + " · không thấy tab LỚP " + L;
  else {
    const last = sh.getLastRow(), v = last ? sh.getRange(1, 1, last, 6).getDisplayValues() : [];
    const da = v.findIndex(function (x) { return x[2].trim() === ten.trim() && x[5].indexOf(mk) >= 0; });
    if (da >= 0) ghi = "Kho: " + mk + " · LỚP " + L + " dòng " + (da + 1);
    else {
      // khối chương = các dòng liền nhau giữa 2 dòng trống; chọn khối nhắc "Bài <b>" nhiều nhất (cột D/E/F),
      // bỏ qua khối đặc biệt (CÂU ĐIỂM 10, luyện thi HSG…); không có thì chọn khối tên gần tên chương nhất
      const khoi = []; let cur = null;
      for (let i = 1; i < v.length; i++) {
        if (!v[i].join("").trim()) { cur = null; continue; }
        if (!cur) { cur = { a: i, z: i, ten: "", n: 0 }; khoi.push(cur); }
        cur.z = i; if (!cur.ten && v[i][0].trim()) cur.ten = v[i][0].trim().slice(0, 120);
        if (dxBaiCo_([v[i][3], v[i][4], v[i][5]].join(" "), b)) cur.n++;
      }
      const thuong = khoi.filter(function (x) { return !/CÂU ĐIỂM|HỌC SINH GIỎI|HSG|CHUYÊN ĐỀ/i.test(x.ten); });
      let K = null; thuong.forEach(function (x) { if (x.n && (!K || x.n > K.n)) K = x; });
      if (!K && ch) { const tk = dxKd_(ch.replace(/^Chương\s+[IVXLC\d]+\.?\s*/i, "")).split(" ").filter(function (w) { return w.length > 1; });
        let best = 0; thuong.forEach(function (x) { const w = dxKd_(x.ten).split(" "), n = tk.filter(function (t) { return w.indexOf(t) >= 0; }).length; if (n > best && n >= Math.min(2, tk.length)) { best = n; K = x; } }); }
      const ghiChu = "Tự thêm từ App Giáo viên " + ngay + " – GV đề xuất, thầy duyệt (mã kho " + mk + ")";
      if (K) {
        let n = 0; for (let i = K.a; i <= K.z; i++) { const m = v[i][1].match(/Dạng\s+(\d+)/i); if (m) n = Math.max(n, +m[1]); }
        sh.insertRowAfter(K.z + 1); sh.getRange(K.z + 2, 1, 1, 6).setValues([["", "Dạng " + (n + 1), ten, bai, "", ghiChu]]);
        ghi = "Kho: " + mk + " · LỚP " + L + " dòng " + (K.z + 2) + " (Dạng " + (n + 1) + ")";
      } else {
        const R = last + 2, tc = (ch.replace(/^Chương\s+[IVXLC\d]+\.?\s*/i, "") || bai || ("Bài " + b)).toUpperCase();
        sh.getRange(R, 1, 1, 6).setValues([[tc, "Dạng 1", ten, bai, "", ghiChu]]);
        ghi = "Kho: " + mk + " · LỚP " + L + " dòng " + R + " (khối mới)";
      }
    }
  }
  return { mk: mk, ghi: ghi };
}
function dxGoSheet_(r) {
  const L = String(r[6]), ten = String(r[10]).trim(), mk = String(r[16] || ""), kq = [];
  const kh = SpreadsheetApp.openById(DX_KHO_ID).getSheetByName("Dạng toán"), kv = kh.getRange(2, 1, Math.max(1, kh.getLastRow() - 1), 9).getValues();
  for (let i = kv.length - 1; i >= 0; i--) if (String(kv[i][0]) === mk && String(kv[i][8]) === "GV đề xuất") { kh.deleteRow(i + 2); kq.push("đã gỡ kho " + mk); break; }
  const sh = SpreadsheetApp.openById(DX_DANG_ID).getSheetByName("LỚP " + L);
  if (sh && sh.getLastRow()) {
    const v = sh.getRange(1, 1, sh.getLastRow(), 6).getDisplayValues(), i = v.findIndex(function (x) { return x[2].trim() === ten && x[5].indexOf(mk) >= 0; });
    if (i >= 0) {
      const m = v[i][1].match(/Dạng\s+(\d+)/i); sh.deleteRow(i + 1); kq.push("đã gỡ LỚP " + L + " dòng " + (i + 1));
      if (m) for (let j = i + 1; j < v.length && v[j].join("").trim() && !v[j][0].trim(); j++) { const mm = v[j][1].match(/Dạng\s+(\d+)/i); if (mm) sh.getRange(j, 2).setValue("Dạng " + (+mm[1] - 1)); }
    }
  }
  return kq.join(" · ") || "không thấy dòng để gỡ";
}


/* =====================================================================
   BẢN 349 (11/12/2026) – 🌐 NÚT "ĐĂNG WEB" Ở MỤC SOẠN ĐỀ (chỉ tài khoản admin – thầy Phùng)
   • Thầy soạn đề xong trong App Giáo viên → bấm 🌐 ĐĂNG WEB → app gửi toàn bộ đề (mã đề đầu: câu hỏi, phương án,
     đáp án, lời giải, hình) lên máy chủ: lưu JSON vào Drive "ĐỀ CHỜ ĐĂNG WEB (App Giáo viên)", 1 dòng tab "DangWeb" (mã DWxxxxx),
     rồi mở Claude với lệnh soạn sẵn "Đăng web đề DWxxxxx …" (skill dang-web-de-app-giao-vien).
   • Claude dựng bản OFFLINE (Đề / Đáp án / Dãn dòng – Word + PDF Hoàng Gia, 2 zip) + bản ONLINE (luyện đề online),
     đăng toanthayphung.vn đúng mục, rồi ghi trạng thái "Đã đăng web" + link vào tab DangWeb.
   ===================================================================== */
const H_DW = ["ma", "thoi_gian", "lop", "ten_de", "nam_hoc", "phut", "so_cau", "cau_truc", "so_ma_de", "trang_thai", "du_lieu_id",
  "lenh_claude", "ket_qua", "link_offline", "link_online", "cap_nhat", "hash"];
const DW_TT = ["Chờ đăng", "Đã giao Claude", "Claude đang đăng", "Đã đăng web", "Huỷ"];
function dwSh_() { return hdr_(sh_("DangWeb", H_DW), H_DW); }
function dwThuMuc_() {
  const p = PropertiesService.getScriptProperties(), id = p.getProperty("DW_FOLDER");
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) { } }
  const f = DriveApp.createFolder("ĐỀ CHỜ ĐĂNG WEB (App Giáo viên)"); p.setProperty("DW_FOLDER", f.getId()); return f;
}
function dwAdmin_(d) { const g = tlGmail_(d); if (!g) return TL_HET; return g === ADMIN_GM ? null : { ok: false, loi: "Chỉ tài khoản admin (thầy Phùng) được đăng đề lên web." }; }
function dwGui_(d) {
  const no = dwAdmin_(d); if (no) return no;
  const du = String(d.du || ""), h = String(d.h || "").replace(/[^0-9a-f]/gi, "").slice(0, 16);
  if (du.length < 50 || du.length > 9e6 || !h) return { ok: false, loi: "Dữ liệu đề không hợp lệ (đề trống hoặc quá lớn)." };
  const lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    const s = dwSh_(), all = rows_(s, H_DW.length);
    const i = all.findIndex(r => String(r[16]) === h && String(r[9]) !== "Huỷ");
    if (i >= 0) return { ok: true, ma: String(all[i][0]), cu: true, tt: String(all[i][9]), fd: String(all[i][10]) };   // bấm lại cùng một đề: không tạo việc trùng
    const ids = all.map(r => String(r[0])); let ma = "DW" + maNgauNhien_(5); while (ids.indexOf(ma) >= 0) ma = "DW" + maNgauNhien_(5);
    const lop = chu_(d.lop, 6), ten = chu_(d.ten, 200) || "Đề Toán " + lop;
    const fd = dwThuMuc_().createFile(ma + " – Toán " + lop + " – " + ten.slice(0, 80) + ".json.txt", du, MimeType.PLAIN_TEXT).getId();
    const row = [ma, new Date(), lop, ten, chu_(d.nam, 30), Math.max(0, Math.min(300, Number(d.phut) || 0)), Math.max(0, Math.min(200, Number(d.n) || 0)),
      chu_(d.ct, 200), Math.max(1, Math.min(12, Number(d.so) || 1)), DW_TT[0], fd, "", "", "", "", new Date(), h];
    const r0 = s.getLastRow() + 1; s.getRange(r0, 1, 1, H_DW.length).setValues([row]);
    s.getRange(r0, 2).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 16).setNumberFormat("dd/MM/yyyy HH:mm"); s.getRange(r0, 3).setNumberFormat("@").setValue(lop);
    return { ok: true, ma: ma, fd: fd };
  } finally { lock.releaseLock(); }
}
function dwDs_(d) {
  const no = dwAdmin_(d); if (no) return no;
  const t = v => v instanceof Date ? v.getTime() : 0;
  const ds = rows_(dwSh_(), H_DW.length).filter(r => r[0]).map(r => ({ ma: String(r[0]), t: t(r[1]), lop: String(r[2]), ten: String(r[3]), n: Number(r[6]) || 0,
    ct: String(r[7]), tt: String(r[9]), fd: String(r[10]), kq: String(r[12]), off: String(r[13]), onl: String(r[14]) }));
  ds.sort((a, b) => b.t - a.t);
  return { ok: true, ds: ds.slice(0, 200) };
}
function dwSua_(d) {
  const no = dwAdmin_(d); if (no) return no;
  const ma = String(d.ma || "").replace(/[^0-9A-Z]/gi, "").slice(0, 12).toUpperCase();
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const s = dwSh_(), all = rows_(s, H_DW.length), i = all.findIndex(r => String(r[0]) === ma); if (i < 0) return { ok: false, loi: "Không tìm thấy " + ma };
    const row = i + 2;
    if (d.tt != null) { if (DW_TT.indexOf(d.tt) < 0) return { ok: false, loi: "Trạng thái không hợp lệ." }; s.getRange(row, 10).setValue(d.tt); }
    if (d.lenh != null) s.getRange(row, 12).setValue(chu_(d.lenh, 3000));
    s.getRange(row, 16).setValue(new Date()).setNumberFormat("dd/MM/yyyy HH:mm");
    return { ok: true };
  } finally { lock.releaseLock(); }
}
