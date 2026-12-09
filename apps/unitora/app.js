const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const CATS = {
  length: { en: "Length", ar: "طول", u: [["mm", 0.001], ["cm", 0.01], ["m", 1], ["km", 1000], ["in", 0.0254], ["ft", 0.3048], ["yd", 0.9144], ["mi", 1609.344]] },
  mass: { en: "Weight", ar: "وزن", u: [["mg", 1e-6], ["g", 0.001], ["kg", 1], ["tonne", 1000], ["oz", 0.028349523125], ["lb", 0.45359237]] },
  temp: { en: "Temperature", ar: "حرارة", u: [["C", 1], ["F", 1], ["K", 1]] },
  area: { en: "Area", ar: "مساحة", u: [["cm2", 1e-4], ["m2", 1], ["km2", 1e6], ["ft2", 0.09290304], ["yd2", 0.83612736], ["acre", 4046.8564224], ["feddan", 4200.83]] },
  volume: { en: "Volume", ar: "حجم", u: [["ml", 0.001], ["l", 1], ["m3", 1000], ["tsp", 0.00492892], ["tbsp", 0.0147868], ["cup", 0.24], ["gal_us", 3.785411784]] },
  speed: { en: "Speed", ar: "سرعة", u: [["m/s", 1], ["km/h", 0.277777778], ["mph", 0.44704], ["knot", 0.514444444]] },
  data: { en: "Data", ar: "بيانات", u: [["B", 1], ["KB", 1024], ["MB", 1048576], ["GB", 1073741824], ["TB", 1099511627776]] },
  time: { en: "Time", ar: "وقت", u: [["ms", 0.001], ["s", 1], ["min", 60], ["h", 3600], ["day", 86400], ["week", 604800]] }
};
const catSel = $("#cat"), fromSel = $("#from"), toSel = $("#to");
function fillCats() {
  catSel.innerHTML = Object.keys(CATS).map((k) => '<option value="' + k + '">' + L(CATS[k].en, CATS[k].ar) + "</option>").join("");
  fillUnits();
}
function fillUnits() {
  const c = CATS[catSel.value];
  const opts = c.u.map((x) => '<option value="' + x[0] + '">' + x[0] + "</option>").join("");
  fromSel.innerHTML = opts; toSel.innerHTML = opts;
  if (c.u.length > 1) toSel.selectedIndex = 1;
  compute();
}
function toBase(v, unit, cat) {
  if (cat === "temp") return unit === "C" ? v : unit === "F" ? (v - 32) * 5 / 9 : v - 273.15;
  const f = CATS[cat].u.find((x) => x[0] === unit)[1];
  return v * f;
}
function fromBase(v, unit, cat) {
  if (cat === "temp") return unit === "C" ? v : unit === "F" ? v * 9 / 5 + 32 : v + 273.15;
  const f = CATS[cat].u.find((x) => x[0] === unit)[1];
  return v / f;
}
function fmt(n) { if (!isFinite(n)) return "—"; const a = Math.abs(n); if (a !== 0 && (a < 1e-4 || a >= 1e9)) return n.toExponential(4); return (+n.toFixed(6)).toLocaleString(undefined, { maximumFractionDigits: 6 }); }
function compute() {
  const cat = catSel.value, v = +$("#val").value, f = fromSel.value, t = toSel.value;
  if (!isFinite(v)) { out.innerHTML = '<div class="err">' + L("Type a number first.", "اكتب رقم الأول.") + "</div>"; return; }
  const res = fromBase(toBase(v, f, cat), t, cat);
  const all = CATS[cat].u.map((x) => "<li>" + x[0] + ": <b>" + fmt(fromBase(toBase(v, f, cat), x[0], cat)) + "</b></li>").join("");
  out.innerHTML = '<div class="item"><p class="mini">' + L("Result", "النتيجة") + '</p><h2 style="margin:6px 0">' + fmt(v) + " " + f + " = " + fmt(res) + " " + t + "</h2><p class='mini'>" +
    (cat === "temp" ? L("Temperature converts with a formula, not a factor.", "الحرارة بتتحول بمعادلة مش بمعامل.") : L("Exact factor: 1 " + f + " = " + fmt(fromBase(toBase(1, f, cat), t, cat)) + " " + t, "المعامل: ١ " + f + " = " + fmt(fromBase(toBase(1, f, cat), t, cat)) + " " + t)) + "</p></div>" +
    '<div class="item"><h3>' + L("Every unit in this category", "كل الوحدات في نفس الفئة") + '</h3><ul style="columns:2">' + all + "</ul></div>";
  done = true;
}
catSel.onchange = fillUnits; fromSel.onchange = compute; toSel.onchange = compute;
$("#go").onclick = compute;
window.onLang = () => { const c = catSel.value, f = fromSel.value, t = toSel.value; fillCats(); catSel.value = c; fillUnits(); fromSel.value = f; toSel.value = t; compute(); };
fillCats();
