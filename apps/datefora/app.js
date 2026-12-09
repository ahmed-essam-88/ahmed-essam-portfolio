const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const iso = (d) => d.toISOString().slice(0, 10);
const DAY = 86400000;
function workdays(a, b) { let c = 0, d = new Date(a); while (d < b) { const w = d.getDay(); if (w !== 5 && w !== 6) c++; d = new Date(d.getTime() + DAY); } return c; }
function compute() {
  const a = $("#d1").value ? new Date($("#d1").value + "T00:00:00") : null;
  const b = $("#d2").value ? new Date($("#d2").value + "T00:00:00") : null;
  if (!a || !b) { out.innerHTML = '<div class="err">' + L("Pick both dates first.", "اختار التاريخين الأول.") + "</div>"; return; }
  const days = Math.round((b - a) / DAY);
  const absDays = Math.abs(days);
  const stat = (l, v, s) => '<div class="item"><p class="mini">' + l + '</p><h2 style="margin:6px 0 0">' + v + "</h2>" + (s ? '<p class="mini" style="margin-top:6px">' + s + "</p>" : "") + "</div>";
  let html = '<div class="row">' + stat(L("Days between", "الأيام بينهم"), absDays.toLocaleString(), L("From the first to the second date.", "من التاريخ الأول للتاني.")) +
    stat(L("Weeks", "أسابيع"), Math.floor(absDays / 7) + " + " + (absDays % 7) + " " + L("days", "يوم"), "") +
    stat(L("Working days", "أيام عمل"), workdays(days >= 0 ? a : b, days >= 0 ? b : a).toLocaleString(), L("Friday and Saturday left out.", "بدون جمعة وسبت."));
  const plus = parseInt($("#plus").value, 10);
  if (isFinite(plus)) {
    const r = new Date(a.getTime() + plus * DAY);
    html += stat(L("Date after adding days", "التاريخ بعد إضافة الأيام"), iso(r), L("Day ", "اليوم ") + r.toLocaleDateString(undefined, { weekday: "long" }));
  }
  html += "</div>";
  const bd = $("#birth").value ? new Date($("#birth").value + "T00:00:00") : null;
  if (bd) {
    const now = new Date();
    let y = now.getFullYear() - bd.getFullYear(), m = now.getMonth() - bd.getMonth(), d = now.getDate() - bd.getDate();
    if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    const next = new Date(now.getFullYear(), bd.getMonth(), bd.getDate());
    if (next < now) next.setFullYear(next.getFullYear() + 1);
    html += '<div class="item"><h3>' + L("Age today", "السن النهاردة") + "</h3><h2 style='margin:6px 0'>" + y + " " + L("years", "سنة") + " · " + m + " " + L("months", "شهر") + " · " + d + " " + L("days", "يوم") +
      "</h2><p class='mini'>" + L("Next birthday in ", "عيد الميلاد الجاي بعد ") + Math.ceil((next - now) / DAY) + L(" days.", " يوم.") + "</p></div>";
  }
  out.innerHTML = html;
  done = true;
}
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
(function () { const t = new Date(); $("#d1").value = iso(t); $("#d2").value = iso(new Date(t.getTime() + 30 * DAY)); compute(); })();
