/* =====================================================================
   THÔNG BÁO LÀM LẠI CÂU SAI – ĐỀ VIP TUẦN NÀY (LỚP 11, 12) – toanthayphung.vn – bản 187 (03/12/2026) · bản 191 (04/12/2026): gửi được cả em chưa đăng nhập lại từ bản 174
   ---------------------------------------------------------------------
   Tệp này chạy CHUNG dự án Apps Script chấm bài (dự án có DeVIP + BTVN + TuDanhGia), dùng lại các hàm
   vipAll_, vipBaiAll_, vipHs_, vipCham_, btBo_, btNguonAll_… KHÔNG cần Triển khai lại (chỉ chạy tay trong trình soạn thảo).

   Mỗi em (lớp 11, 12) đã nộp ít nhất 1 phần đề VIP từ thứ Hai tuần này nhận MỘT thư cho mỗi bài (bộ đề):
     • Bảng các phần: điểm, số câu chưa đúng, link 🔁 LÀM LẠI CÂU SAI từng phần (phần chưa làm: link ▶ LÀM BÙ).
     • Nút 🔁 LÀM LẠI TẤT CẢ CÂU SAI (mọi phần em đã làm).
     • Nút 📗 BTVN TUẦN NÀY – em chưa làm đủ các phần thì web báo cần hoàn thành phần nào (kèm nút Làm bù).
     • Gửi tới Gmail học sinh, CC Gmail phụ huynh (tắt: đặt TBS.CC_PH = false).
   Đã gửi rồi thì chạy lại KHÔNG gửi trùng (ghi ở tab "VIP – Thông báo câu sai"). Hết lượt Gmail trong ngày thì dừng,
   mai chạy lại là gửi tiếp những em còn lại.

   CÁCH CHẠY (≈ 2 phút):
   1) Apps Script của dự án chấm bài → bấm + cạnh "Tệp" → Tập lệnh → đặt tên ThongBaoCauSai → dán TOÀN BỘ tệp này → 💾 Lưu.
   2) Chọn hàm  tbsXemTruoc  → ▶ Chạy → xem Nhật ký: danh sách em sẽ nhận thư (không gửi gì).
   3) Chọn hàm  tbsGuiThuMau  → ▶ Chạy → 1 thư mẫu (của em đầu tiên) gửi về Gmail thầy để thầy xem trước.
   4) Chọn hàm  tbsGuiTatCa   → ▶ Chạy → gửi cho tất cả. Nhật ký báo số thư đã gửi / còn lại.
   ===================================================================== */
var TBS = {
  LOP: ["11", "12"],
  TAB: "VIP – Thông báo câu sai",
  CC_PH: true,                       // CC Gmail phụ huynh
  GIU_LUOT: 15,                      // chừa lại bấy nhiêu lượt Gmail cho việc khác trong ngày
  GV: "nvpmaster0808@gmail.com",     // nhận thư mẫu
  TU_NGAY: ""                        // để trống = từ thứ Hai tuần này; hoặc ghi "30/11/2026"
};

function tbsDauTuan_() {
  if (TBS.TU_NGAY) return vipParseTime_(TBS.TU_NGAY);
  var d = Utilities.formatDate(new Date(), VIP_TZ, "yyyy-MM-dd-u").split("-");   // u: 1 = thứ Hai … 7 = Chủ nhật
  var t = new Date(d[0] + "-" + d[1] + "-" + d[2] + "T00:00:00+07:00").getTime();
  return t - (+d[3] - 1) * 86400000;
}
function tbsLink_(ma, k, v) { return VIP_WEB + "/?ma=" + encodeURIComponent(ma) + "&" + k + "=" + encodeURIComponent(v); }

/* danh sách thư cần gửi */
function tbsDanhSach_() {
  var all = vipAll_(true), t0 = tbsDauTuan_(), bai = vipBaiAll_(""), cuoi = {}, nhom = {}, ng = {};
  try { ng = btNguonAll_(); } catch (err) { }
  bai.forEach(function (b) { var k = b.made + "|" + b.ma; if (!cuoi[k] || String(b.id) > String(cuoi[k].id)) cuoi[k] = b; });
  bai.forEach(function (b) {
    var e = all[b.made]; if (!e || TBS.LOP.indexOf(String(e.lop)) < 0) return;
    if (vipParseTime_(b.t) < t0) return;
    var bo = btBo_(all, b.made); if (!bo) return;
    var k = b.ma + "|" + bo.goc; if (!nhom[k]) nhom[k] = { ma: b.ma, bo: bo };
  });
  return Object.keys(nhom).map(function (k) {
    var x = nhom[k], ma = x.ma, bo = x.bo, phan = [];
    bo.ds.forEach(function (m, i) {
      var e = all[m], b = cuoi[m + "|" + ma], p = { so: i + 1, made: m, ten: e ? e.ten : m, mo: e ? e.lamMo : false };
      if (b) {
        var ans = {}; try { ans = JSON.parse(b.ans || "{}") || {}; } catch (err) { }
        var kq = e ? vipCham_(e, ans) : { per: {} };
        p.id = b.id; p.diem = b.diem; p.tong = e ? e.qs.length : 0;
        p.sai = e ? e.qs.filter(function (q) { return (kq.per[q.id] || {}).st !== "ok"; }).length : 0;
      }
      phan.push(p);
    });
    var n = ng[bo.goc] || {};
    return { ma: ma, goc: bo.goc, tenBo: n.ten || (all[bo.goc] || {}).ten || bo.goc, phan: phan, lop: (all[bo.goc] || {}).lop || "" };
  });
}

function tbsHtml_(hs, x) {
  var lam = x.phan.filter(function (p) { return p.id; }), thieu = x.phan.filter(function (p) { return !p.id; });
  var nhieu = x.phan.length > 1, conSai = lam.filter(function (p) { return p.sai > 0; });
  var nut = function (href, txt, nen, chu) { return '<a href="' + href + '" style="display:inline-block;margin:6px 6px 6px 0;padding:12px 18px;border-radius:999px;background:' + nen + ';color:' + chu + ';font-weight:bold;text-decoration:none;font-size:15px">' + txt + '</a>'; };
  var td = 'style="border:1px solid #e6dcc2;padding:7px 10px"', th = 'style="background:#0E2452;color:#F1D27A;padding:7px 10px;text-align:left"';
  var bang = '<table style="border-collapse:collapse;margin:8px 0 12px;font-size:14px;width:100%;max-width:640px"><tr><th ' + th + '>' + (nhieu ? 'Phần' : 'Đề') + '</th><th ' + th + '>Điểm</th><th ' + th + '>Câu chưa đúng</th><th ' + th + '>Làm ngay</th></tr>' +
    x.phan.map(function (p) {
      var ten = (nhieu ? 'Phần ' + p.so + ' – ' : '') + vipEsc_(p.ten);
      if (!p.id) return '<tr><td ' + td + '>' + ten + '</td><td ' + td + ' colspan="2"><b style="color:#c00000">Em chưa làm</b>' + (p.mo ? '' : ' <small>(thầy sẽ mở đề cho em làm bù)</small>') + '</td><td ' + td + '><a href="' + tbsLink_(hs.ma, "lambu", p.made) + '" style="color:#0E2452;font-weight:bold">▶ Làm bù phần này</a></td></tr>';
      return '<tr><td ' + td + '>' + ten + '</td><td ' + td + ' align="center"><b>' + vipEsc_(p.diem) + '</b></td><td ' + td + ' align="center">' + (p.sai ? '<b style="color:#c00000">' + p.sai + '</b>/' + p.tong : '✔ đúng hết') + '</td><td ' + td + '>' +
        (p.sai ? '<a href="' + tbsLink_(hs.ma, "lamsai", p.id) + '" style="color:#0E2452;font-weight:bold">🔁 Làm lại câu sai</a>' : '🏆') + '</td></tr>';
    }).join("") + '</table>';
  var nutTatCa = nhieu && conSai.length > 1 ? nut(tbsLink_(hs.ma, "lamsai", conSai.map(function (p) { return p.id; }).join(",")), "🔁 LÀM LẠI TẤT CẢ CÂU SAI (" + conSai.reduce(function (s, p) { return s + p.sai; }, 0) + " câu)", "#0E2452", "#F1D27A")
    : conSai.length === 1 ? nut(tbsLink_(hs.ma, "lamsai", conSai[0].id), "🔁 LÀM LẠI CÁC CÂU SAI (" + conSai[0].sai + " câu)", "#0E2452", "#F1D27A") : "";
  var nutBu = thieu.length ? nut(tbsLink_(hs.ma, "lambu", thieu[0].made), "▶ LÀM BÙ " + (nhieu ? "PHẦN " + thieu[0].so : "ĐỀ") + (thieu.length > 1 ? " (còn " + thieu.length + " phần)" : ""), "#c62828", "#ffffff") : "";
  var nutBt = nut(tbsLink_(hs.ma, "btvn", x.goc), "📗 BTVN TUẦN NÀY", "#D4AF37", "#0E2452");
  return '<div style="font-family:Arial,sans-serif;font-size:14.5px;color:#1b2333;line-height:1.6">' +
    '<p>Chào <b>' + vipEsc_(hs.ten) + '</b> (mã số <b>' + vipEsc_(hs.ma) + '</b>),</p>' +
    '<p>Thầy gửi em kết quả bài <b>' + vipEsc_(x.tenBo) + '</b>' + (nhieu ? ' (' + x.phan.length + ' phần)' : '') + '. ' +
    (conSai.length ? 'Web đã mở chức năng <b>LÀM LẠI CÂU SAI</b>: em bấm link là làm lại ngay đúng các câu chưa đúng – máy chỉ báo Đúng / Sai, chưa hiện đáp án, điểm bài thi giữ nguyên.' : 'Em làm đúng tất cả các câu đã làm – rất tốt!') + '</p>' +
    bang +
    (thieu.length ? '<p style="background:#fdecea;border:1px solid #f5c6cb;border-radius:10px;padding:10px 12px">⚠ Em còn <b>' + thieu.length + ' phần chưa làm</b>: ' + thieu.map(function (p) { return 'Phần ' + p.so; }).join(", ") +
      '. Em bấm <b>▶ Làm bù</b> rồi nhập <b>Pass làm bài</b> thầy cấp. Làm đủ các phần em mới nhận được báo cáo tổng hợp và phiếu BTVN.</p>' : '') +
    '<p>' + nutTatCa + nutBu + nutBt + '</p>' +
    '<p style="font-size:13.5px;color:#5d6678">📗 <b>BTVN tuần này</b>: phiếu soạn riêng theo các câu em làm sai' + (thieu.length ? ' – em hoàn thành đủ các phần thi rồi bấm lại link này là nhận được phiếu.' : '.') + '<br>' +
    '🔑 Nếu web hỏi đăng nhập, em đăng nhập bằng <b>mã số ' + vipEsc_(hs.ma) + '</b> như lúc làm bài, sau đó web tự mở đúng phần em cần làm.</p>' +
    '<p>Chúc em học tốt!<br><b>Th.S Nguyễn Văn Phùng</b> – Zalo 0365.201.693<br><a href="' + VIP_WEB + '">toanthayphung.vn</a></p></div>';
}

function tbsLog_() {
  var ss = vipSS_(), sh = ss.getSheetByName(TBS.TAB);
  if (!sh) { sh = ss.insertSheet(TBS.TAB); sh.getRange(1, 1, 1, 8).setValues([["Thời gian", "Mã số", "Họ và tên", "Bộ đề", "Gmail HS", "CC phụ huynh", "Phần chưa làm", "Trạng thái"]]).setFontWeight("bold").setBackground("#fde9b0"); sh.setFrozenRows(1); sh.getRange("B:B").setNumberFormat("@"); }
  return sh;
}
function tbsDaGui_(sh) {
  var n = sh.getLastRow(), da = {}; if (n < 2) return da;
  sh.getRange(2, 1, n - 1, 8).getDisplayValues().forEach(function (r) { if (vipParseTime_(r[0]) < tbsDauTuan_()) return; if (/^Đã gửi/.test(r[7])) da[r[1] + "|" + r[3]] = 1; else if (/^Không có Gmail/.test(r[7]) && !da[r[1] + "|" + r[3]]) da[r[1] + "|" + r[3]] = 2; });
  return da;
}
function tbsHs_(ma) {
  var hs = vipHs_(ma); if (!hs) return null;
  var gp = hs.gp || "";      // bản 191
  hs.gp = /@/.test(gp) && gp.toLowerCase() !== String(hs.gmail || "").toLowerCase() ? gp : "";
  return hs;
}

function tbsXemTruoc() {
  var ds = tbsDanhSach_(), sh = tbsLog_(), da = tbsDaGui_(sh), dem = 0;
  Logger.log("Từ " + Utilities.formatDate(new Date(tbsDauTuan_()), VIP_TZ, "dd/MM/yyyy") + " · lớp " + TBS.LOP.join(", ") + " · " + ds.length + " thư (mỗi em mỗi bộ đề 1 thư)");
  ds.forEach(function (x) {
    var hs = tbsHs_(x.ma), thieu = x.phan.filter(function (p) { return !p.id; }).map(function (p) { return "P" + p.so; });
    Logger.log((da[x.ma + "|" + x.goc] === 1 ? "[đã gửi] " : (hs && hs.gmail ? "[sẽ gửi] " : "[KHÔNG CÓ GMAIL] ")) + x.ma + " " + (hs ? hs.ten : "?") + " · " + x.tenBo +
      " · câu sai: " + x.phan.map(function (p) { return p.id ? "P" + p.so + "=" + p.sai : "P" + p.so + " chưa làm"; }).join(", ") + (thieu.length ? " · thiếu " + thieu.join(",") : ""));
    if (da[x.ma + "|" + x.goc] !== 1 && hs && hs.gmail) dem++;
  });
  Logger.log("Sẽ gửi " + dem + " thư · Gmail còn " + MailApp.getRemainingDailyQuota() + " lượt hôm nay (mỗi thư CC phụ huynh tốn 2 lượt).");
}
function tbsGuiThuMau() {
  var ds = tbsDanhSach_(); if (!ds.length) { Logger.log("Tuần này chưa có em lớp " + TBS.LOP.join(", ") + " nào làm đề VIP."); return; }
  var x = ds.filter(function (y) { return y.phan.some(function (p) { return !p.id; }); })[0] || ds[0], hs = tbsHs_(x.ma) || { ma: x.ma, ten: x.ma };
  MailApp.sendEmail({ to: TBS.GV, name: "Toán Thầy Phùng", subject: "[THƯ MẪU – gửi " + hs.ten + "] Làm lại câu sai: " + x.tenBo, htmlBody: tbsHtml_(hs, x) });
  Logger.log("Đã gửi thư mẫu (của " + hs.ten + " – " + x.ma + ") về " + TBS.GV);
}
function tbsGuiTatCa() {
  var ds = tbsDanhSach_(), sh = tbsLog_(), da = tbsDaGui_(sh), gui = 0, con = 0, bo = 0;
  for (var i = 0; i < ds.length; i++) {
    var x = ds[i], k = x.ma + "|" + x.goc; if (da[k] === 1) continue;
    var hs = tbsHs_(x.ma), thieu = x.phan.filter(function (p) { return !p.id; }).map(function (p) { return "Phần " + p.so; }).join(", ");
    if (!hs || !hs.gmail) { bo++; if (da[k] === 2) continue; sh.appendRow([vipNow_(), x.ma, hs ? hs.ten : "", x.goc, "", "", thieu, "Không có Gmail"]); continue; }
    var can = 1 + (TBS.CC_PH && hs.gp ? 1 : 0);
    if (MailApp.getRemainingDailyQuota() - can < TBS.GIU_LUOT) { con = ds.length - i; break; }
    var o = { to: hs.gmail, name: "Toán Thầy Phùng", htmlBody: tbsHtml_(hs, x),
      subject: (thieu ? "Làm bù + làm lại câu sai: " : "Làm lại câu sai: ") + x.tenBo + " – " + hs.ten };
    if (TBS.CC_PH && hs.gp) o.cc = hs.gp;
    try { MailApp.sendEmail(o); gui++; sh.appendRow([vipNow_(), x.ma, hs.ten, x.goc, hs.gmail, o.cc || "", thieu, "Đã gửi"]); }
    catch (err) { sh.appendRow([vipNow_(), x.ma, hs.ten, x.goc, hs.gmail, o.cc || "", thieu, "Lỗi: " + String(err).slice(0, 120)]); }
  }
  Logger.log("Đã gửi " + gui + " thư" + (bo ? " · " + bo + " em không có Gmail" : "") + (con ? " · CÒN " + con + " thư chưa gửi vì hết lượt Gmail hôm nay – mai thầy chạy lại tbsGuiTatCa." : " · xong hết.") +
    " Gmail còn " + MailApp.getRemainingDailyQuota() + " lượt.");
}
