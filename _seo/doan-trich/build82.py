import os, re, json, shutil, html, sys, csv
sys.path.insert(0, '/home/claude/scripts')
from make_nd import vcase
SRC = '/home/claude/site/src'; OUT = '/home/claude/site/build'; D = '/home/claude/data'
shutil.rmtree(OUT, ignore_errors=True); shutil.copytree(SRC, OUT)
docs = json.load(open(f'{D}/docs.json'))
CSS = ('<style>.nd{max-width:980px;margin:26px auto 10px;padding:22px 26px;background:#fff;border:1px solid #e8dcb8;border-radius:14px;'
       'line-height:1.75;color:#1f2937;box-shadow:0 8px 22px rgba(11,31,58,.06)}.nd h2{font-family:"Playfair Display",serif;color:#0b1f3a;font-size:24px;margin:0 0 12px}'
       '.nd h3{color:#0b1f3a;font-size:18px;margin:22px 0 6px;padding-left:10px;border-left:4px solid #d4af37}.nd p{margin:6px 0}'
       '.nd .nd-src{background:#fbf6e6;border-left:4px solid #d4af37;padding:10px 14px;border-radius:8px;font-size:15px}'
       '.nd .nd-opt{font-weight:600;color:#0b1f3a}.nd .nd-b{color:#1d4ed8}.nd .nd-kl{color:#b91c1c}.nd .nd-lg{margin-top:10px;color:#0b1f3a}'
       '.nd .nd-note{color:#5b6886;font-size:14.5px}@media(max-width:640px){.nd{padding:16px 14px}.nd h2{font-size:21px}}</style>')
os.makedirs(f'{OUT}/nd', exist_ok=True)
n = 0
for f in os.listdir(f'{D}/nd'):
    t = open(f'{D}/nd/{f}', encoding='utf-8').read().replace('<section class="nd" id="noi-dung">', '<section class="nd" id="noi-dung">' + CSS, 1)
    open(f'{OUT}/nd/{f}', 'w', encoding='utf-8').write(t); n += 1
# handmade pages: insert the excerpt right after the hero section
hm = 0
for d in os.listdir(f'{OUT}/tai-lieu'):
    p = f'{OUT}/tai-lieu/{d}/index.html'
    if not os.path.isfile(p) or not os.path.exists(f'{OUT}/nd/{d}.html'): continue
    h = open(p, encoding='utf-8').read()
    if 'id="noi-dung"' in h: continue
    nd = open(f'{OUT}/nd/{d}.html', encoding='utf-8').read()
    i = h.find('<section class="hero"'); j = h.find('</section>', i) if i >= 0 else -1
    if j >= 0: h = h[:j + 10] + '\n' + nd + h[j + 10:]
    else: h = h.replace('</main>', nd + '</main>', 1)
    open(p, 'w', encoding='utf-8').write(h); hm += 1
# copies of the home page for routes handled in the browser (needed once 404.html exists)
idx = open(f'{OUT}/index.html', encoding='utf-8').read()
# --- prerender homepage lists (JavaScript replaces them with live data) ---
def ddate(s):
    m = re.match(r'(\d{1,2})/(\d{1,2})/(\d{4})', s or ''); return f'{m[3]}-{int(m[2]):02d}-{int(m[1]):02d}' if m else ''
ds = sorted(docs, key=lambda x: (ddate(x['ngay']), -x['row']), reverse=True)
def card(href, ten, lop, loai, ngay, mota, btn):
    lop = ', '.join(lop) if isinstance(lop, list) else str(lop or ''); loai = ', '.join(loai) if isinstance(loai, list) else str(loai or '')
    b = (f'<span class="bdg">Lớp {html.escape(lop)}</span>' if lop else '') + (f'<span class="bdg g">{html.escape(loai)}</span>' if loai else '')
    return (f'<article class="doc"><div class="doc-top"><div class="ico">📚</div><h3><a href="{href}">{html.escape(ten)}</a></h3></div>'
            f'<div class="badges">{b}</div>' + (f'<p class="desc">{html.escape(mota[:170])}</p>' if mota else '') +
            (f'<div class="meta">Đăng ngày {html.escape(ngay)}</div>' if ngay else '') + f'<div class="acts"><a class="btn btn-gold" href="{href}">{btn}</a></div></article>')
loai = lambda x: 'Đề offline' if re.sub(r'\s', '', x.lower()) in ('đềthi', 'đềkiểmtra', 'đềôntập') else x
docs_html = ''.join(card('/tai-lieu/' + x['slug'], vcase(x['ten']), x['lop'], loai(x['loai']), x['ngay'], x['mota'], 'Xem tài liệu') for x in ds[:24])
try:
    tin = json.load(open(f'{OUT}/assets/tin-moi.json', encoding='utf-8'))
except Exception: tin = []
tin_html = ''.join(card(f"/{t['sec']}/{t['slug']}" + ('/' if t['sec'] == 'bai-viet' else ''), t['ten'], t.get('lop', ''), t.get('loai', ''),
                        '/'.join(reversed(t.get('ngay', '').split('-'))), '', 'Xem chi tiết') for t in tin[:12])
idx = idx.replace('<div class="docs" id="ttList"><div class="empty">Đang tải tin…</div></div>', f'<div class="docs" id="ttList">{tin_html}</div>', 1)
idx = idx.replace('<div class="docs" id="docs"></div>', f'<div class="docs" id="docs">{docs_html}</div>', 1)
from datetime import date
ym = date.today().strftime('-%m-').join(['', '']) 
month = sum(1 for x in docs if ddate(x['ngay'])[:7] == date.today().strftime('%Y-%m'))
idx = idx.replace('<b id="stDocs">0</b>', f'<b id="stDocs">{len(docs)}</b>', 1).replace('<b id="stNew">0</b>', f'<b id="stNew">{month}</b>', 1)
idx = idx.replace('Đang hiển thị <b>tài liệu mẫu</b>. Sau khi thầy dán link Google Sheet vào phần CẤU HÌNH, web sẽ hiện danh sách thật.', 'Đang cập nhật danh sách tài liệu mới nhất…')
idx = re.sub(r'Đang hiển thị <b>đề mẫu</b>\. Sau khi thầy dán link tab “Luyện đề” của Google Sheet vào phần CẤU HÌNH, web sẽ hiện đề thật\.?', 'Đang cập nhật danh sách đề online mới nhất…', idx)
for k in ('vOn', 'vToday', 'vYest', 'vMonth', 'vTotal'): idx = idx.replace(f'<b id="{k}">…</b>', f'<b id="{k}">–</b>')
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(idx)
for name in ('tro-choi', 'giao-vien'): open(f'{OUT}/{name}.html', 'w', encoding='utf-8').write(idx)
print('nd', n, 'handmade', hm, 'docs prerender', len(ds[:24]), 'tin', len(tin[:12]), 'month', month)
# --- 404 page, headers, keep excerpt when template pages re-render ---
shutil.copy('/home/claude/scripts/404.html', f'{OUT}/404.html')
with open(f'{OUT}/_headers', 'a', encoding='utf-8') as fh:
    fh.write('\n# Bản 82 (25/11/2026): đoạn trích nội dung tài liệu – chỉ để Worker ghép vào trang /tai-lieu/…, không lập chỉ mục riêng\n/nd/*\n  X-Robots-Tag: noindex\n  Cache-Control: public, max-age=3600\n/404.html\n  X-Robots-Tag: noindex\n')
import glob
NEW = '  const ND=document.getElementById("noi-dung"); render(d,all);\n  if(ND){ const h=document.querySelector("#app section.hero"); if(h) h.after(ND); else document.getElementById("app").appendChild(ND); } // bản 82: giữ đoạn trích nội dung do Worker dựng sẵn\n'
pc = 0
for f in glob.glob(f'{OUT}/tai-lieu/*.html'):
    s = open(f, encoding='utf-8').read()
    if '  render(d,all);\n' in s and 'bản 82: giữ đoạn trích' not in s:
        open(f, 'w', encoding='utf-8').write(s.replace('  render(d,all);\n', NEW, 1)); pc += 1
print('404 ok, patched', pc)
# --- lengthen the short static blog posts (original content, inserted before the Q&A) ---
from bv_extra import EXTRA
bv = 0
for slug, extra in EXTRA.items():
    p = f'{OUT}/bai-viet/{slug}/index.html'
    s = open(p, encoding='utf-8').read()
    mark = '\n      <h2 id="hoi-dap">'
    if 'id="tu-luyen"' in s or 'id="ke-hoach-4-tuan"' in s or 'id="vi-du-tinh-diem"' in s or 'id="lich-mau"' in s or mark not in s: continue
    s = s.replace(mark, '\n' + extra + mark, 1)
    open(p, 'w', encoding='utf-8').write(s); bv += 1
print('blog posts lengthened', bv)
# --- tools + guide ---
os.makedirs(f'{OUT}/_seo/doan-trich', exist_ok=True)
for f in ('common.py', 'extract.py', 'make_nd.py', 'fetch_lists.py', 'fetch_pdfs.py', 'build82.py', 'bv_extra.py', '404.html'):
    shutil.copy(f'/home/claude/scripts/{f}', f'{OUT}/_seo/doan-trich/{f}')
g = open(f'{OUT}/HUONG-DAN.txt', encoding='utf-8').read()
head = '''★ BẢN 82 MỚI (25/11/2026) – CHUẨN BỊ ĐĂNG KÝ GOOGLE ADSENSE
   - Kéo thả CẢ FILE ZIP này vào Cloudflare > toanthayphung > Create deployment (như bản 81).
   - SAU ĐÓ thay mã Worker "toanthayphung-seo" bằng file worker_ban82.js (Edit code > Ctrl+A > dán > Deploy).
   - Có gì mới:
     • 472 trang tài liệu có mục "Trích nội dung tài liệu" (đề bài + lời giải từng bước, trích từ file PDF)
       kèm dòng "Nguồn" ghi rõ đơn vị ra đề gốc → mỗi trang trên 1.000 chữ (trước đây ~250–700 chữ).
       File trích nằm ở thư mục nd/ (nd/<tên-trang>.html), Worker tự ghép vào trang /tai-lieu/<tên-trang>.
     • Trang 404 thật (404.html): đường dẫn sai không còn hiện trang chủ (Google báo lỗi "soft 404").
       Vì vậy /tro-choi và /giao-vien có file riêng tro-choi.html, giao-vien.html (bản sao trang chủ).
       ⚠ Khi sửa index.html, nhớ chép đè sang tro-choi.html và giao-vien.html.
     • Trang chủ dựng sẵn 12 tin mới, 24 tài liệu mới và số liệu thống kê ngay trong HTML (Google đọc được
       không cần chờ JavaScript); bỏ các dòng "Đang tải tin…", "tài liệu mẫu…".
     • 7 bài viết ngắn được viết thêm (bài tập tự luyện có đáp số, lỗi sai thường gặp…) → mỗi bài trên 850 chữ.
   - Tài liệu mới đăng sau bản này: chưa có file nd/… thì trang vẫn hiện bình thường, chỉ chưa có đoạn trích.
     Công cụ tạo đoạn trích: _seo/doan-trich/ (fetch_lists.py → fetch_pdfs.py → pdftotext → make_nd.py → build82.py).

'''
open(f'{OUT}/HUONG-DAN.txt', 'w', encoding='utf-8').write(g.replace('★ BẢN 81 MỚI', head + '★ BẢN 81', 1))
shutil.copy('/home/claude/site/worker/worker.js', f'{OUT}/_seo/worker_ban82.js')
print('guide ok')
