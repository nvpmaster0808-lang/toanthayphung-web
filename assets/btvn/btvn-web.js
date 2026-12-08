/* =====================================================================
   PHIẾU BTVN CÁ NHÂN HOÁ – phần web dùng chung (bản 147, 30/11/2026)
   BTVNWEB.chuanBi({post, key?, ma, made}) – hỏi máy chủ (vip_bt_ds / gv_vip_bt_ds); chưa có phiếu thì ghép phiếu
     ngay trên máy từ nguồn dựng sẵn /btvn/<mã nguồn>/ (pdf-lib, chữ và công thức vector), gửi lên máy chủ lưu Drive
     (vip_bt_luu / gv_vip_bt_luu) → { link, linkDa, pdf, trang }. Thầy (có key) ghép thêm ĐÁP ÁN phiếu từ /btvn/<mã đáp án>/.
   BTVNWEB.tt({post, ma, made}) – trạng thái 2 nút BTVN TUẦN TRƯỚC / TUẦN NÀY.
   BTVNWEB.cu({post, ma, made}) – phiếu tuần trước (đã có → link; chưa ghép → ghép luôn).
   BẢN 154 (01/12/2026): em nộp PHẦN CUỐI → máy chủ chốt bộ câu cố định (vip_bt_tt) → tt() NGẦM ghép phiếu + lưu Drive
     ngay trên máy em. Em bấm nút lúc đang ghép ngầm thì dùng chung đúng lần ghép đó (không ghép / lưu hai lần).
   ===================================================================== */
(function () {
  const V = "259", A = "/assets/btvn/", VEND = "/assets/vendor/";
  const nap = src => new Promise((ok, no) => { if (document.querySelector(`script[data-bt="${src}"]`)) return ok(); const s = document.createElement("script"); s.src = src + "?v=" + V; s.dataset.bt = src; s.onload = ok; s.onerror = () => no(new Error("Không tải được " + src)); document.head.appendChild(s); });
  const lay = async (u, kieu) => { const r = await fetch(u + (u.includes("?") ? "&" : "?") + "v=" + V, { cache: "force-cache", credentials: "same-origin" }); if (!r.ok) throw new Error("HTTP " + r.status + " " + u); return kieu === "json" ? r.json() : r.arrayBuffer(); };
  const C = {}; const nho = (k, f) => C[k] || (C[k] = f().catch(e => { delete C[k]; throw e; }));
  async function thuVien() {
    await nho("lib", async () => { if (!window.PDFLib) await nap(VEND + "pdf-lib.min.js"); if (!window.fontkit) await nap(VEND + "fontkit.umd.min.js"); if (!window.BTVN) await nap(A + "btvn.js"); return 1; });
    return nho("chung", async () => {
      const [b, bi, i, r, tpl] = await Promise.all(["termes-bold.ttf", "termes-bolditalic.ttf", "termes-italic.ttf", "termes-regular.ttf", "mau-trang.pdf?v=220"].map(f => lay(A + f)));
      const vui = await lay(A + "vui.json", "json").catch(() => null);   // bản 259: sticker 3D + phông tròn (thiếu thì phiếu vẫn ghép như cũ)
      return { fonts: { b, bi, i, r }, tpl, vui };
    });
  }
  const nguon = token => nho("n" + token, async () => {
    const [map, de, head] = await Promise.all([lay(`/btvn/${token}/map.json`, "json"), lay(`/btvn/${token}/de.pdf`), lay(`/btvn/${token}/head.pdf`)]);
    return { map, de, head };
  });
  const nguonDa = tokenDa => nho("d" + tokenDa, async () => {   // đáp án: thư mục bí mật riêng, chỉ máy chủ trả mã cho thầy
    const [lg, da] = await Promise.all([lay(`/btvn/${tokenDa}/map_lg.json`, "json"), lay(`/btvn/${tokenDa}/dapan.pdf`)]);
    return { lg: lg.lg, da };
  });
  const b64 = u8 => new Promise((ok, no) => { const rd = new FileReader(); rd.onload = () => ok(String(rd.result).split(",")[1] || ""); rd.onerror = no; rd.readAsDataURL(new Blob([u8], { type: "application/pdf" })); });
  async function ghep(j, kieu, nd) {
    const ch = await thuVien(), n = await nguon(j.token);
    let map = n.map, manh = n.de;
    if (kieu === "da") { map = Object.assign({}, n.map, { lg: nd.lg }); manh = nd.da; }
    return window.BTVN.tao({ fonts: ch.fonts, tpl: ch.tpl, manh, head: n.head, map, chon: j.chon, kieu, hs: j.hs, ngay: j.ngay, ten: map.ten || {}, boTen: j.tenBo, vui: ch.vui });
  }
  async function goi(o, body) {
    for (let k = 0; k < 3; k++) {
      try { const j = await o.post(body); if (j && j.busy) { await new Promise(r => setTimeout(r, 2500 * (k + 1))); continue; } return j; }
      catch (e) { if (k === 2) throw e; await new Promise(r => setTimeout(r, 2000 * (k + 1))); }
    }
    return null;
  }
  // bản 154: mỗi mã số + đề chỉ ghép 1 lần trên trang (lần ngầm sau khi nộp và lần em bấm nút dùng chung)
  const DANG = {};
  function chuanBi(o) {
    if (o.key) return chuanBi0(o);
    const k = o.ma + "|" + o.made;
    if (DANG[k]) return DANG[k];
    const pr = chuanBi0(o).then(r => { if (!r || r.error || r.du === false) delete DANG[k]; return r; }, e => { delete DANG[k]; throw e; });
    return (DANG[k] = pr);
  }
  async function chuanBi0(o) {
    const gv = !!o.key, auth = gv ? { key: o.key } : {};
    const j = await goi(o, Object.assign({ a: gv ? "gv_vip_bt_ds" : "vip_bt_ds", ma: o.ma, made: o.made }, auth));
    if (!j || !j.ok) return { error: (j && j.error) || "Máy chủ chưa trả lời", chua: j && j.chua };
    if (j.co) return { link: j.link, linkDa: j.linkDa || "", co: true, bo: j.bo };
    if (!j.du) return { du: false, con: j.con };
    const de = await ghep(j, "de");
    let da = null, loiDa = "";
    if (gv && j.tokenDa) { try { da = await ghep(j, "da", await nguonDa(j.tokenDa)); } catch (e) { loiDa = "Chưa ghép được đáp án phiếu: " + e.message; } }
    const body = Object.assign({ a: gv ? "gv_vip_bt_luu" : "vip_bt_luu", ma: o.ma, made: o.made, ghi: `Điểm ${String(j.diem).replace(".", ",")}${j.gioi ? " · phiếu 9–10" : ""} · ${de.so} bài` }, auth);
    if (!j.coPhieu) body.pdf = await b64(de.pdf);
    if (da) body.pdfDa = await b64(da.pdf);
    const r = await goi(o, body);
    if (!r || !r.ok) return { error: (r && r.error) || "Chưa lưu được phiếu lên máy chủ", pdf: de.pdf };
    return { link: r.link, linkDa: r.linkDa || "", pdf: de.pdf, loiDa, trang: de.trang, gioi: j.gioi, bo: j.bo };
  }
  async function tt(o) {
    const j = await goi(o, { a: "vip_bt_tt", ma: o.ma, made: o.made });
    // bản 154: đã nộp đủ, bộ câu đã chốt nhưng chưa có file → ngầm ghép + lưu phiếu, không hiện gì cho em
    try { if (j && j.ok && j.du && j.co && j.chot && !j.phieu) setTimeout(() => chuanBi({ post: o.post, ma: o.ma, made: o.made }).catch(() => { }), 1200); } catch (e) { }
    return j;
  }
  async function cu(o) {
    const j = await goi(o, { a: "vip_bt_cu", ma: o.ma, made: o.made });
    if (!j || !j.ok) return { error: (j && j.error) || "Máy chủ chưa trả lời" };
    if (j.link) return { link: j.link, ten: j.ten };
    if (j.build) { const r = await chuanBi({ post: o.post, ma: o.ma, made: j.made }); r.ten = j.ten; return r; }
    return { none: true };
  }
  function taiVe(u8, ten) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([u8], { type: "application/pdf" })); a.download = ten; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  const xemLink = link => { const m = String(link || "").match(/\/d\/([-\w]{20,})/); return m ? "https://drive.google.com/file/d/" + m[1] + "/preview" : link; };
  window.BTVNWEB = { chuanBi, tt, cu, taiVe, xemLink };
})();
