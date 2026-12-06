import re, html, json, sys
BANNER = re.compile(r'^(GIÁO VIÊN TOÁN|NVP|✦.*✦|HOTLINE.*|ZALO.*|Th\.?S\.? Nguyễn Văn Phùng.*|0365[.\s]?201[.\s]?693.*|Tận tâm.*|Trang \d+\s*/\s*\d+|\d+\s*/\s*\d+|ĐĂNG KÝ HỌC.*|toanthayphung\.vn|Zalo.*0365.*)$', re.I)
Q = re.compile(r'^(Câu|CÂU|Bài|BÀI|Ví dụ|VÍ DỤ)\s+([0-9IVX]+[a-z]?)\b[.:)]?')
HEAD = re.compile(r'^(\d+(\.\d+)*\.|Dạng\s+\d+\.?|DẠNG\s+\d+\.?|[IVX]+\.)\s+\S')
PART = re.compile(r'^(PHẦN|Phần|DẠNG|Dạng|CHỦ ĐỀ|Chủ đề|ĐỀ SỐ|Đề số)\s')
STEP = re.compile(r'^(Bước\s*\d+\s*[:.])')
def fix(p):
    p = p.replace('⇐⇒', '⇔').replace('=⇒', '⇒').replace('̸=', '≠').replace(' ̸', '')
    p = re.sub(r'\)\s?2(?=[\s+−=,.;:)]|$)', ')²', p); p = re.sub(r'\)\s?3(?=[\s+−=,.;:)]|$)', ')³', p)
    if not re.search(r'\b[xyabt]1\b', p): p = re.sub(r'(?<![A-Za-zÀ-ỹ])([xytabmn])2(?=[\s+−=,.;:)]|$)', r'\1²', p); p = re.sub(r'(?<![A-Za-zÀ-ỹ])([xytabmn])3(?=[\s+−=,.;:)]|$)', r'\1³', p)
    else: p = re.sub(r'\b([xy])([12])\b', lambda m: m.group(1) + '₁₂'[int(m.group(2)) - 1], p)
    p = re.sub(r'\b([A-Z]{2})2\b', r'\1²', p)
    p = re.sub(r'\s+[a-d][)/]\s*\(\d+(,\d+)?\s*điểm\)\s*$', '', p)
    p = re.sub(r'\s*−+→\s*', ' ', p).replace('\u20d7', '')
    p = re.sub(r'\s+′', '′', p); p = re.sub(r'′\s+(?=[A-Z](′|\b))', '′', p); p = re.sub(r'◦\s*', '°', p)
    p = re.sub(r'\s+([.,;:)])', r'\1', p); p = re.sub(r'\(\s+', '(', p)
    return re.sub(r'\s+', ' ', p).strip()
def wc(s): return len(re.findall(r'[0-9A-Za-zÀ-ỹĐđ]+', s))
TOC = re.compile(r'(\.\s){4,}|\.{5,}')
PUA = re.compile('[\ue000-\uf8ff\ufffd]')
OPT = re.compile(r'^[A-D]\.\s')
def good(p):
    if re.search(r'[=+−\-×·]\s*$', p): return False
    if PUA.search(p) or re.search(r'(^|\s)[ZR](\s|$)', p): return False
    toks = p.split()
    if re.match(r'^(Đáp án|Chọn)\s*:?\s*[A-D0-9,.\-−; ]+\.?$', p): return True
    if Q.match(p) or p.startswith('Lời giải') or STEP.match(p) and len(toks) >= 3: pass
    elif OPT.match(p): return len(toks) >= 2 and not re.search(r'\b[A-D]\.\s*$', p)
    elif len(toks) < 4: return False
    letters = [t for t in toks if re.search(r'[A-Za-zÀ-ỹĐđ]{2,}', t)]
    if len(toks) >= 4 and len(letters) / len(toks) < 0.35: return False
    # stacked fraction residue: many lone digits
    lone = [t for t in toks if re.fullmatch(r'[0-9]', t)]
    if len(toks) >= 6 and len(lone) / len(toks) > 0.25: return False
    return True
def paras(txt):
    lines = [l.strip() for l in txt.replace('\f', '\n\n').split('\n')]
    out, cur = [], []
    for l in lines:
        if not l or BANNER.match(l):
            if cur: out.append(' '.join(cur)); cur = []
            continue
        # new logical paragraph at question/step/answer markers
        if cur and (Q.match(l) or STEP.match(l) or HEAD.match(l) or l.startswith(('•', 'Hình ')) or l.startswith(('Lời giải', 'Kết luận', 'Đáp án:', 'Chọn ', 'Ví dụ', 'Nhận xét', 'Lưu ý', 'Phân tích', 'Cách '))):
            out.append(' '.join(cur)); cur = []
        cur.append(l)
    if cur: out.append(' '.join(cur))
    return [fix(p) for p in out if p.strip()]
def build(txt, target=950, cap=1700):
    ps = paras(txt)
    # skip cover/header: start at first question/part marker
    st = next((i for i, p in enumerate(ps) if Q.match(p) or PART.match(p)), 0)
    blocks, cur = [], []
    for p in ps[st:]:
        if Q.match(p) and cur: blocks.append(cur); cur = []
        cur.append(p)
    if cur: blocks.append(cur)
    out, n = [], 0
    for b in blocks:
        if not Q.match(b[0]) or not good(b[0]) or TOC.search(b[0]) or re.match(r'\s*[,–\-]', b[0][len(Q.match(b[0]).group(0)):]) or any(re.search(r'Thống kê theo|Ma trận|Ch\.[IVX]+\b|Mức độ\s*$', p) for p in b): continue
        steps = [p for p in b if STEP.match(p) or p.startswith('Kết luận')]
        gsteps = [p for p in steps if good(p)]
        if steps and len(gsteps) < len(steps): continue
        opts = [p for p in b if OPT.match(p)]
        okopts = all(good(p) for p in opts)
        kept = [p for p in b if good(p) and (okopts or not OPT.match(p))]
        w = sum(wc(p) for p in kept)
        if w < 20: continue
        if n + w > cap and n >= target: break
        out.append(kept); n += w
        if n >= target: break
    return out, n
def merge_opts(b):
    out = []
    for p in b:
        if OPT.match(p) and out and (OPT.match(out[-1]) or out[-1].startswith('OPTS|')):
            prev = out.pop(); prev = prev[5:] if prev.startswith('OPTS|') else prev
            out.append('OPTS|' + prev + '\u2003' + p)
        else: out.append(p)
    return out
def strict(p):
    if not good(p) or TOC.search(p): return False
    if re.search(r'=\s*=|=\.|\(\)|√\s|\s[a-zA-Z]\s[a-zA-Z]\s[a-zA-Z]\s', p): return False
    toks = p.split(); one = [t for t in toks if len(t) == 1]
    return len(one) / max(1, len(toks)) <= 0.18
def clean_prefix(p):
    toks = p.split(); out = []; i = 0; run = 0
    for t in toks:
        if '√' in t or PUA.search(t) or re.fullmatch(r'[ZR∫∑]', t): break
        run = run + 1 if (len(t) == 1 and t not in 'ABCDaeoyx') else 0
        if run >= 2: out = out[:-1]; break
        out.append(t)
    while out and re.fullmatch(r'[=+−\-×·:,(]|[a-d][)/]?', out[-1]): out.pop()
    q = ' '.join(out)
    return (q + ('…' if len(out) < len(toks) else '')) if wc(q) >= 8 else ''
def build_any(txt, target=950, cap=1700, floor=700):
    b, n = build(txt, target, cap)
    if n >= target: return b, n
    ps = paras(txt)
    used = set(p for bl in b for p in bl)
    # tier 2: question statements whose solution has formulas we cannot show cleanly
    blocks, cur = [], []
    for p in ps:
        if Q.match(p) and cur: blocks.append(cur); cur = []
        if cur or Q.match(p): cur.append(p)
    if cur: blocks.append(cur)
    extra = []
    for bl in blocks:
        st = bl[0]
        if st in used or any(bl[0] == x[0] for x in b) or TOC.search(st) or re.search(r'Thống kê theo|Ch\.[IVX]+\b', ' '.join(bl)) or re.match(r'\s*[,–\-]', st[len(Q.match(st).group(0)):]): continue
        q = st if strict(st) else clean_prefix(st)
        if not q or wc(q) < 10: continue
        extra.append([q, 'NOTE|']); n += wc(q); used.add(st)
        if n >= target: break
    b = b + extra
    if n >= floor: return b, n
    seq, m, seen = [], 0, set()
    for p in ps:
        if p in used or p in seen or re.fullmatch(r'\d+', p): continue
        seen.add(p)
        if HEAD.match(p) and wc(p) <= 18 and not TOC.search(p):
            seq.append('H|' + p); continue
        if strict(p) and wc(p) >= 10:
            seq.append(p); m += wc(p)
        if n + m >= target: break
    clean = []
    for i, p in enumerate(seq):
        if p.startswith('H|') and (i + 1 == len(seq) or seq[i + 1].startswith('H|')): continue
        clean.append(p)
    if m >= 60: b = b + [['SEQ|'] + clean]; n += m
    return b, n
def to_html(blocks):
    h = []
    for b in blocks:
        b = merge_opts(b)
        if b and b[0] == 'SEQ|':
            for p in b[1:]:
                if p.startswith('H|'): h.append(f'<h3>{html.escape(p[2:])}</h3>')
                else: h.append(f'<p>{html.escape(p, quote=False)}</p>')
            continue
        for i, p in enumerate(b):
            e = html.escape(p, quote=False)
            m = Q.match(p)
            if i == 0 and m:
                head = m.group(0).rstrip('.:)')
                rest = e[len(m.group(0)):].strip()
                h.append(f'<h3>{html.escape(head)}</h3>')
                if rest: h.append(f'<p>{rest}</p>')
            elif p == 'NOTE|':
                h.append('<p class="nd-note"><em>Lời giải chi tiết từng bước của câu này có trong file PDF bên dưới.</em></p>')
            elif p.startswith('OPTS|'):
                h.append(f'<p class="nd-opt">{e[5:]}</p>')
            elif PART.match(p) and wc(p) < 40:
                h.append(f'<p class="nd-part"><strong>{e}</strong></p>')
            elif p.startswith('Lời giải'):
                h.append(f'<p class="nd-lg"><strong>Lời giải</strong>{e[8:]}</p>' if len(p) > 9 else '<p class="nd-lg"><strong>Lời giải</strong></p>')
            elif STEP.match(p):
                s = STEP.match(p).group(1)
                h.append(f'<p><strong class="nd-b">{html.escape(s)}</strong>{e[len(s):]}</p>')
            elif p.startswith('Kết luận'):
                h.append(f'<p class="nd-kl"><strong>Kết luận:</strong>{e[9:]}</p>')
            else:
                h.append(f'<p>{e}</p>')
    return '\n'.join(h)
if __name__ == '__main__':
    t = open(sys.argv[1], encoding='utf-8', errors='ignore').read()
    b, n = build_any(t)
    print(n, len(b)); print(to_html(b)[:4000])
