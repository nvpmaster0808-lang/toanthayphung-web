/* Khung xem PDF ngay trên trang – toanthayphung.vn (24/11/2026, sửa 25/11/2026 – bản 3; 05/12/2026 – bản 4: bấm được mục lục, liên kết trong PDF) */
(function () {
  if (window.__xemPdf) return; window.__xemPdf = 1;
  var CDN = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/";
  var css = ""
    + ".xp{max-width:980px;margin:20px auto 34px;scroll-margin-top:120px}"
    + ".xp-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 10px}"
    + ".xp-head h2{font-size:21px;color:#0b1f3a;margin:0 8px 0 0;font-family:'Playfair Display',serif}"
    + ".xp-tabs{display:flex;flex-wrap:wrap;gap:6px}"
    + ".xp-tab{border:2px solid #0b1f3a;background:#fff;color:#0b1f3a;border-radius:999px;padding:6px 14px;font-weight:700;font-size:14px;cursor:pointer}"
    + ".xp-tab.on{background:#0b1f3a;color:#f1d27a}"
    + ".xp-frame{position:relative;background:#4a4f55;border:2px solid #d4af37;border-radius:14px;overflow:hidden;box-shadow:0 14px 34px rgba(11,31,58,.18)}"
    + ".xp-bar{display:flex;align-items:center;gap:6px;background:#0b1f3a;color:#fff;padding:8px 10px;font-size:14px}"
    + ".xp-bar button,.xp-bar a,.xp-bar select{background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(212,175,55,.45);border-radius:8px;height:34px;min-width:34px;padding:0 9px;font-size:15px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none}"
    + ".xp-bar button:hover,.xp-bar a:hover{background:rgba(212,175,55,.25)}"
    + ".xp-bar select{padding:0 6px;font-size:14px}.xp-bar select option{color:#0b1f3a}"
    + ".xp-pg{width:46px;height:34px;border-radius:8px;border:1px solid rgba(212,175,55,.6);text-align:center;font-size:15px;background:#fff;color:#0b1f3a}"
    + ".xp-sp{flex:1}.xp-n{white-space:nowrap;color:#f1d27a;font-weight:600}"
    + ".xp-pages{height:min(80vh,1080px);min-height:420px;overflow:auto;padding:14px 10px;-webkit-overflow-scrolling:touch;outline:none}"
    + ".xp-page{margin:0 auto 14px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.4);position:relative}"
    + ".xp-page canvas{display:block;width:100%;height:100%}"
    + ".xp-page .xp-num{position:absolute;right:8px;bottom:6px;font-size:11px;color:#9aa3b2}"
    + ".xp-page .xp-lk{position:absolute;display:block;z-index:2;cursor:pointer;border-radius:2px}.xp-page .xp-lk:hover{background:rgba(212,175,55,.22)}"
    + ".xp-msg{color:#fff;text-align:center;padding:60px 16px;font-size:16px;line-height:1.7}.xp-msg a{color:#f1d27a;font-weight:700}"
    + ".xp-resume{position:absolute;left:50%;transform:translateX(-50%);bottom:16px;z-index:3;background:#d4af37;color:#0b1f3a;border:0;border-radius:999px;padding:9px 18px;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer}"
    + ".xp-dl{display:flex;width:fit-content;align-items:center;gap:10px;margin:18px auto 6px;background:#d93a3a;color:#fff!important;font-weight:800;font-size:19px;letter-spacing:.02em;padding:14px 34px;border-radius:10px;text-decoration:none;box-shadow:0 8px 20px rgba(217,58,58,.3)}"
    + ".xp-dl:hover{background:#c22f2f}"
    + ".xp-note{text-align:center;color:#5b6886;font-size:13.5px;margin:6px 0 0}"
    + ".xp-back-w{max-width:980px;margin:18px auto 4px;text-align:left}.xp-back-w.end{text-align:center;margin:22px auto 4px}"
    + ".xp-back{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(180deg,#5a5f66,#3f4349);color:#fff!important;font-weight:800;font-size:18px;letter-spacing:.03em;text-transform:uppercase;text-decoration:none;padding:12px 22px;border-radius:8px;border:1px solid #2a2d31;box-shadow:0 6px 0 #26292d,0 10px 18px rgba(0,0,0,.28);transform:translateY(0);transition:transform .08s,box-shadow .08s,background .15s;text-shadow:0 1px 0 rgba(0,0,0,.45)}"
    + ".xp-back:hover{background:linear-gradient(180deg,#666b73,#474b52);transform:translateY(-2px);box-shadow:0 8px 0 #26292d,0 14px 22px rgba(0,0,0,.3)}"
    + ".xp-back:active{transform:translateY(5px);box-shadow:0 1px 0 #26292d,0 3px 6px rgba(0,0,0,.25)}"
    + ".xp-back i{font-style:normal;color:#f1d27a;font-size:20px}"
    + ".xp-back small{font-size:12px;font-weight:600;opacity:.8;text-transform:none;letter-spacing:0;display:block}"
    + "@media (max-width:640px){.xp-back{font-size:15.5px;padding:11px 16px}}"
    + ".xp .ad-slot{margin:22px auto}.xp .ad-slot:empty{display:none}"
    + ".xp-frame.xp-full{position:fixed;inset:0;z-index:2147483000;border-radius:0;border:0}.xp-frame.xp-full .xp-pages,.xp-frame:fullscreen .xp-pages{height:calc(100% - 50px)!important;max-height:none}"
    + ".xp-frame:fullscreen{border:0;border-radius:0}"
    + "@media (max-width:640px){.xp-bar{gap:4px;padding:6px}.xp-bar button,.xp-bar a,.xp-bar select{height:32px;min-width:32px;padding:0 6px;font-size:14px}.xp-hide-m{display:none!important}.xp-pages{height:72vh;padding:8px 4px}.xp-dl{font-size:17px;padding:13px 24px}.xp-head h2{font-size:19px}}";

  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* Bấm "File PDF"/"Xem" trên thẻ tài liệu: mở trang tài liệu ngay trên web (không sang Google Drive) */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("[data-view]");
    if (!b || !b.getAttribute("data-view")) return;
    e.preventDefault(); e.stopPropagation();
    location.href = "/tai-lieu/" + b.getAttribute("data-view") + "#xem-pdf";
  }, true);

  function slugNow() {
    var m = location.pathname.match(/^\/tai-lieu\/([^\/?#]+)/); if (m) return decodeURIComponent(m[1]);
    try { return new URLSearchParams(location.search).get("tl") || ""; } catch (e) { return ""; }
  }
  var SLUG = slugNow();
  if (!SLUG) return;

  var DATA = null, BOX = null, scrolled = false, cur = null, pdf = null, token = 0;
  var pagesEl, pgInput, nEl, zoomSel, dlA, barDl, frame;
  var zoom = "fit", base = null, phs = [], io = null, queue = [], busy = false;

  var tries = 0;
  function loadDoc() {
    fetch("/pdf-api/doc?s=" + encodeURIComponent(SLUG) + (tries ? "&t=" + Date.now() : "")).then(function (r) { return r.json(); }).then(function (d) {
      if (!d) return;
      // bài mới đăng: máy chủ chưa kịp có danh sách file -> tự hỏi lại (tối đa 4 lần, cách 20 giây)
      if ((!d.files || !d.files.length) && tries < 4) { tries++; setTimeout(loadDoc, 20000); if (DATA) return; }
      if (DATA && DATA.files.length) return;
      var first = !DATA;
      DATA = d; DATA.files = d.files || [];
      if (!first) { if (BACK && BACK.parentNode) BACK.parentNode.removeChild(BACK); BACK = null; BACKS = null; mount(); return; }
      start();
    }).catch(function () { if (tries < 4) { tries++; setTimeout(loadDoc, 20000); } });
  }
  loadDoc();
  function start() {
    var d = DATA;
    var st = el("style", null, css); document.head.appendChild(st);
    /* 25/11/2026: trang tự dựng lại nội dung (dữ liệu Google Sheet về sau) làm mất khung đọc -> gắn lại NGAY trong cùng nhịp, trước khi trình duyệt vẽ, không dùng requestAnimationFrame (bị treo khi tab ẩn/cửa sổ bị che) */
    new MutationObserver(function () { try { mount(); } catch (e) { } }).observe(document.body, { childList: true, subtree: true });
    setInterval(function () { try { mount(); } catch (e) { } }, 1500);
    mount();
  }

  function fileUrl(f, dl) { return "/pdf-api/file?s=" + encodeURIComponent(SLUG) + "&id=" + encodeURIComponent(f.id) + (dl ? "&dl=1" : ""); }

  function anchor() {
    if ($("#docDetail")) return $("#docDetail .dd");          // trang chủ dạng ứng dụng: chờ khung chi tiết hiện ra
    return $("main section.hero") || null;                    // trang tài liệu dựng sẵn
  }
  /* Nút 3D quay về mục chứa tài liệu (vd "ĐỀ HSG TOÁN 12") */
  var BACK = null, BACKS = null;
  function mucInfo() {
    if (BACKS !== null) return BACKS;
    var lop = String(DATA.lop || ""), keys = null;
    try { keys = window.phanMucTaiLieu && window.phanMucTaiLieu(DATA.ten, DATA.cd || "", DATA.loai || "", lop); } catch (e) { }
    if (!lop) return BACKS = false;
    keys = (keys || []).filter(Boolean);
    var key = keys.filter(function (k) { return /:/.test(k); })[0] || keys[0] || "";
    var name = "";
    try { name = (window.tenMucSGK && window.tenMucSGK(lop, key)) || ""; } catch (e) { }
    if (!name) {
      var ds = (window.MENU_LOP && window.MENU_LOP[lop]) || [], baseK = key.split(":")[0];
      var m = ds.filter(function (x) { return String(x.muc).split(",").indexOf(baseK) >= 0; })[0];
      if (m) {
        name = m.t;
        var sub = (m.sub || m.subTL || []).filter(function (x) { return x.muc === key; })[0];
        if (sub) name = /^Đề/.test(sub.t) ? sub.t : name + " · " + sub.t;
      }
    }
    if (!name) { key = ""; name = "Tài liệu"; }
    name = name.replace(/^Đề HSG\b/, "Đề thi HSG");
    var href = "/?lop=" + encodeURIComponent(lop) + (key ? "&muc=" + encodeURIComponent(key) : "") + "#tai-lieu";
    return BACKS = { href: href, text: (name + " Toán " + lop).toUpperCase() };
  }
  function backBtn(end) {
    var mi = mucInfo(); if (!mi) return null;
    return el("div", { "class": "xp-back-w" + (end ? " end" : "") }, '<a class="xp-back" href="' + esc(mi.href) + '"><i>⟵</i><span>' + esc(mi.text) + (end ? "<small>Xem thêm các tài liệu cùng mục</small>" : "") + "</span></a>");
  }
  function mount() {
    if (BOX ? document.body.contains(BOX) : (BACK && document.body.contains(BACK))) return;
    var a = anchor(); if (!a) return;
    if (!DATA.files.length) {           // không có PDF công khai: vẫn có nút quay về mục
      if (!BACK) BACK = backBtn(false);
      if (BACK) a.parentNode.insertBefore(BACK, a.nextSibling);
      return;
    }
    if (!BOX) build();
    a.parentNode.insertBefore(BOX, a.nextSibling);
    fixButtons(); closeDriveModal();
    if (!cur) open(pick());
    quangCao();
    if (!scrolled && location.hash === "#xem-pdf") { scrolled = true; setTimeout(function () { BOX.scrollIntoView({ block: "start", behavior: "smooth" }); }, 350); }
  }
  /* Ô quảng cáo AdSense trong khung đọc: dùng chung assets/quang-cao.js (tự ẩn khi chưa có mã AdSense) */
  var qcDone = false;
  function quangCao() {
    if (!document.querySelector('script[src*="/assets/quang-cao.js"]')) {
      var s = document.createElement("script"); s.src = "/assets/quang-cao.js?v=81"; s.defer = true;
      s.onload = function () { document.dispatchEvent(new Event("bv:ready")); };
      document.head.appendChild(s); return;
    }
    if (!qcDone) { qcDone = true; setTimeout(function () { document.dispatchEvent(new Event("bv:ready")); }, 50); }
  }
  function pick() {
    var f = DATA.files;
    for (var i = 0; i < f.length; i++) if (/Đáp án/.test(f[i].label)) return f[i];
    return f[0];
  }
  function fixButtons() {
    var list = document.querySelectorAll("#docDetail .dd-s a.btn-gold, main .btns a.btn-gold, main .cta a.btn-gold");
    for (var i = 0; i < list.length; i++) {
      var a = list[i]; if (!/drive\.google|docs\.google/.test(a.getAttribute("href") || "")) continue;
      a.setAttribute("href", "#xem-pdf"); a.removeAttribute("target"); a.removeAttribute("rel");
      a.textContent = "📖 Xem & tải PDF ngay bên dưới";
      a.addEventListener("click", function (e) { e.preventDefault(); BOX.scrollIntoView({ block: "start", behavior: "smooth" }); });
    }
  }
  function closeDriveModal() {
    var m = $("#modal"), f = $("#mFrame");
    if (m && m.classList.contains("open") && f && /google\.com/.test(f.getAttribute("src") || "")) {
      m.classList.remove("open"); f.setAttribute("src", "about:blank"); document.body.style.overflow = "";
    }
  }

  function build() {
    var tabs = DATA.files.map(function (f, i) { return '<button type="button" class="xp-tab" data-i="' + i + '">' + esc(f.label) + "</button>"; }).join("");
    BOX = el("section", { id: "xem-pdf", "class": "xp", "aria-label": "Xem tài liệu PDF" },
      '<div class="ad-slot" data-slot="pdf-top"></div>'
      + '<div class="xp-head"><h2>📖 Đọc ngay trên web</h2><div class="xp-tabs">' + (DATA.files.length > 1 ? tabs : "") + "</div></div>"
      + '<div class="xp-frame"><div class="xp-bar">'
      + '<button type="button" data-a="prev" title="Trang trước" aria-label="Trang trước">↑</button>'
      + '<button type="button" data-a="next" title="Trang sau" aria-label="Trang sau">↓</button>'
      + '<input class="xp-pg" inputmode="numeric" aria-label="Số trang" value="1"><span class="xp-n">/ <b>–</b></span>'
      + '<span class="xp-sp"></span>'
      + '<button type="button" data-a="out" title="Thu nhỏ" aria-label="Thu nhỏ">−</button>'
      + '<select aria-label="Cỡ xem" class="xp-hide-m"><option value="fit">Vừa khung</option><option value="0.75">75%</option><option value="1">100%</option><option value="1.25">125%</option><option value="1.5">150%</option><option value="2">200%</option></select>'
      + '<button type="button" data-a="in" title="Phóng to" aria-label="Phóng to">+</button>'
      + '<button type="button" data-a="print" class="xp-hide-m" title="In" aria-label="In">🖨</button>'
      + '<a data-a="dl" title="Tải về" aria-label="Tải về" download>⬇</a>'
      + '<button type="button" data-a="full" title="Toàn màn hình" aria-label="Toàn màn hình">⛶</button>'
      + '</div><div class="xp-pages" tabindex="0"></div></div>'
      + '<a class="xp-dl" download>📄 TẢI XUỐNG PDF</a>'
      + '<p class="xp-note">Tài liệu miễn phí của Th.S Nguyễn Văn Phùng · Zalo 0365.201.693 · toanthayphung.vn</p>'
      + '<div class="ad-slot" data-slot="pdf-bottom"></div>');
    var b1 = backBtn(false), b2 = backBtn(true);
    if (b1) BOX.insertBefore(b1, $(".xp-head", BOX));
    if (b2) BOX.insertBefore(b2, $('[data-slot="pdf-bottom"]', BOX));
    frame = $(".xp-frame", BOX); pagesEl = $(".xp-pages", BOX); pgInput = $(".xp-pg", BOX); nEl = $(".xp-n b", BOX);
    zoomSel = $("select", BOX); dlA = $('[data-a="dl"]', BOX); barDl = $(".xp-dl", BOX);
    BOX.addEventListener("click", function (e) {
      var t = e.target.closest("[data-i]"); if (t) { open(DATA.files[+t.getAttribute("data-i")]); return; }
      var b = e.target.closest("[data-a]"); if (!b) return;
      var a = b.getAttribute("data-a");
      if (a === "prev") go(curPage() - 1); else if (a === "next") go(curPage() + 1);
      else if (a === "in") setZoom(stepZoom(1)); else if (a === "out") setZoom(stepZoom(-1));
      else if (a === "full") full(); else if (a === "print") printPdf();
    });
    zoomSel.addEventListener("change", function () { setZoom(zoomSel.value); });
    pgInput.addEventListener("change", function () { go(parseInt(pgInput.value, 10) || 1); });
    pgInput.addEventListener("focus", function () { pgInput.select(); });
    var st = 0; pagesEl.addEventListener("scroll", function () { if (st) return; st = setTimeout(function () { st = 0; var p = curPage(); pgInput.value = p; if (cur) store("xp:" + cur.id, p); }, 120); }, { passive: true });
    var rt = 0; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { if (zoom === "fit" && pdf) relayout(); }, 200); });
    document.addEventListener("fullscreenchange", function () { setTimeout(function () { if (pdf) relayout(); }, 100); });
  }

  var LIB = null;
  function lib() {
    if (!LIB) LIB = import("/pdf-api/lib/pdf.min.mjs").then(function (m) { m.GlobalWorkerOptions.workerSrc = "/pdf-api/lib/pdf.worker.min.mjs"; return m; });
    return LIB;
  }
  function msg(h) { pagesEl.innerHTML = '<div class="xp-msg">' + h + "</div>"; }

  function open(f) {
    if (!f) return;
    cur = f; var my = ++token;
    var tb = BOX.querySelectorAll(".xp-tab"); for (var i = 0; i < tb.length; i++) tb[i].classList.toggle("on", DATA.files[i] === f);
    dlA.href = barDl.href = fileUrl(f, 1);
    if (io) io.disconnect(); phs = []; queue = []; base = null; nEl.textContent = "–"; pgInput.value = 1;
    var old = $(".xp-resume", BOX); if (old) old.remove();
    if (pdf) { try { pdf.destroy(); } catch (e) { } pdf = null; }
    msg("⏳ Đang mở tài liệu…");
    lib().then(function (L) {
      return L.getDocument({ url: fileUrl(f), disableRange: true, disableStream: true, cMapUrl: CDN + "cmaps/", cMapPacked: true, standardFontDataUrl: CDN + "standard_fonts/", isEvalSupported: false }).promise;
    }).then(function (doc) {
      if (my !== token) { doc.destroy(); return; }
      pdf = doc; nEl.textContent = doc.numPages;
      return doc.getPage(1).then(function (p) { base = p.getViewport({ scale: 1 }); relayout(); resume(); });
    }).catch(function (err) {
      if (my !== token) return;
      msg("Trình duyệt chưa mở được file này.<br><a href=\"https://drive.google.com/file/d/" + esc(f.id) + "/view\" target=\"_blank\" rel=\"noopener\">Xem bằng Google Drive</a> · <a href=\"" + fileUrl(f, 1) + "\">Tải về máy</a>");
    });
  }
  function resume() {
    var p = parseInt(store("xp:" + cur.id) || "0", 10);
    if (p > 1 && p <= pdf.numPages) {
      var b = el("button", { type: "button", "class": "xp-resume" }, "▶ Đọc tiếp trang " + p);
      b.onclick = function () { go(p); b.remove(); };
      frame.appendChild(b); setTimeout(function () { if (b.parentNode) b.remove(); }, 9000);
    }
  }
  function scale() {
    var w = Math.max(200, pagesEl.clientWidth - 24);
    var fit = w / base.width;
    return zoom === "fit" ? fit : Math.max(0.3, parseFloat(zoom)) * 96 / 72;
  }
  function stepZoom(d) {
    var steps = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
    var now = scale() * 72 / 96, i;
    if (d > 0) { for (i = 0; i < steps.length; i++) if (steps[i] > now + 0.01) return String(steps[i]); return "3"; }
    for (i = steps.length - 1; i >= 0; i--) if (steps[i] < now - 0.01) return String(steps[i]); return "0.5";
  }
  function setZoom(z) {
    zoom = z; var has = false;
    for (var i = 0; i < zoomSel.options.length; i++) if (zoomSel.options[i].value === z) has = true;
    if (!has) { var o = el("option", { value: z }, Math.round(parseFloat(z) * 100) + "%"); zoomSel.appendChild(o); }
    zoomSel.value = z; relayout();
  }
  function relayout() {
    if (!pdf || !base) return;
    var keep = curPage(), s = scale(), w = Math.floor(base.width * s), h = Math.floor(base.height * s);
    if (io) io.disconnect(); queue = [];
    pagesEl.innerHTML = ""; phs = [];
    for (var i = 1; i <= pdf.numPages; i++) {
      var d = el("div", { "class": "xp-page", "data-p": i }, '<span class="xp-num">' + i + "</span>");
      d.style.width = w + "px"; d.style.height = h + "px"; d._s = 0;
      pagesEl.appendChild(d); phs.push(d);
    }
    io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) want(en.target); });
    }, { root: pagesEl, rootMargin: "900px 0px" });
    phs.forEach(function (d) { io.observe(d); });
    if (keep > 1) go(keep, true);
  }
  function want(d) { var s = scale(); if (d._s === s || d._q) return; d._q = 1; queue.push(d); pump(); }
  function pump() {
    if (busy || !queue.length) return;
    var d = queue.shift(), my = token; busy = true;
    var n = +d.getAttribute("data-p"), s = scale();
    pdf.getPage(n).then(function (p) {
      if (my !== token) return;
      var vp = p.getViewport({ scale: s }), dpr = Math.min(window.devicePixelRatio || 1, 2);
      var c = document.createElement("canvas");
      c.width = Math.floor(vp.width * dpr); c.height = Math.floor(vp.height * dpr);
      d.style.width = Math.floor(vp.width) + "px"; d.style.height = Math.floor(vp.height) + "px";
      return p.render({ canvasContext: c.getContext("2d"), viewport: vp, transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : null }).promise.then(function () {
        if (my !== token) return;
        var old = d.querySelector("canvas"); if (old) old.remove();
        d.insertBefore(c, d.firstChild); d._s = s;
        return links(p, vp, d);
      });
    }).catch(function () { }).then(function () { d._q = 0; busy = false; pump(); });
  }
  function links(p, vp, d) {
    var olds = d.querySelectorAll(".xp-lk"); for (var i = 0; i < olds.length; i++) olds[i].remove();
    return p.getAnnotations({ intent: "display" }).then(function (anns) {
      anns.forEach(function (a) {
        if (a.subtype !== "Link" || !a.rect) return;
        var r = vp.convertToViewportRectangle(a.rect);
        var x = Math.min(r[0], r[2]), y = Math.min(r[1], r[3]), w = Math.abs(r[2] - r[0]), h = Math.abs(r[3] - r[1]);
        var lk = el("a", { "class": "xp-lk" });
        lk.style.left = x + "px"; lk.style.top = y + "px"; lk.style.width = w + "px"; lk.style.height = h + "px";
        if (a.url) { lk.href = a.url; lk.target = "_blank"; lk.rel = "noopener"; }
        else if (a.dest) {
          lk.href = "#"; lk.title = "Đến trang";
          lk.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toDest(a.dest); });
        } else return;
        d.appendChild(lk);
      });
    }).catch(function () { });
  }
  function toDest(dest) {
    (typeof dest === "string" ? pdf.getDestination(dest) : Promise.resolve(dest)).then(function (arr) {
      if (!arr || !arr.length) return;
      var ref = arr[0];
      return (typeof ref === "object" ? pdf.getPageIndex(ref) : Promise.resolve(ref)).then(function (i) { go(i + 1); });
    }).catch(function () { });
  }
  function curPage() {
    if (!phs.length) return 1;
    var y = pagesEl.scrollTop + pagesEl.clientHeight / 3;
    for (var i = 0; i < phs.length; i++) if (phs[i].offsetTop + phs[i].offsetHeight > y) return i + 1;
    return phs.length;
  }
  function go(n, quiet) {
    if (!phs.length) return;
    n = Math.max(1, Math.min(phs.length, n));
    pagesEl.scrollTop = phs[n - 1].offsetTop - 10;
    pgInput.value = n;
  }
  function full() {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (frame.classList.contains("xp-full")) { frame.classList.remove("xp-full"); document.body.style.overflow = ""; setTimeout(relayout, 50); return; }
    if (frame.requestFullscreen) { frame.requestFullscreen().catch(function () { fake(); }); } else fake();
    function fake() { frame.classList.add("xp-full"); document.body.style.overflow = "hidden"; setTimeout(relayout, 50); }
  }
  function printPdf() {
    if (!cur) return;
    fetch(fileUrl(cur)).then(function (r) { return r.blob(); }).then(function (b) {
      var u = URL.createObjectURL(new Blob([b], { type: "application/pdf" }));
      var f = el("iframe", { style: "position:fixed;right:0;bottom:0;width:0;height:0;border:0", title: "In" });
      f.onload = function () { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(u, "_blank"); } };
      f.src = u; document.body.appendChild(f);
      setTimeout(function () { f.remove(); URL.revokeObjectURL(u); }, 120000);
    });
  }
})();
