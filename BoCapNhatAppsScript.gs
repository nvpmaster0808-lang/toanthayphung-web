/* =====================================================================
   BỘ TỰ CẬP NHẬT MÁY CHỦ APPS SCRIPT – toanthayphung.vn (bản 256d, 08/12/2026 – tự cập nhật chính nó, báo rõ lỗi đọc dự án)
   ---------------------------------------------------------------------
   Mục đích: Claude sửa tệp AppsScript_*.gs trên GitHub → GitHub gửi mã mới về đây → bộ này tự:
     1) tìm đúng dự án Apps Script + đúng tệp đang chạy mã đó (theo tên tệp, kiểm tra trùng tên hàm),
     2) thay mã tệp đó (giữ nguyên các tệp khác),
     3) tạo phiên bản mới và chuyển MỌI bản triển khai Web app của dự án sang phiên bản mới (giữ nguyên link /exec).
   Thầy KHÔNG phải dán mã, KHÔNG phải bấm Triển khai nữa.

   AN TOÀN:
   • Chỉ nhận lệnh có MÃ BÍ MẬT (tạo ngẫu nhiên khi cài, cất trong Thuộc tính tập lệnh + GitHub Secret).
   • Chỉ THAY tệp đã có sẵn trong dự án (không tạo tệp mới, không xoá tệp), và chỉ khi mã mới trùng ≥ 30% tên hàm với mã cũ.
   • Mỗi lần cập nhật là 1 phiên bản mới → muốn quay lại bản cũ: Triển khai → Quản lý → chọn phiên bản trước.

   CÀI ĐẶT 1 LẦN (~5 phút):
   1) Mở https://script.google.com/home/usersettings → bật "Google Apps Script API" (On).
   2) Mở https://script.new (dự án mới) → đặt tên "Bo cap nhat may chu".
      Tệp Code.gs: xoá hết, dán TOÀN BỘ tệp này → 💾 Lưu.
   3) ⚙ Cài đặt dự án → tích "Hiển thị tệp kê khai appsscript.json" → mở tệp appsscript.json, xoá hết, dán:
      {
        "timeZone": "Asia/Ho_Chi_Minh",
        "exceptionLogging": "STACKDRIVER",
        "runtimeVersion": "V8",
        "oauthScopes": [
          "https://www.googleapis.com/auth/script.projects",
          "https://www.googleapis.com/auth/script.deployments",
          "https://www.googleapis.com/auth/drive.readonly",
          "https://www.googleapis.com/auth/userinfo.email",
          "https://www.googleapis.com/auth/script.external_request"
        ],
        "webapp": { "executeAs": "USER_DEPLOYING", "access": "ANYONE_ANONYMOUS" }
      }
      → 💾 Lưu.
   4) Quay lại Code.gs → chọn hàm  caiDat  → ▶ Chạy → cấp quyền (Nâng cao → Đi tới … → Cho phép).
      Nhật ký hiện MÃ BÍ MẬT + danh sách tệp máy chủ tìm thấy.
   5) Triển khai → Bản triển khai mới → loại "Ứng dụng web" → Thực thi: Tôi · Quyền truy cập: Bất kỳ ai → Triển khai → sao chép URL.
   6) GitHub kho toanthayphung-web → Settings → Secrets and variables → Actions → New repository secret:
        APPS_SCRIPT_URL  = URL vừa sao chép
        APPS_SCRIPT_KEY  = MÃ BÍ MẬT ở bước 4
   Xong. Từ đó mọi lần sửa tệp .gs trên GitHub, máy chủ tự cập nhật trong ~1 phút.
   ===================================================================== */
var CN_API = "https://script.googleapis.com/v1/projects/";
var CN_THEM = [];   // dự án GẮN VỚI SHEET (không hiện trong Drive): dán "Mã tập lệnh" (⚙ Cài đặt dự án → Mã) vào đây, vd ["1AbC…"]
var CN_EXEC = "AKfycbzdZxYVjfmJ23RgHkxqKGISIrNpRSdiq7gpGeULKcvzTYle3wnHI21fTro0_KAQGJnO";   // link /exec của máy chủ đề VIP (để nhận ra dự án)

function cnTok_() { return ScriptApp.getOAuthToken(); }
function cnGoi_(url, method, body) {
  var o = { method: method || "get", headers: { Authorization: "Bearer " + cnTok_() }, muteHttpExceptions: true, contentType: "application/json" };
  if (body) o.payload = JSON.stringify(body);
  var r = UrlFetchApp.fetch(url, o), c = r.getResponseCode(), t = r.getContentText();
  if (c === 403 && /has not been used|disabled|SERVICE_DISABLED|User has not enabled/i.test(t)) throw new Error("Apps Script API CHƯA BẬT – mở https://script.google.com/home/usersettings → bật Google Apps Script API → đợi 2 phút → chạy lại. Chi tiết: " + t.slice(0, 200));
  if (c >= 300) throw new Error("Lỗi " + c + " " + url.replace(CN_API, "") + ": " + t.slice(0, 300));
  return t ? JSON.parse(t) : {};
}
/* mọi dự án Apps Script trong Drive của thầy (trừ chính bộ này) – bản 256c: dùng DriveApp (không cần bật Drive API) */
function cnDuAn_() {
  var ds = [], minh = ScriptApp.getScriptId(), me = Session.getEffectiveUser().getEmail(), it = DriveApp.getFilesByType(MimeType.GOOGLE_APPS_SCRIPT);
  while (it.hasNext()) {
    var f = it.next(); if (f.getId() === minh || f.isTrashed()) continue;
    try { var o = f.getOwner(); if (o && me && o.getEmail() !== me) continue; } catch (err) { }
    ds.push({ id: f.getId(), name: f.getName() });
  }
  CN_THEM.forEach(function (id) { if (id && !ds.some(function (f) { return f.id === id; })) ds.push({ id: id, name: "(dự án gắn Sheet " + id.slice(0, 8) + "…)" }); });
  return ds;
}
function cnHam_(src) { var m, s = {}, re = /function\s+([A-Za-z_$][\w$]*)\s*\(/g; while ((m = re.exec(String(src || "")))) s[m[1]] = 1; return Object.keys(s); }
function cnTrung_(a, b) { var B = {}; b.forEach(function (x) { B[x] = 1; }); var n = a.filter(function (x) { return B[x]; }).length; return a.length ? n / a.length : 0; }
function cnChuan_(s) { return String(s || "").toLowerCase().replace(/^appsscript_/, "").replace(/\.gs$/, "").replace(/[^a-z0-9]/g, ""); }

/* tìm (dự án, tệp) đang chạy mã này: trùng tên tệp + trùng ≥30% tên hàm; không trùng tên thì lấy tệp trùng hàm ≥70% */
var CN_LOI = [];
function cnTim_(ten, ma) {
  var ham = cnHam_(ma), kq = [], duPhong = [];
  CN_LOI = [];
  cnDuAn_().forEach(function (p) {
    var c; try { c = cnGoi_(CN_API + p.id + "/content"); } catch (err) { CN_LOI.push(p.name + ": " + String(err.message || err).slice(0, 220)); return; }
    (c.files || []).forEach(function (f) {
      if (f.type !== "SERVER_JS") return;
      var tl = cnTrung_(ham, cnHam_(f.source));
      if (cnChuan_(f.name) === cnChuan_(ten) && tl >= 0.3) kq.push({ id: p.id, du: p.name, tep: f.name, tl: tl });
      else if (tl >= 0.7) duPhong.push({ id: p.id, du: p.name, tep: f.name, tl: tl });
    });
  });
  return kq.length ? kq : duPhong;
}
function cnCapNhat_(ten, ma, ghi) {
  if (cnChuan_(ten) === "bocapnhatappsscript") return cnTuCapNhat_(ma, ghi);   // bản 256d: bộ cập nhật tự cập nhật chính nó
  var ds = cnTim_(ten, ma); if (!ds.length) return { ok: false, ten: ten, error: "Không tìm thấy tệp " + ten + " trong dự án Apps Script nào của thầy.", loiDoc: CN_LOI };
  var out = [];
  ds.forEach(function (x) {
    var c = cnGoi_(CN_API + x.id + "/content");
    var cu = (c.files || []).filter(function (f) { return f.name === x.tep; })[0];
    if (cu && cu.source === ma) { out.push({ duAn: x.du, tep: x.tep, giongCu: true }); }
    else {
      c.files.forEach(function (f) { if (f.name === x.tep) f.source = ma; });
      cnGoi_(CN_API + x.id + "/content", "put", { files: c.files.map(function (f) { return { name: f.name, type: f.type, source: f.source }; }) });
    }
    var v = cnGoi_(CN_API + x.id + "/versions", "post", { description: (ghi || "Tự cập nhật " + ten).slice(0, 90) });
    var dep = cnGoi_(CN_API + x.id + "/deployments").deployments || [], doi = [];
    dep.forEach(function (d) {
      var cf = d.deploymentConfig || {}; if (!cf.versionNumber) return;           // bỏ bản HEAD (thử nghiệm)
      var web = (d.entryPoints || []).some(function (e) { return e.entryPointType === "WEB_APP"; }); if (!web) return;
      cnGoi_(CN_API + x.id + "/deployments/" + d.deploymentId, "put", { deploymentConfig: { scriptId: x.id, versionNumber: v.versionNumber, manifestFileName: "appsscript", description: (ghi || ten).slice(0, 90) } });
      doi.push(d.deploymentId.slice(0, 12) + "…");
    });
    out.push({ duAn: x.du, tep: x.tep, phienBan: v.versionNumber, trienKhai: doi });
  });
  return { ok: true, ten: ten, kq: out };
}

/* GitHub gọi: POST {key, ten:"AppsScript_BTVN.gs", ma:"…", ghi:"…"} */
function doPost(e) {
  var o; try { o = JSON.parse(e.postData.contents); } catch (err) { return cnOut_({ ok: false, error: "Dữ liệu sai" }); }
  var key = PropertiesService.getScriptProperties().getProperty("CN_KEY");
  if (!key || !o || o.key !== key) { Utilities.sleep(1500); return cnOut_({ ok: false, error: "Sai mã bí mật" }); }
  var L = LockService.getScriptLock(); if (!L.tryLock(60000)) return cnOut_({ ok: false, error: "Đang bận" });
  try {
    if (o.thu) return cnOut_({ ok: true, thu: true, ban: CN_BAN, duAn: cnDuAn_().map(function (p) {
      try { var c = cnGoi_(CN_API + p.id + "/content"); return p.name + " [" + p.id.slice(0, 10) + "…]: " + (c.files || []).map(function (f) { return f.name; }).join(", "); }
      catch (err) { return p.name + " [" + p.id.slice(0, 10) + "…]: LỖI " + String(err.message || err).slice(0, 220); }
    }) });
    if (o.gan) return cnOut_(cnGan_(o.gan));
    if (o.mg_doc) return cnOut_(cnMgDoc_());                                     // bản 334: GitHub lấy gói "máy giải API" để dựng App Giáo viên + game                                      // bản 305: dự án GẮN SHEET mẫu (Thư tự động của giáo viên)
    if (!o.ten || !o.ma || String(o.ma).length < 50) return cnOut_({ ok: false, error: "Thiếu mã" });
    return cnOut_(cnCapNhat_(String(o.ten), String(o.ma), String(o.ghi || "")));
  } catch (err) { return cnOut_({ ok: false, error: String(err.message || err) }); }
  finally { L.releaseLock(); }
}
function doGet() { return cnOut_({ ok: true, boCapNhat: CN_BAN }); }
var CN_BAN = "334";
/* bản 256d: GitHub gửi BoCapNhatAppsScript.gs → thay tệp mã của chính dự án này (giữ nguyên dòng CN_THEM thầy đã điền),
   tạo phiên bản mới, chuyển bản triển khai Web app sang phiên bản đó (link giữ nguyên). */
function cnTuCapNhat_(ma, ghi) {
  var id = ScriptApp.getScriptId(), c = cnGoi_(CN_API + id + "/content");
  var tep = (c.files || []).filter(function (f) { return f.type === "SERVER_JS" && /function\s+cnCapNhat_\s*\(/.test(f.source); })[0];
  if (!tep) return { ok: false, error: "Không thấy tệp mã của bộ cập nhật." };
  var dong = /var CN_THEM = \[[^\]]*\];/.exec(tep.source);                   // giữ ID dự án gắn Sheet thầy đã dán
  if (dong) ma = ma.replace(/var CN_THEM = \[[^\]]*\];/, dong[0]);
  if (tep.source !== ma) { tep.source = ma; cnGoi_(CN_API + id + "/content", "put", { files: c.files.map(function (f) { return { name: f.name, type: f.type, source: f.source }; }) }); }
  var v = cnGoi_(CN_API + id + "/versions", "post", { description: (ghi || "Tự cập nhật bộ cập nhật").slice(0, 90) }), doi = [];
  (cnGoi_(CN_API + id + "/deployments").deployments || []).forEach(function (d) {
    var cf = d.deploymentConfig || {}; if (!cf.versionNumber) return;
    if (!(d.entryPoints || []).some(function (e) { return e.entryPointType === "WEB_APP"; })) return;
    cnGoi_(CN_API + id + "/deployments/" + d.deploymentId, "put", { deploymentConfig: { scriptId: id, versionNumber: v.versionNumber, manifestFileName: "appsscript", description: (ghi || "Bộ cập nhật").slice(0, 90) } });
    doi.push(d.deploymentId.slice(0, 12) + "…");
  });
  return { ok: true, ten: "BoCapNhatAppsScript.gs", kq: [{ duAn: "Bo cap nhat may chu", phienBan: v.versionNumber, trienKhai: doi }] };
}
/* bản 305: tạo (lần đầu) hoặc thay mã dự án Apps Script GẮN với 1 Sheet mẫu của thầy – dùng cho Sheet "Thư tự động – Lớp học của tôi"
   (giáo viên bấm link /copy → bản sao kèm mã). gan = {parentId, title, files:[{name,type,source}]} – chỉ nhận Sheet do chính thầy sở hữu. */
function cnGan_(g) {
  var pid = String(g && g.parentId || "").replace(/[^\w-]/g, ""); if (pid.length < 25) return { ok: false, error: "Thiếu ID Sheet mẫu" };
  var me = Session.getEffectiveUser().getEmail();
  try { var f = DriveApp.getFileById(pid), ow = f.getOwner(); if (ow && me && ow.getEmail() !== me) return { ok: false, error: "Sheet mẫu không thuộc tài khoản của thầy" }; }
  catch (err) { return { ok: false, error: "Không mở được Sheet mẫu: " + String(err.message || err).slice(0, 160) }; }
  var files = (g.files || []).filter(function (x) { return x && x.name && x.type && typeof x.source === "string"; });
  if (!files.some(function (x) { return x.name === "appsscript" && x.type === "JSON"; })) return { ok: false, error: "Thiếu appsscript.json" };
  var P = PropertiesService.getScriptProperties(), key = "GAN_" + pid, sid = P.getProperty(key), moi = false;
  if (sid) { try { cnGoi_(CN_API + sid + "/content"); } catch (err) { sid = null; } }
  if (!sid) { sid = cnGoi_(CN_API.replace(/\/$/, ""), "post", { title: String(g.title || "Thư tự động").slice(0, 80), parentId: pid }).scriptId; P.setProperty(key, sid); moi = true; }
  cnGoi_(CN_API + sid + "/content", "put", { files: files.map(function (x) { return { name: x.name, type: x.type, source: x.source }; }) });
  return { ok: true, scriptId: sid, moi: moi };
}
/* bản 334: CHỈ ĐỌC các gói MG_GOI_*.json (14 ngày gần nhất) trong thư mục Drive "MAY GIAI API – GOI LEN APP" do máy giải tài liệu GV tạo */
function cnMgDoc_() {
  var it = DriveApp.getFoldersByName("MAY GIAI API – GOI LEN APP"), out = [], tong = 0, moc = Date.now() - 14 * 864e5;
  if (!it.hasNext()) return { ok: true, goi: [] };
  var fs = it.next().getFiles();
  while (fs.hasNext()) {
    var f = fs.next(); if (!/^MG_GOI_[\w-]+\.json$/.test(f.getName()) || f.isTrashed() || f.getDateCreated().getTime() < moc) continue;
    var nd = f.getBlob().getDataAsString("UTF-8"); tong += nd.length; if (tong > 40e6) break;
    out.push({ ten: f.getName(), nd: nd });
  }
  return { ok: true, goi: out };
}
function cnOut_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ▶ CHẠY 1 LẦN: cấp quyền, tạo mã bí mật, liệt kê tệp máy chủ tìm thấy */
function caiDat() {
  var P = PropertiesService.getScriptProperties(), key = P.getProperty("CN_KEY");
  if (!key) { key = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "").slice(0, 8); P.setProperty("CN_KEY", key); }
  var ds = cnDuAn_(), thay = [];
  ds.forEach(function (p) {
    try {
      var c = cnGoi_(CN_API + p.id + "/content"), dep = [];
      try { dep = (cnGoi_(CN_API + p.id + "/deployments").deployments || []).map(function (d) { return d.deploymentId; }); } catch (err) { }
      thay.push("• " + p.name + (dep.indexOf(CN_EXEC) >= 0 ? "  ← MÁY CHỦ ĐỀ VIP" : "") + ": " + (c.files || []).filter(function (f) { return f.type === "SERVER_JS"; }).map(function (f) { return f.name; }).join(", "));
    } catch (err) { thay.push("• " + p.name + ": (không đọc được – " + String(err.message).slice(0, 80) + ")"); }
  });
  var coVip = thay.some(function (x) { return /MÁY CHỦ ĐỀ VIP/.test(x); });
  if (!coVip) thay.push("\n⚠ CHƯA thấy dự án máy chủ đề VIP – dự án đó gắn với Sheet: mở nó → ⚙ Cài đặt dự án → sao chép Mã tập lệnh → dán vào dòng CN_THEM ở đầu tệp này → Lưu → chạy lại caiDat.");
  Logger.log("✅ CÀI XONG.\n\nMÃ BÍ MẬT (dán vào GitHub Secret APPS_SCRIPT_KEY):\n" + key + "\n\nCác dự án Apps Script tìm thấy:\n" + thay.join("\n") +
    "\n\nBước tiếp: Triển khai → Bản triển khai mới → Ứng dụng web (Thực thi: Tôi · Bất kỳ ai) → sao chép URL → GitHub Secret APPS_SCRIPT_URL.");
}
