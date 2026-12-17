
/* SALAMA front-end. Static site: the register lives in this browser. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["fire-safety register", "سجل السلامة من الحريق"],
  navregister: ["Register", "السجل"],
  navbookings: ["Inspections", "المعاينات"],
  navdesk: ["Desk", "المكتب"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample register: units, inspections and bookings are demo records kept in this browser. No payment is taken and no inspection is real.",
          "سجل نموذجي: الوحدات والمعاينات والحجوزات سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحصل ومفيش معاينة حقيقية."],
  footguide: ["How to use SALAMA (PDF)", "طريقة استخدام سلامة (PDF)"],
  hero1: ["Every extinguisher on site,", "كل طفاية في الموقع،"],
  hero2: ["with a light that tells the truth.", "بنور بيقول الحقيقة."],
  heroP: ["SALAMA keeps the register: code, zone, type and size, the last inspection, the next one due, and a status light. Book an inspection and the desk closes it and moves the date.",
          "سلامة بيمسك السجل: الكود والقسم والنوع والحجم، وآخر معاينة، والمعاينة الجاية، ونور حالة. احجز معاينة والمكتب يقفلها ويحرك التاريخ."],
  due: ["Due soon", "قربت"],
  late: ["Overdue", "متأخرة"],
  ok: ["In date", "سارية"],
  all: ["All units", "كل الوحدات"],
  cUnits: ["units", "وحدة"],
  cLate: ["overdue", "متأخرة"],
  cSoon: ["due in 60 days", "مستحقة في ٦٠ يوم"],
  cOk: ["in date", "سارية"],
  code: ["Code", "الكود"],
  zone: ["Zone", "القسم"],
  type: ["Type", "النوع"],
  size: ["Size", "الحجم"],
  last: ["Last inspection", "آخر معاينة"],
  next: ["Next due", "المعاينة الجاية"],
  status: ["Status", "الحالة"],
  book: ["Book inspection", "احجز معاينة"],
  addunit: ["Add a unit", "ضيف وحدة"],
  installed: ["Installed", "تاريخ التركيب"],
  save: ["Add to the register", "ضيف للسجل"],
  bookings: ["Booked inspections", "المعاينات المحجوزة"],
  bookingsLead: ["Every inspection booked in this browser. Show the reference at the desk.", "كل معاينة محجوزة في المتصفح ده. ورّي الرقم على المكتب."],
  desk: ["Inspection desk", "مكتب المعاينات"],
  deskLead: ["Demo desk: it lists the bookings in this browser and marks a unit inspected, which moves its next due date. No real inspection, no payment.",
             "مكتب تجريبي: بيعرض الحجوزات في المتصفح ده وبيعلّم الوحدة كمتفحصة، فبيحرك تاريخ المعاينة الجاية. مفيش معاينة حقيقية ولا دفع."],
  mark: ["Mark inspected", "اتعاينت"],
  ref: ["Reference", "الرقم"],
  when: ["Date", "التاريخ"],
  contact: ["Contact", "التواصل"],
  unit: ["Unit", "الوحدة"],
  formTitle: ["Book an inspection", "احجز معاينة"],
  name: ["Your name", "اسمك"],
  phone: ["Phone", "التليفون"],
  date: ["Preferred date", "التاريخ المناسب"],
  note: ["Anything the inspector should know", "أي حاجة المهندس لازم يعرفها"],
  send: ["Send the booking", "ابعت الحجز"],
  done: ["Booked", "اتحجز"],
  sample: ["Sample register: demo records only, no payment, 01203151804 is a contact number.", "سجل نموذجي: سجلات تجريبية بس، مفيش دفع، و01203151804 رقم للتواصل."],
  none: ["Nothing booked yet.", "مفيش حجز لسه."],
  back: ["Back", "رجوع"],
  days: ["days", "يوم"],
  ago: ["days ago", "يوم فاتوا"]
};
const KEYU = "salama.units.v1", KEYB = "salama.bookings.v1";
let lang = localStorage.getItem("salama.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sizeText = (s) => (lang === "ar" ? String(s ?? "").replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]).replace(/\bkg\b/g, "كجم") : String(s ?? ""));
const typeName = (id) => { const x = TYPES.find((y) => y[0] === id); return x ? x[lang === "ar" ? 2 : 1] : id; };
const zoneName = (id) => { const x = ZONES.find((y) => y[0] === id); return x ? x[lang === "ar" ? 2 : 1] : id; };
const units = () => { try { const v = JSON.parse(localStorage.getItem(KEYU)); return Array.isArray(v) ? v : SEED.slice(); } catch (e) { return SEED.slice(); } };
const saveUnits = (l) => localStorage.setItem(KEYU, JSON.stringify(l));
const bookings = () => { try { return JSON.parse(localStorage.getItem(KEYB)) || []; } catch (e) { return []; } };
const saveBookings = (l) => localStorage.setItem(KEYB, JSON.stringify(l));
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());

const ar2en = (v) => String(v).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
const dmy = (v) => { const p = String(v).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(v); };
const isoOf = (v) => { const m = ar2en(v).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/); if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]); const t = new Date(y, mo - 1, d);
  if (t.getFullYear() !== y || t.getMonth() !== mo - 1 || t.getDate() !== d) return ""; return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0"); };
const PH = () => (lang === "ar" ? "يوم/شهر/سنة" : "dd/mm/yyyy");
function nextDue(u) { const d = new Date(u.last + "T00:00:00"); d.setFullYear(d.getFullYear() + 1); return ymd(d); }
function daysTo(u) { return Math.round((new Date(nextDue(u) + "T00:00:00") - new Date(today() + "T00:00:00")) / 86400000); }
function st(u) { const d = daysTo(u); return d < 0 ? "late" : d <= 60 ? "soon" : "ok"; }

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navregister", "navbookings", "navdesk", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const p = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (p[0] === "book" && p[1]) return renderBook(app, p[1]);
  if (p[0] === "bookings") return renderBookings(app);
  if (p[0] === "desk") return renderDesk(app);
  return renderHome(app);
}

function renderHome(app) {
  const list = units();
  const late = list.filter((u) => st(u) === "late").length;
  const soon = list.filter((u) => st(u) === "soon").length;
  const ok = list.length - late - soon;
  app.innerHTML = `
    <section class="hero">
      <h1>${t("hero1")}<br><span>${t("hero2")}</span></h1>
      <p>${t("heroP")}</p>
      <p class="note">${t("sample")}</p>
    </section>
    <section class="signs">
      <div class="sign"><b>${list.length}</b><span>${t("cUnits")}</span></div>
      <div class="sign" style="border-inline-start-color:var(--red)"><b>${late}</b><span>${t("cLate")}</span></div>
      <div class="sign" style="border-inline-start-color:var(--amber)"><b>${soon}</b><span>${t("cSoon")}</span></div>
      <div class="sign" style="border-inline-start-color:var(--green)"><b>${ok}</b><span>${t("cOk")}</span></div>
    </section>
    <section class="sheet">
      <h2>${t("all")}</h2>
      <div class="tw"><table><thead><tr><th>${t("code")}</th><th>${t("zone")}</th><th>${t("type")}</th><th>${t("size")}</th><th>${t("last")}</th><th>${t("next")}</th><th>${t("status")}</th><th></th></tr></thead>
      <tbody>${list.map((u) => `<tr class="${st(u) === "late" ? "overdue" : ""}">
        <td data-label="${t("code")}"><b>${esc(u.code)}</b></td><td data-label="${t("zone")}">${zoneName(u.zone)}</td><td data-label="${t("type")}">${typeName(u.type)}</td><td data-label="${t("size")}">${esc(sizeText(u.size))}</td>
        <td data-label="${t("last")}">${esc(dmy(u.last))}</td><td data-label="${t("next")}">${esc(dmy(nextDue(u)))}</td>
        <td data-label="${t("status")}"><span class="light ${st(u)}"></span><span class="tag">${t(st(u))}</span></td>
        <td class="acts"><a class="btn ghost" href="#/book/${u.id}" style="padding:8px 10px;font-size:11px">${t("book")}</a></td>
      </tr>`).join("")}</tbody></table></div>
      <h2 style="margin-top:30px">${t("addunit")}</h2>
      <form id="add">
        <div class="grid">
          <label>${t("code")}<input name="code" required maxlength="20" placeholder="EX-061"></label>
          <label>${t("zone")}<select name="zone">${ZONES.map((z) => `<option value="${z[0]}">${z[lang === "ar" ? 2 : 1]}</option>`).join("")}</select></label>
          <label>${t("type")}<select name="type">${TYPES.map((x) => `<option value="${x[0]}">${x[lang === "ar" ? 2 : 1]}</option>`).join("")}</select></label>
          <label>${t("size")}<input name="size" maxlength="12" placeholder="${lang === "ar" ? "٦ كجم" : "6 kg"}"></label>
          <label>${t("installed")}<input name="installed" type="text" inputmode="numeric" autocomplete="off" placeholder="${PH()}" value="${dmy(today())}" required></label>
          <label>${t("last")}<input name="last" type="text" inputmode="numeric" autocomplete="off" placeholder="${PH()}" value="${dmy(today())}" required></label>
        </div>
        <p style="margin-top:14px"><button class="btn" type="submit">${t("save")}</button></p>
      </form>
    </section>`;
  document.getElementById("add").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const l = units();
    l.unshift({ id: "u" + Date.now(), code: String(f.get("code")).slice(0, 20), zone: f.get("zone"), type: f.get("type"),
      size: String(f.get("size") || "").slice(0, 12), installed: isoOf(String(f.get("installed"))) || today(), last: isoOf(String(f.get("last"))) || today() });
    saveUnits(l); render();
  });
}

function renderBook(app, id) {
  const u = units().find((x) => x.id === id);
  if (!u) { location.hash = "#/"; return; }
  app.innerHTML = `
    <section class="sheet">
      <a class="btn ghost" href="#/" style="padding:8px 12px;font-size:11px">${t("back")}</a>
      <h2 style="margin-top:18px">${t("formTitle")}</h2>
      <p class="lead">${esc(u.code)} · ${zoneName(u.zone)} · ${typeName(u.type)} ${esc(sizeText(u.size))} · ${t("next")}: ${nextDue(u)}</p>
      <form id="f">
        <div class="grid">
          <label>${t("name")}<input name="name" required maxlength="50"></label>
          <label>${t("phone")}<input name="phone" required maxlength="20" inputmode="tel"></label>
          <label>${t("date")}<input name="date" type="text" inputmode="numeric" autocomplete="off" placeholder="${PH()}" value="${dmy(today())}" required></label>
          <label>${t("note")}<input name="note" maxlength="120"></label>
        </div>
        <p style="margin-top:14px"><button class="btn" type="submit">${t("send")}</button></p>
      </form>
      <div id="out"></div>
    </section>`;
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const ref = "SL-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const l = bookings();
    l.unshift({ ref, unit: u.id, code: u.code, name: String(f.get("name")).slice(0, 50), phone: String(f.get("phone")).slice(0, 20),
      date: isoOf(String(f.get("date"))) || today(), note: String(f.get("note") || "").slice(0, 120), at: today() });
    saveBookings(l);
    e.target.style.display = "none";
    document.getElementById("out").innerHTML = `<div class="ticket"><p class="tag">${t("done")}</p><p class="code">${ref}</p>
      <p>${esc(u.code)} · ${esc(dmy(isoOf(String(f.get("date"))) || today()))}</p><p class="note" style="margin-bottom:0">${t("sample")}</p></div>`;
  });
}

function renderBookings(app) {
  const l = bookings();
  app.innerHTML = `<section class="sheet"><h2>${t("bookings")}</h2><p class="lead">${t("bookingsLead")}</p>
    ${l.length ? `<div class="tw"><table><thead><tr><th>${t("ref")}</th><th>${t("unit")}</th><th>${t("when")}</th><th>${t("contact")}</th></tr></thead><tbody>
      ${l.map((b) => `<tr><td data-label="${t("ref")}"><b>${esc(b.ref)}</b></td><td data-label="${t("unit")}">${esc(b.code)}</td><td data-label="${t("when")}">${esc(dmy(b.date))}</td><td data-label="${t("contact")}">${esc(b.name)}<br><span class="tag">${esc(b.phone)}</span></td></tr>`).join("")}
    </tbody></table></div>` : `<p class="empty">${t("none")}</p>`}</section>`;
}

function renderDesk(app) {
  const l = bookings();
  app.innerHTML = `<section class="sheet"><h2>${t("desk")}</h2><p class="lead">${t("deskLead")}</p>
    ${l.length ? `<div class="tw"><table><thead><tr><th>${t("ref")}</th><th>${t("unit")}</th><th>${t("when")}</th><th>${t("contact")}</th><th>${t("note")}</th><th></th></tr></thead><tbody>
      ${l.map((b, i) => `<tr><td data-label="${t("ref")}"><b>${esc(b.ref)}</b></td><td data-label="${t("unit")}">${esc(b.code)}</td><td data-label="${t("when")}">${esc(dmy(b.date))}</td>
        <td data-label="${t("contact")}">${esc(b.name)}<br><span class="tag">${esc(b.phone)}</span></td><td data-label="${t("note")}">${esc(b.note || "—")}</td>
        <td class="acts"><button class="btn" data-mark="${i}" style="padding:9px 11px;font-size:11px">${t("mark")}</button></td></tr>`).join("")}
    </tbody></table></div>` : `<p class="empty">${t("none")}</p>`}</section>`;
  app.querySelectorAll("[data-mark]").forEach((btn) => btn.addEventListener("click", () => {
    const bl = bookings(); const b = bl[Number(btn.dataset.mark)];
    const ul = units(); const u = ul.find((x) => x.id === b.unit);
    if (u) { u.last = b.date; saveUnits(ul); }
    bl.splice(Number(btn.dataset.mark), 1); saveBookings(bl);
    renderDesk(app);
  }));
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("salama.lang", lang);
  render();
});
window.addEventListener("hashchange", render);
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
