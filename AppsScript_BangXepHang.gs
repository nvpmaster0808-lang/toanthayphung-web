/* =====================================================================
   VẠN GIỚI TOÁN TIÊN – BẢNG PHONG THẦN (máy chủ bảng xếp hạng) – toanthayphung.vn
   Dán TOÀN BỘ file này vào Apps Script của một Google Sheet MỚI (Tiện ích mở rộng → Apps Script),
   rồi Triển khai → Tùy chọn triển khai mới → Ứng dụng web (Thực thi: Tôi · Ai có quyền truy cập: Bất kỳ ai).

   Sheet tự tạo 3 tab:
   • BXH       – mỗi học sinh 1 dòng (đạo hiệu, lớp, tu vi, tu vi tuần, chuỗi đúng…).
                 Muốn ẨN một tên không phù hợp: gõ 1 vào cột "an" của dòng đó.
   • ThanToc   – kỷ lục Thần Tốc Thí Luyện của từng học sinh, từng chương.
   • VinhDanh  – top 3 Vấn Đạo Bảng của mỗi tuần (tự ghi lúc sang tuần mới).

   Bản 2 (23/11/2026) – tối ưu cho nhiều máy chơi cùng lúc:
   • Gửi thành tích chỉ đọc/ghi đúng 1 dòng của học sinh (tìm bằng TextFinder + nhớ số dòng), không đọc cả bảng, không khoá.
   • Bảng xếp hạng tính lại tối đa 1 lần/phút; trong lúc tính, mọi người vẫn được xem bản cũ ngay (không phải chờ).
   • Bản tổng hợp lớn được chia nhỏ để lưu đệm được cả khi có hàng nghìn học sinh.
   • Thần Tốc nhận cả chương của Thí Luyện Giới (hsg) và Hỗn Độn Giới (dgnl).

   Bản 3 (23/11/2026) – CHỐNG GIAN LẬN, CHỐNG PHÁ (đi cùng trò chơi bản 12):
   • Người chơi mới chỉ được nhận tối đa 600 tu vi ở lần gửi đầu (trước là 6000); sau đó tối đa ~1 tu vi/giây chơi thật.
   • Trần tu vi mỗi ngày cho một người (TV_MOI_NGAY) – sửa số trên máy cũng không "nhảy vọt" lên đầu bảng được.
   • Gửi số vô lí (nhiều hơn mức cho phép rất nhiều) → ghi vào tab NhatKy; 3 lần → tự ẩn khỏi bảng (cột an = "nghi").
   • Thần Tốc dưới 15 giây, chữ ký sai… đều được ghi vào NhatKy để thầy xem.
   • Chặn tạo hàng loạt người chơi ảo (tối đa NEW_ID_MOI_GIO người mới/giờ) và chặn gửi dồn dập toàn máy chủ (REQ_MOI_PHUT).
   • Cột "an" của tab BXH: để trống = hiện · 1 = ẩn · khoa = ẩn và KHÔNG cộng điểm nữa · nghi = máy tự ẩn (xoá đi là hiện lại).
   CẬP NHẬT: dán đè toàn bộ file này → Lưu → Triển khai → Quản lý các bản triển khai → ✏️ Chỉnh sửa → "Phiên bản mới"
   → Triển khai (đường link giữ nguyên, không phải sửa web).
   ===================================================================== */
const SALT = "VanGioiToanTien-2026";   // phải giống SALT trong assets/tro-choi.js
const TOP = 30;                        // số người hiện trên mỗi bảng
const H_BXH = ["id", "dao_hieu", "lop", "tu_vi", "tuan", "tu_vi_tuan", "chuoi_dung", "cap_nhat", "an", "ms", "tu_an", "nghi_van", "ngay", "tu_vi_ngay"];
/* ---- ngưỡng chống gian lận (thầy có thể chỉnh) ---- */
const TV_DAU = 600;          // lần gửi đầu tiên của người chơi mới được nhận tối đa
const TV_MOI_LAN = 3000;     // trần mỗi lần gửi
const TV_MOI_NGAY = 5000;    // trần mỗi ngày cho một người chơi
const NEW_ID_MOI_GIO = 400;  // tối đa người chơi mới mỗi giờ (chống tạo tài khoản ảo hàng loạt)
const REQ_MOI_PHUT = 1500;   // tổng số lượt gửi/xem mỗi phút toàn máy chủ (chống phá)
const H_TT = ["id", "chuong", "ms", "thoi_gian", "cap_nhat"];
const H_VD = ["tuan", "tu_ngay", "hang", "id", "dao_hieu", "tu_vi_tuan"];
const TU_CAM = ["địt", "đụ", "lồn", "cặc", "buồi", "đéo", "đĩ", "vcl", "vkl", "vl", "clm", "cmm", "đmm", "dmm", "đcm", "dcm", "đm", "dm", "đkm", "óc chó", "fuck", "shit", "bitch", "sex", "porn"];

function doGet(e) {
  const p = (e && e.parameter) || {};
  let out;
  try {
    if (!demYeuCau_()) out = { ok: false, loi: "máy chủ bận, thử lại sau" };
    else if (p.a === "nop") out = nop_(p);
    else if (p.a === "bang") out = bang_(p);
    else out = { ok: true, ten: "Vạn Giới Toán Tiên – Bảng Phong Thần", tuan: wk_() };
  } catch (err) { out = { ok: false, loi: String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- tiện ích ---------- */
function wk_(t) { return Math.floor(((t || Date.now()) + 7 * 3600e3 + 3 * 864e5) / 6048e5); }      // tuần bắt đầu 0h thứ Hai giờ VN
function wkStart_(w) { return new Date((w * 7 - 3) * 864e5 - 7 * 3600e3); }
function hash_(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function sh_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name); s.appendRow(head); s.setFrozenRows(1);
    s.getRange(1, 1, 1, head.length).setFontWeight("bold").setBackground("#0b1f3a").setFontColor("#f1d27a");
  }
  return s;
}
function an_(r) { return !!String(r[8] || "").trim() || !!String(r[10] || "").trim(); }   // true = không hiện trên bảng
function demYeuCau_() {
  const c = CacheService.getScriptCache(), k = "rq" + Math.floor(Date.now() / 60000), n = +(c.get(k) || 0) + 1;
  c.put(k, String(n), 120); return n <= REQ_MOI_PHUT;
}
function nhatKy_(id, ten, loai, ct) {
  try {
    const s = sh_("NhatKy", ["thoi_gian", "id", "dao_hieu", "loai", "chi_tiet"]);
    if (s.getLastRow() > 5000) s.deleteRows(2, 1000);
    s.appendRow([new Date(), id, ten, loai, String(ct).slice(0, 300)]);
  } catch (e) { }
}
function rows_(s, w) { const n = s.getLastRow(); return n > 1 ? s.getRange(2, 1, n - 1, w).getValues() : []; }
function sach_(t) {
  t = String(t || "").replace(/[<>"'`\\]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
  if (t.length < 2) return "";
  const thuong = " " + t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, " ") + " ";
  for (const w of TU_CAM) {
    if (w.length <= 3 ? thuong.indexOf(" " + w + " ") >= 0 : thuong.indexOf(w) >= 0) return "Đạo hữu ẩn danh";
  }
  return t;
}

/* ---------- học sinh gửi thành tích ---------- */
function rowOf_(s, id, cache) {           // số dòng của học sinh: nhớ trong bộ đệm 6 giờ, nếu quên thì tìm bằng TextFinder
  const c = cache.get("r_" + id);
  if (c) { const r = +c; if (r > 1 && String(s.getRange(r, 1).getValue()) === id) return r; }
  const f = s.getRange(2, 1, Math.max(1, s.getLastRow() - 1), 1).createTextFinder(id).matchEntireCell(true).findNext();
  const r = f ? f.getRow() : -1;
  if (r > 0) cache.put("r_" + id, String(r), 21600);
  return r;
}
function nop_(p) {
  const id = String(p.id || "").replace(/[^a-z0-9]/gi, "").slice(0, 20);
  if (id.length < 8) return { ok: false, loi: "id" };
  const d = Math.max(0, Math.min(100000, parseInt(p.d, 10) || 0));
  const sk = Math.max(0, Math.min(100000, parseInt(p.sk, 10) || 0));
  const tt = String(p.tt || "").slice(0, 400);
  if (hash_([id, d, sk, tt].join("|") + "|" + SALT).toString(36) !== String(p.h || "")) { nhatKy_(id, p.ten, "chu_ky_sai", "d=" + p.d + " sk=" + p.sk); return { ok: false, loi: "chữ ký" }; }

  const cache = CacheService.getScriptCache();
  if (cache.get("n_" + id)) return { ok: false, loi: "nhanh quá, thử lại sau ít giây" };
  cache.put("n_" + id, "1", 8);

  const ten = sach_(p.ten), lop = /^([1-9]|10|11|12)$/.test(String(p.lop)) ? String(p.lop) : "";
  const now = Date.now(), w = wk_(now);
  if (cache.get("vdw") !== String(w)) vinhDanh_(w);
  const s = sh_("BXH", H_BXH), row = rowOf_(s, id, cache);
  if (!cache.get("hd3")) { s.getRange(1, 1, 1, H_BXH.length).setValues([H_BXH]); cache.put("hd3", "1", 21600); }   // thêm tiêu đề cột mới
  const v = row > 0 ? s.getRange(row, 1, 1, H_BXH.length).getValues()[0] : null, moi = !v;
  if (moi) {                               // chống tạo hàng loạt người chơi ảo
    const kh = "new" + Math.floor(now / 3600e3), nn = +(cache.get(kh) || 0) + 1;
    if (nn > NEW_ID_MOI_GIO) { nhatKy_(id, ten, "qua_nhieu_nguoi_moi", nn); return { ok: false, loi: "máy chủ bận, thử lại sau" }; }
    cache.put(kh, String(nn), 3700);
  } else if (String(v[8]).trim() === "khoa") {   // thầy đã khoá: không cộng gì thêm
    return { ok: true, nhan: d, tv: +v[3] || 0, wtv: +v[4] === w ? (+v[5] || 0) : 0, sk: +v[6] || 0, dh: [], vinh: [] };
  }
  const tv0 = moi ? 0 : (+v[3] || 0), wk0 = moi ? w : (+v[4] || 0), wtv0 = (moi || wk0 !== w) ? 0 : (+v[5] || 0), sk0 = moi ? 0 : (+v[6] || 0), last = moi ? 0 : (+v[9] || 0);
  const hom = Utilities.formatDate(new Date(now), "Asia/Ho_Chi_Minh", "yyyyMMdd"), ngay0 = (!moi && String(v[12]) === hom) ? (+v[13] || 0) : 0;
  // chống gian lận: mỗi giây chơi tối đa ~1 tu vi, có trần mỗi lần và mỗi ngày
  let cho = moi ? TV_DAU : Math.min(TV_MOI_LAN, 60 + Math.floor((now - last) / 1000));
  cho = Math.max(0, Math.min(cho, TV_MOI_NGAY - ngay0));
  const nhan = Math.min(d, cho), tv = tv0 + nhan, wtv = wtv0 + nhan;
  const sk1 = Math.max(sk0, Math.min(sk, sk0 + nhan));          // mỗi câu đúng ≥ 1 tu vi → chuỗi không thể tăng nhanh hơn tu vi
  let an = moi ? "" : v[8], nghi = moi ? 0 : (+v[11] || 0);
  if (d > Math.max(2000, cho * 5)) {       // số gửi lên vô lí – không thể chơi thật mà có
    nghi++; nhatKy_(id, ten || (v && v[1]), "tu_vi_bat_thuong", "gửi " + d + ", cho phép " + cho + ", lần " + nghi);
    if (nghi >= 3 && !String(an || "").trim()) an = "nghi";
  }
  const vals = [id, ten || (moi ? "Đạo hữu" : v[1]), lop || (moi ? "" : v[2]), tv, w, wtv, sk1, new Date(now), an, now, String(p.an) === "1" ? 1 : "", nghi, hom, ngay0 + nhan];
  if (moi) s.appendRow(vals); else s.getRange(row, 1, 1, vals.length).setValues([vals]);

  if (tt) {
    const s2 = sh_("ThanToc", H_TT), n2 = s2.getLastRow();
    const mine = n2 > 1 ? s2.getRange(2, 1, n2 - 1, 1).createTextFinder(id).matchEntireCell(true).findAll().map(r => r.getRow()) : [];
    const cur = {}; mine.forEach(r => { const x = s2.getRange(r, 1, 1, 3).getValues()[0]; if (String(x[0]) === id) cur[String(x[1])] = { r, ms: +x[2] }; });
    tt.split(",").slice(0, 20).forEach(x => {
      const m = /^([a-z0-9]{1,4}\|\d{1,2}):(\d{4,8})$/.exec(x); if (!m) return;
      const k = m[1], ms = +m[2]; if (ms < 15000 || ms > 3600000) { nhatKy_(id, ten, "than_toc_vo_li", k + " " + ms + "ms"); return; }
      const line = [id, k, ms, (ms / 1000).toFixed(1) + " giây", new Date(now)], o = cur[k];
      if (!o) { s2.appendRow(line); cur[k] = { r: 0, ms }; }
      else if (ms < o.ms && o.r) { s2.getRange(o.r, 1, 1, line.length).setValues([line]); o.ms = ms; }
    });
  }
  const B = bundle_();                     // bản đệm (có thể cũ tối đa ~1 phút) – không tính lại mỗi lần gửi
  return { ok: true, nhan, tv, wtv, sk: sk1, dh: B.dh[id] || [], vinh: vinhOf_(id) };
}

/* ---------- xem bảng ---------- */
function bang_(p) {
  const B = bundle_(), L = String(p.loai || "tk"), k = String(p.k || ""), id = String(p.id || ""), v = +p.v || 0;
  let ds, vals, asc = false;
  if (L === "tt") { ds = B.tt[k] || []; vals = B.vt[k] || []; asc = true; }
  else if (B[L]) { ds = B[L]; vals = B.vals[L]; }
  else return { ok: false, loi: "loai" };
  let hang = 0;
  if (v > 0) {                         // vals đã sắp xếp: tìm hạng bằng chia đôi
    let lo = 0, hi = vals.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (asc ? vals[m] < v : vals[m] > v) lo = m + 1; else hi = m; }
    hang = lo + 1;
  }
  const out = {
    ok: true, w: B.w, n: vals.length, toi: { hang, v },
    ds: ds.map(r => ({ ten: r.ten, lop: r.lop, v: r.v, tv: r.tv, dh: B.dh[r.id] || [], me: r.id === id ? 1 : 0 }))
  };
  if (L === "vd") { out.het = (B.w + 1) * 6048e5 - 3 * 864e5 - 7 * 3600e3 - Date.now(); out.cu = vinhTuan_(B.w - 1); }
  return out;
}

/* ---------- tổng hợp các bảng: tính lại tối đa 1 lần/phút, ai đến trong lúc đang tính thì xem bản cũ ---------- */
function cGet_(cache, name) {           // đọc bản đệm đã chia nhỏ
  const meta = cache.get(name); if (!meta) return null;
  const [g, n] = meta.split(":"), keys = []; for (let i = 0; i < +n; i++) keys.push(name + g + "_" + i);
  const got = cache.getAll(keys); let j = "";
  for (const k of keys) { if (got[k] == null) return null; j += got[k]; }
  try { return JSON.parse(j); } catch (e) { return null; }
}
function cPut_(cache, name, obj, ttl) {
  const j = JSON.stringify(obj), g = Date.now().toString(36), parts = {}, n = Math.ceil(j.length / 90000);
  if (n > 30) return;
  for (let i = 0; i < n; i++) parts[name + g + "_" + i] = j.slice(i * 90000, (i + 1) * 90000);
  cache.putAll(parts, Math.min(21600, ttl + 120)); cache.put(name, g + ":" + n, ttl);
}
function bundle_() {
  const cache = CacheService.getScriptCache();
  let B = cGet_(cache, "bx");
  if (B) return B;
  const old = cGet_(cache, "bxo"), lock = LockService.getScriptLock();
  if (!lock.tryLock(old ? 0 : 15000)) return old || tinh_();
  try {
    B = cGet_(cache, "bx"); if (B) return B;          // người khác vừa tính xong
    B = tinh_(); cPut_(cache, "bx", B, 60); cPut_(cache, "bxo", B, 21600);
    return B;
  } finally { lock.releaseLock(); }
}
function tinh_() {
  const w = wk_();
  const P = rows_(sh_("BXH", H_BXH), H_BXH.length)
    .filter(r => r[0] && !an_(r))
    .map(r => ({ id: String(r[0]), ten: String(r[1]), lop: String(r[2]), tv: +r[3] || 0, wtv: (+r[4] === w) ? (+r[5] || 0) : 0, sk: +r[6] || 0, t: +r[9] || 0 }));
  const pm = {}; P.forEach(x => pm[x.id] = x);
  const by = f => P.filter(x => x[f] > 0).sort((a, b) => b[f] - a[f] || a.t - b.t);
  const tk = by("tv"), vd = by("wtv"), dn = by("sk");
  const top = (arr, f) => arr.slice(0, TOP).map(x => ({ id: x.id, ten: x.ten, lop: x.lop, tv: x.tv, v: x[f] }));
  const ttAll = {};
  rows_(sh_("ThanToc", H_TT), 3).forEach(r => { const x = pm[String(r[0])]; if (!x || !(+r[2] > 0)) return; (ttAll[r[1]] = ttAll[r[1]] || []).push({ id: x.id, ten: x.ten, lop: x.lop, tv: x.tv, v: +r[2] }); });
  const tt = {}, vt = {};
  Object.keys(ttAll).forEach(k => { const a = ttAll[k].sort((x, y) => x.v - y.v); tt[k] = a.slice(0, TOP); vt[k] = a.map(x => x.v); });
  const dh = {}, add = (id, code) => (dh[id] = dh[id] || []).push(code);
  tk.slice(0, 3).forEach((x, i) => add(x.id, "tk" + (i + 1)));
  vd.slice(0, 3).forEach((x, i) => add(x.id, "vd" + (i + 1)));
  dn.slice(0, 3).forEach((x, i) => add(x.id, "dn" + (i + 1)));
  Object.keys(tt).forEach(k => tt[k].slice(0, 3).forEach((x, i) => add(x.id, "tt" + (i + 1) + ":" + k)));
  return { w, tk: top(tk, "tv"), vd: top(vd, "wtv"), dn: top(dn, "sk"), tt, vt, dh, vals: { tk: tk.map(x => x.tv), vd: vd.map(x => x.wtv), dn: dn.map(x => x.sk) } };
}

/* ---------- vinh danh top 3 tuần trước (chạy 1 lần khi sang tuần mới) ---------- */
function vinhDanh_(w) {
  const cache = CacheService.getScriptCache(), pr = PropertiesService.getScriptProperties();
  if ((+pr.getProperty("vd_tuan") || 0) >= w - 1) { cache.put("vdw", String(w), 3600); return; }
  const lock = LockService.getScriptLock(); if (!lock.tryLock(10000)) return;
  try { if ((+pr.getProperty("vd_tuan") || 0) < w - 1) ghiVinh_(w); cache.put("vdw", String(w), 3600); } finally { lock.releaseLock(); }
}
function ghiVinh_(w) {
  const pr = PropertiesService.getScriptProperties();
  const cu = w - 1;
  const top3 = rows_(sh_("BXH", H_BXH), H_BXH.length)
    .filter(r => r[0] && +r[4] === cu && +r[5] > 0 && !an_(r))
    .sort((a, b) => (+b[5]) - (+a[5]) || (+a[9]) - (+b[9])).slice(0, 3);
  const s = sh_("VinhDanh", H_VD);
  top3.forEach((r, i) => s.appendRow([cu, Utilities.formatDate(wkStart_(cu), "Asia/Ho_Chi_Minh", "dd/MM/yyyy"), i + 1, String(r[0]), String(r[1]), +r[5]]));
  pr.setProperty("vd_tuan", String(cu));
  CacheService.getScriptCache().remove("vinh");
}
function vinhAll_() {
  const cache = CacheService.getScriptCache(), c = cache.get("vinh");
  if (c) return JSON.parse(c);
  const a = rows_(sh_("VinhDanh", H_VD), H_VD.length).map(r => ({ w: +r[0], h: +r[2], id: String(r[3]), ten: String(r[4]), v: +r[5] }));
  const j = JSON.stringify(a); if (j.length < 95000) cache.put("vinh", j, 300);
  return a;
}
function vinhOf_(id) { return vinhAll_().filter(x => x.id === id).sort((a, b) => b.w - a.w).slice(0, 10).map(x => ({ w: x.w, h: x.h })); }
function vinhTuan_(w) { return vinhAll_().filter(x => x.w === w).sort((a, b) => a.h - b.h).map(x => ({ h: x.h, ten: x.ten, v: x.v })); }

/* Chạy thử 1 lần trong trình soạn thảo (chọn hàm caiDat → Chạy) để tạo sẵn 3 tab và cấp quyền */
function caiDat() { sh_("BXH", H_BXH).getRange(1, 1, 1, H_BXH.length).setValues([H_BXH]); sh_("ThanToc", H_TT); sh_("VinhDanh", H_VD); sh_("NhatKy", ["thoi_gian", "id", "dao_hieu", "loai", "chi_tiet"]); Logger.log("Đã tạo tab BXH, ThanToc, VinhDanh. Tuần hiện tại: " + wk_()); }
