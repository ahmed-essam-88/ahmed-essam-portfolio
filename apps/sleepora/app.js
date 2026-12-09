const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
function fmt(mins) { const m = ((mins % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = m % 60; const ap = h < 12 ? L("AM", "ص") : L("PM", "م"); const hh = h % 12 === 0 ? 12 : h % 12; return hh + ":" + String(mm).padStart(2, "0") + " " + ap; }
function compute() {
  const t = $("#time").value; if (!t) { out.innerHTML = '<div class="err">' + L("Pick a time first.", "اختار وقت الأول.") + "</div>"; return; }
  const [h, m] = t.split(":").map(Number);
  const base = h * 60 + m, mode = $("#mode").value;
  const items = [4, 5, 6, 7].map((c) => {
    const span = c * 90 + 15;
    const when = mode === "bed" ? base + span : base - span;
    return '<div class="item"><p class="mini">' + c + " " + L("cycles", "دورات") + " · " + (c * 1.5).toFixed(1) + " " + L("hours of sleep", "ساعات نوم") + "</p><h2 style='margin:6px 0'>" + fmt(when) + "</h2></div>";
  });
  out.innerHTML = '<div class="item"><h3>' + (mode === "bed" ? L("Set the alarm for", "ظبّط المنبه على") : L("Be asleep by", "نام قبل")) + "</h3><p class='mini'>" + L("Bedtime ", "معاد النوم ") + fmt(base) + "</p></div>" +
    '<div class="row" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' + items.join("") + "</div>" +
    '<div class="item"><p class="mini">' + L("Six cycles is about nine hours and is the one most adults feel best on. Five is seven and a half.", "ست دورات حوالي ٩ ساعات وأغلب الناس بتحس فيها بأحسن حال. خمس دورات ساعة ونص أقل.") + "</p></div>";
  done = true;
}
$("#go").onclick = compute;
$("#mode").onchange = compute;
$("#time").oninput = compute;
window.onLang = () => { if (done) compute(); };
compute();
