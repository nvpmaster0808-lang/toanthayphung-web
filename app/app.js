/*KHO-MA-HOA*/const KHO_K = "BmLRD5meGZwBQJvmJESg+ICFObH8rmJFKX5yjW1vhcU=", KHO_M = {"bank1":"d/1aacd252c5afa3d82849.bin","bank10":"d/834eb9931fd616d0c99e.bin","bank11":"d/0b065464b1d4a22287c0.bin","bank11_1":"d/07c20de9c4e618cafb5c.bin","bank11_2":"d/948a7fd19e59e1024472.bin","bank11_3":"d/ff56cbbdb6f84c2ead2d.bin","bank12":"d/0f75e61d97da6a9a57ad.bin","bank12_1":"d/a8aaa8b61fb294757667.bin","bank12_2":"d/fabef0dcb88986c2b356.bin","bank12_3":"d/b3b707bd72af1a5fcb53.bin","bank12_4":"d/9a4a25a071cd0b84c4f1.bin","bank2":"d/1aacd252c5afa3d82849.bin","bank3":"d/1aacd252c5afa3d82849.bin","bank4":"d/f71240b44b4689f39a87.bin","bank5":"d/1aacd252c5afa3d82849.bin","bank6":"d/34ca85fc6d70950991e8.bin","bank7":"d/fd08d09467b078f7638a.bin","bank8":"d/5129134eabc61bb36edb.bin","bank9":"d/eb4ad4e10aa2df12463e.bin","d10":"d/bc20360af8b978679e9c.bin","dang":"d/817a24839204be86f3dd.bin","hg10":"d/ca5d8d34c2caeb98aea6.bin","hg11":"d/1d7b2c52db88e3ae3880.bin","hg12":"d/8a9248ceed5001265e66.bin","hg4":"d/a3555411660504f88bf2.bin","hg6":"d/0e0e63c76c9da53bb2ed.bin","hg7":"d/e0880e69bee684fd2ea5.bin","hg8":"d/b1e379773f0eabf76ce3.bin","hg9":"d/a75974e1c578ced41dc5.bin","hinh1":"d/d4df2573c59814ebacb0.bin","hinh10":"d/9dc8f498f36bea878bc2.bin","hinh11":"d/39defee7a59ec6aa8ddc.bin","hinh11_1":"d/c8c5021b20b0b8431d90.bin","hinh11_2":"d/9136feb429a615918774.bin","hinh11_3":"d/d0d0854bf0df0e0375d1.bin","hinh12":"d/0e528e9a11858abab61c.bin","hinh12_1":"d/742d3a41a75d5670c29d.bin","hinh12_2":"d/30ddf9e10bc201fa9f33.bin","hinh12_3":"d/10c75181ec5af2e038c2.bin","hinh12_4":"d/e73dbae3cbbdfb35bd93.bin","hinh12_5":"d/6b06d6209f882e70b093.bin","hinh12_6":"d/06e7b7178152716710f1.bin","hinh2":"d/d4df2573c59814ebacb0.bin","hinh3":"d/d4df2573c59814ebacb0.bin","hinh4":"d/c4d6f771c3c7767e0e71.bin","hinh5":"d/d4df2573c59814ebacb0.bin","hinh6":"d/a1354d3b7348cc126900.bin","hinh7":"d/676ae73e56518bbd6e43.bin","hinh8":"d/98439666019e52c7ba9b.bin","hinh9":"d/8a8984830a9c0f27e75f.bin","lt":"d/5762e6b5bc264a2b40fe.bin"};/*KHO-MA-HOA-HET*/
/*DATA-VER*/ // Bản 139: file dữ liệu .json gọi kèm số phiên bản của app.js (?v=…) để mỗi bản mới trình duyệt tải lại kho, dạng toán (không dùng bản nhớ cũ)
const DV = (() => { try { return new URL(document.currentScript.src).searchParams.get('v') || String(Date.now()); } catch (e) { return String(Date.now()); } })();
// Bản 143–144: file dữ liệu lớn có thể tách nhiều phần (bank12_1.json, hinh12_1.json…); file chính khi đó chỉ ghi {"__parts": n}
/* Bản 154 (30/11/2026) – CHỐNG CÀO KHO: file dữ liệu (bank, hinh, hg, dang, lt) không còn nằm trần ở /app/bank9.json…
   mà được nén + mã hoá thành app/d/<mã>.bin (công cụ _cong_cu/ma_hoa_kho_app.py). getJ đọc file .json nếu còn
   (bản dựng chưa mã hoá vẫn chạy), không có thì tải file .bin và giải mã ngay trên máy (WebCrypto + DecompressionStream). */
const KHO_MASK = 'ToanThayPhung-0365201693-BGO-KNTT';
let KHO_KEY = null;
function khoKey() {
  if (!KHO_KEY) {
    const b = Uint8Array.from(atob(KHO_K), c => c.charCodeAt(0)).map((x, i) => x ^ KHO_MASK.charCodeAt(i % KHO_MASK.length));
    KHO_KEY = crypto.subtle.importKey('raw', b, 'AES-GCM', false, ['decrypt']);
  }
  return KHO_KEY;
}
async function getJ(n) {
  const p = typeof KHO_M !== 'undefined' && KHO_M[n];
  if (!p) return fetch(n + '.json?v=' + DV).then(r => r.json());
  try { const r = await fetch(n + '.json?v=' + DV); if (r.ok && /json/i.test(r.headers.get('content-type') || '')) return await r.json(); } catch (e) { }
  const buf = await fetch(p).then(r => { if (!r.ok) throw new Error('Không tải được dữ liệu ' + n + ' (' + r.status + ')'); return r.arrayBuffer(); });
  if (typeof DecompressionStream === 'undefined') { alert('Trình duyệt này đã cũ, chưa mở được kho câu hỏi. Thầy cô cập nhật Chrome / Safari / Edge rồi mở lại App nhé.'); throw new Error('no DecompressionStream'); }
  const dec = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(buf, 0, 12) }, await khoKey(), new Uint8Array(buf, 12));
  return JSON.parse(await new Response(new Blob([dec]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}
async function getJP(n) {
  const j = await getJ(n);
  if (!j || typeof j.__parts !== 'number') return j;
  const ps = await Promise.all(Array.from({ length: j.__parts }, (_, i) => getJ(n + '_' + (i + 1))));
  return Array.isArray(ps[0]) ? [].concat(...ps) : Object.assign({}, ...ps);
}
/* =====================================================================
   APP GIÁO VIÊN – Toán Thầy Phùng (bản thử nghiệm 27/11/2026)
   Kho đề & tài liệu · Xuất đề theo ma trận · Banner giáo viên tự điền
   Dữ liệu: kho.json (tài liệu + đề online trên web), bank12.json (câu hỏi lớp 12 có lời giải)
   ===================================================================== */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kd = s => String(s ?? '').replace(/[đĐ]/g, 'd').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\bky\b/g, 'ki');
const LA = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const store = { get(k, d) { try { const v = localStorage.getItem('gvapp_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('gvapp_' + k, JSON.stringify(v)); } catch (e) {} } };
/* Nhớ mọi ô nhập của thầy cô (Xuất đề, Lý thuyết + BTVN, Giáo án): mở lại app vẫn còn, chỉ đổi khi thầy cô tự sửa */
const FORM_SKIP = new Set(['gngay', 'q', 'gbai', 'dtch', 'sbma', 'sbfile', 'gtiet']);   // gtiet: mở lại app luôn về số tiết mặc định theo SGK (bản 195)
let FORM = store.get('form', {});
function saveField(el) {
  if (!el || !el.id || FORM_SKIP.has(el.id) || el.type === 'file' || el.type === 'search') return;
  if (!el.closest('#xuat,#lt,#ga,#cd,#sach')) return;
  if (el.id === 'ltten') FORM.ltten = el.dataset.edit ? el.value : null;
  else FORM[el.id] = el.type === 'checkbox' ? el.checked : el.value;
  store.set('form', FORM);
}
function restoreForm(root) {
  root.querySelectorAll('input[id],textarea[id],select[id]').forEach(el => {
    if (!(el.id in FORM) || FORM[el.id] === null || FORM_SKIP.has(el.id)) return;
    if (el.type === 'checkbox') el.checked = !!FORM[el.id];
    else { el.value = FORM[el.id]; if (el.id === 'ltten') el.dataset.edit = '1'; }
  });
}
document.addEventListener('input', e => saveField(e.target));
document.addEventListener('change', e => saveField(e.target));
const toast = (m, ms = 4200) => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => t.hidden = true, ms); };
const inFrame = (() => { try { return window.top !== window; } catch (e) { return true; } })();

/* ---------- Lưu file: trong Claude dùng quyền "downloads", trên web thật dùng thẻ <a download> ---------- */
let DL = null;
(async () => { try { if (window.claude && window.claude.use) DL = await window.claude.use('downloads'); } catch (e) { DL = null; } })();
/* LỊCH SỬ CÂU ĐÃ XUẤT (lưu trên máy, theo mã câu): lần tạo sau ưu tiên câu CHƯA từng xuất; chỉ khi kho hết câu mới
   quay vòng, lấy câu đã xuất lâu nhất trước. Câu được ghi vào lịch sử khi thầy cô TẢI file (Word/PDF/zip) của lần tạo đó. */
const HIST = (() => { const h = store.get('hist', {}); return h && typeof h === 'object' && !Array.isArray(h) ? h : {}; })();
const hT = q => (q && HIST[q.ma]) || 0;
const freshSort = arr => shuffle(arr).sort((a, b) => hT(a) - hT(b));       // chưa xuất trước, rồi đến câu xuất lâu nhất
const PEND = {};                                                              // màn hình → mã câu của lần tạo đang xem
function histPend(view, qs) { PEND[view] = [...new Set(qs.filter(Boolean).map(q => q.ma).filter(Boolean))]; }
function histCommit() { const ids = PEND[location.hash.slice(1) || 'xuat']; if (!ids || !ids.length) return; const t = Date.now(); ids.forEach(m => { HIST[m] = t; }); store.set('hist', HIST); drawHist(); }
function drawHist() {
  const el = document.getElementById('histsum'); if (!el) return; const c = {};
  Object.keys(HIST).forEach(m => { const L = (m.match(/^L(\d+)-/) || [])[1] || '?'; c[L] = (c[L] || 0) + 1; });
  const tot = Object.keys(HIST).length;
  el.textContent = tot ? `Đã xuất ${tot.toLocaleString('vi')} câu (${Object.keys(c).sort((a, b) => a - b).map(L => `Toán ${L}: ${c[L].toLocaleString('vi')}`).join(' · ')}). Lần tạo sau app tự lấy câu khác.` : 'Chưa xuất câu nào trên máy này.';
}
async function saveFile(name, blob) {
  if (window.DUNGTHU && !window.DUNGTHU.allow()) return; // dùng thử: hết lượt / chưa đăng nhập thì không tải
  if (DL) {
    try { await DL.save({ filename: name, data: blob }); toast('Đã lưu ' + name); histCommit(); window.DUNGTHU && window.DUNGTHU.used('Tải ' + name); tlSauTai(); }
    catch (e) { toast(e && e.code === 'declined' ? 'Đã huỷ tải file.' : 'Không lưu được file (' + (e && e.code || 'lỗi') + ').'); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  histCommit();
  window.DUNGTHU && window.DUNGTHU.used('Tải ' + name);
  tlSauTai();                                                                  // bản 236: tự lưu vào 📁 Tài liệu đã tạo
}

/* ---------- Điều hướng ---------- */
/*ADMIN-156*/ const ADMIN_GM = 'nvpmaster0808@gmail.com';   // mục "Kho đề & tài liệu" chỉ hiện trên tài khoản thầy
const laAdmin = () => { const t = store.get('tv', {}); return !!(t && t.tv && t.tk && String(t.email || '').trim().toLowerCase() === ADMIN_GM); };
if (laAdmin()) $('#navkho').hidden = false;
const VIEWS = (laAdmin() ? ['kho'] : []).concat(['xuat', 'up', 'dt', 'lt', 'cd', 'ga', 'sach', 'tl', 'gv']);   // bản 311: + Tạo sách
let XSX = null, UXS = null;   // bản 301: trạng thái thẻ Xuất đề / thẻ Dành riêng cho Thầy/cô
const INITP = {}, initOnce = (k, f) => INITP[k] || (INITP[k] = f());   // bản 236: nhớ lời hứa khởi tạo từng thẻ (mở lại tài liệu cần chờ thẻ dựng xong)
function show(v) {
  if (!VIEWS.includes(v)) v = VIEWS[0];
  VIEWS.forEach(x => { $('#' + x).hidden = x !== v; }); if (!VIEWS.includes('kho')) $('#kho').hidden = true;
  $$('#nav button').forEach(b => b.setAttribute('aria-current', b.dataset.v === v));
  if (location.hash.slice(1) !== v) history.replaceState(null, '', '#' + v);
  if (v === 'up') { if (XS && !XS.up) XSX = XS; if (UXS) XS = UXS; initOnce('up', () => window.__upInit && window.__upInit()); }
  else if (XS && XS.up) XS = XSX;
  if (v === 'xuat') initOnce('xuat', initXuat);
  if (v === 'dt') initDT();
  if (v === 'gv') fillGV();
  if (v === 'lt') initOnce('lt', initLT);
  if (v === 'ga') initOnce('ga', initGA);
  if (v === 'cd') initOnce('cd', initCD);
  if (v === 'sach') initOnce('sach', initSach);
  if (v === 'tl') tlMo();
  if (v === 'gv') drawHist();
  window.scrollTo(0, 0);
}
$('#nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.v); });
$('#gvchip').addEventListener('click', () => show('gv'));
window.addEventListener('hashchange', () => show(location.hash.slice(1)));
// bản 157: trình duyệt tự cuộn tới #xuat/#lt… (id của thẻ) khi trang tải xong → đưa về đầu trang để thấy thanh tài khoản
addEventListener('load', () => setTimeout(() => { if (scrollY > 0 && scrollY < 400) window.scrollTo(0, 0); }, 60));

/* =====================================================================
   1. THÔNG TIN GIÁO VIÊN + BANNER HOÀNG GIA (vẽ bằng canvas)
   ===================================================================== */
const GV0 = { ten: 'Nguyễn Văn A', cd: 'GIÁO VIÊN TOÁN', dv: '', sdt: '0900.000.000', kh: 'Tận tâm ✦ Uy tín ✦ Chất lượng', nut: 'ĐĂNG KÝ HỌC ONLINE + OFFLINE', anh: '', logo: '' };
let GV = Object.assign({}, GV0, store.get('gv', {}));
// Bản 220: tài khoản của thầy Phùng tự nhận ảnh chân dung mới + logo Toán Thầy Phùng (chỉ một lần; sau đó thầy đổi tuỳ ý)
(async () => { try {
  if (store.get('gv_anh220') || !/nguy[eễ]n\s+v[aă]n\s+ph[uù]ng/i.test(GV.ten)) return;
  const durl = u => fetch(u).then(r => r.blob()).then(b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }));
  GV.anh = await durl('/assets/thay-phung-2.jpg'); if (!GV.logo) GV.logo = await durl('/assets/logo-toan-thay-phung.jpg');
  store.set('gv', GV); store.set('gv_anh220', 1); renderBanners();
} catch (e) {} })();
const GOLD = ['#B8902A', '#F6E08F', '#C9A227', '#F1D57A', '#A9821F'];
function goldGrad(ctx, x0, y0, x1, y1) { const g = ctx.createLinearGradient(x0, y0, x1, y1); GOLD.forEach((c, i) => g.addColorStop(i / (GOLD.length - 1), c)); return g; }
function navyBg(ctx, W, H) {
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#08173A'); g.addColorStop(.5, '#14306B'); g.addColorStop(1, '#08173A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = 'rgba(201,162,39,.07)'; ctx.lineWidth = 2;
  for (let x = -H; x < W; x += 22) { ctx.beginPath(); ctx.moveTo(x, H); ctx.lineTo(x + H, 0); ctx.stroke(); }
  ctx.restore();
}
// === MẪU HOÀNG GIA THỰC CHIẾN (bản 220, 05/12/2026): banner mỏng tràn mép trái – phải ===
// Đầu trang cao 1,0 cm, chân trang 0,75 cm; vẽ theo chiều rộng canvas nên dùng được cho trang dọc (21 cm) và ngang (29,7 cm).
let photoImg = null, logoImg = null;
function loadImg(src) { return new Promise(r => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; }); }
async function loadPhoto() { photoImg = await loadImg(GV.anh); logoImg = await loadImg(GV.logo); }
function initials(t) { const w = String(t).replace(/^(th\.?s|ts|cn|pgs|gs)\.?\s+/i, '').trim().split(/\s+/); return ((w[w.length - 2] || '')[0] || '') + ((w[w.length - 1] || '')[0] || ''); }
const CHAMP = ['#D9B45A', '#EAD08E', '#F6E7BC', '#EAD08E', '#D9B45A'];
function tcNen(ctx, W, H, u, diagW) {
  const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#0F2557'); g.addColorStop(.38, '#1F3864'); g.addColorStop(.6, '#24467E'); g.addColorStop(1, '#0F2557');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.045)'; for (let y = 0; y < H; y += 9) ctx.fillRect(0, y, W, 1.5);            // sọc ngang mảnh
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, diagW, H); ctx.clip();                                              // sọc chéo mờ bên trái
  for (let x = -H; x < diagW + H; x += 26) { const a = Math.max(0, 0.12 * (1 - x / diagW)); ctx.strokeStyle = `rgba(233,196,106,${a})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, H); ctx.lineTo(x + H * 0.47, 0); ctx.stroke(); }
  ctx.restore();
}
function tcTam(ctx, x0, W, H, slant) {                                                                            // tấm vàng champagne xiên
  const g = ctx.createLinearGradient(x0, 0, W, 0); CHAMP.forEach((c, i) => g.addColorStop(i / (CHAMP.length - 1), c));
  ctx.beginPath(); ctx.moveTo(x0 + slant, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(x0, H); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.10)'; for (let y = 0; y < H; y += 10) ctx.fillRect(x0, y, W - x0, 2); ctx.restore();
}
function tcVet(ctx, x, H, ws) {                                                                                   // vệt tốc độ chéo
  const cols = ['rgba(233,196,106,.85)', 'rgba(255,255,255,.55)', 'rgba(233,196,106,.95)'], dx = H * 0.53;
  let p = x; ws.forEach((w, i) => { ctx.beginPath(); ctx.moveTo(p, H + 10); ctx.lineTo(p + dx, -10); ctx.lineTo(p + dx + w, -10); ctx.lineTo(p + w, H + 10); ctx.closePath(); ctx.fillStyle = cols[i]; ctx.fill(); p += w + (i ? 14 : 18); });
}
function tcVien(ctx, W, y, top) {                                                                                 // viền vàng (dày + mảnh)
  const g = ctx.createLinearGradient(0, 0, W, 0); ['#A87B0A', '#E9C46A', '#C9A227', '#E9C46A', '#A87B0A'].forEach((c, i) => g.addColorStop(i / 4, c));
  ctx.fillStyle = g; ctx.fillRect(0, top ? 0 : y - 4, W, 4); ctx.fillStyle = 'rgba(233,196,106,.65)'; ctx.fillRect(0, top ? 7 : y - 8.5, W, 1.5);
}
function fitFont(ctx, text, font, size, maxW) { let s = size; ctx.font = font.replace('#', s); while (ctx.measureText(text).width > maxW && s > 12) { s -= 1; ctx.font = font.replace('#', s); } return s; }
function drawHeader(cv) {
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height, u = H;                                            // u = 1 cm
  tcNen(ctx, W, H, u, 9 * u);
  const xP = W - 8.7 * u;
  const bars = [.22, .36, .5, .64, .8, .96], bx0 = xP - 1.78 * u;                                                 // cột tăng trưởng
  bars.forEach((h, i) => { const bh = (H - 12) * h, x = bx0 + i * 16; const g = ctx.createLinearGradient(0, H, 0, H - bh); g.addColorStop(0, 'rgba(233,196,106,.55)'); g.addColorStop(1, 'rgba(233,196,106,.08)'); ctx.fillStyle = g; ctx.fillRect(x, H - 4 - bh, 9, bh); });
  tcVet(ctx, xP - 0.72 * u, H, [7, 4, 10]);
  tcTam(ctx, xP, W, H, 0.5 * u);
  tcVien(ctx, W, H, false);
  // Logo (khung vuông bo góc viền vàng) – có logo mới vẽ
  let tx = 0.6 * u; const ls = 0.8 * u, lx = 0.6 * u, ly = 0.08 * u;
  if (logoImg) {
    ctx.save(); ctx.beginPath(); ctx.roundRect(lx, ly, ls, ls, 6); ctx.clip();
    const s = Math.max(ls / logoImg.width, ls / logoImg.height); ctx.drawImage(logoImg, lx + ls / 2 - logoImg.width * s / 2, ly + ls / 2 - logoImg.height * s / 2, logoImg.width * s, logoImg.height * s); ctx.restore();
    ctx.beginPath(); ctx.roundRect(lx - 4, ly - 4, ls + 8, ls + 8, 8); ctx.strokeStyle = '#E9C46A'; ctx.lineWidth = 3.5; ctx.stroke();
    tx = 1.7 * u;
  }
  // Chữ trái: chức danh · đơn vị (trắng đậm) + khẩu hiệu (vàng nghiêng)
  const maxL = bx0 - tx - 0.3 * u, l1 = String(GV.cd + (GV.dv ? '  ·  ' + GV.dv : '')).toUpperCase();
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#FFFFFF'; fitFont(ctx, l1, '700 #px "Be Vietnam Pro"', 36, maxL); ctx.fillText(l1, tx, 0.46 * u);
  ctx.fillStyle = '#E9C46A'; fitFont(ctx, GV.kh, 'italic 500 #px "Be Vietnam Pro"', 27, maxL); ctx.fillText(GV.kh, tx, 0.82 * u);
  // Ảnh tròn viền vàng bên phải
  const cx = W - 0.7 * u, cy = 0.48 * u, r = 0.4 * u;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.closePath(); ctx.fillStyle = '#0F2557'; ctx.fill(); ctx.clip();
  if (photoImg) { const s = Math.max(2 * r / photoImg.width, 2 * r / photoImg.height); ctx.drawImage(photoImg, cx - photoImg.width * s / 2, cy - photoImg.height * s / 2, photoImg.width * s, photoImg.height * s); }
  else { ctx.fillStyle = '#E9C46A'; ctx.font = '800 38px "Playfair Display"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(initials(GV.ten).toUpperCase(), cx, cy + 2); }
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = '#0F2557'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r + 5, 0, Math.PI * 2); ctx.strokeStyle = '#E9C46A'; ctx.lineWidth = 4.5; ctx.stroke();
  // Chữ phải trên tấm vàng: GV: tên ◆ SĐT
  const xr = W - 1.3 * u, maxR = xr - (xP + 0.75 * u), t1 = 'GV: ' + GV.ten, t2 = '  ◆  ', t3 = GV.sdt;
  ctx.textBaseline = 'middle'; ctx.fillStyle = '#0F2557';
  const fs = fitFont(ctx, t1 + t2 + t3, '700 #px "Be Vietnam Pro"', 34, maxR);
  const f1 = `700 ${fs}px "Be Vietnam Pro"`, f2 = `400 ${Math.round(fs * .6)}px "Be Vietnam Pro"`;
  ctx.font = f1; const w1 = ctx.measureText(t1).width, w3 = ctx.measureText(t3).width; ctx.font = f2; const w2 = ctx.measureText(t2).width;
  let x = xr - (w1 + w2 + w3); ctx.textAlign = 'left';
  ctx.font = f1; ctx.fillText(t1, x, cy + 1); x += w1; ctx.font = f2; ctx.fillText(t2, x, cy + 1); x += w2; ctx.font = f1; ctx.fillText(t3, x, cy + 1);
}
function drawFooter(cv) {
  const ctx = cv.getContext('2d'), W = cv.width, H = cv.height, u = H / 0.75;
  tcNen(ctx, W, H, u, 7 * u);
  const xP = W - 4.4 * u;
  tcVet(ctx, xP - 0.6 * u, H, [6, 4, 9]);
  tcTam(ctx, xP, W, H, 0.4 * u);
  tcVien(ctx, W, H, true);
  const y = H / 2 + 4, maxW = xP - 1.2 * u - 0.6 * u, parts = [[GV.ten, '700', '#FFFFFF'], ['  ◆  ', '400', '#E9C46A'], [GV.nut, '600', '#E9C46A'], ['  ◆  ', '400', '#E9C46A'], ['Zalo: ', '400', '#FFFFFF'], [GV.sdt, '700', '#FFFFFF']];
  let fs = 32; const wid = () => parts.reduce((s, p) => { ctx.font = `${p[1]} ${p[1] === '400' && p[0].includes('◆') ? Math.round(fs * .6) : fs}px "Be Vietnam Pro"`; return s + ctx.measureText(p[0]).width; }, 0);
  while (wid() > maxW && fs > 14) fs--;
  let x = 1.2 * u; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  parts.forEach(p => { ctx.font = `${p[1]} ${p[1] === '400' && p[0].includes('◆') ? Math.round(fs * .6) : fs}px "Be Vietnam Pro"`; ctx.fillStyle = p[2]; ctx.fillText(p[0], x, y); x += ctx.measureText(p[0]).width; });
}
let BANNER = { h: null, f: null, hURL: '', fURL: '', hL: null, fL: null, hLURL: '', fLURL: '' };
const _blob = c => new Promise(r => c.toBlob(b => b.arrayBuffer().then(x => r(new Uint8Array(x))), 'image/jpeg', 0.92));
async function renderBanners() {
  try { await Promise.all(['800 40px "Playfair Display"', '700 30px "Be Vietnam Pro"', '600 30px "Be Vietnam Pro"', 'italic 500 27px "Be Vietnam Pro"', '400 30px "Be Vietnam Pro"'].map(f => document.fonts.load(f, 'ĐÂƯỜ◆'))); } catch (e) {}
  await loadPhoto();
  const h = $('#cvh'), f = $('#cvf'); drawHeader(h); drawFooter(f);
  const hL = document.createElement('canvas'), fL = document.createElement('canvas');                              // bản trang ngang (29,7 cm)
  hL.width = 3508; hL.height = 118; fL.width = 3508; fL.height = 89; drawHeader(hL); drawFooter(fL);
  BANNER.hURL = h.toDataURL('image/png'); BANNER.fURL = f.toDataURL('image/png'); BANNER.hLURL = hL.toDataURL('image/png'); BANNER.fLURL = fL.toDataURL('image/png');
  [BANNER.h, BANNER.f, BANNER.hL, BANNER.fL] = await Promise.all([h, f, hL, fL].map(_blob));                        // JPEG: file Word nhẹ
  $('#gvname').textContent = GV.ten;
  $$('.paper img.ban').forEach(i => i.src = BANNER.hURL);
}
const GF = ['ten', 'cd', 'dv', 'sdt', 'kh', 'nut'];
function fillGV() { GF.forEach(k => $('#g_' + k).value = GV[k]); }
GF.forEach(k => $('#g_' + k).addEventListener('input', e => { GV[k] = e.target.value || GV0[k]; store.set('gv', GV); clearTimeout(fillGV.t); fillGV.t = setTimeout(renderBanners, 150); }));
$('#g_anh').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return; const i = new Image();
  i.onload = () => { const c = document.createElement('canvas'), s = Math.min(1, 320 / Math.max(i.width, i.height)); c.width = i.width * s; c.height = i.height * s; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); GV.anh = c.toDataURL('image/jpeg', .86); store.set('gv', GV); renderBanners(); URL.revokeObjectURL(i.src); };
  i.src = URL.createObjectURL(f);
});
$('#g_xoaanh').addEventListener('click', () => { GV.anh = ''; store.set('gv', GV); $('#g_anh').value = ''; renderBanners(); });
document.getElementById('g_logo') && $('#g_logo').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return; const i = new Image();
  i.onload = () => { const c = document.createElement('canvas'), s = Math.min(1, 320 / Math.max(i.width, i.height)); c.width = i.width * s; c.height = i.height * s; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); GV.logo = c.toDataURL('image/jpeg', .9); store.set('gv', GV); renderBanners(); URL.revokeObjectURL(i.src); };
  i.src = URL.createObjectURL(f);
});
document.getElementById('g_xoalogo') && $('#g_xoalogo').addEventListener('click', () => { GV.logo = ''; store.set('gv', GV); $('#g_logo').value = ''; renderBanners(); });
const KH_GY = ['Tận tâm ✦ Uy tín ✦ Chất lượng', 'Tận tâm ✦ Dễ hiểu ✦ Hiểu sâu ✦ Điểm cao', 'Chắc gốc ✦ Hiểu sâu ✦ Tư duy ✦ Bứt phá', 'Tư duy ✦ Sáng tạo ✦ Bản lĩnh ✦ Chinh phục', 'Tận tâm ✦ Bài bản ✦ Dễ hiểu ✦ Hiệu quả'];
$('#g_khdoi').addEventListener('click', () => { const x = $('#g_kh'), i = KH_GY.indexOf(x.value.trim()); x.value = KH_GY[(i + 1) % KH_GY.length]; x.dispatchEvent(new Event('input', { bubbles: true })); toast('Khẩu hiệu: ' + x.value + ' – bấm tiếp để đổi, hoặc sửa tay trong ô.', 2500); });
document.querySelector('.khlist') && $('.khlist').addEventListener('click', e => { const b = e.target.closest('[data-kh]'); if (!b) return; const x = $('#g_kh'); x.value = b.dataset.kh; x.dispatchEvent(new Event('input', { bubbles: true })); x.focus(); toast('Đã điền khẩu hiệu – thầy cô sửa tuỳ ý, banner cập nhật ngay.'); });
$('#g_luu').addEventListener('click', () => { store.set('gv', GV); toast('Đã lưu thông tin – mọi file xuất ra sẽ mang banner này.'); });

/* =====================================================================
   2. KHO ĐỀ & TÀI LIỆU – tìm kiếm không dấu + mục như trên web
   ===================================================================== */
let KHO = null, ALL = [];
const ALIAS = { hk1: 'hoc ki 1 cuoi ki 1 hk1 hki', hk2: 'hoc ki 2 cuoi ki 2 hk2 hkii', ghk1: 'giua ki 1 giua hoc ki 1 ghk1', ghk2: 'giua ki 2 giua hoc ki 2 ghk2',
  thithu: 'thi thu tot nghiep tn thpt', khaosat: 'khao sat kscl', hsg: 'hsg hoc sinh gioi', tlhsg: 'tai lieu on hsg hoc sinh gioi boi duong', decuong: 'de cuong on tap',
  tongon: 'tong on on tap chuong', chuyende: 'chuyen de', vdc: 'van dung cao vdc 9 10 diem cao', hsa: 'hsa danh gia nang luc dgnl', tsa: 'tsa danh gia tu duy', spt: 'spt su pham',
  vact: 'v act vact', tnct: 'chinh thuc tot nghiep tn thpt', minhhoa: 'minh hoa tham khao', vao10ct: 'vao 10 tuyen sinh chinh thuc', chuyenct: 'chuyen vao 10 chinh thuc',
  chuyentt: 'thi thu chuyen', cdchuyen: 'chuyen de luyen thi chuyen', vao6: 'vao 6 clc' };
const STOP = new Set(['de', 'mon', 'toan', 'cua', 'va', 'cac', 'file', 'nam', 'hoc', 'pdf', 'word', 'tai', 'lieu', 'giai', 'chi', 'tiet', 'thi', 'cho', 'tren', 'web']);
const LOPS = ['12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1'];
let KS = { lop: '', muc: '', ht: '', q: '', page: 1 };
const dnum = d => { const m = String(d || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/); return m ? +m[3] * 1e4 + +m[2] * 100 + +m[1] : 0; };
function mucLabel(L, k) {
  if (!KHO) return '';
  const S = KHO.sgk[L] || [];
  let m = String(k).match(/^(cd|to):c(\d+)$/); if (m) { const c = S.find(x => x.c === +m[2]); return (m[1] === 'cd' ? 'Chuyên đề · ' : 'Tổng ôn · ') + (c ? c.t : 'Chương ' + m[2]); }
  m = String(k).match(/^cd:b(\d+)$/); if (m) { for (const c of S) { const b = c.b.find(x => x.b === +m[1]); if (b) return 'Chuyên đề · ' + b.t; } }
  for (const it of KHO.labels[L] || []) {
    if (it.muc.split(',').includes(k)) return it.t;
    for (const s of (it.grp || it.sub || [])) if (s.muc === k) return (it.grp ? '' : it.t + ' · ') + s.t;
  }
  return k === 'khac' ? 'Đề luyện tập' : '';
}
async function loadKho() {
  try { KHO = await (await fetch('kho.json?v=' + DV)).json(); }
  catch (e) { $('#res').innerHTML = '<div class="empty">Không tải được danh mục tài liệu.</div>'; return; }
  ALL = KHO.docs.concat(KHO.onl).map(it => {
    const al = (it.m || []).map(k => ALIAS[k.split(':')[0]] || '').join(' ');
    let s = kd(it.t + ' ' + (it.cd || '') + ' ' + al + ' lop ' + it.l + ' toan ' + it.l + ' ' + (it.k === 'ld' ? 'online truc tuyen' : 'offline'));
    if (/\bha noi\b/.test(s)) s += ' hn'; if (/\bho chi minh\b|\bhcm\b/.test(s)) s += ' tphcm hcm';
    it._s = ' ' + s + ' '; it._w = s.split(' '); it._t = kd(it.t); it._d = dnum(it.d);
    return it;
  });
  $('#khosub').textContent = `${KHO.docs.length} tài liệu và ${KHO.onl.length} đề online đang có trên toanthayphung.vn (cập nhật ${KHO.ngay}) – tìm theo tên, hoặc chọn lớp và mục như trên web.`;
  /*DEM-KHO*/ fetch('dem.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !d.tong) return; const f = n => Number(n || 0).toLocaleString('vi-VN');
    $('#khosub').innerHTML = `${KHO.docs.length} tài liệu và ${KHO.onl.length} đề online đang có trên toanthayphung.vn (cập nhật ${esc(KHO.ngay)}) · <b class="demkho">${f(d.tong)} bài toán</b> trong kho chung (${f(d.goc)} bài gốc + ${f(d.nhan)} bài tương tự, cập nhật ${esc(d.ngay || '')}) – tìm theo tên, hoặc chọn lớp và mục như trên web.`;
  }).catch(() => {});
  $('#lops').innerHTML = '<span class="hint">Lớp:</span>' + ['', ...LOPS].map(l => `<button class="chip" data-l="${l}" aria-pressed="${l === KS.lop}">${l ? 'Toán ' + l : 'Tất cả'}</button>`).join('');
  renderMuc(); search();
  khoTrucTiep();
}
/* BẢN 307 (10/12/2026): kho.json chỉ là ảnh chụp cũ (27/11) → mục "Kho đề & tài liệu" không thấy đề mới.
   Nay App đọc THẲNG Google Sheet giống thanh menu trên web (cùng 2 link CSV, cùng luật xếp mục của assets/menu-lop.js),
   nên vừa thêm đề/tài liệu lên web là App thấy ngay, số đề từng mục khớp menu web. Lỗi mạng → giữ kho.json làm dự phòng. */
const KHO_CSV_TL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=778906149&single=true&output=csv';
const KHO_CSV_LD = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTikk0oofdaqrqS-v-kE19ThuEVdOo2WpFy_2HPib5nG-uth0nRVKgmuohkznW-hGytQNvpxcKbBJEh/pub?gid=1306420250&single=true&output=csv';
function khoCSV(text) { const rows = []; let row = [], cur = '', q = false; for (let i = 0; i < text.length; i++) { const c = text[i]; if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; } else if (c === '"') q = true; else if (c === ',') { row.push(cur); cur = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; } else cur += c; } if (cur !== '' || row.length) { row.push(cur); rows.push(row); } return rows; }
const khoNgay = s => { s = String(s || '').trim(); let m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/); if (m) return [+m[1], +m[2], +m[3]]; m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return [+m[3], +m[2], +m[1]];
  if (/^\d{5}(\.\d+)?$/.test(s)) { const d = new Date(1899, 11, 30); d.setDate(d.getDate() + Math.floor(+s)); return [d.getDate(), d.getMonth() + 1, d.getFullYear()]; } return null; };
const khoD = a => a ? String(a[0]).padStart(2, '0') + '/' + String(a[1]).padStart(2, '0') + '/' + a[2] : '';
const khoSlug = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'tai-lieu';
// Lấy các hàm xếp mục của menu web (khối đầu của assets/menu-lop.js) trong "hộp cát" – không dựng thanh menu nào trong App
async function khoHamMenu() {
  const src = await (await fetch('/assets/menu-lop.js?app=' + DV, { cache: 'no-cache' })).text();
  const i = src.indexOf('\n})();'); if (i < 0) throw new Error('menu-lop');
  const W = {}, D = { readyState: 'loading', addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; } };
  new Function('window', 'document', src.slice(0, i + 6))(W, D);
  if (!W.phanMucTaiLieu || !W.phanMucDe || !W.MENU_LOP) throw new Error('menu-lop');
  return W;
}
async function khoTrucTiep() {
  try {
    const [W, a, b] = await Promise.all([khoHamMenu(), fetch(KHO_CSV_TL, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }), fetch(KHO_CSV_LD, { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => '')]);
    if (/^\s*</.test(a)) throw new Error('csv');
    const lopSo = x => String(x || '').replace(/[^0-9]/g, '');
    // Word cũ (id file Word theo bài) giữ lại từ kho.json
    const W0 = {}; (KHO.docs || []).forEach(x => { if (x.w) { W0[x.u] = x.w; W0['t:' + kd(x.t)] = x.w; } });
    // --- Tài liệu (Đề offline, chuyên đề…): cột Tên | Lớp | Chuyên đề | Loại | Link | Ngày đăng | Mô tả
    const ra = khoCSV(a), sa = ra.length && kd(ra[0][0]).includes('ten') ? 1 : 0, used = {}, docs = [];
    ra.slice(sa).forEach(r => {
      const c = r.map(x => String(x ?? '').trim()); if (!c[0]) return;
      let sb = khoSlug(c[0]), k = sb, j = 2; while (used[k]) k = sb + '-' + (j++); used[k] = 1;
      const kl = kd(c[3]), lo = /^de (thi|kiem tra|on tap|offline)$/.test(kl) ? 'Đề ôn tập' : c[3];
      const it = { k: 'tl', t: c[0], l: lopSo(c[1]), cd: c[2], lo, m: W.phanMucTaiLieu(c[0], c[2], c[3], c[1]) || [], u: 'https://toanthayphung.vn/tai-lieu/' + k, d: khoD(khoNgay(c[5])) };
      // cột H "Word thành viên (tự động)": mỗi dòng "nhãn|id file Word" (Apps Script Gói Word tự ghi)
      const w = {}; String(c[7] || '').split(/\n+/).forEach(s => { const [n, id] = s.split('|').map(x => (x || '').trim()); if (!id || !/^[\w-]{10,}$/.test(id)) return; const t = kd(n);
        const kk = /dap an|loi giai/.test(t) ? 'Dap_an' : /dan dong/.test(t) ? 'Dan_dong' : /(^| )de( |$)|de bai|de thi/.test(t) ? 'De' : ''; if (kk && !w[kk]) w[kk] = id; });
      const w0 = W0[it.u] || W0['t:' + kd(it.t)]; if (Object.keys(w).length) it.w = w; else if (w0) it.w = w0;
      docs.push(it);
    });
    // --- Đề online: tab "Luyện đề (web)", mỗi câu 1 dòng (cột Mã đề | Tên | Lớp | Cấu trúc | … | Phần | Câu … | Ghi chú(22) | Mục(23))
    const ex = new Map(), ds = [];
    if (b && !/^\s*</.test(b)) khoCSV(b).slice(1).forEach(r => {
      const c = r.map(x => String(x ?? '').trim()), ma = c[0]; if (!ma) return;
      let e = ex.get(ma); if (!e) { e = { ma, ten: '', lop: '', ct: '', note: '', muc: '', ngay: null, n: 0, iv: 0 }; ex.set(ma, e); ds.push(e); }
      if (c[1] && !e.ten) e.ten = c[1]; if (c[2] && !e.lop) e.lop = lopSo(c[2]); if (c[3] && !e.ct) e.ct = c[3]; if (c[6] && !e.ngay) e.ngay = khoNgay(c[6]);
      if (c[22] && !e.note) e.note = c[22]; if (c[23] && !e.muc) e.muc = c[23];
      if (c[7]) { e.n++; if (/^(iv|4)$/i.test(c[7].replace(/^phan\s*/i, '').trim())) e.iv = 1; }
    });
    const tuLuan = e => / tu luan | phan iv | gom 4 phan | tren giay | bai tu luan /.test(' ' + kd(e.note + ' ' + e.ten + ' ' + e.ct) + ' ');
    const usedE = {}, onl = [];
    ds.filter(e => e.n).forEach(e => {
      e.ten = e.ten || ('Đề ' + e.ma); let sb = khoSlug(e.ten), k = sb, j = 2; while (usedE[k]) k = sb + '-' + (j++); usedE[k] = 1;
      if (tuLuan(e) && !e.iv) return;
      const L = e.lop, x = W.phanMucDe(e.ten, e.ma, e.muc, L), m = new Set([x]);
      const cap = x === 'hsg' && W.capHSG ? W.capHSG(e.ten + ' ' + e.ma, L) : '', ch = W.phanChuong ? (W.phanChuong(e.ten + ' ' + e.ma, L).ch || []) : [];
      // gắn vào đúng mục menu (như cách menu web đếm): mục có ld = mục của đề; HSG theo cấp; tổng ôn theo chương
      (W.MENU_LOP[L] || []).flatMap(it => it.grp ? [it, ...it.grp] : [it]).forEach(it => {
        if (!it.de || it.ld !== x) return; it.muc.split(',').forEach(v => m.add(v));
        (it.sub || []).forEach(s => { if (s.cap === cap) m.add(s.muc); });
        if (it.chuong === 'to') ch.forEach(cc => m.add('to:c' + cc));
      });
      onl.push({ k: 'ld', t: e.ten, l: L, ma: e.ma, m: [...m], u: 'https://toanthayphung.vn/luyen-de/' + k, n: e.n, d: khoD(e.ngay) });
    });
    if (!docs.length) throw new Error('rỗng');
    // Mục theo menu web hiện tại (lớp 4, ĐGNL lớp 10–11… mới thêm sau 27/11 cũng có)
    const lab = {}; Object.keys(W.MENU_LOP).forEach(L => { lab[L] = W.MENU_LOP[L].map(it => { const o = { t: it.t, muc: it.muc }; if (it.grp) o.grp = it.grp.map(s => ({ t: s.t, muc: s.muc })); if (it.sub) o.sub = it.sub.map(s => ({ t: s.t, muc: s.muc })); if (it.subTL) o.sub = it.subTL.map(s => ({ t: s.t, muc: s.muc })); if (it.chuong) o.chuong = it.chuong; return o; }); });
    const nay = new Date();
    KHO.docs = docs; KHO.onl = onl; KHO.labels = Object.assign({}, KHO.labels, lab);
    KHO.ngay = String(nay.getHours()).padStart(2, '0') + ':' + String(nay.getMinutes()).padStart(2, '0') + ' ' + khoD([nay.getDate(), nay.getMonth() + 1, nay.getFullYear()]) + ' – đọc trực tiếp từ web';
    ALL = KHO.docs.concat(KHO.onl).map(it => {
      const al = (it.m || []).map(k => ALIAS[k.split(':')[0]] || '').join(' ');
      let s = kd(it.t + ' ' + (it.cd || '') + ' ' + al + ' lop ' + it.l + ' toan ' + it.l + ' ' + (it.k === 'ld' ? 'online truc tuyen' : 'offline'));
      if (/\bha noi\b/.test(s)) s += ' hn'; if (/\bho chi minh\b|\bhcm\b/.test(s)) s += ' tphcm hcm';
      it._s = ' ' + s + ' '; it._w = s.split(' '); it._t = kd(it.t); it._d = dnum(it.d);
      return it;
    });
    const sub = $('#khosub'), dk = sub.querySelector('.demkho');
    sub.innerHTML = `${KHO.docs.length} tài liệu và ${KHO.onl.length} đề online đang có trên toanthayphung.vn (cập nhật ${esc(KHO.ngay)})` + (dk ? ` · ${dk.outerHTML}` + sub.innerHTML.split(dk.outerHTML)[1] : ' – tìm theo tên, hoặc chọn lớp và mục như trên web.');
    renderMuc(); const pg = KS.page; search(); if (pg > 1) { KS.page = pg; drawRes(); }
  } catch (e) { console.warn('Kho trực tiếp lỗi – dùng kho.json', e); }
}
function parseQ(q) {
  let s = kd(q), lop = '';
  s = s.replace(/\b(toan|lop|khoi)\s+(1[0-2]|[6-9])\b/g, (m, a, b) => { lop = b; return ' '; });
  const toks = s.split(' ').filter(t => t && !STOP.has(t));
  return { lop, toks, phrase: toks.join(' ') };
}
const hit = (it, t) => t.length <= 2 ? it._s.includes(' ' + t + ' ') : it._w.some(w => w.startsWith(t));
function search() {
  const P = parseQ(KS.q), L = KS.lop || P.lop, qn = kd(KS.q), wantHK = /\b(hoc|cuoi) ki\b|\bhk\d?\b/.test(qn) && !/\bgiua\b|\bghk/.test(qn);
  let pool = ALL.filter(it => (!L || it.l === L) && (!KS.ht || it.k === KS.ht) && (!KS.muc || (it.m || []).some(k => KS.muc.split(',').includes(k))));
  let res = [], near = false;
  if (!P.toks.length) res = pool.map(it => ({ it, sc: 0 }));
  else {
    res = pool.map(it => { const n = P.toks.filter(t => hit(it, t)).length; return { it, n, sc: n * 10 + (it._t.includes(P.phrase) ? 25 : 0) + (P.toks.every(t => it._t.includes(t)) ? 8 : 0) - (wantHK && /\bgiua\b|\bghk/.test(it._t) ? 15 : 0) }; }).filter(r => r.n === P.toks.length);
    if (!res.length && P.toks.length > 1) { near = true; res = pool.map(it => { const n = P.toks.filter(t => hit(it, t)).length; return { it, n, sc: n * 10 }; }).filter(r => r.n >= P.toks.length - 1); }
  }
  res.sort((a, b) => b.sc - a.sc || b.it._d - a.it._d || (a.it.k === 'tl' ? -1 : 1));
  KS.res = res; KS.page = 1; KS.near = near; KS.P = P;
  $('#rescount').textContent = res.length ? `${res.length} kết quả` + (L ? ` · Toán ${L}` : '') : '';
  $('#resnote').textContent = near ? 'Không có kết quả khớp hết các từ – đang hiện kết quả gần đúng.' : (P.lop && !KS.lop ? 'Đã hiểu "Toán ' + P.lop + '" là lớp ' + P.lop + '.' : '');
  drawRes();
}
function hl(title, toks) {
  if (!toks.length) return esc(title);
  return title.split(/(\s+)/).map(w => { const k = kd(w); return k && toks.some(t => t.length <= 2 ? k === t : k.startsWith(t)) ? '<mark>' + esc(w) + '</mark>' : esc(w); }).join('');
}
function drawRes() {
  const R = KS.res || [], n = KS.page * 30;
  if (!R.length) { $('#res').innerHTML = `<div class="empty"><b>Chưa thấy đề phù hợp.</b><br>Thử bớt từ khoá, hoặc gõ không dấu, ví dụ: <i>de hk1 toan 8 ha noi</i>.</div>`; $('#more').hidden = true; return; }
  $('#res').innerHTML = R.slice(0, n).map(({ it }) => {
    const lab = (it.m || []).map(k => mucLabel(it.l, k)).filter(Boolean)[0] || '';
    const a = [];
    if (it.k === 'tl') {
      if (/^https:\/\//.test(it.u)) a.push(`<a class="pri" href="${esc(it.u)}" target="_blank" rel="noopener">Mở bài trên web</a>`);
      if (it.w) [['De', 'Đề'], ['Dap_an', 'Đáp án'], ['Dan_dong', 'Dãn dòng']].forEach(([k, t]) => { if (it.w[k] && /^[\w-]+$/.test(it.w[k])) a.push(`<a class="w" href="https://drive.google.com/file/d/${esc(it.w[k])}/view" target="_blank" rel="noopener" title="Dành cho thành viên gói Word">Word · ${t}</a>`); });
    } else {
      const u = /^https:\/\//.test(it.u) ? it.u : 'https://toanthayphung.vn/?ld=' + encodeURIComponent(it.l) + '#luyen-de';
      a.push(`<a class="pri" href="${esc(u)}" target="_blank" rel="noopener">Làm đề online</a>`);
    }
    return `<article class="it"><h3>${hl(it.t, KS.P.toks)}</h3><div class="meta"><span class="tag">Toán ${esc(it.l)}</span>${lab ? `<span>${esc(lab)}</span>` : ''}${it.d ? `<span>Đăng ${esc(it.d)}</span>` : ''}${it.k === 'ld' ? `<span class="tag on">Đề online · ${it.n} câu</span>` : `<span>${esc(it.lo || 'Tài liệu')}</span>`}</div><div class="acts">${a.join('')}</div></article>`;
  }).join('');
  $('#more').hidden = R.length <= n;
}
function renderMuc() {
  const L = KS.lop, box = $('#muc');
  if (!L) { box.innerHTML = '<p class="hint" style="margin:6px">Chọn một lớp để xem các mục giống thanh menu trên web.</p>'; return; }
  const pool = ALL.filter(it => it.l === L && (!KS.ht || it.k === KS.ht));
  const cnt = keys => pool.filter(it => (it.m || []).some(k => keys.split(',').includes(k))).length;
  const btn = (t, k, ind) => `<button class="${ind ? 'ind' : ''}" data-m="${esc(k)}" aria-current="${KS.muc === k}"><span>${esc(t)}</span><span class="cnt">${k ? cnt(k) : pool.length}</span></button>`;
  let h = btn('Tất cả mục', '');
  for (const it of KHO.labels[L] || []) {
    h += btn(it.t, it.muc);
    (it.grp || it.sub || []).forEach(s => { h += btn(s.t, s.muc, 1); });
    if (it.chuong) (KHO.sgk[L] || []).forEach(c => { const k = it.chuong + ':c' + c.c; if (cnt(k)) h += btn(c.t.replace(/^Chương ([IVX]+)\. /, 'Ch.$1 '), k, 1); });
  }
  box.innerHTML = h;
}
$('#q').addEventListener('input', e => { if (!e.target.dataset.go && /^\S+@\S+\.\S+$/.test(e.target.value.trim())) { e.target.value = ''; } KS.q = e.target.value; clearTimeout(search.t); search.t = setTimeout(search, 120); });
// bản 158: Chrome hay tự điền Gmail đã lưu (ô đăng nhập) vào ô tìm kiếm → kho trống. Thầy cô chưa gõ phím thì xoá Gmail tự điền đi.
['keydown', 'paste'].forEach(t => $('#q').addEventListener(t, () => { $('#q').dataset.go = '1'; }));
[200, 800, 2000, 4000].forEach(ms => setTimeout(() => { const q = $('#q'); if (q && !q.dataset.go && /@/.test(q.value)) { q.value = ''; KS.q = ''; try { search(); } catch (e) {} } }, ms));
$('#lops').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; KS.lop = b.dataset.l; KS.muc = ''; $$('#lops .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); renderMuc(); search(); });
$$('[data-ht]').forEach(b => b.addEventListener('click', () => { KS.ht = b.dataset.ht; $$('[data-ht]').forEach(x => x.setAttribute('aria-pressed', x === b)); renderMuc(); search(); }));
$('#muc').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; KS.muc = b.dataset.m; renderMuc(); search(); });
$('#mucbtn').addEventListener('click', e => { const w = $('#mucwrap'); w.classList.toggle('open'); e.currentTarget.setAttribute('aria-pressed', w.classList.contains('open')); });
$('#more').addEventListener('click', () => { KS.page++; drawRes(); });

/* =====================================================================
   DẠNG TOÁN – danh mục mặc định (dang.json) + phần thầy cô tự thêm (lưu trên máy)
   App tự xếp từng câu vào dạng theo "từ khoá nhận diện" của dạng.
   ===================================================================== */
let DG_BASE = {}, DG_USER = store.get('dang_user', {});
const DG_READY = getJ('dang').then(j => { DG_BASE = j; }).catch(() => {});
const nrmk = s => ' ' + kd(s) + ' ';
let DG_DEL = store.get('dang_del', {}); // dạng mặc định thầy cô đã tự xoá (để dạng mới thầy Phùng thêm sau vẫn hiện)
function dgOf(L, b) {
  const base = ((DG_BASE[L] || {})[b]) || [], u = DG_USER[L] && DG_USER[L][b]; if (!u) return base;
  const have = new Set(u.map(d => d.id)), del = new Set((DG_DEL[L] || {})[b] || []);
  const extra = base.filter(d => !have.has(d.id) && !del.has(d.id));
  return extra.length ? u.concat(extra) : u;
}
// dạng do thầy cô tự tạo hoặc tự sửa từ khoá → được quyền "kéo" câu hỏi khớp từ khoá về
function dgCustom(L, b, d) {
  if (d.keo || /\.u[0-9a-z]+$/.test(d.id) || !(DG_BASE[L] || {})[b]) return true;
  const o = DG_BASE[L][b].find(x => x.id === d.id); if (!o || o.keo) return true;   // bản 332: dạng GV đề xuất đã duyệt (mã kho) vẫn tự kéo câu theo từ khoá
  return o.k.map(kd).sort().join('|') !== d.k.map(kd).sort().join('|');
}
function dgScore(q, d) { if (!q._td) { q._td = nrmk(q.dang); q._tn = nrmk(q.nd); } let s = 0; for (const k of d.k) { const kk = ' ' + kd(k) + ' '; if (kk.length < 3) continue; if (q._td.includes(kk)) s += 3 * kk.length; if (q._tn.includes(kk)) s += kk.length; } return s; }
function dgSet(L, b, list) { DG_USER[L] = DG_USER[L] || {}; DG_USER[L][b] = list; store.set('dang_user', DG_USER); }
function dgName(L, id) { if (!id) return ''; if (/\.x$/.test(id)) return 'Chưa xếp dạng'; const [, b] = id.split('.'); const d = dgOf(L, b).find(x => x.id === id); return d ? d.t : ''; }
const dgTen = q => { const n = dgName(XS.L, q.ed); return n && n !== 'Chưa xếp dạng' ? n : (q.dang || ''); };
const BANKS = {}, HIMG = {};
const himg = id => (HIMG[XS ? XS.L : ''] || {})[id] || Object.values(HIMG).map(h => h[id]).find(Boolean) || '';
const himgSrc = id => { const v = himg(id); return !v ? '' : v.startsWith('<svg') ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(v) : 'data:image/png;base64,' + v; };
async function svgPng(v) { const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(v); await im.decode(); const k = 3, w = im.naturalWidth || 300, h = im.naturalHeight || 200, cv = document.createElement('canvas'); cv.width = w * k; cv.height = h * k; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0, cv.width, cv.height); const b = await new Promise(r => cv.toBlob(r, 'image/png')); return { data: new Uint8Array(await b.arrayBuffer()), w, h }; }
function classify(L, bank) {
  const chB = {}; ((KHO && KHO.sgk[L]) || []).forEach(c => chB[c.c] = c.b.map(x => x.b));
  for (const q of bank) {
    /*KHO-CHUNG*/ if (q.kd && !/\.x$/.test(q.kd)) { const kb = q.kd.split('.')[1], ds = dgOf(L, kb), own = ds.find(d => d.id === q.kd); if (own) { q.eb = q.b || +kb || 0; q.ed = q.kd;
      // dạng thầy cô tự tạo / tự sửa từ khoá: câu khớp từ khoá rõ hơn dạng gốc thì kéo về dạng đó
      if (DG_USER[L] && DG_USER[L][kb]) { const s0 = dgScore(q, own); let best = null, bs = s0; for (const d of ds) { if (d === own || !dgCustom(L, kb, d)) continue; const sc = dgScore(q, d); if (sc > bs) { bs = sc; best = d; } } if (best) q.ed = best.id; }
      continue; } }
    if (!q._td) { q._td = nrmk(q.dang); q._tn = nrmk(q.nd); }
    const bs = q.b ? [q.b] : (chB[q.c] || []); let best = null, bsc = 0;
    for (const b of bs) for (const d of dgOf(L, b)) { let s = 0; for (const k of d.k) { const kk = ' ' + kd(k) + ' '; if (kk.length < 3) continue; if (q._td.includes(kk)) s += 3 * kk.length; if (q._tn.includes(kk)) s += kk.length; } if (s > bsc) { bsc = s; best = [b, d.id]; } }
    q.eb = q.b || (best ? best[0] : 0); q.ed = best && (!q.b || best[0] === q.b) ? best[1] : `${L}.${q.eb}.x`;
  }
}

/* =====================================================================
   3. XUẤT ĐỀ THEO MA TRẬN
   ===================================================================== */
let BANK = null, XS = null;
const LOAI = ['TN', 'DS', 'TLN', 'TL'], MDS = ['NB', 'TH', 'VD', 'VDC'];
const TEN_LOAI = { TN: 'Trắc nghiệm', DS: 'Đúng sai', TLN: 'Trả lời ngắn', TL: 'Tự luận' };
const TEN_MD = { NB: 'Nhận biết', TH: 'Thông hiểu', VD: 'Vận dụng', VDC: 'Vận dụng cao' };
const z = () => ({ NB: 0, TH: 0, VD: 0, VDC: 0 });
/* Bản 311: mẫu đề theo thời gian – từ 15 phút đến 150 phút (Đề thi + Phần 3 của Đề cương dùng chung) */
const PRESETS = {
  q15: { t: '15 phút · trắc nghiệm', d: '⏱ 15 phút · 10 câu trắc nghiệm', tg: 15, p: { TN: { NB: 4, TH: 4, VD: 2, VDC: 0 }, DS: z(), TLN: z(), TL: z() } },
  q15m: { t: '15 phút · cấu trúc mới', d: '⏱ 15 phút · 4 trắc nghiệm · 1 đúng sai · 2 trả lời ngắn', tg: 15, p: { TN: { NB: 2, TH: 2, VD: 0, VDC: 0 }, DS: { NB: 0, TH: 1, VD: 0, VDC: 0 }, TLN: { NB: 0, TH: 1, VD: 1, VDC: 0 }, TL: z() } },
  q15tl: { t: '15 phút · tự luận', d: '⏱ 15 phút · 2 câu tự luận', tg: 15, p: { TN: z(), DS: z(), TLN: z(), TL: { NB: 0, TH: 1, VD: 1, VDC: 0 } } },
  k45: { t: '45 phút', d: '⏱ 45 phút · 8 trắc nghiệm · 2 đúng sai · 4 trả lời ngắn', tg: 45, p: { TN: { NB: 4, TH: 3, VD: 1, VDC: 0 }, DS: { NB: 0, TH: 1, VD: 1, VDC: 0 }, TLN: { NB: 0, TH: 2, VD: 2, VDC: 0 }, TL: z() } },
  k45tl: { t: '45 phút · có tự luận', d: '⏱ 45 phút · 6 trắc nghiệm · 1 đúng sai · 2 trả lời ngắn · 2 tự luận', tg: 45, p: { TN: { NB: 3, TH: 3, VD: 0, VDC: 0 }, DS: { NB: 0, TH: 1, VD: 0, VDC: 0 }, TLN: { NB: 0, TH: 1, VD: 1, VDC: 0 }, TL: { NB: 0, TH: 1, VD: 1, VDC: 0 } } },
  k60: { t: '60 phút', d: '⏱ 60 phút · 12 trắc nghiệm · 2 đúng sai · 4 trả lời ngắn', tg: 60, p: { TN: { NB: 6, TH: 4, VD: 2, VDC: 0 }, DS: { NB: 0, TH: 1, VD: 1, VDC: 0 }, TLN: { NB: 0, TH: 1, VD: 2, VDC: 1 }, TL: z() } },
  kt: { t: 'Kiểm tra định kỳ', d: '⏱ 90 phút · theo CV 7991: 12–4–6, điểm 3 · 4 · 3', tg: 90, p: { TN: { NB: 6, TH: 4, VD: 2, VDC: 0 }, DS: { NB: 0, TH: 2, VD: 2, VDC: 0 }, TLN: { NB: 0, TH: 2, VD: 3, VDC: 1 }, TL: z() } },
  tn: { t: 'TN THPT 2026', d: '⏱ 90 phút · 12 trắc nghiệm · 4 đúng sai · 6 trả lời ngắn', tg: 90, p: { TN: { NB: 8, TH: 4, VD: 0, VDC: 0 }, DS: { NB: 0, TH: 2, VD: 2, VDC: 0 }, TLN: { NB: 0, TH: 2, VD: 3, VDC: 1 }, TL: z() } },
  tl: { t: 'Có tự luận', d: '⏱ 90 phút · 12 TN · 2 đúng sai · 4 trả lời ngắn · 3 tự luận, điểm 3 · 2 · 2 · 3', tg: 90, p: { TN: { NB: 8, TH: 4, VD: 0, VDC: 0 }, DS: { NB: 1, TH: 1, VD: 0, VDC: 0 }, TLN: { NB: 0, TH: 2, VD: 2, VDC: 0 }, TL: { NB: 0, TH: 1, VD: 1, VDC: 1 } } },
  v10: { t: 'Thi vào 10 · tự luận', d: '⏱ 120 phút · 8 câu tự luận (kiểu đề Hà Nội)', tg: 120, p: { TN: z(), DS: z(), TLN: z(), TL: { NB: 2, TH: 3, VD: 2, VDC: 1 } } },
  hsg: { t: 'Thi học sinh giỏi', d: '⏱ 150 phút · 6 câu tự luận vận dụng, vận dụng cao', tg: 150, p: { TN: z(), DS: z(), TLN: z(), TL: { NB: 0, TH: 0, VD: 3, VDC: 3 } } },
  tudo: { t: 'Tự thiết kế', d: 'Tự chọn thời gian, số câu từng hình thức, từng mức độ', tg: 60, p: null }
};
const QUICKS = {
  '5': [['GHK1', [1, 2]], ['HK1', [1, 2, 3, 4, 5, 6]], ['GHK2', [7, 8]], ['HK2', [7, 8, 9, 10, 11, 12]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]], ['Luyện thi HSG', [13]]],
  '3': [['GHK1', [1, 2, 3]], ['HK1', [1, 2, 3, 4, 5, 6, 7]], ['GHK2', [8, 9, 10]], ['HK2', [8, 9, 10, 11, 12, 13, 14, 15, 16]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]], ['Luyện thi HSG', [17]]],
  '2': [['GHK1', [1, 2, 3]], ['HK1', [1, 2, 3, 4, 5, 6, 7]], ['GHK2', [8, 9, 10]], ['HK2', [8, 9, 10, 11, 12, 13, 14]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]], ['Luyện thi HSG', [15]]],
  '1': [['GHK1', [1, 2]], ['HK1', [1, 2, 3, 4, 5]], ['GHK2', [6, 7]], ['HK2', [6, 7, 8, 9, 10]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], ['Luyện thi HSG', [11]]],
  '4': [['GHK1', [1, 2, 3]], ['HK1', [1, 2, 3, 4, 5, 6, 7]], ['GHK2', [8, 9]], ['HK2', [8, 9, 10, 11, 12, 13]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]], ['Luyện thi HSG', [14]]],
  '6': [['GHK1', [1, 2]], ['HK1', [1, 2, 3, 4, 5]], ['GHK2', [6, 7]], ['HK2', [6, 7, 8, 9]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9]], ['Luyện thi HSG', [10]]],
  '7': [['GHK1', [1, 2, 3]], ['HK1', [1, 2, 3, 4, 5]], ['GHK2', [6, 7]], ['HK2', [6, 7, 8, 9, 10]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], ['Luyện thi HSG', [11]]],
  '8': [['GHK1', [1, 2]], ['HK1', [1, 2, 3, 4, 5]], ['GHK2', [6, 7]], ['HK2', [6, 7, 8, 9, 10]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], ['Luyện thi HSG', [11]]],
  '9': [['GHK1', [1, 2, 3]], ['HK1', [1, 2, 3, 4, 5]], ['GHK2', [6, 7]], ['HK2', [6, 7, 8, 9, 10]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], ['Luyện thi HSG', [11]]],
  '12': [['GHK1', [1]], ['HK1', [1, 2, 3]], ['GHK2', [4]], ['HK2', [4, 5, 6]], ['Cả năm', [1, 2, 3, 4, 5, 6]], ['Ôn thi TN (gồm lớp 10–11)', [1, 2, 3, 4, 5, 6, 7]], ['Luyện thi HSG', [9]]],
  '11': [['GHK1', [1, 2]], ['HK1', [1, 2, 3, 4]], ['GHK2', [5, 6]], ['HK2', [5, 6, 7, 8, 9]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9]], ['Luyện thi HSG', [10]]],
  '10': [['GHK1', [1, 2, 3]], ['HK1', [1, 2, 3, 4, 5]], ['GHK2', [6, 7]], ['HK2', [6, 7, 8, 9]], ['Cả năm', [1, 2, 3, 4, 5, 6, 7, 8, 9]], ['Luyện thi HSG', [10]]]
};
const XLOPS = ['12', '11', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1'];
const QUICK = () => QUICKS[XS.L];
function saveXS() { if (!XS || XS.restoring) return; const qi = $('#quick [data-qi][aria-pressed="true"]'); store.set('xs', { L: XS.L, scope: [...XS.scope], off: [...XS.off], gran: XS.gran, pre: XS.pre, parts: XS.parts, M: XS.M, ycd: XS.ycd || {}, ycdSrc: XS.ycdSrc || '', mtOrd: XS.mtOrd || {}, mtGhep: XS.mtGhep || {}, qi: qi ? +qi.dataset.qi : -1 }); }
async function initXuat() {
  if (XS) return;
  const sv = store.get('xs', null);
  XS = { L: '12', scope: new Set(), off: new Set(), gran: 'bai', pre: 'kt', parts: JSON.parse(JSON.stringify(PRESETS.kt.p)), M: {}, gen: null, tab: 'de', ma: 0 };
  if (sv && XLOPS.includes(sv.L)) { XS.L = sv.L; XS.gran = sv.gran === 'dang' ? 'dang' : 'bai'; if (PRESETS[sv.pre]) XS.pre = sv.pre; if (sv.parts) XS.parts = sv.parts; XS.off = new Set(sv.off || []); XS.sv = sv; }
  $('#xlop').innerHTML = LOPS.map(l => `<button class="chip" data-xl="${l}" ${XLOPS.includes(l) ? `aria-pressed="${l === XS.L}"` : 'disabled aria-pressed="false" title="Đang nạp kho"'}>Toán ${l}</button>`).join('');
  $('#presets').innerHTML = Object.entries(PRESETS).map(([k, p]) => `<button class="pre" data-p="${k}" aria-pressed="${k === XS.pre}"><b>${p.t}</b><span>${p.d}</span></button>`).join('');
  XS.restoring = true; await setLop(XS.L); XS.restoring = false;
  restoreForm($('#xuat')); saveXS();
}
/* Bản 149: HÌNH/BẢNG GAME + BẢNG GÕ TRONG ĐỀ
   – Câu lấy từ game Vạn Giới Toán Tiên lưu bảng số liệu / hình vẽ dạng SVG (kho chung ghi "svg:<mã>").
     Các hình này nằm ở file riêng hg<L>.json (khoá "@<mã câu>" → mã hình, "<mã hình>" → SVG), KHÔNG nằm trong bank*.json,
     nên dựng lại bank từ kho chung cũng không làm mất hình. App tự gắn hình vào câu khi mở lớp.
   – Bảng gõ thành chữ trong đề ("A | B | C" mỗi dòng, hoặc "Nhãn: a; b; c" hai dòng trở lên) được dựng thành bảng kẻ ô thật
     (Word: bảng; xem trước/PDF: MathJax), không còn hiện dấu | thô. */
/* Bản 340: câu đúng – sai / trắc nghiệm có ý a) b) c) d) hoặc A. B. C. D. viết lẫn trong nội dung (thiếu mảng op)
   → tự tách ra op, để xem trước / xuất Word không lỗi (vd câu L11-0035xx do máy giải nạp kho). */
function tachY(q) {
  if (!q || (q.loai !== 'DS' && q.loai !== 'TN') || (Array.isArray(q.op) && q.op.length >= 4)) return;
  const L = String(q.nd || '').split('\n'), lab = q.loai === 'DS' ? ['a', 'b', 'c', 'd'] : ['A', 'B', 'C', 'D'];
  const re = c => q.loai === 'DS' ? new RegExp('^\\s*' + c + '\\)\\s*') : new RegExp('^\\s*\\**' + c + '\\.\\**\\s*');
  const idx = lab.map(c => L.findIndex(l => re(c).test(l)));
  if (idx.some(i => i < 1) || idx.some((v, j) => j && v <= idx[j - 1])) return;
  q.op = idx.map((i, j) => L.slice(i, j < 3 ? idx[j + 1] : L.length).join('\n').replace(re(lab[j]), '').trim());
  q.nd = L.slice(0, idx[0]).join('\n').trim();
}
function ganHinhGame(bk, hm, hg) {
  if (hg) for (const k in hg) if (k[0] !== '@') hm[k] = hg[k];
  for (const q of bk) {
    tachY(q);
    if (hg && (!q.img || !hm[q.img])) { const k = hg['@' + q.ma]; if (k && hm[k]) q.img = k; }
    if (q.nd) q.nd = fixTbl(q.nd);
  }
}
function fixTbl(s) {
  if (!/[|;]/.test(s) || !/\n/.test(s) && !/\|.*\|/.test(s)) return s;
  const MS = [], hide = t => t.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, m => '\u0001' + (MS.push(m) - 1) + '\u0002'),
    show = t => t.replace(/\u0001(\d+)\u0002/g, (_, i) => MS[+i]);
  const esT = t => t.replace(/\\/g, '\\backslash ').replace(/([{}%&#_])/g, '\\$1').replace(/~/g, '\\sim ').replace(/\^/g, '\\hat{}');
  const cellTex = (c, head) => {
    c = show(c).trim().replace(/\.$/, '');
    if (!c) return '';
    const pure = c.match(/^\$([^$]*)\$$/); if (pure) return pure[1].trim();
    const parts = c.split(/(\$[^$]*\$)/).filter(x => x !== '');
    if (parts.length === 1) return (head ? '\\textbf{' : '\\text{') + esT(c) + '}';
    return parts.map(x => x[0] === '$' ? x.slice(1, -1) : '\\text{' + esT(x) + '}').join('');
  };
  const arr = rows => { const nc = Math.max(...rows.map(r => r.length));
    return '$$\\begin{array}{|' + 'c|'.repeat(nc) + '}\\hline ' + rows.map((r, ri) => Array.from({ length: nc }, (_, j) => cellTex(r[j] || '', ri === 0 || j === 0 && !/^\s*\u0001/.test(r[0] || ''))).join(' & ')).join(' \\\\ \\hline ') + ' \\\\ \\hline\\end{array}$$'; };
  const L = hide(s).split('\n'), out = [];
  const pipeCells = l => { let t = l.trim(); if (t.startsWith('|')) t = t.slice(1); if (t.endsWith('|')) t = t.slice(0, -1); return t.split('|').map(x => x.trim()); };
  const isPipe = l => (l.match(/\|/g) || []).length >= 2 && !/^\s*$/.test(l);
  const semi = l => { const m = l.match(/^\s*([^:;\u0001]{2,70}?)\s*:\s*(.+?)\s*$/); if (!m || /^(Bước|Kết luận|Lời giải|Đáp án|[a-d]\))/i.test(m[1])) return null; const it = m[2].replace(/\.\s*$/, '').split(';').map(x => x.trim()).filter(x => x); return it.length >= 3 ? [m[1]].concat(it) : null; };
  let i = 0, did = false;
  while (i < L.length) {
    if (isPipe(L[i])) { let j = i; while (j < L.length && isPipe(L[j])) j++;
      const rows = L.slice(i, j).map(pipeCells).filter(r => !r.every(c => /^:?-{2,}:?$/.test(c) || c === ''));
      if (j - i >= 2 && rows.length >= 2 && rows.every(r => r.length === rows[0].length && r.length >= 2)) { out.push(arr(rows)); i = j; did = true; continue; } }
    const a = semi(L[i]), b = i + 1 < L.length ? semi(L[i + 1]) : null;
    if (a && b && a.length === b.length) { const rows = [a, b]; let j = i + 2; for (let r; j < L.length && (r = semi(L[j])) && r.length === a.length; j++) rows.push(r);
      out.push(arr(rows)); i = j; did = true; continue; }
    out.push(L[i]); i++;
  }
  return did ? show(out.join('\n')) : s;
}
async function loadBank(L) {
  await DG_READY; while (!KHO) await new Promise(r => setTimeout(r, 100));
  if (!BANKS[L]) { const [bk, hm, hg] = await Promise.all([getJP('bank' + L), getJP('hinh' + L).catch(() => ({})), getJP('hg' + L).catch(() => null)]); (bk || []).forEach(q => { q.c = +q.c || 0; if (q.b !== undefined && q.b !== '') q.b = +q.b || 0; if (q.ban !== undefined) q.ban = +q.ban || 0; });   /* bản 347: câu nạp qua máy giải (mg_len_app) ghi c/b dạng chữ → đổi về số để pool/poolB (so ===) nhận được */
    ganHinhGame(bk, hm || {}, hg); BANKS[L] = bk; HIMG[L] = hm || {}; classify(L, BANKS[L]); }
  return BANKS[L];
}
async function setLop(L) {
  XS.L = L; XS.gen = null; XS.ycd = {}; XS.ycdSrc = ''; XS.mtOrd = {}; XS.mtGhep = {}; $('#preview').hidden = true; $('#gennote').textContent = '';
  $$('#xlop .chip').forEach(b => { if (!b.disabled) b.setAttribute('aria-pressed', b.dataset.xl === L); });
  $('#xlopnote').textContent = `Đang tải kho câu hỏi Toán ${L}…`;
  try { BANK = await loadBank(L); } catch (e) { $('#xlopnote').textContent = 'Không tải được kho câu hỏi.'; return; }
  const nh = BANK.filter(q => q.img).length, B2 = BANK.filter(q => q.c !== 7), nd = B2.filter(q => !/\.x$/.test(q.ed)).length;
  $('#xlopnote').textContent = `Kho Toán ${L}: ${BANK.length.toLocaleString('vi')} câu có đáp án và lời giải từng bước (${nh} câu có hình), ${Math.round(nd / Math.max(1, B2.length) * 100)}% câu theo bài đã xếp vào dạng toán.`;
  const S = (KHO.sgk[L] || []);
  XS.chs = S.map(c => ({ c: c.c, t: c.t, b: c.b.slice() }));
  if (L === '12') XS.chs.push({ c: 7, t: 'Kiến thức lớp 10–11 (ôn thi TN THPT)', b: [] });
  XS.chs.forEach(c => { if (BANK.some(q => q.c === c.c && q.eb === 0) && c.c !== 7) c.b.push({ b: 0, t: 'Câu tổng hợp của chương' }); });
  countTree(); drawTree();
  $('#quick').innerHTML = '<span class="hint">Chọn nhanh:</span>' + QUICK().map(([t], i) => `<button class="chip" data-qi="${i}" aria-pressed="false">${t}</button>`).join('')
    + `<span class="hint" style="margin-left:auto">Ma trận theo:</span><button class="chip" data-gran="bai" aria-pressed="${XS.gran === 'bai'}">Bài</button><button class="chip" data-gran="dang" aria-pressed="${XS.gran === 'dang'}">Dạng toán</button>`;
  const sv = XS.sv; XS.sv = null;
  if (sv && sv.L === L) {
    const ok = new Set(); XS.chs.forEach(c => { if (c.c === 7) ok.add('7/0'); c.b.forEach(b => ok.add(c.c + '/' + b.b)); });
    XS.scope = new Set((sv.scope || []).filter(k => ok.has(k)));
    $$('#quick [data-qi]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.qi === sv.qi));
    syncTree(); autoMatrix();
    const R = rowsOf(); if (sv.M && R.length && R.every(k => sv.M[k]) && Object.keys(sv.M).length === R.length) { XS.M = sv.M; XS.ycd = sv.ycd || {}; XS.ycdSrc = sv.ycdSrc || ''; XS.mtOrd = sv.mtOrd || {}; XS.mtGhep = sv.mtGhep || {}; drawParts(); drawMatrix(); }
  } else { XS.scope.clear(); $$('#quick [data-qi]').forEach(b => b.setAttribute('aria-pressed', false)); syncTree(); autoMatrix(); }      // bản 184: không tự chọn sẵn chương / bài – thầy cô tự chọn
}
function countTree() { XS.cnt = {}; BANK.forEach(q => { const k = q.c + '/' + q.eb; XS.cnt[k] = (XS.cnt[k] || 0) + 1; XS.cnt['c' + q.c] = (XS.cnt['c' + q.c] || 0) + 1; XS.cnt[q.ed] = (XS.cnt[q.ed] || 0) + 1; }); }
function dangsOf(c, b) { const L = XS.L; if (c === 7 || b === 0) return []; const ds = dgOf(L, b).map(d => ({ id: d.id, t: d.t })); const x = `${L}.${b}.x`; if (XS.cnt[x]) ds.push({ id: x, t: 'Chưa xếp dạng' }); return ds; }
function drawTree() {
  $('#tree').innerHTML = XS.chs.map(c => `<div class="ch"><label><input type="checkbox" data-c="${c.c}"><span>${esc(c.t)}</span><span class="n">${XS.cnt['c' + c.c] || 0} câu</span></label>${c.b.length ? `<div class="bl">${c.b.map(b => {
    const ds = dangsOf(c.c, b.b), on = ds.filter(d => !XS.off.has(d.id)).length;
    return `<label><input type="checkbox" data-k="${c.c}/${b.b}"><span>${esc(b.t)}</span><span class="n">${XS.cnt[c.c + '/' + b.b] || 0}</span></label>${ds.length ? `<details class="dg"><summary>${on < ds.length ? `${on}/${ds.length}` : ds.length} dạng toán</summary>${ds.map(d => `<label><input type="checkbox" data-d="${esc(d.id)}" ${XS.off.has(d.id) ? '' : 'checked'}><span>${esc(d.t)}</span><span class="n">${XS.cnt[d.id] || 0}</span></label>`).join('')}</details>` : ''}`;
  }).join('')}</div>` : ''}</div>`).join('');
  syncTree();
}
function rowsOf() {
  const r = [];
  XS.chs.forEach(c => {
    if (c.c === 7) { if (XS.scope.has('7/0')) r.push('7/0'); return; }
    c.b.forEach(b => { const k = c.c + '/' + b.b; if (!XS.scope.has(k)) return;
      if (XS.gran === 'dang' && b.b) { dangsOf(c.c, b.b).forEach(d => { if (!XS.off.has(d.id) && XS.cnt[d.id]) r.push(k + '/' + d.id); }); }
      else r.push(k); });
  });
  return r;
}
function rowName(k, short) {
  const [c, b, d] = k.split('/'); if (+c === 7) return 'Kiến thức lớp 10–11';
  const ch = XS.chs.find(x => x.c === +c); const bb = ch && ch.b.find(x => x.b === +b);
  const bt = +b === 0 ? `${(ch && ch.t || '').replace(/\..*$/, '')} – câu tổng hợp` : (bb ? bb.t : k);
  if (!d) return bt; const dn = dgName(XS.L, d); return short ? dn : `${bt.replace(/\..*$/, '')} · ${dn}`;
}
function setQuick(i) {
  XS.scope.clear(); (QUICK()[i] || [0, []])[1].forEach(c => { if (c === 7) XS.scope.add('7/0'); else (XS.chs.find(x => x.c === c) || { b: [] }).b.forEach(b => XS.scope.add(c + '/' + b.b)); });
  $$('#quick [data-qi]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.qi === i));
  const n = (QUICK()[i] || [''])[0]; $('#xten').value = n === 'GHK1' ? 'ĐỀ KIỂM TRA GIỮA HỌC KÌ I' : n === 'HK1' ? 'ĐỀ KIỂM TRA CUỐI HỌC KÌ I' : n === 'GHK2' ? 'ĐỀ KIỂM TRA GIỮA HỌC KÌ II' : n === 'HK2' ? 'ĐỀ KIỂM TRA CUỐI HỌC KÌ II' : n === 'Cả năm' ? 'ĐỀ ÔN TẬP CẢ NĂM' : 'ĐỀ ÔN THI TỐT NGHIỆP THPT';
  saveField($('#xten')); syncTree(); autoMatrix();
}
function syncTree() {
  $$('#tree input[data-k]').forEach(x => x.checked = XS.scope.has(x.dataset.k));
  $$('#tree input[data-c]').forEach(x => { const c = +x.dataset.c; if (c === 7) { x.checked = XS.scope.has('7/0'); return; } const bs = XS.chs.find(y => y.c === c).b; const n = bs.filter(b => XS.scope.has(c + '/' + b.b)).length; x.checked = n === bs.length && n > 0; x.indeterminate = n > 0 && n < bs.length; });
}
function pool(k, loai, md) {
  const [c, b, d] = k.split('/'); const C = +c, B = +b, L = loai === 'TL' ? 'TLN' : loai;
  return BANK.filter(q => q.c === C && q.eb === B && q.loai === L && q.md === md && (d ? q.ed === d : !XS.off.has(q.ed)) && (L === 'TLN' || (Array.isArray(q.op) && q.op.length >= 4)));   // bản 340: bỏ câu TN/ĐS thiếu phương án
}
function poolB(B, k, loai, md) {   // bản 344: đếm câu theo bài trên kho bất kỳ (bảng kiểm ma trận tải lên – không theo dạng đang tắt)
  const [c, b] = String(k).split('/'); const C = +c, Bb = +b, L = loai === 'TL' ? 'TLN' : loai;
  return (B || []).filter(q => q.c === C && q.eb === Bb && q.loai === L && q.md === md && (L === 'TLN' || (Array.isArray(q.op) && q.op.length >= 4)));
}
function availOf(k, loai, md) { XS.av = XS.av || {}; const key = k + loai + md; if (!(key in XS.av)) XS.av[key] = pool(k, loai, md).length; return XS.av[key]; }
function autoMatrix() {
  XS.av = {};
  const R = rowsOf(); XS.M = {}; R.forEach(k => { XS.M[k] = {}; LOAI.forEach(l => XS.M[k][l] = z()); });
  LOAI.forEach(l => MDS.forEach(md => {
    let T = XS.parts[l][md]; if (!T || !R.length) return;
    const cap = k => availOf(k, l, md) - (l === 'TL' ? XS.M[k].TLN[md] : 0) - XS.M[k][l][md];
    const order = R.slice().sort((a, b) => availOf(b, l, md) - availOf(a, l, md));
    while (T > 0) { let moved = false; for (const k of order) { if (T <= 0) break; if (cap(k) > 0) { XS.M[k][l][md]++; T--; moved = true; } } if (!moved) break; }
  }));
  drawParts(); drawMatrix();
}
function drawParts() {
  $('#parts').innerHTML = LOAI.map(l => `<div class="part"><b>${TEN_LOAI[l]}</b> <span class="hint">· ${MDS.reduce((s, m) => s + XS.parts[l][m], 0)} câu</span><div class="lv" style="margin-top:6px">${MDS.map(m => `<label><span class="hint" style="font-size:11.5px">${m}</span><input type="number" min="0" max="40" value="${XS.parts[l][m]}" data-pl="${l}" data-pm="${m}" aria-label="${TEN_LOAI[l]} ${TEN_MD[m]}"></label>`).join('')}</div></div>`).join('');
}
function drawMatrix() {
  setTimeout(saveXS, 0);
  const R = rowsOf(), cols = []; LOAI.forEach(l => MDS.forEach(m => { if (XS.parts[l][m] > 0 || R.some(k => XS.M[k] && XS.M[k][l][m] > 0)) cols.push([l, m]); }));
  if (!R.length || !cols.length) { $('#mt').innerHTML = '<tbody><tr><td class="empty">Chọn phạm vi và cấu trúc đề để lập ma trận.</td></tr></tbody>'; $('#mtnote').innerHTML = ''; return; }
  const groups = LOAI.map(l => [l, cols.filter(c => c[0] === l).length]).filter(g => g[1]);
  let h = `<thead><tr><th rowspan="2">${XS.gran === 'dang' ? 'Bài · dạng toán' : 'Bài / chủ đề'}</th>${groups.map(([l, n]) => `<th colspan="${n}">${TEN_LOAI[l]}</th>`).join('')}<th rowspan="2">Tổng</th></tr><tr>${cols.map(c => `<th>${c[1]}</th>`).join('')}</tr></thead><tbody>`;
  let lastB = '';
  R.forEach(k => {
    let s = 0; const [c, b, d] = k.split('/');
    if (d && lastB !== c + '/' + b) { lastB = c + '/' + b; h += `<tr><td class="nm" colspan="${cols.length + 2}" style="background:var(--soft);font-weight:700">${esc(rowName(c + '/' + b))}</td></tr>`; }
    h += `<tr><td class="nm"${d ? ' style="padding-left:18px"' : ''}>${esc(rowName(k, true))}</td>${cols.map(([l, m]) => { const v = XS.M[k][l][m], a = availOf(k, l, m); s += v; const bad = v > a - (l === 'TL' ? XS.M[k].TLN[m] : 0); return `<td class="${bad ? 'bad' : ''}"><input type="number" min="0" max="30" value="${v}" data-mk="${esc(k)}" data-ml="${l}" data-mm="${m}" aria-label="${esc(rowName(k))} ${TEN_LOAI[l]} ${m}"><span class="av">có ${a}</span></td>`; }).join('')}<td><b>${s}</b></td></tr>`;
  });
  const tot = cols.map(([l, m]) => R.reduce((s, k) => s + XS.M[k][l][m], 0)), all = tot.reduce((a, b) => a + b, 0);
  h += `</tbody><tfoot><tr><td class="nm">Tổng (mục tiêu)</td>${cols.map(([l, m], i) => `<td>${tot[i]}<span class="av">/${XS.parts[l][m]}</span></td>`).join('')}<td>${all}</td></tr></tfoot>`;
  $('#mt').innerHTML = h;
  const thieu = cols.map(([l, m], i) => [l, m, XS.parts[l][m] - tot[i]]).filter(x => x[2] > 0);
  const vuot = R.some(k => cols.some(([l, m]) => XS.M[k][l][m] > availOf(k, l, m) - (l === 'TL' ? XS.M[k].TLN[m] : 0)));
  $('#mtnote').innerHTML = thieu.length ? `<span class="warn">Kho chưa đủ: ${thieu.map(([l, m, n]) => `${n} câu ${TEN_LOAI[l].toLowerCase()} ${m}`).join(', ')} trong phạm vi đã chọn – mở rộng phạm vi hoặc giảm số câu.</span>`
    : vuot ? '<span class="warn">Có ô vượt số câu trong kho (ô đỏ).</span>' : `<span class="okm">Ma trận hợp lệ: ${all} câu, đủ câu trong kho.</span>`
  try { const M = mxModel('plan'), pv = v => M.forms.reduce((s, l) => s + M.sum(l, v) * M.per[l], 0), T = M.T || 1, b = pct(pv('B'), T), hh = pct(pv('H'), T), vd = pct(pv('V'), T);
    $('#mtnote').innerHTML += `<br><span class="hint">Tỉ lệ điểm theo CV 7991: Biết ${b}% · Hiểu ${hh}% · Vận dụng ${vd}% (khuyến nghị Biết + Hiểu khoảng 70%, Vận dụng khoảng 30%; đúng – sai tính theo từng ý).</span>`; } catch (e) {}
}
$('#xlop').addEventListener('click', e => { const b = e.target.closest('[data-xl]'); if (b && !b.disabled && b.dataset.xl !== XS.L) setLop(b.dataset.xl); });
$('#quick').addEventListener('click', e => {
  const g = e.target.closest('[data-gran]'); if (g) { XS.gran = g.dataset.gran; $$('#quick [data-gran]').forEach(x => x.setAttribute('aria-pressed', x === g)); autoMatrix(); return; }
  const b = e.target.closest('[data-qi]'); if (b) setQuick(+b.dataset.qi);
});
$('#tree').addEventListener('change', e => {
  const x = e.target;
  if (x.dataset.d) { x.checked ? XS.off.delete(x.dataset.d) : XS.off.add(x.dataset.d); const s = x.closest('details').querySelector('summary'); const all = x.closest('details').querySelectorAll('[data-d]'), on = [...all].filter(y => y.checked).length; s.textContent = (on < all.length ? on + '/' + all.length : all.length) + ' dạng toán'; autoMatrix(); return; }
  if (x.dataset.k) { x.checked ? XS.scope.add(x.dataset.k) : XS.scope.delete(x.dataset.k); }
  else if (x.dataset.c) { const c = +x.dataset.c; if (c === 7) x.checked ? XS.scope.add('7/0') : XS.scope.delete('7/0'); else XS.chs.find(y => y.c === c).b.forEach(b => x.checked ? XS.scope.add(c + '/' + b.b) : XS.scope.delete(c + '/' + b.b)); }
  $$('#quick [data-qi]').forEach(b => b.setAttribute('aria-pressed', false)); syncTree(); autoMatrix();
});
$('#presets').addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b) return; XS.pre = b.dataset.p; $$('#presets .pre').forEach(x => x.setAttribute('aria-pressed', x === b));
  const p = PRESETS[XS.pre]; if (p.p) XS.parts = JSON.parse(JSON.stringify(p.p)); $('#xtg').value = p.tg; saveField($('#xtg')); autoMatrix();
});
$('#parts').addEventListener('input', e => { const x = e.target; if (!x.dataset.pl) return; XS.parts[x.dataset.pl][x.dataset.pm] = Math.max(0, +x.value || 0); XS.pre = 'tudo'; $$('#presets .pre').forEach(y => y.setAttribute('aria-pressed', y.dataset.p === 'tudo')); clearTimeout(autoMatrix.t); autoMatrix.t = setTimeout(() => { const f = document.activeElement && document.activeElement.dataset; autoMatrix(); if (f && f.pl) { const el = $(`[data-pl="${f.pl}"][data-pm="${f.pm}"]`); if (el) { el.focus(); el.select(); } } }, 400); });
$('#mt').addEventListener('change', e => {
  const x = e.target; if (!x.dataset.mk) return; XS.M[x.dataset.mk][x.dataset.ml][x.dataset.mm] = Math.max(0, +x.value || 0);
  LOAI.forEach(l => MDS.forEach(m => XS.parts[l][m] = rowsOf().reduce((s, k) => s + XS.M[k][l][m], 0)));
  XS.pre = 'tudo'; $$('#presets .pre').forEach(y => y.setAttribute('aria-pressed', y.dataset.p === 'tudo')); drawParts(); drawMatrix();
});

/* ---------- Bốc câu, trộn mã đề ---------- */
const xi = k => (XS && XS.info && XS.info[k] != null) ? String(XS.info[k]) : String((document.getElementById('x' + k) || {}).value || '');
/* bản 311: đáp án trắc nghiệm có thể ghi bằng chữ cái (A–D) hoặc bằng chính nội dung phương án đúng (vd "$3$") */
const daIdx = q => { const d = String((q && q.da) || '').trim(); if (/^[ABCD]$/.test(d)) return 'ABCD'.indexOf(d); if (!d) return -1; const n = x => String(x || '').replace(/\s+/g, '').replace(/^\$+|\$+$/g, ''); return ((q && q.op) || []).findIndex(o => n(o) === n(d)); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MDR = { NB: 0, TH: 1, VD: 2, VDC: 3 };
const gocOf = q => String(q.goc || q.ma || q.id);   // bản nhân (-B1…) cùng "gốc" với câu thật
function generate(mode) {
  const R = rowsOf(), used = new Set(), gU = new Set(), base = [], miss = [];
  LOAI.forEach(l => R.forEach(k => MDS.forEach(m => {
    const n = XS.M[k][l][m]; if (!n) return;
    const p0 = freshSort(pool(k, l, m).filter(q => !used.has(q.id))).sort((a, b) => gU.has(gocOf(a)) - gU.has(gocOf(b)));   // bản 145: tránh 2 câu cùng gốc trong một đề
    const p = typeof ycdChon === 'function' ? ycdChon(k, m, p0, n) : p0.slice(0, n);   // bản 340: có bản đặc tả tải lên → ưu tiên câu khớp từng yêu cầu cần đạt
    if (p.length < n) miss.push(`${n - p.length} câu ${TEN_LOAI[l].toLowerCase()} ${m} (${rowName(k)})`);
    p.forEach(q => { used.add(q.id); gU.add(gocOf(q)); base.push({ q, l, m, k }); });
  })));
  const ri = Object.fromEntries(R.map((k, i) => [k, i]));
  base.sort((a, b) => LOAI.indexOf(a.l) - LOAI.indexOf(b.l) || MDR[a.m] - MDR[b.m] || ri[a.k] - ri[b.k]);
  if (typeof mtupOrd === 'function') mtupOrd(base);   // bản 344: ma trận tải lên → đánh số câu đúng như ma trận (Phần II câu 1, 2, 3, 4…)
  XS.gen = { base, used, miss, mode: mode === 'khac' ? 'khac' : 'cung', alt: [], uAll: new Set(used) }; buildVariants(); histPend('xuat', base.map(x => x.q));
  return miss;
}
/* Bản 145 – "Tạo đề khác bộ câu hỏi": mỗi mã đề sau có bộ câu riêng, giữ đúng ma trận (bài · loại câu · mức độ).
   Thứ tự ưu tiên câu thay: ① bản nhân cùng gốc (câu thật, chỉ thay số) → ② câu khác cùng dạng → ③ câu khác cùng bài; không trùng câu giữa các mã đề. */
function altFor(x, used, gv) {
  const P = pool(x.k, x.l, x.m), g = gocOf(x.q), ok = q => !used.has(q.id) && !gv.has(gocOf(q));
  let c = gv.has(g) ? [] : BANK.filter(q => gocOf(q) === g && q.id !== x.q.id && q.c === x.q.c && q.loai === x.q.loai && q.md === x.m && !used.has(q.id)), src = 'ban';
  if (!c.length) { c = P.filter(q => q.ed === x.q.ed && ok(q)); src = 'dang'; }
  if (!c.length) { c = P.filter(ok); src = 'bai'; }
  if (!c.length) { c = P.filter(q => !used.has(q.id)); src = 'bai'; }
  if (!c.length) return { q: x.q, l: x.l, m: x.m, k: x.k, src: 'trung' };   // kho hết câu: tạm dùng lại câu của mã đầu
  return { q: freshSort(c)[0], l: x.l, m: x.m, k: x.k, src };
}
function mkAlt() {
  const g = XS.gen, gv = new Set();
  return g.base.map((x, bi) => { const a = altFor(x, g.uAll, gv); a.bi = bi; if (a.src !== 'trung') g.uAll.add(a.q.id); gv.add(gocOf(a.q)); return a; });
}
function altStat() {
  const g = XS.gen, n = Math.max(1, Math.min(12, +$('#xso').value || 1)), st = { ban: 0, dang: 0, bai: 0, trung: 0 };
  for (let v = 1; v < n; v++) (g.alt[v] || []).forEach(a => st[a.src]++);
  return st;
}
function buildVariants() {
  const I = XS.up ? XS.info : null, n = Math.max(1, Math.min(12, +(I ? I.so : $('#xso').value) || 1)), ma0 = +(I ? I.ma0 : $('#xma').value) || 101, tc = I ? !!I.tc : $('#xtc').checked, tp = I ? !!I.tp : $('#xtp').checked;
  XS.gen.vars = [];
  for (let v = 0; v < n; v++) {
    const parts = {};
    LOAI.forEach(l => {
      let src = XS.gen.base;
      if (XS.gen.mode === 'khac' && v > 0) { if (!XS.gen.alt[v]) XS.gen.alt[v] = mkAlt(); src = XS.gen.alt[v]; }
      let arr = src.filter(x => x.l === l); if (v > 0 && tc) arr = shuffle(arr);
      parts[l] = arr.map(x => {
        const it = { x };
        if (l === 'TN') { const perm = tp ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3]; it.perm = perm; it.key = 'ABCD'[perm.indexOf(daIdx(x.q))] || ''; }
        else it.key = x.q.da;
        return it;
      });
    });
    XS.gen.vars.push({ ma: String(ma0 + v), parts });
  }
  XS.ma = Math.min(XS.ma || 0, n - 1);
  histPend('xuat', XS.gen.base.map(x => x.q).concat(XS.gen.mode === 'khac' ? XS.gen.alt.slice(1, n).flat().map(a => a.q) : []));
}
function swapQ(i, v) {
  const g = XS.gen;
  if (v > 0 && g.mode === 'khac' && g.alt[v]) {
    const cur = g.alt[v][i], gv = new Set(g.alt[v].filter((_, j) => j !== i).map(a => gocOf(a.q))), a = altFor(g.base[i], new Set([...g.uAll, cur.q.id]), gv);
    if (a.src === 'trung') { toast('Kho không còn câu khác cùng bài, cùng loại, cùng mức độ để đổi.'); return; }
    if (cur.src !== 'trung') g.uAll.delete(cur.q.id); a.bi = i; g.alt[v][i] = a; g.uAll.add(a.q.id);
    buildVariants(); renderPreview(); toast(`Đã đổi câu ở mã ${g.vars[v].ma}` + (a.src === 'ban' ? ' (câu tương tự, chỉ thay số).' : '.')); return;
  }
  const x = g.base[i], cand = freshSort(pool(x.k, x.l, x.m).filter(q => !g.used.has(q.id) && !(g.uAll && g.uAll.has(q.id))));
  if (!cand.length) { toast('Kho không còn câu khác cùng bài, cùng loại, cùng mức độ để đổi.'); return; }
  g.used.delete(x.q.id); g.uAll && g.uAll.delete(x.q.id); x.q = cand[0]; g.used.add(x.q.id); g.uAll && g.uAll.add(x.q.id); buildVariants(); renderPreview(); toast('Đã đổi câu và trộn lại các mã đề.');
}
function genNote() {
  const g = XS.gen, n = g.base.length, so = g.vars.length;
  let t = `Đã tạo ${so} mã đề, mỗi mã ${n} câu – ` + (g.mode === 'khac' ? 'mỗi mã một bộ câu riêng, cùng ma trận và mức độ.' : 'cùng bộ câu hỏi, trộn thứ tự.');
  if (g.mode === 'khac' && so > 1) { const st = altStat(), parts = []; if (st.ban) parts.push(`${st.ban} câu tương tự chỉ thay số`); if (st.dang) parts.push(`${st.dang} câu cùng dạng`); if (st.bai) parts.push(`${st.bai} câu cùng bài`); t += ' Các mã sau dùng: ' + parts.join(', ') + '.'; if (st.trung) t += ` Kho thiếu câu nên ${st.trung} câu phải lặp lại từ mã đầu.`; }
  if (g.miss.length) t += ' Thiếu: ' + g.miss.join('; ') + '.';
  $('#gennote').textContent = t;
}
const genRun = mode => async () => {
  const R = rowsOf(); if (!R.length) { toast('Thầy cô chọn ít nhất một bài trong phạm vi.'); return; }
  generate(mode); const n = XS.gen.base.length; if (!n) { toast('Ma trận đang trống.'); return; }
  $$('#gen,#gen2').forEach(b => b.setAttribute('aria-pressed', b.id === (mode === 'khac' ? 'gen2' : 'gen'))); genNote();
  $('#preview').hidden = false; XS.tab = 'de'; $$('#ptabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.k === 'de'));
  await renderPreview(); $('#preview').scrollIntoView({ behavior: 'smooth' });
  window.DUNGTHU && window.DUNGTHU.used('Tạo đề Toán ' + XS.L + ' (' + (mode === 'khac' ? 'khác bộ câu' : 'cùng bộ câu') + '): ' + (($('#xten') || {}).value || ''));
};
$('#gen').addEventListener('click', genRun('cung'));
$('#gen2').addEventListener('click', genRun('khac'));
['xso', 'xma', 'xtc', 'xtp'].forEach(id => $('#' + id).addEventListener('change', () => { if (XS && XS.gen) { buildVariants(); genNote(); renderPreview(); } }));

/* ---------- Xem trước A4 ---------- */
const PHAN = {
  TN: n => `PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu ${n}. Mỗi câu hỏi thí sinh chỉ chọn một phương án.`,
  DS: n => `PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu ${n}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.`,
  TLN: n => `PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu ${n}.`,
  TL: n => `PHẦN IV. Tự luận. Thí sinh trình bày lời giải từ câu 1 đến câu ${n}.`
};
const plainLen = s => String(s).replace(/\\(dfrac|frac)/g, '').replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}$\\^_ ]/g, '').length;
const opLayout = ops => { const L = Math.max(...ops.map(plainLen)); return XS && XS.up ? (L <= 11 ? 4 : L <= 30 ? 2 : 1) : (L <= 16 ? 4 : L <= 38 ? 2 : 1); };   // bản 301: đề thầy cô tải lên chia cột chặt hơn (công thức dài không chồng nhau)
/* Bản 301: ⟦H:mã⟧ trong nội dung câu = hình chèn đúng chỗ (file Word thầy cô tải lên) */
const hTok = h => String(h).replace(/⟦H:([\w-]+)⟧/g, (m, id) => { const v = himg(id); return v ? `<img class="fig${v.startsWith('<svg') ? ' fsvg' : ''}" src="${himgSrc(id)}" alt="Hình">` : '<i>[hình]</i>'; });
const tx = s => hTok(esc(s).replace(/\n/g, '<br>'));
function solHTML(s, tail) {
  const L = String(s || '').split('\n'); let kli = -1; L.forEach((x, i) => { if (/^\s*Kết luận\s*[:.]/.test(x)) kli = i; });
  const tl = tail ? ` <span class="kl">${esc(tail)}</span>` : '';
  return L.map((line, li) => {
    if (li === kli && tl) { const m0 = line.match(/^(\s*Kết luận\s*[:.])(.*)$/); return `<div><span class="kl">${esc(m0[1])}</span>${esc(m0[2])}${tl}</div>`; }
    let m = line.match(/^(\s*Bước\s*\d+\s*[:.])(.*)$/); if (m) return `<div><span class="bk">${esc(m[1])}</span>${esc(m[2])}</div>`;
    m = line.match(/^(\s*Kết luận\s*[:.])(.*)$/); if (m) return `<div><span class="kl">${esc(m[1])}</span>${esc(m[2])}</div>`;
    m = line.match(/^(\s*(?:Phân tích chung|[a-d]\)\s*(?:Đúng|Sai))\s*[:.]?)(.*)$/); if (m) return `<div><b>${esc(m[1])}</b>${esc(m[2])}</div>`;
    return `<div>${esc(line)}</div>`;
  }).join('').replace(/⟦H:[\w-]+⟧/g, m => hTok(m)) + (tail && kli < 0 ? `<div>${tl}</div>` : '');
}
function qHTML(it, i, l, opt) {
  const q = it.x.q; let h = `<div class="q"><span class="c">${opt.lab || `Câu ${i + 1}.`}</span> ${tx(q.nd)}`;
  if (q.img && himg(q.img)) h += `<img class="fig${himg(q.img).startsWith('<svg') ? ' fsvg' : ''}" src="${himgSrc(q.img)}" alt="Hình vẽ câu ${i + 1}">`;
  if (opt.swap) h += `<button class="swap" data-sw="${it.x.bi != null ? it.x.bi : XS.gen.base.indexOf(it.x)}" data-sv="${XS.ma}" title="Đổi sang câu khác cùng bài, cùng mức độ">↻ Đổi câu</button>${it.x.src === 'ban' ? '<span class="swap" style="cursor:default;border-style:dashed" title="Câu thật tương tự câu ở mã đầu, chỉ thay số">≈ tương tự mã đầu</span>' : ''}`;
  if (l === 'TN') { const ops = it.perm.map(p => q.op[p]); h += `<div class="ops o${opLayout(ops)}">${ops.map((o, j) => `<div><b>${'ABCD'[j]}.</b> ${tx(o)}</div>`).join('')}</div>`; }
  if (l === 'DS') h += `<div class="ops o1">${q.op.map((o, j) => `<div><b>${'abcd'[j]})</b> ${tx(o)}</div>`).join('')}</div>`;
  h += '</div>';
  if (opt.lines) h += linesDiv(typeof opt.lines === 'number' ? opt.lines : nLines(it, l));
  return h;
}
function headHTML(v) {
  return `<img class="ban" alt="Banner giáo viên" src="${BANNER.hURL}">${GV.dv ? `<div class="md">${esc(GV.dv.toUpperCase())}</div>` : ''}<div class="tt">${esc(xi('ten'))}</div><div class="dv">${esc(dongVang())}</div><div class="ln">Môn: Toán ${XS.L} · Năm học ${esc(xi('nam'))}<br>Thời gian làm bài: ${esc(xi('tg'))} phút (không kể thời gian phát đề)</div>${v ? `<div class="md">Mã đề: ${esc(v.ma)}</div>` : ''}`;
}
const diemOf = cnt => { const n = l => cnt[l] || 0; const d = { TN: .25, DS: 1, TLN: .5 }; const used = n('TN') * .25 + n('DS') + n('TLN') * .5; d.TL = n('TL') ? Math.max(.5, Math.round((10 - used) / n('TL') * 4) / 4) : 0; return d; };
const diem = () => { const p = XS.gen.vars[0].parts; return diemOf(Object.fromEntries(LOAI.map(l => [l, p[l].length]))); };
const fmtD = x => String(Math.round(x * 100) / 100).replace('.', ',');
function deHTML(v, opt) {
  let h = headHTML(v);
  LOAI.forEach(l => { const a = v.parts[l]; if (!a.length) return; h += `<h4>${PHAN[l](a.length)}</h4>` + a.map((it, i) => qHTML(it, i, l, opt)).join(''); });
  return h + '<p style="text-align:center;font-weight:700">——— HẾT ———</p>';
}
function bangDA(v) {
  let h = `<p><b>Mã đề ${esc(v.ma)}</b></p>`;
  [['TN', 'Phần I'], ['DS', 'Phần II'], ['TLN', 'Phần III']].forEach(([l, t]) => { const a = v.parts[l]; if (!a.length) return; h += `<table><tr><th>${t} · Câu</th>${a.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr><tr><td><b>Đáp án</b></td>${a.map(it => `<td>${esc(it.key)}</td>`).join('')}</tr></table>`; });
  return h;
}
function daHTML() {
  const v0 = XS.gen.vars[0], d = diem(), VS = XS.gen.mode === 'khac' ? XS.gen.vars : [v0]; let h = '';
  VS.forEach((vv, vi) => { h += (vi ? `<div class="pb">Mã đề ${esc(vv.ma)}</div>` : headHTML(null)) + `<div class="md" style="color:#C00000">ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT (mã đề ${esc(vv.ma)})</div>`;
  LOAI.forEach(l => { const a = vv.parts[l]; if (!a.length) return; h += `<h4>${PHAN[l](a.length).split('.')[0]}. ${TEN_LOAI[l]}</h4>`;
    a.forEach((it, i) => { const q = it.x.q; h += `<div class="frame">${qHTML(it, i, l, {})}</div><div class="lg">Lời giải</div><div class="sol">${solHTML(q.lg, l === 'TN' ? `Chọn ${it.key}.` : '')}${l === 'TN' ? '' : l === 'DS' ? `<div><span class="kl">Đáp án: ${[...it.key].map((c, j) => 'abcd'[j] + ') ' + (c === 'Đ' ? 'Đúng' : 'Sai')).join(', ')}.</span></div>` : `<div><span class="kl">Đáp số: ${esc(it.key)}.</span></div>`}</div>`; }); }); });
  h += '<div class="pb">Bảng đáp án các mã đề</div><h4>Bảng đáp án</h4>' + XS.gen.vars.map(bangDA).join('');
  h += `<h4>Hướng dẫn chấm</h4><ul>${v0.parts.TN.length ? `<li>Phần I: mỗi câu đúng ${String(d.TN).replace('.', ',')} điểm.</li>` : ''}${v0.parts.DS.length ? '<li>Phần II: mỗi câu đúng 1 ý được 0,1 điểm; 2 ý 0,25 điểm; 3 ý 0,5 điểm; cả 4 ý 1 điểm.</li>' : ''}${v0.parts.TLN.length ? `<li>Phần III: mỗi câu đúng ${String(d.TLN).replace('.', ',')} điểm.</li>` : ''}${v0.parts.TL.length ? `<li>Phần IV: mỗi câu ${String(d.TL).replace('.', ',')} điểm, chấm theo các bước của lời giải.</li>` : ''}</ul>`;
  return XS.up ? h : h + mtHTML(true);
}
/* =====================================================================
   MA TRẬN + BẢN ĐẶC TẢ THEO CÔNG VĂN 7991 (mẫu tổ Toán): Biết · Hiểu · Vận dụng
   ===================================================================== */
const LV = { NB: 'B', TH: 'H', VD: 'V', VDC: 'V' }, LVS = ['B', 'H', 'V'], TEN_LV = { B: 'Biết', H: 'Hiểu', V: 'VD' };
// Mức độ 4 ý a) b) c) d) của câu đúng sai theo mức độ chung của câu (thầy cô chỉnh ở đây nếu muốn)
const DSY = { NB: 'BBBH', TH: 'BBHH', VD: 'BBHV', VDC: 'BHVV' };
const HT = { TN: 'Nhiều lựa chọn', DS: 'Đúng – Sai', TLN: 'Trả lời ngắn', TL: 'Tự luận' };
let LT = null; const LT_READY = getJ('lt').then(j => { LT = j; }).catch(() => { LT = {}; });
const bkey = k => k.split('/').slice(0, 2).join('/');
const bName = k => { const n = rowName(bkey(k)); return n.replace(/^Bài\s*\d+\.\s*/, ''); };
/* src: 'gen' (đề đã tạo, mã đề gốc) hoặc 'plan' (ma trận đang lập ở bước 4) */
function mxModel(src) {
  const rows = new Map(), cell = () => ({ n: 0, lab: [] }), get = k => { k = bkey(k); if (!rows.has(k)) { const r = { k, c: {} }; LOAI.forEach(l => { r.c[l] = { B: cell(), H: cell(), V: cell() }; }); rows.set(k, r); } return rows.get(k); };
  const cnt = { TN: 0, DS: 0, TLN: 0, TL: 0 }, dsl = {};
  if (src === 'gen') {
    const v0 = XS.gen.vars[0];
    LOAI.forEach(l => v0.parts[l].forEach((it, i) => {
      const r = get(it.x.k), m = it.x.m; cnt[l]++;
      if (l === 'DS') { [...DSY[m]].forEach((lv, j) => { const c = r.c.DS[lv]; c.n++; (c.lab[i + 1] = c.lab[i + 1] || []).push('abcd'[j]); }); }
      else { const c = r.c[l][LV[m]]; c.n++; c.lab.push(i + 1); }
    }));
  } else {
    rowsOf().forEach(k => LOAI.forEach(l => MDS.forEach(m => { const n = (XS.M[k] && XS.M[k][l][m]) || 0; if (!n) return; const r = get(k); cnt[l] += n;
      if (l === 'DS') [...DSY[m]].forEach(lv => { r.c.DS[lv].n += n; }); else r.c[l][LV[m]].n += n; })));
  }
  const d = diemOf(cnt), per = { TN: d.TN, DS: .25, TLN: d.TLN, TL: d.TL };
  const forms = ['TN', 'DS', 'TLN'].concat(cnt.TL ? ['TL'] : []);
  const order = rowsOf().map(bkey).filter((k, i, a) => a.indexOf(k) === i);
  const list = order.filter(k => rows.has(k) && LOAI.some(l => LVS.some(v => rows.get(k).c[l][v].n))).map(k => rows.get(k));
  const chs = []; list.forEach(r => { const c = +r.k.split('/')[0]; let g = chs[chs.length - 1]; if (!g || g.c !== c) { const ch = XS.chs.find(x => x.c === c); g = { c, t: ch ? ch.t : '', rows: [] }; chs.push(g); } g.rows.push(r); });
  list.forEach(r => { r.pt = forms.reduce((s, l) => s + LVS.reduce((a, v) => a + r.c[l][v].n * per[l], 0), 0); r.tot = Object.fromEntries(LVS.map(v => [v, forms.reduce((s, l) => s + r.c[l][v].n, 0)])); });
  const sum = (l, v) => list.reduce((s, r) => s + r.c[l][v].n, 0);
  return { src, chs, list, forms, cnt, d, per, sum, T: forms.reduce((s, l) => s + LVS.reduce((a, v) => a + sum(l, v) * per[l], 0), 0) };
}
const labTxt = (M, c, l) => { if (!c.n) return ''; if (M.src === 'gen' && l === 'DS') return c.lab.map((x, i) => x ? i + x.join(',') : '').filter(Boolean).join('; '); return String(c.n); };
const pct = (x, T) => Math.round(x / (T || 1) * 1000) / 10;
const chName = t => String(t || '').replace(/^Chương\s+([IVXLC]+)\.\s*/i, (a, r) => `Chương ${r}. `);
const mtTitle = () => { const t = xi('ten').trim().toUpperCase(); return (/^ĐỀ\s/.test(t) ? 'MA TRẬN ' + t : 'MA TRẬN ĐỀ ' + t) + ' NĂM HỌC ' + xi('nam'); };
const dtTitle = () => mtTitle().replace(/^MA TRẬN/, 'BẢN ĐẶC TẢ');
const monLine = () => `MÔN: TOÁN – KHỐI: ${XS.L} – THỜI GIAN LÀM BÀI: ${xi('tg')} PHÚT`;
/* Lưới bảng chung cho HTML và Word: mảng hàng, mỗi ô {t, span, rspan, b, left, red, gray, ycd} */
function mxGrid(M) {
  const F = M.forms, tn = F.filter(l => l !== 'TL'), hasTL = F.includes('TL'), H = [];
  H.push([{ t: 'TT', rspan: 4 }, { t: 'Chương/\nchủ đề', rspan: 4 }, { t: 'Nội dung/đơn vị kiến thức', rspan: 4 }, { t: 'Mức độ đánh giá', span: 3 * F.length }, { t: 'Tổng', span: 3, rspan: 3 }, { t: 'Tỉ lệ % điểm', rspan: 4 }]);
  H.push([{ t: 'TNKQ', span: 3 * tn.length, red: true }].concat(hasTL ? [{ t: 'Tự luận', span: 3, rspan: 2, red: true }] : []));
  H.push(tn.map(l => ({ t: HT[l], span: 3, i: true })));
  H.push(F.concat(['SUM']).flatMap(() => LVS.map(v => ({ t: TEN_LV[v] }))));
  const B = []; let tt = 0;
  M.chs.forEach(g => { tt++; g.rows.forEach((r, ri) => {
    const row = ri === 0 ? [{ t: String(tt), rspan: g.rows.length, b: true }, { t: chName(g.t), rspan: g.rows.length, b: true, left: true }] : [];
    row.push({ t: bName(r.k), left: true });
    F.forEach(l => LVS.forEach(v => row.push({ t: labTxt(M, r.c[l][v], l) })));
    LVS.forEach(v => row.push({ t: r.tot[v] || '', b: true }));
    row.push({ t: pct(r.pt, M.T) + '%', b: true }); B.push(row); }); });
  const n3 = { t: '', span: 3 }, ptL = (l, v) => M.sum(l, v) * M.per[l], ptV = v => F.reduce((s, l) => s + ptL(l, v), 0), cV = v => F.reduce((s, l) => s + M.sum(l, v), 0);
  B.push([{ t: 'Tổng số câu/ý', span: 3, b: true, right: true }, ...F.flatMap(l => LVS.map(v => ({ t: M.sum(l, v), b: true }))), ...LVS.map(v => ({ t: cV(v), b: true })), { t: '', gray: true }]);
  B.push([{ t: 'Số điểm', span: 3, b: true, right: true }, ...F.flatMap(l => LVS.map(v => ({ t: fmtD1(ptL(l, v)), b: true }))), ...LVS.map(v => ({ t: fmtD1(ptV(v)), b: true })), { t: '', gray: true }]);
  B.push([{ t: 'Tổng số điểm', span: 3, b: true, right: true }, ...F.map(l => ({ t: fmtD1(LVS.reduce((a, v) => a + ptL(l, v), 0)), span: 3, b: true, red: true })), { t: fmtD1(M.T), span: 3, b: true, red: true }, { t: '', gray: true }]);
  B.push([{ t: 'Tỉ lệ %', span: 3, b: true, right: true }, ...F.map(l => ({ t: pct(LVS.reduce((a, v) => a + ptL(l, v), 0), M.T) + '%', span: 3, b: true })), ...LVS.map(v => ({ t: pct(ptV(v), M.T) + '%', b: true })), { t: '100%', b: true }]);
  return { H, B, nCols: 3 + 3 * F.length + 3 + 1 };
}
function dtGrid(M) {
  const F = M.forms, tn = F.filter(l => l !== 'TL'), hasTL = F.includes('TL'), H = [];
  H.push([{ t: 'TT', rspan: 4 }, { t: 'Chương/\nchủ đề', rspan: 4 }, { t: 'Nội dung/đơn vị kiến thức', rspan: 4 }, { t: 'Yêu cầu cần đạt', rspan: 4 }, { t: 'Số câu hỏi ở các mức độ đánh giá', span: 3 * F.length }]);
  H.push([{ t: 'TNKQ', span: 3 * tn.length, red: true }].concat(hasTL ? [{ t: 'Tự luận', span: 3, rspan: 2, red: true }] : []));
  H.push(tn.map(l => ({ t: HT[l], span: 3, i: true })));
  H.push(F.flatMap(() => LVS.map(v => ({ t: TEN_LV[v] }))));
  const B = []; let tt = 0;
  M.chs.forEach(g => { tt++; g.rows.forEach((r, ri) => {
    const row = ri === 0 ? [{ t: String(tt), rspan: g.rows.length, b: true }, { t: chName(g.t), rspan: g.rows.length, b: true }] : [];
    row.push({ t: bName(r.k) }); row.push({ ycd: ycdOf(r), left: true });
    F.forEach(l => LVS.forEach(v => row.push({ t: labTxt(M, r.c[l][v], l) }))); B.push(row); }); });
  B.push([{ t: 'Tổng số câu/ý', span: 4, b: true, right: true }, ...F.flatMap(l => LVS.map(v => ({ t: M.sum(l, v), b: true })))]);
  return { H, B };
}
/* Yêu cầu cần đạt của bài: theo dữ liệu chương trình (lt.json) – thiếu thì lấy tên các dạng toán có trong đề */
function ycdOf(r) {
  const u = XS.ycd && XS.ycd[r.k]; if (u && u.length) return u;   // bản 340: yêu cầu cần đạt từ bản đặc tả thầy cô tải lên
  const [c, b] = r.k.split('/').map(Number), x = LT && LT[XS.L] && LT[XS.L][b];
  if (x && c !== 7 && b) return [['Nhận biết', x.nb], ['Thông hiểu', x.th], ['Vận dụng', x.vd]].filter(y => y[1] && y[1].length);
  const ds = XS.gen ? [...new Set(XS.gen.base.filter(y => bkey(y.k) === r.k).map(y => dgTen(y.q)))] : [];
  return [['Nội dung', ds.length ? ds : ['Kiến thức tổng hợp của chương/chủ đề.']]];
}
const fmtD1 = x => { const v = Math.round(x * 100) / 100; return (Number.isInteger(v) ? v.toFixed(1) : String(v)).replace('.', ','); };
function cachTinh(M) {
  const r = [];
  if (M.cnt.TN) r.push(['TNKQ', HT.TN, `Có ${M.cnt.TN} câu. Mỗi câu hỏi có 04 phương án, thí sinh chỉ chọn 01 phương án. Mỗi câu trả lời đúng thí sinh được ${fmtD(M.d.TN)} điểm.`]);
  if (M.cnt.DS) r.push(['TNKQ', HT.DS, `Có ${M.cnt.DS} câu. Mỗi câu hỏi có 04 ý a), b), c), d), thí sinh chọn đúng hoặc sai.\n– Chọn chính xác 01 ý trong 01 câu hỏi được 0,1 điểm;\n– Chọn chính xác 02 ý trong 01 câu hỏi được 0,25 điểm;\n– Chọn chính xác 03 ý trong 01 câu hỏi được 0,5 điểm;\n– Chọn chính xác cả 04 ý trong 01 câu hỏi được 1,0 điểm.`]);
  if (M.cnt.TLN) r.push(['TNKQ', HT.TLN, `Có ${M.cnt.TLN} câu. Mỗi câu trả lời đúng thí sinh được ${fmtD(M.d.TLN)} điểm.`]);
  if (M.cnt.TL) r.push(['Tự luận', HT.TL, `Có ${M.cnt.TL} câu, mỗi câu ${fmtD(M.d.TL)} điểm, chấm theo các bước của lời giải.`]);
  return r;
}
function gridHTML(G, cls) {
  const td = (c, th) => { const a = (c.span ? ` colspan="${c.span}"` : '') + (c.rspan ? ` rowspan="${c.rspan}"` : ''), st = [c.left ? 'text-align:left' : '', c.right ? 'text-align:right' : '', c.red ? 'color:#C00000' : '', c.i ? 'font-style:italic;font-weight:400' : '', c.b && !th ? 'font-weight:700' : '', c.gray ? 'background:#E7E6E6' : ''].filter(Boolean).join(';');
    const body = c.ycd ? c.ycd.map(([h, xs]) => `<div class="yc"><b><i>${h}:</i></b>${xs.map(t => `<div>– ${esc(t)}</div>`).join('')}</div>`).join('') : esc(String(c.t ?? '')).replace(/\n/g, '<br>');
    return `<${th ? 'th' : 'td'}${a}${st ? ` style="${st}"` : ''}>${body}</${th ? 'th' : 'td'}>`; };
  return `<div class="scroll"><table class="${cls}">${G.H.map(r => `<tr>${r.map(c => td(c, true)).join('')}</tr>`).join('')}${G.B.map(r => `<tr>${r.map(c => td(c, false)).join('')}</tr>`).join('')}</table></div>`;
}
function mtHTML(noHead, src = 'gen') {
  const M = mxModel(src);
  if (!M.list.length) return '<p>Chưa có câu nào trong ma trận.</p>';
  let h = `<div class="mthead"><div><b><u>TỔ: TOÁN</u></b>${GV.dv ? `<br>${esc(GV.dv.toUpperCase())}` : ''}</div><div><b>${esc(mtTitle())}</b><br><b><u>${esc(monLine())}</u></b></div></div>`;
  h += gridHTML(mxGrid(M), 'mx');
  h += `<h4 style="text-align:center">CÁCH THỨC TÍNH ĐIỂM</h4><table class="mx"><tr><th>Hình thức</th><th>Dạng câu hỏi</th><th>Cách tính điểm</th></tr>${cachTinh(M).map(([a, b, c]) => `<tr><td><b>${a}</b></td><td><i>${b}</i></td><td style="text-align:left">${esc(c).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;
  h += `<h4 style="text-align:center;margin-top:22px">${esc(dtTitle())}<br><u>${esc(monLine())}</u></h4>` + gridHTML(dtGrid(M), 'mx');
  if (src === 'gen') h += `<p class="hint">Ô đúng – sai ghi số câu và ý theo mã đề ${esc(XS.gen.vars[0].ma)} (ví dụ 2a,b là ý a, b của câu 2 phần II). Mức độ từng ý suy từ mức độ của câu: Nhận biết ${DSY.NB}, Thông hiểu ${DSY.TH}, Vận dụng ${DSY.VD} (B = Biết, H = Hiểu, V = Vận dụng).</p>`;
  return '<div class="mxsec">' + h + '</div>';
}
async function renderPreview() {
  const P = $(XS.up ? '#upaper' : '#paper'), g = XS.gen; if (!g) return;
  const chips = `<div class="row noprint" style="margin-bottom:10px;font-family:'Be Vietnam Pro'">${g.vars.map((v, i) => `<button class="chip" data-ma="${i}" aria-pressed="${i === XS.ma}">Mã ${esc(v.ma)}</button>`).join('')}</div>`;
  const v = g.vars[XS.ma];
  if (XS.tab === 'de') P.innerHTML = chips + deHTML(v, { swap: !XS.up && (XS.ma === 0 || g.mode === 'khac') });
  else if (XS.tab === 'dd') P.innerHTML = chips + deHTML(v, { lines: true });
  else if (XS.tab === 'da') P.innerHTML = daHTML();
  else P.innerHTML = mtHTML(false);
  if (window.MathJax && MathJax.typesetPromise) { try { await MathJax.startup.promise; await MathJax.typesetPromise([P]); } catch (e) {} }
}
$('#ptabs').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; XS.tab = b.dataset.k; $$('#ptabs button').forEach(x => x.setAttribute('aria-selected', x === b)); renderPreview(); });
$('#paper').addEventListener('click', e => { const s = e.target.closest('[data-sw]'); if (s) { swapQ(+s.dataset.sw, +(s.dataset.sv || 0)); return; } const m = e.target.closest('[data-ma]'); if (m) { XS.ma = +m.dataset.ma; renderPreview(); } });
/* =====================================================================
   4. XUẤT WORD (.docx) – công thức LUÔN là Word Equation (OMML) sửa được, chuyển MathType 1 lệnh
   Bản 124: không bao giờ chèn ảnh công thức. Trước khi xuất app chờ MathJax + omml.js nạp xong
   (trước đây nếu bấm xuất khi bộ công thức chưa nạp xong, app lùi về chèn ảnh).
   ===================================================================== */
let EQS = [];                    // công thức Word (OMML) chờ chèn vào document.xml
let EQFAIL = 0;                  // số công thức phải dùng dạng Equation chữ thường (không dựng được cấu trúc)
const texW = t => Math.max(1, String(t).replace(/\\[a-zA-Z]+/g, 'x').replace(/[{}^_\\\s]/g, '').length) * 7.6;
const loadJS = src => new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s); });
let MJ_P = null;
function eqReady() { // chờ bộ công thức sẵn sàng (tối đa ~40 giây), tự nạp lại nếu thiếu
  if (window.MathJax && MathJax.tex2mml && window.MML2OMML) return Promise.resolve(true);
  if (MJ_P) return MJ_P;
  MJ_P = (async () => {
    const wait = async (ok, ms) => { for (let t = 0; t < ms && !ok(); t += 100) await new Promise(r => setTimeout(r, 100)); return ok(); };
    if (!window.MML2OMML) { await wait(() => window.MML2OMML, 3000); if (!window.MML2OMML) await loadJS('omml.js?v=124'); }
    const mjStarted = () => !!(window.MathJax && MathJax.startup && MathJax.startup.promise);
    if (!(await wait(mjStarted, 20000))) { // CDN chính chậm/bị chặn → nạp bản dự phòng
      await loadJS('https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js');
      await wait(mjStarted, 20000);
    }
    try { if (mjStarted()) await MathJax.startup.promise; } catch (e) {}
    const ok = !!(window.MathJax && MathJax.tex2mml && window.MML2OMML);
    if (!ok) MJ_P = null;
    return ok;
  })();
  return MJ_P;
}
async function needEq() {
  if (window.MathJax && MathJax.tex2mml && window.MML2OMML) return;
  toast('Đang nạp bộ công thức Word Equation…', 40000);
  if (!(await eqReady())) throw new Error('Chưa nạp được bộ công thức (mạng chậm). Thầy cô kiểm tra mạng rồi bấm lại.');
}
// TeX → chữ thường dễ đọc (chỉ dùng khi một công thức không dựng được cấu trúc – vẫn nằm trong Equation)
const TEXU = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', varepsilon: 'ε', epsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', varphi: 'φ', phi: 'φ', omega: 'ω', Omega: 'Ω', sigma: 'σ', Sigma: 'Σ',
  le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', pm: '±', mp: '∓', cdot: '⋅', times: '×', div: '÷', infty: '∞', in: '∈', notin: '∉', subset: '⊂', cup: '∪', cap: '∩', emptyset: '∅', varnothing: '∅',
  Rightarrow: '⇒', Leftrightarrow: '⇔', rightarrow: '→', to: '→', perp: '⊥', parallel: '∥', angle: '∠', circ: '∘', sqrt: '√', int: '∫', sum: '∑', forall: '∀', exists: '∃', mathbb: '', mathrm: '', text: '', left: '', right: '', dfrac: '', frac: '', overrightarrow: '', vec: '', overline: '' };
const texPlain = t => String(t).replace(/\\([a-zA-Z]+)/g, (a, w) => w in TEXU ? TEXU[w] : w).replace(/\\[,;:! ]/g, ' ').replace(/\\\\/g, '; ').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();
const omOpt = (disp, ro) => ({ size: ro.size || 26, bold: !!ro.bold, color: ro.color, ds: !!disp });
async function mml(tex, disp) {
  if (MathJax.tex2mmlPromise) return MathJax.tex2mmlPromise(tex, { display: !!disp }); // tự nạp gói mở rộng nếu công thức cần
  return MathJax.tex2mml(tex, { display: !!disp });
}
async function texOmml(tex, disp, ro) {
  await eqReady();
  const tries = [tex, tex.replace(/\\(?:displaystyle|textstyle|limits|nolimits)\b/g, '').replace(/\\(d|t)frac/g, '\\frac')];
  for (const t of tries) {
    try { const m = await mml(t, disp); if (!/<merror/.test(m)) return MML2OMML(m, omOpt(disp, ro)); } catch (e) {}
  }
  // Không dựng được cấu trúc: vẫn là Word Equation (chữ công thức), không bao giờ là ảnh
  EQFAIL++;
  const X = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const r = `<m:r><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/>${ro.bold ? '<w:b/>' : ''}${ro.color ? `<w:color w:val="${ro.color}"/>` : ''}<w:sz w:val="${ro.size || 26}"/><w:szCs w:val="${ro.size || 26}"/></w:rPr><m:t xml:space="preserve">${X(texPlain(tex))}</m:t></m:r>`;
  return disp ? `<m:oMathPara><m:oMathParaPr><m:jc m:val="center"/></m:oMathParaPr><m:oMath>${r}</m:oMath></m:oMathPara>` : `<m:oMath>${r}</m:oMath>`;
}
let TOCE = [], TOCSET = new Set(), TOCB = 1; // MỤC LỤC tự động: tiêu đề đã gặp (chữ, cấp) + đoạn Word tương ứng
const tocShort = t => String(t || '').replace(/\s+/g, ' ').trim().replace(/^(PHẦN\s+[IVX]+\.\s*[^.]+)\..*$/i, '$1');
const TOCSUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺', 'n': 'ⁿ' };
const tocTex = m => m.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2').replace(/\^\{([0-9n+-]+)\}|\^([0-9n])/g, (a, b, c) => [...(b || c)].map(ch => TOCSUP[ch] || ch).join(''))
  .replace(/\\(left|right|displaystyle|,|;|!)/g, '').replace(/\\(cdot|times)/g, '·').replace(/\\(le|leq)\b/g, '≤').replace(/\\(ge|geq)\b/g, '≥').replace(/\\(ne|neq)\b/g, '≠').replace(/\\infty/g, '∞').replace(/\\pi/g, 'π').replace(/\\alpha/g, 'α').replace(/\\in\b/g, '∈').replace(/\\mathbb\s*\{?R\}?/g, 'ℝ')
  .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\\[a-zA-Z]+/g, '').replace(/[{}]/g, '');
const tocTxt = t => tocShort(String(t || '').replace(/\$([^$]*)\$/g, (a, m) => tocTex(m)));
// mỗi tiêu đề mang 1 trường TC ẩn (chữ ngắn gọn) → mục lục Word lấy đúng chữ đó + số trang
function tocH(p, t, lv) { TOCE.push({ t: tocTxt(t), lv }); TOCSET.add(p); try { p.addChildElement(new window.docx.TextRun({ text: '\u2063TC' + (TOCE.length - 1) + '\u2063' })); } catch (e) {} return p; }
let POS = [], RUNW = 0;           // POS: độ hạ ảnh hình vẽ (nửa point) theo thứ tự ảnh; RUNW: bề rộng ước lượng (px) để chọn cách xếp phương án
const MATH_RE = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\$([^$]+?)\$|\\\(([\s\S]+?)\\\)/g;
async function runs(str, ro = {}) {
  if (/⟦H:[\w-]+⟧/.test(String(str || ''))) {       // bản 301: hình chèn giữa dòng
    const out = []; for (const part of String(str).split(/(⟦H:[\w-]+⟧)/)) { const m = part.match(/^⟦H:([\w-]+)⟧$/); if (m) { const r = await figRun(m[1]); if (r) out.push(r); } else if (part) (await runs(part, ro)).forEach(x => out.push(x)); }
    return out;
  }
  const D = window.docx, out = []; let last = 0, m; str = String(str || ''); MATH_RE.lastIndex = 0;
  const pushT = t => { if (t) { out.push(new D.TextRun(Object.assign({ text: t }, ro))); RUNW += t.length * 7.6; } };
  while ((m = MATH_RE.exec(str))) {
    pushT(str.slice(last, m.index)); last = MATH_RE.lastIndex;
    const tex = (m[1] || m[2] || m[3] || m[4]).trim(), disp = !!(m[1] || m[2]), re = MATH_RE.lastIndex;
    const om = await texOmml(tex, disp, ro); MATH_RE.lastIndex = re;
    out.push(new D.TextRun(Object.assign({ text: '\u2063EQ' + EQS.length + '\u2063' }, ro))); EQS.push(om); RUNW += texW(tex);
  }
  pushT(str.slice(last)); return out;
}
const C_NAVY = '1F3864', C_STEP = '0B5394', C_RED = 'C00000', C_GOLDTXT = 'B8860B';
const dongVang = () => 'TÀI LIỆU CỦA ' + String(GV.ten || '').toUpperCase();
/* Bảng số liệu viết bằng LaTeX ($$\begin{array}{|c|c|}\hline …$$) → bảng Word thật (kẻ khung, sửa được), mỗi ô công thức là Word Equation */
const ARR_RE = /\$\$\s*\\begin\{array\}\{([^{}]*)\}([\s\S]*?)\\end\{array\}\s*\$\$/g;
async function arrTable(spec, body) {
  const D = window.docx, B = { style: D.BorderStyle.SINGLE, size: 6, color: '404040' };
  const rows = body.split(/\\\\/).map(r => r.replace(/\\hline/g, '').trim()).filter(r => r.length).map(r => r.split(/(?<!\\)&/).map(c => c.trim()));
  const nc = Math.max(...rows.map(r => r.length)), W = 9000, cw = Array(nc).fill(Math.floor(W / nc));
  const cell = async (c, head) => {
    const m = c.match(/^\\text(?:bf)?\{([^{}]*)\}$/);
    const kids = !c ? [] : m ? [new D.TextRun({ text: m[1], bold: head, size: 24 })] : await runs('$' + c + '$', { size: 24 });
    return new D.TableCell({ verticalAlign: D.VerticalAlign.CENTER, margins: { left: 60, right: 60, top: 30, bottom: 30 }, children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { line: 240, lineRule: D.LineRuleType.AUTO, before: 0, after: 0 }, children: kids })] });
  };
  const trs = [];
  for (const [ri, r] of rows.entries()) { const cs = []; for (let j = 0; j < nc; j++) cs.push(await cell(r[j] || '', ri === 0)); trs.push(new D.TableRow({ cantSplit: true, children: cs })); }
  return new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, columnWidths: cw, alignment: D.AlignmentType.CENTER, borders: { top: B, bottom: B, left: B, right: B, insideHorizontal: B, insideVertical: B }, rows: trs });
}
async function para(str, o = {}) {
  str = String(str || ''); const RE = new RegExp(ARR_RE.source, 'g');
  const isTbl = (sp, bd) => /\|/.test(sp) || /\\hline/.test(bd);
  RE.lastIndex = 0; let hasT = false, mm; while ((mm = RE.exec(str))) if (isTbl(mm[1], mm[2])) { hasT = true; break; }
  if (hasT) {
    // tách đoạn văn – bảng – đoạn văn, giữ nhãn "Câu n." ở đoạn đầu
    const D = window.docx, out = []; let last = 0, m, first = true; RE.lastIndex = 0;
    while ((m = RE.exec(str))) {
      if (!isTbl(m[1], m[2])) continue;
      const before = str.slice(last, m.index).replace(/\s+$/, ''); last = RE.lastIndex;
      if (before || (first && o.pre)) { (await para(before, Object.assign({}, o, { pre: first ? o.pre : null, keepNext: true, keepLast: true, pbb: first && o.pbb }))).forEach(p => out.push(p)); first = false; }
      out.push(await arrTable(m[1], m[2]));
    }
    const after = str.slice(last).replace(/^\s+/, '');
    if (after) (await para(after, Object.assign({}, o, { pre: first ? o.pre : null, pbb: false }))).forEach(p => out.push(p));
    else out.push(new D.Paragraph({ spacing: { before: 0, after: 40 }, keepNext: !!o.keepLast, children: [] }));
    return out;
  }
  const D = window.docx, lines = str.split('\n'), ps = [];
  for (let i = 0; i < lines.length; i++) {
    const fm = lines[i].trim().match(/^⟦H:([\w-]+)⟧$/);
    if (fm && !(i === 0 && o.pre)) { const f = await figPara(fm[1], { keepNext: !!o.keepNext && (i < lines.length - 1 || !!o.keepLast) }); if (f) { ps.push(f); continue; } }
    const ch = (i === 0 && o.pre ? o.pre : []).concat(await runs(lines[i], o.ro || {})).concat(i === lines.length - 1 && o.post ? o.post : []);
    ps.push(new D.Paragraph(Object.assign({ children: ch, alignment: o.align || D.AlignmentType.JUSTIFIED, spacing: { line: 312, lineRule: D.LineRuleType.AUTO, before: 0, after: o.after ?? 40 }, keepNext: !!o.keepNext && (i < lines.length - 1 || !!o.keepLast), keepLines: true }, o.indent ? { indent: o.indent } : {}, o.border ? { border: o.border, shading: o.shading } : {}, o.tabs ? { tabStops: o.tabs } : {}, i === 0 && o.pbb ? { pageBreakBefore: true } : {})));
  }
  return ps;
}
const FIGS = new Map();
async function figRun(id) {     // bản 301: hình nhỏ nằm giữa dòng chữ
  const D = window.docx; if (!/^[\w-]+$/.test(id)) return null;
  if (!(await figPara(id, {}))) return null; POS.pop();
  const f = FIGS.get(id); if (!f) return null;
  const maxW = 8 / 2.54 * 96, maxH = 5 / 2.54 * 96, sc = Math.min(maxW / f.w, maxH / f.h, 1);
  return new D.ImageRun({ type: 'png', data: f.data, transformation: { width: Math.round(f.w * sc), height: Math.round(f.h * sc) } });
}
async function figPara(id, o) {
  const D = window.docx; if (!/^[\w-]+$/.test(id)) return null;
  let f = FIGS.get(id);
  if (!f) { try { const b64 = himg(id); if (!b64) return null; if (b64.startsWith('<svg')) { f = await svgPng(b64); FIGS.set(id, f); } else { const bin = atob(b64), data = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) data[i] = bin.charCodeAt(i); const bm = await createImageBitmap(new Blob([data], { type: 'image/png' })); f = { data, w: bm.width, h: bm.height }; FIGS.set(id, f); } } catch (e) { return null; } }
  const isSvg = String(himg(id)).startsWith('<svg'), maxW = (isSvg ? 15 : 6.5) / 2.54 * 96, maxH = (isSvg ? 9 : 4.8) / 2.54 * 96, sc = Math.min(maxW / f.w, maxH / f.h, isSvg ? 4 / 3 : 1);
  POS.push(0);
  return new D.Paragraph(Object.assign({ alignment: D.AlignmentType.CENTER, keepNext: !!o.keepNext, keepLines: true, spacing: { before: 60, after: 60, line: 240, lineRule: D.LineRuleType.AUTO }, children: [new D.ImageRun({ type: 'png', data: f.data, transformation: { width: Math.round(f.w * sc), height: Math.round(f.h * sc) } })] }, o.border ? { border: o.border, shading: o.shading } : {}));
}
async function qDocx(it, i, l, o = {}) {
  const D = window.docx, q = it.x.q, fr = o.frame ? { border: { top: { style: D.BorderStyle.DOUBLE, size: 6, color: C_NAVY, space: 4 }, bottom: { style: D.BorderStyle.DOUBLE, size: 6, color: C_NAVY, space: 4 }, left: { style: D.BorderStyle.DOUBLE, size: 6, color: C_NAVY, space: 4 }, right: { style: D.BorderStyle.DOUBLE, size: 6, color: C_NAVY, space: 4 } }, shading: { type: D.ShadingType.CLEAR, fill: 'FBF8EE', color: 'auto' } } : {};
  const kl = !!(o.lines || o.frame);
  let ps = await para(q.nd, Object.assign({ keepNext: true, keepLast: l === 'TN' || l === 'DS' || kl || !!q.img, pre: [new D.TextRun({ text: `${o.lab || `Câu ${i + 1}.`} `, bold: true, color: C_NAVY })] }, fr));
  if (q.img) { const f = await figPara(q.img, Object.assign({ keepNext: l === 'TN' || l === 'DS' || kl }, fr)); if (f) ps.push(f); }
  if (l === 'TN') {
    const ops = it.perm.map(p => q.op[p]), W = 9071, lab = j => new D.TextRun({ text: 'ABCD'[j] + '. ', bold: true, color: C_NAVY });
    const oruns = [], ow = [];
    for (const op of ops) { RUNW = 0; oruns.push(await runs(op.replace(/\n/g, ' '))); ow.push(RUNW + 22); }
    const mw = Math.max(...ow), lay = mw <= 140 ? 4 : mw <= 290 ? 2 : 1;
    const tabs = lay === 4 ? [1, 2, 3].map(k => ({ type: D.TabStopType.LEFT, position: Math.round(W / 4 * k) })) : lay === 2 ? [{ type: D.TabStopType.LEFT, position: Math.round(W / 2) }] : [];
    const groups = lay === 4 ? [[0, 1, 2, 3]] : lay === 2 ? [[0, 1], [2, 3]] : [[0], [1], [2], [3]];
    for (const [gi, g] of groups.entries()) {
      const ch = []; for (const [n, j] of g.entries()) { if (n) ch.push(new D.TextRun({ text: '\t' })); ch.push(lab(j)); oruns[j].forEach(r => ch.push(r)); }
      ps.push(new D.Paragraph(Object.assign({ children: ch, tabStops: tabs, indent: { left: o.frame ? 0 : 284 }, spacing: { line: 312, lineRule: D.LineRuleType.AUTO, after: 20 }, keepNext: gi < groups.length - 1 || kl, keepLines: true }, fr)));
    }
  }
  if (l === 'DS') for (let j = 0; j < 4; j++) ps = ps.concat(await para(q.op[j], Object.assign({ keepNext: true, keepLast: j < 3 || kl, indent: { left: o.frame ? 0 : 284 }, pre: [new D.TextRun({ text: 'abcd'[j] + ') ', bold: true, color: C_NAVY })] }, fr)));
  if (o.lines) ps.push(linesTable(typeof o.lines === 'number' ? o.lines : nLines(it, l)));
  return ps;
}
// dòng kẻ làm bài: mỗi dòng là 1 ô cao đúng 7 mm, kẻ đáy – đều tuyệt đối khi xem trên màn hình (PDF vẽ nét vector cách 7 mm)
function nLines(it, l) { const base = { TN: 3, DS: 5, TLN: 5, TL: 8 }[l] || 4; const lg = it && it.x && it.x.q ? plainLen(it.x.q.lg || '') : 0; return Math.max(base, Math.min(18, Math.round(lg / 80 * 1.2))); }
function linesDiv(n) { n = Math.max(1, Math.round(n) || 1); return `<div class="lines" style="--n:${n}">${'<i></i>'.repeat(n)}</div>`; }
function linesTable(n) {
  const D = window.docx, L = { style: D.BorderStyle.SINGLE, size: 4, color: 'BFBFBF' }, N = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  return new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, borders: { top: N, left: N, right: N, bottom: L, insideHorizontal: L, insideVertical: N },
    rows: Array.from({ length: n }, () => new D.TableRow({ height: { value: 397, rule: D.HeightRule.EXACT }, cantSplit: true, children: [new D.TableCell({ children: [new D.Paragraph({ children: [] })] })] })) });
}
async function solDocx(s, tail) {
  const D = window.docx, ps = [], L = String(s || '').split('\n'); let kli = -1; L.forEach((x, i) => { if (/^\s*Kết luận\s*[:.]/.test(x)) kli = i; });
  const post = tail ? [new D.TextRun({ text: ' ' + tail, bold: true, color: C_RED })] : null;
  for (const [li, line] of L.entries()) {
    let m = line.match(/^(\s*Bước\s*\d+\s*[:.])(.*)$/), pre = null, rest = line;
    if (m) { pre = new D.TextRun({ text: m[1].trim() + ' ', bold: true, color: C_STEP }); rest = m[2]; }
    else if ((m = line.match(/^(\s*Kết luận\s*[:.])(.*)$/))) { pre = new D.TextRun({ text: m[1].trim() + ' ', bold: true, color: C_RED }); rest = m[2]; }
    else if ((m = line.match(/^(\s*(?:Phân tích chung|[a-d]\)\s*(?:Đúng|Sai))\s*[:.]?)(.*)$/))) { pre = new D.TextRun({ text: m[1].trim() + ' ', bold: true }); rest = m[2]; }
    (await para(rest.trim(), { pre: pre ? [pre] : [], post: li === kli ? post : null })).forEach(p => ps.push(p));
  }
  if (post && kli < 0) ps.push(new D.Paragraph({ children: [new D.TextRun({ text: tail, bold: true, color: C_RED })] }));
  return ps;
}
function tbl(rows, head = 1, widths, mar) {
  const D = window.docx, B = { style: D.BorderStyle.SINGLE, size: 4, color: '7F7F7F' };
  return new D.Table(Object.assign({ width: { size: 100, type: D.WidthType.PERCENTAGE }, borders: { top: B, bottom: B, left: B, right: B, insideHorizontal: B, insideVertical: B } }, widths ? { columnWidths: widths, layout: D.TableLayoutType.FIXED, width: { size: widths.reduce((a, b) => a + b, 0), type: D.WidthType.DXA } } : {}, {
    rows: rows.map((r, ri) => new D.TableRow({ tableHeader: ri < head, cantSplit: true, children: r.map((c, ci) => { const o = typeof c === 'object' ? c : { t: c }; return new D.TableCell(Object.assign({ verticalAlign: D.VerticalAlign.CENTER, children: [new D.Paragraph({ alignment: o.left ? D.AlignmentType.LEFT : D.AlignmentType.CENTER, spacing: { line: 260, lineRule: D.LineRuleType.AUTO, before: 20, after: 20 }, children: [new D.TextRun({ text: String(o.t ?? ''), bold: ri < head || o.b, color: ri < head ? C_NAVY : undefined, size: 22 })] })] },
      ri < head ? { shading: { type: D.ShadingType.CLEAR, fill: 'DCE6F2', color: 'auto' } } : {}, mar ? { margins: { left: mar, right: mar, top: 20, bottom: 20 } } : {}, o.span ? { columnSpan: o.span } : {}, o.rspan ? { rowSpan: o.rspan } : {}, widths && r.length === widths.length && widths[ci] ? { width: { size: widths[ci], type: D.WidthType.DXA } } : {})); }) })) }));
}
async function headDocx(v, first) {
  const D = window.docx, ps = [];
  if (GV.dv) ps.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, pageBreakBefore: !first, children: [new D.TextRun({ text: GV.dv.toUpperCase(), bold: true })] }));
  ps.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, pageBreakBefore: !first && !GV.dv, spacing: { before: 60, after: 40 }, children: [new D.TextRun({ text: xi('ten'), bold: true, size: 32, color: C_NAVY })] }));
  ps.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { after: 60 }, children: [new D.TextRun({ text: dongVang(), bold: true, color: C_GOLDTXT })] }));
  ps.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ text: `Môn: Toán ${XS.L} · Năm học ${xi('nam')}`, italics: true })] }));
  ps.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ text: `Thời gian làm bài: ${xi('tg')} phút (không kể thời gian phát đề)`, italics: true })] }));
  if (v) { const p = new D.Paragraph(Object.assign({ alignment: D.AlignmentType.CENTER, spacing: { before: 60, after: 120 }, children: [new D.TextRun({ text: `Mã đề: ${v.ma}`, bold: true, color: C_RED })] }, TOCB > 0 ? { outlineLevel: 0 } : {})); ps.push(TOCB > 0 ? tocH(p, `Mã đề ${v.ma}`, 1) : p); }
  return ps;
}
const partHead = (D, t) => tocH(new D.Paragraph({ outlineLevel: TOCB, keepNext: true, spacing: { before: 160, after: 80 }, alignment: D.AlignmentType.JUSTIFIED, children: [new D.TextRun({ text: String(t).toUpperCase(), bold: true, size: 28, color: C_NAVY })] }), String(t).toUpperCase(), TOCB + 1);
async function buildDoc(kind) {
  await needEq(); const D = window.docx; POS = []; EQS = []; EQFAIL = 0; TOCE = []; TOCSET = new Set(); TOCB = 1; let body = []; const secs = []; await LT_READY;
  const vars = XS.gen ? XS.gen.vars : [], v0 = vars[0]; TOCB = (kind === 'de' || kind === 'dd' || kind === 'dem') && vars.length > 1 ? 1 : 0;
  if (kind === 'de' || kind === 'dd') {
    for (const [vi, v] of vars.entries()) {
      body = body.concat(await headDocx(v, vi === 0));
      for (const l of LOAI) { const a = v.parts[l]; if (!a.length) continue; body.push(partHead(D, PHAN[l](a.length))); for (const [i, it] of a.entries()) body = body.concat(await qDocx(it, i, l, { lines: kind === 'dd' })); }
      body.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { before: 200 }, children: [new D.TextRun({ text: '——— HẾT ———', bold: true })] }));
    }
  } else if (kind === 'da') {
    body = body.concat(await headDocx(null, true));
    for (const [vi, vv] of (XS.gen.mode === 'khac' ? vars : [v0]).entries()) {
    body.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, pageBreakBefore: vi > 0, spacing: { after: 120 }, children: [new D.TextRun({ text: `ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT (mã đề ${vv.ma})`, bold: true, color: C_RED })] }));
    for (const l of LOAI) { const a = vv.parts[l]; if (!a.length) continue; body.push(partHead(D, PHAN[l](a.length).split('.')[0] + '. ' + TEN_LOAI[l]));
      for (const [i, it] of a.entries()) {
        body = body.concat(await qDocx(it, i, l, { frame: true }));
        body.push(new D.Paragraph({ spacing: { before: 60, after: 20 }, keepNext: true, children: [new D.TextRun({ text: 'Lời giải', bold: true, italics: true, color: C_STEP })] }));
        body = body.concat(await solDocx(it.x.q.lg, l === 'TN' ? `Chọn ${it.key}.` : ''));
        const kt = l === 'TN' ? '' : l === 'DS' ? 'Đáp án: ' + [...it.key].map((c, j) => 'abcd'[j] + ') ' + (c === 'Đ' ? 'Đúng' : 'Sai')).join(', ') + '.' : `Đáp số: ${it.key}.`;
        if (kt) body.push(new D.Paragraph({ spacing: { after: 160 }, children: [new D.TextRun({ text: kt, bold: true, color: C_RED })] })); else body.push(new D.Paragraph({ spacing: { after: 100 }, children: [] }));
      } } }
    body.push(tocH(new D.Paragraph({ outlineLevel: 0, pageBreakBefore: true, children: [new D.TextRun({ text: 'BẢNG ĐÁP ÁN CÁC MÃ ĐỀ', bold: true, size: 28, color: C_NAVY })] }), 'BẢNG ĐÁP ÁN CÁC MÃ ĐỀ', 1));
    for (const v of vars) {
      body.push(new D.Paragraph({ spacing: { before: 120, after: 60 }, keepNext: true, children: [new D.TextRun({ text: `Mã đề ${v.ma}`, bold: true, color: C_RED })] }));
      for (const [l, t] of [['TN', 'Phần I'], ['DS', 'Phần II'], ['TLN', 'Phần III']]) { const a = v.parts[l]; if (!a.length) continue; body.push(tbl([[t + ' · Câu', ...a.map((_, i) => String(i + 1))], ['Đáp án', ...a.map(it => it.key)]])); body.push(new D.Paragraph({ children: [] })); }
    }
    const d = diem(), hd = [];
    if (v0.parts.TN.length) hd.push(`Phần I: mỗi câu đúng ${String(d.TN).replace('.', ',')} điểm.`);
    if (v0.parts.DS.length) hd.push('Phần II: mỗi câu đúng 1 ý được 0,1 điểm; 2 ý được 0,25 điểm; 3 ý được 0,5 điểm; cả 4 ý được 1 điểm.');
    if (v0.parts.TLN.length) hd.push(`Phần III: mỗi câu đúng ${String(d.TLN).replace('.', ',')} điểm.`);
    if (v0.parts.TL.length) hd.push(`Phần IV: mỗi câu ${String(d.TL).replace('.', ',')} điểm, chấm theo các bước của lời giải.`);
    body.push(partHead(D, 'HƯỚNG DẪN CHẤM')); hd.forEach(t => body.push(new D.Paragraph({ bullet: { level: 0 }, children: [new D.TextRun(t)] })));
    secs.push({ ch: body }); body = []; if (!XS.up) secs.push({ ch: await mtDocx('gen'), land: true });
  } else if (kind === 'mt') { secs.push({ ch: await mtDocx('gen'), land: true }); }
  else if (kind === 'plan') { secs.push({ ch: await mtDocx('plan'), land: true }); }
  if (kind === 'dem') {
    for (const [vi, v] of vars.entries()) {
      body = body.concat(await headDocx(v, vi === 0));
      for (const l of LOAI) { const a = v.parts[l]; if (!a.length) continue; body.push(partHead(D, PHAN[l](a.length))); for (const [i, it] of a.entries()) body = body.concat(await qDocx(it, i, l, {})); }
      body.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, spacing: { before: 200 }, children: [new D.TextRun({ text: '——— HẾT ———', bold: true })] }));
    }
    secs.push({ ch: body }); body = []; secs.push({ ch: await mtDocx('gen'), land: true });
  }
  if (body.length) secs.push({ ch: body });
  return pack(secs);
}
/* Ma trận + đặc tả (Word, trang ngang): src 'gen' theo mã đề gốc, 'plan' theo ma trận đang lập */
function planCols() { const R = rowsOf(), cols = []; LOAI.forEach(l => MDS.forEach(m => { if (R.some(k => XS.M[k] && XS.M[k][l][m] > 0)) cols.push([l, m]); })); return { R, cols }; }
const LAND_W = 14570; // 25,7 cm vùng chữ trang A4 ngang (lề trái/phải 2 cm)
async function cellParas(c, sz) {
  const D = window.docx, al = c.left ? D.AlignmentType.LEFT : c.right ? D.AlignmentType.RIGHT : D.AlignmentType.CENTER, sp = { line: 240, lineRule: D.LineRuleType.AUTO, before: 0, after: 0 };
  const ro = { size: sz, bold: !!c.b || !!c.th, italics: !!c.i, color: c.red ? C_RED : c.th ? C_NAVY : undefined };
  if (c.ycd) { const ps = []; for (const [h, xs] of c.ycd) { ps.push(new D.Paragraph({ spacing: sp, keepNext: true, children: [new D.TextRun({ text: h + ':', bold: true, italics: true, size: sz })] })); for (const t of xs) ps.push(new D.Paragraph({ spacing: sp, alignment: D.AlignmentType.LEFT, indent: { left: 140, hanging: 140 }, children: [new D.TextRun({ text: '– ', size: sz })].concat(await runs(t, { size: sz })) })); } return ps; }
  return String(c.t ?? '').split('\n').map(t => new D.Paragraph({ alignment: al, spacing: sp, children: [new D.TextRun(Object.assign({ text: t }, ro))] }));
}
async function gridDocx(G, widths, sz = 20) {
  const D = window.docx, Bd = { style: D.BorderStyle.SINGLE, size: 4, color: '000000' }, rows = [];
  // độ rộng ô gộp = tổng các cột nó chiếm (tính theo vị trí cột thực, có tính ô gộp dọc của hàng trên)
  const occ = []; // occ[r][col] = true nếu bị ô gộp dọc chiếm
  const all = G.H.map(r => r.map(c => Object.assign({ th: true }, c))).concat(G.B);
  for (let ri = 0; ri < all.length; ri++) {
    const cells = []; let col = 0; occ[ri] = occ[ri] || [];
    for (const c of all[ri]) {
      while (occ[ri][col]) col++;
      const span = c.span || 1, w = widths.slice(col, col + span).reduce((a, b) => a + b, 0);
      if (c.rspan > 1) for (let k = 1; k < c.rspan; k++) { occ[ri + k] = occ[ri + k] || []; for (let q = col; q < col + span; q++) occ[ri + k][q] = true; }
      cells.push(new D.TableCell(Object.assign({ width: { size: w, type: D.WidthType.DXA }, verticalAlign: c.ycd ? D.VerticalAlign.TOP : D.VerticalAlign.CENTER, margins: { left: 45, right: 45, top: 15, bottom: 15 }, children: await cellParas(c, sz) },
        c.th ? { shading: { type: D.ShadingType.CLEAR, fill: 'DCE6F2', color: 'auto' } } : c.gray ? { shading: { type: D.ShadingType.CLEAR, fill: 'E7E6E6', color: 'auto' } } : {}, span > 1 ? { columnSpan: span } : {}, c.rspan > 1 ? { rowSpan: c.rspan } : {})));
      col += span;
    }
    rows.push(new D.TableRow({ tableHeader: ri < G.H.length, cantSplit: !all[ri].some(c => c.ycd), children: cells }));
  }
  return new D.Table({ width: { size: widths.reduce((a, b) => a + b, 0), type: D.WidthType.DXA }, columnWidths: widths, layout: D.TableLayoutType.FIXED, borders: { top: Bd, bottom: Bd, left: Bd, right: Bd, insideHorizontal: Bd, insideVertical: Bd }, rows });
}
async function mtDocx(src) {
  const D = window.docx, M = mxModel(src), out = [], N = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const P = (t, o = {}) => new D.Paragraph({ alignment: o.al ?? D.AlignmentType.CENTER, spacing: { before: o.before || 0, after: o.after ?? 40 }, pageBreakBefore: !!o.pbb, keepNext: true, outlineLevel: o.ol, children: [new D.TextRun({ text: t, bold: o.b !== false, underline: o.u ? {} : undefined, size: o.sz || 24, color: o.color })] });
  // Tiêu đề: TỔ: TOÁN | MA TRẬN ĐỀ KIỂM TRA …
  out.push(new D.Table({ width: { size: LAND_W, type: D.WidthType.DXA }, columnWidths: [4600, LAND_W - 4600], layout: D.TableLayoutType.FIXED, borders: { top: N, bottom: N, left: N, right: N, insideHorizontal: N, insideVertical: N }, rows: [new D.TableRow({ children: [
    new D.TableCell({ width: { size: 4600, type: D.WidthType.DXA }, children: [P('TỔ: TOÁN', { u: true })].concat(GV.dv ? [P(GV.dv.toUpperCase(), { sz: 22 })] : []) }),
    new D.TableCell({ width: { size: LAND_W - 4600, type: D.WidthType.DXA }, children: [tocH(P(mtTitle(), { ol: 0 }), mtTitle(), 1), P(monLine(), { u: true })] })] })] }));
  out.push(P('', { after: 60 }));
  if (!M.list.length) { out.push(P('Chưa có câu nào trong ma trận.', { b: false })); return out; }
  const F = M.forms, nb = 3 * F.length + 3, wNum = Math.floor((LAND_W - 500 - 2300 - 3300 - 900) / nb);
  out.push(await gridDocx(mxGrid(M), [500, 2300, 3300, ...Array(nb).fill(wNum), LAND_W - 500 - 2300 - 3300 - wNum * nb], 19));
  // Cách thức tính điểm
  out.push(P('CÁCH THỨC TÍNH ĐIỂM', { before: 240, after: 80 }));
  const ct = cachTinh(M), Bd = { style: D.BorderStyle.SINGLE, size: 4, color: '000000' }, tw = [1500, 2200, LAND_W - 3700];
  out.push(new D.Table({ width: { size: LAND_W, type: D.WidthType.DXA }, columnWidths: tw, layout: D.TableLayoutType.FIXED, borders: { top: Bd, bottom: Bd, left: Bd, right: Bd, insideHorizontal: Bd, insideVertical: Bd }, rows: ct.map((r, i) => {
    const first = i === 0 || ct[i - 1][0] !== r[0], span = ct.filter(x => x[0] === r[0]).length, cells = [];
    if (first) cells.push(new D.TableCell({ width: { size: tw[0], type: D.WidthType.DXA }, rowSpan: span, verticalAlign: D.VerticalAlign.CENTER, children: [P(r[0], { sz: 22 })] }));
    cells.push(new D.TableCell({ width: { size: tw[1], type: D.WidthType.DXA }, verticalAlign: D.VerticalAlign.CENTER, children: [new D.Paragraph({ children: [new D.TextRun({ text: r[1], italics: true, size: 22 })] })] }));
    cells.push(new D.TableCell({ width: { size: tw[2], type: D.WidthType.DXA }, children: r[2].split('\n').map(t => new D.Paragraph({ spacing: { before: 10, after: 10 }, children: [new D.TextRun({ text: t, size: 22 })] })) }));
    return new D.TableRow({ cantSplit: true, children: cells }); }) }));
  // Bản đặc tả
  out.push(P(dtTitle(), { pbb: true, after: 0 })); out.push(P(monLine(), { u: true, after: 120 }));
  const nd = 3 * F.length, wd = Math.floor((LAND_W - 500 - 1700 - 1800 - 5000) / nd);
  out.push(await gridDocx(dtGrid(M), [500, 1700, 1800, LAND_W - 500 - 1700 - 1800 - wd * nd, ...Array(nd).fill(wd)]));
  if (src === 'gen') out.push(new D.Paragraph({ spacing: { before: 100 }, children: [new D.TextRun({ text: `Ghi chú: ô đúng – sai ghi số câu và ý theo mã đề ${XS.gen.vars[0].ma} (ví dụ 2a,b là ý a, b của câu 2 phần II).`, italics: true, size: 20 })] }));
  return out;
}
async function pack(secs, popt = {}) {
  if (!Array.isArray(secs) || !secs.length || !secs[0].ch) secs = [{ ch: secs || [] }];
  const D = window.docx, cm = x => Math.round(x * 567);
  const N = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const EMU = c => Math.round(c * 360000), PXI = c => Math.round(c / 2.54 * 96);
  const noi = (land, top) => ({ horizontalPosition: { relative: D.HorizontalPositionRelativeFrom.PAGE, offset: 0 }, verticalPosition: { relative: D.VerticalPositionRelativeFrom.PAGE, offset: top ? 0 : EMU(land ? 21 - 0.75 : 29.7 - 0.75) }, behindDocument: true, allowOverlap: true, lockAnchor: true, layoutInCell: false });
  const header = land => new D.Header({ children: [new D.Paragraph({ spacing: { line: 240, lineRule: D.LineRuleType.AUTO, before: 0, after: 0 }, children: [new D.ImageRun({ type: 'jpg', data: land ? BANNER.hL : BANNER.h, transformation: { width: PXI(land ? 29.7 : 21), height: PXI(1.0) }, floating: noi(land, true) })] })] });
  const footer = land => new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.RIGHT, spacing: { line: 240, lineRule: D.LineRuleType.AUTO, before: 0, after: 0 }, indent: { right: cm(0.2) }, children: [
    new D.ImageRun({ type: 'jpg', data: land ? BANNER.fL : BANNER.f, transformation: { width: PXI(land ? 29.7 : 21), height: PXI(0.75) }, floating: noi(land, false) }),
    new D.TextRun({ children: ['Trang ', D.PageNumber.CURRENT, ' / ', D.PageNumber.TOTAL_PAGES], bold: true, color: '0F2557', size: 20 })] })] });
  const plainFooter = () => new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ children: ['Trang ', D.PageNumber.CURRENT, ' / ', D.PageNumber.TOTAL_PAGES], size: 22 })] })] });
  // MỤC LỤC tự động: chèn trước tiêu đề đầu tiên; Word tự điền số trang khi mở file (cập nhật trường)
  const hasToc = TOCE.length >= 2 && !popt.noToc && D.TableOfContents;
  if (hasToc) {
    const si = secs.findIndex(x => x.ch.some(c => TOCSET.has(c)));
    if (si >= 0 && !secs[si].land) {
      const ch = secs[si].ch, i = ch.findIndex(c => TOCSET.has(c));
      ch.splice(i, 0,
        new D.Paragraph({ alignment: D.AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 80 }, children: [new D.TextRun({ text: 'MỤC LỤC', bold: true, size: 28, color: C_NAVY })] }),
        new D.TableOfContents('Mục lục', { tcFieldIdentifier: 'M', tcFieldLevelRange: '1-3', hideTabAndPageNumbersInWebView: true, cachedEntries: TOCE.map(e => ({ title: e.t, level: e.lv, page: e.p })) }),
        new D.Paragraph({ spacing: { after: 120 }, children: [] }));
    }
  }
  const doc = new D.Document({ creator: GV.ten, title: xi('ten'), features: hasToc ? { updateFields: true } : undefined,
    styles: { default: { document: { run: { font: 'Times New Roman', size: 26 }, paragraph: { spacing: { line: 312, lineRule: D.LineRuleType.AUTO } } } } },
    numbering: { config: [] },
    sections: secs.map(x => ({ properties: { page: Object.assign({ size: x.land ? { width: 11906, height: 16838, orientation: D.PageOrientation.LANDSCAPE } : { width: 11906, height: 16838 } }, { margin: popt.plain ? { top: cm(2), bottom: cm(2), left: cm(3), right: cm(2), header: cm(1), footer: cm(1) } : x.land ? { top: cm(1.7), bottom: cm(1.8), left: cm(2), right: cm(2), header: cm(0.1), footer: cm(0.17) } : { top: cm(1.7), bottom: cm(1.8), left: cm(3), right: cm(2), header: cm(0.1), footer: cm(0.17) } }) }, headers: { default: popt.plain ? new D.Header({ children: [new D.Paragraph({ children: [] })] }) : header(x.land) }, footers: { default: popt.plain ? plainFooter() : footer(x.land) }, children: x.ch.length ? x.ch : [new D.Paragraph({ children: [] })] })) });
  let blob = await D.Packer.toBlob(doc);
  // Hạ ảnh hình vẽ về đúng dòng chữ (w:position) – Word đặt ảnh trên đường chân chữ
  if (window.JSZip && (POS.length || EQS.length || TOCE.length || popt.cellFree)) {
    const zip = await JSZip.loadAsync(blob), f = 'word/document.xml'; let x = await zip.file(f).async('string'), i = 0;
    x = x.replace(/<w:r>(\s*)<w:drawing>/g, (all, sp) => { const d = POS[i++] || 0; return d > 0 ? `<w:r><w:rPr><w:position w:val="-${d}"/></w:rPr>${sp}<w:drawing>` : all; });
    // Công thức Word (OMML): thay các run giữ chỗ ⁣EQn⁣ bằng <m:oMath>
    if (EQS.length) {
      if (!/xmlns:m=/.test(x.slice(0, 3000))) x = x.replace('<w:document ', '<w:document xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" ');
      x = x.replace(/<w:r>(?:(?!<\/w:r>)[\s\S])*?\u2063EQ(\d+)\u2063(?:(?!<\/w:r>)[\s\S])*?<\/w:r>/g, (all, k) => EQS[+k] || all);
    }
    // trường TC của mục lục (ẩn, không hiện chữ): thay run giữ chỗ ⁣TCn⁣
    if (TOCE.length) {
      const xe = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, "'");
      x = x.replace(/<w:r>(?:(?!<\/w:r>)[\s\S])*?\u2063TC(\d+)\u2063(?:(?!<\/w:r>)[\s\S])*?<\/w:r>/g, (all, k) => { const e = TOCE[+k]; if (!e) return ''; return `<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> TC "${xe(e.t)}" \\f M \\l ${e.lv} </w:instrText></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>`; });
    }
    if (EQFAIL) toast(`Lưu ý: ${EQFAIL} công thức gõ chưa chuẩn LaTeX nên để dạng Equation chữ thường – thầy cô sửa lại trong Word.`, 9000);
    if (popt.cellFree) x = boGiuTrongO(x);
    zip.file(f, x); blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  return blob;
}
function boGiuTrongO(x) { // bản 237: gỡ "keep with next / keep lines" của mọi đoạn nằm trong ô bảng → hàng bảng tự ngắt sang trang, hết trắng trang
  const re = /<w:tc>|<w:tc\s|<\/w:tc>/g; let out = '', last = 0, sau = 0, m;
  const go = t => sau > 0 ? t.replace(/<w:keep(?:Next|Lines)(?:\s[^>]*)?\/>/g, '') : t;
  while ((m = re.exec(x))) { out += go(x.slice(last, m.index)) + m[0]; sau += m[0] === '</w:tc>' ? -1 : 1; last = re.lastIndex; }
  return out + go(x.slice(last));
}
const slug = s => kd(s).replace(/\s+/g, '_').slice(0, 60) || 'de';
const KIND = { de: 'De', da: 'Dap_an_chi_tiet', dd: 'Dan_dong', mt: 'Ma_tran_dac_ta', dem: 'De_kem_ma_tran', plan: 'Ma_tran' };
async function withBusy(btn, fn) { const t = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="busy"></span> Đang tạo…'; try { await fn(); } catch (e) { console.error(e); toast('Lỗi khi tạo file: ' + (e.message || e)); } finally { btn.disabled = false; btn.innerHTML = t; } }
$('#dlword').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!window.docx) { toast('Thư viện Word chưa tải xong, thầy cô thử lại sau vài giây.'); return; }
  const k = XS.tab, b = await buildDoc(k); await saveFile(`${KIND[k]}_${slug(xi('ten'))}_Toan${XS.L}.docx`, b);
}));
/* HTML từng loại file (đủ các mã đề) – dùng để dựng PDF */
function htmlOfKind(k) {
  const g = XS.gen; if (!g) return '';
  if (k === 'de') return g.vars.map(v => deHTML(v, {})).join('<div class="pb"></div>');
  if (k === 'dd') return g.vars.map(v => deHTML(v, { lines: true })).join('<div class="pb"></div>');
  if (k === 'da') return daHTML();
  return mtHTML(false);
}
$('#dlpdf').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const k = XS.tab; await saveFile(`${KIND[k]}_${slug(xi('ten'))}_Toan${XS.L}.pdf`, await pdfFromHTML(htmlOfKind(k), { dd: k === 'dd', land: k === 'mt' }));
}));
async function deZip(kind) { // đúng 2 file nén: bộ Word riêng, bộ PDF riêng
  if (!window.JSZip || (kind === 'word' && !window.docx)) { toast('Thư viện chưa tải xong, thầy cô thử lại sau vài giây.'); return; }
  const z = new JSZip(), n = slug(xi('ten'));
  for (const k of ['de', 'da', 'dd', 'mt']) {
    toast(`Đang tạo ${KIND[k]} (${kind === 'word' ? 'Word' : 'PDF'})…`, 60000);
    if (kind === 'word') z.file(`${KIND[k]}_${n}_Toan${XS.L}.docx`, await buildDoc(k));
    else z.file(`${KIND[k]}_${n}_Toan${XS.L}.pdf`, await pdfFromHTML(htmlOfKind(k), { dd: k === 'dd', land: k === 'mt' }));
  }
  toast(kind === 'word' ? 'Đã tạo xong bộ Word.' : 'Đã tạo xong bộ PDF.');
  await saveFile(`Bo_de_${n}_Toan${XS.L}_${kind === 'word' ? 'Word' : 'PDF'}.zip`, await z.generateAsync({ type: 'blob' }));
}
$('#dlzipw').addEventListener('click', e => withBusy(e.currentTarget, () => deZip('word')));
$('#dlzipp').addEventListener('click', e => withBusy(e.currentTarget, () => deZip('pdf')));

/* =====================================================================
   PDF: dựng trang A4 giống file Word (banner đầu trang, chân trang "Trang x / y"), không chèn chữ lên banner,
   không cắt đôi đề bài một câu; công thức hiển thị chuẩn LaTeX (MathJax); PDF là chữ thật + nét vector, chọn/copy được chữ.
   ===================================================================== */
const PX_MM = 96 / 25.4;
/* ---------- PDF vector: chữ thật (TeX Gyre Termes – chữ Times như mẫu LaTeX Hoàng Gia), công thức MathJax vẽ nét, khung/bảng vẽ đường ---------- */
const PDFF = { data: null, asc: 1.055, desc: 0.281 }; // TeX Gyre Termes (chữ Times của mẫu LaTeX Hoàng Gia)
async function pdfFonts(pdf) {
  if (!PDFF.data) {
    const b64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
    const F = { normal: 'regular', bold: 'bold', italic: 'italic', bolditalic: 'bolditalic' }, D = {};
    await Promise.all(Object.entries(F).map(async ([st, f]) => { D[st] = b64(await fetch('vendor/fonts/TeXGyreTermes-' + f + '.ttf').then(r => { if (!r.ok) throw new Error('font'); return r.arrayBuffer(); })); }));
    PDFF.data = D;
  }
  for (const st in PDFF.data) { pdf.addFileToVFS('Termes-' + st + '.ttf', PDFF.data[st]); pdf.addFont('Termes-' + st + '.ttf', 'TeXGyreTermes', st); }
  pdf.setFont('TeXGyreTermes', 'normal');
  try { PDFF.cm = pdf.getFont().metadata.cmap.unicode.codeMap; } catch (e) { PDFF.cm = null; }
}
function cssCol(c) { const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); const a = p.length > 3 ? p[3] : 1; return a > 0.02 ? { r: p[0], g: p[1], b: p[2], a } : null; }
const blendW = c => c.a >= 1 ? [c.r, c.g, c.b] : [c.r, c.g, c.b].map(v => Math.round(v * c.a + 255 * (1 - c.a)));
async function vecPage(pdf, pg) {
  const R0 = pg.getBoundingClientRect(), s = pdf.internal.pageSize.getWidth() / R0.width;
  const X = x => (x - R0.left) * s, Y = y => (y - R0.top) * s;
  const line = (x1, y1, x2, y2, w, col, st) => {
    pdf.setDrawColor(...blendW(col)); pdf.setLineWidth(Math.max(0.2, w * s));
    pdf.setLineDashPattern(st === 'dashed' ? [3 * w * s + 1, 2 * w * s + 1] : st === 'dotted' ? [w * s, w * s * 1.5] : [], 0);
    pdf.line(X(x1), Y(y1), X(x2), Y(y2));
  };
  const side = (r, cs, sd) => {
    const w = parseFloat(cs['border' + sd + 'Width']) || 0, st = cs['border' + sd + 'Style'], col = cssCol(cs['border' + sd + 'Color']);
    if (!w || !col || st === 'none' || st === 'hidden') return;
    const seg = (o, ww) => {
      if (sd === 'Top') line(r.left, r.top + o, r.right, r.top + o, ww, col, st);
      else if (sd === 'Bottom') line(r.left, r.bottom - o, r.right, r.bottom - o, ww, col, st);
      else if (sd === 'Left') line(r.left + o, r.top, r.left + o, r.bottom, ww, col, st);
      else line(r.right - o, r.top, r.right - o, r.bottom, ww, col, st);
    };
    if (st === 'double' && w >= 3) { seg(w / 6, w / 3); seg(w * 5 / 6, w / 3); } else seg(w / 2, w);
  };
  const imgCache = vecPage.ic || (vecPage.ic = new Map());
  async function drawImg(el) {
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return;
    let src = el.currentSrc || el.src; if (!src) return;
    try {
      if (el.dataset.jpg) { // banner: ảnh JPEG chất lượng cao (nhẹ hơn PNG nhiều, vẫn nét khi in)
        let j = vecPage.jc && vecPage.jc.get(src);
        if (!j) { const c = document.createElement('canvas'); c.width = el.naturalWidth; c.height = el.naturalHeight; c.getContext('2d').drawImage(el, 0, 0); j = c.toDataURL('image/jpeg', 0.92); (vecPage.jc = vecPage.jc || new Map()).set(src, j); }
        src = j;
      } else if (!/^data:image\/(png|jpe?g)/i.test(src)) { // ảnh khác (svg, link): đổi sang PNG nét cao
        const c = document.createElement('canvas'), k = 3; c.width = Math.round(r.width * k); c.height = Math.round(r.height * k);
        c.getContext('2d').drawImage(el, 0, 0, c.width, c.height); src = c.toDataURL('image/png');
      }
      const fmt = /^data:image\/jpe?g/i.test(src) ? 'JPEG' : 'PNG';
      let al = imgCache.get(src); if (!al) { al = 'im' + imgCache.size; imgCache.set(src, al); }
      pdf.addImage(src, fmt, X(r.left), Y(r.top), r.width * s, r.height * s, al, 'FAST');
    } catch (e) { /* ảnh lỗi: bỏ qua */ }
  }
  // Công thức MathJax: mỗi kí tự công thức (glyph) chỉ lưu MỘT lần trong PDF (form XObject) rồi dùng lại → file nhẹ, nét vector sắc khi phóng to
  const GK = vecPage.gk || (vecPage.gk = { map: new Map(), n: 0, doc: null });
  if (GK.doc !== pdf) { GK.map = new Map(); GK.n = 0; GK.doc = pdf; }
  const mul = (P, C) => [P[0] * C[0] + P[2] * C[1], P[1] * C[0] + P[3] * C[1], P[0] * C[2] + P[2] * C[3], P[1] * C[2] + P[3] * C[3], P[0] * C[4] + P[2] * C[5] + P[4], P[1] * C[4] + P[3] * C[5] + P[5]];
  const parseTf = t => { let M = [1, 0, 0, 1, 0, 0]; if (!t) return M; const re = /(translate|scale|matrix)\(([^)]*)\)/g; let m; while ((m = re.exec(t))) { const v = m[2].split(/[\s,]+/).filter(Boolean).map(Number); let C;
      if (m[1] === 'translate') C = [1, 0, 0, 1, v[0] || 0, v[1] || 0]; else if (m[1] === 'scale') C = [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]; else C = v.slice(0, 6); M = mul(M, C); }
    if (/rotate|skew/.test(t)) throw new Error('tf'); return M; };
  const ap = (M, x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
  function glyph(doc, d) {
    let k = GK.map.get(d); if (k) return k; k = 'mj' + (GK.n++); GK.map.set(d, k);
    doc.beginFormObject(-3000, -3000, 9000, 9000, doc.unitMatrix);
    const tk = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) || []; let i = 0, cmd = '', cx = 0, cy = 0, sx = 0, sy = 0, qx = null, qy = null;
    const num = () => +tk[i++];
    const quad = (x1, y1, x, y) => { doc.curveTo(cx + 2 / 3 * (x1 - cx), cy + 2 / 3 * (y1 - cy), x + 2 / 3 * (x1 - x), y + 2 / 3 * (y1 - y), x, y); qx = x1; qy = y1; cx = x; cy = y; };
    while (i < tk.length) {
      if (/[A-Za-z]/.test(tk[i])) cmd = tk[i++];
      const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase(), ox = rel ? cx : 0, oy = rel ? cy : 0;
      if (C === 'Z') { doc.close(); cx = sx; cy = sy; qx = null; continue; }
      if (C === 'M') { cx = ox + num(); cy = oy + num(); sx = cx; sy = cy; doc.moveTo(cx, cy); qx = null; cmd = rel ? 'l' : 'L'; }
      else if (C === 'L') { cx = ox + num(); cy = oy + num(); doc.lineTo(cx, cy); qx = null; }
      else if (C === 'H') { cx = ox + num(); doc.lineTo(cx, cy); qx = null; }
      else if (C === 'V') { cy = oy + num(); doc.lineTo(cx, cy); qx = null; }
      else if (C === 'Q') { const x1 = ox + num(), y1 = oy + num(), x = ox + num(), y = oy + num(); quad(x1, y1, x, y); }
      else if (C === 'T') { const x1 = qx === null ? cx : 2 * cx - qx, y1 = qy === null ? cy : 2 * cy - qy, x = ox + num(), y = oy + num(); quad(x1, y1, x, y); }
      else if (C === 'C') { const a = [ox + num(), oy + num(), ox + num(), oy + num(), ox + num(), oy + num()]; doc.curveTo(...a); cx = a[4]; cy = a[5]; qx = null; }
      else throw new Error('path ' + C);
    }
    doc.fill(); doc.endFormObject(k); return k;
  }
  async function drawMath(svg, color) {
    const r = svg.getBoundingClientRect(); if (r.width < 0.5 || r.height < 0.5) return;
    const vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number); if (vb.length !== 4 || !vb[2] || !vb[3]) throw new Error('vb');
    const sxu = r.width / vb[2] * s, syu = r.height / vb[3] * s, M0 = [sxu, 0, 0, syu, X(r.left) - vb[0] * sxu, Y(r.top) - vb[1] * syu];
    const col = blendW(cssCol(color) || { r: 17, g: 17, b: 17, a: 1 }), texts = [];
    const ops = []; // thu thập trước, kiểm tra hỗ trợ đủ rồi mới vẽ
    const walkM = (el, M) => {
      for (const c of el.children) {
        const t = c.tagName.toLowerCase();
        if (t === 'g') walkM(c, mul(M, parseTf(c.getAttribute('transform'))));
        else if (t === 'path') { const d = c.getAttribute('d'); if (d && /[^MLHVQTCZmlhvqtcz\d\s.,eE-]/.test(d)) throw new Error('pathcmd'); if (d) ops.push({ k: 'p', d, M: mul(M, parseTf(c.getAttribute('transform'))) }); }
        else if (t === 'rect') { const cs2 = getComputedStyle(c), fr = c.hasAttribute('data-frame') || cs2.fill === 'none'; ops.push({ k: 'r', x: +c.getAttribute('x') || 0, y: +c.getAttribute('y') || 0, w: +c.getAttribute('width') || 0, h: +c.getAttribute('height') || 0, M, stroke: fr, sw: parseFloat(cs2.strokeWidth) || 70 }); }
        else if (t === 'line') { const cs2 = getComputedStyle(c); ops.push({ k: 'l', a: [+c.getAttribute('x1') || 0, +c.getAttribute('y1') || 0, +c.getAttribute('x2') || 0, +c.getAttribute('y2') || 0], M, sw: parseFloat(cs2.strokeWidth) || 70, dash: /dash/.test(c.getAttribute('class') || '') || cs2.strokeDasharray !== 'none' }); }
        else if (t === 'svg') { const x = +c.getAttribute('x') || 0, y = +c.getAttribute('y') || 0, v = (c.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number); let C = [1, 0, 0, 1, x, y];
          if (v.length === 4 && v[2] && v[3]) { const w = parseFloat(c.getAttribute('width')), h = parseFloat(c.getAttribute('height')); const kx = w && !/ex|em|%/.test(c.getAttribute('width')) ? w / v[2] : 1, ky = h && !/ex|em|%/.test(c.getAttribute('height')) ? h / v[3] : 1; C = mul(C, [kx, 0, 0, ky, -v[0] * kx, -v[1] * ky]); }
          walkM(c, mul(M, C)); }
        else if (t === 'text') { const M2 = mul(M, parseTf(c.getAttribute('transform'))); texts.push({ s: c.textContent, M: M2, fs: parseFloat(c.getAttribute('font-size')) || 1000, v: c.getAttribute('data-variant') || '' }); }
        else if (t === 'title' || t === 'desc' || t === 'defs') continue;
        else throw new Error('tag ' + t);
      }
    };
    walkM(svg, M0);
    pdf.setFillColor(...col); pdf.setDrawColor(...col);
    pdf.advancedAPI(doc => {
      doc.setFillColor(...col); doc.setDrawColor(...col);
      for (const o of ops) {
        if (o.k === 'p') { const key = glyph(doc, o.d); doc.doFormObject(key, new doc.Matrix(...o.M)); }
        else if (o.k === 'r') { const [x0, y0] = ap(o.M, o.x, o.y), [x1, y1] = ap(o.M, o.x + o.w, o.y + o.h); const L = Math.min(x0, x1), T = Math.min(y0, y1), W = Math.abs(x1 - x0), H = Math.abs(y1 - y0);
          if (o.stroke) { doc.setLineWidth(Math.max(0.3, o.sw * Math.abs(o.M[0]))); doc.moveTo(L, T); doc.lineTo(L + W, T); doc.lineTo(L + W, T + H); doc.lineTo(L, T + H); doc.close(); doc.stroke(); }
          else { doc.moveTo(L, T); doc.lineTo(L + W, T); doc.lineTo(L + W, T + H); doc.lineTo(L, T + H); doc.close(); doc.fill(); } }
        else if (o.k === 'l') { const [x0, y0] = ap(o.M, o.a[0], o.a[1]), [x1, y1] = ap(o.M, o.a[2], o.a[3]); doc.setLineWidth(Math.max(0.3, o.sw * Math.abs(o.M[0]))); doc.setLineDashPattern(o.dash ? [2, 1.5] : [], 0); doc.moveTo(x0, y0); doc.lineTo(x1, y1); doc.stroke(); doc.setLineDashPattern([], 0); }
      }
    });
    for (const t of texts) { // chữ trong công thức (\text{…} tiếng Việt): chữ thật
      const [x, y] = ap(t.M, 0, 0), sz = t.fs * Math.abs(t.M[3]); if (!t.s || !(sz > 0)) continue;
      pdf.setFont('TeXGyreTermes', /bold/.test(t.v) ? (/italic/.test(t.v) ? 'bolditalic' : 'bold') : (/italic/.test(t.v) ? 'italic' : 'normal')); pdf.setFontSize(sz); pdf.setTextColor(...col);
      pdf.text(t.s, x, y, { baseline: 'alphabetic' });
    }
  }
  async function drawSvg(svg, color) {
    const r = svg.getBoundingClientRect(); if (r.width < 0.5 || r.height < 0.5) return;
    svg.querySelectorAll('rect,line,polyline,polygon').forEach(n => { const cs = getComputedStyle(n); ['fill', 'stroke', 'stroke-width', 'stroke-dasharray'].forEach(a => { const v = cs.getPropertyValue(a); if (v) n.setAttribute(a, v); }); });
    const txt = new XMLSerializer().serializeToString(svg).replace(/currentColor/g, color || '#111');
    const el = new DOMParser().parseFromString(txt, 'image/svg+xml').documentElement;
    el.querySelectorAll('text').forEach(t => { t.setAttribute('font-family', 'TeXGyreTermes'); });
    el.removeAttribute('style');
    await window.svg2pdf.svg2pdf(el, pdf, { x: X(r.left), y: Y(r.top), width: r.width * s, height: r.height * s });
  }
  const rg = document.createRange();
  function drawText(tn, cs) {
    const t = tn.nodeValue; if (!t || !/\S/.test(t)) return;
    const fs = parseFloat(cs.fontSize) || 16, bold = (parseInt(cs.fontWeight) || 400) >= 600, it = cs.fontStyle !== 'normal';
    const col = cssCol(cs.color) || { r: 17, g: 17, b: 17, a: 1 };
    pdf.setFont('TeXGyreTermes', bold ? (it ? 'bolditalic' : 'bold') : (it ? 'italic' : 'normal')); pdf.setFontSize(fs * s); pdf.setTextColor(...blendW(col));
    const up = cs.textTransform === 'uppercase', und = /underline/.test(cs.textDecorationLine || cs.textDecoration || '');
    const re = /\S+(\s?)/g; let m;
    while ((m = re.exec(t))) {
      const word = m[0].replace(/\s$/, ''), sp = m[0].length > word.length ? ' ' : '';
      rg.setStart(tn, m.index); rg.setEnd(tn, m.index + word.length);
      const rs = [...rg.getClientRects()].filter(q => q.width > 0);
      if (!rs.length) continue;
      const put = (str, q) => { const by = q.bottom - PDFF.desc * fs - Math.max(0, q.height - (PDFF.asc + PDFF.desc) * fs) / 2; pdf.text(up ? str.toLocaleUpperCase('vi') : str, X(q.left), Y(by), { baseline: 'alphabetic' }); if (und) line(q.left, by + fs * 0.12, q.right, by + fs * 0.12, Math.max(0.6, fs / 18), col, 'solid'); };
      const has = ch => { const cp = ch.codePointAt(0); return !PDFF.cm || cp < 0x80 || PDFF.cm[cp] != null || cp === 0xFE0F || cp === 0x200D; };
      if ([...word].some(ch => !has(ch))) { // kí tự font không có (biểu tượng, emoji): vẽ riêng phần đó thành ảnh nét cao
        let off = m.index, seg = '', segOk = null;
        const flush = () => { if (!seg) return; rg.setStart(tn, off - seg.length); rg.setEnd(tn, off); const q = [...rg.getClientRects()].filter(z => z.width > 0)[0];
          if (q) { if (segOk) put(seg, q); else rasterTxt(seg, q, cs, fs); } seg = ''; };
        for (const ch of word) { const ok = has(ch) && !/[\uFE0F\u200D]/.test(ch) ? true : (/[\uFE0F\u200D]/.test(ch) ? segOk : false); if (segOk !== null && ok !== segOk) flush(); segOk = ok; seg += ch; off += ch.length; }
        flush(); continue;
      }
      if (rs.length === 1) put(word + sp, rs[0]);
      else for (let i = 0; i < word.length; i++) { rg.setStart(tn, m.index + i); rg.setEnd(tn, m.index + i + 1); const q = rg.getClientRects()[0]; if (q && q.width > 0) put(word[i] + (i === word.length - 1 ? sp : ''), q); }
    }
  }
  function rasterTxt(str, q, cs, fs) {
    try {
      const k = 4, c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(q.width * k)); c.height = Math.max(1, Math.ceil(q.height * k));
      const x = c.getContext('2d'); x.scale(k, k); x.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px PDFSerif, "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", "Segoe UI Symbol", sans-serif`;
      x.fillStyle = cs.color; x.textBaseline = 'alphabetic'; x.fillText(str, 0, q.height - PDFF.desc * fs - Math.max(0, q.height - (PDFF.asc + PDFF.desc) * fs) / 2);
      pdf.addImage(c.toDataURL('image/png'), 'PNG', X(q.left), Y(q.top), q.width * s, q.height * s, undefined, 'FAST');
    } catch (e) {}
  }
  async function walk(el) {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const tag = el.tagName.toUpperCase();
    if (tag === 'MJX-CONTAINER') { const svg = el.querySelector('svg'); if (svg) { try { await drawMath(svg, cs.color); } catch (e) { if (window.__pdfdbg) console.log('[pdf] svg2pdf fallback', e.message); await drawSvg(svg, cs.color); } } return; }
    if (tag === 'IMG') { await drawImg(el); return; }
    if (tag === 'SVG') { await drawSvg(el, cs.color); return; }
    const r = el.getBoundingClientRect();
    if (el !== pg) {
      const bg = cssCol(cs.backgroundColor), rr = parseFloat(cs.borderTopLeftRadius) || 0; if (bg && r.width > 0 && r.height > 0) { pdf.setFillColor(...blendW(bg)); if (rr > 0) pdf.roundedRect(X(r.left), Y(r.top), r.width * s, r.height * s, rr * s, rr * s, 'F'); else pdf.rect(X(r.left), Y(r.top), r.width * s, r.height * s, 'F'); }
      const bw = parseFloat(cs.borderTopWidth) || 0, rad = parseFloat(cs.borderTopLeftRadius) || 0, bc = cssCol(cs.borderTopColor);
      const uni = bw > 0 && bc && cs.borderTopStyle === 'solid' && ['Right', 'Bottom', 'Left'].every(sd => parseFloat(cs['border' + sd + 'Width']) === bw && cs['border' + sd + 'Color'] === cs.borderTopColor && cs['border' + sd + 'Style'] === 'solid');
      if (uni && rad > 0) { pdf.setDrawColor(...blendW(bc)); pdf.setLineWidth(bw * s); pdf.setLineDashPattern([], 0); pdf.roundedRect(X(r.left + bw / 2), Y(r.top + bw / 2), (r.width - bw) * s, (r.height - bw) * s, rad * s, rad * s, 'S'); }
      else ['Top', 'Right', 'Bottom', 'Left'].forEach(sd => side(r, cs, sd));
      const ow = parseFloat(cs.outlineWidth) || 0, oc = cssCol(cs.outlineColor);
      if (ow && oc && cs.outlineStyle !== 'none') { const o = (parseFloat(cs.outlineOffset) || 0) + ow / 2; pdf.setDrawColor(...blendW(oc)); pdf.setLineWidth(ow * s); pdf.setLineDashPattern([], 0); pdf.rect(X(r.left - o), Y(r.top - o), (r.width + 2 * o) * s, (r.height + 2 * o) * s, 'S'); }
    }
    if (el.classList.contains('lines')) { const n = Math.round(r.height / (7 * PX_MM)); for (let i = 1; i <= n; i++) { const y = r.top + i * 7 * PX_MM - 0.5; line(r.left, y, r.right, y, 0.5 / 0.75, { r: 166, g: 166, b: 166, a: 1 }, 'solid'); } return; }
    for (const n of [...el.childNodes]) { if (n.nodeType === 3) drawText(n, cs); else if (n.nodeType === 1) await walk(n); }
  }
  await walk(pg);
}

async function pdfFromHTML(html, opt = {}) {
  if (!window.jspdf || !window.svg2pdf) throw new Error('Thư viện PDF chưa tải xong, thầy cô thử lại sau vài giây');
  if (!BANNER.hURL) await renderBanners();
  await MathJax.startup.promise;
  try { await Promise.all(['400 16px PDFSerif', '700 16px PDFSerif', 'italic 400 16px PDFSerif', 'italic 700 16px PDFSerif'].map(f => document.fonts.load(f, 'Aăâđ'))); } catch (e) {}
  const T0 = performance.now(), dbg = m => window.__pdfdbg && console.log('[pdf]', m, Math.round(performance.now() - T0));
  const root = document.createElement('div'); root.className = 'pdfroot'; root.setAttribute('aria-hidden', 'true');
  root.style.cssText = 'position:fixed;left:-40000px;top:0;z-index:-1;pointer-events:none';
  document.body.appendChild(root);
  try {
    const dims = land => { const PW = land ? 1123 : 794, PH = land ? 794 : 1123, L = Math.round((land ? 20 : 30) * PX_MM), R = Math.round(20 * PX_MM), T = Math.round(17 * PX_MM), B = Math.round(18 * PX_MM); return { land, PW, PH, L, T, CW: PW - L - R, CH: PH - T - B }; };
    // 1) đo – dựng nội dung ở khổ dọc, phần ma trận (mxsec) ở khổ ngang
    const meas = document.createElement('div'); meas.className = 'paper pdfc'; meas.style.width = dims(false).CW + 'px'; meas.innerHTML = html; root.appendChild(meas);
    meas.querySelectorAll('img.ban,.noprint,.swap,button').forEach(x => x.remove());
    meas.querySelectorAll('.mxsec').forEach(x => x.style.width = dims(true).CW + 'px');
    dbg('dom'); await MathJax.typesetPromise([meas]); dbg('typeset');
    await Promise.all([...meas.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; })));
    // phương án dài hơn ô → giảm số cột (4 → 2 → 1) để công thức không đè lên nhau
    meas.querySelectorAll('.ops.o4,.ops.o2').forEach(o => {
      const over = () => [...o.children].some(c => { if (c.scrollWidth > c.clientWidth + 1) return true; const b = c.querySelector('b'), r = c.getBoundingClientRect(); if (!b) return false; const br = b.getBoundingClientRect(); return [...c.querySelectorAll('mjx-container,img')].some(im => { const ir = im.getBoundingClientRect(); return ir.top >= br.bottom - 2 || ir.right > r.right + 1; }); });
      if (o.classList.contains('o4') && over()) { o.classList.replace('o4', 'o2'); }
      if (o.classList.contains('o2') && over()) o.classList.replace('o2', 'o1');
    });
    // MỤC LỤC tự động (có số trang): gom tiêu đề, chèn trước tiêu đề đầu tiên, điền số trang sau khi phân trang
    const tocE = [];
    if (opt.toc !== false) {
      const kids0 = [...meas.children], mds = kids0.filter(el => el.classList.contains('md') && /^Mã đề:/.test(el.textContent.trim())), multi = mds.length > 1;
      kids0.forEach(el => {
        if (el.classList.contains('mxsec')) { const a = el.firstElementChild; if (a && a.classList.contains('mthead')) tocE.push({ el: a, top: el, lv: 1, html: esc(mtTitle()), up: false }); return; }
        let lv = 0, html = '';
        if (multi && mds.includes(el)) { lv = 1; html = esc('Mã đề ' + el.textContent.trim().replace(/^Mã đề:\s*/, '')); }
        else if (el.tagName === 'H4') { lv = multi ? 2 : 1; if (/^PHẦN\s+[IVX]+\./i.test(el.textContent.trim())) html = esc(tocShort(el.textContent)); }
        else if (el.classList.contains('kn')) lv = el.style.fontStyle === 'italic' ? 3 : 2;
        if (lv) tocE.push({ el, lv, html: html || el.innerHTML, up: getComputedStyle(el).textTransform === 'uppercase' });
      });
      if (tocE.length >= 2) {
        const frag = document.createDocumentFragment(), t = document.createElement('div');
        t.className = 'tocT'; t.style.cssText = 'text-align:center;font-weight:700;font-size:14pt;color:#1F3864;margin:10px 0 6px'; t.textContent = 'MỤC LỤC'; frag.appendChild(t);
        tocE.forEach((e, i) => {
          e.el.dataset.toc = i; const p = document.createElement('p'); p.className = 'tocr'; p.dataset.tocr = i;
          p.style.cssText = `display:flex;align-items:flex-end;gap:4px;margin:${e.lv === 1 ? 4 : 2}px 0 ${i === tocE.length - 1 ? 14 : 2}px;padding-left:${(e.lv - 1) * 18}px;font-weight:${e.lv === 1 ? 700 : 400};font-style:${e.lv === 3 ? 'italic' : 'normal'};color:${e.lv === 1 ? '#1F3864' : '#111'};text-indent:0;text-align:left`;
          p.innerHTML = `<span style="flex:0 1 auto;${e.up ? 'text-transform:uppercase;' : ''}">${e.html}</span><span style="flex:1 1 auto;min-width:18px;border-bottom:1.3px dotted #444;margin-bottom:6px"></span><span class="tocp" style="flex:0 0 auto;min-width:30px;text-align:right">000</span>`;
          frag.appendChild(p);
        });
        meas.insertBefore(frag, tocE[0].top || tocE[0].el);
      } else tocE.length = 0;
    }
    dbg('imgs'); const items = [];
    for (const el of [...meas.children]) {
      if (el.classList.contains('mxsec') || opt.land) { (el.classList.contains('mxsec') ? [...el.children] : [el]).forEach(c => items.push({ el: c, land: true })); }
      else items.push({ el, land: false });
    }
    // 2) phân trang
    const pages = []; let D = null, box = null;
    const newPage = land => {
      D = dims(land);
      const pg = document.createElement('div'); pg.className = 'pdfpg';
      pg.style.cssText = `position:relative;width:${D.PW}px;height:${D.PH}px;background:#fff;overflow:hidden;margin:0 0 20px`;
      if (opt.plain) { D.T = Math.round(20 * PX_MM); D.CH = D.PH - D.T - Math.round(20 * PX_MM); }
      const bh = Math.round(10 * PX_MM), fh = Math.round(7.5 * PX_MM), fy = D.PH - fh, hu = D.land ? BANNER.hLURL : BANNER.hURL, fu = D.land ? BANNER.fLURL : BANNER.fURL, gw = Math.round(40 * PX_MM);
      pg.innerHTML = opt.plain ? `<div class="pgno" style="position:absolute;left:0;right:0;bottom:${Math.round(8 * PX_MM)}px;text-align:center;font:11pt PDFSerif,serif;color:#222"></div>` : `<img alt="" data-jpg="1" src="${hu}" style="position:absolute;left:0;top:0;width:${D.PW}px;height:${bh}px">`
        + `<img alt="" data-jpg="1" src="${fu}" style="position:absolute;left:0;top:${fy}px;width:${D.PW}px;height:${fh}px">`
        + `<div class="pgno" style="position:absolute;left:${D.PW - Math.round(20 * PX_MM) - gw / 2}px;top:${fy + 2}px;width:${gw}px;height:${fh - 2}px;color:#0F2557;font:700 10pt PDFSerif,serif;display:flex;align-items:center;justify-content:center"></div>`;
      box = document.createElement('div'); box.className = 'paper pdfc';
      box.style.cssText = `position:absolute;left:${D.L}px;top:${D.T}px;width:${D.CW}px;display:flow-root`;
      pg.appendChild(box); root.appendChild(pg); pages.push({ pg, box, D });
      if (pages.length > 600) throw new Error('PDF quá dài (trên 600 trang) – thầy cô xuất ít mã đề hơn nhé.');
    };
    const fits = () => box.scrollHeight <= D.CH + 1;
    const LINE = 7 * PX_MM;
    const splitRows = el => { // bảng: tách theo hàng, chỉ ở chỗ không có ô gộp dọc vắt qua; lặp lại hàng tiêu đề
      const t = el.tagName === 'TABLE' ? el : el.querySelector(':scope > table'); if (!t) return null;
      const rows = [...t.rows]; let nh = 0; while (nh < rows.length && [...rows[nh].cells].every(c => c.tagName === 'TH')) nh++;
      const reach = []; rows.forEach((r, i) => { let m = i; [...r.cells].forEach(c => { m = Math.max(m, i + (c.rowSpan || 1) - 1); }); reach[i] = m; });
      return { t, rows, nh, safe: i => { for (let j = 0; j < i; j++) if (reach[j] >= i) return false; return true; } };
    };
    async function place(el, forced) {
      box.appendChild(el); if (fits() || forced) return;
      box.removeChild(el);
      const cls = el.classList;
      if (cls.contains('pb')) return;
      if (cls.contains('lines')) {
        const n = +getComputedStyle(el).getPropertyValue('--n') || 0, before = box.scrollHeight;
        const room = Math.floor((D.CH - (box.children.length ? before : 0) - 2) / LINE);
        if (room >= 1 && room < n) { const a = el.cloneNode(false); a.style.setProperty('--n', room); box.appendChild(a); const b = el.cloneNode(false); b.style.setProperty('--n', n - room); newPage(D.land); return place(b); }
        if (box.children.length) { newPage(D.land); return place(el); }
        return place(el, true);
      }
      const tb = splitRows(el);
      if (tb && tb.rows.length - tb.nh > 1) {
        // xếp bản sao từng hàng (bảng gốc giữ nguyên); mỗi trang lặp lại hàng tiêu đề
        const mk = () => { const wrap = el.tagName === 'TABLE' ? null : el.cloneNode(false); const t2 = tb.t.cloneNode(false); tb.rows.slice(0, tb.nh).forEach(r => t2.appendChild(r.cloneNode(true))); if (wrap) wrap.appendChild(t2); return { node: wrap || t2, t2 }; };
        let cur = mk(), start = tb.nh, first = true; box.appendChild(cur.node);
        for (let i = tb.nh; i < tb.rows.length; i++) {
          { const rr = tb.rows[i].cloneNode(true); if (i === start && !first) [...rr.cells].forEach(c => { c.style.borderTopStyle = 'solid'; }); cur.t2.appendChild(rr); }
          if (fits()) continue;
          let cut = i; while (cut > start && !tb.safe(cut)) cut--;
          if (cut <= start) { // trang này chưa xếp được nhóm hàng nào
            if (first && box.children.length > 1) { box.removeChild(cur.node); newPage(D.land); return place(el); }
            cut = i + 1; while (cut < tb.rows.length && !tb.safe(cut)) cut++; // ép: xếp trọn một nhóm hàng
            for (let j = i + 1; j < cut; j++) cur.t2.appendChild(tb.rows[j].cloneNode(true));
            if (cut >= tb.rows.length) return;
          } else for (let j = i; j >= cut; j--) cur.t2.removeChild(cur.t2.lastElementChild);
          if (cur.t2.lastElementChild) [...cur.t2.lastElementChild.cells].forEach(c => { c.style.borderBottomStyle = 'solid'; });
          newPage(D.land); cur = mk(); box.appendChild(cur.node); start = cut; first = false; i = cut - 1;
        }
        return;
      }
      const kids = [...el.children];
      const can = kids.length > 1 && !cls.contains('q') && !cls.contains('frame') && !/^(TABLE|IMG|SVG|MJX-CONTAINER|P|LI|H4)$/i.test(el.tagName);
      if (can) {
        const shell = el.cloneNode(false); box.appendChild(shell);
        for (let i = 0; i < kids.length; i++) {
          shell.appendChild(kids[i]);
          if (!fits()) {
            shell.removeChild(kids[i]);
            if (!shell.children.length) { box.removeChild(shell); if (box.children.length) { el.prepend(kids[i]); newPage(D.land); return place(el); } shell.appendChild(kids[i]); box.appendChild(shell); continue; }
            const rest = el.cloneNode(false); kids.slice(i).forEach(k => rest.appendChild(k)); newPage(D.land); return place(rest);
          }
        }
        return;
      }
      if (box.children.length) { newPage(D.land); return place(el); }
      return place(el, true);
    }
    const isHead = el => /^H4$/i.test(el.tagName) || el.classList.contains('kn') || el.classList.contains('tocT');
    for (const [ii, it] of items.entries()) {
      if (!D || D.land !== it.land) newPage(it.land);
      if (it.el.classList.contains('pb')) { if (box.children.length) newPage(it.land); continue; }
      // tiêu đề (Phần, Dạng…) không đứng một mình cuối trang: phải còn chỗ cho cả câu/khối ngay sau nó (tối đa ~1/3 trang)
      if (isHead(it.el) && box.children.length) {
        const nx = items[ii + 1] && !isHead(items[ii + 1].el) && !items[ii + 1].el.classList.contains('pb') ? items[ii + 1].el : null;
        box.appendChild(it.el); if (nx) box.appendChild(nx);
        const over = box.scrollHeight > D.CH + 1, h1 = it.el.offsetHeight, h2 = nx ? nx.offsetHeight : 0;
        if (nx) box.removeChild(nx); box.removeChild(it.el);
        if (over && (D.CH - box.scrollHeight < 90 || h2 <= D.CH / 3 || (D.CH - box.scrollHeight - h1) < 120)) newPage(it.land);
      }
      await place(it.el);
    }
    // dãn dòng: kẻ dòng kín trang
    if (opt.dd) pages.forEach(P => { const last = P.box.lastElementChild; if (last && last.classList.contains('lines')) { const add = Math.floor((P.D.CH - P.box.scrollHeight - 2) / LINE); if (add > 0) last.style.setProperty('--n', (+getComputedStyle(last).getPropertyValue('--n') || 0) + add); } });
    dbg('paginated ' + pages.length); pages.forEach((P, i) => { P.pg.querySelector('.pgno').textContent = `Trang ${i + 1} / ${pages.length}`; });
    const tocPn = tocE.map((e, i) => { const k = pages.findIndex(P => P.box.querySelector(`[data-toc="${i}"]`)), r = root.querySelector(`[data-tocr="${i}"] .tocp`); if (r) r.textContent = k >= 0 ? String(k + 1) : ''; return k >= 0 ? k + 1 : undefined; });
    if (opt.tocOnly) return tocPn; // chỉ cần số trang cho mục lục file Word
    meas.remove();
    // 3) vẽ từng trang thành PDF dạng chữ + nét vector (chọn/copy được chữ, phóng to vẫn nét)
    const { jsPDF } = window.jspdf; let pdf = null;
    for (const [i, P] of pages.entries()) {
      toast(`Đang tạo PDF: trang ${i + 1} / ${pages.length}…`, 60000);
      const o = P.D.land ? 'landscape' : 'portrait';
      if (!pdf) { pdf = new jsPDF({ orientation: o, unit: 'pt', format: 'a4', compress: true }); await pdfFonts(pdf); } else pdf.addPage('a4', o);
      await vecPage(pdf, P.pg);
      P.pg.remove(); dbg('page ' + i);
    }
    toast('Đã tạo PDF.', 1500);
    return pdf.output('blob');
  } finally { root.remove(); }
}

/* Kiểu công thức trong file Word – dùng chung cho Xuất đề, Lý thuyết + BTVN, Giáo án */
function drawEq() {
  // Công thức: Word luôn là Equation sửa được (Convert sang MathType 1 lệnh); PDF luôn là công thức chuẩn LaTeX (chữ thật, nét vector)
  $$('.eqbox').forEach(b => {
    b.innerHTML = `<span class="hint">Công thức:</span><span class="seg eqinfo" aria-label="Kiểu công thức trong file xuất"><span title="Công thức Word Equation – sửa được trong Word; chuyển sang MathType bằng 1 lệnh Convert Equations">Word sửa được (MathType)</span><span title="File PDF dàn trang và công thức chuẩn LaTeX">PDF LaTeX</span></span>`
      + '<span class="eqhelp">Mở file Word → tab <b>MathType</b> → <b>Convert Equations</b> → tích <i>Word 2007 and later equations</i> → chọn <i>MathType equations</i> → <b>Convert</b>: mọi công thức thành MathType. Không có MathType vẫn sửa được bằng Word Equation.</span>';
  });
}
drawEq();

/* Xuất đề: Chỉ xuất đề / Xuất đề và ma trận (nhớ lựa chọn của thầy cô) · Xuất ma trận */
let XMODE = store.get('xmode', 'de') === 'dem' ? 'dem' : 'de';
function drawXmode() {
  $$('#xmode [data-xm]').forEach(b => b.setAttribute('aria-checked', b.dataset.xm === XMODE));
  $('#xmnote').textContent = XMODE === 'dem' ? 'Một file Word: các mã đề, sau đó ma trận + bản đặc tả ở trang riêng.' : 'Một file Word gồm các mã đề, không kèm ma trận.';
}
$('#xmode').addEventListener('click', e => { const b = e.target.closest('[data-xm]'); if (!b) return; XMODE = b.dataset.xm; store.set('xmode', XMODE); drawXmode(); });
$('#xmode').addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; XMODE = XMODE === 'de' ? 'dem' : 'de'; store.set('xmode', XMODE); drawXmode(); $(`#xmode [data-xm="${XMODE}"]`).focus(); e.preventDefault(); });
drawXmode();
const needDocx = () => { if (!window.docx) { toast('Thư viện Word chưa tải xong, thầy cô thử lại sau vài giây.'); return false; } return true; };
$('#xde').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!needDocx()) return; const k = XMODE; await saveFile(`${KIND[k]}_${slug(xi('ten'))}_Toan${XS.L}.docx`, await buildDoc(k));
}));
$('#xmt').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!needDocx()) return; await saveFile(`${KIND.mt}_${slug(xi('ten'))}_Toan${XS.L}.docx`, await buildDoc('mt'));
}));
$('#mtplan').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!needDocx()) return; if (!planCols().cols.length) { toast('Chưa có ma trận – thầy cô chọn phạm vi và cấu trúc đề trước.'); return; }
  await saveFile(`${KIND.plan}_${slug(xi('ten'))}_Toan${XS.L}.docx`, await buildDoc('plan'));
}));

/* =====================================================================
   5. DẠNG TOÁN – xem, thêm, sửa, xoá, sắp xếp; app tự xếp lại câu theo từ khoá
   ===================================================================== */
let DT = { L: '12', c: 1, open: '' };
async function initDT() {
  if (laAdmin()) dxTai().then(dxVe);
  $('#dtlop').innerHTML = LOPS.map(l => `<button class="chip" data-dl="${l}" ${XLOPS.includes(l) ? `aria-pressed="${l === DT.L}"` : 'disabled aria-pressed="false" title="Đang nạp kho"'}>Toán ${l}</button>`).join('');
  await drawDT();
}
async function drawDT() {
  $('#dtlist').innerHTML = '<p class="hint">Đang tải…</p>';
  const bank = await loadBank(DT.L), S = KHO.sgk[DT.L] || [];
  if (!S.some(c => c.c === DT.c)) DT.c = 1;
  $('#dtch').innerHTML = S.map(c => `<option value="${c.c}" ${c.c === DT.c ? 'selected' : ''}>${esc(c.t)}</option>`).join('');
  const ch = S.find(c => c.c === DT.c); const cnt = {}; bank.forEach(q => { cnt[q.ed] = (cnt[q.ed] || 0) + 1; cnt['b' + q.eb] = (cnt['b' + q.eb] || 0) + (q.c === DT.c ? 1 : 0); });
  const tongD = ch.b.reduce((s, b) => s + dgOf(DT.L, b.b).length, 0);
  $('#dtsum').textContent = `${ch.b.length} bài · ${tongD} dạng toán · ${bank.filter(q => q.c === DT.c).length} câu trong kho`;
  $('#dtlist').innerHTML = ch.b.map(b => {
    const ds = dgOf(DT.L, b.b), x = `${DT.L}.${b.b}.x`, user = !!(DG_USER[DT.L] && DG_USER[DT.L][b.b]);
    return `<div class="card dtb" data-b="${b.b}"><h2 style="justify-content:space-between;flex-wrap:wrap"><span>${esc(b.t)}</span><span class="hint" style="font-weight:500">${cnt['b' + b.b] || 0} câu · ${ds.length} dạng${user ? ' · <b style="color:var(--gold2)">đã chỉnh sửa</b>' : ''}</span></h2>
    <div class="scroll"><table class="mt dtt"><thead><tr><th style="width:36px">#</th><th style="text-align:left">Tên dạng toán</th><th style="text-align:left">Từ khoá nhận diện (cách nhau dấu ;)</th><th>Số câu</th><th style="width:210px"></th></tr></thead><tbody>
    ${ds.map((d, i) => `<tr data-id="${esc(d.id)}"><td>${i + 1}</td><td class="nm">${esc(d.t)}</td><td class="nm hint">${esc(d.k.join('; '))}</td><td>${cnt[d.id] || 0}</td><td><div class="row" style="gap:4px;justify-content:center"><button class="mini" data-a="up" title="Lên">↑</button><button class="mini" data-a="down" title="Xuống">↓</button><button class="mini" data-a="edit">Sửa</button><button class="mini" data-a="del">Xoá</button><button class="mini" data-a="see">Xem câu</button></div></td></tr>${DT.open === d.id ? `<tr><td colspan="5" class="nm"><div class="seeq" data-see="${esc(d.id)}"></div></td></tr>` : ''}`).join('')}
    ${cnt[x] ? `<tr data-id="${x}" class="dtx"><td>–</td><td class="nm"><i>Chưa xếp dạng</i></td><td class="nm hint">Câu chưa khớp từ khoá của dạng nào – thầy cô thêm từ khoá hoặc dạng mới</td><td>${cnt[x]}</td><td><button class="mini" data-a="see">Xem câu</button></td></tr>${DT.open === x ? `<tr><td colspan="5" class="nm"><div class="seeq" data-see="${x}"></div></td></tr>` : ''}` : ''}
    </tbody></table></div>
    <div class="row dtadd" style="margin-top:10px;flex-wrap:nowrap"><input type="text" placeholder="Tên dạng mới, ví dụ: Bài toán lãi suất ngân hàng" class="nt" aria-label="Tên dạng mới"><input type="text" placeholder="Từ khoá: lai suat; ngan hang; gui tiet kiem" class="nk" aria-label="Từ khoá"><button class="btn" data-a="add">Thêm dạng</button></div></div>`;
  }).join('');
  if (DT.open) showSee(DT.open);
}
function showSee(id) {
  const box = document.querySelector(`[data-see="${CSS.escape(id)}"]`); if (!box) return;
  const qs = BANKS[DT.L].filter(q => q.ed === id).slice(0, 12);
  box.innerHTML = qs.length ? `<p class="hint" style="margin:0 0 6px">${qs.length < (BANKS[DT.L].filter(q => q.ed === id).length) ? '12 câu đầu' : 'Các câu'} thuộc dạng này (nhãn gốc trong ngoặc):</p>` + qs.map(q => `<div class="seeit"><b>[${q.loai} · ${q.md}]</b> ${tx(q.nd)} <span class="hint">(${esc(q.dang)})</span></div>`).join('') : '<p class="hint">Chưa có câu nào.</p>';
  if (window.MathJax && MathJax.typesetPromise) MathJax.startup.promise.then(() => MathJax.typesetPromise([box])).catch(() => {});
}
function dtChanged(L) {
  if (BANKS[L]) classify(L, BANKS[L]);
  if (XS && XS.L === L && BANK) { countTree(); drawTree(); autoMatrix(); }
  drawDT();
}
$('#dtlop').addEventListener('click', e => { const b = e.target.closest('[data-dl]'); if (!b || b.disabled) return; DT.L = b.dataset.dl; DT.c = 1; DT.open = ''; $$('#dtlop .chip').forEach(x => { if (!x.disabled) x.setAttribute('aria-pressed', x === b); }); drawDT(); });
$('#dtch').addEventListener('change', e => { DT.c = +e.target.value; DT.open = ''; drawDT(); });
$('#dtlist').addEventListener('click', e => {
  const btn = e.target.closest('[data-a]'); if (!btn) return;
  const card = btn.closest('.dtb'), b = card.dataset.b, L = DT.L, list = dgOf(L, b).map(d => ({ id: d.id, t: d.t, k: d.k.slice() }));
  const tr = btn.closest('tr'), id = tr && tr.dataset.id, i = list.findIndex(d => d.id === id), a = btn.dataset.a;
  if (a === 'see') { DT.open = DT.open === id ? '' : id; drawDT(); return; }
  if (a === 'add') {
    const t = card.querySelector('.nt').value.trim(), k = card.querySelector('.nk').value.split(/[;,\n]/).map(x => kd(x)).filter(Boolean);
    if (!t) { toast('Thầy cô nhập tên dạng toán.'); card.querySelector('.nt').focus(); return; }
    const nid = `${L}.${b}.u${Date.now().toString(36)}`; list.push({ id: nid, t, k: k.length ? k : [kd(t)] }); dgSet(L, b, list); dtChanged(L);
    const nq = (BANKS[L] || []).filter(q => q.ed === nid).length;
    toast(nq ? `Đã thêm dạng "${t}" – đã kéo ${nq} câu khớp từ khoá về dạng này.` : `Đã thêm dạng "${t}" – chưa có câu nào khớp từ khoá, thầy cô thêm từ khoá (cách nhau dấu ;) để app kéo câu về.`, 6000); return;
  }
  if (a === 'up' && i > 0) { [list[i - 1], list[i]] = [list[i], list[i - 1]]; dgSet(L, b, list); drawDT(); return; }
  if (a === 'down' && i >= 0 && i < list.length - 1) { [list[i + 1], list[i]] = [list[i], list[i + 1]]; dgSet(L, b, list); drawDT(); return; }
  if (a === 'del') { if (btn.dataset.ok !== '1') { btn.dataset.ok = '1'; btn.textContent = 'Chắc chắn?'; btn.style.color = 'var(--red)'; setTimeout(() => { btn.dataset.ok = ''; btn.textContent = 'Xoá'; btn.style.color = ''; }, 3000); return; } const did = list[i].id; list.splice(i, 1); if (!/\.u[0-9a-z]+$/.test(did)) { DG_DEL[L] = DG_DEL[L] || {}; (DG_DEL[L][b] = DG_DEL[L][b] || []).push(did); store.set('dang_del', DG_DEL); } dgSet(L, b, list); dtChanged(L); toast('Đã xoá dạng – các câu của dạng này đã được xếp lại vào dạng phù hợp.'); return; }
  if (a === 'edit') { tr.cells[1].innerHTML = `<input type="text" class="et" value="${esc(list[i].t)}" aria-label="Tên dạng">`; tr.cells[2].innerHTML = `<input type="text" class="ek" value="${esc(list[i].k.join('; '))}" aria-label="Từ khoá">`; tr.cells[4].innerHTML = '<div class="row" style="gap:4px;justify-content:center"><button class="mini" data-a="save">Lưu</button><button class="mini" data-a="cancel">Huỷ</button></div>'; tr.querySelector('.et').focus(); return; }
  if (a === 'cancel') { drawDT(); return; }
  if (a === 'save') { const t = tr.querySelector('.et').value.trim(), k = tr.querySelector('.ek').value.split(/[;,\n]/).map(x => kd(x)).filter(Boolean); if (!t) { toast('Tên dạng không được để trống.'); return; } list[i].t = t; list[i].k = k.length ? k : [kd(t)]; dgSet(L, b, list); dtChanged(L); const nq = (BANKS[L] || []).filter(q => q.ed === list[i].id).length; toast(`Đã lưu – app đã xếp lại câu: dạng này hiện có ${nq} câu.`, 5000); }
});
function dgAll() { const o = {}; for (const L of new Set(Object.keys(DG_BASE).concat(Object.keys(DG_USER)))) { o[L] = {}; const bs = new Set(Object.keys(DG_BASE[L] || {}).concat(Object.keys(DG_USER[L] || {}))); for (const b of bs) o[L][b] = dgOf(L, b); } return o; }
$('#dtjson').addEventListener('click', () => saveFile('Dang_toan_App_Giao_vien.json', new Blob([JSON.stringify(dgAll(), null, 1)], { type: 'application/json' })));
$('#dtcsv').addEventListener('click', () => {
  const q = s => '"' + String(s).replace(/"/g, '""') + '"', rows = [['Lớp', 'Bài', 'Mã dạng', 'Tên dạng', 'Từ khoá nhận diện']], A = dgAll();
  for (const L in A) for (const b of Object.keys(A[L]).sort((x, y) => x - y)) for (const d of A[L][b]) rows.push([L, b, d.id, d.t, d.k.join('; ')]);
  saveFile('Dang_toan_App_Giao_vien.csv', new Blob(['﻿' + rows.map(r => r.map(q).join(',')).join('\r\n')], { type: 'text/csv' }));
});
$('#dtfile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const j = JSON.parse(await f.text()); let n = 0;
    for (const L in j) for (const b in j[L]) { const list = (j[L][b] || []).filter(d => d && d.t).map((d, i) => ({ id: String(d.id || `${L}.${b}.u${i}`), t: String(d.t), k: (Array.isArray(d.k) ? d.k : String(d.k || '').split(';')).map(x => kd(x)).filter(Boolean) })); dgSet(L, b, list); n += list.length; }
    Object.keys(BANKS).forEach(L => classify(L, BANKS[L])); dtChanged(DT.L); toast(`Đã nạp ${n} dạng toán từ file.`);
  } catch (err) { toast('File không đúng định dạng (.json xuất từ app).'); }
  e.target.value = '';
});
$('#dtreset').addEventListener('click', e => {
  const b = e.currentTarget; if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = 'Bấm lần nữa để khôi phục'; setTimeout(() => { b.dataset.ok = ''; b.textContent = 'Khôi phục mặc định'; }, 3500); return; }
  DG_USER = {}; store.set('dang_user', DG_USER); DG_DEL = {}; store.set('dang_del', DG_DEL); Object.keys(BANKS).forEach(L => classify(L, BANKS[L])); b.dataset.ok = ''; b.textContent = 'Khôi phục mặc định'; dtChanged(DT.L); toast('Đã khôi phục danh mục dạng toán mặc định.');
});

/* =====================================================================
   6. KHỐI NỘI DUNG CHUNG (HTML + Word) cho phiếu lý thuyết, BTVN, giáo án
   ===================================================================== */
const SRC_DGNL = /HSA|TSA|V-?ACT|ĐGNL|đánh giá năng lực|đánh giá tư duy|SPT/i, SRC_HSG = /HSG|học sinh giỏi|chuyên|olympic/i;
const LPRI = { TLN: 0, TL: 1, TN: 2, DS: 3 };
function mkIt(q) { const l = q.loai; const perm = l === 'TN' ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3]; return { x: { q, l, m: q.md, k: q.c + '/' + q.eb }, perm, l, key: l === 'TN' ? ('ABCD'[perm.indexOf(daIdx(q))] || '') : q.da }; }
const keyTxt = it => it.l === 'TN' ? `Chọn ${it.key}.` : it.l === 'DS' ? 'Đáp án: ' + [...it.key].map((c, j) => 'abcd'[j] + ') ' + (c === 'Đ' ? 'Đúng' : 'Sai')).join(', ') + '.' : it.l === 'TLN' && it.key ? `Đáp số: ${it.key}.` : '';
const NL = { TN: 3, DS: 6, TLN: 7, TL: 12 };
/* Bản 237 – BẢNG GIÁO ÁN 2 CỘT / 3 CỘT: mỗi Bước một hàng; cột Sản phẩm chia đều xuống các hàng (ẩn đường kẻ ngang
   nên vẫn liền một cột). Trước đây cả hoạt động dồn vào MỘT hàng khổng lồ → Word đẩy cả hàng sang trang sau, để trắng trang. */
const gaCo = b => { if (!b) return 0; if (b.t === 'sol') return 260 + plainLen((b.it && b.it.x.q.lg) || '');
  if (b.t === 'q') return 200 + plainLen((b.it && b.it.x.q.nd) || ''); if (b.t === 'img') return 500; if (b.t === 'box') return 80 + plainLen(b.s || '');
  return 40 + plainLen((b.lb || '') + (b.s || '')); };
function gaRows(steps, sp, LIM = 900) {
  // steps: [[ô cột 1, ô cột 2…] cho từng Bước]; sp: các khối của cột Sản phẩm
  const units = []; let cur = [];
  (sp || []).forEach((b, i) => { cur.push(b); const nx = sp[i + 1]; const dinh = (b.t === 'p' && /:\s*$/.test(String(b.s || b.lb || ''))) || b.t === 'h3'; if (!dinh || !nx) { units.push(cur); cur = []; } });
  if (cur.length) units.push(cur);
  const tong = units.reduce((a, u) => a + u.reduce((c, b) => c + gaCo(b), 0), 0);
  const n = Math.max(steps.length, Math.ceil(tong / LIM)), muc = Math.max(1, tong / n), ch = Array.from({ length: n }, () => []);
  let k = 0, acc = 0;
  units.forEach(u => { const w = u.reduce((c, b) => c + gaCo(b), 0); if (ch[k].length && acc + w / 2 > muc * (k + 1) && k < n - 1) k++; u.forEach(b => ch[k].push(b)); acc += w; });
  const nc = steps[0] ? steps[0].length : 0, rows = [], cont = [];
  for (let i = 0; i < n; i++) { rows.push((steps[i] || Array.from({ length: nc }, () => [])).concat([ch[i]])); cont.push(i >= steps.length); }
  return { rows, cont, nb: nc };
}
/* Khối: title · sub · h1 · h2 · h3 · p · li · box · q · sol · lines · tbl · hdr2 · pb */
function blocksHTML(bs) {
  const one = b => {
    switch (b.t) {
      case 'title': return `<div class="tt">${tx(b.s)}</div><div class="dv">${esc(dongVang())}</div>`;
      case 'sub': return `<div class="ln">${tx(b.s)}</div>`;
      case 'h1': return `<h4 style="text-transform:uppercase">${tx(b.s)}</h4>`;
      case 'h2': return `<p class="kn" style="font-weight:700;color:#1F3864;margin:12px 0 4px">${tx(b.s)}</p>`;
      case 'h3': return `<p class="kn" style="font-weight:700;font-style:italic;margin:8px 0 4px">${tx(b.s)}</p>`;
      case 'p': return (b.pbb ? '<div class="pb">Sang trang</div>' : '') + `<p style="margin:4px 0;${b.b ? 'font-weight:700;' : ''}${b.i ? 'font-style:italic;' : ''}${b.c ? 'text-align:center;' : ''}">${b.lb ? `<b style="font-style:normal">${tx(b.lb)}</b> ` : ''}${tx(b.s)}</p>`;
      case 'li': return `<p style="margin:2px 0 2px 18px;text-indent:-12px${b.i ? ';font-style:italic' : ''}">– ${b.lb ? `<b>${tx(b.lb)}</b> ` : ''}${tx(b.s)}</p>`;
      case 'img': return `<div style="text-align:center;margin:6px 0"><img src="${esc(b.src)}" alt="" style="width:${+b.w || 5}cm;max-width:100%;height:auto"></div>`;
      case 'box': return `<div class="pbox">${tx(b.s)}</div>`;
      case 'q': { const h = qHTML(b.it, 0, b.it.l, { lab: b.lab, lines: b.lines }); return b.frame ? `<div class="frame">${h}</div>` : h; }
      case 'sol': { const k = keyTxt(b.it), tn = b.it.l === 'TN'; return `<div class="lg">Lời giải</div><div class="sol">${solHTML(b.it.x.q.lg, tn ? k : '')}${k && !tn ? `<div><span class="kl">${esc(k)}</span></div>` : ''}${b.src ? `<div class="hint">Nguồn: ${esc(b.src)}</div>` : ''}</div>`; }
      case 'lines': return linesDiv(b.n);
      case 'pb': return '<div class="pb">Sang trang</div>';
      case 'hdr2': return `<table style="border:0"><tr>${[b.l, b.r].map(x => `<td style="border:0;text-align:center;vertical-align:top;width:50%">${x.map(t => tx(t)).join('<br>')}</td>`).join('')}</tr></table>`;
      case 'tbl': { const an = (ri, ci) => ri > 0 && ((b.cont && b.cont[ri]) || ci === b.nb);
        return `<table class="gt"><tr>${b.head.map(h => `<th>${tx(h)}</th>`).join('')}</tr>${b.rows.map((r, ri) => `<tr>${r.map((c, ci) => { const st = (an(ri, ci) ? 'border-top-style:hidden;' : '') + (ri < b.rows.length - 1 && an(ri + 1, ci) ? 'border-bottom-style:hidden;' : ''); return `<td${st ? ` style="${st}"` : ''}>${blocksHTML(c)}</td>`; }).join('')}</tr>`).join('')}</table>`; }
    }
    return '';
  };
  return bs.map(one).join('');
}
async function blocksDocx(bs, W = 9071, cell = false) {
  const D = window.docx, out = [];
  const P = (runsArr, o = {}) => new D.Paragraph(Object.assign({ children: runsArr, alignment: o.al || D.AlignmentType.JUSTIFIED, spacing: { line: 312, lineRule: D.LineRuleType.AUTO, before: o.before || 0, after: o.after ?? 40 }, keepNext: !!o.kn, keepLines: true }, o.indent ? { indent: o.indent } : {}, o.pbb ? { pageBreakBefore: true } : {}, o.ol !== undefined && !cell ? { outlineLevel: o.ol } : {}, o.border ? { border: o.border, shading: o.shading } : {}));
  const NB = { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, Bd = { style: D.BorderStyle.SINGLE, size: 4, color: '000000' };
  for (const b of bs) {
    switch (b.t) {
      case 'title': out.push(P(await runs(b.s, { bold: true, size: 32, color: C_NAVY }), { al: D.AlignmentType.CENTER, after: 40, kn: true })); out.push(P([new D.TextRun({ text: dongVang(), bold: true, color: C_GOLDTXT })], { al: D.AlignmentType.CENTER, after: 60, kn: true })); break;
      case 'sub': out.push(P(await runs(b.s, { italics: true }), { al: D.AlignmentType.CENTER, after: 80, kn: true })); break;
      case 'h1': { const p = P(await runs(String(b.s).toUpperCase(), { bold: true, size: 28, color: C_NAVY }), { before: 160, after: 80, kn: true, pbb: !!b.pbb, ol: 0 }); out.push(cell ? p : tocH(p, String(b.s).toUpperCase(), 1)); break; }
      case 'h2': { const p = P(await runs(b.s, { bold: true, color: C_NAVY }), { before: 120, after: 40, kn: true, ol: 1 }); out.push(cell ? p : tocH(p, b.s, 2)); break; }
      case 'h3': { const p = P(await runs(b.s, { bold: true, italics: true }), { before: 60, after: 20, kn: true, ol: 2 }); out.push(cell ? p : tocH(p, b.s, 3)); break; }
      case 'p': out.push(P((b.lb ? await runs(b.lb + ' ', { bold: true }) : []).concat(await runs(b.s, { bold: !!b.b, italics: !!b.i })), { al: b.c ? D.AlignmentType.CENTER : undefined, kn: !!b.kn, pbb: !!b.pbb && !cell })); break;
      case 'li': out.push(P([new D.TextRun('– ')].concat(b.lb ? await runs(b.lb + ' ', { bold: true }) : [], await runs(b.s, { italics: !!b.i })), { indent: { left: 284, hanging: 200 }, after: 20, kn: !!b.kn })); break;
      case 'img': try { const buf = await (await fetch(b.src)).arrayBuffer(), cm2px = 37.795, w = Math.min(+b.w || 5, cell ? W / 567 - 0.3 : 16);
          out.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, keepNext: true, spacing: { before: 60, after: 60 }, children: [new D.ImageRun({ type: 'png', data: buf, transformation: { width: Math.round(w * cm2px), height: Math.round(w * (b.h / b.w) * cm2px) } })] }));
        } catch (e) {} break;
      case 'box': { const br = { style: D.BorderStyle.DOUBLE, size: 6, color: C_NAVY, space: 4 }, lines = String(b.s).split('\n');
        for (const [i, l] of lines.entries()) out.push(P(await runs(l), { kn: i < lines.length - 1, after: 0, border: { top: br, bottom: br, left: br, right: br }, shading: { type: D.ShadingType.CLEAR, fill: 'FBF8EE', color: 'auto' } }));
        out.push(P([], { after: 60 })); break; }
      case 'q': (await qDocx(b.it, 0, b.it.l, { lab: b.lab, lines: b.lines, frame: b.frame })).forEach(x => out.push(x)); break;
      case 'sol': { out.push(P([new D.TextRun({ text: 'Lời giải', bold: true, italics: true, color: C_STEP })], { before: 60, after: 20, kn: true }));
        const k = keyTxt(b.it), tn = b.it.l === 'TN'; (await solDocx(b.it.x.q.lg, tn ? k : '')).forEach(x => out.push(x));
        if (k && !tn) out.push(P([new D.TextRun({ text: k, bold: true, color: C_RED })], { after: b.src ? 20 : 160 }));
        if (b.src) out.push(P([new D.TextRun({ text: 'Nguồn: ' + b.src, italics: true, size: 22, color: '595959' })], { after: 160 })); break; }
      case 'lines': out.push(linesTable(b.n)); break;
      case 'pb': out.push(new D.Paragraph({ pageBreakBefore: true, children: [] })); break;
      case 'hdr2': out.push(new D.Table({ width: { size: W, type: D.WidthType.DXA }, columnWidths: [Math.round(W / 2), W - Math.round(W / 2)], layout: D.TableLayoutType.FIXED, borders: { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB },
        rows: [new D.TableRow({ children: [b.l, b.r].map((x, i) => new D.TableCell({ width: { size: i ? W - Math.round(W / 2) : Math.round(W / 2), type: D.WidthType.DXA }, children: x.map((t, j) => new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ text: t, bold: j === 0 || /^[A-ZĐ\s:–]+$/.test(t), size: 26 })] })) })) })] })); out.push(P([], { after: 60 })); break;
      case 'tbl': { const ws = b.w.map(x => Math.round(x * W)); ws[ws.length - 1] = W - ws.slice(0, -1).reduce((a, c) => a + c, 0);
        const rows = [new D.TableRow({ tableHeader: true, children: b.head.map((h, i) => new D.TableCell({ width: { size: ws[i], type: D.WidthType.DXA }, shading: { type: D.ShadingType.CLEAR, fill: 'DCE6F2', color: 'auto' }, children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ text: h, bold: true, color: C_NAVY })] })] })) })];
        const an = (ri, ci) => ri > 0 && ((b.cont && b.cont[ri]) || ci === b.nb), NIL = { style: D.BorderStyle.NIL || D.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
        for (const [ri, r] of b.rows.entries()) { const cells = []; for (const [i, c] of r.entries()) { const ch = await blocksDocx(c, ws[i] - 200, true);
            const bo = {}; if (an(ri, i)) bo.top = NIL; if (ri < b.rows.length - 1 && an(ri + 1, i)) bo.bottom = NIL;
            cells.push(new D.TableCell(Object.assign({ width: { size: ws[i], type: D.WidthType.DXA }, margins: { left: 80, right: 80, top: 40, bottom: 40 }, children: ch.length ? ch : [new D.Paragraph({ children: [] })] }, Object.keys(bo).length ? { borders: bo } : {}))); }
          rows.push(new D.TableRow({ cantSplit: false, children: cells })); }
        out.push(new D.Table({ width: { size: W, type: D.WidthType.DXA }, columnWidths: ws, layout: D.TableLayoutType.FIXED, borders: { top: Bd, bottom: Bd, left: Bd, right: Bd, insideHorizontal: Bd, insideVertical: Bd }, rows })); out.push(P([], { after: 60 })); break; }
    }
  }
  return out;
}
async function blocksToFile(bs, opt = {}) { await needEq(); POS = []; EQS = []; EQFAIL = 0; TOCE = []; TOCSET = new Set(); TOCB = 1; const ch = await blocksDocx(bs); return pack([{ ch }], Object.assign({ cellFree: true }, opt)); }
const pickBy = (arr, fn) => { const r = arr.filter(fn); return r; };
const baiTen = (L, c, b) => { const ch = (KHO.sgk[L] || []).find(x => x.c === c); const bb = ch && ch.b.find(x => x.b === b); return bb ? bb.t : `Bài ${b}`; };
function lopChips(sel, cur, attr) { $(sel).innerHTML = XLOPS.map(l => `<button class="chip" ${attr}="${l}" aria-pressed="${l === cur}">Toán ${l}</button>`).join(''); }

/* =====================================================================
   7. PHIẾU LÝ THUYẾT + BTVN
   ===================================================================== */
let LS = null;
const BT_YC_CU = '🍀 Phần 1 là bắt buộc: làm đầy đủ, trình bày sạch đẹp, lời giải tự luận chi tiết.\n🍀 Phần 2, Phần 3 khuyến khích làm thêm – làm được bài nào ghi rõ số bài đó.\n🍀 Nộp bài vào buổi học sau; đáp án sẽ được gửi sau khi chấm.';
const BT_YC0 = '🍀 Bài chỉ được tính nếu HS ghi đầu bài bút đỏ, trình bày sạch đẹp, làm chi tiết tự luận. Trình bày ẩu, không ghi đầu bài bút đỏ sẽ không chấp nhận.\n🍀 Để được tính là hoàn thành BTVN học sinh cần làm hết PHẦN 1.\n🍀 Làm thêm bao nhiêu bài tính thêm bấy nhiêu Bcoin.\n🧠 Đáp án BTVN sẽ tự mở trên App Học sinh VIP ngay khi em nộp xong bài VIP tuần sau.';
async function initLT() {
  if (LS) return;
  const sv = store.get('ls', null);
  LS = { L: '12', sel: new Set(), lv: 'kha', tab: 'lt', out: null };
  if (sv) { if (XLOPS.includes(sv.L)) LS.L = sv.L; if (['cb', 'kha', 'gioi'].includes(sv.lv)) LS.lv = sv.lv; }
  lopChips('#llop', LS.L, 'data-ll');
  $('#ltime').innerHTML = [[45, '45 phút'], [90, '90 phút'], [120, '2 tiếng'], [180, '3 tiếng']].map(([m, t]) => `<button class="chip" data-lm="${m}" aria-pressed="${m === 90}">${t}</button>`).join('');
  $('#llv').innerHTML = [['cb', 'Cơ bản'], ['kha', 'Khá'], ['gioi', 'Giỏi']].map(([k, t]) => `<button class="chip" data-lv="${k}" aria-pressed="${k === LS.lv}">${t}</button>`).join('');
  { const v = store.get('bt_yc', BT_YC0); $('#btyc').value = v === BT_YC_CU ? BT_YC0 : v; }   // bản 154: thông báo chuẩn của thầy Phùng
  $('#lnbc').innerHTML = [1, 2, 3, 4].map(n => `<button class="chip" data-nb="${n}" aria-pressed="${n === 1}">${n} buổi</button>`).join('');
  $('#mrtime').innerHTML = [[60, '60 phút'], [90, '90 phút'], [120, '120 phút']].map(([m, t]) => `<button class="chip" data-mm="${m}" aria-pressed="false">${t}</button>`).join('');
  LS.restoring = true; await setLT(LS.L); LS.restoring = false;
  restoreForm($('#lt'));
  const lm = +$('#lmin').value; $$('#ltime .chip').forEach(x => x.setAttribute('aria-pressed', +x.dataset.lm === lm));
  const mm = +$('#mrmin').value; $$('#mrtime .chip').forEach(x => x.setAttribute('aria-pressed', +x.dataset.mm === mm));
  nbChip(); dxTai();
  if (sv && sv.L === LS.L && sv.sel && sv.sel.length) { const ok = new Set($$('#ltree [data-lk]').map(x => x.dataset.lk)); const k = sv.sel.filter(x => ok.has(x)); if (k.length) LS.sel = new Set(k); }
  syncLT(); planLT();
}
function saveLS() { if (LS && !LS.restoring) store.set('ls', { L: LS.L, lv: LS.lv, sel: [...LS.sel] }); }
async function setLT(L) {
  LS.L = L; LS.sel.clear(); LS.out = null; $('#ltprev').hidden = true; lopChips('#llop', L, 'data-ll');
  $('#llopnote').textContent = `Đang tải kho câu hỏi Toán ${L}…`;
  const B = await loadBank(L); await LT_READY;
  $('#llopnote').textContent = `Kho Toán ${L}: ${B.length.toLocaleString('vi')} câu có lời giải. Chọn một hoặc nhiều bài cần dạy.`;
  const S = KHO.sgk[L] || [], cnt = {}; B.forEach(q => { const k = q.c + '/' + q.eb; cnt[k] = (cnt[k] || 0) + 1; });
  $('#ltree').innerHTML = S.map(c => `<div class="ch"><label><input type="checkbox" data-lc="${c.c}"><span>${esc(c.t)}</span></label><div class="bl">${c.b.map(b => `<div class="lbr"><label><input type="checkbox" data-lk="${c.c}/${b.b}"><span>${esc(b.t)}</span><span class="n">${cnt[c.c + '/' + b.b] || 0}</span></label><button type="button" class="xdbtn" data-xd="${c.c}/${b.b}" aria-expanded="false" hidden>📋 Xem dạng</button></div><div class="xdp" data-xdp="${c.c}/${b.b}" hidden></div>`).join('')}</div></div>`).join('');
  LS.xdOpen = new Set(); syncLT(); planLT();      // bản 184: không tự chọn sẵn bài
}
function syncLT() {
  $$('#ltree [data-lk]').forEach(x => x.checked = LS.sel.has(x.dataset.lk));
  $$('#ltree [data-xd]').forEach(x => { const k = x.dataset.xd, on = LS.sel.has(k); x.hidden = !on; if (!on && LS.xdOpen) LS.xdOpen.delete(k); const pn = $(`#ltree [data-xdp="${k}"]`); if (pn) pn.hidden = !(on && LS.xdOpen && LS.xdOpen.has(k)); x.setAttribute('aria-expanded', !!(on && LS.xdOpen && LS.xdOpen.has(k))); });
  $$('#ltree [data-lc]').forEach(x => { const bs = [...x.closest('.ch').querySelectorAll('[data-lk]')], n = bs.filter(y => y.checked).length; x.checked = n === bs.length && n > 0; x.indeterminate = n > 0 && n < bs.length; });
  const ts = [...LS.sel].map(k => { const [c, b] = k.split('/').map(Number); return baiTen(LS.L, c, b); });
  const cs = [...new Set([...LS.sel].map(k => +k.split('/')[0]))], chT = cs.length === 1 ? ((KHO.sgk[LS.L] || []).find(c => c.c === cs[0]) || {}).t : '';
  if (!$('#ltten').dataset.edit) $('#ltten').value = ts.length === 1 ? ts[0].toUpperCase() : ts.length ? `${chT ? chT.replace(/^Chương\s+[IVXLC]+\.\s*/i, '') + ' – ' : ''}${ts.map(t => t.replace(/\..*$/, '')).join(', ')}`.toUpperCase() : '';
}
const selOrder = () => { const S = KHO.sgk[LS.L] || [], r = []; S.forEach(c => c.b.forEach(b => { const k = c.c + '/' + b.b; if (LS.sel.has(k)) r.push({ k, c: c.c, b: b.b, t: b.t }); })); return r; };
function pickQ(pool, used, mds) {
  const av = pool.filter(q => !used.has(q.id));
  for (const m of mds) { const c = shuffle(av.filter(q => q.md === m && !hT(q))).sort((a, b) => LPRI[a.loai] - LPRI[b.loai]); if (c.length) return c[0]; } // câu chưa từng xuất
  for (const m of mds) { const c = shuffle(av.filter(q => q.md === m)).sort((a, b) => hT(a) - hT(b) || LPRI[a.loai] - LPRI[b.loai]); if (c.length) return c[0]; } // quay vòng
  return freshSort(av)[0] || null;
}
const NEAR = { NB: ['NB', 'TH', 'VD', 'VDC'], TH: ['TH', 'NB', 'VD', 'VDC'], VD: ['VD', 'TH', 'VDC', 'NB'], VDC: ['VDC', 'VD', 'TH', 'NB'] };
/* Bản 331: GIÁO ÁN DẠY THÊM NHIỀU BUỔI – chọn số buổi, app chia đều dạng cho các buổi; thầy cô bật/tắt dạng,
   xếp dạng vào buổi, thêm dạng mới cho từng bài (nút 📋 Xem dạng) – dạng mới khớp kiến thức bài được gửi thầy Phùng duyệt. */
const ltNB = () => Math.min(10, Math.max(1, Math.round(+$('#lnb').value || 1)));
function dgSt(L) { LS.dg = LS.dg || store.get('ls_dg', {}); const o = LS.dg[L] || (LS.dg[L] = {}); o.off = o.off || {}; o.bu = o.bu || {}; return o; }
const saveDg = () => store.set('ls_dg', LS.dg || {});
function ltDs(L, x, all) {   // dạng của 1 bài + câu trong kho (all: cả dạng chưa có câu – để hiện ở khung Xem dạng)
  const B = BANKS[L] || [];
  const ds = dgOf(L, x.b).map(d => ({ id: d.id, t: d.t, q: B.filter(q => q.c === x.c && q.eb === x.b && q.ed === d.id), ex: [] })).filter(d => all || d.q.length);
  const rest = B.filter(q => q.c === x.c && q.eb === x.b && /\.x$/.test(q.ed)); if (rest.length) ds.push({ id: L + '.' + x.b + '.x', t: 'Bài tập tổng hợp', q: rest, ex: [] });
  return ds;
}
function planLT() {
  saveLS();
  const L = LS.L, B = BANKS[L]; if (!B) return;
  const T = Math.max(20, +$('#lmin').value || 90), dm = { lt: +$('#dm_lt').value || 10, NB: +$('#dm_nb').value || 4, TH: +$('#dm_th').value || 6, VD: +$('#dm_vd').value || 9, VDC: +$('#dm_vdc').value || 12 }, maxPer = Math.max(1, +$('#lmax').value || 3);
  const mix = { cb: ['NB', 'TH', 'TH'], kha: ['TH', 'VD', 'TH'], gioi: ['VD', 'VDC', 'VD'] }[LS.lv];
  const NB = ltNB(), G = dgSt(L);
  const bais = selOrder().map(x => Object.assign(x, { ds: ltDs(L, x).filter(d => !G.off[d.id]) }));
  // xếp buổi: dạng thầy cô đã chọn buổi giữ nguyên, còn lại chia đều theo đúng thứ tự bài → dạng
  const D = bais.flatMap(b => b.ds.map(d => Object.assign(d, { bai: b })));
  const sz = k => Math.floor(D.length / NB) + (k < D.length % NB ? 1 : 0), load = Array(NB).fill(0);
  D.forEach(d => { const f = Math.round(+G.bu[d.id] || 0); d.buoi = f >= 1 && f <= NB ? f : 0; if (d.buoi) load[d.buoi - 1]++; });
  let kk = 0; D.forEach(d => { if (d.buoi) return; while (kk < NB - 1 && load[kk] >= sz(kk)) kk++; d.buoi = kk + 1; load[kk]++; });
  const used = new Set(), seenB = new Set(), buoi = [];
  for (let k = 1; k <= NB; k++) {
    const Dk = D.filter(d => d.buoi === k), bk = bais.filter(b => Dk.some(d => d.bai === b)), moi = bk.filter(b => !seenB.has(b.k)); moi.forEach(b => seenB.add(b.k));
    const ltT = Math.min(dm.lt * moi.length, Math.round(T * .45)); let bud = T - ltT;
    const order = []; for (let i = 0; ; i++) { let any = false; bk.forEach(b => { const a = Dk.filter(d => d.bai === b); if (a[i]) { order.push(a[i]); any = true; } }); if (!any) break; }
    for (let r = 0; r < maxPer; r++) { let any = false;
      for (const d of order) { if (d.ex.length !== r) continue; const q = pickQ(d.q, used, NEAR[mix[r % mix.length]]); if (!q) continue; const cost = dm[q.md] || 6; if (cost > bud) continue; bud -= cost; d.ex.push(q); used.add(q.id); any = true; }
      if (!any) break; }
    buoi.push({ k, ltT, bud, ds: Dk, bais: bk, moi: moi.map(b => b.k) });
  }
  const ltT = buoi.reduce((s, b) => s + b.ltT, 0), bud = buoi.reduce((s, b) => s + b.bud, 0);
  LS.plan = { bais, T, NB, buoi, ltT, bud, used, mix };
  const nd = D.filter(d => d.ex.length).length, ne = D.reduce((s, d) => s + d.ex.length, 0), miss = D.filter(d => !d.ex.length), nOff = Object.keys(G.off).filter(id => bais.some(b => id.split('.')[1] == b.b)).length;
  const baiLi = (bk, ds) => bk.map(b => `<li><b>${esc(b.t)}</b>: ${ds.filter(d => d.bai === b).map(d => d.ex.length ? `${esc(d.t)} <span class="hint">×${d.ex.length}</span>` : `<s>${esc(d.t)}</s>`).join(' · ') || '<span class="hint">kho chưa có câu</span>'}</li>`).join('');
  $('#lplan').innerHTML = !bais.length ? '<span class="hint">Chọn ít nhất một bài.</span>'
    : NB === 1 ? `<b>Kế hoạch ${T} phút:</b> lý thuyết ${ltT}′ · ${nd} dạng · ${ne} ví dụ (${T - ltT - bud}′)${bud > 0 ? ` · còn dư ${bud}′ cho củng cố, giao BTVN` : ''}.<ol>${baiLi(bais, D)}</ol>`
    : `<b>Kế hoạch ${NB} buổi × ${T} phút:</b> ${nd} dạng · ${ne} ví dụ.<ol>${buoi.map(bu => `<li><b>Buổi ${bu.k}</b> <span class="hint">(${bu.ltT ? `lý thuyết ${bu.ltT}′ · ` : ''}${bu.ds.reduce((s, d) => s + d.ex.length, 0)} ví dụ ${T - bu.ltT - bu.bud}′${bu.bud > 0 ? ` · dư ${bu.bud}′` : ''})</span>${bu.ds.length ? `<ul style="margin:2px 0 6px">${baiLi(bu.bais, bu.ds)}</ul>` : ' <span class="hint">– chưa có dạng (thầy cô giảm số buổi hoặc chọn thêm bài)</span>'}</li>`).join('')}</ol>`;
  if (bais.length) $('#lplan').insertAdjacentHTML('beforeend', (miss.length ? `<span class="hint">Dạng gạch ngang không đủ thời gian dạy trên lớp – app đưa vào Phần 1 BTVN.</span> ` : '') + (nOff ? `<span class="hint">· ${nOff} dạng thầy cô đã bỏ chọn (không dạy, không ra BTVN).</span>` : ''));
  if (LS.xdOpen) LS.xdOpen.forEach(k => xdVe(k));
}
/* Khung "Xem dạng" của 1 bài: bật/tắt dạng, chọn buổi, thêm dạng mới */
function xdVe(key) {
  const pn = $(`#ltree [data-xdp="${key}"]`); if (!pn || !BANKS[LS.L]) return;
  const L = LS.L, [c, b] = key.split('/').map(Number), G = dgSt(L), NB = ltNB(), P = LS.plan || {};
  const ds = ltDs(L, { c, b }, true), pd = new Map(); (P.bais || []).forEach(x => x.ds.forEach(d => pd.set(d.id, d)));
  const dx = DX.map || {};
  pn.innerHTML = `<div class="hint" style="margin-bottom:4px">Tích dạng muốn dạy${NB > 1 ? ' · chọn buổi (Tự động = app chia đều)' : ''}:</div>` + ds.map(d => {
    const off = !!G.off[d.id], p = pd.get(d.id), tag = dx[d.id] ? `<span class="xdtag" title="Dạng giáo viên thêm – ${esc(dx[d.id].tt)}">${dx[d.id].tt === 'Đã thêm' ? 'GV thêm' : 'chờ duyệt'}</span>` : '';
    const sel = NB > 1 ? `<select data-xdb="${esc(d.id)}" aria-label="Buổi dạy dạng ${esc(d.t)}" ${off ? 'disabled' : ''}><option value="0">${p && p.buoi && !G.bu[d.id] ? `Tự động (B${p.buoi})` : 'Tự động'}</option>${Array.from({ length: NB }, (_, i) => `<option value="${i + 1}" ${+G.bu[d.id] === i + 1 ? 'selected' : ''}>Buổi ${i + 1}</option>`).join('')}</select>` : '';
    return `<div class="xdr${off ? ' off' : ''}"><label><input type="checkbox" data-xdc="${esc(d.id)}" ${off ? '' : 'checked'} ${d.q.length ? '' : 'disabled'}><span>${esc(d.t)}${tag} <span class="hint">· ${d.q.length} câu${p && p.ex.length ? ` · ${p.ex.length} ví dụ` : ''}</span></span></label>${sel}</div>`;
  }).join('') + `<div class="row" style="gap:6px;margin-top:6px"><button type="button" class="mini" data-xdall="${key}" data-v="1">Chọn hết</button><button type="button" class="mini" data-xdall="${key}" data-v="0">Bỏ hết</button></div>
  <div class="xdadd"><input type="text" data-xdt="${key}" maxlength="120" placeholder="Thêm dạng toán cho bài này, ví dụ: Tìm giao, hợp, hiệu của hai tập hợp" aria-label="Tên dạng toán mới"><input type="text" data-xdk="${key}" maxlength="200" placeholder="Từ khoá (tuỳ chọn): giao; hop; hieu" aria-label="Từ khoá nhận diện"><button type="button" class="btn gold" data-xdadd="${key}" style="min-height:34px;padding:6px 12px">➕ Thêm dạng</button></div>`;
}
/* Thêm dạng do giáo viên gõ: trùng dạng có sẵn → chỉ bật dạng đó; dạng mới → tự sinh từ khoá, kéo câu phù hợp về dạng,
   khớp kiến thức bài (có câu của bài khớp) → gửi thầy Phùng duyệt. */
const DX_STOP = new Set('bai toan dang cac cua va voi cho mot hai ba so tim tinh xac dinh biet rang khi thi la co the nhu sau theo trong tren duoi de nhung loai ve hay hoac cung luc ham'.split(' '));
function xdTuKhoa(L, c, b, ten, kTay) {
  if (kTay.length) return kTay;
  const w = kd(ten).split(' ').filter(Boolean), B = (BANKS[L] || []).filter(q => q.c === c && q.eb === b), n = B.length || 1;
  const fq = t => { const kk = ' ' + t + ' '; let m = 0; for (const q of B) { if (!q._td) { q._td = nrmk(q.dang); q._tn = nrmk(q.nd); } if (q._td.includes(kk) || q._tn.includes(kk)) m++; } return m / n; };
  // chỉ lấy cụm từ RIÊNG của dạng mới (không nằm trong tên dạng có sẵn của bài) → không "cướp" câu của dạng cũ
  const co = dgOf(L, b).map(d => ' ' + kd(d.t) + ' '), rieng = g => !co.some(e => e.includes(' ' + g + ' ')), k = new Set();
  for (let i = 0; i + 1 < w.length; i++) { if (DX_STOP.has(w[i]) && DX_STOP.has(w[i + 1])) continue; const g = w[i] + ' ' + w[i + 1]; if (!rieng(g)) continue; const f = fq(g); if (f > 0 && f < .6) k.add(g); }
  w.forEach(t => { if (t.length >= 4 && !DX_STOP.has(t) && rieng(t)) { const f = fq(t); if (f > 0 && f < .3) k.add(t); } });
  return [...k].slice(0, 8);
}
function xdThem(key) {
  const L = LS.L, [c, b] = key.split('/').map(Number), ip = $(`#ltree [data-xdt="${key}"]`), ik = $(`#ltree [data-xdk="${key}"]`);
  const ten = (ip.value || '').replace(/\s+/g, ' ').trim(); if (ten.length < 4) { toast('Thầy cô gõ tên dạng toán (ít nhất 4 kí tự).'); ip.focus(); return; }
  const list = dgOf(L, b).map(d => ({ id: d.id, t: d.t, k: d.k.slice() })), kt = kd(ten), G = dgSt(L);
  const trung = list.find(d => kd(d.t) === kt || (kt.length > 12 && (kd(d.t).includes(kt) || kt.includes(kd(d.t)))));
  if (trung) { delete G.off[trung.id]; saveDg(); ip.value = ''; planLT(); toast(`Bài này đã có dạng "${trung.t}" – app đã chọn dạng đó cho thầy cô.`, 5000); return; }
  const k = xdTuKhoa(L, c, b, ten, String(ik.value || '').split(/[;,\n]/).map(x => kd(x)).filter(x => x.length >= 2));
  if (!k.length) {   // không có cụm từ riêng → dạng gần trùng dạng có sẵn: chọn dạng giống nhất
    const tk = new Set(kt.split(' ').filter(x => !DX_STOP.has(x))), gn = list.map(d => ({ d, n: kd(d.t).split(' ').filter(x => tk.has(x)).length })).sort((x, y) => y.n - x.n)[0];
    if (gn && gn.n >= 2) { delete G.off[gn.d.id]; saveDg(); planLT(); toast(`Dạng "${ten}" gần trùng dạng có sẵn "${gn.d.t}" – app đã chọn dạng đó. Muốn tách thành dạng riêng, thầy cô gõ thêm từ khoá riêng vào ô Từ khoá rồi bấm Thêm dạng.`, 9000); return; }
    k.push(kt);
  }
  const id = `${L}.${b}.u${Date.now().toString(36)}`; list.push({ id, t: ten, k }); dgSet(L, b, list);
  classify(L, BANKS[L]); if (XS && XS.L === L && typeof BANK !== 'undefined' && BANK) { try { countTree(); drawTree(); autoMatrix(); } catch (e) {} }
  const nq = BANKS[L].filter(q => q.c === c && q.eb === b && q.ed === id).length;
  ip.value = ''; ik.value = ''; planLT();
  const tb = baiTen(L, c, b);
  if (!nq) { toast(`Đã thêm dạng "${ten}" vào ${tb} trên máy này, nhưng chưa có câu nào của bài khớp dạng – thầy cô gõ thêm từ khoá (cách nhau dấu ;) rồi thêm lại, hoặc chỉnh ở mục Dạng toán.`, 8000); return; }
  toast(`Đã thêm dạng "${ten}" – app đã xếp ${nq} câu phù hợp vào dạng này. Dạng mới đã gửi thầy Phùng duyệt để đưa vào App Giáo viên cho mọi thầy cô.`, 7000);
  dxGui({ L, b, c, id, t: ten, k, nq, bai: tb, ch: ((KHO.sgk[L] || []).find(x => x.c === c) || {}).t || '' });
}
function buildLT() {
  planLT(); const P = LS.plan, L = LS.L, B = BANKS[L]; if (!P.bais.length) return null;
  const used = new Set(P.used), n1 = Math.max(0, +$('#bt1').value || 0), n2 = Math.max(0, +$('#bt2').value || 0), n3 = Math.max(0, +$('#bt3').value || 0);
  // Phần 1: phân dạng, mức độ theo trình độ lớp
  const mix1 = { cb: ['NB', 'TH', 'TH', 'VD'], kha: ['TH', 'TH', 'VD', 'NB'], gioi: ['TH', 'VD', 'VD', 'VDC'] }[LS.lv];
  const dsAll = []; for (let i = 0; ; i++) { let any = false; P.bais.forEach(b => { if (b.ds[i]) { dsAll.push(b.ds[i]); any = true; } }); if (!any) break; }
  const p1 = new Map(); let got = 0;
  for (let r = 0; got < n1 && r < 40; r++) { let any = false; for (const d of dsAll) { if (got >= n1) break; const q = pickQ(d.q, used, NEAR[mix1[r % mix1.length]]); if (!q) continue; used.add(q.id); (p1.get(d) || p1.set(d, []).get(d)).push(q); got++; any = true; } if (!any) break; }
  const p1g = P.NB > 1 ? P.buoi.flatMap(bu => bu.ds.filter(d => p1.has(d)).map(d => ({ t: `${d.t} (Buổi ${bu.k})`, qs: p1.get(d) }))) : P.bais.flatMap(b => b.ds.filter(d => p1.has(d)).map(d => ({ t: d.t, qs: p1.get(d) })));
  const inSel = q => P.bais.some(b => b.c === q.c && b.b === q.eb), cs = P.bais.map(b => b.c), cMax = Math.max(...cs);
  const take = (n, tiers) => { const r = []; for (const fr of [true, false]) for (const f of tiers) { if (r.length >= n) break; freshSort(B.filter(q => !used.has(q.id) && f(q) && (!fr || !hT(q)))).slice(0, n - r.length).forEach(q => { used.add(q.id); r.push(q); }); } return r; };
  const hard = q => q.md === 'VD' || q.md === 'VDC';
  // bản 154 (quy chuẩn thầy Phùng): PHẦN 2 = luyện ĐGNL, toàn câu VD–VDC trích đề chính thức các trường (mới nhất trước), đề ĐGNL, thi thử TN THPT
  //   (ưu tiên bài tham số, hàm hợp…); PHẦN 3 = nửa đầu đề thi thử / chính thức TN THPT, nửa sau đề HSG; mỗi nhóm dễ → khó.
  const nam = q => { const y = String(q.src || '').match(/20\d\d/g); return y ? Math.max(...y.map(Number)) : 0; };
  const TU = /Nhân bản|Phát triển từ|Game|Vạn Giới|VIP|toanthayphung|Đề luyện thi TN THPT môn Toán – Đề số|tự luyện/i;
  const SRC_TN = /thi thử|TN THPT|tốt nghiệp|khảo sát|KSCL/i, SRC_TRUONG = /kiểm tra|cuối (học )?k[ìy]|giữa (học )?k[ìy]|học k[ìy]|khảo sát|KSCL/i;
  const hayDGNL = q => /tham số|hàm hợp|f\(f|f\(u|đồ thị|bảng biến thiên|thực tế|lớn nhất|nhỏ nhất/i.test((q.nd || '') + ' ' + (q.dang || '')) ? 1 : 0;
  const takeY = (n, tiers) => { const r = []; for (const f of tiers) { if (r.length >= n) break;
    B.filter(q => !used.has(q.id) && !TU.test(q.src || '') && f(q)).sort((a, b) => nam(b) - nam(a) || hayDGNL(b) - hayDGNL(a) || hT(a) - hT(b)).slice(0, n - r.length).forEach(q => { used.add(q.id); r.push(q); }); } return r; };
  const dkho = q => MDR[q.md] || 0, deTruoc = a => a.sort((x, y) => dkho(x) - dkho(y));
  const p2src = q => hard(q) && (SRC_DGNL.test(q.src || '') || SRC_TN.test(q.src || '') || SRC_TRUONG.test(q.src || '')) && !SRC_HSG.test(q.src || '');
  const p2 = deTruoc(takeY(n2, [q => inSel(q) && p2src(q), q => cs.includes(q.c) && p2src(q), q => inSel(q) && hard(q), q => cs.includes(q.c) && hard(q)]));
  const tn = q => hard(q) && SRC_TN.test(q.src || '') && !SRC_HSG.test(q.src || ''), hsg = q => hard(q) && SRC_HSG.test(q.src || '');
  const nT = Math.ceil(n3 / 2), p3t = deTruoc(takeY(nT, [q => inSel(q) && tn(q), q => cs.includes(q.c) && tn(q), q => q.c <= cMax && q.c !== 7 && tn(q)]));
  const p3h = deTruoc(takeY(n3 - p3t.length, [q => inSel(q) && hsg(q), q => cs.includes(q.c) && hsg(q), q => q.c <= cMax && q.c !== 7 && hsg(q), q => inSel(q) && q.md === 'VDC', q => cs.includes(q.c) && q.md === 'VDC']));
  const p3 = p3t.concat(p3h);
  const it = q => mkIt(q);
  const mr = $('#mron').checked ? buildMR(P, used, p2, p3) : null;
  const EX = new Map(); P.bais.forEach(b => b.ds.forEach(d => EX.set(d, d.ex.map(it)))), ltOf = b => ((LT[L] || {})[b.b] || {}).lt || [];
  const buoi = P.NB > 1 ? P.buoi.map(bu => ({ k: bu.k, bais: bu.bais.map(b => ({ t: b.t, cu: !bu.moi.includes(b.k), lt: bu.moi.includes(b.k) ? ltOf(b) : [], ds: bu.ds.filter(d => d.bai === b && d.ex.length).map(d => ({ t: d.t, ex: EX.get(d) })) })).filter(b => b.ds.length || !b.cu) })) : null;
  return { mr, buoi, NB: P.NB, title: $('#ltten').value.trim() || 'PHIẾU HỌC TẬP', L, T: P.T, bais: P.bais.map(b => ({ t: b.t, lt: ltOf(b), ds: b.ds.filter(d => d.ex.length).map(d => ({ t: d.t, ex: EX.get(d) })) })),
    p1: p1g.map(g => ({ t: g.t, items: g.qs.map(it) })), p2: p2.map(it), p3: p3.map(it), p3t: p3t.map(it), p3h: p3h.map(it), yc: $('#btyc').value.trim(), ml: $('#btml').checked };
}
/* Phiếu DẠY MỞ RỘNG: bài VD–VDC của các bài đã chọn, ~80% thời lượng cho dạng của Phần 2 BTVN, ~20% cho dạng của Phần 3 (không trùng câu BTVN) */
function rrPick(cands, budget, cost, seen) { // xoay vòng theo dạng, ưu tiên câu chưa từng xuất rồi mới quay vòng
  const res = []; let bud = budget; const minC = Math.min(...cands.map(cost), Infinity);
  for (const fr of [true, false]) {
    const byD = new Map(); freshSort(cands.filter(q => !seen.has(q.id) && (!fr || !hT(q)))).forEach(q => (byD.get(q.ed) || byD.set(q.ed, []).get(q.ed)).push(q));
    let more = true;
    while (more && bud >= minC) { more = false; for (const arr of byD.values()) { const q = arr.shift(); if (!q || seen.has(q.id)) { if (arr.length) more = true; continue; } const c = cost(q); if (c > bud) { if (arr.length) more = true; continue; } bud -= c; seen.add(q.id); res.push(q); more = true; } }
  }
  return { res, left: bud };
}
function buildMR(P, used, p2, p3) {
  const L = LS.L, B = BANKS[L], T = Math.max(30, +$('#mrmin').value || 90), dm = { TH: +$('#dm_th').value || 6, VD: +$('#dm_vd').value || 9, VDC: +$('#dm_vdc').value || 12 };
  const inSel = q => P.bais.some(b => b.c === q.c && b.b === q.eb), cs = P.bais.map(b => b.c), cost = q => dm[q.md] || 10;
  const e2 = new Set(p2.map(q => q.ed)), e3 = new Set(p3.map(q => q.ed)), l2 = new Set(p2.map(q => q.loai));
  const seen = new Set(used); let budA = Math.round(T * .8);
  const tiers = (lv, eds, src) => [q => inSel(q) && lv.includes(q.md) && eds.has(q.ed), q => inSel(q) && lv.includes(q.md) && (src.test(q.src) || l2.has(q.loai)), q => inSel(q) && lv.includes(q.md), q => cs.includes(q.c) && q.c !== 7 && lv.includes(q.md) && src.test(q.src)];
  const run = (budget, tl) => { const out = []; let bud = budget; for (const fr of [true, false]) for (const f of tl) { if (bud < Math.min(dm.VD, dm.VDC)) break; const r = rrPick(B.filter(q => f(q) && (!fr || !hT(q))), bud, cost, seen); out.push(...r.res); bud = r.left; } return { out, bud }; };
  const A = run(budA, tiers(['VD'], e2, SRC_DGNL));
  const Bp = run(T - (budA - A.bud), tiers(['VDC'], e3, SRC_HSG).concat([q => inSel(q) && q.md === 'VD' && SRC_HSG.test(q.src)]));
  const grp = qs => { const out = []; P.bais.forEach(b => { const ids = dgOf(L, b.b).map(d => d.id), mine = qs.filter(q => q.c === b.c && q.eb === b.b);
      ids.forEach(id => { const g = mine.filter(q => q.ed === id); if (g.length) out.push({ t: dgName(L, id), items: g.map(mkIt) }); });
      const o = mine.filter(q => !ids.includes(q.ed)); if (o.length) out.push({ t: 'Bài tập tổng hợp', items: o.map(mkIt) }); });
    const rest = qs.filter(q => !inSel(q)); if (rest.length) out.push({ t: 'Mở rộng trong chương', items: rest.map(mkIt) }); return out; };
  return { T, a: grp(A.out), b: grp(Bp.out), tA: A.out.reduce((s, q) => s + cost(q), 0), tB: Bp.out.reduce((s, q) => s + cost(q), 0) };
}
function mrBlocks(O, sol, dd) {
  const M = O.mr || { T: 0, a: [], b: [] };
  const bs = [{ t: 'title', s: 'PHIẾU DẠY MỞ RỘNG – ' + O.title }, { t: 'sub', s: `${sol ? 'NÂNG CAO VẬN DỤNG – VẬN DỤNG CAO · CÓ LỜI GIẢI CHI TIẾT' : dd ? 'NÂNG CAO VẬN DỤNG – VẬN DỤNG CAO · BẢN DÃN DÒNG' : 'NÂNG CAO VẬN DỤNG – VẬN DỤNG CAO'} · Môn Toán ${O.L} · Thời lượng ${M.T} phút` }];
  bs.push({ t: 'box', s: 'Mục tiêu: giải quyết các bài vận dụng, vận dụng cao của bài học.\nPhần A (khoảng 80% thời lượng): giúp học sinh làm được PHẦN 2 của phiếu BTVN.\nPhần B (khoảng 20% thời lượng): giúp học sinh làm được PHẦN 3 của phiếu BTVN.' });
  let ne = 0;
  [['PHẦN A. VẬN DỤNG – CHUẨN BỊ CHO PHẦN 2 BTVN', M.a], ['PHẦN B. VẬN DỤNG CAO – CHUẨN BỊ CHO PHẦN 3 BTVN', M.b]].forEach(([t, gs]) => {
    bs.push({ t: 'h1', s: t }); if (!gs.length) { bs.push({ t: 'p', s: '(Kho chưa đủ câu phù hợp cho phần này – thầy cô bổ sung thêm.)', i: true }); return; }
    gs.forEach((g, gi) => { bs.push({ t: 'h2', s: `Dạng ${gi + 1}. ${g.t}` });
      const kt = [...new Set(g.items.map(e => e.x.q.kt).filter(Boolean))].slice(0, 2); if (kt.length) bs.push({ t: 'box', s: 'Hướng tiếp cận – kiến thức sử dụng: ' + kt.join('\n') });
      g.items.forEach(e => { ne++; bs.push({ t: 'q', it: e, lab: `Ví dụ ${ne}.`, frame: sol, lines: !sol && dd ? Math.round(nLines(e, e.l) * 1.2) : 0 }); if (sol) bs.push({ t: 'sol', it: e, src: e.x.q.src }); else if (e.x.q.src) bs.push({ t: 'p', s: `(${e.x.q.src})`, i: true }); }); });
  });
  return bs;
}
function ltBlocks(O, sol, dd) {
  const bs = [{ t: 'title', s: O.title }, { t: 'sub', s: `${sol ? 'PHIẾU LÝ THUYẾT VÀ VÍ DỤ – CÓ LỜI GIẢI CHI TIẾT' : dd ? 'PHIẾU LÝ THUYẾT VÀ VÍ DỤ – BẢN DÃN DÒNG' : 'PHIẾU LÝ THUYẾT VÀ VÍ DỤ'} · Môn Toán ${O.L} · ${O.buoi && O.buoi.length > 1 ? `${O.buoi.length} buổi × ${O.T} phút` : `Thời lượng ${O.T} phút`}` }];
  if (O.buoi && O.buoi.length > 1) {   // bản 331: phiếu nhiều buổi – mỗi buổi: lý thuyết bài mới + dạng toán, ví dụ của buổi
    let nd = 0, ne = 0;
    O.buoi.forEach(bu => {
      bs.push({ t: 'h1', s: `BUỔI ${bu.k}${bu.bais.length ? ' – ' + bu.bais.map(b => b.t.replace(/\..*$/, '')).join(', ') : ''}`, pbb: bu.k > 1 });
      const coLt = bu.bais.filter(b => !b.cu);
      if (coLt.length) { bs.push({ t: 'h2', s: 'A. Tóm tắt lý thuyết' }); coLt.forEach(b => { if (coLt.length > 1) bs.push({ t: 'h3', s: b.t }); (b.lt.length ? b.lt : ['(Thầy cô bổ sung lý thuyết cho bài này.)']).forEach(s => bs.push({ t: 'li', s })); }); }
      const cd = bu.bais.filter(b => b.ds.length);
      bs.push({ t: 'h2', s: `${coLt.length ? 'B. ' : ''}Các dạng toán và ví dụ${coLt.length ? '' : ' (tiếp)'}` });
      if (!cd.length) bs.push({ t: 'p', s: '(Buổi này chưa có dạng – thầy cô bổ sung.)', i: true });
      cd.forEach(b => { if (cd.length > 1) bs.push({ t: 'h3', s: b.t + (b.cu ? ' (tiếp)' : '') });
        b.ds.forEach(d => { nd++; bs.push({ t: 'h3', s: `Dạng ${nd}. ${d.t}` });
          const kt = [...new Set(d.ex.map(e => e.x.q.kt).filter(Boolean))].slice(0, 2); if (kt.length) bs.push({ t: 'box', s: 'Kiến thức sử dụng: ' + kt.join('\n') });
          d.ex.forEach(e => { ne++; bs.push({ t: 'q', it: e, lab: `Ví dụ ${ne}.`, frame: sol, lines: !sol && dd ? nLines(e, e.l) : 0 }); if (sol) bs.push({ t: 'sol', it: e }); }); }); });
    });
    return bs;
  }
  bs.push({ t: 'h1', s: 'A. Tóm tắt lý thuyết' });
  O.bais.forEach(b => { if (O.bais.length > 1) bs.push({ t: 'h2', s: b.t }); (b.lt.length ? b.lt : ['(Thầy cô bổ sung lý thuyết cho bài này.)']).forEach(s => bs.push({ t: 'li', s })); });
  bs.push({ t: 'h1', s: 'B. Các dạng toán và ví dụ' }); let nd = 0, ne = 0;
  O.bais.forEach((b, bi) => { if (O.bais.length > 1) bs.push({ t: 'h2', s: b.t });
    const LTM = CD_VT[O.L] && CD_VT[O.L].lt; let kk = 0;
    b.ds.forEach(d => { nd++; kk++; bs.push({ t: 'h2', s: LTM ? `${bi + 1}.${kk}. ${d.t}` : `Dạng ${nd}. ${d.t}` });
      const kt = [...new Set(d.ex.map(e => e.x.q.kt).filter(Boolean))].slice(0, 2); if (kt.length) bs.push({ t: 'box', s: 'Kiến thức sử dụng: ' + kt.join('\n') });
      d.ex.forEach(e => { ne++; bs.push({ t: 'q', it: e, lab: `Ví dụ ${ne}.`, frame: sol, lines: !sol && dd ? nLines(e, e.l) : 0 }); if (sol) bs.push({ t: 'sol', it: e }); }); }); });
  return bs;
}
function btBlocks(O, sol, dd) {
  const bs = [{ t: 'title', s: 'BÀI TẬP VỀ NHÀ – ' + O.title }, { t: 'sub', s: `Môn Toán ${O.L}${sol ? ' · ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT' : dd ? ' · BẢN DÃN DÒNG (làm bài ngay dưới mỗi bài)' : ''}` }];
  if (!sol && O.yc) { bs.push({ t: 'p', s: 'YÊU CẦU LÀM BTVN', b: true, c: true }); bs.push({ t: 'box', s: O.yc }); }
  const parts = [['PHẦN 1. BÀI TẬP CƠ BẢN (phân dạng theo bài học)', O.p1.length ? O.p1 : null], ['PHẦN 2. LUYỆN ĐÁNH GIÁ NĂNG LỰC – VẬN DỤNG, VẬN DỤNG CAO', O.p2.length ? [{ items: O.p2 }] : null], ['PHẦN 3. NÂNG CAO – NỬA ĐẦU ĐỀ THI TN THPT, NỬA SAU ĐỀ HSG', O.p3.length ? (O.p3t ? [{ t: 'Trích đề thi thử, đề chính thức tốt nghiệp THPT', items: O.p3t }, { t: 'Trích đề thi học sinh giỏi các cấp', items: O.p3h }].filter(g => g.items.length) : [{ items: O.p3 }]) : null]].filter(x => x[1]);
  if (O.ml && !sol) { bs.push({ t: 'h3', s: 'Mục lục' }); parts.forEach(([t, gs]) => { bs.push({ t: 'li', s: t }); gs.forEach((g, i) => g.t && bs.push({ t: 'p', s: `      Dạng ${i + 1}. ${g.t}` })); }); }
  parts.forEach(([t, gs]) => { bs.push({ t: 'h1', s: t }); let n = 0;
    gs.forEach((g, gi) => { if (g.t) bs.push({ t: 'h2', s: `Dạng ${gi + 1}. ${g.t}` });
      g.items.forEach(e => { n++; bs.push({ t: 'q', it: e, lab: `Bài ${n}.`, frame: sol }); if (sol) bs.push({ t: 'sol', it: e, src: t.startsWith('PHẦN 1') ? '' : e.x.q.src }); else if (!t.startsWith('PHẦN 1')) bs.push({ t: 'p', s: `(${e.x.q.src})`, i: true });
        if (dd && !sol) bs.push({ t: 'lines', n: Math.round(nLines(e, e.l) * (t.startsWith('PHẦN 3') ? 1.3 : 1)) }); }); }); });
  return bs;
}
// File theo yêu cầu thầy Phùng: Lý thuyết đề bài · dãn dòng · đáp án | Dạy mở rộng đề bài · dãn dòng · đáp án | BTVN đề bài · dãn dòng · đáp án
const LT_KIND = { lt: ['Ly_thuyet_de_bai', o => ltBlocks(o, false, false)], ltd: ['Ly_thuyet_dan_dong', o => ltBlocks(o, false, true)], ltg: ['Ly_thuyet_dap_an', o => ltBlocks(o, true, false)],
  mr: ['Day_mo_rong_de_bai', o => mrBlocks(o, false, false)], mrd: ['Day_mo_rong_dan_dong', o => mrBlocks(o, false, true)], mrg: ['Day_mo_rong_dap_an', o => mrBlocks(o, true, false)], bt: ['BTVN_de_bai', o => btBlocks(o, false)], btd: ['BTVN_dan_dong', o => btBlocks(o, false, true)], btg: ['BTVN_dap_an_chi_tiet', o => btBlocks(o, true)] };
const LT_DD = k => k === 'ltd' || k === 'btd' || k === 'mrd';
const ltKinds = () => Object.keys(LT_KIND).filter(k => !/^mr/.test(k) || (LS.out && LS.out.mr));
async function renderLT() {
  const P = $('#ltpaper'); if (!LS.out) return;
  P.innerHTML = `<img class="ban" alt="Banner giáo viên" src="${BANNER.hURL}">` + blocksHTML(LT_KIND[LS.tab][1](LS.out));
  if (window.MathJax && MathJax.typesetPromise) { try { await MathJax.startup.promise; await MathJax.typesetPromise([P]); } catch (e) {} }
}
$('#llop').addEventListener('click', e => { const b = e.target.closest('[data-ll]'); if (b && b.dataset.ll !== LS.L) setLT(b.dataset.ll); });
$('#ltree').addEventListener('change', e => { const x = e.target;
  if (x.dataset.xdc || x.dataset.xdb) { const G = dgSt(LS.L);   // bản 331: bật/tắt dạng · chọn buổi
    if (x.dataset.xdc) { if (x.checked) delete G.off[x.dataset.xdc]; else G.off[x.dataset.xdc] = 1; }
    else { const v = +x.value; if (v) G.bu[x.dataset.xdb] = v; else delete G.bu[x.dataset.xdb]; }
    saveDg(); planLT(); return; }
  if (x.dataset.xdt || x.dataset.xdk) return;
  if (x.dataset.lk) x.checked ? LS.sel.add(x.dataset.lk) : LS.sel.delete(x.dataset.lk);
  else if (x.dataset.lc) x.closest('.ch').querySelectorAll('[data-lk]').forEach(y => x.checked ? LS.sel.add(y.dataset.lk) : LS.sel.delete(y.dataset.lk));
  syncLT(); planLT(); });
$('#ltree').addEventListener('click', e => {
  const t = e.target.closest('[data-xd],[data-xdadd],[data-xdall]'); if (!t) return; e.preventDefault();
  if (t.dataset.xd) { const k = t.dataset.xd; LS.xdOpen = LS.xdOpen || new Set(); LS.xdOpen.has(k) ? LS.xdOpen.delete(k) : LS.xdOpen.add(k); syncLT(); if (LS.xdOpen.has(k)) xdVe(k); return; }
  if (t.dataset.xdadd) { xdThem(t.dataset.xdadd); return; }
  if (t.dataset.xdall) { const k = t.dataset.xdall, [c, b] = k.split('/').map(Number), G = dgSt(LS.L); ltDs(LS.L, { c, b }, true).forEach(d => { if (t.dataset.v === '1') delete G.off[d.id]; else G.off[d.id] = 1; }); saveDg(); planLT(); }
});
$('#ltree').addEventListener('keydown', e => { const k = e.target.dataset && (e.target.dataset.xdt || e.target.dataset.xdk); if (k && e.key === 'Enter') { e.preventDefault(); xdThem(k); } });
const nbChip = () => $$('#lnbc .chip').forEach(x => x.setAttribute('aria-pressed', +x.dataset.nb === ltNB()));
$('#lnbc').addEventListener('click', e => { const b = e.target.closest('[data-nb]'); if (!b) return; $('#lnb').value = b.dataset.nb; saveField($('#lnb')); nbChip(); planLT(); });
$('#lnb').addEventListener('input', () => { nbChip(); clearTimeout(planLT.t); planLT.t = setTimeout(planLT, 300); });
$('#ltime').addEventListener('click', e => { const b = e.target.closest('[data-lm]'); if (!b) return; $('#lmin').value = b.dataset.lm; saveField($('#lmin')); $$('#ltime .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); planLT(); });
$('#mrtime').addEventListener('click', e => { const b = e.target.closest('[data-mm]'); if (!b) return; $('#mrmin').value = b.dataset.mm; saveField($('#mrmin')); $$('#mrtime .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); });
$('#mrmin').addEventListener('input', () => $$('#mrtime .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.mm === $('#mrmin').value)));
$('#llv').addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (!b) return; LS.lv = b.dataset.lv; $$('#llv .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); planLT(); });
['#lmin', '#dm_lt', '#dm_nb', '#dm_th', '#dm_vd', '#dm_vdc', '#lmax'].forEach(s => $(s).addEventListener('input', () => { if (s === '#lmin') $$('#ltime .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.lm === $('#lmin').value)); clearTimeout(planLT.t); planLT.t = setTimeout(planLT, 300); }));
$('#ltten').addEventListener('input', e => { e.target.dataset.edit = e.target.value ? '1' : ''; });
$('#btyc').addEventListener('change', e => store.set('bt_yc', e.target.value));
$('#ltgen').addEventListener('click', async () => {
  if (!LS.sel.size) { toast('Thầy cô chọn ít nhất một bài.'); return; }
  LS.out = buildLT(); const O = LS.out, n1 = O.p1.reduce((s, g) => s + g.items.length, 0);
  const nA = O.mr ? O.mr.a.reduce((s, g) => s + g.items.length, 0) : 0, nB = O.mr ? O.mr.b.reduce((s, g) => s + g.items.length, 0) : 0;
  $('#ltnote').textContent = `Đã tạo: ${O.bais.reduce((s, b) => s + b.ds.length, 0)} dạng, ${O.bais.reduce((s, b) => s + b.ds.reduce((a, d) => a + d.ex.length, 0), 0)} ví dụ · BTVN ${n1} + ${O.p2.length} + ${O.p3.length} bài${O.mr ? ` · Dạy mở rộng ${O.mr.T}′: ${nA} bài phần A + ${nB} bài phần B` : ''}.`;
  histPend('lt', [...O.bais.flatMap(b => b.ds.flatMap(d => d.ex)), ...O.p1.flatMap(g => g.items), ...O.p2, ...O.p3, ...(O.mr ? [...O.mr.a, ...O.mr.b].flatMap(g => g.items) : [])].map(i => i.x.q));
  $$('#lttabs [data-k^="mr"]').forEach(b => { b.hidden = !O.mr; }); if (!O.mr && /^mr/.test(LS.tab)) { LS.tab = 'lt'; $$('#lttabs button').forEach(x => x.setAttribute('aria-selected', x.dataset.k === 'lt')); }
  $('#ltprev').hidden = false; await renderLT(); $('#ltprev').scrollIntoView({ behavior: 'smooth' });
  window.DUNGTHU && window.DUNGTHU.used('Tạo phiếu lý thuyết + BTVN: ' + (($('#ltten') || {}).value || ''));
});
$('#lttabs').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; LS.tab = b.dataset.k; $$('#lttabs button').forEach(x => x.setAttribute('aria-selected', x === b)); renderLT(); });
const ltName = k => `${LT_KIND[k][0]}_${slug(LS.out.title)}_Toan${LS.L}.docx`;
$('#ltword').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!needDocx() || !LS.out) return; await saveFile(ltName(LS.tab), await blocksToFile(LT_KIND[LS.tab][1](LS.out))); }));
async function ltZip(kind) { // kind: 'word' | 'pdf' – đúng 2 file nén: bộ Word riêng, bộ PDF riêng
  if (!LS.out || !window.JSZip || (kind === 'word' && !needDocx())) return; const z = new JSZip();
  for (const k of ltKinds()) {
    toast(`Đang tạo ${LT_KIND[k][0]} (${kind === 'word' ? 'Word' : 'PDF'})…`, 60000);
    if (kind === 'word') z.file(ltName(k), await blocksToFile(LT_KIND[k][1](LS.out)));
    else z.file(ltName(k).replace(/\.docx$/, '.pdf'), await pdfFromHTML(blocksHTML(LT_KIND[k][1](LS.out)), { dd: LT_DD(k) }));
  }
  toast(kind === 'word' ? 'Đã tạo xong bộ Word.' : 'Đã tạo xong bộ PDF.');
  await saveFile(`Ly_thuyet_BTVN_${slug(LS.out.title)}_Toan${LS.L}_${kind === 'word' ? 'Word' : 'PDF'}.zip`, await z.generateAsync({ type: 'blob' }));
}
$('#ltzipw').addEventListener('click', e => withBusy(e.currentTarget, () => ltZip('word')));
$('#ltzipp').addEventListener('click', e => withBusy(e.currentTarget, () => ltZip('pdf')));
$('#ltpdf').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!LS.out) return; await saveFile(ltName(LS.tab).replace(/\.docx$/, '.pdf'), await pdfFromHTML(blocksHTML(LT_KIND[LS.tab][1](LS.out)), { dd: LT_DD(LS.tab) })); }));


/*SOAN-BAI-154*/ // Thầy tải file lên – Claude soạn theo skill (CHỈ THẦY PHÙNG: mã thầy kiểm ở máy chủ, lưu Script Properties)
const SB = { ma: store.get('sb_ma', ''), files: [] };
async function sbPost(o) {
  const r = await fetch(API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify(Object.assign({ ma: SB.ma }, o)) });
  return r.json();
}
function sbKhoa(mo) { $('#sbkhoa').hidden = mo; $('#sbmo').hidden = !mo; if (mo) { sbDang(); sbDs(); } }
function sbDang() {
  const B = selOrder(); if (!B.length) { $('#sbdang').innerHTML = '<p class="hint">Thầy chọn bài ở bước 1 trước nhé (có thể bỏ trống nếu bài chưa có trong app – ghi tên bài vào ghi chú).</p>'; return; }
  const cu = new Set($$('#sbdang input:not(:checked)').map(x => x.value));
  $('#sbdang').innerHTML = B.map(b => { const ds = dgOf(LS.L, b.b).filter(d => !/\.x$/.test(d.id));
    return `<div class="bt">${esc(b.t)}</div>` + (ds.length ? ds.map(d => `<label><input type="checkbox" value="${esc(d.id)}" data-t="${esc(d.t)}" ${cu.has(d.id) ? '' : 'checked'}><span>${esc(d.t)}</span></label>`).join('') : '<p class="hint" style="margin:2px 0 2px 8px">Bài này chưa có dạng – em sẽ tự tạo dạng mới.</p>'); }).join('');
}
const sbTT = t => /xong/i.test(t) ? 'tt x' : 'tt';
async function sbDs() {
  if (!SB.ma) return; $('#sbds').innerHTML = '<p class="hint">Đang tải hàng đợi…</p>';
  try { const j = await sbPost({ a: 'sb_ds' }); if (!j.ok) { $('#sbds').innerHTML = `<p class="hint">${esc(j.loi || 'Không tải được')}</p>`; return; }
    $('#sbds').innerHTML = j.ds.length ? `<table><tr><th>Mã</th><th>Gửi lúc</th><th>Bài</th><th>Trạng thái</th><th>Kết quả</th><th></th></tr>${j.ds.map(x => `<tr><td>${esc(x.ma)}</td><td>${x.t ? new Date(x.t).toLocaleString('vi') : ''}</td><td>Toán ${esc(x.lop)} · ${esc(x.bai || '(theo file)')}<br><span class="hint">${esc(x.viec)}</span></td><td class="${sbTT(x.tt)}">${esc(x.tt)}${x.ghi ? `<br><span class="hint">${esc(x.ghi)}</span>` : ''}</td><td>${x.kq ? `<a href="${esc(x.kq)}" target="_blank" rel="noopener">${/xong/i.test(x.tt) ? 'Mở kết quả' : 'Thư mục'}</a>` : ''}</td><td><button class="btn ghost sbx" data-sbx="${esc(x.ma)}" title="Xoá yêu cầu này">🗑</button></td></tr>`).join('')}</table>` : '<p class="hint">Chưa có yêu cầu nào.</p>';
  } catch (e) { $('#sbds').innerHTML = '<p class="hint">Không kết nối được máy chủ – thầy thử lại sau.</p>'; }
}
const sbB64 = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = no; r.readAsDataURL(f); });
$('#sbcard').addEventListener('toggle', () => { if ($('#sbcard').open) sbKhoa(!!SB.ma); });
$('#sbkt').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  const m = $('#sbma').value.trim().toUpperCase(); if (!m) { toast('Thầy nhập mã thầy nhé.'); return; }
  const j = await sbPost({ a: 'sb_kt', ma: m });
  if (!j.ok) { toast(j.loi || 'Mã thầy không đúng.'); return; }
  SB.ma = m; store.set('sb_ma', m); $('#sbma').value = ''; toast('Đã mở tính năng soạn bài cho máy này.'); sbKhoa(true);
}));
$('#sbthoat').addEventListener('click', () => { SB.ma = ''; store.set('sb_ma', ''); sbKhoa(false); toast('Đã khoá tính năng trên máy này.'); });
$('#sbtai').addEventListener('click', sbDs);
$('#sbds').addEventListener('click', async e => { const b = e.target.closest('[data-sbx]'); if (!b) return; const id = b.dataset.sbx;
  if (!confirm(`Thầy xoá yêu cầu ${id} khỏi hàng đợi?\nFile thầy gửi (và kết quả nếu có) sẽ vào Thùng rác Google Drive – khôi phục được trong 30 ngày.`)) return;
  b.disabled = true; try { const j = await sbPost({ a: 'sb_xoa', id }); toast(j.ok ? `Đã xoá ${id} khỏi hàng đợi.` : (j.loi || 'Xoá chưa được.')); } catch (er) { toast('Không kết nối được máy chủ – thầy thử lại sau.'); } sbDs(); });
$('#sbfile').addEventListener('change', e => { SB.files = [...e.target.files]; const mb = SB.files.reduce((s, f) => s + f.size, 0) / 1048576;
  $('#sbfn').textContent = SB.files.length ? `${SB.files.length} file · ${mb.toFixed(1)} MB: ${SB.files.map(f => f.name).join(', ')}` : ''; });
$('#ltree').addEventListener('change', () => { if (!$('#sbmo').hidden) setTimeout(sbDang, 0); });
$('#sbgui').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!SB.ma) { sbKhoa(false); return; }
  const ghi = $('#sbghi').value.trim(), B = selOrder();
  if (!SB.files.length && !ghi) { toast('Thầy chọn file phiếu dạy (hoặc ghi yêu cầu) trước nhé.'); return; }
  const mb = SB.files.reduce((s, f) => s + f.size, 0) / 1048576; if (mb > 25) { toast('File quá lớn (tối đa 25 MB mỗi lần) – thầy nén hoặc tách bớt nhé.'); return; }
  const viec = $$('#sbviec input:checked').map(x => x.value); if (!viec.length) { toast('Thầy chọn ít nhất một việc cho em soạn.'); return; }
  const dang = $$('#sbdang input:checked').map(x => x.value + ' ' + x.dataset.t);
  $('#sbnote').textContent = 'Đang tải file lên…';
  const files = []; for (const f of SB.files) files.push({ n: f.name, m: f.type || 'application/octet-stream', d: await sbB64(f) });
  const j = await sbPost({ a: 'sb_gui', lop: LS.L, bai: B.map(b => b.t), dang, viec, ghi: [ghi, `Thời lượng ${$('#lmin').value}′ · trình độ ${({ cb: 'Cơ bản', kha: 'Khá', gioi: 'Giỏi' })[LS.lv] || LS.lv} · BTVN ${$('#bt1').value}/${$('#bt2').value}/${$('#bt3').value}`].filter(Boolean).join('\n'), files });
  if (!j.ok) { $('#sbnote').textContent = ''; toast(j.loi || 'Gửi chưa được – thầy thử lại.'); if (/Mã thầy/.test(j.loi || '')) { SB.ma = ''; store.set('sb_ma', ''); sbKhoa(false); } return; }
  $('#sbnote').textContent = `Đã gửi ${j.ma} (${j.n} file). Thầy nhắn em "Soạn bài trong hàng đợi" là em làm ngay ạ.`;
  SB.files = []; $('#sbfile').value = ''; $('#sbfn').textContent = ''; $('#sbghi').value = ''; sbDs();
  if (B.length) $('#ltgen').click();   // "Cả hai": bản nháp ngay từ kho
}));

/* =====================================================================
   7b. CHUYÊN ĐỀ – chọn bài, dạng, trình độ, số câu theo mức độ × loại câu
   ===================================================================== */
let CS = null;
const CD_PRE = {
  cb: { NB: { TN: 8, DS: 1, TLN: 2, TL: 1 }, TH: { TN: 8, DS: 2, TLN: 3, TL: 2 }, VD: { TN: 2, DS: 1, TLN: 1, TL: 1 }, VDC: { TN: 0, DS: 0, TLN: 0, TL: 0 } },
  kha: { NB: { TN: 4, DS: 1, TLN: 1, TL: 0 }, TH: { TN: 8, DS: 2, TLN: 3, TL: 2 }, VD: { TN: 6, DS: 2, TLN: 3, TL: 2 }, VDC: { TN: 1, DS: 0, TLN: 1, TL: 1 } },
  gioi: { NB: { TN: 2, DS: 0, TLN: 0, TL: 0 }, TH: { TN: 4, DS: 1, TLN: 2, TL: 1 }, VD: { TN: 6, DS: 2, TLN: 4, TL: 3 }, VDC: { TN: 3, DS: 1, TLN: 3, TL: 2 } },
  d10: { NB: { TN: 0, DS: 0, TLN: 0, TL: 0 }, TH: { TN: 0, DS: 0, TLN: 0, TL: 0 }, VD: { TN: 0, DS: 0, TLN: 0, TL: 0 }, VDC: { TN: 4, DS: 1, TLN: 6, TL: 2 } } };
const cdClone = o => JSON.parse(JSON.stringify(o));
/*CD-LUYENTHI*/ // 5 mục luyện thi trong thẻ Chuyên đề (LTĐH, ĐGNL, thi chuyên, vào 10, vào 6 CLC): gộp nhiều lớp (dữ liệu ảo riêng, không ghi vào BANKS/DG_BASE)
const CD_VT = { DH: { t: 'Luyện thi Đại học, TN THPT', s: 'LTĐH', g: ['12', '11', '10', '9'], lt: 1, ts: true, note: '10 chuyên đề xuyên suốt Toán 9 → 12 theo đề thi TN THPT (Lượng giác, Thống kê, Tổ hợp – xác suất…), mỗi chuyên đề xếp dạng từ lớp dưới lên lớp trên, đã bỏ các dạng chứa tham số' },
  DGNL: { t: 'Luyện thi Đánh giá năng lực', s: 'ĐGNL', g: ['12', '11', '10', '9', '8', '7', '6'], lt: 1, ts: false, note: '13 chuyên đề xuyên suốt Toán 6 → 12 theo đề HSA, TSA, V-ACT, SPT (số học, xử lí số liệu, suy luận logic…), mỗi chuyên đề xếp dạng từ lớp dưới lên lớp trên' },
  LTC: { t: 'Luyện thi vào lớp 10 chuyên (vòng 1 + 2)', s: 'Thi chuyên', g: ['9', '8', '7', '6'], lt: 1, vd: 1, ts: false, note: 'theo sheet LUYỆN THI CHUYÊN (VÒNG 1+2): Vòng 1 toán chung (Toán 9 nâng cao) và Vòng 2 Đại số, Số học, Bất đẳng thức – cực trị, Hình học, Tổ hợp – rời rạc; chỉ lấy câu Vận dụng, Vận dụng cao của Toán 6 → 9 và chuyên đề HSG THCS' },
  LT10: { t: 'Luyện thi vào lớp 10', s: 'Vào 10', g: ['9', '8'], lt: 1, ts: false, note: 'theo sheet LUYỆN THI VÀO 10: 8 phần bám cấu trúc đề tuyển sinh Hà Nội (Bài I → Bài V), câu Toán 8, 9' },
  LT6: { t: 'Luyện thi vào lớp 6 chất lượng cao', s: 'Vào 6 CLC', g: ['5', '4', '3'], lt: 1, ts: false, note: 'theo sheet LUYỆN THI VÀO LỚP 6 CLC: 8 phần (cấu tạo số, dãy số, phân số, toán có lời văn, chuyển động, hình học, logic, đánh giá năng lực), câu Toán 3, 4, 5 và chuyên đề HSG tiểu học' } };
const CD_TS_D = /tham\s*s[ốo]|\btìm\s+(các\s+)?(giá\s+trị\s+)?(của\s+)?m\b|\bm\s+để\b/i;
const CD_TS_Q = /tham\s*s[ốo]|gi[áa]\s*tr[ịi][^.?]{0,40}\$\s*m\s*\$|t[ìi]m\s*\$\s*m\s*\$/i;
const VT = {};
const cdTen = L => CD_VT[L] ? 'Toán · ' + CD_VT[L].t : 'Toán ' + L;
const cdSgk = L => CD_VT[L] ? (VT[L] ? VT[L].S : []) : (KHO.sgk[L] || []).concat(D10S[L] || []);
const cdBank = L => CD_VT[L] ? (VT[L] ? VT[L].B : []) : HSGX[L] ? HSGX[L].all : (BANKS[L] || []);
const cdDg = (L, b) => CD_VT[L] ? ((VT[L] && VT[L].dg[b]) || []) : (D10B[L] && D10B[L][b]) ? D10B[L][b].ds : dgOf(L, b);
const cdLt = (L, b) => CD_VT[L] ? ((VT[L] && VT[L].lt[b]) || {}) : (D10B[L] && D10B[L][b]) ? { lt: D10B[L][b].lt || [] } : ((LT[L] || {})[b] || {});
/*CD-LUYENTHI-139*/ // LTĐH, ĐGNL dựng theo luyenthi.json (2 sheet LTĐH, TNTHPT và LT ĐGNL): chương = chuyên đề xuyên suốt, mục con = dạng của sheet, dạng con = dạng của kho từng lớp
let LTJ = null; const LTJ_READY = fetch('luyenthi.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => { LTJ = j; }).catch(() => {});
async function cdLoadLT(L) {
  const V = CD_VT[L]; await Promise.all(V.g.map(G => loadBank(G))); await LT_READY; await LTJ_READY;
  const J = LTJ && LTJ[L]; if (!J) { V.lt = 0; return null; }
  const S = [], B = [], dg = {}, lt = {}, own = {}, fid = {};
  const MAP = L === 'DH' ? await fetch('dh_map.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).then(j => j.map || {}).catch(() => ({})) : {};
  J.cds.forEach((cd, ci) => { const c = ci + 1;
    S.push({ c, t: cd.t, b: cd.ds.map((d, di) => { const bb = c * 100 + di + 1, seen = new Set(), ds = [], lts = [];
      d.src.forEach(id => { const [G, b] = id.split('.'), x = dgOf(G, b).find(y => y.id === id); if (!x || seen.has(id)) return; seen.add(id);
        if (V.ts && CD_TS_D.test(x.t)) return; fid[id] = bb; ds.push({ id, t: `${x.t} (Toán ${G})`, k: x.k }); });
      (d.own || []).forEach(([G, b]) => { own[G + '.' + b] = bb; ((LT[G] || {})[b] && LT[G][b].lt || []).forEach(s => { if (lts.length < 10 && !lts.includes(s)) lts.push(s); }); });
      dg[bb] = ds; if (lts.length) lt[bb] = { lt: lts };
      return { b: bb, t: `Dạng ${di + 1}. ${d.t}`, m: d.m, p: d.p, kt: d.kt }; }) }); });
  V.g.forEach(G => { const g = +G, bad = new Set(); if (V.ts) Object.keys(DG_BASE[G] || {}).forEach(b => dgOf(G, b).forEach(d => { if (CD_TS_D.test(d.t)) bad.add(d.id); }));
    (BANKS[G] || []).forEach(q => {
      if (V.vd && q.md !== 'VD' && q.md !== 'VDC') return;
      if (V.ts && (bad.has(q.ed) || bad.has(q.kd) || CD_TS_Q.test((q.nd || '') + ' ' + (q.dang || '')))) return;
      let ed = fid[q.ed] ? q.ed : fid[q.kd] ? q.kd : fid[MAP[q.goc || q.ma]] ? MAP[q.goc || q.ma] : null, bb = ed ? fid[ed] : 0;
      if (!bb) { bb = own[G + '.' + q.eb] || 0; if (!bb) return; ed = q.ed; }
      B.push(Object.assign({}, q, { id: g * 1000000 + q.id, c: Math.floor(bb / 100), eb: bb, b: bb, ed, lop: G })); }); });
  VT[L] = { S, B, dg, lt }; return B;
}
/*CD-HSG-139*/ // Chuyên đề Luyện thi HSG của từng lớp (mã 101…, cùng cấp với chương): gom câu VD, VDC, câu đề HSG/chuyên của các bài cùng mạch (hsg_map.json), xếp vào dạng của sheet theo từ khoá
const HSGX = {}, HSG_SRC = /HSG|học sinh giỏi|olympic|THPT chuyên|THCS chuyên|trường chuyên|10 chuyên/i; let HSGM = null; const HSGM_READY = fetch('hsg_map.json?v=' + DV).then(r => r.ok ? r.json() : {}).then(j => { HSGM = j.map || {}; }).catch(() => { HSGM = {}; });
async function cdHsg(L) {
  const B = await loadBank(L); await HSGM_READY; if (HSGX[L]) return HSGX[L].all;
  const m = HSGM[L] || {}, ch = (KHO.sgk[L] || []).find(c => /học sinh giỏi/i.test(c.t)), X = [];
  if (ch) { const own = {}; Object.entries(m).forEach(([hb, bs]) => bs.forEach(b => { own[b] = +hb; }));
    B.forEach(q => { if (q.c === ch.c) return; const hb = own[q.eb]; if (!hb || !(q.md === 'VD' || q.md === 'VDC')) return;
      let best = null, bs = 0; for (const d of dgOf(L, hb)) { const sc = dgScore(q, d); if (sc > bs) { bs = sc; best = d; } }
      X.push(Object.assign({}, q, { c: ch.c, eb: hb, b: hb, ed: best && bs >= 3 ? best.id : `${L}.${hb}.x` })); }); }
  HSGX[L] = X; X.all = B.filter(q => !ch || q.c !== ch.c || q.md === 'VD' || q.md === 'VDC').concat(X); return X.all;
}
/*CD-D10-182*/ // Bản 182 – chương "Câu điểm 10" làm lại theo file "7-giao việc" (dựng lúc chạy, kho có câu mới là tự vào):
// • Lớp 6–9: CHỈ câu cuối của đề GHK, HK, thi thử, thi thật (câu VDC của đề; đề không có VDC thì lấy câu VD cuối) + câu tương tự đã chế từ câu đó;
//   xếp theo DẠNG BÀI (GTLN – GTNN, số học, tối ưu diện tích / thể tích / chi phí / lợi nhuận…), không theo chương SGK.
// • Lớp 10–12: câu điểm 9 – 9,5 – 10 (câu VDC + câu VD ở cuối mỗi phần) của đề GHK, HK, thi thử, thi thật + câu tương tự đã chế;
//   bỏ câu game, câu đề HSG, câu chuyên đề / phiếu. Mạch theo chương, ghi HK1 / HK2; câu ở mạch HK1 mà dùng kiến thức HK2 (ep) tự chuyển sang mạch HK2.
// • Lớp 1–5: giữ như bản 180.
const D10S = {}, D10B = {}, D10C = 90, D10_HSG = /HSG|học sinh giỏi|olympic|vòng 2|đội tuyển/i, D10_GAME = /^Game|Vạn Giới/i,
  D10_EX = /giữa\s*k[ìỳi]|GHK|GK\s*[12I]|học\s*k[ìỳi]|\bHK\s*[I12]|HKI|cuối\s*k[ìỳi]|thi\s*thử|khảo\s*sát|KSCL|TN\s*THPT|tốt\s*nghiệp|vào\s*(lớp\s*)?10|tuyển\s*sinh|định\s*k[ìỳi]|thường\s*xuyên|ĐGNL|HSA|TSA|V-ACT|SPT|năng\s*lực|tư\s*duy|chinh\s*phục\s*điểm|thi\s*thật|chính\s*thức/i,
  D10_NO = /Chuyên\s*đề|tổng\s*ôn\s*Chương|Đề\s*kiểm\s*tra\s*(Bài|Chương)|ÔN\s*TẬP\s*CHƯƠNG|BTVN|phiếu|Ví\s*dụ/i, D10_SUF = /\s*[–-]\s*[Cc]âu\s+[^–]*$/;
let D10J = null; const D10_READY = getJ('d10').then(j => { D10J = j || {}; }).catch(() => { D10J = {}; });
const laMa = n => { let r = ''; [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([a, k]) => { while (n >= a) { r += k; n -= a; } }); return r; };
const d10Ma = q => +String(q.ma || '').replace(/^.*-/, '').replace(/\D/g, '') || 0;
function d10Chon(L, B, J, hs) { // → [[câu, dạng]] (câu gốc + câu tương tự)
  const Lg = +L, ms = J.b, R = [];
  const rx = r => { try { return new RegExp(r, 'i'); } catch (e) { return null; } };
  ms.forEach(m => { if (!m._ep) { m._ep = (m.ep || []).map(rx).filter(Boolean); m._nh = (m.nh || []).map(rx).filter(Boolean); m._src = m.src ? rx(m.src) : null; } });
  const cam = J.cam ? rx(J.cam) : null, nhOk = (m, t) => !m._nh.length || m._nh.some(r => r.test(t));
  const tot = (q, cand) => { let best = null, bs = 0; cand.forEach(m => m.ds.forEach(d => { if (!d.k.length) return; const sc = dgScore(q, d); if (sc > bs) { bs = sc; best = d; } })); return best; };
  const cuoi = m => m.ds[m.ds.length - 1];
  const KDM = {}; ms.forEach(m => m.ds.forEach(d => (d.kd || []).forEach(k => { KDM[k] = d; }))); const kdOf = q => KDM[q.kd] || null; // bản 184: dạng kho chung → dạng câu điểm 10
  if (Lg <= 5) { // giữ cách bản 180
    B.forEach(q => { if (q.md !== 'VDC' || hs.has(q.c) || D10_HSG.test(q.src || '')) return;
      const cand = ms.filter(m => m.ch.includes(q.c)); if (!cand.length) return; R.push([q, tot(q, cand) || cuoi(cand[0])]); });
    return R;
  }
  const G = new Map();
  B.forEach(q => { const s = q.src || ''; if (+q.ban || hs.has(q.c) || D10_GAME.test(s) || D10_HSG.test(s) || D10_NO.test(s) || !D10_EX.test(s)) return;
    const k = s.replace(D10_SUF, ''); if (!G.has(k)) G.set(k, []); G.get(k).push(q); });
  const goc = [], TAIL = { TN: 2, DS: 1, TLN: 2, TL: 1 };
  G.forEach(qs => { qs.sort((a, b) => d10Ma(a) - d10Ma(b));
    if (Lg <= 9) { const v = qs.filter(q => q.md === 'VDC'); if (v.length) goc.push(...v); else { const w = qs.filter(q => q.md === 'VD'); if (w.length) goc.push(w[w.length - 1]); } return; }
    const by = {}; qs.forEach(q => { (by[q.loai] = by[q.loai] || []).push(q); });
    Object.keys(by).forEach(l => { const ql = by[l]; ql.forEach((q, i) => { if (q.md === 'VDC' || (q.md === 'VD' && i >= ql.length - (TAIL[l] || 1))) goc.push(q); }); }); });
  const mp = new Map();
  goc.forEach(q => { let d = null; const t = (q.nd || '') + '\n' + (q.lg || '') + '\n' + (q.op || '');
    if (cam && cam.test(q.nd || '')) return; // kiến thức lớp trên (câu bị nạp nhầm lớp)
    if (J.m === 'nd') { d = kdOf(q) || tot(q, ms); if (!d) { const m = ms.find(m => m.ch.includes(q.c)) || ms[ms.length - 1]; d = cuoi(m); } }
    else {
      let cand = ms.filter(m => m._src && m._src.test(q.src || ''));
      if (!cand.length) {
        cand = ms.filter(m => m.ch.includes(q.c));
        if (!cand.some(m => nhOk(m, t))) { const hk0 = Math.max(...cand.map(m => m.hk || 0), 0), c2 = ms.filter(m => m._nh.length && (m.hk || 0) >= hk0 && nhOk(m, t)); if (c2.length) { const d2 = tot(q, c2); cand = d2 ? c2.filter(m => m.ds.includes(d2)) : c2.slice(0, 1); } } // câu gắn sai chương
        if (!cand.length) return;
        if (cand.every(m => m.hk === 1)) { const m2 = ms.find(m => m.hk === 2 && m._ep.some(r => r.test(t))); if (m2) cand = [m2]; }
      }
      d = tot(q, cand) || cuoi(cand[0]);
    }
    mp.set(q.ma, d); R.push([q, d]);
    ms.forEach(m => m.ds.forEach(o => { if (!o.ov || o === d) return; if (o._ov === undefined) o._ov = rx(o.ov); if (o._ov && o._ov.test(t)) R.push([q, o, 1]); })); }); // bản 184: dạng giao thoa (vd Cô-si) – câu hiện thêm ở dạng đó
  B.forEach(q => { if (+q.ban && mp.has(q.goc)) R.push([q, mp.get(q.goc)]); });
  return R;
}
async function cdD10(L) {
  await D10_READY; const J = D10J && D10J[L]; if (!J || D10S[L]) return;
  const S0 = KHO.sgk[L] || [], c0 = J.c || D10C, hs = new Set(S0.filter(c => /học sinh giỏi/i.test(c.t)).map(c => c.c)), bm = {}, X = [];
  J.b.forEach(m => { bm[m.b] = m; });
  d10Chon(L, BANKS[L] || [], J, hs).forEach(([q, d, ov]) => { const b = +d.id.split('.')[1]; X.push(Object.assign({}, q, { c: c0, eb: b, b, ed: d.id, d10: 1 }, ov ? { id: 50000000 + q.id, oid: q.id } : {})); });
  D10S[L] = [{ c: c0, t: `Chương ${laMa(S0.length + 1)}. ${J.t}`, b: J.b.map(m => ({ b: m.b, t: m.t })) }];
  D10B[L] = bm; if (HSGX[L]) { HSGX[L].all = HSGX[L].all.concat(X); HSGX[L].d10 = X.length; }
}
async function cdLoad(L) {
  const V = CD_VT[L]; if (!V) { await cdHsg(L); await cdD10(L); return HSGX[L].all; }
  if (VT[L]) return VT[L].B;
  if (V.lt) { const r = await cdLoadLT(L); if (r) return r; }
  await Promise.all(V.g.map(G => loadBank(G))); await LT_READY;
  const S = [], B = [], dg = {}, lt = {}, gop = [];
  const MAP = L === 'DH' ? await fetch('dh_map.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).then(j => j.map || {}).catch(() => ({})) : {};
  V.g.forEach(G => { const g = +G, okC = new Set();
    (KHO.sgk[G] || []).forEach(c => { if (V.bo && V.bo.test(c.t)) return; okC.add(c.c);
      const bs = c.b.map(b => { const bb = g * 1000 + b.b; let ds = dgOf(G, b.b); if (V.ts) ds = ds.filter(d => !CD_TS_D.test(d.t));
        dg[bb] = ds; if ((LT[G] || {})[b.b]) lt[bb] = LT[G][b.b]; return { b: bb, t: b.t }; });
      S.push({ c: g * 100 + c.c, t: `Toán ${G} · ${c.t}`, b: bs }); });
    const bad = new Set(); if (V.ts) Object.keys(DG_BASE[G] || {}).forEach(b => dgOf(G, b).forEach(d => { if (CD_TS_D.test(d.t)) bad.add(d.id); }));
    (BANKS[G] || []).forEach(q => { if (!okC.has(q.c)) { const t = MAP[q.goc || q.ma]; if (t && !CD_TS_Q.test((q.nd || '') + ' ' + (q.dang || ''))) gop.push([q, t]); return; } if (!q.eb) return;
      if (V.ts && (bad.has(q.ed) || bad.has(q.kd) || CD_TS_Q.test((q.nd || '') + ' ' + (q.dang || '')))) return;
      B.push(Object.assign({}, q, { id: g * 1000000 + q.id, c: g * 100 + q.c, eb: g * 1000 + q.eb, b: g * 1000 + (q.b || q.eb), lop: G })); }); });
  gop.forEach(([q, t]) => { const [tg, tb] = t.split('.'), g = +tg, ch = (KHO.sgk[tg] || []).find(c => c.b.some(x => x.b === +tb)), og = +(q.ma || '').slice(1, 3) || 0;
    if (!ch || !(dg[g * 1000 + +tb] || []).some(d => d.id === t)) return;
    B.push(Object.assign({}, q, { id: og * 1000000 + q.id, c: g * 100 + ch.c, eb: g * 1000 + +tb, b: g * 1000 + +tb, ed: t, kd: t, lop: tg })); });
  VT[L] = { S, B, dg, lt }; return B;
}
/* Bản 311: mục Chuyên đề → ĐỀ CƯƠNG ÔN TẬP 3 phần (giữ mã cd, CS…). Phần 2 có ma trận số câu theo chương · bài · dạng × hình thức */
const CD_TENLV = { cb: 'Cơ bản', kha: 'Khá', gioi: 'Giỏi', d10: 'Điểm 10' };
const CD_LVW = { cb: ['NB', 'TH', 'NB', 'TH', 'VD'], kha: ['TH', 'VD', 'NB', 'TH', 'VD', 'VDC'], gioi: ['VD', 'VDC', 'TH', 'VD', 'VDC'], d10: ['VDC', 'VD', 'VDC'] };   // mức độ ưu tiên (lặp = nặng hơn)
const CD_Q = { cb: { TN: 2, DS: 0, TLN: 1, TL: 0 }, kha: { TN: 1, DS: 0, TLN: 1, TL: 1 }, gioi: { TN: 1, DS: 0, TLN: 1, TL: 1 }, d10: { TN: 0, DS: 0, TLN: 1, TL: 1 } };   // kho chia dạng rất chi tiết → mặc định ít câu mỗi dạng
const DC_PRE = () => Object.entries(PRESETS).filter(([, p]) => p.p);
/* câu đủ đáp án để in bảng đáp án (TN có A–D, đúng sai đủ 4 ý, trả lời ngắn có đáp số) */
const hopLe = q => q.loai === 'TN' ? daIdx(q) >= 0 : q.loai === 'DS' ? /^[ĐS]{4}$/.test(String(q.da || '').trim()) : q.loai === 'TLN' ? !!String(q.da || '').trim() : true;
/* chọn n câu: xoay vòng theo danh sách mức độ ưu tiên, câu chưa xuất trước; không lấy 2 bản nhân của cùng một câu gốc */
function cdChon(cands, n, pref, seen, gocs, spread) {
  const res = [], by = {}, ok = q => !seen.has(q.id) && !gocs.has(gocOf(q)), lay = q => { seen.add(q.id); gocs.add(gocOf(q)); res.push(q); };
  [...new Set(pref)].forEach(m => { by[m] = freshSort(cands.filter(q => q.md === m)); });
  const take = m => { const a = by[m] || []; while (a.length) { const q = a.shift(); if (ok(q)) { lay(q); return true; } } return false; };
  if (n <= 0) return res;
  if (spread) { let i = 0, miss = 0; while (res.length < n && miss < pref.length) { if (take(pref[i % pref.length])) miss = 0; else miss++; i++; } }
  else for (const m of pref) while (res.length < n && take(m)) { }
  if (res.length < n) for (const q of freshSort(cands)) { if (res.length >= n) break; if (ok(q)) lay(q); }
  return res;
}
async function initCD() {
  if (CS) return;
  const sv = store.get('cs', null);
  CS = { L: '12', sel: new Set(), off: new Set(), lv: 'kha', n: cdClone(CD_PRE.kha), q: cdClone(CD_Q.kha), m: {}, p3: { on: true, pre: 'kt', so: 1, tg: 90 }, tab: 'cd', out: null };
  if (sv) { if (XLOPS.includes(sv.L) || CD_VT[sv.L]) CS.L = sv.L; if (CD_PRE[sv.lv]) CS.lv = sv.lv; if (sv.n && sv.n.NB) CS.n = sv.n; CS.off = new Set(sv.off || []);
    if (sv.q && typeof sv.q.TN === 'number') CS.q = sv.q; if (sv.m && typeof sv.m === 'object') CS.m = sv.m; if (sv.p3 && PRESETS[sv.p3.pre]) Object.assign(CS.p3, sv.p3); }
  $('#cdlv').innerHTML = Object.entries(CD_TENLV).map(([k, t]) => `<button class="chip" data-cv="${k}" aria-pressed="${k === CS.lv}">${t}</button>`).join('');
  drawCDQ(); drawP3();
  CS.restoring = true; await setCD(CS.L, sv && sv.L === CS.L ? sv.sel : null); CS.restoring = false;
  restoreForm($('#cd')); readP3(); syncCD();
}
function saveCS() { if (CS && !CS.restoring) store.set('cs', { L: CS.L, lv: CS.lv, n: CS.n, q: CS.q, m: CS.m, p3: CS.p3, sel: [...CS.sel], off: [...CS.off] }); }
function drawCDQ() { $('#cdq').innerHTML = `<span class="hint" style="align-self:flex-end;padding-bottom:8px">Mỗi dạng:</span>${LOAI.map(l => `<label class="mini">${TEN_LOAI[l]}<input type="number" min="0" max="20" value="${CS.q[l] || 0}" data-cq="${l}"></label>`).join('')}<button class="btn ghost" id="cdqok" type="button" style="align-self:flex-end">Áp dụng cho mọi dạng</button>`; }
function drawP3() { $('#cdp3pre').innerHTML = DC_PRE().map(([k, p]) => `<button type="button" class="pre" data-p3="${k}" aria-pressed="${k === CS.p3.pre}"><b>${p.t}</b><span>${p.d}</span></button>`).join(''); }
function readP3() { CS.p3.on = $('#cdp3on').checked; CS.p3.tg = Math.max(5, Math.min(300, +$('#cdp3tg').value || PRESETS[CS.p3.pre].tg)); CS.p3.so = Math.max(1, Math.min(5, +$('#cdp3so').value || 1)); $('#cdp3pre').style.opacity = CS.p3.on ? '' : '.45'; }
async function setCD(L, keep) {
  CS.L = L; CS.sel.clear(); CS.out = null; $('#cdprev').hidden = true; lopChips('#cdlop', L, 'data-cl');
  $('#cdlop').insertAdjacentHTML('afterbegin', Object.entries(CD_VT).map(([k, v]) => `<button class="chip cdvt" data-cl="${k}" aria-pressed="${k === L}" title="${v.t}">${v.s}</button>`).join(''));
  $('#cdlopnote').textContent = CD_VT[L] ? `Đang tải kho Toán ${CD_VT[L].g.join(', ')} cho mục ${CD_VT[L].t}…` : `Đang tải kho câu hỏi Toán ${L}…`;
  const B = await cdLoad(L); await LT_READY;
  $('#cdlopnote').textContent = (CD_VT[L] ? `Kho ${CD_VT[L].t}: ${B.length.toLocaleString('vi')} câu có lời giải – ${CD_VT[L].note}. Chọn một hoặc nhiều ${CD_VT[L].lt ? 'dạng' : 'bài'} cho đề cương.` : `Kho Toán ${L}: ${(B.length - ((HSGX[L] && HSGX[L].d10) || 0)).toLocaleString('vi')} câu có lời giải${HSGX[L] && HSGX[L].length ? ` (gồm ${HSGX[L].length.toLocaleString('vi')} câu xếp vào các chuyên đề Luyện thi HSG ở chương cuối)` : ''}${HSGX[L] && HSGX[L].d10 != null ? ` · chương Câu điểm 10: ${HSGX[L].d10.toLocaleString('vi')} câu (${+L >= 10 ? 'câu điểm 9 – 10' : +L >= 6 ? 'câu cuối' : 'câu VDC'} của đề GHK, HK, thi thử, thi thật và câu tương tự)` : ''}. Chọn một hoặc nhiều bài cho đề cương.`) + ` · dữ liệu bản ${DV}`;
  const S = cdSgk(L), cnt = {}; B.forEach(q => { const k = q.c + '/' + q.eb; cnt[k] = (cnt[k] || 0) + 1; });
  $('#cdtree').innerHTML = S.map(c => `<div class="ch"><label><input type="checkbox" data-cc="${c.c}"><span>${esc(c.t)}</span></label><div class="bl">${c.b.map(b => `<label${b.m ? ` title="${esc([b.kt, b.m, b.p].filter(Boolean).join(' · '))}"` : ''}><input type="checkbox" data-ck="${c.c}/${b.b}"><span>${esc(b.t)}${b.m ? ` <small class="hint">· ${esc(b.m)}${b.p ? ' · ' + esc(b.p) : ''}</small>` : ''}</span><span class="n">${cnt[c.c + '/' + b.b] || 0}</span></label>`).join('')}</div></div>`).join('');
  const ok = new Set($$('#cdtree [data-ck]').map(x => x.dataset.ck)), k = (keep || []).filter(x => ok.has(x));
  if (k.length) k.forEach(x => CS.sel.add(x));      // bản 184: bấm lớp không tự chọn sẵn bài – thầy cô tự chọn
  syncCD();
}
const cdOrder = () => { const S = cdSgk(CS.L), r = []; S.forEach(c => c.b.forEach(b => { const k = c.c + '/' + b.b; if (CS.sel.has(k)) r.push({ k, c: c.c, b: b.b, t: b.t }); })); return r; };
const cdDangs = x => { const B = cdBank(CS.L), mine = B.filter(q => q.c === x.c && q.eb === x.b), ds = cdDg(CS.L, x.b).map(d => ({ id: d.id, t: d.t, n: mine.filter(q => q.ed === d.id).length })).filter(d => d.n);
  const ids = new Set(ds.map(d => d.id)), o = mine.filter(q => !ids.has(q.ed)); if (o.length) ds.push({ id: CS.L + '.' + x.b + '.x', t: 'Bài tập tổng hợp', n: o.length, rest: true }); return ds; };
function cdPool() {
  const B = cdBank(CS.L), r = [];
  cdOrder().forEach(x => { const ds = cdDangs(x), ids = new Set(ds.filter(d => !d.rest).map(d => d.id));
    B.forEach(q => { if (q.c !== x.c || q.eb !== x.b) return; const id = ids.has(q.ed) ? q.ed : CS.L + '.' + x.b + '.x'; if (!CS.off.has(id)) r.push(q); }); });
  const seen = new Set(); return r.filter(q => { const k = q.oid || q.id; if (seen.has(k)) return false; seen.add(k); return true; }); // bản 184: câu giao thoa không lặp
}
const cdChT = (S, c) => ((S.find(y => y.c === c) || {}).t || '').replace(/^(Chương|Chuyên đề|PHẦN|Mạch)\s*[\dIVXLC]+\s*[.:]\s*/i, '').replace(/\s*\(.*\)$/, '');
function syncCD() {
  $$('#cdtree [data-ck]').forEach(x => x.checked = CS.sel.has(x.dataset.ck));
  $$('#cdtree [data-cc]').forEach(x => { const bs = [...x.closest('.ch').querySelectorAll('[data-ck]')], n = bs.filter(y => y.checked).length; x.checked = n === bs.length && n > 0; x.indeterminate = n > 0 && n < bs.length; });
  const od = cdOrder();
  const chi10 = od.length && od.every(x => x.c === D10C && D10B[CS.L] && D10B[CS.L][x.b]);
  if (chi10 && CS.lv !== 'd10' && !CS.restoring) { CS.lv = 'd10'; CS.n = cdClone(CD_PRE.d10); CS.q = cdClone(CD_Q.d10); CS.m = {}; drawCDQ(); $$('#cdlv .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.cv === 'd10')); }
  if (!$('#cdten').dataset.edit) { const S = cdSgk(CS.L), cs = [...new Set(od.map(x => x.c))];
    const t = !od.length ? '' : od.length === 1 ? od[0].t.replace(/^(Bài|Dạng|Mạch)\s*\d+\.\s*/, '') : cs.length <= 2 ? cs.map(c => cdChT(S, c)).filter(Boolean).join(' – ') : `${cs.length} chương`;
    $('#cdten').value = t ? 'ĐỀ CƯƠNG ÔN TẬP: ' + (chi10 ? 'CÂU ĐIỂM 10 – ' : '') + t.toUpperCase() : ''; }
  drawCDMx(); saveCS();
}
const cdCnt = (key, l) => { const o = CS.m[key]; return o && o[l] != null ? o[l] : (CS.q[l] || 0); };
function cdKhung() {   // các bài đã chọn → các dạng, mỗi dạng có câu trong kho và số câu sẵn có theo hình thức
  const B = cdBank(CS.L), S = cdSgk(CS.L);
  return cdOrder().map(x => { const mine = B.filter(q => q.c === x.c && q.eb === x.b && hopLe(q)), ds = cdDangs(x), ids = new Set(ds.filter(d => !d.rest).map(d => d.id));
    return { x, ch: (S.find(c => c.c === x.c) || {}).t || '', ds: ds.map(d => { const qs = mine.filter(q => d.rest ? !ids.has(q.ed) : q.ed === d.id), av = {};
      LOAI.forEach(l => { av[l] = qs.filter(q => q.loai === l).length; }); return { d, key: x.b + '|' + d.id, qs, av }; }).filter(r => LOAI.some(l => r.av[l])) }; });
}
function drawCDMx() {
  const K = CS.K = cdKhung();
  if (!K.length) { $('#cddang').innerHTML = '<span class="hint">Chọn ít nhất một bài ở bước 1.</span>'; $('#cdsum').textContent = ''; return; }
  const sumOf = rows => { const s = { TN: 0, DS: 0, TLN: 0, TL: 0 }; rows.forEach(r => { if (CS.off.has(r.d.id)) return; LOAI.forEach(l => { s[l] += Math.min(cdCnt(r.key, l), r.av[l]); }); }); return s; };
  const tong = s => LOAI.reduce((a, l) => a + s[l], 0);
  const cell = (lv, s, t) => LOAI.map(l => `<td><input type="number" min="0" max="40" placeholder="–" data-cdlv="${esc(lv)}" data-l="${l}" title="${t}" aria-label="${t} – ${TEN_LOAI[l]}"><small>có ${s[l]}</small></td>`).join('');
  const chs = []; K.forEach(b => { let c = chs.find(y => y.c === b.x.c); if (!c) chs.push(c = { c: b.x.c, t: b.ch, bs: [] }); c.bs.push(b); });
  const tot = { TN: 0, DS: 0, TLN: 0, TL: 0 };
  let h = `<table class="cdmt"><tr><th>Chương · bài · dạng toán</th>${LOAI.map(l => `<th>${TEN_LOAI[l]}</th>`).join('')}<th>Cộng</th></tr>`;
  chs.forEach(c => { const sc = sumOf(c.bs.flatMap(b => b.ds)); LOAI.forEach(l => { tot[l] += sc[l]; });
    h += `<tr class="r-c"><td>${esc(c.t)}</td>${cell('c:' + c.c, sc, 'Gõ số để đặt cho mọi dạng trong chương')}<td>${tong(sc)}</td></tr>`;
    c.bs.forEach(b => { const sb = sumOf(b.ds);
      h += `<tr class="r-b"><td>${esc(b.x.t)}</td>${cell('b:' + b.x.k, sb, 'Gõ số để đặt cho mọi dạng trong bài')}<td>${tong(sb)}</td></tr>`;
      b.ds.forEach(r => { const off = CS.off.has(r.d.id); let rs = 0;
        h += `<tr class="r-d${off ? ' off' : ''}"><td><label><input type="checkbox" data-cdd="${esc(r.d.id)}" ${off ? '' : 'checked'}><span>${esc(r.d.t)}</span></label></td>${LOAI.map(l => { const a = r.av[l], v = a ? cdCnt(r.key, l) : 0; if (!off) rs += Math.min(v, a);
          return `<td><input type="number" min="0" max="40" value="${v}" data-cdk="${esc(r.key)}" data-l="${l}" ${off || !a ? 'disabled' : ''} aria-label="${esc(r.d.t)} – ${TEN_LOAI[l]}"><small${v > a ? ' class="thieu"' : ''}>có ${a}</small></td>`; }).join('')}<td>${rs}</td></tr>`; }); }); });
  h += `<tr class="r-t"><th>Cộng</th>${LOAI.map(l => `<th>${tot[l]}</th>`).join('')}<th>${tong(tot)}</th></tr></table>`;
  $('#cddang').innerHTML = h;
  $('#cdsum').textContent = `Phần 2 có ${tong(tot)} câu (ô nào đặt nhiều hơn số câu trong kho thì lấy hết số có). Câu đã xuất ở lần trước để lại sau; không lấy 2 câu nhân bản của cùng một câu gốc.`;
}
function buildCD() {
  const L = CS.L, K = cdKhung(), seen = new Set(), gocs = new Set(), miss = [], W = CD_LVW[CS.lv] || CD_LVW.kha; readP3();
  const bais = K.map(b => ({ t: b.x.t, k: b.x.k, ch: b.ch, lt: cdLt(L, b.x.b).lt || [],
    ds: b.ds.filter(r => !CS.off.has(r.d.id)).map(r => { const got = [];
      LOAI.forEach(l => { const n = Math.min(cdCnt(r.key, l), r.av[l]); if (!n) return; got.push(...cdChon(r.qs.filter(q => q.loai === l), n, W, seen, gocs, true)); });
      return { t: r.d.t, items: got.sort((a, c) => MDR[a.md] - MDR[c.md] || LOAI.indexOf(a.loai) - LOAI.indexOf(c.loai)).map(mkIt) }; }).filter(d => d.items.length) })).filter(b => b.ds.length);
  const n = bais.reduce((s, b) => s + b.ds.reduce((a, d) => a + d.items.length, 0), 0);
  const des = [], P = CS.p3.on ? cdPool().filter(hopLe) : [], pre = PRESETS[CS.p3.pre] || PRESETS.kt;
  if (CS.p3.on && pre.p) for (let k = 0; k < CS.p3.so; k++) {
    const parts = {}; let thieu = 0;
    LOAI.forEach(l => { const a = []; MDS.forEach(m => { const c = (pre.p[l] || {})[m] || 0; if (!c) return; const cands = P.filter(q => q.loai === l);
        let got = cdChon(cands, c, [m], seen, gocs, false); if (got.length < c) got = got.concat(cdChon(cands, c - got.length, NEAR[m], seen, gocs, false)); thieu += c - got.length; a.push(...got); });
      parts[l] = a.sort((x, y) => MDR[x.md] - MDR[y.md]).map(mkIt); });
    if (LOAI.some(l => parts[l].length)) des.push({ so: k + 1, tg: CS.p3.tg, ten: pre.t, parts, thieu });
    if (thieu) miss.push(`đề minh hoạ số ${k + 1} thiếu ${thieu} câu`);
  }
  return { title: $('#cdten').value.trim() || 'ĐỀ CƯƠNG ÔN TẬP', L, lv: CD_TENLV[CS.lv], bais, miss, withLt: $('#cdlt').checked, n, des };
}
const ROMAN = ['I', 'II', 'III', 'IV'];
function cdBlocks(O, sol, dd) {
  const des = O.des || [], bs = [{ t: 'title', s: O.title }, { t: 'sub', s: `${sol ? 'ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT' : dd ? 'BẢN DÃN DÒNG' : 'ĐỀ CƯƠNG ÔN TẬP'} · Môn ${cdTen(O.L)} · Trình độ ${O.lv}${O.n ? ` · ${O.n} bài tập tham khảo` : ''}${des.length ? ` · ${des.length} đề minh hoạ` : ''}` }];
  const manyCh = new Set(O.bais.map(b => b.ch)).size > 1; let P = 0;
  const phan = t => { if (P) bs.push({ t: 'pb' }); bs.push({ t: 'h1', s: `PHẦN ${ROMAN[P++]}. ${t}` }); };
  const bangKey = keys => { for (let i = 0; i < keys.length; i += 6) bs.push({ t: 'p', s: keys.slice(i, i + 6).join('   ·   ') }); };
  if (O.withLt && O.bais.length) { phan('KIẾN THỨC CẦN ÔN TẬP');
    O.bais.forEach(b => { bs.push({ t: 'h2', s: b.t }); (b.lt.length ? b.lt : ['(Thầy cô bổ sung lý thuyết cho bài này.)']).forEach(s => bs.push({ t: 'li', s }));
      b.ds.forEach(d => { const kt = [...new Set(d.items.map(e => e.x.q.kt).filter(Boolean))].slice(0, 2); if (kt.length) bs.push({ t: 'box', s: `${d.t.replace(/^Dạng\s*\d+\.\s*/, '')}: ${kt.join('\n')}` }); }); }); }
  if (O.n) { phan('BÀI TẬP THAM KHẢO'); let n = 0, nd = 0, lastCh = null; const keys = [];
    O.bais.forEach(b => { if (manyCh && b.ch !== lastCh) { lastCh = b.ch; bs.push({ t: 'h2', s: b.ch }); }
      bs.push({ t: manyCh ? 'h3' : 'h2', s: b.t });
      b.ds.forEach(d => { nd++; bs.push({ t: 'p', b: 1, s: `Dạng ${nd}. ${d.t.replace(/^Dạng\s*\d+\.\s*/, '')}` });
        d.items.forEach(e => { n++; bs.push({ t: 'q', it: e, lab: `Bài ${n}.`, frame: sol, lines: !sol && dd ? nLines(e, e.l) : 0 }); if (sol) bs.push({ t: 'sol', it: e }); if (e.l !== 'TL') keys.push(`Bài ${n}: ${e.key}`); }); }); });
    if (sol && keys.length) { bs.push({ t: 'h2', s: 'Bảng đáp án Phần 2' }); bangKey(keys); } }
  if (des.length) { phan('ĐỀ THI MINH HOẠ');
    des.forEach((D, di) => { if (di) bs.push({ t: 'pb' }); bs.push({ t: 'h2', s: `Đề minh hoạ số ${D.so}` }); bs.push({ t: 'p', c: 1, i: 1, s: `${D.ten} · Thời gian làm bài: ${D.tg} phút (không kể thời gian phát đề)` });
      const keys = [], cnt = {};
      LOAI.forEach(l => { const a = D.parts[l]; cnt[l] = a.length; if (!a.length) return; bs.push({ t: 'p', b: 1, s: PHAN[l](a.length) });
        a.forEach((it, i) => { bs.push({ t: 'q', it, lab: `Câu ${i + 1}.`, frame: sol, lines: !sol && dd ? nLines(it, l) : 0 }); if (sol) bs.push({ t: 'sol', it }); if (l !== 'TL') keys.push(`${ROMAN[LOAI.indexOf(l)]}.${i + 1}: ${it.key}`); }); });
      bs.push({ t: 'p', c: 1, b: 1, s: '——— HẾT ———' });
      if (sol) { if (keys.length) { bs.push({ t: 'h3', s: `Bảng đáp án đề minh hoạ số ${D.so}` }); bangKey(keys); }
        const dm = diemOf(cnt); bs.push({ t: 'p', b: 1, s: 'Hướng dẫn chấm' });
        if (cnt.TN) bs.push({ t: 'li', s: `Phần I: mỗi câu đúng ${fmtD(dm.TN)} điểm.` }); if (cnt.DS) bs.push({ t: 'li', s: 'Phần II: mỗi câu đúng 1 ý được 0,1 điểm; 2 ý 0,25 điểm; 3 ý 0,5 điểm; cả 4 ý 1 điểm.' });
        if (cnt.TLN) bs.push({ t: 'li', s: `Phần III: mỗi câu đúng ${fmtD(dm.TLN)} điểm.` }); if (cnt.TL) bs.push({ t: 'li', s: `Phần IV: mỗi câu ${fmtD(dm.TL)} điểm, chấm theo các bước của lời giải.` }); } }); }
  return bs;
}
const CD_KIND = { cd: ['De_cuong', o => cdBlocks(o, false, false)], cdd: ['De_cuong_dan_dong', o => cdBlocks(o, false, true)], cdg: ['De_cuong_dap_an_chi_tiet', o => cdBlocks(o, true, false)] };
async function renderCD() {
  const P = $('#cdpaper'); if (!CS.out) return;
  P.innerHTML = `<img class="ban" alt="Banner giáo viên" src="${BANNER.hURL}">` + blocksHTML(CD_KIND[CS.tab][1](CS.out));
  if (window.MathJax && MathJax.typesetPromise) { try { await MathJax.startup.promise; await MathJax.typesetPromise([P]); } catch (e) {} }
}
$('#cdlop').addEventListener('click', e => { const b = e.target.closest('[data-cl]'); if (b && b.dataset.cl !== CS.L) setCD(b.dataset.cl); });
$('#cdtree').addEventListener('change', e => { const x = e.target;
  if (x.dataset.ck) x.checked ? CS.sel.add(x.dataset.ck) : CS.sel.delete(x.dataset.ck);
  else if (x.dataset.cc) x.closest('.ch').querySelectorAll('[data-ck]').forEach(y => x.checked ? CS.sel.add(y.dataset.ck) : CS.sel.delete(y.dataset.ck));
  syncCD(); });
$('#cddang').addEventListener('change', e => { const x = e.target, v = () => Math.max(0, Math.min(40, Math.round(+x.value) || 0));
  if (x.dataset.cdd) x.checked ? CS.off.delete(x.dataset.cdd) : CS.off.add(x.dataset.cdd);
  else if (x.dataset.cdk) (CS.m[x.dataset.cdk] = CS.m[x.dataset.cdk] || {})[x.dataset.l] = v();
  else if (x.dataset.cdlv) { if (x.value === '') return; const n = v(), kind = x.dataset.cdlv[0], id = x.dataset.cdlv.slice(2);
    (CS.K || []).forEach(b => { if (kind === 'c' ? String(b.x.c) !== id : b.x.k !== id) return; b.ds.forEach(r => { (CS.m[r.key] = CS.m[r.key] || {})[x.dataset.l] = n; }); }); }
  else return;
  drawCDMx(); saveCS(); });
$('#cdq').addEventListener('change', e => { const x = e.target.closest('[data-cq]'); if (!x) return; CS.q[x.dataset.cq] = Math.max(0, Math.min(20, Math.round(+x.value) || 0)); saveCS(); });
$('#cdq').addEventListener('click', e => { if (!e.target.closest('#cdqok')) return; $$('#cdq [data-cq]').forEach(x => { CS.q[x.dataset.cq] = Math.max(0, Math.min(20, Math.round(+x.value) || 0)); }); CS.m = {}; drawCDMx(); saveCS(); toast('Đã đặt số câu cho mọi dạng.'); });
$('#cdlv').addEventListener('click', e => { const b = e.target.closest('[data-cv]'); if (!b) return; CS.lv = b.dataset.cv; CS.n = cdClone(CD_PRE[CS.lv]); CS.q = cdClone(CD_Q[CS.lv]); CS.m = {}; $$('#cdlv .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); drawCDQ(); drawCDMx(); saveCS(); });
$('#cdp3pre').addEventListener('click', e => { const b = e.target.closest('[data-p3]'); if (!b) return; CS.p3.pre = b.dataset.p3; $$('#cdp3pre .pre').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#cdp3tg').value = PRESETS[CS.p3.pre].tg; saveField($('#cdp3tg')); readP3(); saveCS(); });
['#cdp3on', '#cdp3tg', '#cdp3so'].forEach(sel => $(sel).addEventListener('change', () => { readP3(); saveCS(); }));
$('#cdten').addEventListener('input', e => { e.target.dataset.edit = e.target.value ? '1' : ''; });
$('#cdgen').addEventListener('click', async () => {
  if (!CS.sel.size) { toast('Thầy cô chọn ít nhất một bài.'); return; }
  CS.out = buildCD(); const O = CS.out;
  if (!O.n && !O.des.length) { toast('Phần đã chọn chưa có câu phù hợp – thầy cô tăng số câu ở ma trận Phần 2 hoặc bật đề minh hoạ.'); return; }
  const n3 = O.des.reduce((s, D) => s + LOAI.reduce((a, l) => a + D.parts[l].length, 0), 0);
  $('#cdnote').textContent = `Đã tạo: Phần 2 có ${O.bais.reduce((s, b) => s + b.ds.length, 0)} dạng, ${O.n} bài${O.des.length ? `; Phần 3 có ${O.des.length} đề minh hoạ (${n3} câu)` : ''}.${O.miss.length ? ' Kho còn thiếu: ' + O.miss.join(', ') + '.' : ''}`;
  histPend('cd', O.bais.flatMap(b => b.ds.flatMap(d => d.items)).concat(O.des.flatMap(D => LOAI.flatMap(l => D.parts[l]))).map(i => i.x.q));
  $('#cdprev').hidden = false; await renderCD(); $('#cdprev').scrollIntoView({ behavior: 'smooth' });
  window.DUNGTHU && window.DUNGTHU.used('Tạo đề cương: ' + (() => { try { return cdName(CS.tab).replace(/\.docx$/, ''); } catch (e) { return ''; } })());
});
$('#cdtabs').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; CS.tab = b.dataset.k; $$('#cdtabs button').forEach(x => x.setAttribute('aria-selected', x === b)); renderCD(); });
const cdName = k => `${CD_KIND[k][0]}_${slug(CS.out.title)}_Toan${CS.L}.docx`;
$('#cdword').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!needDocx() || !CS.out) return; await saveFile(cdName(CS.tab), await blocksToFile(CD_KIND[CS.tab][1](CS.out))); }));
$('#cdpdf').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!CS.out) return; await saveFile(cdName(CS.tab).replace(/\.docx$/, '.pdf'), await pdfFromHTML(blocksHTML(CD_KIND[CS.tab][1](CS.out)), { dd: CS.tab === 'cdd' })); }));
async function cdZip(kind) {
  if (!CS.out || !window.JSZip || (kind === 'word' && !needDocx())) return; const z = new JSZip();
  for (const k of Object.keys(CD_KIND)) {
    toast(`Đang tạo ${CD_KIND[k][0]} (${kind === 'word' ? 'Word' : 'PDF'})…`, 60000);
    if (kind === 'word') z.file(cdName(k), await blocksToFile(CD_KIND[k][1](CS.out)));
    else z.file(cdName(k).replace(/\.docx$/, '.pdf'), await pdfFromHTML(blocksHTML(CD_KIND[k][1](CS.out)), { dd: k === 'cdd' }));
  }
  toast(kind === 'word' ? 'Đã tạo xong bộ Word.' : 'Đã tạo xong bộ PDF.');
  await saveFile(`De_cuong_${slug(CS.out.title)}_Toan${CS.L}_${kind === 'word' ? 'Word' : 'PDF'}.zip`, await z.generateAsync({ type: 'blob' }));
}
$('#cdzipw').addEventListener('click', e => withBusy(e.currentTarget, () => cdZip('word')));
$('#cdzipp').addEventListener('click', e => withBusy(e.currentTarget, () => cdZip('pdf')));
/* =====================================================================
   7c. TẠO SÁCH (bản 311) – chọn chương, bài, dạng → bìa, mục lục, kiến thức cần nhớ, dạng toán (ví dụ giải mẫu),
       bài tập tự luyện, đáp án – lời giải cuối sách. Xuất Ebook (.html tự chứa, đọc offline), PDF, Word.
   ===================================================================== */
let SK = null;
async function initSach() {
  if (SK) return;
  const sv = store.get('sk', null);
  SK = { L: '12', sel: new Set(), off: new Set(), lv: 'kha', loai: new Set(LOAI), out: null };
  if (sv) { if (XLOPS.includes(sv.L) || CD_VT[sv.L]) SK.L = sv.L; if (CD_TENLV[sv.lv]) SK.lv = sv.lv; SK.off = new Set(sv.off || []); if (Array.isArray(sv.loai) && sv.loai.length) SK.loai = new Set(sv.loai.filter(l => LOAI.includes(l))); }
  $('#sklv').innerHTML = Object.entries(CD_TENLV).map(([k, t]) => `<button class="chip" data-sv="${k}" aria-pressed="${k === SK.lv}">${t}</button>`).join('');
  $('#skloai').innerHTML = LOAI.map(l => `<button class="chip" data-sh="${l}" aria-pressed="${SK.loai.has(l)}">${TEN_LOAI[l]}</button>`).join('');
  SK.restoring = true; await setSach(SK.L, sv && sv.L === SK.L ? sv.sel : null); SK.restoring = false;
  restoreForm($('#sach')); if (!$('#sktg').value.trim()) $('#sktg').value = GV.ten || ''; syncSach();
}
function saveSK() { if (SK && !SK.restoring) store.set('sk', { L: SK.L, lv: SK.lv, sel: [...SK.sel], off: [...SK.off], loai: [...SK.loai] }); }
async function setSach(L, keep) {
  SK.L = L; SK.sel.clear(); SK.out = null; $('#skprev').hidden = true; lopChips('#skop', L, 'data-sl');
  $('#skop').insertAdjacentHTML('afterbegin', Object.entries(CD_VT).map(([k, v]) => `<button class="chip cdvt" data-sl="${k}" aria-pressed="${k === L}" title="${v.t}">${v.s}</button>`).join(''));
  $('#sknote').textContent = `Đang tải kho ${cdTen(L)}…`;
  const B = await cdLoad(L); await LT_READY;
  $('#sknote').textContent = `Kho ${cdTen(L)}: ${B.length.toLocaleString('vi')} câu có lời giải. Chọn chương, bài cho sách (tích ô chương là lấy cả chương).`;
  const S = cdSgk(L), cnt = {}; B.forEach(q => { const k = q.c + '/' + q.eb; cnt[k] = (cnt[k] || 0) + 1; });
  $('#sktree').innerHTML = S.map(c => `<div class="ch"><label><input type="checkbox" data-skc="${c.c}"><span>${esc(c.t)}</span></label><div class="bl">${c.b.map(b => `<label><input type="checkbox" data-skk="${c.c}/${b.b}"><span>${esc(b.t)}</span><span class="n">${cnt[c.c + '/' + b.b] || 0}</span></label>`).join('')}</div></div>`).join('');
  const ok = new Set($$('#sktree [data-skk]').map(x => x.dataset.skk)); (keep || []).filter(x => ok.has(x)).forEach(x => SK.sel.add(x));
  syncSach();
}
const skOrder = () => { const r = []; cdSgk(SK.L).forEach(c => c.b.forEach(b => { const k = c.c + '/' + b.b; if (SK.sel.has(k)) r.push({ k, c: c.c, b: b.b, t: b.t }); })); return r; };
const skDangs = x => { const B = cdBank(SK.L), mine = B.filter(q => q.c === x.c && q.eb === x.b && SK.loai.has(q.loai) && hopLe(q)), ds = cdDg(SK.L, x.b).map(d => ({ id: d.id, t: d.t, n: mine.filter(q => q.ed === d.id).length })).filter(d => d.n);
  const ids = new Set(ds.map(d => d.id)), o = mine.filter(q => !ids.has(q.ed)); if (o.length) ds.push({ id: SK.L + '.' + x.b + '.x', t: 'Bài tập tổng hợp', n: o.length, rest: true }); return { ds, mine, ids }; };
const skSo = (id, max) => Math.max(0, Math.min(max, Math.round(+$(id).value) || 0));
function syncSach() {
  $$('#sktree [data-skk]').forEach(x => x.checked = SK.sel.has(x.dataset.skk));
  $$('#sktree [data-skc]').forEach(x => { const bs = [...x.closest('.ch').querySelectorAll('[data-skk]')], n = bs.filter(y => y.checked).length; x.checked = n === bs.length && n > 0; x.indeterminate = n > 0 && n < bs.length; });
  const od = skOrder(); let nd = 0;
  $('#skdang').innerHTML = od.length ? od.map(x => { const ds = skDangs(x).ds; nd += ds.filter(d => !SK.off.has(d.id)).length;
    return `<div><b>${esc(x.t)}</b><div class="cdd">${ds.map(d => `<label><input type="checkbox" data-skd="${esc(d.id)}" ${SK.off.has(d.id) ? '' : 'checked'}><span>${esc(d.t)}</span><span class="n">${d.n}</span></label>`).join('') || '<span class="hint">Chưa có câu với hình thức đã chọn.</span>'}</div></div>`; }).join('') : '<span class="hint">Chọn ít nhất một bài.</span>';
  const cs = [...new Set(od.map(x => x.c))], S = cdSgk(SK.L);
  if (!$('#skten').dataset.edit) $('#skten').value = od.length ? `${cdTen(SK.L).replace(/^Toán · /, '')} – ${od.length === 1 ? od[0].t.replace(/^(Bài|Dạng|Mạch)\s*\d+\.\s*/, '') : cs.length <= 2 ? cs.map(c => cdChT(S, c)).filter(Boolean).join(' – ') : cs.length + ' chương'}`.toUpperCase() : '';
  const nv = skSo('#skvd', 10), nb = skSo('#skbt', 40);
  $('#sksum').textContent = od.length ? `Khoảng ${nd} dạng toán × (${nv} ví dụ + ${nb} bài tự luyện) ≈ ${nd * (nv + nb)} bài – dạng nào kho ít câu thì lấy hết số có. Không lặp câu, không lấy 2 bản nhân của cùng một câu gốc.` : '';
  saveSK();
}
function buildSach() {
  const L = SK.L, S = cdSgk(L), seen = new Set(), gocs = new Set(), W = CD_LVW[SK.lv] || CD_LVW.kha, nv = skSo('#skvd', 10), nb = skSo('#skbt', 40), chs = [];
  const vdW = ['NB', 'TH', 'VD', 'VDC'];   // ví dụ giải mẫu: đi từ dễ đến khó
  skOrder().forEach(x => { const { ds, mine, ids } = skDangs(x);
    const dd = ds.filter(d => !SK.off.has(d.id)).map(d => { const qs = mine.filter(q => d.rest ? !ids.has(q.ed) : q.ed === d.id);
      const srt = a => a.sort((p, q) => MDR[p.md] - MDR[q.md] || LOAI.indexOf(p.loai) - LOAI.indexOf(q.loai));
      const vd = srt(cdChon(qs, nv, vdW, seen, gocs, true)), bt = srt(cdChon(qs, nb, W, seen, gocs, true));
      return { t: d.t.replace(/^Dạng\s*\d+\.\s*/, ''), kt: [...new Set(vd.concat(bt).map(q => q.kt).filter(Boolean))].slice(0, 2), vd: vd.map(mkIt), bt: bt.map(mkIt) }; }).filter(d => d.vd.length + d.bt.length);
    if (!dd.length) return; let ch = chs.find(c => c.c === x.c); if (!ch) chs.push(ch = { c: x.c, t: (S.find(c => c.c === x.c) || {}).t || '', bais: [] });
    ch.bais.push({ t: x.t, lt: cdLt(L, x.b).lt || [], ds: dd }); });
  const D = chs.flatMap(c => c.bais.flatMap(b => b.ds));
  return { title: $('#skten').value.trim() || 'SÁCH TOÁN', tg: $('#sktg').value.trim() || GV.ten || '', nam: $('#sknam').value.trim(), L, lv: CD_TENLV[SK.lv], chs, withLt: $('#sklt').checked, withDa: $('#skda').checked,
    nC: chs.length, nB: chs.reduce((s, c) => s + c.bais.length, 0), nD: D.length, nVD: D.reduce((s, d) => s + d.vd.length, 0), nBT: D.reduce((s, d) => s + d.bt.length, 0) };
}
function sachBlocks(O, eb) {
  const bs = [];
  if (!eb) { bs.push({ t: 'title', s: O.title }); bs.push({ t: 'sub', s: `Môn ${cdTen(O.L)}${O.nam ? ' · Năm học ' + O.nam : ''}` });
    if (O.tg) bs.push({ t: 'p', c: 1, b: 1, s: 'Biên soạn: ' + O.tg });
    bs.push({ t: 'p', c: 1, i: 1, s: `${O.nC} chương · ${O.nB} bài · ${O.nD} dạng toán · ${O.nVD} ví dụ giải mẫu · ${O.nBT} bài tập tự luyện` }); }
  bs.push({ t: 'box', s: `Cách dùng sách\n• Mỗi bài gồm: kiến thức cần nhớ → các dạng toán (phương pháp, ví dụ giải mẫu) → bài tập tự luyện.\n• Đọc kĩ ví dụ giải mẫu, rồi tự làm bài tập tự luyện trước khi xem đáp án.\n• ${O.withDa ? (eb ? 'Bấm «Xem lời giải» dưới mỗi bài để đối chiếu.' : 'Đáp án và lời giải chi tiết ở cuối sách.') : 'Bài tập tự luyện không kèm đáp án.'}` });
  if (!eb) bs.push({ t: 'pb' });
  let nbt = 0; const dap = [];
  O.chs.forEach((C, ci) => { if (ci && !eb) bs.push({ t: 'pb' }); bs.push({ t: 'h1', s: C.t });
    C.bais.forEach(b => { bs.push({ t: 'h2', s: b.t }); let k = 0; const coLt = O.withLt && b.lt.length;
      if (coLt) { bs.push({ t: 'p', b: 1, s: 'A. Kiến thức cần nhớ' }); b.lt.forEach(s => bs.push({ t: 'li', s })); bs.push({ t: 'p', b: 1, s: 'B. Các dạng toán' }); }
      b.ds.forEach((d, di) => { bs.push({ t: 'h3', s: `Dạng ${di + 1}. ${d.t}` });
        if (d.kt.length) bs.push({ t: 'box', s: 'Phương pháp – kiến thức cần nhớ: ' + d.kt.join('\n') });
        d.vd.forEach(it => { k++; bs.push({ t: 'q', it, lab: `Ví dụ ${k}.` }); bs.push({ t: 'sol', it }); });
        if (d.bt.length) { bs.push({ t: 'p', b: 1, i: 1, s: 'Bài tập tự luyện' });
          d.bt.forEach(it => { nbt++; bs.push({ t: 'q', it, lab: `Bài ${nbt}.` }); if (O.withDa) { if (eb) bs.push({ t: 'sol', it }); else dap.push({ it, n: nbt, b: b.t }); } }); } }); }); });
  if (dap.length) { bs.push({ t: 'pb' }); bs.push({ t: 'h1', s: 'Đáp án và lời giải bài tập tự luyện' }); let lb = null;
    dap.forEach(x => { if (x.b !== lb) { lb = x.b; bs.push({ t: 'p', b: 1, s: x.b }); } bs.push({ t: 'q', it: x.it, lab: `Bài ${x.n}.`, frame: true }); bs.push({ t: 'sol', it: x.it }); }); }
  return bs;
}
const skName = ext => `Sach_${slug(SK.out.title)}_Toan${SK.L}.${ext}`;
async function renderSach() {
  const P = $('#skpaper'); if (!SK.out) return;
  P.innerHTML = `<img class="ban" alt="Banner giáo viên" src="${BANNER.hURL}">` + blocksHTML(sachBlocks(SK.out, false));
  if (window.MathJax && MathJax.typesetPromise) { try { await MathJax.startup.promise; await MathJax.typesetPromise([P]); } catch (e) {} }
}
/* Ebook: 1 file .html tự chứa (công thức SVG, hình nhúng) – mục lục, cỡ chữ, chế độ tối, bấm xem lời giải, nhớ chỗ đang đọc */
async function sachEbook(O) {
  const host = document.createElement('div'); host.className = 'paper'; host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;left:-40000px;top:0;width:760px;z-index:-1';
  host.innerHTML = blocksHTML(sachBlocks(O, true)); document.body.appendChild(host);
  try {
    await MathJax.startup.promise; toast('Đang dựng công thức cho Ebook…', 120000); await MathJax.typesetPromise([host]);
    host.querySelectorAll('mjx-assistive-mml,.swap,button,img.ban').forEach(x => x.remove());
    // gộp nét chữ công thức dùng chung (cùng một nét lặp lại hàng nghìn lần) → file nhẹ đi 2–3 lần
    const NS = 'http://www.w3.org/2000/svg', XL = 'http://www.w3.org/1999/xlink', defs = new Map();
    host.querySelectorAll('mjx-container svg path[d]').forEach(pa => { const d = pa.getAttribute('d'); if (!d || d.length < 40) return; let id = defs.get(d); if (!id) { id = 'g' + defs.size.toString(36); defs.set(d, id); }
      const u = document.createElementNS(NS, 'use'); [...pa.attributes].forEach(at => { if (at.name !== 'd' && at.name !== 'data-c') u.setAttribute(at.name, at.value); }); u.setAttribute('href', '#' + id); u.setAttributeNS(XL, 'xlink:href', '#' + id); pa.replaceWith(u); });
    const defsSvg = `<svg xmlns="${NS}" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>${[...defs].map(([d, id]) => `<path id="${id}" d="${d}"/>`).join('')}</defs></svg>`;
    host.querySelectorAll('.lg').forEach(lg => { const sol = lg.nextElementSibling; if (!sol || !sol.classList.contains('sol')) return; const d = document.createElement('details'); d.className = 'eb-sol'; d.innerHTML = '<summary>Xem lời giải</summary>'; lg.before(d); d.append(lg, sol); });
    const toc = []; let i = 0;
    [...host.children].forEach(el => { const lv = el.tagName === 'H4' ? 1 : el.classList.contains('kn') ? (el.style.fontStyle === 'italic' ? 3 : 2) : 0; if (!lv) return; el.id = 'm' + (++i); el.classList.add('eb-h' + lv); toc.push(`<a class="t${lv}" href="#m${i}">${esc(el.textContent.trim())}</a>`); });
    const body = host.innerHTML.replace(/<\/script/gi, '<\\/script');
    const cover = `<section class="cover" id="bia"><div class="crown">✦ ${esc(GV.dv || 'TOÁN THẦY PHÙNG')} ✦</div><h1>${esc(O.title)}</h1><p class="mon">Môn ${esc(cdTen(O.L))}${O.nam ? ' · Năm học ' + esc(O.nam) : ''}</p>${O.tg ? `<p class="tg">Biên soạn: <b>${esc(O.tg)}</b></p>` : ''}<p class="so">${O.nC} chương · ${O.nB} bài · ${O.nD} dạng toán<br>${O.nVD} ví dụ giải mẫu · ${O.nBT} bài tập tự luyện</p><a class="go" href="#m1">Bắt đầu đọc →</a>${GV.sdt ? `<p class="lh">Liên hệ: ${esc(GV.sdt)}</p>` : ''}</section>`;
    return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(O.title)}</title>
<style>
:root{--bg:#f6f3ea;--pg:#fff;--ink:#16181d;--navy:#1F3864;--gold:#C9A227;--soft:#FBF8EE;--fs:18px}
html[data-dark]{--bg:#111418;--pg:#1b1f26;--ink:#e6e8ec;--navy:#9db8ff;--gold:#e2c25c;--soft:#232833}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:64px}body{margin:0;background:var(--bg);color:var(--ink);font:var(--fs)/1.6 "Times New Roman",Times,serif}
.bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0E2452;color:#F1D27A;border-bottom:3px double var(--gold);font:600 14px system-ui,sans-serif}
.bar b{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff}.bar button{all:unset;cursor:pointer;padding:6px 9px;border-radius:8px;border:1px solid rgba(241,210,122,.5)}.bar button:hover{background:rgba(241,210,122,.15)}
.pro{position:fixed;top:0;left:0;height:3px;background:var(--gold);z-index:6;width:0}
nav{position:fixed;top:0;left:0;bottom:0;width:min(86vw,360px);background:var(--pg);z-index:7;transform:translateX(-105%);transition:transform .2s;overflow:auto;padding:12px 10px 40px;box-shadow:4px 0 24px rgba(0,0,0,.3);font:15px/1.4 system-ui,sans-serif}
nav.mo{transform:none}nav h3{margin:4px 6px 10px;color:var(--navy)}nav a{display:block;padding:7px 8px;border-radius:8px;color:var(--ink);text-decoration:none}nav a:hover{background:var(--soft)}
nav a.t1{font-weight:700;color:var(--navy);margin-top:8px;text-transform:uppercase;font-size:13.5px}nav a.t2{padding-left:16px}nav a.t3{padding-left:30px;font-size:13.5px;opacity:.85}
.mask{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:6;display:none}.mask.mo{display:block}
main{max-width:820px;margin:0 auto;padding:10px 12px 80px}
.cover{min-height:88vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;margin:12px 0 24px;padding:40px 22px;border-radius:18px;background:linear-gradient(160deg,#0E2452,#1F3864 60%,#2a4a80);color:#fff;border:4px double var(--gold)}
.cover .crown{color:#F1D27A;letter-spacing:.12em;font:600 13px system-ui,sans-serif}.cover h1{font-size:clamp(26px,6vw,40px);line-height:1.25;color:#F6E08F;margin:22px 0 10px}
.cover .mon{font-style:italic}.cover .so{font:14px/1.7 system-ui,sans-serif;color:#dfe6f5}.cover .go{margin-top:22px;display:inline-block;padding:12px 26px;border-radius:999px;background:linear-gradient(180deg,#f3d77d,#c9a227);color:#0b1f3a;font:700 16px system-ui,sans-serif;text-decoration:none}.cover .lh{font:13px system-ui,sans-serif;color:#cfd7e6;margin-top:18px}
.book{background:var(--pg);border-radius:14px;padding:18px clamp(14px,4vw,40px) 30px;box-shadow:0 4px 24px rgba(0,0,0,.08);text-align:justify}
h4.eb-h1{font-size:1.25em;color:var(--navy);text-transform:uppercase;border-bottom:3px double var(--gold);padding:18px 0 6px;margin:26px 0 10px}
.eb-h2{font-size:1.1em;color:var(--navy)!important;border-left:4px solid var(--gold);padding-left:10px;margin:22px 0 8px!important}.eb-h3{color:var(--navy)!important}
.q{margin:12px 0}.q .c{font-weight:700;color:var(--navy)}.ops{display:grid;gap:2px 12px;margin:4px 0 0 14px}.ops.o4{grid-template-columns:repeat(4,1fr)}.ops.o2{grid-template-columns:repeat(2,1fr)}.ops b{color:var(--navy)}
@media(max-width:600px){.ops.o4{grid-template-columns:repeat(2,1fr)}.ops.o2{grid-template-columns:1fr}}
.frame{border:3px double var(--navy);padding:8px 10px;margin:12px 0 6px;background:var(--soft)}.pbox{border:2px double var(--navy);background:var(--soft);padding:10px 14px;margin:10px 0;white-space:pre-wrap}
.lg{font-weight:700;font-style:italic;color:#0B5394;margin:4px 0}.bk{color:#0B5394;font-weight:700}.kl{color:#C00000;font-weight:700}html[data-dark] .bk,html[data-dark] .lg{color:#8fc1ff}html[data-dark] .kl{color:#ff8a8a}
.sol{margin:2px 0 8px}.tt{text-align:center;font-weight:700;font-size:1.3em;color:var(--navy)}.dv{text-align:center;color:var(--gold);font-weight:700}.ln{text-align:center;font-style:italic}
details.eb-sol{margin:4px 0 14px;border:1px solid rgba(201,162,39,.55);border-radius:10px;padding:2px 12px;background:var(--soft)}details.eb-sol>summary{cursor:pointer;font:600 14px system-ui,sans-serif;color:#8a6a08;padding:6px 0;list-style:none}details.eb-sol>summary::before{content:"▸ "}details.eb-sol[open]>summary::before{content:"▾ "}details.eb-sol .lg{display:none}
html[data-dark] details.eb-sol>summary{color:#e2c25c}
table{border-collapse:collapse;margin:8px auto;max-width:100%;font-size:.9em}th,td{border:1px solid #888;padding:3px 6px;text-align:center}th{background:#DCE6F2;color:#1F3864}
img.fig{display:block;margin:8px auto;max-width:min(80%,420px);height:auto;background:#fff;border-radius:6px}.pb{display:none}
mjx-container{text-indent:0;direction:ltr}mjx-container svg{overflow:visible;min-height:1px;min-width:1px}mjx-container[display="true"]{display:block;text-align:center;margin:.5em 0;max-width:100%;overflow-x:auto;overflow-y:hidden;text-indent:0}
.ft{text-align:center;font:13px system-ui,sans-serif;opacity:.7;margin:24px 0}
.top{position:fixed;right:14px;bottom:16px;z-index:5;width:44px;height:44px;border-radius:50%;border:2px solid var(--gold);background:#0E2452;color:#F1D27A;font-size:20px;cursor:pointer;display:none}
@media print{.bar,nav,.mask,.top,.pro{display:none!important}details.eb-sol{border:0}details.eb-sol>summary{display:none}.book{box-shadow:none}}
</style></head><body>
${defsSvg}<div class="pro" id="pro"></div>
<div class="bar"><button id="bMl" title="Mục lục">☰ Mục lục</button><b>${esc(O.title)}</b><button id="bNho" title="Chữ nhỏ hơn">A−</button><button id="bTo" title="Chữ to hơn">A+</button><button id="bLg" title="Mở / đóng tất cả lời giải">💡</button><button id="bToi" title="Chế độ tối">🌙</button></div>
<div class="mask" id="mask"></div><nav id="ml"><h3>Mục lục</h3><a href="#bia">Bìa sách</a>${toc.join('')}</nav>
<main>${cover}<article class="book">${body}</article><p class="ft">${esc(O.title)}${O.tg ? ' · ' + esc(O.tg) : ''} · Tạo bằng App Giáo viên Toán – toanthayphung.vn</p></main>
<button class="top" id="top" title="Lên đầu">↑</button>
<script>
(function(){var K='ebook:'+${JSON.stringify(slug(O.title))},d=document,h=d.documentElement,g=function(k,v){try{return localStorage.getItem(K+k)||v}catch(e){return v}},s=function(k,v){try{localStorage.setItem(K+k,v)}catch(e){}};
var fs=+g('fs',18);function ap(){h.style.setProperty('--fs',fs+'px');s('fs',fs)}ap();if(g('toi','')==='1')h.setAttribute('data-dark','');
var ml=d.getElementById('ml'),mk=d.getElementById('mask');function mo(o){ml.classList.toggle('mo',o);mk.classList.toggle('mo',o)}
d.getElementById('bMl').onclick=function(){mo(!ml.classList.contains('mo'))};mk.onclick=function(){mo(false)};ml.onclick=function(e){if(e.target.tagName==='A')mo(false)};
d.getElementById('bNho').onclick=function(){fs=Math.max(13,fs-1);ap()};d.getElementById('bTo').onclick=function(){fs=Math.min(30,fs+1);ap()};
d.getElementById('bToi').onclick=function(){if(h.hasAttribute('data-dark')){h.removeAttribute('data-dark');s('toi','0')}else{h.setAttribute('data-dark','');s('toi','1')}};
var mo2=false;d.getElementById('bLg').onclick=function(){mo2=!mo2;[].forEach.call(d.querySelectorAll('details.eb-sol'),function(x){x.open=mo2})};
var pro=d.getElementById('pro'),top=d.getElementById('top'),t=0;addEventListener('scroll',function(){var m=h.scrollHeight-innerHeight;pro.style.width=(m>0?scrollY/m*100:0)+'%';top.style.display=scrollY>800?'block':'none';clearTimeout(t);t=setTimeout(function(){s('y',String(Math.round(scrollY)))},400)},{passive:true});
top.onclick=function(){scrollTo(0,0)};var y=+g('y',0);if(y>0&&!location.hash)setTimeout(function(){scrollTo(0,y)},50);})();
</script></body></html>`;
  } finally { host.remove(); }
}
$('#skop').addEventListener('click', e => { const b = e.target.closest('[data-sl]'); if (b && b.dataset.sl !== SK.L) setSach(b.dataset.sl); });
$('#sktree').addEventListener('change', e => { const x = e.target;
  if (x.dataset.skk) x.checked ? SK.sel.add(x.dataset.skk) : SK.sel.delete(x.dataset.skk);
  else if (x.dataset.skc) x.closest('.ch').querySelectorAll('[data-skk]').forEach(y => x.checked ? SK.sel.add(y.dataset.skk) : SK.sel.delete(y.dataset.skk));
  syncSach(); });
$('#skdang').addEventListener('change', e => { const x = e.target.closest('[data-skd]'); if (!x) return; x.checked ? SK.off.delete(x.dataset.skd) : SK.off.add(x.dataset.skd); syncSach(); });
$('#sklv').addEventListener('click', e => { const b = e.target.closest('[data-sv]'); if (!b) return; SK.lv = b.dataset.sv; $$('#sklv .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); saveSK(); });
$('#skloai').addEventListener('click', e => { const b = e.target.closest('[data-sh]'); if (!b) return; const l = b.dataset.sh;
  if (SK.loai.has(l)) { if (SK.loai.size === 1) { toast('Cần giữ ít nhất một hình thức câu hỏi.'); return; } SK.loai.delete(l); } else SK.loai.add(l);
  b.setAttribute('aria-pressed', SK.loai.has(l)); syncSach(); });
['#skvd', '#skbt'].forEach(s => $(s).addEventListener('input', () => syncSach()));
$('#skten').addEventListener('input', e => { e.target.dataset.edit = e.target.value ? '1' : ''; });
$('#skgen').addEventListener('click', async () => {
  if (!SK.sel.size) { toast('Thầy cô chọn ít nhất một bài.'); return; }
  SK.out = buildSach(); const O = SK.out;
  if (!O.nD) { toast('Phần đã chọn chưa có câu phù hợp – thầy cô chọn thêm bài hoặc hình thức câu hỏi.'); return; }
  $('#sknote2').textContent = `Đã tạo sách: ${O.nC} chương, ${O.nB} bài, ${O.nD} dạng toán, ${O.nVD} ví dụ giải mẫu, ${O.nBT} bài tập tự luyện.`;
  $('#skinfo').textContent = `📚 ${O.title}`;
  histPend('sach', O.chs.flatMap(c => c.bais.flatMap(b => b.ds.flatMap(d => d.vd.concat(d.bt)))).map(i => i.x.q));
  $('#skprev').hidden = false; await renderSach(); $('#skprev').scrollIntoView({ behavior: 'smooth' });
  window.DUNGTHU && window.DUNGTHU.used('Tạo sách: ' + O.title);
});
$('#skebook').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!SK.out) return; const h = await sachEbook(SK.out); await saveFile(skName('html'), new Blob([h], { type: 'text/html;charset=utf-8' })); }));
$('#skpdf').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!SK.out) return; await saveFile(skName('pdf'), await pdfFromHTML(blocksHTML(sachBlocks(SK.out, false)))); }));
$('#skword').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!needDocx() || !SK.out) return; await saveFile(skName('docx'), await blocksToFile(sachBlocks(SK.out, false))); }));
$('#histclr').addEventListener('click', () => { Object.keys(HIST).forEach(k => delete HIST[k]); store.set('hist', HIST); drawHist(); toast('Đã xoá lịch sử câu đã xuất trên máy này.'); });

/* =====================================================================
   8. GIÁO ÁN – KẾ HOẠCH BÀI DẠY (Phụ lục IV CV 5512) + năng lực số + giáo dục AI
   ===================================================================== */
/* Bản 195: số tiết mặc định từng bài theo phân phối chương trình gợi ý của bộ sách Kết nối tri thức (NXB Giáo dục Việt Nam),
   đối chiếu nhiều nguồn (khung PPCT bộ sách, KHDH tổ chuyên môn, Sở GDĐT), tổng tiết khớp CT GDPT 2018 (lớp 6–9: 140, lớp 10–12: 105).
   Thầy cô sửa tuỳ ý cho lần soạn đang làm; mở lại app luôn về số mặc định này. Chưa có số liệu thì để 2 tiết. */
const SO_TIET = {
  12: { 1: 6, 2: 3, 3: 4, 4: 5, 5: 4, 6: 6, 7: 3, 8: 3, 9: 1, 10: 2, 11: 5, 12: 4, 13: 4, 14: 6, 15: 5, 16: 2, 17: 3, 18: 4, 19: 4 },
  11: { 1: 3, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 1, 9: 2, 10: 3, 11: 3, 12: 2, 13: 4, 14: 2, 15: 2, 16: 2, 17: 2, 18: 2, 19: 2, 20: 1, 21: 2, 22: 2, 23: 3, 24: 2, 25: 4, 26: 3, 27: 2, 28: 3, 29: 3, 30: 2, 31: 2, 32: 2, 33: 2 },
  10: { 1: 4, 2: 4, 3: 2, 4: 3, 5: 2, 6: 4, 7: 2, 8: 2, 9: 2, 10: 3, 11: 3, 12: 2, 13: 2, 14: 3, 15: 4, 16: 3, 17: 3, 18: 2, 19: 2, 20: 3, 21: 2, 22: 4, 23: 4, 24: 4, 25: 2, 26: 2, 27: 3 },
  9: { 1: 2, 2: 4, 3: 2, 4: 3, 5: 3, 6: 3, 7: 2, 8: 2, 9: 3, 10: 2, 11: 3, 12: 3, 13: 2, 14: 2, 15: 2, 16: 4, 17: 2, 18: 2, 19: 4, 20: 3, 21: 2, 22: 2, 23: 2, 24: 3, 25: 1, 26: 2, 27: 2, 28: 2, 29: 3, 30: 2, 31: 4, 32: 2 },
  8: { 1: 2, 2: 1, 3: 2, 4: 2, 5: 1, 6: 2, 7: 2, 8: 2, 9: 2, 10: 2, 11: 2, 12: 2, 13: 2, 14: 2, 15: 2, 16: 1, 17: 1, 18: 1, 19: 2, 20: 2, 21: 1, 22: 2, 23: 2, 24: 2, 25: 2, 26: 2, 27: 2, 28: 2, 29: 1, 30: 1, 31: 1, 32: 1, 33: 2, 34: 3, 35: 2, 36: 2, 37: 1, 38: 2, 39: 2 },
  7: { 1: 2, 2: 2, 3: 3, 4: 2, 5: 2, 6: 2, 7: 3, 8: 2, 9: 2, 10: 2, 11: 1, 12: 1, 13: 2, 14: 2, 15: 2, 16: 2, 17: 2, 18: 3, 19: 3, 20: 2, 21: 1, 22: 2, 23: 2, 24: 1, 25: 3, 26: 2, 27: 2, 28: 3, 29: 2, 30: 2, 31: 2, 32: 1, 33: 1, 34: 2, 35: 2, 36: 3, 37: 3 },
  6: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 1, 8: 2, 9: 2, 10: 2, 11: 2, 12: 2, 13: 2, 14: 3, 15: 1, 16: 2, 17: 1, 18: 3, 19: 3, 20: 3, 21: 2, 22: 2, 23: 2, 24: 2, 25: 2, 26: 2, 27: 1, 28: 1, 29: 4, 30: 1, 31: 2, 32: 3, 33: 2, 34: 2, 35: 1, 36: 2, 37: 2, 38: 2, 39: 2, 40: 2, 41: 2, 42: 2, 43: 1 }
};
const tietMacDinh = (L, b) => (SO_TIET[L] && SO_TIET[L][b]) || 0;
function datTietMacDinh() {
  const v = $('#gbai').value; if (!v) return; const b = +v.split('/')[1], n = tietMacDinh(GS.L, b);
  $('#gtiet').value = n || 2;
  const nt = $('#gtietnote'); if (nt) nt.textContent = n ? `Mặc định theo SGK (KNTT): ${n} tiết – thầy cô sửa được.` : 'Bài này chưa có số tiết SGK – mặc định 2 tiết.';
}
let GS = null;
async function initGA() {
  if (GS) return;
  const sv = store.get('gs', null);
  GS = { L: '12', cot: store.get('ga_cot', '4muc'), kieu: 'bai', out: null }; if (sv && XLOPS.includes(sv.L)) GS.L = sv.L;   // kiểu soạn: mở app luôn về "Theo bài" (Phụ lục IV CV 5512)
  $('#gkieu').innerHTML = [['bai', 'Theo bài (CV 5512)'], ['tiet', 'Tách từng tiết']].map(([k, t]) => `<button class="chip" data-gk="${k}" aria-pressed="${k === GS.kieu}">${t}</button>`).join('');
  const d = new Date(); $('#gngay').value = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  $('#gcot').innerHTML = [['4muc', '4 mục a) b) c) d)'], ['2cot', '2 cột'], ['3cot', '3 cột']].map(([k, t]) => `<button class="chip" data-gc="${k}" aria-pressed="${k === GS.cot}">${t}</button>`).join('');
  $('#gto').value = store.get('ga_to', 'Toán – Tin');
  await setGA(GS.L);
  restoreForm($('#ga'));
  if (sv && sv.L === GS.L && sv.bai && $(`#gbai option[value="${sv.bai}"]`)) $('#gbai').value = sv.bai;
  datTietMacDinh();
}
function saveGS() { if (GS) store.set('gs', { L: GS.L, bai: $('#gbai').value }); }
$('#gbai').addEventListener('change', () => { saveGS(); datTietMacDinh(); });
async function setGA(L) {
  GS.L = L; GS.out = null; $('#gaprev').hidden = true; lopChips('#glop', L, 'data-gl');
  $('#ganote').textContent = 'Đang tải kho câu hỏi…'; await loadBank(L); await LT_READY; $('#ganote').textContent = '';
  $('#gbai').innerHTML = '<option value="">— Chọn bài cần soạn —</option>' + (KHO.sgk[L] || []).map(c => `<optgroup label="${esc(c.t)}">${c.b.map(b => `<option value="${c.c}/${b.b}">${esc(b.t)}</option>`).join('')}</optgroup>`).join('');
  if (GS.L === L && initGA.done) saveGS(); initGA.done = 1; datTietMacDinh();
}
const REAL = /thực tế|thực tiễn|chi phí|lợi nhuận|doanh thu|vận tốc|quãng đường|dân số|lãi|giá|sản xuất|bể|thùng|xe|máy bay|công ty|nhà máy|nhiệt độ|bóng|cây|cầu|kho|mét|km/i;
function gaModel() {
  const L = GS.L, [c, b] = $('#gbai').value.split('/').map(Number), B = BANKS[L], X = (LT[L] || {})[b] || { lt: [], nb: [], th: [], vd: [] };
  const tiet = Math.max(1, Math.min(8, +$('#gtiet').value || 2)), tot = tiet * 45, pool = B.filter(q => q.c === c && q.eb === b), used = new Set();
  const take = (n, f, pri) => { let r = shuffle(pool.filter(q => !used.has(q.id) && f(q))); r.sort((a, b2) => hT(a) - hT(b2) || (pri ? pri(b2) - pri(a) : 0)); r = r.slice(0, n); r.forEach(q => used.add(q.id)); return r; };
  const nlt = Math.max(0, +$('#glt').value || 0), nvd = Math.max(0, +$('#gvd').value || 0);
  // Ví dụ: mỗi dạng một câu NB/TH (tối đa 3 + tiết), ưu tiên tự luận/trả lời ngắn
  const ds = dgOf(L, b), ex = [];
  // bản 184: mỗi đơn vị kiến thức (tiết hình thành kiến thức) có: khám phá – kiến thức trọng tâm – ví dụ – luyện tập tại lớp (CV 5512)
  const kt0 = d => { const m = {}; pool.filter(q => q.ed === d.id && q.kt && q.kt.length < 420).forEach(q => { const k = q.kt.trim(); m[k] = (m[k] || 0) + 1; }); const e = Object.entries(m).sort((a, b2) => b2[1] - a[1])[0]; return e ? e[0] : ''; };
  const units = [];
  if (X.lt.length) X.lt.forEach((k, i) => units.push({ k: [k], mt: (X.nb.concat(X.th))[i] || '', d: ds[i] || null }));
  else ds.slice(0, Math.min(5, 1 + 2 * tiet)).forEach(d => { const k = kt0(d); units.push({ k: k ? [k] : [], mt: 'Biết cách ' + d.t.charAt(0).toLowerCase() + d.t.slice(1) + '.', d }); });
  if (!units.length) units.push({ k: [], mt: '', d: null });
  units.forEach(u => { const p = pool.filter(q => (!u.d || q.ed === u.d.id) && q.loai !== 'DS');
    const e = pickQ(p, used, ['TH', 'NB']); if (e) { used.add(e.id); u.ex = mkIt(e); }
    const l = pickQ(p.filter(q => q.loai === 'TN' || q.loai === 'TLN'), used, ['NB', 'TH']) || pickQ(p, used, ['TH', 'NB', 'VD']); if (l) { used.add(l.id); u.lt = mkIt(l); } });
  for (const d of ds) { if (ex.length >= Math.max(0, tiet - 1)) break; const q = pickQ(pool.filter(x => x.ed === d.id && x.loai !== 'DS'), used, ['TH', 'VD']); if (q) { used.add(q.id); ex.push(q); } }      // bản 184: ví dụ chính nằm trong từng đơn vị kiến thức; đây chỉ là ví dụ tổng hợp thêm khi dạy nhiều tiết
  const mo = take(1, q => (q.md === 'VD' || q.md === 'TH') && REAL.test(q.nd) && q.loai !== 'DS')[0];
  const lt = take(nlt, q => (q.md === 'NB' || q.md === 'TH') && (q.loai === 'TN' || q.loai === 'TLN'));
  const vd = take(nvd, q => (q.md === 'VD' || q.md === 'VDC') && q.loai !== 'DS', q => REAL.test(q.nd) ? 1 : 0);
  const kt = $('#g_ktx').checked ? take(5, q => q.loai === 'TN' && (q.md === 'NB' || q.md === 'TH')) : [];
  return { L, c, b, ten: baiTen(L, c, b), X, tiet, tot, units, ex: ex.map(mkIt), mo: mo ? mkIt(mo) : null, lt: lt.map(mkIt), vd: vd.map(mkIt), kt: kt.map(mkIt), dsn: ds.map(d => d.t),
    kieu: GS.kieu, nls: $('#g_nls').checked, ai: $('#g_ai').checked, pht: $('#g_pht').checked, dc: $('#g_dc').checked, cot: GS.cot, to: $('#gto').value.trim(), ngay: $('#gngay').value.trim() };
}
function gaBlocks(G) {
  const bs = [], lc = s => s.charAt(0).toLowerCase() + s.slice(1), ten = G.ten.replace(/^Bài\s*(\d+)\.\s*/, (a, n) => `BÀI ${n}. `).toUpperCase();
  bs.push({ t: 'hdr2', l: [`TRƯỜNG: ${(GV.dv || '……………………').toUpperCase()}`, `TỔ: ${G.to.toUpperCase()}`], r: ['Họ và tên giáo viên:', GV.ten] });
  bs.push({ t: 'p', s: `Ngày soạn: ${G.ngay}`, i: true });
  bs.push({ t: 'title', s: 'KẾ HOẠCH BÀI DẠY' }, { t: 'title', s: ten });
  bs.push({ t: 'sub', s: `Môn học: Toán; lớp: ${G.L}` }, { t: 'sub', s: `Thời gian thực hiện: ${G.tiet} tiết` });
  // I. MỤC TIÊU
  const iI = bs.length;
  bs.push({ t: 'h1', s: 'I. Mục tiêu' }, { t: 'h3', s: '1. Về kiến thức' });
  const iKT = bs.length;
  [...G.X.nb, ...G.X.th].forEach(s => bs.push({ t: 'li', s }));
  if (!G.X.nb.length) { const m = (G.units || []).map(u => u.mt).filter(Boolean); if (m.length) m.forEach(s => bs.push({ t: 'li', s })); else bs.push({ t: 'li', s: `Nắm được kiến thức trọng tâm của ${G.ten}.` }); }
  const iNL = bs.length;
  bs.push({ t: 'h3', s: '2. Về năng lực' }, { t: 'p', s: 'a) Năng lực chung', b: true });
  ['Tự chủ và tự học: tự đọc SGK, tự hoàn thành nhiệm vụ học tập cá nhân, tự đánh giá kết quả.', 'Giao tiếp và hợp tác: trao đổi, thảo luận nhóm, trình bày và phản biện kết quả.', 'Giải quyết vấn đề và sáng tạo: vận dụng kiến thức của bài vào các tình huống mới, tình huống thực tiễn.'].forEach(s => bs.push({ t: 'li', s }));
  bs.push({ t: 'p', s: 'b) Năng lực toán học', b: true });
  bs.push({ t: 'li', s: `Tư duy và lập luận toán học: ${lc(G.X.th[0] || 'giải thích, lập luận được các bước giải.')}` });
  bs.push({ t: 'li', s: `Mô hình hoá toán học: ${lc(G.X.vd[0] || 'chuyển bài toán thực tiễn về bài toán toán học.')}` });
  bs.push({ t: 'li', s: `Giải quyết vấn đề toán học: giải được các dạng toán ${G.dsn.slice(0, 4).map(lc).join('; ')}${G.dsn.length > 4 ? '; …' : ''}.` });
  bs.push({ t: 'li', s: 'Giao tiếp toán học: sử dụng đúng thuật ngữ, kí hiệu toán học; trình bày lời giải mạch lạc.' });
  bs.push({ t: 'li', s: 'Sử dụng công cụ, phương tiện học toán: máy tính cầm tay, phần mềm GeoGebra hỗ trợ tính toán, vẽ hình, kiểm tra kết quả.' });
  if (G.nls) { bs.push({ t: 'p', s: 'c) Năng lực số (Thông tư 02/2025/TT-BGDĐT)', b: true });
    ['1.1 Khai thác dữ liệu và thông tin: tìm kiếm, chọn lọc học liệu số liên quan đến bài học.', '2.1 Giao tiếp và hợp tác trong môi trường số: chia sẻ, thảo luận kết quả trên nền tảng học tập số của lớp.', '3.1 Sáng tạo nội dung số: dùng GeoGebra hoặc bảng tính để mô phỏng, trình bày lời giải.'].forEach(s => bs.push({ t: 'li', s })); }
  if (G.ai) { bs.push({ t: 'p', s: `${G.nls ? 'd' : 'c'}) Năng lực trí tuệ nhân tạo (Quyết định 2422/QĐ-BGDĐT)`, b: true });
    bs.push({ t: 'li', s: 'Sử dụng công cụ AI được nhà trường cho phép để kiểm tra, đối chiếu lời giải; nhận ra sai sót của AI; sử dụng AI trung thực, có trách nhiệm, không sao chép nguyên văn.' }); }
  bs.push({ t: 'h3', s: '3. Về phẩm chất' });
  ['Chăm chỉ: tích cực, tự giác thực hiện nhiệm vụ học tập.', 'Trung thực: báo cáo đúng kết quả làm bài, tự đánh giá khách quan.', 'Trách nhiệm: có ý thức hoàn thành nhiệm vụ cá nhân và nhiệm vụ nhóm.'].forEach(s => bs.push({ t: 'li', s }));
  // II. THIẾT BỊ
  bs.push({ t: 'h1', s: 'II. Thiết bị dạy học và học liệu' });
  bs.push({ t: 'li', s: `Giáo viên: SGK Toán ${G.L} (Kết nối tri thức với cuộc sống), kế hoạch bài dạy, máy chiếu hoặc màn hình, ${G.pht ? 'phiếu học tập, ' : ''}phần mềm GeoGebra${G.nls ? ', nền tảng học tập số của lớp (Google Classroom, Azota, Quizizz…)' : ''}.` });
  bs.push({ t: 'li', s: `Học sinh: SGK, vở ghi, máy tính cầm tay, đồ dùng học tập${G.nls ? '; thiết bị số theo quy định của nhà trường' : ''}.` });
  const iIII = bs.length;
  // III. TIẾN TRÌNH – phân bố thời gian
  const U = (G.units && G.units.length) ? G.units : G.X.lt.map(k => ({ k: [k], mt: '' })), nK = Math.max(1, U.length), tMo = 5, tKt = G.kt.length ? 5 : 0, rest = G.tot - tMo - tKt, tHT = Math.round(rest * .55), tLT = Math.round(rest * .28), tVD = rest - tHT - tLT;
  const tUnit = Math.max(3, Math.floor((tHT - (G.ex.length ? Math.min(20, G.ex.length * 6) : 0)) / nK)), tEx = tHT - tUnit * nK;
  bs.push({ t: 'h1', s: 'III. Tiến trình dạy học' });
  const acts = [];
  const step = (gv, hs) => ({ gv, hs });
  acts.push({ h: `Hoạt động 1: Mở đầu (${tMo} phút)`, mt: `Tạo hứng thú, gợi nhu cầu tìm hiểu nội dung ${G.ten.replace(/^Bài\s*\d+\.\s*/, '')}.`,
    nd: G.mo ? [{ t: 'p', s: 'GV nêu tình huống mở đầu:' }, { t: 'q', it: G.mo, lab: 'Tình huống.' }] : [{ t: 'p', s: 'GV nêu câu hỏi khởi động ở phần mở đầu bài học trong SGK.' }],
    sp: [{ t: 'p', s: 'Câu trả lời, dự đoán ban đầu của HS; vấn đề cần giải quyết của bài học.' }],
    st: [step('GV chiếu tình huống, yêu cầu HS suy nghĩ cá nhân trong 2 phút.', 'HS đọc, suy nghĩ tình huống.'), step('GV quan sát, gợi ý.', 'HS trao đổi theo cặp, đưa ra dự đoán.'), step('GV mời 1–2 HS trình bày.', 'HS trình bày, các HS khác nhận xét.'), step('GV ghi nhận, chưa chốt đúng sai, dẫn dắt vào bài mới.', 'HS ghi tên bài.')] });
  U.forEach((u, i) => {      // bản 184: hình thành kiến thức đầy đủ a) – d) theo CV 5512: khám phá → kiến thức → ví dụ → luyện tập tại lớp
    const tenD = u.d ? lc(u.d.t) : '', nd = [], sp = [];
    nd.push({ t: 'p', s: `• Hoạt động khám phá: HS thực hiện hoạt động khám phá${tenD ? ' về ' + tenD : ''} trong SGK Toán ${G.L} (Kết nối tri thức) theo các câu hỏi gợi mở của GV:` });
    [u.k.length ? `Quan sát, tính toán trong hoạt động khám phá; nêu nhận xét và phát biểu ${/=|\\frac|\^/.test(u.k[0]) ? 'công thức / tính chất' : 'khái niệm, tính chất'} rút ra được.` : 'Quan sát hoạt động trong SGK, nêu nhận xét và kiến thức rút ra được.',
      u.ex ? `Để giải Ví dụ ${i + 1} cần dùng kiến thức nào vừa rút ra? Bước đầu tiên cần xác định gì?` : 'Kiến thức vừa học dùng để giải loại bài toán nào?'].forEach(x => nd.push({ t: 'li', s: x }));
    if (u.k.length) { nd.push({ t: 'p', s: '• Kiến thức trọng tâm (GV chốt, HS ghi vở):' }); u.k.forEach(k => nd.push({ t: 'box', s: k })); }
    else if (u.ex) nd.push({ t: 'p', s: `• Phương pháp giải (GV cùng HS rút ra từ Ví dụ ${i + 1}, ghi thành các bước vào khung kiến thức).` });
    if (u.ex) nd.push({ t: 'p', s: '• Ví dụ (GV hướng dẫn mẫu):' }, { t: 'q', it: u.ex, lab: `Ví dụ ${i + 1}.` });
    if (u.lt) nd.push({ t: 'p', s: '• Luyện tập tại lớp (HS tự làm):' }, { t: 'q', it: u.lt, lab: `Luyện tập ${i + 1}.` });
    sp.push({ t: 'p', s: u.k.length ? 'Kiến thức HS phát biểu được:' : `Câu trả lời các câu hỏi gợi mở; các bước giải${tenD ? ' dạng ' + tenD : ''} HS rút ra được (theo lời giải Ví dụ ${i + 1}).` }); u.k.forEach(k => sp.push({ t: 'box', s: k }));
    if (u.ex) sp.push({ t: 'p', s: `Lời giải Ví dụ ${i + 1}:` }, { t: 'sol', it: u.ex });
    if (u.lt) sp.push({ t: 'p', s: `Đáp án Luyện tập ${i + 1}:` }, { t: 'sol', it: u.lt });
    acts.push({ h: `Hoạt động 2.${i + 1}: Hình thành kiến thức${tenD ? ' – ' + tenD : ''} (${tUnit} phút)`, mt: u.mt || (G.X.nb.concat(G.X.th))[i] || 'Hình thành kiến thức mới của bài học và vận dụng vào bài tập cơ bản.', nd, sp,
      st: [step(`GV chiếu hoạt động khám phá, nêu câu hỏi gợi mở${G.nls && i === 0 ? ', chiếu mô phỏng GeoGebra (NLS 1.1, 3.1)' : ''}; giao ${u.ex ? `Ví dụ ${i + 1}` : 'nhiệm vụ'}${u.lt ? ` và Luyện tập ${i + 1}` : ''}.`, 'HS đọc SGK, nhận nhiệm vụ.'),
        step('GV theo dõi, gợi ý HS gặp khó khăn (đặt câu hỏi phụ, nhắc kiến thức cũ).', `HS làm việc cá nhân rồi trao đổi nhóm đôi, rút ra kiến thức${u.ex ? `; giải Ví dụ ${i + 1} vào vở` : ''}.`),
        step(`GV gọi 1 HS phát biểu kiến thức${u.ex ? `, 1 HS lên bảng trình bày Ví dụ ${i + 1}` : ''}.`, 'HS trình bày; HS khác nhận xét, bổ sung.'),
        step(`GV chốt kiến thức trọng tâm (khung), nhấn mạnh lỗi sai hay gặp${u.lt ? `; HS làm Luyện tập ${i + 1} tại chỗ, GV chữa nhanh` : ''}.`, `HS ghi kiến thức vào vở${u.lt ? `, làm Luyện tập ${i + 1}` : ''}.`)] });
  });
  if (G.ex.length) acts.push({ h: `Hoạt động 2.${U.length + 1}: Ví dụ tổng hợp (${tEx} phút)`, mt: 'Vận dụng kiến thức vừa học vào các dạng toán cơ bản của bài.',
    nd: G.ex.map((e, i) => ({ t: 'q', it: e, lab: `Ví dụ ${i + 1}.` })), sp: G.ex.flatMap(e => [{ t: 'sol', it: e }]),
    st: [step('GV chiếu ví dụ, yêu cầu HS nêu hướng giải.', 'HS suy nghĩ, nêu hướng giải.'), step('GV hướng dẫn, gọi HS lên bảng.', 'HS giải ví dụ vào vở, 1 HS lên bảng.'), step('GV tổ chức nhận xét bài trên bảng.', 'HS nhận xét, sửa lỗi.'), step('GV chốt phương pháp giải từng dạng.', 'HS ghi phương pháp.')] });
  if (G.lt.length) acts.push({ h: `Hoạt động 3: Luyện tập (${tLT} phút)`, mt: 'Củng cố, rèn kĩ năng giải các dạng toán của bài.',
    nd: [{ t: 'p', s: G.pht ? 'HS hoàn thành Phiếu học tập số 1 (Phụ lục):' : 'HS giải các bài tập sau:' }].concat(G.lt.map((e, i) => ({ t: 'q', it: e, lab: `Câu ${i + 1}.` }))),
    sp: G.lt.map(e => ({ t: 'sol', it: e })),
    st: [step(`GV chia lớp thành nhóm 4 HS, phát phiếu học tập${G.nls ? '; HS nộp đáp án qua nền tảng học tập số (NLS 2.1)' : ''}.`, 'HS nhận nhiệm vụ.'), step('GV quan sát, hỗ trợ các nhóm.', 'HS làm cá nhân, sau đó thống nhất trong nhóm.'), step('GV gọi đại diện nhóm báo cáo.', 'Đại diện nhóm trình bày; các nhóm khác nhận xét.'), step('GV nhận xét, chốt đáp án, đánh giá theo nhóm.', 'HS tự sửa bài.')] });
  if (G.vd.length) acts.push({ h: `Hoạt động 4: Vận dụng (${tVD} phút)`, mt: G.X.vd[0] || 'Vận dụng kiến thức giải quyết bài toán thực tiễn.',
    nd: G.vd.map((e, i) => ({ t: 'q', it: e, lab: `Bài ${i + 1}.` })), sp: G.vd.map(e => ({ t: 'sol', it: e })),
    st: [step('GV giao bài toán vận dụng (làm trên lớp hoặc về nhà theo nhóm).', 'HS nhận nhiệm vụ.'), step(`GV hướng dẫn cách mô hình hoá bài toán${G.ai ? '; cho phép HS dùng công cụ AI được nhà trường cho phép để kiểm tra lại kết quả và nhận xét lời giải của AI' : ''}.`, 'HS thực hiện, ghi lại các bước giải.'), step('GV tổ chức báo cáo ở đầu tiết sau hoặc trên nền tảng số.', 'HS báo cáo sản phẩm.'), step('GV nhận xét, đánh giá, tuyên dương.', 'HS hoàn thiện bài.')] });
  if (G.kt.length) acts.push({ h: `Củng cố – kiểm tra nhanh (${tKt} phút)`, mt: 'Kiểm tra mức độ đạt yêu cầu cần đạt của HS sau bài học.',
    nd: [{ t: 'p', s: 'HS làm nhanh các câu hỏi kiểm tra (Phụ lục).' }], sp: [{ t: 'p', s: 'Đáp án: ' + G.kt.map((e, i) => `${i + 1}${e.key}`).join(', ') + '.' }],
    st: [step('GV chiếu 5 câu hỏi trắc nghiệm.', 'HS trả lời cá nhân.'), step('GV quan sát.', 'HS làm trong 5 phút.'), step('GV công bố đáp án.', 'HS tự chấm, báo cáo số câu đúng.'), step('GV giao BTVN, dặn dò.', 'HS ghi BTVN.')] });
  // gán tiết
  let tAcc = 0, tietCur = 0;
  acts.forEach(a => { const m = +((a.h.match(/\((\d+) phút\)/) || [0, 0])[1]); a.m = m; a.t0 = tAcc; const tNow = Math.floor(tAcc / 45) + 1; if (tNow !== tietCur && tNow <= G.tiet) { tietCur = tNow; a.tiet = tNow; } tAcc += m; });
  const nm4 = ['Chuyển giao nhiệm vụ', 'Thực hiện nhiệm vụ', 'Báo cáo, thảo luận', 'Kết luận, nhận định'];
  const pushAct = (a, out) => {
    out.push({ t: 'h2', s: a.h }); out.push({ t: 'p', lb: 'a) Mục tiêu:', s: a.mt });
    if (G.cot === '4muc') {
      out.push({ t: 'p', lb: 'b) Nội dung:', s: '', kn: true }, ...a.nd);
      out.push({ t: 'p', lb: 'c) Sản phẩm:', s: '', kn: true }, ...a.sp);
      out.push({ t: 'p', lb: 'd) Tổ chức thực hiện:', s: '', kn: true });
      nm4.forEach((n, i) => out.push({ t: 'li', s: `Bước ${i + 1} – ${n}: ${a.st[i].gv} ${a.st[i].hs}` }));
    } else {
      out.push({ t: 'p', lb: 'b) Nội dung:', s: '', kn: true }, ...a.nd);
      out.push({ t: 'p', lb: 'c) Sản phẩm:', s: 'như cột Sản phẩm dự kiến.' });
      out.push({ t: 'p', lb: 'd) Tổ chức thực hiện:', s: '', kn: true });
      if (G.cot === '2cot') out.push(Object.assign({ t: 'tbl', head: ['Hoạt động của GV và HS', 'Sản phẩm dự kiến'], w: [.5, .5] },
        gaRows(a.st.map((x, i) => [[{ t: 'h3', s: `Bước ${i + 1}: ${nm4[i]}` }, { t: 'li', s: 'GV: ' + x.gv.replace(/^GV\s+/, '') }, { t: 'li', s: 'HS: ' + x.hs.replace(/^HS\s+/, '') }]]), a.sp)));
      else out.push(Object.assign({ t: 'tbl', head: ['Hoạt động của GV', 'Hoạt động của HS', 'Sản phẩm dự kiến'], w: [.32, .3, .38] },
        gaRows(a.st.map((x, i) => [[{ t: 'h3', s: `Bước ${i + 1}: ${nm4[i]}` }, { t: 'p', s: x.gv }], [{ t: 'h3', s: `Bước ${i + 1}` }, { t: 'p', s: x.hs }]]), a.sp)));
    }
  };
  if (G.kieu === 'tiet' && G.tiet > 1) {
    // Bản 195 – TÁCH TỪNG TIẾT: mỗi tiết là một kế hoạch trọn vẹn (mục tiêu của tiết, tiến trình gọn trong 45 phút,
    // tiết sau mở đầu bằng kiểm tra bài cũ, cuối mỗi tiết có củng cố – hướng dẫn về nhà, điều chỉnh sau tiết dạy)
    const grp = Array.from({ length: G.tiet }, () => []);
    acts.forEach(a => grp[Math.min(G.tiet - 1, Math.floor((a.t0 + a.m / 2) / 45))].push(a));
    for (let t = 0; t < G.tiet; t++) if (!grp[t].length) grp[t].push({ h: 'Luyện tập tổng hợp (37 phút)', m: 37, mt: 'Củng cố, rèn kĩ năng giải các dạng toán của bài.',
      nd: [{ t: 'p', s: `HS làm các bài tập cuối ${G.ten} trong SGK Toán ${G.L} (Kết nối tri thức) và bài tập GV giao thêm theo từng dạng.` }], sp: [{ t: 'p', s: 'Lời giải của HS; các lỗi sai thường gặp được GV chữa trên bảng.' }],
      st: [step('GV giao bài tập theo dạng, chia nhóm.', 'HS nhận nhiệm vụ.'), step('GV theo dõi, hỗ trợ.', 'HS làm cá nhân rồi thống nhất trong nhóm.'), step('GV gọi đại diện nhóm trình bày.', 'HS báo cáo, nhận xét chéo.'), step('GV chữa, chốt phương pháp từng dạng.', 'HS ghi phương pháp, sửa bài.')] });
    const kienThuc = g => { const r = []; g.forEach(a => a.nd.forEach(x => { if (x.t === 'box' && r.length < 2) r.push(x.s); })); return r; };
    const tenHD = g => g.map(a => a.h.replace(/\s*\(\d+ phút\)\s*$/, '').replace(/^Hoạt động [\d.]+:\s*/, '')).join('; ');
    const head = bs.slice(0, iI), nangLuc = bs.slice(iNL, iIII);
    const out = [];
    for (let t = 0; t < G.tiet; t++) {
      const g = grp[t], kt = t > 0 ? 5 : 0, dd = 3, fit = 45 - kt - dd, tong = g.reduce((s2, a) => s2 + (a.m || 0), 0) || 1;
      let du = fit; const mins = g.map((a, i) => { const v = i === g.length - 1 ? du : Math.max(3, Math.round((a.m || 0) * fit / tong)); du -= v; return v; });
      if (t > 0) out.push({ t: 'pb' });
      head.forEach(x => out.push(x.t === 'sub' && /^Thời gian thực hiện/.test(x.s) ? { t: 'sub', s: `Tiết ${t + 1}/${G.tiet} · Thời gian thực hiện: 1 tiết (45 phút)` } : x));
      out.push({ t: 'h1', s: 'I. Mục tiêu' }, { t: 'h3', s: '1. Về kiến thức' });
      const mts = [...new Set(g.map(a => a.mt).filter(Boolean))]; (mts.length ? mts : ['Củng cố kiến thức của bài.']).forEach(x => out.push({ t: 'li', s: x }));
      nangLuc.forEach(x => out.push(x));
      out.push({ t: 'h1', s: 'III. Tiến trình dạy học' });
      if (t > 0) { const kp = kienThuc(grp[t - 1]);
        pushAct({ h: 'Kiểm tra bài cũ – khởi động (5 phút)', mt: 'Nhắc lại kiến thức tiết trước, kết nối với nội dung tiết này.',
          nd: [{ t: 'p', s: 'GV gọi 1–2 HS trả lời câu hỏi:' }, { t: 'li', s: kp.length ? 'Phát biểu lại kiến thức trọng tâm đã học ở tiết trước:' : `Nêu lại kiến thức trọng tâm của tiết trước (${tenHD(grp[t - 1])}).` }].concat(kp.map(k => ({ t: 'box', s: k }))),
          sp: [{ t: 'p', s: 'Câu trả lời của HS; GV nhận xét, cho điểm đánh giá thường xuyên.' }],
          st: [step('GV nêu câu hỏi kiểm tra bài cũ.', 'HS nghe câu hỏi.'), step('GV gọi HS lên bảng.', 'HS trả lời, trình bày.'), step('GV mời HS khác nhận xét.', 'HS nhận xét, bổ sung.'), step('GV đánh giá, dẫn dắt vào nội dung tiết mới.', 'HS ghi tên mục bài học.')] }, out); }
      g.forEach((a, i) => pushAct(Object.assign({}, a, { h: a.h.replace(/\(\d+ phút\)\s*$/, `(${mins[i]} phút)`) }), out));
      const sau = grp[t + 1];
      pushAct({ h: 'Củng cố – Hướng dẫn về nhà (3 phút)', mt: 'Hệ thống lại kiến thức của tiết, giao nhiệm vụ học tập ở nhà.',
        nd: [{ t: 'li', s: `Củng cố: HS nêu lại nội dung chính của tiết (${tenHD(g)}).` }, { t: 'li', s: `Về nhà: học thuộc kiến thức trọng tâm; làm các bài tập tương ứng trong SGK và SBT Toán ${G.L}.` },
          { t: 'li', s: sau ? `Chuẩn bị tiết sau: đọc trước nội dung ${tenHD(sau)}.` : 'Chuẩn bị bài học tiếp theo trong SGK.' }],
        sp: [{ t: 'p', s: 'HS ghi nhiệm vụ về nhà.' }],
        st: [step('GV hỏi nhanh nội dung chính của tiết.', 'HS trả lời.'), step('GV giao bài tập về nhà.', 'HS ghi bài tập.'), step('GV giải đáp thắc mắc.', 'HS hỏi điều chưa rõ.'), step('GV nhận xét giờ học.', 'HS lắng nghe.')] }, out);
      if (G.dc) out.push({ t: 'h1', s: 'IV. Điều chỉnh sau tiết dạy (nếu có)' }, { t: 'lines', n: 3 });
    }
    bs.length = 0; out.forEach(x => bs.push(x));
  } else {
    acts.forEach(a => { if (a.tiet && G.tiet > 1) bs.push({ t: 'p', s: `TIẾT ${a.tiet}`, b: true, c: true, kn: true, pbb: a.tiet > 1 }); pushAct(a, bs); });   // bản 238: hết tiết sang trang mới
  }
  // IV. PHỤ LỤC, V. ĐIỀU CHỈNH
  if ((G.pht && G.lt.length) || G.kt.length) {
    bs.push({ t: 'h1', s: G.kieu === 'tiet' && G.tiet > 1 ? 'Phụ lục (dùng chung cho các tiết)' : 'IV. Phụ lục', pbb: true });
    if (G.pht && G.lt.length) { bs.push({ t: 'h2', s: 'PHIẾU HỌC TẬP SỐ 1' }, { t: 'p', s: 'Nhóm: ……… Thành viên: …………………………………………………', i: true }); G.lt.forEach((e, i) => { bs.push({ t: 'q', it: e, lab: `Câu ${i + 1}.` }); }); }
    if (G.kt.length) { bs.push({ t: 'h2', s: 'CÂU HỎI KIỂM TRA NHANH' }); G.kt.forEach((e, i) => bs.push({ t: 'q', it: e, lab: `Câu ${i + 1}.` })); bs.push({ t: 'p', s: 'Đáp án: ' + G.kt.map((e, i) => `${i + 1}${e.key}`).join(', ') + '.', b: true }); }
  }
  if (G.dc && !(G.kieu === 'tiet' && G.tiet > 1)) { bs.push({ t: 'h1', s: `${(G.pht && G.lt.length) || G.kt.length ? 'V' : 'IV'}. Điều chỉnh sau bài dạy (nếu có)` }, { t: 'lines', n: 4 }); }
  return bs;
}
$('#glop').addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (b && b.dataset.gl !== GS.L) setGA(b.dataset.gl); });
$('#gcot').addEventListener('click', e => { const b = e.target.closest('[data-gc]'); if (!b) return; GS.cot = b.dataset.gc; store.set('ga_cot', GS.cot); $$('#gcot .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); if (GS.out) { GS.out.cot = GS.cot; renderGA(); } });
$('#gto').addEventListener('change', e => store.set('ga_to', e.target.value));
$('#gkieu').addEventListener('click', e => { const b = e.target.closest('[data-gk]'); if (!b) return; GS.kieu = b.dataset.gk; $$('#gkieu .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); if (GS.out) { GS.out.kieu = GS.kieu; renderGA(); } });
async function renderGA() {
  const P = $('#gapaper'); P.innerHTML = blocksHTML(gaBlocks(GS.out));
  if (window.MathJax && MathJax.typesetPromise) { try { await MathJax.startup.promise; await MathJax.typesetPromise([P]); } catch (e) {} }
}
$('#gagen').addEventListener('click', async () => {
  if (!$('#gbai').value) { toast('Thầy cô chọn bài cần soạn trước nhé.'); return; } GS.out = gaModel(); const G = GS.out; histPend('ga', [G.mo, ...G.ex, ...G.lt, ...G.vd, ...G.kt].filter(Boolean).map(i => i.x.q));
  $('#ganote').textContent = `${G.ten}: ${G.X.lt.length} đơn vị kiến thức, ${G.ex.length} ví dụ, ${G.lt.length} câu luyện tập, ${G.vd.length} câu vận dụng${G.kt.length ? ', 5 câu kiểm tra nhanh' : ''}.`;
  $('#gaprev').hidden = false; await renderGA(); $('#gaprev').scrollIntoView({ behavior: 'smooth' });
  window.DUNGTHU && window.DUNGTHU.used('Soạn giáo án: ' + (G.ten || ''));
});
const gaName = () => `Giao_an_${slug(GS.out.ten)}_Toan${GS.L}${GS.out.kieu === 'tiet' && GS.out.tiet > 1 ? '_tach_' + GS.out.tiet + '_tiet' : ''}`;
const gaPlain = () => ($('#g_ban') ? !$('#g_ban').checked : false);
$('#gapdf').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!GS.out) return; await saveFile(gaName() + '.pdf', await pdfFromHTML(blocksHTML(gaBlocks(GS.out)), { plain: gaPlain() })); }));
$('#gazip').addEventListener('click', e => withBusy(e.currentTarget, async () => {
  if (!needDocx() || !window.JSZip || !GS.out) return; const z = new JSZip();
  z.file('Word/' + gaName() + '.docx', await blocksToFile(gaBlocks(GS.out), { plain: gaPlain() }));
  z.file('PDF/' + gaName() + '.pdf', await pdfFromHTML(blocksHTML(gaBlocks(GS.out)), { plain: gaPlain() }));
  await saveFile(gaName() + '_Word_PDF.zip', await z.generateAsync({ type: 'blob' }));
}));
$('#gaword').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!needDocx() || !GS.out) return; await saveFile(`Giao_an_${slug(GS.out.ten)}_Toan${GS.L}.docx`, await blocksToFile(gaBlocks(GS.out), { plain: $('#g_ban') ? !$('#g_ban').checked : false })); }));


/* =====================================================================
   BẢN 148 – "📝 THÀNH ĐỀ ONLINE": biến câu hỏi đang xem (đề theo ma trận / phiếu lý thuyết + BTVN / chuyên đề)
   thành đề online lưu trên máy chủ (Apps Script, file Drive) → link ngắn toanthayphung.vn/app/lam/#MÃ cho học sinh,
   link riêng xem kết quả cho người tạo. Học sinh làm trên điện thoại, nộp bài là có điểm, đáp án, lời giải từng bước.
   ===================================================================== */
const API_ONL = 'https://script.google.com/macros/s/AKfycbzHEm_9kknwIUnZmxkwsy8iRltVT3ZY3H-Yv4_N49uKr5C8HTpEDzxEk_n7sHjPKK_U/exec';
const PHAN_ONL = { TN: 'PHẦN I. Trắc nghiệm nhiều phương án', DS: 'PHẦN II. Trắc nghiệm đúng – sai', TLN: 'PHẦN III. Trả lời ngắn', TL: 'PHẦN IV. Tự luận' };
function itemOnl(it) {
  const q = it.x.q, l = it.l || it.x.l || q.loai, o = { l, nd: q.nd || '', lg: q.lg || '', da: q.da || '', ma: q.ma || '' };
  if (l === 'TN') { const perm = (it.perm && it.perm.length === 4) ? it.perm : [0, 1, 2, 3]; o.op = perm.map(p => (q.op || [])[p]); o.da = 'ABCD'[perm.indexOf(daIdx(q))] || q.da; }
  else if (l === 'DS') { o.op = (q.op || []).slice(0, 4); o.da = String(q.da || '').slice(0, 4); }
  if (q.img) { const s = himgSrc(q.img); if (s) o.img = s; }
  if (q.md) o.md = q.md;
  return o;
}
function gomKhoi(bs) {                                      // khối (title/h1/h2/q…) → danh sách mục đề online (bỏ tiêu đề không có câu)
  const out = []; let p1 = null, p2 = null;
  bs.forEach(b => {
    if (b.t === 'h1') { p1 = { h: 1, s: String(b.s) }; p2 = null; }
    else if (b.t === 'h2') { p2 = { h: 2, s: String(b.s) }; out.dg = ''; }
    else if (b.t === 'q' && b.it) { const dg = p2 ? p2.s : (out.dg || ''); if (p2) out.dg = dg.replace(/^(Dạng\s*\d+\.|\d+\.\d+\.)\s*/, ''); if (p1) { out.push(p1); p1 = null; } if (p2) { out.push(p2); p2 = null; } const o = itemOnl(b.it); if (out.dg) o.dg = out.dg; out.push(o); }
  });
  return out;
}
function deDangXem(v) {
  if (v === 'xuat') {
    const g = XS && XS.gen; if (!g || !g.vars || !g.vars.length) return null;
    const ver = g.vars[XS.ma || 0] || g.vars[0], items = [];
    ['TN', 'DS', 'TLN', 'TL'].forEach(l => { const a = ver.parts[l] || []; if (!a.length) return; items.push({ h: 1, s: PHAN_ONL[l] }); a.forEach(it => items.push(itemOnl(Object.assign({ l }, it)))); });
    return { t: (xi('ten') || 'Đề kiểm tra').trim() + (g.vars.length > 1 ? ' – mã ' + ver.ma : ''), L: 'Toán ' + XS.L, tg: +($('#xtg') || {}).value || 0, items };
  }
  if (v === 'lt') {
    if (!LS || !LS.out) return null; const base = LS.tab.replace(/[dg]$/, '');
    const k = LT_KIND[base] ? base : 'bt', ten = { lt: 'Phiếu lý thuyết – ví dụ', mr: 'Dạy mở rộng', bt: 'Bài tập về nhà' }[k] || '';
    return { t: `${ten}: ${LS.out.title}`, L: 'Toán ' + LS.out.L, tg: 0, items: gomKhoi(LT_KIND[k][1](LS.out)) };
  }
  if (v === 'up') {                                          // bản 305: đề Word thầy cô tải lên → đề online (hình chèn ⟦H:mã⟧ gửi kèm từng câu)
    if (!UP || !UP.qs || !UP.qs.length) return null; const items = [];
    LOAI.forEach(l => { const a = UP.qs.filter(q => q.loai === l); if (!a.length) return; items.push({ h: 1, s: PHAN_ONL[l] });
      a.forEach(q => { const o = itemOnl({ x: { q, l }, l }), hm = {}; (q.nd + '|' + (q.op || []).join('|') + '|' + (q.lg || '')).replace(/⟦H:([\w-]+)⟧/g, (m, id) => { const s = himgSrc(id); if (s) hm[id] = s; return m; });
        if (Object.keys(hm).length) o.hm = hm; items.push(o); }); });
    return { t: ($('#upten') && $('#upten').value.trim()) || UP.ten || 'Đề kiểm tra', L: 'Toán ' + (($('#uplop') || {}).value || ''), tg: +(($('#uptg') || {}).value) || 0, items };
  }
  if (v === 'cd') { if (!CS || !CS.out) return null;
    if (CDO.tg || CDO.sua) return { t: (CDO.tg ? `Kiểm tra ${CDO.tg} phút: ` : 'Đề: ') + CS.out.title, L: cdTen(CS.out.L), tg: CDO.tg, items: cdChonTheoMx() };
    return { t: 'Đề cương: ' + CS.out.title, L: cdTen(CS.out.L), tg: 0, items: gomKhoi(CD_KIND.cd[1](CS.out)) }; }
  return null;
}
const DSONL = () => { const a = store.get('deonl', []); return Array.isArray(a) ? a : []; };
function onlCss() {
  if (document.getElementById('onlcss')) return; const st = document.createElement('style'); st.id = 'onlcss';
  st.textContent = `.btn.onl{background:linear-gradient(180deg,#1d3474,#0b1f3a);color:#fff;border-color:#0b1f3a}
.onl-ov{position:fixed;inset:0;z-index:9990;background:rgba(6,16,40,.72);display:flex;align-items:center;justify-content:center;padding:14px}
.onl-md{width:100%;max-width:560px;max-height:92vh;overflow:auto;background:#fffdf6;color:#0E2452;border-radius:18px;border:2px solid #C9A227;box-shadow:0 0 0 5px rgba(14,36,82,.9),0 24px 60px rgba(0,0,0,.45);padding:20px;font:15px/1.5 "Be Vietnam Pro",system-ui,sans-serif}
.onl-md h3{margin:0 0 6px;font-size:18px;text-align:center}.onl-md .s{color:#6b5a1e;font-size:13.5px;text-align:center;margin:0 0 12px}
.onl-md label{display:block;font-weight:800;margin:10px 0 4px}.onl-md input{width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #c9b46a;border-radius:10px;font:600 14px "Be Vietnam Pro",sans-serif;background:#fff}
.onl-md .r{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.onl-md .r .btn{flex:1;min-width:120px;justify-content:center}
.onl-md .ls{margin-top:14px;border-top:1px dashed #d9c98f;padding-top:10px;font-size:13.5px}.onl-md .ls div{display:flex;gap:8px;justify-content:space-between;padding:5px 0;border-bottom:1px solid #f0e8cc}
.onl-md .ls a{white-space:nowrap}.onl-md .ls .lk{display:flex;flex-wrap:wrap;gap:4px 6px;align-items:center;justify-content:flex-end}
.onl-md .cpm{border:1.5px solid #C9A227;background:#fff8dc;color:#0E2452;border-radius:999px;padding:2px 9px;font:700 12px "Be Vietnam Pro",sans-serif;cursor:pointer;white-space:nowrap}
.onl-md .cpm.dachep,.onl-md .btn.dachep{background:#1b7a3d!important;color:#fff!important;border-color:#1b7a3d!important}.onl-md .x{display:block;margin:14px auto 0}
.onl-sel{width:auto!important;max-width:220px;flex:0 0 auto;padding:9px 10px;border:1.5px solid #c9b46a;border-radius:10px;font:700 14px "Be Vietnam Pro",sans-serif;background:#fffdf6;color:#0E2452}
.onl-mx{border-collapse:collapse;width:100%;font-size:14px}.onl-mx th{background:#0E2452;color:#F1D27A;padding:6px 8px}.onl-mx td{border:1px solid #e6dcc2;padding:5px 6px;text-align:center;white-space:nowrap}
.onl-mx td:first-child{text-align:left}.onl-mx input{width:58px!important;padding:6px!important;text-align:center}.onl-mx small{color:#8a7a45;margin-left:3px}
.onl-ch label{display:flex!important;gap:8px;align-items:flex-start;font-weight:500!important;margin:6px 0!important;padding:8px 10px;border:1.5px solid #e6dcc2;border-radius:10px;background:#fff;cursor:pointer}
.onl-ch input{width:auto!important;margin-top:4px}.onl-vip{margin-top:12px;padding:10px 12px;border-radius:12px;background:linear-gradient(180deg,#fff8dc,#fbefc4);border:1.5px solid #C9A227;font-size:13.5px}`;
  document.head.appendChild(st);
}
function onlModal(html) {
  onlCss(); onlClose(); const ov = document.createElement('div'); ov.className = 'onl-ov'; ov.id = 'onlov';
  ov.innerHTML = `<div class="onl-md" role="dialog" aria-modal="true">${html}</div>`;
  // bản 312: chỉ đóng khi NHẤN và THẢ đều ở nền tối, và không đang bôi đen chữ (trước đây bôi đen link rồi thả chuột ra ngoài là cửa sổ biến mất)
  let nhanNen = false;
  ov.addEventListener('pointerdown', e => { nhanNen = e.target === ov; }, true);
  ov.addEventListener('click', e => { if (e.target !== ov) return; const sel = String((window.getSelection && window.getSelection()) || '');
    if (!nhanNen || sel) { e.stopImmediatePropagation(); nhanNen = false; } }, true);
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-x]')) onlClose(); });
  document.body.appendChild(ov); return ov;
}
function onlClose() { const o = document.getElementById('onlov'); if (o) o.remove(); }
function dsDaTaoHTML() {          // bản 312: mỗi đề có nút 📋 chép nhanh link làm bài / link quản lý
  const a = DSONL(); if (!a.length) return '';
  const O = location.origin + '/app/lam/#';
  return `<div class="ls"><b>📋 Đề online đã tạo trên máy này</b>${a.slice(0, 30).map(x => `<div><span>${esc(x.t)} <small style="color:#888">(${esc(x.id)} · ${new Date(x.ts).toLocaleDateString('vi-VN')})</small></span><span class="lk"><a href="/app/lam/#${esc(x.id)}" target="_blank" rel="noopener">Làm bài</a><button type="button" class="cpm" data-cp="${esc(O + x.id)}" title="Chép link làm bài (gửi học sinh)">📋 Chép</button><a href="/app/lam/#${esc(x.id)}~${esc(x.k)}" target="_blank" rel="noopener">Quản lý & kết quả</a><button type="button" class="cpm" data-cp="${esc(O + x.id + '~' + x.k)}" title="Chép link quản lý (thầy cô giữ riêng)">📋 Chép</button></span></div>`).join('')}</div>`;
}
/* bản 312: chép link 1 chạm – không cần bôi đen (bôi đen rồi thả chuột ra ngoài làm cửa sổ tự đóng) */
async function onlChep(b, txt) {
  let ok = false;
  try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { }
  if (!ok) { const t = document.createElement('textarea'); t.value = txt; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    (b.closest('.onl-md') || document.body).appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e) { } t.remove(); }
  if (!ok) { prompt('Sao chép link:', txt); return; }
  if (!b.dataset.goc) b.dataset.goc = b.innerHTML;
  b.innerHTML = '✓ Đã chép'; b.classList.add('dachep'); clearTimeout(b._t);
  b._t = setTimeout(() => { b.innerHTML = b.dataset.goc; b.classList.remove('dachep'); }, 2000);
  try { toast('✓ Đã chép link – dán vào Zalo / tin nhắn để gửi', 2500); } catch (e) { }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-cp]'); if (b && (b.closest('.onl-md') || b.closest('#onlgv'))) { e.preventDefault(); e.stopPropagation(); onlChep(b, b.dataset.cp); } }, true);
/* ===== BẢN 152: ĐỀ ONLINE CHO GIÁO VIÊN – thời gian + ma trận cho Chuyên đề, Gmail nhận kết quả, chế độ đáp án, câu tương tự (thành viên) ===== */
const ONL_TG = [15, 30, 45, 50, 90];
const ONL_PHUT = { TN: [1, 1.5, 2.5, 3.5], DS: [4, 5, 6, 7], TLN: [2, 3, 4, 6], TL: [4, 6, 9, 12] };      // phút ước tính / câu theo mức độ
const ONL_TL_LOAI = { TN: 12, DS: 3, TLN: 5, TL: 3 };                                                 // tỉ trọng loại câu khi đủ câu
const ONL_TL_MD = { cb: [.4, .4, .2, 0], kha: [.3, .4, .25, .05], gioi: [.15, .35, .35, .15] };
const CDO = { tg: 0, mx: null, sua: false, out: null };
function cdPhang() {                                         // mọi câu của chuyên đề đang xem, kèm tên dạng
  if (!CS.out) return [];
  return CS.out.bais.flatMap(b => b.ds.flatMap(d => d.items.map(e => ({ e, dg: d.t, md: e.x.q.md || 'TH', l: e.l || e.x.q.loai }))));
}
function cdCoSan() { const a = {}; MDS.forEach(m => { a[m] = {}; LOAI.forEach(l => a[m][l] = 0); }); cdPhang().forEach(x => { if (a[x.md] && a[x.md][x.l] != null) a[x.md][x.l]++; }); return a; }
function onlPhut(mx) { let t = 0; MDS.forEach((m, i) => LOAI.forEach(l => { t += (+((mx[m] || {})[l]) || 0) * ONL_PHUT[l][i]; })); return Math.round(t); }
function onlTong(mx) { let t = 0; MDS.forEach(m => LOAI.forEach(l => { t += +((mx[m] || {})[l]) || 0; })); return t; }
function cdMacDinh(tg) {                                     // ma trận mặc định theo thời gian + trình độ, không vượt số câu có sẵn
  const av = cdCoSan(), mx = {}; MDS.forEach(m => { mx[m] = {}; LOAI.forEach(l => mx[m][l] = 0); });
  if (!tg) { MDS.forEach(m => LOAI.forEach(l => mx[m][l] = av[m][l])); return mx; }
  const fm = ONL_TL_MD[CS.lv] || ONL_TL_MD.kha, coL = LOAI.filter(l => MDS.some(m => av[m][l]));
  const sL = coL.reduce((s, l) => s + ONL_TL_LOAI[l], 0) || 1, want = {};
  MDS.forEach((m, i) => coL.forEach(l => { want[m + l] = (fm[i] || .01) * ONL_TL_LOAI[l] / sL; }));
  let con = tg * 0.9;
  for (let guard = 0; guard < 300; guard++) {
    let best = null, bs = Infinity;
    MDS.forEach((m, i) => coL.forEach(l => {
      if (mx[m][l] >= av[m][l] || ONL_PHUT[l][i] > con || !(want[m + l] > 0)) return;
      const sc = (mx[m][l] + 1) / want[m + l]; if (sc < bs) { bs = sc; best = [m, l, i]; }
    }));
    if (!best) break; mx[best[0]][best[1]]++; con -= ONL_PHUT[best[1]][best[2]];
  }
  if (!onlTong(mx)) MDS.forEach((m, i) => coL.forEach(l => { if (!onlTong(mx) && av[m][l] && fm[i]) mx[m][l] = 1; }));
  return mx;
}
function cdOnlMx() {                                          // ma trận đang dùng (tự làm lại khi tạo chuyên đề mới)
  if (CDO.out !== CS.out || !CDO.mx) { CDO.out = CS.out; CDO.sua = false; CDO.mx = cdMacDinh(CDO.tg); }
  return CDO.mx;
}
function cdChonTheoMx() {                                     // lấy câu theo ma trận, rải đều các dạng
  const mx = cdOnlMx(), P = cdPhang(), out = [];
  LOAI.forEach(l => { const phan = [];
    MDS.forEach(m => { let n = +mx[m][l] || 0; if (!n) return;
      const nh = {}; P.filter(x => x.l === l && x.md === m).forEach(x => (nh[x.dg] = nh[x.dg] || []).push(x));
      const ks = Object.keys(nh); let i = 0;
      while (n > 0 && ks.some(k => nh[k].length)) { const k = ks[i++ % ks.length]; if (nh[k].length) { phan.push(nh[k].shift()); n--; } }
    });
    if (phan.length) { out.push({ h: 1, s: PHAN_ONL[l] }); phan.forEach(x => { const o = itemOnl(x.e); o.dg = x.dg; out.push(o); }); }
  });
  return out;
}
function cdMxModal() {
  if (!CS.out) { toast('Thầy cô bấm Tạo đề cương trước.'); return; }
  const av = cdCoSan(), mx = cdOnlMx(), coL = LOAI.filter(l => MDS.some(m => av[m][l]));
  const ve = () => {
    const tg = CDO.tg, ph = onlPhut(CDO.mx), tong = onlTong(CDO.mx);
    return `<h3>📊 MA TRẬN ĐỀ ONLINE</h3><p class="s">${esc(CS.out.title)} · ${tg ? `Kiểm tra <b>${tg} phút</b>` : 'Không giới hạn thời gian'} · ${CDO.sua ? 'ma trận thầy cô sửa' : 'ma trận mặc định'}</p>
    <div style="overflow-x:auto"><table class="onl-mx"><tr><th>Mức độ</th>${coL.map(l => `<th>${TEN_LOAI[l]}</th>`).join('')}<th>Cộng</th></tr>
    ${MDS.map(m => `<tr><td><b>${TEN_MD[m]}</b></td>${coL.map(l => `<td><input type="number" min="0" max="${av[m][l]}" value="${CDO.mx[m][l] || 0}" data-om="${m}|${l}" ${av[m][l] ? '' : 'disabled'}><small>/${av[m][l]}</small></td>`).join('')}<td><b>${coL.reduce((s, l) => s + (+CDO.mx[m][l] || 0), 0)}</b></td></tr>`).join('')}
    <tr><td><b>Cộng</b></td>${coL.map(l => `<td><b>${MDS.reduce((s, m) => s + (+CDO.mx[m][l] || 0), 0)}</b></td>`).join('')}<td><b>${tong}</b></td></tr></table></div>
    <p class="s" style="text-align:left;margin-top:10px">Tổng <b>${tong}</b> câu · làm ước tính khoảng <b>${ph}</b> phút${tg && ph > tg ? ' <span style="color:#C00000">(dài hơn thời gian kiểm tra – thầy cô bớt câu nhé)</span>' : ''}. Số nhỏ sau dấu "/" là số câu có sẵn trong chuyên đề. Câu được lấy rải đều các dạng.</p>
    <div class="r"><button class="btn ghost" data-omd>↺ Về mặc định${tg ? ` ${tg} phút` : ''}</button><button class="btn gold" data-ok>✓ Dùng ma trận này</button></div>`;
  };
  const ov = onlModal(ve()), md = ov.querySelector('.onl-md');
  ov.addEventListener('change', e => { const x = e.target.closest('[data-om]'); if (!x) return; const [m, l] = x.dataset.om.split('|');
    CDO.mx[m][l] = Math.max(0, Math.min(av[m][l], Math.round(+x.value || 0))); CDO.sua = true; md.innerHTML = ve(); });
  ov.addEventListener('click', e => {
    if (e.target.closest('[data-omd]')) { CDO.mx = cdMacDinh(CDO.tg); CDO.sua = false; md.innerHTML = ve(); }
    if (e.target.closest('[data-ok]')) { if (!onlTong(CDO.mx)) { toast('Ma trận chưa có câu nào.'); return; } onlClose(); cdOnlNote(); }
  });
}
function cdOnlNote() { const n = $('#cdonlnote'); if (!n || !CS.out) return; const mx = cdOnlMx();
  n.textContent = CDO.tg || CDO.sua ? `Đề online: ${onlTong(mx)} câu${CDO.tg ? ` · ${CDO.tg} phút` : ''} (${CDO.sua ? 'ma trận đã sửa' : 'ma trận mặc định'})` : 'Đề online: cả phiếu, không giới hạn thời gian'; }
(function () {                                               // ô thời gian + nút Ma trận đề cạnh "Thành đề online" (Chuyên đề)
  const b = $('#cdonl'); if (!b || $('#cdtg')) return;
  b.insertAdjacentHTML('beforebegin', `<select id="cdtg" class="onl-sel" aria-label="Thời gian đề online" title="Thời gian làm đề online"><option value="0">⏱ Cả phiếu</option>${ONL_TG.map(t => `<option value="${t}">⏱ Kiểm tra ${t} phút</option>`).join('')}</select><button class="btn ghost" id="cdmtx" type="button" title="Xem / sửa ma trận đề online (mặc định theo thời gian)">📊 Ma trận đề</button>`);
  b.closest('.prevbar').insertAdjacentHTML('afterend', '<p class="hint noprint" id="cdonlnote" style="margin:6px 4px 0"></p>');
  $('#cdtg').addEventListener('change', e => { CDO.tg = +e.target.value || 0; CDO.mx = CS.out ? cdMacDinh(CDO.tg) : null; CDO.out = CS.out; CDO.sua = false; cdOnlNote(); });
  $('#cdmtx').addEventListener('click', cdMxModal);
  $('#cdgen').addEventListener('click', () => setTimeout(cdOnlNote, 50));
})();

/* ---------- câu tương tự từ kho (đề của thành viên) + tên dạng ---------- */
function onlL(v) { return v === 'xuat' ? XS && XS.L : v === 'lt' ? LS && LS.L : CS && CS.L; }
function onlKho(L) { const a = []; const s = new Set(); [typeof cdBank === 'function' ? cdBank(L) : [], BANKS[L] || []].forEach(B => (B || []).forEach(q => { if (q && q.ma && !s.has(q.ma)) { s.add(q.ma); a.push(q); } })); return a; }
function onlTenDang(L, q) { try { const n = dgName(L, q.ed); if (n && n !== 'Chưa xếp dạng') return n; } catch (e) {} return q.dang || ''; }
function onlBoSung(D, v, vip) {                              // gắn mức độ, tên dạng và (thành viên) 2 câu tương tự cho mỗi câu
  const L = onlL(v); if (!L) return D; const K = onlKho(L), byMa = {}, byGoc = {}, byEd = {};
  K.forEach(q => { byMa[q.ma] = q; if (q.goc) (byGoc[q.goc] = byGoc[q.goc] || []).push(q); if (q.ed) (byEd[q.ed] = byEd[q.ed] || []).push(q); });
  const daDung = new Set(D.items.filter(x => x.ma).map(x => x.ma));
  D.items.forEach(x => { if (!x.l || !x.ma) return; const q = byMa[x.ma]; if (!q) return;
    x.md = x.md || q.md || ''; x.dg = x.dg || onlTenDang(L, q);
    if (!vip) return;
    const cand = [], push = arr => (arr || []).forEach(y => { if (cand.length < 2 && y.ma !== q.ma && !daDung.has(y.ma) && (y.loai || y.l) === (q.loai || x.l) && y.nd && (y.da || y.loai === 'TL')) { cand.push(y); daDung.add(y.ma); } });
    push(byGoc[q.goc]); push((byEd[q.ed] || []).filter(y => y.md === q.md)); push(byEd[q.ed]);
    if (cand.length) x.sx = cand.map(y => { const o = itemOnl(mkIt(y)); delete o.sx; return o; });
  });
  return D;
}

/* ---------- Gmail của chính người gửi (không tốn lượt gửi của web) ---------- */
function gmailSoan(o) { const p = new URLSearchParams({ view: 'cm', fs: '1' }); ['to', 'cc', 'bcc'].forEach(k => { if (o[k]) p.set(k, o[k]); }); p.set('su', o.su || ''); p.set('body', o.body || ''); return 'https://mail.google.com/mail/?' + p.toString(); }
const laGmail = g => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(g || '').trim());
const laTVApp = () => { const t = store.get('tv', {}); return !!(t && t.tv && t.email && t.tk); };   // bản 157: phải đăng nhập Gmail + mật khẩu

async function taoOnline(v) {
  if (window.DUNGTHU && !window.DUNGTHU.allow()) return;
  const D = deDangXem(v);
  if (!D || !D.items.some(x => x.l)) { toast('Thầy cô bấm Tạo trước, rồi mới bấm "Thành đề online".'); return; }
  const n = D.items.filter(x => x.l).length, tv = store.get('tv', {}), vip = laTVApp();
  const gv0 = GV && GV.ten && GV.ten !== GV0.ten ? GV.ten : '', gm0 = store.get('onl_gvm', '') || (tv && tv.email) || '';
  const lops = vip ? await lpDsNhanh() : [], lop0 = store.get('onl_lop', '');
  const ov = onlModal(`<h3>📝 THIẾT LẬP ĐỀ ONLINE</h3><p class="s">${n} câu${v === 'cd' && !(CDO.tg || CDO.sua) ? ' · cả phiếu chuyên đề' : ''}</p>
    <label for="onlt">Tên đề</label><input id="onlt" maxlength="150" value="${esc(D.t)}">
    <div class="r" style="margin-top:0"><div style="flex:1;min-width:140px"><label for="onltg">Thời gian (phút, 0 = không giới hạn)</label><input id="onltg" type="number" min="0" max="300" value="${D.tg || 0}"></div>
      <div style="flex:2;min-width:180px"><label for="onlgvt">Giáo viên (hiện trên đề)</label><input id="onlgvt" maxlength="80" value="${esc(gv0)}" placeholder="Ví dụ: Cô Lan – THCS Ngọc Lâm"></div></div>
    <label for="onllop">Giao cho lớp <a href="/app/lop/" target="_blank" rel="noopener" style="font-weight:600;font-size:13px">(🏫 quản lý lớp học)</a></label>
    ${vip ? `<select id="onllop" class="onl-sel" style="max-width:none;width:100%"><option value="">— Không giao lớp: học sinh tự nhập họ tên + Gmail —</option>${lops.map(l => `<option value="${esc(l.ma)}" ${l.ma === lop0 ? 'selected' : ''}>${esc(l.ten)} · ${(l.hs || []).filter(h => !h.x).length} học sinh (mã ${esc(l.ma)})</option>`).join('')}</select>
      <p class="s" style="text-align:left;margin:4px 0 0">${lops.length ? 'Giao cho lớp: học sinh vào bằng <b>mã học sinh</b>, điểm gom vào <b>bảng điểm + báo cáo từng em</b>, thư kết quả tự gửi bằng Gmail của thầy cô.' : 'Chưa có lớp nào – <a href="/app/lop/" target="_blank" rel="noopener"><b>tạo lớp + mã học sinh</b></a> để có bảng điểm, báo cáo từng em qua mọi bài.'}</p>`
      : `<p class="s" style="text-align:left;margin:0">👑 Thành viên App: tạo lớp + mã học sinh, bảng điểm cả lớp, báo cáo từng em, thư tự động cho phụ huynh – <a href="/dang-ky-app" target="_blank" rel="noopener"><b>đăng ký gói</b></a>.</p>`}
    <label for="onlgm">Gmail của thầy cô nhận kết quả</label><input id="onlgm" type="email" maxlength="80" value="${esc(gm0)}" placeholder="vidu@gmail.com">
    <p class="s" style="text-align:left;margin:4px 0 0">Học sinh gửi kết quả bằng Gmail của chính các em (CC thầy cô) · thầy cô xem bảng điểm cả lớp bất cứ lúc nào ở link quản lý.</p>
    <label>Đáp án và lời giải</label>
    <div class="onl-ch"><label><input type="radio" name="onlche" value="hien" checked><span><b>Luyện tập</b> – nộp bài là có điểm, đúng/sai và lời giải chi tiết</span></label>
    <label><input type="radio" name="onlche" value="giu"><span><b>Kiểm tra</b> – nộp bài chỉ thấy điểm; đáp án, lời giải mở khi thầy cô bấm "Mở đáp án" (tránh lộ đề cho ca sau)</span></label></div>
    <div class="onl-vip">${vip ? '👑 <b>Thành viên App</b>: học sinh nhận báo cáo phân tích chuyên nghiệp (theo mức độ, theo dạng) và <b>bài luyện sửa câu sai</b> – mỗi câu sai có 2 câu tương tự lấy từ kho của App.' : 'Báo cáo cơ bản: điểm, đúng/sai từng câu, lời giải. <b>Thành viên App</b> có thêm báo cáo phân tích chuyên nghiệp + bài luyện sửa câu sai từ kho.'}</div>
    <div class="r"><button class="btn ghost" data-x>Huỷ</button><button class="btn gold" data-go>📝 Tạo đề online</button></div><p class="s" id="onle" style="color:#C00000;margin-top:8px"></p>`);
  const f = await new Promise(res => { ov.addEventListener('click', e => {
    if (e.target === ov || e.target.closest('[data-x]')) return res(null);
    if (!e.target.closest('[data-go]')) return;
    const gvm = $('#onlgm').value.trim().toLowerCase();
    if (!laGmail(gvm)) { $('#onle').textContent = 'Thầy cô nhập Gmail nhận kết quả (vd: tencuathayco@gmail.com).'; $('#onlgm').focus(); return; }
    res({ t: ($('#onlt').value || D.t).trim(), tg: Math.max(0, Math.min(300, Math.round(+$('#onltg').value || 0))), gv: $("#onlgvt").value.trim(), gvm,
      che: (ov.querySelector('[name=onlche]:checked') || {}).value || 'hien', lop: ($('#onllop') || {}).value || '' });
  }); });
  if (!f) return;
  const { t, tg, gv, gvm, che, lop } = f, lopO = lops.find(l => l.ma === lop);
  store.set('onl_gvm', gvm); store.set('onl_lop', lop || ''); if (gv) store.set('onl_gv', gv);
  onlBoSung(D, v, vip);
  onlModal(`<h3>📝 ĐANG TẠO ĐỀ ONLINE…</h3><p class="s">${esc(t)} · ${n} câu</p><p style="text-align:center">Đang gửi đề lên máy chủ, thầy cô chờ vài giây…</p>`);
  let j = null;
  try {
    const r = await fetch(API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify({ a: 'taode', t, L: D.L, tg, gv, gvmail: gvm, che, lop, may: (store.get('may', {}) || {}).id || '', gmail: tv && tv.tk && tv.email || '', tk: tv && tv.tk || '', items: D.items }) });
    j = await r.json();
  } catch (e) { j = { ok: false, loi: 'Mạng chậm hoặc máy chủ đang bận, thầy cô thử lại sau ít phút.' }; }
  if (!j || !j.ok) { onlModal(`<h3>CHƯA TẠO ĐƯỢC ĐỀ ONLINE</h3><p class="s" style="color:#C00000">${esc(j && j.loi || 'Lỗi không rõ')}</p><button class="btn x" data-x>Đóng</button>`); return; }
  const a = DSONL(); a.unshift({ id: j.id, k: j.k, t, n, ts: Date.now(), che, vip: j.vip ? 1 : 0 }); store.set('deonl', a.slice(0, 200));
  window.DUNGTHU && window.DUNGTHU.used('Tạo đề online: ' + t + ' (' + j.id + ')');
  const L1 = `${location.origin}/app/lam/#${j.id}`, L2 = `${L1}~${j.k}`;
  const thu = gmailSoan({ to: gvm, su: `[Đề online] ${t} – mã ${j.id}`, body: `Đề online: ${t}\nSố câu: ${n}${tg ? ` · Thời gian: ${tg} phút` : ''}\nChế độ: ${che === 'giu' ? 'Kiểm tra (giữ đáp án đến khi mở)' : 'Luyện tập (hiện lời giải ngay)'}\n\n1) Link làm bài – gửi học sinh:\n${L1}\n\n2) Link QUẢN LÝ & KẾT QUẢ – thầy cô giữ riêng (bảng điểm, thống kê từng câu, mở đáp án, gửi đáp án cả lớp):\n${L2}\n\nTạo từ App Giáo viên Toán – toanthayphung.vn` });
  const ov2 = onlModal(`<h3>✅ ĐÃ TẠO ĐỀ ONLINE</h3><p class="s">${esc(t)} · ${n} câu${tg ? ` · ${tg} phút` : ''} · mã đề <b>${esc(j.id)}</b>${j.vip ? ' · 👑' : ''}<br>${j.lop && lopO ? `🏫 Đã giao cho lớp <b>${esc(lopO.ten)}</b> – học sinh vào bằng <b>mã học sinh</b> · <a href="/app/lop/#lop=${esc(j.lop)}" target="_blank" rel="noopener"><b>Xem bảng điểm lớp</b></a><br>` : ''}${che === 'giu' ? '🔒 Chế độ kiểm tra: đáp án đang giữ – mở ở link quản lý khi cả lớp làm xong.' : '📖 Chế độ luyện tập: nộp bài là có lời giải.'}</p>
    <label>1) Link làm bài – gửi cho học sinh (cả lớp dùng chung 1 link)</label><input readonly value="${esc(L1)}" onclick="this.select()">
    <div class="r"><button class="btn gold" data-cp="${esc(L1)}">📋 Sao chép link</button><button class="btn" data-sh="${esc(L1)}">Gửi qua Zalo…</button><a class="btn ghost" href="${esc(L1)}" target="_blank" rel="noopener">Mở thử</a></div>
    <label>2) Link quản lý & kết quả – thầy cô giữ riêng</label><input readonly value="${esc(L2)}" onclick="this.select()">
    <div class="r"><button class="btn gold" data-cp="${esc(L2)}">📋 Sao chép link quản lý</button><a class="btn ghost" href="${esc(L2)}" target="_blank" rel="noopener">Mở trang quản lý</a><a class="btn gold" href="${esc(thu)}" target="_blank" rel="noopener">✉️ Lưu 2 link vào Gmail của tôi</a></div>
    <p class="s" style="margin-top:12px;text-align:left">Học sinh nhập Họ tên + Gmail rồi làm bài. Kết quả từng em hiện ngay ở link quản lý (tải được Excel). Ở đó thầy cô bấm <b>Mở đáp án</b> và <b>Gửi đáp án cho cả lớp</b> bằng Gmail của thầy cô. Nên bấm "Lưu 2 link vào Gmail của tôi" để mở lại đề ở bất kỳ máy nào.</p>
    ${dsDaTaoHTML()}<button class="btn x" data-x>Đóng</button>`);
  ov2.addEventListener('click', async e => {
    const s = e.target.closest('[data-sh]');
    if (s) { const txt = `📝 ${t}\nCác con làm đề online tại link này (${j.lop ? 'nhập MÃ HỌC SINH thầy cô đã gửi' : 'nhập họ tên + Gmail'}, nộp bài là có điểm):\n${s.dataset.sh}`;
      try { if (navigator.share) { await navigator.share({ title: t, text: txt }); return; } } catch (er) { return; }
      try { await navigator.clipboard.writeText(txt); s.textContent = 'Đã chép tin nhắn ✓'; } catch (er) { prompt('Sao chép tin nhắn:', txt); } }
  });
  veDsGV();
}

/* bản 305: danh sách lớp của thầy cô (Khu vực lớp học /app/lop/) cho ô "Giao cho lớp" – nhớ 2 phút */
let LPDS = null;
async function lpDsNhanh() {
  if (LPDS && Date.now() - LPDS.t < 120000) return LPDS.lops;
  const tv = store.get('tv', {}); if (!tv || !tv.tk) return [];
  try {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 6000);
    const r = await fetch(API_ONL, { method: 'POST', redirect: 'follow', signal: ctl.signal, body: JSON.stringify({ a: 'lp_ds', gmail: tv.email, tk: tv.tk, may: (store.get('may', {}) || {}).id || '' }) });
    clearTimeout(to); const j = await r.json(); if (j && j.ok) { LPDS = { t: Date.now(), lops: j.act ? j.lops || [] : [] }; return LPDS.lops; }
  } catch (e) { }
  return [];
}
function veDsGV() {                                        // danh sách đề online đã tạo ở thẻ Thông tin giáo viên
  const gv = document.getElementById('gv'); if (!gv) return; onlCss();
  let box = document.getElementById('onlgv');
  if (!box) { box = document.createElement('div'); box.id = 'onlgv'; box.className = 'card noprint'; gv.appendChild(box); }
  const a = DSONL();
  box.innerHTML = `<h2>📝 Đề online đã tạo</h2>${a.length ? `<div class="onl-md" style="max-width:none;box-shadow:none;border:0;padding:0;background:none">${dsDaTaoHTML()}</div>` : '<p class="hint">Chưa có đề online nào. Ở thẻ Xuất đề, Lý thuyết + BTVN hoặc Chuyên đề, bấm Tạo rồi bấm "📝 Thành đề online".</p>'}`;
}
[['#dlonl', 'xuat'], ['#ltonl', 'lt'], ['#cdonl', 'cd'], ['#uponl', 'up']].forEach(([s, v]) => { const b = $(s); if (b) b.addEventListener('click', e => withBusy(e.currentTarget, () => taoOnline(v))); });
onlCss(); veDsGV();

/* =====================================================================
   BẢN 236 – 📁 TÀI LIỆU ĐÃ TẠO
   • Mỗi lần thầy cô TẢI file (Word / PDF / zip) ở Xuất đề, Lý thuyết + BTVN, Chuyên đề, Giáo án → app tự lưu "bản ghi" của bộ đó
     (danh sách mã câu đúng thứ tự, mã đề, hoán vị đáp án, thiết lập, tên đề…) – KHÔNG lưu cả file nên rất nhẹ (vài chục KB).
     Bấm "💾 Lưu vào Tài liệu đã tạo" ở khung xem trước để lưu mà không cần tải.
   • Mục 📁 Tài liệu đã tạo: lọc theo loại / lớp / tên, Mở lại (dựng lại ĐÚNG Y bộ cũ, xem trước và tải lại như vừa tạo),
     tải thẳng Bộ Word / Bộ PDF, đổi tên, xoá; kèm danh sách đề online đã tạo.
   • Thành viên đăng nhập: lưu THEO TÀI KHOẢN trên máy chủ (Apps Script, tab TaiLieuDaTao + thư mục Drive) → mở máy nào cũng thấy.
     Chưa đăng nhập: lưu trên máy này (IndexedDB, tối đa TL_MAX_MAY tài liệu); đăng nhập rồi bấm "Đưa lên tài khoản".
   • Câu hỏi lưu theo MÃ CÂU (L12-000123…): kho sửa lời giải thì lần mở lại dùng lời giải mới; câu bị gỡ khỏi kho thì báo để đổi câu.
   ===================================================================== */
const TL_MAX_MAY = 60, TL_V = ['xuat', 'lt', 'cd', 'ga'];
const TL_LOAI = { xuat: 'Đề thi', lt: 'G.A dạy thêm', cd: 'Đề cương', ga: 'Giáo án', onl: 'Đề online' };
const TL = { ds: [], may: [], loc: { loai: '', lop: '', q: '' }, id: new WeakMap(), hash: {}, nap: false, loi: '', dangLuu: false };
const tlTk = () => (window.DUNGTHU && window.DUNGTHU.tv && window.DUNGTHU.tv()) || null;
const tlPost = o => fetch(API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify(Object.assign(o, tlTk() || {})) }).then(r => r.json());
const tlHash = s => { let h = 5381; s = String(s || ''); for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const tlMaMoi = () => 'T' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
const tlNgay = t => { if (!t) return ''; const d = new Date(t); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} ${d.toLocaleDateString('vi-VN')}`; };
const tlLop = L => CD_VT[L] ? CD_VT[L].s : 'Toán ' + L;

/* ---------- lưu trên máy: IndexedDB (dung lượng lớn), hỏng thì dùng localStorage ---------- */
const TLDB = (() => { let p = null; const mo = () => p || (p = new Promise((ok, no) => { try { const r = indexedDB.open('gvapp_tl', 1); r.onupgradeneeded = () => r.result.createObjectStore('doc', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } }));
  const tx = async (mode, fn) => { const db = await mo(); return new Promise((ok, no) => { const t = db.transaction('doc', mode), r = fn(t.objectStore('doc')); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); t.onabort = () => no(t.error); }); };
  const LS_K = 'gvapp_tl_du_phong', lsAll = () => { try { return JSON.parse(localStorage.getItem(LS_K) || '[]'); } catch (e) { return []; } }, lsSet = a => { localStorage.setItem(LS_K, JSON.stringify(a)); };
  return {
    async all() { try { return (await tx('readonly', s => s.getAll())) || []; } catch (e) { return lsAll(); } },
    async get(id) { try { return await tx('readonly', s => s.get(id)); } catch (e) { return lsAll().find(x => x.id === id); } },
    async put(o) { try { await tx('readwrite', s => s.put(o)); } catch (e) { const a = lsAll().filter(x => x.id !== o.id); a.unshift(o); lsSet(a); } },
    async del(id) { try { await tx('readwrite', s => s.delete(id)); } catch (e) { lsSet(lsAll().filter(x => x.id !== id)); } }
  };
})();

/* ---------- đóng gói trạng thái: giữ nguyên các tham chiếu dùng chung (mã đề ↔ câu gốc), câu hỏi ghi theo mã câu ---------- */
const TL_IDX = {};
function tlIdx(L) { const B = BANKS[L]; if (!B) return null; let m = TL_IDX[L]; if (!m || m.B !== B) { m = new Map(); B.forEach(q => { if (q.ma && !m.has(q.ma)) m.set(q.ma, q); }); m.B = B; TL_IDX[L] = m; } return m; }
const tlLaCau = v => typeof v.nd === 'string' && typeof v.ma === 'string' && v.ma && ('lg' in v || 'da' in v);
function tlTimCau(ma, goiY) { const ds = [...new Set([].concat(goiY || [], (String(ma).match(/^L(\d+)-/) || [])[1] || [], Object.keys(BANKS)))];
  for (const L of ds) { const m = tlIdx(L), q = m && m.get(ma); if (q) return [L, q]; } return null; }
function tlEnc(root) {
  const nodes = [], seen = new Map();
  const enc = v => {
    if (v === null || typeof v !== 'object') return typeof v === 'function' || v === undefined ? undefined : (typeof v === 'number' && !isFinite(v) ? null : v);
    if (seen.has(v)) return { $r: seen.get(v) };
    if (typeof Node !== 'undefined' && v instanceof Node) return undefined;
    const i = nodes.length; seen.set(v, i); nodes.push(null);
    if (v instanceof Set) { nodes[i] = { $s: [...v].map(enc) }; return { $r: i }; }
    if (v instanceof Map) { nodes[i] = { $m: [...v].map(([a, b]) => [enc(a), enc(b)]) }; return { $r: i }; }
    if (!Array.isArray(v) && tlLaCau(v)) { const g = tlTimCau(v.ma, v.lop ? String(v.lop) : null);
      if (g) { const [L, q] = g, o = {}; Object.keys(v).forEach(k => { if (k[0] !== '_' && v[k] !== q[k] && (v[k] === null || typeof v[k] !== 'object')) o[k] = v[k]; });
        nodes[i] = { $q: v.ma, L, h: tlHash(q.nd + '|' + q.lg) }; if (Object.keys(o).length) nodes[i].o = o; return { $r: i }; } }
    if (Array.isArray(v)) { const a = []; for (let j = 0; j < v.length; j++) { const e = enc(v[j]); a.push(e === undefined ? null : e); } nodes[i] = { $a: a }; return { $r: i }; }
    const o = {}; Object.keys(v).forEach(k => { if (k[0] === '_') return; const e = enc(v[k]); if (e !== undefined) o[k] = e; }); nodes[i] = { $o: o }; return { $r: i };
  };
  return { root: enc(root), nodes };
}
async function tlDec(G, st) {
  const Ls = new Set(G.nodes.filter(n => n && n.$q).map(n => n.L));
  for (const L of Ls) { try { await loadBank(L); } catch (e) { } }
  const out = G.nodes.map(n => {
    if (n.$q) { let g = tlTimCau(n.$q, n.L), q = g && g[1];
      if (!q) { st.mat++; q = { ma: n.$q, nd: `(Câu ${n.$q} đã được gỡ khỏi kho – thầy cô bấm ↻ Đổi câu hoặc tạo lại phần này.)`, lg: '', op: ['', '', '', ''], da: '', loai: 'TL', md: 'NB' }; }
      else if (tlHash(q.nd + '|' + q.lg) !== n.h) st.moi++;
      return n.o ? Object.assign({}, q, n.o) : q; }
    return n.$s ? new Set() : n.$m ? new Map() : n.$a ? [] : {};
  });
  const d = v => v && typeof v === 'object' && '$r' in v ? out[v.$r] : v;
  G.nodes.forEach((n, i) => { const o = out[i];
    if (n.$s) n.$s.forEach(x => o.add(d(x))); else if (n.$m) n.$m.forEach(([a, b]) => o.set(d(a), d(b)));
    else if (n.$a) n.$a.forEach((x, j) => { o[j] = d(x); }); else if (n.$o) Object.keys(n.$o).forEach(k => { o[k] = d(n.$o[k]); }); });
  return d(G.root);
}
async function tlNen(s) {
  try { if (typeof CompressionStream === 'undefined') throw 0;
    const u = new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); let b = '';
    for (let i = 0; i < u.length; i += 0x8000) b += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return 'Z' + btoa(b);
  } catch (e) { return 'J' + s; }
}
async function tlGiaiNen(s) { if (s[0] === 'J') return s.slice(1); const u = Uint8Array.from(atob(s.slice(1)), c => c.charCodeAt(0)); return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); }
function tlLayForm(sel) { const o = {}; $$(sel + ' input[id],' + sel + ' select[id],' + sel + ' textarea[id]').forEach(el => {
  if (/^sb/.test(el.id) || el.id === 'q' || ['file', 'password', 'button', 'submit'].includes(el.type)) return; o[el.id] = el.type === 'checkbox' || el.type === 'radio' ? !!el.checked : el.value; }); return o; }
function tlDatForm(sel, o) { Object.entries(o || {}).forEach(([id, v]) => { const el = document.getElementById(id); if (!el || !el.closest(sel)) return;
  if (el.type === 'checkbox' || el.type === 'radio') el.checked = !!v; else el.value = v; saveField(el); }); }
const tlOut = v => v === 'xuat' ? XS && XS.gen : v === 'lt' ? LS && LS.out : v === 'cd' ? CS && CS.out : v === 'ga' ? GS && GS.out : null;

/* chụp tài liệu đang xem → {meta, data} */
async function tlChup(v) {
  const O = tlOut(v); if (!O) return null; let st = {}, L = '', t = '', mo = '', n = 0, note = '';
  if (v === 'xuat') { const g = XS.gen; L = XS.L; t = xi('ten').trim() || 'ĐỀ KIỂM TRA'; n = g.base.length; note = $('#gennote').textContent;
    mo = `${g.vars.length} mã đề (${g.vars.map(x => x.ma).join(', ')}) · ${n} câu · ${xi('tg')} phút` + (g.mode === 'khac' && g.vars.length > 1 ? ' · mỗi mã một bộ câu' : '');
    st = { scope: [...XS.scope], off: [...XS.off], gran: XS.gran, pre: XS.pre, parts: XS.parts, M: XS.M, ycd: XS.ycd || {}, ycdSrc: XS.ycdSrc || '', tab: XS.tab, ma: XS.ma, xmode: XMODE }; }
  if (v === 'lt') { L = LS.L; t = O.title; note = $('#ltnote').textContent; n = [...O.bais.flatMap(b => b.ds.flatMap(d => d.ex)), ...O.p1.flatMap(g => g.items), ...O.p2, ...O.p3, ...(O.mr ? [...O.mr.a, ...O.mr.b].flatMap(g => g.items) : [])].length;
    mo = note.replace(/^Đã tạo:\s*/, '').replace(/\.$/, ''); st = { sel: [...LS.sel], lv: LS.lv, tab: LS.tab }; }
  if (v === 'cd') { L = CS.L; t = O.title; note = $('#cdnote').textContent; n = O.n; mo = `Trình độ ${O.lv} · ` + note.replace(/^Đã tạo:\s*/, '').replace(/\.$/, '');
    st = { sel: [...CS.sel], off: [...CS.off], lv: CS.lv, n: CS.n, q: CS.q, m: CS.m, p3: CS.p3, tab: CS.tab }; }
  if (v === 'ga') { L = GS.L; t = 'GIÁO ÁN ' + O.ten; note = $('#ganote').textContent; n = [O.mo, ...O.ex, ...O.lt, ...O.vd, ...O.kt].filter(Boolean).length;
    mo = `${O.tiet} tiết · ${O.kieu === 'tiet' ? 'tách từng tiết' : 'theo bài (CV 5512)'} · ${O.cot === '2cot' ? '2 cột' : O.cot === '3cot' ? '3 cột' : '4 mục'}`; st = { cot: GS.cot, kieu: GS.kieu }; }
  const sec = { xuat: '#xuat', lt: '#lt', cd: '#cd', ga: '#ga' }[v];
  const json = JSON.stringify({ v: 1, loai: v, L, form: tlLayForm(sec), st, note, out: tlEnc(O) });
  return { meta: { loai: v, L, t, mo, n }, data: await tlNen(json), h: tlHash(json) };
}

/* lưu (tự động sau khi tải, hoặc bấm nút 💾) */
async function tlLuu(v, tuDong) {
  if (!TL_V.includes(v)) return; const O = tlOut(v); if (!O) { if (!tuDong) toast('Thầy cô bấm Tạo trước, rồi lưu nhé.'); return; }
  if (TL.dangLuu) { setTimeout(() => tlLuu(v, tuDong), 800); return; } TL.dangLuu = true;
  try {
    const c = await tlChup(v); if (!c) return;
    let id = TL.id.get(O); if (id && TL.hash[id] === c.h) { if (!tuDong) toast('📁 Tài liệu này đã có trong Tài liệu đã tạo.'); return; }
    const moi = !id; if (!id) { id = tlMaMoi(); TL.id.set(O, id); }
    const now = Date.now(), cu = TL.ds.find(x => x.id === id) || TL.may.find(x => x.id === id), rec = Object.assign({ id, tao: cu ? cu.tao : now, sua: now }, c.meta, cu && cu.dt ? { t: cu.t, dt: 1 } : {});
    if (tlTk()) {
      try { const j = await tlPost(Object.assign({ a: 'tl_luu', data: c.data }, rec));
        if (j && j.ok) { TL.hash[id] = c.h; if (TL.may.some(x => x.id === id)) { await TLDB.del(id); await tlNapMay(); } TL.ds = [Object.assign(rec, { kt: c.data.length })].concat(TL.ds.filter(x => x.id !== id)); tlVe(); toast(moi ? '📁 Đã lưu vào Tài liệu đã tạo (theo tài khoản – mở máy nào cũng thấy).' : '📁 Đã cập nhật trong Tài liệu đã tạo.', 3500); return; }
        if (j && j.het) toast('Phiên đăng nhập đã hết – tài liệu tạm lưu trên máy này.'); else if (j && j.loi) toast(j.loi + ' Tài liệu tạm lưu trên máy này.');
      } catch (e) { toast('Mất mạng – tài liệu tạm lưu trên máy này, có mạng thầy cô bấm "Đưa lên tài khoản".'); }
    }
    let all = await TLDB.all(); all = all.filter(x => x.id !== id).sort((a, b) => b.sua - a.sua);
    while (all.length >= TL_MAX_MAY) { const cu2 = all.pop(); await TLDB.del(cu2.id); }
    await TLDB.put(Object.assign({}, rec, { data: c.data })); TL.hash[id] = c.h; await tlNapMay(); tlVe();
    if (!tlTk() || !tuDong) toast(moi ? '📁 Đã lưu vào Tài liệu đã tạo (trên máy này).' : '📁 Đã cập nhật trong Tài liệu đã tạo.', 3500);
  } catch (e) { if (!tuDong) toast('Chưa lưu được tài liệu (' + (e && e.message || e) + ').'); }
  finally { TL.dangLuu = false; }
}
function tlSauTai() { const v = location.hash.slice(1) || 'xuat'; if (TL_V.includes(v)) setTimeout(() => tlLuu(v, true), 300); }

/* ---------- mở lại: dựng lại đúng bộ cũ ở thẻ gốc ---------- */
async function tlDuLieu(r) {
  if (r.may) { const x = await TLDB.get(r.id); if (!x) throw new Error('Không thấy dữ liệu trên máy này'); return x.data; }
  const j = await tlPost({ a: 'tl_lay', id: r.id }); if (!j || !j.ok) throw new Error((j && j.loi) || 'Máy chủ không trả dữ liệu'); return j.data;
}
async function tlMoLai(r) {
  const S = JSON.parse(await tlGiaiNen(await tlDuLieu(r))), st = { mat: 0, moi: 0 }, v = S.loai, P = S.st || {};
  if (!TL_V.includes(v)) throw new Error('Loại tài liệu không hỗ trợ');
  show(v); await INITP[v];
  if (v === 'xuat') {
    if (XS.L !== S.L) await setLop(S.L);
    XS.restoring = true; XS.scope = new Set(P.scope || []); XS.off = new Set(P.off || []); XS.gran = P.gran === 'dang' ? 'dang' : 'bai'; if (PRESETS[P.pre]) XS.pre = P.pre; if (P.parts) XS.parts = P.parts;
    drawTree(); $$('#presets .pre').forEach(x => x.setAttribute('aria-pressed', x.dataset.p === XS.pre)); $$('#quick [data-gran]').forEach(x => x.setAttribute('aria-pressed', x.dataset.gran === XS.gran)); $$('#quick [data-qi]').forEach(b => b.setAttribute('aria-pressed', false));
    XS.av = {}; XS.M = P.M || {}; XS.ycd = P.ycd || {}; XS.ycdSrc = P.ycdSrc || ''; rowsOf().forEach(k => { if (!XS.M[k]) { XS.M[k] = {}; LOAI.forEach(l => XS.M[k][l] = z()); } }); drawParts(); drawMatrix();
    tlDatForm('#xuat', S.form); XS.restoring = false; saveXS();
    if (P.xmode === 'de' || P.xmode === 'dem') { XMODE = P.xmode; store.set('xmode', XMODE); drawXmode(); }
    XS.gen = await tlDec(S.out, st); TL.id.set(XS.gen, r.id); XS.tab = P.tab || 'de'; XS.ma = Math.max(0, Math.min(+P.ma || 0, XS.gen.vars.length - 1));
    $$('#gen,#gen2').forEach(b => b.setAttribute('aria-pressed', b.id === (XS.gen.mode === 'khac' ? 'gen2' : 'gen'))); genNote();
    histPend('xuat', XS.gen.base.map(x => x.q).concat(XS.gen.mode === 'khac' ? (XS.gen.alt || []).slice(1, XS.gen.vars.length).flat().filter(Boolean).map(a => a.q) : []));
    $('#preview').hidden = false; $$('#ptabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.k === XS.tab)); await renderPreview(); $('#preview').scrollIntoView({ behavior: 'smooth' });
  }
  if (v === 'lt') {
    if (LS.L !== S.L) await setLT(S.L);
    LS.restoring = true; if (['cb', 'kha', 'gioi'].includes(P.lv)) LS.lv = P.lv; $$('#llv .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.lv === LS.lv));
    const ok = new Set($$('#ltree [data-lk]').map(x => x.dataset.lk)); LS.sel = new Set((P.sel || []).filter(k => ok.has(k))); syncLT();
    tlDatForm('#lt', S.form); LS.restoring = false;
    $$('#ltime .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.lm === $('#lmin').value)); $$('#mrtime .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.mm === $('#mrmin').value)); planLT();
    LS.out = await tlDec(S.out, st); TL.id.set(LS.out, r.id); const O = LS.out; LS.tab = P.tab && LT_KIND[P.tab] && (!/^mr/.test(P.tab) || O.mr) ? P.tab : 'lt'; $('#ltnote').textContent = S.note || '';
    histPend('lt', [...O.bais.flatMap(b => b.ds.flatMap(d => d.ex)), ...O.p1.flatMap(g => g.items), ...O.p2, ...O.p3, ...(O.mr ? [...O.mr.a, ...O.mr.b].flatMap(g => g.items) : [])].map(i => i.x.q));
    $$('#lttabs [data-k^="mr"]').forEach(b => { b.hidden = !O.mr; }); $$('#lttabs button').forEach(x => x.setAttribute('aria-selected', x.dataset.k === LS.tab));
    $('#ltprev').hidden = false; await renderLT(); $('#ltprev').scrollIntoView({ behavior: 'smooth' });
  }
  if (v === 'cd') {
    CS.restoring = true;
    if (CS.L !== S.L) await setCD(S.L, P.sel || []); else { CS.sel.clear(); const ok = new Set($$('#cdtree [data-ck]').map(x => x.dataset.ck)); (P.sel || []).filter(k => ok.has(k)).forEach(k => CS.sel.add(k)); }
    if (CD_PRE[P.lv]) CS.lv = P.lv; if (P.n && P.n.NB) CS.n = P.n; CS.off = new Set(P.off || []); if (P.q && typeof P.q.TN === 'number') CS.q = P.q; CS.m = P.m && typeof P.m === 'object' ? P.m : {}; if (P.p3 && PRESETS[P.p3.pre]) { Object.assign(CS.p3, P.p3); drawP3(); $('#cdp3on').checked = !!CS.p3.on; $('#cdp3tg').value = CS.p3.tg; $('#cdp3so').value = CS.p3.so; } drawCDQ(); $$('#cdlv .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.cv === CS.lv));
    syncCD(); tlDatForm('#cd', S.form); CS.restoring = false; saveCS(); drawCDMx();
    CS.out = await tlDec(S.out, st); TL.id.set(CS.out, r.id); const O = CS.out; CS.tab = CD_KIND[P.tab] ? P.tab : 'cd'; $('#cdnote').textContent = S.note || '';
    histPend('cd', O.bais.flatMap(b => b.ds.flatMap(d => d.items)).map(i => i.x.q));
    $$('#cdtabs button').forEach(x => x.setAttribute('aria-selected', x.dataset.k === CS.tab)); $('#cdprev').hidden = false; await renderCD(); $('#cdprev').scrollIntoView({ behavior: 'smooth' });
  }
  if (v === 'ga') {
    if (GS.L !== S.L) await setGA(S.L);
    tlDatForm('#ga', S.form); if (S.form && S.form.gto) store.set('ga_to', S.form.gto); saveGS();
    GS.cot = P.cot || GS.cot; GS.kieu = P.kieu || GS.kieu; $$('#gcot .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.gc === GS.cot)); $$('#gkieu .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.gk === GS.kieu));
    GS.out = await tlDec(S.out, st); TL.id.set(GS.out, r.id); const G = GS.out; $('#ganote').textContent = S.note || '';
    histPend('ga', [G.mo, ...G.ex, ...G.lt, ...G.vd, ...G.kt].filter(Boolean).map(i => i.x.q));
    $('#gaprev').hidden = false; await renderGA(); $('#gaprev').scrollIntoView({ behavior: 'smooth' });
  }
  const O = tlOut(v); if (O) { TL.id.set(O, r.id); try { TL.hash[r.id] = (await tlChup(v)).h; } catch (e) { } }
  toast(`📂 Đã mở lại "${r.t}" – đúng bộ câu đã lưu.` + (st.moi ? ` ${st.moi} câu đã được cập nhật lời giải mới trong kho.` : '') + (st.mat ? ` ⚠ ${st.mat} câu đã gỡ khỏi kho – thầy cô bấm Đổi câu.` : ''), 7000);
  return v;
}

/* ---------- danh sách ---------- */
async function tlNapMay() { TL.may = (await TLDB.all()).map(x => { const o = Object.assign({}, x); delete o.data; o.may = 1; return o; }).sort((a, b) => b.sua - a.sua); }
async function tlNap() {
  TL.nap = true; TL.loi = ''; tlVe();
  try { await tlNapMay(); } catch (e) { TL.may = []; }
  if (tlTk()) { try { const j = await tlPost({ a: 'tl_ds' }); if (j && j.ok) TL.ds = j.ds || []; else TL.loi = j && j.het ? 'Phiên đăng nhập đã hết – thầy cô đăng nhập lại để xem tài liệu lưu theo tài khoản.' : 'Chưa đọc được danh sách trên máy chủ' + (j && j.loi ? ': ' + j.loi : '') + '.'; }
    catch (e) { TL.loi = 'Mất mạng – đang hiện tài liệu lưu trên máy này.'; } }
  else TL.ds = [];
  TL.nap = false; tlVe();
}
function tlTatCa() {
  const onl = DSONL().map(x => ({ id: 'onl:' + x.id, loai: 'onl', t: x.t, L: '', mo: `${x.n || ''} câu · mã đề ${x.id}${x.vip ? ' · 👑' : ''}`, tao: x.ts, sua: x.ts, onl: x }));
  return TL.ds.concat(TL.may, onl).sort((a, b) => (b.sua || 0) - (a.sua || 0));
}
function tlVe() {
  const box = document.getElementById('tlds'); if (!box || $('#tl').hidden) return;
  const tk = tlTk(), all = tlTatCa(), F = TL.loc, q = kd(F.q);
  $('#tlnoi').innerHTML = tk ? `☁️ Lưu theo tài khoản <b>${esc(tk.email)}</b> – mở App trên máy nào cũng thấy.` : '💻 Đang lưu <b>trên máy này</b> (tối đa ' + TL_MAX_MAY + ' tài liệu, xoá dữ liệu trình duyệt là mất). <b>Đăng nhập thành viên</b> để lưu theo tài khoản, mở máy nào cũng thấy.';
  const lops = [...new Set(all.map(x => x.L).filter(Boolean))].sort((a, b) => (+b || 0) - (+a || 0));
  $('#tlloai').innerHTML = [['', 'Tất cả'], ...Object.entries(TL_LOAI)].map(([k, t]) => { const n = k ? all.filter(x => x.loai === k).length : all.length; return `<button class="chip" data-tll="${k}" aria-pressed="${F.loai === k}">${t} <span class="hint">${n}</span></button>`; }).join('');
  $('#tllop').innerHTML = '<option value="">Mọi lớp</option>' + lops.map(L => `<option value="${esc(L)}"${F.lop === L ? ' selected' : ''}>${esc(tlLop(L))}</option>`).join('');
  const ds = all.filter(x => (!F.loai || x.loai === F.loai) && (!F.lop || x.L === F.lop) && (!q || kd(x.t + ' ' + x.mo).includes(q)));
  const nMay = TL.may.length;
  $('#tldua').hidden = !(tk && nMay); $('#tldua').textContent = `☁️ Đưa ${nMay} tài liệu trên máy này lên tài khoản`;
  box.innerHTML = (TL.loi ? `<p class="tlwarn">${esc(TL.loi)}</p>` : '') + (TL.nap && !all.length ? '<p class="hint"><span class="busy"></span> Đang tải danh sách…</p>' : '')
    + (ds.length ? ds.map(x => x.loai === 'onl' ? `<article class="tlit onl"><div class="tlh"><span class="tlb b-onl">${TL_LOAI.onl}</span><b>${esc(x.t)}</b></div><div class="hint">${esc(x.mo)} · tạo ${esc(tlNgay(x.tao))}</div>
        <div class="tla"><a class="btn ghost" href="/app/lam/#${esc(x.onl.id)}" target="_blank" rel="noopener">Làm bài</a><a class="btn ghost" href="/app/lam/#${esc(x.onl.id)}~${esc(x.onl.k)}" target="_blank" rel="noopener">Quản lý & kết quả</a></div></article>`
      : `<article class="tlit" data-id="${esc(x.id)}"><div class="tlh"><span class="tlb b-${x.loai}">${esc(TL_LOAI[x.loai] || x.loai)}</span>${x.L ? `<span class="tlb b-lop">${esc(tlLop(x.L))}</span>` : ''}${x.may ? `<span class="tlb b-may" title="Chỉ có trên máy này">💻 trên máy này</span>` : ''}<b>${esc(x.t)}</b></div>
        <div class="hint">${esc(x.mo || '')}</div><div class="hint">Tạo ${esc(tlNgay(x.tao))}${x.sua && x.sua - x.tao > 6e4 ? ` · sửa ${esc(tlNgay(x.sua))}` : ''}</div>
        <div class="tla"><button class="btn" data-tla="mo">📂 Mở lại</button><button class="btn gold" data-tla="word">⬇ Bộ Word</button><button class="btn gold" data-tla="pdf">⬇ Bộ PDF</button><button class="btn ghost" data-tla="ten">✏️ Đổi tên</button>${x.may && tk ? '<button class="btn ghost" data-tla="dua">☁️ Lên tài khoản</button>' : ''}<button class="btn ghost tlxoa" data-tla="xoa">🗑 Xoá</button></div></article>`).join('')
      : (TL.nap ? '' : `<div class="tlrong"><b>${all.length ? 'Không có tài liệu khớp bộ lọc.' : 'Chưa có tài liệu nào.'}</b><p class="hint">Ở Xuất đề, Lý thuyết + BTVN, Chuyên đề, Giáo án: bấm Tạo rồi tải file (hoặc bấm 💾 Lưu vào Tài liệu đã tạo) – tài liệu tự vào đây.</p></div>`));
}
async function tlDuaLen(ids) {
  if (!tlTk()) { toast('Thầy cô đăng nhập thành viên trước nhé.'); return 0; } let n = 0;
  for (const id of ids) { const x = await TLDB.get(id); if (!x) continue; const rec = Object.assign({}, x); delete rec.data; delete rec.may;
    try { const j = await tlPost(Object.assign({ a: 'tl_luu', data: x.data }, rec)); if (j && j.ok) { await TLDB.del(id); n++; } else { toast((j && j.loi) || 'Máy chủ chưa nhận tài liệu.'); break; } } catch (e) { toast('Mất mạng – thử lại sau nhé.'); break; } }
  return n;
}
async function tlHanhDong(a, r, btn) {
  if (a === 'mo') { await tlMoLai(r); return; }
  if (a === 'word' || a === 'pdf') { const v = await tlMoLai(r), k = a === 'word' ? 'word' : 'pdf';
    if (v === 'xuat') await deZip(k); else if (v === 'lt') await ltZip(k); else if (v === 'cd') await cdZip(k);
    else if (v === 'ga') $(k === 'word' ? '#gaword' : '#gapdf').click();
    return; }
  if (a === 'ten') { const t = prompt('Tên mới của tài liệu (hiện trong danh sách Tài liệu đã tạo):', r.t); if (t == null || !t.trim()) return; const tt = t.trim().slice(0, 200);
    if (r.may) { const x = await TLDB.get(r.id); if (x) { x.t = tt; x.dt = 1; await TLDB.put(x); } await tlNapMay(); }
    else { const j = await tlPost({ a: 'tl_ten', id: r.id, t: tt }); if (!j || !j.ok) { toast((j && j.loi) || 'Chưa đổi được tên.'); return; } const y = TL.ds.find(z => z.id === r.id); if (y) { y.t = tt; y.dt = 1; } }
    tlVe(); toast('Đã đổi tên.'); return; }
  if (a === 'xoa') { if (!confirm(`Xoá "${r.t}" khỏi Tài liệu đã tạo?\nFile thầy cô đã tải về máy vẫn còn nguyên; chỉ mất bản lưu để mở lại.`)) return;
    if (r.may) { await TLDB.del(r.id); await tlNapMay(); }
    else { const j = await tlPost({ a: 'tl_xoa', id: r.id }); if (!j || !j.ok) { toast((j && j.loi) || 'Chưa xoá được.'); return; } TL.ds = TL.ds.filter(z => z.id !== r.id); }
    tlVe(); toast('Đã xoá.'); return; }
  if (a === 'dua') { const n = await tlDuaLen([r.id]); if (n) { await tlNap(); toast('☁️ Đã đưa lên tài khoản.'); } }
}
function tlCss() { if (document.getElementById('tlcss')) return; const s = document.createElement('style'); s.id = 'tlcss'; s.textContent = `
#tl .tlbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:10px}#tl .tlbar input{flex:1 1 240px;width:auto;min-width:0}#tl .tlbar select{flex:0 1 170px;width:auto}
#tl .tlnoi{background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:0 0 12px}
#tl .tlds{display:grid;gap:12px}#tl .tlit{background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--gold);border-radius:14px;padding:14px 16px}
#tl .tlit.onl{border-left-color:#2E7D32}#tl .tlh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px}#tl .tlh b{font-size:16px;color:var(--ink)}
#tl .tlb{font-size:12px;font-weight:700;border-radius:999px;padding:2px 10px;background:var(--soft);color:var(--navy2);white-space:nowrap}
:root[data-theme=dark] #tl .tlb{color:var(--gold)}#tl .b-xuat{background:#0E2452;color:#F1D57A}#tl .b-lt{background:#1E7B45;color:#fff}#tl .b-cd{background:#6A1B9A;color:#fff}#tl .b-ga{background:#B8902A;color:#1B1400}#tl .b-onl{background:#2E7D32;color:#fff}#tl .b-may{background:#FFF0B3;color:#6b5a1e}
#tl .tla{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}#tl .tla .btn{min-height:38px;padding:7px 14px;font-size:14px;text-decoration:none}#tl .tla .tlxoa{color:var(--red)}
#tl .tlrong{text-align:center;padding:28px 12px;border:1px dashed var(--line);border-radius:14px}#tl .tlwarn{background:#fdecea;color:#7a1b12;border:1px solid #f5c6cb;border-radius:12px;padding:10px 12px}
#tl [hidden]{display:none!important}.tlsave{white-space:nowrap}`; document.head.appendChild(s); }
function tlMo() { tlCss(); tlVe(); tlNap(); }
/* nút 💾 ở khung xem trước của từng thẻ */
[['#dlword', 'xuat'], ['#ltword', 'lt'], ['#cdword', 'cd'], ['#gaword', 'ga']].forEach(([s, v]) => { const b = $(s); if (!b || !b.parentElement) return;
  b.parentElement.insertAdjacentHTML('beforeend', `<button class="btn ghost tlsave" data-tlv="${v}" title="Lưu bộ đang xem vào mục 📁 Tài liệu đã tạo để mở lại, tải lại sau này">💾 Lưu vào Tài liệu đã tạo</button>`); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.tlsave'); if (b) withBusy(b, () => tlLuu(b.dataset.tlv, false)); });
// bản 238: cuối mỗi mục (Xuất đề, Lý thuyết + BTVN, Chuyên đề, Giáo án) có nút 📁 Các tài liệu đã tạo – mở lại, tải lại, xoá
['xuat', 'lt', 'cd', 'ga'].forEach(v => { const sec = document.getElementById(v); if (!sec || sec.querySelector('.tlday')) return;
  sec.insertAdjacentHTML('beforeend', `<div class="tlday noprint"><span><b>📁 Các tài liệu đã tạo</b><br><span class="hint">Mọi đề, phiếu, chuyên đề, giáo án thầy cô đã tải đều được lưu lại – bấm để tải lại hoặc xoá.</span></span><button class="btn gold" data-ditl="1">📁 Mở các tài liệu đã tạo</button></div>`); });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ditl]'); if (b) { show('tl'); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
$('#tlloai').addEventListener('click', e => { const b = e.target.closest('[data-tll]'); if (!b) return; TL.loc.loai = b.dataset.tll; tlVe(); });
$('#tllop').addEventListener('change', e => { TL.loc.lop = e.target.value; tlVe(); });
$('#tlq').addEventListener('input', e => { TL.loc.q = e.target.value; clearTimeout(tlVe.t); tlVe.t = setTimeout(tlVe, 200); });
$('#tltai').addEventListener('click', e => withBusy(e.currentTarget, tlNap));
$('#tldua').addEventListener('click', e => withBusy(e.currentTarget, async () => { const n = await tlDuaLen(TL.may.map(x => x.id)); await tlNap(); if (n) toast(`☁️ Đã đưa ${n} tài liệu lên tài khoản.`); }));
$('#tlds').addEventListener('click', e => { const b = e.target.closest('[data-tla]'); if (!b) return; const id = b.closest('[data-id]').dataset.id, r = tlTatCa().find(x => x.id === id); if (!r) return;
  withBusy(b, async () => { try { await tlHanhDong(b.dataset.tla, r, b); } catch (er) { toast('Chưa làm được: ' + (er && er.message || er)); } }); });

/* ---------- Khởi động ---------- */
/* =====================================================================
   BẢN 301 – 🧑‍🏫 DÀNH RIÊNG CHO THẦY/CÔ: tải file Word đề của mình → app tự đọc (MathType / Equation),
   tách câu, nhận đáp án → trộn đề nhiều mã → xuất PDF chuẩn LaTeX + Word (Equation sửa được).
   File gửi lên máy chủ vào mục "Tài liệu chờ up kho" – thầy Phùng duyệt, giải lại rồi mới đưa lên kho chung.
   Đọc file chạy hoàn toàn trên máy thầy cô (doc-up.js), không dùng AI.
   ===================================================================== */
const UP = { qs: [], ten: '', lop: '', file: null, fname: '', ma: '', hash: '', st: null, warnDoc: [] };
const UTOK = s => String(s || '').replace(/\u0003([\w-]+)\u0003/g, '⟦H:$1⟧');
const upB64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
async function upPng(im) {     // mọi ảnh → PNG (Word / PDF của app dùng PNG)
  if (im.ext === 'png') return upB64(im.b);
  const bm = await createImageBitmap(new Blob([im.b], { type: 'image/' + (im.ext === 'jpg' ? 'jpeg' : im.ext) }));
  const c = document.createElement('canvas'); c.width = bm.width; c.height = bm.height; c.getContext('2d').drawImage(bm, 0, 0);
  return c.toDataURL('image/png').split(',')[1];
}
const upLoai = { TN: 'Trắc nghiệm', DS: 'Đúng sai', TLN: 'Trả lời ngắn', TL: 'Tự luận' };
function upSum() {
  const c = { TN: 0, DS: 0, TLN: 0, TL: 0 }, thieu = UP.qs.filter(q => (q.loai === 'TN' && !/^[A-D]$/.test(q.da)) || (q.loai === 'DS' && !/^[ĐS]{4}$/.test(q.da)) || (q.loai === 'TLN' && !String(q.da).trim())).length;
  UP.qs.forEach(q => c[q.loai]++);
  return { c, thieu, txt: LOAI.filter(l => c[l]).map(l => `${c[l]} câu ${upLoai[l].toLowerCase()}`).join(' · ') };
}
function upVe() {
  const S = upSum(), st = UP.st || {};
  $('#upkq').hidden = !UP.qs.length; $('#uptron').hidden = !UP.qs.length;
  if (!UP.qs.length) return;
  $('#upsum').innerHTML = `<b>${UP.qs.length} câu</b> – ${S.txt}.` + (!UP.st ? ` Công thức chuẩn LaTeX · hình vẽ: ${UP.qs.reduce((a, q) => a + ((q.nd + q.op.join() + q.lg).match(/⟦H:/g) || []).length, 0)}.` : ` Công thức: ${st.mt || 0} MathType + ${st.om || 0} Equation đã chuyển chuẩn LaTeX` + (st.mtBad ? `, <b style="color:#C00000">${st.mtBad} công thức chưa đọc được</b> (giữ ảnh)` : '') + `. Hình: ${st.img || 0}` + (st.imgBad ? `, <b style="color:#C00000">${st.imgBad} hình dạng WMF/EMF chưa hiển thị được</b>` : '') + '.')
    + (S.thieu ? `<br><b style="color:#C00000">⚠ ${S.thieu} câu chưa có đáp án</b> – thầy cô chọn giúp ở danh sách dưới (câu thiếu đáp án vẫn trộn được, bảng đáp án để trống).` : '<br><b style="color:#1B7F3B">✓ Mọi câu đã có đáp án.</b>')
    + (UP.warnDoc.length ? '<br>' + UP.warnDoc.map(esc).join('<br>') : '');
  $('#uplist').innerHTML = UP.qs.map((q, i) => {
    const w = (q.warn || []).filter(x => !/đáp án|Đúng\/Sai|đáp số/i.test(x) || !q.da);
    const sel = `<select data-ul="${i}" aria-label="Loại câu">${LOAI.map(l => `<option value="${l}"${q.loai === l ? ' selected' : ''}>${upLoai[l]}</option>`).join('')}</select>`;
    let da = '';
    if (q.loai === 'TN') da = `<span class="updas">${'ABCD'.split('').map(L => `<button type="button" class="chip" data-ud="${i}" data-v="${L}" aria-pressed="${q.da === L}">${L}</button>`).join('')}</span>`;
    else if (q.loai === 'DS') da = `<span class="updas">${[0, 1, 2, 3].map(j => `<button type="button" class="chip" data-uds="${i}" data-j="${j}" aria-pressed="${(q.da || '')[j] === 'Đ'}">${'abcd'[j]}) ${(q.da || '')[j] === 'Đ' ? 'Đúng' : (q.da || '')[j] === 'S' ? 'Sai' : '?'}</button>`).join('')}</span>`;
    else if (q.loai === 'TLN') da = `<input type="text" data-ut="${i}" value="${esc(q.da || '')}" placeholder="Đáp số" style="max-width:120px">`;
    return `<div class="upq${w.length ? ' upw' : ''}"><div class="row" style="gap:8px;align-items:center"><b>Câu ${i + 1}</b>${sel}${da}<button type="button" class="btn ghost" data-ux="${i}" title="Bỏ câu này khỏi đề">✕ Bỏ câu</button></div>`
      + (w.length ? `<div class="hint" style="color:#C00000">${w.map(esc).join(' ')}</div>` : '')
      + `<div class="upnd">${tx(q.nd)}${q.op.length ? `<div class="upop">${q.op.map((o, j) => `<div><b>${q.loai === 'DS' ? 'abcd'[j] + ')' : 'ABCD'[j] + '.'}</b> ${tx(o)}</div>`).join('')}</div>` : ''}</div></div>`;
  }).join('');
  if (window.MathJax && MathJax.typesetPromise) MathJax.startup.promise.then(() => MathJax.typesetPromise([$('#uplist')])).catch(() => {});
}
async function upDoc(file) {
  if (!file) return;
  if (!/\.docx$/i.test(file.name)) return 0;
  if (file.size > 30 * 1048576) { toast('File quá lớn (trên 30 MB) – thầy cô tách đề ra file nhỏ hơn nhé.'); return; }
  $('#upstat').innerHTML = '<span class="busy"></span> Đang đọc file Word, chuyển công thức sang chuẩn LaTeX…';
  try {
    if (!window.JSZip || !window.DOCUP) throw new Error('Thư viện chưa tải xong, thầy cô thử lại sau vài giây.');
    const ab = await file.arrayBuffer(), pre = 'GU' + Date.now().toString(36).slice(-5);
    const r = await window.DOCUP.parse(ab, { prefix: pre });
    HIMG.gvup = HIMG.gvup || {};
    for (const im of r.imgs) { if (im.bad) continue; try { HIMG.gvup[im.id] = await upPng(im); } catch (e) { } }
    UP.qs = r.qs.filter(q => q.nd.trim() || q.op.length).map((q, i) => ({ id: 'U' + i, ma: '', goc: '', loai: q.loai, md: q.md || 'TH', nd: UTOK(q.nd), op: q.op.map(UTOK), da: q.da || '', lg: UTOK(q.lg), warn: q.warn, ed: '', c: 0, b: 0 }));
    UP.st = r.st; UP.warnDoc = r.warnDoc || []; UP.file = new Uint8Array(ab); UP.fname = file.name; UP.fsave = ''; UP.ma = '';
    UP.hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', ab))).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 24);
    UP.ten = (r.title || file.name.replace(/\.docx$/i, '').replace(/[_]+/g, ' ')).trim(); UP.lop = r.lop || UP.lop || '';
    $('#upten').value = UP.ten; if (UP.lop) $('#uplop').value = UP.lop;
    if (!UP.qs.length) { $('#upstat').innerHTML = '<span class="busy"></span> File Word trình bày khác chuẩn – app chuyển sang đọc bằng AI…'; return 0; }   // bản 306: tự chuyển sang AI
    $('#upstat').innerHTML = `✓ Đã đọc xong <b>${esc(file.name)}</b> – <b>${UP.qs.length}</b> câu. <a href="#" id="upaila" title="Nếu app tách câu, nhận đáp án chưa đúng">App đọc chưa đúng? Đọc lại bằng AI</a>`;
    const ai = $('#upaila'); if (ai) ai.onclick = ev => { ev.preventDefault(); upDocAI([file]); };
    upVe(); upGui();
    window.DUNGTHU && window.DUNGTHU.used('Tạo đề trộn từ file Word: ' + file.name);
    $('#upkq').scrollIntoView({ behavior: 'smooth' });
    return UP.qs.length;
  } catch (e) { console.error(e); $('#upstat').innerHTML = '<span class="busy"></span> App chưa đọc trực tiếp được file Word này – chuyển sang đọc bằng AI…'; return 0; }
}
/* ===== BẢN 306: THẦY CÔ TẢI FILE BẤT KỲ – Word (mọi kiểu trình bày), PDF, ảnh chụp/scan (nhiều ảnh), .doc/.rtf/.odt/.pptx…
   Word .docx: đọc thẳng (công thức MathType/Equation chính xác 100%); không nhận ra câu nào → tự chuyển sang AI.
   Còn lại: tách từng trang thành ảnh → máy chủ nhờ Gemini đọc (câu hỏi LaTeX, phương án, đáp án có sẵn, lời giải, khung hình)
   → app cắt hình vẽ đúng chỗ → cùng định dạng với đề Word → trộn đề, xuất Word chuẩn + PDF chuẩn LaTeX như cũ. ===== */
const upDuoi = n => (String(n || '').match(/\.(\w{1,5})$/) || ['', ''])[1].toLowerCase();
const UP_ANH = /^(png|jpe?g|webp|gif|bmp|heic|heif|tiff?)$/;
async function upChonFile(list) {
  const files = [...(list || [])].filter(Boolean); if (!files.length) return;
  if (files.length === 1 && upDuoi(files[0].name) === 'docx') { const n = await upDoc(files[0]); if (n) return; }
  await upDocAI(files);
}
let PDFJS = null;
function upPdfLib() {
  if (!PDFJS) PDFJS = import('/pdf-api/lib/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = '/pdf-api/lib/pdf.worker.min.mjs'; return m; })
    .catch(() => import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs'; return m; }));
  return PDFJS;
}
function upCanvas(src, w, h, maxL) { const s = Math.min(1, maxL / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height); return c; }
async function upAnhFile(f) {
  try { const bm = await createImageBitmap(f); return upCanvas(bm, bm.width, bm.height, 2000); }
  catch (e) { return await new Promise((res, rej) => { const u = URL.createObjectURL(f), im = new Image(); im.onload = () => { URL.revokeObjectURL(u); res(upCanvas(im, im.naturalWidth, im.naturalHeight, 2000)); };
    im.onerror = () => { URL.revokeObjectURL(u); rej(new Error(`Trình duyệt chưa mở được ảnh ${f.name} (ảnh HEIC của iPhone: thầy cô chụp màn hình ảnh đó hoặc gửi ảnh JPG nhé).`)); }; im.src = u; }); }
}
async function upPdfTrang(ab, stt) {
  const L = await upPdfLib(), doc = await L.getDocument({ data: ab, isEvalSupported: false }).promise, out = [];
  if (doc.numPages > 40) throw new Error('File PDF quá 40 trang – thầy cô tách đề ra file nhỏ hơn nhé.');
  for (let i = 1; i <= doc.numPages; i++) {
    stt(`Đang tách trang ${i}/${doc.numPages}…`);
    const p = await doc.getPage(i), v0 = p.getViewport({ scale: 1 }), sc = Math.min(2.4, 1700 / Math.max(v0.width, v0.height)), vp = p.getViewport({ scale: sc });
    const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    await p.render({ canvasContext: x, viewport: vp }).promise; out.push(c);
  }
  return out;
}
function upCat(cv, b) {                                       // cắt hình theo khung [ymin,xmin,ymax,xmax] thang 0–1000 → base64 PNG
  if (!Array.isArray(b) || b.length !== 4) return '';
  let [y0, x0, y1, x1] = b.map(Number); if ([y0, x0, y1, x1].some(v => isNaN(v))) return ''; if (y1 < y0) [y0, y1] = [y1, y0]; if (x1 < x0) [x0, x1] = [x1, x0];
  const W = cv.width, H = cv.height, pd = 8;
  const X = Math.max(0, Math.floor(x0 / 1000 * W) - pd), Y = Math.max(0, Math.floor(y0 / 1000 * H) - pd), X2 = Math.min(W, Math.ceil(x1 / 1000 * W) + pd), Y2 = Math.min(H, Math.ceil(y1 / 1000 * H) + pd);
  if (X2 - X < 24 || Y2 - Y < 24) return '';
  const c = document.createElement('canvas'); c.width = X2 - X; c.height = Y2 - Y; c.getContext('2d').drawImage(cv, X, Y, c.width, c.height, 0, 0, c.width, c.height);
  return c.toDataURL('image/png').split(',')[1];
}
async function upDocAI(files) {
  const st = h => { $('#upstat').innerHTML = h; };
  if (!tlTk()) { st('<b style="color:#C00000">Đọc file ảnh / PDF bằng AI dành cho tài khoản thành viên.</b> Thầy cô bấm <b>Đăng nhập</b> (hoặc <b>Đăng ký</b> để được dùng thử 1 tuần miễn phí) rồi tải file lên lại nhé.'); return; }
  try {
    const trang = [];
    for (const f of files) {
      const d = upDuoi(f.name);
      if (UP_ANH.test(d) || /^image\//.test(f.type)) { st(`<span class="busy"></span> Đang mở ảnh ${esc(f.name)}…`); trang.push(await upAnhFile(f)); continue; }
      let ab = await f.arrayBuffer();
      if (d !== 'pdf') {
        if (ab.byteLength > 20 * 1048576) throw new Error(`File ${f.name} quá lớn (trên 20 MB).`);
        st(`<span class="busy"></span> Đang chuyển ${esc(f.name)} sang PDF…`);
        const j = await upPost({ a: 'chuyen_pdf', ten: f.name, f: upB64(new Uint8Array(ab)) });
        if (!j || !j.ok) throw new Error((j && j.loi) || 'Chưa chuyển được file sang PDF.');
        ab = Uint8Array.from(atob(j.pdf), ch => ch.charCodeAt(0)).buffer;
      }
      trang.push(...await upPdfTrang(ab, t => st(`<span class="busy"></span> ${esc(f.name)}: ${t}`)));
    }
    if (!trang.length) throw new Error('Không có trang nào để đọc.');
    if (trang.length > 40) throw new Error('Nhiều hơn 40 trang – thầy cô tách đề ra nhé.');
    const pre = 'GA' + Date.now().toString(36).slice(-5); HIMG.gvup = HIMG.gvup || {};
    const ds = [], loiG = [], bang = [], key = (p, s) => (p || '') + '|' + s; let nc = { khu: 'de' }, ten = '', lop = '', nh = 0, con = null;
    const tim = (p, s) => ds.find(q => q.so === s && (q.phan || '') === (p || '')) || (!p ? ds.find(q => q.so === s) : null);
    const hinh = (cv, arr) => (Array.isArray(arr) ? arr : []).map(b => { const v = upCat(cv, b); if (!v) return ''; const id = pre + '_' + (++nh); HIMG.gvup[id] = v; return '⟦H:' + id + '⟧'; }).filter(Boolean).join('\n');
    const ghep = (a, b) => [a, b].filter(x => String(x || '').trim()).join('\n');
    // bản 314: đọc NHIỀU TRANG CÙNG LÚC (4 luồng; Gemini báo quá tải thì tự giảm còn 2 → 1 và chờ) rồi ghép theo đúng thứ tự trang.
    const KQ = new Array(trang.length), t0 = Date.now(); const MAXL = Math.min(6, trang.length); let xong = 0, luong = MAXL, dung = null, hang = trang.map((_, i) => i), lienOk = 0, cham = false;   // bản 316: 6 luồng, tự giảm khi quá tải rồi tự tăng lại
    const tien = () => { const tb = xong ? (Date.now() - t0) / xong : 0, con2 = tb ? Math.ceil(tb * (trang.length - xong) / 1000) : 0;
      st(`<span class="busy"></span> 🤖 AI đang đọc <b>${luong} trang cùng lúc</b> · đã xong <b>${xong}/${trang.length}</b> trang${con2 ? ` · còn khoảng <b>${con2 > 90 ? Math.ceil(con2 / 60) + ' phút' : con2 + ' giây'}</b>` : ''}…${cham ? '<br><small class="hint">Gemini đang giới hạn lượt/phút – app tự đọc chậm lại một chút rồi tăng tốc trở lại.</small>' : ''}`); };
    const docTrang = async i => {
      const anh = trang[i].toDataURL('image/jpeg', .85); let j = null;
      for (let lan = 0; lan < 5 && !(j && j.ok) && !dung; lan++) {
        try { j = await upPost({ a: 'ai_doc', anh, trang: i + 1, tong: trang.length, nc: '{}', ten: files[0].name }); } catch (e) { j = { ok: false, loi: 'Mạng chậm' }; }
        if (j && j.ok) break;
        if (j && (j.het || j.hetNgay || /hôm nay/.test(j.loi || ''))) { dung = j; break; }
        if (j && (j.quaTai || /quá nhiều người|quá tải/.test(j.loi || ''))) { lienOk = 0; cham = true; luong = Math.max(2, Math.floor(luong / 2)); tien(); await new Promise(r => setTimeout(r, 4000 * (lan + 1))); }
        else await new Promise(r => setTimeout(r, 1500 * (lan + 1)));
      }
      if (dung) throw new Error(dung.loi || 'Đã hết lượt đọc hôm nay.');
      if (!j || !j.ok) throw new Error(`Trang ${i + 1}: ${(j && j.loi) || 'chưa đọc được'}`);
      KQ[i] = j; xong++; if (++lienOk >= 2 && luong < MAXL) { luong++; lienOk = 0; if (luong === MAXL) cham = false; } tien();
    };
    tien();
    await Promise.all(Array.from({ length: MAXL }, async (_, w) => { while (hang.length) { if (w >= luong) { await new Promise(r => setTimeout(r, 1500)); if (w >= luong) continue; } const i = hang.shift(); if (i == null) break; try { await docTrang(i); } catch (e) { hang.length = 0; throw e; } } }));
    for (let i = 0; i < trang.length; i++) {
      const cv = trang[i], j = KQ[i];
      const o = j.kq || {}; con = j.con;
      if (!ten && o.tieu_de) ten = String(o.tieu_de).trim(); if (!lop && /^(6|7|8|9|10|11|12)$/.test(String(o.lop || '').trim())) lop = String(o.lop).trim();
      (o.cau || []).forEach(c => {
        const h1 = hinh(cv, c.hinh), h2 = hinh(cv, c.hinh_lg), so = parseInt(c.so, 10), op = Array.isArray(c.op) ? c.op.map(x => String(x || '').trim().replace(/^[A-Da-d]\s*[.)]\s+/, '')) : [];   // bản 312: AI lỡ ghi kèm "A." ở đầu
        const cu = c.tiep || isNaN(so) ? ds[ds.length - 1] : tim(c.phan, so);
        if (cu && (c.tiep || isNaN(so) || cu)) {
          if (c.tiep || isNaN(so)) { cu.nd = ghep(cu.nd, ghep(c.nd, h1)); if (op.length && cu.op.filter(Boolean).length < 4) cu.op = cu.op.filter(Boolean).concat(op).slice(0, 4); }
          else { if (!cu.nd.trim()) cu.nd = ghep(c.nd, h1); if (op.length === 4 && cu.op.length !== 4) cu.op = op; }
          cu.lg = ghep(cu.lg, ghep(c.lg, h2)); if (!cu.da && c.da) cu.da = String(c.da).trim(); return;
        }
        ds.push({ phan: String(c.phan || '').trim(), so, loai: c.loai, md: c.md, nd: ghep(c.nd, h1), op, da: String(c.da || '').trim(), lg: ghep(c.lg, h2) });
      });
      (o.loi_giai || []).forEach(x => loiG.push(Object.assign({}, x, { _h: hinh(cv, x.hinh_lg) })));
      (o.bang_da || []).forEach(x => bang.push(x));
      nc = { khu: o.khu_cuoi === 'lg' ? 'lg' : 'de', phan: o.phan_cuoi || (ds[ds.length - 1] || {}).phan || '', so: (ds[ds.length - 1] || {}).so || '' };
    }
    loiG.forEach(x => { const q = tim(String(x.phan || '').trim(), parseInt(x.so, 10)); if (!q) return; q.lg = ghep(q.lg, ghep(x.lg, x._h)); if (!q.da && x.da) q.da = String(x.da).trim(); });
    bang.forEach(x => { const q = tim(String(x.phan || '').trim(), parseInt(x.so, 10)); if (q && !q.da && x.da) q.da = String(x.da).trim(); });
    const PHAN = { I: 'TN', II: 'DS', III: 'TLN', IV: 'TL' };
    UP.qs = ds.filter(q => String(q.nd || '').trim() || q.op.length).map((q, i) => {
      let loai = /^(TN|DS|TLN|TL)$/.test(q.loai) ? q.loai : PHAN[q.phan] || (q.op.length === 4 ? 'TN' : 'TL');
      if ((loai === 'TN' || loai === 'DS') && q.op.length !== 4) loai = 'TL';
      let da = q.da; if (loai === 'TN') da = (da.toUpperCase().match(/^[A-D]/) || [''])[0];
      if (loai === 'DS') { da = da.toUpperCase().replace(/ĐÚNG|D/g, 'Đ').replace(/SAI/g, 'S').replace(/[^ĐS]/g, ''); if (da.length !== 4) da = ''; }
      if (loai === 'TLN') da = da.replace(/\$/g, '').trim(); if (loai === 'TL') da = '';
      const warn = []; if (!da && loai !== 'TL') warn.push(loai === 'TN' ? 'File chưa có đáp án câu này – thầy cô chọn giúp.' : loai === 'DS' ? 'File chưa có Đúng/Sai 4 ý – thầy cô bấm chọn giúp.' : 'File chưa có đáp số – thầy cô nhập giúp.');
      return { id: 'U' + i, ma: '', goc: '', loai, md: /^(NB|TH|VD|VDC)$/.test(q.md) ? q.md : loai === 'TLN' || loai === 'TL' ? 'VD' : 'TH', nd: String(q.nd || '').trim(), op: loai === 'TN' || loai === 'DS' ? q.op : [], da, lg: String(q.lg || '').trim(), warn, ed: '', c: 0, b: 0 };
    });
    if (!UP.qs.length) throw new Error('AI chưa thấy câu hỏi nào trong file – thầy cô kiểm tra file có đúng là đề / bài tập không nhé.');
    UP.st = null; UP.warnDoc = []; UP.ma = ''; UP.fname = files.length === 1 ? files[0].name : files.length + ' ảnh';
    UP.file = files.length === 1 && files[0].size < 15 * 1048576 ? new Uint8Array(await files[0].arrayBuffer()) : null; UP.fsave = '';
    if (!UP.file && files.length > 1 && window.JSZip && files.reduce((a, f) => a + f.size, 0) < 15 * 1048576) { try { const z = new JSZip(); files.forEach((f, k) => z.file(String(k + 1).padStart(2, '0') + '_' + f.name, f)); UP.file = await z.generateAsync({ type: 'uint8array' }); UP.fsave = files.length + '_anh_' + (files[0].name || 'de').replace(/\.\w+$/, '') + '.zip'; } catch (e) { UP.file = null; } }   // bản 312: nhiều ảnh → gói zip để lưu vào tài khoản
    UP.hash = UP.file ? Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', UP.file))).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 24) : '';
    UP.ten = (ten || files[0].name.replace(/\.\w+$/, '').replace(/[_]+/g, ' ')).trim(); UP.lop = lop || UP.lop || '';
    $('#upten').value = UP.ten; if (UP.lop) $('#uplop').value = UP.lop;
    const thieu = UP.qs.filter(q => q.warn.length).length;
    st(`✓ AI đã đọc xong <b>${esc(UP.fname)}</b> (${trang.length} trang) – <b>${UP.qs.length}</b> câu${thieu ? `, <b style="color:#C00000">${thieu}</b> câu chưa có đáp án (báo đỏ bên dưới)` : ''}. Thầy cô xem lại nhanh từng câu trước khi trộn đề nhé.${con != null ? ` <span class="hint">(Hôm nay còn ${con} trang đọc bằng AI.)</span>` : ''}`);
    upVe(); upGui();
    window.DUNGTHU && window.DUNGTHU.used('AI đọc file đề: ' + UP.fname);
    $('#upkq').scrollIntoView({ behavior: 'smooth' });
  } catch (e) { console.error(e); st('<b style="color:#C00000">Chưa đọc được file:</b> ' + esc(e.message || e)); }
}
function upTron() {
  if (!UP.qs.length) return;
  const L = $('#uplop').value || '12';
  UP.ten = $('#upten').value.trim() || 'ĐỀ KIỂM TRA';
  UXS = { up: true, L, tab: 'de', ma: 0, info: { ten: UP.ten, nam: $('#upnam').value.trim(), tg: $('#uptg').value, so: $('#upso').value, ma0: $('#upma').value, tc: $('#uptc').checked, tp: $('#uptp').checked } };
  const base = []; LOAI.forEach(l => UP.qs.forEach(q => { if (q.loai === l) base.push({ q, l, m: q.md, k: 'up' }); }));
  UXS.gen = { base, used: new Set(), miss: [], mode: 'cung', alt: [], uAll: new Set() };
  XS = UXS; buildVariants();
  $('#uppreview').hidden = false; $$('#uptabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.k === 'de'));
  $('#upnote').textContent = `Đã trộn ${UXS.gen.vars.length} mã đề (${UXS.gen.vars.map(v => v.ma).join(', ')}), mỗi mã ${base.length} câu.`;
  renderPreview().then(() => $('#uppreview').scrollIntoView({ behavior: 'smooth' }));
}
const upName = k => `${KIND[k]}_${slug(xi('ten'))}_Toan${XS.L}`;
async function upZip(kind) {
  if (!window.JSZip || (kind === 'word' && !window.docx)) { toast('Thư viện chưa tải xong, thầy cô thử lại sau vài giây.'); return; }
  const z = new JSZip();
  for (const k of ['de', 'da', 'dd']) {
    toast(`Đang tạo ${KIND[k]} (${kind === 'word' ? 'Word' : 'PDF'})…`, 60000);
    if (kind === 'word') z.file(upName(k) + '.docx', await buildDoc(k)); else z.file(upName(k) + '.pdf', await pdfFromHTML(htmlOfKind(k), { dd: k === 'dd' }));
  }
  toast('Đã tạo xong.'); await saveFile(`Bo_de_tron_${slug(xi('ten'))}_Toan${XS.L}_${kind === 'word' ? 'Word' : 'PDF'}.zip`, await z.generateAsync({ type: 'blob' }));
}
/* ---------- máy chủ: tài liệu chờ up kho ---------- */
const upPost = o => fetch(API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify(Object.assign(o, tlTk() || {})) }).then(r => r.json());
async function upGui() {
  if (!UP.file) { $('#upguinote').textContent = UP.qs.length ? 'Tài liệu quá lớn nên chưa lưu vào tài khoản – trộn đề, tải file vẫn dùng bình thường.' : ''; return; }
  if (!tlTk()) { $('#upguinote').innerHTML = 'Thầy cô <b>đăng nhập tài khoản thành viên</b> (hoặc đăng ký dùng thử) để tài liệu được lưu vào mục "Các tài liệu thầy cô đã đưa lên" – mở lại trên máy nào cũng được.'; return; }
  if (UP.file.length > 15 * 1048576) { $('#upguinote').textContent = 'File trên 15 MB nên chưa lưu lên máy chủ được – thầy cô vẫn trộn đề, tải file bình thường.'; return; }
  $('#upguinote').innerHTML = '<span class="busy"></span> Đang lưu tài liệu vào tài khoản…';
  const S = upSum(), data = JSON.stringify({ v: 1, ten: UP.ten, lop: $('#uplop').value, qs: UP.qs, img: Object.fromEntries(Object.entries(HIMG.gvup || {}).filter(([k]) => UP.qs.some(q => (q.nd + q.op.join() + q.lg).includes('⟦H:' + k + '⟧')))) });
  try {
    const j = await upPost({ a: 'gvu_gui', ten: UP.ten, lop: $('#uplop').value, n: UP.qs.length, ct: S.txt, thieu: S.thieu, h: UP.hash, fn: UP.fsave || UP.fname, f: upB64(UP.file), data: data.length < 4e6 ? data : '', gv: { ten: GV.ten, dv: GV.dv, sdt: GV.sdt } });
    if (j && j.ok) { UP.ma = j.ma; $('#upguinote').innerHTML = `✓ Đã lưu vào tài khoản (mã <b>${esc(j.ma)}</b>)${j.cu ? ' – file này thầy cô đã gửi trước đây' : ''}. Tài liệu đang <b>chờ thầy Phùng giải lại</b> trước khi lên kho chung.`; upDs(); }
    else $('#upguinote').textContent = (j && j.het) ? 'Phiên đăng nhập đã hết – thầy cô đăng nhập lại rồi tải file lên lần nữa nhé.' : 'Chưa lưu được lên máy chủ' + (j && j.loi ? ': ' + j.loi : '') + ' (trộn đề, tải file vẫn dùng bình thường).';
  } catch (e) { $('#upguinote').textContent = 'Không kết nối được máy chủ – trộn đề, tải file vẫn dùng bình thường.'; }
}
const UPTT = ['Chờ giải lại', 'Đang giải lại', 'Đã lên kho', 'Bỏ qua'];
async function upDs() {
  const el = $('#upds'); if (!el) return;
  if (!tlTk()) { el.innerHTML = '<p class="hint">Thầy cô đăng nhập tài khoản thành viên để xem các tài liệu đã đưa lên.</p>'; return; }
  el.innerHTML = '<p class="hint"><span class="busy"></span> Đang tải danh sách…</p>';
  try {
    const j = await upPost({ a: 'gvu_ds' }); if (!j || !j.ok) { el.innerHTML = `<p class="hint">${esc((j && j.loi) || 'Chưa tải được danh sách.')}</p>`; return; }
    const ad = !!j.admin;
    el.innerHTML = !j.ds.length ? '<p class="hint">Chưa có tài liệu nào.</p>' : `<div class="scroll"><table class="upds"><tr><th>Ngày gửi</th>${ad ? '<th>Giáo viên</th>' : ''}<th>Lớp</th><th>Tài liệu</th><th>Số câu</th><th>Trạng thái</th><th></th></tr>${j.ds.map(x => `<tr><td>${x.t ? new Date(x.t).toLocaleString('vi') : ''}</td>${ad ? `<td>${esc(x.ten || '')}<br><span class="hint">${esc(x.g)}${x.sdt ? ' · ' + esc(x.sdt) : ''}${x.dv ? '<br>' + esc(x.dv) : ''}</span></td>` : ''}<td>Toán ${esc(x.lop || '?')}</td><td><b>${esc(x.tl)}</b><br><span class="hint">${esc(x.fn || '')}</span></td><td>${x.n}<br><span class="hint">${esc(x.ct || '')}</span></td><td>${ad ? `<select data-utt="${esc(x.ma)}">${UPTT.map(t => `<option${t === x.tt ? ' selected' : ''}>${t}</option>`).join('')}</select>` : `<span class="tt${/lên kho/i.test(x.tt) ? ' x' : ''}">${esc(x.tt)}</span>`}${x.ghi ? `<br><span class="hint">${esc(x.ghi)}</span>` : ''}</td><td style="white-space:nowrap">${x.du ? `<button class="btn ghost" data-umo="${esc(x.ma)}">Mở lại để trộn</button>` : ''}${ad && x.url ? ` <a class="btn ghost" href="${esc(x.url)}" target="_blank" rel="noopener">File Word</a>` : ''}</td></tr>`).join('')}</table></div>` + (ad ? '<p class="hint">Tài khoản admin thấy tài liệu của mọi giáo viên. Thầy nhắn Claude "Giải tài liệu giáo viên gửi" (kèm mã nếu chỉ muốn giải vài tài liệu) – em giải lại toàn bộ rồi mới đưa lên kho chung + App Giáo viên + game.</p>' : '');
  } catch (e) { el.innerHTML = '<p class="hint">Không kết nối được máy chủ – thầy cô thử lại sau.</p>'; }
}
async function upMoLai(ma) {
  const j = await upPost({ a: 'gvu_lay', ma }); if (!j || !j.ok) { toast((j && j.loi) || 'Không mở được tài liệu.'); return; }
  const D = JSON.parse(j.data); HIMG.gvup = Object.assign(HIMG.gvup || {}, D.img || {});
  UP.qs = D.qs || []; UP.ten = D.ten || ''; UP.lop = D.lop || ''; UP.file = null; UP.ma = ma; UP.st = null; UP.warnDoc = [];
  $('#upten').value = UP.ten; if (UP.lop) $('#uplop').value = UP.lop; $('#upstat').innerHTML = `✓ Đã mở lại tài liệu <b>${esc(UP.ten)}</b>.`; $('#upguinote').textContent = '';
  upVe(); $('#upkq').scrollIntoView({ behavior: 'smooth' });
}
window.__upInit = () => {
  const lp = $('#uplop'); lp.innerHTML = ['6', '7', '8', '9', '10', '11', '12'].map(l => `<option value="${l}">Toán ${l}</option>`).join(''); lp.value = '12';
  const y = new Date().getFullYear(), m = new Date().getMonth(); $('#upnam').value = m >= 7 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
  ['ten', 'dv', 'sdt'].forEach(k => { $('#upg_' + k).value = GV[k] || ''; });
  $('#upfile').addEventListener('change', e => { upChonFile(e.target.files); e.target.value = ''; });
  const dz = $('#updrop');
  ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add('on'); }));
  ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove('on'); }));
  dz.addEventListener('drop', e => { const f = e.dataTransfer && e.dataTransfer.files; if (f && f.length) upChonFile(f); });
  $('#uplist').addEventListener('click', e => {
    const d = e.target.closest('[data-ud]'), s = e.target.closest('[data-uds]'), x = e.target.closest('[data-ux]');
    if (d) { UP.qs[+d.dataset.ud].da = d.dataset.v; upVe(); }
    if (s) { const q = UP.qs[+s.dataset.uds], a = (q.da && q.da.length === 4 ? q.da : '????').split(''), j = +s.dataset.j; a[j] = a[j] === 'Đ' ? 'S' : 'Đ'; q.da = a.join(''); upVe(); }
    if (x && confirm(`Bỏ câu ${+x.dataset.ux + 1} khỏi đề?`)) { UP.qs.splice(+x.dataset.ux, 1); upVe(); }
  });
  $('#uplist').addEventListener('change', e => {
    const l = e.target.closest('[data-ul]'), t = e.target.closest('[data-ut]');
    if (l) { const q = UP.qs[+l.dataset.ul]; q.loai = l.value; if (q.loai === 'TN' && q.op.length !== 4) { toast('Câu này không có đủ 4 phương án A, B, C, D.'); q.loai = q.op.length === 4 ? 'TN' : 'TL'; } if (q.loai === 'DS' && q.op.length !== 4) { toast('Câu này không có đủ 4 ý a), b), c), d).'); q.loai = 'TL'; } if ((q.loai === 'TLN' || q.loai === 'TL') && q.op.length) { q.nd = q.nd + '\n' + q.op.map((o, j) => 'ABCD'[j] + '. ' + o).join('\n'); q.op = []; } q.da = ''; upVe(); }
    if (t) UP.qs[+t.dataset.ut].da = t.value.trim();
  });
  $('#upgluu').addEventListener('click', () => { ['ten', 'dv', 'sdt'].forEach(k => { GV[k] = $('#upg_' + k).value.trim(); }); store.set('gv', GV); fillGV(); renderBanners(); toast('Đã lưu thông tin giáo viên – banner đề mang tên thầy cô.'); });
  $('#upgo').addEventListener('click', upTron);
  $('#uptabs').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b || !XS || !XS.up) return; XS.tab = b.dataset.k; $$('#uptabs button').forEach(x => x.setAttribute('aria-selected', x === b)); renderPreview(); });
  $('#upaper').addEventListener('click', e => { const m = e.target.closest('[data-ma]'); if (m && XS && XS.up) { XS.ma = +m.dataset.ma; renderPreview(); } });
  $('#updlpdf').addEventListener('click', e => withBusy(e.currentTarget, async () => { const k = XS.tab; await saveFile(upName(k) + '.pdf', await pdfFromHTML(htmlOfKind(k), { dd: k === 'dd' })); }));
  $('#updlword').addEventListener('click', e => withBusy(e.currentTarget, async () => { if (!window.docx) { toast('Thư viện Word chưa tải xong, thầy cô thử lại sau vài giây.'); return; } const k = XS.tab; await saveFile(upName(k) + '.docx', await buildDoc(k)); }));
  $('#upzipp').addEventListener('click', e => withBusy(e.currentTarget, () => upZip('pdf')));
  $('#upzipw').addEventListener('click', e => withBusy(e.currentTarget, () => upZip('word')));
  $('#upds').addEventListener('click', e => { const b = e.target.closest('[data-umo]'); if (b) withBusy(b, () => upMoLai(b.dataset.umo)); });
  $('#upds').addEventListener('change', async e => { const s = e.target.closest('[data-utt]'); if (!s) return; try { const j = await upPost({ a: 'gvu_tt', ma: s.dataset.utt, tt: s.value }); toast(j && j.ok ? 'Đã cập nhật trạng thái.' : (j && j.loi) || 'Chưa cập nhật được.'); } catch (er) { toast('Không kết nối được máy chủ.'); } });
  $('#updstai').addEventListener('click', upDs);
  upDs();
};

renderBanners();
loadKho();
/* =====================================================================
   BẢN 331 – DẠNG TOÁN GIÁO VIÊN ĐỀ XUẤT (từ Giáo án dạy thêm → 📋 Xem dạng → ➕ Thêm dạng)
   Máy chủ: AppsScript_DungThuApp.gs (dx_gui / dx_ds / dx_sua), tab "DangDeXuat" Sheet "Dùng thử App Giáo viên".
   Dạng mới khớp kiến thức bài → gửi thầy Phùng (Gmail kèm link); thầy bấm ✅ Thêm (đưa vào App cho mọi thầy cô)
   hoặc 🗑 Xoá ngay trong mục Dạng toán. Dạng đã thêm được nạp vào danh mục dạng của mọi máy và tự kéo câu khớp từ khoá.
   ===================================================================== */
const DX = { map: {}, ds: [], admin: false, tai: null };
const dxPost = o => fetch(API_ONL, { method: 'POST', redirect: 'follow', body: JSON.stringify(Object.assign(o, tlTk() || {})) }).then(r => r.json());
function dxGui(o) {
  const gv = { ten: GV.ten && GV.ten !== 'Nguyễn Văn A' ? GV.ten : '', sdt: GV.sdt && GV.sdt !== '0900.000.000' ? GV.sdt : '', dv: GV.dv || '' };
  DX.map[o.id] = { tt: 'Chờ duyệt' };
  dxPost(Object.assign({ a: 'dx_gui', gv }, o)).then(j => { if (j && j.ok) { DX.map[o.id] = { tt: 'Chờ duyệt', ma: j.ma }; DX.tai = null; } else if (j && j.het) toast('Dạng đã thêm trên máy này. Thầy cô đăng nhập Gmail thành viên để dạng mới được gửi thầy Phùng duyệt nhé.', 7000); }).catch(() => {});
}
function dxNap(ds) {   // đưa dạng đã duyệt (và dạng chờ duyệt – chỉ máy thầy Phùng) vào danh mục dạng; gỡ dạng đã xoá
  const doi = new Set();
  ds.forEach(d => { const L = String(d.L), b = String(d.b), hien = d.tt === 'Đã thêm' || (DX.admin && d.tt === 'Chờ duyệt');
    DX.map[d.id] = d; if (d.uid) DX.map[d.uid] = d;
    DG_BASE[L] = DG_BASE[L] || {}; const arr = DG_BASE[L][b] || (DG_BASE[L][b] = []);
    const bo = new Set([d.uid, hien ? '' : d.id].filter(x => x && (x !== d.id || !hien)));
    for (let i = arr.length - 1; i >= 0; i--) if (bo.has(arr[i].id)) { arr.splice(i, 1); doi.add(L); }
    if (d.uid && d.uid !== d.id && DG_USER[L] && DG_USER[L][b] && DG_USER[L][b].some(x => x.id === d.uid)) { dgSet(L, b, DG_USER[L][b].filter(x => x.id !== d.uid)); doi.add(L); }   // bản riêng của GV đề xuất → dùng bản chung
    if (!hien) return;
    const o = arr.find(x => x.id === d.id);
    if (o) { if (!o.keo) { o.keo = 1; doi.add(L); } }
    else { arr.push({ id: d.id, t: d.t, k: (d.k || []).map(kd).filter(Boolean), keo: 1 }); doi.add(L); } });
  doi.forEach(L => { if (BANKS[L]) classify(L, BANKS[L]); });
  return doi.size;
}
function dxTai(epLai) {
  if (DX.tai && !epLai) return DX.tai;
  return (DX.tai = DG_READY.then(() => dxPost({ a: 'dx_ds' })).then(j => { if (!j || !j.ok) return; DX.admin = !!j.admin; DX.ds = j.ds || []; const n = dxNap(DX.ds);
    if (n && LS && LS.L && BANKS[LS.L]) planLT(); if (DX.admin) dxVe(); }).catch(() => {}));
}
function dxVe() {
  const box = $('#dxbox'); if (!box || !DX.admin) return;
  const ds = DX.ds.filter(d => d.tt !== 'Đã xoá'), cho = ds.filter(d => d.tt === 'Chờ duyệt');
  const ma = new URLSearchParams(location.search).get('dx') || '';
  box.innerHTML = `<details class="card" ${cho.length || ma ? 'open' : ''}><summary><h2 style="display:inline">🧩 Dạng toán thầy cô đề xuất <span class="hint">(${cho.length} chờ duyệt · ${ds.length - cho.length} đã thêm)</span></h2></summary>
   <p class="hint" style="margin:8px 0">Thầy cô thêm dạng ở <b>Giáo án dạy thêm → 📋 Xem dạng</b>; app tự sinh từ khoá và xếp câu phù hợp vào dạng. Thầy bấm <b>✅ Thêm</b> để đưa dạng vào App Giáo viên cho mọi thầy cô – app tự ghi luôn vào <b>Sheet dạng toán của thầy</b> (tab LỚP, đúng chương, đánh tiếp "Dạng n") và tab Dạng toán của <b>kho chung</b> (mã kho mới); <b>🗑 Xoá</b> nếu không phù hợp (dạng đã thêm thì gỡ luôn 2 dòng đó).</p>
   ${ds.length ? `<div class="scroll"><table class="mt dxt"><thead><tr><th>Mã</th><th style="text-align:left">Lớp · Bài</th><th style="text-align:left">Tên dạng</th><th style="text-align:left">Từ khoá</th><th>Số câu</th><th style="text-align:left">Giáo viên</th><th>Trạng thái</th><th></th></tr></thead><tbody>
   ${ds.map(d => `<tr data-dx="${esc(d.ma)}" ${d.ma === ma ? 'style="outline:2px solid var(--gold)"' : ''}><td>${esc(d.ma)}${d.mk ? `<br><span class="hint">${esc(d.mk)}</span>` : ''}</td><td style="text-align:left">Toán ${esc(d.L)} · ${esc(d.bai || 'Bài ' + d.b)}</td><td style="text-align:left"><b>${esc(d.t)}</b></td><td style="text-align:left" class="hint">${esc((d.k || []).join('; '))}</td><td>${BANKS[d.L] ? BANKS[d.L].filter(q => q.ed === d.id).length : (d.nq || 0)}</td><td style="text-align:left">${esc(d.gv || d.gmail || '')}<br><span class="hint">${esc(d.ngay || '')}</span></td><td class="${d.tt === 'Chờ duyệt' ? 'cho' : 'ok'}">${esc(d.tt)}${d.gs ? `<br><span class="hint" style="font-weight:400">${esc(d.gs)}</span>` : ''}</td>
     <td><div class="row" style="gap:4px;justify-content:center;flex-wrap:nowrap"><button class="mini" data-dxa="xem">Xem câu</button>${d.tt === 'Chờ duyệt' ? '<button class="mini" data-dxa="them" style="color:var(--ok)">✅ Thêm</button>' : ''}<button class="mini" data-dxa="xoa" style="color:var(--red)">🗑 Xoá</button></div></td></tr>`).join('')}
   </tbody></table></div>` : '<p class="hint">Chưa có dạng nào được đề xuất.</p>'}</details>`;
  if (ma) { const tr = box.querySelector(`[data-dx="${CSS.escape(ma)}"]`); if (tr) setTimeout(() => tr.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300); }
}
$('#dxbox').addEventListener('click', async e => {
  const btn = e.target.closest('[data-dxa]'); if (!btn) return;
  const ma = btn.closest('tr').dataset.dx, d = DX.ds.find(x => x.ma === ma); if (!d) return; const a = btn.dataset.dxa;
  if (a === 'xem') { const S = (KHO && KHO.sgk[d.L]) || [], ch = S.find(c => c.b.some(x => x.b == d.b)); if (ch) { DT.L = String(d.L); DT.c = ch.c; await loadBank(DT.L); DT.open = d.id; await drawDT(); showSee(d.id); const r = document.querySelector(`[data-see="${CSS.escape(d.id)}"]`); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); } return; }
  if (a === 'xoa' && btn.dataset.ok !== '1') { btn.dataset.ok = '1'; btn.textContent = 'Chắc chắn?'; setTimeout(() => { btn.dataset.ok = ''; btn.textContent = '🗑 Xoá'; }, 3000); return; }
  await withBusy(btn, async () => {
    const j = await dxPost({ a: 'dx_sua', ma, tt: a === 'them' ? 'Đã thêm' : 'Đã xoá' }).catch(() => null);
    if (!j || !j.ok) { toast((j && j.loi) || 'Chưa cập nhật được – thầy thử lại.'); return; }
    await dxTai(true);
    toast((a === 'them' ? `Đã thêm dạng "${d.t}" vào App Giáo viên cho mọi thầy cô` + (j.mk ? ` – đã ghi Sheet dạng toán (${j.ghi || j.mk}).` : '.') : `Đã xoá dạng "${d.t}"` + (j.ghi ? ` (${j.ghi}).` : '.')) + (j.canh ? ' ⚠ ' + j.canh : ''), 9000);
    if (!$('#dt').hidden) drawDT();
  });
});
dxTai(); if (laAdmin()) { if (new URLSearchParams(location.search).get('dx') && location.hash.slice(1) !== 'dt') setTimeout(() => show('dt'), 0); }

show(location.hash.slice(1) || VIEWS[0]);
// bản 340: cổng cho ma-tran-up.js (tải lên ma trận + bản đặc tả) – getter để luôn lấy XS / KHO mới nhất
window.__mtx = { get XS() { return XS; }, get KHO() { return KHO; }, kd, esc, toast, saveField, setLop, rowsOf, availOf, drawParts, drawMatrix, saveXS, syncTree, genRun, get LT_READY() { return LT_READY; }, XLOPS, bkey, dgTen,
  tlTk, upPost, upB64, upPdfTrang, upAnhFile, UP_ANH, upDuoi, loadBank, poolB, GV: () => GV, laAdmin };   // bản 344: + kho từng lớp cho bảng kiểm ma trận   // bản 341: đọc ma trận từ PDF / ảnh (AI) và .doc / .xls (Drive đổi định dạng)
window.__app = { himg, rowName, daIdx, LOAI, TEN_LOAI,   /* bản 349: + cho nút 🌐 ĐĂNG WEB (dang-web.js) */
  API_ONL, tlTk, GVx: () => GV, gaRows, show, VIEWS, laAdmin, toast, pdfFromHTML, htmlOfKind, XS: () => XS, buildDoc, generate, renderPreview, search, KS, LS: () => LS, GS: () => GS, blocksToFile, ltBlocks, btBlocks, gaBlocks, blocksHTML, saveFile, withBusy, needDocx, slug, gaPlain, GV: () => GV };
}
