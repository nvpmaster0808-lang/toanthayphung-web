/* Service worker app "Công cụ" – bản 376 (tạo tự động bởi _cong_cu/tao_sw_cong_cu.py)
   • Mở app 1 lần khi có mạng → lưu toàn bộ app vào máy → mất mạng vẫn mở và dùng được (bảng viết, bút, nền, nhãn dán, dụng cụ,
     đồng hồ, bài giảng hình động, mở / lưu PDF).
   • Trang /cong-cu/: lấy mạng trước (luôn bản mới nhất), mất mạng thì dùng bản đã lưu.
   • File có ?v=… : lấy bản đã lưu, đồng thời cập nhật ngầm. Bản mới (số ?v= mới) → tự tải và lưu.            */
const BAN = 'cc-376', NGOAI = 'cc-ngoai', LUU = ["/cong-cu/", "/cong-cu/manifest.webmanifest", "/cong-cu/icon-192.png", "/cong-cu/icon-512.png", "/cong-cu/icon-maskable-512.png", "/cong-cu/apple-touch-icon.png", "/favicon.ico", "/favicon-32x32.png", "/assets/thay-phung-2.jpg", "/assets/vendor/pdfjs/pdf.min.js", "/assets/vendor/pdfjs/pdf.worker.min.js", "/assets/vendor/pdf-lib.min.js", "/assets/vendor/html2canvas.min.js", "/assets/vendor/katex/katex.min.css?v=0.16.11", "/assets/cong-cu/cc.css?v=376", "/assets/vendor/katex/katex.min.js?v=0.16.11", "/assets/vendor/katex/contrib/auto-render.min.js?v=0.16.11", "/assets/cong-cu/cc-core.js?v=179", "/assets/cong-cu/cc-tools.js?v=179", "/assets/cong-cu/cc-mh.js?v=372", "/assets/cong-cu/cc-hinh.js?v=218", "/assets/cong-cu/cc-hinh3d.js?v=376", "/assets/cong-cu/cc-nhan174.js?v=234", "/assets/phien-tv.js?v=226", "/assets/cong-cu/cc-toan174.js?v=372", "/assets/cong-cu/cc-mohinh175.js?v=376", "/assets/cong-cu/cc-congcu179.js?v=180", "/assets/cong-cu/cc-co181.js?v=181", "/assets/cong-cu/cc-taphop181.js?v=181", "/assets/cong-cu/cc-mien181.js?v=181", "/assets/cong-cu/cc-bbt181.js?v=181", "/assets/cong-cu/cc-ltg181.js?v=181", "/assets/cong-cu/cc-nhom181.js?v=181", "/assets/cong-cu/cc-bienhinh181.js?v=181", "/assets/cong-cu/cc-viet.js?v=376", "/assets/cong-cu/cc-chupmay214.js?v=372", "/assets/cong-cu/cc-chieu182.js?v=243", "/assets/cong-cu/cc-thuvien.js?v=189", "/assets/cong-cu/cc-gv243.js?v=243", "/assets/cong-cu/cc-ui.js?v=184", "/assets/vendor/katex/fonts/KaTeX_AMS-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Caligraphic-Bold.woff2", "/assets/vendor/katex/fonts/KaTeX_Caligraphic-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Fraktur-Bold.woff2", "/assets/vendor/katex/fonts/KaTeX_Fraktur-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Main-Bold.woff2", "/assets/vendor/katex/fonts/KaTeX_Main-BoldItalic.woff2", "/assets/vendor/katex/fonts/KaTeX_Main-Italic.woff2", "/assets/vendor/katex/fonts/KaTeX_Main-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Math-BoldItalic.woff2", "/assets/vendor/katex/fonts/KaTeX_Math-Italic.woff2", "/assets/vendor/katex/fonts/KaTeX_SansSerif-Bold.woff2", "/assets/vendor/katex/fonts/KaTeX_SansSerif-Italic.woff2", "/assets/vendor/katex/fonts/KaTeX_SansSerif-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Script-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Size1-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Size2-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Size3-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Size4-Regular.woff2", "/assets/vendor/katex/fonts/KaTeX_Typewriter-Regular.woff2", "/assets/vendor/pdfjs/standard_fonts/FoxitDingbats.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitFixed.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitFixedBold.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitFixedBoldItalic.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitFixedItalic.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitSerif.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitSerifBold.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitSerifBoldItalic.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitSerifItalic.pfb", "/assets/vendor/pdfjs/standard_fonts/FoxitSymbol.pfb", "/assets/vendor/pdfjs/standard_fonts/LICENSE_FOXIT", "/assets/vendor/pdfjs/standard_fonts/LICENSE_LIBERATION", "/assets/vendor/pdfjs/standard_fonts/LiberationSans-Bold.ttf", "/assets/vendor/pdfjs/standard_fonts/LiberationSans-BoldItalic.ttf", "/assets/vendor/pdfjs/standard_fonts/LiberationSans-Italic.ttf", "/assets/vendor/pdfjs/standard_fonts/LiberationSans-Regular.ttf"], GF = ["https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap"];
self.addEventListener('install', e => { e.waitUntil((async () => {
  const c = await caches.open(BAN);
  await Promise.all(LUU.map(u => fetch(u, { cache: 'reload' }).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})));
  try { const n = await caches.open(NGOAI); for (const g of GF) { const r = await fetch(g); if (!r.ok) continue; const css = await r.clone().text(); await n.put(g, r);
      const fs = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => m[1]); await Promise.all(fs.map(f => fetch(f, { mode: 'cors' }).then(x => { if (x.ok) return n.put(f, x); }).catch(() => {}))); } } catch (er) {}
  await self.skipWaiting(); })()); });
self.addEventListener('activate', e => { e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('cc-') && k !== BAN && k !== NGOAI) await caches.delete(k);
  await self.clients.claim(); (await self.clients.matchAll({ type: 'window' })).forEach(c => c.postMessage({ cc: 'offline', ban: BAN })); })()); });
async function moiTruoc(req) {      // trang: mạng trước (chờ tối đa 4 giây), mất mạng thì bản đã lưu
  const c = await caches.open(BAN);
  try { const r = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('cham')), 4000))]); if (r && r.ok) { c.put('/cong-cu/', r.clone()); return r; } if (r) return r; } catch (er) {}
  return (await c.match('/cong-cu/')) || (await caches.match(req)) || new Response('<meta charset=utf-8><p style="font:16px sans-serif;padding:30px">Chưa lưu app trên máy này – thầy cô mở app 1 lần khi có mạng nhé.</p>', { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
async function luuTruoc(req, ten) {      // file: bản đã lưu trước, cập nhật ngầm
  const c = await caches.open(ten), cu = await c.match(req);
  const moi = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => null);
  return cu || (await moi) || Response.error();
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return; const u = new URL(req.url);
  if (u.origin === location.origin) {
    if (req.mode === 'navigate') { if (u.pathname.startsWith('/cong-cu')) e.respondWith(moiTruoc(req)); return; }
    if (u.pathname.startsWith('/assets/') || u.pathname.startsWith('/cong-cu/') || u.pathname.startsWith('/favicon')) e.respondWith(luuTruoc(req, BAN));
    return;
  }
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(luuTruoc(req, NGOAI));
});
