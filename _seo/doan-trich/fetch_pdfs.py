import json,urllib.parse,subprocess,os,concurrent.futures as cf
d=json.load(open('docs.json'))
def pick(files):
    for lab in ['Đề + Đáp án','Tài liệu','Đề bài']:
        for f in files:
            if f['label']==lab: return f
    return files[0] if files else None
def go(x):
    j=json.load(open(f"lists/{x['slug']}.json"));f=pick(j.get('files',[]))
    if not f: return
    p=f"pdf/{x['slug']}.pdf"
    if os.path.exists(p) and os.path.getsize(p)>1000: return
    u=f"https://toanthayphung.vn/pdf-api/file?s={urllib.parse.quote(x['slug'])}&id={f['id']}"
    subprocess.run(['curl','-sL','--max-time','180','-o',p,u])
with cf.ThreadPoolExecutor(6) as ex: list(ex.map(go,d))
