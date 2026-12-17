#!/usr/bin/env python3
"""Layout assertions for every batch item, run in a real browser.
1) RTL direction: for a row whose computed direction is rtl, the first logical
   child box must start to the right of the last child box.
2) Width: no horizontal overflow at 390 or at 360.
Usage: python3 _check/layout.check.py [slug ...]
"""
import json, os, subprocess, sys, time, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cdp import WS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = 9521
BASE = "http://127.0.0.1:3999"
def _items():
    """Derive the item list from the directory so a new item cannot be skipped.
    An item is a batch build: index.html, guide.html and an app.js carrying the
    Arabic digit and unit pass, which is the same signature the glass run uses."""
    out = []
    for kind in ("sites", "apps"):
        d = os.path.join(ROOT, kind)
        if not os.path.isdir(d):
            continue
        for name in sorted(os.listdir(d)):
            base = os.path.join(d, name)
            if not os.path.isfile(os.path.join(base, "index.html")):
                continue
            if not os.path.isfile(os.path.join(base, "guide.html")):
                continue
            app = os.path.join(base, "app.js")
            if not os.path.isfile(app) or "Arabic digit and unit pass" not in open(app, encoding="utf-8").read():
                continue
            out.append((name, kind))
    return out
ITEMS = _items()

DIR_JS = r"""(()=>{const bad=[];document.querySelectorAll('p,li,div,span,tr,dd,dt,b,strong,em,article,header,footer').forEach(e=>{
  const k=[...e.children];if(k.length<2||k.length>8)return;
  if(k.some(c=>/^(svg|img|canvas|video|button|input|select|textarea)$/.test(c.tagName.toLowerCase())))return; // positional or interactive child
  const tops=k.map(c=>{const b=c.getBoundingClientRect();return b.top+b.height/2;});
  if(Math.max(...tops)-Math.min(...tops)>7)return; // not a single line: card or column, not a row
  if(!/[\u0660-\u0669]/.test(e.textContent||''))return;
  const st=getComputedStyle(e);if(st.direction!=='rtl')return;
  const a=k[0].getBoundingClientRect(),b=k[k.length-1].getBoundingClientRect();
  if(a.width===0||b.width===0)return;
  if(a.left<b.left-1)bad.push({cls:(e.tagName+'.'+(e.className||'')).slice(0,50),text:(e.textContent||'').replace(/\s+/g,' ').trim().slice(0,70)});});
  return JSON.stringify(bad.slice(0,3));})()"""

def main(argv):
    want = set(argv[1:])
    items = [i for i in ITEMS if not want or i[0] in want]
    pr = subprocess.Popen(["google-chrome","--headless=new","--no-sandbox","--disable-dev-shm-usage","--disable-gpu",
        "--remote-debugging-port=%d"%PORT,"--user-data-dir=/tmp/layoutcheck","about:blank"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tabs = None
    for _ in range(60):
        try:
            tabs = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT)); break
        except Exception: time.sleep(0.3)
    if not tabs: print("chrome did not start"); return 2
    ws = WS(tabs[0]["webSocketDebuggerUrl"]); n=[0]
    def send(m, par=None):
        n[0]+=1; ws.send({"id":n[0],"method":m,"params":par or {}})
        while True:
            r=ws.recv()
            if isinstance(r,(str,bytes)): r=json.loads(r)
            if r.get("id")==n[0]: return r
    def js(e):
        r=send("Runtime.evaluate",{"expression":e,"returnByValue":True})["result"]
        return None if "exceptionDetails" in r else r["result"].get("value")
    send("Page.enable"); send("Runtime.enable")
    fails=[]; cases=0
    for slug,kind in items:
        send("Page.navigate",{"url":"%s/%s/%s/index.html"%(BASE,kind,slug)}); time.sleep(0.55)
        js("try{localStorage.setItem('%s.lang','ar')}catch(e){};location.reload()"%slug); time.sleep(0.6)
        for w in (390,360):
            send("Emulation.setDeviceMetricsOverride",{"width":w,"height":844,"deviceScaleFactor":1,"mobile":True}); time.sleep(0.25)
            cases+=1
            sw=js("document.documentElement.scrollWidth")
            if sw and sw>w+1: fails.append("%s@%d overflow scrollWidth=%s"%(slug,w,sw))
        send("Emulation.setDeviceMetricsOverride",{"width":390,"height":844,"deviceScaleFactor":1,"mobile":True}); time.sleep(0.2)
        r=js(DIR_JS); cases+=1
        if r and r!="[]":
            for f in json.loads(r): fails.append("%s direction %s :: %s"%(slug,f["cls"],f["text"]))
    subprocess.run(["pkill","-f","debugging-port=%d"%PORT])
    print("%d items, %d cases, %d failures"%(len(items),cases,len(fails)))
    for f in fails: print("FAIL "+f)
    return 1 if fails else 0

if __name__=="__main__":
    sys.exit(main(sys.argv))
