# Tạo cong-cu/sw.js (app Công cụ chạy không cần mạng) từ cong-cu/index.html – chạy lại mỗi khi đổi số bản ?v=
# python3 _cong_cu/tao_sw_cong_cu.py <số bản>
import re, sys, os, json
GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ban = sys.argv[1] if len(sys.argv) > 1 else 'x'
html = open(os.path.join(GOC, 'cong-cu/index.html'), encoding='utf-8').read()
ds = ['/cong-cu/', '/cong-cu/manifest.webmanifest', '/cong-cu/icon-192.png', '/cong-cu/icon-512.png', '/cong-cu/icon-maskable-512.png', '/cong-cu/apple-touch-icon.png',
      '/favicon.ico', '/favicon-32x32.png', '/assets/thay-phung-2.jpg',
      '/assets/vendor/pdfjs/pdf.min.js', '/assets/vendor/pdfjs/pdf.worker.min.js', '/assets/vendor/pdf-lib.min.js', '/assets/vendor/html2canvas.min.js']
ds += re.findall(r'(?:src|href)="(/assets/[^"]+)"', html)
ds += ['/assets/vendor/katex/fonts/' + f for f in sorted(os.listdir(os.path.join(GOC, 'assets/vendor/katex/fonts'))) if f.endswith('.woff2')]
ds += ['/assets/vendor/pdfjs/standard_fonts/' + f for f in sorted(os.listdir(os.path.join(GOC, 'assets/vendor/pdfjs/standard_fonts')))]
ds = list(dict.fromkeys(ds))
for u in ds:
    assert os.path.exists(os.path.join(GOC, u.split('?')[0].lstrip('/')) if not u.endswith('/') else os.path.join(GOC, u.lstrip('/'), 'index.html')), u
gf = re.findall(r'href="(https://fonts\.googleapis\.com/css2[^"]+)"', html)
sw = r'''/* Service worker app "Công cụ" – bản %(ban)s (tạo tự động bởi _cong_cu/tao_sw_cong_cu.py)
   • Mở app 1 lần khi có mạng → lưu toàn bộ app vào máy → mất mạng vẫn mở và dùng được (bảng viết, bút, nền, nhãn dán, dụng cụ,
     đồng hồ, bài giảng hình động, mở / lưu PDF).
   • Trang /cong-cu/: lấy mạng trước (luôn bản mới nhất), mất mạng thì dùng bản đã lưu.
   • File có ?v=… : lấy bản đã lưu, đồng thời cập nhật ngầm. Bản mới (số ?v= mới) → tự tải và lưu.            */
const BAN = 'cc-%(ban)s', NGOAI = 'cc-ngoai', LUU = %(ds)s, GF = %(gf)s;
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
''' % {'ban': ban, 'ds': json.dumps(ds, ensure_ascii=False), 'gf': json.dumps(gf)}
open(os.path.join(GOC, 'cong-cu/sw.js'), 'w', encoding='utf-8').write(sw)
print('sw.js:', len(ds), 'tệp lưu sẵn')
