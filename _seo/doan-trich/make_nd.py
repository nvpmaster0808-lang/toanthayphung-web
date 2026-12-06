import sys, os, re, json, html
sys.path.insert(0, '/home/claude/scripts')
from extract import build_any, to_html, wc, paras
from common import norm
D = '/home/claude/data'
docs = json.load(open(f'{D}/docs.json'))
ORG = re.compile(r'^(SỞ|PHÒNG|UBND|ỦY BAN|TRƯỜNG|CỤM|BỘ GIÁO DỤC|ĐẠI HỌC|HỘI|LIÊN TRƯỜNG|BAN)\b', re.I)
KEEP = {'thcs','thpt','gd&đt','gdđt','ubnd','hk1','hk2','ghk1','ghk2','hki','hkii','hsg','tn','vdc','đgnl','hsa','tsa','spt','tp.hcm','tp','hcm','pgd','đhsp','đhqg','kscl','tst','vmo','ptnk','clc','v-act','tnthpt','hn'}
LOW = {'và','năm','học','môn','lần','đề','ngày','tháng','có','lời','giải','chi','tiết','thi','thử','kiểm','tra','cuối','giữa','kì','kỳ','lớp','cấp','chọn','sinh','giỏi','ôn','tập','khảo','sát','chất','lượng','kèm','theo','các','vòng','mã','số','đợt','tuyển','vào','tốt','nghiệp','của','trường','đáp','án','chuyên','đề','dự','đoán','họa','hoạ','phường','xã','quận','huyện','tỉnh','thành','phố','sở','phòng','ủy','ban','nhân','dân','giáo','dục','đào','tạo','tạo','cụm','toán','bộ','tổng','hợp','phần','và'}
def vcase(s, proper=False):
    s = re.sub(r'\s*\([^)]*(chính thức|CHÍNH THỨC|gồm|GỒM|trang|TRANG|Mã|MÃ)[^)]*\)', '', s).strip()
    L = re.sub(r'[^A-Za-zÀ-ỹĐđ]', '', s)
    if not (proper or L and sum(c.isupper() for c in L) / len(L) > 0.7): return s
    out = []; name = False
    for i, w in enumerate(s.split()):
        lw = w.lower(); core = lw.strip('(),.:;–-')
        if core in KEEP or re.search(r'\d', w) and not re.fullmatch(r'\d+', w): out.append(w.upper() if core in KEEP else w); name = core in ('thcs','thpt'); continue
        if core in ('trường','thcs','thpt','sở','phòng','tỉnh','phường','xã','quận','huyện','chuyên','cụm','liên'): name = True
        if core == 'toán': out.append(w[0].upper() + lw[1:] if w[0].isalpha() else lw); continue
        if (name and core not in ('và','năm','lần','mã','đề','môn','toán','ngày','tháng','học','kì','kỳ','lớp','có','gồm')) or i == 0 or proper and core not in LOW: out.append(re.sub(r'^([^A-Za-zÀ-ỹĐđ]*)([A-Za-zÀ-ỹĐđ])', lambda m: m.group(1) + m.group(2).upper(), lw, count=1))
        else: out.append(lw)
        if core in LOW and core not in ('trường','sở','phòng','tỉnh','phường','xã','quận','huyện','chuyên','cụm'): name = False
    r = ' '.join(out)
    r = re.sub(r'\b(trường|sở|phòng|phường|xã|quận|huyện|tỉnh|ủy ban nhân dân|ubnd)\b', lambda m: m.group(1).capitalize() if m.start() == 0 else m.group(1), r)
    return r[:1].upper() + r[1:]
title_case = vcase
def orgs(txt):
    out = []
    for p in paras(txt)[:40]:
        for part in re.split(r'\s{2,}|(?=TRƯỜNG )|(?=SỞ )|(?=PHÒNG )', p):
            part = part.strip(' –-:·,;.')
            if ORG.match(part) and 3 <= wc(part) <= 14 and not re.search(r'ĐỀ|KIỂM TRA|THI|Môn', part):
                out.append(part)
        if len(out) >= 2: break
    seen = []; [seen.append(o) for o in out if o not in seen]
    return seen[:2]
def own(x, og):
    k = norm(x['ten'] + ' ' + x['cd'] + ' ' + x['loai'])
    return (not og) and re.search(r'chuyen de|tong ket|ly thuyet|bo de|tong on|bai tap|de cuong on|phieu|ky thuat', k)
def nguon(x, txt):
    og = orgs(txt)
    ten = re.sub(r'^(GIẢI CHI TIẾT|Giải chi tiết)\s*', '', x['ten']).strip()
    if own(x, og):
        return ('<p class="nd-src"><strong>Nguồn:</strong> tài liệu do <strong>Th.S Nguyễn Văn Phùng</strong> biên soạn, bám sát SGK Kết nối tri thức. '
                'Các bài tập trích từ đề thi của các trường, sở được ghi rõ tên đề, năm học ở đầu mỗi bài.</p>')
    who = ', '.join(html.escape(vcase(o, proper=True)) for o in og)
    by = f' do <strong>{who}</strong> biên soạn' if og else ' (đơn vị ra đề ghi trên đề gốc)'
    return (f'<p class="nd-src"><strong>Nguồn:</strong> đề gốc <em>{html.escape(title_case(ten))}</em>{by}; '
            'đề được sưu tầm phục vụ học tập, bản quyền đề thuộc đơn vị ra đề. '
            'Lời giải chi tiết từng bước, file đề sạch và file dãn dòng do <strong>Th.S Nguyễn Văn Phùng</strong> biên soạn.</p>')
def main():
    os.makedirs(f'{D}/nd', exist_ok=True)
    stats = {}
    for x in docs:
        p = f"{D}/txt/{x['slug']}.txt"
        if not os.path.exists(p): continue
        txt = open(p, encoding='utf-8', errors='ignore').read()
        b, n = build_any(txt)
        if n < 120: continue
        intro = ('<p>Dưới đây thầy trích một phần nội dung của tài liệu (đề bài và lời giải chi tiết) để các em xem nhanh ngay trên web. '
                 'Bản đầy đủ, có hình vẽ và công thức trình bày chuẩn, các em xem trong khung đọc PDF hoặc tải về ở phía trên.</p>')
        out = f'<section class="nd" id="noi-dung"><h2>Trích nội dung tài liệu</h2>\n{nguon(x, txt)}\n{intro}\n{to_html(b)}\n</section>\n'
        open(f"{D}/nd/{x['slug']}.html", 'w', encoding='utf-8').write(out)
        stats[x['slug']] = n
    json.dump(stats, open(f'{D}/nd_stats.json', 'w'))
    print(len(stats), sum(stats.values()) // len(stats))
if __name__ == '__main__': main()
