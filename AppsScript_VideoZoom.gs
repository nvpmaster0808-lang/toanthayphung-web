/**
 * ======================================================================
 *  VIDEO ZOOM → ĐỔI TÊN THEO BÀI HỌC + GẮN LÊN LỘ TRÌNH  (bản 1 – 07/12/2026)
 *  Dự án Apps Script gắn với Sheet lộ trình BGO. Cần bật dịch vụ nâng cao
 *  "YouTube Data API v3" (mục Dịch vụ +, mã nhận diện: YouTube).
 * ----------------------------------------------------------------------
 *  Mỗi 30 phút máy làm:
 *   1. Đọc các video mới tải lên kênh YouTube của thầy.
 *   2. Chỉ xử lý video còn TÊN MẶC ĐỊNH CỦA ZOOM (GMT20261209-111405_Recording…,
 *      2026-12-09 18.14.05 …, zoom_0, video1234567, Zoom Meeting…). Video khác để nguyên.
 *   3. Lấy giờ quay → tra tab "THỜI KHOÁ BIỂU" ra lớp, khoá, ca → tra tab lộ trình
 *      của khoá (2K9 → tab "2009") đúng tuần → tên bài ca cơ bản / ca mở rộng.
 *      (Ca nào ghi "TUẦN TRƯỚC" trong cột BÀI DẠY thì lấy bài của tuần trước.)
 *   4. Đổi tên video theo MẪU_TÊN, cho vào playlist của bài (tab "DANH SÁCH PLAYLIST",
 *      không thấy thì tìm theo tên playlist, vẫn không có thì tạo mới – Không công khai),
 *      ghi đủ link playlist vào lộ trình (cột LINK VIDEO / LINK VIDEO MỞ RỘNG).
 *   5. Ghi nhật ký tab "VIDEO ZOOM ĐÃ XỬ LÝ". Video không khớp lịch → để nguyên tên,
 *      ghi "CHƯA KHỚP" và gửi thư báo thầy (mỗi video một lần).
 *  Thầy sửa tên / lịch tay thì máy không đụng lại (video đã có trong nhật ký).
 * ======================================================================
 */

var VZ_TKB = 'THỜI KHOÁ BIỂU';
var VZ_PL = 'DANH SÁCH PLAYLIST';
var VZ_LOG = 'VIDEO ZOOM ĐÃ XỬ LÝ';
var VZ_TZ = 'Asia/Ho_Chi_Minh';
var VZ_SO_VIDEO = 30;          // số video mới nhất được xem mỗi lần
var VZ_CA_DAI_GIO = 3.5;       // một ca dài tối đa (giờ) – để đoán ca từ giờ tạo file

/* Mẫu tên video – thầy muốn đổi thì sửa dòng này.
   {bai} tên bài · {lop} lớp · {khoa} 2K9 · {ca} Ca cơ bản / Ca mở rộng · {nhom} nhóm 1/2 · {ngay} 09/12/2026 */
var VZ_MAU_TEN = '{bai} · Toán {lop} · {khoa} · {ca}{nhom} · {ngay}';

/* ------------------------------ MENU + CÀI ĐẶT ------------------------------ */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('🎬 Video Zoom')
    .addItem('Xử lý video mới ngay', 'vzChay')
    .addItem('Cài chạy tự động 30 phút/lần', 'vzCaiDat')
    .addItem('Kiểm tra kết nối kênh YouTube', 'vzKiemTra')
    .addToUi();
}

function vzCaiDat() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'vzChay') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('vzChay').timeBased().everyMinutes(30).create();
  vzLog_();
  Logger.log(vzKiemTra());
  vzChay();
}

function vzKiemTra() {
  var ch = YouTube.Channels.list('snippet,contentDetails', { mine: true }).items || [];
  var s = ch.length ? 'Đã kết nối kênh: ' + ch[0].snippet.title : 'Không tìm thấy kênh YouTube của tài khoản này';
  Logger.log(s);
  try { SpreadsheetApp.getActive().toast(s, '🎬 Video Zoom', 8); } catch (e) { }
  return s;
}

/* ------------------------------ CHẠY CHÍNH ------------------------------ */
function vzChay() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;
  try {
    var ss = SpreadsheetApp.getActive(), log = vzLog_();
    try { vzLichSu(); } catch (e) { Logger.log('Bổ sung lộ trình: ' + e); }   // làm tiếp phần bổ sung 3 tháng trước nếu còn
    try { var np = vzTaoPlaylist(); if (np) Logger.log('Đã tạo thêm ' + np + ' danh sách phát.'); } catch (e) { Logger.log('Tạo danh sách phát: ' + e); }
    var daXuLy = {};
    var lv = log.getLastRow() > 1 ? log.getRange(2, 2, log.getLastRow() - 1, 1).getValues() : [];
    lv.forEach(function (r) { daXuLy[r[0]] = 1; });
    var tkb = vzDocTkb_(ss);
    var ch = (YouTube.Channels.list('contentDetails', { mine: true }).items || [])[0];
    if (!ch) return;
    var up = ch.contentDetails.relatedPlaylists.uploads;
    var items = YouTube.PlaylistItems.list('contentDetails', { playlistId: up, maxResults: VZ_SO_VIDEO }).items || [];
    var ids = items.map(function (i) { return i.contentDetails.videoId; }).filter(function (id) { return !daXuLy[id]; });
    if (!ids.length) return;
    var vids = YouTube.Videos.list('snippet,fileDetails,status', { id: ids.join(',') }).items || [];
    var plCache = null, n = 0;
    vids.forEach(function (v) {
      var cu = v.snippet.title;
      if (!vzLaTenZoom_(cu) && !vzLaTenThay_(v)) return;  // không phải video bài giảng mới → để nguyên
      var t = vzGioQuay_(v);
      if (!t) return;
      var kq = vzTimCa_(ss, tkb, t, cu);
      if (!kq || !kq.bai) {
        log.appendRow([vzNgay_(new Date(), 'dd/MM/yyyy HH:mm'), v.id, cu, '', '', '', '', '', '', 'CHƯA KHỚP LỊCH – thầy đổi tên, gắn tay', vzNgay_(t.thoiDiem, 'dd/MM/yyyy HH:mm')]);
        vzBao_('Video chưa khớp lịch: ' + cu + '\nhttps://youtu.be/' + v.id + '\nGiờ quay: ' + vzNgay_(t.thoiDiem, 'dd/MM/yyyy HH:mm'));
        return;
      }
      var ten = VZ_MAU_TEN.replace('{bai}', kq.bai).replace('{lop}', kq.lop).replace('{khoa}', kq.khoa)
        .replace('{ca}', kq.mr ? 'Ca mở rộng' : 'Ca cơ bản').replace('{nhom}', kq.nhom ? ' ' + kq.nhom : '')
        .replace('{ngay}', vzNgay_(t.thoiDiem, 'dd/MM/yyyy'));
      if (ten.length > 100) ten = ten.slice(0, 100);
      // 1) đổi tên (giữ mô tả, thẻ, danh mục)
      var sn = v.snippet;
      YouTube.Videos.update({ id: v.id, snippet: { title: ten, description: sn.description || '', tags: sn.tags || [], categoryId: sn.categoryId, defaultLanguage: sn.defaultLanguage } }, 'snippet');
      // 2) playlist
      if (!plCache) plCache = vzPlaylistCuaToi_();
      var pl = vzLayPlaylist_(ss, kq, plCache);
      var trongPl = YouTube.PlaylistItems.list('contentDetails', { playlistId: pl.id, videoId: v.id }).items || [];
      if (!trongPl.length) vzThem_(pl.id, v.id);
      // 3) link playlist vào lộ trình
      var link = 'https://www.youtube.com/playlist?list=' + pl.id;
      var cellLink = kq.sheet.getRange(kq.hang, kq.cotLink);
      if (String(cellLink.getValue()).trim() !== link) cellLink.setValue(link);
      log.appendRow([vzNgay_(new Date(), 'dd/MM/yyyy HH:mm'), v.id, cu, ten, kq.lop, kq.khoa, (kq.mr ? 'Mở rộng' : 'Cơ bản') + (kq.nhom ? ' ' + kq.nhom : ''), kq.bai, link, 'XONG', vzNgay_(t.thoiDiem, 'dd/MM/yyyy HH:mm')]);
      n++;
    });
    if (n) Logger.log('Đã xử lý ' + n + ' video.');
  } finally { lock.releaseLock(); }
}

/* ------------------------------ NHẬN DIỆN VIDEO ZOOM ------------------------------ */
function vzLaTenZoom_(s) {
  s = String(s || '');
  return /GMT\d{8}-\d{6}/i.test(s) || /\d{4}-\d{2}-\d{2} \d{2}\.\d{2}\.\d{2}/.test(s) ||
    /^(zoom_\d+|video\d{5,}|audio\d{5,}|Recording\b|Zoom Meeting|Cuộc họp Zoom|Phòng họp cá nhân)/i.test(s.trim());
}

/* Video thầy tự đặt tên kiểu "LỚP 12-…" (tải lên từ 07/12/2026) cũng được xử lý, lấy ngày tải lên + lớp + chữ MỞ RỘNG. */
var VZ_TU_NGAY = new Date(Date.UTC(2026, 11, 6, 17));
function vzLaTenThay_(v) {
  return /^\s*(?:LỚP|Lớp|lớp)\s*\d/.test(v.snippet.title) && new Date(v.snippet.publishedAt) >= VZ_TU_NGAY;
}

/* Giờ quay: ưu tiên giờ trong tên file Zoom (giờ BẮT ĐẦU), không có thì giờ tạo file (≈ giờ KẾT THÚC). */
function vzGioQuay_(v) {
  var s = v.snippet.title, m;
  if ((m = s.match(/GMT(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/i)))
    return { thoiDiem: new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6])), laGioBatDau: true };
  if ((m = s.match(/(\d{4})-(\d{2})-(\d{2}) (\d{2})\.(\d{2})\.(\d{2})/)))
    return { thoiDiem: vzTaoGioVN_(+m[1], +m[2], +m[3], +m[4], +m[5]), laGioBatDau: true };
  var fd = v.fileDetails || {}, dur = +(fd.durationMs || 0);
  if (fd.creationTime && dur > 0) return { thoiDiem: new Date(new Date(fd.creationTime).getTime() - dur), laGioBatDau: true };   // giờ tạo file − thời lượng ≈ giờ bắt đầu
  // không có giờ quay: lấy NGÀY tải lên (tải trước 5h sáng thì tính là buổi tối hôm trước)
  var up = new Date(v.snippet.publishedAt);
  if (+vzNgay_(up, 'H') < 5) up = new Date(up.getTime() - 6 * 3600e3);
  return { thoiDiem: up, theoNgay: true };
}
function vzTaoGioVN_(y, mo, d, h, mi) { return new Date(Date.UTC(y, mo - 1, d, h - 7, mi)); }   // giờ Việt Nam = UTC+7

/* ------------------------------ THỜI KHOÁ BIỂU ------------------------------ */
function vzDocTkb_(ss) {
  var v = ss.getSheetByName(VZ_TKB).getDataRange().getDisplayValues(), ds = [];
  var THU = { 'thứ 2': 1, 'thứ 3': 2, 'thứ 4': 3, 'thứ 5': 4, 'thứ 6': 5, 'thứ 7': 6, 'chủ nhật': 0 };
  for (var i = 2; i < v.length; i++) {
    var thu = THU[String(v[i][0]).trim().toLowerCase()], g = String(v[i][1]).match(/(\d{1,2})h(\d{0,2})/i);
    if (thu === undefined || !g || !v[i][2] || !v[i][3]) continue;
    var ca = String(v[i][4]);
    ds.push({ thu: thu, phut: (+g[1]) * 60 + (+g[2] || 0), lop: String(v[i][2]).trim(), khoa: String(v[i][3]).trim(),
      mr: /mở rộng|nâng cao/i.test(ca), nhom: (ca.match(/nhóm\s*\d+/i) || [''])[0].toLowerCase(),
      tuanTruoc: /tuần trước/i.test(String(v[i][5])) });
  }
  return ds;
}

/* Tìm ca đã diễn ra gần nhất trước thời điểm t (theo giờ Việt Nam). */
function vzTimCa_(ss, tkb, gq, ten) {
  var t = gq.thoiDiem, thu = +vzNgay_(t, 'u') % 7, phut = (+vzNgay_(t, 'H')) * 60 + (+vzNgay_(t, 'm'));
  var lopTen = (String(ten).match(/(?:LỚP|Lớp|lớp)\s*(\d{1,2})/) || [])[1];
  var mrTen = /MỞ RỘNG|Mở rộng|mở rộng|NÂNG CAO|Nâng cao|nâng cao|\bMR\b/.test(ten);
  var tot = null, ds = tkb.filter(function (c) { return c.thu === thu && (!lopTen || c.lop === lopTen); });
  if (gq.theoNgay) {                                     // tên thầy tự đặt: ngày tải lên + lớp + có chữ MỞ RỘNG hay không
    var hopMr = ds.filter(function (c) { return c.mr === mrTen; });
    if (hopMr.length === 1) tot = hopMr[0]; else if (ds.length === 1) tot = ds[0];
  } else ds.forEach(function (c) {
    var lech = phut - c.phut;                                  // phút tính từ giờ vào ca
    var hop = gq.laGioBatDau ? (lech >= -45 && lech <= 90) : (lech >= 0 && lech <= VZ_CA_DAI_GIO * 60);
    if (hop && (!tot || c.phut > tot.phut)) tot = c;
  });
  if (!tot) return null;
  var tab = '20' + ('0' + tot.khoa.replace(/^.*K/i, '')).slice(-2);   // 2K9 → 2009
  var sh = ss.getSheetByName(tab); if (!sh) return null;
  var hai = new Date(t.getTime() - ((thu + 6) % 7) * 864e5);     // thứ Hai của tuần
  if (tot.tuanTruoc) hai = new Date(hai.getTime() - 7 * 864e5);
  var khoaTuan = vzNgay_(hai, 'dd/MM/yyyy');
  var v = sh.getDataRange().getDisplayValues(), h = v[1] || [];
  var cBai = h.indexOf(tot.mr ? 'CA MỞ RỘNG · BÀI HỌC' : 'CA CƠ BẢN · BÀI HỌC');
  var cLink = h.indexOf(tot.mr ? 'LINK VIDEO MỞ RỘNG' : 'LINK VIDEO');
  if (cBai < 0 || cLink < 0) return null;
  for (var i = 2; i < v.length; i++) {
    if (vzChuanNgay_(v[i][1]) !== khoaTuan) continue;
    return { sheet: sh, hang: i + 1, cotLink: cLink + 1, bai: String(v[i][cBai]).trim(), lop: tot.lop, khoa: tot.khoa,
      mr: tot.mr, nhom: tot.nhom, tuan: khoaTuan };
  }
  return null;
}
function vzChuanNgay_(s) {
  var m = String(s).match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  return m ? ('0' + m[1]).slice(-2) + '/' + ('0' + m[2]).slice(-2) + '/' + m[3] : '';
}

/* ------------------------------ PLAYLIST ------------------------------ */
function vzPlaylistCuaToi_() {
  var all = {}, tok;
  do {
    var r = YouTube.Playlists.list('snippet', { mine: true, maxResults: 50, pageToken: tok });
    (r.items || []).forEach(function (p) { all[p.id] = p.snippet.title; });
    tok = r.nextPageToken;
  } while (tok);
  return all;
}

function vzLayPlaylist_(ss, kq, cache) {
  var sh = ss.getSheetByName(VZ_PL), v = sh.getDataRange().getDisplayValues();
  var khoa = 'K20' + ('0' + kq.khoa.replace(/^.*K/i, '')).slice(-2), ca = kq.mr ? 'Mở rộng' : 'Cơ bản', hang = -1;
  for (var i = 2; i < v.length; i++)
    if (String(v[i][1]).trim() === khoa && vzChuanNgay_(v[i][2]) === kq.tuan && String(v[i][3]).trim() === ca) { hang = i; break; }
  var ten = hang >= 0 ? String(v[hang][5]).trim() : kq.khoa + ' · Toán ' + kq.lop + ' · ' + (kq.mr ? 'Mở rộng ' : '') + kq.bai + (kq.mr ? '' : ' · Ca cơ bản');
  var id = '';
  // a) link đã ghi trong sheet (đủ dài và đúng là playlist của thầy)
  var m = hang >= 0 ? String(v[hang][7]).match(/list=([A-Za-z0-9_-]+)/) : null;
  if (m && cache[m[1]]) id = m[1];
  // b) tìm theo tên playlist
  if (!id) for (var k in cache) if (cache[k].trim() === ten) { id = k; break; }
  // c) chưa có thì tạo mới (Không công khai)
  if (!id) {
    var p = YouTube.Playlists.insert({ snippet: { title: ten }, status: { privacyStatus: 'unlisted' } }, 'snippet,status');
    id = p.id; cache[id] = ten;
  }
  if (hang >= 0) {
    var link = 'https://www.youtube.com/playlist?list=' + id;
    if (v[hang][7] !== link) sh.getRange(hang + 1, 8).setValue(link);
    if (String(v[hang][8]).toUpperCase() !== 'TRUE') sh.getRange(hang + 1, 9).setValue(true);
  }
  return { id: id, ten: ten };
}

/* ------------------------------ TIỆN ÍCH ------------------------------ */
function vzLog_() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(VZ_LOG);
  if (!sh) {
    sh = ss.insertSheet(VZ_LOG);
    sh.appendRow(['Thời điểm xử lý', 'Mã video', 'Tên cũ (Zoom)', 'Tên mới', 'Lớp', 'Khoá', 'Ca', 'Bài học', 'Playlist', 'Trạng thái', 'Giờ quay']);
    sh.setFrozenRows(1); sh.getRange(1, 1, 1, 11).setFontWeight('bold').setBackground('#0b1f3a').setFontColor('#f1d27a');
  }
  return sh;
}
function vzNgay_(d, f) { return Utilities.formatDate(d, VZ_TZ, f); }
function vzBao_(noiDung) {
  try { MailApp.sendEmail(Session.getEffectiveUser().getEmail(), '🎬 Video Zoom cần thầy xem', noiDung + '\n\nMở tab "' + VZ_LOG + '" trong Sheet lộ trình để xem.'); } catch (e) { }
}

/* ======================================================================
 *  BỔ SUNG LỘ TRÌNH 3 THÁNG TRƯỚC (từ video đã quay) – chạy 1 lần, tự làm tiếp
 *  • Đọc mọi video tải lên từ VZ_LS_TU đến trước tuần đầu của lộ trình.
 *  • Video có "LỚP xx" trong tên → khoá (theo K20xx/2Kxx trong tên, không có thì theo lớp
 *    ở THỜI KHOÁ BIỂU), ca (có chữ MỞ RỘNG = ca mở rộng), tuần = thứ Hai của buổi học.
 *  • Chèn đủ các tuần còn thiếu lên đầu tab khoá (đã chạy 07/12/2026; cột TUẦN sau đó được đánh lại theo tuần năm học: tuần 1 = 07/09/2026, QĐ 2308/QĐ-BGDĐT), ghi tên bài
 *    lấy từ tên video, tạo playlist "Không công khai" cho mỗi bài và cho video vào.
 *  • YouTube giới hạn lượt mỗi ngày: hết lượt thì dừng, lần chạy 30 phút sau tự làm tiếp.
 * ====================================================================== */
var VZ_LS_TU = new Date(Date.UTC(2026, 8, 6, 17));    // từ thứ Hai 07/09/2026 (giờ VN)

function vzLichSu() {
  var P = PropertiesService.getScriptProperties();
  if (P.getProperty('vzLichSuXong') === '1') return;
  var ss = SpreadsheetApp.getActive(), tkb = vzDocTkb_(ss), log = vzLog_();
  var lopKhoa = {}; tkb.forEach(function (c) { lopKhoa[c.lop] = c.khoa; });
  // 1) đọc video tải lên
  var ch = YouTube.Channels.list('contentDetails', { mine: true }).items[0], up = ch.contentDetails.relatedPlaylists.uploads;
  var ids = [], tok, het = false;
  do {
    var r = YouTube.PlaylistItems.list('contentDetails', { playlistId: up, maxResults: 50, pageToken: tok });
    (r.items || []).forEach(function (i) { if (new Date(i.contentDetails.videoPublishedAt) >= VZ_LS_TU) ids.push(i.contentDetails.videoId); else het = true; });
    tok = r.nextPageToken;
  } while (tok && !het);
  var nhom = {};                                   // khoá|thứ Hai|ca → {bai[], vid[]}
  for (var k = 0; k < ids.length; k += 50) {
    (YouTube.Videos.list('snippet', { id: ids.slice(k, k + 50).join(',') }).items || []).forEach(function (v) {
      var ten = v.snippet.title, lop = (ten.match(/(?:LỚP|Lớp|lớp)\s*(\d{1,2})/) || [])[1];
      if (!lop) return;
      var km = ten.match(/(?:K20|2K)(\d{2})/), khoa = km ? '2K' + (+km[1]) : lopKhoa[lop];
      if (!khoa) return;
      var mr = /MỞ RỘNG|Mở rộng|mở rộng|NÂNG CAO|Nâng cao|nâng cao|\bMR\b/.test(ten);
      var d = new Date(v.snippet.publishedAt); if (+vzNgay_(d, 'H') < 5) d = new Date(d.getTime() - 6 * 3600e3);
      var thu = +vzNgay_(d, 'u') % 7, hai = vzNgay_(new Date(d.getTime() - ((thu + 6) % 7) * 864e5), 'dd/MM/yyyy');
      var bai = ten.replace(/(?:LỚP|Lớp|lớp)\s*\d{1,2}/, '').replace(/MỞ RỘNG|Mở rộng|mở rộng/, '').replace(/[-_ ]*(?:K20|2K)\d{2}\b/g, '')
        .replace(/[-_ ]*VER\s*\d+/ig, '').replace(/\s*[-_]+\s*/g, ' ').replace(/\s+/g, ' ').trim();
      var key = khoa + '|' + hai + '|' + (mr ? 'MR' : 'CB');
      if (!nhom[key]) nhom[key] = { khoa: khoa, lop: lop, hai: hai, mr: mr, bai: [], vid: [] };
      if (nhom[key].bai.indexOf(bai) < 0) nhom[key].bai.push(bai);
      nhom[key].vid.push(v.id);
    });
  }
  // 2) chèn tuần còn thiếu vào từng tab khoá (chỉ làm 1 lần)
  if (P.getProperty('vzLichSuHang') !== '1') {
    var dsKhoa = {}; for (var key in nhom) dsKhoa[nhom[key].khoa] = nhom[key].lop;
    for (var kh in dsKhoa) {
      var sh = ss.getSheetByName('20' + ('0' + kh.replace(/^.*K/i, '')).slice(-2)); if (!sh) continue;
      var v = sh.getDataRange().getDisplayValues(), h = v[1], dau = vzChuanNgay_(v[2][1]);
      if (!dau) continue;
      var p = dau.split('/'), t0 = new Date(Date.UTC(+p[2], +p[1] - 1, +p[0], 5)), tuan = [];
      for (var w = 1; ; w++) { var tw = new Date(t0.getTime() - w * 7 * 864e5); if (tw < VZ_LS_TU) break; tuan.unshift({ so: 1 - w, ngay: vzNgay_(tw, 'dd/MM/yyyy') }); }
      if (!tuan.length) continue;
      var c = function (ten) { return h.indexOf(ten); };
      var rows = tuan.map(function (tw) {
        var row = h.map(function () { return ''; });
        row[0] = tw.so; row[1] = tw.ngay; row[2] = dsKhoa[kh];
        var cb = nhom[kh + '|' + tw.ngay + '|CB'], mr = nhom[kh + '|' + tw.ngay + '|MR'];
        if (cb && c('CA CƠ BẢN · BÀI HỌC') >= 0) row[c('CA CƠ BẢN · BÀI HỌC')] = cb.bai.join(' / ');
        if (mr && c('CA MỞ RỘNG · BÀI HỌC') >= 0) row[c('CA MỞ RỘNG · BÀI HỌC')] = mr.bai.join(' / ');
        if (c('GHI CHÚ') >= 0) row[c('GHI CHÚ')] = 'Bổ sung 07/12/2026 từ video đã quay' + (cb || mr ? '' : ' – tuần này chưa có video');
        return row;
      });
      sh.insertRowsBefore(3, rows.length);
      sh.getRange(3, 1, rows.length, h.length).setValues(rows).setNumberFormat('@');
    }
    P.setProperty('vzLichSuHang', '1');
  }
  // 3) playlist + cho video vào (dừng khi hết lượt YouTube, lần sau làm tiếp)
  var xong = JSON.parse(P.getProperty('vzLichSuVid') || '{}'), cache = vzPlaylistCuaToi_();
  try {
    for (var key in nhom) {
      var g = nhom[key], tenPl = g.khoa + ' · Toán ' + g.lop + ' · ' + (g.mr ? 'Mở rộng ' : '') + g.bai.join(' / ') + (g.mr ? '' : ' · Ca cơ bản');
      tenPl = tenPl.slice(0, 150);
      if (g.vid.every(function (x) { return xong[x]; })) continue;   // nhóm đã xong (thầy có thể đã sửa tay)
      var id = ''; for (var pid in cache) if (cache[pid].trim() === tenPl) { id = pid; break; }
      if (!id) { id = YouTube.Playlists.insert({ snippet: { title: tenPl }, status: { privacyStatus: 'unlisted' } }, 'snippet,status').id; cache[id] = tenPl; }
      g.vid.forEach(function (vid) {
        if (xong[vid]) return;
        vzThem_(id, vid);
        xong[vid] = 1; log.appendRow([vzNgay_(new Date(), 'dd/MM/yyyy HH:mm'), vid, '', '', g.lop, g.khoa, g.mr ? 'Mở rộng' : 'Cơ bản', g.bai.join(' / '), 'https://www.youtube.com/playlist?list=' + id, 'XONG – bổ sung lộ trình', 'tuần ' + g.hai]);
      });
      // ghi link playlist vào lộ trình
      var sh2 = ss.getSheetByName('20' + ('0' + g.khoa.replace(/^.*K/i, '')).slice(-2)), v2 = sh2.getDataRange().getDisplayValues();
      var cl = v2[1].indexOf(g.mr ? 'LINK VIDEO MỞ RỘNG' : 'LINK VIDEO');
      for (var i = 2; i < v2.length; i++) if (vzChuanNgay_(v2[i][1]) === g.hai) { if (!String(v2[i][cl]).trim()) sh2.getRange(i + 1, cl + 1).setValue('https://www.youtube.com/playlist?list=' + id); break; }
    }
    P.setProperty('vzLichSuXong', '1');
  } finally { P.setProperty('vzLichSuVid', JSON.stringify(xong)); }
}

/* Cho video vào playlist, YouTube báo lỗi tạm thời thì đợi rồi thử lại (tối đa 4 lần). */
function vzThem_(pl, vid) {
  for (var i = 0; ; i++) {
    try { return YouTube.PlaylistItems.insert({ snippet: { playlistId: pl, resourceId: { kind: 'youtube#video', videoId: vid } } }, 'snippet'); }
    catch (e) { if (i >= 3 || /quota/i.test(String(e))) throw e; Utilities.sleep(3000 * (i + 1)); }
  }
}

/* ======================================================================
 *  TẠO TRƯỚC CÁC DANH SÁCH PHÁT CÒN THIẾU (tab "DANH SÁCH PLAYLIST")
 *  Dòng nào cột ĐÃ TẠO? chưa TRUE → tạo playlist "Không công khai" đúng tên cột F
 *  (có sẵn playlist cùng tên thì dùng lại), ghi link cột H, tick cột I và ghi link
 *  vào lộ trình của khoá (ô LINK VIDEO / LINK VIDEO MỞ RỘNG còn trống).
 *  Hết lượt YouTube trong ngày thì dừng, lần chạy 30 phút sau tự làm tiếp.
 * ====================================================================== */
function vzTaoPlaylist() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(VZ_PL), v = sh.getDataRange().getDisplayValues();
  var can = [];
  for (var i = 2; i < v.length; i++) if (String(v[i][5]).trim() && String(v[i][8]).toUpperCase() !== 'TRUE') can.push(i);
  if (!can.length) return 0;
  var cache = vzPlaylistCuaToi_(), n = 0, tabs = {};
  for (var j = 0; j < can.length; j++) {
    var r = can[j], ten = String(v[r][5]).trim().slice(0, 150), id = '';
    for (var k in cache) if (cache[k].trim() === ten) { id = k; break; }
    if (!id) { id = YouTube.Playlists.insert({ snippet: { title: ten }, status: { privacyStatus: 'unlisted' } }, 'snippet,status').id; cache[id] = ten; }
    var link = 'https://www.youtube.com/playlist?list=' + id;
    sh.getRange(r + 1, 8, 1, 2).setValues([[link, true]]); n++;
    // ghi vào lộ trình
    var tab = '20' + ('0' + String(v[r][1]).replace(/^.*K20?/i, '')).slice(-2), lt = ss.getSheetByName(tab);
    if (!lt) continue;
    if (!tabs[tab]) tabs[tab] = lt.getDataRange().getDisplayValues();
    var lv = tabs[tab], cl = lv[1].indexOf(/mở rộng/i.test(v[r][3]) ? 'LINK VIDEO MỞ RỘNG' : 'LINK VIDEO'), tuan = vzChuanNgay_(v[r][2]);
    if (cl < 0) continue;
    for (var h = 2; h < lv.length; h++) if (vzChuanNgay_(lv[h][1]) === tuan) {
      if (!String(lv[h][cl]).trim()) { lt.getRange(h + 1, cl + 1).setValue(link); lv[h][cl] = link; }
      break;
    }
  }
  return n;
}
