
/* DAMAN — warranty and service tracker. Everything stays in this browser. */
const L = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["warranty tracker", "متتبع الضمان"],
  navguide: ["Guide", "دليل"],
  search: ["Search by item, shop or note", "دوّر بالاسم أو المحل أو الملاحظة"],
  allcat: ["All categories", "كل الأقسام"],
  addh: ["Add an item", "ضيف حاجة"],
  addbtn: ["Add to the list", "ضيف للقائمة"],
  export: ["Download a backup", "نزّل نسخة احتياطية"],
  import: ["Restore a backup", "استرجع نسخة"],
  clear: ["Clear all", "امسح الكل"],
  datanote: ["Saved in this browser only. Download a backup before clearing your browser data.", "محفوظ في المتصفح ده بس. نزّل نسخة احتياطية قبل ما تمسح بيانات المتصفح."],
  fnote: ["Everything you enter stays in this browser. No account, no server, nothing sent anywhere. 01203151804 is a contact number, not a payment target.", "كل اللي بتكتبه بيفضل في المتصفح ده. مفيش حساب ولا سيرفر ولا حاجة بتتبعت لأي مكان. و01203151804 رقم للتواصل مش للدفع."],
  footguide: ["How to use DAMAN (PDF)", "طريقة استخدام ضمان (PDF)"],
  lblname: ["Item", "الحاجة"],
  lblcat: ["Category", "القسم"],
  lblshop: ["Shop", "المحل"],
  lblbought: ["Bought on", "تاريخ الشراء"],
  lblmonths: ["Warranty months", "شهور الضمان"],
  lblprice: ["Price EGP", "السعر بالجنيه"],
  lblnote: ["Note", "ملاحظة"],
  statitems: ["items tracked", "حاجات متسجلة"],
  statitems1: ["item tracked", "حاجة متسجلة"],
  statactive: ["In warranty", "في الضمان"],
  statsoon: ["Ending within 60 days", "هتخلص في ٦٠ يوم"],
  statpaid: ["Total paid", "إجمالي المدفوع"],
  days: ["days left", "يوم باقي"],
  expiredd: ["expired", "منتهي"],
  nowarranty: ["no warranty", "بدون ضمان"],
  inw: ["In warranty", "في الضمان"],
  soon: ["Ending soon", "قرب يخلص"],
  exp: ["Expired", "منتهي"],
  none: ["No warranty", "بدون ضمان"],
  allst: ["All statuses", "كل الحالات"],
  bought: ["Bought", "اتشرى"],
  ends: ["Warranty ends", "الضمان بينتهي"],
  shop: ["Shop", "المحل"],
  price: ["Price", "السعر"],
  service: ["Service log", "سجل الصيانة"],
  addservice: ["Add a service visit", "ضيف زيارة صيانة"],
  del: ["Delete", "امسح"],
  empty: ["Nothing matches. Add an item above.", "مفيش حاجة مطابقة. ضيف حاجة من فوق."],
  confirm: ["Delete this item and its service log?", "تمسح الحاجة دي وسجل صيانتها؟"],
  clearconfirm: ["Clear every item from this browser?", "تمسح كل الحاجات من المتصفح ده؟"],
  svcdate: ["Visit date", "تاريخ الزيارة"],
  svcnote: ["What was done", "اتعمل إيه"],
  save: ["Save", "احفظ"],
  restored: ["Backup restored.", "النسخة رجعت."],
  badfile: ["That file is not a DAMAN backup.", "الملف ده مش نسخة من ضمان."]
};
const ar2en = (v) => String(v).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
const dmy = (v) => { const p = String(v).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(v); };
const isoOf = (v) => { const m = ar2en(v).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/); if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]); const t = new Date(y, mo - 1, d);
  if (t.getFullYear() !== y || t.getMonth() !== mo - 1 || t.getDate() !== d) return ""; return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0"); };
const PH = () => (lang === "ar" ? "يوم/شهر/سنة" : "dd/mm/yyyy");
const CATS = [["appliance","Appliance","أجهزة منزلية"],["electronics","Electronics","إلكترونيات"],["furniture","Furniture","أثاث"],["vehicle","Vehicle","عربية"],["other","Other","حاجات تانية"]];
const KEY = "daman.items.v1";
let lang = localStorage.getItem("daman.lang") || "en";
let q = "", fcat = "all", fstat = "all";
const t = (k) => (L[k] ? L[k][lang === "ar" ? 1 : 0] : k);
const catName = (id) => { const c = CATS.find((x) => x[0] === id); return c ? c[lang === "ar" ? 2 : 1] : id; };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => new Date().toISOString().slice(0, 10);

function seed() {
  const d = new Date();
  const iso = (m) => { const x = new Date(d); x.setMonth(x.getMonth() - m); return x.toISOString().slice(0, 10); };
  return [
    { id: "s1", name: "Washing machine", cat: "appliance", shop: "Tanta home store", bought: iso(11), months: 12, price: 14500, note: "Serial on the back panel. Receipt in the drawer.", log: [{ d: iso(3), n: "Drum noise checked, belt replaced under warranty." }] },
    { id: "s2", name: "Laptop", cat: "electronics", shop: "Online order", bought: iso(22), months: 12, price: 32000, note: "Two-year care pack offered, declined.", log: [] },
    { id: "s3", name: "Fridge", cat: "appliance", shop: "Alex appliances", bought: iso(2), months: 36, price: 21000, note: "Freezer seal replaced once already.", log: [{ d: iso(1), n: "Freezer seal replaced, no charge." }] },
    { id: "s4", name: "Sofa", cat: "furniture", shop: "Damietta woodwork", bought: iso(30), months: 0, price: 9000, note: "No warranty, but the carpenter fixes joints for a year.", log: [] }
  ];
}
function load() {
  try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : seed(); } catch (e) { return seed(); }
}
function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
function endDate(it) {
  if (!it.months) return null;
  const d = new Date(it.bought + "T00:00:00");
  d.setMonth(d.getMonth() + Number(it.months));
  const p2 = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
}
function daysLeft(it) {
  const e = endDate(it);
  if (!e) return null;
  return Math.round((new Date(e + "T00:00:00") - new Date(today() + "T00:00:00")) / 86400000);
}
function status(it) {
  const d = daysLeft(it);
  if (d === null) return "none";
  if (d < 0) return "expired";
  if (d <= 60) return "soon";
  return "active";
}
const statusText = (s) => ({ active: t("inw"), soon: t("soon"), expired: t("exp"), none: t("none") }[s]);

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navguide", "addh", "addbtn", "export", "clear", "datanote", "fnote", "footguide", "lblname", "lblcat", "lblshop", "lblbought", "lblmonths", "lblprice", "lblnote"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && L[id]) el.textContent = t(id);
  });
  document.querySelectorAll("[data-ph]").forEach((el) => {
    const parts = el.getAttribute("data-ph").split("|");
    el.placeholder = lang === "ar" ? (parts[1] || parts[0]) : parts[0];
  });
  const bi = document.querySelector('input[name="bought"]');
  if (bi) bi.placeholder = PH();
  const imp = document.querySelector(".file");
  if (imp) imp.childNodes[0].nodeValue = t("import");
  document.getElementById("q").placeholder = t("search");
  const fs = document.getElementById("fstat");
  fs.options[0].text = t("allst");
  fs.options[1].text = t("inw");
  fs.options[2].text = t("soon");
  fs.options[3].text = t("exp");
}

function renderStats(list) {
  const active = list.filter((i) => status(i) === "active" || status(i) === "soon").length;
  const soon = list.filter((i) => status(i) === "soon").length;
  const paid = list.reduce((s, i) => s + Number(i.price || 0), 0);
  document.getElementById("stats").innerHTML = [
    [list.length, t(list.length === 1 ? "statitems1" : "statitems")],
    [active, t("statactive")],
    [soon, t("statsoon")],
    [FMT.int(paid, lang) + (lang === "ar" ? " جنيه" : " EGP"), t("statpaid")]
  ].map(([v, k]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join("");
}

function renderList() {
  const list = load();
  const shown = list.filter((i) => {
    const hay = (i.name + " " + (i.shop || "") + " " + (i.note || "")).toLowerCase();
    return (fcat === "all" || i.cat === fcat) && (fstat === "all" || status(i) === fstat) && hay.includes(q.toLowerCase());
  });
  const box = document.getElementById("list");
  if (!shown.length) { box.innerHTML = `<p class="empty">${t("empty")}</p>`; return; }
  box.innerHTML = shown.map((i) => {
    const d = daysLeft(i), st = status(i);
    const dayBlock = d === null ? `<div class="days">—<small>${t("none")}</small></div>`
      : `<div class="days">${d < 0 ? Math.abs(d) : d}<small>${d < 0 ? t("expiredd") : t("days")}</small></div>`;
    return `<article class="item">
      <div>
        <h3>${esc(i.name)} <span class="pill ${st}">${statusText(st)}</span></h3>
        <p class="meta">${catName(i.cat)} · ${t("shop")}: ${esc(i.shop || "—")} · ${t("bought")}: ${esc(dmy(i.bought))}${endDate(i) ? " · " + t("ends") + ": " + dmy(endDate(i)) : ""} · ${FMT.int(i.price, lang)} ${lang === "ar" ? "جنيه" : "EGP"}</p>
        ${i.note ? `<p class="meta">${esc(i.note)}</p>` : ""}
        <div class="log">
          <h4>${t("service")}</h4>
          ${(i.log || []).length ? `<ul>${i.log.map((s) => `<li><b>${esc(s.d)}</b> — ${esc(s.n)}</li>`).join("")}</ul>` : `<p class="meta">—</p>`}
          <form class="acts2" data-log="${i.id}">
            <input type="text" name="d" inputmode="numeric" autocomplete="off" placeholder="${PH()}" value="${dmy(today())}" required style="width:auto">
            <input name="n" required maxlength="120" placeholder="${t("svcnote")}" style="width:auto;flex:1">
            <button class="ghost" type="submit">${t("addservice")}</button>
          </form>
        </div>
      </div>
      <div class="acts2" style="flex-direction:column">
        ${dayBlock}
        <button class="ghost danger" data-del="${i.id}">${t("del")}</button>
      </div>
    </article>`;
  }).join("");
  box.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
    if (!confirm(t("confirm"))) return;
    save(load().filter((x) => x.id !== b.dataset.del)); renderAll();
  }));
  box.querySelectorAll("[data-log]").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(f), list2 = load(), it = list2.find((x) => x.id === f.dataset.log);
    if (!it) return;
    it.log = it.log || [];
    it.log.push({ d: isoOf(String(fd.get("d"))) || today(), n: String(fd.get("n")).slice(0, 120) });
    save(list2); renderAll();
  }));
}

function renderAll() {
  const list = load();
  renderStats(list);
  renderList();
}

function fillSelects() {
  const fc = document.getElementById("fcat");
  fc.innerHTML = `<option value="all">${t("allcat")}</option>` + CATS.map((c) => `<option value="${c[0]}">${c[lang === "ar" ? 2 : 1]}</option>`).join("");
  fc.value = fcat;
  const ac = document.querySelector('#add select[name=cat]');
  ac.innerHTML = CATS.map((c) => `<option value="${c[0]}">${c[lang === "ar" ? 2 : 1]}</option>`).join("");
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("daman.lang", lang);
  applyLang(); fillSelects(); renderAll();
});
document.getElementById("q").addEventListener("input", (e) => { q = e.target.value; renderList(); });
document.getElementById("fcat").addEventListener("change", (e) => { fcat = e.target.value; renderList(); });
document.getElementById("fstat").addEventListener("change", (e) => { fstat = e.target.value; renderList(); });

document.getElementById("add").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const list = load();
  list.unshift({
    id: "i" + Date.now(), name: String(fd.get("name")).slice(0, 60), cat: String(fd.get("cat")),
    shop: String(fd.get("shop") || "").slice(0, 40), bought: isoOf(String(fd.get("bought"))) || today(),
    months: Number(fd.get("months") || 0), price: Number(fd.get("price") || 0),
    note: String(fd.get("note") || "").slice(0, 200), log: []
  });
  save(list); e.target.reset(); renderAll();
});

document.getElementById("export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(load(), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "daman-backup-" + today() + ".json";
  a.click();
});
document.getElementById("import").addEventListener("change", (e) => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const v = JSON.parse(String(r.result));
      if (!Array.isArray(v)) throw new Error("bad");
      save(v); renderAll(); alert(t("restored"));
    } catch (err) { alert(t("badfile")); }
  };
  r.readAsText(f);
});
document.getElementById("clear").addEventListener("click", () => {
  if (!confirm(t("clearconfirm"))) return;
  save([]); renderAll();
});

applyLang(); fillSelects(); renderAll();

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
