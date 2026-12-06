/* Bản 108 (27/11/2026) – "Xem thêm / Thu gọn" cho đoạn mô tả dài trong các ô tin, tài liệu, đề trên toàn web.
   Mô tả dài hơn 4 dòng được thu gọn; bấm "Xem thêm ▾" để đọc đủ, bấm "Thu gọn ▴" để thu lại.
   Tự áp dụng cho cả các ô hiện ra sau (lọc lớp, chuyển tab, tải thêm). */
(function () {
  if (window.__xemThem) return; window.__xemThem = 1;
  var st = document.createElement("style");
  st.textContent = "p.desc.xt-c{display:-webkit-box!important;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden!important;flex:none}" +
    "p.desc.xt-c.xt-o{display:block!important;-webkit-line-clamp:unset!important;overflow:visible!important}" +
    ".xt-btn{align-self:flex-start;background:none;border:0;padding:2px 0 6px;margin:-2px 0 4px;color:#b8860b;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:underline;text-underline-offset:3px}" +
    ".xt-btn:hover{color:#8a6508}.xt-btn:focus-visible{outline:2px solid #d4af37;outline-offset:2px;border-radius:4px}";
  (document.head || document.documentElement).appendChild(st);
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      var p = e.target, b = p.nextElementSibling;
      if (!p.classList.contains("xt-o") && p.scrollHeight <= p.clientHeight + 2 && b && b.classList.contains("xt-btn")) { b.remove(); p.classList.remove("xt-c"); }
    });
  }) : null;
  function prep(p) {
    if (p.dataset.xt) return; p.dataset.xt = "1";
    if ((p.textContent || "").trim().length < 140) return;
    p.classList.add("xt-c");
    var b = document.createElement("button"); b.type = "button"; b.className = "xt-btn"; b.textContent = "Xem thêm ▾"; b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      var o = p.classList.toggle("xt-o"); b.textContent = o ? "Thu gọn ▴" : "Xem thêm ▾"; b.setAttribute("aria-expanded", o ? "true" : "false");
    });
    p.insertAdjacentElement("afterend", b);
    if (io) io.observe(p);
  }
  function scan(r) { if (r.matches && r.matches("p.desc")) prep(r); if (r.querySelectorAll) r.querySelectorAll("p.desc").forEach(prep); }
  function start() {
    scan(document);
    new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); }); })
      .observe(document.body || document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
