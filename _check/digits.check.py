#!/usr/bin/env python3
"""Latin digits leaking into the Arabic half.
A token is an identifier (allowed to stay Latin) if it contains a Latin letter
or a dot-extension. Anything else carrying a Latin digit is a failure.
Usage: python3 _check/digits.check.py [slug ...]
"""
import json, os, subprocess, sys, time, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cdp import WS
PORT = 9522
BASE = "http://127.0.0.1:3999"
SITES = "warsha karim salama najjar mahatta nomra dokkan siyana qitaa shagara marad maqha arshif maqam matbaa khiyata furn nazzar masbagha tajleed zugag tali sabgha tibaa makhzan thallaja misaha mizan dabbagh marakib hamam makharta mashgha kahroba samak shabaka mabraz ward balat hallaq".split()
APPS = "daman safqa taqseem miqdar nawm saqaf lamba jura sandoq moun loom tadhkira till seed zahma qirsh miftah saboora sharit".split()
ITEMS = [(s, "sites") for s in SITES] + [(a, "apps") for a in APPS]

JS = r"""(()=>{const bad=new Set();
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const el=n.parentElement;
  if(!el||el.closest('script,style,noscript,input,select,textarea'))continue;
  if(!n.textContent||!/[0-9]/.test(n.textContent))continue;
  n.textContent.split(/[\s\u00a0·،()%:;/|—–]+/).forEach(tk=>{
    if(!tk||!/[0-9]/.test(tk))return;
    if(/[A-Za-z]/.test(tk))return;          // identifier or unit (EX-014, QT-EN-101, MRD.2026.01)
    if(/\.[A-Za-z0-9]{1,5}$/.test(tk))return; // dot-extension
    if(/^[و]?0?1[0-9]{9}$/.test(tk))return;    // the user's phone stays Latin by instruction
    bad.add(tk);});}
document.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(e=>{
  ['placeholder','aria-label','title','alt'].forEach(a=>{const v=e.getAttribute(a)||'';
    if(!/[0-9]/.test(v))return; v.split(/\s+/).forEach(tk=>{if(/[0-9]/.test(tk)&&!/[A-Za-z]/.test(tk))bad.add('ATTR:'+tk.slice(0,20));});});});
return JSON.stringify([...bad].slice(0,8));})()"""

def main(argv):
    want=set(argv[1:]); items=[i for i in ITEMS if not want or i[0] in want]
    pr=subprocess.Popen(["google-chrome","--headless=new","--no-sandbox","--disable-dev-shm-usage","--disable-gpu",
        "--remote-debugging-port=%d"%PORT,"--user-data-dir=/tmp/digitcheck","about:blank"],
        stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    tabs=None
    for _ in range(60):
        try: tabs=json.load(urllib.request.urlopen("http://127.0.0.1:%d/json"%PORT)); break
        except Exception: time.sleep(0.3)
    if not tabs: print("chrome did not start"); return 2
    ws=WS(tabs[0]["webSocketDebuggerUrl"]); n=[0]
    def send(m,par=None):
        n[0]+=1; ws.send({"id":n[0],"method":m,"params":par or {}})
        while True:
            r=ws.recv()
            if isinstance(r,(str,bytes)): r=json.loads(r)
            if r.get("id")==n[0]: return r
    def js(e):
        r=send("Runtime.evaluate",{"expression":e,"returnByValue":True})["result"]
        return None if "exceptionDetails" in r else r["result"].get("value")
    send("Page.enable"); send("Runtime.enable")
    send("Emulation.setDeviceMetricsOverride",{"width":390,"height":844,"deviceScaleFactor":1,"mobile":True})
    fails=[]
    for slug,kind in items:
        send("Page.navigate",{"url":"%s/%s/%s/index.html"%(BASE,kind,slug)}); time.sleep(0.55)
        js("try{localStorage.setItem('%s.lang','ar')}catch(e){};location.reload()"%slug); time.sleep(0.65)
        if js("document.documentElement.dir")!="rtl":
            fails.append("%s: AR view did not set dir=rtl"%slug); continue
        r=js(JS)
        if r and r!="[]":
            fails.append("%s: %s"%(slug, ", ".join(json.loads(r))))
    subprocess.run(["pkill","-f","debugging-port=%d"%PORT])
    print("%d items, %d with Latin digits in Arabic"%(len(items),len(fails)))
    for f in fails: print("FAIL "+f)
    return 1 if fails else 0

if __name__=="__main__":
    sys.exit(main(sys.argv))
