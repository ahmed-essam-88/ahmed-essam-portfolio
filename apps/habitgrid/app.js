const L = (a, b) => (window.lang === "ar" ? b : a);
const KEY = "habitort_v1";
const grid = $("#grid");
function data() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
function save(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
function todayIdx() { const d = new Date(); return d.getDate() - 1; }
function paint() {
  const list = data();
  if (!list.length) { grid.innerHTML = '<p class="mini">' + L("No habits yet. Add one above.", "لسه مفيش عادات. ضيف واحدة فوق.") + "</p>"; return; }
  const ti = todayIdx();
  grid.innerHTML = list.map((h, i) => {
    const days = h.days || {};
    let streak = 0;
    for (let k = ti; k >= 0; k--) { if (days[k]) streak++; else break; }
    const done = Object.keys(days).length, rate = Math.round((done / (ti + 1)) * 100);
    let cells = "";
    for (let k = 0; k <= ti; k++) cells += '<button data-h="' + i + '" data-d="' + k + '" title="' + (k + 1) + '" style="width:22px;height:22px;border-radius:6px;border:1px solid var(--line2);cursor:pointer;background:' + (days[k] ? "linear-gradient(135deg,var(--a),var(--b))" : "#ffffff0a") + '"></button>';
    return '<div class="item" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3 style="margin:0">' + h.name.replace(/</g, "&lt;") + "</h3>" +
      '<span class="mini">' + L("Streak ", "السلسلة ") + "<b>" + streak + "</b> · " + L("done ", "خلصت ") + rate + "%</span></div>" +
      '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:10px">' + cells + '</div><button class="pill" data-del="' + i + '" style="margin-top:10px;font-size:.75rem">' + L("Remove", "امسح") + "</button></div>";
  }).join("");
  grid.querySelectorAll("[data-h]").forEach((b) => { b.onclick = () => { const d = data(), h = d[+b.dataset.h], k = +b.dataset.d; h.days = h.days || {}; if (h.days[k]) delete h.days[k]; else h.days[k] = 1; save(d); paint(); }; });
  grid.querySelectorAll("[data-del]").forEach((b) => { b.onclick = () => { const d = data(); d.splice(+b.dataset.del, 1); save(d); paint(); }; });
}
$("#add").onclick = () => { const v = $("#habit").value.trim(); if (!v) return; const d = data(); d.push({ name: v, days: {} }); save(d); $("#habit").value = ""; paint(); };
$("#habit").onkeydown = (e) => { if (e.key === "Enter") $("#add").click(); };
window.onLang = paint;
paint();
