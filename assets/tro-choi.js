/* =====================================================================
   TRÒ CHƠI "VẠN GIỚI TOÁN TIÊN" – toanthayphung.vn (bản 11 – 23/11/2026, trước đây tên "Tu Tiên Phá Đảo Toán")
   Bản 8: Vạn Giới Đồ (7 giới = lớp 6 → 12), tu vi, Bảng Phong Thần (4 bảng xếp hạng + danh hiệu top 1-2-3),
          Tàng Kinh Các (câu sai/câu đã lưu để xem lại sau), Thần Tốc Thí Luyện (10 câu tính giờ).
   Bảng xếp hạng dùng máy chủ Google Apps Script riêng (file BangXepHang.gs) – dán link vào LINK_BXH bên dưới.
   Nút "🎮 Trò chơi giải trí" nằm ngay dưới thanh TOÁN 12 … TOÁN 6.
   Học sinh chọn lớp → "Tôi muốn phá đảo <chương>" → 10 cảnh giới (level), mỗi cảnh giới vài câu.
   Đúng mới được đi tiếp; sai thì xem lời giải và làm câu tương tự. Tiến độ lưu ngay trên máy (trình duyệt) của học sinh.
   Bản 9: mở Thí Luyện Giới (HSG) và Hỗn Độn Giới (ĐGNL), thêm 13 bí cảnh mới; các gói câu hỏi mới nằm ở assets/vgtt/*.js
          và chỉ tải khi học sinh vào giới đó (trang nhẹ, nhiều máy cùng chơi vẫn mượt); đồng bộ Bảng Phong Thần thưa hơn,
          tự lùi lại khi máy chủ bận.
   Bản 10: lượt 2 theo thứ tự SGK – đủ chương 2 của lớp 6 → 12, mỗi cảnh giới 4 mẫu câu (nhận biết → vận dụng cao 9–10),
          mỗi mẫu sinh nhiều câu tương tự để học sinh sai thì luyện tiếp.
   Bản 11: nâng chương 1 của lớp 6 → 12 lên cùng chuẩn (4 mẫu mỗi cảnh giới, không còn câu cố định).
   Bản 12 (23/11/2026): • HÀNH TRÌNH DẪN DẮT: màn Nhập môn cho người mới, mỗi màn một nút chính "làm gì tiếp",
          thanh "Em đang ở đâu" (bấm để quay lại), nút ❓ giải thích màn đang xem, giới của em được đưa lên đầu.
          • BÍ KÍP ngay trong khung câu hỏi: 🖥 Hệ thống (công thức liên quan) · 👨‍🏫 Thầy mách (assets/vgtt/bi-kip.js)
          · 💡 Gợi ý 1 · 🔍 Gợi ý 2 (gần hơn; dùng gợi ý thì câu đó nhận ít linh thạch hơn, Thần Tốc bị cộng giây).
          • CHỐNG GIAN LẬN: niêm phong dữ liệu tu vi trên máy (sửa tay → tự khôi phục theo máy chủ),
          máy chủ Bảng Phong Thần (BangXepHang.gs bản 12) tự kiểm tra tốc độ tăng tu vi, chặn điểm ảo, lọc tên bậy.
   Bản 105 (27/11/2026): • LINK THẲNG TỚI TỪNG CHƯƠNG: /tro-choi?gioi=12&chuong=3 (chương 3 lớp 12), /tro-choi?gioi=12 (danh sách
          chương lớp 12), gioi=hsg / gioi=dgnl cho Thí Luyện Giới, Hỗn Độn Giới (dùng "gioi" vì "lop" trang chủ đã dùng cho bộ lọc). Học sinh mở link là vào thẳng bí cảnh đó (bỏ qua
          màn Nhập môn), sau đó mới chọn Đạo Thân và đặt đạo hiệu. Mỗi bí cảnh có nút "🔗 Chép link" để thầy gửi học sinh.
   Bản 14 (23/11/2026): • ĐẠO THÂN 3D: 6 nhân vật (Kiếm/Pháp/Đan tu × nam/nữ) × 10 cảnh giới, ảnh ở assets/dao-than/,
          mỗi cảnh giới chia Sơ – Trung – Hậu kỳ, đổi đạo bào, đạo khí, cơ thể; linh căn = màu hào quang.
          • HỆ THỐNG 5 bậc theo sức mạnh (Đạo Thân càng cao, gợi ý càng sát lời giải) · Linh Lực Đan · Túi Càn Khôn.
          • MÃ ĐẠO HỮU 6 ký tự (luôn hiện trên đầu) · TẶNG QUÀ cho bạn bằng mã (máy chủ QuaTang.gs, link ở LINK_QUA).
          • Học sinh ĐÁNH GIÁ lời giải 👍 Dễ hiểu / 🤔 Khó hiểu (+ lí do) → trang DanhGia, TongHop của Google Sheet quà tặng.
          • Hỗn Độn Giới (ĐGNL) mở đủ 4 bí cảnh HSA · TSA · V-ACT · SPT (gói assets/vgtt/dgnl.js của bản 13).
   Bản 15 (23/11/2026): mở bí cảnh Lớp 11 · Chương VI. Hàm số mũ và lôgarit (10 cảnh giới × 4 mẫu, assets/vgtt/11.js)
          và 10 bí kíp tương ứng (assets/vgtt/bi-kip.js, khoá "11|5").
   Bản 17 (26/11/2026 – web bản 94): • Bí cảnh Số tự nhiên (lớp 6, chương I) thêm 100 mẫu VD–VDC
          (20 mẫu mỗi cảnh giới 7, 8, 9; 40 mẫu cảnh giới 10), lời giải 2 tầng, gói nằm cuối assets/vgtt/6.js.
   Bản 16 (26/11/2026 – web bản 93): • LỜI GIẢI 2 TẦNG (cùng quy ước đề VIP): "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧".
          Lần đầu chỉ hiện các bước ngắn gọn; nút 📖 Xem chi tiết mở bản siêu chi tiết của TẤT CẢ các bước
          (công thức dùng, dùng thế nào, làm chi tiết…). Câu chưa có phần ⟦…⟧ thì hiện như cũ, không có nút.
          • Bỏ 2 nút đánh giá 👍 Dễ hiểu / 🤔 Khó hiểu dưới lời giải.
          • HỆ THỐNG viết lại đầy đủ theo SGK Kết nối tri thức: mỗi chương chia theo từng Bài (định nghĩa, định lí,
            công thức, quy tắc, lưu ý) + mục "Hay dùng khi làm bài"; dữ liệu ở assets/vgtt/he-thong.js (nạp khi cần).
   Bản 18 (26/11/2026 – web bản 95): • Hỗn Độn Giới mở đủ bí cảnh V-ACT (ĐHQG TP.HCM) và SPT (ĐHSP Hà Nội):
          mỗi bí cảnh 10 cảnh giới × 4 mẫu, lời giải 2 tầng; SPT cảnh giới 7–10 là tự luận (điền đáp số, làm lại ra vở).
          Gói nằm cuối assets/vgtt/dgnl.js; Hệ thống (he-thong.js) và Bí kíp (bi-kip.js) có thêm 2 bí cảnh này.
   Ngân hàng câu hỏi: assets/tro-choi-de.js (lõi, nạp khi mở trò chơi) + assets/vgtt/<giới>.js (nạp khi cần).
   Bản 19 (26/11/2026 – web bản 97): mở 5 GIỚI TIỂU HỌC theo SGK Kết nối tri thức (sách thống nhất 2026):
          Sơ Linh Giới (lớp 1, 10 chủ đề) · Thanh Mộc Giới (lớp 2, 14) · Linh Tuyền Giới (lớp 3, 16) · Tiểu Linh Giới (lớp 4, 13)
          · Ngân Hà Giới (lớp 5, 12). Mỗi chủ đề SGK là một bí cảnh; bí cảnh chưa có câu hiện "Thầy đang luyện chế – sắp mở".
          Đã mở: Lớp 4 · Chủ đề 1 (assets/vgtt/4.js – 40 mẫu, lời giải 2 tầng). Lớp 1–5 nhập được số kiểu 12.345.
   Bản 22 (27/11/2026 – web bản 102): (1) tab 🖥 Công thức của Bí kíp hiện ĐÚNG kiến thức của câu đang làm: ưu tiên q.ct do mẫu câu
          khai báo, sau đó là các dòng "Công thức dùng" trong lời giải chi tiết của chính câu, cuối cùng mới đoán theo từ khoá;
          (2) 🔥 TÂM MA KIẾP: câu sai được ghi vào Tâm Ma Lục (r.tm), làm ngay câu tương tự như cũ; cuối cảnh giới phải làm đúng câu
          tương tự của TỪNG câu đã sai mới được đột phá; (3) hai bí cảnh Oxyz lớp 12 (khoá 12|1, 12|4) viết lại toàn bộ, 4 mẫu/cảnh giới.
   Bản 24 (28/11/2026 – web bản 122): mở 2 bí cảnh Lớp 8 · Chương IV. Định lí Thalès (khoá 8|3) và Chương IX. Tam giác đồng dạng
          (khoá 8|8); mỗi chương 160 mẫu (10 × 6 cảnh giới đầu, 20 × 3 cảnh giới VD, 40 mẫu VDC), lời giải 2 tầng, gói nằm cuối assets/vgtt/8.js;
          Hệ thống (he-thong.js) và Bí kíp (bi-kip.js) có thêm 2 bí cảnh này.
   Bản 25 (28/11/2026 – web bản 123): hình của 2 bí cảnh Lớp 8 (IV, IX) đặt nhãn tự động – không nét nào đè/chạm chữ, số, cách nét ≥ 0,8 mm;
          nhãn góc luôn nằm trong góc; đã kiểm tự động 1 920 hình (6 bản/mẫu).
   ===================================================================== */
(function () {
  "use strict";
  const DL_SEARCH = location.search;   // bản 105: giữ lại tham số link chương trước khi trang chủ dọn địa chỉ
  const VER = "mg1797064920"/*B339*//*B338*//*B332*//*B329*//*B327*//*B326*//*B325*/;
  const BK_URL = "/assets/vgtt/bi-kip.js?v=" + VER;   // bí kíp của thầy (nạp khi học sinh bấm 🧭 Bí kíp lần đầu)
  const DE_URL = "/assets/tro-choi-de.js?v=" + VER;
  const HT_URL = "/assets/vgtt/he-thong.js?v=" + VER;   // HỆ THỐNG kiến thức từng chương theo SGK (nạp khi mở Hệ thống)
  /* gói câu hỏi mở rộng: giới → các chương có trong assets/vgtt/<giới>.js (chỉ tải khi cần) */
  const EXTRA = { "4": [0], "6": [1, 2], "7": [1, 2], "8": [1, 2, 3, 8], "9": [1, 2, 3], "10": [0, 1, 2, 4], "11": [1, 2, 3, 4, 5], "12": [1, 2, 3, 4], "hsg": [0, 1], "dgnl": [0, 1, 2, 3] };
  const GORD = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "hsg", "dgnl"];
  const lopTen = l => /^\d+$/.test(l) ? "Lớp " + l : l === "hsg" ? "HSG" : "ĐGNL";
  const KEY = "tcg_v1";
  // ▼▼▼ Link Ứng dụng web của Apps Script "Bảng Phong Thần" (BangXepHang.gs). Để trống = bảng xếp hạng chưa mở. ▼▼▼
  // ▼▼▼ Link Ứng dụng web của Apps Script "Quà tặng & Đánh giá" (QuaTang.gs). Để trống = chưa mở tặng quà. ▼▼▼
  const LINK_QUA = "https://script.google.com/macros/s/AKfycbw7HRdYba6lFBk8XPKZQwxxtBBPkNquQJIAK3Mr87_JAnKk9C1iORkZ7_Dxv6EwOYY_/exec";
  const LINK_BXH = "https://script.google.com/macros/s/AKfycbzhcZs1kgRtpXJ1DjElpN4_Y1-4Q2SQ5H71FRunU-ooO932fyMqtgvIBjugWC9J4Vwg/exec";

  /* ---------------- cảnh giới tu tiên = 10 level ---------------- */
  // mỗi cảnh giới thưởng 1 pháp bảo, phẩm cấp tăng dần
  const REALM = [
    { ten: "Luyện Khí", bao: "Túi Trữ Vật", pc: "Phàm khí", c1: "#eef1f4", c2: "#8d969f", mt: "Túi nhỏ mà chứa được cả núi linh thạch." },
    { ten: "Trúc Cơ", bao: "Thanh Phong Kiếm", pc: "Pháp khí", c1: "#e3eef8", c2: "#4f6f8f", mt: "Kiếm nhẹ như gió – Trúc Cơ xong là ngự kiếm phi hành." },
    { ten: "Kết Đan", bao: "Tử Kim Đan Lô", pc: "Linh khí", c1: "#ffd8ae", c2: "#c0602a", mt: "Lò luyện đan bằng tử kim, nơi luyện ra Thần đan." },
    { ten: "Nguyên Anh", bao: "Bát Quái Huyền Quang Kính", pc: "Bảo khí", c1: "#ffffff", c2: "#93a6ba", mt: "Gương bát quái toả hào quang, hộ thân trước tâm ma." },
    { ten: "Hóa Thần", bao: "Càn Khôn Phiến", pc: "Linh bảo", c1: "#fff3b0", c2: "#d4a017", mt: "Phẩy một cái là cuốn mây, đổi gió." },
    { ten: "Luyện Hư", bao: "Hư Không Linh Châu", pc: "Huyền bảo", c1: "#d6ecff", c2: "#2f6fd6", mt: "Viên ngọc mở cánh cửa hư không." },
    { ten: "Hợp Thể", bao: "Thất Tinh Bảo Kiếm", pc: "Tiên khí", c1: "#c4f7d8", c2: "#10985a", mt: "Kiếm mang sức mạnh bảy ngôi sao Bắc Đẩu." },
    { ten: "Đại Thừa", bao: "Cửu Long Thần Đỉnh", pc: "Thần khí", c1: "#ffcaca", c2: "#d32f2f", mt: "Đỉnh chín rồng, trấn giữ cả tông môn." },
    { ten: "Độ Kiếp", bao: "Tử Tiêu Thần Lôi Kiếm", pc: "Thánh khí", c1: "#eedfff", c2: "#7b3fe4", mt: "Vượt thiên kiếp, luyện hoá được sấm sét vào kiếm." },
    { ten: "Phi Thăng", bao: "Hỗn Nguyên Tiên Ấn", pc: "Hỗn Độn Chí Bảo", c1: "#fff3b0", c2: "#e0a800", mt: "Ấn của tiên giới – báu vật tối thượng." }
  ];
  // muốn đột phá mỗi cảnh giới phải thu thập đủ "bảo vật" – mỗi câu hỏi là một bảo vật (câu tương tự = bảo vật khác cùng loại)
  const VAT = [
    { dong: "Hấp thu", dv: "luồng", ten: "Linh Khí", ic: "🌀" },
    { dong: "Thu thập", dv: "cây", ten: "Trúc Cơ Linh Thảo", ic: "🌿" },
    { dong: "Luyện hoá", dv: "viên", ten: "Ngưng Đan Thạch", ic: "🔮" },
    { dong: "Hái", dv: "đoá", ten: "Nguyên Anh Linh Liên", ic: "🪷" },
    { dong: "Lĩnh ngộ", dv: "trang", ten: "Thần Thông Bí Kíp", ic: "📜" },
    { dong: "Thu phục", dv: "mảnh", ten: "Hư Không Thạch", ic: "💠" },
    { dong: "Dung hợp", dv: "giọt", ten: "Thiên Địa Linh Tuỷ", ic: "💧" },
    { dong: "Lĩnh ngộ", dv: "đạo", ten: "Pháp Tắc Đại Đạo", ic: "☯️" },
    { dong: "Vượt qua", dv: "đạo", ten: "Thiên Lôi Kiếp", ic: "⚡" },
    { dong: "Bước lên", dv: "bậc", ten: "Thiên Thê", ic: "🌈" }
  ];
  const VAT_FARM = { dong: "Đào", dv: "khối", ten: "Linh Thạch", ic: "⛏️" };
  const vat = (i, n) => `${n != null ? n + " " : ""}${VAT[i].dv} ${VAT[i].ten}`;
  // ý nghĩa từng cảnh giới (hiện trong bảng "📖 Các cảnh giới")
  const REALM_Y = [
    ["Hấp thu linh khí, bước chân vào con đường tu luyện.", "Nhận biết khái niệm, kí hiệu, định nghĩa cơ bản nhất."],
    ["Xây nền móng vững chắc cho đạo cơ.", "Nhận biết tính chất cơ bản, đếm, viết, đọc kí hiệu."],
    ["Ngưng tụ linh lực thành kim đan trong đan điền.", "Nhìn hình vẽ, trục số, bảng biến thiên là thấy; so sánh, sắp xếp."],
    ["Nguyên anh thành hình – sức mạnh thật sự bắt đầu.", "Thông hiểu: áp dụng trực tiếp một công thức, một quy tắc."],
    ["Thần thức lan toả, thi triển thần thông.", "Thông hiểu: tính toán 1 – 2 bước, rút gọn, thu gọn."],
    ["Luyện hoá hư không, chiêu thức biến hoá.", "Thông hiểu nâng cao: kết hợp hai kiến thức trong một câu."],
    ["Thân và đạo hợp nhất.", "Vận dụng: giải bài 2 – 3 bước, tìm x, giải hệ, tìm toạ độ."],
    ["Đại thành viên mãn, chiêu nào ra chiêu nấy.", "Vận dụng: dạng bài thường gặp trong đề kiểm tra giữa kì, cuối kì."],
    ["Vượt qua thiên kiếp – thử thách lớn nhất.", "Vận dụng có tham số, tìm m, bài toán nhiều bước."],
    ["Phá vỡ hư không, bay lên tiên giới.", "Câu điểm 10 đề giữa kì, cuối kì; bài toán thực tế."]
  ];
  const QN = [6, 6, 6, 8, 8, 8, 10, 10, 10, 10];      // số câu mỗi cảnh giới (82 câu / chương)
  const STONE = [3, 2, 1];                             // linh thạch: đúng ngay lần 1 / lần 2 / từ lần 3
  // tên gọn các chương (theo SGK Kết nối tri thức) để hiện "Tôi muốn phá đảo …"
  const TEN = {
    "1": ["Các số từ 0 đến 10", "Hình phẳng", "Cộng, trừ trong phạm vi 10", "Hình khối", "Ôn tập học kì 1", "Các số đến 100", "Độ dài và đo độ dài", "Cộng, trừ trong phạm vi 100", "Thời gian, giờ và lịch", "Ôn tập cuối năm"],
    "2": ["Ôn tập và bổ sung", "Cộng, trừ trong phạm vi 20", "Khối lượng, dung tích", "Cộng, trừ có nhớ trong phạm vi 100", "Hình phẳng", "Ngày – giờ, giờ – phút, ngày – tháng", "Ôn tập học kì 1", "Phép nhân, phép chia", "Hình khối", "Các số trong phạm vi 1000", "Độ dài. Tiền Việt Nam", "Cộng, trừ trong phạm vi 1000", "Thống kê, xác suất", "Ôn tập cuối năm"],
    "3": ["Ôn tập và bổ sung", "Bảng nhân, bảng chia", "Hình phẳng, hình khối", "Nhân, chia trong phạm vi 100", "Đo độ dài, khối lượng, dung tích, nhiệt độ", "Nhân, chia trong phạm vi 1000", "Ôn tập học kì 1", "Các số đến 10 000", "Chu vi, diện tích", "Cộng, trừ, nhân, chia trong phạm vi 10 000", "Các số đến 100 000", "Cộng, trừ trong phạm vi 100 000", "Đồng hồ. Tháng – năm. Tiền Việt Nam", "Nhân, chia trong phạm vi 100 000", "Thống kê, xác suất", "Ôn tập cuối năm"],
    "4": ["Ôn tập và bổ sung", "Góc và đơn vị đo góc", "Số có nhiều chữ số", "Một số đơn vị đo đại lượng", "Phép cộng và phép trừ", "Đường thẳng vuông góc, song song", "Ôn tập học kì 1", "Phép nhân và phép chia", "Thống kê, xác suất", "Phân số", "Cộng, trừ phân số", "Nhân, chia phân số", "Ôn tập cuối năm"],
    "5": ["Ôn tập và bổ sung", "Số thập phân", "Đơn vị đo diện tích", "Các phép tính với số thập phân", "Hình phẳng. Chu vi, diện tích", "Ôn tập học kì 1", "Tỉ số và các bài toán liên quan", "Thể tích. Đơn vị đo thể tích", "Diện tích, thể tích hình khối", "Thời gian, vận tốc, chuyển động đều", "Thống kê, xác suất", "Ôn tập cuối năm"],
    "6": ["Số tự nhiên", "Tính chia hết", "Số nguyên", "Hình phẳng trong thực tiễn", "Tính đối xứng", "Phân số", "Số thập phân", "Hình học cơ bản", "Dữ liệu và xác suất thực nghiệm"],
    "7": ["Số hữu tỉ", "Số thực", "Góc và đường thẳng song song", "Tam giác bằng nhau", "Thu thập và biểu diễn dữ liệu", "Tỉ lệ thức và đại lượng tỉ lệ", "Biểu thức đại số", "Biến cố và xác suất", "Quan hệ trong tam giác", "Hình khối trong thực tiễn"],
    "8": ["Đa thức", "Hằng đẳng thức đáng nhớ", "Tứ giác", "Định lí Thalès", "Dữ liệu và biểu đồ", "Phân thức đại số", "Phương trình bậc nhất và hàm số bậc nhất", "Xác suất của biến cố", "Tam giác đồng dạng", "Hình khối trong thực tiễn"],
    "9": ["Hệ phương trình bậc nhất hai ẩn", "Phương trình và bất phương trình bậc nhất một ẩn", "Căn bậc hai, căn bậc ba", "Hệ thức lượng trong tam giác vuông", "Đường tròn", "Hàm số y = ax² và phương trình bậc hai", "Tần số và tần số tương đối", "Xác suất của biến cố", "Đường tròn ngoại tiếp, nội tiếp", "Hình khối trong thực tiễn"],
    "10": ["Mệnh đề và tập hợp", "Bất phương trình bậc nhất hai ẩn", "Hệ thức lượng trong tam giác", "Vectơ", "Số đặc trưng của mẫu số liệu", "Hàm số, đồ thị và ứng dụng", "Phương pháp toạ độ trong mặt phẳng", "Đại số tổ hợp", "Xác suất cổ điển"],
    "11": ["Lượng giác", "Dãy số, cấp số cộng, cấp số nhân", "Thống kê ghép nhóm", "Quan hệ song song trong không gian", "Giới hạn, hàm số liên tục", "Hàm số mũ và lôgarit", "Quan hệ vuông góc trong không gian", "Quy tắc tính xác suất", "Đạo hàm"],
    "12": ["Ứng dụng đạo hàm", "Vectơ và toạ độ Oxyz", "Độ phân tán của mẫu số liệu ghép nhóm", "Nguyên hàm và tích phân", "Phương pháp toạ độ Oxyz", "Xác suất có điều kiện"],
    "hsg": ["HSG THCS – Số học", "HSG THPT – Đại số & Tổ hợp"],
    "dgnl": ["HSA – Toán & xử lí số liệu", "TSA – Tư duy toán học", "V-ACT – ĐGNL ĐHQG TP.HCM", "SPT – ĐGNL ĐHSP Hà Nội"]
  };
  const KHEN = ["Tuyệt đỉnh! Linh khí dồi dào!", "Xuất sắc! Đạo tâm vững vàng!", "Quá đỉnh, tu vi tăng vọt!", "Chuẩn không cần chỉnh!", "Thiên phú dị bẩm!", "Một chiêu tất sát!", "Giỏi lắm đạo hữu!", "Đúng rồi, kinh mạch thông suốt!"];
  const DONG_VIEN = ["Tâm ma quấy nhiễu một chút thôi, đạo hữu xem bí kíp bên dưới rồi thử lại nhé!", "Suýt nữa là trúng! Cùng xem lời giải rồi luyện câu tương tự nào.", "Cao thủ nào cũng từng vấp ngã. Xem lại cách làm là đạo hữu sẽ qua ngay!", "Không sao cả! Sai một lần là nhớ cả đời – thử câu tương tự nhé."];

  /* ---------------- lưu tiến độ (trên máy học sinh) ---------------- */
  let S = {}; try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { S = {}; }
  S.ch = S.ch || {};
  const save = () => { try { S.seal = sealOf(S); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  function wkIdNow() { return Math.floor((Date.now() + 7 * 3600e3 + 3 * 864e5) / 6048e5); }
  const ck = (lop, c) => lop + "|" + c;
  const newRun = () => ({ salt: Math.floor(Math.random() * 1e9), lv: 1, qi: 0, att: 0, done: [], st: 0, dan: 0, right: 0, wrong: 0, lvMiss: 0, fin: false, farm: 0, farmQ: 0, gen: 0, started: Date.now() });
  const run = k => S.ch[k] || (S.ch[k] = newRun());

  /* ---------------- tiện ích ---------------- */
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  const lgHtml1 = s => md(s).replace(/(^|<br>)\s*(Bước\s*\d+\s*[:.])/g, '$1<b class="stp">$2</b>').replace(/(^|<br>)\s*(Kết luận\s*:)/g, '$1<b class="kl">$2</b>');
  /* bản 16 – LỜI GIẢI 2 TẦNG (quy ước giống đề VIP): mỗi bước "Bước n: <bản ngắn> ⟦<bản siêu chi tiết>⟧" */
  const lgNgan = s => String(s == null ? "" : s).replace(/[ \t]*⟦[\s\S]*?⟧/g, "");   // chỉ còn bản ngắn (dùng cho gợi ý, bí kíp)
  const lgTach = s => { const D = []; const t = String(s == null ? "" : s).replace(/[ \t]*⟦([\s\S]*?)⟧/g, (m, x) => { D.push(x.trim()); return "⟪" + (D.length - 1) + "⟫"; }); return { t, D }; };
  const DET_NHAN = /(^|<br>)\s*((?:Công thức dùng|Kiến thức dùng|Dùng thế nào|Vì sao|Làm chi tiết|Lỗi hay gặp|Kiểm tra lại|Mẹo nhớ|Hiểu thêm|Chú ý|Lưu ý)\s*:)/g;
  const detHtml = x => md(x).replace(DET_NHAN, '$1<b class="dh">$2</b>').replace(/(^|<br>)\s*[•·]\s*/g, '$1<span class="dot">•</span> ');
  const lgHtml = s => {
    const T = lgTach(s); if (!T.D.length) return lgHtml1(s);
    const body = lgHtml1(T.t).replace(/⟪(\d+)⟫/g, (m, i) => `<div class="tcg-det" hidden><div class="dt">🔎 Chi tiết bước này</div>${detHtml(T.D[+i] || "")}</div>`);
    return `<div class="tcg-lg2"><div class="tcg-lgbar"><span class="lb">📝 Các bước giải ngắn gọn</span><button type="button" class="tcg-ctb" data-a="lgCt">📖 Xem chi tiết</button></div><div class="tcg-lgb">${body}</div></div>`;
  };
  const later = f => requestAnimationFrame(() => setTimeout(f, 0));   // chạy sau khi màn hình đã cập nhật → bấm là thấy ngay
  const tex = (el, lazy) => { const go = () => { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false, ignoredClasses: lazy ? ["tcg-lzb"] : [] }); else setTimeout(go, 250); }; go(); };
  const hash = s => { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const shuf = (r, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  // bản 17: lớp 1–5 viết số nhiều chữ số kiểu 12.345 (dấu chấm phân lớp nghìn) → bỏ dấu chấm trước khi chấm
  const soTH = s => (CUR && /^[1-5]$/.test(String(CUR.l))) ? String(s).replace(/(\d)\.(?=\d{3}(?!\d))/g, "$1") : s;
  const num = s => { s = String(s).trim().replace(/\s/g, "").replace(",", ".").replace(/[–−]/g, "-"); const m = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); if (m) return +m[2] ? +m[1] / +m[2] : NaN; return /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN; };
  const loadJs = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const name = () => S.ten || "đạo hữu";

  /* ---------------- niêm phong dữ liệu tu vi (chống sửa tay trong trình duyệt) ----------------
     Mỗi lần lưu, trò chơi đóng một "dấu niêm phong" tính từ các số tu vi. Ai mở công cụ trình duyệt sửa số
     tu vi / chuỗi đúng / Thần Tốc thì dấu không khớp → trò chơi bỏ phần sửa, khôi phục theo số máy chủ đã ghi nhận. */
  const sealOf = o => hash(["VGTT·12·ThayPhung", o.uid || "", Math.round(o.tv || 0), Math.round(o.pend || 0), o.skMax || 0, o.sk || 0,
    JSON.stringify(o.wk || 0), JSON.stringify(o.tt || 0), JSON.stringify(o.ttPend || 0)].join("~")).toString(36);
  let TAMPER = false;
  if (S.seal && S.seal !== sealOf(S)) {
    TAMPER = true; const sv = S.sv || {};
    S.tv = Math.max(0, sv.tv || 0); S.pend = 0; S.ttPend = {}; S.tt = {};
    S.skMax = Math.min(S.skMax || 0, sv.sk || 0); S.sk = 0;
    S.wk = { id: wkIdNow(), v: sv.w === wkIdNow() ? (sv.wtv || 0) : 0 };
    S.tamper = (S.tamper || 0) + 1; save();
  } else if (!S.seal) save();   // người chơi bản cũ: đóng dấu lần đầu

  /* ---------------- chế độ nhẹ cho điện thoại / máy yếu ---------------- */
  const mq = q => { try { return matchMedia(q).matches; } catch (e) { return false; } };
  const LITE = mq("(max-width:900px)") || mq("(pointer:coarse)") || (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) <= 4;
  const CALM = mq("(prefers-reduced-motion: reduce)");

  /* ---------------- âm thanh (tự tạo, không cần file nhạc) ---------------- */
  let AC = null;
  const ac = () => { if (S.mute) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { AC = null; } return AC; };
  function tone(f, t0, d, type, vol) { const a = ac(); if (!a) return; const o = a.createOscillator(), g = a.createGain(); o.type = type || "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, a.currentTime + t0); g.gain.exponentialRampToValueAtTime(vol || 0.18, a.currentTime + t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + d); o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + d + 0.05); }
  const sDung = () => { tone(784, 0, .16); tone(1175, .1, .28); };
  const sSai = () => { tone(330, 0, .18, "sine", .12); tone(262, .15, .3, "sine", .1); };
  const sLevel = () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .3, "square", .09)); [523, 659, 784].forEach(f => tone(f, .55, .9, "triangle", .12)); tone(1047, .55, 1, "triangle", .14); };
  const sPha = () => { const m = [523, 523, 784, 784, 880, 880, 784, 0, 698, 698, 659, 659, 587, 587, 523]; m.forEach((f, i) => f && tone(f, i * .14, .22, "square", .08)); [523, 659, 784, 1047].forEach(f => tone(f, 2.2, 1.6, "triangle", .12)); };


  /* ---------------- nhạc nền tu tiên (tự soạn bằng Web Audio: đàn tranh + sáo trúc + nền ngân vang, ngũ cung) ---------------- */
  const BG = { on: false, t: null, nodes: [], next: 0, step: 0, prev: 4, ph: 0 };
  const PENTA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];   // C D E G A (ngũ cung)
  function bgCtx() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { AC = null; } return AC; }
  function pluck(a, out, f, t, vol, len) { // tiếng đàn tranh: 2 dao động + tắt dần
    (LITE ? [[1, "triangle", 1]] : [[1, "triangle", 1], [2, "sine", .35]]).forEach(([m, ty, g0]) => { const o = a.createOscillator(), g = a.createGain(); o.type = ty; o.frequency.setValueAtTime(f * m, t); o.frequency.exponentialRampToValueAtTime(f * m * .996, t + len);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * g0, t + .008); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(out); o.start(t); o.stop(t + len + .05); });
  }
  function flute(a, out, f, t, len, vol) { // tiếng sáo: sin + rung (vibrato)
    const o = a.createOscillator(), g = a.createGain(), l = a.createOscillator(), lg = a.createGain(); o.type = "sine"; o.frequency.value = f; l.frequency.value = 5.2; lg.gain.value = f * .012; l.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .25); g.gain.setValueAtTime(vol, t + len - .4); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(out); o.start(t); l.start(t); o.stop(t + len + .05); l.stop(t + len + .05);
  }
  function bgmStart() {
    if (BG.on || S.nomusic) return; const a = bgCtx(); if (!a) return; BG.on = true;
    const master = a.createGain(); master.gain.value = 0.0001; master.gain.exponentialRampToValueAtTime(0.5, a.currentTime + 2);
    master.connect(a.destination); const bus = a.createGain(); bus.gain.value = .22; bus.connect(master);
    if (!LITE) { const dl = a.createDelay(), fb = a.createGain(); dl.delayTime.value = .38; fb.gain.value = .25; bus.connect(dl); dl.connect(fb); fb.connect(dl); fb.connect(master); BG.fx = [dl, fb]; } // tiếng vọng núi rừng (máy tính)
    // nền ngân vang (quãng 5 trầm) – dao động chậm
    (LITE ? [130.81, 196.0] : [130.81, 196.0, 261.63]).forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.value = [.05, .035, .02][i]; o.connect(g); g.connect(master); o.start(); BG.nodes.push(o); });
    BG.bus = bus; BG.master = master; BG.next = a.currentTime + .3; BG.step = 0;
    const beat = .42;   // khoảng 72 nhịp / phút, nốt móc đơn
    BG.t = setInterval(() => {
      if (!BG.on) return; const a2 = AC; if (BG.next < a2.currentTime - 1) BG.next = a2.currentTime + .1; while (BG.next < a2.currentTime + 1.1) {
        const t = BG.next, st = BG.step % 32;
        if (st % 8 === 0) pluck(a2, bus, PENTA[0] / 2, t, .55, 2.6);                 // nốt trầm mở đầu ô nhịp
        if (Math.random() < (st % 2 ? (LITE ? .3 : .45) : .8)) { BG.prev = Math.max(0, Math.min(PENTA.length - 1, BG.prev + P0([-2, -1, -1, 1, 1, 2, 0]))); pluck(a2, bus, PENTA[BG.prev], t, .32, 1.6); }
        if (st === 16 && Math.random() < .7) { const f = PENTA[5 + Math.floor(Math.random() * 4)]; flute(a2, bus, f, t, beat * 6, .09); flute(a2, bus, PENTA[[4, 5, 3][Math.floor(Math.random() * 3)]] * 2 / 2, t + beat * 6, beat * 8, .08); }
        if (st % 16 === 12 && Math.random() < .5) { pluck(a2, bus, PENTA[BG.prev] * 2, t, .18, 1.2); pluck(a2, bus, PENTA[BG.prev] * 2, t + .06, .12, 1.2); } // láy
        BG.next += beat; BG.step++;
      }
    }, 400);
  }
  const P0 = a => a[Math.floor(Math.random() * a.length)];
  function bgmStop() {
    if (!BG.on) return; BG.on = false; clearInterval(BG.t);
    try { const a = AC, m = BG.master, fx = BG.fx; BG.fx = null; m.gain.cancelScheduledValues(a.currentTime); m.gain.setValueAtTime(m.gain.value || .4, a.currentTime); m.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + .8); const ns = BG.nodes; setTimeout(() => { ns.forEach(n => { try { n.stop(); } catch (e) { } }); (fx || []).forEach(n => { try { n.disconnect(); } catch (e) { } }); try { m.disconnect(); } catch (e) { } }, 900); } catch (e) { }
    BG.nodes = [];
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) bgmStop(); else if (OV && OV.classList.contains("open") && CUR) bgmStart(); });

  /* ---------------- pháo hoa, tung hoa ---------------- */
  const HO = { cv: null, c: null, P: [], raf: 0, end: 0, W: 0, H: 0, dpr: 1, spr: {} };
  function sprite(e, px) { // vẽ sẵn emoji 1 lần thành ảnh nhỏ, sau đó chỉ việc dán (nhanh hơn vẽ chữ mỗi khung hình)
    const k = e + px; if (HO.spr[k]) return HO.spr[k];
    const c = document.createElement("canvas"); c.width = c.height = px; const g = c.getContext("2d"); g.font = Math.round(px * .82) + "px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(e, px / 2, px / 2 + px * .05);
    return HO.spr[k] = c;
  }
  function hoa(big) {
    if (CALM || document.hidden) return;
    if (!HO.cv) {
      HO.cv = document.createElement("canvas"); HO.cv.className = "tcg-cv"; HO.c = HO.cv.getContext("2d");
      HO.dpr = Math.min(window.devicePixelRatio || 1, LITE ? 1 : 1.5);
    }
    if (!HO.cv.parentNode) { document.body.appendChild(HO.cv); HO.W = innerWidth; HO.H = innerHeight; HO.cv.width = Math.round(HO.W * HO.dpr); HO.cv.height = Math.round(HO.H * HO.dpr); HO.c.setTransform(HO.dpr, 0, 0, HO.dpr, 0, 0); }
    const W = HO.W, H = HO.H, P = HO.P, k = LITE ? .5 : 1, MAX = LITE ? 160 : 360;
    const cols = ["#f1d27a", "#ff5d73", "#22D1FD", "#7CFC9A", "#ffffff", "#c58bff", "#ffb347"], em = ["🌸", "🌼", "✨", "🎉", "💎", "⭐"];
    const add = o => { if (P.length < MAX) P.push(o); };
    const burst = (x, y, n) => { n = Math.round(n * k); for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = Math.random() * 6 + 3, e = Math.random() < .2 ? pick(em) : null, sz = Math.random() * 6 + 4;
      add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, g: .16, s: e ? sz * 1.8 : sz, c: pick(cols), r: Math.random() * 6, vr: Math.random() * .3 - .15, e: e && sprite(e, 32), life: 1 }); } };
    burst(W / 2, H * .45, big ? 150 : 60);
    if (big) [[.2, .3], [.8, .3], [.35, .6], [.65, .6]].forEach(([fx, fy], i) => setTimeout(() => HO.raf && burst(W * fx, H * fy, 70), 350 + i * 300));
    for (let i = 0; i < Math.round((big ? 40 : 16) * k); i++) add({ x: Math.random() * W, y: -Math.random() * H * .5, vx: Math.random() - .5, vy: Math.random() * 2 + 1, g: .02, s: Math.random() * 10 + 22, c: "#fff", r: 0, vr: .02, e: sprite(pick(["🌸", "🌼", "🌺"]), 48), life: 1 });
    const now0 = performance.now(); HO.end = Math.max(HO.end, now0 + (big ? 4200 : 2200)); HO.fade = now0 + (big ? 1800 : 1100);
    if (HO.raf) return;
    const c = HO.c; let last = now0;
    const fr = now => {
      const dt = Math.min(3, (now - last) / 16.7); last = now; c.clearRect(0, 0, W, H);
      const fade = now > HO.fade ? .016 * dt : 0; let j = 0;
      for (let i = 0; i < P.length; i++) { const p = P[i]; p.vy += p.g * dt; p.vx *= .99; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.life -= fade;
        if (p.life <= 0 || p.y > H + 40) continue; P[j++] = p;
        c.globalAlpha = p.life; const co = Math.cos(p.r), si = Math.sin(p.r); c.setTransform(co * HO.dpr, si * HO.dpr, -si * HO.dpr, co * HO.dpr, p.x * HO.dpr, p.y * HO.dpr);
        if (p.e) c.drawImage(p.e, -p.s / 2, -p.s / 2, p.s, p.s); else { c.fillStyle = p.c; c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); } }
      P.length = j; c.setTransform(HO.dpr, 0, 0, HO.dpr, 0, 0); c.globalAlpha = 1;
      if (now < HO.end && P.length && !document.hidden) HO.raf = requestAnimationFrame(fr);
      else { HO.raf = 0; P.length = 0; c.clearRect(0, 0, W, H); HO.cv.remove(); }
    };
    HO.raf = requestAnimationFrame(fr);
  }

  /* ---------------- pháp bảo (hình vẽ dùng chung) ---------------- */
  // 10 pháp bảo – symbol SVG dùng chung (vẽ 1 lần, các nơi khác chỉ <use>)
  const PB_SVG = (() => {
    const g = REALM.map(({ c1: a, c2: b }, i) => `<linearGradient id="tcgG${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>`).join("")
      + `<linearGradient id="tcgRb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".25" stop-color="#ffd93d"/><stop offset=".5" stop-color="#6bff95"/><stop offset=".75" stop-color="#4dabff"/><stop offset="1" stop-color="#c77dff"/></linearGradient>`
      + `<radialGradient id="tcgOrb" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9fd0ff"/><stop offset="1" stop-color="#1f3f9a"/></radialGradient>`
      + `<radialGradient id="tcgMir" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dff3ff"/><stop offset="1" stop-color="#9ccbe8"/></radialGradient>`;
    const K = 'stroke="#2a2340" stroke-width="1.6" stroke-linejoin="round"';
    const S = [
      // 0 Túi Trữ Vật
      `<path d="M20 25 C9 33 9 55 32 57 C55 55 55 33 44 25 Z" fill="url(#tcgG0)" ${K}/><path d="M22 14 C26 18 38 18 42 14 L44 25 L20 25 Z" fill="url(#tcgG0)" ${K}/><rect x="18" y="23" width="28" height="5" rx="2.5" fill="#c0392b" ${K}/><path d="M40 26 C46 30 47 35 44 38 M41 26 C38 32 40 36 42 39" fill="none" stroke="#c0392b" stroke-width="2" stroke-linecap="round"/><path d="M32 36 l6 6 -6 7 -6 -7z" fill="#22D1FD" ${K}/><path d="M32 36 v13 M26 42 h12" stroke="#fff" stroke-width=".8" opacity=".7"/>`,
      // 1 Thanh Phong Kiếm
      `<g transform="rotate(45 32 32)"><path d="M32 3 L36.5 11 L36.5 39 L27.5 39 L27.5 11 Z" fill="url(#tcgG1)" ${K}/><path d="M32 6 V38" stroke="#fff" stroke-width="1" opacity=".8"/><path d="M19 39 Q32 44 45 39 L45 43 Q32 48 19 43 Z" fill="#c9a227" ${K}/><rect x="29" y="44" width="6" height="11" rx="2" fill="#5b3a29" ${K}/><circle cx="32" cy="58" r="3.4" fill="#c9a227" ${K}/></g><path d="M6 20 C14 14 20 22 28 16 M38 52 C46 46 52 54 60 48" fill="none" stroke="#7fd8ff" stroke-width="2" stroke-linecap="round" opacity=".9"/>`,
      // 2 Tử Kim Đan Lô
      `<path d="M24 56 C21 51 26 49 25 45 C29 48 30 52 28 56 Z M36 56 C34 51 38 49 37 45 C41 48 42 52 40 56 Z" fill="#ff7a1a"/><path d="M18 52 l-3 7 M46 52 l3 7 M32 54 v6" stroke="#2a2340" stroke-width="3" stroke-linecap="round"/><path d="M13 29 H51 C51 45 44 53 32 53 C20 53 13 45 13 29 Z" fill="url(#tcgG2)" ${K}/><path d="M13 33 C7 33 7 41 13 41 M51 33 C57 33 57 41 51 41" fill="none" stroke="#2a2340" stroke-width="2.2"/><rect x="10" y="25" width="44" height="5" rx="2" fill="url(#tcgG2)" ${K}/><path d="M18 25 C18 15 46 15 46 25 Z" fill="url(#tcgG2)" ${K}/><circle cx="32" cy="13" r="3.4" fill="#c9a227" ${K}/><path d="M24 39 h16 M28 44 h8" stroke="#7a2e0e" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`,
      // 3 Bát Quái Huyền Quang Kính
      `<path d="M24 5 H40 L55 20 V36 L40 51 H24 L9 36 V20 Z" transform="translate(0 4)" fill="url(#tcgG3)" ${K}/><circle cx="32" cy="32" r="13.5" fill="url(#tcgMir)" ${K}/><g stroke="#2a2340" stroke-width="2" stroke-linecap="round"><path d="M28 13 h8 M28 16 h3 M33 16 h3 M28 48 h8 M28 51 h8 M13 28 v8 M51 28 v3 M51 33 v3 M17.5 17.5 l4 4 M42.5 42.5 l4 4 M46.5 17.5 l-4 4 M21.5 42.5 l-4 4"/></g><path d="M25 27 C27 23 31 21 35 22" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
      // 4 Càn Khôn Phiến
      `<path d="M22.2 47.1 L4.1 34.5 A34 34 0 0 1 59.9 34.5 L41.8 47.1 A12 12 0 0 0 22.2 47.1 Z" fill="url(#tcgG4)" ${K}/><g stroke="#8a5a00" stroke-width="1.2" opacity=".75"><path d="M32 54 L4.1 34.5 M32 54 L12.7 26.2 M32 54 L22 21.5 M32 54 L32 20 M32 54 L42 21.5 M32 54 L51.3 26.2 M32 54 L59.9 34.5"/></g><path d="M8 31 A30 30 0 0 1 56 31" fill="none" stroke="#c0392b" stroke-width="2.2"/><circle cx="32" cy="34" r="6" fill="#fff" ${K}/><path d="M32 28 A3 3 0 0 1 32 34 A3 3 0 0 0 32 40 A6 6 0 0 1 32 28 Z" fill="#2a2340"/><circle cx="32" cy="54" r="3" fill="#c0392b" ${K}/><path d="M32 57 v5" stroke="#c0392b" stroke-width="2"/>`,
      // 5 Hư Không Linh Châu
      `<path d="M14 52 C20 46 26 50 32 47 C38 50 44 46 50 52 C44 58 20 58 14 52 Z" fill="url(#tcgG5)" ${K}/><circle cx="32" cy="28" r="19" fill="url(#tcgOrb)" ${K}/><path d="M32 28 m-9 0 a9 9 0 1 1 9 9 a6 6 0 1 1 -6 -6 a3 3 0 1 1 3 3" fill="none" stroke="#e6f6ff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/><circle cx="25" cy="20" r="3.5" fill="#fff" opacity=".9"/><path d="M52 10 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z M10 12 l1 2.4 2.4 1 -2.4 1 -1 2.4 -1 -2.4 -2.4 -1 2.4 -1z" fill="#fff"/>`,
      // 6 Thất Tinh Bảo Kiếm
      `<path d="M32 2 L38 10 L38 42 L26 42 L26 10 Z" fill="url(#tcgG6)" ${K}/><path d="M32 6 V41" stroke="#fff" stroke-width=".9" opacity=".6"/><g fill="#fffbe0" stroke="#7a5c00" stroke-width=".6"><circle cx="30" cy="12" r="1.9"/><circle cx="34.5" cy="15" r="1.9"/><circle cx="33" cy="20" r="1.9"/><circle cx="29.5" cy="23.5" r="1.9"/><circle cx="31" cy="29" r="1.9"/><circle cx="34" cy="34" r="1.9"/><circle cx="30" cy="38" r="1.9"/></g><path d="M14 42 C20 46 26 44 32 47 C38 44 44 46 50 42 L50 47 C44 50 38 49 32 52 C26 49 20 50 14 47 Z" fill="#d4a017" ${K}/><rect x="28.5" y="51" width="7" height="8" rx="2" fill="#1b5e3b" ${K}/><path d="M32 59 l4 4 -4 0 -4 0z" fill="#d4a017" ${K}/>`,
      // 7 Cửu Long Thần Đỉnh
      `<path d="M17 20 V9 H23 V20 M41 20 V9 H47 V20" fill="none" stroke="#2a2340" stroke-width="2.4"/><path d="M17 9 H23 M41 9 H47" stroke="url(#tcgG7)" stroke-width="0"/><rect x="9" y="19" width="46" height="6" rx="2" fill="url(#tcgG7)" ${K}/><path d="M12 25 H52 L49 47 H15 Z" fill="url(#tcgG7)" ${K}/><path d="M17 47 v12 M47 47 v12 M27 47 v9 M37 47 v9" stroke="#2a2340" stroke-width="3.4" stroke-linecap="round"/><path d="M17 31 c3 -4 6 4 9 0 s6 4 9 0 s6 4 9 0 s6 4 3 0" fill="none" stroke="#ffd93d" stroke-width="2" stroke-linecap="round"/><path d="M19 39 c3 3 6 -3 9 0 s6 3 9 0 s6 -3 8 0" fill="none" stroke="#ffd93d" stroke-width="1.6" stroke-linecap="round" opacity=".85"/><circle cx="32" cy="35" r="3" fill="#ffd93d" ${K}/>`,
      // 8 Tử Tiêu Thần Lôi Kiếm
      `<g transform="rotate(-45 32 32)"><path d="M32 3 L37 11 L37 39 L27 39 L27 11 Z" fill="url(#tcgG8)" ${K}/><path d="M33 9 L30 19 L34 19 L30 31 L35 18 L31 18 L34 9 Z" fill="#fff59d" stroke="#7b3fe4" stroke-width=".6"/><path d="M19 39 L45 39 L42 44 L22 44 Z" fill="#4a2a8a" ${K}/><rect x="29" y="44" width="6" height="11" rx="2" fill="#2a1a4a" ${K}/><circle cx="32" cy="58" r="3.4" fill="#ffd93d" ${K}/></g><path d="M50 6 L44 18 L50 18 L42 32" fill="none" stroke="#ffe66d" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 40 L9 49 L14 49 L8 59" fill="none" stroke="#c9a2ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`,
      // 9 Hỗn Nguyên Tiên Ấn
      `<circle cx="32" cy="32" r="29" fill="none" stroke="url(#tcgRb)" stroke-width="3" opacity=".9"/><rect x="14" y="36" width="36" height="20" rx="3" fill="url(#tcgG9)" ${K}/><rect x="17" y="39" width="30" height="14" rx="1.5" fill="none" stroke="#8a5a00" stroke-width="1.2"/><path d="M22 36 C22 24 42 24 42 36 Z" fill="url(#tcgG9)" ${K}/><circle cx="32" cy="20" r="7" fill="url(#tcgRb)" ${K}/><circle cx="29.5" cy="17.5" r="2" fill="#fff" opacity=".9"/><circle cx="32" cy="46" r="5" fill="#fff" stroke="#8a5a00" stroke-width="1"/><path d="M32 41 A2.5 2.5 0 0 1 32 46 A2.5 2.5 0 0 0 32 51 A5 5 0 0 1 32 41 Z" fill="#c0392b"/>`
    ];
    return `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${g}${S.map((p, i) => `<symbol id="tcgB${i}" viewBox="0 0 64 64">${p}</symbol>`).join("")}</defs></svg>`;
  })();
  const cup = (i, sz, cls) => `<svg class="tcg-cup ${cls || ""}" width="${sz}" height="${sz}" viewBox="0 0 64 64" aria-hidden="true"><use href="#tcgB${i}" xlink:href="#tcgB${i}"/></svg>`;

  /* ---------------- CSS ---------------- */
  const css = `
.tcg-bar{background:linear-gradient(90deg,#1a0f3d,#2b1466 45%,#0f3a5c);border-bottom:2px solid #f1d27a;position:relative;overflow:hidden}
.tcg-bar:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 15% 50%,rgba(241,210,122,.25),transparent 30%),radial-gradient(circle at 85% 50%,rgba(34,209,253,.22),transparent 30%);pointer-events:none}
.tcg-bar button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:12px;width:100%;max-width:1200px;margin:0 auto;padding:10px 16px;color:#fff;position:relative;-webkit-tap-highlight-color:transparent}
.tcg-bar b{font-size:17px;letter-spacing:.06em;text-transform:uppercase;background:linear-gradient(90deg,#fff3b0,#f1d27a,#ffb347);-webkit-background-clip:text;background-clip:text;color:transparent}
.tcg-bar small{font-size:13px;color:#cfe8ff}
.tcg-bar .go{padding:6px 14px;border-radius:999px;background:linear-gradient(135deg,#f1d27a,#d4a017);color:#2b1466;font-weight:800;font-size:13px;box-shadow:0 0 14px rgba(241,210,122,.6);animation:tcgPulse 1.8s 5}
@keyframes tcgPulse{50%{transform:scale(1.06)}}
@media(max-width:600px){.tcg-bar small{display:none}.tcg-bar b{font-size:15px}}
.tcg-ov{position:fixed;inset:0;z-index:3000;display:none;background:radial-gradient(circle at 50% 0,#2b1466,#0b0b24 60%,#050512);color:#eef2ff;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:"Be Vietnam Pro",Arial,sans-serif}
.tcg-ov.open{display:block}
.tcg-ov,.tcg-mod{touch-action:manipulation}
.tcg-opt:active,.tcg-card:active,.tcg-chip:active{transform:scale(.97)}
.tcg-ov:before{content:"";position:fixed;inset:0;background-image:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 80%,#fff,transparent),radial-gradient(1.5px 1.5px at 40% 60%,#f1d27a,transparent),radial-gradient(1px 1px at 90% 20%,#fff,transparent),radial-gradient(1px 1px at 10% 90%,#9ad,transparent);opacity:.6;pointer-events:none}
.tcg-top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 12px;background:rgba(10,8,36,.96);border-bottom:1px solid rgba(241,210,122,.35)}
.tcg-top .t{flex:1;min-width:120px;font-weight:700;color:#f1d27a;font-size:15px;line-height:1.25}
.tcg-top .t small{display:block;color:#b9c3ff;font-weight:500;font-size:12px}
.tcg-b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 14px;border-radius:12px;font-weight:700;font-size:14px;line-height:1.2;-webkit-tap-highlight-color:transparent;transition:transform .12s}
.tcg-b:active{transform:scale(.96)}
.tcg-b.gold{background:linear-gradient(135deg,#fff3b0,#f1d27a 45%,#d4a017);color:#2b1466;box-shadow:0 4px 16px rgba(212,160,23,.35)}
.tcg-b.ghost{border:1.5px solid rgba(241,210,122,.6);color:#f1d27a}
.tcg-b.sys{background:linear-gradient(135deg,#0ff,#1e88e5);color:#04123a;box-shadow:0 0 14px rgba(0,255,255,.45)}
.tcg-b.sys.hint{animation:tcgSys 1.2s 6}
@keyframes tcgSys{50%{transform:scale(1.07)}}
.tcg-b.red{background:#3a1030;border:1.5px solid #ff5d73;color:#ffb3c1}
.tcg-b[disabled]{opacity:.45;pointer-events:none}
.tcg-x{all:unset;cursor:pointer;font-size:26px;color:#f1d27a;padding:0 6px}
.tcg-main{position:relative;max-width:820px;margin:0 auto;padding:18px 14px 70px}
.tcg-h{font-family:"Playfair Display",Georgia,serif;font-size:26px;color:#f1d27a;text-align:center;margin:6px 0 4px;text-shadow:0 0 18px rgba(241,210,122,.35)}
.tcg-p{text-align:center;color:#c9d2ff;font-size:14.5px;margin:0 0 16px}
.tcg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.tcg-card{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,rgba(255,255,255,.08),rgba(255,255,255,.03));border:1.5px solid rgba(241,210,122,.35);color:#fff;font-weight:700;font-size:15.5px;line-height:1.35;transition:transform .15s,border-color .15s}
.tcg-card:hover{transform:translateY(-2px);border-color:#f1d27a}
.tcg-card .ic{font-size:26px;flex:none}
.tcg-card small{display:block;font-weight:500;font-size:12.5px;color:#b9c3ff;margin-top:2px}
.tcg-card.off{opacity:.5;cursor:default}
.tcg-card.off:hover{transform:none;border-color:rgba(241,210,122,.35)}
.tcg-note{margin:14px 0;padding:12px 14px;border-radius:14px;background:rgba(0,255,255,.07);border:1px solid rgba(0,255,255,.35);color:#d6fbff;font-size:14px;line-height:1.5}
.tcg-map{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin:14px 0}
@media(max-width:560px){.tcg-map{grid-template-columns:repeat(2,1fr)}}
.tcg-node{border-radius:14px;padding:10px 6px;text-align:center;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.15);font-size:12.5px;color:#c9d2ff}
.tcg-node b{display:block;color:#fff;font-size:13.5px;margin-top:2px}
.tcg-node.done{border-color:#f1d27a;background:rgba(241,210,122,.12)}
.tcg-node.cur{border-color:#0ff;box-shadow:0 0 16px rgba(0,255,255,.45)}
.tcg-node.lock{opacity:.6}
.tcg-node .pb{display:block;color:#f1d27a;font-size:11.5px;line-height:1.25;margin-top:2px}
.tcg-cup{display:block;margin:0 auto}.tcg-cup.sil{filter:brightness(0) opacity(.45)}
.tcg-pc{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11.5px;font-weight:700;color:#fff;background:var(--pc);vertical-align:middle;margin:0 2px}
.tcg-kho{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:12px 0;text-align:center}
.tcg-kho .it{padding:10px 8px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(241,210,122,.35)}
.tcg-kho .it b{display:block;color:#f1d27a;font-size:14px;margin:4px 0 2px}.tcg-kho .it small{display:block;color:#c9d2ff;font-size:12px;line-height:1.35;margin-top:4px}
.tcg-kho .it.off{opacity:.75;border-style:dashed}
@media(max-width:420px){.tcg-kho{grid-template-columns:1fr 1fr}}
.tcg-acts{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0}
.tcg-q{position:relative;background:#fbf7ee;color:#14203a;border-radius:18px;padding:18px 16px;border:2px solid #f1d27a;box-shadow:0 10px 40px rgba(0,0,0,.4);font-size:16.5px;line-height:1.6}
.tcg-q .qt{margin-bottom:12px}
.tcg-q.shake{animation:tcgShake .45s}
@keyframes tcgShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.tcg-fig{display:block;max-width:100%;width:340px;height:auto;margin:8px auto 12px;background:#fff;border-radius:10px}
.tcg-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:520px){.tcg-opts{grid-template-columns:1fr}}
.tcg-opt{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:#fff;border:2px solid #d9cfb4;color:#14203a;font-size:16px;min-height:52px;transition:border-color .12s,background .12s}
.tcg-opt:hover{border-color:#0b1f5c}
.tcg-opt .k{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#0b1f5c;color:#f1d27a;font-weight:800;font-size:14px}
.tcg-opt.ok{border-color:#1a7f37;background:#e8f7ec}
.tcg-opt.bad{border-color:#d62828;background:#fdecea}
.tcg-tf{display:flex;gap:12px}
.tcg-tf .tcg-opt{flex:1;justify-content:center;font-weight:800;font-size:17px}
.tcg-num{display:flex;gap:10px;flex-wrap:wrap}
.tcg-num input{flex:1;min-width:160px;font:inherit;font-size:20px;padding:10px 14px;border-radius:12px;border:2px solid #d9cfb4;color:#14203a;background:#fff}
.tcg-num input:focus{outline:none;border-color:#0b1f5c}
.tcg-keys{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.tcg-key{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:10px;background:#0b1f5c;color:#fff;font-weight:700;font-size:14px;min-height:42px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.tcg-key b{font-size:20px;line-height:1;color:#f1d27a}.tcg-key.del{background:#5b2333;font-size:18px;padding:8px 14px}
.tcg-key:active{transform:scale(.95)}
.tcg-hint{margin:8px 0 0;font-size:13.5px;color:#5d6678}
.tcg-ord{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:8px;touch-action:none}
.tcg-oi{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:#fff;border:2px dashed #b9a76f;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none}
.tcg-oi .hd{color:#b9a76f;font-size:20px;flex:none}
.tcg-oi.sel{border-color:#0b1f5c;border-style:solid;background:#eef3ff}
.tcg-oi.ph{opacity:.25}
.tcg-oi.drag{position:fixed;z-index:4000;pointer-events:none;box-shadow:0 12px 30px rgba(0,0,0,.35);border-style:solid;border-color:#0b1f5c}
.tcg-slot{display:inline-flex;align-items:center;justify-content:center;min-width:64px;min-height:40px;padding:2px 8px;margin:0 4px;border-radius:10px;border:2px dashed #0b1f5c;background:#eef3ff;vertical-align:middle;cursor:pointer}
.tcg-slot.full{border-style:solid;background:#fff6d6}
.tcg-slot.hot{background:#d6f5ff}
.tcg-pool{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0;padding:12px;border-radius:12px;background:#f1ead6;min-height:58px;touch-action:none}
.tcg-chip{display:inline-flex;align-items:center;justify-content:center;min-width:52px;min-height:40px;padding:4px 12px;border-radius:10px;background:#0b1f5c;color:#fff;font-weight:700;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;box-shadow:0 3px 8px rgba(0,0,0,.2)}
.tcg-chip .katex{color:#fff}
.tcg-chip.sel{outline:3px solid #f1d27a}
.tcg-chip.drag{position:fixed;z-index:4000;pointer-events:none}
.tcg-fb{margin-top:14px;padding:12px 14px;border-radius:12px;font-size:15px;line-height:1.6}
.tcg-fb.ok{background:#e8f7ec;border:1.5px solid #1a7f37}
.tcg-fb.bad{background:#fff4e5;border:1.5px solid #e08a00}
.tcg-fb .stp{color:#1e5bd8}.tcg-fb .kl{color:#d62828}
.tcg-lgbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;margin:2px 0 6px;padding-bottom:6px;border-bottom:1px dashed rgba(20,32,58,.22)}
.tcg-lgbar .lb{font-weight:800;color:#0b2c5c;font-size:13.5px}
.tcg-ctb{all:unset;cursor:pointer;padding:6px 14px;border-radius:20px;font-weight:800;font-size:13.5px;background:linear-gradient(135deg,#fff3b0,#f1d27a 55%,#d4a017);color:#0b1f3a;border:1.5px solid #b8860b;box-shadow:0 2px 8px rgba(184,134,11,.3);white-space:nowrap}
.tcg-ctb:hover{filter:brightness(1.06)}.tcg-ctb:focus-visible{outline:2px solid #1e5bd8;outline-offset:2px}
.tcg-det{margin:6px 0 10px 4px;padding:9px 12px;border-left:4px solid #1e5bd8;background:#eef4ff;border-radius:0 10px 10px 0;font-size:14.5px;line-height:1.7;color:#14203a;text-align:left}
.tcg-det[hidden]{display:none}.tcg-lg2.mo .tcg-det+br{display:none}
.tcg-det .dt{font-weight:800;color:#0b3d91;font-size:12.5px;margin-bottom:2px}
.tcg-det .dh{color:#0b3d91}.tcg-det .dot{color:#1e5bd8;font-weight:800}
.tcg-box .tcg-det .katex,.tcg-det .katex{color:#14203a}
.tcg-fb details summary{cursor:pointer;color:#0b1f5c;font-weight:700}
.tcg-dots{display:flex;gap:6px;justify-content:center;margin:0 0 12px}
.tcg-dots i{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.3)}
.tcg-dots i.on{background:#f1d27a;border-color:#f1d27a}.tcg-dots i.now{background:#0ff;border-color:#0ff;box-shadow:0 0 8px #0ff}
.tcg-stat{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:10px 0}
.tcg-stat div{min-width:96px;padding:10px;border-radius:14px;text-align:center;background:rgba(255,255,255,.06);border:1px solid rgba(241,210,122,.3)}
.tcg-stat b{display:block;font-size:22px;color:#f1d27a}.tcg-stat small{color:#c9d2ff;font-size:12px}
.tcg-mod{position:fixed;inset:0;z-index:3500;background:rgba(5,5,18,.78);display:flex;align-items:flex-start;justify-content:center;padding:24px 12px;overflow-y:auto}
.tcg-box{position:relative;max-width:560px;width:100%;border-radius:22px;padding:22px 18px;background:linear-gradient(160deg,#1d1250,#0f1f45);border:2px solid #f1d27a;box-shadow:0 0 60px rgba(241,210,122,.35);text-align:center;color:#eef2ff;animation:tcgIn .35s}
@keyframes tcgIn{from{transform:scale(.7);opacity:0}to{transform:scale(1);opacity:1}}
.tcg-box h3{font-family:"Playfair Display",Georgia,serif;font-size:25px;color:#f1d27a;margin:6px 0}
.tcg-box p{color:#d7deff;font-size:15px;line-height:1.55;margin:6px 0}
.tcg-cupw{display:inline-block;margin:0 auto;animation:tcgCup 2.2s ease-in-out 4;will-change:transform}.tcg-cupw svg{filter:drop-shadow(0 0 14px rgba(241,210,122,.7))}
@keyframes tcgCup{50%{transform:translateY(-8px) rotate(-4deg)}}
.tcg-sys{text-align:left;background:linear-gradient(160deg,#03263a,#062a55);border-color:#0ff;box-shadow:0 0 50px rgba(0,255,255,.35)}
.tcg-sys h3{color:#7ff;text-align:center;font-family:inherit;letter-spacing:.08em}
.tcg-sys ol{margin:10px 0 4px 20px;padding:0;color:#e6fdff;font-size:15px;line-height:1.7}
.tcg-sys li{margin:6px 0}
.tcg-sys .ht-sgk{text-align:center;font-size:12.5px;color:#9fd8e8;margin:0 0 8px}
.tcg-sys .ht-top{text-align:right;margin:0 0 6px}.tcg-sys .ht-top .tcg-lnk{color:#7ff}
.tcg-sys details.ht-bai{margin:8px 0;border:1px solid rgba(0,255,255,.35);border-radius:12px;background:rgba(0,40,70,.55);overflow:hidden}
.tcg-sys details.ht-bai>summary{cursor:pointer;list-style:none;padding:9px 12px;font-weight:800;color:#f1d27a;display:flex;justify-content:space-between;gap:8px;align-items:center}
.tcg-sys details.ht-bai>summary::-webkit-details-marker{display:none}
.tcg-sys details.ht-bai>summary::before{content:"▸";color:#7ff;margin-right:6px}.tcg-sys details.ht-bai[open]>summary::before{content:"▾"}
.tcg-sys details.ht-bai>summary span{flex:1;text-align:left}.tcg-sys details.ht-bai>summary small{font-weight:600;color:#9fd8e8;font-size:12px;white-space:nowrap}
.tcg-sys details.ht-bai ul{margin:0;padding:2px 14px 10px 30px;color:#e6fdff;font-size:15px;line-height:1.7}
.tcg-sys details.ht-bai li{margin:6px 0}.tcg-sys details.ht-bai li b{color:#9ff}
.tcg-bkp .ht-b,.tcg-bk .ht-b{display:block;font-size:12px;opacity:.75;margin-top:2px}
.tcg-sys .katex,.tcg-box .katex,.tcg-bk .katex,.tcg-node .katex{color:#fff}
.tcg-bk{text-align:left;margin:12px 0;padding:12px 14px;border-radius:14px;background:rgba(0,255,255,.06);border:1px solid rgba(0,255,255,.35)}
.tcg-bk b{color:#7ff}.tcg-bk ul{margin:6px 0 0 18px;padding:0;line-height:1.7;font-size:14.5px}
.tcg-cv{position:fixed;inset:0;width:100vw;height:100vh;z-index:3600;pointer-events:none}
.tcg-toast{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:3700;padding:10px 18px;border-radius:999px;background:linear-gradient(135deg,#fff3b0,#f1d27a);color:#2b1466;font-weight:800;box-shadow:0 8px 24px rgba(0,0,0,.35);animation:tcgIn .3s}
.tcg-name{display:flex;gap:8px;justify-content:center;margin:8px 0 2px}
.tcg-bg{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0;contain:strict;transform:translateZ(0)}
.tcg-moon{position:absolute;right:8%;top:9%;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#fffbe6,#f6e7a8 45%,rgba(241,210,122,.15) 70%,transparent 72%);box-shadow:0 0 80px 30px rgba(241,210,122,.18);opacity:.85}
.tcg-mt{position:absolute;left:0;right:0;bottom:0;width:100%;height:38vh}
.tcg-cloud{position:absolute;height:70px;width:420px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(214,200,255,.22),rgba(214,200,255,0) 70%);animation:tcgCloud 60s linear infinite;will-change:transform}
.tcg-cloud.c1{top:22%;left:-30%}.tcg-cloud.c2{top:46%;left:-40%;animation-duration:85s;animation-delay:-30s;width:560px}.tcg-cloud.c3{top:64%;left:-35%;animation-duration:70s;animation-delay:-50s}
@keyframes tcgCloud{to{transform:translateX(170vw)}}
.tcg-sp{position:absolute;bottom:-10px;width:4px;height:4px;border-radius:50%;background:var(--rc1,#f1d27a);box-shadow:none;background:radial-gradient(circle,#fff 0,var(--rc1,#f1d27a) 35%,transparent 70%);width:10px;height:10px;animation:tcgSp 10s linear infinite;opacity:0;will-change:transform,opacity}
@keyframes tcgSp{0%{transform:translateY(0) translateX(0);opacity:0}10%{opacity:.9}100%{transform:translateY(-105vh) translateX(30px);opacity:0}}
.tcg-top,.tcg-main{position:relative;z-index:2}
.tcg-q{box-shadow:0 0 0 1px rgba(255,255,255,.4) inset,0 0 38px -6px var(--rc,#f1d27a),0 14px 40px rgba(0,0,0,.45)!important;background:linear-gradient(180deg,#fffaf0,#f7efd9)!important}
.tcg-q:before{content:"";position:absolute;inset:-3px;border-radius:21px;padding:2px;background:linear-gradient(120deg,var(--rc1,#fff3b0),var(--rc,#d4a017),#22D1FD,var(--rc1,#fff3b0));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.tcg-b.gold{position:relative;overflow:hidden}
.tcg-b.gold:after{content:"";position:absolute;top:0;left:0;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent);transform:translateX(-160%) skewX(-20deg);animation:tcgShine 3.2s infinite;will-change:transform}
@keyframes tcgShine{0%,60%{transform:translateX(-160%) skewX(-20deg)}100%{transform:translateX(330%) skewX(-20deg)}}
.tcg-h{background:linear-gradient(90deg,#fff3b0,#f1d27a,#ffd27a,#fff3b0);-webkit-background-clip:text;background-clip:text;color:transparent}
.tcg-top .t{text-shadow:0 0 12px var(--rc,#f1d27a)}
.tcg-node.cur{box-shadow:0 0 22px var(--rc,#0ff)!important}
.tcg-vat{display:table;margin-bottom:6px;padding:4px 12px;border-radius:999px;background:linear-gradient(90deg,#2b1466,#0f3a5c);color:#fff3b0;font-weight:800;font-size:14px;box-shadow:0 0 12px var(--rc,#f1d27a)}
.tcg-vat span{color:#9ff;font-weight:600}
.tcg-name input{font:inherit;padding:8px 12px;border-radius:10px;border:1.5px solid rgba(241,210,122,.6);background:rgba(255,255,255,.08);color:#fff;width:200px}
`;
  const css3 = `
.tcg-prof{margin:6px auto 4px;max-width:680px;padding:12px 10px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(241,210,122,.35)}
.tcg-name{flex-wrap:wrap}
.tcg-name select{font:inherit;padding:8px 10px;border-radius:10px;border:1.5px solid rgba(241,210,122,.6);background:#1d1250;color:#fff}
.tcg-prof .tcg-stat div{min-width:118px;flex:1 1 118px;max-width:170px}
.tcg-prof .tcg-stat b{font-size:19px}
.tcg-dhs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:4px;font-size:12.5px;color:#b9c3ff;text-align:center}
.tcg-dh{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;font-weight:800;font-size:11.5px;line-height:1.35;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);color:#fff;white-space:nowrap;vertical-align:middle}
.tcg-dh.r1{background:linear-gradient(135deg,#fff3b0,#e0b02a);color:#3a2300;border-color:#ffe08a;box-shadow:0 0 10px rgba(241,210,122,.55)}
.tcg-dh.r2{background:linear-gradient(135deg,#ffffff,#aab7c8);color:#1d2635;border-color:#e6edf5}
.tcg-dh.r3{background:linear-gradient(135deg,#ffd6b0,#c0763a);color:#2e1400;border-color:#ffc58f}
.tcg-dh.gc{background:linear-gradient(135deg,#d9c9ff,#6a3fe4);color:#fff;border-color:#e4d9ff}
.tcg-dh.old{opacity:.9}
.tcg-wg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.tcg-world{all:unset;box-sizing:border-box;cursor:pointer;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:3px;padding:14px 16px 12px;border-radius:18px;background:linear-gradient(150deg,var(--wc2),rgba(255,255,255,.03) 72%);border:1.5px solid var(--wc);color:#fff;min-height:138px;transition:transform .15s,box-shadow .15s;-webkit-tap-highlight-color:transparent}
.tcg-world:hover{transform:translateY(-3px);box-shadow:0 0 22px var(--wc2)}
.tcg-world .wi{font-size:30px;line-height:1.1}
.tcg-world b{font-family:"Playfair Display",Georgia,serif;font-size:21px;color:#fff3b0;line-height:1.2}
.tcg-world small{color:#d7deff;font-size:12.5px;line-height:1.4}
.tcg-world .wp{margin-top:auto;padding-top:6px;font-size:12px;color:#9ff;font-weight:700}
.tcg-world .wl{position:absolute;top:10px;right:12px;font-size:11.5px;font-weight:800;padding:2px 9px;border-radius:999px;background:rgba(0,0,0,.35);color:#f1d27a;border:1px solid var(--wc)}
.tcg-world.off{cursor:default;opacity:.55;border-style:dashed}
.tcg-world.off:hover{transform:none;box-shadow:none}
.tcg-tabs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}
.tcg-tab{all:unset;cursor:pointer;padding:7px 11px;border-radius:999px;font-size:13px;font-weight:700;border:1.5px solid rgba(241,210,122,.45);color:#f1d27a;-webkit-tap-highlight-color:transparent}
.tcg-tab.on{background:linear-gradient(135deg,#fff3b0,#d4a017);color:#2b1466;border-color:#f1d27a}
.tcg-keysel{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}
.tcg-chipk{all:unset;cursor:pointer;padding:5px 10px;border-radius:10px;font-size:12.5px;border:1px solid rgba(0,255,255,.4);color:#c9f7ff}
.tcg-chipk.on{background:rgba(0,255,255,.18);border-color:#0ff;color:#fff;font-weight:700}
.tcg-dhrow{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 10px}
.tcg-rows{display:flex;flex-direction:column;gap:6px;text-align:left;margin:8px 0}
.tcg-row{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12)}
.tcg-row.top1{background:linear-gradient(90deg,rgba(241,210,122,.3),rgba(255,255,255,.04));border-color:#f1d27a}
.tcg-row.top2{background:linear-gradient(90deg,rgba(200,214,230,.24),rgba(255,255,255,.04));border-color:#c8d6e6}
.tcg-row.top3{background:linear-gradient(90deg,rgba(217,147,90,.26),rgba(255,255,255,.04));border-color:#d9935a}
.tcg-row.me{outline:2px solid #0ff;outline-offset:1px}
.tcg-row .rk{flex:none;width:34px;text-align:center;font-weight:800;font-size:17px;color:#f1d27a}
.tcg-row .nm{flex:1;min-width:0}
.tcg-row .nm b{display:block;color:#fff;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tcg-row .nm small{display:flex;flex-wrap:wrap;gap:4px;align-items:center;color:#b9c3ff;font-size:12px;margin-top:2px}
.tcg-row .v{flex:none;font-weight:800;color:#fff3b0;font-size:14px;text-align:right}
.tcg-sep{text-align:center;color:#9fb0d0}
.tcg-mine{margin:8px 0;padding:8px 12px;border-radius:12px;background:rgba(0,255,255,.07);border:1px dashed rgba(0,255,255,.4);font-size:14px;color:#d6fbff}
.tcg-cd{font-size:13.5px;color:#9ff;margin:4px 0}
.tcg-box.tcg-bxh,.tcg-box.tcg-wide{max-width:680px}
.tcg-tkl{display:flex;flex-direction:column;gap:10px;text-align:left;margin:10px 0}
.tcg-tki{padding:12px 14px;border-radius:14px;background:#fbf7ee;color:#14203a;border:1.5px solid #f1d27a}
.tcg-tki .mt{font-size:12.5px;color:#6b5a2a;font-weight:700;margin-bottom:4px}.tcg-tki .mt .s{color:#d62828}
.tcg-tki .qq{font-size:15px;line-height:1.55;max-height:9.5em;overflow:hidden}
.tcg-box .tcg-tki .katex,.tcg-box .tcg-q .katex{color:#14203a}
.tcg-box .tcg-q .tcg-chip .katex{color:#fff}
.tcg-b.ghost.dk{color:#0b1f5c;border-color:#0b1f5c}
.tcg-b.dim{opacity:.6}
.tcg-rv{text-align:left;margin:10px 0}
.tcg-rv .tcg-hint{margin-top:8px;font-size:13.5px;color:#5d6678}
.tcg-tkn{margin-top:8px;font-size:13.5px;color:#5b3a00;font-weight:600}
.tcg-clock{font-weight:800;font-size:17px;color:#0ff;padding:4px 12px;border-radius:999px;border:1.5px solid #0ff;font-variant-numeric:tabular-nums;white-space:nowrap}
@media(max-width:560px){.tcg-wg{grid-template-columns:1fr 1fr;gap:10px}.tcg-world{min-height:0;padding:12px 11px 10px}.tcg-world b{font-size:17px}.tcg-world small{font-size:11.5px}.tcg-world .wi{font-size:26px}.tcg-world .wl{position:static;align-self:flex-start;order:-1;margin-bottom:2px;font-size:10.5px}.tcg-world .wp{font-size:11px}}
@media(max-width:520px){.tcg-tab{font-size:12.5px;padding:6px 9px}.tcg-prof .tcg-stat div{min-width:44%;max-width:none}}
`;
  const css2 = `
html.tcg-on body>*:not(#tcgOv):not(#tcgMod):not(.tcg-cv):not(.tcg-toast):not(.tcg-oi):not(.tcg-chip){visibility:hidden!important}
html.tcg-on,html.tcg-on body{overflow:hidden!important}
html.tcg-on body>:not(#tcgOv):not(#tcgMod),html.tcg-on body>:not(#tcgOv):not(#tcgMod) *{animation-play-state:paused!important}
.tcg-ov.lite .tcg-bg:after{content:"";position:absolute;inset:0;background:radial-gradient(3px 3px at 12% 70%,rgba(241,210,122,.9),transparent),radial-gradient(2.5px 2.5px at 30% 82%,rgba(255,255,255,.8),transparent),radial-gradient(3px 3px at 55% 66%,rgba(34,209,253,.8),transparent),radial-gradient(2.5px 2.5px at 78% 76%,rgba(241,210,122,.9),transparent),radial-gradient(2px 2px at 90% 60%,rgba(255,255,255,.8),transparent),radial-gradient(2px 2px at 45% 40%,rgba(255,255,255,.7),transparent)}
.tcg-ov.lite .tcg-cloud,.tcg-ov.lite .tcg-b.gold:after{display:none}
.tcg-ov.lite .tcg-moon{box-shadow:none;background:radial-gradient(circle at 40% 40%,#fffbe6,#f6e7a8 40%,rgba(241,210,122,.22) 62%,transparent 72%)}
.tcg-ov.lite .tcg-q{box-shadow:0 8px 24px rgba(0,0,0,.4)!important}
.tcg-ov.lite .tcg-box,.tcg-mod.lite .tcg-box{box-shadow:0 0 0 1px rgba(241,210,122,.3)}
.tcg-ov.lite .tcg-top .t{text-shadow:none}
.tcg-ov.lite .tcg-vat{box-shadow:none}
.tcg-mod.lite .tcg-cupw svg{filter:none}
.tcg-ov.calm *,.tcg-mod.calm *{animation:none!important;transition:none!important}
`;
  /* ---- bản 12: hành trình dẫn dắt + bí kíp ---- */
  const css4 = `
.tcg-b.big{font-size:17px;padding:13px 24px;border-radius:14px}
.tcg-lnk{all:unset;cursor:pointer;color:#9ff;font-size:13.5px;text-decoration:underline;text-underline-offset:3px;padding:4px 2px}
.tcg-lnk.dk{color:#0b4fa8}
.tcg-crumb{position:relative;z-index:2;display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;max-width:820px;margin:0 auto;padding:7px 14px 0;font-size:12.5px;color:#9fb0d0}
.tcg-crumb button{all:unset;cursor:pointer;color:#cfd8ff;padding:3px 6px;border-radius:8px;background:rgba(255,255,255,.06)}
.tcg-crumb button:hover{background:rgba(241,210,122,.18);color:#fff3b0}
.tcg-crumb span{color:#f1d27a;font-weight:700;padding:3px 4px}.tcg-crumb i{font-style:normal;opacity:.6}
.tcg-path{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;margin:4px 0 14px;font-size:13px;color:#b9c3ff}
.tcg-path>div{display:flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(241,210,122,.25)}
.tcg-path>div.on{border-color:#f1d27a;color:#fff3b0;background:rgba(241,210,122,.12)}
.tcg-path .n{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#f1d27a;color:#2b1466;font-weight:800;font-size:12px}
.tcg-path small{opacity:.8}.tcg-path>i{font-style:normal;color:#f1d27a}
.tcg-path.big{flex-direction:column;align-items:stretch;max-width:520px;margin:14px auto}
.tcg-path.big>div{border-radius:16px;padding:12px 14px;display:grid;grid-template-columns:34px 1fr;column-gap:10px;text-align:left}
.tcg-path.big .n{width:30px;height:30px;font-size:15px;grid-row:span 2;align-self:center}
.tcg-path.big b{color:#fff3b0;font-size:16px}.tcg-path.big small{color:#d7deff;font-size:13.5px}
.tcg-rules{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:560px;margin:0 auto 6px;font-size:14px;color:#d7deff}
.tcg-rules>div{padding:9px 11px;border-radius:12px;background:rgba(0,255,255,.06);border:1px solid rgba(0,255,255,.25)}
.tcg-form{display:flex;flex-direction:column;gap:12px;max-width:420px;margin:10px auto;text-align:left}
.tcg-form label{display:flex;flex-direction:column;gap:6px;color:#f1d27a;font-weight:700;font-size:14px}
.tcg-form input,.tcg-form select{font:inherit;font-size:16px;padding:11px 12px;border-radius:12px;border:1.5px solid rgba(241,210,122,.6);background:rgba(255,255,255,.08);color:#fff;outline:none}
.tcg-form select option,.tcg-hero select option{color:#14203a}
.tcg-hero{position:relative;max-width:620px;margin:4px auto 14px;padding:16px 16px 14px;border-radius:20px;text-align:center;background:linear-gradient(150deg,rgba(241,210,122,.20),rgba(43,20,102,.55));border:2px solid #f1d27a;box-shadow:0 0 30px rgba(241,210,122,.25);display:flex;flex-direction:column;align-items:center;gap:6px}
.tcg-hero>small{color:#9ff;font-weight:800;font-size:13px;letter-spacing:.02em}
.tcg-hero>b{color:#fff;font-size:19px;line-height:1.3}
.tcg-hero>span{color:#d7deff;font-size:13.5px}
.tcg-hero .tcg-b.big{margin-top:6px}
.tcg-hero .tip{font-size:12.5px;color:#b9c3ff;margin-top:2px}
.tcg-hero.slim>b{font-size:16.5px}
.tcg-hero .tcg-name{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px}
.tcg-hero select{font:inherit;font-size:15px;padding:9px 12px;border-radius:12px;border:1.5px solid rgba(241,210,122,.7);background:rgba(255,255,255,.1);color:#fff}
.tcg-bar2{display:block;width:100%;max-width:340px;height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;margin:4px auto}
.tcg-bar2 i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#22D1FD,#f1d27a)}
.tcg-bar2.sm{height:5px;max-width:none;margin:6px 0 0}
.tcg-me{max-width:680px;margin:0 auto 12px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(241,210,122,.3);text-align:center}
.tcg-me .who{color:#fff;font-size:15px}
.tcg-me .nums{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 16px;margin-top:6px;font-size:13.5px;color:#c9d2ff}
.tcg-me .nums b{color:#f1d27a}
.tcg-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;max-width:680px;margin:0 auto 10px}
.tcg-tools button{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:30px 1fr;column-gap:8px;align-items:center;padding:9px 11px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(241,210,122,.35);color:#fff;-webkit-tap-highlight-color:transparent}
.tcg-tools button:hover{border-color:#f1d27a;background:rgba(241,210,122,.1)}
.tcg-tools span{font-size:22px;grid-row:span 2;text-align:center}
.tcg-tools b{font-size:14px;color:#fff3b0;line-height:1.25}
.tcg-tools small{font-size:12px;color:#b9c3ff;line-height:1.3}
.tcg-tools button.dim{opacity:.6}
.tcg-h3{font-family:"Playfair Display",Georgia,serif;font-size:20px;color:#f1d27a;text-align:center;margin:20px 0 10px}
.tcg-h3 small{font-family:"Be Vietnam Pro",system-ui,sans-serif;font-size:13px;color:#b9c3ff;font-weight:500}
.tcg-world.mine{box-shadow:0 0 0 2px #f1d27a,0 0 24px rgba(241,210,122,.45);order:-1}
.tcg-world .wm{position:absolute;top:10px;left:12px;font-size:11.5px;font-weight:800;color:#2b1466;background:#f1d27a;padding:2px 9px;border-radius:999px}
.tcg-world.mine .wi{margin-top:16px}
.tcg-coach{max-width:680px;margin:0 auto 14px;padding:11px 14px;border-radius:14px;background:rgba(241,210,122,.12);border:1.5px dashed #f1d27a;color:#fff3d6;font-size:14.5px;line-height:1.5}
.tcg-card{position:relative}
.tcg-card.rec{border-color:#f1d27a;box-shadow:0 0 18px rgba(241,210,122,.35)}
.tcg-card .tag{position:absolute;top:-9px;right:10px;font-size:11.5px;font-weight:800;color:#2b1466;background:#f1d27a;padding:1px 8px;border-radius:999px}
.tcg-card>span:last-child{flex:1;min-width:0}
.tcg-help-b{text-align:left}.tcg-help-b .q{color:#9ff}
/* --- vùng bí kíp trong khung câu hỏi --- */
.tcg-qbar{display:flex;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:6px;margin:-6px -4px 8px}
.tcg-qb{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:13.5px;padding:6px 11px;border-radius:999px;-webkit-tap-highlight-color:transparent}
.tcg-qb.bk{background:linear-gradient(135deg,#fff3b0,#f1d27a);color:#2b1466;border:1.5px solid #d4a017}
.tcg-qb.sy{background:linear-gradient(135deg,#0ff,#1e88e5);color:#04123a}
.tcg-qb.pulse{animation:tcgPulse 1.1s infinite}
@keyframes tcgPulse{0%,100%{box-shadow:0 0 0 0 rgba(212,160,23,.7)}50%{box-shadow:0 0 0 8px rgba(212,160,23,0)}}
.tcg-nudge{font-size:12.5px;font-weight:700;color:#a35b00;margin-right:auto}
.tcg-bkp{margin:4px 0 12px;border-radius:14px;border:1.5px solid #22D1FD;background:#eefbff;overflow:hidden;font-size:15px}
.tcg-bkp .tabs{display:flex;flex-wrap:wrap;gap:4px;padding:6px;background:#d8f4ff}
.tcg-bkp .tabs button{all:unset;cursor:pointer;font-size:13px;font-weight:700;color:#0b2c5c;padding:6px 9px;border-radius:9px;background:#fff;border:1px solid #a7dff5}
.tcg-bkp .tabs button small{font-weight:600;color:#a35b00}
.tcg-bkp .tabs button.on{background:#0b2c5c;color:#fff;border-color:#0b2c5c}.tcg-bkp .tabs button.on small{color:#ffd27a}
.tcg-bkp .tabs button[disabled]{opacity:.45;cursor:default}
.tcg-bkp .tabs .x{margin-left:auto;background:transparent;border:none;font-size:16px;padding:4px 8px}
.tcg-bkp .bd{padding:10px 12px;color:#14203a;line-height:1.6}
.tcg-bkp .bd .h{font-weight:800;color:#0b4fa8;margin-bottom:4px}
.tcg-bkp .bd ul{margin:2px 0 6px 18px;padding:0}
.tcg-bkp .bd p{margin:4px 0}.tcg-bkp .bd .sub{color:#4a5670;font-size:14px}
.tcg-bkp .bd .stp{color:#1e5bd8}.tcg-bkp .bd .kl{color:#d62828}
.tcg-bkp .tcg-b.gold{margin-top:6px;font-size:14px}
.tcg-bkp .katex{color:#14203a}
.tcg-opt.gone{opacity:.28;text-decoration:line-through;pointer-events:none;filter:grayscale(1)}
@media(max-width:560px){
  .tcg-rules{grid-template-columns:1fr}
  .tcg-path:not(.big){font-size:12px;gap:4px}.tcg-path:not(.big)>div{padding:4px 8px}.tcg-path:not(.big) small{display:none}
  .tcg-hero>b{font-size:17px}.tcg-tools{grid-template-columns:1fr 1fr}
  .tcg-top{gap:6px;padding:7px 8px}
  .tcg-top .tcg-b.ghost{padding:8px 9px;font-size:13px}
  .tcg-top [data-a=music]{display:none}
  .tcg-top .t{font-size:14px;min-width:0}
  .tcg-top .t small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .tcg-moon{opacity:.35}
  .tcg-nudge{flex-basis:100%;text-align:right;margin:0}
}
`;
  const css5 = `
/* ===== bản 14: Đạo Thân 3D · mã đạo hữu · túi · tặng quà · đánh giá lời giải ===== */
.tcg-dtb{all:unset;cursor:pointer;flex:none;width:38px;height:38px;border-radius:50%;overflow:hidden;border:2px solid #f1d27a;box-shadow:0 0 12px rgba(241,210,122,.45);background:#1d1250;display:grid;place-items:center}
.tcg-ava{width:100%;height:100%;object-fit:cover;display:block}.tcg-ava.e{font-size:20px;display:grid;place-items:center}
.tcg-ma{all:unset;cursor:pointer;flex:none;display:inline-flex;align-items:center;gap:4px;padding:6px 10px;border-radius:12px;background:linear-gradient(135deg,#fff3b0,#f1d27a 50%,#d4a017);color:#2b1466;font-weight:800;font-size:12.5px;white-space:nowrap}
.tcg-ma span{font-family:ui-monospace,Consolas,monospace;font-size:14.5px;letter-spacing:.1em}
.tcg-dt{position:relative;overflow:hidden;border-radius:18px;aspect-ratio:2/3;background:#0b0b24;isolation:isolate}
.tcg-dt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:0}
.tcg-dt .au{position:absolute;left:50%;top:56%;width:130%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,var(--lc) 0,transparent 62%);opacity:var(--ao);mix-blend-mode:screen;z-index:1;animation:tcgAu 3.2s ease-in-out infinite;pointer-events:none}
@keyframes tcgAu{50%{opacity:calc(var(--ao)*.45)}}
.tcg-dt .pt{position:absolute;inset:0;z-index:2;pointer-events:none}
.tcg-dt .pt i{position:absolute;bottom:6%;width:5px;height:5px;border-radius:50%;background:var(--lc);box-shadow:0 0 9px var(--lc);opacity:0;animation:tcgPt 5s linear infinite}
@keyframes tcgPt{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-320px);opacity:0}}
.tcg-dt.big{width:100%;max-width:320px;margin:0 auto;border:2px solid #f1d27a;box-shadow:0 0 36px rgba(241,210,122,.3)}
.tcg-dth{max-width:680px;margin:0 auto 12px;display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center;padding:12px;border-radius:20px;background:linear-gradient(150deg,rgba(241,210,122,.16),rgba(43,20,102,.5));border:2px solid rgba(241,210,122,.7);text-align:left}
.tcg-dth .fig{all:unset;cursor:pointer;display:block}.tcg-dth .fig .tcg-dt{border:1.5px solid rgba(241,210,122,.6)}
.tcg-dth .inf{display:flex;flex-direction:column;gap:3px;min-width:0}
.tcg-dth .inf>small{color:#b9c3ff;font-size:12.5px}
.tcg-dth .inf>b{font-family:"Playfair Display",Georgia,serif;font-size:22px;color:#fff3b0;line-height:1.2}
.tcg-dth .tcg-bar2{margin:4px 0 0;max-width:none}
.tcg-dth .ln{font-size:13.5px;color:#dfe4ff;margin-top:4px;line-height:1.5}.tcg-dth .ln b{color:#f1d27a}
.tcg-dth .ac{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.tcg-dth .ac button{all:unset;cursor:pointer;padding:7px 10px;border-radius:11px;font-size:13px;font-weight:800;color:#fff3b0;border:1.5px solid rgba(241,210,122,.55);background:rgba(0,0,0,.2)}
.tcg-dth .ac button:first-child{background:linear-gradient(135deg,#fff3b0,#f1d27a 50%,#d4a017);color:#2b1466;border-color:transparent}
.tcg-dth.none{grid-template-columns:90px 1fr}.tcg-dth.none>img{width:90px;height:90px;border-radius:50%;border:2px solid #f1d27a;object-fit:cover}
.tcg-dth.none .tcg-b{align-self:flex-start;margin-top:6px}
.tcg-dtpick{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:10px 0}
.tcg-dtpick button{all:unset;cursor:pointer;text-align:center;font-size:12px;font-weight:700;color:#dfe4ff;padding:4px;border-radius:12px;border:2px solid transparent;background:rgba(255,255,255,.05)}
.tcg-dtpick img{width:100%;aspect-ratio:1;border-radius:50%;object-fit:cover;display:block;margin-bottom:4px;border:1.5px solid rgba(241,210,122,.4)}
.tcg-dtpick button.on{border-color:#f1d27a;background:rgba(241,210,122,.16);color:#fff3b0}
.tcg-dtprev{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0}
.tcg-dtprev div{width:150px;max-width:40%;text-align:center}.tcg-dtprev img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:14px;border:1.5px solid rgba(241,210,122,.5);display:block}
.tcg-dtprev small{color:#b9c3ff;font-size:12px}.tcg-dtprev span{font-size:24px;color:#f1d27a}
.tcg-lcs{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin:8px 0;font-size:14px;color:#dfe4ff}
.tcg-lcs button{all:unset;cursor:pointer;padding:6px 11px;border-radius:20px;border:1.5px solid rgba(255,255,255,.25);font-size:13px;font-weight:700;color:#dfe4ff}
.tcg-lcs button.on{border-color:#f1d27a;background:rgba(241,210,122,.2);color:#fff3b0}
.tcg-lcs i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.tcg-box.tcg-wide{max-width:760px}
.tcg-dtv{display:grid;grid-template-columns:minmax(0,300px) 1fr;gap:16px;text-align:left;align-items:start}
.tcg-dtv .inf h3{margin:0}.tcg-dtv .cg{font-size:19px;font-weight:800;color:#fff3b0}
.tcg-dtv .inf small{color:#b9c3ff}.tcg-dtv .tcg-bar2{margin:6px 0 2px;max-width:none}
.tcg-dtv ul{margin:8px 0;padding-left:20px;color:#dfe4ff;font-size:14.5px;line-height:1.6}
.tcg-dtroad{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.tcg-dtroad div{text-align:center;font-size:11.5px;color:#cdd4ff}
.tcg-dtroad img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:10px;display:block;border:2px solid transparent;margin-bottom:3px}
.tcg-dtroad b{display:block;color:#fff3b0;font-size:12.5px}.tcg-dtroad small{display:block;line-height:1.3}
.tcg-dtroad .cur img{border-color:#f1d27a;box-shadow:0 0 14px rgba(241,210,122,.6)}
.tcg-dtroad .lock img{filter:brightness(.18) saturate(0);}
.tcg-dtup{max-width:240px;margin:0 auto 6px}
.tcg-dtup .tcg-dt{animation:tcgDtUp 1.1s ease-out}
@keyframes tcgDtUp{0%{transform:scale(.6);filter:brightness(3)}60%{transform:scale(1.04);filter:brightness(1.5)}100%{transform:scale(1);filter:none}}
.tcg-dtgot{text-align:left;display:inline-block;margin:6px auto;color:#dfe4ff;font-size:15px;line-height:1.7}
.tcg-tui{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;margin:10px 0}
.tcg-tui .it{padding:8px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(241,210,122,.3);display:flex;flex-direction:column;align-items:center;gap:2px}
.tcg-tui img{width:72px;height:72px;border-radius:14px;object-fit:cover}
.tcg-tui b{color:#fff3b0;font-size:15px}.tcg-tui small{color:#c9d2ff;font-size:11.5px;line-height:1.3}
.tcg-tui .it.off img{filter:brightness(.2) saturate(0)}.tcg-tui .it.off{opacity:.65}
.tcg-mabig{font-family:ui-monospace,Consolas,monospace;font-size:40px;font-weight:800;letter-spacing:.18em;color:#2b1466;background:linear-gradient(135deg,#fff3b0,#f1d27a 50%,#d4a017);border-radius:18px;padding:10px 14px;margin:10px auto;display:inline-block;user-select:all}
.tcg-gifts{display:flex;flex-direction:column;gap:8px;margin:10px 0;text-align:left}
.tcg-gifts label{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.05);border:1.5px solid transparent;cursor:pointer}
.tcg-gifts label:has(input[type=radio]:checked){border-color:#f1d27a;background:rgba(241,210,122,.12)}
.tcg-gifts img{width:48px;height:48px;border-radius:10px;object-fit:cover;flex:none}
.tcg-gifts span{flex:1;min-width:0}.tcg-gifts b{color:#fff3b0}.tcg-gifts small{display:block;color:#c9d2ff;font-size:12.5px}
.tcg-gifts input[type=number]{width:70px;padding:7px;border-radius:10px;border:1.5px solid rgba(241,210,122,.5);background:rgba(0,0,0,.3);color:#fff;font:inherit}
.tcg-homq{list-style:none;padding:0;margin:8px 0;text-align:left}
.tcg-homq li{display:flex;gap:10px;align-items:center;padding:8px;border-radius:12px;background:rgba(255,255,255,.05);margin:6px 0;color:#dfe4ff;font-size:14.5px}
.tcg-homq img{width:52px;height:52px;border-radius:12px;object-fit:cover;flex:none}.tcg-homq small{color:#c9d2ff}
.tcg-rate{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:10px 0 2px;padding-top:8px;border-top:1px dashed rgba(20,32,58,.25);font-size:14px;color:#14203a}
.tcg-rate .lb{font-weight:700}
.tcg-rate button{all:unset;cursor:pointer;padding:6px 12px;border-radius:20px;font-weight:800;font-size:13.5px;background:#fff;border:1.5px solid #9fb6d9;color:#0b2c5c}
.tcg-rate button[data-r=de]:hover{border-color:#1a7f37;color:#1a7f37}.tcg-rate button[data-r=kho]:hover{border-color:#c0392b;color:#c0392b}
.tcg-rate .done{color:#1a5f8f;font-weight:700}
.tcg-ratek{width:100%}.tcg-ratek .ly{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.tcg-ratek .ly button.on{background:#0b2c5c;color:#fff;border-color:#0b2c5c}
.tcg-ratek textarea{width:100%;box-sizing:border-box;border-radius:10px;border:1.5px solid #9fb6d9;padding:8px;font:inherit;font-size:14px;resize:vertical;color:#14203a;background:#fff}
@media (max-width:560px){
  .tcg-dtb{width:32px;height:32px}
  .tcg-ma{padding:5px 7px;font-size:0}.tcg-ma span{font-size:13px}
  .tcg-dth{grid-template-columns:118px 1fr;gap:10px;padding:10px}
  .tcg-dth .inf>b{font-size:18px}.tcg-dth .ln{font-size:12.5px}
  .tcg-dth .ac button{padding:6px 8px;font-size:12px}
  .tcg-dtpick{grid-template-columns:repeat(3,1fr)}
  .tcg-dtv{grid-template-columns:1fr}
  .tcg-dtroad{grid-template-columns:repeat(5,1fr);gap:4px}.tcg-dtroad small{display:none}.tcg-dtroad b{font-size:10.5px}
  .tcg-mabig{font-size:32px}
}
.tcg-ov.lite .tcg-dt .au,.tcg-ov.calm .tcg-dt .au,.tcg-mod.lite .tcg-dt .au{animation:none}
`;
  const css6 = `
/* ===================== BẢN 144 · NGỌC GIẢN =====================
   Mỗi câu hỏi là một thẻ ngọc giản bạch ngọc, viền ngọc bích + chỉ vàng; mở ra có luồng sáng "truyền công";
   4 phương án là 4 viên linh thạch ngũ hành; làm đúng → ấn son "悟 LĨNH NGỘ" + linh quang bay lên;
   làm sai → ấn chàm "省 CHƯA NGỘ" (câu được cất vào Tàng Kinh Các như cũ). */
.tcg-q{--jd:#0d4a3f;--jd2:#139078;--jg:#d4af37;border:0!important;border-radius:16px!important;padding:30px 18px 18px!important;margin-top:18px;
  background:radial-gradient(120% 55% at 50% 0%,rgba(255,255,255,.95),rgba(255,255,255,0) 62%),radial-gradient(140px 70px at 10% 92%,rgba(19,144,120,.10),transparent 70%),radial-gradient(160px 80px at 92% 64%,rgba(19,144,120,.08),transparent 70%),linear-gradient(170deg,#f8fffc 0%,#e7f8f0 46%,#d2efe2 100%)!important;
  box-shadow:inset 0 0 0 2px var(--jd),inset 0 0 0 4px var(--jg),inset 0 0 0 6px var(--jd2),inset 0 0 28px rgba(19,144,120,.22),0 0 36px -6px rgba(63,224,176,.8),0 16px 40px rgba(0,0,0,.5)!important}
.tcg-q:before{inset:0;border-radius:16px;padding:0;-webkit-mask:none;mask:none;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.85) 50%,transparent 62%);background-size:260% 100%;background-repeat:no-repeat;animation:ngSheen 1.3s ease-out .15s 1 both;z-index:3}
@keyframes ngSheen{0%{background-position:130% 0;opacity:1}85%{opacity:1}100%{background-position:-40% 0;opacity:0}}
.tcg-q:after{content:"玉簡 · NGỌC GIẢN";position:absolute;top:-13px;left:50%;transform:translateX(-50%);padding:3px 16px;border-radius:999px;background:linear-gradient(180deg,#1a9a80,#0d4a3f);color:#ffe9a8;font-weight:800;font-size:12.5px;line-height:1.45;letter-spacing:.12em;white-space:nowrap;border:1.5px solid var(--jg);box-shadow:0 0 14px rgba(63,224,176,.6);z-index:4;pointer-events:none}
.tcg-q.tcg-rv:after{content:"玉簡 · TÀNG KINH CÁC"}
.ng-dc{position:absolute;inset:0;pointer-events:none;z-index:2}
.ng-dc i{position:absolute;width:18px;height:18px;border:2.5px solid var(--jg)}
.ng-dc i:after{content:"";position:absolute;width:6px;height:6px;background:var(--jg);transform:rotate(45deg)}
.ng-dc .g1{top:8px;left:8px;border-right:0;border-bottom:0;border-top-left-radius:6px}.ng-dc .g1:after{top:-4px;left:-4px}
.ng-dc .g2{top:8px;right:8px;border-left:0;border-bottom:0;border-top-right-radius:6px}.ng-dc .g2:after{top:-4px;right:-4px}
.ng-dc .g3{bottom:8px;left:8px;border-right:0;border-top:0;border-bottom-left-radius:6px}.ng-dc .g3:after{bottom:-4px;left:-4px}
.ng-dc .g4{bottom:8px;right:8px;border-left:0;border-top:0;border-bottom-right-radius:6px}.ng-dc .g4:after{bottom:-4px;right:-4px}
.tcg-q .qt{animation:ngIn .55s ease-out both}
@keyframes ngIn{from{opacity:0;transform:translateY(6px);filter:blur(2px)}to{opacity:1;transform:none;filter:none}}
@keyframes ngIn2{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.tcg-q .qt>small{color:#2f6f60!important}
.tcg-q .tcg-vat{background:linear-gradient(90deg,#0d4a3f,#139078)!important;color:#fff3b0;box-shadow:0 0 12px rgba(63,224,176,.55)!important}
.tcg-q .tcg-fig{border:1.5px solid #a9dcc9;box-shadow:0 0 0 3px #fff,0 4px 12px rgba(13,74,63,.18)}
.tcg-q .tcg-opts .tcg-opt,.tcg-q .tcg-tf .tcg-opt{animation:ngIn2 .4s ease-out both}
.tcg-q .tcg-opts .tcg-opt:nth-child(2){animation-delay:.07s}.tcg-q .tcg-opts .tcg-opt:nth-child(3){animation-delay:.14s}.tcg-q .tcg-opts .tcg-opt:nth-child(4){animation-delay:.21s}
.tcg-q .tcg-opt{background:linear-gradient(180deg,#ffffff,#eefaf4)!important;border:2px solid #a9dcc9!important;box-shadow:0 2px 0 rgba(13,74,63,.14)}
.tcg-q .tcg-opt:hover{border-color:#139078!important;box-shadow:0 0 0 3px rgba(63,224,176,.22),0 0 16px rgba(63,224,176,.45)}
.tcg-q .tcg-opt .k{width:34px;height:34px;border-radius:0;clip-path:polygon(50% 0,96% 25%,96% 75%,50% 100%,4% 75%,4% 25%);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.5);font-size:15px;background:radial-gradient(circle at 34% 26%,rgba(255,255,255,.95) 0,rgba(255,255,255,0) 34%),linear-gradient(160deg,var(--g1,#7be495),var(--g2,#1b7f3b))}
.tcg-q .tcg-opt:nth-child(1) .k{--g1:#ff8a65;--g2:#c62828}
.tcg-q .tcg-opt:nth-child(2) .k{--g1:#64d8ff;--g2:#1565c0}
.tcg-q .tcg-opt:nth-child(3) .k{--g1:#7be495;--g2:#1b7f3b}
.tcg-q .tcg-opt:nth-child(4) .k{--g1:#ffe082;--g2:#b8860b}
.tcg-q .tcg-tf .tcg-opt[data-v="1"]{color:#0f6b52}.tcg-q .tcg-tf .tcg-opt[data-v="0"]{color:#b23a2b}
.tcg-q .tcg-opt.ok{border-color:#d4af37!important;background:linear-gradient(180deg,#fffbe6,#f2fae8)!important;box-shadow:0 0 0 3px rgba(212,175,55,.35),0 0 22px rgba(212,175,55,.65)}
.tcg-q .tcg-opt.ok .k{animation:ngGem 1s ease-out}
@keyframes ngGem{0%,100%{filter:brightness(1)}30%{filter:brightness(1.9)}}
.tcg-q .tcg-opt.bad{border-color:#c0392b!important;background:#fdeeee!important}
.tcg-q #tcgIn,.tcg-q #tcgRvIn{border-color:#7fcfb5!important}
.tcg-q .tcg-fb.ok{background:linear-gradient(180deg,#fffbea,#eefaf2);border:1.5px solid #d4af37}
.tcg-q .tcg-fb.bad{background:#f3f6fa;border:1.5px solid #8a9bb4}
.tcg-q.ng-ngo{box-shadow:inset 0 0 0 2px var(--jd),inset 0 0 0 4px #ffd54a,inset 0 0 0 6px var(--jd2),inset 0 0 44px rgba(255,213,74,.35),0 0 54px -4px rgba(255,213,74,.95),0 16px 40px rgba(0,0,0,.5)!important}
.tcg-q.ng-cho{box-shadow:inset 0 0 0 2px #2e3b52,inset 0 0 0 4px #8a9bb4,inset 0 0 0 6px #4a6075,inset 0 0 28px rgba(74,96,117,.2),0 0 30px -8px rgba(138,155,180,.6),0 16px 40px rgba(0,0,0,.5)!important}
.ng-an{position:absolute;top:-20px;left:-8px;z-index:5;width:60px;height:60px;border-radius:10px;display:grid;place-items:center;align-content:center;pointer-events:none;transform:rotate(-12deg);border:2.5px double rgba(255,243,224,.95);color:#fff;text-align:center;animation:ngStamp .5s cubic-bezier(.2,1.5,.4,1) both}
.ng-an b{display:block;font-size:25px;line-height:1;font-family:"KaiTi","STKaiti","Noto Serif SC","Noto Serif CJK SC",serif}
.ng-an small{display:block;white-space:nowrap;font-size:8.5px;font-weight:900;letter-spacing:.04em;line-height:1.15;margin-top:2px}
.ng-an.ok{background:radial-gradient(circle at 30% 30%,#ef5350,#a31515);box-shadow:0 0 0 2px #a31515,0 0 18px rgba(255,80,60,.7)}
.ng-an.bad{background:radial-gradient(circle at 30% 30%,#6c809c,#2e3b52);box-shadow:0 0 0 2px #2e3b52}
@keyframes ngStamp{0%{transform:rotate(-12deg) scale(2.3);opacity:0}60%{opacity:1}100%{transform:rotate(-12deg) scale(1);opacity:1}}
.ng-p{position:absolute;bottom:22%;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle,#fff 0,#ffe082 40%,transparent 70%);animation:ngRise 1.4s ease-out forwards}
@keyframes ngRise{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-150px) scale(1.25);opacity:0}}
.tcg-ov.lite .tcg-q{box-shadow:inset 0 0 0 2px var(--jd),inset 0 0 0 4px var(--jg),inset 0 0 0 6px var(--jd2),0 8px 24px rgba(0,0,0,.4)!important}
.tcg-ov.lite .tcg-q.ng-ngo{box-shadow:inset 0 0 0 2px var(--jd),inset 0 0 0 4px #ffd54a,inset 0 0 0 6px var(--jd2),0 0 26px rgba(255,213,74,.8)!important}
.tcg-ov.lite .tcg-q.ng-cho{box-shadow:inset 0 0 0 2px #2e3b52,inset 0 0 0 4px #8a9bb4,inset 0 0 0 6px #4a6075,0 8px 24px rgba(0,0,0,.4)!important}
.tcg-ov.lite .tcg-q .qt{animation-name:ngIn2}
.tcg-ov.lite .tcg-q:after,.tcg-ov.lite .tcg-q .tcg-vat{box-shadow:none!important}
@media(max-width:520px){.tcg-q{padding:28px 14px 16px!important}.ng-an{width:52px;height:52px;top:-18px;left:-6px}.ng-an b{font-size:21px}.ng-an small{font-size:7px;letter-spacing:0}.tcg-q:after{font-size:11.5px;padding:3px 12px}}
`;
  const st = document.createElement("style"); st.textContent = css + css2 + css3 + css4 + css5 + css6; document.head.appendChild(st);

  /* ---------------- khung trò chơi ---------------- */
  let OV, DE = null, CUR = null, CL = null, Q = null, ANS = null, LOCK = false, MODE = "";
  function ov() {
    if (!OV) { OV = document.createElement("div"); OV.className = "tcg-ov" + (LITE ? " lite" : "") + (CALM ? " calm" : ""); OV.id = "tcgOv"; document.body.appendChild(OV); OV.addEventListener("click", onClick);
      OV.addEventListener("change", ev => { const t = ev.target; if (t.id === "tcgLopHoc") { S.lopHoc = t.value; S.synced = 0; save(); } if (t.id === "tcgTen") { const v = cleanTen(t.value); if (v !== (S.ten || "")) { S.ten = v; S.synced = 0; save(); } } }); }
    return OV;
  }
  const BGL = `${PB_SVG}<div class="tcg-bg" aria-hidden="true"><div class="tcg-moon"></div><div class="tcg-cloud c1"></div><div class="tcg-cloud c2"></div><div class="tcg-cloud c3"></div>
    <svg class="tcg-mt" viewBox="0 0 1200 300" preserveAspectRatio="none"><defs><linearGradient id="tcgM1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a7a"/><stop offset="1" stop-color="#0b0b24"/></linearGradient><linearGradient id="tcgM2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22165a"/><stop offset="1" stop-color="#06061a"/></linearGradient></defs>
    <path d="M0 210 L80 150 L140 185 L230 90 L300 170 L360 130 L450 200 L540 110 L620 175 L700 60 L790 165 L860 120 L950 190 L1030 100 L1110 170 L1200 130 L1200 300 L0 300Z" fill="url(#tcgM1)" opacity=".85"/>
    <path d="M0 250 L110 200 L200 240 L290 170 L380 235 L470 190 L560 250 L660 185 L760 240 L850 200 L940 255 L1040 195 L1130 240 L1200 210 L1200 300 L0 300Z" fill="url(#tcgM2)"/></svg>
    ${Array.from({ length: CALM || LITE ? 0 : 14 }, (_, i) => `<i class="tcg-sp" style="left:${(i * 41 + 7) % 100}%;animation-delay:${(i * 1.3) % 9}s;animation-duration:${8 + (i % 6) * 1.5}s"></i>`).join("")}</div>`;
  /* thanh "Em đang ở đâu": Vạn Giới › giới › bí cảnh › cảnh giới (bấm để quay lại) */
  let SCR = "";   // màn đang xem: intro | home | lop | hub | play | tt
  function crumbs(scr) {
    const it = [`<button data-a="home">🗺 Vạn Giới</button>`];
    if (CUR || CL) { const l = CUR ? CUR.l : CL; it.push(`<button data-a="lop" data-l="${l}">${GIOI[l].ic} ${GIOI[l].ten}</button>`); }
    if (CUR && (scr === "hub" || scr === "play" || scr === "tt")) it.push(`<button data-a="hubBack">${esc(chTen(CUR.l, CUR.c))}</button>`);
    if (CUR && scr === "play") { const r = S.ch[CUR.k]; if (r) it.push(`<span>${REALM[(r.fin ? 10 : r.lv) - 1].ten}</span>`); }
    if (scr === "tt") it.push(`<span>⚡ Thần Tốc</span>`);
    return `<nav class="tcg-crumb" aria-label="Em đang ở đâu">${it.join('<i>›</i>')}</nav>`;
  }
  let IDLE = null;
  function frame(top, body, scr) {
    clkStop(); ov(); if (IDLE) { clearTimeout(IDLE); IDLE = null; } SCR = scr || SCR;
    urlSync();
    if (!OV.firstElementChild || !$("#tcgW")) { OV.innerHTML = `${BGL}<div id="tcgW"></div>`; }
    const W0 = $("#tcgW"); W0.innerHTML = `<div class="tcg-top">${top}<button class="tcg-dtb" data-a="dtView" title="Đạo Thân của em" aria-label="Đạo Thân của em">${dtAva()}</button>${maChip()}<button class="tcg-b ghost tcg-help" data-a="help" title="Màn này để làm gì? Làm gì tiếp?" aria-label="Hướng dẫn">❓</button><button class="tcg-b ghost" data-a="music" title="Bật/tắt nhạc nền">${S.nomusic ? "🎵✕" : "🎵"}</button><button class="tcg-b ghost" data-a="snd" title="Bật/tắt hiệu ứng âm thanh">${S.mute ? "🔇" : "🔊"}</button><button class="tcg-x" data-a="close" aria-label="Đóng">×</button></div>${scr && scr !== "home" && scr !== "intro" ? crumbs(scr) : ""}<div class="tcg-main">${body}</div>`;
    const r = CUR && S.ch[CUR.k], R0 = REALM[((r && (r.fin ? 10 : r.lv)) || 1) - 1]; OV.style.setProperty("--rc", R0.c2); OV.style.setProperty("--rc1", R0.c1);
    OV.scrollTop = 0; tex(W0);
    if (DT_Q && !$("#tcgMod")) setTimeout(() => { if (!$("#tcgMod")) dtShowUp(); }, 700);
  }
  function urlSync() {   // bản 107: thanh địa chỉ luôn là link của màn đang xem → thầy chép link trên trình duyệt gửi học sinh
    try {
      if (!OV || !OV.classList.contains("open")) return;
      const u = CUR && /^(hub|play|tt)$/.test(SCR) ? "/tro-choi?gioi=" + CUR.l + "&chuong=" + (+CUR.c + 1) : SCR === "lop" && CL ? "/tro-choi?gioi=" + CL : "/tro-choi";
      if (location.pathname + location.search !== u) history.replaceState(null, "", u);
    } catch (e) { }
  }
  const toast = t => { const d = document.createElement("div"); d.className = "tcg-toast"; d.innerHTML = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1700); };
  function modal(html, cls) { closeModal(); const m = document.createElement("div"); m.className = "tcg-mod" + (LITE ? " lite" : "") + (CALM ? " calm" : ""); m.id = "tcgMod"; m.innerHTML = `<div class="tcg-box ${cls || ""}">${html}</div>`; m.addEventListener("click", ev => { if (ev.target === m) { closeModal(); if (DT_Q) setTimeout(dtShowUp, 250); } onClick(ev); }); document.body.appendChild(m); tex(m); return m; }
  const closeModal = () => { const m = $("#tcgMod"); if (m) m.remove(); };
  let DEP = null;
  function needDE() { if (DE) return Promise.resolve(DE); return DEP || (DEP = loadJs(DE_URL).catch(() => { }).then(() => { DE = window.GAME_DE || null; if (!DE) DEP = null; return DE; })); }
  const EXP = {}, EXPOK = {};
  function needLop(l) {   // tải gói câu hỏi mở rộng của một giới (một lần, sau gói lõi)
    if (!EXTRA[l]) return Promise.resolve();
    if (EXP[l]) return EXP[l];
    return (EXP[l] = needDE().then(d => d ? loadJs("/assets/vgtt/" + l + ".js?v=" + VER) : Promise.reject()).then(() => { DE = window.GAME_DE || DE; EXPOK[l] = 1; if (SCR === "lop" && CL === l && !$("#tcgMod")) lop(l); }).catch(() => { EXP[l] = null; }));
  }
  const ready = (l, c) => !!(DE && DE[l] && DE[l][c]);
  async function goHub(l, c) {
    if (!ready(l, c)) { frame(`<button class="tcg-b ghost" data-a="lop" data-l="${l}">←</button><div class="t">${GIOI[l].ic} ${GIOI[l].ten}<small>Đang mở bí cảnh…</small></div>`, `<p class="tcg-p">⏳ Đang mở cổng bí cảnh ${esc(chTen(l, c))}…</p>`, "lop"); await needLop(l); }
    if (!ready(l, c)) { toast("⚠ Chưa tải được bí cảnh – em kiểm tra mạng rồi thử lại nhé."); return lop(l); }
    hub(l, c);
  }

  /* ---------- link thẳng tới một giới / một bí cảnh (bản 105) ---------- */
  const SITE_URL = "https://toanthayphung.vn";
  let DLF = false;   // đang vào bằng link chương → chọn Đạo Thân xong thì mời đặt đạo hiệu
  let DL_USED = false;
  function deepLink(src) {
    try {
      const q = new URLSearchParams(src || "");
      let l = (q.get("gioi") || q.get("lop") || "").trim().toLowerCase(), c = q.get("chuong") || q.get("chude") || q.get("bc") || "";
      const m = (q.get("c") || "").trim().toLowerCase().match(/^([a-z0-9]+)-(\d+)$/); if (m) { l = m[1]; c = m[2]; }
      l = l.replace(/^lop-?/, ""); if (!l || !GIOI[l]) return null;
      const n = parseInt(c, 10); return n >= 1 ? { l, c: n - 1 } : { l };
    } catch (e) { return null; }
  }
  const linkOf = (l, c) => SITE_URL + "/tro-choi?gioi=" + l + (c != null && c !== "" ? "&chuong=" + (+c + 1) : "");
  function chepLink(l, c) {   // luôn hiện khung có sẵn link (bản 105b: trước chỉ chép ngầm nên thầy không thấy link)
    const u = linkOf(l, c), ch = c != null && c !== "", ten = ch ? `${lopTen(l)} · ${chTen(l, c)}` : `${lopTen(l)}`;
    modal(`<h3>🔗 Link ${esc(ten)}</h3><p>Gửi link này cho học sinh (Zalo, Messenger…). Học sinh bấm vào là vào thẳng ${ch ? "bí cảnh này" : "giới này"}.</p>
      <input id="tcgLinkBox" readonly value="${esc(u)}" style="width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #5b6aa8;background:#0d1330;color:#fff;font-size:15px">
      <p id="tcgLinkOk" style="min-height:20px;margin:8px 0 0;color:#7ee2a8;font-weight:600"></p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="copyLink">📋 Chép link</button><button class="tcg-b ghost" data-a="closeMod">Đóng</button></div>`);
    setTimeout(() => { const i = $("#tcgLinkBox"); if (i) { i.focus(); i.select(); } }, 60);
  }
  function copyLink() {
    const i = $("#tcgLinkBox"), ok = $("#tcgLinkOk"); if (!i) return;
    const done = () => { if (ok) ok.textContent = "✅ Đã chép link – giờ dán (giữ ngón tay → Dán) vào Zalo gửi học sinh nhé!"; };
    i.focus(); i.select(); try { i.setSelectionRange(0, 9999); } catch (e) { }
    let x = false; try { x = document.execCommand("copy"); } catch (e) { }
    if (x) return done();
    try { navigator.clipboard.writeText(i.value).then(done, () => { if (ok) ok.textContent = "Bôi đen link ở ô trên rồi chọn Sao chép nhé."; }); } catch (e) { if (ok) ok.textContent = "Bôi đen link ở ô trên rồi chọn Sao chép nhé."; }
  }
  async function openDeep(D) {
    S.onb = 1; if (/^\d+$/.test(D.l) && !S.lopHoc) S.lopHoc = D.l; save();
    if (D.c != null && has(D.l, D.c)) await goHub(D.l, D.c);
    else { lop(D.l); if (D.c != null) setTimeout(() => toast(`🔒 Bí cảnh ${D.c + 1} của ${lopTen(D.l)} đang được thầy soạn – em chọn chương khác nhé.`), 400); }
    if (!S.dt) { DLF = true; DT_ASK = true; setTimeout(() => { if (!$("#tcgMod")) dtPick(true); }, 700); }
    else if (!tenOk()) setTimeout(() => { if (!$("#tcgMod")) hoSo(); }, 700);
  }

  async function open() {
    const DL = deepLink(DL_USED || !/^\/tro-choi\/?$/.test(location.pathname) ? location.search : DL_SEARCH); DL_USED = true;
    ov().classList.add("open"); document.body.style.overflow = "hidden"; document.documentElement.classList.add("tcg-on");
    try { history.replaceState(null, "", "/tro-choi"); } catch (e) { }
    frame(`<div class="t">🌌 Vạn Giới Toán Tiên<small>Trò chơi luyện toán</small></div>`, `<p class="tcg-p">Đang mở cổng Vạn Giới…</p>`, "home");
    await needDE();
    if (TAMPER) { TAMPER = false; setTimeout(() => modal(`<h3>🛡 Hệ thống bảo vệ</h3><p>Phát hiện số tu vi trên máy này đã bị <b>chỉnh sửa bằng tay</b>, nên Vạn Giới đã khôi phục theo số mà Bảng Phong Thần ghi nhận.</p><p style="font-size:13.5px;color:#b9c3ff">Tu vi chỉ tăng khi em giải đúng – đó mới là sức mạnh thật! Tiến độ các bí cảnh vẫn được giữ nguyên.</p><div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đã hiểu</button></div>`), 400); }
    if (DL && DE) return openDeep(DL);
    if (!S.onb) intro(1); else home();
  }
  function close() { bgmStop(); clkStop(); TT = null; MODE = ""; sync(true); if (OV) OV.classList.remove("open"); closeModal(); document.body.style.overflow = ""; document.documentElement.classList.remove("tcg-on"); try { if (/\/tro-choi/.test(location.pathname)) history.replaceState(null, "", "/"); } catch (e) { } }
  const chTen = (lop, c) => (TEN[lop] && TEN[lop][c]) || ((window.SGK_KNTT && window.SGK_KNTT[lop] && window.SGK_KNTT[lop][c]) ? window.SGK_KNTT[lop][c][0] : "Chương " + (+c + 1));
  const has = (lop, c) => ready(lop, c) || !!(DE && !EXPOK[lop] && EXTRA[lop] && EXTRA[lop].includes(+c));   // gói đã tải mà thiếu chương → hiện "sắp mở"
  const LOPS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
  const optLop = () => `<option value="">Em học lớp…</option>${LOPS.map(l => `<option value="${l}" ${S.lopHoc === l ? "selected" : ""}>Lớp ${l}</option>`).join("")}`;
  // các bí cảnh đang tu luyện dở, mới nhất trước
  const goingList = () => Object.keys(S.ch).filter(k => { const [l, c] = k.split("|"); return has(l, c) && (S.ch[k].lv > 1 || S.ch[k].qi > 0 || S.ch[k].fin); }).sort((a, b) => (S.ch[b].t || 0) - (S.ch[a].t || 0));
  // bí cảnh nên vào: đang dở dang → chưa phá đảo → chương đầu tiên
  const goiY = l => { const o = openCh(l); return o.find(c => { const r = S.ch[ck(l, c)]; return r && !r.fin; }) ?? o.find(c => !(S.ch[ck(l, c)] || {}).fin) ?? o[0]; };
  const tienDo = r => !r ? "Chưa vào – 10 cảnh giới đang chờ" : r.fin ? "👑 Đã Phi Thăng" : r.tmOn ? `Cảnh giới ${REALM[r.lv - 1].ten} (${r.lv}/10) · 🔥 Tâm Ma Kiếp` : `Cảnh giới ${REALM[r.lv - 1].ten} (${r.lv}/10) · câu ${Math.min(r.qi + 1, QN[r.lv - 1])}/${QN[r.lv - 1]}`;
  const pct = r => !r ? 0 : r.fin ? 100 : Math.round(((r.done || []).length + Math.min(r.qi, QN[r.lv - 1] - 0.5) / QN[r.lv - 1]) * 10);

  /* ---------- màn 0: NHẬP MÔN (người mới – trả lời "đây là gì, bấm gì trước, rồi làm gì") ---------- */
  function intro(step) {
    CUR = null; CL = null; MODE = "";
    if (step === 1) return frame(`<div class="t">🌌 Vạn Giới Toán Tiên<small>Nhập môn · bước 1/2</small></div>`,
      `<h2 class="tcg-h">Chào mừng đạo hữu!</h2>
      <p class="tcg-p" style="font-size:16px"><b style="color:#fff">Vạn Giới Toán Tiên</b> là trò chơi <b style="color:#f1d27a">luyện Toán</b> của thầy Phùng: mỗi câu giải đúng giúp em <b style="color:#f1d27a">tăng tu vi</b>, lên cảnh giới và ghi danh lên bảng xếp hạng.</p>
      <div class="tcg-path big">
        <div><span class="n">1</span><b>🗺 Chọn giới</b><small>= chọn <b>lớp</b> của em (lớp 1 → 12, HSG, ĐGNL)</small></div>
        <div><span class="n">2</span><b>⚔️ Chọn bí cảnh</b><small>= chọn <b>chương</b> em muốn ôn (theo SGK Kết nối tri thức)</small></div>
        <div><span class="n">3</span><b>✨ Vượt 10 cảnh giới</b><small>= trả lời câu hỏi từ <b>dễ đến khó</b>: Luyện Khí → … → Phi Thăng</small></div>
      </div>
      <div class="tcg-rules">
        <div>✅ <b>Đúng</b>: +linh thạch 💎, +tu vi ✨</div>
        <div>❌ <b>Sai</b>: xem lời giải, làm câu tương tự – không bị trừ điểm</div>
        <div>🧭 <b>Bí</b>: bấm <b>Bí kíp</b> ngay trong khung câu hỏi</div>
        <div>💾 <b>Tự lưu</b>: lần sau mở lại là chơi tiếp đúng câu đang làm</div>
      </div>
      <div class="tcg-acts"><button class="tcg-b gold big" data-a="intro2">Tiếp tục ▶</button></div>
      <p class="tcg-p" style="font-size:13px"><button class="tcg-lnk" data-a="introSkip">Bỏ qua, vào thẳng bản đồ Vạn Giới</button></p>`, "intro");
    frame(`<div class="t">🌌 Vạn Giới Toán Tiên<small>Nhập môn · bước 2/2</small></div>`,
      `<h2 class="tcg-h">Em là ai?</h2>
      <p class="tcg-p">Chọn <b>lớp</b> để thầy đưa em thẳng tới đúng giới. Đặt <b>đạo hiệu</b> (tên trong game) nếu muốn ghi danh lên Bảng Phong Thần – không cần đăng kí, không cần mật khẩu.</p>
      <div class="tcg-form">
        <label>Em học lớp mấy?<select id="tcgLopHoc">${optLop()}</select></label>
        <label>Đạo hiệu (không bắt buộc)<input id="tcgTen" maxlength="24" autocomplete="nickname" placeholder="VD: Minh Anh 10A1" value="${esc(S.ten || "")}"></label>
      </div>
      <div class="tcg-acts"><button class="tcg-b gold big" data-a="introGo">⚔️ Vào tu luyện ngay</button></div>
      <p class="tcg-p" style="font-size:13px"><button class="tcg-lnk" data-a="intro1">← Xem lại bước 1</button></p>`, "intro");
  }
  function introDone() {
    S.onb = 1; const l = ($("#tcgLopHoc") || {}).value || S.lopHoc || ""; if (l) S.lopHoc = l; save();
    if (!S.dt) return dtPick(true);
    if (l && openCh(l).length) { lop(l, true); return; }
    home();
  }

  /* ---------- màn 1: Vạn Giới Đồ ---------- */
  function home() {
    CUR = null; CL = null; MODE = ""; TT = null;
    const going = goingList();
    const tv = S.tv || 0, ti = tierOf(tv), nx = ti < 9 ? TV_MOC[ti + 1] : 0, chips = myChips(), n = tkN();
    const myL = LOPS.includes(S.lopHoc) ? S.lopHoc : "";
    // NÚT CHÍNH: làm gì tiếp?
    let hero;
    if (going.length) {
      const k = going[0], [l, c] = k.split("|"), R1 = S.ch[k];
      hero = `<div class="tcg-hero"><small>👉 Việc tiếp theo của em</small><b>${R1.fin ? "Kiếm thêm linh thạch ở" : "Tu luyện tiếp"} ${lopTen(l)} · ${esc(chTen(l, c))}</b><span>${GIOI[l].ic} ${GIOI[l].ten} · ${tienDo(R1)}</span><div class="tcg-bar2"><i style="width:${pct(R1)}%"></i></div>
        <button class="tcg-b gold big" data-a="${R1.fin ? "hub" : "go"}" data-l="${l}" data-c="${c}">▶ ${R1.fin ? "Vào bí cảnh" : "Tiếp tục ngay"}</button></div>`;
    } else if (myL && openCh(myL).length) {
      const c = goiY(myL);
      hero = `<div class="tcg-hero"><small>👉 Gợi ý cho em (lớp ${myL})</small><b>Bắt đầu với ${esc(chTen(myL, c))}</b><span>${GIOI[myL].ic} ${GIOI[myL].ten} · câu đầu tiên rất dễ, cứ mạnh dạn!</span>
        <button class="tcg-b gold big" data-a="go" data-l="${myL}" data-c="${c}">▶ Bắt đầu tu luyện</button><button class="tcg-lnk" data-a="lop" data-l="${myL}">hoặc chọn chương khác của lớp ${myL}</button></div>`;
    } else {
      hero = `<div class="tcg-hero"><small>👉 Bắt đầu thế nào?</small><b>Chọn lớp của em</b><span>Thầy sẽ đưa em tới đúng giới và gợi ý chương nên vào trước.</span>
        <div class="tcg-name"><select id="tcgLopHoc" aria-label="Em học lớp mấy">${optLop()}</select><button class="tcg-b gold" data-a="pickLop">▶ Vào giới của em</button></div><button class="tcg-lnk" data-a="toWorlds">hoặc tự chọn giới trên bản đồ ↓</button></div>`;
    }
    const others = going.slice(1, 5);
    const order = myL ? [myL, ...GORD.filter(l => l !== myL)] : GORD;
    frame(`<div class="t">🌌 Vạn Giới Toán Tiên<small>Trò chơi luyện toán – lớp 6 đến 12 · HSG · ĐGNL</small></div>`,
      `<h2 class="tcg-h">Vạn Giới Toán Tiên</h2>
      <div class="tcg-path"><div class="${going.length ? "" : "on"}"><span class="n">1</span>Chọn giới <small>(lớp)</small></div><i>›</i><div><span class="n">2</span>Chọn bí cảnh <small>(chương)</small></div><i>›</i><div class="${going.length ? "on" : ""}"><span class="n">3</span>Vượt 10 cảnh giới</div></div>
      ${hero}
      ${dtHomeCard()}
      <div class="tcg-me">
        <div class="who">${tenOk() ? `🧙 <b>${esc(S.ten)}</b>${myL ? " · lớp " + myL : ""}` : `🧙 <b>Chưa có đạo hiệu</b>`} <button class="tcg-lnk" data-a="hoSo">${tenOk() ? "sửa" : "đặt đạo hiệu để lên bảng xếp hạng"}</button></div>
        <div class="nums"><span>✨ <b>${fmtN(tv)}</b> tu vi</span><span>🏔 <b>${REALM[ti].ten}</b>${nx ? ` <small>(còn ${fmtN(nx - tv)} lên ${REALM[ti + 1].ten})</small>` : ""}</span><span>🔥 chuỗi <b>${S.sk || 0}</b></span><span>⚔️ tuần này <b>${fmtN(wkV())}</b></span></div>
        ${chips ? `<div class="tcg-dhs">${chips}</div>` : ""}
      </div>
      <div class="tcg-tools">
        <button data-a="bxh"><span>🏆</span><b>Bảng Phong Thần</b><small>Xếp hạng cả nước</small></button>
        <button data-a="tkc"><span>📚</span><b>Tàng Kinh Các${n ? ` (${n})` : ""}</b><small>Câu sai để ôn lại</small></button>
        <button data-a="luat"><span>📜</span><b>Luật Vạn Giới</b><small>Tu vi, danh hiệu…</small></button>
        <button data-a="intro1"><span>❓</span><b>Hướng dẫn</b><small>Chơi thế nào?</small></button>
      </div>
      ${others.length ? `<h3 class="tcg-h3">⚔️ Bí cảnh khác đang tu luyện dở</h3><div class="tcg-grid">${others.map(k => { const [l, c] = k.split("|"), R1 = S.ch[k]; return `<button class="tcg-card" data-a="hub" data-l="${l}" data-c="${c}"><span class="ic">${R1.fin ? "👑" : "⚔️"}</span><span>${lopTen(l)} · ${esc(chTen(l, c))}<small>${tienDo(R1)}</small></span></button>`; }).join("")}</div>` : ""}
      <h3 class="tcg-h3" id="tcgWorlds">🗺 Vạn Giới Đồ <small>– mỗi giới là một lớp, bấm để chọn chương</small></h3>
      <div class="tcg-wg">${order.map(l => { const G = GIOI[l], o = openCh(l), f = o.filter(c => S.ch[ck(l, c)] && S.ch[ck(l, c)].fin).length;
        return `<button class="tcg-world ${l === myL ? "mine" : ""}" data-a="lop" data-l="${l}" style="--wc:${G.c};--wc2:${G.c}55">${l === myL ? `<span class="wm">⭐ Giới của em</span>` : ""}<span class="wl">${G.wl || lopTen(l)}</span><span class="wi">${G.ic}</span><b>${G.ten}</b><small>${G.lore}</small><span class="wp">${o.length ? `⚔️ ${o.length} bí cảnh đã mở · ✨ ${f} Phi Thăng` : "🔒 Bí cảnh đang được luyện chế"}${gioiChu(l) ? " · 👑 Giới Chủ" : ""}</span></button>`; }).join("")}
      </div>
      ${DE ? "" : `<div class="tcg-note">⚠ Chưa tải được ngân hàng câu hỏi – em kiểm tra mạng rồi mở lại nhé.</div>`}`, "home");
    sync(false); regMa(); dgFlush();
    if (!S.dt && !DT_ASK) { DT_ASK = true; setTimeout(() => { if (SCR === "home" && !$("#tcgMod")) dtPick(true); }, 600); }
    else setTimeout(() => { if (SCR === "home" && !$("#tcgMod")) homCheck(false); }, 900);
  }
  // sửa đạo hiệu + lớp (dùng chung ở màn chính)
  function hoSo() {
    modal(`<h3>🧙 Hồ sơ đạo hữu</h3><p>Đạo hiệu là tên hiện trên <b>Bảng Phong Thần</b> (2 – 24 kí tự, lịch sự nhé). Không cần đăng kí – tiến độ lưu ngay trên máy này.</p>
      <div class="tcg-form"><label>Đạo hiệu<input id="tcgTen" maxlength="24" autocomplete="nickname" placeholder="VD: Minh Anh 10A1" value="${esc(S.ten || "")}"></label><label>Em học lớp<select id="tcgLopHoc">${optLop()}</select></label></div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="hoSoOk">Lưu</button><button class="tcg-b ghost" data-a="closeMod">Huỷ</button></div>`);
  }
  /* ---------- màn 2: chọn bí cảnh (chương) trong một giới ---------- */
  function lop(l, fromIntro) {
    CUR = null; CL = l; const n = (TEN[l] || []).length, G = GIOI[l]; needLop(l);
    const rec = goiY(l);
    frame(`<button class="tcg-b ghost" data-a="home" aria-label="Về Vạn Giới Đồ">←</button><div class="t">${G.ic} ${G.ten}<small>${lopTen(l)} · bước 2: chọn bí cảnh (${/^[1-5]$/.test(l) ? "chủ đề" : "chương"})</small></div>`,
      `<h2 class="tcg-h">${G.ic} ${G.ten}</h2><p class="tcg-p">${G.lore}${gioiChu(l) ? "<br><b style=\"color:#f1d27a\">👑 Em đang là Giới Chủ của " + G.ten + "!</b>" : ""}</p>
      <p class="tcg-p" style="font-size:13px;margin:-4px 0 8px"><button class="tcg-lnk" data-a="link" data-l="${l}">🔗 Chép link ${esc(lopTen(l))}</button></p>
      <div class="tcg-coach">👉 ${fromIntro ? `Tuyệt! Giờ em <b>chọn một chương</b> muốn ôn – nên chọn chương đang học trên lớp. Thầy gợi ý sẵn chương có dấu ⭐.` : `<b>Mỗi bí cảnh = một chương SGK</b>, gồm 10 cảnh giới từ dễ đến khó. Bấm chương em muốn ôn để vào.`}</div>
      <div class="tcg-grid">${Array.from({ length: n }, (_, c) => { const ok = has(l, c), R1 = S.ch[ck(l, c)];
        return `<button class="tcg-card ${ok ? "" : "off"} ${ok && c === rec ? "rec" : ""}" ${ok ? `data-a="hub" data-l="${l}" data-c="${c}"` : "disabled"}>${ok && c === rec ? `<span class="tag">⭐ Nên vào</span>` : ""}<span class="ic">${ok ? (R1 && R1.fin ? "✨" : "⚔️") : "🔒"}</span><span>${/^[1-5]$/.test(l) ? "Chủ đề" : "Chương"} ${c + 1}. ${esc(chTen(l, c))}<small>${ok ? tienDo(R1) : "Thầy đang luyện chế – sắp mở"}</small>${ok && R1 ? `<span class="tcg-bar2 sm"><i style="width:${pct(R1)}%"></i></span>` : ""}</span></button>`; }).join("")}</div>`, "lop");
  }
  /* ---------- màn 3: bản đồ cảnh giới ---------- */
  function hub(l, c) {
    CUR = { l, c, k: ck(l, c), ch: DE[l][c] }; CL = l; MODE = ""; TT = null; later(bgmStart); const R1 = S.ch[CUR.k], started = !!R1;
    const r = R1 || { lv: 1, done: [], st: 0, fin: false, qi: 0 };
    const main = r.fin ? `<button class="tcg-b gold big" data-a="farm">💎 Kiếm thêm linh thạch (3 câu)</button>`
      : `<button class="tcg-b gold big" data-a="play">${started ? "▶ Tiếp tục tu luyện" : "▶ Bắt đầu tu luyện"}</button>`;
    frame(`<button class="tcg-b ghost" data-a="lop" data-l="${l}" aria-label="Về danh sách chương">←</button><div class="t">Phá đảo ${esc(chTen(l, c))}<small>${GIOI[l].ic} ${GIOI[l].ten} · ${lopTen(l)} · 10 cảnh giới</small></div>`,
      `<h2 class="tcg-h">${esc(chTen(l, c))}</h2>
      <div class="tcg-hero slim"><small>👉 ${r.fin ? "Em đã Phi Thăng bí cảnh này!" : started ? "Em đang ở" : "Mục tiêu của em"}</small><b>${r.fin ? "Thử Thần Tốc Thí Luyện hoặc kiếm thêm linh thạch" : started ? (r.tmOn ? `Cảnh giới ${REALM[r.lv - 1].ten} (${r.lv}/10) – 🔥 Tâm Ma Kiếp: còn ${tmList(r).length} câu` : `Cảnh giới ${REALM[r.lv - 1].ten} (${r.lv}/10) – câu ${Math.min(r.qi + 1, QN[r.lv - 1])}/${QN[r.lv - 1]}`) : "Vượt 10 cảnh giới: mỗi cảnh giới 6 – 10 câu, từ nhận biết đến vận dụng cao"}</b>
        ${started ? `<div class="tcg-bar2"><i style="width:${pct(r)}%"></i></div>` : ""}${main}
        ${r.fin ? `<button class="tcg-b gold" data-a="tt">⚡ Thần Tốc Thí Luyện</button>` : ""}
        <span class="tip">🧭 Bí ở câu nào, bấm <b>Bí kíp</b> hoặc <b>🖥 Hệ thống</b> ngay trong khung câu hỏi. Tiến độ tự lưu.</span>
        <button class="tcg-lnk" data-a="link" data-l="${l}" data-c="${c}">🔗 Chép link bí cảnh này để gửi bạn bè / học sinh</button></div>
      <div class="tcg-map">${REALM.map((R0, i) => { const done = r.done.includes(i + 1) || r.fin, cur = !r.fin && r.lv === i + 1;
        return `<div class="tcg-node ${done ? "done" : cur ? "cur" : "lock"}">${cup(i, 46, done || cur ? "" : "sil")}<b>${i + 1}. ${R0.ten}</b>${done ? `<span class="pb">${R0.bao}</span>` : cur ? "👈 Đang ở đây" : "Pháp bảo: ???"}<br><small style="font-size:11px">${VAT[i].ic} ${QN[i]} câu</small></div>`; }).join("")}</div>
      <div class="tcg-stat"><div><b>💎 ${r.st || 0}</b><small>Linh thạch</small></div><div><b>💊 ${r.dan || 0}</b><small>Thần đan (cảnh giới hoàn hảo)</small></div><div><b>${(r.done || []).length}/10</b><small>Cảnh giới đã đạt</small></div></div>
      <h3 class="tcg-h3">🧰 Công cụ hỗ trợ</h3>
      <div class="tcg-tools">
        <button data-a="sys"><span>🖥</span><b>Hệ thống</b><small>Công thức của chương</small></button>
        <button data-a="tkc"><span>📚</span><b>Tàng Kinh Các${tkN() ? " (" + tkN() + ")" : ""}</b><small>Câu sai để ôn lại</small></button>
        <button data-a="tt" class="${ttOpen(R1) ? "" : "dim"}"><span>⚡</span><b>Thần Tốc${(S.tt || {})[CUR.k] ? " · " + fmtMs(S.tt[CUR.k]) : ttOpen(R1) ? "" : " 🔒"}</b><small>${ttOpen(R1) ? "10 câu tính giờ" : "Mở khi qua 3 cảnh giới"}</small></button>
        <button data-a="guide"><span>📖</span><b>Các cảnh giới</b><small>Ý nghĩa 10 cảnh giới</small></button>
        <button data-a="kho"><span>🏯</span><b>Tàng Bảo Các</b><small>Pháp bảo đã nhận</small></button>
        <button data-a="bxh"><span>🏆</span><b>Bảng Phong Thần</b><small>Xếp hạng cả nước</small></button>
      </div>
      ${started ? `<div class="tcg-acts"><button class="tcg-b red" data-a="reset">↺ Chơi lại chương này từ đầu</button></div><p class="tcg-p" style="font-size:12.5px">Chơi lại từ đầu thì câu hỏi sẽ khác; tu vi đã có không bị mất.</p>` : ""}`, "hub");
  }

  /* ---------- ❓ màn này để làm gì? làm gì tiếp? ---------- */
  function help() {
    const H = {
      home: ["🗺 Vạn Giới Đồ – màn chính", "Đây là bản đồ 14 giới: <b>mỗi giới là một lớp</b> (lớp 1 → 12), cùng giới thi HSG và giới thi ĐGNL.", "Bấm nút vàng <b>▶</b> trong khung <b>“Việc tiếp theo của em”</b> – hoặc bấm vào giới (lớp) của em ở bản đồ bên dưới."],
      lop: ["⚔️ Chọn bí cảnh", "Mỗi <b>bí cảnh là một chương</b> trong SGK Kết nối tri thức. Chương có ⭐ là chương thầy gợi ý em nên vào.", "Bấm vào một chương để xem 10 cảnh giới của nó. Chương 🔒 thầy đang soạn, sắp mở."],
      hub: ["🏔 Bản đồ 10 cảnh giới", "Bí cảnh có <b>10 cảnh giới</b> từ Luyện Khí (rất dễ) đến Phi Thăng (câu điểm 9 – 10). Mỗi cảnh giới vài câu; làm đủ là <b>đột phá</b> và nhận pháp bảo.", "Bấm nút vàng <b>▶ Bắt đầu / Tiếp tục tu luyện</b>. Các nút “Công cụ hỗ trợ” bên dưới là để ôn tập, không bắt buộc."],
      play: ["✍️ Đang làm câu hỏi", "Đọc đề, chọn đáp án (hoặc nhập số, kéo thả) rồi bấm <b>Kiểm tra</b>. Đúng thì nhận linh thạch; sai thì xem lời giải (bấm <b>📖 Xem chi tiết</b> để xem từng bước) và làm ngay câu tương tự. Câu sai được ghi vào <b>Tâm Ma Lục</b>: cuối cảnh giới em phải vượt <b>🔥 Tâm Ma Kiếp</b> (làm đúng câu tương tự của từng câu đã sai) mới được đột phá.", "Bí thì bấm <b>🧭 Bí kíp</b> ngay trên khung câu hỏi: <b>🖥 Công thức</b> và <b>👨‍🏫 Thầy mách</b> miễn phí; <b>💡 Gợi ý</b> sẽ bớt 1 linh thạch của câu đó."],
      tt: ["⚡ Thần Tốc Thí Luyện", "10 câu tính giờ – đua tốc độ với cả nước. Sai một câu cộng 15 giây, mở gợi ý cộng 5 giây.", "Làm thật nhanh và chính xác; xong 10 câu sẽ thấy thời gian và thứ hạng."]
    }[SCR] || ["🌌 Vạn Giới Toán Tiên", "Trò chơi luyện Toán của thầy Phùng.", "Bấm nút vàng để đi tiếp."];
    modal(`<h3>❓ ${H[0]}</h3><div class="tcg-help-b"><p><b class="q">Màn này là gì?</b> ${H[1]}</p><p><b class="q">Làm gì tiếp?</b> ${H[2]}</p></div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đã hiểu ✓</button><button class="tcg-b ghost" data-a="intro1">Xem lại hướng dẫn nhập môn</button></div>`);
  }

  /* ---------- tạo câu hỏi ---------- */
  function fakeOpts(a) {   // phòng khi một mẫu câu sinh quá ít phương án nhiễu: đổi một số trong đáp án
    const t = [...String(a).matchAll(/\d+/g)]; if (!t.length) return [];
    return [1, -1, 2].map((dl, i) => { const m = t[t.length - 1 - (i % t.length)], v = Math.max(0, +m[0] + dl); return a.slice(0, m.index) + v + a.slice(m.index + m[0].length); });
  }
  function buildQ(ch, lv, gi, seed) {
    const gens = ch.lv[lv - 1]; gi = gi % gens.length;
    const q = gens[gi](rng(seed)), R2 = rng(seed ^ 0x9e3779b9);
    q.lv = lv; q.gi = gi;
    if (q.t === "mc") { let d = [...new Set(q.d)].filter(x => x !== q.a); if (d.length < 2) d = d.concat(fakeOpts(q.a).filter(x => x !== q.a && !d.includes(x))); q.opts = shuf(R2, [q.a, ...d.slice(0, 3)]); }
    if (q.t === "order") { let o; let g = 0; do { o = shuf(R2, q.items.map((x, i) => i)); g++; } while (o.every((x, i) => x === i) && g < 9); q.start = o; }
    if (q.t === "fill") q.pool = shuf(R2, [...q.slots, ...q.extra]);
    return q;
  }
  /* ---------- 🔥 TÂM MA KIẾP (bản 22): câu sai trong cảnh giới được ghi vào Tâm Ma Lục; cuối cảnh giới phải làm đúng
     câu tương tự của TỪNG câu đã sai mới được đột phá. Sai tiếp thì xem lời giải rồi gặp câu tương tự khác. ---------- */
  const tmList = r => (r.tm || []).filter(x => x.lv === r.lv);
  const tmCur = r => tmList(r)[0];
  function makeQ() {
    const r = S.ch[CUR.k], farm = r.farm > 0, lv = farm ? (r.fin ? 10 : Math.max(1, r.lv - 1)) : r.lv;
    if (!farm && r.tmOn) { const x = tmCur(r); if (x) { const q = buildQ(CUR.ch, x.lv, x.gi, hash([r.salt, "tm", x.lv, x.gi, r.att, r.tmGo || 0].join("|"))); q.tm = 1; return q; } r.tmOn = 0; }
    const qi = farm ? 100 + r.farmQ : r.qi;
    return buildQ(CUR.ch, lv, hash(r.salt + ":" + lv) + qi + r.gen, hash([r.salt, lv, qi, r.att, r.gen].join("|")));
  }
  /* ---------- 🀄 NGỌC GIẢN (bản 144): góc chỉ vàng + ấn Lĩnh ngộ / Chưa ngộ ---------- */
  const ngDeco = () => `<span class="ng-dc" aria-hidden="true"><i class="g1"></i><i class="g2"></i><i class="g3"></i><i class="g4"></i></span>`;
  function ngSeal(box, ok) {
    if (!box) return; box.classList.remove("ng-ngo", "ng-cho"); void box.offsetWidth; box.classList.add(ok ? "ng-ngo" : "ng-cho");
    let s = box.querySelector(".ng-an"); if (s) s.remove();
    s = document.createElement("span"); s.className = "ng-an " + (ok ? "ok" : "bad"); s.setAttribute("aria-hidden", "true");
    s.innerHTML = ok ? "<b>悟</b><small>LĨNH NGỘ</small>" : "<b>省</b><small>CHƯA NGỘ</small>"; box.appendChild(s);
    if (ok && !LITE && !CALM) { const dc = box.querySelector(".ng-dc"); if (dc) for (let i = 0; i < 12; i++) { const p = document.createElement("i"); p.className = "ng-p"; p.style.left = (6 + Math.random() * 88) + "%"; p.style.animationDelay = (Math.random() * .45) + "s"; dc.appendChild(p); setTimeout(() => p.remove(), 2100); } }
  }
  /* ---------- màn chơi ---------- */
  function qParts(Q) {
    const label = { mc: "Chọn một đáp án đúng", tf: "Đúng hay sai?", num: "Nhập đáp số rồi bấm Kiểm tra", order: "Kéo thả (hoặc chạm 2 thẻ để đổi chỗ) rồi bấm Kiểm tra", fill: "Kéo thả thẻ vào ô trống (hoặc chạm thẻ rồi chạm ô) rồi bấm Kiểm tra" }[Q.t];
    let body = "";
    if (Q.t === "mc") body = `<div class="tcg-opts">${Q.opts.map((o, i) => `<button class="tcg-opt" data-a="mc" data-i="${i}"><span class="k">${"ABCD"[i]}</span><span>${md(o)}</span></button>`).join("")}</div>`;
    if (Q.t === "tf") body = `<div class="tcg-tf"><button class="tcg-opt" data-a="tf" data-v="1">✔ ĐÚNG</button><button class="tcg-opt" data-a="tf" data-v="0">✘ SAI</button></div>`;
    if (Q.t === "num") body = `<div class="tcg-num"><input id="tcgIn" inputmode="decimal" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Nhập đáp số…"><button class="tcg-b gold" data-a="chk">Kiểm tra</button></div>
      <div class="tcg-keys"><button class="tcg-key" data-a="key" data-k="-" type="button"><b>−</b> Số âm</button><button class="tcg-key" data-a="key" data-k="," type="button"><b>,</b> Thập phân</button><button class="tcg-key" data-a="key" data-k="/" type="button"><b>/</b> Phân số</button><button class="tcg-key del" data-a="key" data-k="del" type="button">⌫</button></div>
      <p class="tcg-hint">Ví dụ: <b>−3</b> (bấm nút <b>− Số âm</b>), <b>2,5</b> hoặc phân số <b>−3/4</b>.</p>`;
    if (Q.t === "order") body = `<ul class="tcg-ord" id="tcgOrd">${Q.start.map(i => `<li class="tcg-oi" data-i="${i}"><span class="hd">⠿</span><span>${md(Q.items[i])}</span></li>`).join("")}</ul><button class="tcg-b gold" data-a="chk">Kiểm tra</button>`;
    let qt = md(Q.q);
    if (Q.t === "fill") { qt = qt.replace(/\[\[(\d+)\]\]/g, (m, k) => `<span class="tcg-slot" data-s="${+k - 1}"></span>`); body = `<div class="tcg-pool" id="tcgPool">${Q.pool.map((c, i) => `<span class="tcg-chip" data-c="${i}">${md(c)}</span>`).join("")}</div><button class="tcg-b gold" data-a="chk">Kiểm tra</button>`; }
    const after = () => {
      if (Q.t === "order") dragOrder($("#tcgOrd"));
      if (Q.t === "fill") dragFill();
      if (Q.t === "num") { const i = $("#tcgIn"); i.addEventListener("keydown", e => { if (e.key === "Enter") check(); }); setTimeout(() => i.focus(), 200);
        document.querySelectorAll(".tcg-key").forEach(k => { const keep = e => { if (document.activeElement === i) e.preventDefault(); }; k.addEventListener("mousedown", keep); k.addEventListener("pointerdown", keep); }); }
    };
    return { label, qt, body, after };
  }
  function play() {
    const r = run(CUR.k); r.t = Date.now(); save(); MODE = ""; TT = null;
    if (r.fin && !r.farm) { hub(CUR.l, CUR.c); return; }
    Q = makeQ(); ANS = null; LOCK = false; later(bgmStart);
    const lv = Q.lv, farm = r.farm > 0, N = QN[lv - 1], tmN = r.tmTot || tmList(r).length, tmI = tmN - tmList(r).length;
    const dots = Q.tm ? `<div class="tcg-dots">${Array.from({ length: tmN }, (_, i) => `<i class="${i < tmI ? "on" : i === tmI ? "now" : ""}"></i>`).join("")}</div>` : farm ? `<div class="tcg-dots">${Array.from({ length: 3 }, (_, i) => `<i class="${i < 3 - r.farm ? "on" : i === 3 - r.farm ? "now" : ""}"></i>`).join("")}</div>`
      : `<div class="tcg-dots">${Array.from({ length: N }, (_, i) => `<i class="${i < r.qi ? "on" : i === r.qi ? "now" : ""}"></i>`).join("")}</div>`;
    const P = qParts(Q), R0 = REALM[lv - 1]; Q.hk = r.hk || 0; Q.t0 = Date.now();
    frame(`<button class="tcg-b ghost" data-a="hubBack" aria-label="Về bản đồ cảnh giới">←</button><div class="t">${farm ? "💎 Kiếm linh thạch · " : Q.tm ? "🔥 Tâm Ma Kiếp · " : ""}Cảnh giới ${R0.ten} (${lv}/10)<small>${esc(chTen(CUR.l, CUR.c))} · 💎 ${r.st} linh thạch · 🔥 chuỗi ${S.sk || 0}</small></div>
      <button class="tcg-b ghost" data-a="stop">⏸ Dừng</button>`,
      `${dots}<div class="tcg-q" id="tcgQ">${ngDeco()}${qBar(r.att > 0 && !Q.hk)}<div class="qt"><div class="tcg-vat">${Q.tm ? `🔥 Tâm Ma Kiếp · vượt tâm ma thứ ${tmI + 1}/${tmN} <span>· câu tương tự câu em đã sai${r.att ? " (lần " + (r.att + 1) + ")" : ""}</span>` : farm ? `${VAT_FARM.ic} ${VAT_FARM.dong} ${VAT_FARM.dv} ${VAT_FARM.ten} thứ ${4 - r.farm}/3` : `${VAT[lv - 1].ic} ${VAT[lv - 1].dong} ${VAT[lv - 1].dv} ${VAT[lv - 1].ten} thứ ${r.qi + 1}/${N}`}${r.att ? ` <span>· ${farm ? VAT_FARM.dv + " khác" : VAT[lv - 1].dv + " " + VAT[lv - 1].ten + " khác"} (lần ${r.att + 1})</span>` : ""}</div><small style="color:#7a6a3a;font-weight:700">${P.label}</small><br>${P.qt}</div>${Q.fig ? Q.fig.replace("tc-fig", "tcg-fig") : ""}<div id="tcgBk"></div>${P.body}<div id="tcgFb"></div></div>
      <div class="tcg-acts" style="margin-top:16px"><button class="tcg-b ghost" data-a="luu" title="Cất câu này vào Tàng Kinh Các để xem lại sau">${tkHas(Q) ? "🔖 Đã lưu vào Tàng Kinh Các" : "🔖 Lưu câu này (xem lại sau)"}</button><button class="tcg-b ghost" data-a="stop">⏸ Dừng lại</button></div>`, "play");
    P.after(); bkRestore(); idleNudge();
  }
  /* =====================================================================
     🧭 BÍ KÍP – ngay trong khung câu hỏi
     🖥 Công thức (miễn phí) · 👨‍🏫 Thầy mách (miễn phí) · 💡 Gợi ý 1 · 🔍 Gợi ý 2 (mỗi gợi ý bớt 1 💎 của câu đó)
     ===================================================================== */
  let BKO = false, BKT = "ct", BKP = null;
  const needBK = () => window.VG_BIKIP ? Promise.resolve() : (BKP || (BKP = loadJs(BK_URL).catch(() => { BKP = null; })));
  const TYPE_TIP = {
    mc: "Đọc kĩ **từ khoá in đậm** (đúng/sai, lớn nhất/nhỏ nhất…). Chưa chắc thì **thử từng phương án** hoặc loại các phương án vô lí trước.",
    num: "Làm ra giấy nháp, rồi **thay ngược kết quả vào đề** để kiểm tra trước khi bấm. Phân số nhập dạng a/b, số thập phân dùng dấu phẩy.",
    tf: "Khẳng định đúng thì phải đúng **mọi trường hợp**; chỉ cần **một phản ví dụ** là sai.",
    order: "Tìm **phần tử nhỏ nhất / bước làm đầu tiên** trước, rồi nối dần từng thẻ.",
    fill: "Điền **ô chắc chắn nhất** trước – các ô còn lại sẽ dễ đoán hơn."
  };
  const qBar = nudge => `<div class="tcg-qbar">${nudge ? `<span class="tcg-nudge">Vừa vấp? Mở Bí kíp nhé 👉</span>` : ""}<button class="tcg-qb bk ${nudge ? "pulse" : ""}" data-a="bk" type="button">🧭 Bí kíp</button><button class="tcg-qb sy" data-a="bkT" data-t="ct" type="button">🖥 Hệ thống</button></div>`;
  // chọn 1 – 2 dòng công thức của chương liên quan nhất tới câu đang làm
  const STOP = new Set("của các là và cho với thì một số có được này trong khi nếu biết tính tìm bằng nào sau đây hai ba đúng sai câu kết luận bước nên ta theo hay không những thành lại mỗi đều vào".split(" "));
  const toks = s => { const o = new Map(); (String(s).toLowerCase().match(/\\[a-z]+|\p{L}{2,}/gu) || []).forEach(w => { if (!STOP.has(w)) o.set(w, w[0] === "\\" ? 2 : 1); }); return o; };
  function hopBao(q) {   // kiến thức dùng cho ĐÚNG câu đang làm
    // bản 22: (1) mẫu câu khai báo sẵn q.ct → dùng nguyên; (2) lấy các dòng "Công thức dùng" trong lời giải chi tiết của chính câu;
    //         (3) cũ: đoán theo từ khoá (chỉ còn dùng cho các mẫu chưa có lời giải 2 tầng)
    if (q.ct && q.ct.length) return q.ct.slice(0, 3).map(x => typeof x === "string" ? { s: x, b: "" } : x);
    const all = (CUR && htDong(CUR.k)) || ((CUR && CUR.ch.bao) || []).map(x => ({ s: x, b: "" }));
    const cd = [...new Set((String(q.lg || "").match(/Công thức dùng:[^\n⟧]*/g) || []).map(x => x.replace(/^Công thức dùng:\s*/, "").replace(/\.\s*$/, "").trim()).filter(x => x.length > 4))];
    if (cd.length) return cd.slice(0, 3).map(x => { const T1 = toks(x); let bb = "", bs = 0; all.forEach(h => { let sc = 0, n = 0; toks(h.s).forEach((w, k) => { n += w; if (T1.has(k)) sc += w; }); sc /= Math.sqrt(n + 4); if (sc > bs) { bs = sc; bb = h.b; } }); return { s: "**Công thức:** " + x, b: bs > 0.6 ? bb : "" }; });
    const T = toks(q.q + " " + lgNgan(q.lg));
    if (!all.length) return [];
    const sc = all.map((b, i) => { let s = 0, n = 0; toks(b.s).forEach((w, k) => { n += w; if (T.has(k)) s += w; }); return { i, s: s / Math.sqrt(n + 4) }; }).sort((a, b) => b.s - a.s);
    const top = sc.filter(x => x.s > 0 && x.s >= sc[0].s * 0.6).slice(0, 2);
    return (top.length ? top : sc.slice(0, 2)).map(x => all[x.i]);
  }
  function hinh(a) {   // gợi ý "hình dạng" của đáp số khi nhập số
    const s = String(a), v = num(s), dau = v < 0 ? "âm" : v > 0 ? "dương" : "";
    if (s.includes("/")) return `Đáp số là một **phân số ${dau}** (nhập dạng a/b, ví dụ ${v < 0 ? "−3/4" : "3/4"}).`;
    if (!Number.isInteger(v)) return `Đáp số là một **số thập phân ${dau}** (nhập bằng dấu phẩy, ví dụ 2,5).`;
    return v === 0 ? "Đáp số là một **số nguyên có 1 chữ số**." : `Đáp số là một **số nguyên ${dau} có ${String(Math.abs(v)).length} chữ số**.`;
  }
  function goiYQ(q) {
    const L = lgNgan(q.lg).split("\n").map(s => s.trim()).filter(Boolean), st = L.filter(s => /^Bước\s*\d+/i.test(s));
    const g1 = st[0] || L[0] || "", g2 = st.length >= 3 ? st.slice(0, -1) : st.slice(0, 1);
    let them = "";
    if (q.t === "mc") them = (q.opts || []).length > 2 ? "Hệ thống đã **gạch bỏ phương án sai** (mờ đi) – em chỉ còn phải chọn giữa các phương án còn lại." : "";
    else if (q.t === "num") them = hinh(q.a);
    else if (q.t === "order") them = `Thẻ đứng **đầu tiên** là: ${q.items[0]}`;
    else if (q.t === "fill") { if (q.slots.length >= 2) them = `Ô trống **thứ nhất** điền: ${q.slots[0]}`; else { const o = (q.pool || []).find(x => x !== q.slots[0]); them = o ? `Đáp án là **một trong hai thẻ**: ${[q.slots[0], o].sort().join("  hoặc  ")}` : ""; } }
    else if (q.t === "tf") them = st.length <= 2 && st[1] ? st[1] : TYPE_TIP.tf;
    return { g1, g2, them };
  }
  function boDapAn() {   // gợi ý 2 với câu chọn đáp án: gạch 2 phương án sai
    const q = Q; if (!q || q.t !== "mc") return;
    const sai = q.opts.map((o, i) => i).filter(i => q.opts[i] !== q.a), k = Math.min(2, Math.max(0, q.opts.length - 2));
    shuf(rng(hash(qId(q))), sai).slice(0, k).forEach(i => { const b = document.querySelector(`.tcg-opt[data-a=mc][data-i="${i}"]`); if (b) { b.classList.add("gone"); b.disabled = true; } });
  }
  function bkTab(t) {
    BKO = true; BKT = t || BKT; S.bkUsed = 1; const el = $("#tcgBk"), q = Q; if (!el || !q) return;
    const tt = MODE === "tt", hk = q.hk || 0, lv = q.lv || 1, cost = tt ? "+5 giây" : "−1💎";
    const tab = (k, lb, dis) => `<button type="button" class="${k === BKT ? "on" : ""}" data-a="bkT" data-t="${k}" ${dis ? "disabled" : ""}>${lb}</button>`;
    let bd = "";
    if (BKT === "ct") {
      if (!window.VG_HETHONG) needHT().then(() => { if (BKO && BKT === "ct" && Q === q) bkTab("ct"); });
      bd = `<div class="h">🖥 Hệ thống: kiến thức cần dùng cho câu này</div><ul>${hopBao(q).map(b => `<li>${md(b.s)}${b.b ? `<small class="ht-b">📗 ${esc(b.b)}</small>` : ""}</li>`).join("")}</ul><button type="button" class="tcg-lnk dk" data-a="sys">Xem cả bảng kiến thức của chương ›</button>`;
    }
    if (BKT === "thay") {
      const B = window.VG_BIKIP, tip = B && CUR && B[CUR.k] ? B[CUR.k][lv - 1] : "";
      bd = !B ? `<p>⏳ Đang mở bí kíp của thầy…</p>` : `<div class="h">👨‍🏫 Thầy Phùng mách nước – cảnh giới ${REALM[lv - 1].ten}</div>${tip ? `<p>${md(tip)}</p>` : ""}<p class="sub">✍️ ${md(TYPE_TIP[q.t] || "")}</p>`;
      if (!B) needBK().then(() => { if (BKO && BKT === "thay" && Q === q) bkTab("thay"); });
    }
    if (BKT === "lg") {
      const H = heBac(), why = [H.dan ? "🔵 Linh Lực Đan +1" : "", H.kho ? "💪 sai 2 lần: +1" : ""].filter(Boolean).join(" · ");
      const head = `<div class="h">🪜 HỆ THỐNG bậc ${H.b}/5 – ${HE_TEN[H.b - 1]}</div>${why ? `<p class="sub">${why}</p>` : ""}`;
      if (tt) bd = `${head}<p>Trong Thần Tốc Thí Luyện không mở lời giải được – thi xong em xem trong Tàng Kinh Các nhé.</p>`;
      else if (H.b < 2) bd = `${head}<p>🔒 Mở <b>các bước giải</b> cần HỆ THỐNG <b>bậc 2</b>. Cách đạt:</p><ul><li>Đạo Thân lên <b>${REALM[2].ten}</b> (${fmtN(TV_MOC[2])} tu vi, em đang có ${fmtN(S.tv || 0)}).</li><li>Uống 1 <b>Linh Lực Đan</b> (🎒 Túi Càn Khôn) – bạn bè tặng cũng được.</li><li>Hoặc làm sai câu cùng dạng <b>2 lần</b> – HỆ THỐNG tự mạnh lên để giúp em.</li></ul>`;
      else if (hk >= 3 || LOCK) { const G = heLoiGiai(q, H.b); bd = `${head}<p>${G.show.map(lgHtml).join("<br>")}</p>${G.con ? `<p class="sub">🔒 Còn ${G.con} dòng – em tự làm nốt nhé${H.b < 5 ? " (HỆ THỐNG bậc cao hơn sẽ mở thêm)" : ""}.</p>` : ""}`; }
      else bd = `${head}<p>Mở <b>${H.b >= 5 ? "cả lời giải (chỉ che đáp số)" : H.b === 4 ? "lời giải trừ bước cuối" : H.b === 3 ? "hơn nửa lời giải" : "Bước 1, 2 của lời giải"}</b>. Câu này sẽ chỉ còn <b>+1 💎</b>.</p><button type="button" class="tcg-b gold" data-a="bkLg">🪜 Mở các bước giải</button>`;
    }
    if (BKT === "g1" || BKT === "g2") {
      const n = BKT === "g1" ? 1 : 2, G = goiYQ(q);
      if (hk >= n || LOCK) bd = n === 1 ? `<div class="h">💡 Gợi ý 1 – hướng làm</div><p>${lgHtml(G.g1)}</p>`
        : `<div class="h">🔍 Gợi ý 2 – gần hơn</div><p>${G.g2.map(lgHtml).join("<br>")}</p>${G.them ? `<p class="sub">🎯 ${md(G.them)}</p>` : ""}`;
      else bd = `<div class="h">${n === 1 ? "💡 Gợi ý 1 – chỉ hướng làm (bước đầu tiên)" : "🔍 Gợi ý 2 – gần đáp án hơn"}</div><p>${tt ? "Mở gợi ý trong Thần Tốc sẽ <b>cộng 5 giây</b>." : `Mở gợi ý thì câu này nhận <b>ít hơn 1 linh thạch</b> (vẫn tối thiểu +1). Em đã thử <b>🖥 Công thức</b> và <b>👨‍🏫 Thầy mách</b> (miễn phí) chưa?`}</p><button type="button" class="tcg-b gold" data-a="bkUse" data-n="${n}">Mở gợi ý ${n} (${cost})</button>`;
    }
    el.innerHTML = `<div class="tcg-bkp"><div class="tabs" role="tablist">${tab("ct", "🖥 Công thức")}${tab("thay", "👨‍🏫 Thầy mách")}${tab("g1", `💡 Gợi ý 1${hk >= 1 ? " ✓" : ` <small>${cost}</small>`}`)}${tab("g2", `🔍 Gợi ý 2${hk >= 2 ? " ✓" : ` <small>${cost}</small>`}`, hk < 1 && !LOCK)}${tt ? "" : tab("lg", `🪜 Lời giải <small>${heBac().b >= 2 ? "bậc " + heBac().b : "🔒"}</small>`)}<button type="button" class="x" data-a="bkX" aria-label="Đóng bí kíp">✕</button></div><div class="bd">${bd}</div></div>`;
    const b = document.querySelector(".tcg-qb.bk"); if (b) b.classList.remove("pulse"); const nd = document.querySelector(".tcg-nudge"); if (nd) nd.remove();
    tex(el); if (BKT === "thay") needBK();
  }
  function bkUse(n) {
    const q = Q; if (!q || LOCK || n !== (q.hk || 0) + 1) return bkTab("g" + n);
    q.hk = n;
    if (MODE === "tt" && TT) { TT.pen += 5000; const e = $("#tcgClk"); if (e) e.textContent = "⏱ " + fmtMs(TT.used + TT.pen + (TT.t ? performance.now() - TT.t : 0)); }
    else if (CUR && S.ch[CUR.k]) { S.ch[CUR.k].hk = n; save(); }
    if (n >= 2) boDapAn();
    bkTab("g" + n);
  }
  function bkRestore() { BKO = false; BKT = "ct"; if (Q && Q.hk) { if (Q.hk >= 2) boDapAn(); bkTab(Q.hk >= 3 ? "lg" : "g" + Q.hk); } }
  function bkLg() {
    const q = Q; if (!q || LOCK || MODE === "tt" || heBac().b < 2) return bkTab("lg");
    q.hk = Math.max(q.hk || 0, 3); if (CUR && S.ch[CUR.k]) { S.ch[CUR.k].hk = q.hk; save(); } boDapAn(); bkTab("lg");
  }
  function idleNudge() {   // học sinh ngồi lâu chưa trả lời và chưa từng mở bí kíp → nhắc một lần
    if (S.bkUsed) return; const q = Q;
    IDLE = setTimeout(() => { if (Q === q && !LOCK && !BKO && (SCR === "play" || SCR === "tt")) { const b = document.querySelector(".tcg-qb.bk"); if (b) b.classList.add("pulse"); toast("🧭 Bí rồi à? Bấm <b>Bí kíp</b> ngay trên khung câu hỏi nhé!"); } }, 60000);
  }

  /* ---------- chấm ---------- */
  function check(val) {
    if (LOCK) return; const q = Q; let ok = false;
    if (q.t === "mc") ok = q.opts[val] === q.a;
    if (q.t === "tf") ok = (val === "1") === q.a;
    if (q.t === "num") { const v = num(soTH(($("#tcgIn") || {}).value || "")); if (isNaN(v)) { toast("Đạo hữu nhập một số nhé (ví dụ 12, -3, 2,5 hoặc 3/4)"); return; } ok = Math.abs(v - num(q.a)) < 1e-6; }
    if (q.t === "order") { const o = [...document.querySelectorAll("#tcgOrd .tcg-oi")].map(x => +x.dataset.i); ok = o.every((x, i) => q.items[x] === q.items[i]); }
    if (q.t === "fill") { const sl = [...document.querySelectorAll("#tcgQ .tcg-slot")]; if (sl.some(s => !s.dataset.c)) { toast("Còn ô trống chưa điền!"); return; } ok = sl.every((s, i) => q.pool[+s.dataset.c] === q.slots[i]); }
    LOCK = true; if (MODE === "tt") return ttResult(ok, val); result(ok, val);
  }
  function numKey(k) { // bàn phím phụ: điện thoại nhiều máy không có dấu trừ trên bàn phím số
    const i = $("#tcgIn"); if (!i || LOCK) return; let v = i.value, a = i.selectionStart == null ? v.length : i.selectionStart, z = i.selectionEnd == null ? v.length : i.selectionEnd;
    if (k === "-") { // đổi dấu: thêm/bỏ dấu trừ ở đầu (với phân số: dấu trừ đặt trước cả phân số)
      if (/^\s*[-–−]/.test(v)) { v = v.replace(/^\s*[-–−]/, ""); a = z = Math.max(0, a - 1); } else { v = "-" + v; a++; z++; }
      i.value = v; } else if (k === "del") { if (a === z && a > 0) a--; i.value = v.slice(0, a) + v.slice(z); z = a; }
    else { if ((k === "," && /[,.]/.test(v.slice(v.lastIndexOf("/") + 1))) || (k === "/" && v.includes("/"))) { toast(k === "/" ? "Đã có dấu phân số rồi" : "Đã có dấu phẩy rồi"); return; } i.value = v.slice(0, a) + k + v.slice(z); a = z = a + 1; }
    try { i.focus({ preventScroll: true }); i.setSelectionRange(a, a); } catch (e) { }
  }
  function answerText(q) {
    if (q.t === "mc") return q.a; if (q.t === "tf") return q.a ? "ĐÚNG" : "SAI"; if (q.t === "num") return String(q.a).includes("/") ? "$" + q.a.replace(/^(-?)(\d+)\/(\d+)$/, "$1\\dfrac{$2}{$3}") + "$" : "$" + String(q.a).replace(".", ",") + "$";
    if (q.t === "order") return q.items.join("  →  "); if (q.t === "fill") return q.slots.join(", ");
  }
  function markOpts(q, val) {
    if (q.t === "mc") document.querySelectorAll(".tcg-opt[data-a=mc]").forEach(b => { const i = +b.dataset.i; if (q.opts[i] === q.a) b.classList.add("ok"); else if (i === +val) b.classList.add("bad"); });
    if (q.t === "tf") document.querySelectorAll(".tcg-opt[data-a=tf]").forEach(b => { if ((b.dataset.v === "1") === q.a) b.classList.add("ok"); else if (b.dataset.v === val) b.classList.add("bad"); });
  }
  function result(ok, val) {
    const r = S.ch[CUR.k], q = Q, fb = $("#tcgFb"), box = $("#tcgQ"); rateRemember(q);
    markOpts(q, val); ngSeal(box, ok); const tb = S.tui; if (tb && tb.buff > 0) { tb.buff--; if (!tb.buff) setTimeout(() => toast("🔵 Linh Lực Đan đã hết tác dụng"), 1500); }
    if (ok) {
      const hk = q.hk || 0, gain = Math.max(1, STONE[Math.min(r.att, 2)] - hk); r.st += gain; r.right++; gainTV(gain); skHit(true); later(() => { sDung(); hoa(false); });
      const V0 = r.farm > 0 ? VAT_FARM : VAT[q.lv - 1];
      fb.innerHTML = `<div class="tcg-fb ok"><b>🎉 ${pick(KHEN)}</b> ${V0.ic} +1 ${V0.dv} ${V0.ten} · +${gain} 💎 linh thạch · ✨ +${gain} tu vi${hk ? ` <small>(đã mở ${hk} gợi ý)</small>` : ""}${S.sk >= 3 ? ` · 🔥 chuỗi ${S.sk}` : ""}<details class="tcg-lz" style="margin-top:6px"><summary>Xem lời giải</summary><div class="tcg-lzb">${lgHtml(q.lg)}</div></details>
        <div class="tcg-acts" style="justify-content:flex-start"><button class="tcg-b gold" data-a="next">Tiếp tục ▶</button></div></div>`;
    } else {
      r.wrong++; r.lvMiss++; skHit(false); tkAdd(q, "sai");
      const tmMoi = !(r.farm > 0) && !q.tm && !(r.tm || []).some(x => x.lv === q.lv && x.gi === q.gi);
      if (tmMoi) (r.tm = r.tm || []).push({ lv: q.lv, gi: q.gi }); later(sSai); box.classList.add("shake"); setTimeout(() => box.classList.remove("shake"), 500);
      fb.innerHTML = `<div class="tcg-fb bad"><b>💫 ${q.lv === 9 && !(r.farm > 0) ? "Thiên lôi giáng xuống nhưng đạo hữu vẫn trụ vững! Xem lại bí kíp rồi vượt đạo lôi khác nhé." : pick(DONG_VIEN)}</b><br>Đáp án đúng: <b>${md(answerText(q))}</b><div style="margin-top:6px">${lgHtml(q.lg)}</div><div class="tcg-tkn">📚 Câu này đã được cất vào Tàng Kinh Các để em xem lại sau.${q.tm ? "<br>🔥 Tâm ma vẫn còn đó – xem kĩ lời giải (bấm 📖 Xem chi tiết) rồi đối mặt một câu tương tự khác nhé." : !(r.farm > 0) ? "<br>🔥 Câu này đã ghi vào <b>Tâm Ma Lục</b>: cuối cảnh giới em phải làm đúng một câu tương tự nữa (vượt <b>Tâm Ma Kiếp</b>) mới được đột phá." : ""}</div>
        <div class="tcg-acts" style="justify-content:flex-start"><button class="tcg-b gold" data-a="retry">⚔️ ${(r.farm > 0 ? VAT_FARM : VAT[q.lv - 1]).dong} ${(r.farm > 0 ? VAT_FARM : VAT[q.lv - 1]).dv} ${(r.farm > 0 ? VAT_FARM : VAT[q.lv - 1]).ten} khác (câu tương tự)</button><button class="tcg-b sys" data-a="sys">🖥 Mở HỆ THỐNG</button></div></div>`;
      r.att++; r.hk = 0; if (q.fixed) r.gen++;   // câu sai: lần sau là câu tương tự (khác số liệu)
    }
    save(); tex(fb, true); const lz = fb.querySelector(".tcg-lz"); if (lz) lz.addEventListener("toggle", () => { if (lz.open && !lz.dataset.t) { lz.dataset.t = 1; tex(lz.querySelector(".tcg-lzb")); } });
    later(() => fb.scrollIntoView({ behavior: LITE ? "auto" : "smooth", block: "nearest" }));
    if (ok) { Q.ok = true; sync(false); }
  }
  function next() {
    const r = S.ch[CUR.k];
    if (r.farm > 0) { r.farm--; r.farmQ++; r.att = 0; r.gen = 0; r.hk = 0; save(); if (r.farm === 0) { toast("💎 Luyện xong! Tổng linh thạch: " + r.st); afterLevel(true); } else play(); return; }
    if (r.tmOn) {   // vừa vượt xong một tâm ma
      const i = (r.tm || []).findIndex(x => x.lv === r.lv); if (i >= 0) r.tm.splice(i, 1);
      r.att = 0; r.gen = 0; r.hk = 0; r.tmGo = (r.tmGo || 0) + 1;
      if (tmCur(r)) { save(); toast("🔥 Đã diệt một tâm ma! Còn " + tmList(r).length + " tâm ma."); return play(); }
      r.tmOn = 0; r.tmTot = 0; r.qi = QN[r.lv - 1]; toast("🔥 Đã vượt qua Tâm Ma Kiếp – đạo tâm vững vàng!");
    } else { r.qi++; r.att = 0; r.gen = 0; r.hk = 0; }
    if (r.qi >= QN[r.lv - 1] && tmCur(r)) { r.tmOn = 1; r.tmTot = tmList(r).length; r.att = 0; r.gen = 0; r.hk = 0; save(); return tamMa(); }
    if (r.qi >= QN[r.lv - 1]) { // đột phá
      const lv = r.lv, perfect = r.lvMiss === 0; r.done.push(lv); if (perfect) r.dan++; r.lvMiss = 0; r.qi = 0; r.tm = (r.tm || []).filter(x => x.lv !== lv);
      gainTV(5 * lv + (perfect ? 5 : 0) + (lv === 10 ? 50 : 0));
      if (lv === 10) { r.fin = true; save(); phiThang(); sync(true); return; }
      r.lv++; save(); breakThrough(lv, perfect); sync(true); return;
    }
    save(); play();
  }
  function tamMa() {
    const r = S.ch[CUR.k], n = tmList(r).length, V0 = VAT[r.lv - 1]; later(sSai);
    modal(`<div class="tcg-cupw" style="font-size:64px;line-height:1">👹</div><h3>🔥 TÂM MA KIẾP</h3>
      <p>${V0.ic} Đạo hữu đã ${V0.dong.toLowerCase()} đủ <b>${vat(r.lv - 1, QN[r.lv - 1])}</b> của cảnh giới <b>${REALM[r.lv - 1].ten}</b>. Nhưng trên đường tu luyện, em đã vấp ở <b>${n} câu</b> – chúng hoá thành <b>${n} tâm ma</b> chắn lối đột phá.</p>
      <p>Muốn <b>đột phá</b>, em phải vượt <b>Tâm Ma Kiếp</b>: làm đúng <b>một câu tương tự</b> cho từng câu đã sai. Sai thì xem lời giải rồi gặp câu tương tự khác – cứ thế đến khi em làm được.</p>
      <p style="font-size:13.5px;color:#b9c3ff">📚 Các câu sai vẫn nằm trong Tàng Kinh Các để em ôn lại bất cứ lúc nào.</p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="play">⚔️ Vượt Tâm Ma Kiếp (${n} câu)</button><button class="tcg-b ghost" data-a="stop">🧘 Bế quan (để sau)</button></div>`);
  }
  /* ---------- đột phá cảnh giới ---------- */
  function tip() { const b = CUR.ch.bao; return b[Math.floor(Math.random() * b.length)]; }
  function breakThrough(lv, perfect) {
    later(() => { sLevel(); hoa(true); }); const R0 = REALM[lv - 1], Rn = REALM[lv];
    modal(`<div class="tcg-cupw">${cup(lv - 1, 110)}</div><h3>ĐỘT PHÁ THÀNH CÔNG!</h3>
      <p>${VAT[lv - 1].ic} Đã ${VAT[lv - 1].dong.toLowerCase()} đủ <b>${vat(lv - 1, QN[lv - 1])}</b>.</p><p>Chúc mừng <b>${esc(name())}</b> đã vượt qua cảnh giới <b>${R0.ten}</b>, nhận pháp bảo <b>${R0.bao}</b> <span class="tcg-pc" style="--pc:${R0.c2}">${R0.pc}</span>. Pháp bảo đã nhận chủ! Danh hiệu <b>Đạo hữu ${R0.ten}</b>.</p><p style="font-size:13.5px;color:#b9c3ff">${R0.mt}</p>
      ${perfect ? `<p>✨ Hoàn hảo, không sai câu nào: thưởng thêm <b>1 viên Thần đan 💊</b>!</p>` : ""}
      <p>✨ Tu vi +${5 * lv + (perfect ? 5 : 0)} · tổng tu vi <b>${fmtN(S.tv)}</b> (${tierName(S.tv)})</p>
      <p>💎 Linh thạch hiện có: <b>${S.ch[CUR.k].st}</b></p>
      <div class="tcg-bk"><b>📜 Bí kíp mang theo:</b><ul><li>${md(tip())}</li></ul></div>
      <p>Đạo hữu muốn làm gì tiếp?</p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="up">⚡ Nâng cao tu vi – lên ${Rn.ten}</button><button class="tcg-b ghost" data-a="farm">⛏️ Kiếm thêm linh thạch (đào 3 khối)</button><button class="tcg-b ghost" data-a="stop">🧘 Bế quan (dừng lại)</button></div>`);
  }
  function afterLevel() {
    const r = S.ch[CUR.k];
    if (r.fin) { modal(`<h3>💎 Kho linh thạch đầy ắp!</h3><p>Tổng cộng: <b>${r.st}</b> linh thạch. Chiến thần còn muốn luyện tiếp không?</p><div class="tcg-acts"><button class="tcg-b gold" data-a="farm">💎 Luyện thêm 3 câu</button><button class="tcg-b ghost" data-a="stop">🧘 Nghỉ ngơi</button></div>`); return; }
    modal(`<h3>💎 Đã kiếm thêm linh thạch!</h3><p>Tổng cộng: <b>${r.st}</b> linh thạch. Giờ đột phá cảnh giới <b>${REALM[r.lv - 1].ten}</b> chứ?</p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="up">⚡ Nâng cao tu vi</button><button class="tcg-b ghost" data-a="farm">💎 Kiếm thêm nữa</button><button class="tcg-b ghost" data-a="stop">🧘 Bế quan</button></div>`);
  }
  function summary(r) {
    const tot = r.right + r.wrong, pct = tot ? Math.round(r.right / tot * 100) : 100;
    return `<div class="tcg-stat"><div><b>${r.done.length}/10</b><small>Cảnh giới</small></div><div><b>💎 ${r.st}</b><small>Linh thạch</small></div><div><b>💊 ${r.dan}</b><small>Thần đan</small></div><div><b>${pct}%</b><small>Ra đòn chính xác</small></div></div>`;
  }
  const baoHtml = () => `<div class="tcg-bk"><b>🎒 Bí kíp Chiến thần nên mang theo bên mình:</b><ul>${CUR.ch.bao.map(b => `<li>${md(b)}</li>`).join("")}</ul></div>`;
  function praise(r) {
    const tot = r.right + r.wrong, pct = tot ? r.right / tot : 1;
    const a = pct >= .9 ? "Phong thái cao thủ! Gần như không trượt chiêu nào." : pct >= .7 ? "Rất vững vàng! Tu vi tiến bộ thấy rõ." : pct >= .5 ? "Đạo tâm kiên định – càng luyện càng mạnh!" : "Tinh thần không bỏ cuộc của em thật đáng nể – mỗi lần sai là một lần mạnh thêm!";
    return `<p><b>${a}</b> Em đã giải đúng <b>${r.right}</b> câu${r.wrong ? ", và đã dũng cảm sửa <b>" + r.wrong + "</b> lần vấp ngã" : ""}. Thầy Phùng rất tự hào về em!</p><p>Nhẹ nhàng nhắc lại một chút trước khi nghỉ ngơi nhé:</p>`;
  }
  function phiThang() {
    later(() => { sPha(); hoa(true); }); setTimeout(() => hoa(true), 1600);
    const r = S.ch[CUR.k];
    modal(`<div class="tcg-cupw">${cup(9, 130)}</div><h3>PHI THĂNG! PHÁ ĐẢO THÀNH CÔNG!</h3>
      <p>Chúc mừng <b>Chiến Thần ${esc(name())}</b> đã phá đảo <b>${esc(chTen(CUR.l, CUR.c))}</b> và nhận Hỗn Độn Chí Bảo <b>Hỗn Nguyên Tiên Ấn</b>! ✨ Thưởng Phi Thăng +50 tu vi.</p>${gioiChu(CUR.l) ? `<p>👑 Em đã chinh phục mọi bí cảnh đang mở của <b>${GIOI[CUR.l].ten}</b> – nhận danh hiệu <span class="tcg-dh gc">👑 Giới Chủ ${GIOI[CUR.l].ten}</span>!</p>` : ""}
      <p>⚡ Thần Tốc Thí Luyện của chương này đã mở – thử đua tốc độ với cả nước nhé!</p>${summary(r)}${praise(r)}${baoHtml()}
      <div class="tcg-acts"><button class="tcg-b gold" data-a="farm">💎 Kiếm thêm linh thạch</button><button class="tcg-b gold" data-a="tt">⚡ Thần Tốc Thí Luyện</button><button class="tcg-b ghost" data-a="bxh">🏆 Bảng Phong Thần</button><button class="tcg-b ghost" data-a="lop" data-l="${CUR.l}">Chọn chương khác</button><button class="tcg-b red" data-a="reset">↺ Trùng tu (câu hỏi mới)</button></div>`);
  }
  function stop() {
    const r = S.ch[CUR.k]; if (!r) { hub(CUR.l, CUR.c); return; } r.farm = 0; save(); closeModal(); sync(true);
    hub(CUR.l, CUR.c);
    modal(`<h3>🧘 Bế quan tu luyện</h3><p>Tiến độ đã được lưu: cảnh giới <b>${REALM[(r.fin ? 10 : r.lv) - 1].ten}</b>${r.fin ? "" : ", câu " + (r.qi + 1) + "/" + QN[r.lv - 1]}. Lần sau bấm <b>Tiếp tục</b> là quay lại đúng câu này.</p>${summary(r)}${praise(r)}${baoHtml()}
      <div class="tcg-acts"><button class="tcg-b gold" data-a="play">▶ Tiếp tục</button><button class="tcg-b ghost" data-a="lop" data-l="${CUR.l}">Chọn chương khác</button><button class="tcg-b red" data-a="reset">↺ Lại từ đầu</button></div><p style="font-size:12.5px;color:#9fb0d0">Lưu ý: nếu chơi lại từ đầu thì câu hỏi có thể khác.</p>`);
  }
  /* ---------- 📖 nút Xem chi tiết: mở / thu gọn bản siêu chi tiết của tất cả các bước ---------- */
  function lgCt(b) {
    const w = b.closest(".tcg-lg2"); if (!w) return;
    const mo = !w.classList.contains("mo"); w.classList.toggle("mo", mo);
    w.querySelectorAll(".tcg-det").forEach(d => { d.hidden = !mo; });
    b.textContent = mo ? "🔼 Thu gọn" : "📖 Xem chi tiết";
    const lb = w.querySelector(".tcg-lgbar .lb"); if (lb) lb.textContent = mo ? "📚 Lời giải siêu chi tiết" : "📝 Các bước giải ngắn gọn";
    if (mo && !w.dataset.t) { w.dataset.t = 1; tex(w); }
  }
  /* ---------- 【 HỆ THỐNG 】 kiến thức của chương theo SGK (assets/vgtt/he-thong.js) ---------- */
  let HTP = null;
  const needHT = () => window.VG_HETHONG ? Promise.resolve(window.VG_HETHONG) : (HTP || (HTP = loadJs(HT_URL).catch(() => { }).then(() => { if (!window.VG_HETHONG) HTP = null; return window.VG_HETHONG || null; })));
  const htOf = k => (window.VG_HETHONG || {})[k] || null;
  function htDong(k) {   // mọi dòng kiến thức của chương: { s: nội dung, b: tên bài }
    const H = htOf(k); if (!H) return null; const o = [];
    H.bai.forEach(B => (B.l || []).forEach(x => o.push({ s: x, b: B.t })));
    return o;
  }
  function sys() {
    S.sysSeen = 1; save(); document.querySelectorAll(".tcg-b.sys.hint").forEach(b => b.classList.remove("hint"));
    const k = CUR.k, H = htOf(k);
    if (!H && !window.VG_HETHONG) { modal(`<h3>【 HỆ THỐNG 】</h3><p style="text-align:center;color:#9ff">⏳ Đang mở bảng kiến thức của chương…</p>`, "tcg-sys"); needHT().then(() => { const m = $("#tcgMod"); if (m && m.querySelector(".tcg-sys") && CUR && CUR.k === k) sys(); }); return; }
    const foot = `<div class="tcg-acts"><button class="tcg-b sys" data-a="closeMod">Đã ghi nhớ ✓</button></div>`;
    if (!H) {
      modal(`<h3>【 HỆ THỐNG 】</h3><p style="text-align:center;color:#9ff">Đinh! Kí chủ mở bảng kiến thức siêu quan trọng của chương <b>${esc(chTen(CUR.l, CUR.c))}</b>:</p>
      <ol>${CUR.ch.bao.map(b => `<li>${md(b)}</li>`).join("")}</ol>${foot}`, "tcg-sys"); return;
    }
    const bai = H.bai.map((B, i) => `<details class="ht-bai"${i === 0 ? " open" : ""}><summary><span>${esc(B.t)}</span><small>${(B.l || []).length} mục</small></summary><ul>${(B.l || []).map(x => `<li>${md(x)}</li>`).join("")}</ul></details>`).join("");
    modal(`<h3>【 HỆ THỐNG 】</h3><p style="text-align:center;color:#9ff;margin-bottom:4px">Đinh! Kí chủ mở bảng kiến thức của <b>${esc(H.ten)}</b></p>
      <p class="ht-sgk">📗 ${esc(H.sgk || "Theo SGK Kết nối tri thức với cuộc sống")}</p>
      <div class="ht-top"><button type="button" class="tcg-lnk" data-a="htAll">▼ Mở tất cả các bài</button></div>${bai}${foot}`, "tcg-sys");
  }
  function kho() {
    const r = (CUR && S.ch[CUR.k]) || { done: [], fin: false }, has1 = i => r.fin || (r.done || []).includes(i + 1), n = REALM.filter((_, i) => has1(i)).length;
    modal(`<h3>🏯 Tàng Bảo Các</h3><p>Kho pháp bảo của <b>${esc(name())}</b> ở chương <b>${esc(chTen(CUR.l, CUR.c))}</b>: đã có <b>${n}/10</b> món. Đột phá mỗi cảnh giới sẽ nhận thêm một món.</p>
      <div class="tcg-kho">${REALM.map((R0, i) => has1(i) ? `<div class="it">${cup(i, 64)}<b>${R0.bao}</b><span class="tcg-pc" style="--pc:${R0.c2}">${R0.pc}</span><small>${R0.mt}</small></div>`
        : `<div class="it off">${cup(i, 64, "sil")}<b>???</b><span class="tcg-pc" style="--pc:#556">${R0.pc}</span><small>Đột phá ${R0.ten} để nhận</small></div>`).join("")}</div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đóng</button></div>`);
  }
  function guide() {
    modal(`<h3>📖 Con đường tu luyện 10 cảnh giới</h3><p>Mỗi chương có ${QN.reduce((a, b) => a + b, 0)} câu, chia thành 10 cảnh giới từ dễ đến khó. Mỗi câu hỏi là một <b>bảo vật</b> cần thu thập: trả lời đúng là lấy được bảo vật; trả lời sai thì bảo vật tan biến, đạo hữu đi tìm bảo vật khác cùng loại (câu tương tự). Thu thập đủ bảo vật của cảnh giới là <b>đột phá</b>.</p>
      <div style="text-align:left">${REALM.map((R0, i) => `<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px dashed rgba(241,210,122,.25)">${cup(i, 40)}<div><b style="color:#f1d27a">${i + 1}. ${R0.ten}</b> · ${R0.bao} <span class="tcg-pc" style="--pc:${R0.c2}">${R0.pc}</span><br><small style="color:#fff">${VAT[i].ic} Cần ${VAT[i].dong.toLowerCase()} ${vat(i, QN[i])} (${QN[i]} câu)</small><br><small style="color:#c9d2ff">${REALM_Y[i][0]} <b style="color:#9ff">Toán:</b> ${REALM_Y[i][1]}</small></div></div>`).join("")}</div>
      <p style="font-size:13.5px">💎 Linh thạch: đúng ngay lần đầu +3, lần hai +2, từ lần ba +1 (mỗi linh thạch cũng là 1 tu vi). 💊 Thần đan: qua một cảnh giới mà không sai câu nào. ✨ Đột phá cảnh giới thứ n: +5×n tu vi.</p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đã hiểu ✓</button></div>`);
  }
  function reset() {
    modal(`<h3>↺ Lại từ đầu?</h3><p>Toàn bộ cảnh giới, linh thạch của chương <b>${esc(chTen(CUR.l, CUR.c))}</b> sẽ về 0 và bắt đầu lại từ Luyện Khí.</p><p><b>Lưu ý: nếu chơi lại từ đầu thì câu hỏi có thể khác.</b></p>
      <div class="tcg-acts"><button class="tcg-b red" data-a="resetOk">Đồng ý trùng tu</button><button class="tcg-b ghost" data-a="closeMod">Thôi, tu tiếp</button></div>`);
  }

  /* ---------- kéo thả: sắp xếp ---------- */
  function dragOrder(ul) {
    let sel = null;
    ul.addEventListener("pointerdown", ev => {
      const it = ev.target.closest(".tcg-oi"); if (!it || LOCK) return; ev.preventDefault();
      const r0 = it.getBoundingClientRect(), sx = ev.clientX, sy = ev.clientY; let moved = false, ghost = null, ph = null;
      const move = e => {
        if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return;
        if (!moved) { moved = true; ph = it; ghost = it.cloneNode(true); ghost.classList.add("drag"); ghost.style.width = r0.width + "px"; ghost.style.left = r0.left + "px"; document.body.appendChild(ghost); ph.classList.add("ph"); }
        ghost.style.top = (e.clientY - (sy - r0.top)) + "px";
        const sib = [...ul.children].filter(x => x !== ph); let before = null;
        for (const s of sib) { const b = s.getBoundingClientRect(); if (e.clientY < b.top + b.height / 2) { before = s; break; } }
        if (before) ul.insertBefore(ph, before); else ul.appendChild(ph);
      };
      const up = () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
        if (moved) { ghost.remove(); ph.classList.remove("ph"); if (sel) { sel.classList.remove("sel"); sel = null; } return; }
        if (!sel) { sel = it; it.classList.add("sel"); } else if (sel === it) { it.classList.remove("sel"); sel = null; }
        else { const a = sel, b = it, na = a.nextSibling === b ? a : a.nextSibling; ul.insertBefore(a, b); ul.insertBefore(b, na); a.classList.remove("sel"); sel = null; }
      };
      document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }
  /* ---------- kéo thả: điền vào ô trống ---------- */
  function dragFill() {
    const pool = $("#tcgPool"), box = $("#tcgQ"); let sel = null;
    const place = (chip, slot) => { if (slot.firstElementChild) pool.appendChild(slot.firstElementChild); slot.appendChild(chip); slot.dataset.c = chip.dataset.c; slot.classList.add("full"); chip.classList.remove("sel"); sel = null; };
    box.addEventListener("pointerdown", ev => {
      if (LOCK) return;
      const chip = ev.target.closest(".tcg-chip");
      if (!chip) { const sl = ev.target.closest(".tcg-slot"); if (sl && sel) { place(sel, sl); } else if (sl && sl.firstElementChild) { pool.appendChild(sl.firstElementChild); delete sl.dataset.c; sl.classList.remove("full"); } return; }
      ev.preventDefault(); const r0 = chip.getBoundingClientRect(), sx = ev.clientX, sy = ev.clientY; let moved = false, ghost = null, hot = null;
      const move = e => {
        if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 6) return;
        if (!moved) { moved = true; ghost = chip.cloneNode(true); ghost.classList.add("drag"); document.body.appendChild(ghost); chip.style.opacity = ".3"; }
        ghost.style.left = (e.clientX - r0.width / 2) + "px"; ghost.style.top = (e.clientY - r0.height / 2) + "px";
        const t = document.elementFromPoint(e.clientX, e.clientY), sl = t && t.closest(".tcg-slot");
        if (hot && hot !== sl) hot.classList.remove("hot"); hot = sl; if (sl) sl.classList.add("hot");
      };
      const up = e => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", up); document.removeEventListener("pointercancel", up);
        if (moved) { ghost.remove(); chip.style.opacity = ""; if (hot) { hot.classList.remove("hot"); const old = chip.parentElement.closest(".tcg-slot"); if (old && old !== hot) { delete old.dataset.c; old.classList.remove("full"); } place(chip, hot); } else { const old = chip.parentElement.closest(".tcg-slot"); if (old) { delete old.dataset.c; old.classList.remove("full"); pool.appendChild(chip); } } return; }
        const inSlot = chip.parentElement.closest(".tcg-slot"); if (inSlot) { pool.appendChild(chip); delete inSlot.dataset.c; inSlot.classList.remove("full"); return; }
        if (sel === chip) { chip.classList.remove("sel"); sel = null; return; } if (sel) sel.classList.remove("sel"); sel = chip; chip.classList.add("sel");
        const empty = [...box.querySelectorAll(".tcg-slot")].filter(s => !s.dataset.c); if (empty.length === 1) place(chip, empty[0]);
      };
      document.addEventListener("pointermove", move); document.addEventListener("pointerup", up); document.addEventListener("pointercancel", up);
    });
  }

  /* =====================================================================
     VẠN GIỚI: bản đồ giới · tu vi · chuỗi đúng · Bảng Phong Thần · Tàng Kinh Các · Thần Tốc Thí Luyện
     ===================================================================== */
  const API = (LINK_BXH || (window.CAU_HINH && window.CAU_HINH.LINK_BXH) || "").trim();
  const TV_MOC = [0, 150, 400, 800, 1400, 2200, 3200, 4500, 6000, 8000];   // tu vi cần để đạt cảnh giới tổng
  const tierOf = v => { let i = 0; while (i < 9 && v >= TV_MOC[i + 1]) i++; return i; };
  const tierName = v => REALM[tierOf(v)].ten + " kỳ";
  const wkId = t => Math.floor(((t || Date.now()) + 7 * 3600e3 + 3 * 864e5) / 6048e5);   // tuần bắt đầu 0h thứ Hai (giờ VN)
  const wkStart = id => new Date((id * 7 - 3) * 864e5 - 7 * 3600e3);
  const ddmm = d => String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
  const fmtMs = ms => { ms = Math.max(0, Math.round(ms)); const s = Math.floor(ms / 1000), m = Math.floor(s / 60), d = Math.floor((ms % 1000) / 100); return m ? `${m}:${String(s % 60).padStart(2, "0")},${d}` : `${s},${d} giây`; };
  const fmtN = n => Number(n || 0).toLocaleString("vi-VN");
  const SALT = "VanGioiToanTien-2026";
  const sig = (...a) => hash(a.join("|") + "|" + SALT).toString(36);
  function uid() { if (!S.uid) { const A = "abcdefghijkmnpqrstuvwxyz23456789"; let u = ""; for (let i = 0; i < 14; i++) u += A[Math.floor(Math.random() * 32)]; S.uid = u; save(); } return S.uid; }
  const tenOk = () => (S.ten || "").trim().length >= 2;
  const cleanTen = v => String(v || "").replace(/[\u0000-\u001f\u007f<>"'`\\{}\[\]]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);

  // người chơi cũ: quy đổi thành tích đã có thành tu vi (chỉ chạy 1 lần)
  if (S.tv == null) { let v = 0; Object.keys(S.ch).forEach(k => { const r = S.ch[k] || {}; v += (r.st || 0) + (r.done || []).reduce((a, b) => a + 5 * b, 0) + 5 * (r.dan || 0) + (r.fin ? 50 : 0); }); S.tv = v; S.pend = v; S.wk = { id: wkId(), v: v }; save(); }

  /* ---------- 9 giới: 7 lớp + Thí Luyện Giới (HSG) + Hỗn Độn Giới (ĐGNL) ---------- */
  const GIOI = {
    "1": { ten: "Sơ Linh Giới", ic: "🌱", c: "#6cc35a", wl: "Lớp 1", lore: "Mầm linh khí đầu tiên – đếm số, nhận hình, cộng trừ trong phạm vi 10 và 100." },
    "2": { ten: "Thanh Mộc Giới", ic: "🌿", c: "#1fae7a", wl: "Lớp 2", lore: "Rừng thanh mộc – cộng trừ có nhớ, phép nhân, phép chia, các số đến 1000." },
    "3": { ten: "Linh Tuyền Giới", ic: "💧", c: "#38a3e8", wl: "Lớp 3", lore: "Suối linh tuyền – bảng nhân chia, các số đến 100 000, chu vi và diện tích." },
    "4": { ten: "Tiểu Linh Giới", ic: "🏯", c: "#f08a24", wl: "Lớp 4", lore: "Lầu các giữa mây – số có nhiều chữ số, góc, đường thẳng song song, phân số." },
    "5": { ten: "Ngân Hà Giới", ic: "🌠", c: "#6366f1", wl: "Lớp 5", lore: "Dải ngân hà rực sáng – số thập phân, tỉ số, hình khối, chuyển động đều; bước đệm lên lớp 6." },
    "6": { ten: "Phàm Nhân Giới", ic: "🏔️", c: "#9aa5b1", lore: "Nơi mọi tu sĩ khởi đầu – luyện nền móng số học." },
    "7": { ten: "Thanh Vân Giới", ic: "☁️", c: "#4f9fd6", lore: "Biển mây xanh của số hữu tỉ, số thực, tam giác." },
    "8": { ten: "Huyền Hoả Giới", ic: "🔥", c: "#e0602a", lore: "Ngọn lửa huyền luyện đa thức, hằng đẳng thức." },
    "9": { ten: "Long Môn Giới", ic: "🐉", c: "#10b26a", lore: "Cá chép vượt Vũ Môn – vượt ải thi vào lớp 10." },
    "10": { ten: "Linh Tiêu Giới", ic: "⚡", c: "#3d7bf0", lore: "Tầng trời đầu tiên của bậc THPT: vectơ, toạ độ, tổ hợp." },
    "11": { ten: "Thái Hư Giới", ic: "🌌", c: "#8b5cf6", lore: "Hư không vô tận: lượng giác, giới hạn, đạo hàm." },
    "12": { ten: "Thiên Đạo Giới", ic: "☯️", c: "#e0a800", lore: "Đỉnh Thiên Đạo – vượt kì thi tốt nghiệp THPT." },
    "hsg": { ten: "Thí Luyện Giới", ic: "⚔️", c: "#d6455d", wl: "Học sinh giỏi", lore: "Đấu trường học sinh giỏi – số học THCS, đại số & tổ hợp THPT." },
    "dgnl": { ten: "Hỗn Độn Giới", ic: "🌀", c: "#14b8c4", wl: "HSA · TSA · V-ACT · SPT", lore: "Luyện đề đánh giá năng lực: HSA, TSA, V-ACT và SPT." }
  };
  const openCh = l => (TEN[l] || []).map((_, c) => c).filter(c => has(l, c));
  const gioiChu = l => { const o = openCh(l); return o.length > 0 && o.every(c => S.ch[ck(l, c)] && S.ch[ck(l, c)].fin); };

  /* ---------- tu vi & chuỗi đúng ---------- */
  function gainTV(n) { n = Math.max(0, Math.round(n)); if (!n) return; S.tv = (S.tv || 0) + n; S.pend = (S.pend || 0) + n; const w = wkId(); if (!S.wk || S.wk.id !== w) S.wk = { id: w, v: 0 }; S.wk.v += n; save(); dtCheck(); }
  function skHit(ok) {
    if (ok) { S.sk = (S.sk || 0) + 1; if (S.sk > (S.skMax || 0)) S.skMax = S.sk; if (S.sk % 10 === 0) setTimeout(() => toast(`🔥 Chuỗi ${S.sk} câu đúng liên tiếp!`), 900); }
    else S.sk = 0;
    save();
  }
  const wkV = () => (S.wk && S.wk.id === wkId()) ? S.wk.v : 0;

  /* ---------- danh hiệu ---------- */
  const MEDAL = ["🥇", "🥈", "🥉"];
  const DH = {
    tk: { ten: "Thiên Kiêu Bảng", ic: "🌟", don: "tu vi", mo: "Tổng tu vi tích luỹ từ trước tới nay – vinh danh những lão tổ cày cuốc bền bỉ nhất.", dh: ["Vạn Giới Chí Tôn", "Cửu Thiên Thánh Tôn", "Thái Thượng Đạo Tôn"] },
    vd: { ten: "Vấn Đạo Bảng", ic: "⚔️", don: "tu vi", mo: "Tu vi kiếm được trong tuần này. Về 0 lúc 0 giờ sáng thứ Hai – ai cũng có cơ hội đua top từ vạch xuất phát như nhau!", dh: ["Trạng Nguyên Vấn Đạo", "Bảng Nhãn Vấn Đạo", "Thám Hoa Vấn Đạo"] },
    dn: { ten: "Đốn Ngộ Bảng", ic: "🔥", don: "câu", mo: "Chuỗi câu trả lời đúng liên tiếp dài nhất, không sai câu nào. Tính cẩn thận, đừng bấm bừa!", dh: ["Đốn Ngộ Thánh Nhân", "Huệ Nhãn Chân Nhân", "Minh Tâm Đạo Nhân"] },
    tt: { ten: "Thần Tốc Bảng", ic: "⚡", don: "", mo: "Thời gian vượt 10 câu Thần Tốc Thí Luyện nhanh nhất của từng chương (sai một câu cộng 15 giây).", dh: ["Thần Tốc Kiếm Tiên", "Lưu Tinh Kiếm Khách", "Truy Phong Kiếm Khách"] }
  };
  function dhChip(code) {   // "tk1", "tt2:10|3"
    const m = /^(tk|vd|dn|tt)([123])(?::([a-z0-9]{1,4}\|\d{1,2}))?$/.exec(code || ""); if (!m) return "";
    const h = +m[2], k = m[3]; let t = DH[m[1]].dh[h - 1];
    if (k) { const [l, c] = k.split("|"); t += " · " + chTen(l, c); }
    return `<span class="tcg-dh r${h}">${MEDAL[h - 1]} ${esc(t)}</span>`;
  }
  function myChips() {
    let h = (S.dh || []).map(dhChip).join("");
    GORD.forEach(l => { if (gioiChu(l)) h += `<span class="tcg-dh gc">👑 Giới Chủ ${GIOI[l].ten}</span>`; });
    (S.vinh || []).slice(0, 6).forEach(v => { if (v && v.h >= 1 && v.h <= 3) h += `<span class="tcg-dh r${v.h} old">🏅 ${DH.vd.dh[v.h - 1]} tuần ${ddmm(wkStart(v.w))}</span>`; });
    return h;
  }

  /* ---------- máy chủ Bảng Phong Thần (Google Apps Script) ---------- */
  async function apiGet(p) {
    if (!API) return null; const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
    try { const r = await fetch(API + (API.includes("?") ? "&" : "?") + new URLSearchParams(p).toString(), { signal: c.signal, cache: "no-store" }); return await r.json(); }
    catch (e) { return null; } finally { clearTimeout(t); }
  }
  let SYNC = null; const JIT = Math.floor(Math.random() * 30000);   // lệch giờ gửi giữa các máy để máy chủ không bị dồn
  async function sync(force) {
    if (!API || !tenOk()) return null;
    if (SYNC) return SYNC;
    const ttp = S.ttPend || {}, tts = Object.keys(ttp).map(k => k + ":" + ttp[k]).join(",");
    const d = Math.max(0, Math.round(S.pend || 0));
    if (!d && !tts && S.synced) return null;
    const now = Date.now(), gap = now - (S.lastSync || 0);
    if (now < (S.syncNext || 0)) return null;                       // máy chủ đang bận → tự lùi lại
    if (gap < (force ? 10000 : 75000 + JIT)) return null;           // gộp nhiều câu đúng vào một lần gửi
    const p = { a: "nop", id: uid(), ten: cleanTen(S.ten), lop: S.lopHoc || "", d, sk: S.skMax || 0, tt: tts, an: S.hide ? 1 : 0, v: VER };
    p.h = sig(p.id, p.d, p.sk, p.tt);
    S.lastSync = Date.now(); save();
    SYNC = (async () => {
      const j = await apiGet(p);
      if (j && j.ok) {
        S.pend = Math.max(0, (S.pend || 0) - (j.nhan || 0)); S.dh = j.dh || []; S.vinh = j.vinh || []; S.sv = { tv: j.tv || 0, wtv: j.wtv || 0, sk: j.sk || 0, w: wkId() };
        if (tts) { const now = S.ttPend || {}; Object.keys(ttp).forEach(k => { if (now[k] === ttp[k]) delete now[k]; }); S.ttPend = now; }
        S.synced = 1; S.syncFail = 0; S.syncNext = 0; save(); return j;
      }
      S.syncFail = Math.min(6, (S.syncFail || 0) + 1); S.syncNext = Date.now() + Math.min(600000, 15000 * 2 ** S.syncFail) + JIT; save();
      return null;
    })();
    try { return await SYNC; } finally { SYNC = null; }
  }

  /* =====================================================================
     ĐẠO THÂN 3D (bản 14) – nhân vật tu tiên của học sinh
     • 6 mẫu (Kiếm/Pháp/Đan tu × nam/nữ) · 5 linh căn (màu hào quang) · ảnh 3D ở /assets/dao-than/
     • Cảnh giới Đạo Thân = cảnh giới tổng theo tu vi (TV_MOC) · mỗi cảnh giới chia Sơ kỳ / Trung kỳ / Hậu kỳ
     • HỆ THỐNG 5 bậc theo sức mạnh · Túi Càn Khôn · MÃ ĐẠO HỮU 6 ký tự · tặng quà · đánh giá lời giải
     ===================================================================== */
  const DT_IMG = "/assets/dao-than/";
  const DT_MAU = [
    { id: "kn", ten: "Thiếu niên kiếm tu", phai: "k" }, { id: "kd", ten: "Thiếu nữ kiếm tu", phai: "k" },
    { id: "pn", ten: "Thiếu niên pháp tu", phai: "p" }, { id: "pd", ten: "Thiếu nữ pháp tu", phai: "p" },
    { id: "dn", ten: "Thiếu niên đan tu", phai: "d" }, { id: "dd", ten: "Thiếu nữ đan tu", phai: "d" }];
  const DT_PHAI = { k: "Kiếm Tu – lấy kiếm nhập đạo, nhanh và dứt khoát", p: "Pháp Tu – thi triển pháp thuật, biến hoá khôn lường", d: "Đan Tu – luyện đan cứu người, bền bỉ tỉ mỉ" };
  const DT_LC = { kim: ["Kim", "#f2c230"], moc: ["Mộc", "#35c97a"], thuy: ["Thủy", "#45a6ff"], hoa: ["Hỏa", "#ff6a3d"], tho: ["Thổ", "#d39a4c"] };
  const DT_KY = ["Sơ kỳ", "Trung kỳ", "Hậu kỳ"];
  const DT_AO = ["Áo vải thô vá víu", "Đạo bào đệ tử ngoại môn", "Đạo bào nội môn", "Thanh sam chân truyền", "Vân văn pháp bào", "Tinh không đạo bào", "Huyền giáp pháp bào", "Cửu long hoàng bào", "Lôi văn tử bào", "Tiên y ngũ sắc"];
  const DT_THAN = ["Chân đất, tóc buộc dải vải, linh khí mờ quanh tay", "Giày vải, trâm gỗ, túi trữ vật", "Kim đan sáng trong đan điền, ngọc bội hộ thân", "Mắt sáng màu linh căn, trâm ngọc, linh châu hộ thân", "Ấn ký giữa trán, tóc dài tung bay, vòng hào quang, đạp mây",
    "Áo choàng hư không, pháp trận xoay dưới chân", "Giáp vai vàng, Linh Hồ 1 đuôi đồng hành", "Kim quan, hai vòng hào quang, đài sen vàng, Linh Hồ 3 đuôi", "Tóc hoá bạc, thiên lôi hộ thể, Linh Hồ 6 đuôi", "Cánh ánh sáng, ba vòng hào quang, mây ngũ sắc, Cửu Vĩ Linh Hồ"];
  const DT_KHI = {
    k: ["Cành cây khô", "Mộc kiếm", "Thiết kiếm", "Thanh Phong Kiếm", "Hồng Tua Linh Kiếm", "Hư Không Kiếm", "Thất Tinh Bảo Kiếm + 4 phi kiếm", "Kim Long Kiếm + 6 phi kiếm", "Tử Tiêu Thần Lôi Kiếm", "Hỗn Nguyên Tiên Kiếm + 8 phi kiếm"],
    p: ["Gậy gỗ", "Bùa giấy vàng", "Phất trần", "Quạt giấy", "Càn Khôn Phiến", "Hư Không Ngọc Trượng", "Thất Tinh Trượng", "Cửu Long Trượng", "Thần Lôi Châu", "Hỗn Nguyên Tiên Ấn"],
    d: ["Giỏ thảo dược", "Hồ lô gỗ", "Đồng đan lô", "Hoả Vân Đan Lô", "Tử Kim Đan Lô", "Hư Không Ngọc Hồ Lô", "Thất Tinh Đan Đỉnh", "Cửu Long Thần Đỉnh", "Lôi Hoả Thần Đỉnh", "Hỗn Nguyên Tiên Đỉnh"] };
  const KC_IMG = ["tui-tru-vat", "thanh-phong-kiem", "tu-kim-dan-lo", "bat-quai-kinh", "can-khon-phien", "hu-khong-linh-chau", "that-tinh-kiem", "cuu-long-than-dinh", "tu-tieu-loi-kiem", "hon-nguyen-tien-an"];
  const dtMau = () => DT_MAU.find(m => S.dt && m.id === S.dt.m) || null;
  const dtLc = () => DT_LC[(S.dt && S.dt.lc) || "thuy"] || DT_LC.thuy;
  function dtLv(tv) {   // → { t: 0..9 đại cảnh giới, k: 0..2 tiểu kỳ, n: 0..29 cấp, a, b: mốc tu vi đầu/cuối của tiểu kỳ }
    tv = tv == null ? (S.tv || 0) : tv; const t = tierOf(tv), a0 = TV_MOC[t], b0 = t < 9 ? TV_MOC[t + 1] : TV_MOC[9] + 6000, w = (b0 - a0) / 3;
    const k = Math.min(2, Math.floor((tv - a0) / w)); return { t, k, n: t * 3 + k, a: Math.round(a0 + k * w), b: Math.round(a0 + (k + 1) * w) };
  }
  const dtTen = L => REALM[L.t].ten + " " + DT_KY[L.k].toLowerCase();
  const dtSrc = (m, t, mat) => `${DT_IMG}${m}-${t + 1}${mat ? "-mat" : ""}.webp`;
  // ảnh nhân vật + hiệu ứng linh căn (hào quang + hạt sáng tăng theo cấp)
  function dtFig(cls, L, m) {
    L = L || dtLv(); m = m || (dtMau() || DT_MAU[0]).id; const c = dtLc()[1], np = LITE || CALM ? 0 : Math.min(14, 2 + L.n);
    let p = ""; for (let i = 0; i < np; i++) p += `<i style="left:${(7 + (i * 37) % 86)}%;animation-delay:-${(i * .73) % 5}s;animation-duration:${4 + (i % 4)}s"></i>`;
    return `<div class="tcg-dt ${cls || ""}" style="--lc:${c};--ao:${(.16 + L.n * .018).toFixed(2)}"><div class="au"></div><img src="${dtSrc(m, L.t)}" alt="Đạo Thân ${dtTen(L)}" loading="lazy" decoding="async"><div class="pt">${p}</div></div>`;
  }
  const dtAva = () => { const m = dtMau(); return m ? `<img class="tcg-ava" src="${dtSrc(m.id, dtLv().t, 1)}" alt="" decoding="async">` : `<span class="tcg-ava e">🧙</span>`; };

  /* ---------- chọn / đổi Đạo Thân ---------- */
  let DTP = null;   // lựa chọn đang xem trong bảng chọn
  function dtPick(first) {
    DTP = DTP || { m: (S.dt && S.dt.m) || "kn", lc: (S.dt && S.dt.lc) || "thuy", first: !!first };
    const M = DT_MAU.find(x => x.id === DTP.m);
    modal(`<h3>${first ? "✨ Chọn Đạo Thân của em" : "👤 Đổi Đạo Thân"}</h3><p>${first ? "Mỗi đạo hữu có một <b>Đạo Thân</b>. Ban đầu chỉ là thiếu niên áo vải; càng giải đúng nhiều, tu vi càng cao, Đạo Thân càng được <b>trang bị đạo bào, đạo khí</b> và thay đổi cả <b>cơ thể</b>." : "Đổi mẫu không mất tu vi – cảnh giới vẫn giữ nguyên."}</p>
      <div class="tcg-dtpick">${DT_MAU.map(x => `<button type="button" class="${x.id === DTP.m ? "on" : ""}" data-a="dtM" data-m="${x.id}"><img src="${dtSrc(x.id, 0, 1)}" alt="" decoding="async"><span>${x.ten}</span></button>`).join("")}</div>
      <div class="tcg-dtprev"><div><img src="${dtSrc(DTP.m, 0)}" alt="Luyện Khí" decoding="async"><small>Bây giờ: Luyện Khí</small></div><span>➜</span><div><img src="${dtSrc(DTP.m, 9)}" alt="Phi Thăng" decoding="async"><small>Khi Phi Thăng</small></div></div>
      <p style="font-size:13.5px;color:#b9c3ff">${M.ten} · ${DT_PHAI[M.phai]}</p>
      <div class="tcg-lcs"><b>Linh căn</b> (màu hào quang của em): ${Object.keys(DT_LC).map(k => `<button type="button" class="${k === DTP.lc ? "on" : ""}" data-a="dtL" data-c="${k}"><i style="background:${DT_LC[k][1]}"></i>${DT_LC[k][0]}</button>`).join("")}</div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="dtOk">✔ Chọn Đạo Thân này</button>${first ? "" : `<button class="tcg-b ghost" data-a="closeMod">Huỷ</button>`}</div>`, "tcg-wide");
  }
  function dtOk() {
    const moi = !S.dt; S.dt = { m: DTP.m, lc: DTP.lc }; S.dtLv = dtLv().n; DTP = null; save(); closeModal();
    toast(moi ? "✨ Đạo Thân đã nhận chủ! Giải đúng để thăng cấp nhé." : "✅ Đã đổi Đạo Thân");
    if (SCR === "home") home(); else if (SCR === "intro") introDone();
    if (DLF) { DLF = false; if (!tenOk()) setTimeout(() => { if (!$("#tcgMod")) hoSo(); }, 500); }
    regMa();
  }
  /* ---------- xem Đạo Thân: ảnh lớn + lộ trình 10 cảnh giới ---------- */
  function dtView() {
    const m = dtMau(); if (!m) return dtPick(true);
    const L = dtLv(), tv = S.tv || 0, bac = heBac(), nx = L.n < 29 ? L.b : 0;
    modal(`<div class="tcg-dtv">${dtFig("big", L, m.id)}<div class="inf"><h3>${esc(name())}</h3><div class="cg">${dtTen(L)}</div>
      <div class="tcg-bar2"><i style="width:${nx ? Math.round((tv - L.a) / (L.b - L.a) * 100) : 100}%"></i></div><small>✨ ${fmtN(tv)} tu vi${nx ? ` · còn ${fmtN(nx - tv)} lên ${L.k < 2 ? REALM[L.t].ten + " " + DT_KY[L.k + 1].toLowerCase() : REALM[L.t + 1].ten}` : " · Phi Thăng viên mãn!"}</small>
      <ul><li>👘 ${DT_AO[L.t]}</li><li>🗡️ ${DT_KHI[m.phai][L.t]}</li><li>✨ ${DT_THAN[L.t]}</li><li>🖥 HỆ THỐNG <b>bậc ${bac.b}</b> – ${HE_TEN[bac.b - 1]}</li></ul>
      <div class="tcg-acts" style="justify-content:flex-start"><button class="tcg-b gold" data-a="tui">🎒 Túi Càn Khôn</button><button class="tcg-b gold" data-a="tang">🎁 Tặng quà</button><button class="tcg-b ghost" data-a="dtPick">👤 Đổi mẫu</button></div></div></div>
      <h3 class="tcg-h3" style="margin-top:14px">🗺 Lộ trình Đạo Thân</h3>
      <div class="tcg-dtroad">${REALM.map((R0, i) => `<div class="${i < L.t ? "ok" : i === L.t ? "cur" : "lock"}"><img src="${dtSrc(m.id, i)}" alt="" loading="lazy" decoding="async"><b>${i + 1}. ${R0.ten}</b><small>${i <= L.t ? DT_AO[i] : "từ " + fmtN(TV_MOC[i]) + " tu vi"}</small></div>`).join("")}</div>
      <p style="font-size:13px;color:#b9c3ff">Tu vi tăng khi em giải đúng ở bất kì bí cảnh nào. Mỗi cảnh giới có Sơ kỳ, Trung kỳ, Hậu kỳ; vào cảnh giới mới thì Đạo Thân đổi đạo bào, đạo khí và cả cơ thể. Sức mạnh càng cao, HỆ THỐNG gợi ý càng sát lời giải.</p>
      <div class="tcg-acts"><button class="tcg-b ghost" data-a="closeMod">Đóng</button></div>`, "tcg-wide");
  }
  /* ---------- thăng cấp Đạo Thân (gọi sau mỗi lần tăng tu vi) ---------- */
  let DT_Q = null;
  function dtCheck() {
    if (!S.dt) return; const L = dtLv(), old = S.dtLv == null ? L.n : S.dtLv; if (L.n <= old) { S.dtLv = Math.max(old, L.n); return; }
    S.dtLv = L.n; save(); const big = Math.floor(L.n / 3) > Math.floor(old / 3);
    if (!big) { setTimeout(() => toast(`⬆ Đạo Thân thăng cấp: <b>${dtTen(L)}</b>`), 1200); return; }
    DT_Q = L; if (!$("#tcgMod")) setTimeout(dtShowUp, 1300);
  }
  function dtShowUp() {
    const L = DT_Q; if (!L) return; DT_Q = null; const m = dtMau(); if (!m) return;
    later(() => { try { sPha(); } catch (e) { } hoa(true); });
    modal(`<div class="tcg-dtup">${dtFig("big", L, m.id)}</div><h3>ĐẠO THÂN ĐỘT PHÁ!</h3><p>Chúc mừng <b>${esc(name())}</b> bước vào cảnh giới <b>${REALM[L.t].ten}</b>!</p>
      <ul class="tcg-dtgot"><li>👘 Đạo bào mới: <b>${DT_AO[L.t]}</b></li><li>🗡️ Đạo khí mới: <b>${DT_KHI[m.phai][L.t]}</b></li><li>✨ ${DT_THAN[L.t]}</li>${L.t % 2 === 0 && L.t ? `<li>🖥 HỆ THỐNG lên <b>bậc ${heBac().b}</b>: ${HE_TEN[heBac().b - 1]}</li>` : ""}</ul>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Tiếp tục tu luyện ✓</button><button class="tcg-b ghost" data-a="dtView">👤 Xem Đạo Thân</button></div>`);
  }

  let DT_ASK = false;
  function dtHomeCard() {
    const m = dtMau();
    if (!m) return `<div class="tcg-dth none"><img src="${DT_IMG}kn-10-mat.webp" alt="" decoding="async"><div class="inf"><b>Em chưa có Đạo Thân</b><small>Chọn một nhân vật tu tiên – giải đúng càng nhiều, nhân vật càng lộng lẫy!</small><button class="tcg-b gold" data-a="dtPick">✨ Chọn Đạo Thân</button></div></div>`;
    const L = dtLv(), tv = S.tv || 0, nx = L.n < 29 ? L.b : 0, H = heBac();
    return `<div class="tcg-dth"><button class="fig" data-a="dtView" aria-label="Xem Đạo Thân">${dtFig("", L, m.id)}</button><div class="inf"><small>Đạo Thân của ${esc(name())}</small><b>${dtTen(L)}</b>
      <span class="tcg-bar2"><i style="width:${nx ? Math.round((tv - L.a) / (L.b - L.a) * 100) : 100}%"></i></span><small>${nx ? `còn ${fmtN(nx - tv)} tu vi lên ${L.k < 2 ? DT_KY[L.k + 1].toLowerCase() : REALM[L.t + 1].ten}` : "Phi Thăng viên mãn!"}</small>
      <div class="ln">👘 ${DT_AO[L.t]}<br>🗡️ ${DT_KHI[m.phai][L.t]}<br>🖥 HỆ THỐNG bậc <b>${H.b}</b>/5${(S.tui || {}).buff ? " · 🔵 Linh Lực Đan" : ""}</div>
      <div class="ac"><button data-a="dtView">👤 Đạo Thân</button><button data-a="tui">🎒 Túi</button><button data-a="tang">🎁 Tặng quà</button><button data-a="hom">📬 Hòm quà</button></div></div></div>`;
  }

  /* ---------- HỆ THỐNG 5 bậc: sức mạnh càng cao, gợi ý càng sát lời giải ---------- */
  const HE_TEN = ["Công thức · Thầy mách · Gợi ý 1, 2", "+ Bước 1, 2 của lời giải", "+ Hơn nửa lời giải", "+ Lời giải trừ bước cuối", "+ Cả lời giải, chỉ che đáp số"];
  function heBac() {   // bậc từ cảnh giới Đạo Thân; +1 khi đang uống Linh Lực Đan; +1 cho câu đang sai từ 2 lần
    const t = tierOf(S.tv || 0), base = 1 + Math.floor(t / 2), tui = S.tui || {}, r = CUR && S.ch[CUR.k];
    const dan = (tui.buff || 0) > 0 ? 1 : 0, kho = MODE !== "tt" && r && r.att >= 2 ? 1 : 0;
    return { b: Math.min(5, base + dan + kho), base, dan, kho };
  }
  function heLoiGiai(q, b) {   // phần lời giải được mở ở bậc b (≥ 2)
    const L = lgNgan(q.lg).split("\n").map(s => s.trim()).filter(Boolean), kl = L.findIndex(s => /^Kết luận/i.test(s));
    const body = kl >= 0 ? L.slice(0, kl) : L.slice(0, -1), n = body.length;
    const k = b >= 5 ? n : b === 4 ? Math.max(1, n - 1) : b === 3 ? Math.max(1, Math.ceil(n * .6)) : Math.min(2, n);
    return { show: body.slice(0, k), con: L.length - k };
  }

  /* ---------- 🎒 TÚI CÀN KHÔN: linh thạch, Thần đan, Linh Lực Đan, khí cụ ---------- */
  function tui0() { const t = S.tui || (S.tui = {}); t.stOut = t.stOut || 0; t.stIn = t.stIn || 0; t.lld = t.lld || 0; t.danUsed = t.danUsed || 0; t.kcOut = t.kcOut || {}; t.kcIn = t.kcIn || {}; return t; }
  const tuiSt = () => { const t = tui0(); let s = 0; Object.keys(S.ch).forEach(k => s += (S.ch[k] && S.ch[k].st) || 0); return Math.max(0, s - t.stOut + t.stIn); };
  const tuiDan = () => { const t = tui0(); let s = 0; Object.keys(S.ch).forEach(k => s += (S.ch[k] && S.ch[k].dan) || 0); return Math.max(0, s - t.danUsed); };
  function tuiKc(i) {   // pháp bảo thứ i: mỗi bí cảnh đột phá cảnh giới i+1 cho 1 món; tặng được phần trùng (giữ lại 1)
    const t = tui0(); let s = 0; Object.keys(S.ch).forEach(k => { const r = S.ch[k]; if (r && (r.fin || (r.done || []).includes(i + 1))) s++; });
    const co = Math.max(0, s + (t.kcIn[i] || 0) - (t.kcOut[i] || 0)); return { co, tang: Math.max(0, co - 1) };
  }
  function tui() {
    const t = tui0(), st = tuiSt(), dan = tuiDan();
    modal(`<h3>🎒 Túi Càn Khôn</h3><p>Đồ của <b>${esc(name())}</b>. Linh thạch và Thần đan gom từ mọi bí cảnh; pháp bảo nhận khi đột phá. Món nào có <b>bản trùng</b> thì tặng bạn được.</p>
      <div class="tcg-tui">
        <div class="it"><img src="${DT_IMG}kc-linh-thach.webp" alt=""><b>💎 ${fmtN(st)}</b><small>Linh thạch</small></div>
        <div class="it"><img src="${DT_IMG}kc-than-dan.webp" alt=""><b>💊 ${dan}</b><small>Thần đan</small></div>
        <div class="it"><img src="${DT_IMG}kc-linh-luc-dan.webp" alt=""><b>🔵 ${t.lld}</b><small>Linh Lực Đan${t.buff ? ` · đang có tác dụng ${t.buff} câu` : ""}</small></div>
        ${KC_IMG.map((f, i) => { const k = tuiKc(i); return `<div class="it ${k.co ? "" : "off"}"><img src="${DT_IMG}kc-${f}.webp" alt="" loading="lazy"><b>${k.co ? "×" + k.co : "?"}</b><small>${REALM[i].bao}${k.tang ? ` · tặng được ${k.tang}` : ""}</small></div>`; }).join("")}
      </div>
      <div class="tcg-bk"><b>🔵 Linh Lực Đan</b>: uống 1 viên thì HỆ THỐNG mạnh thêm <b>1 bậc</b> trong <b>10 câu</b> (gợi ý sát lời giải hơn).<br>Đổi: <b>30 💎 → 1 viên</b> hoặc <b>1 Thần đan → 2 viên</b>.</div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="lldUong" ${t.lld && !t.buff ? "" : "disabled"}>🔵 Uống 1 Linh Lực Đan</button><button class="tcg-b ghost" data-a="lldSt" ${st >= 30 ? "" : "disabled"}>30 💎 → 1 viên</button><button class="tcg-b ghost" data-a="lldDan" ${dan >= 1 ? "" : "disabled"}>1 Thần đan → 2 viên</button></div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="tang">🎁 Tặng quà cho bạn</button><button class="tcg-b ghost" data-a="closeMod">Đóng</button></div>`, "tcg-wide");
  }
  function lld(a) {
    const t = tui0();
    if (a === "uong") { if (!t.lld || t.buff) return; t.lld--; t.buff = 10; save(); toast("🔵 HỆ THỐNG mạnh thêm 1 bậc trong 10 câu!"); }
    if (a === "st") { if (tuiSt() < 30) return; t.stOut += 30; t.lld++; save(); toast("🔵 +1 Linh Lực Đan"); }
    if (a === "dan") { if (tuiDan() < 1) return; t.danUsed++; t.lld += 2; save(); toast("🔵 +2 Linh Lực Đan"); }
    tui();
  }

  /* ---------- 🔑 MÃ ĐẠO HỮU & 🎁 TẶNG QUÀ (máy chủ Quà tặng – Apps Script QuaTang.gs) ---------- */
  const QAPI = (LINK_QUA || (window.CAU_HINH && window.CAU_HINH.LINK_QUA) || "").trim();
  async function qGet(p) {
    if (!QAPI) return null; p.id = uid(); p.h = sig(p.id, p.a, p.x || ""); const c = new AbortController(), t = setTimeout(() => c.abort(), 15000);
    try { const r = await fetch(QAPI + (QAPI.includes("?") ? "&" : "?") + new URLSearchParams(p).toString(), { signal: c.signal, cache: "no-store" }); return await r.json(); }
    catch (e) { return null; } finally { clearTimeout(t); }
  }
  let REG = null;
  function regMa() {
    if (!QAPI || REG) return REG; if (S.ma && S.maTen === (S.ten || "") && Date.now() - (S.maAt || 0) < 864e5) return null;
    REG = qGet({ a: "reg", ten: cleanTen(S.ten), lop: S.lopHoc || "" }).then(j => { REG = null; if (j && j.ok && j.ma) { S.ma = j.ma; S.maTen = S.ten || ""; S.maAt = Date.now(); save(); const e = $("#tcgMa"); if (e) e.textContent = S.ma; } return j; });
    return REG;
  }
  const maChip = () => `<button class="tcg-ma" data-a="ma" title="Mã đạo hữu – gửi cho bạn để nhận quà">🔑 <span id="tcgMa">${S.ma || (QAPI ? "······" : "—")}</span></button>`;
  function maView() {
    regMa();
    modal(`<h3>🔑 Mã đạo hữu của em</h3><div class="tcg-mabig">${S.ma ? esc(S.ma) : "đang cấp…"}</div>
      <p>Gửi mã này cho bạn bè (Zalo, Messenger…) để <b>nhận quà</b>. Người khác biết mã chỉ <b>tặng</b> được cho em, <b>không lấy</b> được gì của em.</p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="maCopy" ${S.ma ? "" : "disabled"}>📋 Chép mã</button><button class="tcg-b gold" data-a="tang">🎁 Tặng quà cho bạn</button><button class="tcg-b ghost" data-a="hom">📬 Hòm quà</button></div>
      ${QAPI ? "" : `<p class="tcg-note">Máy chủ quà tặng đang được thầy mở – em quay lại sau nhé.</p>`}
      <div class="tcg-acts"><button class="tcg-b ghost" data-a="closeMod">Đóng</button></div>`);
  }
  const LOI_NHAN = ["Cố lên nhé!", "Tặng bạn nè!", "Cùng phá đảo nào!", "Cảm ơn bạn!", "Chúc bạn thi tốt!", "Hẹn gặp trên Bảng Phong Thần!"];
  function tang() {
    const tv = S.tv || 0, st = tuiSt(), t = tui0(), kcs = KC_IMG.map((f, i) => ({ i, ...tuiKc(i) })).filter(x => x.tang > 0);
    if (!QAPI) return modal(`<h3>🎁 Tặng quà</h3><p>Máy chủ quà tặng đang được thầy mở – em quay lại sau nhé.</p><div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đóng</button></div>`);
    if (tv < TV_MOC[1]) return modal(`<h3>🎁 Tặng quà</h3><p>Đạt cảnh giới <b>${REALM[1].ten}</b> (${fmtN(TV_MOC[1])} tu vi) mới tặng quà được. Em còn <b>${fmtN(TV_MOC[1] - tv)}</b> tu vi nữa – giải thêm vài câu là đủ!</p><div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đã hiểu</button></div>`);
    modal(`<h3>🎁 Tặng quà cho bạn</h3><p>Nhập <b>mã đạo hữu</b> của bạn (6 ký tự, có 1 ký hiệu như @ # $ & *).</p>
      <div class="tcg-form"><label>Mã của bạn<input id="tcgTo" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="VD: Q8@T3K" style="text-transform:uppercase;letter-spacing:.15em;font-family:ui-monospace,Consolas,monospace"></label></div>
      <div class="tcg-gifts">
        <label><input type="radio" name="tcgG" value="st" ${st ? "checked" : "disabled"}><img src="${DT_IMG}kc-linh-thach.webp" alt=""><span><b>Linh thạch</b><small>Có ${fmtN(st)} · tặng tối đa 50</small></span><input id="tcgSl" type="number" min="1" max="50" value="${Math.min(10, Math.max(1, st))}" inputmode="numeric"></label>
        <label><input type="radio" name="tcgG" value="lld" ${t.lld ? (st ? "" : "checked") : "disabled"}><img src="${DT_IMG}kc-linh-luc-dan.webp" alt=""><span><b>Linh Lực Đan</b><small>Có ${t.lld} · giúp HỆ THỐNG của bạn mạnh hơn</small></span></label>
        ${kcs.map(x => `<label><input type="radio" name="tcgG" value="kc${x.i}"><img src="${DT_IMG}kc-${KC_IMG[x.i]}.webp" alt=""><span><b>${REALM[x.i].bao}</b><small>Bản trùng · tặng được ${x.tang}</small></span></label>`).join("")}
      </div>
      <div class="tcg-lcs"><b>Lời nhắn</b>: ${LOI_NHAN.map((s, i) => `<button type="button" class="${i ? "" : "on"}" data-a="loi" data-i="${i}">${s}</button>`).join("")}</div>
      <p style="font-size:12.5px;color:#9fb0d0">Mỗi ngày tặng tối đa 3 lần; mỗi bạn nhận tối đa 5 món/ngày. Quà rời túi em và vào hòm quà của bạn. Tu vi không tặng được.</p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="tangOk">🎁 Tặng</button><button class="tcg-b ghost" data-a="closeMod">Huỷ</button></div><div id="tcgTangFb"></div>`, "tcg-wide");
  }
  let TANG_BUSY = false;
  async function tangOk() {
    if (TANG_BUSY) return; const fb = $("#tcgTangFb"), to = (($("#tcgTo") || {}).value || "").trim().toUpperCase(), g = (document.querySelector("input[name=tcgG]:checked") || {}).value;
    const err = s => { if (fb) fb.innerHTML = `<div class="tcg-fb bad">${s}</div>`; };
    if (!/^[A-Z2-9@#$&*]{6}$/.test(to) || !/[@#$&*]/.test(to)) return err("Mã chưa đúng: đủ 6 ký tự, có 1 ký hiệu (@ # $ & *).");
    if (to === S.ma) return err("Đây là mã của chính em rồi!");
    if (!g) return err("Em chọn món quà trước nhé.");
    const t = tui0(); let p = { a: "tang", to, tv: Math.round(S.tv || 0), loi: +((document.querySelector("[data-a=loi].on") || {}).dataset || {}).i || 0 };
    if (g === "st") { const n = Math.floor(+(($("#tcgSl") || {}).value || 0)); if (!(n >= 1 && n <= 50)) return err("Số linh thạch từ 1 đến 50."); if (n > tuiSt()) return err("Túi không đủ linh thạch."); p.loai = "st"; p.sl = n; }
    else if (g === "lld") { if (!t.lld) return err("Hết Linh Lực Đan."); p.loai = "lld"; p.sl = 1; }
    else { const i = +g.slice(2); if (!tuiKc(i).tang) return err("Pháp bảo này em chỉ còn 1 – giữ lại nhé."); p.loai = "kc"; p.kc = i; p.sl = 1; }
    p.x = [p.to, p.loai, p.sl, p.kc || 0].join(":");
    TANG_BUSY = true; if (fb) fb.innerHTML = `<p>⏳ Đang gửi quà…</p>`;
    const j = await qGet(p); TANG_BUSY = false;
    if (!j) return err("Chưa kết nối được máy chủ – em kiểm tra mạng rồi thử lại nhé.");
    if (!j.ok) return err({ khong_co_ma: "Không tìm thấy mã này – em hỏi lại bạn cho đúng nhé (chữ hoa, có ký hiệu).", het_luot_tang: "Hôm nay em đã tặng đủ 3 lần rồi – mai tặng tiếp nhé!", ban_da_du_qua: "Hôm nay bạn ấy đã nhận đủ 5 món – mai tặng nhé!", chua_du_tu_vi: "Đạt Trúc Cơ mới tặng được.", tu_tang: "Không tự tặng mình được!", chua_dang_ky: "Máy em chưa có mã – em mở lại trò chơi rồi thử lại nhé.", khoa: "Tài khoản này đang bị khoá tặng quà." }[j.loi] || "Chưa tặng được (" + esc(j.loi || "lỗi") + ").");
    if (p.loai === "st") t.stOut += p.sl; else if (p.loai === "lld") t.lld--; else t.kcOut[p.kc] = (t.kcOut[p.kc] || 0) + 1;
    save(); later(sDung);
    modal(`<h3>🎁 Đã tặng quà!</h3><p>Món quà đã bay tới hòm quà của <b>${esc(j.den_ten || "bạn")}</b> (mã ${esc(to)}). Bạn ấy mở trò chơi là nhận được.</p><p style="font-size:13px;color:#b9c3ff">Hôm nay em còn tặng được ${Math.max(0, j.con || 0)} lần.</p><div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Tuyệt!</button></div>`);
  }
  let HOM_AT = 0;
  async function homCheck(show) {
    if (!QAPI || !S.ma) { if (QAPI) regMa(); if (show) maView(); return; }
    if (!show && Date.now() - HOM_AT < 120000) return; HOM_AT = Date.now();
    const j = await qGet({ a: "hom" }); if (!j || !j.ok) { if (show) toast("Chưa mở được hòm quà – em thử lại sau nhé."); return; }
    const L = j.qua || [], t = tui0();
    if (!L.length) { if (show) modal(`<h3>📬 Hòm quà</h3><p>Hòm quà đang trống. Gửi <b>mã ${esc(S.ma)}</b> cho bạn bè để nhận quà nhé!</p><div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đóng</button></div>`); return; }
    const it = L.map(q => { const n = +q.sl || 1; let ten, img;
      if (q.loai === "st") { t.stIn += Math.min(50, n); ten = n + " linh thạch"; img = "linh-thach"; }
      else if (q.loai === "lld") { t.lld += Math.min(2, n); ten = n + " Linh Lực Đan"; img = "linh-luc-dan"; }
      else { const i = +String(q.loai).split(":")[1] || 0; t.kcIn[i] = (t.kcIn[i] || 0) + 1; ten = REALM[i].bao; img = KC_IMG[i]; }
      return `<li><img src="${DT_IMG}kc-${img}.webp" alt=""><span><b>${esc(ten)}</b> từ <b>${esc(q.tu_ten || "đạo hữu")}</b> (${esc(q.tu_ma || "")})<br><small>“${esc(q.loi || "")}”</small></span></li>`; }).join("");
    save(); later(() => { try { sLevel(); } catch (e) { } });
    modal(`<div class="tcg-cupw"><img src="${DT_IMG}kc-hop-qua.webp" alt="" style="width:110px;border-radius:18px"></div><h3>📬 Em có quà!</h3><ul class="tcg-homq">${it}</ul><p style="font-size:13px;color:#b9c3ff">Quà đã vào 🎒 Túi Càn Khôn.</p><div class="tcg-acts"><button class="tcg-b gold" data-a="tui">🎒 Mở túi</button><button class="tcg-b ghost" data-a="closeMod">Đóng</button></div>`);
  }

  /* ---------- 👍 / 🤔 ĐÁNH GIÁ LỜI GIẢI ---------- */
  const DG_LY = [["chitiet", "Cần giải chi tiết hơn"], ["cachkhac", "Muốn cách ngắn gọn, dễ hơn"], ["buoc", "Không hiểu một bước"], ["hinh", "Cần hình vẽ / ví dụ"]];
  function rateHtml(q) {
    const id = qId(q), d = (S.dg || {})[id];
    return `<div class="tcg-rate" data-q="${id}">${d ? `<span class="done">${d === "kho" ? "🤔 Em đã báo lời giải này khó hiểu – thầy sẽ viết lại dễ hiểu hơn. Cảm ơn em!" : "👍 Cảm ơn em đã đánh giá!"}</span>`
      : `<span class="lb">Lời giải này em thấy:</span><button type="button" data-a="rate" data-r="de">👍 Dễ hiểu</button><button type="button" data-a="rate" data-r="kho">🤔 Khó hiểu</button>`}</div>`;
  }
  function rate(btn, r) {
    const box = btn.closest(".tcg-rate"), q = RQ.get(box && box.dataset.q); if (!box || !q) return;
    if (r === "de") return rateSend(box, q, "de", [], "");
    box.innerHTML = `<div class="tcg-ratek"><b>🤔 Em thấy khó hiểu ở đâu?</b> <small>(chọn một hoặc nhiều)</small><div class="ly">${DG_LY.map(([k, t]) => `<button type="button" data-a="rateLy" data-k="${k}">${t}</button>`).join("")}</div>
      <textarea maxlength="200" rows="2" placeholder="Em ghi thêm (không bắt buộc): ví dụ “không hiểu vì sao Bước 2 ra như vậy”"></textarea><div class="tcg-acts" style="justify-content:flex-start;margin:6px 0 0"><button type="button" class="tcg-b gold" data-a="rateGui">Gửi cho thầy</button></div></div>`;
  }
  const RQ = new Map();   // qId → câu hỏi (để gửi kèm khi đánh giá)
  function rateRemember(q) { const id = qId(q); RQ.set(id, { q, k: CUR ? CUR.k : "", lv: q.lv, gi: q.gi }); if (RQ.size > 40) RQ.delete(RQ.keys().next().value); return id; }
  function rateSend(box, x, r, ly, gc) {
    const id = box.dataset.q; S.dg = S.dg || {}; S.dg[id] = r; const ids = Object.keys(S.dg); if (ids.length > 400) delete S.dg[ids[0]];
    const [l, c] = (x.k || "|").split("|");
    const p = { a: "dg", r, k: x.k, ct: chTen(l, c), lv: x.lv || 0, gi: x.gi || 0, qid: id, ly: ly.join(","), gc: String(gc || "").slice(0, 200), q: String(x.q.q || "").replace(/\s+/g, " ").slice(0, 280), lop: S.lopHoc || "" };
    S.dgQ = (S.dgQ || []).concat([p]).slice(-30); save(); dgFlush();
    box.innerHTML = `<span class="done">${r === "kho" ? "🤔 Đã gửi cho thầy – thầy sẽ viết lại lời giải này dễ hiểu hơn. Cảm ơn em!" : "👍 Cảm ơn em đã đánh giá!"}</span>`;
  }
  let DGB = false;
  async function dgFlush() {
    if (!QAPI || DGB || !(S.dgQ || []).length) return; if (!S.ma) { regMa(); return; } DGB = true;
    try { while ((S.dgQ || []).length) { const j = await qGet(Object.assign({}, S.dgQ[0])); if (!j || (!j.ok && j.loi !== "nhieu" && j.loi !== "khoa")) break; S.dgQ.shift(); save(); } } finally { DGB = false; }
  }
  function rateClick(b, a) {
    if (a === "rate") { const box = b.closest(".tcg-rate"); const x = RQ.get(box && box.dataset.q); if (!x) return; if (b.dataset.r === "de") return rateSend(box, x, "de", [], ""); return rate(b, "kho"); }
    if (a === "rateLy") { b.classList.toggle("on"); return; }
    if (a === "rateGui") { const box = b.closest(".tcg-rate"), x = RQ.get(box && box.dataset.q); if (!x) return; const ly = [...box.querySelectorAll("[data-a=rateLy].on")].map(e => e.dataset.k), gc = (box.querySelector("textarea") || {}).value || ""; return rateSend(box, x, "kho", ly.length ? ly : ["khac"], gc); }
  }

  /* ---------- Bảng Phong Thần ---------- */
  const BX = { t: "tk", k: "", n: 0 }, BXC = {};
  const allOpen = () => { const a = []; GORD.forEach(l => openCh(l).forEach(c => a.push(ck(l, c)))); return a; };
  const fmtV = (t, v) => t === "tt" ? fmtMs(v) : fmtN(v) + " " + DH[t].don;
  function myVal(t, k) {
    const sv = S.sv || {};
    if (t === "tk") return Math.max(sv.tv || 0, 0);
    if (t === "vd") return sv.w === wkId() ? (sv.wtv || 0) : 0;
    if (t === "dn") return sv.sk || 0;
    return (S.tt || {})[k] || 0;
  }
  async function bxh(t, k) {
    if (t) BX.t = t; if (k != null) BX.k = k;
    const ks = allOpen(); if (BX.t === "tt" && !ks.includes(BX.k)) BX.k = (CUR && ks.includes(CUR.k)) ? CUR.k : ks[0] || "";
    const T = DH[BX.t], n = ++BX.n;
    const tabs = Object.keys(DH).map(x => `<button class="tcg-tab ${x === BX.t ? "on" : ""}" data-a="bxhT" data-t="${x}">${DH[x].ic} ${DH[x].ten}</button>`).join("");
    const kss = BX.t === "tt" ? `<div class="tcg-keysel">${ks.map(kk => { const [l, c] = kk.split("|"); return `<button class="tcg-chipk ${kk === BX.k ? "on" : ""}" data-a="bxhK" data-k="${kk}">${lopTen(l)} · ${esc(chTen(l, c))}</button>`; }).join("")}</div>` : "";
    const head = `<h3>🏆 Bảng Phong Thần</h3><div class="tcg-tabs">${tabs}</div><p style="font-size:14px">${T.mo}</p>${kss}
      <div class="tcg-dhrow">${T.dh.map((d, i) => `<span class="tcg-dh r${i + 1}">${MEDAL[i]} ${d}</span>`).join("")}</div>`;
    const foot = `<div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đóng</button><button class="tcg-b ghost" data-a="an">${S.hide ? "👁 Hiện tên em trên bảng" : "🙈 Ẩn tên em khỏi bảng"}</button></div>`;
    const mine = `<div class="tcg-mine">Của em: <b>${BX.t === "tk" ? fmtN(S.tv || 0) + " tu vi · " + tierName(S.tv || 0) : BX.t === "vd" ? fmtN(wkV()) + " tu vi tuần này" : BX.t === "dn" ? (S.skMax || 0) + " câu (chuỗi hiện tại " + (S.sk || 0) + ")" : ((S.tt || {})[BX.k] ? fmtMs(S.tt[BX.k]) : "chưa thí luyện")}</b></div>`;
    if (!API) { modal(head + mine + `<div class="tcg-note">📡 Bảng xếp hạng toàn quốc đang được thầy Phùng khai mở. Thành tích của em vẫn được ghi lại đầy đủ – khi bảng mở, em sẽ tự động được ghi danh.</div>` + foot, "tcg-bxh"); return; }
    if (!tenOk()) { modal(head + mine + `<div class="tcg-note">✍️ Em hãy nhập <b>đạo hiệu</b> (tên trong game, ít nhất 2 chữ) ở màn hình chính Vạn Giới để được ghi danh lên Bảng Phong Thần nhé.</div><div class="tcg-acts"><button class="tcg-b gold" data-a="home">Về màn hình chính</button></div>` + foot, "tcg-bxh"); return; }
    modal(head + `<div id="tcgBxL"><p>⏳ Đang mở Bảng Phong Thần…</p></div>` + mine + foot, "tcg-bxh");
    await sync(true);
    const key = BX.t + "|" + (BX.t === "tt" ? BX.k : ""), c = BXC[key];
    let j = c && Date.now() - c.at < 60000 ? c.j : null;
    if (!j) { j = await apiGet({ a: "bang", loai: BX.t, k: BX.t === "tt" ? BX.k : "", id: uid(), v: myVal(BX.t, BX.k) }); if (j && j.ok) BXC[key] = { at: Date.now(), j }; }
    const box = $("#tcgBxL"); if (!box || n !== BX.n) return;
    box.innerHTML = boardHtml(j);
  }
  function boardHtml(j) {
    if (!j || !j.ok) return `<div class="tcg-note">⚠ Chưa kết nối được Bảng Phong Thần. Em kiểm tra mạng rồi mở lại nhé.</div>`;
    const t = BX.t, ds = j.ds || [];
    const row = (p, i) => `<div class="tcg-row ${i < 3 ? "top" + (i + 1) : ""} ${p.me ? "me" : ""}"><span class="rk">${i < 3 ? MEDAL[i] : i + 1}</span><span class="nm"><b>${esc(p.ten)}${p.me ? " (em)" : ""}</b><small>${p.lop ? "Lớp " + esc(p.lop) + " · " : ""}${tierName(p.tv || 0)} ${(p.dh || []).map(dhChip).join("")}</small></span><span class="v">${fmtV(t, p.v)}</span></div>`;
    let h = "";
    if (t === "vd" && j.het > 0) { const hh = Math.floor(j.het / 3600e3); h += `<div class="tcg-cd">⏳ Bảng tuần này khép lại sau <b>${Math.floor(hh / 24)} ngày ${hh % 24} giờ</b> (0h sáng thứ Hai).</div>`; }
    h += ds.length ? `<div class="tcg-rows">${ds.map(row).join("")}</div>` : `<div class="tcg-note">Bảng còn trống – em hãy là người đầu tiên ghi danh!</div>`;
    const me = j.toi || {};
    if (me.hang > ds.length) h += `<div class="tcg-rows"><div class="tcg-sep">⋯</div><div class="tcg-row me"><span class="rk">${me.hang}</span><span class="nm"><b>${esc(S.ten)} (em)</b><small>Cố lên, top ${ds.length} đang chờ em!</small></span><span class="v">${fmtV(t, me.v)}</span></div></div>`;
    else if (!me.hang && !ds.some(p => p.me)) h += `<p style="font-size:13px">Em chưa có thành tích ở bảng này – ${t === "tt" ? "vào Thần Tốc Thí Luyện của chương này" : "làm đúng thêm vài câu"} là có tên ngay!</p>`;
    if (j.n) h += `<p style="font-size:12.5px;color:#9fb0d0">Tổng cộng ${fmtN(j.n)} đạo hữu trên bảng.</p>`;
    if (t === "vd" && j.cu && j.cu.length) h += `<div class="tcg-bk"><b>🏅 Vinh danh tuần trước (từ ${ddmm(wkStart(j.w - 1))}):</b><ul>${j.cu.map(x => `<li>${MEDAL[x.h - 1]} <b>${esc(x.ten)}</b> – ${DH.vd.dh[x.h - 1]} (${fmtN(x.v)} tu vi)</li>`).join("")}</ul></div>`;
    return h;
  }

  /* ---------- Tàng Kinh Các: sổ câu khó xem lại sau ---------- */
  const TKC_KEY = "tcg_tkc";
  let TK = null, TKF = "", RV = null;
  const tkLoad = () => TK || (TK = (() => { try { return JSON.parse(localStorage.getItem(TKC_KEY) || "[]") || []; } catch (e) { return []; } })());
  const tkSave = () => { try { localStorage.setItem(TKC_KEY, JSON.stringify(TK)); } catch (e) { TK.length = Math.min(TK.length, 30); try { localStorage.setItem(TKC_KEY, JSON.stringify(TK)); } catch (e2) { } } };
  const qId = q => hash(q.q + "|" + JSON.stringify(q.opts || q.items || q.slots || q.a)).toString(36);
  function tkAdd(q, why) {
    if (!q || !CUR) return; tkLoad(); const id = qId(q); let it = TK.find(x => x.id === id);
    if (it) { TK.splice(TK.indexOf(it), 1); } else it = { id, k: CUR.k, lv: q.lv, sai: 0, luu: 0, q: { gi: q.gi, t: q.t, q: q.q, a: q.a, opts: q.opts, items: q.items, slots: q.slots, pool: q.pool, lg: q.lg, fig: q.fig } };
    if (why === "sai") it.sai++; else it.luu = 1; it.at = Date.now();
    TK.unshift(it); if (TK.length > 80) TK.length = 80; tkSave();
  }
  const tkHas = q => { tkLoad(); const id = qId(q); return TK.some(x => x.id === id); };
  const tkN = () => tkLoad().length;
  function tkDel(id) { tkLoad(); TK = TK.filter(x => x.id !== id); tkSave(); }
  const qPreview = s => md(s).replace(/\[\[(\d+)\]\]/g, '<span class="tcg-slot"></span>');
  function tkc(f) {
    if (f != null) TKF = f; tkLoad(); if (TKF && !TK.some(x => x.k === TKF)) TKF = "";
    const ks = [...new Set(TK.map(x => x.k))], list = TK.filter(x => !TKF || x.k === TKF);
    modal(`<h3>📚 Tàng Kinh Các</h3><p>Sổ câu khó của <b>${esc(name())}</b>. Câu nào em làm sai sẽ <b>tự động</b> được cất vào đây; câu nào muốn xem lại thì bấm <b>🔖 Lưu câu này</b> khi đang chơi. Ôn đến khi hiểu thì bấm <b>Đã ngộ</b> để cất đi.</p>
      ${ks.length > 1 ? `<div class="tcg-keysel"><button class="tcg-chipk ${!TKF ? "on" : ""}" data-a="tkcF" data-k="">Tất cả (${TK.length})</button>${ks.map(k => { const [l, c] = k.split("|"); return `<button class="tcg-chipk ${k === TKF ? "on" : ""}" data-a="tkcF" data-k="${k}">${lopTen(l)} · ${esc(chTen(l, c))} (${TK.filter(x => x.k === k).length})</button>`; }).join("")}</div>` : ""}
      <div class="tcg-tkl">${list.length ? list.map(x => { const [l, c] = x.k.split("|"), R0 = REALM[(x.lv || 1) - 1]; return `<div class="tcg-tki"><div class="mt">${lopTen(l)} · ${esc(chTen(l, c))} · ${R0.ten}${x.sai ? ` · <span class="s">❌ sai ${x.sai} lần</span>` : ""}${x.luu ? " · 🔖 em đã lưu" : ""}</div><div class="qq">${qPreview(x.q.q)}</div>
        <div class="tcg-acts" style="justify-content:flex-start;margin:8px 0 0"><button class="tcg-b gold" data-a="tkcO" data-id="${x.id}">⚔️ Luyện lại</button><button class="tcg-b ghost dk" data-a="tkcD" data-id="${x.id}">✅ Đã ngộ</button></div></div>`; }).join("")
        : `<div class="tcg-note">Sổ đang trống. Câu nào em làm sai sẽ tự động được cất vào đây để ôn lại – rất có ích trước giờ kiểm tra!</div>`}</div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đóng</button></div>`, "tcg-wide");
  }
  function tkcOpen(id) {
    tkLoad(); const x = TK.find(y => y.id === id); if (!x) return tkc(); RV = x; const q = x.q, [l, c] = x.k.split("|");
    RQ.set(qId(q), { q, k: x.k, lv: x.lv, gi: q.gi || 0 });
    let qt = md(q.q), body = "";
    if (q.t === "mc") body = `<div class="tcg-opts">${q.opts.map((o, i) => `<button class="tcg-opt" data-a="rvmc" data-i="${i}"><span class="k">${"ABCD"[i]}</span><span>${md(o)}</span></button>`).join("")}</div>`;
    if (q.t === "tf") body = `<div class="tcg-tf"><button class="tcg-opt" data-a="rvtf" data-v="1">✔ ĐÚNG</button><button class="tcg-opt" data-a="rvtf" data-v="0">✘ SAI</button></div>`;
    if (q.t === "num") body = `<div class="tcg-num"><input id="tcgRvIn" inputmode="decimal" autocomplete="off" placeholder="Nhập đáp số…"><button class="tcg-b gold" data-a="rvchk">Kiểm tra</button></div><div class="tcg-hint">Số âm gõ dấu trừ, phân số gõ dạng a/b, số thập phân dùng dấu phẩy.</div>`;
    if (q.t === "order") body = `<ul class="tcg-ord">${shuf(rng(hash(x.id)), q.items).map(s => `<li class="tcg-oi" style="cursor:default"><span>${md(s)}</span></li>`).join("")}</ul><div class="tcg-hint">Em sắp xếp lại ra giấy, rồi mở đáp án bên dưới để đối chiếu.</div>`;
    if (q.t === "fill") { qt = qPreview(q.q); body = `<div class="tcg-pool">${(q.pool || q.slots).map(s => `<span class="tcg-chip" style="cursor:default">${md(s)}</span>`).join("")}</div><div class="tcg-hint">Em điền ra giấy, rồi mở đáp án bên dưới để đối chiếu.</div>`; }
    modal(`<h3>⚔️ Luyện lại câu khó</h3><p style="font-size:13.5px">${lopTen(l)} · ${esc(chTen(l, c))} · cảnh giới ${REALM[(x.lv || 1) - 1].ten}</p>
      <div class="tcg-q tcg-rv" id="tcgRvQ">${ngDeco()}<div class="qt">${qt}</div>${q.fig ? q.fig.replace("tc-fig", "tcg-fig") : ""}${body}<div id="tcgRvFb"></div>
      <details class="tcg-lz" id="tcgRvLz" style="margin-top:12px"><summary>👁 Xem đáp án và lời giải</summary><div class="tcg-fb ok">Đáp án đúng: <b>${md(answerText(q))}</b><div style="margin-top:6px">${lgHtml(q.lg)}</div></div></details></div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="tkcD" data-id="${x.id}">✅ Đã ngộ – cất khỏi sổ</button><button class="tcg-b ghost" data-a="tkc">← Về Tàng Kinh Các</button></div>`, "tcg-wide");
    const i = $("#tcgRvIn"); if (i) i.addEventListener("keydown", e => { if (e.key === "Enter") rvCheck(); });
  }
  function rvCheck(val) {
    const q = RV && RV.q; if (!q) return; let ok = false;
    if (q.t === "mc") { ok = q.opts[val] === q.a; document.querySelectorAll(".tcg-opt[data-a=rvmc]").forEach(b => { const i = +b.dataset.i; b.classList.remove("ok", "bad"); if (q.opts[i] === q.a && ok) b.classList.add("ok"); else if (i === +val) b.classList.add(ok ? "ok" : "bad"); }); }
    if (q.t === "tf") { ok = (val === "1") === q.a; document.querySelectorAll(".tcg-opt[data-a=rvtf]").forEach(b => { b.classList.remove("ok", "bad"); if (b.dataset.v === val) b.classList.add(ok ? "ok" : "bad"); }); }
    if (q.t === "num") { const v = num(soTH(($("#tcgRvIn") || {}).value || "")); if (isNaN(v)) { toast("Em nhập một số nhé (ví dụ 12, -3, 2,5 hoặc 3/4)"); return; } ok = Math.abs(v - num(q.a)) < 1e-6; }
    const fb = $("#tcgRvFb"); if (!fb) return;
    fb.innerHTML = ok ? `<div class="tcg-fb ok"><b>🎉 Chính xác! Em đã ngộ ra rồi.</b> Bấm <b>Đã ngộ</b> để cất câu này khỏi sổ, hoặc mở lời giải để xem cách làm gọn nhất.</div>`
      : `<div class="tcg-fb bad"><b>💫 Chưa đúng.</b> Em thử lại, hoặc mở <b>Xem đáp án và lời giải</b> ngay bên dưới nhé.</div>`;
    ngSeal($("#tcgRvQ"), ok);
    later(ok ? sDung : sSai);
  }

  /* ---------- Thần Tốc Thí Luyện ---------- */
  const TT_LV = [1, 2, 3, 3, 4, 4, 5, 5, 6, 6], TT_PEN = 15000;
  let TT = null, CLK = null;
  const ttOpen = r => !!r && (r.fin || (r.done || []).length >= 3);
  function clkStop() { if (CLK) clearInterval(CLK); CLK = null; }
  function clkStart() { clkStop(); CLK = setInterval(() => { const e = $("#tcgClk"); if (!e || !TT) return clkStop(); e.textContent = "⏱ " + fmtMs(TT.used + TT.pen + (TT.t ? performance.now() - TT.t : 0)); }, 100); }
  function ttIntro() {
    const r = S.ch[CUR.k], best = (S.tt || {})[CUR.k];
    if (!ttOpen(r)) { modal(`<h3>⚡ Thần Tốc Thí Luyện</h3><p>Em cần vượt qua <b>3 cảnh giới đầu</b> (đạt Nguyên Anh) ở chương này để mở khoá thí luyện tốc độ nhé!</p><div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đã hiểu</button></div>`); return; }
    modal(`<h3>⚡ Thần Tốc Thí Luyện</h3><p>Vượt <b>10 câu</b> (từ Luyện Khí đến Luyện Hư) <b>nhanh nhất có thể</b>. Đồng hồ chỉ chạy khi em đang làm câu. Sai một câu: <b>cộng 15 giây</b>, câu đó tự cất vào Tàng Kinh Các để xem lời giải sau.</p>
      <p>Kỷ lục của em ở chương này: <b>${best ? fmtMs(best) : "chưa có"}</b></p>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="ttGo">⚡ Bắt đầu!</button><button class="tcg-b ghost" data-a="bxhTT">🏆 Thần Tốc Bảng</button><button class="tcg-b ghost" data-a="closeMod">Để sau</button></div>`);
  }
  function ttGo() { closeModal(); TT = { i: 0, salt: Math.floor(Math.random() * 1e9), used: 0, pen: 0, wrong: 0, t: 0 }; ttPlay(); }
  function ttPlay() {
    MODE = "tt"; const lv = TT_LV[TT.i];
    Q = buildQ(CUR.ch, lv, hash(TT.salt + ":" + lv) + TT.i, hash(TT.salt + "|" + TT.i)); ANS = null; LOCK = false;
    const P = qParts(Q);
    frame(`<button class="tcg-b ghost" data-a="ttQuit">←</button><div class="t">⚡ Thần Tốc · câu ${TT.i + 1}/10<small>${esc(chTen(CUR.l, CUR.c))} · sai cộng 15 giây</small></div><div class="tcg-clock" id="tcgClk">⏱ ${fmtMs(TT.used + TT.pen)}</div>`,
      `<div class="tcg-dots">${TT_LV.map((_, i) => `<i class="${i < TT.i ? "on" : i === TT.i ? "now" : ""}"></i>`).join("")}</div>
      <div class="tcg-q" id="tcgQ">${ngDeco()}${qBar(false)}<div class="qt"><div class="tcg-vat">⚡ Thí luyện câu ${TT.i + 1}/10 · cảnh giới ${REALM[lv - 1].ten}</div><small style="color:#7a6a3a;font-weight:700">${P.label}</small><br>${P.qt}</div>${Q.fig ? Q.fig.replace("tc-fig", "tcg-fig") : ""}<div id="tcgBk"></div>${P.body}<div id="tcgFb"></div></div>
      <div class="tcg-acts" style="margin-top:16px"><button class="tcg-b red" data-a="ttQuit">✕ Bỏ thí luyện</button></div>`, "tt");
    Q.hk = 0; BKO = false; BKT = "ct"; P.after(); TT.t = performance.now(); clkStart();
  }
  function ttResult(ok, val) {
    if (!TT) return; if (TT.t) { TT.used += performance.now() - TT.t; TT.t = 0; } clkStop();
    markOpts(Q, val); const fb = $("#tcgFb"), e = $("#tcgClk"); ngSeal($("#tcgQ"), ok);
    if (ok) { gainTV(1); skHit(true); later(sDung); fb.innerHTML = `<div class="tcg-fb ok"><b>⚡ Chính xác!</b></div>`; setTimeout(ttNext, 500); }
    else {
      TT.pen += TT_PEN; TT.wrong++; skHit(false); tkAdd(Q, "sai"); later(sSai); const box = $("#tcgQ"); box.classList.add("shake"); setTimeout(() => box.classList.remove("shake"), 500);
      fb.innerHTML = `<div class="tcg-fb bad"><b>💫 Sai rồi – cộng 15 giây!</b> Đáp án đúng: <b>${md(answerText(Q))}</b><div class="tcg-tkn">📚 Câu này đã được cất vào Tàng Kinh Các – xem lời giải sau khi thí luyện xong nhé.</div><div class="tcg-acts" style="justify-content:flex-start"><button class="tcg-b gold" data-a="ttNext">Câu tiếp ▶ (đồng hồ đang dừng)</button></div></div>`;
      tex(fb);
    }
    if (e) e.textContent = "⏱ " + fmtMs(TT.used + TT.pen);
  }
  function ttNext() { if (!TT || MODE !== "tt") return; TT.i++; if (TT.i >= TT_LV.length) return ttEnd(); ttPlay(); }
  function ttEnd() {
    const ms = Math.round(TT.used + TT.pen), k = CUR.k, w = TT.wrong; S.tt = S.tt || {}; const old = S.tt[k], rec = !old || ms < old;
    if (rec) { S.tt[k] = ms; S.ttPend = S.ttPend || {}; S.ttPend[k] = ms; }
    gainTV(5); save(); TT = null; MODE = "";
    hub(CUR.l, CUR.c); later(() => { if (rec) { sLevel(); hoa(true); } else sDung(); });
    modal(`<h3>⚡ Hoàn thành thí luyện!</h3><div class="tcg-stat"><div><b>${fmtMs(ms)}</b><small>Thời gian</small></div><div><b>${TT_LV.length - w}/${TT_LV.length}</b><small>Đúng ngay</small></div><div><b>${fmtMs(rec ? ms : old)}</b><small>Kỷ lục của em</small></div></div>
      ${rec ? `<p>🎉 <b>Kỷ lục mới!</b>${old ? " Nhanh hơn lần trước " + fmtMs(old - ms) + "." : ""}</p>` : `<p>Kỷ lục vẫn là <b>${fmtMs(old)}</b> – thử lại để phá kỷ lục nhé!</p>`}
      ${w ? `<p>📚 ${w} câu sai đã được cất vào Tàng Kinh Các.</p>` : `<p>✨ Không sai câu nào – thân pháp như gió!</p>`}
      <div class="tcg-acts"><button class="tcg-b gold" data-a="ttGo">⚡ Thử lại</button><button class="tcg-b ghost" data-a="bxhTT">🏆 Thần Tốc Bảng</button>${w ? `<button class="tcg-b ghost" data-a="tkc">📚 Tàng Kinh Các</button>` : ""}<button class="tcg-b ghost" data-a="closeMod">Về bản đồ</button></div>`);
    sync(true);
  }
  function ttQuit() { clkStop(); TT = null; MODE = ""; hub(CUR.l, CUR.c); }

  /* ---------- Luật Vạn Giới ---------- */
  function luat() {
    modal(`<h3>📜 Luật Vạn Giới</h3><div style="text-align:left;font-size:14.5px;line-height:1.6">
      <p><b style="color:#f1d27a">🗺 Vạn Giới:</b> bảy giới ứng với bảy lớp, từ ${GIOI["6"].ten} (lớp 6) đến ${GIOI["12"].ten} (lớp 12), cùng ${GIOI.hsg.ten} (luyện thi học sinh giỏi) và ${GIOI.dgnl.ten} (luyện thi đánh giá năng lực HSA, TSA). Mỗi chương là một <b>bí cảnh</b> có 10 cảnh giới, từ Luyện Khí đến Phi Thăng. Phi Thăng tất cả bí cảnh đang mở của một giới thì nhận danh hiệu <span class="tcg-dh gc">👑 Giới Chủ</span>. Khi thầy mở thêm bí cảnh mới, em chinh phục nốt để giữ danh hiệu nhé.</p>
      <p><b style="color:#f1d27a">✨ Tu vi:</b> mỗi viên linh thạch kiếm được là 1 tu vi. Đột phá cảnh giới thứ n được thêm 5×n tu vi, Thần đan thêm 5, Phi Thăng thêm 50. Tu vi không bao giờ mất, kể cả khi em chơi lại từ đầu. Tu vi càng cao, cảnh giới tổng càng lớn:</p>
      <div class="tcg-dhrow" style="justify-content:flex-start">${REALM.map((R0, i) => `<span class="tcg-dh">${R0.ten}: ${fmtN(TV_MOC[i])}</span>`).join("")}</div>
      <p><b style="color:#f1d27a">🏆 Bảng Phong Thần</b> có 4 bảng, top 1 – 2 – 3 mỗi bảng nhận danh hiệu riêng, hiện cạnh tên trên mọi bảng:</p>
      <ul style="margin:0 0 8px 18px;padding:0">${Object.keys(DH).map(x => `<li><b>${DH[x].ic} ${DH[x].ten}:</b> ${DH[x].mo}<br>${DH[x].dh.map((d, i) => `<span class="tcg-dh r${i + 1}">${MEDAL[i]} ${d}</span>`).join(" ")}</li>`).join("")}</ul>
      <p>Top 3 Vấn Đạo Bảng mỗi tuần được <b>vinh danh mãi mãi</b> 🏅 trong hồ sơ.</p>
      <p><b style="color:#f1d27a">📚 Tàng Kinh Các:</b> câu sai tự động được cất vào sổ; câu nào muốn xem lại thì bấm 🔖 Lưu. Luyện lại, xem lời giải, hiểu rồi bấm Đã ngộ.</p>
      <p><b style="color:#f1d27a">⚡ Thần Tốc Thí Luyện:</b> mở khi vượt 3 cảnh giới đầu của một chương: 10 câu tính giờ, sai cộng 15 giây.</p>
      <p style="color:#9fb0d0;font-size:13px">Đạo hiệu cần lịch sự, đúng tinh thần học tập. Thầy có thể ẩn những tên không phù hợp khỏi bảng.</p></div>
      <div class="tcg-acts"><button class="tcg-b gold" data-a="closeMod">Đã hiểu ✓</button></div>`, "tcg-wide");
  }

  /* ---------- sự kiện ---------- */
  function onClick(ev) {
    const b = ev.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
    const tn = $("#tcgTen"); if (tn && a !== "closeMod") { const v = cleanTen(tn.value); if (v !== (S.ten || "")) { S.ten = v; S.synced = 0; } save(); }
    const ls = $("#tcgLopHoc"); if (ls && a !== "closeMod" && ls.value !== (S.lopHoc || "")) { S.lopHoc = ls.value; S.synced = 0; save(); }
    if (a === "close") return close();
    if (a === "help") return help();
    if (a === "intro1") { closeModal(); return intro(1); }
    if (a === "intro2") return intro(2);
    if (a === "introSkip") { S.onb = 1; save(); return home(); }
    if (a === "introGo") return introDone();
    if (a === "link") return chepLink(b.dataset.l, b.dataset.c);
    if (a === "copyLink") return copyLink();
    if (a === "go") { const l = b.dataset.l, c = +b.dataset.c; return goHub(l, c).then(() => { if (CUR && CUR.k === ck(l, c) && SCR === "hub") { run(CUR.k); play(); } }); }
    if (a === "pickLop") { const l = S.lopHoc; if (!l) { toast("Em chọn lớp trước nhé 👆"); return; } return lop(l, true); }
    if (a === "toWorlds") { const w = $("#tcgWorlds"); if (w) w.scrollIntoView({ behavior: LITE ? "auto" : "smooth" }); return; }
    if (a === "hoSo") return hoSo();
    if (a === "hoSoOk") { closeModal(); toast("✅ Đã lưu hồ sơ"); if (SCR === "hub" && CUR) return hub(CUR.l, CUR.c); if (SCR === "lop" && CL) return lop(CL); return home(); }   // bản 105: đang ở bí cảnh/giới thì ở lại đó
    if (a === "bk") { if (BKO) { BKO = false; const el = $("#tcgBk"); if (el) el.innerHTML = ""; return; } return bkTab(BKT); }
    if (a === "bkT") return bkTab(b.dataset.t);
    if (a === "bkX") { BKO = false; const el = $("#tcgBk"); if (el) el.innerHTML = ""; return; }
    if (a === "bkUse") return bkUse(+b.dataset.n);
    if (a === "snd") { S.mute = !S.mute; if (mq("(max-width:560px)")) { S.nomusic = S.mute; if (S.mute) bgmStop(); else bgmStart(); } save(); b.textContent = S.mute ? "🔇" : "🔊"; if (!S.mute) sDung(); return; }
    if (a === "home") return home();
    if (a === "lop") { closeModal(); return lop(b.dataset.l); }
    if (a === "hub") return goHub(b.dataset.l, b.dataset.c);
    if (a === "hubBack") return hub(CUR.l, CUR.c);
    if (a === "play") { closeModal(); run(CUR.k); return play(); }
    if (a === "up") { closeModal(); const r = S.ch[CUR.k]; r.farm = 0; save(); return play(); }
    if (a === "farm") { closeModal(); const r = run(CUR.k); r.farm = 3; r.att = 0; r.gen = 0; r.hk = 0; save(); return play(); }
    if (a === "stop") return stop();
    if (a === "sys") return sys();
    if (a === "lgCt") return lgCt(b);
    if (a === "htAll") { const m = b.closest(".tcg-sys"); const mo = b.dataset.mo !== "1"; if (m) m.querySelectorAll("details.ht-bai").forEach(d => d.open = mo); b.dataset.mo = mo ? "1" : ""; b.textContent = mo ? "▲ Thu gọn tất cả" : "▼ Mở tất cả các bài"; return; }
    if (a === "closeMod") { closeModal(); if (DT_Q) setTimeout(dtShowUp, 250); return; }
    if (a === "dtView") return dtView();
    if (a === "dtPick") return dtPick(false);
    if (a === "dtM") { DTP.m = b.dataset.m; return dtPick(DTP.first); }
    if (a === "dtL") { DTP.lc = b.dataset.c; return dtPick(DTP.first); }
    if (a === "dtOk") return dtOk();
    if (a === "tui") return tui();
    if (a === "lldUong") return lld("uong");
    if (a === "lldSt") return lld("st");
    if (a === "lldDan") return lld("dan");
    if (a === "ma") return maView();
    if (a === "maCopy") { const done = () => toast("📋 Đã chép mã " + esc(S.ma) + " – dán gửi cho bạn nhé!"); try { navigator.clipboard.writeText(S.ma).then(done, () => toast("Mã của em: " + esc(S.ma))); } catch (e) { toast("Mã của em: " + esc(S.ma)); } return; }
    if (a === "tang") return tang();
    if (a === "tangOk") return tangOk();
    if (a === "hom") return homCheck(true);
    if (a === "loi") { b.parentNode.querySelectorAll("[data-a=loi]").forEach(x => x.classList.toggle("on", x === b)); return; }
    if (a === "rate" || a === "rateLy" || a === "rateGui") return rateClick(b, a);
    if (a === "bkLg") return bkLg();
    if (a === "reset") return reset();
    if (a === "guide") return guide();
    if (a === "kho") return kho();
    if (a === "music") { S.nomusic = !S.nomusic; save(); b.textContent = S.nomusic ? "🎵✕" : "🎵"; if (S.nomusic) bgmStop(); else bgmStart(); return; }
    if (a === "resetOk") { closeModal(); S.ch[CUR.k] = newRun(); save(); toast("↺ Bắt đầu lại từ Luyện Khí – câu hỏi mới!"); return play(); }
    if (a === "mc") return check(+b.dataset.i);
    if (a === "tf") return check(b.dataset.v);
    if (a === "chk") return check();
    if (a === "key") return numKey(b.dataset.k);
    if (a === "next") return next();
    if (a === "retry") return play();
    if (a === "bxh") return bxh();
    if (a === "bxhT") return bxh(b.dataset.t);
    if (a === "bxhK") return bxh("tt", b.dataset.k);
    if (a === "bxhTT") return bxh("tt", CUR ? CUR.k : "");
    if (a === "an") { S.hide = !S.hide; S.synced = 0; save(); Object.keys(BXC).forEach(k => delete BXC[k]); toast(S.hide ? "🙈 Tên em sẽ không hiện trên bảng" : "👁 Tên em sẽ hiện trên bảng"); return bxh(); }
    if (a === "luat") return luat();
    if (a === "tkc") return tkc();
    if (a === "tkcF") return tkc(b.dataset.k);
    if (a === "tkcO") return tkcOpen(b.dataset.id);
    if (a === "tkcD") { tkDel(b.dataset.id); toast("✅ Đã ngộ! Cất câu này khỏi sổ."); return tkc(); }
    if (a === "rvmc") return rvCheck(+b.dataset.i);
    if (a === "rvtf") return rvCheck(b.dataset.v);
    if (a === "rvchk") return rvCheck();
    if (a === "luu") { if (Q) { tkAdd(Q, "luu"); b.textContent = "🔖 Đã lưu vào Tàng Kinh Các"; toast("🔖 Đã cất vào Tàng Kinh Các"); } return; }
    if (a === "tt") { closeModal(); return ttIntro(); }
    if (a === "ttGo") return ttGo();
    if (a === "ttNext") return ttNext();
    if (a === "ttQuit") return ttQuit();
  }

  /* ---------- nút "Trò chơi giải trí" dưới thanh TOÁN 12 … TOÁN 6 ---------- */
  function addBar() {
    if (document.getElementById("tcgBar")) return true;
    const nav = document.querySelector(".mlop"); if (!nav) return false;
    const d = document.createElement("div"); d.className = "tcg-bar"; d.id = "tcgBar";
    d.innerHTML = `<button type="button" aria-label="Vạn Giới Toán Tiên – trò chơi luyện toán"><span style="font-size:22px">🌌</span><b>Vạn Giới Toán Tiên</b><small>Trò chơi luyện toán · lớp 1 → 12 · HSG · ĐGNL · bảng xếp hạng</small><span class="go">CHƠI NGAY</span></button>`;
    const bt = d.querySelector("button"); bt.onclick = open; nav.insertAdjacentElement("afterend", d);
    const warm = () => { needDE(); }; bt.addEventListener("pointerdown", warm, { once: true }); bt.addEventListener("touchstart", warm, { once: true, passive: true });
    const idle = window.requestIdleCallback || (f => setTimeout(f, 3000)); setTimeout(() => idle(() => { const l = document.createElement("link"); l.rel = "prefetch"; l.as = "script"; l.href = DE_URL; document.head.appendChild(l); }), 2500);
    return true;
  }
  let tries = 0; (function wait() { if (!addBar() && tries++ < 40) setTimeout(wait, 250); })();
  window.moTroChoi = open;
  if (/^\/tro-choi\/?$/.test(location.pathname)) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(open, 300)); else setTimeout(open, 300); }
})();
