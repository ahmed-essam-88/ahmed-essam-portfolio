const out = $("#out"); let done = false; const hist = [];
const L = (a, b) => (window.lang === "ar" ? b : a);
function rnd(n) { const b = new Uint32Array(1); crypto.getRandomValues(b); return b[0] % n; }
function parse() {
  return $("#opts").value.split("\n").map((s) => s.trim()).filter(Boolean).map((s) => {
    const i = s.lastIndexOf(":");
    if (i > 0 && /^\s*\d+(\.\d+)?\s*$/.test(s.slice(i + 1))) return { name: s.slice(0, i).trim(), w: Math.max(0, parseFloat(s.slice(i + 1))) };
    return { name: s, w: 1 };
  }).filter((o) => o.w > 0);
}
function compute() {
  const opts = parse();
  if (!opts.length) { out.innerHTML = '<div class="err">' + L("Add at least one option.", "ضيف اختيار واحد على الأقل.") + "</div>"; return; }
  const total = opts.reduce((a, o) => a + o.w, 0);
  let r = (rnd(1e9) / 1e9) * total, pick = opts[opts.length - 1];
  for (const o of opts) { if (r < o.w) { pick = o; break; } r -= o.w; }
  hist.unshift(pick.name); if (hist.length > 6) hist.pop();
  out.innerHTML = '<div class="item"><p class="mini">' + L("The pick", "الاختيار") + '</p><h2 style="margin:6px 0;font-size:2rem">' + pick.name.replace(/</g, "&lt;") + "</h2></div>" +
    '<div class="item"><h3>' + L("Real odds", "الاحتمالات الحقيقية") + '</h3><ul>' + opts.map((o) => "<li>" + o.name.replace(/</g, "&lt;") + ": <b>" + ((o.w / total) * 100).toFixed(1) + "%</b></li>").join("") + "</ul></div>" +
    (hist.length > 1 ? '<div class="item"><p class="mini">' + L("Recent picks", "آخر الاختيارات") + "</p><div class='chips'>" + hist.map((h) => '<span class="chip">' + h.replace(/</g, "&lt;") + "</span>").join("") + "</div></div>" : "");
  done = true;
}
$("#go").onclick = compute;
$("#dice").onclick = () => { out.innerHTML = '<div class="item"><p class="mini">' + L("Die", "الزهر") + '</p><h2 style="font-size:3rem;margin:6px 0">' + (rnd(6) + 1) + "</h2></div>"; };
$("#coin").onclick = () => { out.innerHTML = '<div class="item"><p class="mini">' + L("Coin", "الكورة") + '</p><h2 style="font-size:2.4rem;margin:6px 0">' + (rnd(2) ? L("Heads", "ملك") : L("Tails", "كتابة")) + "</h2></div>"; };
window.onLang = () => { if (done) compute(); };
compute();
