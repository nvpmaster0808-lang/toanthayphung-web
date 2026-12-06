import csv, unicodedata, re, json
def norm(s):
    s=unicodedata.normalize('NFD',str(s or ''))
    s=re.sub('[̀-ͯ]','',s).replace('đ','d').replace('Đ','D')
    return s.lower().strip()
def slugify(t):
    s=re.sub('[^a-z0-9]+','-',norm(t)).strip('-')[:80]
    return s or 'tai-lieu'
def docs(path='/home/claude/data/tl.csv'):
    rows=list(csv.reader(open(path,encoding='utf-8')))
    out=[];used={}
    for i,r in enumerate(rows[1:]):
        c=[x.strip() for x in r]+['']*7
        if not c[0]: continue
        b=slugify(c[0]);k=b;j=2
        while k in used: k=f'{b}-{j}';j+=1
        used[k]=1
        out.append(dict(row=i+2,ten=c[0],lop=re.sub('[^0-9]','',c[1]),cd=c[2],loai=c[3],link=c[4],ngay=c[5],mota=c[6],slug=k))
    return out
