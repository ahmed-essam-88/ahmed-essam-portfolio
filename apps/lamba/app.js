/* LAMBA — one light per wait. Static app: everything stays on this device. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["one light per wait", "لمبة لكل حاجة مستنيها"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample lamp board: the waits are demo records kept on this device. Nothing is sent anywhere.",
          "لوحة لمبات نموذجية: الانتظارات سجلات تجريبية على الجهاز ده. ومفيش حاجة بتتبعت في أي مكان."],
  footguide: ["How to use LAMBA (PDF)", "طريقة استخدام لمبة (PDF)"],
  footlang: ["Offline · Arabic and English", "بدون إنترنت · عربي وإنجليزي"],
  h1: ["What you are still waiting for", "اللي لسه مستنيه"],
  sub: ["Tap a lamp when the thing arrives. The light goes out and the row keeps the date.", "اضغط على اللمبة لما الحاجة توصل. النور بيطفي والصف بيحفظ التاريخ."],
  ph: ["What are you waiting for", "مستني إيه"],
  since: ["Waiting since", "مستني من"],
  add: ["Add", "ضيف"],
  waiting: ["waiting", "مستني"],
  arrivedW: ["arrived", "وصل"],
  today: ["today", "النهاردة"],
  day: ["day", "يوم"],
  days: ["days", "أيام"],
  arrived: ["arrived", "وصل"],
  need: ["Type what you are waiting for.", "اكتب مستني إيه."],
  empty: ["Nothing on the board. Add the first thing you are waiting for below.", "مفيش حاجة على اللوحة. ضيف أول حاجة مستنيها من تحت."],
  del: ["Remove", "شيل"]
};
const K = "lamba.items.v1";
let lang = localStorage.getItem("lamba.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());
function load() {
  try { const v = JSON.parse(localStorage.getItem(K)); if (Array.isArray(v)) return v; } catch (e) {}
  const back = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
  return [ { id: "s1", title: { en: "Parcel from Cairo", ar: "شحنة من القاهرة" }, since: back(4), arrived: false },
           { id: "s2", title: { en: "Reply from the landlord", ar: "رد من صاحب الشقة" }, since: back(9), arrived: false },
           { id: "s3", title: { en: "Visa appointment", ar: "ميعاد التأشيرة" }, since: back(21), arrived: true } ];
}
let items = load();
const save = () => localStorage.setItem(K, JSON.stringify(items));
const titleOf = (it) => (typeof it.title === "object" ? (it.title[lang] || it.title.en) : it.title);
const ar2en = (v) => String(v).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
const dmy = (iso) => { const p = String(iso).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(iso); };
const iso = (v) => { const m = ar2en(v).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/); if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]); const t = new Date(y, mo - 1, d);
  if (t.getFullYear() !== y || t.getMonth() !== mo - 1 || t.getDate() !== d) return ""; return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0"); };
const daysOf = (it) => Math.max(0, Math.round((new Date(today() + "T00:00:00") - new Date(it.since + "T00:00:00")) / 86400000));

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navguide", "fnote", "footlang"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  document.getElementById("footguide").textContent = t("footguide");
  document.getElementById("title").placeholder = t("ph");
  document.getElementById("title").setAttribute("aria-label", t("ph"));
  document.getElementById("since").setAttribute("aria-label", t("since"));
  document.getElementById("since").placeholder = lang === "ar" ? "يوم/شهر/سنة" : "dd/mm/yyyy";
  document.getElementById("addbtn").textContent = t("add");
}

function render() {
  applyLang();
  const waiting = items.filter((x) => !x.arrived).length;
  const arrived = items.length - waiting;
  const app = document.getElementById("app");
  app.innerHTML = `
    <h1>${t("h1")}</h1>
    <p class="sub">${waiting} ${t("waiting")} · ${arrived} ${t("arrivedW")}</p>
    ${items.length ? `<div class="rows">${items.map((it) => {
      const d = daysOf(it);
      return `<div class="row ${it.arrived ? "arrived" : "waiting"}" data-id="${esc(it.id)}">
        <button class="lamp" data-toggle="${esc(it.id)}" aria-label="${esc(titleOf(it))}"></button>
        <div class="body">
          <b>${esc(titleOf(it))}</b>
          <span>${t("since")} ${esc(dmy(it.since))} · ${d === 0 ? t("today") : d + " " + (d === 1 ? t("day") : t("days"))}</span>
        </div>
        <span class="stamp">${t("arrived")}</span>
        <button class="del" data-del="${esc(it.id)}" aria-label="${t("del")}">×</button>
      </div>`;
    }).join("")}</div>` : `<p class="empty">${t("empty")}</p>`}`;
  app.querySelectorAll("[data-toggle]").forEach((b) => b.addEventListener("click", () => {
    const it = items.find((x) => x.id === b.dataset.toggle);
    it.arrived = !it.arrived;
    save(); render();
    const row = document.querySelector(`[data-id="${b.dataset.toggle}"]`);
    if (row) { row.classList.add("flip"); setTimeout(() => row.classList.remove("flip"), 500); }
  }));
  app.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
    items = items.filter((x) => x.id !== b.dataset.del); save(); render();
  }));
}

document.getElementById("since").value = dmy(today());
document.getElementById("addf").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const msg = document.getElementById("msg");
  if (!title) { msg.textContent = t("need"); return; }
  msg.textContent = "";
  items.unshift({ id: "i" + Date.now(), title: title.slice(0, 60), since: iso(document.getElementById("since").value) || today(), arrived: false });
  save();
  document.getElementById("title").value = "";
  render();
});
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("lamba.lang", lang);
  render();
});
render();

/* ---- no browser validation bubbles: every form is checked in the page, in the page's own language ---- */
(function () {
  const msgText = () => (document.documentElement.lang === "ar"
    ? "راجع الخانات: فيه خانة مطلوبة فاضية أو فيها قيمة مش مقبولة."
    : "Check the fields: one is required and empty, or holds a value that is not accepted.");
  const constrained = (el) => el.matches("input,select,textarea") &&
    (el.required || el.getAttribute("pattern") || el.type === "email" || el.getAttribute("min") || el.getAttribute("max") || el.getAttribute("step"));
  function show(form, bad) {
    let m = form.querySelector(".reqmsg");
    if (!m) {
      m = document.createElement("div");
      m.className = "reqmsg";
      m.style.cssText = "margin-top:8px;font:700 12.5px/1.5 inherit;color:#E4572E";
      form.appendChild(m);
    }
    m.textContent = msgText();
    if (bad[0] && bad[0].focus) bad[0].focus();
  }
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!form || form.tagName !== "FORM") return;
    form.setAttribute("novalidate", "novalidate");
    const bad = [...form.elements].filter((el) => constrained(el) && !el.checkValidity());
    const old = form.querySelector(".reqmsg");
    if (old) old.textContent = "";
    if (bad.length) { e.preventDefault(); e.stopPropagation(); show(form, bad); }
  }, true);
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("form").forEach((f) => f.setAttribute("novalidate", "novalidate"));
  });
  document.querySelectorAll("form").forEach((f) => f.setAttribute("novalidate", "novalidate"));
})();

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
