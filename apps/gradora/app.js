const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const rows = $("#rows");
let n = 0;
function row(name, mark, weight) {
  n++;
  const d = document.createElement("div");
  d.className = "row"; d.style.marginTop = "10px";
  d.innerHTML = '<div><label class="f">' + L("Subject", "المادة") + '</label><input type="text" class="nm" value="' + (name || "") + '"></div>' +
    '<div><label class="f">' + L("Mark (%)", "الدرجة (%)") + '</label><input type="number" class="mk" value="' + (mark == null ? "" : mark) + '" min="0" max="100"></div>' +
    '<div><label class="f">' + L("Weight", "الوزن") + '</label><input type="number" class="wt" value="' + (weight == null ? "" : weight) + '" min="0"></div>' +
    '<div style="display:flex;align-items:flex-end"><button class="btn" style="padding:10px 16px">' + L("Remove", "امسح") + "</button></div>";
  d.querySelector("button").onclick = () => d.remove();
  rows.appendChild(d);
}
function letter(a) { return a >= 90 ? "A" : a >= 80 ? "B" : a >= 70 ? "C" : a >= 60 ? "D" : "F"; }
function compute() {
  const mk = [...rows.querySelectorAll(".mk")], wt = [...rows.querySelectorAll(".wt")];
  let sum = 0, wsum = 0, finalW = 0;
  for (let i = 0; i < mk.length; i++) {
    const m = parseFloat(mk[i].value), w = parseFloat(wt[i].value);
    if (!isFinite(w) || w <= 0) continue;
    if (isFinite(m)) { sum += m * w; wsum += w; }
    else finalW += w;
  }
  const target = +$("#target").value;
  if (wsum === 0 && finalW === 0) { out.innerHTML = '<div class="err">' + L("Add at least one row with a weight.", "ضيف سطر واحد على الأقل بوزن.") + "</div>"; return; }
  const avg = wsum ? sum / wsum : 0;
  const stat = (l, v, sub) => '<div class="item"><p class="mini">' + l + '</p><h2 style="margin:6px 0 0">' + v + "</h2>" + (sub ? '<p class="mini" style="margin-top:6px">' + sub + "</p>" : "") + "</div>";
  let needHtml = "";
  if (finalW > 0) {
    const need = (target * (wsum + finalW) - sum) / finalW;
    needHtml = need > 100 ? stat(L("Needed on the final", "المطلوب في النهائي"), "—", L("The target is out of reach even with 100%.", "الهدف مش ممكن حتى بـ ١٠٠٪."))
      : need <= 0 ? stat(L("Needed on the final", "المطلوب في النهائي"), "0%", L("You already passed your target without it.", "الهدف متعدّي أصلًا."))
      : stat(L("Needed on the final", "المطلوب في النهائي"), need.toFixed(1) + "%", L("Weight of the final: ", "وزن النهائي: ") + finalW);
  }
  out.innerHTML = '<div class="row">' + stat(L("Weighted average so far", "المتوسط الموزون لحد الآن"), avg.toFixed(1) + "%", L("Grade ", "تقدير ") + letter(avg)) + needHtml + "</div>";
  done = true;
}
$("#add").onclick = () => row("", "", "");
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
row("Math", 78, 30); row("Science", 84, 30); row("Arabic", 90, 20); row("Final exam", "", 20);
compute();
