
/* WARSHA front-end. Static site: all state lives in this browser. */
const UI = {
  search:      { en: "Search a service", ar: "دوّر على خدمة" },
  all:         { en: "All", ar: "الكل" },
  from:        { en: "from", ar: "من" },
  mins:        { en: "min", ar: "دقيقة" },
  book:        { en: "Book this service", ar: "احجز الخدمة دي" },
  back:        { en: "Back to services", ar: "رجوع للخدمات" },
  included:    { en: "What is included", ar: "إيه اللي داخل في الشغل" },
  price:       { en: "Price from (EGP)", ar: "السعر من (جنيه)" },
  turnaround:  { en: "On the bench", ar: "وقت الشغل" },
  category:    { en: "Category", ar: "القسم" },
  formTitle:   { en: "Request a slot", ar: "اطلب ميعاد" },
  name:        { en: "Your name", ar: "اسمك" },
  phone:       { en: "Phone", ar: "التليفون" },
  device:      { en: "Device or bike", ar: "الجهاز أو الدراجة" },
  day:         { en: "Drop-off", ar: "وقت التسليم" },
  today:       { en: "Today", ar: "النهاردة" },
  tomorrow:    { en: "Tomorrow", ar: "بكرة" },
  thisweek:    { en: "This week", ar: "الأسبوع ده" },
  note:        { en: "What is wrong", ar: "العطل إيه" },
  send:        { en: "Send the request", ar: "ابعت الطلب" },
  ticket:      { en: "Your request", ar: "طلبك" },
  refLabel:    { en: "Reference", ar: "رقم الطلب" },
  position:    { en: "Place in the queue", ar: "مكانك في الطابور" },
  again:       { en: "Book another", ar: "احجز تاني" },
  queue:       { en: "Queue board", ar: "لوحة الطابور" },
  queueLead:   { en: "Every request in this browser, newest first. The desk moves each one along.", ar: "كل الطلبات اللي في المتصفح ده، الأحدث الأول. المكتب بيحرّك كل طلب لقدام." },
  admin:       { en: "Workshop desk", ar: "مكتب الورشة" },
  adminLead:   { en: "Demo desk: it reads and writes only the sample records saved in this browser. No real customer data, no server.", ar: "مكتب تجريبي: بيقرأ ويكتب بس سجلات النموذج المحفوظة في المتصفح ده. مفيش بيانات عملاء حقيقية ولا سيرفر." },
  status:      { en: "Status", ar: "الحالة" },
  received:    { en: "Received", ar: "اتسلم" },
  working:     { en: "On the bench", ar: "على الترابيزة" },
  ready:       { en: "Ready", ar: "جاهز" },
  advance:     { en: "Move along", ar: "حرّكه" },
  reset:       { en: "Reset the sample records", ar: "رجّع سجلات النموذج" },
  empty:       { en: "Nothing here yet. Book a service and it appears on this board.", ar: "مفيش حاجة هنا لسه. احجز خدمة وهتظهر على اللوحة دي." },
  service:     { en: "Service", ar: "الخدمة" },
  customer:    { en: "Customer", ar: "العميل" },
  when:        { en: "When", ar: "إمتى" },
  sample:      { en: "Sample workshop: demo records only, no transfer expected, 01203151804 is a contact number.", ar: "ورشة نموذجية: سجلات تجريبية بس، مفيش تحويل مطلوب، و01203151804 رقم للتواصل." }
};
const KEY = "warsha.bookings.v1";
let lang = localStorage.getItem("warsha.lang") || "en";
let query = "", cat = "all";

const t = (k) => (UI[k] ? UI[k][lang] : k);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const svc = (id) => SERVICES.find((s) => s.id === id);
const catName = (id) => (CATS.find((c) => c.id === id) || {})[lang] || id;

function bookings() {
  try { return JSON.parse(localStorage.getItem(KEY)) || SEED_BOOKINGS.slice(); }
  catch (e) { return SEED_BOOKINGS.slice(); }
}
function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
function statusLabel(s) { return t(s); }

const STATIC = {
  fnote: ["Sample workshop: services, bookings and the queue are demo records kept in this browser. Nothing is charged and no transfer is expected.",
          "ورشة نموذجية: الخدمات والحجوزات والطابور سجلات تجريبية محفوظة في المتصفح ده. مفيش أي مبلغ بيتحصل ومفيش تحويل مطلوب."],
  guidelink: ["How to use this site (PDF)", "طريقة استخدام الموقع (PDF)"],
  navguide: ["Guide", "دليل"],
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  navservices: ["Services", "الخدمات"],
  navqueue: ["Queue", "الطابور"],
  navdesk: ["Desk", "المكتب"],
  brandsub: ["repair workshop", "ورشة تصليح"]
};
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  Object.keys(STATIC).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = STATIC[id][lang === "ar" ? 1 : 0];
  });
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const hash = location.hash.replace(/^#/, "") || "/";
  const [, route, arg] = hash.split("/");
  if (route === "service" && arg) return renderService(app, arg);
  if (route === "book") return renderBook(app, arg);
  if (route === "queue") return renderQueue(app);
  if (route === "admin") return renderAdmin(app);
  return renderHome(app);
}

function renderHome(app) {
  const list = SERVICES.filter((s) => (cat === "all" || s.cat === cat) &&
    (s[lang].name + " " + s[lang].desc).toLowerCase().includes(query.toLowerCase()));
  app.innerHTML = `
    <section class="hero">
      <div>
        <h1>${lang === "en" ? "Broken things, <em>fixed in the open</em>." : "الحاجة البايظة، <em>بتتصلح قدامك</em>."}</h1>
        <p>${lang === "en"
          ? "WARSHA is a workshop front: real service list with prices and turnaround, a booking request that gives you a reference and a place in the queue, and a desk that shows exactly where the work stands."
          : "ورشة هو واجهة ورشة: قائمة خدمات حقيقية بأسعار ووقت شغل، وحجز بيرجعلك رقم ومكانك في الطابور، ومكتب بيوضح الشغل واصل لفين بالظبط."}</p>
        <p class="note">${t("sample")}</p>
      </div>
      <aside class="stamp">
        <h3>${lang === "en" ? "How it runs" : "بيشتغل إزاي"}</h3>
        <ol>${(lang === "en"
          ? ["Pick a service and read what is included", "Send a request, get a reference code", "Watch your place on the queue board", "The desk moves it: received, on the bench, ready"]
          : ["اختار خدمة واقرا إيه اللي داخل فيها", "ابعت طلب وخد رقم مرجعي", "تابع مكانك على لوحة الطابور", "المكتب بيحركه: اتسلم، على الترابيزة، جاهز"]
        ).map((x) => `<li>${x}</li>`).join("")}</ol>
      </aside>
    </section>
    <div class="bar">
      <input type="search" id="q" placeholder="${t("search")}" value="${esc(query)}">
      <div class="chips">
        <button class="chip" data-cat="all" aria-pressed="${cat === "all"}">${t("all")}</button>
        ${CATS.map((c) => `<button class="chip" data-cat="${c.id}" aria-pressed="${cat === c.id}">${c[lang]}</button>`).join("")}
      </div>
    </div>
    <section class="grid">
      ${list.length ? list.map((s) => `
        <a class="tile" href="#/service/${s.id}">
          <span class="cat">${catName(s.cat)}</span>
          <h3>${esc(s[lang].name)}</h3>
          <p>${esc(s[lang].desc)}</p>
          <div class="meta"><span>${t("from")} ${s.from}</span><span>${s.mins} ${t("mins")}</span></div>
        </a>`).join("") : `<p class="empty">${lang === "en" ? "No service matches that." : "مفيش خدمة بالاسم ده."}</p>`}
    </section>`;
  document.getElementById("q").addEventListener("input", (e) => { query = e.target.value; renderHome(app); document.getElementById("q").focus(); });
  app.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { cat = b.dataset.cat; render(); }));
}

function renderService(app, id) {
  const s = svc(id);
  if (!s) { location.hash = "#/"; return; }
  app.innerHTML = `
    <section class="sheet">
      <a href="#/" class="chip">${t("back")}</a>
      <p class="cat" style="margin-top:18px">${catName(s.cat)}</p>
      <h2>${esc(s[lang].name)}</h2>
      <p class="lead">${esc(s[lang].desc)}</p>
      <div class="specs">
        <div><b>${t("price")}</b>${s.from}</div>
        <div><b>${t("turnaround")}</b>${s.mins} ${t("mins")}</div>
        <div><b>${t("category")}</b>${catName(s.cat)}</div>
      </div>
      <h3>${t("included")}</h3>
      <ul class="inc">${s[lang].inc.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="note">${t("sample")}</p>
      <a class="btn" href="#/book/${s.id}">${t("book")}</a>
    </section>`;
}

function renderBook(app, id) {
  const s = svc(id) || SERVICES[0];
  app.innerHTML = `
    <section class="sheet">
      <a href="#/service/${s.id}" class="chip">${t("back")}</a>
      <h2>${t("formTitle")}</h2>
      <p class="lead">${esc(s[lang].name)} · ${t("from")} ${s.from}</p>
      <form class="stack" id="f">
        <label>${t("name")}<input name="name" required maxlength="60"></label>
        <label>${t("phone")}<input name="phone" required maxlength="20" inputmode="tel"></label>
        <label>${t("device")}<input name="device" maxlength="60"></label>
        <label>${t("day")}<select name="day">
          <option value="today">${t("today")}</option>
          <option value="tomorrow">${t("tomorrow")}</option>
          <option value="thisweek">${t("thisweek")}</option>
        </select></label>
        <label>${t("note")}<textarea name="note" rows="3" maxlength="300"></textarea></label>
        <p class="note">${t("sample")}</p>
        <button class="btn" type="submit">${t("send")}</button>
      </form>
      <div id="out"></div>
    </section>`;
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const list = bookings();
    const ref = "WR-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const rec = {
      ref, service: s.id,
      name: String(f.get("name")).slice(0, 60),
      phone: String(f.get("phone")).slice(0, 20),
      device: String(f.get("device") || "").slice(0, 60),
      day: f.get("day"), note: String(f.get("note") || "").slice(0, 300),
      status: "received", at: new Date().toTimeString().slice(0, 5)
    };
    list.unshift(rec); save(list);
    e.target.style.display = "none";
    document.getElementById("out").innerHTML = `
      <div class="ticket">
        <p class="cat">${t("ticket")}</p>
        <p class="code">${ref}</p>
        <p>${esc(s[lang].name)} · ${t("position")}: <b>${list.length}</b></p>
        <p class="fnote">${lang === "en" ? "Kept in this browser only. Show the code at the desk." : "محفوظ في المتصفح ده بس. ورّي الكود على المكتب."}</p>
        <a class="btn alt" href="#/queue">${t("queue")}</a>
        <a class="chip" href="#/">${t("again")}</a>
      </div>`;
  });
}

function renderQueue(app) {
  const list = bookings();
  app.innerHTML = `
    <section class="sheet">
      <h2>${t("queue")}</h2>
      <p class="lead">${t("queueLead")}</p>
      ${list.length ? `<table><thead><tr><th>${t("refLabel")}</th><th>${t("service")}</th><th>${t("when")}</th><th>${t("status")}</th></tr></thead><tbody>
        ${list.map((b) => `<tr><td><b>${esc(b.ref)}</b></td><td>${esc((svc(b.service) || {})[lang]?.name || b.service)}</td><td>${t(b.day) || b.day} · ${esc(b.at)}</td><td><span class="pill ${b.status}">${statusLabel(b.status)}</span></td></tr>`).join("")}
      </tbody></table>` : `<p class="empty">${t("empty")}</p>`}
    </section>`;
}

function renderAdmin(app) {
  const list = bookings();
  app.innerHTML = `
    <section class="sheet">
      <h2>${t("admin")}</h2>
      <p class="lead">${t("adminLead")}</p>
      ${list.length ? `<table><thead><tr><th>${t("refLabel")}</th><th>${t("customer")}</th><th>${t("service")}</th><th>${t("status")}</th><th></th></tr></thead><tbody>
        ${list.map((b, i) => `<tr>
          <td><b>${esc(b.ref)}</b><br><span class="fnote">${esc(b.at)}</span></td>
          <td>${esc(b.name)}<br><span class="fnote">${esc(b.phone)}${b.device ? " · " + esc(b.device) : ""}</span></td>
          <td>${esc((svc(b.service) || {})[lang]?.name || b.service)}<br><span class="fnote">${esc(b.note || "")}</span></td>
          <td><span class="pill ${b.status}">${statusLabel(b.status)}</span></td>
          <td>${b.status !== "ready" ? `<button class="chip" data-i="${i}">${t("advance")}</button>` : ""}</td>
        </tr>`).join("")}
      </tbody></table>` : `<p class="empty">${t("empty")}</p>`}
      <p><button class="chip" id="reset">${t("reset")}</button></p>
    </section>`;
  app.querySelectorAll("[data-i]").forEach((btn) => btn.addEventListener("click", () => {
    const l = bookings(); const b = l[Number(btn.dataset.i)];
    b.status = b.status === "received" ? "working" : "ready";
    save(l); renderAdmin(app);
  }));
  document.getElementById("reset").addEventListener("click", () => { localStorage.removeItem(KEY); renderAdmin(app); });
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("warsha.lang", lang);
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
