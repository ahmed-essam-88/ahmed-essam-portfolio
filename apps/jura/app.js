/* JUR'A — a dose plan for the day. Static app: everything stays on this device. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["the dose plan", "خطة الجرعات"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample plan: the medicines and doses are demo records kept on this device. It is not medical advice and nothing is sent anywhere.",
          "خطة نموذجية: الأدوية والجرعات سجلات تجريبية على الجهاز ده. ومش نصيحة طبية ومفيش حاجة بتتبعت في أي مكان."],
  footguide: ["How to use JUR'A (PDF)", "طريقة استخدام جرعة (PDF)"],
  footlang: ["Offline · Arabic and English", "بدون إنترنت · عربي وإنجليزي"],
  h1: ["Doses for ", "جرعات "],
  sub: ["Tick each dose as you take it. The plan resets on its own every morning.", "علّم كل جرعة وإنت بتاخدها. والخطة بتبدأ من جديد لوحدها كل صباح."],
  dose: ["Dose", "جرعة"],
  perDay: ["per day", "في اليوم"],
  forDays: ["days", "أيام"],
  started: ["started", "بدأت"],
  taken: ["taken", "اتاخدت"],
  of: ["of", "من"],
  remove: ["Remove", "شيل"],
  addH: ["Add a medicine", "ضيف دواء"],
  name: ["Medicine", "الدواء"],
  namePh: ["Amoxicillin 500", "أموكسيسيلين ٥٠٠"],
  perDayF: ["Doses per day", "جرعات في اليوم"],
  daysF: ["For how many days", "لكام يوم"],
  startF: ["Started on", "بدأت في"],
  add: ["Add to the plan", "ضيف للخطة"],
  need: ["Type the medicine name.", "اكتب اسم الدواء."],
  empty: ["No medicines yet. Add the first one below.", "مفيش أدوية لسه. ضيف أول واحد من تحت."],
  finished: ["finished", "خلصت"],
  today: ["today", "النهاردة"]
};
const K = "jura.plan.v1", D = "jura.day.v1";
let lang = localStorage.getItem("jura.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const ar2en = (v) => String(v).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
const dmy = (iso) => { const p = String(iso).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(iso); };
const iso = (v) => { const m = ar2en(v).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/); if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]); const t = new Date(y, mo - 1, d);
  if (t.getFullYear() !== y || t.getMonth() !== mo - 1 || t.getDate() !== d) return ""; return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0"); };
const today = () => ymd(new Date());
const dayIndex = (start) => Math.round((new Date(today() + "T00:00:00") - new Date(start + "T00:00:00")) / 86400000) + 1;

function seed() {
  const back = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
  return [ { id: "m1", name: { en: "Amoxicillin 500", ar: "أموكسيسيلين ٥٠٠" }, per: 3, days: 7, start: back(1), taken: [] },
           { id: "m2", name: { en: "Vitamin D", ar: "فيتامين د" }, per: 1, days: 30, start: back(6), taken: [] } ];
}
function load() {
  try { const v = JSON.parse(localStorage.getItem(K)); if (Array.isArray(v)) return v; } catch (e) {}
  return seed();
}
let plan = load();
const save = () => localStorage.setItem(K, JSON.stringify(plan));
const nameOf = (m) => (typeof m.name === "object" ? (m.name[lang] || m.name.en) : m.name);

function rollDay() {
  const d = localStorage.getItem(D);
  if (d !== today()) { plan.forEach((m) => { m.taken = []; }); localStorage.setItem(D, today()); save(); }
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navguide", "fnote", "footlang"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  document.getElementById("footguide").textContent = t("footguide");
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const dateStr = new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long", day: "numeric", month: "long" });
  const totalDoses = plan.reduce((s, m) => s + (dayIndex(m.start) > m.days ? 0 : m.per), 0);
  const takenNow = plan.reduce((s, m) => s + (dayIndex(m.start) > m.days ? 0 : m.taken.length), 0);
  app.innerHTML = `
    <h1>${t("h1")}<span>${esc(dateStr)}</span></h1>
    <p class="sub">${takenNow} ${t("of")} ${totalDoses} ${t("taken")} · ${t("sub")}</p>
    ${plan.length ? plan.map((m) => {
      const day = dayIndex(m.start);
      const over = day > m.days;
      return `<section class="med">
        <button class="kill" data-del="${esc(m.id)}" aria-label="${t("remove")}">×</button>
        <h2>${esc(nameOf(m))}</h2>
        <p class="meta">${m.per} ${t("perDay")} · ${m.days} ${t("forDays")} · ${t("started")} ${esc(dmy(m.start))}${over ? " · " + t("finished") : ""}</p>
        <div class="doses">${Array.from({ length: m.per }, (_, i) => `<button class="dose ${m.taken.includes(i) ? "on" : ""}" data-med="${esc(m.id)}" data-i="${i}" ${over ? "disabled" : ""}>${t("dose")} ${i + 1}</button>`).join("")}</div>
        <p class="prog">${m.taken.length} ${t("of")} ${m.per} ${t("taken")}${over ? "" : " · " + t("today")}</p>
      </section>`;
    }).join("") : `<p class="empty">${t("empty")}</p>`}
    <form class="add" id="addf">
      <h2>${t("addH")}</h2>
      <div class="grid">
        <label>${t("name")}<input id="mname" maxlength="40" placeholder="${t("namePh")}"></label>
        <label>${t("perDayF")}<select id="mper"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label>
        <label>${t("daysF")}<select id="mdays"><option>3</option><option selected>7</option><option>10</option><option>14</option><option>30</option></select></label>
        <label>${t("startF")}<input id="mstart" type="text" inputmode="numeric" autocomplete="off" placeholder="${lang === "ar" ? "يوم/شهر/سنة" : "dd/mm/yyyy"}"></label>
      </div>
      <button class="submit" type="submit">${t("add")}</button>
      <p class="msg" id="msg"></p>
    </form>`;
  app.querySelectorAll("[data-med]").forEach((b) => b.addEventListener("click", () => {
    const m = plan.find((x) => x.id === b.dataset.med);
    const i = Number(b.dataset.i);
    if (m.taken.includes(i)) m.taken = m.taken.filter((x) => x !== i); else m.taken.push(i);
    save(); render();
  }));
  app.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
    plan = plan.filter((x) => x.id !== b.dataset.del); save(); render();
  }));
  const startEl = document.getElementById("mstart");
  startEl.value = dmy(today());
  document.getElementById("addf").addEventListener("submit", (e) => {
    e.preventDefault();
    const nm = document.getElementById("mname").value.trim();
    const msg = document.getElementById("msg");
    if (!nm) { msg.textContent = t("need"); return; }
    msg.textContent = "";
    plan.push({ id: "m" + Date.now(), name: nm.slice(0, 40), per: Number(document.getElementById("mper").value),
      days: Number(document.getElementById("mdays").value), start: iso(startEl.value) || today(), taken: [] });
    save(); render();
  });
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("jura.lang", lang);
  render();
});
rollDay();
render();

/* Arabic digit and unit pass: inside an Arabic view every number prints in Arabic-Indic
   digits, and a unit prints as an Arabic word. Phone numbers, references, accession
   numbers and Latin codes keep their Latin form, as do field values the user types. */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/\bLE\b/g, "جنيه"], [/cm\b/g, "سم"], [/\bmm\b/g, "مم"],
    [/\bm²/g, "م²"], [/\bm2\b/g, "م²"], [/\bkm\b/g, "كم"], [/\bkg\b/g, "كجم"], [/\bml\b/g, "مل"],
    [/\blitres?\b/gi, "لتر"], [/\bliters?\b/gi, "لتر"], [/\bGB\b/g, "جيجا"], [/\bMB\b/g, "ميجا"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) {
    var out = "", last = 0, m;
    KEEP.lastIndex = 0;
    while ((m = KEEP.exec(s))) {
      out += AR(s.slice(last, m.index)) + m[0];
      last = m.index + m[0].length;
    }
    return out + AR(s.slice(last));
  }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = w.nextNode())) {
        var el = n.parentElement;
        if (!el || el.closest("code,.ref,.acc,.num,[data-latin],script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s;
        for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]);
        s = s.replace(/\s*·\s*/g, "، "); s = convert(s);
        if (s !== o) n.nodeValue = s;
      }
    } catch (e) {}
    busy = false;
  }
  function start() {
    fix();
    try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
  document.addEventListener("input", function () { setTimeout(fix, 60); }, true);
})();
