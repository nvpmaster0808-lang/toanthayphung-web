/* =====================================================================
   KHU VỰC GIÁO VIÊN (bản 2) – toanthayphung.vn – 22/11/2026
   - Bản 86 (26/11/2026): dòng 👑 ĐỀ VIP trên cùng – bấm vào đề để: xem/đổi pass, mở/khoá làm bài,
     mở đáp án + gửi Gmail báo cáo, hẹn giờ mở đáp án, cấp quyền làm lại theo mã số, thống kê.
   - TOÁN 12 … TOÁN 6 → Đề luyện online miễn phí / Đề cá nhân hoá → từng đề có 2 nút:
     Thống kê từng học sinh (mỗi em 1 file PDF) và Thống kê chung cả lớp.
   - Phiếu học sinh: kế hoạch học ngay, ưu tiên kiến thức sai nhiều lần nhất.
   - Báo cáo lớp: kế hoạch dạy, ưu tiên vấn đề nghiêm trọng nhất.
   - Đề cá nhân hoá = các lộ trình luyện đề riêng (vd "Luyện đề Vectơ 10"): đọc kết quả qua Apps Script
     của từng lộ trình (BẢN 7 trở lên), cùng mật khẩu khu vực giáo viên.
   File này nạp NGAY SAU khối <script> chính của index.html (không dùng defer).
   ===================================================================== */

/* ---------------- CẤU HÌNH: danh sách lộ trình cá nhân hoá ----------------
   Mỗi lộ trình mới: thêm 1 dòng { ten, lop, api (link /exec của Apps Script lộ trình), bai (tên bài theo mã dạng) } */
window.CAU_HINH_GV = Object.assign({
  LO_TRINH: [
    { ten: "Luyện đề Vectơ 10", lop: "10",
      api: "https://script.google.com/macros/s/AKfycbyEQ_O8v3AZtwGKNw8bmpCifkCo2iICgTz-Zcja6PYs9xCIi5dRJ-DRvmf2xxpdAd1Y/exec",
      bai: { V1: "Bài 7. Các khái niệm mở đầu", V2: "Bài 8. Tổng và hiệu của hai vectơ", V3: "Bài 9. Tích của một vectơ với một số",
        V4: "Bài 10. Vectơ trong mặt phẳng tọa độ", V5: "Bài 11. Tích vô hướng của hai vectơ" } }
  ]
}, window.CAU_HINH_GV || {});

(function () {
  "use strict";
  const C = window.CAU_HINH_GV;
  const sep = u => (u.includes("?") ? "&" : "?");
  const LOPS = ["12", "11", "10", "9", "8", "7", "6"];

  /* ---------- CSS ---------- */
  const css = `
.gv2{max-width:1080px;margin:0 auto;padding:18px 14px 40px}
.gv2-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px}
.gv2-top .info{color:var(--muted);font-size:14px}
.gv2-top label{font-size:13.5px;color:#5d6678;display:flex;gap:6px;align-items:center}
.gv2-lop{border:1.5px solid var(--gold);border-radius:16px;background:#fff;margin:0 0 12px;overflow:hidden;box-shadow:0 6px 18px rgba(11,31,58,.06)}
.gv2-lop>button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:12px;padding:14px 18px;background:linear-gradient(135deg,#0b1f3a,#132c66);color:#fff}
.gv2-lop>button b{font-family:"Playfair Display",serif;font-size:20px;letter-spacing:.04em;color:var(--gold-2)}
.gv2-lop>button span{font-size:13.5px;color:#cfd7e6}
.gv2-lop>button i{margin-left:auto;font-style:normal;color:var(--gold-2);transition:transform .2s}
.gv2-lop.open>button i{transform:rotate(180deg)}
.gv2-lop .bd{display:none;padding:12px 14px 6px}
.gv2-lop.open .bd{display:block}
.gv2-cat{border:1px solid #eadfbf;border-radius:12px;margin:0 0 10px;background:#fffdf7}
.gv2-cat>button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:10px;padding:12px 14px;font-weight:700;color:var(--navy)}
.gv2-cat>button small{font-weight:500;color:var(--muted)}
.gv2-cat>button i{margin-left:auto;font-style:normal;color:var(--gold-deep);transition:transform .2s}
.gv2-cat.open>button i{transform:rotate(180deg)}
.gv2-cat .ls{display:none;padding:0 10px 10px}
.gv2-cat.open .ls{display:block}
.gv2-ex{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;padding:10px 12px;border-top:1px dashed #eadfbf}
.gv2-ex .t{flex:1 1 320px;min-width:0}
.gv2-ex .t b{display:block;color:var(--navy);font-size:15px;line-height:1.35}
.gv2-ex .t small{color:var(--muted);font-size:13px}
.gv2-ex .a{display:flex;flex-wrap:wrap;gap:8px}
.gv2-ex .a .btn{padding:8px 12px;font-size:13.5px}
.gv2-ex.none{opacity:.6}
.gv2-lt{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;padding:10px 12px 4px;border-top:1px solid #eadfbf}
.gv2-lt b{color:var(--navy);font-size:15px}.gv2-lt small{color:var(--muted);font-size:13px}
.gv2-more{all:unset;cursor:pointer;display:block;margin:8px 12px 2px;color:var(--gold-deep);font-size:13.5px;font-weight:600}
.gv2-empty{padding:10px 12px;color:var(--muted);font-size:14px}
.gv2-back{margin-bottom:12px}
.gv2-h{font-family:"Playfair Display",serif;color:var(--navy);font-size:22px;margin:4px 0 4px}
.gv2-sub{color:var(--muted);margin:0 0 14px;font-size:14px}
.gv2-tbl{width:100%;border-collapse:collapse;background:#fff;font-size:14px}
.gv2-tbl th,.gv2-tbl td{border:1px solid #e8e1cf;padding:7px 8px;text-align:center;vertical-align:middle}
.gv2-tbl th{background:#f6efdc;color:var(--navy)}
.gv2-tbl td.l{text-align:left}
.gv2-tbl .btn{padding:5px 10px;font-size:13px}
.gv2-wrapt{overflow-x:auto;-webkit-overflow-scrolling:touch}
.sev{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap}
.sev3{background:#fdecea;color:#c62828}.sev2{background:#fff1e0;color:#b45309}.sev1{background:#fff8d6;color:#8a6100}
@media(max-width:600px){.gv2-lop>button b{font-size:18px}.gv2-ex .a{width:100%}.gv2-ex .a .btn{flex:1}}
.gv2-vipb{border-width:2px;box-shadow:0 0 0 3px rgba(212,175,55,.2),0 8px 22px rgba(11,31,58,.10)}
.gv2-vipb>button{background:linear-gradient(135deg,#3a2a05,#8a6a12 45%,#0b1f3a)}
.gv2-vrow{cursor:pointer}.gv2-vrow:hover{background:#fffaf0}
.gv-vip{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}
.gv-vip .vc{border:1.5px solid #eadfbf;border-radius:14px;background:#fffdf7;padding:12px 14px}
.gv-vip .vc h5{margin:0 0 6px;color:var(--navy);font-size:16px}
.gv-vip .vc p{margin:0 0 8px;font-size:14px;color:#33405a}
.gv-vip .vc small{display:block;color:var(--muted);font-size:12.5px;margin-top:6px}
.gv-vip .vp{font-size:22px;letter-spacing:.12em;color:#c00000}
.gv-vip .vrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gv-vip .vrow input{flex:1 1 150px;min-width:0;border:1.5px solid #e1d8c0;border-radius:10px;padding:9px 11px;font:inherit;font-size:15px}
.gv-vip .vrow .btn{padding:9px 14px;font-size:14px}
.gv-vip .vst{font-size:13.5px;color:#7a5a00;margin-top:6px}
.gv2-role{display:inline-block;padding:3px 10px;border-radius:999px;background:#e8f0ff;color:#1f3864;font-weight:700;font-size:12.5px}
.gv2-sync{color:#b8860b;font-size:13px;animation:gvBlink 1.2s ease-in-out infinite}
@keyframes gvBlink{50%{opacity:.35}}
.gv-vip-ro{border:1.5px solid #eadfbf;border-radius:14px;background:#fffdf7;padding:12px 14px;font-size:14px;color:#33405a}
.gv-vip-ro b{color:var(--navy)}
`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);


  /* =========================================================
     0. BANNER MẪU CHUẨN (đầu trang + chân trang "Trang X / Y") cho mọi phiếu / báo cáo PDF
     ========================================================= */
  const ORG = (location.origin && location.origin !== "null") ? location.origin : "https://toanthayphung.vn";
  const HEAD_URL = ORG + "/assets/bao-cao-dau-trang-tc.jpg?v=1", FOOT_URL = ORG + "/assets/bao-cao-chan-trang-tc.png?v=1";   // bản 243: mẫu Hoàng Gia Thực chiến
  // bản 243 – khổ A4 dọc (mm), mẫu Hoàng Gia Thực chiến: banner tràn mép trang (rộng 210), đầu trang cao 10, chân trang 7,5;
  // "Trang X / Y" ở giữa tấm vàng (x = 190); nội dung lề trái/phải 15
  const PG = { L: 15, W: 210, hY: 0, hH: 10, fH: 7.5, so: 190 };
  PG.fY = 297 - PG.fH;
  window.brandHead = function (title) {
    return `<div class="rp-banner" style="margin:0 0 6px;line-height:0"><img src="${HEAD_URL}" alt="Th.S Nguyễn Văn Phùng – Hotline/Zalo 0365.201.693" style="width:100%;height:auto;display:block"></div><h2 class="rp-title">${title}</h2>`;
  };
  const FOOT2 = `<div class="rp-foot2" style="margin-top:16px;position:relative;line-height:0"><img src="${FOOT_URL}" alt="" style="width:100%;height:auto;display:block"><span style="position:absolute;right:0;top:0;bottom:0;width:18.75%;display:flex;align-items:center;justify-content:center;line-height:1;font:700 12px 'Times New Roman',serif;color:#0b1f5c">toanthayphung.vn</span></div>`;
  window.reportDoc = function (e, name, lop, res, tUsed, when) { return `<div class="rp-page">${brandHead("BÁO CÁO KẾT QUẢ LUYỆN ĐỀ")}${reportBody(e, name, lop, res, tUsed, when)}<!--RPLINK-->${FOOT2}</div>`; };
  const IMG = {};
  async function imgData(u) {
    if (IMG[u]) return IMG[u];
    const b = await (await fetch(u)).blob();
    return IMG[u] = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
  }
  // bản 101: chờ đúng lúc công thức + ảnh + phông chữ sẵn sàng (trước đây chờ cứng 0,7 giây mỗi file)
  async function ready(host) {
    for (let i = 0; i < 50 && !window.renderMathInElement; i++) await new Promise(r => setTimeout(r, 100));
    typeset(host);
    const imgs = [...host.querySelectorAll("img")].map(im => im.complete ? (im.decode ? im.decode().catch(() => { }) : 0) : new Promise(r => { im.onload = im.onerror = r; }));
    await Promise.race([Promise.all([Promise.all(imgs), document.fonts ? document.fonts.ready : 0]), new Promise(r => setTimeout(r, 4000))]);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  }
  // dựng PDF: nội dung HTML + banner đầu trang và chân trang "Trang X / Y" trên MỌI trang (giống file mẫu chuẩn)
  // bản 178: PDF CHỮ THẬT, khổ ngang, công thức chuẩn LaTeX (assets/bao-cao-pdf.js); lỗi bất ngờ → cách cũ (ảnh chụp)
  async function pdfMake(inner, out) {
    try {
      if (!window.BCPDF) await loadScript("/assets/bao-cao-pdf.js?v=243");
      return await window.BCPDF.make(inner, out || {});
    } catch (err) { console.warn("PDF chữ thật lỗi – dùng cách cũ", err); }
    return pdfAnh(inner, out || {});
  }
  async function pdfAnh(inner, out) {
    if (!window.html2pdf) await loadScript("https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js");
    let H = null, F = null; try { [H, F] = await Promise.all([imgData(HEAD_URL), imgData(FOOT_URL)]); } catch (e) { }
    const host = document.createElement("div"); host.style.cssText = "position:fixed;left:-10000px;top:0;width:794px;background:#fff"; host.innerHTML = inner; document.body.appendChild(host);
    try { await window.qrFill(host); } catch (e) { }
    if (H) host.querySelectorAll(".rp-banner,.rp-foot2,.rp-foot,.rp-head").forEach(x => x.remove());
    const pg = host.querySelector(".rp-page"); if (pg) { pg.style.paddingTop = "4px"; pg.style.boxShadow = "none"; }
    await ready(host);
    try {
      const w = html2pdf().set({ margin: H ? [PG.hY + PG.hH + 5, PG.L, 297 - PG.fY + 4, PG.L] : [8, 8, 10, 8], filename: (out.fname || "bao-cao") + ".pdf", image: { type: "jpeg", quality: out.nhanh ? 0.88 : 0.94 },
        html2canvas: { scale: Math.max(1, Math.min(out.nhanh ? 1.6 : 2, Math.sqrt(1.2e7 / (794 * Math.max(1, host.scrollHeight))))), useCORS: true, backgroundColor: "#ffffff", scrollX: 0, scrollY: 0 }, jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"], avoid: ["tr", ".rp-2", ".rp-sign", ".rp-linkb", ".rp-bt", ".gv-cards", ".gv-hist", ".rp-info", "h4"] } })
        .from(host.firstElementChild).toPdf().get("pdf").then(pdf => {
          if (!H) return;
          const n = pdf.internal.getNumberOfPages();
          for (let i = 1; i <= n; i++) {
            pdf.setPage(i);
            pdf.addImage(H, "JPEG", 0, PG.hY, PG.W, PG.hH, "bc-head", "FAST");
            pdf.addImage(F, "PNG", 0, PG.fY, PG.W, PG.fH, "bc-foot", "FAST");
            pdf.setFont("times", "bold"); pdf.setFontSize(10); pdf.setTextColor(11, 31, 92);
            pdf.text(`Trang ${i} / ${n}`, PG.so, 297 - 3.2, { align: "center", baseline: "middle" });
          }
        });
      return out.blob ? await w.outputPdf("blob") : await w.save();
    } finally { host.remove(); }
  }
  window.pdfMake = pdfMake;   // bản 84: hoc-sinh.js dùng để tạo PDF báo cáo gửi Gmail
  window.pdfHtml = async function (fname, inner) {
    toast("Đang tạo file PDF…");
    try { await pdfMake(inner, { fname }); toast("✔ Đã tải báo cáo PDF"); }
    catch (err) { console.warn(err); toast("Chưa tạo được PDF – dùng nút In / lưu PDF"); }
  };

  /* =========================================================
     2. MỨC ĐỘ NGHIÊM TRỌNG: kiến thức sai nhiều lần trong bài
     ========================================================= */
  const SEV = { 3: "Nghiêm trọng", 2: "Cần khắc phục", 1: "Lưu ý" };
  const SEVSTY = { 3: "background:#fdecea;color:#c62828", 2: "background:#fff1e0;color:#b45309", 1: "background:#fff8d6;color:#8a6100" };
  const sevTag = lv => `<span style="display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;-webkit-print-color-adjust:exact;print-color-adjust:exact;${SEVSTY[lv]}">${SEV[lv]}</span>`;
  const qName = q => `${q.phan}.${q.cau}`;
  const qLab = q => q.lab || qName(q);
  // số lần sai của 1 câu: Phần II tính theo số ý sai, câu bỏ trống tính 1 lần
  function qErr(q, g) { if (g.state === "none") return 1; if (q.phan === "II") return 4 - (g.k || 0); return g.state === "ok" ? 0 : 1; }
  function sevItems(e, res) {
    const M = new Map();
    e.qs.forEach(q => {
      const g = res.per[q.id]; if (!g) return;
      const err = qErr(q, g), k = q.cd + "||" + q.dang;
      let it = M.get(k); if (!it) { it = { k, cd: q.cd, dang: q.dang, ct: [], qs: [], err: 0, base: 0, blank: 0, lost: 0 }; M.set(k, it); }
      if (q.ct && !it.ct.includes(q.ct)) it.ct.push(q.ct);
      if (err > 0) {
        it.err += err; it.qs.push({ q, err, blank: g.state === "none" });
        if (g.state === "none") it.blank++;
        if (q.md === "NB" || q.md === "TH") it.base += err;
        it.lost += (q.pt || PT[q.phan]) - (g.pt || 0);
      }
    });
    const items = [...M.values()].filter(x => x.err > 0);
    items.forEach(x => { x.lv = (x.err >= 3 || (x.err >= 2 && x.base >= 2)) ? 3 : (x.err >= 2 || x.base >= 1) ? 2 : 1; });
    items.sort((a, b) => b.lv - a.lv || b.err - a.err || b.base - a.base || b.lost - a.lost);
    return items;
  }
  window.sevItems = sevItems;
  const WHEN = { 3: "Học ngay hôm nay", 2: "Trong 2 – 3 ngày tới", 1: "Trong tuần này" };
  function studentPlanHtml(e, res) {
    const items = sevItems(e, res);
    if (!items.length) return `<div class="rp-blk"><h4>★ Kế hoạch học ngay</h4><p>Em làm đúng toàn bộ đề – rất tốt! Hãy thử sức với đề khó hơn và giữ nhịp luyện đề mỗi tuần.</p></div>`;
    const cnt = { 3: 0, 2: 0, 1: 0 }; items.forEach(x => cnt[x.lv]++);
    const top = items.slice(0, 8), rest = items.slice(8);
    return `<div class="rp-blk"><h4>★ Kế hoạch học ngay – ưu tiên kiến thức sai nhiều lần nhất</h4>
    <p style="margin:0 0 8px">Có <b>${items.length}</b> kiến thức em làm sai: <b style="color:#c62828">${cnt[3]} nghiêm trọng</b>, <b style="color:#b45309">${cnt[2]} cần khắc phục</b>, <b style="color:#8a6100">${cnt[1]} lưu ý</b>. Mức độ nghiêm trọng tính theo <b>số lần em sai kiến thức đó trong bài</b> (mỗi câu sai, bỏ trống hoặc mỗi ý đúng sai chọn sai tính 1 lần; sai ở câu nhận biết – thông hiểu được xếp nặng hơn). Em học theo đúng thứ tự dưới đây.</p>
    <table class="rp-t"><tr><th style="width:9%">Thứ tự</th><th style="width:19%">Kiến thức cần học</th><th style="width:12%">Mức độ</th><th>Bài toán em làm sai – đề bài và đáp án</th></tr>
    ${planRows(top, res)}
    </table>${rest.length ? `<p style="margin-top:6px"><small>Các kiến thức còn lại (mức lưu ý): ${rest.map(x => esc(x.dang)).join("; ")}.</small></p>` : ""}</div>`;
  }
  // chèn kế hoạch vào phiếu báo cáo học sinh (dùng cho cả học sinh tự xem và thầy tải)

  /* ---------- bản 88: đề bài + đáp án trong báo cáo, bài làm chi tiết, link + QR ---------- */
  const _ga88 = window.gradeAns;
  if (typeof _ga88 === "function") window.gradeAns = function (e, A, T) { const r = _ga88(e, A, T); const AA = T ? Object.fromEntries(Object.entries(A || {}).map(([k, v]) => [k, T[k] && T[k].some(Boolean) && String(v).startsWith("xong") ? String(v).split(":")[0] + ":" + Array.from(T[k], x => x || "_").join("") : v])) : A; try { Object.defineProperty(r, "ans", { value: AA || {}, enumerable: false, configurable: true }); } catch (x) { } return r; };
  const L4b = "ABCD";
  const optOf = (q, L) => { const k = L4b.indexOf(String(L || "").trim().toUpperCase().charAt(0)); return k >= 0 ? (q.opts || [])[k] || "" : ""; };
  const tfArr = q => (typeof normTF === "function" ? normTF(q.da) : String(q.da || "").toUpperCase().replace(/Đ/g, "D").replace(/[^DS]/g, "").split(""));
  const tfTxt = x => x === "D" ? "Đ" : x === "S" ? "S" : "–";
  function lgNgan(lg, phan) {
    let L = String(lg || "").replace(/[ \t]*⟦[\s\S]*?⟧/g, "").split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    const k = L.findIndex(x => /^(lời giải|hướng dẫn giải)\s*:?$/i.test(x)); if (k >= 0) L = L.slice(k + 1);
    L = L.filter(x => !/^đáp án\s*:/i.test(x) && !/^phân tích( chung)?\s*:/i.test(x));
    if (phan === "II") {   // mỗi ý lấy 1 bước then chốt
      const out = []; let y = "", got = false;
      L.forEach(x => { const m = x.match(/^ý\s*([a-d])\)/i); if (m) { y = m[1]; got = false; return; } if (y && !got && /^bước\s*\d+\s*:/i.test(x)) { out.push(y + ") " + x.replace(/^bước\s*\d+\s*:\s*/i, "")); got = true; } });
      if (out.length) L = out;
    } else L = L.slice(0, 6);
    return L.map(x => rich(x)).join("<br>");
  }
  function deHtml(q) {
    let h = `<div>${rich(q.nd || "")}</div>`;
    if (q.img) h += `<div style="text-align:center"><img src="${esc(q.img)}" alt="" style="max-width:60%;max-height:160px"></div>`;
    if (q.phan === "I" && (q.opts || []).some(o => String(o || "").trim())) h += `<div class="rp-op">${q.opts.map(o => `<span>◦ ${rich(o)}</span>`).join(" ")}</div>`;
    if (q.phan === "II") h += `<div class="rp-op">${(q.opts || []).map((o, i) => `<div>${"abcd"[i]}) ${rich(o || "")}</div>`).join("")}</div>`;
    return h;
  }
  function traLoi(q, a) {
    if (q.phan === "I") return a ? rich(optOf(q, a)) || esc(a) : "<i>Bỏ trống</i>";
    if (q.phan === "II") { const m = Array.isArray(a) ? a : []; return m.some(Boolean) ? [0, 1, 2, 3].map(i => `${"abcd"[i]}) ${tfTxt(m[i])}`).join(" · ") : "<i>Bỏ trống</i>"; }
    if (q.phan === "IV") { const v = String(a || ""), mk = (v.split(":")[1] || "").split(""); return v.startsWith("xong") ? `Làm ra giấy${mk.length ? ` – tự chấm đúng ${mk.filter(c => c === "D").length}/${mk.length} bước` : ""}` : v.startsWith("chua") ? "<i>Chưa biết làm</i>" : "<i>Bỏ trống</i>"; }
    return a != null && String(a).trim() ? esc(a) : "<i>Bỏ trống</i>";
  }
  function dapAn(q) {
    if (q.phan === "I") return rich(optOf(q, q.da)) || esc(q.da);
    if (q.phan === "II") return tfArr(q).map((x, i) => `${"abcd"[i]}) ${tfTxt(x)}`).join(" · ");
    if (q.phan === "IV") return "Lời giải từng bước (tự chấm)";
    return esc(String(q.da || "").split(/[;|]/)[0]);
  }
  function baiToan(q, res) {
    const A = (res && res.ans) || {}, g = (res && res.per && res.per[q.id]) || {}, lg = lgNgan(q.lg, q.phan);
    return `<div class="rp-bt"><b class="rp-btq">Câu ${esc(q.lab || (q.phan + "." + q.cau))}</b>${g.state === "none" ? ` <small style="color:#c62828">(bỏ trống)</small>` : q.phan === "II" ? ` <small style="color:#b45309">(đúng ${g.k || 0}/4 ý)</small>` : ""}
      ${deHtml(q)}
      <div class="rp-bta"><span>Em làm: <b style="color:#c62828">${traLoi(q, A[q.id])}</b></span> <span>Đáp án đúng: <b style="color:#1b5e20">${dapAn(q)}</b></span></div>
      ${lg ? `<div class="rp-btl"><b>Lời giải ngắn gọn:</b><br>${lg}</div>` : ""}</div>`;
  }
  // mỗi bài toán sai 1 dòng (dòng ngắn → không bị đẩy trang); 3 cột đầu chỉ ghi ở dòng đầu của nhóm kiến thức
  function planRows(top, res) {
    return top.map((x, i) => x.qs.map((y, k) => `<tr${k ? ' class="rp-tc"' : ""}>${k ? `<td></td><td class="l"><small style="color:#6b7280">(tiếp: ${esc(x.dang)})</small></td><td></td>` :
      `<td><b>${i + 1}</b><br><small>${WHEN[x.lv]}</small></td><td class="l"><b>${esc(x.dang)}</b><br><small>${esc(x.cd)}</small></td><td>${sevTag(x.lv)}<br><small>Sai ${x.err} lần${x.blank ? ` (bỏ trống ${x.blank})` : ""}</small></td>`}
      <td class="l rp-btc">${baiToan(y.q, res)}</td></tr>`).join("")).join("");
  }
  function baiLamHtml(e, res) {
    const A = (res && res.ans) || null; if (!A) return "";
    const st = (g, q) => q && q.phan === "IV" && g.state === "pend" ? `<b style="color:#b45309">Chờ tự chấm</b>` : q && q.phan === "IV" && g.state === "part" ? `<b style="color:#b45309">${vn(g.pt)}/${vn(q.pt)} điểm</b>` : g.state === "ok" ? `<b style="color:#1b5e20">✔ Đúng</b>` : g.state === "part" ? `<b style="color:#b45309">Đúng ${g.k}/4 ý</b>` : g.state === "none" ? `<b style="color:#6b7280">Bỏ trống</b>` : `<b style="color:#c62828">✘ Sai</b>`;
    return `<div class="rp-blk rp-bl"><h4>7. Bài làm chi tiết của em</h4>
    <p style="margin:0 0 6px;font-size:13px;color:#5d6678">Đề bài và lời giải các câu em làm chưa đúng đã có ở mục Kế hoạch học phía trên; bảng này tóm tắt bài làm từng câu.</p>
    <table class="rp-t"><tr><th style="width:7%">Câu</th><th style="width:31%">Dạng bài</th><th style="width:22%">Em trả lời</th><th style="width:26%">Đáp án</th><th style="width:14%">Kết quả</th></tr>
    ${e.qs.map(q => { const g = res.per[q.id] || {}; return `<tr><td><b>${esc(q.lab || (q.phan + "." + q.cau))}</b></td><td class="l"><small>${esc(q.dang || q.cd || "")}</small></td><td class="l">${traLoi(q, A[q.id])}</td><td class="l">${dapAn(q)}</td><td>${st(g, q)}</td></tr>`; }).join("")}
    </table></div>`;
  }
  window.rpLink = function (url, vip) {
    return `<div class="rp-blk rp-linkb"><h4>🔗 Link đề kiểm tra cho em làm sửa lỗi sai khi cần</h4>
    <div style="display:flex;gap:16px;align-items:center"><img class="rp-qr" data-qr="${esc(url)}" alt="Mã QR" width="128" height="128" style="flex:none;width:128px;height:128px;border:1px solid #d4af37;border-radius:8px;padding:4px;background:#fff">
    <div style="font-size:14px;line-height:1.55"><p style="margin:0 0 4px">Quét mã QR hoặc bấm link: <a href="${esc(url)}" style="color:#0b3d91;word-break:break-all">${esc(url)}</a></p>
    <p style="margin:0 0 4px">Mở link là <b>vào thẳng bài của em</b> (máy tự nhận mã số) – không phải lên web tìm bài cũ.</p>
    ${vip ? `<p style="margin:0"><b style="color:#c62828">Lưu ý:</b> <b>Đề khắc phục lỗi sai là đề NHÂN BẢN</b> – gồm các câu <b>tương tự</b> (chỉ thay số) những câu em đã làm sai, <b>không phải làm lại đúng bài em đã làm</b>. Mỗi câu làm đúng mới được qua câu khác; sai thì hệ thống ra bài tương tự khác.</p>` : `<p style="margin:0">Trong đó em xem lại bài làm, đáp án và lời giải chi tiết từng câu để sửa lỗi sai.</p>`}</div></div></div>`;
  };
  window.qrFill = async function (root) {
    const im = [...root.querySelectorAll("img[data-qr]")].filter(i => i.dataset.qr && !i.getAttribute("src")); if (!im.length) return;
    try {
      if (!window.qrcode) await loadScript("https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js");
      im.forEach(i => { const q = qrcode(0, "M"); q.addData(i.dataset.qr); q.make(); i.src = q.createDataURL(5, 8); });
      await Promise.all(im.map(i => i.decode ? i.decode().catch(() => { }) : 0));
    } catch (err) { im.forEach(i => i.remove()); }
  };
  (function () { const st = document.createElement("style"); st.textContent = `.rp-btc{font-size:12.5px;line-height:1.5}.rp-bt{padding:6px 0;border-bottom:1px dashed #cfd8e6}.rp-bt:last-child{border-bottom:0}.rp-btq{color:#0b3d91}.rp-op{margin:3px 0;display:flex;flex-wrap:wrap;gap:2px 14px}.rp-op>div{flex-basis:100%}.rp-bta{margin-top:4px;display:flex;flex-wrap:wrap;gap:2px 14px;background:#f7faff;border-radius:6px;padding:3px 6px}.rp-btl{margin-top:4px;color:#334;font-size:12px}.rp-bl td{font-size:12.5px;line-height:1.45;vertical-align:top}.rp-linkb{border:1.5px solid #d4af37;border-radius:10px;padding:8px 12px;background:#fffdf6}`; document.head.appendChild(st); })();
  const _rb = window.reportBody;
  window.reportBody = function (e, name, lop, res, tUsed, when) {
    const h = _rb(e, name, lop, res, tUsed, when);
    const i = h.indexOf("</table>"); if (i < 0) return h;
    let o = h.slice(0, i + 8) + studentPlanHtml(e, res) + h.slice(i + 8);
    const k = o.lastIndexOf('<div class="rp-blk rp-sign">'), bl = baiLamHtml(e, res);
    if (k > 0 && bl) o = o.slice(0, k) + bl + o.slice(k);
    return o;
  };

  /* ---------- tổng hợp mức độ nghiêm trọng của cả lớp ---------- */
  function classSev(e, list) {
    const n = list.length, M = new Map();
    const get = q => { const k = q.cd + "||" + q.dang; let a = M.get(k); if (!a) { a = { k, cd: q.cd, dang: q.dang, ct: [], qs: new Map(), opp: 0, err: 0, stu: 0, rep: [], once: [] }; M.set(k, a); } if (q.ct && !a.ct.includes(q.ct)) a.ct.push(q.ct); return a; };
    list.forEach(r => {
      const ex = r.e || e;   // đề cá nhân hoá: mỗi em một bộ câu riêng
      ex.qs.forEach(q => { const a = get(q), g = r.res.per[q.id]; a.opp += q.phan === "II" ? 4 : 1;
        let s = a.qs.get(q.id); if (!s) { s = { q, w: 0, n: 0 }; a.qs.set(q.id, s); } s.n++; if (g && qErr(q, g) > 0) s.w++; });
      sevItems(ex, r.res).forEach(x => { const a = M.get(x.k); if (!a) return; a.err += x.err; a.stu++; (x.err >= 2 ? a.rep : a.once).push(r.name); });
    });
    const out = [...M.values()].filter(a => a.err > 0);
    out.forEach(a => {
      a.rate = a.opp ? a.err / a.opp : 0; a.pStu = a.stu / n;
      a.lv = (a.rate >= 0.5 || a.pStu >= 0.6 || a.rep.length / n >= 0.4) ? 3 : (a.rate >= 0.3 || a.pStu >= 0.4 || a.rep.length / n >= 0.2) ? 2 : 1;
      a.qWrong = [...a.qs.values()].map(s => ({ q: s.q, p: s.n ? s.w / s.n : 0 })).sort((x, y) => y.p - x.p);
    });
    out.sort((x, y) => y.lv - x.lv || y.rep.length - x.rep.length || y.rate - x.rate);
    return out;
  }
  const SESSION = { 3: "Buổi 1 – dạy lại ngay", 2: "Buổi 2 – củng cố", 1: "Lồng ghép khi chữa đề / BTVN" };
  function classPlanHtml(e, list) {
    const items = classSev(e, list), n = list.length;
    if (!items.length) return `<div class="gv-blk"><h4>1. Kế hoạch dạy theo mức độ nghiêm trọng</h4><p>Cả lớp làm đúng toàn bộ đề.</p></div>`;
    const cnt = { 3: 0, 2: 0, 1: 0 }; items.forEach(x => cnt[x.lv]++);
    return `<div class="gv-blk"><h4>1. Kế hoạch dạy – ưu tiên vấn đề nghiêm trọng trước</h4>
    <p class="gv-note">Mức độ nghiêm trọng của từng kiến thức xét theo: <b>tỉ lệ lần sai</b> của cả lớp, <b>số học sinh sai</b> và <b>số học sinh sai lặp lại (từ 2 lần)</b> trong bài. Lớp có <b style="color:#c62828">${cnt[3]} vấn đề nghiêm trọng</b>, <b style="color:#b45309">${cnt[2]} cần khắc phục</b>, <b style="color:#8a6100">${cnt[1]} lưu ý</b>.</p>
    <table class="rp-t"><tr><th style="width:12%">Ưu tiên</th><th style="width:22%">Kiến thức – dạng bài</th><th style="width:15%">Mức độ</th><th style="width:12%">Số HS sai</th><th>Phương án dạy</th></tr>
    ${items.slice(0, 12).map((x, i) => `<tr><td><b>${i + 1}</b><br><small>${SESSION[x.lv]}</small></td>
      <td class="l"><b>${esc(x.dang)}</b><br><small>${esc(x.cd)}</small></td>
      <td>${sevTag(x.lv)}<br><small>Tỉ lệ sai ${pc(x.rate)}</small></td>
      <td>${x.stu}/${n}<br><small>${x.rep.length} HS sai lặp lại</small></td>
      <td class="l"><small>${x.lv === 3 ? "• Dạy lại lí thuyết trọng tâm" : x.lv === 2 ? "• Nhắc lại kiến thức" : "• Nhắc nhanh khi chữa đề"}${x.ct.length ? ": " + x.ct.map(c => rich(String(c).replace(/[.\s]+$/, ""))).join("; ") : ""}.<br>
      • Chữa mẫu ${x.qWrong.slice(0, 3).map(y => `câu ${qLab(y.q)} (${pc(y.p)} sai)`).join(", ")}.<br>
      • Giao ${x.lv === 3 ? "8 – 10" : x.lv === 2 ? "5 – 6" : "2 – 3"} bài cùng dạng${x.lv >= 2 ? ", kiểm tra lại sau 1 tuần" : ""}.
      ${x.rep.length ? `<br>• Kèm riêng: ${x.rep.slice(0, 8).map(esc).join(", ")}${x.rep.length > 8 ? "…" : ""}.` : ""}</small></td></tr>`).join("")}
    </table>${items.length > 12 ? `<p><small>Còn ${items.length - 12} kiến thức ở mức lưu ý – lồng ghép vào bài tập về nhà.</small></p>` : ""}</div>`;
  }
  function classReportHtml(e, list) {
    const st0 = classStats(e, list);
    let h = gvReportHtml(e, list, st0);
    const cut = h.indexOf('<div class="gv-blk"><h4>6. Danh sách học sinh'); if (cut > 0) h = h.slice(0, cut) + "</div>";
    h = h.replace(/<h4>(\d)\. /g, (m, d) => `<h4>${+d + 1}. `);
    const plan = classPlanHtml(e, list);
    const i = h.indexOf('<div class="gv-blk">'); if (i > 0) h = h.slice(0, i) + plan + h.slice(i);
    h = h.replace(/<\/div>\s*$/, "") + `<div class="gv-blk"><h4>7. Danh sách học sinh</h4><table class="rp-t"><tr><th>#</th><th>Họ tên</th><th>Lớp</th><th>Điểm</th><th>Vấn đề nghiêm trọng nhất</th></tr>
      ${list.map((r, k) => { const t = sevItems(e, r.res)[0]; return `<tr><td>${k + 1}</td><td class="l">${esc(r.name)}</td><td>${esc(r.lop)}</td><td><b>${vn(r.res.score)}</b></td><td class="l"><small>${t ? sevTag(t.lv) + " " + esc(t.dang) + " (sai " + t.err + " lần)" : "Không có"}</small></td></tr>`; }).join("")}</table></div></div>`;
    return h;
  }

  // báo cáo lớp cho đề cá nhân hoá (mỗi em một bộ câu riêng → thống kê theo dạng / bài, không theo số câu)
  function classReportPriv(e, list) {
    const n = list.length, sc = list.map(r => r.res.score).sort((a, b) => a - b);
    const avg = sc.reduce((s, x) => s + x, 0) / n, med = n % 2 ? sc[(n - 1) / 2] : (sc[n / 2 - 1] + sc[n / 2]) / 2;
    const bins = [[0, 2], [2, 4], [4, 5], [5, 6.5], [6.5, 8], [8, 10.01]].map(([a, b]) => ({ a, b, c: sc.filter(x => x >= a && x < b).length })), mb = Math.max(1, ...bins.map(b => b.c));
    const T = new Map();
    list.forEach(r => analyze(r.e, r.res).topics.forEach(t => { let a = T.get(t.cd); if (!a) { a = { cd: t.cd, sw: 0, w: 0, weak: 0, n: 0 }; T.set(t.cd, a); } a.sw += t.sw; a.w += t.w; a.n += t.n; if (t.pct < 0.5) a.weak++; }));
    const topics = [...T.values()].map(a => Object.assign(a, { pct: a.w ? a.sw / a.w : 0 })).sort((a, b) => a.pct - b.pct);
    return `<div class="gv-rep">
    <div class="gv-cards">${[["Số bài", n], ["Điểm TB", vn(avg)], ["Trung vị", vn(med)], ["Cao nhất", vn(sc[n - 1])], ["Thấp nhất", vn(sc[0])], ["Từ 5 điểm", pc(sc.filter(x => x >= 5).length / n)], ["Từ 8 điểm", pc(sc.filter(x => x >= 8).length / n)]].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join("")}</div>
    ${classPlanHtml(e, list)}
    <div class="gv-blk"><h4>2. Phổ điểm</h4><div class="gv-hist">${bins.map(b => `<div><span>${b.c}</span><i style="height:${Math.round(b.c / mb * 100)}%"></i><small>${vn(b.a)}–${b.b > 10 ? "10" : vn(b.b)}</small></div>`).join("")}</div></div>
    <div class="gv-blk"><h4>3. Mức độ nắm vững theo bài (cả lớp)</h4>
    <table class="rp-t"><tr><th>Bài / mảng kiến thức</th><th>Lượt câu</th><th style="width:36%">Tỉ lệ đạt của lớp</th><th>Đánh giá</th><th>Số HS yếu (&lt;50%)</th></tr>
    ${topics.map(t => { const r = rate(t.pct); return `<tr><td class="l">${esc(t.cd)}</td><td>${t.n}</td><td>${bar(t.pct)}</td><td><span class="rp-tag ${r.c}">${r.t}</span></td><td>${t.weak}/${n}</td></tr>`; }).join("")}</table></div>
    <div class="gv-blk"><h4>4. Danh sách học sinh</h4><table class="rp-t"><tr><th>#</th><th>Họ tên</th><th>Lớp</th><th>Điểm</th><th>Vấn đề nghiêm trọng nhất</th></tr>
    ${list.map((r, k) => { const t = sevItems(r.e, r.res)[0]; return `<tr><td>${k + 1}</td><td class="l">${esc(r.name)}</td><td>${esc(r.lop)}</td><td><b>${vn(r.res.score)}</b></td><td class="l"><small>${t ? sevTag(t.lv) + " " + esc(t.dang) + " (sai " + t.err + " lần)" : "Không có"}</small></td></tr>`; }).join("")}</table></div></div>`;
  }

  /* =========================================================
     3. KHU VỰC GIÁO VIÊN
     ========================================================= */
  const G = { pass: "", role: "admin", all: [], first: true, ctx: null, view: "home", open: {}, demo: false, loadedAt: null, lt: [], pg: {} };
  function exOf(r) { return EXAMS.find(e => e.ma === r.ma) || EXAMS.find(e => norm(e.ten) === norm(r.ten)); }
  function prep(list) {
    return list.map(r => { const e = exOf(r); if (!e) return null; const ans = decodeAns(e, r.ans); return Object.assign(r, { e, ansObj: ans, res: gradeAns(e, ans) }); }).filter(Boolean);
  }
  // chỉ giữ lần làm đầu tiên của mỗi học sinh (khi bật ô "Chỉ tính lần làm đầu tiên")
  function firstOnly(list) {
    list = list.slice().sort((a, b) => (a.date || 0) - (b.date || 0));
    if (!G.first) return list;
    const seen = new Set();
    return list.filter(r => { if (/chưa ghi tên/.test(r.name)) return true; const k = norm(r.name + "|" + r.lop); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  const byScore = list => list.sort((a, b) => b.res.score - a.res.score);
  const resOf = e => byScore(firstOnly(G.all.filter(r => r.e === e)));
  const lastDate = list => list.reduce((m, r) => r.date && r.date > m ? r.date : m, null);
  const avgOf = list => list.length ? list.reduce((s, r) => s + r.res.score, 0) / list.length : 0;
  function gvShell(inner) { $("#gvBody").innerHTML = `<div class="gv2">${inner}</div>`; }

  /* ---------- Đề cá nhân hoá: đọc dữ liệu các lộ trình (Apps Script riêng của từng lộ trình) ---------- */
  const LT_CFG = () => (C.LO_TRINH || []).filter(x => x && String(x.api || "").trim());
  function ltBuild(cfg, j) {
    const hsMap = {}; (j.hs || []).forEach(h => { hsMap[String(h.id)] = h; });
    const nh = j.nh || {}, bai = cfg.bai || {}, ten = j.ten || cfg.ten, lop = String(j.lop || cfg.lop || "");
    const subs = (j.giao || []).map(g => {
      const ids = (g.cau || []).filter(id => nh[id] && PT[nh[id].phan]); if (!ids.length) return null;
      const cnt = { I: 0, II: 0, III: 0 };
      const qs = ids.map(id => { const b = nh[id], ph = b.phan; cnt[ph]++;
        const pre = String(b.dang || "").split(".")[0];
        return { id, lab: id, phan: ph, cau: String(cnt[ph]), nd: "", opts: [], da: String(b.da || ""), lg: "", img: "",
          cd: bai[pre] || pre || "Khác", dang: b.tenDang || b.dang || "Khác", ct: b.ct || "", md: b.md || "TH" }; });
      const e = { ma: g.ma, ten: g.de + " – " + ten, lop, tg: g.phut || 90, qs, cnt, max: cnt.I * PT.I + cnt.II * PT.II + cnt.III * PT.III, ct: "", note: "", rieng: true };
      const bl = g.bai || {}, ans = {};
      qs.forEach(q => { const v = bl[q.id]; if (v == null || String(v).trim() === "") return;
        if (q.phan === "I") ans[q.id] = String(v).trim().toUpperCase().charAt(0);
        else if (q.phan === "II") { const t = normTF(v); ans[q.id] = [0, 1, 2, 3].map(i => t[i] || null); }
        else ans[q.id] = String(v).trim(); });
      const h = hsMap[String(g.id)] || {};
      const spent = g.batDau && g.nop && g.nop > g.batDau ? Math.round((g.nop - g.batDau) / 60000) + " phút" : "";
      return { ma: g.ma, name: g.ten || h.ten || g.id, lop: lop + (h.ca ? " · " + h.ca : ""), e, ansObj: ans, res: gradeAns(e, ans),
        date: g.nop ? new Date(g.nop) : null, spent, de: g.de || "Đề", loai: g.loai || "", level: Number(g.level) || 0 };
    }).filter(Boolean);
    const M = new Map();
    subs.forEach(r => { let gr = M.get(r.de); if (!gr) { gr = { ten: r.de, level: r.level, loai: r.loai, subs: [] }; M.set(r.de, gr); } gr.subs.push(r); });
    const num = s => { const m = String(s).match(/(\d+)\D*$/); return m ? +m[1] : 0; };
    const groups = [...M.values()].sort((a, b) => (a.level - b.level) || ((a.loai === "Chính" ? 0 : 1) - (b.loai === "Chính" ? 0 : 1)) || num(a.ten) - num(b.ten));
    groups.forEach(gr => {
      const qm = new Map(); gr.subs.forEach(r => r.e.qs.forEach(q => { if (!qm.has(q.id)) qm.set(q.id, q); }));
      const qs = [...qm.values()], cnt = { I: 0, II: 0, III: 0 }; qs.forEach(q => cnt[q.phan]++);
      gr.e = { ma: "LT:" + ten + ":" + gr.ten, ten: gr.ten + " – " + ten, lop, qs, cnt, max: cnt.I * PT.I + cnt.II * PT.II + cnt.III * PT.III, rieng: true };
      gr.id = "p" + Object.keys(G.pg).length; gr.ltTen = ten; G.pg[gr.id] = gr;
    });
    return { cfg, ten, lop, hs: j.hs || [], groups, n: subs.length, luc: j.luc || "" };
  }
  async function ltLoad(pass, role) {
    G.pg = {}; G.ltLoading = true;
    G.lt = await Promise.all(LT_CFG().map(async cfg => {
      const base = { cfg, ten: cfg.ten, lop: String(cfg.lop || ""), groups: [], n: 0, hs: [] };
      try {
        const u = String(cfg.api).trim();
        // trợ giảng: máy chủ chính đọc hộ (lộ trình dùng mật khẩu của thầy, không lộ ra máy trợ giảng)
        const gs = gsUrl(), link = role === "tg" ? gs + sep(gs) + "key=" + encodeURIComponent(pass) + "&lt=" + encodeURIComponent(u) : u + sep(u) + "action=gv&key=" + encodeURIComponent(pass);
        const j = await (await fetchTO(link, 45000)).json();
        if (!j || !j.ok) {
          const l = String((j && j.loi) || "");
          return Object.assign(base, { err: /mã truy cập/i.test(l) ? "Apps Script của lộ trình chưa cập nhật BẢN 7 (thống kê cho khu vực giáo viên) – thầy làm theo HUONG-DAN mục II." : (l || "Không đọc được dữ liệu lộ trình.") });
        }
        return ltBuild(cfg, j);
      } catch (e) { return Object.assign(base, { err: "Không kết nối được Apps Script của lộ trình – thầy kiểm tra mạng rồi bấm ↻ Tải lại." }); }
    }));
    G.ltLoading = false;
  }


  /* =========================================================
     4. ĐỀ VIP (bản 86): pass, mở/khoá làm bài, mở đáp án + gửi Gmail, hẹn giờ, cấp quyền làm lại
        Máy chủ: tệp DeVIP.gs trong dự án Apps Script chấm bài (cùng link LINK_APPS_SCRIPT, cùng mật khẩu)
     ========================================================= */
  G.vip = { de: [], list: {}, quota: null, err: "", luc: "" };
  async function vipPost(body) {
    const gs = gsUrl(); if (!gs) throw new Error("no-gs");
    const c = new AbortController(), tm = setTimeout(() => c.abort(), 60000);
    try { const r = await fetch(gs, { method: "POST", signal: c.signal, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }); return await r.json(); }
    finally { clearTimeout(tm); }
  }
  const vipDate = s => { const m = String(s || "").match(/(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+)(?::(\d+))?/); return m ? new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)) : null; };
  function vipApply(j) {
    G.vip.quota = j.quota; G.vip.luc = j.luc || ""; G.vip.err = "";
    G.vip.de = (j.de || []).map(d => {
      let e = EXAMS.find(x => x.ma === d.ma && x.vip);
      if (!e) { e = { ma: d.ma, vip: true, secure: true, slug: slugify(d.ten || d.ma) }; }
      const cnt = { I: 0, II: 0, III: 0 };
      const qs = (d.qs || []).map(q => { cnt[q.phan]++; return { id: q.id, phan: q.phan, cau: q.cau, nd: q.nd || "", opts: q.opts || [], da: q.da || "", lg: q.lg || "", img: imgUrl(q.img), cd: q.cd || "Kiến thức chung", dang: q.dang || "", ct: q.ct || "", md: normLv(q.md, q.phan) }; });
      // đề dùng cho thống kê giáo viên: bản riêng, không đụng vào đề học sinh đang làm
      const gx = Object.assign({}, e, { ten: d.ten, lop: String(d.lop || ""), tg: +d.tg || 90, ct: d.ct || "", qs, cnt, max: cnt.I * PT.I + cnt.II * PT.II + cnt.III * PT.III, dapan: d.dapan || "", vip: true });
      return Object.assign(d, { e: gx });
    }).sort((a, b) => (parseInt(String(b.ma).replace(/\D/g, ""), 10) || 0) - (parseInt(String(a.ma).replace(/\D/g, ""), 10) || 0));   // bản 90: VIP mới nhất đứng đầu
    G.vip.list = {};
    (j.bai || []).forEach(b => {
      const d = G.vip.de.find(x => x.ma === b.made); if (!d) return;
      let ans = {}, perm = {}; try { ans = JSON.parse(b.ans || "{}"); } catch (err) { } try { perm = JSON.parse(b.perm || "{}"); } catch (err) { }
      // bản 210: đề trộn từ câu gốc + câu nhân bản → mỗi em 1 phiên bản riêng (ans._v), dựng lại đúng câu em đã làm
      const v = ans && ans._v, eb = v && d.nb ? Object.assign({}, d.e, { qs: d.e.qs.map(q => { const L = +v[q.id] || 0, c = L && d.nb[q.id] && d.nb[q.id][L];
        return c ? Object.assign({}, q, { nd: c.nd || "", opts: c.opts || [], da: c.da || "", lg: c.lg || "", img: imgUrl(c.img), lan: L }) : q; }) }) : d.e;
      const s = +b.giay || 0, r = { id: b.id, ma: b.made, name: b.ten || b.ma, hsMa: b.ma, lop: "Mã " + b.ma, e: eb, ansObj: ans, res: gradeAns(eb, ans),
        date: vipDate(b.t), t: b.t, spent: Math.floor(s / 60) + " phút " + (s % 60) + " giây" + (b.cheat ? " (" + b.cheat + ")" : ""), cheat: b.cheat, mail: b.mail || "", tron: perm._tron || "" };
      (G.vip.list[b.made] = G.vip.list[b.made] || []).push(r);
    });
  }
  async function vipLoad(pass) {
    if (!G.vip.de.length) G.vip.loading = true;   // đang có danh sách cũ thì giữ nguyên trên màn hình đến khi có bản mới
    try {
      const j = await vipPost({ a: "gv_vip", key: pass });
      if (!j || !j.ok) { G.vip = { de: [], list: {}, quota: null, err: (j && j.error) || "Máy chủ đề VIP chưa trả lời.", luc: "" }; return; }
      vipApply(j);
    } catch (err) { if (!G.vip.de.length) G.vip.err = "Chưa kết nối được máy chủ đề VIP – thầy kiểm tra đã cài tệp DeVIP.gs (HUONG-DAN bản 86) rồi bấm ↻ Tải lại."; }
    finally { G.vip.loading = false; }
  }
  const vipBaiN = () => Object.values(G.vip.list).reduce((s, l) => s + l.length, 0);
  const vipList = ma => (G.vip.list[ma] || []).slice();
  const vipSent = r => /^Đã gửi/.test(r.mail || "");
  function vipBlock() {
    const open = !!G.open.vip, de = G.tgLop ? G.vip.de.filter(d => String(d.lop || "").replace(/\D/g, "") === G.tgLop) : G.vip.de;   // bản 309: App trợ giảng – chỉ đề VIP của lớp đã chọn
    let body = "";
    if (G.demo) body = `<div class="gv2-empty">Dữ liệu mẫu không có đề VIP. Thầy đăng nhập bằng mật khẩu để xem đề VIP thật.</div>`;
    else if (G.vip.loading && !de.length) body = `<div class="gv2-empty">⏳ Đang tải đề VIP…</div>`;
    else if (G.vip.err) body = `<div class="gv2-empty" style="color:#b45309">⚠ ${esc(G.vip.err)}</div>`;
    else if (!de.length) body = `<div class="gv2-empty">Chưa có đề VIP. Thầy nhắn Claude: “Tạo đề VIP cho đề … với pass 2489”.</div>`;
    else body = de.map(d => {
      const l = vipList(d.ma), avg = l.length ? vn(l.reduce((s, r) => s + r.res.score, 0) / l.length) : "";
      return `<div class="gv2-ex gv2-vrow" data-g2vip="${esc(d.ma)}" role="button" tabindex="0"><div class="t"><b>${esc(d.ten)}</b>
        <small>${l.length ? `${l.length} học sinh · ĐTB ${avg}` : "Chưa có bài làm"} · Pass <b>${esc(d.pass || "—")}</b> · Làm bài: ${d.lam ? "🟢 Mở" : "🔴 Khoá"} · Đáp án: ${d.daMo ? "🔓 Đã mở" : d.hen ? "⏰ hẹn " + esc(d.hen) : "🔒 Ẩn"}</small></div>
        <div class="a"><button class="btn btn-gold" type="button" data-g2vip="${esc(d.ma)}">⚙ Điều khiển & thống kê</button></div></div>`;
    }).join("");
    return `<div class="gv2-lop gv2-vipb ${open ? "open" : ""}"><button type="button" data-g2t="vip"><b>👑 ĐỀ VIP</b><span>${de.length} đề · ${vipBaiN()} bài</span><i>▾</i></button><div class="bd">${open ? body : ""}</div></div>`;
  }
  const toLocalInput = s => { const m = String(s || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2})[:h](\d{2})/); return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}T${m[4].padStart(2, "0")}:${m[5]}` : ""; };
  const fromLocalInput = v => { const m = String(v || "").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]} ${m[4]}:${m[5]}` : ""; };
  /* ---------- BẢN 246 (07/12/2026): TIN NHẮN ZALO TỔNG KẾT LỚP – thầy / trợ giảng bấm "Sao chép" rồi dán vào nhóm Zalo ----------
     Đề lẻ: điểm từng em (bài mới nhất của mỗi mã). Bộ đánh giá toàn diện: điểm TB các phần, chỉ em đã nộp đủ phần. */
  function zlData(d) {
    const ps = btParts(d), bo = ps.length > 1, rows = [], thieu = [];
    if (bo) {
      const hs = btHs(ps);
      Object.keys(hs).forEach(m => { const o = hs[m], rs = ps.map(p => o[p.ma]).filter(Boolean);
        if (rs.length === ps.length) rows.push({ ten: rs[0].name, ma: m, sc: rs.reduce((a, r) => a + (+r.res.score || 0), 0) / rs.length });
        else thieu.push(rs[0].name + " (" + rs.length + "/" + ps.length + " phần)"); });
    } else {
      const last = {}; vipList(d.ma).forEach(r => { if (!last[r.hsMa] || (last[r.hsMa].date || 0) < (r.date || 0)) last[r.hsMa] = r; });
      Object.keys(last).forEach(m => rows.push({ ten: last[m].name, ma: m, sc: +last[m].res.score || 0 }));
    }
    rows.sort((a, b) => b.sc - a.sc);
    return { ps, bo, rows, thieu, daMo: ps.every(p => p.daMo) };
  }
  function zlText(d, op) {
    const z = zlData(d), R = z.rows, f = x => String(Math.round(x * 100) / 100).replace(".", ","), now = new Date();
    const ngay = String(now.getDate()).padStart(2, "0") + "/" + String(now.getMonth() + 1).padStart(2, "0") + "/" + now.getFullYear();
    const ten = z.bo ? (String(d.ten || "").replace(/\s*[-–·]?\s*(PHẦN|Phần)\s*\d+.*$/, "") || btGoc(d)) : d.ten;
    const L = [`📢 KẾT QUẢ ${z.bo ? "BÀI ĐÁNH GIÁ TOÀN DIỆN" : "BÀI KIỂM TRA"}: ${ten}`, `📅 Lớp ${d.lop || "–"} · cập nhật ${ngay}`, ""];
    if (!R.length) { L.push("⏳ Chưa có em nào " + (z.bo ? "nộp đủ các phần." : "nộp bài.")); }
    else {
      const tb = R.reduce((a, r) => a + r.sc, 0) / R.length;
      L.push(`👥 Đã làm${z.bo ? " đủ " + z.ps.length + " phần" : ""}: ${R.length} em · Điểm TB cả lớp: ${f(tb)}`);
      const bins = [["9 – 10", r => r.sc >= 9], ["8 – dưới 9", r => r.sc >= 8 && r.sc < 9], ["6,5 – dưới 8", r => r.sc >= 6.5 && r.sc < 8], ["5 – dưới 6,5", r => r.sc >= 5 && r.sc < 6.5], ["dưới 5", r => r.sc < 5]];
      L.push("📊 Phổ điểm: " + bins.map(([n, t]) => [n, R.filter(t).length]).filter(x => x[1]).map(x => x[0] + ": " + x[1] + " em").join(" · "));
      if (op.top) {
        const G8 = R.filter(r => r.sc >= 8), C = G8.length ? G8 : R.slice(0, 3);   // tuyên dương em từ 8 điểm (tối đa 5, đồng điểm thì lấy hết); lớp chưa ai 8 thì 3 em cao nhất
        let k = Math.min(5, C.length); while (k < C.length && C[k].sc === C[k - 1].sc) k++;
        L.push("", "🏆 TUYÊN DƯƠNG:"); C.slice(0, k).forEach((r, i) => L.push(`${["🥇", "🥈", "🥉"][i] || "⭐"} ${r.ten} – ${f(r.sc)} điểm`));
      }
      if (op.bang) { L.push("", "📋 BẢNG ĐIỂM CẢ LỚP:"); R.forEach((r, i) => L.push(`${i + 1}. ${r.ten} – ${f(r.sc)}`)); }
    }
    if (z.thieu.length) L.push("", `⏰ Chưa làm đủ các phần (${z.thieu.length} em): ${z.thieu.join(", ")} – các em hoàn thành sớm nhé!`);
    L.push("", z.daMo ? "📨 Báo cáo chi tiết + phiếu BTVN của từng em đã được gửi về Gmail của học sinh và phụ huynh."
      : "📨 Báo cáo chi tiết + phiếu BTVN của từng em sẽ được gửi về Gmail học sinh và phụ huynh khi cả lớp làm xong.");
    L.push("📝 Các em vào App Học sinh VIP: https://toanthayphung.vn/hs/ → \"BTVN TUẦN NÀY\" để làm bài tập về nhà và \"Khắc phục lỗi sai ĐỀ VIP\" để làm lại câu sai.");
    if (op.loi) L.push("", "💪 Em nào điểm chưa như mong muốn đừng nản: làm hết BTVN và khắc phục câu sai, tuần sau chắc chắn tiến bộ!");
    L.push("", "Thầy Phùng – Zalo 0365.201.693");
    return L.join("\n");
  }
  function zlCard(d) {
    return `<div class="vc" style="grid-column:1/-1;border:2px solid #0068ff;background:#f3f8ff"><h5>💬 TIN NHẮN ZALO GỬI NHÓM LỚP</h5>
      <p>Tin tổng kết lớp soạn sẵn từ kết quả mới nhất – thầy / trợ giảng bấm <b>📋 Sao chép</b> rồi dán vào nhóm Zalo (sửa trực tiếp trong ô trước khi chép cũng được).</p>
      <div class="vrow" style="flex-wrap:wrap;gap:6px 14px;font-size:13px">
        <label style="display:flex;gap:5px;align-items:center"><input type="checkbox" class="gvZlOp" data-k="top" checked> Tuyên dương các em từ 8 điểm (tối đa 5)</label>
        <label style="display:flex;gap:5px;align-items:center"><input type="checkbox" class="gvZlOp" data-k="bang"> Kèm bảng điểm cả lớp</label>
        <label style="display:flex;gap:5px;align-items:center"><input type="checkbox" class="gvZlOp" data-k="loi" checked> Lời động viên</label></div>
      <textarea id="gvZlTxt" rows="12" style="width:100%;box-sizing:border-box;margin-top:8px;font:13.5px/1.5 system-ui,sans-serif;padding:8px;border:1px solid #b9cdf0;border-radius:8px">${esc(zlText(d, { top: true, bang: false, loi: true }))}</textarea>
      <div class="vrow" style="flex-wrap:wrap;gap:8px;margin-top:6px"><button class="btn btn-gold" type="button" id="gvZlCopy" style="font-weight:800">📋 Sao chép tin Zalo</button>
        <a class="btn btn-line" href="https://chat.zalo.me/" target="_blank" rel="noopener">💬 Mở Zalo web</a></div>
      <small>Trên điện thoại: bấm Sao chép → mở app Zalo → vào nhóm lớp → giữ ô chat → Dán.</small></div>`;
  }
  async function zlCopy() {
    const ta = $("#gvZlTxt"); if (!ta) return; const t = ta.value;
    try { await navigator.clipboard.writeText(t); toast("✔ Đã sao chép – thầy mở nhóm Zalo và dán vào nhé"); }
    catch (e) { ta.focus(); ta.select(); try { document.execCommand("copy"); toast("✔ Đã sao chép – thầy mở nhóm Zalo và dán vào nhé"); } catch (x) { toast("Thầy giữ vào ô tin nhắn → Chọn tất cả → Sao chép nhé"); } }
  }
  function renderVip(ma) {
    const d = G.vip.de.find(x => x.ma === ma); if (!d) { renderHome(); return; }
    G.view = "vip"; G.vipMa = ma; setUrl("/giao-vien");
    const l = byScore(vipList(ma)), sent = l.filter(vipSent).length, chua = l.length - sent;
    const ll = String(d.lamLai || "").split(/[,;\s]+/).filter(Boolean), llc = {}; ll.forEach(m => llc[m] = (llc[m] || 0) + 1);
    gvShell(`<button class="btn btn-line gv2-back" type="button" id="gv2Back">← Quay lại danh sách</button>
      <h3 class="gv2-h">👑 ${esc(d.ten)}</h3>
      <p class="gv2-sub">Lớp ${esc(d.lop || "–")} · ${d.tg} phút · ${(d.qs || []).length} câu · ${l.length} bài đã nộp${G.vip.luc ? " · dữ liệu lúc " + esc(G.vip.luc) : ""}${G.vip.quota != null ? " · Thư còn gửi được hôm nay (Gmail + Brevo): " + G.vip.quota + " thư" : ""}</p>
      <div class="gv-vip">
        ${btCard(d)}
        ${zlCard(d)}
        <div class="vc"><h5>🔑 Pass làm bài</h5><p>Pass hiện tại: <b class="vp">${esc(d.pass || "chưa đặt")}</b></p>
          <div class="vrow"><input id="gvVipPassIn" inputmode="numeric" maxlength="4" placeholder="Pass mới (4 số)"><button class="btn btn-gold" type="button" id="gvVipPass">Đổi pass</button></div>
          <small>Đổi pass xong, học sinh vào sau phải dùng pass mới; em đang làm dở vẫn nộp bài bình thường.</small></div>
        <div class="vc"><h5>📝 Làm bài</h5><p>Trạng thái: <b>${d.lam ? "🟢 Đang MỞ – học sinh có pass vào làm được" : "🔴 Đang KHOÁ – không ai vào làm được"}</b></p>
          <div class="vrow"><button class="btn ${d.lam ? "btn-line" : "btn-gold"}" type="button" id="gvVipLam">${d.lam ? "🔒 Khoá làm bài" : "▶ Mở làm bài"}</button></div></div>
        ${btParts(d).length > 1 ? `<div class="vc"><h5>📖 Đáp án, lời giải, báo cáo (bộ ${btParts(d).length} phần)</h5><p>Trạng thái: <b>${btParts(d).every(p => p.daMo) ? "🔓 ĐÃ MỞ cả bộ" : "🔒 Đang ẨN – học sinh chỉ thấy điểm"}</b></p><p>Đây là <b>một phần của bộ đánh giá toàn diện ${esc(btGoc(d))}</b>: báo cáo <b>không gửi riêng từng phần</b>. Thầy dùng thẻ vàng <b>📨 GỬI BÁO CÁO…</b> ở trên – mỗi em nhận <b>1 báo cáo tổng hợp cả bộ</b> khi đã nộp đủ các phần.</p>${d.daMo ? `<div class="vrow"><button class="btn btn-line" type="button" id="gvVipAn">🔒 Ẩn đáp án phần này</button></div>` : ""}</div>` : `<div class="vc"><h5>📖 Đáp án, lời giải, báo cáo</h5>
          <p>Trạng thái: <b>${d.daMo ? "🔓 ĐÃ MỞ – học sinh xem lại được" : d.hen ? "⏰ Đang ẩn – tự mở lúc " + esc(d.hen) : "🔒 Đang ẨN – học sinh chỉ thấy điểm"}</b></p>
          <div class="vrow">${d.daMo ? `<button class="btn btn-line" type="button" id="gvVipAn">🔒 Ẩn đáp án lại</button>` : `<button class="btn btn-gold" type="button" id="gvVipMo">🔓 Mở đáp án ngay + gửi Gmail báo cáo</button>`}</div>
          <p style="margin-top:8px">Gmail báo cáo: đã gửi <b>${sent}/${l.length}</b> em${chua && d.daMo ? ` · <button class="btn btn-navy" type="button" id="gvVipMail" style="padding:6px 12px;font-size:13px">📧 Gửi tiếp ${chua} báo cáo còn lại</button>` : ""}${sent && d.daMo ? ` · <button class="btn btn-line" type="button" id="gvVipMailLai" style="padding:6px 12px;font-size:13px">↻ Gửi lại báo cáo mẫu mới cho ${sent} em đã gửi</button>` : ""}</p>
          <div id="gvVipMailSt" class="vst"></div></div>
        <div class="vc"><h5>⏰ Hẹn giờ mở đáp án</h5><p>Đến đúng giờ, đáp án mở <b>đồng bộ cho mọi học sinh</b>; máy chủ tự gửi thư báo điểm + link xem lại về Gmail từng em.</p>
          <div class="vrow"><input type="datetime-local" id="gvVipHenIn" value="${esc(toLocalInput(d.hen))}"><button class="btn btn-gold" type="button" id="gvVipHen">Đặt giờ hẹn</button>${d.hen ? `<button class="btn btn-line" type="button" id="gvVipHenX">Huỷ hẹn</button>` : ""}</div>
          ${d.hen ? `<small>Đang hẹn: <b>${esc(d.hen)}</b></small>` : ""}</div>`}
        <div class="vc"><h5>↻ Cấp quyền làm lại</h5><p>Mỗi mã số chỉ làm 1 lần. Cấp quyền = cho mã đó làm thêm 1 lần nữa (mỗi lần cấp thêm 1 lượt).</p>
          <div class="vrow"><input id="gvVipLLIn" inputmode="numeric" maxlength="7" placeholder="Mã số HS, VD 11-0001"><button class="btn btn-gold" type="button" id="gvVipLL">Cấp quyền làm lại</button></div>
          ${ll.length ? `<small>Đã cấp: ${Object.keys(llc).map(m => `<b>${esc(m)}</b>${llc[m] > 1 ? " ×" + llc[m] : ""}`).join(", ")}</small>` : ""}</div>
      </div>
      <div class="acts" style="margin:16px 0 10px"><button class="btn btn-line" type="button" id="gvVipStu" ${l.length ? "" : "disabled"}>👤 Thống kê từng học sinh</button><button class="btn btn-navy" type="button" id="gvVipCls" ${l.length ? "" : "disabled"}>📊 Thống kê chung cả lớp</button><button class="btn btn-gold" type="button" id="gvVipXls" ${l.length ? "" : "disabled"}>📗 Bảng điểm Excel</button><button class="btn btn-line" type="button" id="gvVipReload">↻ Tải lại</button></div>
      <div class="gv2-wrapt"><table class="gv2-tbl"><tr><th>#</th><th>Họ tên</th><th>Mã số</th><th>Mã đề trộn</th><th>Điểm</th><th>Nộp lúc</th><th>Thời gian làm</th><th>Gmail báo cáo</th><th>Xoá</th></tr>
        ${l.length ? l.map((r, i) => `<tr><td>${i + 1}</td><td class="l">${esc(r.name)}</td><td>${esc(r.hsMa)}</td><td>${esc(r.tron || "")}</td><td><b>${vn(r.res.score)}</b></td><td>${esc(r.t)}</td><td class="l"><small>${esc(r.spent)}</small></td><td><small>${esc(r.mail || "")}</small>${vipSent(r) && d.daMo ? `<br><button class="btn btn-line" type="button" data-gvlai="${esc(r.id)}" style="padding:3px 9px;font-size:12px">↻ Gửi lại</button>` : ""}</td><td><button class="btn btn-line" type="button" data-gvxoa="${esc(r.id)}" title="Xoá kết quả bài này – mã số ${esc(r.hsMa)} sẽ được làm lại" style="color:#b71c1c;border-color:#f0b4b0">🗑 Xoá</button></td></tr>`).join("") : `<tr><td colspan="9">Chưa có học sinh nộp bài.</td></tr>`}</table></div>`);
    btListFill(ma);
    const pi = $("#gvVipPassIn"); if (pi) pi.addEventListener("input", () => { pi.value = pi.value.replace(/\D/g, "").slice(0, 4); });
    const li = $("#gvVipLLIn"); if (li) li.addEventListener("input", () => { const v = li.value.replace(/\D/g, "").slice(0, 6); li.value = v.length > 2 ? v.slice(0, 2) + "-" + v.slice(2) : v; });
    warmUp();
  }
  // bản 101: bấm là đổi ngay trên màn hình, máy chủ lưu ngầm phía sau (lỗi thì tự trả lại như cũ và báo thầy)
  async function vipSet(extra, okMsg) {
    const ma = G.vipMa, d = G.vip.de.find(x => x.ma === ma), old = d && { pass: d.pass, lam: d.lam, da: d.da, daMo: d.daMo, hen: d.hen };
    const nhanh = d && extra.lamLai === undefined;
    if (nhanh) {
      if (extra.pass !== undefined) d.pass = extra.pass;
      if (extra.lam !== undefined) d.lam = !!extra.lam;
      if (extra.da !== undefined) { d.da = !!extra.da; d.daMo = !!extra.da; }
      if (extra.hen !== undefined) d.hen = extra.hen;
      if (G.view === "vip" && G.vipMa === ma) renderVip(ma);
      toast((okMsg || "✔ Đã lưu") + " · đang đồng bộ máy chủ…");
    } else toast("Đang lưu…");
    const back = msg => { if (nhanh && d) Object.assign(d, old); if (G.view === "vip" && G.vipMa === ma) renderVip(ma); toast(msg); };
    try {
      const j = await vipPost(Object.assign({ a: "gv_vip_set", key: G.pass, made: ma }, extra));
      if (!j || !j.ok) { back(esc((j && j.error) || "Chưa lưu được – thầy bấm lại nhé")); return false; }
      vipApply(j); if (G.view === "vip" && G.vipMa === ma) renderVip(ma); toast(okMsg || "✔ Đã lưu"); return true;
    } catch (err) { back("Mạng chập chờn – chưa lưu được, thầy bấm lại nhé"); return false; }
  }
  function vipDoc(r) {
    const t = document.createElement("template"); t.innerHTML = reportDoc(r.e, r.name, "", r.res, r.spent, r.date);
    t.content.querySelectorAll("td").forEach(td => { if (/^\s*Lớp:/.test(td.textContent)) td.innerHTML = `Mã số: <b>${esc(r.hsMa)}</b>${r.tron ? " · Mã đề " + esc(r.tron) : ""}`; });
    const d = document.createElement("div"); d.appendChild(t.content.cloneNode(true));
    const url = "https://toanthayphung.vn/luyen-de/" + (r.e.slug || slugify(r.e.ten || r.ma)) + "?ma=" + encodeURIComponent(r.hsMa) + "&bai=" + encodeURIComponent(r.id) + "&kp=1";
    return d.innerHTML.replace("<!--RPLINK-->", window.rpLink(url, true));
  }
  const b64 = blob => new Promise((ok, no) => { const rd = new FileReader(); rd.onload = () => ok(String(rd.result).split(",")[1] || ""); rd.onerror = no; rd.readAsDataURL(blob); });
  // bản 101: tạo PDF em sau trong lúc máy chủ đang gửi thư em trước (tối đa 3 thư gửi cùng lúc) → nhanh gấp 2–3 lần
  async function vipGuiMail(only, lai) {
    if (G.vipBusy) return; G.vipBusy = true;
    const ma = G.vipMa, l = only ? vipList(ma).filter(r => only.includes(r.id)) : vipList(ma).filter(r => !vipSent(r)), st = () => $("#gvVipMailSt");
    const N = l.length, run = new Set(); let ok = 0, xong = 0, het = false, tao = 0;
    const show = () => { if (st() && !het) st().textContent = `📧 Đã gửi ${ok}/${N} báo cáo · đang tạo file ${Math.min(tao, N)}/${N}… thầy đừng đóng trang.`; };
    const send = async (r, pdf) => {
      let j = null;
      for (let k = 0; k < 3 && !j; k++) { try { j = await vipPost({ a: "gv_vip_mail", key: G.pass, id: r.id, pdf, lai: !!lai, ten: "Bao-cao-" + fileName(r.hsMa + "-" + r.name + "-" + r.e.ten) }); } catch (err) { await new Promise(z => setTimeout(z, 2000)); } }
      xong++;
      if (j && j.ok) { r.mail = "Đã gửi"; ok++; }
      else if (j && j.het) { het = true; if (st()) st().textContent = "⚠ " + j.error; toast(esc(j.error)); }
      else if (st()) st().textContent = "⚠ " + r.name + ": " + ((j && j.error) || "chưa gửi được");
      show();
    };
    try {
      if (!window.html2pdf) await loadScript("https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js").catch(() => { });
      for (let i = 0; i < N && !het; i++) {
        const r = l[i]; tao = i + 1; show();
        let pdf = ""; try { const blob = await pdfMake(vipDoc(r), { blob: true, nhanh: true }); if (blob && blob.size < 9e6) pdf = await b64(blob); } catch (err) { console.warn(err); }
        if (het) break;
        const p = send(r, pdf).finally(() => run.delete(p)); run.add(p);
        if (run.size >= 3) await Promise.race(run);
      }
      await Promise.all(run);
      const con = vipList(ma).filter(r => !vipSent(r)).length;
      if (!con) vipPost({ a: "gv_vip_set", key: G.pass, made: ma, mailXong: true }).catch(() => { });
      toast(`✔ Đã gửi ${ok} báo cáo về Gmail${con ? ` – còn ${con} em chưa gửi` : ""}`);
    } finally { G.vipBusy = false; }
    if (G.view === "vip" && G.vipMa === ma) renderVip(ma);
    vipPost({ a: "gv_vip", key: G.pass }).then(j => { if (j && j.ok) { vipApply(j); if (G.view === "vip" && G.vipMa === ma) renderVip(ma); } }).catch(() => { });
  }
  /* ---------- BẢN 147 (30/11/2026): NÚT RIÊNG "📨 GỬI BÁO CÁO + MỞ ĐÁP ÁN" (kèm phiếu BTVN cá nhân hoá) ----------
     Bộ đánh giá toàn diện (cột "VIP – Mã đề gốc"): mở đáp án MỌI phần, mỗi em MỘT thư (Gmail học sinh, CC phụ huynh) gồm
     báo cáo kết quả từng phần (gộp 1 file PDF, có link + mã QR phiếu BTVN, link xem lại bài) + phiếu BTVN PDF.
     Em nào chưa tự bấm "BTVN TUẦN NÀY" thì máy thầy ghép phiếu luôn; máy thầy ghép thêm ĐÁP ÁN phiếu (lưu Drive, tab "VIP – Phiếu BTVN"). */
  const btGoc = d => (String(d.goc || "").trim().toUpperCase().match(/^VIP\d+$/) || [d.ma])[0];
  const btParts = d => { const g = btGoc(d); return G.vip.de.filter(x => btGoc(x) === g).sort((a, b) => (parseInt(a.ma.replace(/\D/g, ""), 10) || 0) - (parseInt(b.ma.replace(/\D/g, ""), 10) || 0)); };
  const btHs = ps => { const hs = {}; ps.forEach(p => vipList(p.ma).forEach(r => { const o = (hs[r.hsMa] = hs[r.hsMa] || {}); if (!o[p.ma] || (o[p.ma].date || 0) < (r.date || 0)) o[p.ma] = r; })); return hs; };
  // bản 152: trang đầu báo cáo – TỔNG HỢP cả bộ (điểm từng phần, điểm trung bình, phần mạnh / cần cố gắng, phiếu BTVN)
  function tongHopDoc(m, rs, ps, link) {
    const vn2 = x => String(Math.round(x * 100) / 100).replace(".", ","), sc = rs.map(r => +r.res.score || 0), tb = sc.reduce((a, b) => a + b, 0) / (sc.length || 1);
    const hi = rs.reduce((a, b) => (b.res.score > a.res.score ? b : a)), lo = rs.reduce((a, b) => (b.res.score < a.res.score ? b : a));
    const dung = r => Object.values(r.res.per || {}).filter(p => p.state === "ok").length, tong = r => (r.e.qs || []).length;
    const tenP = r => esc(r.e.ten || r.ma || ""), th = 'style="background:#0b1f3a;color:#f1d27a;padding:7px 9px;text-align:left"', td = 'style="border-bottom:1px solid #eadfba;padding:7px 9px"';
    return `<div class="rp-page">${brandHead("BÁO CÁO TỔNG HỢP – ĐÁNH GIÁ TOÀN DIỆN")}
      <div class="rp-blk"><table style="width:100%;font-size:14px"><tr><td>Học sinh: <b>${esc(rs[0].name)}</b></td><td>Mã số: <b>${esc(m)}</b></td><td>Bộ đề: <b>${esc(btGoc({ goc: ps[0].goc, ma: ps[0].ma }))}</b> (${ps.length} phần)</td></tr></table></div>
      <div class="rp-blk" style="display:flex;gap:12px;flex-wrap:wrap">
        <div style="flex:1;min-width:200px;text-align:center;border:2px solid #d4af37;border-radius:14px;padding:12px;background:#0b1f3a;color:#f1d27a"><div style="font-size:13px">ĐIỂM TRUNG BÌNH QUA ${ps.length} PHẦN</div><div style="font:800 46px 'Playfair Display',serif">${vn2(tb)}</div><div style="font-size:13px">/ 10 điểm</div></div>
        <div style="flex:2;min-width:260px;font-size:14px;line-height:1.7"><p style="margin:0">🌟 Phần làm tốt nhất: <b>${tenP(hi)}</b> – ${vn2(hi.res.score)} điểm</p><p style="margin:0">⚠️ Phần cần cố gắng: <b>${tenP(lo)}</b> – ${vn2(lo.res.score)} điểm</p><p style="margin:0">📝 Đã nộp đủ <b>${rs.length}/${ps.length}</b> phần · tổng số câu đúng hoàn toàn <b>${rs.reduce((a, r) => a + dung(r), 0)}/${rs.reduce((a, r) => a + tong(r), 0)}</b></p></div></div>
      <div class="rp-blk"><h4>📊 Kết quả từng phần</h4><table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th ${th}>Phần</th><th ${th}>Điểm</th><th ${th}>Câu đúng</th><th ${th}>Thời gian làm</th><th ${th}>Nộp lúc</th></tr>
        ${rs.map((r, i) => `<tr><td ${td}>Phần ${i + 1} – ${tenP(r)}</td><td ${td}><b>${vn2(r.res.score)}</b></td><td ${td}>${dung(r)}/${tong(r)}</td><td ${td}>${esc(r.spent || "")}</td><td ${td}>${esc(r.t || "")}</td></tr>`).join("")}</table>
        <p style="font-size:13px;color:#5d6678;margin:8px 0 0">Các trang sau là báo cáo chi tiết từng phần (từng câu, theo mức độ, theo dạng).</p></div>
      ${link ? btBlock(link) : ""}${FOOT2}</div>`;
  }
  /* ---------- BẢN 174: PHIẾU ĐÁNH GIÁ TOÀN DIỆN (bộ đề nhiều phần) ----------
     Trang 1: tổng quát cả bộ – điểm TB, bảng điểm từng phần (TN · Đúng/Sai · Trả lời ngắn, % đúng), ưu / nhược điểm kỹ năng,
              kiến thức nghiêm trọng cần khắc phục theo từng phần (chương / dạng).
     Trang 2: quy trình ôn tập 4 bước (link làm lại câu sai từng phần · bảng công thức – ví dụ · BTVN · nhắc đi học).
     Sau đó: báo cáo chi tiết từng phần (từng câu, bài làm của em). */
  function phieuTD(m, rs, ps, link) {
    const vn2 = x => String(Math.round(x * 100) / 100).replace(".", ","), pc = (a, b) => b ? Math.round(a / b * 100) : null;
    const th = 'style="background:#0b1f3a;color:#f1d27a;padding:6px 7px;text-align:center;font-size:13px"', td = 'style="border:1px solid #eadfba;padding:6px 7px;text-align:center;font-size:13.5px"', tdl = 'style="border:1px solid #eadfba;padding:6px 8px;text-align:left;font-size:13.5px"';
    const sc = rs.map(r => +r.res.score || 0), tb = sc.reduce((a, b) => a + b, 0) / (sc.length || 1), ten = rs[0].name;
    const PH = { I: "Trắc nghiệm", II: "Đúng / Sai", III: "Trả lời ngắn / tự luận" }, MD = ["NB", "TH", "VD", "VDC"], MDT = { NB: "Nhận biết", TH: "Thông hiểu", VD: "Vận dụng", VDC: "Vận dụng cao" };
    const tk = { I: [0, 0, 0], II: [0, 0, 0], III: [0, 0, 0] }, md = {}, sai = [];   // [điểm, số đúng (ý), tổng (ý)]
    const dong = rs.map((r, i) => {
      const o = { I: [0, 0, 0], II: [0, 0, 0], III: [0, 0, 0] };
      (r.e.qs || []).forEach(q => {
        const p = (r.res.per || {})[q.id] || {}, P = q.phan === "IV" ? "III" : q.phan; if (!o[P]) return;
        const okN = q.phan === "II" ? (p.k || 0) : (p.state === "ok" ? 1 : 0), tg = q.phan === "II" ? 4 : 1;
        o[P][0] += +p.pt || 0; o[P][1] += okN; o[P][2] += tg;
        const L = q.md || "TH"; (md[L] = md[L] || [0, 0])[0] += okN; md[L][1] += tg;
        if (p.state !== "ok") sai.push({ phan: i + 1, r, q, st: p.state || "none" });
      });
      Object.keys(o).forEach(k => { for (let j = 0; j < 3; j++) tk[k][j] += o[k][j]; });
      const cot = k => o[k][2] ? `${vn2(o[k][0])} <small>(${pc(o[k][1], o[k][2])}%)</small>` : "–";
      return `<tr><td ${tdl}>Phần ${i + 1} – ${esc(r.e.ten || r.ma)}</td><td ${td}>${cot("I")}</td><td ${td}>${cot("II")}</td><td ${td}>${cot("III")}</td><td ${td}><b>${vn2(r.res.score)}</b></td></tr>`;
    }).join("");
    const kn = Object.keys(PH).filter(k => tk[k][2]).map(k => ({ k, p: pc(tk[k][1], tk[k][2]) })), mdL = MD.filter(k => md[k] && md[k][1]).map(k => ({ k, p: pc(md[k][0], md[k][1]) }));
    const tot = kn.filter(x => x.p >= 70).map(x => `${PH[x.k]} (${x.p}%)`).concat(mdL.filter(x => x.p >= 75).map(x => `câu ${MDT[x.k]} (${x.p}%)`));
    const yeu = kn.filter(x => x.p < 50).map(x => `${PH[x.k]} (${x.p}%)`).concat(mdL.filter(x => x.p < 50).map(x => `câu ${MDT[x.k]} (${x.p}%)`));
    // kiến thức nghiêm trọng: theo phần → chương/mảng (cd) → dạng, tỉ lệ đúng thấp
    const nghiem = rs.map((r, i) => {
      const g = {}; (r.e.qs || []).forEach(q => { const p = (r.res.per || {})[q.id] || {}, k = (q.cd || "Kiến thức chung") + "|" + (q.dang || ""); const x = (g[k] = g[k] || { cd: q.cd || "Kiến thức chung", dang: q.dang || "", n: 0, ok: 0, cau: [] }); x.n++; if (p.state === "ok") x.ok++; else x.cau.push(q.phan + "." + q.cau); });
      const L = Object.values(g).filter(x => x.ok / x.n < 0.5).sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n).slice(0, 5);
      return L.length ? `<p style="margin:6px 0 2px"><b>Phần ${i + 1} – ${esc(r.e.ten || r.ma)}:</b></p><ul style="margin:0 0 4px 18px;padding:0">${L.map(x => `<li><b>${esc(x.cd)}</b>${x.dang ? " – " + esc(x.dang) : ""}: đúng ${x.ok}/${x.n} câu <small>(câu sai: ${esc(x.cau.join(", "))})</small></li>`).join("")}</ul>` : `<p style="margin:6px 0 2px"><b>Phần ${i + 1}:</b> không có mảng kiến thức nào dưới 50% – em giữ vững nhé.</p>`;
    }).join("");
    const p1 = `<div class="rp-page">${brandHead("PHIẾU ĐÁNH GIÁ TOÀN DIỆN")}
      <div class="rp-blk"><table style="width:100%;font-size:14px"><tr><td>Học sinh: <b>${esc(ten)}</b></td><td>Mã số: <b>${esc(m)}</b></td><td>Bộ đề: <b>${esc(btGoc({ goc: ps[0].goc, ma: ps[0].ma }))}</b> (${ps.length} phần)</td></tr></table></div>
      <div class="rp-blk"><h4>PHẦN 1. BÁO CÁO TỔNG QUÁT</h4>
        <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:stretch"><div style="flex:1;min-width:180px;text-align:center;border:2px solid #d4af37;border-radius:14px;padding:10px;background:#0b1f3a;color:#f1d27a"><div style="font-size:13px">ĐIỂM TRUNG BÌNH TẤT CẢ ${ps.length} BÀI</div><div style="font:800 44px 'Playfair Display',serif">${vn2(tb)}</div><div style="font-size:13px">/ 10 điểm</div></div>
        <div style="flex:2;min-width:250px;font-size:14px;line-height:1.65">${kn.map(x => `<div>${PH[x.k]}: <b>${x.p}%</b> ${x.k === "II" ? "ý" : "câu"} đúng</div>`).join("")}${mdL.length ? `<div style="margin-top:4px">Theo mức độ: ${mdL.map(x => `${MDT[x.k]} <b>${x.p}%</b>`).join(" · ")}</div>` : ""}</div></div></div>
      <div class="rp-blk"><h4>📊 Bảng điểm từng bài (từng phần)</h4><table style="width:100%;border-collapse:collapse"><tr><th ${th}>Bài / phần</th><th ${th}>Trắc nghiệm<br><small>điểm (% đúng)</small></th><th ${th}>Đúng / Sai<br><small>điểm (% ý đúng)</small></th><th ${th}>Trả lời ngắn / TL<br><small>điểm (% đúng)</small></th><th ${th}>Điểm</th></tr>${dong}
        <tr><td ${tdl}><b>Cả bộ</b></td>${["I", "II", "III"].map(k => `<td ${td}>${tk[k][2] ? `<b>${pc(tk[k][1], tk[k][2])}%</b>` : "–"}</td>`).join("")}<td ${td}><b>${vn2(tb)}</b></td></tr></table></div>
      <div class="rp-blk"><h4>💬 Nhận xét kỹ năng</h4><p style="margin:0 0 4px">🌟 <b>Ưu điểm:</b> ${tot.length ? tot.join("; ") + "." : "chưa có phần nào đạt từ 70% – em cần luyện đều tất cả các phần."}</p>
        <p style="margin:0">⚠️ <b>Nhược điểm:</b> ${yeu.length ? yeu.join("; ") + "." : "không có phần nào dưới 50% – em tiếp tục rèn câu vận dụng để bứt phá điểm."}</p></div>
      <div class="rp-blk"><h4>🚨 Kiến thức nghiêm trọng cần khắc phục (từng phần, từng chương)</h4>${nghiem}</div>${FOOT2}</div>`;
    // quy trình ôn tập
    const ord = { NB: 0, TH: 1, VD: 2, VDC: 3 }, url = r => "https://toanthayphung.vn/luyen-de/" + (r.e.slug || slugify(r.e.ten || r.ma)) + "?ma=" + encodeURIComponent(r.hsMa) + "&bai=" + encodeURIComponent(r.id) + "&kp=1";
    const b1 = rs.map((r, i) => { const L = sai.filter(x => x.phan === i + 1).sort((a, b) => String(a.q.cd).localeCompare(String(b.q.cd)) || (ord[a.q.md] || 1) - (ord[b.q.md] || 1));
      return `<li style="margin-bottom:4px"><b>Phần ${i + 1}</b> (${L.length} câu chưa đúng): <a href="${esc(url(r))}" style="color:#0b3d91;word-break:break-all">${esc(url(r))}</a>${L.length ? `<br><small>Thứ tự làm lại (theo chương, dễ → khó): ${L.map(x => `Câu ${esc(x.q.phan)}.${esc(x.q.cau)} <i>(${esc(x.q.md || "TH")})</i>`).join(", ")}</small>` : ""}</li>`; }).join("");
    const ctSeen = {}, ct = [];
    sai.sort((a, b) => (ord[a.q.md] || 1) - (ord[b.q.md] || 1)).forEach(x => { const c = String(x.q.ct || "").trim(); if (!c || ctSeen[c] || ct.length >= 12) return; ctSeen[c] = 1;
      ct.push({ c, x }); });   // bản 178: ví dụ = NGUYÊN đề bài + đáp án + lời giải ngắn (trước đây cắt 170 ký tự làm vỡ công thức)
    const p2 = `<div class="rp-page">${brandHead("QUY TRÌNH ÔN TẬP SAU BÀI ĐÁNH GIÁ TOÀN DIỆN")}
      <div class="rp-blk"><p style="margin:0">Học sinh: <b>${esc(ten)}</b> · Mã số <b>${esc(m)}</b> · Điểm trung bình <b>${vn2(tb)}</b></p></div>
      <div class="rp-blk"><h4>Bước 1. Làm lại các dạng toán sai trong đề (theo từng chương, từ dễ đến khó)</h4><p style="margin:0 0 4px;font-size:14px">Mỗi phần có 1 link <b>Làm lại câu sai</b> (bài tương tự, làm đúng mới qua):</p><ul style="margin:0 0 0 18px;padding:0;font-size:14px">${b1}</ul></div>
      <div class="rp-blk"><h4>Bước 2. Chép vào vở ghi và học thuộc bảng kiến thức sau</h4>${ct.length ? `<table style="width:100%;border-collapse:collapse"><tr><th ${th} style="width:36%">Cột 1 – Công thức, kiến thức bắt buộc nhớ</th><th ${th}>Cột 2 – Ví dụ tương ứng (câu em làm sai)</th></tr>${ct.map(y => `<tr><td ${tdl} class="bc-ctc">${rich(y.c)}</td><td ${tdl} class="rp-btc"><small style="color:#6b7280">Phần ${y.x.phan}</small> ${baiToan(y.x.q, y.x.r.res)}</td></tr>`).join("")}</table>` : `<p style="margin:0;font-size:14px">Em chép lại công thức trong lời giải các câu sai vào vở (cột 1: công thức · cột 2: ví dụ).</p>`}</div>
      <div class="rp-blk"><h4>Bước 3. Làm bài tập về nhà (BTVN) cá nhân hoá</h4>${link ? `<p style="margin:0;font-size:14px">Phiếu BTVN soạn riêng theo các câu em làm sai: <a href="${esc(link)}" style="color:#0b3d91;word-break:break-all">${esc(link)}</a> – em làm hết <b>PHẦN 1</b> là hoàn thành BTVN.</p>` : `<p style="margin:0;font-size:14px">Em vào đề VIP trên toanthayphung.vn, bấm <b>📗 BTVN TUẦN NÀY</b> để lấy phiếu BTVN của em.</p>`}</div>
      <div class="rp-blk"><h4>Bước 4. Đi học đúng giờ tuần sau</h4><p style="margin:0;font-size:14px">Tuần sau em đi học <b>đúng giờ</b> để được thầy ôn lại kiến thức và làm <b>bài kiểm tra test lại</b> phần kiến thức còn chưa vững trong bài thi tuần này.</p></div>
      ${link ? btBlock(link) : ""}${FOOT2}</div>`;
    return [p1, p2].concat(rs.map(r => vipDoc(r)));
  }
  async function tdBlob(m, rs, ps, link, st) {
    const blobs = [], H = phieuTD(m, rs, ps, link);
    for (let i = 0; i < H.length; i++) { st && st(i + 1, H.length); try { const b = await pdfMake(H[i], { blob: true, nhanh: true }); if (b) blobs.push(b); } catch (e) { console.warn(e); } }
    return blobs;
  }
  async function tdGop(blobs) {
    if (!window.PDFLib) await loadScript("/assets/vendor/pdf-lib.min.js?v=147").catch(() => { });
    if (blobs.length === 1 || !window.PDFLib) return blobs[0] || null;
    const out = await PDFLib.PDFDocument.create();
    for (const b of blobs) { const src = await PDFLib.PDFDocument.load(await b.arrayBuffer()); (await out.copyPages(src, src.getPageIndices())).forEach(pg => out.addPage(pg)); }
    return new Blob([await out.save()], { type: "application/pdf" });
  }
  async function tdTai(ma, chi) {                          // tải phiếu đánh giá toàn diện: 1 em (chi = [mã]) hoặc cả lớp (chi = null)
    if (G.btBusy || G.vipBusy) return;
    const d = G.vip.de.find(x => x.ma === ma); if (!d) return;
    const goc = btGoc(d), ps = btParts(d), hs = btHs(ps), st = t => { const n = $("#gvTdSt") || $("#gvBtSt"); if (n) n.innerHTML = t; };
    const L = Object.keys(hs).filter(m => (!chi || chi.includes(m)) && ps.every(p => hs[m][p.ma])).sort();
    if (!L.length) { toast(`Chưa em nào làm đủ ${ps.length} phần`); return; }
    G.btBusy = true;
    try {
      if (!window.html2pdf) await loadScript("https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js").catch(() => { });
      const lj = await vipPost({ a: "gv_vip_bt_list", key: G.pass, made: goc }).catch(() => null), P = {}; ((lj && lj.phieu) || []).forEach(x => { P[x.ma] = x.link; });
      const all = [];
      for (let i = 0; i < L.length; i++) {
        const m = L[i], rs = ps.map(p => hs[m][p.ma]);
        const b = await tdBlob(m, rs, ps, P[m] || "", (k, n) => st(`📄 ${i + 1}/${L.length} · ${esc(rs[0].name)} (${esc(m)}): trang ${k}/${n}… thầy giữ trang mở.`));
        all.push(...b);
        // bản 196: lưu file phiếu của từng em lên Drive → Sheet tổng hợp ĐGTD có cột "File PDF đánh giá toàn diện"
        if (ps.length > 1 && b.length) { try { const one = await tdGop(b); if (one && one.size < 14e6) { const pdf = await b64(one); let j = null; for (let k = 0; k < 2 && !(j && j.ok); k++) j = await vipPost({ a: "gv_vip_bt_tdluu", key: G.pass, ma: m, made: goc, pdf, ten: rs[0].name }).catch(() => null); } } catch (e) { console.warn("lưu phiếu ĐGTD", m, e); } }
      }
      st("📎 Đang gộp thành 1 file PDF…");
      const blob = await tdGop(all); if (!blob) { st("⚠ Chưa tạo được PDF – thầy bấm lại nhé"); return; }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = fileName((L.length === 1 ? "Phieu-danh-gia-toan-dien-" + L[0] + "-" + hs[L[0]][ps[0].ma].name : "Phieu-danh-gia-toan-dien-ca-lop-" + goc)) + ".pdf";
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      st(`✔ Đã tải phiếu đánh giá toàn diện của ${L.length} em${chi ? "" : ` (em chưa làm đủ ${ps.length} phần không có trong file)`}.`);
      // bản 196: bấm TẢI CẢ LỚP → máy chủ cập nhật NGAY Sheet tổng hợp ĐGTD (cột File PDF từng em) + gửi link cho 2 thầy
      if (!chi && ps.length > 1) {
        st(`✔ Đã tải phiếu của ${L.length} em · 📤 đang cập nhật Sheet tổng hợp và gửi link cho 2 thầy…`);
        let j = null; for (let k = 0; k < 2 && !(j && (j.ok || j.chuaCai)); k++) j = await vipPost({ a: "gv_vip_bt_thnay", key: G.pass, made: goc }).catch(() => null);
        if (j && j.ok) st(`✔ Đã tải phiếu đánh giá toàn diện của ${L.length} em · ✔ Sheet tổng hợp đã có link PDF của ${j.pdf}/${j.du} em và đã gửi thư cho: ${esc(j.mail)} · <a href="${esc(j.url)}" target="_blank" rel="noopener"><b>📄 Mở Sheet tổng hợp</b></a>`);
        else st(`✔ Đã tải phiếu của ${L.length} em và lưu file từng em lên Drive · ⚠ ${esc((j && j.error) || "Chưa cập nhật được Sheet tổng hợp")} – Sheet sẽ tự cập nhật trong vòng 1 giờ.`);
      }
    } finally { G.btBusy = false; }
  }
  function btHsList(d) {                                     // bản 152: danh sách em – đủ phần mới có nút gửi báo cáo
    const ps = btParts(d); if (ps.length < 2) return "";
    const hs = btHs(ps), L = Object.keys(hs).sort(); if (!L.length) return "";
    return `<div style="margin-top:10px"><b>Từng học sinh</b> (nút 📨 chỉ hiện khi em đã nộp đủ ${ps.length} phần):<div style="display:grid;gap:4px;margin-top:6px">${L.map(m => { const o = hs[m], rs = ps.map(p => o[p.ma]).filter(Boolean), du = rs.length === ps.length, sc = rs.map(r => +r.res.score || 0), tb = sc.reduce((a, b) => a + b, 0) / (sc.length || 1), gui = du && rs.every(r => /^Đã gửi/.test(r.mail || ""));
      return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:4px 8px;border-radius:8px;background:${du ? "#fff" : "#f6f2e4"}"><span style="flex:1;min-width:180px"><b>${esc(rs[0].name)}</b> · ${esc(m)} · ${rs.length}/${ps.length} phần${du ? ` · TB <b>${String(Math.round(tb * 100) / 100).replace(".", ",")}</b>` : ""}</span>${du ? `<button class="btn ${gui ? "btn-line" : "btn-gold"}" type="button" data-btgui1="${esc(m)}" style="padding:5px 10px;font-size:13px">📨 ${gui ? "Gửi lại báo cáo" : "Gửi báo cáo"}</button><button class="btn btn-navy" type="button" data-tdpdf="${esc(m)}" style="padding:5px 10px;font-size:13px">📄 Báo cáo toàn diện (PDF)</button>` : `<small style="color:#8a6a14">chưa đủ phần – chưa gửi</small>`}</div>`; }).join("")}</div></div>`;
  }
  function btCard(d) {
    const ps = btParts(d), bo = ps.length > 1, hs = new Set(); ps.forEach(p => vipList(p.ma).forEach(r => hs.add(r.hsMa)));
    return `<div class="vc vc-bt" style="grid-column:1/-1;border:2px solid #d4af37;background:linear-gradient(135deg,#fffaf0,#fff3d6)"><h5>📨 GỬI BÁO CÁO + PHIẾU BTVN + MỞ ĐÁP ÁN</h5>
      <p>${bo ? `Bộ đề <b>${esc(btGoc(d))}</b> gồm <b>${ps.length} phần</b>: ${ps.map(p => esc(p.ma)).join(", ")}` : `Đề <b>${esc(d.ma)}</b>`} · <b>${hs.size}</b> học sinh đã nộp${ps.every(p => p.daMo) ? " · 🔓 đáp án đã mở" : ""}</p>
      <div class="vrow"><button class="btn btn-gold" type="button" id="gvBtGui" style="font-weight:800">📨 GỬI BÁO CÁO VÀ MỞ ĐÁP ÁN${bo ? " CẢ BỘ" : ""}</button></div>
      <small>Bấm khi <b>cả lớp (mọi ca) đã làm xong</b> để không lộ đáp án. Mỗi em nhận <b>1 thư</b> (Gmail học sinh + phụ huynh): báo cáo kết quả PDF (có link + mã QR phiếu BTVN, link xem lại bài) và phiếu BTVN PDF. Học sinh đã xem được phiếu BTVN trên web ngay khi nộp xong bài.</small>
      <div id="gvBtSt" class="vst"></div>${bo ? `<div class="vrow" style="margin-top:8px"><button class="btn btn-navy" type="button" id="gvTdLop" style="font-weight:800">📚 TẢI PHIẾU ĐÁNH GIÁ TOÀN DIỆN CỦA CẢ LỚP</button></div><small>Gộp phiếu của mọi em đã làm đủ ${ps.length} phần thành 1 file PDF (mỗi em: tổng quát · bảng điểm từng phần · ưu/nhược điểm · kiến thức cần khắc phục · quy trình ôn tập 4 bước · báo cáo chi tiết từng phần). <b style="color:#0b5394">Bấm xong máy tự lưu file PDF từng em lên Drive, điền link vào Sheet tổng hợp ĐGTD và gửi Gmail cho 2 thầy.</b></small><div id="gvTdSt" class="vst"></div>` : ""}${btHsList(d)}<div id="gvBtList" style="margin-top:6px;font-size:13px"></div>
      <div style="margin-top:12px;padding-top:10px;border-top:1px dashed #d4af37">
        <h5 style="margin:0 0 6px">🗂 BTVN CẢ LỚP · ĐÁP ÁN BTVN (buổi bổ trợ thứ 7)</h5>
        <div class="vrow" style="flex-wrap:wrap;gap:8px">
          <button class="btn btn-gold" type="button" id="gvBtSheet" style="font-weight:800">📥 TẢI BTVN CẢ LỚP</button>
          <button class="btn btn-navy" type="button" id="gvBtMoDa" style="font-weight:800">🔓 MỞ ĐÁP ÁN BTVN${bo ? " BỘ NÀY" : " ĐỀ NÀY"} CHO HỌC SINH</button>
          <button class="btn btn-line" type="button" id="gvBtKhoaDa" hidden>🔒 Khoá lại đáp án BTVN</button>
        </div>
        <label style="display:flex;gap:6px;align-items:center;margin:6px 0 2px;font-size:13px"><input type="checkbox" id="gvBtMoDaMail"> Gửi kèm Gmail link đáp án BTVN cho từng em (CC phụ huynh)</label>
        <small><b>📥 Tải BTVN cả lớp</b>: mở Google Sheet gồm mã số, họ tên, link <b>đề bài</b> và link <b>đáp án</b> phiếu BTVN của từng em (em nào chưa có phiếu / đáp án thì máy tạo luôn) – trợ giảng mở link của em nào là lấy được file của em đó.
        <b>⚡ Tự động</b>: em nào nộp xong bài VIP tuần này thì đáp án BTVN tuần trước (cùng khối lớp) <b>tự mở cho riêng em đó</b> trên App Học sinh VIP. <b>🔓 Mở đáp án BTVN</b> chỉ cần khi thầy muốn mở sớm cho cả lớp.</small>
        <div id="gvBtSt2" class="vst"></div></div></div>`;
  }
  async function btListFill(ma) {
    const box = $("#gvBtList"); if (!box || G.demo) return;
    try {
      const j = await vipPost({ a: "gv_vip_bt_list", key: G.pass, made: ma }); if (!j || !j.ok || !$("#gvBtList")) return;
      if (!j.co) { box.innerHTML = `⚠ Bộ đề này chưa có nguồn BTVN (tab "VIP – Nguồn BTVN") – thư chỉ gồm báo cáo.`; return; }
      btTrangThai(j);
      const L = j.phieu || [];
      box.innerHTML = `📗 Phiếu BTVN đã tạo: <b>${L.length}</b> em${L.length ? ` · đã gửi Gmail ${L.filter(x => /^Đã gửi/.test(x.mail)).length}` : ""}` +
        (L.length ? `<details style="margin-top:4px"><summary>Xem danh sách phiếu</summary>${L.map(x => `<div>${esc(x.ma)} – ${esc(x.ten)}: <a href="${esc(x.link)}" target="_blank" rel="noopener">phiếu</a>${x.linkDa ? ` · <a href="${esc(x.linkDa)}" target="_blank" rel="noopener">đáp án</a>` : ""} <small>${esc(x.mail || "")}</small></div>`).join("")}</details>` : "");
    } catch (e) { }
  }
  /* ---------- BẢN 149: TẢI BTVN CẢ LỚP (Google Sheet) + MỞ ĐÁP ÁN BTVN CHO HỌC SINH ---------- */
  function btTrangThai(j) {
    const s2 = $("#gvBtSt2"), mo = $("#gvBtMoDa"), kh = $("#gvBtKhoaDa"); if (!s2) return;
    if (mo) mo.innerHTML = j.moDa ? `🔓 ĐÃ MỞ ĐÁP ÁN BTVN (${esc(j.moDa.replace(/^Đã mở\s*/, ""))}) – bấm để mở / gửi lại` : `🔓 MỞ ĐÁP ÁN BTVN${(j.ds || []).length > 1 ? " BỘ NÀY" : " ĐỀ NÀY"} CHO HỌC SINH`;
    if (kh) kh.hidden = !j.moDa;
    const L = j.phieu || [], coDa = L.filter(x => x.linkDa).length;
    s2.innerHTML = `${j.moDa ? "🔓 Học sinh <b>đang xem được</b> đáp án BTVN của bộ này." : "🔒 Học sinh <b>chưa xem được</b> đáp án BTVN của bộ này."} · Phiếu có đáp án: <b>${coDa}/${L.length}</b>` +
      (j.sheet ? ` · <a href="${esc(j.sheet)}" target="_blank" rel="noopener">📄 Mở Sheet BTVN cả lớp</a>` : "");
  }
  /* máy thầy ghép phiếu + đáp án còn thiếu cho mọi em của bộ (dùng chung cho 2 nút) */
  async function btGhepThieu(goc, ps, st, chiCoPhieu) {
    const hs = {}; ps.forEach(p => vipList(p.ma).forEach(r => { hs[r.hsMa] = hs[r.hsMa] || r.name; }));
    let ds = Object.keys(hs);
    const lj = await vipPost({ a: "gv_vip_bt_list", key: G.pass, made: goc }).catch(() => null);
    const P = {}; ((lj && lj.phieu) || []).forEach(x => { P[x.ma] = x; });
    if (chiCoPhieu) ds = ds.filter(m => P[m]);
    ds = ds.filter(m => ps.every(p => vipList(p.ma).some(r => r.hsMa === m)));      // bản 190: chỉ em đã nộp ĐỦ mọi phần (em thiếu phần thì chưa có phiếu – bỏ qua, không mất thời gian)
    const can = ds.filter(m => !P[m] || !P[m].linkDa);
    if (!can.length) return { ok: 0, loi: 0, n: 0 };
    await loadScript("/assets/btvn/btvn-web.js?v=259").catch(() => { });
    if (!window.BTVNWEB) { st("⚠ Không tải được phần ghép phiếu BTVN – thầy kiểm tra mạng rồi bấm lại."); return { ok: 0, loi: can.length, n: can.length }; }
    let ok = 0, loi = 0; const t0 = Date.now();
    for (let i = 0; i < can.length; i++) {
      const m = can[i], tb = i ? (Date.now() - t0) / i : 0, con = tb ? Math.ceil(tb * (can.length - i) / 60000) : 0;
      st(`🧩 <b>${i + 1}/${can.length}</b> · ${esc(hs[m] || "")} (${esc(m)}): máy đang ghép ${P[m] ? "đáp án" : "phiếu + đáp án"} BTVN…${con ? ` · còn khoảng <b>${con} phút</b>` : ""}<br><small>⚠ Giữ <b>trang này ở trên cùng</b>, không chuyển tab / ứng dụng (iPad cho trang chạy ngầm "ngủ" là dừng ghép).</small>`);
      try { const r = await BTVNWEB.chuanBi({ post: vipPost, key: G.pass, ma: m, made: goc }); if (r && r.link && (r.linkDa || !r.loiDa)) ok++; else loi++; } catch (e) { loi++; }
    }
    return { ok, loi, n: can.length };
  }
  /* bản 190: TẢI BTVN CẢ LỚP – làm NGAY trên trang này (trước đây mở tab trống trước → tab làm việc bị đẩy ra sau, iPad cho "ngủ" → đứng im).
     B1: tạo Sheet ngay với link ĐỀ BÀI có sẵn (vài giây) → nút to "Mở Sheet".  B2: máy ghép ĐÁP ÁN còn thiếu (có tiến độ + thời gian còn lại) → cập nhật Sheet. */
  async function btTaoSheet(goc) {
    let j = null; for (let k = 0; k < 3 && !j; k++) { try { j = await vipPost({ a: "gv_vip_bt_sheet", key: G.pass, made: goc }); if (j && j.busy) { j = null; await new Promise(z => setTimeout(z, 2500)); } } catch (e) { await new Promise(z => setTimeout(z, 2000)); } }
    return j;
  }
  async function btSheet(ma) {
    if (G.btBusy || G.vipBusy) { toast("⏳ Máy đang chạy việc khác (gửi báo cáo / ghép phiếu…) – đợi xong rồi bấm lại nhé"); const n = $("#gvBtSt2"); if (n) n.innerHTML = "⏳ Máy đang chạy việc khác – đợi việc đó xong rồi bấm lại <b>📥 TẢI BTVN CẢ LỚP</b>."; return; }
    const d = G.vip.de.find(x => x.ma === ma); if (!d) return;
    const goc = btGoc(d), ps = btParts(d), box = t => { const n = $("#gvBtSt2"); if (n) n.innerHTML = t; };
    const nutSheet = (url, chu) => `<a class="btn btn-gold" href="${esc(url)}" target="_blank" rel="noopener" style="font-weight:800;margin:6px 0;display:inline-block">📄 ${chu || "MỞ SHEET BTVN CẢ LỚP"}</a>`;
    G.btBusy = true; let khoa = null;
    try { if (navigator.wakeLock) khoa = await navigator.wakeLock.request("screen"); } catch (e) { }      // giữ màn hình sáng trong lúc ghép
    try {
      box("📄 Đang tạo Google Sheet BTVN cả lớp (link đề bài)…");
      let j = await btTaoSheet(goc);
      if (!j || !j.ok) { box("⚠ " + esc((j && j.error) || "Chưa tạo được Sheet – bấm lại nhé")); return; }
      const dau = `✔ Sheet đã có: <b>${j.so}</b> em · link đề bài <b>${j.coPhieu}</b> · link đáp án <b>${j.coDa}</b><br>${nutSheet(j.url)}`;
      box(dau + "<br>🔎 Đang kiểm tra em nào còn thiếu đáp án…");
      const g = await btGhepThieu(goc, ps, t => box(dau + "<br>" + t), false);
      if (g.n) { box(dau + "<br>📄 Đang cập nhật Sheet…"); const j2 = await btTaoSheet(goc); if (j2 && j2.ok) j = j2; }
      box(`✔ <b>XONG.</b> Sheet BTVN cả lớp: <b>${j.so}</b> em · link đề bài <b>${j.coPhieu}</b> · link đáp án <b>${j.coDa}</b>` +
        (g.loi ? ` · ⚠ ${g.loi} em máy chưa ghép được (bấm lại để thử tiếp)` : "") + `<br>${nutSheet(j.url)}`);
      toast("✔ Sheet BTVN cả lớp đã sẵn sàng – bấm nút “Mở Sheet”");
      btListFill(goc);
    } finally { G.btBusy = false; try { if (khoa) khoa.release(); } catch (e) { } }
  }
  async function btMoDa(ma, mo) {
    if (G.btBusy || G.vipBusy) return;
    const d = G.vip.de.find(x => x.ma === ma); if (!d) return;
    const goc = btGoc(d), ps = btParts(d), st = t => { const n = $("#gvBtSt2"); if (n) n.innerHTML = t; }, mail = !!($("#gvBtMoDaMail") || {}).checked;
    if (mo && !confirm(`Mở ĐÁP ÁN PHIẾU BTVN của ${ps.length > 1 ? "bộ " + goc + " (" + ps.map(p => p.ma).join(", ") + ")" : "đề " + goc} cho học sinh?\n\nHọc sinh vào đề VIP tuần này bấm "📕 ĐÁP ÁN BTVN TUẦN TRƯỚC" sẽ xem được đáp án phiếu của mình.` + (mail ? "\n\n📧 Gửi kèm Gmail link đáp án cho từng em (CC phụ huynh)." : "") + "\n\nEm nào chưa có đáp án phiếu thì máy thầy ghép luôn – thầy giữ trang mở đến khi xong.")) return;
    if (!mo && !confirm("Khoá lại đáp án BTVN của bộ này (học sinh không xem được nữa)?")) return;
    G.btBusy = true;
    try {
      if (mo) await btGhepThieu(goc, ps, st, true);
      st(mo ? "🔓 Đang mở đáp án BTVN" + (mail ? " và gửi Gmail…" : "…") : "🔒 Đang khoá lại…");
      let j = null; for (let k = 0; k < 3 && !j; k++) { try { j = await vipPost({ a: "gv_vip_bt_moda", key: G.pass, made: goc, mo, mail: mo && mail }); } catch (e) { await new Promise(z => setTimeout(z, 2000)); } }
      if (!j || !j.ok) { st("⚠ " + esc((j && j.error) || "Chưa lưu được – thầy bấm lại nhé")); return; }
      st(mo ? `✔ Đã mở đáp án BTVN cho ${j.coDa}/${j.so} em${j.thieuDa.length ? ` · ${j.thieuDa.length} em chưa có đáp án phiếu (${esc(j.thieuDa.join(", "))}) – bấm lại để máy ghép tiếp` : ""}${mail ? ` · đã gửi ${j.gui} thư${j.het ? " (Gmail hôm nay gần hết lượt – mai bấm lại)" : ""}${j.loi.length ? `, chưa gửi được: ${esc(j.loi.join(", "))}` : ""}` : ""}` : "🔒 Đã khoá lại đáp án BTVN của bộ này.");
      toast(mo ? "✔ Đã mở đáp án BTVN" : "🔒 Đã khoá đáp án BTVN");
      btListFill(ma);
    } finally { G.btBusy = false; }
  }
  const btBlock = link => `<div class="rp-blk rp-linkb"><h4>📗 Phiếu bài tập về nhà (BTVN) cá nhân hoá của em</h4>
    <div style="display:flex;gap:16px;align-items:center"><img class="rp-qr" data-qr="${esc(link)}" alt="Mã QR phiếu BTVN" width="128" height="128" style="flex:none;width:128px;height:128px;border:1px solid #d4af37;border-radius:8px;padding:4px;background:#fff">
    <div style="font-size:14px;line-height:1.55"><p style="margin:0 0 4px">Quét mã QR hoặc bấm link để mở phiếu: <a href="${esc(link)}" style="color:#0b3d91;word-break:break-all">${esc(link)}</a></p>
    <p style="margin:0">Phiếu soạn riêng theo các câu em làm sai. Em làm hết <b>PHẦN 1</b> là hoàn thành BTVN; đáp án phiếu tự mở trên App Học sinh VIP ngay khi em nộp xong bài VIP tuần sau.</p></div></div></div>`;
  async function btGui(ma, chi) {
    if (G.btBusy || G.vipBusy) return;
    const d = G.vip.de.find(x => x.ma === ma); if (!d) return;
    const goc = btGoc(d), ps = btParts(d), hs = btHs(ps);
    const L0 = Object.keys(hs).filter(m => !chi || chi.includes(m)); if (!L0.length) { toast("Chưa có học sinh nào nộp bài"); return; }
    // bản 152: bộ nhiều phần – chỉ gửi cho em đã nộp ĐỦ mọi phần, 1 báo cáo TỔNG HỢP cả bộ (không gửi từng phần riêng lẻ)
    const thieu = L0.filter(m => ps.some(p => !hs[m][p.ma])), L = ps.length > 1 ? L0.filter(m => !thieu.includes(m)) : L0;
    if (!L.length) { toast(`Chưa em nào nộp đủ ${ps.length} phần – chưa gửi báo cáo được`); return; }
    if (!confirm(`Mở đáp án ${ps.length > 1 ? "CẢ BỘ " + ps.map(p => p.ma).join(", ") : "đề " + ma} cho học sinh xem và gửi ${ps.length > 1 ? "báo cáo TỔNG HỢP cả bộ" : "báo cáo"} + phiếu BTVN về Gmail của ${L.length} học sinh?` +
      (thieu.length ? `\n\n⚠ ${thieu.length} em chưa nộp đủ các phần (${thieu.join(", ")}) – CHƯA gửi; khi các em làm xong, thầy bấm "📨 Gửi báo cáo" cạnh tên từng em.` : "") +
      `\n\nMáy thầy tạo từng file PDF, thầy giữ trang mở đến khi xong (khoảng 15–40 giây mỗi em).`)) return;
    G.btBusy = true; const st = t => { const n = $("#gvBtSt"); if (n) n.innerHTML = t; };
    let ok = 0, loi = 0, het = false;
    try {
      st("🔓 Đang mở đáp án…");
      for (const p of ps) if (!p.daMo) { const j = await vipPost({ a: "gv_vip_set", key: G.pass, made: p.ma, da: true }).catch(() => null); if (j && j.ok) vipApply(j); }
      if (!window.html2pdf) await loadScript("https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js").catch(() => { });
      await loadScript("/assets/btvn/btvn-web.js?v=259").catch(() => { });
      if (!window.PDFLib) await loadScript("/assets/vendor/pdf-lib.min.js?v=147").catch(() => { });
      for (let i = 0; i < L.length && !het; i++) {
        const m = L[i], rs = ps.map(p => hs[m][p.ma]).filter(Boolean), ten = rs[0].name;
        st(`📗 ${i + 1}/${L.length} · ${esc(ten)} (${esc(m)}): đang chuẩn bị phiếu BTVN… · đã gửi ${ok}${loi ? `, lỗi ${loi}` : ""}`);
        let bt = null; try { bt = window.BTVNWEB ? await BTVNWEB.chuanBi({ post: vipPost, key: G.pass, ma: m, made: goc }) : null; } catch (e) { bt = { error: e.message }; }
        const link = (bt && bt.link) || "";
        st(`📊 ${i + 1}/${L.length} · ${esc(ten)} (${esc(m)}): đang tạo báo cáo ${rs.length > 1 ? rs.length + " phần" : ""}… · đã gửi ${ok}${loi ? `, lỗi ${loi}` : ""}`);
        const blobs = [];
        if (rs.length > 1) { for (const h of phieuTD(m, rs, ps, link)) { try { const b = await pdfMake(h, { blob: true, nhanh: true }); if (b) blobs.push(b); } catch (e) { console.warn(e); } } }
        for (let k = 0; k < rs.length; k++) {
          let h = vipDoc(rs[k]); if (link && k === rs.length - 1 && rs.length === 1) h = h.replace(/<\/div>\s*$/, btBlock(link) + "</div>");
          try { const b = await pdfMake(h, { blob: true, nhanh: true }); if (b) blobs.push(b); } catch (e) { console.warn(e); }
        }
        let pdf = "";
        try {
          let blob = blobs[0] || null;
          if (blobs.length > 1 && window.PDFLib) { const out = await PDFLib.PDFDocument.create(); for (const b of blobs) { const src = await PDFLib.PDFDocument.load(await b.arrayBuffer()); (await out.copyPages(src, src.getPageIndices())).forEach(pg => out.addPage(pg)); } blob = new Blob([await out.save()], { type: "application/pdf" }); }
          if (blob && blob.size < 14e6) pdf = await b64(blob);
        } catch (e) { console.warn(e); }
        let j = null;
        for (let k = 0; k < 3 && !j; k++) { try { j = await vipPost({ a: "gv_vip_bt_mail", key: G.pass, ma: m, made: goc, pdf, ids: rs.map(r => r.id), ep: ps.length < 2 }); } catch (e) { await new Promise(z => setTimeout(z, 2000)); } }
        if (j && j.ok) { ok++; rs.forEach(r => r.mail = "Đã gửi"); }
        else if (j && j.het) { het = true; st("⚠ " + esc(j.error)); toast(esc(j.error)); }
        else { loi++; console.warn("Gửi " + m, j); }
      }
      if (!het) st(`✔ Xong: đã gửi ${ok}/${L.length} thư (báo cáo + phiếu BTVN)${loi ? ` · ${loi} em chưa gửi được – thầy bấm lại nút để gửi tiếp` : ""}.`);
      if (!loi && !het) for (const p of ps) vipPost({ a: "gv_vip_set", key: G.pass, made: p.ma, mailXong: true }).catch(() => { });
      toast(`✔ Đã gửi ${ok} thư báo cáo + BTVN`);
    } finally { G.btBusy = false; }
    vipPost({ a: "gv_vip", key: G.pass }).then(j => { if (j && j.ok) { vipApply(j); if (G.view === "vip" && G.vipMa === ma) { renderVip(ma); const n = $("#gvBtSt"); if (n) n.innerHTML = `✔ Đã gửi ${ok}/${L.length} thư (báo cáo + phiếu BTVN).`; } } }).catch(() => { });
  }
  window.__gvBC = { vipDoc, phieuTD, tongHopDoc, btParts, btHs, btGoc, vipList, vipApply, btBlock, G: () => G };
  function vipClick(t, stop) {
    const hit = s => t.closest(s); let x;
    if ((x = hit("[data-g2vip]"))) { stop(); renderVip(x.dataset.g2vip); $("#gv").scrollTop = 0; return true; }
    if (G.view !== "vip" && !(G.ctx && G.ctx.vip)) return false;
    if (hit("#gv2Back") && G.ctx && G.ctx.vip && G.view !== "vip") { stop(); renderVip(G.vipMa); return true; }
    if (G.view !== "vip") return false;
    if (hit("#gv2Back")) { stop(); G.open.vip = true; renderHome(); return true; }
    if (hit("#gvVipXls")) { stop(); const d0 = G.vip.de.find(z => z.ma === G.vipMa); xlsxDe({ e: d0.e, list: byScore(vipList(d0.ma)), ten: d0.ten, lop: d0.lop, kind: "Đề VIP", priv: false, vip: true }); return true; }
    if (hit("#gvVipPass")) { stop(); const v = ($("#gvVipPassIn") || {}).value || ""; if (!/^\d{4}$/.test(v)) { toast("Pass gồm đúng 4 chữ số"); return true; } vipSet({ pass: v }, "✔ Đã đổi pass thành " + v); return true; }
    if (hit("#gvVipLam")) { stop(); const d = G.vip.de.find(z => z.ma === G.vipMa); vipSet({ lam: !d.lam }, d.lam ? "✔ Đã KHOÁ làm bài" : "✔ Đã MỞ làm bài"); return true; }
    if (hit("#gvVipMo")) { stop(); const n = vipList(G.vipMa).length;
      if (!confirm(`Mở đáp án đề này cho mọi học sinh xem ngay bây giờ?\n\nĐồng thời gửi báo cáo PDF chi tiết về Gmail của ${n} học sinh đã làm (máy thầy tạo từng file, thầy giữ trang mở đến khi xong).`)) return true;
      vipSet({ da: true }, "✔ Đã MỞ đáp án").then(ok => { if (ok && n) vipGuiMail(); }); return true; }
    if (hit("#gvVipAn")) { stop(); if (confirm("Ẩn đáp án lại? (Huỷ luôn giờ hẹn nếu có)")) vipSet({ da: false, hen: "" }, "✔ Đã ẨN đáp án"); return true; }
    if (hit("#gvZlCopy")) { stop(); zlCopy(); return true; }
    if (hit(".gvZlOp")) { const op = {}; document.querySelectorAll(".gvZlOp").forEach(c => op[c.dataset.k] = c.checked); const ta = $("#gvZlTxt"), d1 = G.vip.de.find(z => z.ma === G.vipMa); if (ta && d1) ta.value = zlText(d1, op); return true; }
    if (hit("#gvBtGui")) { stop(); btGui(G.vipMa); return true; }
    if ((x = hit("[data-btgui1]"))) { stop(); btGui(G.vipMa, [x.dataset.btgui1]); return true; }
    if ((x = hit("[data-tdpdf]"))) { stop(); tdTai(G.vipMa, [x.dataset.tdpdf]); return true; }
    if (hit("#gvTdLop")) { stop(); tdTai(G.vipMa, null); return true; }
    if (hit("#gvBtSheet")) { stop(); btSheet(G.vipMa); return true; }
    if (hit("#gvBtMoDa")) { stop(); btMoDa(G.vipMa, true); return true; }
    if (hit("#gvBtKhoaDa")) { stop(); btMoDa(G.vipMa, false); return true; }
    if (hit("#gvVipMail")) { stop(); vipGuiMail(); return true; }
    if (hit("#gvVipMailLai")) { stop(); if (confirm("Gửi lại báo cáo (mẫu mới) về Gmail cho tất cả các em đã gửi?")) vipGuiMail(vipList(G.vipMa).filter(vipSent).map(r => r.id), true); return true; }
    if ((x = hit("[data-gvlai]"))) { stop(); vipGuiMail([x.dataset.gvlai], true); return true; }
    if ((x = hit("[data-gvxoa]"))) { stop();
      const r = vipList(G.vipMa).find(z => z.id === x.dataset.gvxoa); if (!r) return true;
      if (!confirm(`Xoá kết quả bài làm của ${r.name} (mã số ${r.hsMa}, ${vn(r.res.score)} điểm, nộp lúc ${r.t})?\n\nXoá xong, mã số ${r.hsMa} được vào làm lại đề này. Không khôi phục được bài đã xoá.`)) return true;
      x.disabled = true; toast("Đang xoá…");
      vipPost({ a: "gv_vip_xoa", key: G.pass, id: r.id }).then(j => {
        if (!j || !j.ok) { x.disabled = false; toast(esc((j && j.error) || "Chưa xoá được")); return; }
        vipApply(j); renderVip(G.vipMa); toast("✔ Đã xoá – mã số " + r.hsMa + " được làm lại đề này");
      }).catch(() => { x.disabled = false; toast("Mạng chập chờn – thầy bấm lại nhé"); });
      return true; }
    if (hit("#gvVipHen")) { stop(); const v = fromLocalInput(($("#gvVipHenIn") || {}).value); if (!v) { toast("Thầy chọn ngày giờ mở đáp án"); return true; } vipSet({ hen: v }, "✔ Đáp án sẽ tự mở lúc " + v); return true; }
    if (hit("#gvVipHenX")) { stop(); vipSet({ hen: "" }, "✔ Đã huỷ giờ hẹn"); return true; }
    if (hit("#gvVipLL")) { stop(); const v = ($("#gvVipLLIn") || {}).value || ""; if (!/^\d{2}-\d{4,5}$/.test(v)) { toast("Mã số dạng 11-0001"); return true; } vipSet({ lamLai: v }, "✔ Đã cấp quyền làm lại cho mã " + v); return true; }
    if (hit("#gvVipReload")) { stop(); toast("Đang tải lại…"); vipLoad(G.pass).then(() => renderVip(G.vipMa)); return true; }
    const d = G.vip.de.find(z => z.ma === G.vipMa);
    if (hit("#gvVipStu") || hit("#gvVipCls")) { stop(); G.ctx = { e: d.e, list: byScore(vipList(d.ma)), ten: d.ten, lop: d.lop, kind: "Đề VIP", priv: false, vip: true }; hit("#gvVipStu") ? renderStu() : renderCls(); $("#gv").scrollTop = 0; return true; }
    return false;
  }

  window.openGV = function () {
    setUrl("/giao-vien"); $("#gv").classList.add("open"); document.body.style.overflow = "hidden";
    if (G.loadedAt) { G.view === "vip" && G.vipMa ? renderVip(G.vipMa) : G.view === "stu" && G.ctx ? renderStu() : G.view === "cls" && G.ctx ? renderCls() : renderHome(); return; }
    const gs = gsUrl();
    gvShell(`<div class="ex-panel">
      <div class="eyebrow" style="color:var(--gold-deep)">Khu vực giáo viên</div><h3>Thống kê kết quả luyện đề</h3>
      <p style="color:var(--muted);margin:6px 0 16px">Chọn lớp → Đề luyện online miễn phí / Đề cá nhân hoá → từng đề có <b>Thống kê từng học sinh</b> (mỗi em 1 file gửi học sinh) và <b>Thống kê chung cả lớp</b>.</p>
      ${gs ? `<label>Mật khẩu khu vực giáo viên (mật khẩu của thầy hoặc mật khẩu trợ giảng)</label><div style="display:flex;gap:8px;margin:4px 0 14px"><input id="gv2Pass" type="password" placeholder="Mật khẩu" autocomplete="current-password"><button class="btn btn-gold" id="gv2Load" type="button">Vào khu vực giáo viên</button></div>`
        : `<div class="note-demo" style="margin-bottom:14px">Chưa nối Google Sheet “Kết quả” (LINK_APPS_SCRIPT trống).</div>`}
      <div class="acts"><button class="btn btn-line" id="gv2Demo" type="button">👁 Xem thử với dữ liệu mẫu</button></div></div>`);
    const p = $("#gv2Pass"); if (p) { try { p.value = sessionStorage.getItem("gv_pass") || ""; } catch (e) { } p.addEventListener("keydown", ev => { if (ev.key === "Enter") gvLoad(); });
      // đã đăng nhập trong phiên này và máy còn dữ liệu đã lưu → vào thẳng, không phải bấm lại
      if (p.value && gs) sha(p.value).then(ph => cGet("kq:" + gs).then(c => { if (c && c.ph === ph && !G.loadedAt && !G.loading) gvLoad(); })); }
  };
  /* ---------- BẢN 101 (27/11/2026): TẢI NHANH + TRỢ GIẢNG ----------
     • Máy lưu sẵn kết quả đã tải (IndexedDB) → lần sau vào khu vực giáo viên hiện NGAY, rồi chỉ tải các bài nộp MỚI.
     • Đề VIP và đề cá nhân hoá tải song song, xong phần nào hiện phần đó (không còn chờ phần chậm nhất).
     • Mật khẩu trợ giảng (MAT_KHAU_TRO_GIANG trong TroGiang.gs): làm thay thầy mọi việc ở khu vực giáo viên. */
  const IDB = {};
  function idb() {
    if (!IDB.p) IDB.p = new Promise((ok, no) => { try { const r = indexedDB.open("gv_cache", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } });
    return IDB.p;
  }
  async function cGet(k) { try { const db = await idb(); return await new Promise(ok => { const q = db.transaction("kv").objectStore("kv").get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); } catch (e) { return null; } }
  async function cSet(k, v) { try { const db = await idb(); await new Promise(ok => { const t = db.transaction("kv", "readwrite"); t.objectStore("kv").put(v, k); t.oncomplete = ok; t.onerror = ok; t.onabort = ok; }); } catch (e) { } }
  async function cClear() { try { const db = await idb(); await new Promise(ok => { const t = db.transaction("kv", "readwrite"); t.objectStore("kv").clear(); t.oncomplete = ok; t.onerror = ok; t.onabort = ok; }); } catch (e) { } }
  async function sha(s) { try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("gv|" + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); } catch (e) { return "x" + String(s).length; } }
  const isTG = () => G.role === "tg";
  function applyKeys(keys) { if (keys) EXAMS.forEach(e => { const k = keys[e.ma]; if (k) e.qs.forEach(q => { if (k[q.id] != null) q.da = k[q.id]; }); }); }
  // như rowsToResults nhưng giữ cả GIỜ nộp bài (Excel cột "Nộp lúc" có giờ:phút)
  function rowsT(rows) {
    const out = rowsToResults(rows); if (!rows.length) return out;
    try {
      const H = rows[0].map(keyOf), iA = H.indexOf("traloi"), iD = ["ngaynop", "createdat", "thoigian", "timestamp"].map(k => H.indexOf(k)).find(i => i >= 0);
      if (iA < 0 || iD == null) return out;
      const raw = rows.slice(1).filter(r => r[iA]).map(r => r[iD]);
      if (raw.length === out.length) out.forEach((o, i) => { const m = String(raw[i] || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?/); if (m) o.date = new Date(+m[3], +m[2] - 1, +m[1], +m[4], +m[5], +(m[6] || 0)); });
    } catch (e) { }
    return out;
  }
  function applyRows(rows) { G.rows = rows; G.all = prep(rowsT(rows || [])); }
  function reRender() {
    if (!G.loadedAt || !$("#gv").classList.contains("open")) return;
    if (G.view === "home") renderHome(); else if (G.view === "vip" && G.vipMa) renderVip(G.vipMa);
  }
  async function gvLoad() {
    if (G.fake) { G.fake.forEach(q => q.da = ""); G.fake = null; }
    if (G.loading) { toast("Đang tải, thầy chờ vài giây…"); return; }
    const pass = ($("#gv2Pass") || {}).value || G.pass; if (!pass) { toast("Thầy nhập mật khẩu"); return; }
    G.loading = true;
    const gs = gsUrl(), ck = "kq:" + gs, ph = await sha(pass);
    let cache = await cGet(ck); if (cache && cache.ph !== ph) cache = null;
    if (cache && cache.rows && !G.loadedAt) {          // hiện ngay dữ liệu lần trước, cập nhật ngầm
      G.pass = pass; G.role = cache.role || "admin"; G.demo = false; applyKeys(cache.keys); applyRows(cache.rows);
      G.loadedAt = new Date(cache.luc || Date.now()); G.vip.loading = true; G.ltLoading = true; G.view = "home"; renderHome();
    } else toast("Đang tải kết quả…");
    G.sync = true; reRender();
    const fresh = cache && cache.n && cache.h && Date.now() - (cache.full || 0) < 864e5;   // mỗi ngày tải đủ 1 lần, còn lại chỉ tải bài mới
    const url = gs + sep(gs) + "key=" + encodeURIComponent(pass) + (fresh ? "&tu=" + cache.n + "&h=" + encodeURIComponent(cache.h) : "") + (cache && cache.kh ? "&kh=" + encodeURIComponent(cache.kh) : "");
    const mainP = fetchTO(url, 60000).then(r => r.json());
    const vipP = vipLoad(pass).then(reRender);
    const ltP = (cache && cache.role ? Promise.resolve(cache.role) : mainP.then(j => j.role || "admin", () => "admin")).then(role => ltLoad(pass, role)).then(reRender);
    try {
      const j = await mainP;
      if (j.error) { G.loading = G.sync = false; toast(esc(j.error)); if (cache) await cClear(); if (cache || G.loadedAt) { G.loadedAt = null; G.all = []; openGV(); } return; }
      const rows = j.inc && cache ? cache.rows.concat(j.rows || []) : (j.rows || []), keys = j.keys || (cache && cache.kh === j.kh ? cache.keys : null);
      const moi = cache && cache.rows ? rows.length - cache.rows.length : 0;
      G.pass = pass; G.role = j.role || "admin"; try { sessionStorage.setItem("gv_pass", pass); } catch (e) { }
      G.demo = false; applyKeys(keys); applyRows(rows); G.loadedAt = new Date();
      cSet(ck, { ph, role: G.role, rows, n: j.n, h: j.h, kh: j.kh, keys, luc: Date.now(), full: j.inc && cache ? cache.full : Date.now() });
      G.loading = G.sync = false;
      if (G.view === "home" || !cache) { G.view = "home"; renderHome(); } else reRender();
      if (cache && moi > 0) toast(`✔ Đã cập nhật ${moi} bài nộp mới`);
      warmUp();
    } catch (err) {
      G.loading = G.sync = false;
      if (G.loadedAt) { reRender(); toast("Mạng chậm – đang xem dữ liệu đã lưu lúc " + G.loadedAt.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) + ", bấm ↻ Tải lại sau"); }
      else toast("Không tải được kết quả – kiểm tra mạng / link Apps Script");
    }
    Promise.all([vipP, ltP]).catch(() => { });
  }
  async function gvLogout() {
    try { sessionStorage.removeItem("gv_pass"); } catch (e) { }
    await cClear();
    Object.assign(G, { pass: "", role: "admin", all: [], rows: null, ctx: null, view: "home", open: {}, demo: false, loadedAt: null, lt: [], pg: {} });
    G.vip = { de: [], list: {}, quota: null, err: "", luc: "" };
    openGV(); toast("Đã đăng xuất – dữ liệu lưu trên máy này đã được xoá");
  }
  // tải sẵn công cụ tạo PDF / nén / Excel lúc máy rảnh → bấm nút là chạy ngay, không phải chờ tải thư viện
  function warmUp() {
    if (G.warm) return; G.warm = true;
    const go = () => { if (!window.html2pdf) loadScript("https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js").catch(() => { });
      if (!window.JSZip) loadScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js").catch(() => { });
      imgData(HEAD_URL).catch(() => { }); imgData(FOOT_URL).catch(() => { }); };
    (window.requestIdleCallback || (f => setTimeout(f, 1500)))(go);
  }
  function lopCount(l) {
    const ex = EXAMS.filter(e => e.lop === l && !e.vip), lts = G.lt.filter(x => x.lop === l);
    return { de: ex.filter(e => G.all.some(r => r.e === e)).length + lts.reduce((s, x) => s + x.groups.length, 0),
      bai: G.all.filter(r => r.e.lop === l).length + lts.reduce((s, x) => s + x.n, 0) };
  }
  function rowHtml(title, list, btnStu, btnCls, extra) {
    const n = list.length, last = lastDate(list);
    const sub = n ? `${n} học sinh · ĐTB ${vn(avgOf(list))}${last ? " · bài mới nhất " + last.toLocaleDateString("vi-VN") : ""}${extra || ""}` : "Chưa có bài làm";
    return `<div class="gv2-ex ${n ? "" : "none"}"><div class="t"><b>${esc(title)}</b><small>${sub}</small></div>
      <div class="a"><button class="btn btn-line" type="button" ${btnStu} ${n ? "" : "disabled"}>👤 Thống kê từng học sinh</button><button class="btn btn-navy" type="button" ${btnCls} ${n ? "" : "disabled"}>📊 Thống kê chung cả lớp</button></div></div>`;
  }
  const exRow = e => rowHtml(e.ten, resOf(e), `data-g2stu="${esc(e.ma)}"`, `data-g2cls="${esc(e.ma)}"`);
  const grRow = gr => rowHtml(gr.ten, byScore(firstOnly(gr.subs)), `data-g2pstu="${gr.id}"`, `data-g2pcls="${gr.id}"`, gr.loai && gr.loai !== "Chính" ? ` · ${esc(gr.loai)}` : "");
  function freeCat(l) {
    const exs = EXAMS.filter(e => e.lop === l && !e.vip);
    const t = e => G.all.filter(r => r.e === e).reduce((m, r) => Math.max(m, r.date ? +r.date : 0), 0);
    const withRes = exs.filter(e => G.all.some(r => r.e === e)).sort((a, b) => t(b) - t(a));
    const noRes = exs.filter(e => !withRes.includes(e)).sort(newerFirst);
    const id = l + ":free", open = !!G.open[id], more = !!G.open[id + ":more"];
    return `<div class="gv2-cat ${open ? "open" : ""}"><button type="button" data-g2t="${id}">🌐 Đề luyện online miễn phí <small>(${exs.length} đề · ${withRes.length} đề có bài làm)</small><i>▾</i></button>
      <div class="ls">${exs.length ? "" : `<div class="gv2-empty">Lớp này chưa có đề online.</div>`}${withRes.map(exRow).join("")}
      ${noRes.length ? `<button type="button" class="gv2-more" data-g2t="${id}:more">${more ? "▴ Ẩn" : "▾ Xem"} ${noRes.length} đề chưa có bài làm</button>${more ? noRes.map(exRow).join("") : ""}` : ""}</div></div>`;
  }
  function privCat(l) {
    const lts = G.lt.filter(x => x.lop === l), id = l + ":rieng", open = !!G.open[id];
    const nDe = lts.reduce((s, x) => s + x.groups.length, 0);
    let body;
    if (G.demo) body = `<div class="gv2-empty">Dữ liệu mẫu chỉ có đề online. Thầy đăng nhập bằng mật khẩu để xem kết quả thật của đề cá nhân hoá.</div>`;
    else if (G.ltLoading && !lts.length) body = `<div class="gv2-empty">⏳ Đang tải đề cá nhân hoá…</div>`;
    else if (!lts.length) body = `<div class="gv2-empty">Lớp này chưa có lộ trình luyện đề cá nhân hoá.</div>`;
    else body = lts.map(x => `<div class="gv2-lt"><b>📘 ${esc(x.ten)}</b><small>${x.hs.length ? x.hs.length + " học sinh trong lộ trình · " : ""}${x.n} bài đã nộp${x.luc ? " · dữ liệu lúc " + esc(x.luc) : ""}</small></div>
      ${x.err ? `<div class="gv2-empty" style="color:#b45309">⚠ ${esc(x.err)}</div>` : x.groups.length ? x.groups.map(grRow).join("") : `<div class="gv2-empty">Chưa có học sinh nộp bài.</div>`}`).join("");
    return `<div class="gv2-cat ${open ? "open" : ""}"><button type="button" data-g2t="${id}">🔐 Đề cá nhân hoá <small>(${lts.length} lộ trình · ${nDe} đề có bài làm)</small><i>▾</i></button><div class="ls">${body}</div></div>`;
  }
  function renderHome() {
    if (G.tgLop) return renderTgLop();
    G.view = "home"; setUrl("/giao-vien");
    gvShell(`<div class="gv2-top"><div class="info">${G.demo ? "<b>DỮ LIỆU MẪU</b> (học sinh giả lập) · " : ""}${isTG() ? `<span class="gv2-role">👤 TRỢ GIẢNG</span> ` : ""}Đã tải <b>${G.all.length + G.lt.reduce((s, x) => s + x.n, 0) + vipBaiN()}</b> bài làm${G.loadedAt ? " · lúc " + G.loadedAt.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }) : ""}${G.sync || G.vip.loading || G.ltLoading ? ` <span class="gv2-sync">⏳ đang cập nhật…</span>` : ""}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><label><input type="checkbox" id="gv2First" ${G.first ? "checked" : ""}> Chỉ tính lần làm đầu tiên của mỗi học sinh</label><button class="btn btn-gold" type="button" id="gv2XlsAll" style="padding:7px 12px;font-size:13.5px">📗 Excel tổng hợp</button>${G.demo ? "" : `<button class="btn btn-line" type="button" id="gv2Reload" style="padding:7px 12px;font-size:13.5px">↻ Tải lại</button><button class="btn btn-line" type="button" id="gv2Out" style="padding:7px 12px;font-size:13.5px" title="Thoát và xoá dữ liệu đã lưu trên máy này">⎋ Đăng xuất</button>`}</div></div>
      ${vipBlock()}
      ${LOPS.map(l => { const c = lopCount(l), open = !!G.open[l]; return `<div class="gv2-lop ${open ? "open" : ""}"><button type="button" data-g2t="${l}"><b>TOÁN ${l}</b><span>${c.de} đề có bài làm · ${c.bai} bài</span><i>▾</i></button>
        <div class="bd">${open ? freeCat(l) + privCat(l) : ""}</div></div>`; }).join("")}
      ${dauTuBlock()}`);
  }
  // bản 279 (10/12/2026): mục ĐẦU TƯ của thầy – chỉ hiện với tài khoản quản trị (không hiện cho trợ giảng, không hiện ở dữ liệu mẫu).
  // App nằm trên claude.ai (riêng tư, cần đăng nhập Claude của thầy) và có mật khẩu riêng khi mở.
  function dauTuBlock() {
    if (G.demo || isTG()) return "";
    return `<div class="gv2-lop" style="margin-top:18px"><a href="https://claude.ai/artifact/7ym26d5NbJqmhp6vRo2kHd" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:12px;padding:14px 16px;text-decoration:none;color:inherit"><span style="font-size:24px">💹</span><span style="flex:1"><b>ĐẦU TƯ</b><br><small>Phiếu lệnh kỷ luật BTC · biểu đồ nhiều khung · cập nhật nhận định thị trường (cần mật khẩu)</small></span><i>↗</i></a></div>`;
  }
  // ngữ cảnh 1 đề: đề online (ctx.e là đề thật) hoặc 1 nhóm đề cá nhân hoá (mỗi em 1 bộ câu riêng: r.e)
  const ctxFree = e => ({ e, list: resOf(e), ten: e.ten, lop: e.lop, kind: "Đề luyện online miễn phí", priv: false });
  const ctxPriv = gr => ({ e: gr.e, list: byScore(firstOnly(gr.subs)), ten: gr.ten + " – " + gr.ltTen, lop: gr.e.lop, kind: "Đề cá nhân hoá", priv: true });
  const back = () => `<button class="btn btn-line gv2-back" type="button" id="gv2Back">← Quay lại danh sách lớp</button>`;
  function renderStu() {
    const c = G.ctx, list = c.list; G.view = "stu"; warmUp();
    gvShell(`${back()}<h3 class="gv2-h">${esc(c.ten)}</h3><p class="gv2-sub">Lớp ${esc(c.lop)} · ${c.kind} · ${list.length} học sinh. Mỗi học sinh 1 phiếu tổng kết riêng (gửi cho học sinh / phụ huynh), có <b>kế hoạch học ngay</b> xếp theo mức độ nghiêm trọng.${c.priv ? " Mỗi em làm bộ câu hỏi riêng theo lộ trình, phiếu phân tích đúng bộ câu em đã làm." : ""}</p>
      <div class="acts" style="margin:0 0 12px"><button class="btn btn-gold" type="button" id="gv2Zip">⬇ Tải tất cả (ZIP – mỗi học sinh 1 file PDF)</button><button class="btn btn-line" type="button" id="gv2Xlsx" style="margin-left:8px">📗 Bảng điểm Excel</button></div>
      <div class="gv2-wrapt"><table class="gv2-tbl"><tr><th>#</th><th>Họ tên</th><th>Lớp</th><th>Điểm</th><th>Vấn đề nghiêm trọng</th><th>Ưu tiên học số 1</th><th>Phiếu học sinh</th></tr>
      ${list.map((r, i) => { const it = sevItems(r.e, r.res), c3 = it.filter(x => x.lv === 3).length, t = it[0]; return `<tr><td>${i + 1}</td><td class="l">${esc(r.name)}</td><td>${esc(r.lop)}</td><td><b>${vn(r.res.score)}</b></td>
        <td>${c3 ? `<span class="sev sev3">${c3}</span>` : "0"}</td><td class="l"><small>${t ? `<span class="sev sev${t.lv}">${SEV[t.lv]}</span> ${esc(t.dang)} (sai ${t.err} lần)` : "Làm đúng hết"}</small></td>
        <td><button class="btn btn-line" type="button" data-g2view="${i}">👁 Xem</button> <button class="btn btn-navy" type="button" data-g2pdf="${i}">⬇ PDF</button></td></tr>`; }).join("")}</table></div>
      <div id="gv2One" style="margin-top:18px"></div>`);
  }
  function renderCls() {
    const c = G.ctx; G.view = "cls"; warmUp();
    gvShell(`${back()}<div class="gv-tool"><button class="btn btn-navy" type="button" id="gv2CPdf">⬇ Tải báo cáo lớp PDF</button><button class="btn btn-line" type="button" id="gv2CPrint">🖨 In / lưu PDF</button><button class="btn btn-gold" type="button" id="gv2Xlsx">📗 Bảng điểm Excel</button></div>
      <h3 class="gv2-h">${esc(c.ten)}</h3><p class="gv2-sub">Thống kê chung cả lớp · ${c.kind} · ${c.list.length} bài làm${G.demo ? " · <b>dữ liệu mẫu</b>" : ""}</p>${clsHtml(c)}`);
    typeset($("#gvBody"));
  }
  const clsHtml = c => c.priv ? classReportPriv(c.e, c.list) : classReportHtml(c.e, c.list);
  const clsDoc = () => `<div class="rp-page">${brandHead("BÁO CÁO THỐNG KÊ CHUNG CẢ LỚP")}<p class="rp-sub">${esc(G.ctx.ten)} · ${G.ctx.kind} · ${G.ctx.list.length} bài làm · Ngày lập: ${new Date().toLocaleDateString("vi-VN")}</p>${clsHtml(G.ctx)}${FOOT2}</div>`;
  const stuDoc = r => reportDoc(r.e, r.name, r.lop, r.res, r.spent, r.date);
  const stuFile = r => "Phieu-" + fileName((r.name || "hoc-sinh") + "-" + r.e.ten);
  async function zipAll() {
    const list = G.ctx.list; if (!list.length) return;
    try { if (!window.JSZip) await loadScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"); } catch (e) { toast("Không tải được công cụ nén – thầy tải từng phiếu PDF"); return; }
    const zip = new JSZip(), used = {};
    for (let i = 0; i < list.length; i++) {
      toast(`Đang tạo phiếu ${i + 1}/${list.length}: ${esc(list[i].name)}…`);
      try { const b = await pdfMake(stuDoc(list[i]), { blob: true, nhanh: true }); let f = stuFile(list[i]); if (used[f]) f += "-" + (++used[f]); else used[f] = 1; zip.file(f + ".pdf", b); } catch (e) { console.warn(e); }
    }
    toast("Đang nén file ZIP…");
    const blob = await zip.generateAsync({ type: "blob" }), a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "Phieu-hoc-sinh-" + fileName(G.ctx.ten) + ".zip"; document.body.appendChild(a); a.click(); a.remove();
    toast(`✔ Đã tải ${list.length} phiếu học sinh (file ZIP)`);
  }
  /* ---------- FILE EXCEL (.xlsx) cho bảng điểm – bản 101 ----------
     Tự dựng file Excel thật (không phải CSV): số là số (cộng, tính trung bình được ngay), ngày giờ là ngày giờ,
     hàng tiêu đề tô navy, cố định hàng tiêu đề, có nút lọc, độ rộng cột vừa chữ. Không cần mạng ngoài thư viện nén JSZip. */
  async function needZip() { if (!window.JSZip) await loadScript("https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"); return window.JSZip; }
  const xe = v => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const colL = i => { let s = ""; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  const xDate = d => (d.getTime() - d.getTimezoneOffset() * 60000) / 864e5 + 25569;
  // kiểu ô: 1 tiêu đề cột · 2 chữ · 3 số 0,00 · 4 số nguyên · 5 ngày giờ · 6 tên bảng · 7 phần trăm · 8 ghi chú nghiêng · 9 điểm đậm
  const XSTY = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="dd/mm/yyyy hh:mm"/></numFmts>
<fonts count="5"><font><sz val="11"/><name val="Times New Roman"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Times New Roman"/></font><font><b/><sz val="14"/><color rgb="FF1F3864"/><name val="Times New Roman"/></font><font><i/><sz val="11"/><color rgb="FF7F6000"/><name val="Times New Roman"/></font><font><b/><sz val="11"/><color rgb="FFC00000"/><name val="Times New Roman"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F3864"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFBFBFBF"/></left><right style="thin"><color rgb="FFBFBFBF"/></right><top style="thin"><color rgb="FFBFBFBF"/></top><bottom style="thin"><color rgb="FFBFBFBF"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="10"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="2" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="1" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="10" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="2" fontId="4" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf></cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  // sh = { ten, tieuDe, ghiChu, cot: [{ t: "Tên cột", w: rộng, k: "pct" | "diem" | "int" | "num" }], dong: [[…]] }
  function xSheet(sh) {
    const rows = [], cols = sh.cot, nc = cols.length;
    const cell = (v, r, c, s) => {
      const ref = colL(c) + r, k = cols[c] && cols[c].k;
      if (v && typeof v === "object" && !(v instanceof Date)) { s = v.s || s; v = v.v; }
      if (v == null || v === "") return s ? `<c r="${ref}" s="${s}"/>` : "";
      if (v instanceof Date) return isNaN(v) ? "" : `<c r="${ref}" s="${s || 5}"><v>${xDate(v)}</v></c>`;
      if (typeof v === "number" && isFinite(v)) return `<c r="${ref}" s="${s || (k === "pct" ? 7 : k === "diem" ? 9 : k === "int" || Number.isInteger(v) && k !== "num" ? 4 : 3)}"><v>${v}</v></c>`;
      return `<c r="${ref}" t="inlineStr" s="${s || 2}"><is><t xml:space="preserve">${xe(v)}</t></is></c>`;
    };
    let r = 0;
    if (sh.tieuDe) { rows.push(`<row r="1" ht="22" customHeight="1">${cell(sh.tieuDe, 1, 0, 6)}</row>`); r = 2;
      if (sh.ghiChu) { rows.push(`<row r="2">${cell(sh.ghiChu, 2, 0, 8)}</row>`); r = 3; } }
    const hr = r + 1; r = hr;
    rows.push(`<row r="${hr}" ht="32" customHeight="1">${cols.map((c, i) => cell(c.t, hr, i, 1)).join("")}</row>`);
    sh.dong.forEach(d => { r++; rows.push(`<row r="${r}">${d.map((v, i) => cell(v, r, i)).join("")}</row>`); });
    const last = Math.max(r, hr + 1);
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetViews><sheetView workbookViewId="0"><pane ySplit="${hr}" topLeftCell="A${hr + 1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<sheetFormatPr defaultRowHeight="15"/><cols>${cols.map((c, i) => `<col min="${i + 1}" max="${i + 1}" width="${c.w || 12}" customWidth="1"/>`).join("")}</cols>
<sheetData>${rows.join("")}</sheetData>${sh.dong.length ? `<autoFilter ref="A${hr}:${colL(nc - 1)}${last}"/>` : ""}
<pageMargins left="0.5" right="0.4" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/></worksheet>`;
  }
  const hrOf = sh => !sh.tieuDe ? 1 : sh.ghiChu ? 4 : 3;
  // mã học sinh dạng 09-0001 (bỏ chữ "Mã " phía trước); bài không có mã số thì để trống
  const maHS = r => { const v = String(r.hsMa || r.lop || "").replace(/^\s*Mã( số)?\s*/i, "").trim(); return /^\d{2}-\d{4,5}$/.test(v) ? v : ""; };
  async function xlsxSave(fname, sheets) {
    const Z = await needZip(), z = new Z(), used = {};
    const names = sheets.map(sh => { let n = String(sh.ten).replace(/[\[\]:*?\/\\]/g, " ").slice(0, 28).trim() || "Bang"; if (used[n]) n = n.slice(0, 25) + " " + (++used[n]); else used[n] = 1; return n; });
    z.file("[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`);
    z.file("_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
    z.file("xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets>${names.map((n, i) => `<sheet name="${xe(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets><definedNames>${sheets.map((s, i) => s.dong.length ? `<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${xe(names[i]).replace(/'/g, "''")}'!$A$${hrOf(s)}:$${colL(s.cot.length - 1)}$${hrOf(s) + s.dong.length}</definedName>` : "").join("")}</definedNames></workbook>`);
    z.file("xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`);
    z.file("xl/styles.xml", XSTY);
    sheets.forEach((s, i) => z.file(`xl/worksheets/sheet${i + 1}.xml`, xSheet(s)));
    const blob = await z.generateAsync({ type: "blob", compression: "DEFLATE", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fname + ".xlsx"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  const xepLoai = d => d >= 8 ? "Giỏi" : d >= 6.5 ? "Khá" : d >= 5 ? "Trung bình" : d >= 3.5 ? "Yếu" : "Kém";
  const r2 = x => Math.round(x * 100) / 100;
  const MD = { NB: "Nhận biết", TH: "Thông hiểu", VD: "Vận dụng", VDC: "Vận dụng cao" };
  const qMax = q => q.pt || PT[q.phan] || 0;
  const nOk = res => Object.values(res.per).filter(g => g.state === "ok").length;
  function scoreStats(sc) {
    sc = sc.slice().sort((a, b) => a - b); const n = sc.length; if (!n) return null;
    return { n, avg: sc.reduce((s, x) => s + x, 0) / n, med: n % 2 ? sc[(n - 1) / 2] : (sc[n / 2 - 1] + sc[n / 2]) / 2, max: sc[n - 1], min: sc[0],
      g: sc.filter(x => x >= 8).length, k: sc.filter(x => x >= 6.5 && x < 8).length, tb: sc.filter(x => x >= 5 && x < 6.5).length, y: sc.filter(x => x < 5).length };
  }
  const ngayXuat = () => new Date().toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" });
  // bảng điểm 1 đề (đề online, đề cá nhân hoá, đề VIP) – theo đúng danh sách đang xem (tôn trọng ô "Chỉ tính lần làm đầu tiên")
  async function xlsxDe(c) {
    if (!c || !c.list.length) { toast("Đề này chưa có bài làm"); return; }
    toast("Đang tạo file Excel…");
    const e = c.e, list = c.list, vip = !!c.vip, priv = !!c.priv, qs = priv ? [] : e.qs;
    const coMa = list.some(r => maHS(r)), cot3 = r => coMa ? (maHS(r) || r.lop || "") : (r.lop || "");
    const cot = [{ t: "STT", w: 6, k: "int" }, { t: "Họ và tên", w: 26 }, { t: coMa ? "Mã học sinh" : "Lớp", w: 13 }, { t: "Điểm", w: 8, k: "diem" }, { t: "Xếp loại", w: 11 },
      { t: "Nộp lúc", w: 17 }, { t: "Thời gian làm", w: 20 }, { t: "Số câu đúng", w: 9, k: "int" }, { t: "Số vấn đề nghiêm trọng", w: 12, k: "int" }, { t: "Ưu tiên học số 1", w: 40 }]
      .concat(vip ? [{ t: "Mã đề trộn", w: 11 }, { t: "Gmail báo cáo", w: 22 }] : priv ? [{ t: "Mã giao bài", w: 14 }] : [])
      .concat(qs.map(q => ({ t: "Câu " + qLab(q), w: 8, k: "num" })));
    const dong = list.map((r, i) => { const it = sevItems(r.e, r.res), t = it[0];
      return [i + 1, r.name, cot3(r), r2(r.res.score), xepLoai(r.res.score), r.date || "", r.spent || "", nOk(r.res), it.filter(x => x.lv === 3).length, t ? `${SEV[t.lv]}: ${t.dang} (sai ${t.err} lần)` : "Làm đúng hết"]
        .concat(vip ? [r.tron || "", r.mail || ""] : priv ? [r.ma || ""] : [])
        .concat(qs.map(q => { const g = r.res.per[q.id]; return g ? r2(g.pt) : ""; })); });
    const S = scoreStats(list.map(r => r.res.score));
    const tong = { ten: "Tổng hợp", tieuDe: "TỔNG HỢP – " + c.ten, ghiChu: `${c.kind} · Lớp ${c.lop || "–"} · Xuất lúc ${ngayXuat()} · toanthayphung.vn`,
      cot: [{ t: "Chỉ số", w: 34 }, { t: "Giá trị", w: 14, k: "num" }],
      dong: [["Số bài làm", S.n], ["Điểm trung bình", r2(S.avg)], ["Trung vị", r2(S.med)], ["Điểm cao nhất", r2(S.max)], ["Điểm thấp nhất", r2(S.min)],
        ["Giỏi (từ 8 điểm)", S.g], ["Khá (6,5 – dưới 8)", S.k], ["Trung bình (5 – dưới 6,5)", S.tb], ["Dưới 5 điểm", S.y],
        ["Tỉ lệ từ 5 điểm", { v: (S.n - S.y) / S.n, s: 7 }], ["Tỉ lệ từ 8 điểm", { v: S.g / S.n, s: 7 }]] };
    const sheets = [{ ten: "Chi tiết điểm", tieuDe: "CHI TIẾT ĐIỂM – " + c.ten, ghiChu: `${c.kind} · Lớp ${c.lop || "–"} · ${list.length} bài làm${G.first ? " (lần làm đầu tiên của mỗi học sinh)" : ""} · Xuất lúc ${ngayXuat()}`, cot, dong }, tong];
    if (!priv) sheets.push({ ten: "Thống kê theo câu", tieuDe: "THỐNG KÊ THEO CÂU – " + c.ten, cot: [{ t: "Câu", w: 8 }, { t: "Chủ đề / Bài", w: 30 }, { t: "Dạng", w: 34 }, { t: "Mức độ", w: 13 }, { t: "Đáp án", w: 9 },
      { t: "Số HS đúng", w: 9, k: "int" }, { t: "Đúng một phần", w: 9, k: "int" }, { t: "Sai", w: 7, k: "int" }, { t: "Bỏ trống", w: 8, k: "int" }, { t: "Tỉ lệ đúng", w: 10, k: "pct" }, { t: "Điểm TB câu", w: 9, k: "num" }, { t: "Điểm tối đa", w: 8, k: "num" }],
      dong: e.qs.map(q => { const gs = list.map(r => r.res.per[q.id]).filter(Boolean), n = gs.length || 1, ct = s => gs.filter(g => g.state === s).length;
        return [qLab(q), q.cd || "", q.dang || "", MD[q.md] || q.md || "", String(q.da || ""), ct("ok"), ct("part"), ct("bad"), ct("none"), ct("ok") / n, r2(gs.reduce((s, g) => s + g.pt, 0) / n), qMax(q)]; }) });
    const T = new Map();
    list.forEach(r => r.e.qs.forEach(q => { const g = r.res.per[q.id]; if (!g) return; const k = q.cd || "Kiến thức chung"; let a = T.get(k); if (!a) { a = { k, n: 0, pt: 0, max: 0 }; T.set(k, a); } a.n++; a.pt += g.pt; a.max += qMax(q); }));
    sheets.push({ ten: "Theo chủ đề", tieuDe: "MỨC ĐỘ NẮM VỮNG THEO CHỦ ĐỀ – " + c.ten, cot: [{ t: "Chủ đề / Bài", w: 40 }, { t: "Lượt câu", w: 10, k: "int" }, { t: "Tỉ lệ đạt", w: 11, k: "pct" }, { t: "Đánh giá", w: 16 }],
      dong: [...T.values()].map(a => { const p = a.max ? a.pt / a.max : 0; return [a.k, a.n, p, p >= 0.8 ? "Vững" : p >= 0.65 ? "Khá" : p >= 0.5 ? "Cần củng cố" : "Yếu – dạy lại"]; }).sort((x, y) => x[2] - y[2]) });
    // file 1: CHỈ bảng điểm (Họ tên · Mã học sinh · Điểm, tiêu đề ở dòng 1 – dễ gộp nhiều lớp) · file 2: thống kê chi tiết
    const bang = { ten: "Bảng điểm", cot: [{ t: "Họ tên", w: 28 }, { t: coMa ? "Mã học sinh" : "Lớp", w: 14 }, { t: "Điểm", w: 9, k: "diem" }],
      dong: list.map(r => [r.name, cot3(r), r2(r.res.score)]) };
    try {
      await xlsxSave("Bang-diem-" + fileName(c.ten), [bang]);
      await new Promise(z => setTimeout(z, 700));
      await xlsxSave("Thong-ke-chi-tiet-" + fileName(c.ten), sheets);
      toast("✔ Đã tải 2 file Excel: Bảng điểm + Thống kê chi tiết");
    }
    catch (err) { console.warn(err); toast("Chưa tạo được file Excel – thầy kiểm tra mạng rồi bấm lại"); }
  }
  // 1 file Excel tổng hợp mọi đề đã tải: tất cả bài làm · theo đề · theo học sinh (cho trợ giảng làm báo cáo)
  async function xlsxAll() {
    toast("Đang tạo file Excel tổng hợp…");
    const all = [];   // { khoi, loai, de, name, lop, key, score, date, spent }
    G.all.forEach(r => all.push({ khoi: r.e.lop, loai: "Đề online miễn phí", de: r.e.ten, deKey: "F:" + r.e.ma, name: r.name, lop: maHS(r) || r.lop, score: r.res.score, date: r.date, spent: r.spent || "", ok: nOk(r.res) }));
    G.lt.forEach(x => x.groups.forEach(gr => gr.subs.forEach(r => all.push({ khoi: x.lop, loai: "Đề cá nhân hoá – " + x.ten, de: gr.ten, deKey: "P:" + gr.id, name: r.name, lop: maHS(r) || r.lop, score: r.res.score, date: r.date, spent: r.spent || "", ok: nOk(r.res) }))));
    G.vip.de.forEach(d => vipList(d.ma).forEach(r => all.push({ khoi: d.lop, loai: "Đề VIP", de: d.ten, deKey: "V:" + d.ma, name: r.name, lop: maHS(r) || r.hsMa, score: r.res.score, date: r.date, spent: r.spent || "", ok: nOk(r.res) })));
    if (!all.length) { toast("Chưa có bài làm nào để xuất"); return; }
    all.sort((a, b) => (+b.khoi || 0) - (+a.khoi || 0) || String(a.de).localeCompare(b.de, "vi") || (a.date || 0) - (b.date || 0));
    const lan = {}; all.forEach(a => { const k = a.deKey + "|" + norm(a.name + "|" + a.lop); a.lan = lan[k] = (lan[k] || 0) + 1; });
    const dau = all.filter(a => a.lan === 1 || /chưa ghi tên/.test(a.name));
    const byDe = new Map(); dau.forEach(a => { let g = byDe.get(a.deKey); if (!g) { g = { a, sc: [], last: null }; byDe.set(a.deKey, g); } g.sc.push(a.score); if (a.date && (!g.last || a.date > g.last)) g.last = a.date; });
    const byHs = new Map(); dau.forEach(a => { const k = norm(a.name + "|" + a.lop); let h = byHs.get(k); if (!h) { h = { a, sc: [], de: 0, last: null, lastDe: "" }; byHs.set(k, h); } h.sc.push(a.score); h.de++; if (a.date && (!h.last || a.date > h.last)) { h.last = a.date; h.lastDe = a.de; } });
    const sheets = [
      { ten: "Tất cả bài làm", tieuDe: "TẤT CẢ BÀI LÀM – KHU VỰC GIÁO VIÊN TOÁN THẦY PHÙNG", ghiChu: `${all.length} bài làm · ${byHs.size} học sinh · Xuất lúc ${ngayXuat()} · cột "Lần làm" = 1 là lần làm đầu tiên`,
        cot: [{ t: "STT", w: 6, k: "int" }, { t: "Khối", w: 7 }, { t: "Loại đề", w: 24 }, { t: "Tên đề", w: 46 }, { t: "Họ và tên", w: 26 }, { t: "Mã học sinh / Lớp", w: 14 }, { t: "Điểm", w: 8, k: "diem" }, { t: "Xếp loại", w: 11 }, { t: "Số câu đúng", w: 9, k: "int" }, { t: "Lần làm", w: 8, k: "int" }, { t: "Nộp lúc", w: 17 }, { t: "Thời gian làm", w: 20 }],
        dong: all.map((a, i) => [i + 1, a.khoi ? "Lớp " + a.khoi : "", a.loai, a.de, a.name, a.lop, r2(a.score), xepLoai(a.score), a.ok, a.lan, a.date || "", a.spent]) },
      { ten: "Theo đề", tieuDe: "TỔNG HỢP THEO ĐỀ (lần làm đầu tiên)", cot: [{ t: "Khối", w: 7 }, { t: "Loại đề", w: 24 }, { t: "Tên đề", w: 46 }, { t: "Số HS", w: 8, k: "int" }, { t: "Điểm TB", w: 9, k: "num" }, { t: "Trung vị", w: 9, k: "num" }, { t: "Cao nhất", w: 9, k: "num" }, { t: "Thấp nhất", w: 9, k: "num" },
        { t: "Giỏi (≥ 8)", w: 9, k: "int" }, { t: "Khá (6,5–8)", w: 9, k: "int" }, { t: "TB (5–6,5)", w: 9, k: "int" }, { t: "Dưới 5", w: 8, k: "int" }, { t: "Tỉ lệ từ 5 điểm", w: 10, k: "pct" }, { t: "Bài mới nhất", w: 17 }],
        dong: [...byDe.values()].map(g => { const S = scoreStats(g.sc); return [g.a.khoi ? "Lớp " + g.a.khoi : "", g.a.loai, g.a.de, S.n, r2(S.avg), r2(S.med), r2(S.max), r2(S.min), S.g, S.k, S.tb, S.y, (S.n - S.y) / S.n, g.last || ""]; }) },
      { ten: "Theo học sinh", tieuDe: "TỔNG HỢP THEO HỌC SINH (lần làm đầu tiên mỗi đề)", cot: [{ t: "STT", w: 6, k: "int" }, { t: "Họ và tên", w: 26 }, { t: "Mã học sinh / Lớp", w: 14 }, { t: "Số đề đã làm", w: 9, k: "int" }, { t: "Điểm TB", w: 9, k: "diem" }, { t: "Cao nhất", w: 9, k: "num" }, { t: "Thấp nhất", w: 9, k: "num" }, { t: "Xếp loại TB", w: 11 }, { t: "Đề làm gần nhất", w: 44 }, { t: "Ngày làm gần nhất", w: 17 }],
        dong: [...byHs.values()].sort((x, y) => String(x.a.lop).localeCompare(y.a.lop, "vi") || String(x.a.name).localeCompare(y.a.name, "vi")).map((h, i) => { const S = scoreStats(h.sc); return [i + 1, h.a.name, h.a.lop, h.de, r2(S.avg), r2(S.max), r2(S.min), xepLoai(S.avg), h.lastDe, h.last || ""]; }) }];
    try { await xlsxSave("Thong-ke-diem-" + new Date().toLocaleDateString("vi-VN").replace(/\//g, "-"), sheets); toast("✔ Đã tải file Excel tổng hợp"); }
    catch (err) { console.warn(err); toast("Chưa tạo được file Excel – thầy kiểm tra mạng rồi bấm lại"); }
  }
  function demo() {
    // đáp án đã được ẩn khỏi file công khai → dữ liệu mẫu dùng đáp án giả lập (chỉ trong máy thầy, tự xoá khi tải kết quả thật)
    if (!G.fake) { G.fake = []; let sd = 7; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      EXAMS.forEach(e => e.qs.forEach(q => { if (String(q.da || "").trim()) return; G.fake.push(q);
        q.da = q.phan === "I" ? "A" : q.phan === "II" ? [0, 1, 2, 3].map(() => rn() < .5 ? "Đ" : "S").join("") : String(Math.round(rn() * 90 + 5)); })); }
    G.demo = true; G.all = prep(demoResults()); G.lt = []; G.loadedAt = new Date(); G.open = {};
    const l = (G.all[0] && G.all[0].e.lop) || "12"; G.open[l] = true; G.open[l + ":free"] = true; renderHome(); toast("Đang xem DỮ LIỆU MẪU (học sinh giả lập)");
  }

  /* sự kiện (bắt ở pha capture để không lẫn với khu vực giáo viên bản cũ) */
  function bind2() {
    const body = $("#gvBody"); if (!body) return;
    body.addEventListener("click", ev => {
      const t = ev.target, hit = s => t.closest(s), stop = () => ev.stopPropagation();
      if (hit("#gv2Load")) { stop(); gvLoad(); return; }
      if (hit("#gv2Demo")) { stop(); demo(); return; }
      if (hit("#gv2Reload")) { stop(); gvLoad(); return; }
      if (vipClick(t, stop)) return;
      if (hit("#gv2Back")) { stop(); renderHome(); $("#gv").scrollTop = 0; return; }
      const tg = hit("[data-g2t]"); if (tg) { stop(); const k = tg.dataset.g2t; G.open[k] = !G.open[k]; if (!k.includes(":") && G.open[k] && !G.open[k + ":free"] && !G.open[k + ":rieng"]) G.open[k + ":free"] = true; renderHome(); return; }
      let x;
      if ((x = hit("[data-g2stu]"))) { stop(); G.ctx = ctxFree(EXAMS.find(e => e.ma === x.dataset.g2stu)); renderStu(); return; }
      if ((x = hit("[data-g2cls]"))) { stop(); G.ctx = ctxFree(EXAMS.find(e => e.ma === x.dataset.g2cls)); renderCls(); return; }
      if ((x = hit("[data-g2pstu]"))) { stop(); G.ctx = ctxPriv(G.pg[x.dataset.g2pstu]); renderStu(); return; }
      if ((x = hit("[data-g2pcls]"))) { stop(); G.ctx = ctxPriv(G.pg[x.dataset.g2pcls]); renderCls(); return; }
      if ((x = hit("[data-g2view]"))) { stop(); const r = G.ctx.list[+x.dataset.g2view], box = $("#gv2One"); box.innerHTML = `<div class="rp-screen">${stuDoc(r)}</div>`; typeset(box); box.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if ((x = hit("[data-g2pdf]"))) { stop(); const r = G.ctx.list[+x.dataset.g2pdf]; pdfHtml(stuFile(r), stuDoc(r)); return; }
      if (hit("#gv2Zip")) { stop(); zipAll(); return; }
      if (hit("#gv2CPdf")) { stop(); pdfHtml("Thong-ke-ca-lop-" + fileName(G.ctx.ten), clsDoc()); return; }
      if (hit("#gv2CPrint")) { stop(); printHtml("Thống kê cả lớp – " + G.ctx.ten, clsDoc()); return; }
      if (hit("#gv2Xlsx")) { stop(); xlsxDe(G.ctx); return; }
      if (hit("#gv2XlsAll")) { stop(); xlsxAll(); return; }
      if (hit("#gv2Out")) { stop(); if (confirm("Đăng xuất khỏi khu vực giáo viên và xoá dữ liệu kết quả đã lưu trên máy này?")) gvLogout(); return; }
    }, true);
    body.addEventListener("change", ev => { if (ev.target.id === "gv2First") { ev.stopPropagation(); G.first = ev.target.checked; renderHome(); } }, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind2); else bind2();

  /* =========================================================
     BẢN 254 (07/12/2026) – BÁO CÁO CHI TIẾT BÀI VIP CHO TRỢ GIẢNG
     App Giáo viên → Trợ giảng → lớp → đề VIP → PHẦN 2 → bấm tên em → mở link /?tgbc=<mã đề gốc>&hs=<mã số>
     • Mở trong khung của App: App gửi sẵn dữ liệu đề VIP (postMessage) và mật khẩu trợ giảng (localStorage gv_tg_bc,
       hạn 2 phút, đọc xong xoá ngay) → không tải lại, không phải nhập mật khẩu.
     • Mở riêng ngoài App: đã vào khu vực giáo viên trong phiên này thì dùng luôn, chưa thì hỏi mật khẩu.
     • Nội dung GIỐNG HỆT bản gửi Gmail phụ huynh: bài nhiều phần đã làm đủ → phiếu ĐÁNH GIÁ TOÀN DIỆN
       (tổng quát, ưu/nhược điểm, kiến thức cần khắc phục, quy trình ôn tập 4 bước, chi tiết từng phần);
       còn lại → báo cáo chi tiết từng phần em đã làm (kèm phiếu BTVN nếu có).
     • Nút 📥 Tải PDF · 📤 Chia sẻ (Zalo, Messenger…) để trợ giảng gửi phụ huynh.
     ========================================================= */
  (function tgBaoCao() {
    let Q; try { Q = new URLSearchParams(location.search); } catch (e) { return; }
    const goc0 = String(Q.get("tgbc") || "").toUpperCase().trim(), hsMa = String(Q.get("hs") || "").trim();
    if (!/^VIP\d{1,5}$/.test(goc0) || !/^[0-9A-Za-z-]{4,20}$/.test(hsMa)) return;
    try { history.replaceState(null, "", location.pathname); } catch (e) { }
    const trongKhung = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();
    const S = { pages: null, blob: null, ten: "", busy: false };
    const st = document.createElement("style");
    st.textContent = `#tgbcOv{position:fixed;inset:0;z-index:10000;background:#e9edf4;display:flex;flex-direction:column;visibility:visible!important}
#tgbcOv .bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 10px;background:#0b1f3a;color:#f1d27a;border-bottom:2px solid #d4af37}
#tgbcOv .bar b{flex:1;min-width:160px;font:700 15px/1.3 "Be Vietnam Pro",system-ui,sans-serif}
#tgbcOv .bar button{border:0;border-radius:999px;padding:9px 14px;font:700 14px system-ui,sans-serif;cursor:pointer;background:linear-gradient(180deg,#f3d77d,#c9a227);color:#0b1f3a}
#tgbcOv .bar button.x{background:#fff;color:#0b1f3a}#tgbcOv .bar button:disabled{opacity:.45;cursor:default}
#tgbcBd{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px 6px 48px}
#tgbcBd .rp-page{margin:0 auto 16px;box-shadow:0 4px 18px rgba(11,31,58,.14);border-radius:6px}
#tgbcBd .w{max-width:794px;margin:0 auto 12px;background:#fff;border:1.5px solid #d4af37;border-radius:14px;padding:14px 16px;font:15px/1.55 "Be Vietnam Pro",system-ui,sans-serif;color:#1b2333}
#tgbcBd .w.warn{background:#fff8e1}#tgbcBd .w input{width:100%;font-size:17px;padding:11px 12px;border:1.5px solid #d9c27a;border-radius:10px;margin:8px 0}
#tgbcBd .w button{border:0;border-radius:999px;padding:10px 18px;font:700 15px system-ui,sans-serif;cursor:pointer;background:#0b1f3a;color:#f1d27a}
#tgbcBd .tt{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}#tgbcBd .tt span{background:#f6f8fc;border:1px solid #e1e8f3;border-radius:10px;padding:6px 10px;font-size:14px}
#tgbcOv.khung .bar{justify-content:flex-end;padding:6px 10px}#tgbcOv.khung .bar b{display:none}
body.tgbc-mo{overflow:hidden!important}body.tgbc-mo #toast{z-index:10001}`;
    document.head.appendChild(st);
    const ov = document.createElement("div"); ov.id = "tgbcOv"; if (trongKhung) ov.className = "khung";
    ov.innerHTML = `<div class="bar"><b id="tgbcTen">📊 Báo cáo chi tiết bài VIP · ${esc(hsMa)}</b><button type="button" id="tgbcPdf" disabled>📥 Tải PDF</button><button type="button" id="tgbcChia" disabled>📤 Chia sẻ</button>${trongKhung ? "" : `<button type="button" class="x" id="tgbcX">✕ Đóng</button>`}</div><div id="tgbcBd"><div class="w">⏳ Đang mở báo cáo của em <b>${esc(hsMa)}</b>…</div></div>`;
    const gan = () => { document.body.appendChild(ov); document.body.classList.add("tgbc-mo"); };
    if (document.body) gan(); else document.addEventListener("DOMContentLoaded", gan);
    const bd = () => document.getElementById("tgbcBd");
    const vn2 = x => String(Math.round(x * 100) / 100).replace(".", ",");
    function layKey() {
      let k = "";
      try { const o = JSON.parse(localStorage.getItem("gv_tg_bc") || "null"); localStorage.removeItem("gv_tg_bc"); if (o && o.k && Date.now() - (+o.t || 0) < 120000) k = String(o.k); } catch (e) { }
      if (!k) { try { k = sessionStorage.getItem("gv_pass") || ""; } catch (e) { } }
      if (!k) { try { const o = JSON.parse(localStorage.getItem("tg_app_k") || "null"); if (o && o.k) k = String(o.k); } catch (e) { } }   // bản 309: trợ giảng đã đăng nhập App trợ giảng
      return k;
    }
    function hoiApp() {                       // xin dữ liệu App Giáo viên đã tải sẵn (đỡ phải tải lại vài MB)
      if (!trongKhung) return Promise.resolve(null);
      return new Promise(ok => {
        let xong = false; const h = ev => { if (ev.origin !== location.origin || !ev.data || !ev.data.tgbcData) return; xong = true; window.removeEventListener("message", h); ok(ev.data.tgbcData); };
        window.addEventListener("message", h);
        try { window.parent.postMessage({ tgbcCan: 1, ma: hsMa, goc: goc0 }, location.origin); } catch (e) { }
        setTimeout(() => { if (!xong) { window.removeEventListener("message", h); ok(null); } }, 2500);
      });
    }
    function hoiMk(loi) {
      bd().innerHTML = `<div class="w"><b>🔑 Mật khẩu trợ giảng</b><p style="margin:4px 0 0;color:${loi ? "#c62828" : "#5d6678"}">${esc(loi || "Nhập mật khẩu trợ giảng (hoặc mật khẩu khu vực giáo viên) để xem báo cáo của em " + hsMa + ".")}</p>
        <input type="password" id="tgbcMk" autocomplete="current-password" placeholder="Mật khẩu"><button type="button" id="tgbcVao">Xem báo cáo</button></div>`;
      const ip = document.getElementById("tgbcMk"), go = () => { const k = ip.value.trim(); if (k) chay(k, true); };
      ip.focus(); ip.onkeydown = e => { if (e.key === "Enter") go(); }; document.getElementById("tgbcVao").onclick = go;
    }
    const loiBox = (t, k) => { bd().innerHTML = `<div class="w warn">⚠ ${t}<div style="margin-top:10px"><button type="button" id="tgbcLai">↻ Thử lại</button></div></div>`; document.getElementById("tgbcLai").onclick = () => chay(k, true); };
    async function chay(k, tuTai) {
      if (S.busy) return; S.busy = true;
      try {
        bd().innerHTML = `<div class="w">⏳ Đang tải bài làm của em <b>${esc(hsMa)}</b>…</div>`;
        const app = tuTai ? null : await hoiApp();
        let j = app && app.vip && app.vip.ok ? app.vip : null;
        if (!j) {
          if (!k) { hoiMk(); return; }
          bd().innerHTML = `<div class="w">⏳ Đang tải dữ liệu đề VIP… (lần đầu có thể mất 10–20 giây)</div>`;
          j = await vipPost({ a: "gv_vip", key: k }).catch(() => null);
          if (!j || !j.ok) { if (j && /mật khẩu|quá nhiều|khoá/i.test(j.error || "")) hoiMk(j.error); else loiBox(esc((j && j.error) || "Mạng chập chờn – chưa tải được dữ liệu."), k); return; }
          try { if (tuTai) sessionStorage.setItem("gv_pass", k); } catch (e) { }
        }
        vipApply(j);
        const d = G.vip.de.find(x => btGoc(x) === goc0) || G.vip.de.find(x => x.ma === goc0);
        if (!d) { loiBox(`Không tìm thấy đề ${esc(goc0)} trên máy chủ.`, k); return; }
        const ps = btParts(d), o = btHs(ps)[hsMa];
        if (!o) { bd().innerHTML = `<div class="w warn">Em mã số <b>${esc(hsMa)}</b> chưa nộp phần nào của đề ${esc(goc0)}.</div>`; return; }
        const rs = ps.map(p => o[p.ma]).filter(Boolean), du = rs.length === ps.length, ten = rs[0].name;
        S.ten = ten;
        // link phiếu BTVN của em (để báo cáo có link + QR phiếu BTVN như bản gửi phụ huynh)
        let phieu = app && Array.isArray(app.phieu) ? app.phieu : null;
        if (!phieu && k) { const lj = await vipPost({ a: "gv_vip_bt_list", key: k, made: btGoc(d) }).catch(() => null); phieu = (lj && lj.phieu) || []; }
        const pf = (phieu || []).filter(x => x.ma === hsMa && x.link).pop(), link = pf ? pf.link : "";
        S.pages = ps.length > 1 && du ? phieuTD(hsMa, rs, ps, link)
          : rs.map(r => { let h = vipDoc(r); if (link && ps.length === 1) h = h.replace(/<\/div>\s*$/, btBlock(link) + "</div>"); return h; });
        const sc = rs.map(r => +r.res.score || 0), tb = sc.reduce((a, b) => a + b, 0) / (sc.length || 1);
        const tenPh = p => ps.length > 1 ? "Phần " + (ps.indexOf(p) + 1) : "Điểm";
        const thieu = ps.filter(p => !o[p.ma]).map(p => tenPh(p));
        document.getElementById("tgbcTen").textContent = "📊 " + ten + " · " + hsMa + " · " + goc0;
        bd().innerHTML = `<div class="w"><b>Tóm tắt nhanh cho trợ giảng</b> – ${esc(ten)} (mã ${esc(hsMa)})
          <div class="tt">${ps.map(p => `<span>${esc(tenPh(p))}: <b>${o[p.ma] ? vn(o[p.ma].res.score) : "chưa làm"}</b></span>`).join("")}${ps.length > 1 ? `<span>Điểm TB phần đã làm: <b>${vn2(tb)}</b></span>` : ""}${pf ? `<span><a href="${esc(pf.link)}" target="_blank" rel="noopener">📗 Phiếu BTVN của em</a></span>` : ""}</div>
          ${thieu.length ? `<p style="margin:8px 0 0;color:#8a6a14">⚠ Em chưa làm: <b>${esc(thieu.join(", "))}</b> – nhắc em làm bù; làm đủ các phần mới có phiếu đánh giá toàn diện. Dưới đây là báo cáo các phần em đã làm.</p>` : ""}
          <p style="margin:8px 0 0;font-size:13.5px;color:#5d6678">Báo cáo dưới đây giống bản gửi Gmail phụ huynh. Bấm <b>📥 Tải PDF</b> hoặc <b>📤 Chia sẻ</b> để gửi phụ huynh qua Zalo.</p></div>${S.pages.join("")}`;
        typeset(bd()); try { await window.qrFill(bd()); } catch (e) { }
        S.blob = null; ["tgbcPdf", "tgbcChia"].forEach(i => { const b = document.getElementById(i); if (b) b.disabled = false; });
      } finally { S.busy = false; }
    }
    const tenFile = () => fileName("Bao-cao-" + hsMa + "-" + S.ten + "-" + goc0);
    async function taoPdf(btn) {
      if (S.blob) return S.blob;
      const cu = btn.textContent; btn.disabled = true;
      try {
        const blobs = [];
        for (let i = 0; i < S.pages.length; i++) { btn.textContent = `⏳ Trang ${i + 1}/${S.pages.length}…`; try { const b = await pdfMake(S.pages[i], { blob: true, nhanh: true }); if (b) blobs.push(b); } catch (e) { console.warn(e); } }
        btn.textContent = "⏳ Đang gộp…"; S.blob = await tdGop(blobs); return S.blob;
      } finally { btn.textContent = cu; btn.disabled = false; }
    }
    function taiVe(blob) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = tenFile() + ".pdf"; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
    ov.addEventListener("click", async ev => {
      // bản 254b: link trong báo cáo (phiếu BTVN Drive, làm lại câu sai…) luôn mở TAB MỚI –
      // Google Drive không chạy bên trong khung App (báo "Bạn cần có quyền truy cập" dù đã đăng nhập)
      const a = ev.target.closest("a[href]");
      if (a) { const h = a.getAttribute("href") || ""; if (h && h.charAt(0) !== "#" && !/^javascript:/i.test(h)) { ev.preventDefault(); window.open(a.href, "_blank", "noopener"); } return; }
      const b = ev.target.closest("button"); if (!b) return;
      if (b.id === "tgbcX") { location.href = "/"; return; }
      if (!S.pages || (b.id !== "tgbcPdf" && b.id !== "tgbcChia")) return;
      const blob = await taoPdf(b); if (!blob) { toast("Chưa tạo được PDF – bấm lại nhé"); return; }
      if (b.id === "tgbcPdf") { taiVe(blob); toast("✔ Đã tải báo cáo PDF"); return; }
      const f = new File([blob], tenFile() + ".pdf", { type: "application/pdf" });
      try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: "Báo cáo bài VIP – " + S.ten, text: "Báo cáo chi tiết bài kiểm tra VIP của em " + S.ten + " (" + hsMa + ")" }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
      taiVe(blob); toast("Máy chưa chia sẻ trực tiếp được – đã tải PDF, thầy/cô gửi file qua Zalo nhé");
    });
    setTimeout(() => chay(layKey(), false), 300);
  })();
  /* =========================================================
     BẢN 309 (10/12/2026): APP TRỢ GIẢNG – TRỢ GIẢNG HÀNH CHÍNH
     App trợ giảng (/tro-giang/) mở trang này trong khung với ?tglop=<lớp>: chỉ hiện ĐỀ VIP của lớp đó, làm việc y như
     khu vực giáo viên (pass, mở/khoá, đáp án, hẹn giờ, làm lại, Gmail báo cáo, BTVN, Zalo, thống kê). Không tải tab "Kết quả".
     Khoá phiên trợ giảng (TG1:gmail:sđt) do app chuyển sang; máy chủ kiểm với "Danh sách trợ giảng" mỗi lần gọi.
     ========================================================= */
  function renderTgLop() {
    G.view = "home";
    const de = G.vip.de.filter(d => String(d.lop || "").replace(/\D/g, "") === G.tgLop);
    gvShell(`<div class="gv2-top"><div class="info"><span class="gv2-role">👤 TRỢ GIẢNG HÀNH CHÍNH</span> Đề VIP <b>lớp ${esc(G.tgLop)}</b> · ${de.length} đề${G.vip.luc ? " · dữ liệu lúc " + esc(G.vip.luc) : ""}${G.vip.loading ? ` <span class="gv2-sync">⏳ đang tải…</span>` : ""}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn btn-line" type="button" id="tgLopReload" style="padding:7px 12px;font-size:13.5px">↻ Tải lại</button></div></div>
      ${vipBlock()}`);
    const b = $("#tgLopReload"); if (b) b.onclick = async () => { if (G.vip.loading) return; G.vip.loading = true; renderTgLop(); await vipLoad(G.pass); renderTgLop(); };
  }
  (function tgLopMode() {
    let Q; try { Q = new URLSearchParams(location.search); } catch (e) { return; }
    const l = String(Q.get("tglop") || "").replace(/\D/g, ""); if (!/^(6|7|8|9|10|11|12)$/.test(l)) return;
    let k = "";
    try { const o = JSON.parse(localStorage.getItem("tg_app_k") || "null"); if (o && o.k) k = String(o.k); } catch (e) { }
    if (!k) { try { k = sessionStorage.getItem("gv_pass") || ""; } catch (e) { } }
    G.tgLop = l; G.open.vip = true;
    const st = document.createElement("style");
    st.textContent = `body.tglop-mo #gvClose{display:none!important}body.tglop-mo #gv .ex-bar{display:none}body.tglop-mo #gv{inset:0!important}`;
    document.head.appendChild(st);
    const go = async () => {
      document.body.classList.add("tglop-mo"); $("#gv").classList.add("open"); document.body.style.overflow = "hidden";
      if (!k) { gvShell(`<div class="gv2-empty">🔑 Phiên trợ giảng đã hết – thầy/cô quay lại App trợ giảng đăng nhập lại nhé.</div>`); return; }
      G.pass = k; G.role = "tg"; G.demo = false; G.loadedAt = new Date(); G.all = []; G.lt = [];
      G.vip.loading = true; renderTgLop();
      await vipLoad(k);
      if (G.view === "home") renderTgLop(); else if (G.view === "vip" && G.vipMa) renderVip(G.vipMa);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(go, 0)); else setTimeout(go, 0);
  })();
})();
/* báo cho trang chính biết file này đã nạp xong */
if (window.__gvResolve) window.__gvResolve();
