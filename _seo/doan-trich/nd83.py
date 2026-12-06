import sys, re, json, html, os
sys.path.insert(0, '/home/claude/scripts')
from extract import build_any, merge_opts, Q, STEP, wc
from make_nd import nguon
from de_go_lai import DE, SOL, SOL_ADD, DAP
D = '/home/claude/data'
BROKEN = [re.compile(p) for p in [r'(^|\s)[−-]\.', r'[A-Za-zÀ-ỹ)]\.\s+\d{1,4}\s*$', r'\s\d{1,3}\s*$', r'=\s*[,.]', r'\.\.\s', r'\s[=+·]\s*$', r'\b\d+\s+\d+\s+\d+\s+\d+\b', r'\b[A-Z]{1,2} \d\b', r'\b\d2 [−-] \d2\b']]
def broken(p): return any(r.search(p) for r in BROKEN)
def sol_blocks(txt):
    b, n = build_any(txt, target=2400, cap=4000, floor=700)
    out = []
    for blk in b:
        blk = merge_opts(blk)
        if not blk or blk[0] == 'SEQ|': continue
        m = Q.match(blk[0])
        if not m: continue
        i = next((k for k, p in enumerate(blk) if p.startswith('Lời giải')), None)
        if i is None: continue
        sol = []
        for p in blk[i + 1:]:
            if p == 'NOTE|' or re.match(r'^(II|III|[AB])\.\s', p) or re.match(r'^[IVX]+\.\s*(TỰ LUẬN|Câu hỏi)', p): continue
            p = re.split(r'\s*Bảng đáp án', p)[0].strip()
            p = re.sub(r'°(?=[A-Za-zÀ-ỹ])', '° ', p)
            p = re.sub(r'\b([A-Za-z])(i\+1|[1-7]|i)\b', lambda m: m.group(1) + ''.join({'1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','i':'ᵢ','+':'₊'}[c] for c in m.group(2)), p)
            if p: sol.append(p)
        if len(sol) < 2 or any(broken(p) for p in sol): continue
        out.append((m.group(0).rstrip('.:) '), sol))
    return out
def esc(s): return html.escape(s, quote=False)
def render_de(de, slug):
    h = ['<h3>Đề bài</h3>', f'<p class="nd-part"><em>{esc(de["info"])}</em></p>']
    mode = 'tl'
    num = 'hai-phong' in slug
    for it in de['items']:
        if it[0] == 'h':
            t = it[1].lower()
            mode = 'mcq' if ('trắc nghiệm' in t and 'đúng sai' not in t and 'trả lời ngắn' not in t and not t.startswith('a.')) else ('ds' if 'đúng sai' in t else ('tl' if 'tự luận' in t or 'trả lời ngắn' in t else mode))
            h.append(f'<p class="nd-part"><strong>{esc(it[1])}</strong></p>'); continue
        _, lab, body, subs = it
        h.append(f'<p><strong class="nd-q">{esc(lab)}</strong> {esc(body)}</p>')
        if not subs: continue
        if mode == 'mcq': labs = ['A.', 'B.', 'C.', 'D.']
        elif mode == 'ds': labs = ['a)', 'b)', 'c)', 'd)']
        elif num: labs = ['1)', '2)', '3)', '4)']
        else: labs = ['a)', 'b)', 'c)', 'd)']
        h.append('<ul class="nd-opts">' + ''.join(f'<li>{labs[k]} {esc(x)}</li>' for k, x in enumerate(subs)) + '</ul>')
    return '\n'.join(h)
def render_sol(blocks, limit_words=900):
    h = ['<h3>Trích lời giải chi tiết</h3>', '<p>Thầy trích lời giải một số câu tiêu biểu. Lời giải đầy đủ tất cả các câu, kèm hình vẽ và biểu điểm, có trong khung đọc PDF phía trên (file “Đề + Đáp án”).</p>']
    words = 0
    for lab, sol in blocks:
        part = [f'<h4>Lời giải {esc(lab)}</h4>']
        for p in sol:
            e = esc(p)
            s = STEP.match(p)
            if s: part.append(f'<p><strong class="nd-b">{esc(s.group(1))}</strong>{e[len(s.group(1)):]}</p>')
            elif p.startswith('Kết luận'): part.append(f'<p class="nd-kl"><strong>Kết luận:</strong>{e[9:]}</p>')
            else: part.append(f'<p>{e}</p>')
        h += part; words += sum(wc(p) for p in sol)
        if words > limit_words: break
    return '\n'.join(h), words
KATEX = ('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">'
         '<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>'
         '<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>'
         '<script>(function(){function go(){var e=document.getElementById("noi-dung");if(!e||!window.renderMathInElement){return setTimeout(go,300)}'
         'if(e.dataset.km)return;e.dataset.km=1;renderMathInElement(e,{delimiters:[{left:"\\\\[",right:"\\\\]",display:true},{left:"\\\\(",right:"\\\\)",display:false}],throwOnError:false})}'
         'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();</script>')
def main():
    docs = {x['slug']: x for x in json.load(open(f'{D}/docs_all.json'))}
    os.makedirs(f'{D}/nd83', exist_ok=True)
    for slug, de in DE.items():
        x = docs[slug]; txt = open(f'{D}/txt/{slug}.txt', encoding='utf-8', errors='ignore').read()
        sol, w = render_sol(SOL.get(slug) or (sol_blocks(txt)[:3] + SOL_ADD.get(slug, [])), 2000 if (slug in SOL or slug in SOL_ADD) else 900)
        if slug in DAP: sol = sol.replace('<h3>Trích lời giải chi tiết</h3>', f'<h3>Bảng đáp án</h3>\n<p>{esc(DAP[slug])}</p>\n<h3>Trích lời giải chi tiết</h3>', 1)
        intro = ('<p>Dưới đây là toàn bộ đề bài (thầy gõ lại để các em đọc ngay trên web, tìm kiếm và ôn tập dễ dàng) cùng phần trích lời giải chi tiết. '
                 'Bản đầy đủ có hình vẽ, công thức trình bày chuẩn và biểu điểm, các em xem trong khung đọc PDF hoặc tải về ở phía trên.</p>')
        out = f'<section class="nd" id="noi-dung"><h2>Nội dung đề và trích lời giải</h2>\n{nguon(x, txt)}\n{intro}\n{render_de(de, slug)}\n{sol}\n{KATEX}\n</section>\n'
        open(f'{D}/nd83/{slug}.html', 'w', encoding='utf-8').write(out)
        t = re.sub(r'<script[\s\S]*?</script>|<link[^>]*>', '', out); t = html.unescape(re.sub(r'<[^>]+>', ' ', t)); t = re.sub(r'\\[a-z]+|[{}\\]', ' ', t)
        print(slug[:60], 'words', len(re.findall(r'[0-9A-Za-zÀ-ỹĐđ]+', t)), 'sol words', w)
main()
