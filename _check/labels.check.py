#!/usr/bin/env python3
"""A saved record must hold ids and numbers, never a localized label.
Four items in this batch stored a label and later printed it in the wrong language
(ZAHMA, KHIYATA, FURN, MAQAM). This check fails if any push() into storage carries
a localized label through L(...).
Usage: python3 _check/labels.check.py
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = sorted(glob.glob(os.path.join(ROOT, "sites", "*", "app.js")) + glob.glob(os.path.join(ROOT, "apps", "*", "app.js")))
PUSH = re.compile(r"\.push\(\{")
LABEL = re.compile(r"\bL\(")

def main():
    fails = []
    for path in FILES:
        slug = os.path.basename(os.path.dirname(path))
        src = open(path, encoding="utf-8").read()
        for m in PUSH.finditer(src):
            # take the object literal that follows the push
            depth, i = 0, m.end() - 1
            while i < len(src):
                if src[i] == "{":
                    depth += 1
                elif src[i] == "}":
                    depth -= 1
                    if depth == 0:
                        break
                i += 1
            body = src[m.start():i + 1]
            if LABEL.search(body) and not re.search(r"\w+Id\s*:", body):
                line = src[:m.start()].count("\n") + 1
                fails.append("%s:%d stores a localized label with no id beside it: %s" % (slug, line, body.replace("\n", " ")[:110]))
    print("%d items, %d failures" % (len(FILES), len(fails)))
    for f in fails:
        print("FAIL " + f)
    return 1 if fails else 0

if __name__ == "__main__":
    sys.exit(main())
