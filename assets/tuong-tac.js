/* =====================================================================
   TƯƠNG TÁC BÀI ĐĂNG (22/11/2026): 👍 Thích · ❤️ Tym · ↗ Chia sẻ (có đếm lượt) · 🔗 Sao chép link · 👁 Lượt xem
   - Số liệu lưu trong Google Sheet của thầy (tab "Tuong tac") qua Apps Script – KHÔNG tốn credits Netlify.
   - Trang chi tiết tài liệu (/tai-lieu/…) và bài viết (/bai-viết/…): thanh tương tác hiện dưới nút "Xem tài liệu" / dòng tác giả.
   - Thẻ tài liệu, thẻ đề online trên trang chủ: dòng nhỏ 👁 👍 ❤️ + nút Chia sẻ (nút 🔗 sao chép link giữ nguyên).
   - Luôn hiện số lượt xem, thích, tym, chia sẻ (chưa cài Apps Script TuongTac.gs thì số chỉ là 0 / số trên máy em).
   ===================================================================== */
(function () {
  if (window.__TT) return; window.__TT = 1;
  const API = ((window.CAU_HINH && window.CAU_HINH.LINK_APPS_SCRIPT) || "https://script.google.com/macros/s/AKfycbzdZxYVjfmJ23RgHkxqKGISIrNpRSdiq7gpGeULKcvzTYle3wnHI21fTro0_KAQGJnO/exec").trim();
  const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del(k) { try { localStorage.removeItem(k); } catch (e) {} } };
  const SS = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = n => Number(n || 0).toLocaleString("vi-VN");
  let M = null, ON = null; // M: { "tl:slug": [xem, thich, tym] } ; ON: máy chủ đã có chức năng tương tác

  /* ---------- gọi máy chủ (Apps Script) ---------- */
  async function api(q) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 12000);
    try {
      const r = await fetch(API + (API.includes("?") ? "&" : "?") + q, { signal: c.signal });
      const j = await r.json(); if (!j || !j.tt) { ON = false; return null; }
      ON = true; return j;
    } catch (e) { return null; } finally { clearTimeout(t); }
  }
  function nhan(k, j) { if (!j || !j.k) return; M = M || {}; M[j.k] = [j.xem || 0, j.thich || 0, j.tym || 0, j.chiase || 0]; capNhat(j.k); }
  async function taiTatCa() {
    if (M) return;
    const c = SS.get("tt_all"); if (c) { try { const o = JSON.parse(c); if (Date.now() - o.t < 5 * 60e3) { M = o.m; ON = true; veLai(); return; } } catch (e) {} }
    const j = await api("tt=tatca"); if (j && j.m) { M = j.m; SS.set("tt_all", JSON.stringify({ t: Date.now(), m: M })); }
    veLai();
  }

  /* ---------- giao diện ---------- */
  const css = `
.tt-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 4px}
.tt-bar button{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #d9cfb4;background:#fff;color:#0b1f3a;border-radius:999px;padding:7px 14px;font:inherit;font-size:14px;font-weight:600;cursor:pointer;line-height:1.2;transition:transform .12s,background .15s,border-color .15s}
.tt-bar button:hover{border-color:#d4af37;background:#fffaf0}
.tt-bar button:active{transform:scale(.94)}
.tt-bar button b{font-weight:700;color:#a8841f}
.tt-bar button.on[data-tt="thich"]{background:#e8f0ff;border-color:#2f6fe0;color:#1d4fb8}
.tt-bar button.on[data-tt="thich"] b{color:#1d4fb8}
.tt-bar button.on[data-tt="tym"]{background:#ffe9ee;border-color:#e0245e;color:#c2185b}
.tt-bar button.on[data-tt="tym"] b{color:#c2185b}
.tt-bar .tt-v{display:inline-flex;align-items:center;gap:5px;font-size:14px;font-weight:600;color:#465065;background:#fff;border:1.5px solid #e8e1cf;border-radius:999px;padding:7px 14px;line-height:1.2}
.tt-bar .tt-v b{color:#0b1f3a}
.tt-mini span{display:inline-flex;align-items:center;gap:4px}
.tt-mini{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:10px;font-size:13px;color:#465065}
.tt-mini button{border:0;background:none;padding:2px 0;font:inherit;font-size:13px;color:#465065;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
.tt-mini button:hover{color:#0b1f3a}
.tt-mini button.on[data-tt="thich"]{color:#1d4fb8;font-weight:700}
.tt-mini button.on[data-tt="tym"]{color:#c2185b;font-weight:700}
.tt-mini .tt-sh{margin-left:auto;color:#a8841f;font-weight:600}
.tt-n:empty{display:none}
.tt-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0b1f3a;color:#fff;padding:10px 18px;border-radius:999px;font-size:14px;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:0;transition:opacity .2s;pointer-events:none}
.tt-toast.show{opacity:1}
@media (max-width:480px){.tt-bar button{padding:7px 11px;font-size:13.5px}}`;
  function themCss() { if (document.getElementById("tt-css")) return; const s = document.createElement("style"); s.id = "tt-css"; s.textContent = css; document.head.appendChild(s); }
  function toast(t) { let el = document.querySelector(".tt-toast"); if (!el) { el = document.createElement("div"); el.className = "tt-toast"; document.body.appendChild(el); } el.textContent = t; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2200); }
  const so = (k, i) => fmt((M && M[k] && M[k][i]) || 0);
  const on = (k, a) => LS.get("tt_" + a + "_" + k) === "1";
  function urlCua(k) {
    const [loai, sl] = [k.slice(0, 2), k.slice(3)];
    return location.origin + (loai === "tl" ? "/tai-lieu/" + sl : loai === "bv" ? "/bai-viet/" + sl + "/" : "/luyen-de/" + sl);
  }
  function thanh(k, t) {
    return `<div class="tt-bar" data-tt-k="${esc(k)}" data-tt-t="${esc(t)}">
      <button type="button" data-tt="thich" class="${on(k, "thich") ? "on" : ""}" aria-label="Thích bài này">👍 Thích <b class="tt-n" data-i="1">${so(k, 1)}</b></button>
      <button type="button" data-tt="tym" class="${on(k, "tym") ? "on" : ""}" aria-label="Thả tim bài này">❤️ Tym <b class="tt-n" data-i="2">${so(k, 2)}</b></button>
      <button type="button" data-tt="share" aria-label="Chia sẻ">↗ Chia sẻ <b class="tt-n" data-i="3">${so(k, 3)}</b></button>
      <button type="button" data-tt="copy" aria-label="Sao chép link">🔗 Sao chép link</button>
      <span class="tt-v">👁 <b class="tt-n" data-i="0">${so(k, 0)}</b> lượt xem</span></div>`;
  }
  function mini(k) {
    return `<span title="Lượt xem">👁 <b class="tt-n" data-i="0">${so(k, 0)}</b></span>
      <button type="button" data-tt="thich" class="${on(k, "thich") ? "on" : ""}" title="Thích">👍 <b class="tt-n" data-i="1">${so(k, 1)}</b></button>
      <button type="button" data-tt="tym" class="${on(k, "tym") ? "on" : ""}" title="Thả tim">❤️ <b class="tt-n" data-i="2">${so(k, 2)}</b></button>
      <span title="Lượt chia sẻ">↗ <b class="tt-n" data-i="3">${so(k, 3)}</b></span>`;
  }
  function capNhat(k) {
    document.querySelectorAll(`[data-tt-k="${CSS.escape(k)}"]`).forEach(box => {
      box.querySelectorAll(".tt-n").forEach(b => { b.textContent = so(k, +b.dataset.i); });
      box.querySelectorAll('[data-tt="thich"]').forEach(b => b.classList.toggle("on", on(k, "thich")));
      box.querySelectorAll('[data-tt="tym"]').forEach(b => b.classList.toggle("on", on(k, "tym")));
    });
  }
  function veLai() { document.querySelectorAll("[data-tt-k]").forEach(box => capNhat(box.dataset.ttK)); }

  /* ---------- trang chi tiết: tự gắn thanh tương tác ---------- */
  function trangHienTai() {
    const p = location.pathname;
    let m = p.match(/^\/tai-lieu\/([^\/?#]+?)(?:\.html|\/index\.html|\/)?$/);
    if (m && m[1] !== "chi-tiet") return "tl:" + decodeURIComponent(m[1]);
    if (m && m[1] === "chi-tiet") { const q = new URLSearchParams(location.search).get("tl"); if (q) return "tl:" + q; }
    m = p.match(/^\/bai-viet\/([^\/?#]+?)(?:\/index\.html|\/)?$/);
    if (m && m[1] !== "xem.html" && m[1] !== "index.html") return "bv:" + decodeURIComponent(m[1]);
    if (/^\/bai-viet\/xem(\.html)?$/.test(p)) { const q = new URLSearchParams(location.search).get("bv") || new URLSearchParams(location.search).get("slug"); if (q) return "bv:" + q; }
    return "";
  }
  const KEY = trangHienTai();
  function ganTrang() {
    if (!KEY || document.querySelector(".tt-bar")) return false;
    const main = document.querySelector("main") || document.body;
    const dich = KEY.startsWith("tl:") ? main.querySelector(".hero .btns, .btns") : main.querySelector(".meta");
    if (!dich) return false;
    const h1 = main.querySelector("h1");
    dich.insertAdjacentHTML("afterend", thanh(KEY, h1 ? h1.textContent.trim() : document.title));
    return true;
  }
  /* ---------- thẻ trên trang chủ: <div class="tt-mini" data-tt-k="tl:slug" data-tt-t="tên"></div> ---------- */
  function ganThe() { const ds = document.querySelectorAll(".tt-mini[data-tt-k]:empty"); ds.forEach(box => { box.innerHTML = mini(box.dataset.ttK); }); if (ds.length && !M && !dangTai) { dangTai = true; taiTatCa(); } }
  let dangTai = false;

  async function demXem(k, t) {
    const c = "tt_v_" + k; if (SS.get(c)) return false; SS.set(c, "1");
    const j = await api("tt=xem&k=" + encodeURIComponent(k) + "&t=" + encodeURIComponent((t || "").slice(0, 150))); nhan(k, j); return !!j;
  }

  // Lượt chia sẻ: bấm Chia sẻ hoặc Sao chép link – mỗi máy tính 1 lượt / bài / phiên
  async function demChiaSe(k, t) {
    const c = "tt_s_" + k; if (SS.get(c)) return; SS.set(c, "1");
    M = M || {}; const r = M[k] || [0, 0, 0, 0]; r[3] = (r[3] || 0) + 1; M[k] = r; capNhat(k);
    const j = await api("tt=chiase&k=" + encodeURIComponent(k) + "&t=" + encodeURIComponent((t || "").slice(0, 150))); nhan(k, j);
  }
  /* ---------- bấm nút ---------- */
  document.addEventListener("click", async ev => {
    // mở tài liệu / làm đề từ thẻ: tính 1 lượt xem
    const v = ev.target.closest("[data-view],[data-exam]");
    if (v) { const art = v.closest("article"); const box = art && art.querySelector("[data-tt-k]"); if (box) demXem(box.dataset.ttK, box.dataset.ttT); }
    const b = ev.target.closest("[data-tt]"); if (!b) return;
    const box = b.closest("[data-tt-k]"); if (!box) return;
    ev.preventDefault(); ev.stopPropagation();
    const k = box.dataset.ttK, t = box.dataset.ttT || document.title, a = b.dataset.tt, url = urlCua(k);
    if (a === "copy") { try { await navigator.clipboard.writeText(url); toast("✔ Đã sao chép link"); } catch (e) { prompt("Sao chép link:", url); } demChiaSe(k, t); return; }
    if (a === "share") {
      if (navigator.share) { try { await navigator.share({ title: t, text: t + " – Toán Thầy Phùng", url }); demChiaSe(k, t); } catch (e) {} }
      else { window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url), "_blank", "noopener,width=640,height=560"); demChiaSe(k, t); }
      return;
    }
    if (a === "thich" || a === "tym") {
      const key = "tt_" + a + "_" + k, da = LS.get(key) === "1", d = da ? -1 : 1;
      if (da) LS.del(key); else LS.set(key, "1");
      M = M || {}; const r = M[k] || [0, 0, 0, 0], i = a === "thich" ? 1 : 2; r[i] = Math.max(0, (r[i] || 0) + d); M[k] = r; capNhat(k);
      if (!da) toast(a === "thich" ? "👍 Cảm ơn em đã thích!" : "❤️ Cảm ơn em đã thả tim!");
      if (b.animate) b.animate([{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 260 });
      const j = await api("tt=" + a + "&d=" + d + "&k=" + encodeURIComponent(k) + "&t=" + encodeURIComponent(t.slice(0, 150)));
      if (j) { nhan(k, j); try { const c = JSON.parse(SS.get("tt_all") || "null"); if (c && c.m) { c.m[k] = M[k]; SS.set("tt_all", JSON.stringify(c)); } } catch (e) {} }
    }
  }, true);

  /* ---------- khởi động ---------- */
  function chay() {
    themCss();
    let daGan = ganTrang(); ganThe();
    const ob = new MutationObserver(() => { if (KEY && !document.querySelector(".tt-bar")) { if (ganTrang()) veLai(); } if (document.querySelector(".tt-mini[data-tt-k]:empty")) { ganThe(); } });
    ob.observe(document.body, { childList: true, subtree: true });
    if (KEY) { const h1 = document.querySelector("main h1"); demXem(KEY, h1 ? h1.textContent.trim() : document.title).then(ok => { if (!ok && !M) taiTatCa(); }); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chay); else chay();
})();
