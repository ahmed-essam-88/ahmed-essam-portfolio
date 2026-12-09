const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const FR = [[0.0625, "1/16"], [0.125, "1/8"], [0.25, "1/4"], [0.3333, "1/3"], [0.375, "3/8"], [0.5, "1/2"], [0.625, "5/8"], [0.6667, "2/3"], [0.75, "3/4"], [0.875, "7/8"]];
function pretty(x) {
  if (!isFinite(x)) return "—";
  const whole = Math.floor(x), frac = x - whole;
  if (frac < 0.02) return String(whole);
  if (1 - frac < 0.02) return String(whole + 1);
  let best = null, bd = 1;
  for (const [v, s] of FR) { const d = Math.abs(v - frac); if (d < bd) { bd = d; best = s; } }
  return (whole ? whole + " " : "") + best;
}
function compute() {
  const was = +$("#was").value, now = +$("#now").value;
  if (!(was > 0 && now > 0)) { out.innerHTML = '<div class="err">' + L("Both serving numbers must be above zero.", "عدد الأفراد لازم يكون أكبر من صفر.") + "</div>"; return; }
  const k = now / was;
  const lines = $("#ing").value.split("\n").map((s) => s.trim()).filter(Boolean);
  const ok = [], bad = [];
  for (const line of lines) {
    const m = line.match(/^(\d+(?:[.,]\d+)?|\d+\/\d+)\s*(.*)$/);
    if (!m) { bad.push(line); continue; }
    let num = m[1].includes("/") ? (() => { const p = m[1].split("/"); return (+p[0]) / (+p[1]); })() : parseFloat(m[1].replace(",", "."));
    ok.push(pretty(num * k) + " " + m[2]);
  }
  out.innerHTML = '<div class="item"><p class="mini">' + L("Multiplication", "معامل الضرب") + '</p><h2 style="margin:6px 0">×' + (+k.toFixed(3)) + "</h2><p class='mini'>" +
    was + " → " + now + L(" servings", " فرد") + "</p></div>" +
    '<div class="item"><h3>' + L("New amounts", "المقادير الجديدة") + '</h3><ul>' + ok.map((s) => "<li>" + s + "</li>").join("") + "</ul>" +
    (bad.length ? '<p class="mini" style="margin-top:10px">' + L("Could not read: ", "مش قادر أقرا: ") + bad.join(" · ") + "</p>" : "") + "</div>";
  done = true;
}
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
compute();
