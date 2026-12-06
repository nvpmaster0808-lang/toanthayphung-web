import json, urllib.parse, subprocess, concurrent.futures as cf, os
d=json.load(open('docs.json'))
os.makedirs('lists',exist_ok=True)
def go(x):
    p=f"lists/{x['slug']}.json"
    if os.path.exists(p) and os.path.getsize(p)>20: return
    u="https://toanthayphung.vn/pdf-api/doc?s="+urllib.parse.quote(x['slug'])
    r=subprocess.run(['curl','-sL','--max-time','60',u],capture_output=True,text=True)
    open(p,'w').write(r.stdout)
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(go,d))
ok=0;nof=0;bad=[]
for x in d:
    try:
        j=json.load(open(f"lists/{x['slug']}.json"))
        if j.get('files'): ok+=1
        else: nof+=1
    except Exception: bad.append(x['slug'])
print('withfiles',ok,'nofiles',nof,'bad',len(bad),bad[:5])
