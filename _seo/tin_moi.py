import re,json,os,sys,urllib.parse
root=sys.argv[1]
sm=open(os.path.join(root,'sitemap.xml'),encoding='utf-8').read()
red={}
for line in open(os.path.join(root,'_redirects'),encoding='utf-8'):
    p=line.split()
    if len(p)>=2 and not line.startswith('#'): red[p[0].rstrip('/')]=p[1]
def resolve(sec,slug):
    cands=[]
    t=red.get(f'/{sec}/{slug}')
    if t and t.startswith('/'): cands.append(t.lstrip('/').split('?')[0].split('#')[0])
    cands+= [f'{sec}/{slug}/index.html', f'{sec}/{slug}.html']
    sp=red.get(f'/{sec}/*')
    if sp and sp.startswith('/'): cands.append(sp.lstrip('/'))
    for c in cands:
        f=os.path.join(root,c)
        if os.path.isfile(f): return f
        if os.path.isdir(f) and os.path.isfile(os.path.join(f,'index.html')): return os.path.join(f,'index.html')
out=[];miss=[]
for b in sm.split('<url>')[1:]:
    loc=(re.search(r'<loc>\s*([^<]+?)\s*</loc>',b) or [None,None])[1]
    if not loc: continue
    p=urllib.parse.urlparse(loc).path
    m=re.match(r'^/(tai-lieu|bai-viet)/([^/]+)/?$',p)
    if not m: continue
    sec,slug=m[1],urllib.parse.unquote(m[2])
    f=resolve(sec,slug)
    lm=(re.search(r'<lastmod>\s*([^<]+?)\s*</lastmod>',b) or [None,''])[1]
    a={'slug':slug,'sec':sec,'ten':'','lop':'','loai':'Bài viết','ngay':lm}
    if not f: miss.append(slug); continue
    h=open(f,encoding='utf-8').read()
    for s in re.findall(r'<script type="application/ld\+json">[\s\S]*?</script>',h):
        try:
            j=json.loads(re.sub(r'^<script[^>]*>|</script>$','',s))
            for g in (j.get('@graph') or [j]) if isinstance(j,dict) else j:
                if not g or a['ten'] or not re.search(r'LearningResource|Article|CreativeWork',str(g.get('@type'))): continue
                a['ten']=g.get('name') or g.get('headline') or ''
                a['lop']=re.sub(r'[^0-9]','',str(g.get('educationalLevel') or ''))
                if g.get('learningResourceType'): a['loai']=g['learningResourceType']
                if g.get('datePublished'): a['ngay']=g['datePublished']
        except Exception as e: pass
    if not a['ten']:
        t=re.search(r'<h1[^>]*>([\s\S]*?)</h1>',h)
        a['ten']=re.sub(r'<[^>]+>','',t[1]).strip() if t else slug
    if re.match(r'^(Đang tải|Error)',a['ten']): a={'slug':slug,'sec':sec,'bo':1}
    out.append(a)
json.dump(out,open(os.path.join(root,'assets','tin-moi.json'),'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('entries',len(out),'missing files',len(miss),miss[:5])
