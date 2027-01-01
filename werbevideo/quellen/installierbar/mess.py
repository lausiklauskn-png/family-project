import subprocess, re, json, sys
from urllib.parse import urljoin, urlparse
from html.parser import HTMLParser
def get(u):
    p=subprocess.run(["curl","-sS","-L","--max-time","30","-o","-","-w","\n%{http_code} %{url_effective}",u],capture_output=True)
    out=p.stdout.decode("utf-8","replace")
    body,_,tail=out.rpartition("\n")
    code,_,eff=tail.partition(" ")
    return code, eff or u, body, p.stderr.decode()[:200]
class P(HTMLParser):
    def __init__(s): super().__init__(); s.man=None; s.scripts=[]; s.base=None
    def handle_starttag(s,t,a):
        a=dict(a)
        if t=="link" and "manifest" in (a.get("rel") or "").lower().split() and not s.man: s.man=a.get("href")
        if t=="script" and a.get("src"): s.scripts.append(a["src"])
        if t=="base" and a.get("href"): s.base=a["href"]
REG=re.compile(r"serviceWorker\s*\.\s*register\s*\(\s*([^,)]{0,200})")
def measure(idn,label,u):
    r={"id":idn,"label":label,"url":u}
    code,eff,html,err=get(u)
    r["status"]=code; r["err"]=err.strip()
    if code!="200": return r
    p=P(); p.feed(html); base=urljoin(eff,p.base) if p.base else eff
    r["manifest_href"]=p.man
    if p.man:
        mu=urljoin(base,p.man); c,_,b,_=get(mu); r["manifest_status"]=c
        try:
            m=json.loads(b.lstrip("\ufeff")); r["manifest_json"]=True
            r["name"]=bool(m.get("name") or m.get("short_name")); r["start_url"]=m.get("start_url"); r["display"]=m.get("display")
            ic=m.get("icons") or []; r["icons"]=len(ic)
            r["icon_sizes"]=",".join(sorted({i.get("sizes","?") for i in ic}))
            # ein Icon wirklich laden
            big=[i for i in ic if "512" in i.get("sizes","")] or ic
            if big:
                ci,_,_,_=get(urljoin(mu,big[0]["src"])); r["icon_status"]=ci
        except Exception as e: r["manifest_json"]=False
    srcs=[("html",html)]
    own=urlparse(eff).netloc
    for s in p.scripts:
        su=urljoin(base,s)
        if urlparse(su).netloc!=own: continue
        c,_,b,_=get(su)
        if c=="200": srcs.append((su,b))
    found=[]
    for where,txt in srcs:
        for m in REG.finditer(txt): found.append((where,m.group(1).strip()))
    r["sw_register"]=[f"{w.split('/')[-1] if w!='html' else 'html'}: {a}" for w,a in found][:4]
    sw=None
    for w,a in found:
        m=re.match(r"""^['"`]([^'"`$]+)['"`]""",a)
        if m:
            ref = base if w=="html" else base  # register löst relativ zur SEITE auf
            sw=urljoin(ref,m.group(1)); break
    if found and not sw:
        for cand in ("sw.js","service-worker.js"):
            c,_,_,_=get(urljoin(base,cand))
            if c=="200": sw=urljoin(base,cand); r["sw_guess"]=True; break
    if sw:
        c,_,b,_=get(sw); r["sw_url"]=sw; r["sw_status"]=c; r["sw_has_fetch"]=("fetch" in b)
    return r
items=[json.loads(l) for l in open("ziele.jsonl")]
res=[]
for it in items:
    r=measure(it["id"],it["label"],it["url"]); res.append(r); print(json.dumps(r,ensure_ascii=False),flush=True)
json.dump(res,open("ergebnis.json","w"),ensure_ascii=False,indent=1)
