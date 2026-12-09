const L = (a, b) => (window.lang === "ar" ? b : a);
const DAYS = [["Sun", "الأحد"], ["Mon", "الاتنين"], ["Tue", "الثلاثاء"], ["Wed", "الأربع", "الأربعاء"], ["Thu", "الخميس"], ["Fri", "الجمعة"], ["Sat", "السبت"]];
const grid = $("#grid");
function key() { return "timetablor_" + $("#slots").value; }
function load() {
  try { return JSON.parse(localStorage.getItem(key()) || "{}"); } catch (e) { return {}; }
}
function build() {
  const n = Math.max(3, Math.min(10, +$("#slots").value || 6)), data = load(), today = new Date().getDay();
  let h = '<table style="width:100%;border-collapse:collapse;font-size:.9rem"><thead><tr><th style="padding:6px;text-align:start">' + L("Day", "اليوم") + "</th>";
  for (let s = 1; s <= n; s++) h += '<th style="padding:6px">' + L("Period ", "حصة ") + s + "</th>";
  h += "</tr></thead><tbody>";
  DAYS.forEach((d, di) => {
    const isToday = di === today;
    h += '<tr style="background:' + (isToday ? "#7c8cff18" : "transparent") + '"><td style="padding:6px;font-weight:600">' + L(d[0], d[1]) + (isToday ? " ·" : "") + "</td>";
    for (let s = 1; s <= n; s++) {
      const v = (data[di + "-" + s] || "").replace(/"/g, "&quot;");
      h += '<td style="padding:2px"><input data-k="' + di + "-" + s + '" value="' + v + '" style="width:100%;min-width:90px;background:#0a0c14;border:1px solid var(--line);border-radius:8px;padding:8px;color:var(--tx);font:inherit;font-size:.85rem"></td>';
    }
    h += "</tr>";
  });
  grid.innerHTML = h + "</tbody></table><p class='mini' style='margin-top:10px'>" + L("Write the subject in a cell. An empty cell is a free period.", "اكتب اسم المادة في الخانة. الخانة الفاضية حصة فاضية.") + "</p>";
  grid.querySelectorAll("input").forEach((i) => { i.oninput = () => { const d = load(); d[i.dataset.k] = i.value; localStorage.setItem(key(), JSON.stringify(d)); }; });
}
$("#build").onclick = build;
$("#save").onclick = () => { const d = load(); grid.querySelectorAll("input").forEach((i) => { d[i.dataset.k] = i.value; }); localStorage.setItem(key(), JSON.stringify(d)); $("#save").textContent = L("Saved", "اتحفظ"); };
$("#print").onclick = () => window.print();
window.onLang = build;
build();
