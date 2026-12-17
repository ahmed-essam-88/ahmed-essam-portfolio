const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
function compute() {
  const d = +$("#dist").value, mode = $("#mode").value, c = +$("#cons").value, p = +$("#price").value, ppl = Math.max(1, +$("#ppl").value || 1);
  if (!(d > 0 && c > 0 && p >= 0)) { out.innerHTML = '<div class="err">' + L("Fill distance, consumption and price.", "اكتب المسافة والاستهلاك والسعر.") + "</div>"; return; }
  const litres = mode === "l100" ? (d / 100) * c : d / c;
  const cost = litres * p;
  const money = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });
  const stat = (l, v, s) => '<div class="item"><p class="mini">' + l + '</p><h2 style="margin:6px 0 0">' + v + "</h2>" + (s ? '<p class="mini" style="margin-top:6px">' + s + "</p>" : "") + "</div>";
  out.innerHTML = '<div class="row">' + stat(L("Fuel for the trip (EGP)", "بنزين المشوار (جنيه)"), money(cost), litres.toFixed(1) + L(" litres", " لتر")) +
    stat(L("Cost per kilometre (EGP)", "تكلفة الكيلومتر (جنيه)"), money(cost / d), "") +
    stat(L("Each person pays", "نصيب كل واحد"), money(cost / ppl), ppl + L(" people", " أشخاص")) +
    stat(L("There and back", "رايح جاي"), money(cost * 2), litres * 2 + L(" litres", " لتر")) + "</div>";
  done = true;
}
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
compute();
