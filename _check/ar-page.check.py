#!/usr/bin/env python3
"""Arabic page check. Three assertions on every item, run before an item is called done.

  1. the phone number appears at least once, in Latin digits
  2. no token mixes a Latin letter with an Arabic-Indic digit
  3. no Arabic-Indic digit sits inside an identifier (C-001, MRD-26-0001, *.json)

Usage:  python3 _check/ar-page.check.py [slug ...]
Needs:  google-chrome on PATH, python3 stdlib only (the DevTools client is inline in cdp.py).
Exits non-zero and prints every failure.
"""
import io, json, os, re, subprocess, sys, time, urllib.request, socket, threading, http.server, functools

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from cdp import WS

AR = "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"
MIXED = r"[A-Za-z][\u0660-\u0669]|[\u0660-\u0669][A-Za-z]|[\u0660-\u0669][-._][A-Za-z]|[A-Za-z][-._][\u0660-\u0669]"

def items():
    out = []
    for base in ("sites", "apps"):
        d = os.path.join(ROOT, base)
        if not os.path.isdir(d):
            continue
        for slug in sorted(os.listdir(d)):
            app = os.path.join(d, slug, "app.js")
            if not os.path.exists(os.path.join(d, slug, "index.html")):
                continue
            if os.path.exists(app) and "Arabic digit and unit pass" in io.open(app, encoding="utf-8").read():
                out.append((base, slug))
    return out

def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p

def main():
    wanted = set(sys.argv[1:])
    todo = [x for x in items() if not wanted or x[1] in wanted]
    http_port = free_port()
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", http_port), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    dev_port = free_port()
    chrome = subprocess.Popen(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu",
                               "--disable-dev-shm-usage", "--remote-debugging-port=%d" % dev_port,
                               "--user-data-dir=/tmp/ar-page-check", "about:blank"],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(40):
            try:
                tabs = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json" % dev_port)); break
            except Exception:
                time.sleep(0.25)
        ws = WS(tabs[0]["webSocketDebuggerUrl"]); seq = [0]
        def send(method, params=None):
            seq[0] += 1
            ws.send({"id": seq[0], "method": method, "params": params or {}})
            while True:
                r = ws.recv()
                if isinstance(r, (bytes, str)):
                    r = json.loads(r)
                if r.get("id") == seq[0]:
                    return r
        def js(expr):
            r = send("Runtime.evaluate", {"expression": expr, "returnByValue": True, "awaitPromise": True})
            res = r.get("result", {})
            if "exceptionDetails" in res:
                return None
            return res.get("result", {}).get("value")
        send("Page.enable"); send("Runtime.enable")
        send("Network.enable"); send("Network.setCacheDisabled", {"cacheDisabled": True})
        send("Emulation.setDeviceMetricsOverride", {"width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True})
        CHECK = """(() => {
          const mixed = [], idn = [];
          const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) {
            const el = n.parentElement;
            if (!el || el.closest("script,style")) continue;
            (n.textContent || "").split(/\\s+/).forEach(x => {
              if (/[A-Za-z]/.test(x) && /[\\u0660-\\u0669]/.test(x)) mixed.push(x);
              if (/[\\u0660-\\u0669][-._][A-Za-z]|[A-Za-z][-._][\\u0660-\\u0669]/.test(x)) idn.push(x);
            });
          }
          const phone = (document.body.innerText.match(/01203151804/g) || []).length;
          return JSON.stringify({ lang: document.documentElement.lang, phone, mixed: mixed.slice(0, 5), idn: idn.slice(0, 5),
                                  sw: document.documentElement.scrollWidth, vw: window.innerWidth });
        })()"""
        fails = []
        # fourth assertion: a guide's Arabic half may not keep Latin digits in a time, a date or a number
        guide_bad = []
        for base, slug in todo:
            g = os.path.join(ROOT, base, slug, "guide.html")
            if not os.path.exists(g):
                continue
            html = io.open(g, encoding="utf-8").read()
            m = re.search(r'<div class="ar">', html)
            if not m:
                continue
            end = html.find("<footer", m.end())
            seg = html[m.end(): end if end > 0 else len(html)]
            # identifiers, phone numbers, codes and English columns are exempt (main's rule):
            # a hit is a defect only when a quantity or a price is written in Latin inside Arabic prose.
            seg = re.sub(r"<code[^>]*>(?:(?!</code>).)*?</code>",
                         lambda mo: mo.group(0) if re.search(r"[\u0600-\u06ff]", mo.group(0)) else " ", seg, flags=re.S)
            seg = re.sub(r"<(td|th)[^>]*>(?:(?!</t[dh]>).)*?</t[dh]>",
                         lambda mo: mo.group(0) if re.search(r"[\u0600-\u06ff]", mo.group(0)) else " ", seg, flags=re.S)
            seg = re.sub(r"<[^>]*>", " ", seg)
            seg = re.sub(r"01[0-9]{9}", " ", seg)      # the phone is an identifier
            seg = re.sub(r"\b01\b\.?", " ", seg)      # the two digits in the phone-format message
            seg = re.sub(r"[A-Za-z0-9]+(?:[-._][A-Za-z0-9]+)+", " ", seg)   # a reference series such as NZR-26-0001
            for tok in re.split(r"\s+", seg):
                if not re.search(r"[0-9]", tok):
                    continue
                if re.search(r"[A-Za-z]", tok):     # an identifier, checked by the other assertions
                    continue
                guide_bad.append("%s/%s guide: %s" % (base, slug, tok))
        if guide_bad:
            fails.extend(guide_bad[:20])
        for base, slug in todo:
            send("Page.navigate", {"url": "http://127.0.0.1:%d/%s/%s/index.html" % (http_port, base, slug)})
            time.sleep(1.0)
            js("try{localStorage.setItem('%s.lang','ar')}catch(e){}" % slug)
            js("(()=>{const b=[...document.querySelectorAll('button,a')].find(x=>/العربية/.test(x.textContent));if(b)b.click();})()")
            time.sleep(0.8)
            if js("document.documentElement.lang") != "ar":
                js("location.reload()"); time.sleep(1.0)
            raw = js(CHECK)
            try:
                r = json.loads(raw)
            except Exception:
                fails.append("%s/%s: page did not answer (%r)" % (base, slug, raw)); continue
            if r.get("lang") != "ar":
                fails.append("%s/%s: could not switch to Arabic" % (base, slug))
            if not r.get("phone"):
                fails.append("%s/%s: phone number missing in Latin" % (base, slug))
            if r.get("mixed"):
                fails.append("%s/%s: mixed Latin/Arabic-Indic tokens %s" % (base, slug, r["mixed"]))
            if r.get("idn"):
                fails.append("%s/%s: Arabic-Indic digits inside an identifier %s" % (base, slug, r["idn"]))
            if (r.get("sw") or 0) > (r.get("vw") or 0):
                fails.append("%s/%s: horizontal overflow %s > %s" % (base, slug, r["sw"], r["vw"]))
            print("%-22s %s phone=%s mixed=%d idn=%d %s" % (base + "/" + slug, r.get("lang"), r.get("phone"),
                  len(r.get("mixed") or []), len(r.get("idn") or []), "ok" if not fails or not fails[-1].startswith(base + "/" + slug) else "FAIL"), flush=True)
        print()
        if fails:
            print("FAILURES (%d):" % len(fails))
            for f in fails:
                print("  -", f)
            return 1
        print("all %d items passed" % len(todo))
        return 0
    finally:
        chrome.terminate()
        srv.shutdown()

if __name__ == "__main__":
    sys.exit(main())
