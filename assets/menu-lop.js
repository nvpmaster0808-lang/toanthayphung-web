/* =====================================================================
   THANH MENU THEO LỚP (kiểu toanmath.com) – dùng chung cho mọi trang
   Rê chuột vào "Toán 12" → xổ danh sách mục; rê vào mục đề (Đề HK1…) → xổ tiếp
   2 lựa chọn: "Đề online" (làm bài trực tuyến, 100% trắc nghiệm) và "Đề offline" (tải file) – đổi tên 22/11/2026.
   Thứ tự mục theo bảng thầy Phùng gửi (21/11/2026). Muốn đổi mục chỉ cần sửa MENU_LOP.
   Đường dẫn:  Đề offline → /?lop=12&muc=hk1#tai-lieu
               Đề online  → /?ld=12&muc=hk1#luyen-de
   ===================================================================== */
(function(){
  // de:true = mục ĐỀ (xổ 2 lựa chọn Đề online / Đề offline); ld = mục tương ứng trong Đề online
  const D = (t, muc, ld) => ({ t, muc, de: true, ld });
  const T = (t, muc, u) => ({ t, muc, u });
  // 22/11/2026 – THI VÀO 10 CHUYÊN (Toán 9): chỉ có Đề offline (thi chuyên là tự luận) → không xổ Đề online / Đề offline.
  // "Đề chính thức chuyên" chia theo vòng: Vòng 1 (điều kiện) · Vòng 2 (chuyên Toán) · Chuyên SGD
  const CAP_CHUYEN = { v1: "Vòng 1 (điều kiện)", v2: "Vòng 2 (chuyên Toán)", sgd: "Chuyên SGD" };
  const CHUYEN_CT = () => Object.assign(T("Đề chính thức chuyên", "chuyenct", "đề"), { subTL: ["v1", "v2", "sgd"].map(v => ({ t: CAP_CHUYEN[v], muc: "chuyenct:" + v })) });
  // 22/11/2026: bỏ mục "Tài liệu chung" ở các thẻ lớp (thầy Phùng: thống kê thừa)
  // Đề HSG chia theo cấp thi (thầy Phùng 21/11/2026). Lớp 12 có thêm "Đề ôn thi Quốc gia".
  const CAP_HSG = { qg: "Đề ôn thi Quốc gia", tinh: "Đề cấp tỉnh, thành phố", cum: "Đề cấp cụm", truong: "Đề cấp trường" };
  const HSG = qg => Object.assign(D("Đề HSG", "hsg", "hsg"), { sub: (qg ? ["qg", "tinh", "cum", "truong"] : ["tinh", "cum", "truong"]).map(c => ({ t: (qg && c === "tinh") ? "Đề ôn cấp tỉnh, thành phố" : CAP_HSG[c], cap: c, muc: "hsg:" + c })) });
  const LOP_CUOI = [D("Đề GHK1","ghk1","ghk1"), D("Đề HK1","hk1","hk1"), D("Đề GHK2","ghk2","ghk2"), D("Đề HK2","hk2","hk2")];
  // Theo SGK Kết nối tri thức (21/11/2026): "Chuyên đề theo bài/chương" xổ Chương → Bài; "Đề tổng ôn theo chương" xổ danh sách Chương
  const CD = t => Object.assign(T(t, "chuyende"), { chuong: "cd" });
  const TO = () => Object.assign(D("Đề tổng ôn theo chương", "tongon", "khac"), { chuong: "to" });
  // Đề thi đánh giá năng lực / tư duy (thầy Phùng 21/11/2026): HSA (ĐHQG Hà Nội), TSA (ĐH Bách khoa HN), SPT (ĐHSP Hà Nội), V-ACT (ĐHQG TP.HCM)
  const DGNL = [D("Đề HSA","hsa","hsa"), D("Đề TSA","tsa","tsa"), D("Đề SPT","spt","spt"), D("Đề V-ACT","vact","vact")];
  /* ===== BẢN 63 (22/11/2026) – THỐNG NHẤT MENU 7 LỚP (thầy Phùng duyệt) =====
     Thứ tự chung: [Đề chính thức] → Đề thi thử → Đề khảo sát → GHK1 → HK1 → GHK2 → HK2
                   → Chuyên đề theo chương, bài → Đề tổng ôn theo chương → Đề cương → Chuyên đề VDC
                   → [mục đặc thù: Đề ĐGNL (12) · Thi chuyên (9) · Đề thi vào 6 (6)] → Đề HSG → Tài liệu ôn HSG
     Nhóm G(...) = bấm vào xổ tiếp các mục con, mỗi mục con có Đề online / Đề offline. */
  const G = (t, muc, ds) => ({ t, muc, grp: ds });
  const TEN_CD = "Chuyên đề theo chương, bài", TEN_VDC = "Chuyên đề VDC điểm 9,5+10";
  const HOC = () => [CD(TEN_CD), TO(), T("Đề cương", "decuong"), T(TEN_VDC, "vdc")];
  const CUOI = qg => [HSG(qg), T("Tài liệu ôn HSG", "tlhsg")];
  const KS = () => D("Đề khảo sát", "khaosat", "khaosat");
  const MH = () => D("Đề minh họa, tham khảo", "minhhoa", "minhhoa");
  const MENU_LOP = {
    "12": [G("Đề TN THPT chính thức", "tnct,minhhoa", [D("Đề chính thức của Bộ", "tnct", "tnct"), MH()]), D("Đề thi thử", "thithu,khaosat", "thithu"),
           ...LOP_CUOI, ...HOC(), G("Đề ĐGNL, ĐGTD", "hsa,tsa,spt,vact", DGNL), ...CUOI(true)],
    "11": [D("Đề khảo sát", "khaosat,thithu", "thithu"), ...LOP_CUOI, ...HOC(), G("Đề ĐGNL, ĐGTD", "hsa,tsa,spt,vact", DGNL), ...CUOI(false)],      // bản 193: thêm Đề ĐGNL như lớp 12
    "10": [D("Đề khảo sát", "khaosat,thithu", "thithu"), ...LOP_CUOI, ...HOC(), G("Đề ĐGNL, ĐGTD", "hsa,tsa,spt,vact", DGNL), ...CUOI(false)],      // bản 193: thêm Đề ĐGNL như lớp 12
    "9":  [G("Đề thi chính thức vào 10", "vao10ct,minhhoa", [D("Đề chính thức của Sở", "vao10ct", "vao10ct"), MH()]), D("Đề thi thử", "thithu", "thithu"), KS(),
           ...LOP_CUOI, ...HOC(), CHUYEN_CT(), T("Đề thi thử chuyên", "chuyentt", "đề"), T("Chuyên đề luyện thi chuyên", "cdchuyen"), ...CUOI(false)],
    "8":  [KS(), ...LOP_CUOI, ...HOC(), ...CUOI(false)],
    "7":  [KS(), ...LOP_CUOI, ...HOC(), ...CUOI(false)],
    "6":  [KS(), ...LOP_CUOI, ...HOC(), D("Đề thi vào 6 (CLC)", "vao6", "vao6"), ...CUOI(false)],
    // bản 211 (04/12/2026): lớp 4 – ôn cuối HK1 ba môn Toán, Tiếng Việt, Tiếng Anh (tạm đặt trong thẻ Toán 4)
    "4":  [D("Đề HK1 Toán", "hk1", "hk1"), D("Đề HK1 Tiếng Việt", "tv4", "tv4"), D("Đề HK1 Tiếng Anh", "ta4", "ta4")]
  };
  // Danh sách phẳng (gồm cả mục con trong nhóm) – dùng để đếm và lấy tên mục
  const PHANG = l => (MENU_LOP[l] || []).flatMap(m => m.grp ? [m, ...m.grp] : [m]);
  window.MENU_LOP = MENU_LOP;

  /* ================= MỤC LỤC SGK TOÁN – BỘ KẾT NỐI TRI THỨC VỚI CUỘC SỐNG (lớp 6 → 12) =================
     Lấy từ SGK trong Drive của thầy (thư mục "SÁCH GIÁO KHOA MỚI", 21/11/2026).
     Mỗi chương: [tên chương, [từ khoá thêm của chương], [[số bài, tên bài, [từ khoá thêm của bài]], ...]]
     Từ khoá viết không dấu, dùng để tự xếp tài liệu / đề vào đúng chương, bài theo tên file.
     Sửa tên bài, thêm từ khoá: chỉ cần sửa ở đây. */
  const SGK = {
    "6": [
      ["Tập hợp các số tự nhiên", ["so tu nhien"], [[1,"Tập hợp"],[2,"Cách ghi số tự nhiên"],[3,"Thứ tự trong tập hợp các số tự nhiên"],[4,"Phép cộng và phép trừ số tự nhiên"],[5,"Phép nhân và phép chia số tự nhiên"],[6,"Luỹ thừa với số mũ tự nhiên",["luy thua"]],[7,"Thứ tự thực hiện các phép tính"]]],
      ["Tính chia hết trong tập hợp các số tự nhiên", ["chia het","so nguyen to","hop so","ucln","bcnn"], [[8,"Quan hệ chia hết và tính chất"],[9,"Dấu hiệu chia hết"],[10,"Số nguyên tố",["so nguyen to","hop so","thua so nguyen to"]],[11,"Ước chung. Ước chung lớn nhất",["ucln"]],[12,"Bội chung. Bội chung nhỏ nhất",["bcnn"]]]],
      ["Số nguyên", ["so nguyen"], [[13,"Tập hợp các số nguyên"],[14,"Phép cộng và phép trừ số nguyên"],[15,"Quy tắc dấu ngoặc"],[16,"Phép nhân số nguyên"],[17,"Phép chia hết. Ước và bội của một số nguyên"]]],
      ["Một số hình phẳng trong thực tiễn", ["hinh phang"], [[18,"Hình tam giác đều. Hình vuông. Hình lục giác đều"],[19,"Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân"],[20,"Chu vi và diện tích của một số tứ giác đã học",["chu vi","dien tich"]]]],
      ["Tính đối xứng của hình phẳng trong tự nhiên", ["doi xung"], [[21,"Hình có trục đối xứng",["truc doi xung"]],[22,"Hình có tâm đối xứng",["tam doi xung"]]]],
      ["Phân số", ["phan so","hon so"], [[23,"Mở rộng phân số. Phân số bằng nhau"],[24,"So sánh phân số. Hỗn số dương",["hon so"]],[25,"Phép cộng và phép trừ phân số"],[26,"Phép nhân và phép chia phân số"],[27,"Hai bài toán về phân số"]]],
      ["Số thập phân", ["so thap phan","ti so phan tram"], [[28,"Số thập phân"],[29,"Tính toán với số thập phân"],[30,"Làm tròn và ước lượng",["lam tron"]],[31,"Một số bài toán về tỉ số và tỉ số phần trăm",["ti so phan tram"]]]],
      ["Những hình hình học cơ bản", ["hinh hoc co ban"], [[32,"Điểm và đường thẳng"],[33,"Điểm nằm giữa hai điểm. Tia"],[34,"Đoạn thẳng. Độ dài đoạn thẳng",["doan thang"]],[35,"Trung điểm của đoạn thẳng",["trung diem"]],[36,"Góc",["goc"]],[37,"Số đo góc"]]],
      ["Dữ liệu và xác suất thực nghiệm", ["du lieu","thong ke","bieu do","xac suat"], [[38,"Dữ liệu và thu thập dữ liệu"],[39,"Bảng thống kê và biểu đồ tranh"],[40,"Biểu đồ cột"],[41,"Biểu đồ cột kép"],[42,"Kết quả có thể và sự kiện trong trò chơi, thí nghiệm"],[43,"Xác suất thực nghiệm"]]]
    ],
    "7": [
      ["Số hữu tỉ", ["so huu ti"], [[1,"Tập hợp các số hữu tỉ"],[2,"Cộng, trừ, nhân, chia số hữu tỉ"],[3,"Luỹ thừa với số mũ tự nhiên của một số hữu tỉ",["luy thua"]],[4,"Thứ tự thực hiện các phép tính. Quy tắc chuyển vế",["chuyen ve"]]]],
      ["Số thực", ["so thuc","so vo ti","can bac hai so hoc"], [[5,"Làm quen với số thập phân vô hạn tuần hoàn",["vo han tuan hoan"]],[6,"Số vô tỉ. Căn bậc hai số học"],[7,"Tập hợp các số thực"]]],
      ["Góc và đường thẳng song song", ["song song","goc doi dinh","tia phan giac"], [[8,"Góc ở vị trí đặc biệt. Tia phân giác của một góc",["goc doi dinh","ke bu"]],[9,"Hai đường thẳng song song và dấu hiệu nhận biết"],[10,"Tiên đề Euclid. Tính chất của hai đường thẳng song song",["tien de"]],[11,"Định lí và chứng minh định lí"]]],
      ["Tam giác bằng nhau", ["tam giac bang nhau","truong hop bang nhau","tam giac can"], [[12,"Tổng các góc trong một tam giác"],[13,"Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác"],[14,"Trường hợp bằng nhau thứ hai và thứ ba của tam giác"],[15,"Các trường hợp bằng nhau của tam giác vuông"],[16,"Tam giác cân. Đường trung trực của đoạn thẳng"]]],
      ["Thu thập và biểu diễn dữ liệu", ["du lieu","bieu do","thong ke"], [[17,"Thu thập và phân loại dữ liệu"],[18,"Biểu đồ hình quạt tròn",["quat tron"]],[19,"Biểu đồ đoạn thẳng"]]],
      ["Tỉ lệ thức và đại lượng tỉ lệ", ["ti le thuc","ti le thuan","ti le nghich","dai luong ti le","day ti so bang nhau"], [[20,"Tỉ lệ thức"],[21,"Tính chất của dãy tỉ số bằng nhau",["day ti so bang nhau"]],[22,"Đại lượng tỉ lệ thuận",["ti le thuan"]],[23,"Đại lượng tỉ lệ nghịch",["ti le nghich"]]]],
      ["Biểu thức đại số và đa thức một biến", ["bieu thuc dai so","da thuc"], [[24,"Biểu thức đại số"],[25,"Đa thức một biến",["nghiem cua da thuc"]],[26,"Phép cộng và phép trừ đa thức một biến"],[27,"Phép nhân đa thức một biến"],[28,"Phép chia đa thức một biến"]]],
      ["Làm quen với biến cố và xác suất của biến cố", ["bien co","xac suat"], [[29,"Làm quen với biến cố"],[30,"Làm quen với xác suất của biến cố"]]],
      ["Quan hệ giữa các yếu tố trong một tam giác", ["dong quy","trung tuyen","duong cao","trong tam","truc tam","bat dang thuc tam giac"], [[31,"Quan hệ giữa góc và cạnh đối diện trong một tam giác"],[32,"Quan hệ giữa đường vuông góc và đường xiên",["duong xien"]],[33,"Quan hệ giữa ba cạnh của một tam giác",["bat dang thuc tam giac"]],[34,"Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác",["trung tuyen","trong tam"]],[35,"Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác",["duong cao","truc tam"]]]],
      ["Một số hình khối trong thực tiễn", ["hinh khoi","hinh hop chu nhat","hinh lap phuong","lang tru"], [[36,"Hình hộp chữ nhật và hình lập phương",["hinh hop chu nhat","hinh lap phuong"]],[37,"Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác",["lang tru"]]]]
    ],
    "8": [
      ["Đa thức", ["don thuc","da thuc"], [[1,"Đơn thức"],[2,"Đa thức"],[3,"Phép cộng và phép trừ đa thức"],[4,"Phép nhân đa thức"],[5,"Phép chia đa thức cho đơn thức"]]],
      ["Hằng đẳng thức đáng nhớ và ứng dụng", ["hang dang thuc"], [[6,"Hiệu hai bình phương. Bình phương của một tổng hay một hiệu"],[7,"Lập phương của một tổng hay một hiệu"],[8,"Tổng và hiệu hai lập phương"],[9,"Phân tích đa thức thành nhân tử",["nhan tu"]]]],
      ["Tứ giác", ["tu giac","hinh thang","hinh binh hanh","hinh chu nhat","hinh thoi","hinh vuong"], [[10,"Tứ giác"],[11,"Hình thang cân"],[12,"Hình bình hành"],[13,"Hình chữ nhật"],[14,"Hình thoi và hình vuông",["hinh thoi","hinh vuong"]]]],
      ["Định lí Thalès", ["thales","thalet","talet","ta let"], [[15,"Định lí Thalès trong tam giác",["thales","thalet","talet","ta let"]],[16,"Đường trung bình của tam giác",["duong trung binh"]],[17,"Tính chất đường phân giác của tam giác"]]],
      ["Dữ liệu và biểu đồ", ["du lieu","bieu do","thong ke"], [[18,"Thu thập và phân loại dữ liệu"],[19,"Biểu diễn dữ liệu bằng bảng, biểu đồ"],[20,"Phân tích số liệu thống kê dựa vào biểu đồ"]]],
      ["Phân thức đại số", ["phan thuc"], [[21,"Phân thức đại số"],[22,"Tính chất cơ bản của phân thức đại số",["rut gon phan thuc","quy dong"]],[23,"Phép cộng và phép trừ phân thức đại số"],[24,"Phép nhân và phép chia phân thức đại số"]]],
      ["Phương trình bậc nhất và hàm số bậc nhất", ["phuong trinh bac nhat","ham so bac nhat","ham so","do thi"], [[25,"Phương trình bậc nhất một ẩn"],[26,"Giải bài toán bằng cách lập phương trình",["lap phuong trinh"]],[27,"Khái niệm hàm số và đồ thị của hàm số"],[28,"Hàm số bậc nhất và đồ thị của hàm số bậc nhất"],[29,"Hệ số góc của đường thẳng",["he so goc"]]]],
      ["Mở đầu về tính xác suất của biến cố", ["xac suat","bien co"], [[30,"Kết quả có thể và kết quả thuận lợi"],[31,"Cách tính xác suất của biến cố bằng tỉ số"],[32,"Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng",["xac suat thuc nghiem"]]]],
      ["Tam giác đồng dạng", ["dong dang","pythagore","pitago"], [[33,"Hai tam giác đồng dạng"],[34,"Ba trường hợp đồng dạng của hai tam giác"],[35,"Định lí Pythagore và ứng dụng",["pythagore","pitago","py ta go"]],[36,"Các trường hợp đồng dạng của hai tam giác vuông"],[37,"Hình đồng dạng"]]],
      ["Một số hình khối trong thực tiễn", ["hinh chop","hinh khoi"], [[38,"Hình chóp tam giác đều"],[39,"Hình chóp tứ giác đều"]]]
    ],
    "9": [
      ["Phương trình và hệ hai phương trình bậc nhất hai ẩn", ["he phuong trinh","he hai phuong trinh","bac nhat hai an"], [[1,"Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn"],[2,"Giải hệ hai phương trình bậc nhất hai ẩn",["giai he phuong trinh"]],[3,"Giải bài toán bằng cách lập hệ phương trình",["lap he phuong trinh"]]]],
      ["Phương trình và bất phương trình bậc nhất một ẩn", ["bat phuong trinh","bat dang thuc"], [[4,"Phương trình quy về phương trình bậc nhất một ẩn",["phuong trinh tich","chua an o mau"]],[5,"Bất đẳng thức và tính chất",["bat dang thuc"]],[6,"Bất phương trình bậc nhất một ẩn"]]],
      ["Căn bậc hai và căn bậc ba", ["can bac hai","can bac ba","can thuc"], [[7,"Căn bậc hai và căn thức bậc hai"],[8,"Khai căn bậc hai với phép nhân và phép chia"],[9,"Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai",["rut gon bieu thuc","rut gon"]],[10,"Căn bậc ba và căn thức bậc ba"]]],
      ["Hệ thức lượng trong tam giác vuông", ["he thuc luong","ti so luong giac","luong giac"], [[11,"Tỉ số lượng giác của góc nhọn",["ti so luong giac"]],[12,"Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng",["giai tam giac vuong"]]]],
      ["Đường tròn", ["duong tron","tiep tuyen"], [[13,"Mở đầu về đường tròn"],[14,"Cung và dây của một đường tròn",["day cung"]],[15,"Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên",["do dai cung","hinh quat","vanh khuyen"]],[16,"Vị trí tương đối của đường thẳng và đường tròn",["tiep tuyen"]],[17,"Vị trí tương đối của hai đường tròn"]]],
      ["Hàm số y = ax² (a ≠ 0). Phương trình bậc hai một ẩn", ["phuong trinh bac hai","ham so y ax","parabol"], [[18,"Hàm số y = ax² (a ≠ 0)",["ham so y ax","parabol"]],[19,"Phương trình bậc hai một ẩn",["phuong trinh bac hai"]],[20,"Định lí Viète và ứng dụng",["viete","vi et","dinh li viet","he thuc viet"]],[21,"Giải bài toán bằng cách lập phương trình",["lap phuong trinh"]]]],
      ["Tần số và tần số tương đối", ["tan so"], [[22,"Bảng tần số và biểu đồ tần số"],[23,"Bảng tần số tương đối và biểu đồ tần số tương đối",["tan so tuong doi"]],[24,"Bảng tần số, tần số tương đối ghép nhóm và biểu đồ",["ghep nhom"]]]],
      ["Xác suất của biến cố trong một số mô hình xác suất đơn giản", ["xac suat","khong gian mau","phep thu"], [[25,"Phép thử ngẫu nhiên và không gian mẫu",["khong gian mau"]],[26,"Xác suất của biến cố liên quan tới phép thử"]]],
      ["Đường tròn ngoại tiếp và đường tròn nội tiếp", ["noi tiep","ngoai tiep","duong tron ngoai tiep","duong tron noi tiep"], [[27,"Góc nội tiếp"],[28,"Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác"],[29,"Tứ giác nội tiếp"],[30,"Đa giác đều"]]],
      ["Một số hình khối trong thực tiễn", ["hinh tru","hinh non","hinh cau","hinh khoi"], [[31,"Hình trụ và hình nón",["hinh tru","hinh non"]],[32,"Hình cầu",["hinh cau","mat cau"]]]]
    ],
    "10": [
      ["Mệnh đề và tập hợp", ["menh de","tap hop"], [[1,"Mệnh đề",["menh de"]],[2,"Tập hợp và các phép toán trên tập hợp",["tap hop"]]]],
      ["Bất phương trình và hệ bất phương trình bậc nhất hai ẩn", ["bac nhat hai an"], [[3,"Bất phương trình bậc nhất hai ẩn"],[4,"Hệ bất phương trình bậc nhất hai ẩn"]]],
      ["Hệ thức lượng trong tam giác", ["he thuc luong","gia tri luong giac","dinh li cosin","dinh li sin","giai tam giac"], [[5,"Giá trị lượng giác của một góc từ 0° đến 180°",["gia tri luong giac"]],[6,"Hệ thức lượng trong tam giác",["dinh li cosin","dinh li sin","giai tam giac"]]]],
      ["Vectơ", ["vecto","vector","vec to","tich vo huong"], [[7,"Các khái niệm mở đầu"],[8,"Tổng và hiệu của hai vectơ"],[9,"Tích của một vectơ với một số"],[10,"Vectơ trong mặt phẳng tọa độ"],[11,"Tích vô hướng của hai vectơ",["tich vo huong"]]]],
      ["Các số đặc trưng của mẫu số liệu không ghép nhóm", ["so dac trung","mau so lieu","thong ke","sai so","so gan dung"], [[12,"Số gần đúng và sai số",["so gan dung","sai so"]],[13,"Các số đặc trưng đo xu thế trung tâm",["xu the trung tam"]],[14,"Các số đặc trưng đo độ phân tán",["phuong sai","do lech chuan","do phan tan"]]]],
      ["Hàm số, đồ thị và ứng dụng", ["ham so","do thi","tam thuc bac hai"], [[15,"Hàm số"],[16,"Hàm số bậc hai",["ham so bac hai"]],[17,"Dấu của tam thức bậc hai",["tam thuc bac hai","bat phuong trinh bac hai"]],[18,"Phương trình quy về phương trình bậc hai",["phuong trinh chua can"]]]],
      ["Phương pháp tọa độ trong mặt phẳng", ["phuong phap toa do","duong thang","duong tron","conic","elip","hypebol","hyperbol"], [[19,"Phương trình đường thẳng",["phuong trinh duong thang"]],[20,"Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách",["khoang cach"]],[21,"Đường tròn trong mặt phẳng tọa độ",["phuong trinh duong tron"]],[22,"Ba đường conic",["conic","elip","hypebol","hyperbol"]]]],
      ["Đại số tổ hợp", ["to hop","chinh hop","hoan vi","quy tac dem","newton"], [[23,"Quy tắc đếm",["quy tac dem"]],[24,"Hoán vị, chỉnh hợp và tổ hợp",["hoan vi","chinh hop","to hop"]],[25,"Nhị thức Newton",["newton"]]]],
      ["Tính xác suất theo định nghĩa cổ điển", ["xac suat","bien co"], [[26,"Biến cố và định nghĩa cổ điển của xác suất"],[27,"Thực hành tính xác suất theo định nghĩa cổ điển"]]]
    ],
    "11": [
      ["Hàm số lượng giác và phương trình lượng giác", ["luong giac"], [[1,"Giá trị lượng giác của góc lượng giác",["goc luong giac"]],[2,"Công thức lượng giác",["cong thuc luong giac"]],[3,"Hàm số lượng giác",["ham so luong giac"]],[4,"Phương trình lượng giác cơ bản",["phuong trinh luong giac"]]]],
      ["Dãy số. Cấp số cộng và cấp số nhân", ["day so","cap so cong","cap so nhan"], [[5,"Dãy số",["day so"]],[6,"Cấp số cộng",["cap so cong"]],[7,"Cấp số nhân",["cap so nhan"]]]],
      ["Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm", ["ghep nhom","mau so lieu","thong ke"], [[8,"Mẫu số liệu ghép nhóm"],[9,"Các số đặc trưng đo xu thế trung tâm",["xu the trung tam","trung vi","tu phan vi"]]]],
      ["Quan hệ song song trong không gian", ["song song","giao tuyen","thiet dien"], [[10,"Đường thẳng và mặt phẳng trong không gian",["giao tuyen","thiet dien"]],[11,"Hai đường thẳng song song"],[12,"Đường thẳng và mặt phẳng song song"],[13,"Hai mặt phẳng song song"],[14,"Phép chiếu song song",["chieu song song"]]]],
      ["Giới hạn. Hàm số liên tục", ["gioi han","lien tuc"], [[15,"Giới hạn của dãy số"],[16,"Giới hạn của hàm số"],[17,"Hàm số liên tục",["lien tuc"]]]],
      ["Hàm số mũ và hàm số lôgarit", ["mu","logarit","luy thua"], [[18,"Luỹ thừa với số mũ thực",["luy thua"]],[19,"Lôgarit"],[20,"Hàm số mũ và hàm số lôgarit"],[21,"Phương trình, bất phương trình mũ và lôgarit",["phuong trinh mu","bat phuong trinh mu","phuong trinh logarit","bat phuong trinh logarit"]]]],
      ["Quan hệ vuông góc trong không gian", ["vuong goc","khoang cach","the tich","nhi dien"], [[22,"Hai đường thẳng vuông góc"],[23,"Đường thẳng vuông góc với mặt phẳng"],[24,"Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng"],[25,"Hai mặt phẳng vuông góc",["nhi dien"]],[26,"Khoảng cách",["khoang cach"]],[27,"Thể tích",["the tich"]]]],
      ["Các quy tắc tính xác suất", ["xac suat","bien co"], [[28,"Biến cố hợp, biến cố giao, biến cố độc lập",["bien co doc lap"]],[29,"Công thức cộng xác suất"],[30,"Công thức nhân xác suất cho hai biến cố độc lập"]]],
      ["Đạo hàm", ["dao ham","tiep tuyen"], [[31,"Định nghĩa và ý nghĩa của đạo hàm",["tiep tuyen"]],[32,"Các quy tắc tính đạo hàm"],[33,"Đạo hàm cấp hai"]]]
    ],
    "12": [
      ["Ứng dụng đạo hàm để khảo sát và vẽ đồ thị của hàm số", ["ham so","dao ham","do thi ham so","khao sat ham so"], [[1,"Tính đơn điệu và cực trị của hàm số",["don dieu","cuc tri","dong bien","nghich bien"]],[2,"Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",["gtln","gtnn","gia tri lon nhat","gia tri nho nhat"]],[3,"Đường tiệm cận của đồ thị hàm số",["tiem can"]],[4,"Khảo sát sự biến thiên và vẽ đồ thị của hàm số",["khao sat ham so","khao sat su bien thien"]],[5,"Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn",["toi uu"]]]],
      ["Vectơ và hệ trục tọa độ trong không gian", ["vecto","vector","he truc toa do"], [[6,"Vectơ trong không gian"],[7,"Hệ trục tọa độ trong không gian",["he truc toa do"]],[8,"Biểu thức tọa độ của các phép toán vectơ"]]],
      ["Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm", ["phan tan","ghep nhom","thong ke"], [[9,"Khoảng biến thiên và khoảng tứ phân vị",["khoang bien thien","tu phan vi"]],[10,"Phương sai và độ lệch chuẩn",["phuong sai","do lech chuan"]]]],
      ["Nguyên hàm và tích phân", ["nguyen ham","tich phan"], [[11,"Nguyên hàm",["nguyen ham"]],[12,"Tích phân",["tich phan"]],[13,"Ứng dụng hình học của tích phân",["dien tich hinh phang","khoi tron xoay"]]]],
      ["Phương pháp tọa độ trong không gian", ["oxyz","toa do trong khong gian","phuong trinh mat phang","mat cau"], [[14,"Phương trình mặt phẳng",["phuong trinh mat phang"]],[15,"Phương trình đường thẳng trong không gian"],[16,"Công thức tính góc trong không gian"],[17,"Phương trình mặt cầu",["mat cau"]]]],
      ["Xác suất có điều kiện", ["xac suat","bayes"], [[18,"Xác suất có điều kiện"],[19,"Công thức xác suất toàn phần và công thức Bayes",["bayes","xac suat toan phan"]]]]
    ]
  };
  window.SGK_KNTT = SGK;
  /* TÊN GỌN hiển thị trên menu (vừa 1 dòng màn hình điện thoại). c: tên chương theo thứ tự; b: tên bài theo số bài, cách nhau dấu |
     Viết tắt quen dùng: PT, BPT, HPT, HHKG, CSC, CSN, HCN, GTLN, GTNN, // (song song), ⊥ (vuông góc). Tên đầy đủ (bảng SGK ở trên) vẫn dùng để xếp tài liệu. */
  const NGAN = {
    "6":  { c: ["Số tự nhiên","Tính chia hết","Số nguyên","Hình phẳng thực tiễn","Tính đối xứng","Phân số","Số thập phân","Hình học cơ bản","Thống kê – Xác suất"],
            b: "Tập hợp|Cách ghi số tự nhiên|Thứ tự số tự nhiên|Cộng, trừ số tự nhiên|Nhân, chia số tự nhiên|Luỹ thừa số mũ tự nhiên|Thứ tự thực hiện phép tính|Quan hệ chia hết|Dấu hiệu chia hết|Số nguyên tố|Ước chung – ƯCLN|Bội chung – BCNN|Tập hợp số nguyên|Cộng, trừ số nguyên|Quy tắc dấu ngoặc|Nhân số nguyên|Chia hết, ước và bội|Tam giác đều, vuông, lục giác|HCN, thoi, bình hành, thang cân|Chu vi, diện tích tứ giác|Hình có trục đối xứng|Hình có tâm đối xứng|Phân số bằng nhau|So sánh phân số, hỗn số|Cộng, trừ phân số|Nhân, chia phân số|Hai bài toán về phân số|Số thập phân|Tính toán số thập phân|Làm tròn, ước lượng|Tỉ số, tỉ số phần trăm|Điểm và đường thẳng|Điểm nằm giữa – Tia|Đoạn thẳng, độ dài|Trung điểm đoạn thẳng|Góc|Số đo góc|Thu thập dữ liệu|Bảng thống kê, biểu đồ tranh|Biểu đồ cột|Biểu đồ cột kép|Kết quả có thể, sự kiện|Xác suất thực nghiệm" },
    "7":  { c: ["Số hữu tỉ","Số thực","Góc, đường thẳng song song","Tam giác bằng nhau","Thống kê","Tỉ lệ thức, đại lượng tỉ lệ","Biểu thức đại số, đa thức","Biến cố, xác suất","Quan hệ trong tam giác","Hình khối thực tiễn"],
            b: "Tập hợp số hữu tỉ|Phép tính với số hữu tỉ|Luỹ thừa của số hữu tỉ|Thứ tự phép tính, chuyển vế|Thập phân vô hạn tuần hoàn|Số vô tỉ, căn bậc hai|Tập hợp số thực|Góc đặc biệt, tia phân giác|Dấu hiệu nhận biết //|Tiên đề Euclid, tính chất //|Định lí và chứng minh|Tổng ba góc tam giác|Tam giác bằng nhau (c.c.c)|Trường hợp c.g.c và g.c.g|Tam giác vuông bằng nhau|Tam giác cân, đường trung trực|Thu thập, phân loại dữ liệu|Biểu đồ hình quạt tròn|Biểu đồ đoạn thẳng|Tỉ lệ thức|Dãy tỉ số bằng nhau|Đại lượng tỉ lệ thuận|Đại lượng tỉ lệ nghịch|Biểu thức đại số|Đa thức một biến|Cộng, trừ đa thức một biến|Nhân đa thức một biến|Chia đa thức một biến|Làm quen với biến cố|Xác suất của biến cố|Góc và cạnh đối diện|Đường vuông góc, đường xiên|Bất đẳng thức tam giác|Trung tuyến, phân giác|Trung trực, đường cao|Hình hộp chữ nhật, lập phương|Hình lăng trụ đứng" },
    "8":  { c: ["Đa thức","Hằng đẳng thức","Tứ giác","Định lí Thalès","Thống kê","Phân thức đại số","PT & hàm số bậc nhất","Xác suất","Tam giác đồng dạng","Hình chóp đều"],
            b: "Đơn thức|Đa thức|Cộng, trừ đa thức|Nhân đa thức|Chia đa thức cho đơn thức|Hiệu 2 bình phương, (a ± b)²|Lập phương tổng, hiệu|Tổng, hiệu hai lập phương|Phân tích thành nhân tử|Tứ giác|Hình thang cân|Hình bình hành|Hình chữ nhật|Hình thoi, hình vuông|Định lí Thalès|Đường trung bình tam giác|Tính chất đường phân giác|Thu thập, phân loại dữ liệu|Biểu diễn dữ liệu|Phân tích số liệu qua biểu đồ|Phân thức đại số|Tính chất cơ bản phân thức|Cộng, trừ phân thức|Nhân, chia phân thức|PT bậc nhất một ẩn|Giải toán bằng cách lập PT|Hàm số và đồ thị|Hàm số bậc nhất, đồ thị|Hệ số góc đường thẳng|Kết quả có thể, thuận lợi|Tính xác suất bằng tỉ số|Xác suất thực nghiệm|Hai tam giác đồng dạng|Ba trường hợp đồng dạng|Định lí Pythagore|Đồng dạng tam giác vuông|Hình đồng dạng|Hình chóp tam giác đều|Hình chóp tứ giác đều" },
    "9":  { c: ["Hệ PT bậc nhất hai ẩn","PT, BPT bậc nhất một ẩn","Căn bậc hai, căn bậc ba","Hệ thức lượng","Đường tròn","y = ax², PT bậc hai","Thống kê","Xác suất","Nội tiếp, ngoại tiếp","Hình trụ, nón, cầu"],
            b: "Hệ PT bậc nhất hai ẩn|Giải hệ PT bậc nhất hai ẩn|Giải toán bằng cách lập hệ PT|PT quy về PT bậc nhất|Bất đẳng thức|BPT bậc nhất một ẩn|Căn bậc hai, căn thức bậc hai|Khai căn với phép nhân, chia|Rút gọn biểu thức chứa căn|Căn bậc ba, căn thức bậc ba|Tỉ số lượng giác góc nhọn|Hệ thức cạnh và góc|Mở đầu về đường tròn|Cung và dây|Độ dài cung, diện tích quạt|Đường thẳng và đường tròn|Vị trí hai đường tròn|Hàm số y = ax²|PT bậc hai một ẩn|Định lí Viète|Giải toán bằng cách lập PT|Bảng, biểu đồ tần số|Tần số tương đối|Tần số ghép nhóm|Phép thử, không gian mẫu|Xác suất của biến cố|Góc nội tiếp|Ngoại tiếp, nội tiếp tam giác|Tứ giác nội tiếp|Đa giác đều|Hình trụ, hình nón|Hình cầu" },
    "10": { c: ["Mệnh đề, tập hợp","BPT, hệ BPT bậc nhất hai ẩn","Hệ thức lượng tam giác","Vectơ","Thống kê","Hàm số, đồ thị","Tọa độ trong mặt phẳng","Đại số tổ hợp","Xác suất cổ điển"],
            b: "Mệnh đề|Tập hợp và các phép toán|BPT bậc nhất hai ẩn|Hệ BPT bậc nhất hai ẩn|Giá trị lượng giác 0°–180°|Hệ thức lượng tam giác|Khái niệm vectơ|Tổng và hiệu hai vectơ|Tích vectơ với một số|Tọa độ của vectơ|Tích vô hướng hai vectơ|Số gần đúng, sai số|Đo xu thế trung tâm|Đo độ phân tán|Hàm số|Hàm số bậc hai|Dấu tam thức bậc hai|PT quy về PT bậc hai|Phương trình đường thẳng|Vị trí, góc, khoảng cách|Phương trình đường tròn|Ba đường conic|Quy tắc đếm|Hoán vị, chỉnh hợp, tổ hợp|Nhị thức Newton|Biến cố, xác suất cổ điển|Thực hành tính xác suất" },
    "11": { c: ["Lượng giác","Dãy số, CSC, CSN","Thống kê ghép nhóm","HHKG: quan hệ song song","Giới hạn, hàm số liên tục","Mũ và lôgarit","HHKG: quan hệ vuông góc","Quy tắc tính xác suất","Đạo hàm"],
            b: "Giá trị lượng giác của góc|Công thức lượng giác|Hàm số lượng giác|PT lượng giác cơ bản|Dãy số|Cấp số cộng|Cấp số nhân|Mẫu số liệu ghép nhóm|Đo xu thế trung tâm|Đường thẳng, mặt phẳng|Hai đường thẳng song song|Đường thẳng // mặt phẳng|Hai mặt phẳng song song|Phép chiếu song song|Giới hạn dãy số|Giới hạn hàm số|Hàm số liên tục|Luỹ thừa số mũ thực|Lôgarit|Hàm số mũ, hàm số lôgarit|PT, BPT mũ và lôgarit|Hai đường thẳng vuông góc|Đường thẳng ⊥ mặt phẳng|Chiếu vuông góc, góc ĐT–MP|Hai mặt phẳng vuông góc|Khoảng cách|Thể tích|Biến cố hợp, giao, độc lập|Công thức cộng xác suất|Công thức nhân xác suất|Định nghĩa, ý nghĩa đạo hàm|Quy tắc tính đạo hàm|Đạo hàm cấp hai" },
    "12": { c: ["Ứng dụng đạo hàm","Vectơ – tọa độ Oxyz","Thống kê: độ phân tán","Nguyên hàm, tích phân","Phương pháp tọa độ Oxyz","Xác suất có điều kiện"],
            b: "Đơn điệu và cực trị|GTLN – GTNN|Đường tiệm cận|Khảo sát, vẽ đồ thị hàm số|Ứng dụng thực tiễn|Vectơ trong không gian|Hệ trục tọa độ Oxyz|Biểu thức tọa độ vectơ|Khoảng biến thiên, tứ phân vị|Phương sai, độ lệch chuẩn|Nguyên hàm|Tích phân|Ứng dụng hình học tích phân|Phương trình mặt phẳng|Phương trình đường thẳng|Công thức tính góc|Phương trình mặt cầu|Xác suất có điều kiện|Xác suất toàn phần, Bayes" }
  };
  Object.values(NGAN).forEach(o => { o.b = ["", ...o.b.split("|")]; });
  const nganChuong = (L, c) => (NGAN[L] && NGAN[L].c[c - 1]) || (SGK[L] && SGK[L][c - 1] && SGK[L][c - 1][0]) || "";
  const nganBai = (L, b) => (NGAN[L] && NGAN[L].b[b]) || "";
  const LA_MA = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const IS_HOME = /^\/(index\.html)?$/.test(location.pathname);
  const urlTL = (lop, muc) => "/?lop=" + lop + (muc ? "&muc=" + encodeURIComponent(muc) : "") + "#tai-lieu";
  const urlLD = (lop, ld, them) => "/?ld=" + lop + (ld ? "&muc=" + encodeURIComponent(ld) : "") + (them || "") + "#luyen-de";
  const ICO_BOOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z"/><path d="M8 7h8"/></svg>';
  const ICO_HOME = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 12h3v8h6v-5h2v5h6v-8h3z"/></svg>';
  const ICO_PEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';

  const css = `
section[id]{scroll-margin-top:118px}
.mlop{background:#23272e;border-top:1px solid rgba(212,175,55,.45);position:relative;z-index:60;font-family:inherit}
@media (max-width:980px){.mlop{z-index:45}}
.mlop .ml-in{max-width:1200px;margin:0 auto;display:flex;align-items:stretch;padding:0 12px}
.mlop .ml-it{position:relative}
.mlop .ml-top{display:flex;align-items:center;gap:7px;height:48px;padding:0 15px;color:#fff;font-weight:700;font-size:15px;letter-spacing:.2px;text-transform:uppercase;white-space:nowrap;cursor:pointer;background:none;border:0;border-right:1px solid rgba(255,255,255,.07);text-decoration:none;font-family:inherit;-webkit-tap-highlight-color:transparent}
.mlop .ml-top svg{width:17px;height:17px;flex:none}
.mlop .ml-top .car{width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;border-top:5px solid currentColor;margin-left:2px;opacity:.85}
.mlop .ml-it:hover>.ml-top,.mlop .ml-it.open>.ml-top,.mlop .ml-it.cur>.ml-top{background:#d64045;color:#fff}
.mlop .ml-top.home{padding:0 16px}
.mlop .ml-top.ld{color:#f1d27a}
.mlop .ml-dd,.mlop .ml-panel{display:none;background:#2b2f36;box-shadow:0 14px 34px rgba(0,0,0,.35);padding:6px 0;border-top:3px solid #d64045}
.mlop .ml-dd{position:absolute;left:0;top:100%;min-width:290px}
.mlop .ml-it:hover>.ml-dd,.mlop .ml-it.open>.ml-dd{display:block}
/* bản 351: danh sách dài (màn hình thấp) → lăn chuột / vuốt trong danh sách; menu con đặt cố định cạnh dòng nên không bị cắt */
.mlop .ml-dd{overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#d64045 #2b2f36}
.mlop .ml-dd::-webkit-scrollbar{width:8px}.mlop .ml-dd::-webkit-scrollbar-thumb{background:#d64045;border-radius:8px}.mlop .ml-dd::-webkit-scrollbar-track{background:#2b2f36}
.mlop .ml-row{position:relative}
.mlop .ml-row:hover,.mlop .ml-row.open{z-index:4}
.mlop .ml-fly{z-index:5}
.mlop .ml-row>a,.mlop .ml-row>span{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 20px;color:#f2f4f7;font-weight:600;font-size:14.5px;text-transform:uppercase;text-decoration:none;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}
.mlop .ml-row>a:hover,.mlop .ml-row:hover>span,.mlop .ml-row.open>span{background:#383d46;color:#f1d27a}
.mlop .ml-row .arr{font-size:12px;opacity:.75;font-style:normal;transition:transform .15s}
.mlop .ml-fly{display:none;position:absolute;left:100%;top:-6px;min-width:230px;background:#33373f;box-shadow:0 14px 34px rgba(0,0,0,.35);padding:6px 0;border-left:3px solid #f1d27a}
.mlop .ml-row:hover>.ml-fly,.mlop .ml-row.open>.ml-fly{display:block}
.mlop .ml-fly a{display:flex;align-items:center;gap:10px;padding:11px 18px;color:#fff;font-weight:600;font-size:14.5px;text-decoration:none;white-space:nowrap}
.mlop .ml-fly a small{display:block;font-weight:400;font-size:12px;color:#b9c0cc;text-transform:none}
.mlop .ml-fly a:hover{background:#d64045}
.mlop .ml-fly a .e{font-size:18px}
.mlop .ml-fly.ml-sub{min-width:330px;padding:6px 0}
.mlop .ml-fly.ml-sub>.ml-row>span{font-size:14px}
.mlop .ml-fly.ml-ch{width:max-content;min-width:250px;max-width:340px;padding:4px 0 6px}
.mlop .ml-ch>.ml-row>span,.mlop .ml-ch>.ml-row>a{text-transform:none;white-space:normal;font-size:14px;line-height:1.38;padding:9px 16px 9px 18px;font-weight:600}
.mlop .ml-ch>.ml-row.ml-all>span,.mlop .ml-ch>.ml-row.ml-all>a{color:#f1d27a;border-bottom:1px solid rgba(255,255,255,.07)}
.mlop .ml-ch .ml-sgk{padding:6px 18px 6px;font-size:11.5px;font-weight:700;letter-spacing:.05em;color:#9fb0c6;text-transform:uppercase}
.mlop .ml-ch>.ml-row>a:hover{background:#d64045;color:#fff}
.mlop .ml-fly.flip{left:auto;right:100%;border-left:0;border-right:3px solid #f1d27a}
.mlop .ml-dd.flip{left:auto;right:0}
.mlop .ml-ph{display:none}
#docs,#info,#ldSubs,#ldList{scroll-margin-top:136px}
/* màn hình laptop thấp: thu gọn dòng menu để cả danh sách mục nằm trọn trong màn hình */
@media (min-width:981px) and (max-height:780px){.mlop .ml-row>a,.mlop .ml-row>span{padding-top:8px;padding-bottom:8px;font-size:14px}.mlop .ml-ch>.ml-row>span,.mlop .ml-ch>.ml-row>a{padding-top:7px;padding-bottom:7px}.mlop .ml-fly a{padding-top:8px;padding-bottom:8px}}
@media (min-width:981px) and (max-height:640px){.mlop .ml-row>a,.mlop .ml-row>span{padding-top:5px;padding-bottom:5px;font-size:13.5px}.mlop .ml-ch>.ml-row>span,.mlop .ml-ch>.ml-row>a{padding-top:5px;padding-bottom:5px;font-size:13.5px}}
@media (max-width:420px){.mlop .ml-top svg{display:none}.mlop .ml-top{font-size:12.5px;gap:3px}}
@media (max-width:350px){.mlop .ml-fly.ml-sub{padding-left:6px!important}.mlop .ml-ch>.ml-row>span,.mlop .ml-ch>.ml-row>a{font-size:12.5px!important;padding-left:8px!important;padding-right:8px!important}.mlop .ml-row .arr{font-size:10px}}
.mlop .cnt{font-weight:500;font-size:12.5px;color:#f1d27a;text-transform:none;margin-left:6px;white-space:nowrap}
.mlop .cnt.zero{color:#8b93a1}
.mlop .ml-row>span .lb,.mlop .ml-row>a .lb{display:flex;align-items:baseline;flex-wrap:wrap;gap:0 2px}
.mlop .ml-fly a b.cnt{display:inline}
/* ---------- ĐIỆN THOẠI / MÁY TÍNH BẢNG NHỎ: chạm để mở, bảng mục hiện ngay dưới thanh lớp ---------- */
@media (max-width:980px){
  .mlop .ml-in{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));padding:0;max-width:none}
  .mlop .ml-it.home-it{display:none}
  .mlop .ml-top{height:42px;padding:0 4px;font-size:13px;justify-content:center;gap:5px;border-bottom:1px solid rgba(255,255,255,.07);width:100%}
  .mlop .ml-top svg{width:14px;height:14px}
  .mlop .ml-top.ld .t2{display:none}
  #docs,#info,#ldSubs,#ldList{scroll-margin-top:84px}
  .mlop .ml-it:hover>.ml-top{background:none}
  .mlop .ml-it.cur>.ml-top{background:#d64045}
  .mlop .ml-in .ml-dd,.mlop .ml-it:hover>.ml-dd,.mlop .ml-it.open>.ml-dd{display:none!important}
  .mlop .ml-panel{position:absolute;left:0;right:0;top:100%;max-height:72vh;overflow-y:auto;-webkit-overflow-scrolling:touch;z-index:70}
  .mlop .ml-panel.open{display:block}
  .mlop .ml-ph{display:flex;align-items:center;justify-content:space-between;padding:8px 16px 8px 20px;color:#f1d27a;font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,.08)}
  .mlop .ml-ph button{background:none;border:1px solid rgba(241,210,122,.5);color:#f1d27a;border-radius:8px;width:34px;height:30px;font-size:18px;cursor:pointer}
  .mlop .ml-row>a,.mlop .ml-row>span{padding:13px 20px;white-space:normal}
  .mlop .ml-row:hover>span{background:none;color:#f2f4f7}
  .mlop .ml-row.open>span{background:#383d46;color:#f1d27a}
  .mlop .ml-row.open .arr{transform:rotate(90deg)}
  .mlop .ml-fly,.mlop .ml-row:hover>.ml-fly{display:none;position:static;border-left:0;border-top:1px dashed rgba(241,210,122,.4);box-shadow:none;padding:0 0 4px 14px;background:#30343b;min-width:0}
  .mlop .ml-row.open>.ml-fly{display:block}
  .mlop .ml-fly a{white-space:normal;padding:12px 16px}
  .mlop .ml-fly.ml-sub{min-width:0;padding:0 0 4px 10px}
  .mlop .ml-fly.ml-sub>.ml-row>span{padding:12px 16px 12px 12px;font-size:13.5px}
  .mlop .ml-fly.ml-ch{width:auto;max-width:none;min-width:0}
  .mlop .ml-ch>.ml-row>span,.mlop .ml-ch>.ml-row>a{padding:11px 14px 11px 12px;font-size:13.5px}
  .mlop .ml-ch .ml-sgk{padding:8px 12px 4px}
}`;


  /* ================= ĐẾM SỐ ĐỀ / TÀI LIỆU CHO TỪNG MỤC (21/11/2026) =================
     Trang chủ: trang tự gọi window.capNhatSoLuongMenu(taiLieu, deOnline) sau khi tải dữ liệu.
     Trang khác: dùng số đếm đã lưu trên máy (từ lần vào trang chủ); chưa có thì tự tải khi mở menu. */
  const CSV_TL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=778906149&single=true&output=csv";
  const CSV_LD = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=1306420250&single=true&output=csv";
  const nrm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
  // Xếp tài liệu vào mục (dựa vào tên + cột Chuyên đề + cột Loại) – trang chủ cũng dùng hàm này
  /* NHÃN MỤC ở cột "Chuyên đề" (Google Sheet, ô chọn thả xuống – 22/11/2026). Nhãn chuẩn:
       ĐỀ THI CHÍNH THỨC · ĐỀ MINH HỌA, THAM KHẢO · ĐỀ THI THỬ · ĐỀ KHẢO SÁT · ĐỀ GIỮA KÌ 1 · ĐỀ HỌC KÌ 1 · ĐỀ GIỮA KÌ 2 · ĐỀ HỌC KÌ 2
       CHUYÊN ĐỀ · ĐỀ TỔNG ÔN CHƯƠNG · ĐỀ CƯƠNG · VẬN DỤNG CAO · ĐỀ HSA · ĐỀ TSA · ĐỀ SPT · ĐỀ V-ACT · ĐỀ THI VÀO 6
       ĐỀ CHÍNH THỨC CHUYÊN VÒNG 1 · ĐỀ CHÍNH THỨC CHUYÊN VÒNG 2 · ĐỀ CHÍNH THỨC CHUYÊN SGD · ĐỀ THI THỬ CHUYÊN · CHUYÊN ĐỀ LUYỆN THI CHUYÊN
       ĐỀ HSG QUỐC GIA · ĐỀ HSG CẤP TỈNH · ĐỀ HSG CẤP CỤM · ĐỀ HSG CẤP TRƯỜNG · TÀI LIỆU ÔN HSG
     Nhãn khác (ĐỀ THI, VECTO, Nguyên hàm…) hoặc để trống → web tự đoán theo tên tài liệu như trước. */
  const NHAN_MUC = ["ĐỀ THI CHÍNH THỨC","ĐỀ MINH HỌA, THAM KHẢO","ĐỀ THI THỬ","ĐỀ KHẢO SÁT","ĐỀ GIỮA KÌ 1","ĐỀ HỌC KÌ 1","ĐỀ GIỮA KÌ 2","ĐỀ HỌC KÌ 2",
    "CHUYÊN ĐỀ","ĐỀ TỔNG ÔN CHƯƠNG","ĐỀ CƯƠNG","VẬN DỤNG CAO","ĐỀ HSA","ĐỀ TSA","ĐỀ SPT","ĐỀ V-ACT","ĐỀ THI VÀO 6",
    "ĐỀ CHÍNH THỨC CHUYÊN VÒNG 1","ĐỀ CHÍNH THỨC CHUYÊN VÒNG 2","ĐỀ CHÍNH THỨC CHUYÊN SGD","ĐỀ THI THỬ CHUYÊN","CHUYÊN ĐỀ LUYỆN THI CHUYÊN",
    "ĐỀ HSG QUỐC GIA","ĐỀ HSG CẤP TỈNH","ĐỀ HSG CẤP CỤM","ĐỀ HSG CẤP TRƯỜNG","TÀI LIỆU ÔN HSG"];
  window.NHAN_MUC = NHAN_MUC;
  function mucTuNhan(nhan, L, ten){
    const n = " " + nrm(nhan).replace(/[^a-z0-9]+/g, " ").trim() + " ";
    if (n.trim() === "") return null;
    if (/^ de cuong /.test(n)) return ["decuong"];
    if (/ tai lieu (on )?hsg | tai lieu (on )?hoc sinh gioi /.test(n)) return ["tlhsg"];
    if (/ hsg | hoc sinh gioi /.test(n)) {
      let c = / quoc gia /.test(n) ? "qg" : / tinh | thanh pho /.test(n) ? "tinh" : / cum /.test(n) ? "cum" : / truong /.test(n) ? "truong" : capHSG(ten + " " + nhan, L);
      if (c === "qg" && L !== "12") c = "tinh";
      return ["hsg", "hsg:" + c];
    }
    if (/ chinh thuc chuyen | chuyen vong | chuyen sgd /.test(n)) return ["chuyenct", "chuyenct:" + (/ vong (1|i) | dieu kien /.test(n) ? "v1" : / vong (2|ii) /.test(n) ? "v2" : "sgd")];
    if (/ thi thu chuyen /.test(n)) return ["chuyentt"];
    if (/ luyen thi chuyen /.test(n)) return ["cdchuyen"];
    if (/ vao (lop )?6 /.test(n)) return ["vao6"];
    if (/ minh hoa | tham khao /.test(n)) return ["minhhoa"];
    if (/ chinh thuc /.test(n)) return [L === "9" ? "vao10ct" : "tnct"];
    if (/ thi thu /.test(n)) return ["thithu"];
    if (/ khao sat | kscl /.test(n)) return ["khaosat"];
    if (/ giua (hoc )?(ki|ky) (1|i) | ghk ?(1|i) /.test(n)) return ["ghk1"];
    if (/ giua (hoc )?(ki|ky) (2|ii) | ghk ?(2|ii) /.test(n)) return ["ghk2"];
    if (/ (hoc|cuoi) (ki|ky) (1|i) | hk ?(1|i) /.test(n)) return ["hk1"];
    if (/ (hoc|cuoi) (ki|ky) (2|ii) | hk ?(2|ii) /.test(n)) return ["hk2"];
    const dg = n.match(/^ de (hsa|tsa|spt|v ?act) $/); if (dg) return [dg[1].replace(" ", "")];
    if (/ tong on /.test(n)) return ["tongon"];
    if (/^ (van dung cao|vdc|chuyen de vdc) /.test(n)) return ["vdc"];
    if (/^ chuyen de( theo .*)? $/.test(n)) return ["chuyende"];
    return null;
  }
  window.mucTuNhan = mucTuNhan;
  // Từ nhãn → các mục: thêm chương/bài SGK cho chuyên đề, tổng ôn; thêm "VDC" nếu tên ghi chinh phục 9, 10 / VDC
  function themTuNhan(k, ten, cd, lop){
    const s = new Set(k), t = " " + nrm(ten).replace(/[^a-z0-9]+/g, " ") + " ";
    if (!s.has("vdc") && / vdc | van dung cao | 9 5 | diem 9 | diem 10 | chinh phuc | nang cao /.test(t)) s.add("vdc");
    if (s.has("tongon") || s.has("chuyende")) {
      const r = phanChuong(ten + " " + cd, lop, s.has("chuyende"));
      if (s.has("tongon")) r.ch.forEach(c => s.add("to:c" + c));
      if (s.has("chuyende")) { r.ch.forEach(c => s.add("cd:c" + c)); r.bai.forEach(b => s.add("cd:b" + b)); }
    }
    return [...s];
  }
  // Đề minh họa / tham khảo CỦA BỘ (lớp 12) hoặc CỦA SỞ thi vào 10 (lớp 9)
  function deMinhHoa(text, L){
    const t = " " + nrm(text).replace(/[^a-z0-9]+/g, " ") + " ";
    if (!/ minh hoa | tham khao | de mau /.test(t)) return false;
    if (/ thi thu | phat trien | tuong tu | theo (de|cau truc|form) | bam sat | du doan | luyen | on tap | de so | ghk | hk ?\d | hki | hoc (ki|ky) | giua (ki|ky) | chuyen /.test(t)) return false;
    if (L === "12") return / tn ?thpt | tot nghiep | thpt ?qg | thpt quoc gia | bo gd | bgd | bo giao duc /.test(t);
    if (L === "9") return / tuyen sinh | vao (lop )?10 | so gd | sgd | so giao duc /.test(t);
    return false;
  }
  window.deMinhHoa = deMinhHoa;
  // Đề thi vào lớp 6 (chất lượng cao…) – xếp ở Toán 6
  const laVao6 = text => / vao (lop )?6 | clc | chat luong cao | tuyen sinh (lop )?6 | dau vao lop 6 /.test(" " + nrm(text).replace(/[^a-z0-9]+/g, " ") + " ");
  // bản 211: lớp 4 có ba môn – tài liệu/đề có chữ "tiếng việt" vào mục tv4, "tiếng anh" vào mục ta4
  function monLop4(s){ const t = nrm(s); return /tieng viet|\bvan\b/.test(t) ? "tv4" : /tieng anh|english/.test(t) ? "ta4" : ""; }
  function phanMucTaiLieu(ten, cd, loai, lop){
    if (lopSo(lop) === "4") { const m4 = monLop4(ten + " " + cd); if (m4) return [m4]; }
    const L0 = lopSo(lop), nh = mucTuNhan(cd, L0, ten); if (nh) return themTuNhan(nh, ten, cd, lop);
    const chuyen = phanChuyen(ten, cd, loai, lop); if (chuyen) return chuyen;
    if (L0 === "6" && laVao6(ten + " " + cd)) return ["vao6"];
    const t = " " + nrm(ten + " " + cd).replace(/[^a-z0-9]+/g, " ") + " ", L = nrm(loai), k = new Set();
    const hsg = / hsg | hoc sinh gioi | doi tuyen | olympic /.test(t), dc = / de cuong /.test(t);
    if (hsg) { if (/ tai lieu | chuyen de | boi duong | ly thuyet /.test(t) || /ly thuyet|bai tap/.test(L)) k.add("tlhsg"); else { k.add("hsg"); k.add("hsg:" + capHSG(ten + " " + cd, lopSo(lop))); } }
    if (dc) k.add("decuong");
    if (!dc && !hsg) {
      const g1 = / giua (hoc )?(ki|ky|hk) ?(1|i) | ghk ?(1|i) | giua hki /.test(t), g2 = / giua (hoc )?(ki|ky|hk) ?(2|ii) | ghk ?(2|ii) | giua hkii /.test(t);
      if (g1) k.add("ghk1"); if (g2) k.add("ghk2");
      if (!g1 && / (hoc|cuoi) (ki|ky) ?(1|i) | hk ?(1|i) | hki | cuoi hk ?1 /.test(t)) k.add("hk1");
      if (!g2 && / (hoc|cuoi) (ki|ky) ?(2|ii) | hk ?(2|ii) | hkii | cuoi hk ?2 /.test(t)) k.add("hk2");
      const ct = deChinhThuc(ten + " " + cd);
      if (ct) k.add(ct);
      else if (deMinhHoa(ten + " " + cd, L0)) k.add("minhhoa");
      else if (/ thi thu | tn ?thpt | tot nghiep | tuyen sinh | vao (lop )?10 | thpt ?qg /.test(t)) k.add("thithu");
      if (/ khao sat | kscl | dau nam | chat luong /.test(t)) k.add("khaosat");
    }
    const vdc = / vdc | van dung cao | 9 5 | diem 9 | diem 10 | chinh phuc | nang cao /.test(t);
    if (vdc) k.add("vdc");
    if (!dc && / tong on | on tap chuong | theo chuong | kiem tra chuong | de chuong /.test(t) && !k.has("thithu") && !k.has("tnct") && !k.has("vao10ct") && !k.has("minhhoa")) k.add("tongon");
    if (!vdc && !k.has("tlhsg") && (/ly thuyet|bai tap/.test(L) || / chuyen de | theo bai | phieu /.test(t))) k.add("chuyende");
    const dg = dgnlDe(ten + " " + cd); if (dg) { k.add(dg); k.delete("thithu"); k.delete("khaosat"); }
    // Chương / bài SGK KNTT: "to:c4" (đề tổng ôn chương IV), "cd:c4" (chuyên đề chương IV), "cd:b9" (chuyên đề Bài 9)
    if (k.has("tongon") || k.has("chuyende")) {
      const r = phanChuong(ten + " " + cd, lop, k.has("chuyende"));
      if (k.has("tongon")) r.ch.forEach(c => k.add("to:c" + c));
      if (k.has("chuyende")) { r.ch.forEach(c => k.add("cd:c" + c)); r.bai.forEach(b => k.add("cd:b" + b)); }
    }
    return [...k];
  }
  window.phanMucTaiLieu = phanMucTaiLieu;
  /* Thi vào 10 CHUYÊN (lớp 9, 22/11/2026) → ["chuyenct","chuyenct:v1|v2|sgd"] | ["chuyentt"] | ["cdchuyen"] | null
     - Chuyên đề luyện thi chuyên: tên/cột Chuyên đề có "chuyên đề", "tài liệu", "bồi dưỡng", "phân dạng"… hoặc Loại = Lý thuyết/Bài tập
     - Đề thi thử chuyên: có "thi thử", "tham khảo", "minh họa", "dự đoán", "khảo sát", "luyện thi", "đề số"… (không ghi "chính thức")
     - Còn lại là Đề chính thức chuyên, chia vòng:
         ghi rõ "Vòng 1"/"điều kiện"/"toán chung" ở cột Chuyên đề → Vòng 1; "Vòng 2"/"chuyên Toán" → Vòng 2; "SGD"/"Sở GD" → Chuyên SGD
         không ghi ở cột Chuyên đề: có "Sở GD"/"SGD" → Chuyên SGD; trường chuyên ĐH (KHTN, ĐHSP, ĐHQG, PTNK, ĐH Vinh…) → Vòng 1 nếu có
         "vòng 1"/"điều kiện"/"toán chung", ngược lại Vòng 2; các trường chuyên của tỉnh, thành phố → Chuyên SGD */
  function phanChuyen(ten, cd, loai, lop){
    if (lopSo(lop) !== "9") return null;
    const kd = s => (" " + nrm(s).replace(/[^a-z0-9]+/g, " ") + " ").replace(/ chuyen de /g, " cdx ");
    const t = kd(ten + " " + cd), c = kd(cd), L = nrm(loai);
    if (/ hsg | hoc sinh gioi | doi tuyen | olympic /.test(t) || !/ chuyen /.test(t)) return null;
    if (!/ tuyen sinh | vao (lop )?10 | thi vao | lop 10 | vao chuyen | thi chuyen | luyen thi | on thi | vong (1|2|i|ii) | chuyen toan | toan chuyen | dieu kien | toan chung /.test(t)) return null;
    if (/ cdx | tai lieu | boi duong | ly thuyet | phan dang | bai tap /.test(t) || /ly thuyet|bai tap/.test(L)) return ["cdchuyen"];
    if (/ thi thu | tham khao | minh hoa | du doan | khao sat | kscl | de xuat | luyen thi | on thi | tu luyen | tuong tu | phat trien | de so /.test(t) && !/ chinh thuc /.test(t)) return ["chuyentt"];
    const V1 = / vong (1|i) | dieu kien | toan chung | de chung | mon chung /, V2 = / vong (2|ii) | chuyen toan | toan chuyen /, SGD = / so gd | sgd | so giao duc /;
    let v = SGD.test(c) ? "sgd" : V1.test(c) ? "v1" : V2.test(c) ? "v2" : "";
    if (!v) {
      if (SGD.test(t)) v = "sgd";
      else if (/ khtn | khoa hoc tu nhien | dhsp | su pham | dhqg | dai hoc | ptnk | nang khieu | khxh | dh vinh | dhkh | ngoai ngu | chuyen dh | dh /.test(t)) v = V1.test(t) ? "v1" : "v2";
      else v = "sgd";
    }
    return ["chuyenct", "chuyenct:" + v];
  }
  window.phanChuyen = phanChuyen;
  // Đề thi CHÍNH THỨC (22/11/2026): "tnct" = đề TN THPT chính thức (Bộ GD&ĐT), "vao10ct" = đề tuyển sinh vào 10 chính thức (Sở GD&ĐT)
  function deChinhThuc(text){
    const t = " " + nrm(text).replace(/[^a-z0-9]+/g, " ") + " ";
    if (/ thi thu | tham khao | minh hoa | du doan | khao sat | kscl | on tap | on luyen | luyen thi | tuong tu | phat trien /.test(t) && !/ chinh thuc /.test(t)) return "";
    const ct = / chinh thuc /.test(t);
    if (/ tn ?thpt | tot nghiep | thpt ?qg | thpt quoc gia /.test(t) && (ct || / bo gd | bgd | bo giao duc /.test(t))) return "tnct";
    if (/ tuyen sinh | vao (lop )?10 /.test(t) && (ct || / so gd | sgd | so giao duc /.test(t))) return "vao10ct";
    return "";
  }
  window.deChinhThuc = deChinhThuc;
  // Đề đánh giá năng lực / tư duy: "hsa" | "tsa" | "spt" | "vact" | "" (theo tên đề / tài liệu)
  function dgnlDe(text){
    const t = " " + nrm(text).replace(/[^a-z0-9]+/g, " ") + " ", dg = / dgnl | danh gia nang luc /.test(t);
    if (/ tsa | danh gia tu duy | dgtd /.test(t)) return "tsa";
    if (/ spt /.test(t) || (dg && / su pham | dhsp | sp /.test(t))) return "spt";
    if (/ v ?act /.test(t) || (dg && / hcm | ho chi minh | tphcm /.test(t))) return "vact";
    if (/ hsa /.test(t) || (dg && / ha noi | hn | dhqghn | dhqg /.test(t))) return "hsa";
    return "";
  }
  window.dgnlDe = dgnlDe;
  // Cấp thi của đề HSG: qg (quốc gia) / tinh (tỉnh, thành phố) / cum (cụm) / truong (trường)
  function capHSG(text, lop){
    const t = " " + nrm(text).replace(/[^a-z0-9]+/g, " ") + " ";
    let c = "";
    if (/ cap truong /.test(t)) c = "truong";
    else if (/ quoc gia | hsgqg | vmo | imo | tst | chon doi tuyen | doi tuyen | olympic /.test(t)) c = "qg";
    else if (/ cap tinh | cap thanh pho | so gd | so giao duc | sgd | hsg tinh | hsg thanh pho | hsg tp | hoc sinh gioi tinh | hoc sinh gioi thanh pho | tinh | thanh pho /.test(t)) c = "tinh";
    else if (/ cap cum | cum truong | cum | cap huyen | cap quan | cap thi xa | hsg huyen | hsg quan | lien truong /.test(t)) c = "cum";
    else if (/ truong | thpt | thcs | chuyen /.test(t)) c = "truong";
    else c = "tinh";
    if (c === "qg" && String(lop) !== "12") c = "tinh"; // lớp 6–11: đề chọn đội tuyển xếp vào cấp tỉnh
    return c;
  }
  window.capHSG = capHSG;

  /* ---------- Xếp tài liệu / đề vào CHƯƠNG, BÀI của SGK KNTT (theo tên file + cột Chuyên đề) ----------
     Ưu tiên khớp tên bài, tên chương, từ khoá (cụm dài thắng cụm ngắn: "phân tích đa thức thành nhân tử" → Bài 9 chứ không phải chương Đa thức).
     Không khớp chữ nào thì mới dùng số ghi trong tên: "Chương 4", "Bài 15", mã "B15_C6". */
  const IDX = {};
  const khongDau = s => " " + nrm(s).replace(/[^a-z0-9]+/g, " ").trim() + " ";
  function chiMuc(L){
    if (IDX[L]) return IDX[L];
    const ds = SGK[L]; if (!ds) return null;
    const pats = [], baiCh = {};
    const add = (s, c, b) => { const p = khongDau(s); if (p.trim().length >= 2) pats.push({ p, c, b }); };
    ds.forEach((ch, i) => {
      const c = i + 1;
      add(ch[0], c, 0); ch[0].split(/\.\s+/).forEach(s => add(s, c, 0)); (ch[1] || []).forEach(s => add(s, c, 0));
      ch[2].forEach(([n, t, kw]) => {
        baiCh[n] = c;
        // tên bài và từng vế của tên bài (bỏ vế 1 chữ như "Lôgarit" để tài liệu cả chương không bị gán nhầm vào 1 bài)
        [t, ...t.split(/\.\s+|,\s+/)].forEach(s => { if (khongDau(s).trim().split(" ").length >= 2) add(s, c, n); });
        (kw || []).forEach(s => add(s, c, n));
        const ng = nganBai(L, n); if (ng && khongDau(ng).trim().split(" ").length >= 2) add(ng, c, n);
      });
      const ngc = nganChuong(L, c); if (khongDau(ngc).trim().split(" ").length >= 2) add(ngc, c, 0);
    });
    return IDX[L] = { pats, baiCh, nCh: ds.length };
  }
  function phanChuong(text, lop, choSoBai){
    const out = { ch: [], bai: [] }, ix = chiMuc(lopSo(lop)); if (!ix) return out;
    const t = khongDau(text), hits = [];
    ix.pats.forEach(m => { let i = t.indexOf(m.p); while (i >= 0) { hits.push({ s: i, e: i + m.p.length, c: m.c, b: m.b }); i = t.indexOf(m.p, i + 1); } });
    const ch = new Set(), bai = new Set();
    hits.filter(h => !hits.some(o => o.s <= h.s && o.e >= h.e && (o.e - o.s) > (h.e - h.s))).forEach(h => { ch.add(h.c); if (h.b) bai.add(h.b); });
    if (!ch.size) {
      const LM = { i:1, ii:2, iii:3, iv:4, v:5, vi:6, vii:7, viii:8, ix:9, x:10 };
      const mc = t.match(/ chuong (\d{1,2}|i|ii|iii|iv|v|vi|vii|viii|ix|x) /), mC = t.match(/ c(\d{1,2}) /), mB = t.match(/ b(\d{1,2}) /);
      let c = mc ? (+mc[1] || LM[mc[1]]) : 0, b = 0;
      if (mC && mB) { if (!c) c = +mC[1]; b = +mB[1]; }
      else if (choSoBai) { const mb = t.match(/ bai (\d{1,2}) /); if (mb) b = +mb[1]; }
      if (c > ix.nCh) c = 0;
      if (b && (!ix.baiCh[b] || (c && ix.baiCh[b] !== c))) b = 0;
      if (b) { bai.add(b); ch.add(ix.baiCh[b]); } else if (c) ch.add(c);
    }
    out.ch = [...ch].sort((a, b) => a - b); out.bai = [...bai].sort((a, b) => a - b);
    return out;
  }
  window.phanChuong = phanChuong;
  const tenChuong = (L, c) => { const x = SGK[L] && SGK[L][c - 1]; return x ? "Chương " + LA_MA[c] + ". " + x[0] : ""; };
  const tenBai = (L, b) => { for (const x of SGK[L] || []) for (const y of x[2]) if (y[0] === b) return "Bài " + b + ". " + y[1]; return ""; };
  // Tên hiển thị của mục chương/bài: "to:c4" → "Đề tổng ôn · Chương IV. Vectơ"; "cd:b9" → "Chuyên đề · Bài 9. …"
  window.tenMucSGK = function(lop, muc){
    const mc = String(muc || "").match(/^chuyenct:(v1|v2|sgd)$/); if (mc) return "Đề chính thức chuyên · " + CAP_CHUYEN[mc[1]];
    for (const g of (MENU_LOP[lopSo(lop)] || []).filter(x => x.grp)) { const c = g.grp.find(x => x.muc === muc); if (c) return g.t + " · " + c.t; }
    const L = lopSo(lop), m = String(muc || "").match(/^(to|cd):([cb])(\d+)$/); if (!m) return "";
    const ten = m[2] === "c" ? tenChuong(L, +m[3]) : tenBai(L, +m[3]);
    return ten ? (m[1] === "to" ? "Đề tổng ôn · " : "Chuyên đề · ") + ten : "";
  };
  window.tenChuongSGK = (lop, c) => tenChuong(lopSo(lop), +c);
  window.SGK_KNTT = SGK;      // bản 203: App HS VIP dựng Chương → Bài giống thẻ TOÁN
  // Xếp đề online vào mục (giống trang chủ): thi thử, ghk1, hk1, ghk2, hk2, hsg, khac
  // Mục của đề online (1 mục / đề). Ưu tiên cột "Mục" của tab Luyện đề (cùng bộ nhãn với cột Chuyên đề)
  const UU_TIEN_DE = ["tnct","vao10ct","minhhoa","vao6","thithu","khaosat","ghk1","hk1","ghk2","hk2","hsa","tsa","spt","vact","hsg"];
  function deTuNhan(k, L){
    if (k.includes("chuyenct") || k.includes("chuyentt") || k.includes("cdchuyen")) return "chuyen";
    let x = UU_TIEN_DE.find(v => k.includes(v)) || (k.includes("tongon") ? "khac" : "");
    if (x === "khaosat" && +L >= 10) x = "thithu"; // lớp 10–12: khảo sát nằm chung mục thi thử
    return x;
  }
  function phanMucDe(ten, ma, muc, lop){
    const L0 = lopSo(lop);
    if (L0 === "4") { const m4 = monLop4(ten + " " + ma + " " + muc); if (m4) return m4; }
    { const nh = mucTuNhan(muc, L0, ten + " " + ma); const x = nh && deTuNhan(nh, L0); if (x) return x; }
    const m = nrm(muc).replace(/[^a-z0-9]+/g, "");
    const byCol = {thithu:"thithu",dethithu:"thithu",ghk1:"ghk1",deghk1:"ghk1",giuaki1:"ghk1",giuaky1:"ghk1",hk1:"hk1",dehk1:"hk1",cuoiki1:"hk1",hocki1:"hk1",ghk2:"ghk2",deghk2:"ghk2",giuaki2:"ghk2",giuaky2:"ghk2",hk2:"hk2",dehk2:"hk2",cuoiki2:"hk2",hocki2:"hk2",hsg:"hsg",dehsg:"hsg",khac:"khac",dekhac:"khac",hsa:"hsa",dehsa:"hsa",tsa:"tsa",detsa:"tsa",spt:"spt",despt:"spt",vact:"vact",devact:"vact",tnct:"tnct",tnthptchinhthuc:"tnct",detnthptchinhthuc:"tnct",vao10ct:"vao10ct",chinhthucvao10:"vao10ct",dechinhthucvao10:"vao10ct",dethichinhthucvao10:"vao10ct"};
    if (m && byCol[m]) return byCol[m];
    if (m === "chinhthuc" || m === "dechinhthuc") return lopSo(lop) === "9" ? "vao10ct" : "tnct";
    if (phanChuyen(ten + " " + ma, "", "", lop)) return "chuyen";
    if (L0 === "6" && laVao6(ten + " " + ma)) return "vao6";
    if (deMinhHoa(ten + " " + ma, L0)) return "minhhoa";
    const ct = deChinhThuc(ten + " " + ma); if (ct) return ct;
    const dg = dgnlDe(ten + " " + ma); if (dg) return dg;
    const t = " " + nrm(ten + " " + ma).replace(/[^a-z0-9]+/g, " ") + " ";
    const k1 = / (hoc )?(ki|ky|hk) ?(1|i) /.test(t) || / hki /.test(t), k2 = / (hoc )?(ki|ky|hk) ?(2|ii) /.test(t) || / hkii /.test(t);
    if (/ hsg | hoc sinh gioi | chon doi tuyen | olympic /.test(t)) return "hsg";
    if (/ giua (hoc )?(ki|ky|hk)| ghk ?(1|2|i|ii) /.test(t)) return (k2 || / ghk ?(2|ii) /.test(t)) ? "ghk2" : "ghk1";
    if (+L0 <= 9 && / khao sat | kscl | chat luong dau nam /.test(t) && !/ thi thu /.test(t)) return "khaosat";
    if (/ thi thu | tn ?thpt | tot nghiep | khao sat | vao lop 10 | tuyen sinh | thpt ?qg | tt\d/.test(t)) return "thithu";
    if (k2) return "hk2"; if (k1) return "hk1"; return "khac";
  }
  window.phanMucDe = phanMucDe;
  // Đề online chỉ gồm đề 100% trắc nghiệm: đề có phần tự luận (theo ghi chú / tên đề) không tính (22/11/2026)
  function coTuLuan(e){ const t = " " + nrm((e.note || "") + " " + (e.ten || "") + " " + (e.ct || "")).replace(/[^a-z0-9]+/g, " ") + " "; return / tu luan | phan iv | gom 4 phan | tren giay | bai tu luan /.test(t); }
  function parseCSV(text){ const rows=[]; let row=[], cur="", q=false; for(let i=0;i<text.length;i++){ const c=text[i]; if(q){ if(c=='"'){ if(text[i+1]=='"'){cur+='"';i++;} else q=false; } else cur+=c; } else if(c=='"') q=true; else if(c==','){ row.push(cur); cur=""; } else if(c=='\n'||c=='\r'){ if(c=='\r'&&text[i+1]=='\n') i++; row.push(cur); rows.push(row); row=[]; cur=""; } else cur+=c; } if(cur!==""||row.length){ row.push(cur); rows.push(row); } return rows; }
  const lopSo = x => String(x || "").replace(/[^0-9]/g, "");
  // docs: [{lop,ten,cd,loai}] ; exams: [{lop,muc}] (muc = mục đã phân loại)  →  bảng đếm theo "lớp|mục|loại"
  function demSoLuong(docs, exams){
    const C = {}, add = (k, n) => { C[k] = (C[k] || 0) + n; };
    const ds = docs.map(d => ({ lop: lopSo(d.lop), keys: d.keys || phanMucTaiLieu(d.ten, d.cd, d.loai, d.lop) }));
    Object.keys(MENU_LOP).forEach(l => {
      const dl = ds.filter(d => d.lop === l), el = exams.filter(e => lopSo(e.lop) === l);
      C[l + "||all"] = dl.length; C[l + "||ld"] = el.length;
      PHANG(l).forEach(m => {
        if (!m.muc) return;
        const ks = m.muc.split(",");
        const tl = dl.filter(d => d.keys.some(x => ks.includes(x))).length;
        C[l + "|" + m.muc + "|tl"] = tl;
        if (m.de) { const ld = el.filter(e => e.muc === m.ld).length; C[l + "|" + m.muc + "|ld"] = ld; C[l + "|" + m.muc + "|tong"] = ld + tl; }
        (m.subTL || []).forEach(sb => { C[l + "|" + sb.muc + "|tl"] = dl.filter(d => d.keys.includes(sb.muc)).length; });
        (m.sub || []).forEach(sb => {
          const t2 = dl.filter(d => d.keys.includes(sb.muc)).length, l2 = el.filter(e => e.muc === m.ld && e.cap === sb.cap).length;
          C[l + "|" + sb.muc + "|tl"] = t2; C[l + "|" + sb.muc + "|ld"] = l2; C[l + "|" + sb.muc + "|tong"] = t2 + l2;
        });
        // Chương, bài SGK
        if (m.chuong) (SGK[l] || []).forEach((ch, i) => {
          const c = i + 1, dem = kk => dl.filter(d => d.keys.includes(kk)).length;
          if (m.chuong === "to") { const kk = "to:c" + c, t2 = dem(kk), l2 = el.filter(e => e.muc === m.ld && (e.ch || []).includes(c)).length; C[l + "|" + kk + "|tl"] = t2; C[l + "|" + kk + "|ld"] = l2; C[l + "|" + kk + "|tong"] = t2 + l2; }
          else { C[l + "|cd:c" + c + "|tl"] = dem("cd:c" + c); ch[2].forEach(([n]) => { C[l + "|cd:b" + n + "|tl"] = dem("cd:b" + n); }); }
        });
      });
    });
    Object.keys(MENU_LOP).forEach(l => MENU_LOP[l].filter(m => m.grp).forEach(g => {
      C[l + "|" + g.muc + "|tong"] = g.grp.reduce((a, x) => a + (C[l + "|" + x.muc + "|tong"] || 0), 0);
    }));
    C["||ld"] = exams.length;
    return C;
  }
  let COUNTS = null, dangTai = false;
  function hienSoLuong(){
    if (!COUNTS) return;
    document.querySelectorAll(".mlop .cnt[data-c]").forEach(el => {
      const key = el.dataset.c, n = COUNTS[key];
      if (n === undefined) { el.textContent = ""; return; }
      const dv = el.dataset.u === "#" ? "" : el.dataset.u ? " " + el.dataset.u : /\|(ld|tong)$/.test(key) ? " đề" : " tài liệu";
      el.textContent = "(" + n + dv + ")"; el.classList.toggle("zero", !n);
    });
  }
  window.capNhatSoLuongMenu = function(docs, exams){
    try { COUNTS = demSoLuong(docs || [], exams || []); hienSoLuong(); localStorage.setItem("tp_menu_dem3", JSON.stringify({ t: Date.now(), c: COUNTS })); } catch (e) {}
  };
  function docBoNho(){ try { const o = JSON.parse(localStorage.getItem("tp_menu_dem3") || "null"); if (o && o.c && Date.now() - o.t < 6 * 3600e3) { COUNTS = o.c; return true; } } catch (e) {} return false; }
  async function taiSoLuong(){
    if (COUNTS && !IS_HOME) return; if (dangTai || IS_HOME) return; dangTai = true;
    try {
      const [a, b] = await Promise.all([fetch(CSV_TL, { cache: "no-store" }).then(r => r.text()), fetch(CSV_LD, { cache: "no-store" }).then(r => r.text()).catch(() => "")]);
      const ra = parseCSV(a), sa = ra.length && nrm(ra[0][0]).includes("ten") ? 1 : 0;
      const docs = ra.slice(sa).filter(r => (r[0] || "").trim()).map(r => ({ ten: r[0], lop: r[1], cd: r[2], loai: r[3] }));
      const ex = new Map();
      if (b && !/^\s*</.test(b)) parseCSV(b).slice(1).forEach(c => { const ma = (c[0] || "").trim(); if (!ma) return; let e = ex.get(ma); if (!e) { e = { ma, ten: "", lop: "", muc: "" }; ex.set(ma, e); } if (c[1] && !e.ten) e.ten = c[1]; if (c[2] && !e.lop) e.lop = c[2]; if (c[3] && !e.ct) e.ct = c[3]; if (c[22] && !e.note) e.note = c[22]; if (c[23] && !e.muc) e.muc = c[23]; });
      const exams = [...ex.values()].filter(e => !coTuLuan(e)).map(e => { const m = phanMucDe(e.ten, e.ma, e.muc, e.lop); return { lop: e.lop, muc: m, cap: m === "hsg" ? capHSG(e.ten + " " + e.ma, lopSo(e.lop)) : "", ch: phanChuong(e.ten + " " + e.ma, e.lop).ch }; });
      window.capNhatSoLuongMenu(docs, exams);
    } catch (e) {} finally { dangTai = false; }
  }

  // o = { ld: mục luyện đề, k: mục tài liệu (cũng là khoá đếm), cap, ch, t: tên hiển thị }
  const flyDe = (l, o) => `<div class="ml-fly">
                 <a href="${urlLD(l, o.ld, (o.cap ? "&cap=" + o.cap : "") + (o.ch ? "&ch=" + o.ch : ""))}" data-go="ld" data-l="${l}" data-ld="${o.ld}" data-cap="${o.cap || ""}" data-ch="${o.ch || ""}" data-t="${esc(o.t)}"><span class="e">📝</span><span>Đề online<b class="cnt" data-c="${l}|${o.k}|ld"></b><small>Trắc nghiệm, chấm điểm ngay · làm xong tải đề</small></span></a>
                 <a href="${urlTL(l, o.k)}" data-go="tl" data-l="${l}" data-muc="${o.k}" data-t="${esc(o.t)}"><span class="e">📚</span><span>Đề offline<b class="cnt" data-c="${l}|${o.k}|tl" data-u="đề"></b><small>Xem, tải đề + đáp án PDF</small></span></a>
               </div>`;
  const lab = (t, key, u) => `<span class="lb">${esc(t)}<b class="cnt" data-c="${key}"${u ? ` data-u="${u}"` : ""}></b></span>`;
  const linkTL = (l, muc, t, key, u, cls, tieuDe) => `<div class="ml-row${cls ? " " + cls : ""}"><a role="menuitem" href="${urlTL(l, muc)}" data-go="tl" data-l="${l}" data-muc="${muc}" data-t="${esc(tieuDe || t)}">${lab(t, key, u)}</a></div>`;
  const GHI_SGK = dv => `<div class="ml-sgk">📗 SGK Kết nối tri thức · (số) = số ${dv}</div>`;
  // "Đề tổng ôn theo chương" → Tất cả + từng chương (mỗi chương xổ Đề online / Đề offline)
  function rowTongOn(l, m){
    const rows = (SGK[l] || []).map((x, i) => {
      const c = i + 1, k = "to:c" + c, ten = "Chương " + LA_MA[c] + ". " + x[0], gon = "Chương " + LA_MA[c] + ". " + nganChuong(l, c);
      return `<div class="ml-row"><span role="menuitem" tabindex="0" title="${esc(ten)}">${lab(gon, l + "|" + k + "|tong", "#")}<i class="arr">▸</i></span>${flyDe(l, { ld: m.ld, k, ch: c, t: "Đề tổng ôn · " + ten })}</div>`;
    }).join("");
    return `<div class="ml-row"><span role="menuitem" tabindex="0">${lab(m.t, l + "|" + m.muc + "|tong")}<i class="arr">▸</i></span>
               <div class="ml-fly ml-sub ml-ch">${GHI_SGK("đề")}<div class="ml-row ml-all"><span role="menuitem" tabindex="0">${lab("Tất cả các chương", l + "|" + m.muc + "|tong", "#")}<i class="arr">▸</i></span>${flyDe(l, { ld: m.ld, k: m.muc, t: m.t })}</div>${rows}</div></div>`;
  }
  // "Chuyên đề theo bài / theo chương" → từng chương → từng bài (tài liệu tải về)
  function rowChuyenDe(l, m){
    const rows = (SGK[l] || []).map((x, i) => {
      const c = i + 1, kc = "cd:c" + c, ten = "Chương " + LA_MA[c] + ". " + x[0], gon = "Chương " + LA_MA[c] + ". " + nganChuong(l, c);
      const bai = x[2].map(([n, tb]) => linkTL(l, "cd:b" + n, "Bài " + n + ". " + (nganBai(l, n) || tb), l + "|cd:b" + n + "|tl", "#", "", "Chuyên đề · Bài " + n + ". " + tb)).join("");
      return `<div class="ml-row"><span role="menuitem" tabindex="0" title="${esc(ten)}">${lab(gon, l + "|" + kc + "|tl", "#")}<i class="arr">▸</i></span>
               <div class="ml-fly ml-sub ml-ch ml-bai">${linkTL(l, kc, "Cả chương " + LA_MA[c], l + "|" + kc + "|tl", "#", "ml-all", "Chuyên đề · " + ten)}${bai}</div></div>`;
    }).join("");
    return `<div class="ml-row"><span role="menuitem" tabindex="0">${lab(m.t, l + "|" + m.muc + "|tl")}<i class="arr">▸</i></span>
               <div class="ml-fly ml-sub ml-ch">${GHI_SGK("tài liệu")}${linkTL(l, m.muc, "Tất cả chuyên đề Toán " + l, l + "|" + m.muc + "|tl", "#", "ml-all")}${rows}</div></div>`;
  }
  function rowHtml(l, m){
    if (m.chuong === "to") return rowTongOn(l, m);
    if (m.chuong === "cd") return rowChuyenDe(l, m);
    if (m.sub) return `<div class="ml-row"><span role="menuitem" tabindex="0">${lab(m.t, l + "|" + m.muc + "|tong")}<i class="arr">▸</i></span>
               <div class="ml-fly ml-sub">${m.sub.map(sb => `<div class="ml-row"><span role="menuitem" tabindex="0">${lab(sb.t, l + "|" + sb.muc + "|tong")}<i class="arr">▸</i></span>${flyDe(l, { ld: m.ld, k: sb.muc, cap: sb.cap, t: "Đề HSG · " + sb.t })}</div>`).join("")}</div></div>`;
    if (m.grp) return `<div class="ml-row"><span role="menuitem" tabindex="0">${lab(m.t, l + "|" + m.muc + "|tong")}<i class="arr">▸</i></span>
               <div class="ml-fly ml-sub">${m.grp.map(x => rowHtml(l, x)).join("")}</div></div>`;
    if (m.subTL) return `<div class="ml-row"><span role="menuitem" tabindex="0">${lab(m.t, l + "|" + m.muc + "|tl", m.u)}<i class="arr">▸</i></span>
               <div class="ml-fly ml-sub ml-ch">${linkTL(l, m.muc, "Tất cả " + m.t.charAt(0).toLowerCase() + m.t.slice(1), l + "|" + m.muc + "|tl", "#", "ml-all", m.t)}${m.subTL.map(sb => linkTL(l, sb.muc, sb.t, l + "|" + sb.muc + "|tl", "#", "", m.t + " · " + sb.t)).join("")}</div></div>`;
    if (m.de) return `<div class="ml-row"><span role="menuitem" tabindex="0">${lab(m.t, l + "|" + m.muc + "|tong")}<i class="arr">▸</i></span>${flyDe(l, { ld: m.ld, k: m.muc, t: m.t })}</div>`;
    return `<div class="ml-row"><a role="menuitem" href="${urlTL(l, m.muc)}" data-go="tl" data-l="${l}" data-muc="${m.muc}" data-t="${esc(m.t)}">${lab(m.t, l + "|" + m.muc + "|" + (m.muc ? "tl" : "all"), m.u)}</a></div>`;
  }

  function build(){
    if (document.querySelector(".mlop")) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const grades = ["12","11","10","9","8","7","6","4"];
    const html = `<div class="ml-in">
      <div class="ml-it home-it"><a class="ml-top home" href="/" title="Trang chủ" aria-label="Trang chủ">${ICO_HOME}</a></div>
      ${grades.map(l => `<div class="ml-it" data-l="${l}">
        <button type="button" class="ml-top" aria-haspopup="true" aria-expanded="false">${ICO_BOOK}Toán ${l}<span class="car"></span></button>
        <div class="ml-dd" role="menu">${MENU_LOP[l].map(m => rowHtml(l, m)).join("")}
        </div></div>`).join("")}
      <div class="ml-it"><a class="ml-top ld" href="/#luyen-de" data-go="ld" data-l="" data-ld="">${ICO_PEN}Đề online</a></div>
    </div><div class="ml-panel" role="menu"></div>`;
    const bar = document.createElement("nav"); bar.className = "mlop"; bar.setAttribute("aria-label", "Tài liệu theo lớp"); bar.innerHTML = html;
    const panel = bar.querySelector(".ml-panel");
    const hd = document.querySelector("header.site");
    const mobile = () => window.matchMedia("(max-width:980px)").matches;
    // Máy tính: thanh lớp nằm trong đầu trang (luôn hiện khi cuộn). Điện thoại: nằm ngay dưới đầu trang cho gọn màn hình.
    function place(){
      if (!hd) { if (!bar.parentNode) document.body.insertBefore(bar, document.body.firstChild); return; }
      if (mobile()) { if (bar.parentNode !== hd.parentNode || bar.previousElementSibling !== hd) hd.insertAdjacentElement("afterend", bar); }
      else if (bar.parentNode !== hd) hd.appendChild(bar);
    }
    place();
    if (docBoNho()) hienSoLuong();
    if (!IS_HOME) { bar.addEventListener("mouseover", taiSoLuong, { once: true }); bar.addEventListener("touchstart", taiSoLuong, { once: true, passive: true }); bar.addEventListener("focusin", taiSoLuong, { once: true }); }

    const closePanel = () => { panel.classList.remove("open"); panel.innerHTML = ""; panel.dataset.l = ""; bar.querySelectorAll(".ml-it.cur").forEach(x => { x.classList.remove("cur"); const b = x.querySelector(".ml-top"); if (b) b.setAttribute("aria-expanded", "false"); }); };
    const closeAll = () => { bar.querySelectorAll(".open").forEach(x => { if (x !== panel) x.classList.remove("open"); }); closePanel(); };
    function openPanel(it){
      const l = it.dataset.l;
      if (panel.classList.contains("open") && panel.dataset.l === l) { closePanel(); return; }
      closeAll();
      panel.innerHTML = `<div class="ml-ph"><span>Toán ${l} – chọn mục</span><button type="button" class="ml-x" aria-label="Đóng">×</button></div>` + it.querySelector(".ml-dd").innerHTML;
      panel.dataset.l = l; panel.classList.add("open"); it.classList.add("cur");
      const b = it.querySelector(".ml-top"); if (b) b.setAttribute("aria-expanded", "true");
    }
    bar.addEventListener("click", ev => {
      if (ev.target.closest(".ml-x")) { closePanel(); return; }
      const top = ev.target.closest("button.ml-top");
      if (top) {
        const it = top.parentElement;
        if (mobile()) { openPanel(it); return; }
        const was = it.classList.contains("open"); closeAll(); if (!was) { it.classList.add("open"); const d0 = it.querySelector(":scope>.ml-dd"); if (d0) vuaDd(d0); } return;
      }
      const sp = ev.target.closest(".ml-row>span");
      if (sp) { const row = sp.parentElement; const was = row.classList.contains("open"); [...row.parentElement.children].forEach(x => { if (x !== row) { x.classList.remove("open"); x.querySelectorAll(".ml-row.open").forEach(y => y.classList.remove("open")); } }); row.classList.toggle("open", !was); if (was) row.querySelectorAll(".ml-row.open").forEach(y => y.classList.remove("open"));
        // điện thoại: mở chương/bài ở cuối bảng thì tự cuộn cho thấy danh sách con
        if (!was && mobile() && panel.contains(row)) { const pr = panel.getBoundingClientRect(), rr = row.getBoundingClientRect(); if (rr.bottom > pr.bottom) panel.scrollBy({ top: Math.min(rr.bottom - pr.bottom + 8, rr.top - pr.top - 46), behavior: "smooth" }); }
        return; }
      const a = ev.target.closest("a[data-go]");
      if (a && IS_HOME && typeof window.apDungMenuLop === "function") {
        ev.preventDefault(); closeAll();
        window.apDungMenuLop(a.dataset.go === "ld" ? { ld: a.dataset.l, muc: a.dataset.ld, cap: a.dataset.cap || "", ch: a.dataset.ch || "", t: a.dataset.t } : { lop: a.dataset.l, muc: a.dataset.muc, t: a.dataset.t });
      } else if (a) { closeAll(); }
    });
    bar.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target.matches(".ml-row>span")) ev.target.click(); if (ev.key === "Escape") closeAll(); });
    // Máy tính: rời chuột khỏi thanh menu thì đóng các mục đã bấm mở
    bar.addEventListener("mouseleave", () => { if (!mobile()) bar.querySelectorAll(".ml-it.open,.ml-row.open").forEach(x => x.classList.remove("open")); });
    document.addEventListener("click", ev => { if (!bar.contains(ev.target)) closeAll(); });
    // Máy tính: menu con sát mép phải màn hình thì tự mở sang trái
    bar.addEventListener("mouseover", ev => {
      if (mobile()) return;
      const it = ev.target.closest(".ml-it"), dd = it && it.querySelector(":scope>.ml-dd");
      if (dd && !dd.contains(ev.target)) { dd.classList.remove("flip"); const r = dd.getBoundingClientRect(); if (r.width && r.right > window.innerWidth - 6) dd.classList.add("flip"); }
      if (dd && !dd.contains(ev.target)) vuaDd(dd);
      const row = ev.target.closest(".ml-row"), fly = row && row.querySelector(":scope>.ml-fly");
      if (fly && !fly.contains(ev.target)) datFly(row, fly);
    });
    /* bản 351: danh sách lớp cao hơn màn hình → giới hạn chiều cao, lăn chuột / vuốt được trong danh sách */
    function vuaDd(dd) {
      dd.style.maxHeight = "";
      const r = dd.getBoundingClientRect(); if (!r.height) return;
      dd.style.maxHeight = Math.max(160, window.innerHeight - r.top - 8) + "px";
    }
    /* menu con (mục → chương → bài) đặt position:fixed sát cạnh dòng đang trỏ, nên không bị danh sách cuộn cắt mất;
       dài quá màn hình thì cũng tự giới hạn chiều cao và lăn được */
    function datFly(row, fly) {
      const st = fly.style;
      st.position = "fixed"; st.left = "0px"; st.top = "0px"; st.right = "auto"; st.maxHeight = ""; st.overflowY = "";
      fly.classList.remove("flip");
      const o = fly.getBoundingClientRect(); if (!o.width) { st.position = st.left = st.top = st.right = ""; return; }
      const rr = row.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, w = o.width;
      const cha = row.closest(".ml-fly.flip");
      let x = rr.right;
      if (x + w > W - 6 || (cha && rr.left - w > 4)) { x = rr.left - w; fly.classList.add("flip"); }
      if (x < 4) x = 4;
      const maxH = H - 16; let h = o.height;
      if (h > maxH) { st.maxHeight = maxH + "px"; st.overflowY = "auto"; st.overscrollBehavior = "contain"; h = maxH; }
      let y = rr.top - 6; if (y + h > H - 8) y = Math.max(8, H - 8 - h);
      st.left = (x - o.left) + "px"; st.top = (y - o.top) + "px";
    }
    // cuộn danh sách thì menu con đang mở đi theo dòng của nó
    bar.addEventListener("scroll", ev => {
      if (mobile()) return;
      const box = ev.target; if (!box || !box.querySelectorAll) return;
      box.querySelectorAll(".ml-row").forEach(r => { const f = r.querySelector(":scope>.ml-fly"); if (f && (r.matches(":hover") || r.classList.contains("open")) && f.getBoundingClientRect().width) datFly(r, f); });
    }, true);
    let lastW = window.innerWidth;
    window.addEventListener("resize", () => { bar.querySelectorAll(".ml-fly,.ml-dd").forEach(f => { f.style.position = f.style.left = f.style.top = f.style.right = f.style.maxHeight = f.style.overflowY = ""; }); if (window.innerWidth === lastW) return; lastW = window.innerWidth; closeAll(); place(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();

/* ===== Bản 113: nút "App Giáo viên" trên menu – mở /app/ (App Giáo viên, bản 114 nằm ngay trong web) trong cửa sổ riêng như một ứng dụng ===== */
(function(){
  if (window.__appGV) return; window.__appGV = 1;
  var css = 'a.app-gv{border:1px solid #d4af37;border-radius:999px;color:#f1d27a!important;font-weight:600;white-space:nowrap}'
    + 'a.app-gv:hover{background:rgba(212,175,55,.14)!important}'
    + 'nav.top a.app-gv{padding:4px 12px;margin:0 4px}'
    + '@media(min-width:861px){nav.menu a{white-space:nowrap}header.site .brand strong{white-space:nowrap}}'
    + '@media(min-width:861px){nav.menu{gap:0!important}nav.menu a{padding:8px 8px!important;font-size:14.5px!important}nav.menu a.app-gv{padding:7px 12px!important;margin:0 6px}}'
    + '@media(min-width:861px) and (max-width:1180px){nav.menu a{padding:8px 6px!important;font-size:13.5px!important}header.site .brand strong{font-size:18px;white-space:nowrap}header.site .brand small{font-size:10px}}'
    + '@media(max-width:860px){nav.menu a.app-gv{display:inline-block;margin:6px 0}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a.app-gv, a[data-app-gv]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var nho = window.matchMedia && window.matchMedia('(max-width: 860px)').matches; // điện thoại: mở tab mới như thường
    if (nho) return;
    var w = Math.min(1360, screen.availWidth - 40), h = Math.min(900, screen.availHeight - 60);
    var win = window.open(a.href, 'appGiaoVien', 'popup=yes,width=' + w + ',height=' + h + ',left=' + Math.round((screen.availWidth - w) / 2) + ',top=20');
    if (win) { e.preventDefault(); try { win.focus(); } catch (x) {} }
  });
})();

/* ===== Bản 115: gói "SỞ HỮU APP GIÁO VIÊN + FILE WORD" (giá vẫn 500k/năm) – đổi chữ trên thanh gói, khung "Tải tài liệu" và bảng đăng ký ===== */
(function(){
  if (window.__goiApp) return; window.__goiApp = 1;
  var MAP = [
    ['SỞ HỮU TOÀN BỘ FILE WORD', 'SỞ HỮU APP GIÁO VIÊN + FILE WORD'],
    ['👑 File Word – sở hữu toàn bộ', '👑 App Giáo viên + File Word – sở hữu toàn bộ'],
    ['/ 1 năm · toàn bộ kho', '/ 1 năm · App Giáo viên + toàn bộ kho Word'],
    ['Đăng ký gói Word', 'Đăng ký gói App + Word'],
    ['Gói file Word – toanthayphung.vn', 'Gói App Giáo viên + File Word – toanthayphung.vn'],
    ['gói file Word 500.000đ/năm', 'gói App Giáo viên + File Word 500.000đ/năm'],
    ['(Gmail dùng để mở kho Word trên Google Drive)', '(Gmail dùng để mở kho Word trên Google Drive và đăng nhập App Giáo viên)'],
    ['mở quyền kho Word cho Gmail', 'mở quyền kho Word và App Giáo viên cho Gmail'],
    ['thầy mở kho Word cho Gmail', 'thầy mở kho Word và App Giáo viên cho Gmail']
  ];
  function fixText(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) { var v = t.nodeValue, o = v; MAP.forEach(function (m) { if (v.indexOf(m[0]) >= 0) v = v.split(m[0]).join(m[1]); }); if (v !== o) t.nodeValue = v; });
  }
  function fixBox(box) {
    if (box.getAttribute('data-gw-app')) return; box.setAttribute('data-gw-app', '1');
    var p = box.querySelector('.gw-p');
    if (p) p.insertAdjacentHTML('beforeend', ' Kèm <b>App Giáo viên</b>: xuất đề theo ma trận (có ma trận + bản đặc tả 7991), phiếu lý thuyết + BTVN, giáo án – xuất Word + PDF mang banner của chính thầy cô.');
    var ul = box.querySelector('ul');
    if (ul) ul.insertAdjacentHTML('afterbegin', '<li>Dùng <b>App Giáo viên</b> tại toanthayphung.vn/app (đăng nhập bằng Gmail đã đăng ký)</li>');
    var kho = box.querySelector('a.gw-bt.gw-line');
    if (kho && !box.querySelector('a[data-gw-appbtn]')) kho.insertAdjacentHTML('afterend', '<a class="gw-bt gw-line app-gv" data-gw-appbtn data-app-gv href="/app/" target="_blank" rel="noopener">🧑‍🏫 Thành viên – Mở App Giáo viên</a>');
  }
  function run() {
    document.querySelectorAll('.gw-box').forEach(fixBox);
    document.querySelectorAll('.gw-bar, .gw-box, .gw-md, .gw-files, [data-gw-open]').forEach(function (el) { fixText(el); });
    document.querySelectorAll('[aria-label="Đăng ký gói file Word"]').forEach(function (el) { el.setAttribute('aria-label', 'Đăng ký gói App Giáo viên + File Word'); });
    // câu "gói file Word 500.000đ/năm" nằm trong trang tài liệu (ngoài khung)
    document.querySelectorAll('a[data-gw-open] b').forEach(function (b) { if (b.textContent.indexOf('gói file Word') >= 0) fixText(b); });
  }
  var t = 0;
  function later() { if (t) return; t = requestAnimationFrame(function () { t = 0; run(); }); }
  function start() { run(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== Bản 124: trên thanh gói "SỞ HỮU APP GIÁO VIÊN + FILE WORD" – 3 chữ APP GIÁO VIÊN thành nút 3D riêng, bấm mở App Giáo viên luôn.
   Phần còn lại của thanh (và nút "500K/NĂM · ĐĂNG KÝ") vẫn mở bảng đăng ký như cũ. ===== */
(function(){
  if (window.__gwApp3d) return; window.__gwApp3d = 1;
  var css = '.gw-bar .gw-app3d{position:relative;display:inline-block;margin:0 6px;padding:4px 14px 5px;border-radius:10px;border:1px solid #8a6a14;'
    + 'background:linear-gradient(180deg,#fff3c4 0%,#f1d27a 38%,#d4af37 72%,#b88d22 100%);color:#0b1f3a;font-weight:800;letter-spacing:.5px;'
    + 'text-shadow:0 1px 0 rgba(255,255,255,.6);white-space:nowrap;vertical-align:middle;cursor:pointer;'
    + 'box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -2px 0 rgba(120,88,14,.35),0 4px 0 #7a5c10,0 6px 12px rgba(0,0,0,.45);'
    + 'transform:translateY(-2px);transition:transform .12s,box-shadow .12s,filter .12s}'
    + '.gw-bar .gw-app3d::before{content:"";position:absolute;left:7px;right:7px;top:2px;height:42%;border-radius:8px;background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,0));pointer-events:none}'
    + '.gw-bar .gw-app3d:hover{filter:brightness(1.07);transform:translateY(-3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -2px 0 rgba(120,88,14,.35),0 5px 0 #7a5c10,0 9px 16px rgba(0,0,0,.5)}'
    + '.gw-bar .gw-app3d:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -1px 0 rgba(120,88,14,.35),0 0 0 #7a5c10,0 2px 4px rgba(0,0,0,.4)}'
    + '.gw-bar .gw-app3d:focus-visible{outline:2px solid #fff;outline-offset:3px}'
    + '@media(max-width:640px){'
    /* điện thoại: cả thanh trên 1 dòng – cỡ chữ co theo bề rộng màn hình (vw) */
    + '.gw-bar button{flex-wrap:nowrap!important;gap:1.2vw!important;padding:min(2.2vw,10px) 1.6vw min(2.6vw,12px)!important;white-space:nowrap}'
    + '.gw-bar button>span:first-child{font-size:min(4vw,20px)!important;line-height:1}'
    + '.gw-bar b{white-space:nowrap!important;font-size:min(2.85vw,15px)!important;letter-spacing:0!important;line-height:1.2}'
    + '.gw-bar .gw-app3d{margin:0 .7vw 0 1vw;padding:min(.7vw,4px) min(1.7vw,12px) min(.9vw,5px);border-radius:2vw;font-size:min(2.7vw,14px);letter-spacing:0;'
    + 'box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 .8vw 0 #7a5c10,0 1.2vw 2vw rgba(0,0,0,.4);transform:translateY(-.5vw)}'
    + '.gw-bar .gw-app3d:active{transform:translateY(.5vw)}'
    + '.gw-bar .go{font-size:min(2.7vw,14px)!important;padding:min(1.3vw,6px) min(2.2vw,12px)!important;letter-spacing:0}}';
  /* Bản 127: bỏ dòng chữ phụ "Toán 6 → 12 · Word sửa được · cập nhật mỗi ngày" cho thanh gói gọn hơn */
  css += '.gw-bar .gw-sm{display:none!important}';
  /* nút "500K/NĂM · ĐĂNG KÝ" (thanh gói) và "CHƠI NGAY" (thanh Vạn Giới Toán Tiên) cũng dạng 3D cùng kiểu */
  css += '.gw-bar .go,.tcg-bar .go{position:relative;border:1px solid #8a6a14!important;background:linear-gradient(180deg,#fff3c4 0%,#f1d27a 38%,#d4af37 72%,#b88d22 100%)!important;'
    + 'text-shadow:0 1px 0 rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -2px 0 rgba(120,88,14,.35),0 4px 0 #7a5c10,0 6px 12px rgba(0,0,0,.45)!important;'
    + 'transform:translateY(-2px);transition:transform .12s,box-shadow .12s,filter .12s}'
    + '.gw-bar .go::before,.tcg-bar .go::before{content:"";position:absolute;left:10px;right:10px;top:2px;height:42%;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,0));pointer-events:none}'
    + '.gw-bar button:hover:not(:has(.gw-app3d:hover)) .go,.tcg-bar button:hover .go{filter:brightness(1.07);transform:translateY(-3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -2px 0 rgba(120,88,14,.35),0 5px 0 #7a5c10,0 9px 16px rgba(0,0,0,.5)!important}'
    + '.gw-bar button:active .go,.tcg-bar button:active .go{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -1px 0 rgba(120,88,14,.35),0 0 0 #7a5c10,0 2px 4px rgba(0,0,0,.4)!important}'
    + '.gw-bar button:has(.gw-app3d:active) .go{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -2px 0 rgba(120,88,14,.35),0 4px 0 #7a5c10,0 6px 12px rgba(0,0,0,.45)!important}'
    + '.tcg-bar .go{animation:tcg3d 1.8s 5!important}@keyframes tcg3d{50%{transform:translateY(-2px) scale(1.06)}}'
    + '@media(max-width:640px){.gw-bar .go{box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 .8vw 0 #7a5c10,0 1.2vw 2vw rgba(0,0,0,.4)!important;transform:translateY(-.5vw)}.gw-bar .go::before{left:2vw;right:2vw}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function moApp() {
    var href = '/app/', nho = window.matchMedia && window.matchMedia('(max-width: 860px)').matches, win = null;
    if (!nho) { var w = Math.min(1360, screen.availWidth - 40), h = Math.min(900, screen.availHeight - 60);
      win = window.open(href, 'appGiaoVien', 'popup=yes,width=' + w + ',height=' + h + ',left=' + Math.round((screen.availWidth - w) / 2) + ',top=20'); }
    else win = window.open(href, '_blank');
    if (win) { try { win.focus(); } catch (x) {} } else location.href = href;
  }
  // bắt trước bộ mở bảng đăng ký của thanh (pha capture) để nút này chỉ mở App
  window.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('.gw-app3d'); if (!s) return;
    e.preventDefault(); e.stopPropagation(); moApp();
  }, true);
  window.addEventListener('keydown', function (e) {
    var s = e.target.closest && e.target.closest('.gw-app3d'); if (!s || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault(); e.stopPropagation(); moApp();
  }, true);
  function lam() {
    document.querySelectorAll('.gw-bar b').forEach(function (b) {
      if (b.querySelector('.gw-app3d')) return;
      var v = b.textContent, i = v.indexOf('APP GIÁO VIÊN'); if (i < 0) return;
      b.textContent = '';
      b.appendChild(document.createTextNode(v.slice(0, i).replace(/\s+$/, '').replace(/ /g, '\u00a0')));
      var s = document.createElement('span'); s.className = 'gw-app3d'; s.setAttribute('role', 'link'); s.tabIndex = 0;
      s.title = 'Bấm để mở App Giáo viên'; s.textContent = 'APP GIÁO VIÊN'; b.appendChild(s);
      b.appendChild(document.createTextNode(' ' + v.slice(i + 13).replace(/^\s+/, '').replace(/ /g, '\u00a0')));
    });
  }
  var t = 0;
  function later() { if (t) return; t = requestAnimationFrame(function () { t = 0; lam(); }); }
  function start() { lam(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Bản 147 (30/11/2026): nút "Quay lại bài đọc" – phụ huynh/học sinh bấm link trong bài viết sang mục khác vẫn quay về đúng đoạn đang đọc */
(function(){try{if(window.__quayLai||document.querySelector('script[src*="quay-lai.js"]'))return;var s=document.createElement('script');s.src='/assets/quay-lai.js?v=147';s.defer=true;document.head.appendChild(s);}catch(e){}})();

/* Bản 171: nạp "tải file Word trên web cho thành viên đăng nhập bằng Gmail" (assets/tai-word-tv.js) trên mọi trang */
(function () {
  if (typeof document === 'undefined' || document.getElementById('tai-word-tv')) return;
  var s = document.createElement('script'); s.id = 'tai-word-tv'; s.src = '/assets/tai-word-tv.js?v=226'; s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();

/* ===== Bản 193 (04/12/2026): đổi tên "App Giáo viên" → "APP GIÁO VIÊN VIP" và thêm nút "APP HỌC SINH VIP" (/hs/) ngay cạnh trên thanh menu ===== */
(function () {
  if (window.__appHS) return; window.__appHS = 1;
  var css = 'a.app-hs{border:1px solid #d4af37;border-radius:999px;color:#0b1f3a!important;background:linear-gradient(180deg,#fff3c4,#f1d27a 45%,#d4af37)!important;font-weight:800;white-space:nowrap}'
    + 'a.app-hs:hover{filter:brightness(1.06)}'
    + 'nav.top a.app-hs{padding:4px 12px;margin:0 4px}'
    + '@media(min-width:861px){nav.menu a.app-hs{padding:7px 12px!important;margin:0 6px 0 0}}'
    + '@media(min-width:861px) and (max-width:1180px){nav.menu a.app-gv,nav.menu a.app-hs{padding:6px 8px!important;font-size:12.5px!important}}'
    + '@media(max-width:860px){nav.menu a.app-hs{display:inline-block;margin:6px 0 6px 6px}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function lam() {
    document.querySelectorAll('a.app-gv').forEach(function (a) {
      if (a.closest('.gw-box')) return;      // khung gói Word giữ nguyên chữ
      if (/^\s*App Giáo viên\s*$/i.test(a.textContent)) { a.textContent = 'APP GIÁO VIÊN VIP'; a.title = 'App Giáo viên VIP – dành cho thầy cô thành viên'; }
      if (!a.nextElementSibling || !a.nextElementSibling.classList.contains('app-hs')) {
        var b = document.createElement('a'); b.href = '/hs/'; b.className = 'app-hs'; b.target = '_blank'; b.rel = 'noopener';
        b.textContent = 'APP HỌC SINH VIP'; b.title = 'App dành cho học sinh VIP của thầy Phùng: đề VIP, BTVN, đáp án, game, luyện ĐGNL';
        a.insertAdjacentElement('afterend', b);
      }
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.app-hs');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (window.matchMedia && window.matchMedia('(max-width: 860px)').matches) return;      // điện thoại: mở tab mới
    var w = Math.min(1280, screen.availWidth - 40), h = Math.min(900, screen.availHeight - 60);
    var win = window.open(a.href, 'appHocSinh', 'popup=yes,width=' + w + ',height=' + h + ',left=' + Math.round((screen.availWidth - w) / 2) + ',top=20');
    if (win) { e.preventDefault(); try { win.focus(); } catch (x) {} }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lam); else lam();
  setTimeout(lam, 1500);
})();

/* ===== Bản 239 (06/12/2026): BỐ CỤC ĐẦU TRANG KHÔNG CÒN LỆCH PHẢI =====
   • Trước đây thanh menu (8 mục + 2 nút App + nút "Đăng ký học") rộng ~1055px, cộng logo vượt khung 1180px → cả trang bị đẩy, có thanh cuộn ngang.
   • "Đăng ký học" chuyển lên THANH TRÊN CÙNG (cạnh Hotline · Zalo · Facebook) dạng nút vàng; trên điện thoại vẫn nằm trong menu ☰.
   • Màn hình 1121–1440px: menu gọn chữ; ≤ 1120px: dùng nút ☰ như điện thoại. Thanh "TOÁN 12 … ĐỀ ONLINE" cũng gọn lại để không tràn. */
(function () {
  if (window.__bocuc239) return; window.__bocuc239 = 1;
  var css = ''
    + '@media(min-width:1121px){nav.menu a.btn.btn-gold[href$="#dang-ky"]{display:none!important}}'
    + '@media(min-width:1121px) and (max-width:1440px){nav.menu a{padding:8px 7px!important;font-size:14px!important}'
    + 'nav.menu a.app-gv,nav.menu a.app-hs{padding:6px 10px!important;font-size:12.5px!important}'
    + 'header.site .brand strong{font-size:19px!important}header.site .avatar{width:48px;height:48px}header.site .wrap{gap:10px}}'
    + '@media(max-width:1120px){header.site nav.menu{display:none;position:absolute;top:76px;left:0;right:0;flex-direction:column;align-items:stretch;background:#0b1f3a;padding:10px 16px 18px;border-bottom:2px solid #d4af37;max-height:calc(100vh - 90px);overflow:auto;box-shadow:0 14px 30px rgba(0,0,0,.35);z-index:90}'
    + 'header.site nav.menu.open{display:flex}header.site nav.menu a{padding:10px 12px!important;font-size:15px!important}'
    + 'header.site nav.menu a.app-gv,header.site nav.menu a.app-hs{display:block;text-align:center;margin:6px 0!important}'
    + 'header.site nav.menu .btn{margin:8px 0 0!important}header.site .burger{display:block}}'
    + '.topbar a.tb-dk{display:inline-flex;align-items:center;gap:4px;padding:3px 13px;border-radius:999px;font-weight:800;color:#0b1f3a!important;'
    + 'background:linear-gradient(180deg,#fff3c4,#f1d27a 45%,#d4af37);box-shadow:0 2px 10px rgba(212,175,55,.35);text-decoration:none}'
    + '.topbar a.tb-dk:hover{filter:brightness(1.07);color:#0b1f3a!important}'
    + '@media(max-width:860px){.topbar a.tb-dk{display:none}}'
    + '@media(min-width:861px) and (max-width:1360px){.mlop .ml-top{padding:0 10px!important;font-size:14px!important;gap:5px!important}.mlop .ml-top.home{padding:0 12px!important}}'
    + '@media(min-width:861px) and (max-width:1120px){.mlop .ml-top{padding:0 7px!important;font-size:13px!important}.mlop .ml-top svg{display:none}}'
    + '@media(max-width:1120px){header.site{z-index:80!important}}'
    /* trang tài liệu / bài viết (thanh nav.top): một hàng, không xuống dòng; "Đăng ký học" thành nút vàng gọn */
    + '@media(min-width:721px){nav.top{display:flex;align-items:center;flex-wrap:nowrap}nav.top a{white-space:nowrap;margin-left:12px!important;font-size:14px!important}'
    + 'nav.top a[href$="#dang-ky"]{padding:5px 12px;border-radius:999px;font-weight:800;color:#0b1f3a!important;background:linear-gradient(180deg,#fff3c4,#f1d27a 45%,#d4af37)}}'
    + '@media(min-width:721px) and (max-width:1000px){nav.top a[href="/#tin-tuc"]{display:none}header.site .brand b{font-size:18px}}'
    + '@media(min-width:721px) and (max-width:900px){nav.top a[href="/#luyen-de"]{display:none}nav.top a.app-gv,nav.top a.app-hs{font-size:12px!important;padding:3px 8px!important}}'
    + 'html,body{overflow-x:clip}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function lam() {
    document.querySelectorAll('.topbar .tb-right').forEach(function (r) {
      if (r.querySelector('.tb-dk')) return;
      var a = document.createElement('a'); a.className = 'tb-dk';
      a.href = (location.pathname === '/' || /\/index\.html$/.test(location.pathname)) ? '#dang-ky' : '/#dang-ky';
      a.textContent = '📝 Đăng ký học'; a.title = 'Đăng ký học online + offline với thầy Phùng';
      r.appendChild(a);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lam); else lam();
})();

/* ===== Bản 240 (06/12/2026): THANH MENU TRÊN CÙNG BỎ 2 NÚT APP – dồn xuống THANH GÓI (dòng 2) =====
   • "APP GIÁO VIÊN VIP" trên menu bỏ đi: thanh gói "👑 SỞ HỮU [APP GIÁO VIÊN] + FILE WORD [500K/NĂM · ĐĂNG KÝ]" đã có nút App Giáo viên.
   • "APP HỌC SINH VIP" chuyển xuống phía BÊN PHẢI của thanh gói, cùng hàng, nút 3D vàng cùng kiểu.
   • Chỉ áp dụng khi trang có thanh gói (.gw-bar, do Worker chèn); trang nào không có thanh gói thì giữ 2 nút trên menu như cũ. */
(function () {
  if (window.__gwHS240) return; window.__gwHS240 = 1;
  var css = ''
    + 'html.co-gw nav.menu a.app-gv,html.co-gw nav.menu a.app-hs,html.co-gw nav.top a.app-gv,html.co-gw nav.top a.app-hs{display:none!important}'
    + '.gw-bar.gw-co-hs{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;column-gap:18px;padding:0 10px}'
    + '.gw-bar.gw-co-hs>button{width:auto!important;flex:0 1 auto}'
    + '.gw-bar a.gw-hs{position:relative;display:inline-flex;align-items:center;gap:6px;margin:6px 0;padding:6px 16px 7px;border-radius:999px;border:1px solid #8a6a14!important;'
    + 'background:linear-gradient(180deg,#fff3c4 0%,#f1d27a 38%,#d4af37 72%,#b88d22 100%)!important;color:#0b1f3a!important;font-weight:800;font-size:14px;letter-spacing:.3px;white-space:nowrap;text-decoration:none;'
    + 'text-shadow:0 1px 0 rgba(255,255,255,.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -2px 0 rgba(120,88,14,.35),0 4px 0 #7a5c10,0 6px 12px rgba(0,0,0,.45);'
    + 'transform:translateY(-2px);transition:transform .12s,box-shadow .12s,filter .12s}'
    + '.gw-bar a.gw-hs::before{content:"";position:absolute;left:10px;right:10px;top:2px;height:42%;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,0));pointer-events:none}'
    + '.gw-bar a.gw-hs:hover{filter:brightness(1.07);transform:translateY(-3px)}'
    + '.gw-bar a.gw-hs:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 0 #7a5c10,0 2px 4px rgba(0,0,0,.4)}'
    + '@media(max-width:640px){.gw-bar.gw-co-hs{row-gap:0}.gw-bar a.gw-hs{margin:0 0 8px;font-size:13px;padding:5px 14px 6px}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function lam() {
    var bar = document.querySelector('.gw-bar'); if (!bar) return false;
    document.documentElement.classList.add('co-gw');
    if (!bar.querySelector('a.gw-hs')) {
      var a = document.createElement('a'); a.href = '/hs/'; a.className = 'app-hs gw-hs'; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = '🎓 APP HỌC SINH VIP'; a.title = 'App dành cho học sinh VIP của thầy Phùng: đề VIP, BTVN, đáp án, game, luyện ĐGNL';
      bar.classList.add('gw-co-hs'); bar.appendChild(a);
    }
    return true;
  }
  function start() {
    if (lam()) return;
    var ob = new MutationObserver(function () { if (lam()) ob.disconnect(); });
    ob.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { ob.disconnect(); }, 20000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== Bản 243 (07/12/2026): THANH GÓI (dòng 2) =====
   • Nút "500K/NĂM · ĐĂNG KÝ" đổi thành "ĐĂNG KÝ" (bấm vào bảng đăng ký đã có đủ thông tin giá).
   • Nút "Đăng ký học" trên menu trên cùng chuyển xuống thanh gói, cùng hàng, ngay sau "APP HỌC SINH VIP",
     nút 3D vàng cùng kiểu. Trang không có thanh gói thì giữ nút trên menu như cũ. */
(function () {
  if (window.__gwDK243) return; window.__gwDK243 = 1;
  var css = 'html.co-gw nav.menu a[href="#dang-ky"],html.co-gw nav.menu a[href="/#dang-ky"],html.co-gw nav.top a[href="#dang-ky"],html.co-gw nav.top a[href="/#dang-ky"],html.co-gw .topbar a[href$="#dang-ky"]{display:none!important}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function lam() {
    var bar = document.querySelector('.gw-bar'); if (!bar) return false;
    var go = bar.querySelector('.go'); if (go && go.textContent.trim() !== 'ĐĂNG KÝ') go.textContent = 'ĐĂNG KÝ';
    var hs = bar.querySelector('a.gw-hs'); if (!hs) return false;           // chờ khối bản 240 thêm nút App học sinh
    if (!bar.querySelector('a.gw-dk')) {
      var a = document.createElement('a'); a.href = (location.pathname === '/' ? '' : '/') + '#dang-ky'; a.className = 'gw-hs gw-dk';
      a.textContent = '✍ ĐĂNG KÝ HỌC'; a.title = 'Đăng ký học Online + Offline với thầy Phùng';
      hs.insertAdjacentElement('afterend', a);
    }
    document.documentElement.classList.add('co-gw');
    return true;
  }
  function start() {
    if (lam()) return;
    var ob = new MutationObserver(function () { if (lam()) ob.disconnect(); });
    ob.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { ob.disconnect(); }, 20000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
