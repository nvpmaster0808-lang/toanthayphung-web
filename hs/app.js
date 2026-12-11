/* =====================================================================
   APP HỌC SINH VIP – toanthayphung.vn/hs/ (bản 200, 04/12/2026; bản 218: gợi ý tài khoản demo của thầy)
   Bản 200: MỌI mục (làm đề, báo cáo, làm lại câu sai, BTVN, game, luyện ĐGNL, tài liệu) mở NGAY TRONG APP (cửa sổ trong app), không bật sang tab web.
   Đăng nhập: Mã số + SĐT phụ huynh + Gmail học sinh + Gmail phụ huynh (máy chủ Tài khoản HS – lệnh hs_app).
   Đăng nhập xong máy tự nhớ (dùng chung tài khoản với trang làm bài: localStorage "hs_tk174").
   Các mục: Làm đề VIP · BTVN · Đáp án BTVN · Game Vạn Giới Toán Tiên · Luyện HSA / TSA / SPT / V-ACT · Trang chủ Toán <lớp>.
   Lớp của em tính theo 2 số đầu mã số = năm sinh (09- → lớp 12, 10- → lớp 11, 11- → lớp 10…, tự lên lớp mỗi năm học).
   ===================================================================== */
(function () {
  'use strict';
  const HS_URL = "https://script.google.com/macros/s/AKfycbwqRBrnt2l5Icd2JlTJZrjGGW2WAkl37tRFejPMEC8dBA0-y1dsYdoinXaWYp3uohHc/exec";
  const VIP_URL = "https://script.google.com/macros/s/AKfycbzdZxYVjfmJ23RgHkxqKGISIrNpRSdiq7gpGeULKcvzTYle3wnHI21fTro0_KAQGJnO/exec";
  const SHEET = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?single=true&output=csv&gid=";
  const CSV_TL = SHEET + "778906149", CSV_LD = SHEET + "1306420250", CSV_LD_CU = SHEET + "485758771";
  const TK = "hs_tk174", CU = "hs_tk_cu";
  const MA_RE = /^\d{2}-\d{4,5}$/;

  /* ---------- tiện ích ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const lsDel = k => { try { localStorage.removeItem(k); } catch (e) { } };
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
  const slugify = t => norm(t).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "tai-lieu";
  const fmtMa = v => { const d = String(v || "").replace(/\D/g, "").slice(0, 6); return d.length > 2 ? d.slice(0, 2) + "-" + d.slice(2) : d; };
  const gmOk = s => /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(String(s || "").trim());
  const vn = x => String(x == null ? "" : x).replace(".", ",");
  function toast(t) { const n = $("#toast"); n.innerHTML = t; n.classList.add("on"); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("on"), 2800); }
  /* bản 248: mỗi mã số VIP tối đa 2 máy bất kì (máy thứ 3 đăng nhập → máy sớm nhất tự thoát) – gửi kèm mã máy + loại máy cho máy chủ Tài khoản HS */
  function maMayHs() { let id = ""; try { id = localStorage.getItem("hs_may") || ""; if (!/^[A-Za-z0-9]{8,24}$/.test(id)) { id = "H" + Array.from({ length: 11 }, () => "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random() * 32)]).join(""); localStorage.setItem("hs_may", id); } } catch (e) { } return id; }
  function loaiMayHs() { const u = navigator.userAgent || "", tp = navigator.maxTouchPoints || 0;
    if (/iPad/.test(u) || (/Macintosh/.test(u) && tp > 1) || (/Android/.test(u) && !/Mobile/.test(u)) || /Tablet|Kindle|Silk|PlayBook/.test(u)) return "mtb";
    if (/iPhone|iPod|Android|Mobile|Windows Phone/.test(u)) return "dt"; return "mt"; }
  async function post(url, body, ms) {
    if (url === HS_URL && body && !body.may) { const m = maMayHs(); if (m) body = Object.assign({}, body, { may: m, loai: loaiMayHs() }); }
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 25000);
    try { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), signal: c.signal }); return await r.json(); }
    finally { clearTimeout(t); }
  }
  async function getJ(url, ms) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 20000); try { return await (await fetch(url, { signal: c.signal, cache: "no-store" })).json(); } finally { clearTimeout(t); } }
  async function getT(url, ms) { const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 30000); try { const r = await fetch(url, { signal: c.signal, cache: "no-store" }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.text(); } finally { clearTimeout(t); } }
  const vipPost = b => post(VIP_URL, b, 90000);
  async function vipLai(b) { for (let k = 0; k < 3; k++) { try { const j = await vipPost(b); if (j && j.busy) { await new Promise(r => setTimeout(r, 2000 * (k + 1))); continue; } return j; } catch (e) { if (k === 2) throw e; await new Promise(r => setTimeout(r, 1500 * (k + 1))); } } return null; }

  /* lớp đang học theo mã số (2 số đầu = năm sinh) */
  function lopCua(ma) {
    const yy = parseInt(String(ma || "").slice(0, 2), 10); if (!(yy >= 0)) return "";
    const d = new Date(), nh = d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1, l = nh - (2000 + yy) - 5;
    return l >= 6 && l <= 12 ? String(l) : "";
  }
  function parseCSV(text) { const rows = []; let row = [], cur = "", q = false; for (let i = 0; i < text.length; i++) { const c = text[i]; if (q) { if (c == '"') { if (text[i + 1] == '"') { cur += '"'; i++; } else q = false; } else cur += c; } else if (c == '"') q = true; else if (c == ',') { row.push(cur); cur = ""; } else if (c == '\n' || c == '\r') { if (c == '\r' && text[i + 1] == '\n') i++; row.push(cur); rows.push(row); row = []; cur = ""; } else cur += c; } if (cur !== "" || row.length) { row.push(cur); rows.push(row); } return rows; }
  function parseDate(s) {
    s = String(s || "").trim(); if (!s) return null;
    let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/); if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    if (/^\d{5}(\.\d+)?$/.test(s)) { const d = new Date(Date.UTC(1899, 11, 30) + parseFloat(s) * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); }
    return null;
  }
  const ngayVN = d => d ? String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear() : "";
  function normPart(p) {
    p = norm(p).replace(/phan|\s|\./g, "");
    if (["i", "1", "tn", "tracnghiem", "abcd"].includes(p)) return "I";
    if (["ii", "2", "ds", "dungsai", "dsds"].includes(p)) return "II";
    if (["iii", "3", "tln", "traloingan", "dien"].includes(p)) return "III";
    if (["iv", "4", "tl", "tuluan", "tucham"].includes(p)) return "IV";
    return "";
  }
  const coTuLuan = e => / tu luan | phan iv | gom 4 phan | tren giay | bai tu luan /.test(" " + norm((e.note || "") + " " + (e.ten || "") + " " + (e.ct || "")).replace(/[^a-z0-9]+/g, " ") + " ");

  /* ---------- trạng thái ---------- */
  const S = { acc: null, lop: "", bai: [], view: "", vip: null, bo: null, kho: null, khoP: null, homeMuc: "ghk1" };
  const acc = () => { const a = lsGet(TK); return a && MA_RE.test(a.ma || "") && a.tok ? a : null; };

  /* =================== ĐĂNG NHẬP =================== */
  let canTen = false;
  function hienDn(msg) {
    $("#ap").hidden = true; $("#dn").hidden = false;
    const c = lsGet(CU) || {};
    if (c.ma && !$("#dMa").value) $("#dMa").value = c.ma;
    if (c.gm && !$("#dGm").value) $("#dGm").value = c.gm;
    if (c.gp && !$("#dGp").value) $("#dGp").value = c.gp;
    $("#dMsg").textContent = msg || "";
  }
  /* bản 218: GỢI Ý TÀI KHOẢN DEMO CỦA THẦY – máy nào thầy từng đăng nhập tài khoản demo (Gmail của thầy) thì lần sau chỉ cần
     đặt con trỏ vào ô là hiện danh sách tài khoản demo, chạm 1 lần là điền đủ Mã số + SĐT + 2 Gmail. Chỉ lưu trên máy đó (không gửi đi đâu),
     máy học sinh không có danh sách này nên không hiện gì. Thoát app vẫn giữ danh sách. */
  const DEMO_GM = "nvpmaster0808@gmail.com", DEMO_SDT = "0365201693", DM = "hs_demo218";
  /* bản 248: MÁY NHỚ TÀI KHOẢN CHO MỌI HỌC SINH VIP (mọi khối 6–12), giống tài khoản demo của thầy ở trên.
     Đăng nhập thành công 1 lần trên máy nào thì máy đó nhớ Mã số + SĐT phụ huynh + 2 Gmail (chỉ lưu trên máy, không gửi đi đâu).
     Lần sau (kể cả sau khi bấm Thoát app) chỉ cần đặt con trỏ vào ô bất kì → hiện danh sách tài khoản đã dùng trên máy,
     chạm 1 lần là điền đủ cả 4 ô. Máy dùng chung (anh chị em) thì hiện nhiều tài khoản; bấm ✕ để xoá tài khoản khỏi máy. */
  const NHO = "hs_nho248";
  const dsNho = () => {
    let L = (lsGet(NHO) || []).filter(x => x && MA_RE.test(x.ma || ""));
    const D = lsGet(DM);                                          // chuyển danh sách demo cũ (bản 218) sang danh sách chung
    if (Array.isArray(D) && D.length) { D.forEach(x => { if (x && MA_RE.test(x.ma || "") && !L.some(y => y.ma === x.ma)) L.push({ ma: x.ma, ten: x.ten || "", sdt: DEMO_SDT, gm: DEMO_GM, gp: DEMO_GM }); }); lsSet(NHO, L.slice(0, 40)); lsDel(DM); }
    return L;
  };
  function nhoTk(h, sdt, gm, gp) { const L = dsNho().filter(x => x.ma !== h.ma); L.unshift({ ma: h.ma, ten: h.ten || "", sdt, gm, gp }); lsSet(NHO, L.slice(0, 40)); }
  function xoaNho(ma) { lsSet(NHO, dsNho().filter(x => x.ma !== ma)); }
  function dienTk(x) { $("#dMa").value = x.ma; $("#dSdt").value = x.sdt || ""; $("#dGm").value = x.gm || ""; $("#dGp").value = x.gp || ""; ["dMa", "dSdt", "dGm", "dGp"].forEach(id => $("#" + id).classList.remove("bad")); $("#dMsg").textContent = ""; anGoiY(); const b = $("#dBtn"); if (b) b.focus(); }
  function anGoiY() { const g = $("#demoGoi"); if (g) g.remove(); }
  const anSdt = s => { s = String(s || ""); return s.length > 6 ? s.slice(0, 3) + "****" + s.slice(-3) : s; };
  function hienGoiY(inp) {
    anGoiY(); let L = dsNho(); if (!L.length) return;
    const q = (inp.value || "").trim().toLowerCase();             // gõ dần thì lọc theo chữ đã gõ ở ô đó
    if (q) { const k = { dMa: "ma", dSdt: "sdt", dGm: "gm", dGp: "gp" }[inp.id], qq = inp.id === "dSdt" ? q.replace(/\D/g, "") : q;
      const F = L.filter(x => String(x[k] || "").toLowerCase().indexOf(qq) >= 0); if (F.length) L = F; }
    const r = inp.getBoundingClientRect(), g = document.createElement("div"); g.id = "demoGoi";
    g.style.cssText = `position:fixed;left:${Math.round(r.left)}px;top:${Math.round(r.bottom + 4)}px;width:${Math.round(Math.max(r.width, 270))}px;max-width:calc(100vw - 16px);max-height:46vh;overflow:auto;background:#fff;border:1px solid #c9a227;border-radius:12px;box-shadow:0 10px 28px rgba(11,31,92,.25);z-index:9999;padding:6px;font-size:15px`;
    g.innerHTML = `<div style="padding:4px 10px 6px;color:#6b5a1a;font-size:13px">👑 Tài khoản đã dùng trên máy này – chạm để điền đủ</div>` +
      L.map(x => `<div style="display:flex;align-items:center;gap:4px"><button type="button" data-ma="${esc(x.ma)}" style="flex:1;min-width:0;display:block;text-align:left;padding:9px 12px;border:0;background:none;border-radius:8px;cursor:pointer;line-height:1.35"><b>${esc(x.ma)}</b>${x.ten ? " · " + esc(x.ten) : ""}<br><small style="color:#6b7385;word-break:break-all">📞 ${esc(anSdt(x.sdt))}${x.gm ? " · ✉ " + esc(x.gm) : ""}</small></button><button type="button" data-xoa="${esc(x.ma)}" title="Xoá tài khoản này khỏi máy" style="flex:none;border:0;background:none;color:#a33;font-size:16px;padding:8px 10px;cursor:pointer">✕</button></div>`).join("");
    document.body.appendChild(g);
    g.addEventListener("pointerdown", e => e.preventDefault());      // giữ con trỏ trong ô, không đóng bàn phím
    g.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.xoa) { if (confirm("Xoá tài khoản " + b.dataset.xoa + " khỏi danh sách gợi ý trên máy này?")) { xoaNho(b.dataset.xoa); hienGoiY(inp); } return; }
      const x = dsNho().find(y => y.ma === b.dataset.ma); if (x) dienTk(x); });
  }
  ["dMa", "dSdt", "dGm", "dGp"].forEach(id => { const i = $("#" + id); if (!i) return; i.setAttribute("autocomplete", "off");
    i.addEventListener("focus", () => hienGoiY(i)); i.addEventListener("click", () => { if (!$("#demoGoi")) hienGoiY(i); });
    i.addEventListener("input", () => hienGoiY(i));
    i.addEventListener("blur", () => setTimeout(anGoiY, 150)); });
  window.addEventListener("resize", anGoiY); window.addEventListener("scroll", anGoiY, true);
  function bad(id, t) { const i = $("#" + id); if (i) { i.classList.add("bad"); i.focus(); } $("#dMsg").textContent = t; return false; }
  $("#dMa").addEventListener("input", e => { const v = fmtMa(e.target.value); if (v !== e.target.value) e.target.value = v; });
  document.addEventListener("input", e => { if (e.target.classList) e.target.classList.remove("bad"); });
  $("#dnF").addEventListener("submit", async ev => {
    ev.preventDefault(); $("#dMsg").textContent = "";
    const ma = fmtMa($("#dMa").value), sdt = $("#dSdt").value.replace(/\D/g, ""), gm = $("#dGm").value.trim().toLowerCase(), gp = $("#dGp").value.trim().toLowerCase();
    if (!MA_RE.test(ma)) return bad("dMa", "Mã số dạng 09-0123 (thầy đã cấp cho em).");
    if (!/^0\d{9,10}$/.test(sdt)) return bad("dSdt", "Số điện thoại phụ huynh gồm 10 chữ số, ví dụ 0912345678.");
    if (!gmOk(gm)) return bad("dGm", "Gmail của học sinh chưa đúng, ví dụ: tenem@gmail.com");
    if (!gmOk(gp)) return bad("dGp", "Gmail của phụ huynh chưa đúng, ví dụ: tenbo.me@gmail.com");
    let ten = "";
    if (canTen) { ten = $("#dTen").value.replace(/\s+/g, " ").trim(); if (ten.split(" ").length < 2) return bad("dTen", "Em ghi đầy đủ họ và tên, có dấu."); }
    const b = $("#dBtn"); b.disabled = true; b.textContent = "Đang đăng nhập…";
    let j = null;
    try { j = await post(HS_URL, canTen ? { a: "hs_vip", ma, ten, sdt, gmail: gm, gmailPh: gp } : { a: "hs_app", ma, sdt, gmail: gm, gmailPh: gp }); }
    catch (e) { $("#dMsg").textContent = "Mạng chập chờn, chưa đăng nhập được. Em bấm lại nhé."; }
    b.disabled = false; b.textContent = "ĐĂNG NHẬP";
    if (!j) return;
    if (!j.ok && !canTen && /không hợp lệ/i.test(j.error || "")) {      // máy chủ chưa lên bản 193: tạm đăng nhập kiểu cũ (thêm họ tên)
      canTen = true; $("#dTenW").hidden = false; $("#dTen").focus();
      $("#dMsg").textContent = "Em ghi thêm họ và tên (có dấu) rồi bấm ĐĂNG NHẬP lại nhé."; return;
    }
    if (!j.ok) { const map = { ma: "dMa", sdt: "dSdt", gm: "dGm", gp: "dGp", ten: "dTen" }; if (j.o && map[j.o]) $("#" + map[j.o]).classList.add("bad"); $("#dMsg").textContent = j.error || "Chưa đăng nhập được, em thử lại nhé."; return; }
    const h = j.hs || {};
    lsSet(TK, { ma: h.ma, ten: h.ten, tok: h.tok, loai: h.loai || "VIP", gm: h.gm || "", gs: !!h.gs, gp: !!h.gp });
    lsSet(CU, { ma: h.ma, ten: h.ten, gm, gp });
    nhoTk(h, sdt, gm, gp);
    S.bai = j.bai || []; vao(true);
    toast("✔ Chào " + esc(h.ten) + "!"); hienTam(j);
  });
  /* bản 243: học sinh quá hạn học phí đang được thầy MỞ TẠM – mỗi lần vào app hiện "Em còn n lần vào app…" */
  function hienTam(j) {
    let n = document.getElementById("tamBar");
    if (!j || !j.tb) { if (n && j && j.ok) n.remove(); return; }
    if (!document.getElementById("tamCss")) { const st = document.createElement("style"); st.id = "tamCss";
      st.textContent = "#tamBar{position:sticky;top:0;z-index:60;display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;padding:11px 14px;border-radius:12px;background:#fff4e5;border:2px solid #f0a64a;color:#8a4a00;font-weight:600;line-height:1.45;box-shadow:0 4px 14px rgba(240,166,74,.25)}#tamBar b{color:#c25e00}#tamBar button{margin-left:auto;border:0;background:#f0a64a;color:#fff;border-radius:8px;padding:4px 10px;font-weight:700;cursor:pointer}";
      document.head.appendChild(st); }
    if (!n) { n = document.createElement("div"); n.id = "tamBar"; const ap = document.getElementById("ap"); (ap || document.body).prepend(n); }
    n.innerHTML = `<span>${esc(j.tb).replace(/(\d+ lần vào app)/, "<b>$1</b>")}</span><button type="button" aria-label="Đóng thông báo">Đã hiểu</button>`;
    n.querySelector("button").onclick = () => n.remove();
    toast(esc(j.tb));
  }
  function thoat() {
    if (!confirm("Em thoát App Học sinh VIP trên máy này?\n\n(Máy vẫn nhớ thông tin đăng nhập – lần sau em chỉ cần chạm vào ô Mã số rồi chọn tài khoản của mình.)")) return;
    lsDel(TK); lsDel(CU); lsDel("hs_app_bo"); S.acc = null; S.bai = []; S.vip = null; S.bo = null;
    ["dMa", "dSdt", "dGm", "dGp", "dTen"].forEach(id => { const i = $("#" + id); if (i) i.value = ""; });
    hienDn("Em đã thoát app.");
  }

  /* =================== KHUNG APP =================== */
  const MUC = [
    { k: "home", i: "🏠", t: "Trang chủ" },      // bản 268: thầy dặn đưa Trang chủ lên trên cùng, trên Làm đề thi VIP
    { sep: 1 },
    { k: "vip", i: "👑", t: "Làm đề thi VIP" },
    { k: "bc", i: "📊", t: "Báo cáo đề VIP" },
    { k: "kp", i: "🛠", t: "Khắc phục lỗi sai đề VIP" },
    { k: "btvn", i: "📗", t: "BTVN" },
    { k: "da", i: "📕", t: "Đáp án BTVN" },
    { k: "game", i: "🌌", t: "Game Vạn Giới Toán Tiên" },
    { k: "ct", i: "📐", t: "Công thức toán" },
    { sep: 1 },
    { k: "hsa", i: "🧭", t: "Luyện HSA", ten: "HSA", dai: "Đánh giá năng lực ĐHQG Hà Nội (HSA)" },
    { k: "tsa", i: "🧠", t: "Luyện TSA", ten: "TSA", dai: "Đánh giá tư duy ĐH Bách khoa Hà Nội (TSA)" },
    { k: "spt", i: "🎓", t: "Luyện SPT", ten: "SPT", dai: "Đánh giá năng lực ĐH Sư phạm Hà Nội (SPT)" },
    { k: "vact", i: "🏙", t: "Luyện V-ACT", ten: "V-ACT", dai: "Đánh giá năng lực ĐHQG TP.HCM (V-ACT)" }
  ];
  const HOME = [
    { k: "ghk1", t: "Đề GHK1", de: 1 }, { k: "hk1", t: "Đề HK1", de: 1 }, { k: "ghk2", t: "Đề GHK2", de: 1 }, { k: "hk2", t: "Đề HK2", de: 1 },
    { k: "vdc", t: "Chuyên đề VDC" }, { k: "hsg", t: "Đề HSG", de: 1 }, { k: "tlhsg", t: "Chuyên đề HSG" }
  ];
  function vao(moi) {
    S.acc = acc(); if (!S.acc) { hienDn(); return; }
    S.lop = lopCua(S.acc.ma);
    $("#dn").hidden = true; $("#ap").hidden = false;
    $("#nav").innerHTML = MUC.map(m => m.sep ? '<div class="sep"></div>' : `<button type="button" data-v="${m.k}"><i>${m.i}</i><span>${m.k === "home" && S.lop ? "Trang chủ · Toán " + S.lop : esc(m.t)}</span></button>`).join("");
    $("#me").innerHTML = `<b>${esc(S.acc.ten)}</b>Mã số ${esc(S.acc.ma)}${S.lop ? " · Lớp " + S.lop : ""}`;
    const h = (location.hash || "").replace("#", ""), v = MUC.some(m => m.k === h) ? h : (lsGet("hs_app_v") || "vip");
    chon(v === "game" ? "vip" : v);
    if (!moi) lamMoiTk();
    setTimeout(() => { if (!S.bo) taiBo().then(() => { try { napKp(); } catch (e) { } }).catch(() => { }); else try { napKp(); } catch (e) { } }, 1500);      // bản 207: tải sẵn BTVN + danh sách lỗi sai ngay khi mở app → bấm mục nào cũng hiện luôn
  }
  async function lamMoiTk() {      // kiểm tra vé đăng nhập + lấy lại danh sách bài đã làm
    const a = S.acc; if (!a) return;
    try {
      const j = await post(HS_URL, { a: "hs_dn", ma: a.ma, tok: a.tok });
      if (j && j.khong) { biThoat(j); return; }
      if (j && j.ok) { hienTam(j); S.bai = j.bai || []; if (j.hs) lsSet(TK, Object.assign({}, a, { ten: j.hs.ten, loai: j.hs.loai || a.loai })); if (S.view === "vip" && S.vip) veVip(); else if ((S.view === "bc" || S.view === "kp") && $("#vv")) xemBc(S.view);
        if (S.view === "home" && S.kho && $("#hmv")) veHome(); else if (["hsa", "tsa", "spt", "vact"].includes(S.view) && S.kho) xemDgnl(S.view); }
    } catch (e) { }
  }
  /* bản 226: máy khác cùng loại đăng nhập mã số này → máy này tự thoát (kiểm mỗi 90 giây + khi mở lại app) */
  function biThoat(j) { lsDel(TK); S.acc = null; S.bai = []; S.vip = null; S.bo = null; hienDn((j && j.error) || "Em đăng nhập lại nhé."); if (j && j.bi) toast("⚠ " + esc(j.error)); }
  let kmLuc = 0;
  async function kiemMay(nhanh) {
    const a = S.acc; if (!a || !a.tok || document.visibilityState !== "visible") return;
    if (Date.now() - kmLuc < (nhanh ? 20e3 : 80e3)) return; kmLuc = Date.now();
    try { const fr = document.querySelector("iframe"), w = fr && fr.contentWindow; if (w && w.HS && w.HS.dangLam && w.HS.dangLam()) return; } catch (e) { }   // đang làm bài thì không ngắt
    try { const j = await post(HS_URL, { a: "hs_may", ma: a.ma, tok: a.tok }, 15000); if (j && j.khong && S.acc === a) biThoat(j); } catch (e) { }
  }
  setInterval(() => kiemMay(), 90e3);
  document.addEventListener("visibilitychange", () => kiemMay(true));
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-v]"); if (b) { chon(b.dataset.v); return; }
    if (ev.target.closest("[data-thoat]")) { thoat(); return; }
    const tl = ev.target.closest("[data-tailai]"); if (tl) { taiLai(tl); return; }
  });
  /* bản 234: nút 🔄 TẢI LẠI KẾT QUẢ – lấy lại danh sách bài đã làm + đề VIP (+ bộ BTVN) rồi vẽ lại mục đang xem */
  let tlDang = false;
  async function taiLai(nut) {
    if (tlDang || !S.acc) return; tlDang = true;
    const cu = nut ? nut.innerHTML : ""; if (nut) { nut.disabled = true; nut.innerHTML = '<span class="sp" style="width:15px;height:15px;border-width:2px;margin-right:4px"></span>Đang tải…'; }
    let ok = true;
    try {
      const a = S.acc;
      const p1 = post(HS_URL, { a: "hs_dn", ma: a.ma, tok: a.tok }).then(j => { if (j && j.khong) { biThoat(j); ok = false; return; } if (j && j.ok) { hienTam(j); S.bai = j.bai || []; if (j.hs) lsSet(TK, Object.assign({}, a, { ten: j.hs.ten, loai: j.hs.loai || a.loai })); } else ok = false; });
      const p2 = getJ(VIP_URL + "?vip=ds", 45000).then(j => { if (j && j.ok) S.vip = j.de || []; else ok = false; });
      const p3 = ["btvn", "da", "bc", "kp"].includes(S.view) ? taiBo(true).catch(() => { }) : null;
      await Promise.all([p1.catch(() => { ok = false; }), p2.catch(() => { ok = false; }), p3]);
      if (S.acc && S.view !== "game" && S.view !== "ct") { const y = window.scrollY; chon(S.view); setTimeout(() => window.scrollTo(0, y), 60); }
      toast(ok ? "✅ Đã cập nhật kết quả mới nhất." : "📡 Mạng chậm – một phần chưa tải được, em bấm lại nhé.");
    } catch (e) { toast("📡 Chưa tải lại được, em thử lại sau vài giây nhé."); }
    finally { tlDang = false; const n2 = document.querySelector("[data-tailai]"); if (n2) { n2.disabled = false; n2.innerHTML = "🔄 Tải lại kết quả"; } else if (nut) { nut.disabled = false; nut.innerHTML = cu; } }
  }
  function khung(tieuDe, phu, than) {
    $("#mn").innerHTML = `<div class="meM"><span>👤 <b>${esc(S.acc.ten)}</b> · ${esc(S.acc.ma)}${S.lop ? " · Lớp " + S.lop : ""}</span><button class="btn" type="button" data-thoat>🚪 Thoát app</button></div>
      <div class="h1tl"><h1>${tieuDe}</h1>${S.view === "game" || S.view === "ct" ? "" : '<button class="btn btnTL" type="button" data-tailai title="Làm xong bài thì bấm để cập nhật điểm mới nhất">🔄 Tải lại kết quả</button>'}</div><p class="sub">${phu}</p><div id="vv">${than || '<div class="wait"><span class="sp"></span>Đang tải…</div>'}</div>`;
  }
  function chon(v) {
    if (!MUC.some(m => m.k === v)) v = "vip";
    document.querySelectorAll("#nav [data-v]").forEach(b => b.setAttribute("aria-current", String(b.dataset.v === v)));
    if (v === "game") { moGame(); }
    S.view = v; if (v !== "game") lsSet("hs_app_v", v);
    try { history.replaceState(null, "", "#" + v); } catch (e) { }
    const nb = $(`#nav [data-v="${v}"]`); if (nb && nb.scrollIntoView && window.matchMedia("(max-width:860px)").matches) nb.scrollIntoView({ inline: "center", block: "nearest" });
    window.scrollTo(0, 0);
    if (v === "vip") return xemVip();
    if (v === "btvn" || v === "da") return xemBo(v);
    if (v === "bc" || v === "kp") return xemBc(v);
    if (v === "game") return xemGame();
    if (v === "home") return xemHome();
    if (v === "ct") { khung("📐 Công thức toán", `Toàn bộ chương Toán ${S.lop ? "lớp " + S.lop : ""} cả năm – mỗi chương 3 bản: <b>Lý thuyết chi tiết</b> · <b>Công thức trọng tâm SGK</b> (có ví dụ, tải PDF in) · <b>Bí kíp</b> (công thức nhanh, mẹo Casio, có chứng minh).`);
      if (window.CONG_THUC) window.CONG_THUC.mo($("#vv"), S.lop || "12"); else $("#vv").innerHTML = '<div class="empty">Đang tải mục Công thức toán… em bấm lại sau vài giây nhé.</div>';
      return; }
    return xemDgnl(v);
  }

  /* =================== 1. LÀM ĐỀ THI VIP =================== */
  const soVip = m => parseInt(String(m || "").replace(/\D/g, ""), 10) || 0;
  async function xemVip() {
    khung("👑 Làm đề thi VIP", `Các đề VIP ${S.lop ? "lớp " + S.lop : ""} của thầy – đề mới nhất luôn ở trên cùng. Bấm <b>Vào làm</b>, nhập pass thầy cấp là làm bài. Làm xong phần nào, cột <b>Điểm</b> hiện ngay điểm phần đó; xong đủ các phần hiện <b>Điểm cả bài</b>.`);
    if (!S.vip) {
      try { const j = await getJ(VIP_URL + "?vip=ds", 45000); if (!j || !j.ok) throw new Error((j && j.error) || "Máy chủ chưa trả lời"); S.vip = j.de || []; }
      catch (e) { if (S.view === "vip") $("#vv").innerHTML = `<div class="empty">📡 Chưa tải được danh sách đề VIP (${esc(e.message)}). <button class="btn" type="button" data-v="vip">Thử lại</button></div>`; return; }
    }
    if (S.view === "vip") veVip();
    if (!S.bo) taiBo().then(() => { if (S.view === "vip") veVip(); }).catch(() => { });      // bản 234: có danh sách bộ đề → gom phần chính xác hơn
  }
  /* ---------- bản 234: gom đề VIP theo BỘ + cột điểm từng phần + điểm cả bài ----------
     · Đề 10 điểm TÁCH PHẦN (mỗi phần chỉ 1 loại câu: Phần I TN / Phần II Đ-S / Phần III TLN) → điểm mỗi phần quy về điểm thật
       (TN 0,25 · Đ/S 1 · TLN 0,5 mỗi câu), ĐIỂM CẢ BÀI = CỘNG DỒN các phần.
     · Đề ĐÁNH GIÁ TOÀN DIỆN (mỗi phần là 1 chương, chấm thang 10) → ĐIỂM CẢ BÀI = TRUNG BÌNH CỘNG các phần.
     · Nhận bộ: danh sách bộ của máy chủ (BTVN) → cột "gốc" của đề → tên đề có "PHẦN n". */
  const soD = x => { const v = parseFloat(String(x == null ? "" : x).replace(",", ".")); return isNaN(v) ? null : v; };
  const lam2 = v => Math.round(v * 100) / 100;
  const gocTen = t => String(t || "").replace(/\s*[-–—:|·,(]*\s*PH[ẦA]N\s*\d+\b[\s\S]*$/i, "").trim();
  function maxDe(d) { const c = { I: 0, II: 0, III: 0, IV: 0 }; (d.parts || []).forEach(x => { if (c[x] != null) c[x]++; });
    return { c, mx: c.I * 0.25 + c.II * 1 + c.III * 0.5, loai: ["I", "II", "III", "IV"].filter(p => c[p] > 0).length }; }
  function baiMoi(m) { return (S.bai || []).filter(b => b.made === m).sort((x, y) => String(y.id).localeCompare(String(x.id)))[0] || null; }
  function boVip(ds) {
    const theoMa = {}, out = [], da = {};
    ds.forEach(d => theoMa[d.ma] = d);
    (S.bo || []).forEach(b => { const m = (b.ds || []).filter(x => theoMa[x] && !da[x]); if (m.length > 1) { m.forEach(x => da[x] = 1); out.push({ ten: b.ten || "", ds: m.map(x => theoMa[x]), tenP: b.phan || [] }); } });
    const gs = new Set(ds.map(d => String(d.goc || "").toUpperCase()).filter(Boolean)), map = new Map();
    ds.filter(d => !da[d.ma]).forEach(d => {
      const g = String(d.goc || "").toUpperCase(), M = String(d.ma).toUpperCase();
      const k = g ? "g:" + g : gs.has(M) ? "g:" + M : /PH[ẦA]N\s*\d+/i.test(d.ten || "") ? "t:" + gocTen(d.ten).toLowerCase() + "|" + (d.lop || "") : "m:" + d.ma;
      let x = map.get(k); if (!x) { x = { ten: "", ds: [], tenP: [] }; map.set(k, x); out.push(x); } x.ds.push(d);
    });
    out.forEach(x => { x.ds.sort((a, b) => soVip(a.ma) - soVip(b.ma)); x.so = Math.max(...x.ds.map(d => soVip(d.ma)));
      if (!x.ten) x.ten = x.ds.length > 1 ? (gocTen(x.ds[0].ten) || x.ds[0].ten || x.ds[0].ma) : (x.ds[0].ten || x.ds[0].ma); });
    return out.sort((a, b) => b.so - a.so);
  }
  function diemBo(g) {
    const n = g.ds.length, ps = g.ds.map(d => { const b = baiMoi(d.ma), m = maxDe(d); return { d, b, m, diem: b ? soD(b.diem) : null }; });
    const tach = n > 1 && ps.every(p => p.m.loai === 1 && p.m.mx > 0) && !/to[àa]n\s*di[ệe]n/i.test(g.ten + " " + g.ds.map(d => d.ten).join(" "));
    const xong = ps.filter(p => p.diem !== null), du = xong.length === n;
    let tong = null;
    if (du) tong = n === 1 ? xong[0].diem : tach ? lam2(ps.reduce((a, p) => a + p.diem * p.m.mx, 0) / ps.reduce((a, p) => a + p.m.mx, 0)) : lam2(ps.reduce((a, p) => a + p.diem, 0) / n);
    return { ps, tach, xong: xong.length, du, tong };
  }
  function tenPhanVip(g, d, i) {
    const t = ((g.tenP || [])[i] || {}).ten || d.ten || "", m = String(t).match(/PH[ẦA]N\s*\d+\s*[:\-–]\s*(.+)$/i), x = m ? m[1].trim() : "";
    return "Phần " + (i + 1) + (x ? ": " + x.charAt(0).toUpperCase() + x.slice(1).toLowerCase() : "");
  }
  function nutVip(d, b, tenNut) {
    return `<a class="btn ${d.lam && !b ? "gold" : ""}" data-ten="${esc(tenNut)}" href="/?vipde=${encodeURIComponent(d.ma)}" target="_blank" rel="noopener">${b ? (d.daMo ? "📖 Xem lại bài" : "▶ Mở đề") : d.lam ? "▶ Vào làm" : "🔒 Đang khoá"}</a>`;
  }
  function veVip() {
    const L = S.lop, ds = (S.vip || []).filter(d => /^VIP\d/i.test(d.ma || "") && (!L || !d.lop || String(d.lop).replace(/\D/g, "") === L || S.bai.some(b => b.made === d.ma)))
      .sort((a, b) => soVip(b.ma) - soVip(a.ma));
    if (!ds.length) { $("#vv").innerHTML = `<div class="empty">Hiện chưa có đề VIP nào cho lớp ${esc(L)}. Thầy mở đề là đề hiện ngay ở đây.</div>`; return; }
    const bo = boVip(ds);
    $("#vv").innerHTML = `<div class="ldh vh"><h2 class="h">👑 Đề VIP (${bo.length})</h2><span>Điểm từng phần</span><span>Điểm cả bài</span></div><div class="list">${bo.map((g, i) => {
      const k = diemBo(g), n = g.ds.length, mo = g.ds.some(d => d.lam), daMo = g.ds.every(d => d.daMo), hen = (g.ds.find(d => d.hen) || {}).hen;
      const st = mo ? '<span class="bdg ok">🟢 Đang mở làm bài</span>' : '<span class="bdg k">🔒 Đang khoá</span>';
      const da = daMo ? '<span class="bdg g">🔓 Đã mở đáp án</span>' : hen ? `<span class="bdg">⏰ Đáp án mở: ${esc(hen)}</span>` : "";
      const tg = g.ds.reduce((a, d) => a + (+d.tg || 0), 0) || 90, ma = n > 1 ? g.ds[0].ma + "–" + g.ds[n - 1].ma : g.ds[0].ma;
      const kieu = n > 1 ? `<span class="bdg">${n} phần · ${k.tach ? "cộng dồn điểm" : "điểm trung bình"}</span>` : "";
      const dong = k.ps.map((p, j) => {
        const d = p.d, ten = n > 1 ? tenPhanVip(g, d, j) : "Bài làm", nut = nutVip(d, p.b, g.ten + (n > 1 ? " · " + ten : ""));
        const o = p.diem === null ? `<span class="vps">chưa làm</span>`
          : `<span class="vps ok">${k.tach ? esc(vn(lam2(p.diem * p.m.mx / 10))) + "<small>/" + esc(vn(p.m.mx)) + "đ</small>" : esc(vn(lam2(p.diem))) + "<small>đ</small>"}</span>`;
        return `<div class="vp"><span class="vpn">${esc(ten)}</span>${o}<span class="vpa">${nut}</span></div>`;
      }).join("");
      const tong = k.du ? `<b>${esc(vn(k.tong))}</b><small>${n > 1 ? (k.tach ? "cộng " + n + " phần" : "TB " + n + " phần") : "điểm bài"}</small>`
        : `<b class="cho">–</b><small>${k.xong ? "xong " + k.xong + "/" + n + " phần" : "chưa làm"}</small>`;
      return `<div class="it vip tkv${i === 0 ? " moi" : ""}"><div><h3>${esc(g.ten)}</h3><div class="meta">${i === 0 ? '<span class="bdg n">MỚI NHẤT</span>' : ""}<span class="bdg">${esc(ma)}</span>${g.ds[0].lop ? `<span class="bdg">Lớp ${esc(g.ds[0].lop)}</span>` : ""}<span class="bdg">⏱ ${esc(tg)} phút</span>${kieu}${st}${da}</div>
        <div class="vpl">${dong}</div></div><div class="vtong${k.du ? " co" : ""}"><small class="vtl">Điểm cả bài</small>${tong}</div></div>`;
    }).join("")}</div><p class="note" style="margin-top:12px">Đề mở ở tab mới – làm xong em quay lại App và bấm <b>🔄 Tải lại kết quả</b> để cập nhật điểm. Mỗi mã số làm mỗi đề 1 lần (muốn làm lại em xin thầy cấp quyền).</p>`;
  }
  if (!document.getElementById("vipTkCss")) { const st = document.createElement("style"); st.id = "vipTkCss";
    st.textContent = `.ldh.vh{grid-template-columns:minmax(0,1fr) 250px 120px;padding-right:17px}.ldh.vh>span:last-child{background:#FFF8E1;border:1px solid #e6cf86}
.it.tkv{grid-template-columns:minmax(0,1fr) 120px;align-items:stretch}
.vpl{display:grid;gap:6px;margin-top:10px}
.vp{display:grid;grid-template-columns:minmax(0,1fr) 92px 150px;gap:8px;align-items:center;background:#fafbfe;border:1px solid var(--line);border-radius:10px;padding:6px 8px}
.vpn{font-size:13.5px;font-weight:700;color:var(--navy2);min-width:0}
.vps{text-align:center;font-size:16px;font-weight:800;color:#8a93a8;border-radius:8px;padding:3px 4px;background:#F6F7FB}.vps small{font-size:11.5px;font-weight:700;margin-left:1px}
.vps.ok{color:#C00000;background:#FFF8E1;border:1px solid #e6cf86}
.vpa{display:flex;justify-content:flex-end}.vpa .btn{padding:6px 10px;font-size:13px}
.vtong{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:14px;background:#F6F7FB;border:1px solid var(--line);padding:8px 4px;text-align:center}
.vtong b{font-size:28px;line-height:1.1;color:#8a93a8}.vtong small{font-size:11.5px;color:var(--mute);font-weight:700}.vtong .vtl{display:none}
.vtong.co{background:linear-gradient(135deg,#0F2A5C,#1F3864);border:2px solid #d4af37}.vtong.co b{color:#F1D27A}.vtong.co small{color:#e8edf8}
.h1tl{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.h1tl h1{margin-right:auto}
.btnTL{white-space:nowrap;background:#E8F1FF!important;border-color:#9bbcf0!important;color:#0B3D91!important}.btnTL[disabled]{opacity:.6;cursor:wait}
@media (max-width:760px){.ldh.vh{grid-template-columns:1fr}.ldh.vh>span{display:none}.it.tkv{grid-template-columns:1fr}.vp{grid-template-columns:minmax(0,1fr) 84px}.vpa{grid-column:1/-1;justify-content:flex-start}
.vtong{flex-direction:row;gap:10px;justify-content:flex-start;padding:8px 12px}.vtong .vtl{display:block;font-size:13px}.vtong b{font-size:22px}}`;
    document.head.appendChild(st); }

  /* =================== 2–3. BTVN · ĐÁP ÁN BTVN =================== */
  async function taiBo(ep) {
    if (S.bo && !ep) return S.bo;
    const j = await vipLai({ a: "vip_bt_app", ma: S.acc.ma, lop: S.lop });
    if (!j || !j.ok) throw new Error((j && j.error) || "Máy chủ chưa trả lời");
    S.bo = j.bo || []; lsSet("bo207_" + S.acc.ma, S.bo); return S.bo;
  }
  async function xemBo(v, ep) {
    const btvn = v === "btvn";
    khung(btvn ? "📗 Bài tập về nhà (BTVN)" : "📕 Đáp án BTVN",
      btvn ? "Phiếu BTVN thầy soạn riêng theo đúng các câu em làm sai ở từng bài VIP – bài mới nhất ở trên cùng." : "Đáp án và lời giải chi tiết phiếu BTVN của em – bài mới nhất ở trên cùng. Đáp án BTVN của mỗi bài tự mở ngay khi em nộp xong bài VIP tuần sau.");
    let ds;
    /* bản 207: mở lại là hiện NGAY danh sách BTVN đã lưu trên máy, máy chủ cập nhật chạy ngầm */
    if (!ep && !S.bo) { const cu = lsGet("bo207_" + S.acc.ma); if (Array.isArray(cu) && cu.length) { S.bo = cu; taiBo(true).then(() => { if (S.view === v) xemBo(v); }).catch(() => { }); } }
    try { ds = await taiBo(ep); }
    catch (e) {
      if (S.view !== v) return;
      const cu = /không hợp lệ/i.test(e.message);
      $("#vv").innerHTML = `<div class="empty">${cu ? "⚙ Máy chủ BTVN của thầy chưa cập nhật bản 193 – em quay lại sau nhé." : "📡 Chưa tải được (" + esc(e.message) + ")."} <button class="btn" type="button" data-relbo="${v}">Thử lại</button></div>`; return;
    }
    if (S.view !== v) return;
    if (!ds.length) { $("#vv").innerHTML = `<div class="empty">Em chưa có bài VIP nào có phiếu BTVN.</div>`; return; }
    const phan = b => b.phan && b.phan.length > 1 ? `<div class="phan">${b.phan.map((p, i) => `<span class="${p.xong ? "x" : "t"}">Phần ${i + 1}: ${p.xong ? "✔ " + esc(vn(p.diem)) + " đ" : "chưa làm"}</span>`).join("")}</div>` : "";
    $("#vv").innerHTML = `<div class="acts" style="justify-content:flex-start;margin:-6px 0 12px"><button class="btn" type="button" data-relbo="${v}">🔄 Cập nhật</button></div><div class="list">${ds.map((b, i) => {
      let tt, nut;
      if (btvn) {
        if (b.link) { tt = '<span class="bdg ok">✔ Đã có phiếu BTVN</span>'; nut = `<button class="btn gold" type="button" data-xem="de" data-bo="${esc(b.bo)}">📗 Xem đề BTVN</button>`; }
        else if (b.du) { tt = '<span class="bdg g">🎁 Phiếu sẵn sàng để nhận</span>'; nut = `<button class="btn gold" type="button" data-nhan="${esc(b.bo)}">📗 Nhận phiếu BTVN</button>`; }
        else {
          const thieu = (b.phan || []).filter(p => !p.xong);
          tt = `<span class="bdg k">Còn ${thieu.length}/${b.ds.length} phần chưa làm</span>`;
          nut = thieu.map((p, k) => `<a class="btn" data-ten="${esc(b.ten + (b.ds.length > 1 ? " · Phần " + (b.ds.indexOf(p.ma) + 1) : ""))}" href="/?vipde=${encodeURIComponent(p.ma)}" target="_blank" rel="noopener">▶ Làm bù ${b.ds.length > 1 ? "phần " + (b.ds.indexOf(p.ma) + 1) : "bài"}</a>`).join("");
        }
      } else {
        if (!b.link) { tt = '<span class="bdg">Em chưa có phiếu BTVN bài này</span>'; nut = ""; }
        else if (b.mo && b.da) { tt = '<span class="bdg ok">🔓 Đã mở đáp án</span>'; nut = `<button class="btn gold" type="button" data-xem="da" data-bo="${esc(b.bo)}">📕 Xem đáp án</button>`; }
        else { tt = '<span class="bdg g">🔒 Tự mở khi em nộp bài VIP tuần sau</span>'; nut = `<span class="btn dim" aria-disabled="true">🔒 Nộp bài VIP tuần sau để mở</span>`; }
      }
      return `<div class="it${i === 0 ? " moi" : ""}"><div><h3>${esc(b.ten)}</h3><div class="meta">${i === 0 ? '<span class="bdg n">MỚI NHẤT</span>' : ""}<span class="bdg">${esc(b.bo)}${b.ds.length > 1 ? " · " + b.ds.length + " phần" : ""}</span>${b.ngay ? `<span class="bdg">📅 ${esc(b.ngay)}</span>` : ""}${tt}</div>${btvn && !b.du ? phan(b) : ""}${btvn && !b.du ? '<p class="note" style="margin:6px 0 0">Em làm xong tất cả các phần thì nhận được phiếu BTVN soạn riêng cho em.</p>' : ""}</div><div class="acts">${nut}</div></div>`;
    }).join("")}</div>${btvn ? '<p class="note" style="margin-top:12px">🍀 Em làm hết <b>PHẦN 1</b> là hoàn thành BTVN; làm thêm bao nhiêu bài tính thêm bấy nhiêu Bcoin. Bài chỉ tính khi ghi đầu bài bằng bút đỏ, trình bày sạch đẹp.</p>' : '<p class="note" style="margin-top:12px">Em tự chấm phiếu BTVN theo đáp án; câu nào sai em chữa lại bằng <b>bút đỏ</b> và đánh dấu để hỏi thầy / trợ giảng nhé.</p>'}`;
  }
  document.addEventListener("click", ev => {
    const r = ev.target.closest("[data-relbo]"); if (r) { S.bo = null; xemBo(r.dataset.relbo, true); return; }
    const x = ev.target.closest("[data-xem]"); if (x) { const b = (S.bo || []).find(o => o.bo === x.dataset.bo); if (!b) return; if (x.dataset.xem === "da") moLink(b.da, "📕 Đáp án BTVN – " + b.ten); else moLink(b.link, "📗 BTVN – " + b.ten); return; }
    const n = ev.target.closest("[data-nhan]"); if (n) { nhanPhieu(n.dataset.nhan, n); return; }
  });
  const xemLink = link => { const m = String(link || "").match(/\/d\/([-\w]{20,})/); return m ? "https://drive.google.com/file/d/" + m[1] + "/preview" : link; };
  function hop(tieuDe, html, tools) { $("#ovT").textContent = tieuDe; $("#ovV").innerHTML = html; $("#ovTools").innerHTML = tools || ""; $("#ov").classList.add("on"); document.body.style.overflow = "hidden"; }
  document.addEventListener("click", ev => { if (!ev.target.closest("#ovFull")) return; const o = $("#ov"), on = !o.classList.contains("full"); o.classList.toggle("full", on); $("#ovFull").textContent = on ? "🗗 Thu nhỏ" : "⛶ Toàn màn hình";
    const b = o.querySelector(".ovb"); try { if (on) { const f = b.requestFullscreen || b.webkitRequestFullscreen; if (f) f.call(b); } else if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) { } });
  function dongHop() { $("#ov").classList.remove("on", "full"); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) { } $("#ovV").innerHTML = ""; document.body.style.overflow = ""; }
  $("#ovX").addEventListener("click", dongHop);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#ov").classList.contains("on")) dongHop(); });
  function moLink(link, tieuDe) {
    const m = String(link || "").match(/\/d\/([-\w]{20,})/);
    hop(tieuDe, `<div class="wait ovw"><span class="sp"></span>Đang mở phiếu…</div><iframe src="${esc(xemLink(link))}" title="${esc(tieuDe)}" allow="autoplay; fullscreen" allowfullscreen onload="this.previousElementSibling&&this.previousElementSibling.remove()"></iframe>`,
      `<button class="btn" type="button" id="ovFull" title="Xem toàn màn hình">⛶ Toàn màn hình</button>` + (m ? `<a class="btn gold" href="https://drive.google.com/uc?export=download&id=${m[1]}" target="_blank" rel="noopener">📥 Tải về</a>` : "") + `<a class="btn" href="${esc(link)}" target="_blank" rel="noopener">↗ Mở tab mới</a>`);
  }
  const napBtvn = () => window.BTVNWEB ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "/assets/btvn/btvn-web.js?v=259"; s.onload = ok; s.onerror = () => no(new Error("Không tải được phần BTVN – em kiểm tra mạng rồi bấm lại nhé.")); document.head.appendChild(s); });
  let dangNhan = false;
  async function nhanPhieu(bo, nut) {
    if (dangNhan) return; dangNhan = true;
    const b = (S.bo || []).find(o => o.bo === bo); if (!b) { dangNhan = false; return; }
    hop("📗 BTVN – " + b.ten, `<div class="wait"><span class="sp"></span><b>Em đợi trong giây lát, thầy đang tạo BTVN cho em…</b><br><small>Phiếu soạn riêng theo đúng các câu em làm sai, khoảng 10–30 giây. Em giữ trang này mở nhé.</small></div>`);
    try {
      await napBtvn();
      const r = await window.BTVNWEB.chuanBi({ post: vipPost, ma: S.acc.ma, made: b.ds[b.ds.length - 1] || b.bo });
      if (r.du === false) { hop("📗 BTVN – " + b.ten, `<div class="wait">Em nộp đủ các phần của bộ đề thì mới có phiếu BTVN nhé (còn ${esc(r.con)} phần).</div>`); return; }
      if (r.link) { b.link = r.link; moLink(r.link, "📗 BTVN – " + b.ten); if (S.view === "btvn") xemBo("btvn"); return; }
      if (r.pdf) { await vePdf(r.pdf, "📗 BTVN – " + b.ten); return; }
      hop("📗 BTVN – " + b.ten, `<div class="wait">⚠ ${esc(r.error || "Chưa tạo được phiếu")}<br><small>Em bấm lại sau ít phút nhé.</small></div>`);
    } catch (e) { hop("📗 BTVN – " + b.ten, `<div class="wait">⚠ ${esc(e.message || "Chưa tạo được phiếu")}<br><small>Em bấm lại nhé.</small></div>`); }
    finally { dangNhan = false; }
  }
  async function vePdf(u8, tieuDe) {
    hop(tieuDe, `<div class="wait"><span class="sp"></span>Đang hiện phiếu…</div>`, `<button class="btn gold" type="button" id="ovTai">📥 Tải phiếu về máy</button>`);
    $("#ovTai").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([u8], { type: "application/pdf" })); a.download = "BTVN-" + S.acc.ma + ".pdf"; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 500); };
    try {
      const lib = await import("/pdf-api/lib/pdf.min.mjs"); lib.GlobalWorkerOptions.workerSrc = "/pdf-api/lib/pdf.worker.min.mjs";
      const doc = await lib.getDocument({ data: u8.slice(0) }).promise, v = $("#ovV"); v.innerHTML = "";
      const W = Math.min(900, (v.clientWidth || 600) - 16), dpr = Math.min(2, window.devicePixelRatio || 1);
      for (let i = 1; i <= doc.numPages; i++) { if (!$("#ov").classList.contains("on")) return;
        const pg = await doc.getPage(i), vp0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: W / vp0.width * dpr });
        const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height; c.style.width = (vp.width / dpr) + "px"; v.appendChild(c);
        await pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise; }
    } catch (e) { $("#ovV").innerHTML = `<div class="wait">Máy em chưa hiện được phiếu ngay trên trang – em bấm <b>📥 Tải phiếu về máy</b> để mở nhé.</div>`; }
  }


  /* =================== 1b–1c. BÁO CÁO ĐỀ VIP · KHẮC PHỤC LỖI SAI ĐỀ VIP (bản 196) =================== */
  // gom bài đã làm theo bộ: bài đánh giá toàn diện nhiều phần = 1 thẻ, đề 1 phần = 1 thẻ
  function nhomBai() {
    const vipBai = (S.bai || []).filter(b => /^VIP\d/i.test(b.made || ""));
    const moi = m => vipBai.filter(b => b.made === m).sort((x, y) => String(y.id).localeCompare(String(x.id)))[0] || null;
    const deCua = m => (S.vip || []).find(d => d.ma === m) || {};
    const dung = {}, ds = [];
    (S.bo || []).forEach(b => {
      const parts = (b.ds || [b.bo]).map((m, i) => ({ ma: m, i, bai: moi(m), de: deCua(m), ten: ((b.phan || [])[i] || {}).ten || deCua(m).ten || m }));
      if (!parts.some(p => p.bai)) return;
      parts.forEach(p => dung[p.ma] = 1);
      ds.push({ ten: b.ten, so: Math.max(...parts.map(p => soVip(p.ma))), nhieu: parts.length > 1, parts });
    });
    [...new Set(vipBai.map(b => b.made))].filter(m => !dung[m]).forEach(m => {
      const b = moi(m); ds.push({ ten: b.ten || deCua(m).ten || m, so: soVip(m), nhieu: false, parts: [{ ma: m, i: 0, bai: b, de: deCua(m), ten: b.ten || m }] });
    });
    return ds.sort((a, b) => b.so - a.so);
  }
  const tenPhan = (p, n) => { if (!n) return "Bài làm"; const m = String(p.ten || "").match(/PH[ẦA]N\s*\d+\s*[:\-–]\s*(.+)$/i), t = m ? m[1].trim().toLowerCase() : ""; return "Phần " + (p.i + 1) + (t ? ": " + t.charAt(0).toUpperCase() + t.slice(1) : ""); };
  async function xemBc(v) {
    const bc = v === "bc";
    khung(bc ? "📊 Báo cáo đề VIP" : "🛠 Khắc phục lỗi sai đề VIP",
      bc ? "Báo cáo chi tiết từng bài VIP em đã làm: điểm, từng câu đúng / sai, lời giải và phân tích. Bài mới nhất ở trên cùng."
         : "Làm lại các câu em làm sai ở từng bài VIP – máy chỉ báo Đúng / Sai, làm đúng hết là em đã khắc phục xong. Điểm bài thi không đổi.");
    try {
      const vc = S.vip ? null : getJ(VIP_URL + "?vip=ds", 45000).then(j => { if (j && j.ok) S.vip = j.de || []; });
      const bo = S.bo ? null : taiBo().catch(() => { S.bo = S.bo || []; });
      await Promise.all([vc, bo]);
    } catch (e) { }
    if (S.view !== v) return;
    const ds = nhomBai();
    if (!ds.length) { $("#vv").innerHTML = `<div class="empty">Em chưa làm bài VIP nào. Vào mục <b>👑 Làm đề thi VIP</b> để làm bài nhé.</div>`; return; }
    $("#vv").innerHTML = `<div class="list">${ds.map((g, k) => {
      const xong = g.parts.filter(p => p.bai), tb = xong.length ? Math.round(xong.reduce((a, p) => a + (parseFloat(String(p.bai.diem).replace(",", ".")) || 0), 0) / xong.length * 100) / 100 : 0;
      const dong = g.parts.map(p => {
        if (!p.bai) return `<div class="bcd"><span>${esc(tenPhan(p, g.nhieu))}</span><span class="bdg k">chưa làm</span><a class="btn" data-ten="${esc(g.ten + (g.nhieu ? " · " + tenPhan(p, true) : ""))}" href="/?vipde=${encodeURIComponent(p.ma)}" target="_blank" rel="noopener">▶ Làm bù</a></div>`;
        const d = `<b>${esc(vn(p.bai.diem))}</b> điểm${p.bai.cheat ? ' <small style="color:#c62828">(tự nộp)</small>' : ""}`;
        const nut = bc
          ? (p.de.daMo ? `<a class="btn gold" data-ten="${esc(g.ten + (g.nhieu ? " · " + tenPhan(p, true) : ""))}" href="/?vipxem=${encodeURIComponent(p.bai.id)}" target="_blank" rel="noopener">📊 Xem báo cáo chi tiết</a>`
                       : `<span class="btn dim" aria-disabled="true">🔒 Mở khi thầy mở đáp án</span>`)
          : `<a class="btn gold" data-ten="${esc(g.ten + (g.nhieu ? " · " + tenPhan(p, true) : ""))}" href="/?vipsai=${encodeURIComponent(p.bai.id)}" target="_blank" rel="noopener">🔁 Làm lại câu sai</a>`;
        return `<div class="bcd"><span>${esc(tenPhan(p, g.nhieu))}</span><span>${d}</span>${nut}</div>`;
      }).join("");
      const tong = g.nhieu ? `<span class="bdg ${xong.length === g.parts.length ? "ok" : "k"}">${xong.length}/${g.parts.length} phần · ĐTB ${esc(vn(String(tb).replace(".", ",")))}</span>` : "";
      const tdN = bc && g.nhieu && xong.length ? `<div class="acts" style="justify-content:flex-start;margin-top:8px"><button class="btn gold td3d" type="button" data-tdbc="${k}">📊 BÁO CÁO TOÀN DIỆN CẢ BÀI (${g.parts.length} phần)</button></div>` : "";
      const all = !bc && g.nhieu && xong.length > 1 ? `<div class="acts" style="justify-content:flex-start;margin-top:8px"><a class="btn gold" data-ten="${esc(g.ten)}" href="/?vipsaibo=${encodeURIComponent(xong[0].ma)}" target="_blank" rel="noopener">🔁 Làm lại TẤT CẢ câu sai của bài</a></div>` : "";
      return `<div class="it vip${k === 0 ? " moi" : ""}" style="display:block"><h3>${esc(g.ten)}</h3><div class="meta">${k === 0 ? '<span class="bdg n">MỚI NHẤT</span>' : ""}${tong}</div>${tdN}<div class="bcl">${dong}</div>${all}</div>`;
    }).join("")}</div>
    <p class="note" style="margin-top:12px">${bc ? "Báo cáo mở ở tab mới. Đề nào thầy chưa mở đáp án thì báo cáo chi tiết tạm khoá – em vào mục <b>🛠 Khắc phục lỗi sai đề VIP</b> để làm lại câu sai trước nhé."
      : "Mỗi lần làm lại máy báo ngay câu nào đúng, câu nào còn sai; em làm đến khi đúng hết. Thầy theo dõi được số câu em đã khắc phục."}</p>`;
    if (!document.getElementById("bcCss")) { const st = document.createElement("style"); st.id = "bcCss";
      st.textContent = ".bcl{margin-top:10px;display:grid;gap:8px}.bcd{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:8px 10px;border:1px solid #eadfba;border-radius:10px;background:#fffdf5}.bcd>span:first-child{font-weight:600;color:var(--navy)}@media(max-width:600px){.bcd{grid-template-columns:1fr auto}.bcd .btn{grid-column:1/-1}}";
      document.head.appendChild(st); }
  }

  /* =================== 4. GAME =================== */
  const gameUrl = () => "/tro-choi?gioi=" + (S.lop || "12");
  function moGame() { moWeb(gameUrl(), "🌌 Game Vạn Giới Toán Tiên"); }
  function xemGame() {
    khung("🌌 Game Vạn Giới Toán Tiên", `Trò chơi luyện Toán của thầy – vào thẳng <b>Giới lớp ${esc(S.lop || "12")}</b> theo đúng lớp em đang học.`,
      `<div class="card big"><div class="e">🌌</div><h2 style="margin:0;color:var(--navy)">Vạn Giới Toán Tiên – Lớp ${esc(S.lop || "12")}</h2>
        <p class="note" style="max-width:520px">Game mở ngay trong app. Nếu chưa thấy, em bấm nút dưới đây. Tu luyện mỗi ngày: giải đúng là tăng tu vi, vượt bí cảnh theo từng chương SGK.</p>
        <a class="btn gold" href="${gameUrl()}" target="_blank" rel="noopener" style="font-size:17px;min-height:52px;padding:10px 26px">▶ VÀO GAME LỚP ${esc(S.lop || "12")}</a></div>`);
  }

  /* =================== KHO ĐỀ ONLINE + TÀI LIỆU CỦA WEB (dùng chung luật xếp mục assets/menu-lop.js) =================== */
  async function taiKho() {
    if (S.kho) return S.kho;
    if (S.khoP) return S.khoP;
    S.khoP = (async () => {
      const [a, b] = await Promise.all([getT(CSV_TL).catch(() => ""), getT(CSV_LD).catch(() => "")]);
      let ld = b; if (!ld || /^\s*</.test(ld)) ld = await getT(CSV_LD_CU).catch(() => "");
      // tài liệu (Đề offline, chuyên đề…): link /tai-lieu/<slug> – cùng cách đặt slug với trang chủ
      const docs = [];
      if (a && !/^\s*</.test(a)) {
        const ra = parseCSV(a), sa = ra.length && norm(ra[0][0]).includes("ten") ? 1 : 0, used = {};
        ra.slice(sa).forEach((r, i) => {
          const c = r.map(x => String(x == null ? "" : x).trim()); if (!c[0]) return;
          let s0 = slugify(c[0]), k = s0, n = 2; while (used[k]) k = s0 + "-" + (n++); used[k] = 1;
          const lop = c[1].replace(/[^0-9]/g, ""), keys = window.phanMucTaiLieu ? window.phanMucTaiLieu(c[0], c[2], c[3], c[1]) : [];
          docs.push({ ten: c[0], lop, cd: c[2], loai: c[3], date: parseDate(c[5]), slug: k, keys, idx: i });
        });
      }
      // đề online: link /luyen-de/<slug> – cùng cách đặt slug với trang chủ
      const exams = [];
      if (ld && !/^\s*</.test(ld)) {
        const rows = parseCSV(ld), st = rows.length && norm(rows[0][0]).includes("ma de") ? 1 : 0, map = new Map(), list = [];
        rows.slice(st).forEach((r, i) => {
          const c = r.map(x => String(x == null ? "" : x).trim()), ma = c[0]; if (!ma) return;
          let e = map.get(ma); if (!e) { e = { ma, ten: "", lop: "", ct: "", tg: 0, date: null, note: "", muc: "", cnt: { I: 0, II: 0, III: 0, IV: 0 }, n: 0, idx: i }; map.set(ma, e); list.push(e); }
          if (c[1] && !e.ten) e.ten = c[1]; if (c[2] && !e.lop) e.lop = c[2].replace(/[^0-9]/g, ""); if (c[3] && !e.ct) e.ct = c[3];
          if (c[4] && !e.tg) e.tg = parseFloat(c[4].replace(",", ".")) || 0; if (c[6] && !e.date) e.date = parseDate(c[6]);
          if (c[22] && !e.note) e.note = c[22]; if (c[23] && !e.muc) e.muc = c[23];
          const p = normPart(c[7]); if (p) { e.cnt[p]++; e.n++; }
        });
        const out = list.filter(e => e.n); const used = {};
        out.forEach(e => { e.ten = e.ten || ("Đề " + e.ma); e.tg = e.tg || 90; let s0 = slugify(e.ten), k = s0, n = 2; while (used[k]) k = s0 + "-" + (n++); used[k] = 1; e.slug = k;
          e.mucK = window.phanMucDe ? window.phanMucDe(e.ten, e.ma, e.muc, e.lop) : "khac"; });
        out.filter(e => !coTuLuan(e) || e.cnt.IV).forEach(e => exams.push(e));
      }
      /* bản 203: đề VIP cũng nằm trong các mục (như trang web) – VIP3–8 "kiểm tra toàn diện chương" vào Đề tổng ôn, VIP16–18 vào Đề HK1… */
      try { const v = S.vip ? { ok: true, de: S.vip } : await getJ(VIP_URL + "?vip=ds", 45000); if (v && v.ok && Array.isArray(v.de)) { if (!S.vip) S.vip = v.de;
        v.de.forEach((d, i) => { if (!/^VIP\d/i.test(d.ma || "")) return; const cnt = { I: 0, II: 0, III: 0, IV: 0 }; (d.parts || []).forEach(x => { if (cnt[x] != null) cnt[x]++; });
          exams.push({ ma: d.ma, ten: d.ten || d.ma, lop: String(d.lop || ""), tg: +d.tg || 90, date: parseDate(d.date), cnt, n: (d.parts || []).length, idx: -1 - i, vip: true, lam: !!d.lam, mucK: window.phanMucDe ? window.phanMucDe(d.ten || d.ma, d.ma, d.muc || "", String(d.lop || "")) : "khac" }); }); } } catch (e) { }
      if (!docs.length && !exams.length) throw new Error("Chưa đọc được danh sách đề và tài liệu");
      return (S.kho = { docs, exams });
    })();
    try { return await S.khoP; } finally { S.khoP = null; }
  }
  const moiTruoc = (a, b) => ((b.date ? b.date.getTime() : 0) - (a.date ? a.date.getTime() : 0)) || (b.idx - a.idx);
  const cungLop = (x, L) => !L || x.lop === L || (x.lop.length > 2 && (x.lop.match(/1[0-2]|[6-9]/g) || []).includes(L));
  /* bản 229: đề miễn phí – 2 cột "Số lần làm | Điểm cao nhất" của chính em (lấy từ các bài em đã nộp theo mã số) */
  const soDiem = x => { const v = parseFloat(String(x == null ? "" : x).replace(",", ".")); return isNaN(v) ? null : v; };
  function thongKeDe(ma) {
    const ds = (S.bai || []).filter(b => b.made === ma), d = ds.map(b => soDiem(b.diem)).filter(v => v !== null);
    return { lan: ds.length, max: d.length ? Math.max(...d) : null };
  }
  function oThongKe(e) {
    if (e.vip) { const b = baiMoi(e.ma), d = b ? soD(b.diem) : null;      // bản 234: đề VIP cũng hiện điểm phần / bài em đã làm
      return `<div class="tk2${b ? " co" : ""}"><small>Số lần làm</small><b>${b ? "1 lần" : "–"}</b></div><div class="tk2${d !== null ? " co d" : ""}"><small>Điểm</small><b>${d !== null ? esc(vn(lam2(d))) + "đ" : "–"}</b></div>`; }
    const t = thongKeDe(e.ma);
    return `<div class="tk2${t.lan ? " co" : ""}"><small>Số lần làm</small><b>${t.lan ? t.lan + " lần" : "–"}</b></div><div class="tk2${t.max !== null ? " co d" : ""}"><small>Điểm cao nhất</small><b>${t.max !== null ? esc(vn(Math.round(t.max * 100) / 100)) + "đ" : "–"}</b></div>`;
  }
  const dauDe = (n, tieu) => `<div class="ldh"><h2 class="h">${tieu || "📝 Đề online"} (${n})</h2><span>Số lần làm</span><span>Điểm cao nhất</span><span></span></div>`;
  if (!document.getElementById("tk2Css")) { const st = document.createElement("style"); st.id = "tk2Css";
    st.textContent = `.ldh{display:grid;grid-template-columns:minmax(0,1fr) 104px 104px 150px;gap:10px;align-items:end;margin:18px 0 8px;padding-right:17px}.ldh .h{margin:0}
.ldh>span{font-size:13px;font-weight:800;color:var(--navy);text-align:center;background:#FFF8E1;border:1px solid #e6cf86;border-radius:10px;padding:6px 4px}.ldh>span:last-child{background:none;border:0}
.it.tk{grid-template-columns:minmax(0,1fr) 104px 104px 150px;gap:10px}.it.tk .acts{justify-content:flex-end}
.tk2{text-align:center;border-radius:12px;padding:6px 4px;background:#F6F7FB;border:1px solid var(--line)}.tk2 small{display:none}.tk2 b{font-size:17px;color:#8a93a8}
.tk2.co b{color:var(--navy)}.tk2.d b{color:#C00000}.tk2:empty{background:none;border:0}
@media (max-width:760px){.ldh{grid-template-columns:1fr}.ldh>span{display:none}.it.tk{grid-template-columns:1fr 1fr}.it.tk>div:first-child,.it.tk .acts{grid-column:1/-1}.tk2 small{display:block;font-size:11.5px;color:var(--mute);font-weight:700}.tk2:empty{display:none}.it.tk .acts{justify-content:flex-start}}`;
    document.head.appendChild(st); }
  function theDe(e, i) {
    const p = [e.cnt.I ? e.cnt.I + " TN" : "", e.cnt.II ? e.cnt.II + " Đ/S" : "", e.cnt.III ? e.cnt.III + " TLN" : "", e.cnt.IV ? e.cnt.IV + " tự luận" : ""].filter(Boolean).join(" · ");
    return `<div class="it tk${i === 0 ? " moi" : ""}"><div><h3>${esc(e.ten)}</h3><div class="meta">${i === 0 ? '<span class="bdg n">MỚI NHẤT</span>' : ""}${e.vip ? '<span class="bdg n">👑 VIP</span>' : ""}<span class="bdg g">📝 Đề online</span>${p ? `<span class="bdg">${esc(p)}</span>` : ""}<span class="bdg">⏱ ${esc(e.tg)} phút</span>${e.date ? `<span class="bdg">📅 ${ngayVN(e.date)}</span>` : ""}</div></div>${oThongKe(e)}
      <div class="acts">${e.vip ? `<a class="btn gold" data-ten="${esc(e.ten)}" href="/?vipde=${encodeURIComponent(e.ma)}" target="_blank" rel="noopener">👑 Làm đề VIP</a>` : `<a class="btn gold" href="/luyen-de/${esc(e.slug)}" target="_blank" rel="noopener">▶ Làm đề</a>`}</div></div>`;
  }
  function theTl(d, i) {
    return `<div class="it${i === 0 ? " moi" : ""}"><div><h3>${esc(d.ten)}</h3><div class="meta">${i === 0 ? '<span class="bdg n">MỚI NHẤT</span>' : ""}<span class="bdg">📄 ${esc(d.loai || "Tài liệu")}</span>${d.date ? `<span class="bdg">📅 ${ngayVN(d.date)}</span>` : ""}<span class="bdg ok">👑 VIP xem 100% đáp án chi tiết</span></div></div>
      <div class="acts"><a class="btn" href="/tai-lieu/${esc(d.slug)}#xem-pdf" target="_blank" rel="noopener">📖 Xem đề + đáp án PDF</a></div></div>`;
  }
  const loiKho = (e, v) => `<div class="empty">📡 Chưa tải được danh sách (${esc(e.message)}). <button class="btn" type="button" data-v="${v}">Thử lại</button></div>`;

  /* =================== 5–8. LUYỆN HSA / TSA / SPT / V-ACT =================== */
  async function xemDgnl(k) {
    const m = MUC.find(x => x.k === k), L = S.lop;
    khung(`${m.i} Luyện ${esc(m.ten)}`, `${esc(m.dai)} – các đề online mục <b>Toán ${esc(L || "")} · Đề ${esc(m.ten)}</b>, đề mới nhất ở trên cùng. Bấm đề nào là vào làm đề đó luôn.`);
    let kho; try { kho = await taiKho(); } catch (e) { if (S.view === k) $("#vv").innerHTML = loiKho(e, k); return; }
    if (S.view !== k) return;
    const ex = kho.exams.filter(e => e.mucK === k && cungLop(e, L)).sort(moiTruoc), tl = kho.docs.filter(d => d.keys.includes(k) && cungLop(d, L)).sort(moiTruoc);
    $("#vv").innerHTML = (ex.length ? dauDe(ex.length, "📝 Đề " + esc(m.ten) + " online") + `<div class="list">${ex.map(theDe).join("")}</div>` : `<div class="empty">Thầy đang soạn đề ${esc(m.ten)} online cho lớp ${esc(L)} – em quay lại sau nhé.</div>`)
      + (tl.length ? `<h2 class="h">📚 Đề ${esc(m.ten)} offline, tài liệu (${tl.length})</h2><div class="list">${tl.map(theTl).join("")}</div>` : "");
  }

  /* =================== 9. TRANG CHỦ – TOÁN <LỚP> =================== */
  /* bản 203: Trang chủ = Y HỆT thẻ TOÁN <lớp> trên web (đọc menu-lop.js): đủ mục, đủ nhóm (Đề TN THPT chính thức ▸, Đề ĐGNL, ĐGTD ▸…),
     số đề / tài liệu đếm đúng như web; mục đề ▸ Đề online / Đề offline; Đề HSG ▸ cấp; Chuyên đề ▸ Chương ▸ Bài; Tổng ôn ▸ Chương.
     Học sinh lớp nào chỉ thấy thẻ TOÁN của đúng lớp đó (bản 205). */
  const lopSo = x => String(x || "").replace(/[^0-9]/g, "");
  const LOPS = ["12", "11", "10", "9", "8", "7", "6"];
  function demLop(l) {      // giống demSoLuong của web
    const C = {}, kho = S.kho, dl = kho.docs.filter(d => lopSo(d.lop) === l), el = kho.exams.filter(e => lopSo(e.lop) === l);
    el.forEach(e => { if (e._cap == null) { try { e._cap = e.mucK === "hsg" ? window.capHSG(e.ten + " " + e.ma, l) : ""; } catch (er) { e._cap = ""; } try { e._ch = (window.phanChuong(e.ten + " " + e.ma, e.lop).ch || []).map(Number); } catch (er) { e._ch = []; } } });
    const M = (window.MENU_LOP || {})[l] || [], SG = (window.SGK_KNTT || {})[l] || [];
    const mot = m => { const ks = String(m.muc || "").split(","), r = { tl: dl.filter(d => d.keys.some(x => ks.includes(x))), ld: m.de ? el.filter(e => e.mucK === m.ld) : [] };
      if (m.sub) r.sub = m.sub.map(sb => ({ id: sb.muc, t: sb.t, tl: dl.filter(d => d.keys.includes(sb.muc)), ld: el.filter(e => e.mucK === m.ld && e._cap === sb.cap) }));
      if (m.subTL) r.sub = m.subTL.map(sb => ({ id: sb.muc, t: sb.t, tl: dl.filter(d => d.keys.includes(sb.muc)), ld: [] }));
      if (m.chuong) r.sub = SG.map((ch, k) => { const c = k + 1, ten = "Chương " + (window.tenChuongSGK ? (window.tenChuongSGK(l, c) || "").replace(/^Chương\s+/, "") : c);
        if (m.chuong === "to") return { id: "to:c" + c, t: ten, tl: dl.filter(d => d.keys.includes("to:c" + c)), ld: el.filter(e => e.mucK === m.ld && e._ch.includes(c)) };
        return { id: "cd:c" + c, t: ten, tl: dl.filter(d => d.keys.includes("cd:c" + c)), ld: [], bai: (ch[2] || []).map(([n, tb]) => ({ id: "cd:b" + n, t: "Bài " + n + ". " + tb, tl: dl.filter(d => d.keys.includes("cd:b" + n)), ld: [] })) }; });
      return r; };
    return M.map(m => m.grp ? { m, grp: m.grp.map(c => ({ m: c, r: mot(c) })) } : { m, r: mot(m) });
  }
  const donVi = (m, n) => "(" + n + (m.de || m.u === "đề" ? " đề" : " tài liệu") + ")";
  async function xemHome() {
    const L0 = S.lop; S.homeLop = LOPS.includes(L0) ? L0 : "12";      // bản 205: học sinh lớp nào chỉ thấy thẻ TOÁN của lớp đó
    khung(`🏠 Toán ${esc(S.homeLop)}`, `Đủ các mục của thẻ TOÁN ${esc(S.homeLop)} như trên web của thầy. Bấm mục để mở; đề online làm ngay trong app, đề offline xem PDF.`);
    let kho; try { kho = await taiKho(); } catch (e) { if (S.view === "home") $("#vv").innerHTML = loiKho(e, "home"); return; }
    if (S.view !== "home") return;
    $("#vv").innerHTML = `<div class="hmw"><nav class="hmn" id="hmn" aria-label="Mục thẻ TOÁN"></nav><section class="hmc" id="hmv"></section></div>`;
    veHome();
  }
  function veMenu(T) {
    const mo = S.homeMo || (S.homeMo = {}), sel = S.homeSel || {};
    const dong = (key, ten, n, m, coCon, cap) => `<button type="button" class="hmi c${cap}${sel.key === key ? " on" : ""}${n ? "" : " zero"}" data-hk="${esc(key)}" ${coCon ? `aria-expanded="${!!mo[key]}"` : ""}><span>${esc(ten)} <b>${donVi(m, n)}</b></span>${coCon ? `<i>${mo[key] ? "▾" : "▸"}</i>` : ""}</button>`;
    const la = (key, it, m, cap) => { const n = it.tl.length + it.ld.length; let h = dong(key, it.t, n, m, !!it.bai && it.bai.length, cap);
      if (it.bai && mo[key]) h += it.bai.map(b => dong(key + "|" + b.id, b.t, b.tl.length, { u: "" }, false, cap + 1)).join(""); return h; };
    const muc = (key, x, cap) => { const m = x.m, r = x.r, n = r.tl.length + r.ld.length, coCon = m.de || r.sub; let h = dong(key, m.t, n, m, coCon, cap);
      if (coCon && mo[key]) { if (m.de) h += dong(key + "|@ld", "📝 Đề online", r.ld.length, m, false, cap + 1) + dong(key + "|@tl", "📚 Đề offline (PDF)", r.tl.length, m, false, cap + 1);
        if (r.sub) h += r.sub.map(sb => la(key + "|" + sb.id, sb, m, cap + 1)).join(""); }
      return h; };
    $("#hmn").innerHTML = `<div class="hmt">TOÁN ${esc(S.homeLop)}</div>` + T.map((x, k) => x.grp ? (() => { const key = "g" + k, n = x.grp.reduce((a, c) => a + c.r.tl.length + c.r.ld.length, 0); return dong(key, x.m.t, n, { de: 1 }, true, 0) + (mo[key] ? x.grp.map((c, j) => muc(key + "|" + j, c, 1)).join("") : ""); })() : muc("m" + k, x, 0)).join("");
  }
  function timMuc(T, key) {      // key → {tieuDe, ld[], tl[], hien: 'ld'|'tl'|'ca'}
    const p = key.split("|"); let x = null, ten = [];
    if (p[0][0] === "g") { const g = T[+p[0].slice(1)]; ten.push(g.m.t); if (p.length === 1) { const ld = [], tl = []; g.grp.forEach(c => { ld.push(...c.r.ld); tl.push(...c.r.tl); }); return { ten: ten.join(" · "), ld, tl, de: 1 }; } x = g.grp[+p[1]]; p.splice(0, 2); }
    else { x = T[+p[0].slice(1)]; p.splice(0, 1); }
    ten.push(x.m.t); let it = x.r, hien = "ca";
    for (const s2 of p) { if (s2 === "@ld") hien = "ld"; else if (s2 === "@tl") hien = "tl"; else { const sb = (it.sub || it.bai || []).find(y => y.id === s2); if (sb) { it = sb; ten.push(sb.t); } } }
    return { ten: ten.join(" · "), ld: hien === "tl" ? [] : it.ld, tl: hien === "ld" ? [] : it.tl, de: !!x.m.de, hien };
  }
  function veHome() {
    const kho = S.kho; if (!kho || !$("#hmn")) return; const l = S.homeLop, T = S.homeT = demLop(l);
    document.querySelectorAll("[data-hl]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.hl === l)));
    if (!S.homeSel || S.homeSel.lop !== l) { const k = T.findIndex(x => !x.grp && x.r.tl.length + x.r.ld.length); S.homeSel = { lop: l, key: k >= 0 ? "m" + k : "m0" }; }
    veMenu(T);
    const f = timMuc(T, S.homeSel.key), ex = f.ld.slice().sort(moiTruoc), tl = f.tl.slice().sort(moiTruoc);
    $("#hmv").innerHTML = `<h2 class="h" style="margin-top:0">📂 ${esc(f.ten)}</h2>`
      + (f.de && f.hien !== "tl" ? dauDe(ex.length) + (ex.length ? `<div class="list">${ex.map(theDe).join("")}</div>` : `<div class="empty">Chưa có đề online ở mục này – thầy đăng đề là hiện ngay ở đây.</div>`) : "")
      + (f.hien !== "ld" ? `<h2 class="h">📚 ${f.de ? "Đề offline (PDF)" : "Tài liệu"} (${tl.length})</h2>` + (tl.length ? `<div class="list">${tl.map(theTl).join("")}</div>` : `<div class="empty">Chưa có tài liệu ở mục này.</div>`) : "");
  }
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-hk]"); if (!b) return; const key = b.dataset.hk, mo = S.homeMo || (S.homeMo = {});
    if (b.hasAttribute("aria-expanded")) mo[key] = !mo[key];
    S.homeSel = { lop: S.homeLop, key }; veHome();
    if (window.matchMedia("(max-width:860px)").matches && !b.hasAttribute("aria-expanded")) { const v = $("#hmv"); if (v) v.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  /* =================== BẢN 200: CỬA SỔ TRONG APP ===================
     • Mọi link trang web (/?vipde=…, /?vipxem=…, /?vipsai=…, /luyen-de/…, /tai-lieu/…, /tro-choi…) mở ngay trong app.
     • Nút ▲ ẩn thanh trên cho rộng chỗ làm bài, ▼ hiện lại – bài đang làm KHÔNG bị nộp / chấm / mất.
     • "◀ App" khi đang làm bài: cửa sổ thu nhỏ thành nút "📝 … đang mở" (bài vẫn giữ nguyên), bấm để quay lại.
     • Báo cáo đề VIP: Tải PDF · Chia sẻ (Zalo, Messenger, Telegram, Gmail…). */
  const WB = { url: "", ten: "", lam: false, pdf: null, day: false };
  const laBaiLam = u => /\/tro-choi/.test(u);      // chỉ game được thu nhỏ giữ nguyên; bài thi làm xong thì đóng hẳn
  const laBaoCao = u => /[?&]vipxem=/.test(u);
  function moWeb(url, ten) {
    url = String(url || ""); if (!url) return;
    if (WB.url && WB.lam && WB.url !== url && $("#wbPill").classList.contains("on") && !confirm("Em đang mở dở: " + WB.ten + "\n\nMở mục mới sẽ đóng bài đó lại. Em mở tiếp nhé?")) { hienWeb(); return; }
    WB.url = url; WB.ten = ten || "Toán Thầy Phùng"; WB.lam = laBaiLam(url); WB.pdf = null;
    $("#wbT").textContent = WB.ten; $("#wb").classList.remove("an");
    const bc = laBaoCao(url);
    $("#wbTools").innerHTML = bc ? `<button class="btn gold" type="button" data-wb="pdf">📥 Tải PDF</button><button class="btn" type="button" data-wb="share">📤 Chia sẻ</button>` : "";
    $("#wbSh").classList.remove("on"); $("#wbSh").innerHTML = `<button class="btn" type="button" data-wb="zalo">💬 Zalo</button><button class="btn" type="button" data-wb="mes">💙 Messenger</button><button class="btn" type="button" data-wb="tele">✈️ Telegram</button><button class="btn" type="button" data-wb="gmail">✉️ Gmail</button><button class="btn" type="button" data-wb="chep">🔗 Chép link</button><button class="btn" type="button" data-wb="khac">📲 Ứng dụng khác…</button>`;
    $("#wbV").innerHTML = `<div class="wait" id="wbW"><div><span class="sp"></span>Đang mở…</div></div><iframe id="wbF" title="${esc(WB.ten)}" allow="clipboard-write; fullscreen; autoplay"></iframe>`;
    const f = $("#wbF"); f.addEventListener("load", () => { const w = $("#wbW"); if (w) w.remove(); gonIframe(f); });
    f.src = url + (url.indexOf("?") >= 0 ? "&" : "?") + "trongapp=1";
    hienWeb(true);
  }
  const dangLam = () => { try { const w = $("#wbF").contentWindow; return !!(w && w.HS && w.HS.dangLam && w.HS.dangLam()); } catch (e) { return false; } };
  const yen = () => { try { const w = $("#wbF").contentWindow; if (w && w.HS && w.HS.yen) w.HS.yen(3000); } catch (e) { } };
  const veFocus = () => { try { setTimeout(() => { const f = $("#wbF"); if (f) f.contentWindow.focus(); }, 30); } catch (e) { } };
  setInterval(() => { if (!$("#wb").classList.contains("on")) return; const l = dangLam(); $("#wbX").style.display = l ? "none" : ""; $("#wb").classList.toggle("lam", l); }, 600);
  /* đang làm bài: bấm thanh ẩn / hiện không bị tính là rời bài (không tự nộp) */
  ["pointerdown", "touchstart", "mousedown"].forEach(t => $("#wb").addEventListener(t, ev => { if (!ev.target.closest("#wbF")) yen(); }, { capture: true, passive: true }));
  function hienWeb(moi) {
    $("#wb").classList.add("on"); $("#wbPill").classList.remove("on"); document.body.style.overflow = "hidden";
    if (!WB.day) { try { history.pushState({ wb: 1 }, "", location.href); WB.day = true; } catch (e) { } }
  }
  function anWeb(tuNutBack) {      // về app: bài đang làm thì giữ nguyên (thu nhỏ), không phải bài làm thì đóng hẳn
    if (!$("#wb").classList.contains("on")) return;
    $("#wb").classList.remove("on"); document.body.style.overflow = "";
    if (WB.day && !tuNutBack) { WB.day = false; try { history.back(); } catch (e) { } } else WB.day = false;
    if (WB.lam) { $("#wbPT").textContent = "📝 " + WB.ten + " – đang mở, bấm để quay lại"; $("#wbPill").classList.add("on"); }
    else dongWeb();
  }
  function dongWeb() { const cu = WB.url; $("#wb").classList.remove("on"); $("#wbPill").classList.remove("on"); $("#wbV").innerHTML = ""; WB.url = ""; WB.lam = false; WB.pdf = null; document.body.style.overflow = "";
    if (/\/luyen-de\/|[?&](vipde|vipsai|vipsaibo|vipxem|lamsai|lambu)=/.test(cu)) setTimeout(lamMoiTk, 1500); }      // bản 229 + 234 (đóng đề VIP cũng tự cập nhật điểm): làm xong đề miễn phí → cập nhật cột Số lần làm / Điểm cao nhất
  window.addEventListener("message", ev => { if (ev.origin !== location.origin || !ev.data || ev.data.hsApp !== "dong") return; if ($("#wb").classList.contains("on") && !dangLam()) { if (WB.day) { WB.day = false; try { history.back(); } catch (e) { } } dongWeb(); } });      // bản 207: em đóng cửa sổ làm đề / khắc phục → về app luôn
  window.addEventListener("popstate", () => { if (!$("#wb").classList.contains("on")) return;
    if (dangLam()) { yen(); try { history.pushState({ wb: 1 }, "", location.href); } catch (e) { } toast("📝 Em đang làm bài – nộp bài xong mới quay về app được nhé."); veFocus(); return; }
    anWeb(true); });
  $("#wbX").addEventListener("click", () => { if (dangLam()) { toast("📝 Em đang làm bài – nộp bài xong mới quay về app được nhé."); veFocus(); return; } anWeb(); });
  $("#wbAn").addEventListener("click", () => { yen(); $("#wb").classList.add("an"); veFocus(); });
  $("#wbHien").addEventListener("click", () => { yen(); $("#wb").classList.remove("an"); veFocus(); });
  $("#wbPT").addEventListener("click", () => hienWeb());
  $("#wbPX").addEventListener("click", () => { if (!WB.lam || confirm("Đóng hẳn " + WB.ten + "?\n\nBài chưa nộp sẽ không được lưu.")) dongWeb(); });
  { const rt = $("#rt"); if (rt) { if (lsGet("hs_app_thu")) { document.body.classList.add("thu"); rt.textContent = "▼"; }
    rt.addEventListener("click", () => { const on = document.body.classList.toggle("thu"); rt.textContent = on ? "▼" : "▲"; lsSet("hs_app_thu", on ? 1 : 0); }); } }
  /* trang web trong cửa sổ: ẩn đầu trang / chân trang của web, link sang trang khác vẫn mở trong cửa sổ */
  function gonIframe(f) {
    let d; try { d = f.contentDocument; } catch (e) { return; } if (!d || !d.head) return;
    if (!d.getElementById("hsAppCss")) { const st = d.createElement("style"); st.id = "hsAppCss";
      st.textContent = "header.site,footer,.seo-hubs,#menu,.cai-app,.install,.btn-cai,.goi-app{display:none!important}body{padding-top:0!important;-webkit-text-size-adjust:100%}html,body{max-width:100%;overflow-x:hidden}";
      d.head.appendChild(st); }
    if (!d._hsApp) { d._hsApp = 1;
      d.addEventListener("click", ev => { const a = ev.target.closest && ev.target.closest("a[href]"); if (!a) return; const h = a.getAttribute("href") || "";
        if (/^\/(?!\/)/.test(h) && !/^\/hs\//.test(h) && a.target === "_blank" && !/\.(pdf|docx?|zip)(\?|$)/i.test(h)) { ev.preventDefault(); try { f.contentWindow.location.href = h; } catch (e) { } } }, true); }
    try { const t = (d.title || "").replace(/\s*[|–-]\s*Toán Thầy Phùng.*$/i, "").trim(); if (t && !laBaoCao(WB.url) && WB.ten === "Toán Thầy Phùng") $("#wbT").textContent = t; } catch (e) { }
  }
  /* mọi link sang trang web trong app → mở trong cửa sổ trong app */
  document.addEventListener("click", ev => {
    const a = ev.target.closest && ev.target.closest("a[href]"); if (!a || ev.defaultPrevented) return; const h = a.getAttribute("href") || "";
    if (!/^\/(?!\/)/.test(h) || /^\/hs\//.test(h) || /\.(pdf|docx?|zip)(\?|$)/i.test(h)) return;
    ev.preventDefault(); ev.stopPropagation();
    { const m = h.match(/[?&]vipde=([^&#]+)/); if (m) { const ma = decodeURIComponent(m[1]).toUpperCase(), d = (S.vip || []).find(x => String(x.ma).toUpperCase() === ma); if (d) lsSet("vip_tam_" + ma, d); } }      // bản 207: gửi sẵn thông tin đề → mở màn hình làm đề ngay
    const card = a.closest(".it,.card,.bcg,.bci"), tt = card && card.querySelector("h3,b,.t");
    const ic = ((a.textContent || "").trim().match(/^\S+/) || [""])[0];
    moWeb(h, a.dataset.ten ? (/[\wÀ-ỹ]/.test(ic) ? "" : ic + " ") + a.dataset.ten : (a.textContent || "").trim().replace(/^[^\wÀ-ỹ]+/, "").slice(0, 40) + (tt ? " · " + tt.textContent.trim().slice(0, 60) : ""));
  }, true);
  /* tải PDF + chia sẻ báo cáo */
  const napJs = (w, src) => new Promise((ok, no) => { const d = w.document, s = d.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => no(new Error("Không tải được công cụ PDF")); d.head.appendChild(s); });
  async function taoPdf() {
    if (WB.pdf) return WB.pdf; const f = $("#wbF"); if (!f) throw new Error("Chưa mở báo cáo");
    const w = f.contentWindow, d = f.contentDocument; if (!w.html2pdf) await napJs(w, "https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js");
    const goc = d.querySelector("#exBody") || d.querySelector(".ex-panel") || d.querySelector("main") || d.body;
    const bao = d.createElement("div"); bao.style.cssText = "width:760px;padding:8px;background:#fff;color:#111";
    bao.innerHTML = `<div style="font:700 18px 'Times New Roman',serif;color:#1F3864;text-align:center;margin:0 0 4px">BÁO CÁO ĐỀ VIP – ${esc(WB.ten)}</div><div style="text-align:center;font-size:13px;color:#555;margin-bottom:8px">Học sinh: ${esc(S.acc.ten)} · Mã số ${esc(S.acc.ma)} · Toán Thầy Phùng – toanthayphung.vn</div>`;
    const c = goc.cloneNode(true); c.style.cssText += ";max-height:none!important;overflow:visible!important;height:auto!important;position:static!important"; c.querySelectorAll("button,.acts,input[type=file]").forEach(x => x.remove()); bao.appendChild(c);
    const opt = w.JSON.parse(JSON.stringify({ margin: [8, 8, 10, 8], filename: "bao-cao.pdf", image: { type: "jpeg", quality: 0.92 }, html2canvas: { scale: 2, useCORS: true, backgroundColor: "#ffffff" }, jsPDF: { unit: "mm", format: "a4" }, pagebreak: { mode: ["css", "legacy"], avoid: [".q", ".cau", "img", "table", ".katex-display"] } }));      // mảng phải tạo trong cửa sổ con (html2pdf kiểm tra instanceof Array)
    const blob = await w.html2pdf().set(opt).from(bao).outputPdf("blob");
    WB.pdf = new File([blob], "Bao_cao_de_VIP_" + S.acc.ma + ".pdf", { type: "application/pdf" }); return WB.pdf;
  }
  const linkBc = () => location.origin + WB.url.replace(/[?&]trongapp=1/, "");
  const loiBc = () => "📊 Báo cáo đề VIP: " + WB.ten + "\nHọc sinh: " + S.acc.ten + " (" + S.acc.ma + ")\nXem chi tiết (đăng nhập App HS VIP): " + linkBc();
  async function chep(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }
  async function chiaSe(kenh) {
    const t = loiBc(), u = linkBc(), mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (kenh === "tele") { window.open("https://t.me/share/url?url=" + encodeURIComponent(u) + "&text=" + encodeURIComponent(t), "_blank", "noopener"); return; }
    if (kenh === "gmail") { window.open("https://mail.google.com/mail/?view=cm&fs=1&su=" + encodeURIComponent("Báo cáo đề VIP – " + S.acc.ten) + "&body=" + encodeURIComponent(t + "\n\n(File PDF báo cáo: bấm 📥 Tải PDF trong app rồi đính kèm.)"), "_blank", "noopener"); return; }
    if (kenh === "chep") { toast(await chep(t) ? "🔗 Đã chép nội dung + link báo cáo – dán vào bất kỳ đâu." : "Máy chưa cho chép – em giữ vào link để chép nhé."); return; }
    // Zalo, Messenger, Ứng dụng khác: gửi thẳng FILE PDF qua bảng chia sẻ của máy (điện thoại có Zalo, Messenger, Telegram, Gmail…)
    try { toast("Đang chuẩn bị file PDF báo cáo…"); const file = await taoPdf();
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "Báo cáo đề VIP", text: t }); return; }
      if (navigator.share && mobile) { await navigator.share({ title: "Báo cáo đề VIP", text: t, url: u }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    const ok = await chep(t);
    if (kenh === "zalo") { toast((ok ? "🔗 Đã chép nội dung báo cáo. " : "") + "Mở Zalo → dán vào khung chat (đính kèm file PDF vừa tải nếu cần)."); window.open(mobile ? "https://zalo.me/" : "https://chat.zalo.me/", "_blank", "noopener"); }
    else if (kenh === "mes") { toast((ok ? "🔗 Đã chép nội dung báo cáo. " : "") + "Mở Messenger → dán vào khung chat."); window.open(mobile ? "fb-messenger://share/?link=" + encodeURIComponent(u) : "https://www.messenger.com/", "_blank", "noopener"); }
    else toast(ok ? "🔗 Đã chép nội dung + link báo cáo – dán vào ứng dụng em muốn gửi." : "Máy chưa hỗ trợ chia sẻ – em bấm 📥 Tải PDF rồi gửi file nhé.");
  }
  document.addEventListener("click", async ev => {
    const b = ev.target.closest("[data-wb]"); if (!b) return; const k = b.dataset.wb;
    if (k === "share") { $("#wbSh").classList.toggle("on"); return; }
    if (k === "pdf") { if (b.disabled) return; b.disabled = true; const t0 = b.textContent; b.textContent = "⏳ Đang tạo PDF…";
      try { const file = await taoPdf(); const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast("📥 Đã tải file PDF báo cáo."); }
      catch (e) { try { console.warn("pdf", e); } catch (e2) { } toast("Chưa tạo được PDF – em đợi báo cáo hiện đủ rồi bấm lại nhé."); } finally { b.disabled = false; b.textContent = t0; } return; }
    chiaSe(k);
  });

  /* bản 200: mở mục 🛠 Khắc phục là app TẢI SẴN danh sách lỗi sai của từng bài (chạy ngầm, lưu trên máy)
     → bấm "Làm lại câu sai" là danh sách + câu hỏi hiện ngay, không phải chờ máy chủ gom lỗi sai */
  const _xemBc0 = xemBc;
  xemBc = async function (v) { await _xemBc0(v); if (v === "kp" && S.view === "kp") napKp(); };
  let napKpLuc = 0;
  async function napKp() {
    if (Date.now() - napKpLuc < 60000) return;
    const ma = S.acc && S.acc.ma; if (!ma) return; const viec = [];
    nhomBai().slice(0, 6).forEach(g => { const xong = g.parts.filter(p => p.bai); xong.forEach(p => viec.push({ bai: p.bai.id })); if (g.nhieu && xong.length > 1) viec.push({ bo: xong[0].ma }); });
    if (!viec.length) return; napKpLuc = Date.now();
    let i = 0; const chay = async () => { while (i < viec.length) { const w = viec[i++]; try { const j = await vipPost(Object.assign({ a: "vip_bt_kp_ds", ma }, w)); if (j && j.ok && !(j.thieu && j.thieu.length)) lsSet("kp200_" + ma + "_" + (w.bai || w.bo), { ok: true, bai: j.bai || [] }); } catch (e) { } } };
    chay(); chay();
  }

  /* =================== BẢN 207: BÁO CÁO TOÀN DIỆN CẢ BÀI (đề VIP nhiều phần) ===================
     Điểm từng phần + điểm trung bình · tỉ lệ đúng từng phần (chủ đề) · điểm mạnh / cần cải thiện / lỗ hổng theo dạng
     · thống kê theo mức độ · quy trình khắc phục 4 bước · Tải PDF · Chia sẻ · phiếu ĐGTD của thầy (nếu thầy đã tạo). */
  document.addEventListener("click", ev => { const b = ev.target.closest("[data-tdbc]"); if (b) xemTD(+b.dataset.tdbc); });
  async function xemTD(k) {
    const g = nhomBai()[k]; if (!g) return; const ma = S.acc.ma, bo0 = g.parts[0].ma, ck = "kp200_" + ma + "_" + bo0;
    hop("📊 Báo cáo toàn diện – " + g.ten, `<div class="wait" style="color:#fff"><span class="sp"></span>Đang tổng hợp báo cáo toàn diện…</div>`);
    let kp = lsGet(ck), tt = null;
    const lay = vipLai({ a: "vip_bt_kp_ds", ma, bo: bo0 }).then(j => { if (j && j.ok) { kp = { ok: true, bai: j.bai || [] }; lsSet(ck, kp); } }).catch(() => { });
    const lay2 = vipLai({ a: "vip_bt_tt", ma, made: bo0 }).then(j => { if (j && j.ok) tt = j; }).catch(() => { });
    if (!kp) await lay; await Promise.race([lay2, new Promise(r => setTimeout(r, kp ? 2500 : 8000))]);
    const sai = {}; ((kp && kp.bai) || []).forEach(b => { sai[b.made] = (b.cau || []); });
    const MD = { NB: "Nhận biết", TH: "Thông hiểu", VD: "Vận dụng", VDC: "Vận dụng cao" }, mdDem = {};
    const rows = g.parts.map(p => { const tong = ((p.de && p.de.parts) || []).length, ds = sai[p.ma] || [], nSai = ds.length, dung = p.bai && tong ? Math.max(0, tong - nSai) : 0, pt = p.bai && tong ? Math.round(dung / tong * 100) : null;
      ds.forEach(c => { const m = c.md || "TH"; mdDem[m] = (mdDem[m] || 0) + 1; });
      const dang = {}; ds.forEach(c => { const d = c.dang || "Khác"; dang[d] = (dang[d] || 0) + 1; });
      return { p, tong, nSai, dung, pt, dang, diem: p.bai ? parseFloat(String(p.bai.diem).replace(",", ".")) || 0 : null }; });
    const xong = rows.filter(r => r.p.bai), tb = xong.length ? Math.round(xong.reduce((a, r) => a + r.diem, 0) / xong.length * 100) / 100 : 0;
    const muc = r => r.pt == null ? "" : r.pt >= 80 ? '<span class="bdg ok">Mạnh</span>' : r.pt >= 50 ? '<span class="bdg g">Cần cải thiện</span>' : '<span class="bdg k">Lỗ hổng</span>';
    const nhomDang = loc => xong.filter(loc).map(r => `<li><b>${esc(tenPhan(r.p, true))}</b> (${r.pt}% đúng)${Object.keys(r.dang).length ? ": " + Object.entries(r.dang).sort((a, b) => b[1] - a[1]).map(([d, n]) => esc(d) + (n > 1 ? " (" + n + " câu)" : "")).join("; ") : ""}</li>`).join("") || "<li>Không có</li>";
    const td = tt && tt.td ? tt.td : "";
    const html = `<div class="tdbc" id="tdbc"><div class="tdh"><div class="tdt">BÁO CÁO TOÀN DIỆN</div><div class="tdn">${esc(g.ten)}</div><div class="tdm">Học sinh: <b>${esc(S.acc.ten)}</b> · Mã số ${esc(ma)}${S.lop ? " · Lớp " + esc(S.lop) : ""}</div></div>
      <div class="tdk"><div><small>Điểm trung bình ${xong.length}/${g.parts.length} phần</small><b>${esc(vn(String(tb)))}</b></div><div><small>Số câu sai cần khắc phục</small><b>${rows.reduce((a, r) => a + r.nSai, 0)}</b></div><div><small>Tỉ lệ đúng chung</small><b>${(() => { const t = xong.reduce((a, r) => a + r.tong, 0), d = xong.reduce((a, r) => a + r.dung, 0); return t ? Math.round(d / t * 100) + "%" : "–"; })()}</b></div></div>
      <h3>1. Điểm từng phần</h3><table class="tdtb"><tr><th>Phần</th><th>Điểm</th><th>Đúng / tổng câu</th><th>Tỉ lệ đúng</th><th>Đánh giá</th></tr>${rows.map(r => `<tr><td>${esc(tenPhan(r.p, true))}</td><td><b>${r.p.bai ? esc(vn(r.p.bai.diem)) : "chưa làm"}</b></td><td>${r.p.bai && r.tong ? r.dung + " / " + r.tong : "–"}</td><td>${r.pt == null ? "–" : `<div class="tdbar"><i style="width:${r.pt}%"></i></div>${r.pt}%`}</td><td>${muc(r)}</td></tr>`).join("")}</table>
      <h3>2. Nhận xét theo chủ đề</h3><div class="tdx ok"><b>✅ Điểm mạnh (≥ 80% đúng)</b><ul>${nhomDang(r => r.pt >= 80)}</ul></div><div class="tdx g"><b>⚠️ Cần cải thiện (50–79%)</b><ul>${nhomDang(r => r.pt >= 50 && r.pt < 80)}</ul></div><div class="tdx k"><b>🚨 Lỗ hổng cần khắc phục ngay (&lt; 50%)</b><ul>${nhomDang(r => r.pt < 50)}</ul></div>
      <h3>3. Câu sai theo mức độ</h3><table class="tdtb"><tr>${Object.keys(MD).map(m => `<th>${MD[m]}</th>`).join("")}</tr><tr>${Object.keys(MD).map(m => `<td><b>${mdDem[m] || 0}</b> câu</td>`).join("")}</tr></table>
      <h3>4. Quy trình khắc phục 4 bước</h3><ol class="tdq"><li>Xem lại lý thuyết các dạng ở mục <b>Lỗ hổng</b> và <b>Cần cải thiện</b>.</li><li><b>Khắc phục lỗi sai</b>: làm các câu tương tự đến khi đúng hết <button class="btn gold" type="button" data-tdkp="${esc(bo0)}">🛠 Vào khắc phục ngay</button></li><li>Làm <b>phiếu BTVN</b> cá nhân hoá của bài này (mục 📗 BTVN).</li><li>Làm đề luyện cùng dạng trong mục 🏠 Trang chủ.</li></ol>
      ${xong.filter(r => r.p.de && r.p.de.daMo).length ? `<h3>5. Báo cáo chi tiết từng phần</h3><div class="acts" style="justify-content:flex-start">${xong.filter(r => r.p.de && r.p.de.daMo).map(r => `<a class="btn" data-ten="${esc(g.ten + " · " + tenPhan(r.p, true))}" href="/?vipxem=${encodeURIComponent(r.p.bai.id)}" target="_blank" rel="noopener">📊 ${esc(tenPhan(r.p, true).replace(/:.*$/, ""))}</a>`).join("")}</div>` : ""}
      <p class="note" style="margin-top:12px">Toán Thầy Phùng · toanthayphung.vn · Hotline/Zalo 0365.201.693</p></div>`;
    hop("📊 Báo cáo toàn diện – " + g.ten, `<div style="background:#fff;min-height:100%;padding:14px">${html}</div>`,
      (td ? `<button class="btn" type="button" data-tdpdf="${esc(td)}">📄 Phiếu ĐGTD của thầy</button>` : "") + `<button class="btn gold" type="button" id="tdTai">📥 Tải PDF</button><button class="btn" type="button" id="tdChia">📤 Chia sẻ</button>`);
    S.tdTen = g.ten;
  }
  async function tdPdf() {
    if (!window.html2pdf) await new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js"; sc.onload = ok; sc.onerror = () => no(new Error("Không tải được công cụ PDF")); document.head.appendChild(sc); });
    const el = $("#tdbc"), c = el.cloneNode(true); c.querySelectorAll("button").forEach(x => x.remove()); const w = document.createElement("div"); w.style.cssText = "width:760px;background:#fff;padding:8px"; w.appendChild(c);
    const blob = await window.html2pdf().set({ margin: [8, 8, 10, 8], image: { type: "jpeg", quality: 0.92 }, html2canvas: { scale: 2, backgroundColor: "#ffffff" }, jsPDF: { unit: "mm", format: "a4" }, pagebreak: { mode: ["css", "legacy"], avoid: ["tr", ".tdx", "h3"] } }).from(w).outputPdf("blob");
    return new File([blob], "Bao_cao_toan_dien_" + S.acc.ma + ".pdf", { type: "application/pdf" });
  }
  document.addEventListener("click", async ev => {
    const kp = ev.target.closest("[data-tdkp]"); if (kp) { dongHop(); moWeb("/?vipsaibo=" + encodeURIComponent(kp.dataset.tdkp), "🛠 Khắc phục lỗi sai – " + (S.tdTen || "")); return; }
    const pd = ev.target.closest("[data-tdpdf]"); if (pd) { const l = pd.dataset.tdpdf; dongHop(); moLink(l, "📄 Phiếu đánh giá toàn diện – " + (S.tdTen || "")); return; }
    const t = ev.target.closest("#tdTai,#tdChia"); if (!t || t.disabled) return; t.disabled = true; const t0 = t.textContent; t.textContent = "⏳ Đang tạo PDF…";
    try { const f = await tdPdf();
      if (t.id === "tdChia" && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: "Báo cáo toàn diện", text: "Báo cáo toàn diện bài VIP " + (S.tdTen || "") + " – " + S.acc.ten }); }
      else { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); toast(t.id === "tdChia" ? "Máy chưa hỗ trợ chia sẻ file – em đã được tải PDF về, gửi file qua Zalo / Messenger nhé." : "📥 Đã tải PDF báo cáo toàn diện."); } }
    catch (e) { if (!(e && e.name === "AbortError")) toast("Chưa tạo được PDF – em thử lại nhé."); } finally { t.disabled = false; t.textContent = t0; } });

  /* =================== KHỞI ĐỘNG =================== */
  function batDau() { if (acc()) vao(false); else hienDn(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", batDau); else batDau();
})();
