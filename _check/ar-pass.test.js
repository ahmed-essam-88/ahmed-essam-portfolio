/* Arabic pass self-test: run with `node _check/ar-pass.test.js`.
   Checks the shipped pattern in every item's app.js, so a broken escape or a
   missing protection fails here instead of on a page. */
const fs = require("fs");
const path = require("path");
const AR = "٠١٢٣٤٥٦٧٨٩";
const CASES = [
  ["C-001", "C-001"],                       // tag number stays Latin
  ["MRD.2026.01", "MRD.2026.01"],           // accession stays Latin
  ["MRD-26-0001", "MRD-26-0001"],           // reference stays Latin
  ["daman-backup-2026-12-17.json", "daman-backup-2026-12-17.json"], // filename stays Latin
  ["01203151804", "01203151804"],           // phone stays Latin
  ["850", "٨٥٠"],                           // a plain number becomes Arabic-Indic
  ["17/12/2026", "١٧/١٢/٢٠٢٦"],             // a date becomes Arabic-Indic
  ["٤٠", "٤٠"]                              // already converted stays put
];
function patternOf(file) {
  const src = fs.readFileSync(file, "utf8");
  const line = src.split("\n").find((l) => l.trim().startsWith("var KEEP"));
  if (!line) return null;
  const m = line.match(/\/\(.*\)\/g;/);
  return m ? eval(m[0]) : null;
}
function convert(KEEP, s) {
  const ARd = (x) => x.replace(/[0-9]/g, (d) => AR[+d]);
  let out = "", last = 0, m;
  KEEP.lastIndex = 0;
  while ((m = KEEP.exec(s))) { out += ARd(s.slice(last, m.index)) + m[0]; last = m.index + m[0].length; }
  return out + ARd(s.slice(last));
}
const items = [];
for (const base of ["sites", "apps"]) {
  const dir = path.join(__dirname, "..", base);
  if (!fs.existsSync(dir)) continue;
  for (const d of fs.readdirSync(dir)) {
    const f = path.join(dir, d, "app.js");
    if (fs.existsSync(f) && fs.readFileSync(f, "utf8").includes("Arabic digit and unit pass")) items.push(f);
  }
}
let fails = 0, checked = 0;
for (const f of items) {
  const KEEP = patternOf(f);
  if (!KEEP) { console.log("NO PATTERN", f); fails++; continue; }
  for (const [input, want] of CASES) {
    const got = convert(KEEP, input);
    checked++;
    if (got !== want) { fails++; console.log(`FAIL ${path.basename(path.dirname(f))}: "${input}" -> "${got}" want "${want}"`); }
  }
}
console.log(`${items.length} items, ${checked} cases, ${fails} failures`);
process.exit(fails ? 1 : 0);
