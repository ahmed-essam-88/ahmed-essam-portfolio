const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
function band(b) { return b < 18.5 ? ["Underweight", "أقل من الطبيعي", "lo"] : b < 25 ? ["Healthy range", "طبيعي", "lo"] : b < 30 ? ["Overweight", "زيادة في الوزن", "md"] : ["Obese", "سمنة", "hi"]; }
function compute() {
  const age = +$("#age").value, sex = $("#sex").value, h = +$("#h").value, w = +$("#w").value, act = +$("#act").value;
  if (!(age > 0 && h > 0 && w > 0)) { out.innerHTML = '<div class="err">' + L("Fill age, height and weight first.", "اكتب السن والطول والوزن الأول.") + "</div>"; return; }
  const bmi = w / Math.pow(h / 100, 2);
  const bmr = 10 * w + 6.25 * h - 5 * age + (sex === "m" ? 5 : -161);
  const tdee = bmr * act;
  const lo = 18.5 * Math.pow(h / 100, 2), hi = 24.9 * Math.pow(h / 100, 2);
  const water = w * 0.035;
  const b = band(bmi);
  const stat = (label, val, unit, cls) => '<div class="item"><p class="mini">' + label + '</p><h2 style="margin:6px 0 0">' + val + ' <span class="mini">' + (unit || "") + "</span></h2>" + (cls ? '<div style="margin-top:8px"><span class="badge ' + cls[2] + '">' + L(cls[0], cls[1]) + "</span></div>" : "") + "</div>";
  out.innerHTML = '<div class="row">' +
    stat(L("BMI", "مؤشر كتلة الجسم"), bmi.toFixed(1), "", b) +
    stat(L("Resting calories", "سعرات الراحة"), Math.round(bmr).toLocaleString(), L("kcal/day", "سعرة/يوم")) +
    stat(L("With your activity", "مع نشاطك"), Math.round(tdee).toLocaleString(), L("kcal/day", "سعرة/يوم")) +
    stat(L("Healthy weight for your height", "وزن صحي لطولك"), lo.toFixed(1) + " – " + hi.toFixed(1), "kg") +
    stat(L("Water a day", "مياه في اليوم"), water.toFixed(1), L("litres", "لتر")) +
    "</div>" + '<div class="item"><p class="mini">' + L("To lose fat slowly, aim near the bottom of your healthy range with a 300-500 kcal daily gap. To gain, add the same amount.", "لتخسيس بطيء خليك قريب من أقل نطاق صحي مع فرق ٣٠٠-٥٠٠ سعرة في اليوم. وللتضخيم زوّد نفس المقدار.") + "</p><p class='mini' style='margin-top:6px'>" + L("Estimates for healthy adults, not a medical diagnosis.", "تقديرات لأصحاء، مش تشخيص طبي.") + "</p></div>";
  done = true;
}
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
compute();
