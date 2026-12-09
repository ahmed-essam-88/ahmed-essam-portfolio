const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const money = (n) => n.toLocaleString(undefined, { maximumFractionDigits: 2 });
function compute() {
  const P = +$("#amt").value, r = +$("#rate").value / 100, n = Math.round(+$("#mon").value);
  if (!(P > 0 && n > 0)) { out.innerHTML = '<div class="err">' + L("Fill the amount and the months first.", "اكتب المبلغ وعدد الشهور الأول.") + "</div>"; return; }
  const i = r / 12;
  const pay = i === 0 ? P / n : (P * i) / (1 - Math.pow(1 + i, -n));
  const total = pay * n, interest = total - P;
  let bal = P, rows = "";
  for (let m = 1; m <= n && m <= 12; m++) {
    const int = bal * i, pr = pay - int; bal -= pr;
    rows += "<tr><td>" + m + "</td><td>" + money(pay) + "</td><td>" + money(int) + "</td><td>" + money(Math.max(bal, 0)) + "</td></tr>";
  }
  const stat = (label, val) => '<div class="item"><p class="mini">' + label + '</p><h2 style="margin:6px 0 0">' + val + "</h2></div>";
  out.innerHTML = '<div class="row">' + stat(L("Monthly instalment", "القسط الشهري"), money(pay)) + stat(L("Total paid", "إجمالي المدفوع"), money(total)) +
    stat(L("Of that, interest", "منهم فوايد"), money(interest)) + stat(L("Extra over the amount", "زيادة عن الأصل"), (interest / P * 100).toFixed(1) + "%") + "</div>" +
    '<div class="item"><h3>' + L("First 12 months", "أول ١٢ شهر") + '</h3><table style="width:100%;border-collapse:collapse;font-size:.9rem"><thead><tr>' +
    ["Month", "Instalment", "Interest", "Balance"].map((h, k) => "<th style='text-align:start;padding:6px 4px;border-bottom:1px solid var(--line2)'>" + L(h, ["الشهر", "القسط", "فايدة", "الباقي"][k]) + "</th>").join("") +
    "</tr></thead><tbody>" + rows.split("<tr>").join("<tr>").replace(/<td>/g, "<td style='padding:6px 4px;border-bottom:1px solid var(--line)'>") + "</tbody></table></div>" +
    '<div class="item"><p class="mini">' + L("A shorter term raises the instalment and cuts the interest. Compare two terms before you sign.", "المدة الأقصر بتعلي القسط وبتقلل الفوايد. قارن مدة ومدة قبل ما توقّع.") + "</p></div>";
  done = true;
}
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
compute();
