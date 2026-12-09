const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const SETS = { lower: "abcdefghijklmnopqrstuvwxyz", upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", digits: "0123456789", symbols: "!@#$%^&*()-_=+[]{};:,.?/" };
const SIM = "il1Lo0O", AMB = "()[]{}\"'`;:,.?/";
function pick() {
  const on = [...document.querySelectorAll("[data-set].on")].map((e) => e.dataset.set);
  if (!on.length) return { err: L("Pick at least one character set.", "اختار مجموعة حروف واحدة على الأقل.") };
  const avoidSim = document.querySelector('[data-avoid="similar"]').classList.contains("on");
  const avoidAmb = document.querySelector('[data-avoid="ambig"]').classList.contains("on");
  let pool = on.map((k) => SETS[k]).join("");
  if (avoidSim) pool = [...pool].filter((c) => !SIM.includes(c)).join("");
  if (avoidAmb) pool = [...pool].filter((c) => !AMB.includes(c)).join("");
  const n = Math.max(6, Math.min(64, +$("#len").value || 16));
  const bytes = new Uint32Array(n); crypto.getRandomValues(bytes);
  let pw = "";
  for (let i = 0; i < n; i++) pw += pool[bytes[i] % pool.length];
  return { pw, pool: pool.length, n };
}
function crack(bits) {
  const per = 1e10, tries = Math.pow(2, bits - 1), secs = tries / per;
  const units = [[1, "sec"], [60, "min"], [3600, "hour"], [86400, "day"], [31536000, "year"], [31536000 * 100, "century"]];
  if (secs < 1) return "< 1 " + L("second", "ثانية");
  let u = units[0];
  for (const x of units) if (secs >= x[0]) u = x;
  const v = secs / u[0];
  const nm = { sec: L("seconds", "ثواني"), min: L("minutes", "دقايق"), hour: L("hours", "ساعات"), day: L("days", "أيام"), year: L("years", "سنين"), century: L("centuries", "قرون") }[u[1]];
  return v > 1e6 ? v.toExponential(1) + " " + nm : Math.round(v).toLocaleString() + " " + nm;
}
function compute() {
  const r = pick();
  if (r.err) { out.innerHTML = '<div class="err">' + r.err + "</div>"; return; }
  const bits = r.n * Math.log2(r.pool);
  const cls = bits < 50 ? "hi" : bits < 75 ? "md" : "lo";
  const label = bits < 50 ? L("Weak", "ضعيفة") : bits < 75 ? L("Good", "مقبولة") : bits < 100 ? L("Strong", "قوية") : L("Very strong", "قوية جدًا");
  out.innerHTML = '<div class="item"><p class="mini">' + L("Your password", "كلمة السر") + '</p><h2 style="font-family:ui-monospace,monospace;word-break:break-all;margin:6px 0">' + r.pw.replace(/</g, "&lt;") + "</h2>" +
    '<p class="mini">' + L("Copy it into your password manager now. It is not stored or sent anywhere.", "انسخها في مدير كلمات السر حالًا. مش بتتخزن ومش بتتبعت لأي مكان.") + "</p></div>" +
    '<div class="row"><div class="item"><p class="mini">' + L("Strength", "التقييم") + '</p><h2 style="margin:6px 0">' + Math.round(bits) + ' <span class="mini">' + L("bits", "بت") + '</span></h2><span class="badge ' + cls + '">' + label + "</span></div>" +
    '<div class="item"><p class="mini">' + L("Time to crack offline", "وقت الكسر أوفلاين") + '</p><h2 style="margin:6px 0">' + crack(bits) + "</h2><p class='mini'>" + L("At 10 billion guesses a second.", "بسرعة ١٠ مليار محاولة في الثانية.") + "</p></div></div>";
  done = true;
}
document.querySelectorAll(".chip").forEach((c) => { c.onclick = () => { c.classList.toggle("on"); if (c.dataset.set) compute(); }; });
$("#go").onclick = compute;
$("#len").oninput = compute;
window.onLang = () => { if (done) compute(); };
compute();
