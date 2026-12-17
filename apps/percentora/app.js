const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const money = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });
function compute() {
  const a = +$("#a").value, p = +$("#p").value, b = +$("#b").value, vat = +$("#vat").value;
  if (!isFinite(a) || !isFinite(p)) { out.innerHTML = '<div class="err">' + L("Fill the number and the percent.", "اكتب الرقم والنسبة.") + "</div>"; return; }
  const part = a * p / 100;
  const chg = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : NaN;
  const after = a * (1 - p / 100);
  const withVat = a * (1 + vat / 100);
  const beforeVat = a / (1 + vat / 100);
  const stat = (l, v, s) => '<div class="item"><p class="mini">' + l + '</p><h2 style="margin:6px 0 0">' + v + "</h2>" + (s ? '<p class="mini" style="margin-top:6px">' + s + "</p>" : "") + "</div>";
  out.innerHTML = '<div class="row">' +
    stat(L("Percent of the number", "نسبة من الرقم"), money(part), p + "% × " + money(a)) +
    stat(L("Change to the compare number", "التغير للرقم التاني"), isFinite(chg) ? (chg >= 0 ? "+" : "") + chg.toFixed(2) + "%" : "—", money(a) + " → " + money(b) + (isFinite(chg) ? " · " + (chg >= 0 ? L("increase", "زيادة") : L("decrease", "نقص")) : "")) +
    stat(L("After a discount", "بعد الخصم"), money(after), L("You save ", "بتوفر ") + money(a - after)) +
    stat(L("Price with VAT added (EGP)", "السعر بعد الضريبة (جنيه)"), money(withVat), vat + "% " + L("VAT", "ضريبة") + " · " + L("tax ", "الضريبة ") + money(withVat - a)) +
    stat(L("Price before VAT (EGP)", "السعر قبل الضريبة (جنيه)"), money(beforeVat), L("If the number already includes ", "لو الرقم شامل ") + vat + "%") +
    "</div>" + '<div class="item"><h3>' + L("The working", "الخطوات") + "</h3><ul style='font-family:ui-monospace,monospace;font-size:.88rem'>" +
    "<li>" + p + "% of " + money(a) + " = " + money(a) + " × " + (p / 100) + " = " + money(part) + "</li>" +
    "<li>" + money(a) + " − " + p + "% = " + money(after) + "</li>" +
    "<li>" + money(a) + " + " + vat + "% = " + money(withVat) + "</li>" +
    "<li>" + money(a) + " ÷ " + (1 + vat / 100).toFixed(4) + " = " + money(beforeVat) + "</li></ul></div>";
  done = true;
}
$("#go").onclick = compute;
["#a", "#p", "#b", "#vat"].forEach((s) => { $(s).oninput = compute; });
window.onLang = () => { if (done) compute(); };
compute();
