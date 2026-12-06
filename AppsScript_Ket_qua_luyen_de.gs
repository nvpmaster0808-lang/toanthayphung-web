/* =====================================================================
   APPS SCRIPT – CHẤM BÀI & LƯU KẾT QUẢ LUYỆN ĐỀ (Toán Thầy Phùng) – PHIÊN BẢN 2 (BẢO MẬT)
   ---------------------------------------------------------------------
   Phiên bản này:
   • Chấm bài NGAY TRÊN GOOGLE: đáp án + lời giải nằm trong tab "Luyện đề" (không công khai),
     học sinh chỉ nhận đáp án/lời giải SAU KHI nộp bài.
   • Chống gửi bài giả hàng loạt: mỗi lượt làm bài có "vé" ký số; giới hạn số bài nộp mỗi phút.
   • Chống chèn công thức độc vào Sheet (tên bắt đầu bằng = + - @).
   • Khoá 15 phút khi nhập sai mật khẩu xem kết quả quá nhiều lần.
   • Lượt truy cập: mỗi máy chỉ tính 1 lượt / 30 phút (không bị bơm số ảo).

   CÁCH CẬP NHẬT (giữ nguyên link cũ, không phải sửa web):
   1. Mở Google Sheet tài liệu → Tiện ích mở rộng → Apps Script.
   2. Ghi lại MẬT KHẨU cũ ở dòng MAT_KHAU, rồi xoá hết nội dung cũ, dán toàn bộ file này,
      sửa lại MAT_KHAU đúng mật khẩu cũ của thầy → bấm 💾 Lưu.
   3. Triển khai → Quản lý các bản triển khai → bấm ✏ (biểu tượng bút) ở bản đang dùng →
      Phiên bản: "Phiên bản mới" → Triển khai. (Link /exec giữ nguyên.)
   4. Nếu Google hỏi cấp quyền: Xem xét quyền → chọn tài khoản → Nâng cao → Đi tới… → Cho phép.
   ===================================================================== */
const MAT_KHAU = "DOI_MAT_KHAU_NAY";   // mật khẩu thầy dùng để xem thống kê trên web
const TEN_TAB  = "Kết quả";
const TAB_DE   = "Luyện đề";            // tab gốc chứa đề + đáp án + lời giải (KHÔNG công khai tab này)
const SO_LUOT_BAN_DAU = 0;              // muốn tổng lượt truy cập bắt đầu từ số khác 0 thì sửa ở đây
const GIOI_HAN = {
  NOP_TOI_DA_MOI_PHUT: 600,             // quá mức này coi như bị tấn công: tạm từ chối, máy học sinh tự gửi lại sau
  NOP_KHONG_VE_MOI_PHUT: 30,            // bài nộp không có vé hợp lệ: chỉ ghi tối đa ngần này bài / phút
  MO_DE_MOI_PHUT: 600,                  // số lượt bắt đầu làm bài / phút
  SAI_MAT_KHAU: 8                       // sai mật khẩu quá số lần này trong 15 phút thì khoá 15 phút
};

/* ---------------- tiện ích ---------------- */
function json_(o){ return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function norm_(s){ return String(s == null ? "" : s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().trim(); }
function normPart_(p){
  p = norm_(p).replace(/phan|\s|\./g,"");
  if(["i","1","tn","tracnghiem","abcd"].indexOf(p) >= 0) return "I";
  if(["ii","2","ds","dungsai","dsds"].indexOf(p) >= 0) return "II";
  if(["iii","3","tln","traloingan","dien"].indexOf(p) >= 0) return "III";
  return "";
}
function normTF_(s){ return String(s || "").toUpperCase().replace(/Đ/g,"D").replace(/[^DS]/g,"").split(""); }
function parseNum_(s){ s = String(s || "").trim().replace(/\s/g,"").replace(",","."); if(!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return null; return parseFloat(s); }
function vn_(n){ return String(Math.round(n * 100) / 100).replace(".",","); }
// Chặn chèn công thức: mọi chuỗi do học sinh gửi lên đều ghi dạng văn bản thuần
function safe_(s, max){
  s = String(s == null ? "" : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"").trim().slice(0, max || 120);
  return s ? "'" + s : "";
}
function clean_(s, max){ return String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f<>]/g," ").trim().slice(0, max || 120); }
function cache_(){ return CacheService.getScriptCache(); }
function count_(key, ttl){ const C = cache_(); const n = (+C.get(key) || 0) + 1; C.put(key, String(n), ttl || 120); return n; }
function minute_(){ return Math.floor(Date.now() / 60000); }
function secret_(){
  const P = PropertiesService.getScriptProperties();
  let s = P.getProperty("bi_mat_ve");
  if(!s){ s = Utilities.getUuid() + Utilities.getUuid(); P.setProperty("bi_mat_ve", s); }
  return s;
}
function sign_(txt){
  const b = Utilities.computeHmacSha256Signature(txt, secret_());
  return Utilities.base64EncodeWebSafe(b).replace(/=+$/,"").slice(0, 22);
}
function putBig_(key, str, ttl){
  const C = cache_(), N = 90000, parts = Math.ceil(str.length / N) || 1, obj = {};
  if(parts > 9) return;
  for(let i = 0; i < parts; i++) obj[key + "_" + i] = str.slice(i * N, (i + 1) * N);
  obj[key + "_n"] = String(parts);
  try{ C.putAll(obj, ttl || 300); }catch(err){}
}
function getBig_(key){
  const C = cache_(), n = +C.get(key + "_n"); if(!n) return null;
  const keys = []; for(let i = 0; i < n; i++) keys.push(key + "_" + i);
  const got = C.getAll(keys); let s = "";
  for(let i = 0; i < n; i++){ if(got[keys[i]] == null) return null; s += got[keys[i]]; }
  return s;
}

/* ---------------- đọc đề + đáp án từ tab gốc ---------------- */
function buildExams_(rows){
  const map = {}, order = [];
  rows.forEach(function(r){
    const c = r.map(function(x){ return String(x == null ? "" : x).trim(); });
    const ma = c[0]; if(!ma || norm_(ma).indexOf("ma de") === 0) return;
    let ex = map[ma];
    if(!ex){ ex = map[ma] = { ma: ma, ten: "", tg: 0, dapan: "", qs: [] }; order.push(ma); }
    if(c[1] && !ex.ten) ex.ten = c[1];
    if(c[4] && !ex.tg) ex.tg = parseFloat(c[4].replace(",",".")) || 0;
    if(c[21] && !ex.dapan) ex.dapan = c[21];
    const phan = normPart_(c[7]); if(!phan) return;
    const cau = c[8] || String(ex.qs.filter(function(q){ return q.phan === phan; }).length + 1);
    ex.qs.push({ phan: phan, cau: cau, da: c[14], lg: c[15] });
  });
  const P = ["I","II","III"], out = {};
  order.forEach(function(ma){
    const e = map[ma]; if(!e.qs.length) return;
    e.tg = e.tg || 90;
    e.qs.sort(function(a, b){ return P.indexOf(a.phan) - P.indexOf(b.phan) || (parseFloat(a.cau) || 0) - (parseFloat(b.cau) || 0); });
    e.qs.forEach(function(q){ q.id = q.phan + "-" + q.cau; });
    e.cnt = { I: 0, II: 0, III: 0 }; e.qs.forEach(function(q){ e.cnt[q.phan]++; });
    e.max = e.cnt.I * 0.25 + e.cnt.II * 1 + e.cnt.III * 0.5;
    out[ma] = e;
  });
  return out;
}
function allExams_(){
  const hit = getBig_("de_all_v2"); if(hit){ try{ return JSON.parse(hit); }catch(err){} }
  const sh = SpreadsheetApp.getActive().getSheetByName(TAB_DE);
  if(!sh) throw new Error("Không thấy tab " + TAB_DE);
  const ex = buildExams_(sh.getDataRange().getDisplayValues());
  putBig_("de_all_v2", JSON.stringify(ex), 300);   // 5 phút: thầy sửa đáp án thì tối đa 5 phút sau web chấm theo đáp án mới
  return ex;
}
function getExam_(ma){ ma = String(ma || "").slice(0, 60); return allExams_()[ma] || null; }

/* ---------------- chấm (y hệt cách chấm trên web) ---------------- */
function grade_(e, ANS){
  const per = {}, sum = { I: { ok: 0, pt: 0, y: 0 }, II: { ok: 0, pt: 0, y: 0 }, III: { ok: 0, pt: 0, y: 0 } }; let raw = 0;
  e.qs.forEach(function(q){
    const a = ANS[q.id]; let st = "none", pt = 0, k = 0;
    if(q.phan === "I"){ if(a){ const ok = a === String(q.da).trim().toUpperCase().charAt(0); st = ok ? "ok" : "bad"; pt = ok ? 0.25 : 0; } }
    else if(q.phan === "II"){ const key = normTF_(q.da), my = a || []; if(my.some(Boolean)){ k = [0,1,2,3].filter(function(i){ return my[i] && my[i] === key[i]; }).length; pt = [0,0.1,0.25,0.5,1][k]; st = k === 4 ? "ok" : k > 0 ? "part" : "bad"; } }
    else { if(a && String(a).trim()){ const keys = String(q.da).split(/[;|]/).map(function(x){ return x.trim(); }).filter(Boolean), n = parseNum_(a);
      const ok = keys.some(function(kk){ const kn = parseNum_(kk); return kn !== null && n !== null ? Math.abs(kn - n) < 1e-9 : norm_(kk) === norm_(a); }); st = ok ? "ok" : "bad"; pt = ok ? 0.5 : 0; } }
    per[q.id] = { state: st, pt: pt, k: k }; sum[q.phan].y += k; raw += pt; sum[q.phan].pt += pt; if(st === "ok") sum[q.phan].ok++;
  });
  const score = e.max ? Math.round(raw / e.max * 10 * 100) / 100 : 0;
  return { per: per, sum: sum, raw: raw, score: score };
}
// Làm sạch bài làm học sinh gửi lên: chỉ nhận đúng câu có trong đề, đúng kiểu dữ liệu
function cleanAns_(e, ans){
  const out = {}; ans = ans && typeof ans === "object" ? ans : {};
  e.qs.forEach(function(q){
    const a = ans[q.id]; if(a == null || a === "") return;
    if(q.phan === "I"){ const v = String(a).toUpperCase().charAt(0); if("ABCD".indexOf(v) >= 0 && v) out[q.id] = v; }
    else if(q.phan === "II"){ if(Array.isArray(a)) out[q.id] = [0,1,2,3].map(function(i){ const v = String(a[i] || "").toUpperCase().replace("Đ","D"); return v === "D" || v === "S" ? v : null; }); }
    else { const v = String(a).replace(/[|\n\r\u0000-\u001f]/g," ").trim().slice(0, 24); if(v) out[q.id] = v; }
  });
  return out;
}
function encodeAns_(e, ans){
  return e.qs.map(function(q){ const a = ans[q.id];
    if(q.phan === "II") return [0,1,2,3].map(function(i){ return (a && a[i]) || "_"; }).join("");
    return String(a == null ? "" : a).replace(/[|\n\r]/g," ").trim(); }).join("|");
}
function keysOf_(e){ const k = {}, lg = {}; e.qs.forEach(function(q){ k[q.id] = q.da; if(q.lg) lg[q.id] = q.lg; }); return { keys: k, lg: lg }; }

/* ---------------- vé làm bài (chống gửi bài giả) ---------------- */
function makeTicket_(ma){ const t = Date.now(), body = ma + "." + t; return body + "." + sign_(body); }
function checkTicket_(tk, e){
  tk = String(tk || ""); const i = tk.lastIndexOf("."), body = tk.slice(0, i), sig = tk.slice(i + 1);
  if(i < 0 || sign_(body) !== sig) return { ok: false, why: "không có vé hợp lệ" };
  const j = body.lastIndexOf("."), ma = body.slice(0, j), t = +body.slice(j + 1);
  if(ma !== e.ma) return { ok: false, why: "vé sai đề" };
  const age = Date.now() - t;
  if(age < 15000) return { ok: true, t: t, warn: "nộp sau chưa đến 15 giây" };
  if(age > (e.tg + 240) * 60000) return { ok: true, t: t, warn: "nộp quá muộn so với giờ bắt đầu" };
  return { ok: true, t: t };
}

/* ---------------- ghi kết quả ---------------- */
function tab_(){
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(TEN_TAB);
  if(!sh){
    sh = ss.insertSheet(TEN_TAB);
    sh.appendRow(["Ngày nộp","Mã đề","Tên đề","Họ tên","Lớp","Điểm","Thời gian làm","Trả lời","Ghi chú"]);
    sh.setFrozenRows(1);
  } else if(!sh.getRange(1, 9).getValue()) sh.getRange(1, 9).setValue("Ghi chú");
  return sh;
}
function record_(row){
  const lock = LockService.getScriptLock();
  if(!lock.tryLock(20000)) throw new Error("busy");
  try{ tab_().appendRow(row); } finally { lock.releaseLock(); }
}

// Web gửi bài làm (JSON, text/plain) → chấm → ghi Sheet → trả đáp án + lời giải
function doPost(e){
  let p = {};
  const body = e && e.postData && e.postData.contents || "";
  if(body && body.charAt(0) === "{"){ try{ p = JSON.parse(body); }catch(err){ return json_({ ok: false, error: "Dữ liệu không hợp lệ" }); } }
  else p = (e && e.parameter) || {};
  const m = minute_();
  if(count_("nop_" + m) > GIOI_HAN.NOP_TOI_DA_MOI_PHUT) return json_({ ok: false, busy: true, error: "Hệ thống đang quá tải, máy sẽ tự gửi lại" });

  // Bản web cũ (gửi dạng form, tự chấm trên máy học sinh): vẫn nhận nhưng giới hạn và đánh dấu
  if(!p.a){
    if(count_("nopcu_" + m) > GIOI_HAN.NOP_KHONG_VE_MOI_PHUT) return ContentService.createTextOutput("busy");
    try{ record_([new Date(), safe_(p["ma-de"], 60), safe_(p["de-thi"], 200), safe_(p["ho-ten"], 60), safe_(p["lop"], 20),
      safe_(p["diem"], 10), safe_(p["thoi-gian-lam"], 160), safe_(p["tra-loi"], 2000), "web bản cũ – máy học sinh tự chấm"]); }catch(err){}
    return ContentService.createTextOutput("ok");
  }
  if(p.a !== "cham") return json_({ ok: false, error: "Yêu cầu không hợp lệ" });

  let ex; try{ ex = getExam_(p.ma); }catch(err){ return json_({ ok: false, busy: true, error: "Chưa đọc được đề, thử lại sau" }); }
  if(!ex) return json_({ ok: false, error: "Không có đề " + clean_(p.ma, 40) });
  const ans = cleanAns_(ex, p.ans), res = grade_(ex, ans), tk = checkTicket_(p.tk, ex);
  const notes = [];
  if(!tk.ok) notes.push("⚠ " + tk.why); else if(tk.warn) notes.push("⚠ " + tk.warn);
  if(p.cheat) notes.push("⛔ tự nộp: " + clean_(p.cheat, 80));

  // Ghi Sheet: vé hợp lệ thì luôn ghi (mỗi vé 1 lần); không vé thì chỉ ghi khi chưa vượt giới hạn
  let ghi = true;
  const dupKey = "da_nop_" + (tk.ok ? sign_(String(p.tk)) : sign_(clean_(p.vid, 40) + "|" + ex.ma + "|" + Math.floor(Date.now() / 30000)));
  const C = cache_();
  if(C.get(dupKey)) ghi = false;
  else if(!tk.ok && count_("nopkv_" + m) > GIOI_HAN.NOP_KHONG_VE_MOI_PHUT) ghi = false;
  let saved = false;
  if(ghi){
    try{
      record_([new Date(), safe_(ex.ma, 60), safe_(ex.ten, 200), safe_(p.hoten || "(chưa ghi tên)", 60), safe_(p.lop, 20),
        "'" + vn_(res.score), safe_(p.tgl, 160), "'" + encodeAns_(ex, ans), notes.join(" · ")]);
      C.put(dupKey, "1", 21600); saved = true;
    }catch(err){ if(String(err.message) === "busy") return json_({ ok: false, busy: true, error: "Hệ thống đang bận, máy sẽ tự gửi lại" }); }
  } else saved = !!C.get(dupKey);
  const k = keysOf_(ex);
  return json_({ ok: true, saved: saved, score: res.score, raw: res.raw, keys: k.keys, lg: k.lg, dapan: ex.dapan || "" });
}

/* ---------------- lượt truy cập ---------------- */
function thongKe_(p){
  const tz = "Asia/Ho_Chi_Minh", now = new Date();
  const d = Utilities.formatDate(now, tz, "yyyyMMdd");
  const y = Utilities.formatDate(new Date(now.getTime() - 864e5), tz, "yyyyMMdd");
  const m = d.slice(0, 6);
  const P = PropertiesService.getScriptProperties(), C = cache_();
  const vid = clean_(p.vid, 40);
  let moi = p.moi === "1";
  if(moi && vid){ if(C.get("vao_" + vid)) moi = false; else C.put("vao_" + vid, "1", 1800); }   // 1 máy = 1 lượt / 30 phút
  if(moi && count_("vao_" + minute_()) > 3000) moi = false;
  const lock = LockService.getScriptLock();
  if(!lock.tryLock(8000)) return { online: 1, homnay: +P.getProperty("ngay_" + d) || 0, homqua: +P.getProperty("ngay_" + y) || 0, thang: +P.getProperty("thang_" + m) || 0, tong: (+P.getProperty("tong") || 0) + SO_LUOT_BAN_DAU };
  try{
    if(moi) ["tong", "ngay_" + d, "thang_" + m].forEach(function(k){ P.setProperty(k, String((+P.getProperty(k) || 0) + 1)); });
    let on = {};
    try{ on = JSON.parse(C.get("online") || "{}"); }catch(err){}
    const t = now.getTime();
    if(vid) on[vid] = t;
    Object.keys(on).forEach(function(k){ if(t - on[k] > 5 * 60000) delete on[k]; });
    const ks = Object.keys(on); if(ks.length > 5000) ks.slice(0, ks.length - 5000).forEach(function(k){ delete on[k]; });
    try{ C.put("online", JSON.stringify(on), 3600); }catch(err){}
    return { online: Math.max(1, Object.keys(on).length), homnay: +P.getProperty("ngay_" + d) || 0,
             homqua: +P.getProperty("ngay_" + y) || 0, thang: +P.getProperty("thang_" + m) || 0,
             tong: (+P.getProperty("tong") || 0) + SO_LUOT_BAN_DAU };
  } finally { lock.releaseLock(); }
}

function doGet(e){
  const p = (e && e.parameter) || {};
  if(p.thongke) return json_(thongKe_(p));
  if(p.a === "batdau"){                                   // bắt đầu làm bài: cấp vé
    if(count_("mo_" + minute_()) > GIOI_HAN.MO_DE_MOI_PHUT) return json_({ ok: false, busy: true });
    let ex; try{ ex = getExam_(p.ma); }catch(err){ return json_({ ok: false }); }
    if(!ex) return json_({ ok: false, error: "Không có đề" });
    return json_({ ok: true, tk: makeTicket_(ex.ma) });
  }
  if(p.key !== undefined){                                // khu vực giáo viên
    const C = cache_();
    if((+C.get("sai_mk") || 0) >= GIOI_HAN.SAI_MAT_KHAU) return json_({ error: "Nhập sai mật khẩu quá nhiều lần – thử lại sau 15 phút" });
    if(String(p.key) !== MAT_KHAU || MAT_KHAU === "DOI_MAT_KHAU_NAY"){
      C.put("sai_mk", String((+C.get("sai_mk") || 0) + 1), 900);
      Utilities.sleep(800);
      return json_({ error: MAT_KHAU === "DOI_MAT_KHAU_NAY" ? "Thầy chưa đặt mật khẩu trong Apps Script" : "Sai mật khẩu" });
    }
    const keys = {}; try{ const all = allExams_(); Object.keys(all).forEach(function(ma){ keys[ma] = keysOf_(all[ma]).keys; }); }catch(err){}
    return json_({ rows: tab_().getDataRange().getDisplayValues(), keys: keys });
  }
  return json_({ ok: true, v: 2 });
}
