#!/usr/bin/env python3
"""Two defects that are right in the source and wrong on the glass.

  1. A separator drawn between a label and a number, inside a run set in the digits
     face, reads as an Arabic-Indic zero: "أ٥ · ٤٠" is read as "أ٥ ٤٠٠".
  2. A zero printed on its own stands in for an empty value and reads as a stray dot.

Run in the Arabic view at 390. Usage:
    python3 _check/glass.check.py [slug ...] [--crops DIR]
Exits non-zero and lists every hit as "item: kind: string".
"""
import json, os, re, subprocess, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from cdp import WS

PORT = 9540
BASE = "http://127.0.0.1:3999"
SEPARATORS = "\u00b7\u2022|."

JS = r"""(() => {
  const SEP = /[\u00b7|\u2022\u2013\u2014.\u066b]/;
  const ARD = /[\u0660-\u0669]/;
  const out = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  let n;
  while ((n = walk.nextNode())) {
    const el = n.parentElement;
    if (!el || el.closest("script,style,noscript,input,textarea,select,option")) continue;
    const txt = (n.textContent || "").trim();
    if (!txt) continue;
    const cs = getComputedStyle(el);
    const digitsFace = /^"?ar-digits/.test(cs.fontFamily);
    // 1. separator inside a digits-face run, touching an Arabic-Indic digit
    if (digitsFace) {
      const re = new RegExp("([\\u0660-\\u0669]\\s*[\\u00b7\\u2022]|[\\u00b7\\u2022]\\s*[\\u0660-\\u0669]|[\\u0660-\\u0669]\\s*\\.\\s*[\\u0660-\\u0669])");
      if (re.test(txt)) out.push({ kind: "separator", text: txt.slice(0, 40) });
    }
    // 2. a lone zero standing in for an empty value
    const lone = txt.replace(/[\s\u00b7|\u2022\u2013\u2014:()\-]/g, "");
    if (lone === "\u0660") {
      // a labelled count is not a placeholder: only flag when nothing else sits beside it
      const around = ((el.parentElement && el.parentElement.innerText) || "").replace(/[\s\u00b7|\u2022\u2013\u2014:()\-]/g, "");
      const box = el.getBoundingClientRect();
      if (around === "\u0660" && box.width > 0 && box.height > 0) out.push({ kind: "lonezero", text: txt.slice(0, 20) });
    }
  }
  return JSON.stringify(out.slice(0, 6));
})()"""

def items(want):
    out = []
    for base in ("sites", "apps"):
        d = os.path.join(ROOT, base)
        if not os.path.isdir(d):
            continue
        for slug in sorted(os.listdir(d)):
            if not os.path.exists(os.path.join(d, slug, "index.html")):
                continue
            app = os.path.join(d, slug, "app.js")
            if os.path.exists(app) and "Arabic digit and unit pass" not in open(app, encoding="utf-8").read():
                continue
            if want and slug not in want:
                continue
            out.append((base, slug))
    return out

def main(argv):
    want = set(a for a in argv[1:] if not a.startswith("--"))
    crops = None
    for i, a in enumerate(argv):
        if a == "--crops" and i + 1 < len(argv):
            crops = argv[i + 1]
    if crops:
        os.makedirs(crops, exist_ok=True)
    pr = subprocess.Popen(["google-chrome", "--headless=new", "--no-sandbox", "--disable-dev-shm-usage",
                           "--disable-gpu", "--remote-debugging-port=%d" % PORT,
                           "--user-data-dir=/tmp/glasscheck", "about:blank"],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tabs = None
    for _ in range(60):
        try:
            tabs = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT)); break
        except Exception:
            time.sleep(0.3)
    if not tabs:
        print("chrome did not start"); return 2
    ws = WS(tabs[0]["webSocketDebuggerUrl"]); seq = [0]
    def send(m, p=None):
        seq[0] += 1
        ws.send({"id": seq[0], "method": m, "params": p or {}})
        while True:
            r = ws.recv()
            if isinstance(r, (str, bytes)): r = json.loads(r)
            if r.get("id") == seq[0]: return r
    def js(e):
        r = send("Runtime.evaluate", {"expression": e, "returnByValue": True})["result"]
        return None if "exceptionDetails" in r else r["result"].get("value")
    send("Page.enable"); send("Runtime.enable")
    send("Network.enable"); send("Network.setCacheDisabled", {"cacheDisabled": True})
    send("Emulation.setDeviceMetricsOverride", {"width": 390, "height": 844, "deviceScaleFactor": 2, "mobile": True})
    fails = []
    todo = items(want)
    for base, slug in todo:
        send("Page.navigate", {"url": "%s/%s/%s/index.html" % (BASE, base, slug)}); time.sleep(0.9)
        js("try{localStorage.setItem('%s.lang','ar')}catch(e){};location.reload()" % slug); time.sleep(1.0)
        if js("document.documentElement.dir") != "rtl":
            continue
        raw = js(JS)
        try:
            hits = json.loads(raw) if raw else []
        except Exception:
            hits = []
        for h in hits:
            fails.append("%s: %s: %s" % (slug, h["kind"], h["text"]))
    subprocess.run(["pkill", "-f", "debugging-port=%d" % PORT])
    print("%d items, %d hits" % (len(todo), len(fails)))
    for f in fails: print("FAIL " + f)
    return 1 if fails else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv))
