/* MAHATTA front-end. Static site: tickets live in this browser. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["repair timetable", "جدول الصيانة"],
  brandname: ["محطة الصيانة", "محطة الصيانة"],
  navtimes: ["Timetable", "الجدول"],
  navboard: ["Board", "اللوحة"],
  navdesk: ["Desk", "المكتب"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample station: services, departures and tickets are demo records kept in this browser. No payment is taken and nothing is repaired for real.",
          "محطة نموذجية: الخدمات والمواعيد والتذاكر سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحصل ومفيش حاجة بتتصلح بجد."],
  footguide: ["How to use MAHATTA (PDF)", "طريقة استخدام محطة (PDF)"],
  hero1: ["Repairs leave on time,", "الصيانة بتمشي في ميعادها،"],
  hero2: ["and you can read the board.", "وتقدر تقرا اللوحة."],
  heroP: ["Every job is a service on the timetable: the fault is the line, drop-off is the departure, ready is the arrival, and the fare is the starting price. Booking issues a platform ticket and puts you on the board.",
          "كل شغلانة خدمة على الجدول: العيب هو الخط، والتسليم هو القيام، والجاهز هو الوصول، والسعر هو سعر البداية. الحجز بيطلع تذكرة رصيف ويحطك على اللوحة."],
  sample: ["Sample station: demo tickets only, no payment, 01203151804 is a contact number.", "محطة نموذجية: تذاكر تجريبية بس، مفيش دفع، و01203151804 رقم للتواصل."],
  colplat: ["Platform", "الرصيف"],
  colsvc: ["Service", "الخدمة"],
  coldep: ["Departs", "القيام"],
  colarr: ["Arrives", "الوصول"],
  colfare: ["Fare (EGP)", "السعر (جنيه)"],
  colbook: ["", ""],
  from: ["from", "من"],
  book: ["Book", "احجز"],
  bookH: ["Book this service", "احجز الخدمة دي"],
  device: ["Device model", "موديل الجهاز"],
  devicePh: ["Redmi Note 12", "ريدمي نوت ١٢"],
  fault: ["What is wrong", "العيب إيه"],
  faultPh: ["Screen cracked at the corner", "الشاشة مكسورة من الجناب"],
  name: ["Your name", "اسمك"],
  phone: ["Phone", "التليفون"],
  send: ["Issue the ticket", "اطلع التذكرة"],
  back: ["Back", "رجوع"],
  need: ["Pick a service first.", "اختار خدمة الأول."],
  details: ["Fill the device, your name and the phone.", "اكتب الجهاز واسمك والتليفون."],
  issued: ["Ticket issued", "التذكرة طلعت"],
  yourplat: ["Platform", "الرصيف"],
  position: ["Position on the board", "ترتيبك على اللوحة"],
  boardH: ["Departures board", "لوحة القيام"],
  boardP: ["Every ticket in this browser, in queue order. The desk moves a job along and the rows flip.", "كل تذكرة في المتصفح ده، بترتيب الطابور. والمكتب بيحرّك الشغلانة والصفوف بتتقلب."],
  deskH: ["Station desk", "مكتب المحطة"],
  deskP: ["Demo desk: it lists the tickets in this browser and moves each job from waiting to the bench to ready. No real repair, no payment.", "مكتب تجريبي: بيعرض التذاكر في المتصفح ده وبيحرّك كل شغلانة من الانتظار للترابيزة للجاهز. مفيش تصليح حقيقي ولا دفع."],
  wait: ["Waiting", "مستني"],
  bench: ["On the bench", "على الترابيزة"],
  ready: ["Ready", "جاهز"],
  next: ["Move along", "حرّك"],
  cancel: ["Cancel", "إلغاء"],
  colpos: ["#", "#"],
  colwho: ["Ticket", "التذكرة"],
  colst: ["Status", "الحالة"],
  none: ["Nothing on the board yet. Book a service from the timetable.", "مفيش حاجة على اللوحة لسه. احجز خدمة من الجدول."],
  nocancel: ["", ""]
};
const KEY = "mahatta.tickets.v1";
let lang = localStorage.getItem("mahatta.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const svc = (id) => SERVICES.find((s) => s.id === id);
const tickets = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const save = (l) => localStorage.setItem(KEY, JSON.stringify(l));
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());
const statusName = (s) => t(s === "waiting" ? "wait" : s === "bench" ? "bench" : "ready");

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navtimes", "navboard", "navdesk", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const p = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (p[0] === "book" && p[1]) return renderBook(app, p[1]);
  if (p[0] === "board") return renderBoard(app);
  if (p[0] === "desk") return renderDesk(app);
  return renderHome(app);
}

function renderHome(app) {
  app.innerHTML = `
    <section>
      <h1>${t("hero1")}<br><em>${t("hero2")}</em></h1>
      <p class="lead">${t("heroP")}</p>
      <p class="note">${t("sample")}</p>
    </section>
    <div class="board-head">
      <span>${t("colplat")}</span><span>${t("colsvc")}</span><span>${t("coldep")}</span><span>${t("colarr")}</span><span>${t("colfare")}</span><span></span>
    </div>
    ${SERVICES.map((s) => `<div class="row">
      <span class="plat">${s.platform}</span>
      <span class="svc"><b>${esc(s[lang].name)}</b><span>${esc(s[lang].note)}</span></span>
      <time><em class="m">${t("coldep")}</em>${s.departs}</time>
      <time><em class="m">${t("colarr")}</em>${s.arrives}</time>
      <span class="fare"><em class="m">${t("colfare")}</em>${FMT.int(s.fare, lang)}<small>${t("from")}</small></span>
      <a class="btn ghost" href="#/book/${s.id}">${t("book")}</a>
    </div>`).join("")}`;
}

function renderBook(app, id) {
  const s = svc(id);
  if (!s) { location.hash = "#/"; return; }
  app.innerHTML = `
    <a class="btn ghost" href="#/">${t("back")}</a>
    <h1 style="margin-top:16px">${t("bookH")}</h1>
    <p class="lead">${esc(s[lang].name)} · ${t("yourplat")} ${s.platform} · ${s.departs} → ${s.arrives} · ${t("from")} ${FMT.int(s.fare, lang)}</p>
    <form id="f">
      <div class="grid">
        <label>${t("device")}<input name="device" required maxlength="60" placeholder="${t("devicePh")}"></label>
        <label>${t("fault")}<input name="fault" maxlength="120" placeholder="${t("faultPh")}"></label>
        <label>${t("name")}<input name="name" required maxlength="50"></label>
        <label>${t("phone")}<input name="phone" required maxlength="20" inputmode="tel"></label>
      </div>
      <p style="margin-top:16px"><button class="btn red" type="submit">${t("send")}</button></p>
    </form>
    <div id="out"></div>`;
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const l = tickets();
    const ref = "MH-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    l.push({ ref, service: s.id, device: String(f.get("device")).slice(0, 60), fault: String(f.get("fault") || "").slice(0, 120),
      name: String(f.get("name")).slice(0, 50), phone: String(f.get("phone")).slice(0, 20),
      platform: s.platform, status: "waiting", at: today() });
    save(l);
    const pos = l.filter((x) => x.status !== "ready").length;
    e.target.style.display = "none";
    document.getElementById("out").innerHTML = `<div class="ticket">
      <p class="k">${t("issued")}</p>
      <p class="code">${ref}</p>
      <p>${esc(s[lang].name)} · ${t("yourplat")} <b>${s.platform}</b> · ${s.departs} → ${s.arrives}</p>
      <p>${t("position")}: <b>${pos}</b> · ${esc(String(f.get("device")).slice(0, 60))}</p>
      <p class="note" style="margin-bottom:0">${t("sample")}</p>
      <p><a class="btn ghost" href="#/board">${t("navboard")}</a></p>
    </div>`;
  });
}

function renderBoard(app) {
  const l = tickets();
  const open = l.filter((x) => x.status !== "ready");
  app.innerHTML = `<h1>${t("boardH")}</h1><p class="lead">${t("boardP")}</p>
    ${l.length ? l.map((x, i) => {
      const s = svc(x.service) || { [lang]: { name: x.service }, platform: x.platform, departs: "", arrives: "" };
      const pos = x.status === "ready" ? "✓" : String(open.findIndex((y) => y.ref === x.ref) + 1);
      return `<div class="flap" data-ref="${esc(x.ref)}">
        <span class="pos">${pos}</span>
        <span class="who"><b>${esc(x.device)}</b><span>${esc(s[lang].name)} · ${esc(x.ref)}</span></span>
        <span>${t("yourplat")} <b>${esc(String(x.platform))}</b></span>
        <span>${s.departs} → ${s.arrives}</span>
        <span>${statusName(x.status)}</span>
        <span><a class="btn ghost" href="#/desk">${t("navdesk")}</a></span>
      </div>`;
    }).join("") : `<p class="empty">${t("none")}</p>`}`;
}

function renderDesk(app) {
  const l = tickets();
  app.innerHTML = `<h1>${t("deskH")}</h1><p class="lead">${t("deskP")}</p>
    ${l.length ? `<div class="tw"><table>
      <thead><tr><th>${t("colwho")}</th><th>${t("colsvc")}</th><th>${t("colplat")}</th><th>${t("colst")}</th><th></th></tr></thead>
      <tbody>${l.map((x, i) => {
        const s = svc(x.service) || { [lang]: { name: x.service } };
        return `<tr>
          <td data-label="${t("colwho")}"><b>${esc(x.ref)}</b><br><span style="color:#5A6672;font-size:12px">${esc(x.device)} · ${esc(x.name)}</span></td>
          <td data-label="${t("colsvc")}">${esc(s[lang].name)}</td>
          <td data-label="${t("yourplat")}">${esc(String(x.platform))}</td>
          <td data-label="${t("colst")}">${statusName(x.status)}</td>
          <td class="acts" style="white-space:nowrap">
            ${x.status !== "ready" ? `<button class="btn" data-adv="${i}">${t("next")}</button>` : ""}
            <button class="btn ghost" data-cancel="${i}">${t("cancel")}</button>
          </td>
        </tr>`;
      }).join("")}</tbody></table></div>` : `<p class="empty">${t("none")}</p>`}`;
  app.querySelectorAll("[data-adv]").forEach((b) => b.addEventListener("click", () => {
    const ll = tickets(); const x = ll[Number(b.dataset.adv)];
    x.status = x.status === "waiting" ? "bench" : "ready";
    save(ll); renderDesk(app);
  }));
  app.querySelectorAll("[data-cancel]").forEach((b) => b.addEventListener("click", () => {
    const ll = tickets(); ll.splice(Number(b.dataset.cancel), 1); save(ll); renderDesk(app);
  }));
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("mahatta.lang", lang);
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
