const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const shares = $("#shares");
function buildPeople() {
  const n = Math.max(1, Math.min(40, +$("#people").value || 1));
  const old = [...shares.querySelectorAll("input")].map((i) => +i.value || 1);
  shares.innerHTML = '<label class="f">' + L("Weights: 1 is a normal share, 2 counts twice", "الأوزان: ١ نصيب عادي، ٢ بحساب نصيبين") + '</label><div class="row" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr))">' +
    Array.from({ length: n }, (_, i) => '<div><input type="number" class="wt" min="0.1" step="0.1" value="' + (old[i] || 1) + '" aria-label="' + L("Person ", "شخص ") + (i + 1) + '"></div>').join("") + "</div>";
  compute();
}
function compute() {
  const bill = +$("#bill").value, tip = +$("#tip").value, ws = [...shares.querySelectorAll(".wt")].map((i) => Math.max(0, +i.value || 0));
  if (!(bill > 0) || !ws.length) { out.innerHTML = '<div class="err">' + L("Fill the bill first.", "اكتب الحساب الأول.") + "</div>"; return; }
  const total = bill * (1 + tip / 100);
  const wsum = ws.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  const parts = ws.map((w, i) => {
    let v = i === ws.length - 1 ? total - acc : Math.round((total * w / wsum) * 100) / 100;
    acc += v;
    return v;
  });
  const money = (n) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  out.innerHTML = '<div class="row"><div class="item"><p class="mini">' + L("Total with tip", "الإجمالي مع البقشيش") + '</p><h2 style="margin:6px 0">' + money(total) + '</h2><p class="mini">' + L("Bill ", "الحساب ") + money(bill) + " + " + tip + "%</p></div>" +
    '<div class="item"><p class="mini">' + L("Equal share if everyone weighed 1", "نصيب متساوي لو الكل بوزن ١") + '</p><h2 style="margin:6px 0">' + money(total / ws.length) + "</h2></div></div>" +
    '<div class="item"><h3>' + L("Each person pays", "كل واحد يدفع") + '</h3><ul>' + parts.map((p, i) => "<li>" + L("Person ", "شخص ") + (i + 1) + (ws[i] !== 1 ? " (×" + ws[i] + ")" : "") + ": <b>" + money(p) + "</b></li>").join("") +
    '</ul><p class="mini" style="margin-top:10px">' + L("Total of all shares: ", "مجموع الأنصبة: ") + money(parts.reduce((a, b) => a + b, 0)) + "</p></div>";
  done = true;
}
$("#people").oninput = buildPeople;
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
buildPeople();
