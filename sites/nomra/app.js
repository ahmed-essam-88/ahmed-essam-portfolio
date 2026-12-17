/* NOMRA front-end. Static site: tickets live in this browser. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["take a number", "خد نمرة"],
  navservices: ["Services", "الخدمات"],
  navqueue: ["Queue", "الطابور"],
  navdesk: ["Desk", "الشباك"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample counter: services, tickets and the queue are demo records kept in this browser. No payment is taken and nothing is repaired for real.",
          "شباك نموذجي: الخدمات والتذاكر والطابور سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحصل ومفيش حاجة بتتصلح بجد."],
  footguide: ["How to use NOMRA (PDF)", "طريقة استخدام نمرة (PDF)"],
  footlang: ["Offline · Arabic and English", "بدون إنترنت · عربي وإنجليزي"],
  hero1: ["Take a number,", "خد نمرة،"],
  hero2: ["watch it reach the window.", "وتابعها لحد الشباك."],
  heroP: ["Pick the repair and tear off a ticket. The ticket carries its number, the price and the turnaround, and it moves down the queue until it is at the window.",
          "اختار الصيانة واقطع تذكرة. التذكرة بتحمل رقمها وسعرها ومدة الشغل، وبتتحرك في الطابور لحد ما توصل للشباك."],
  sample: ["Sample counter: demo tickets only, no payment, 01203151804 is a contact number.", "شباك نموذجي: تذاكر تجريبية بس، مفيش دفع، و01203151804 رقم للتواصل."],
  take: ["Take this ticket", "خد التذكرة دي"],
  from: ["EGP", "جنيه"],
  formH: ["The next ticket", "التذكرة الجاية"],
  device: ["Device model", "موديل الجهاز"],
  devicePh: ["Redmi Note 12", "ريدمي نوت ١٢"],
  fault: ["What is wrong", "العيب إيه"],
  faultPh: ["Screen cracked at the corner", "الشاشة مكسورة من الجناب"],
  name: ["Your name", "اسمك"],
  phone: ["Phone", "التليفون"],
  tear: ["Tear the ticket", "اقطع التذكرة"],
  back: ["Back", "رجوع"],
  issued: ["Your number", "نمرتك"],
  queueAhead: ["Tickets ahead of you", "تذاكر قبلك"],
  seeQueue: ["See the queue", "شوف الطابور"],
  queueH: ["The queue", "الطابور"],
  queueP: ["Every waiting ticket, first one at the front. The window takes them one at a time.", "كل تذكرة مستنية، أول واحدة في المقدمة. والشباك بياخدهم واحدة واحدة."],
  now: ["Now repairing", "بيتصلح دلوقتي"],
  nobody: ["Nobody at the window", "مفيش حد على الشباك"],
  waiting: ["Waiting", "مستني"],
  ahead: ["ahead", "قبلك"],
  next: ["next", "التالي"],
  deskH: ["The desk", "الشباك"],
  deskP: ["Demo desk: it calls the next ticket to the window, closes it when the repair is done, and can cancel a waiting ticket. No real repair, no payment.",
          "شباك تجريبي: بينادي التذكرة اللي بعدها على الشباك، ويقفلها لما الصيانة تخلص، وبيقدر يلغي تذكرة مستنية. مفيش تصليح حقيقي ولا دفع."],
  call: ["Call the next", "نادي اللي بعدها"],
  done: ["Repair done", "خلصت"],
  cancel: ["Cancel", "إلغاء"],
  colnum: ["Ticket", "التذكرة"],
  colsvc: ["Service", "الخدمة"],
  colwho: ["Customer", "العميل"],
  colst: ["Status", "الحالة"],
  inprogress: ["At the window", "على الشباك"],
  finished: ["Done", "خلصت"],
  none: ["Nothing in the queue. Take a ticket from the services page.", "مفيش حاجة في الطابور. خد تذكرة من صفحة الخدمات."],
  need: ["Fill the device, your name and the phone.", "اكتب الجهاز واسمك والتليفون."]
};
const TK = "nomra.tickets.v1", SK = "nomra.seq.v1";
let lang = localStorage.getItem("nomra.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const svc = (id) => SERVICES.find((s) => s.id === id);
const tickets = () => { try { return JSON.parse(localStorage.getItem(TK)) || []; } catch (e) { return []; } };
const save = (l) => localStorage.setItem(TK, JSON.stringify(l));
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const num = (n) => "N-" + String(n).padStart(3, "0");
const money = (n) => FMT.int(n, lang);

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navservices", "navqueue", "navdesk", "navguide", "fnote", "footlang"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  document.getElementById("footguide").textContent = t("footguide");
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const p = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (p[0] === "take" && p[1]) return renderTake(app, p[1]);
  if (p[0] === "queue") return renderQueue(app);
  if (p[0] === "desk") return renderDesk(app);
  return renderHome(app);
}

function renderHome(app) {
  app.innerHTML = `
    <h1>${t("hero1")}<br><em>${t("hero2")}</em></h1>
    <p class="lead">${t("heroP")}</p>
    <p class="note">${t("sample")}</p>
    <div class="stubs">
      ${SERVICES.map((s) => `<article class="stub">
        <h3>${esc(s[lang].name)}</h3>
        <p>${esc(s[lang].note)}</p>
        <div class="stamp">
          <span class="price">${money(s.price)}</span>
          <span class="turn">${lang === "ar" ? esc(s.turnAr) : esc(s.turn)}</span>
        </div>
        <p style="margin-top:4px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)">${t("from")}</p>
        <a class="btn green" href="#/take/${s.id}" style="margin-top:8px">${t("take")}</a>
      </article>`).join("")}
    </div>`;
}

function renderTake(app, id) {
  const s = svc(id);
  if (!s) { location.hash = "#/"; return; }
  app.innerHTML = `
    <a class="btn ghost" href="#/">${t("back")}</a>
    <h1 style="margin-top:16px">${t("formH")}</h1>
    <p class="lead">${esc(s[lang].name)} · ${money(s.price)} ${t("from")} · ${lang === "ar" ? esc(s.turnAr) : esc(s.turn)}</p>
    <form id="f" class="ticketform">
      <div class="grid">
        <label>${t("device")}<input name="device" required maxlength="60" placeholder="${t("devicePh")}"></label>
        <label>${t("fault")}<input name="fault" maxlength="120" placeholder="${t("faultPh")}"></label>
        <label>${t("name")}<input name="name" required maxlength="50"></label>
        <label>${t("phone")}<input name="phone" required maxlength="20" inputmode="tel"></label>
      </div>
      <p style="margin-top:16px"><button class="btn green" type="submit">${t("tear")}</button></p>
    </form>
    <div id="out"></div>`;
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const seq = Number(localStorage.getItem(SK) || 0) + 1;
    localStorage.setItem(SK, String(seq));
    const l = tickets();
    l.push({ n: seq, service: s.id, device: String(f.get("device")).slice(0, 60), fault: String(f.get("fault") || "").slice(0, 120),
      name: String(f.get("name")).slice(0, 50), phone: String(f.get("phone")).slice(0, 20), price: s.price,
      status: "waiting", at: ymd(new Date()) });
    save(l);
    const ahead = l.filter((x) => x.status === "waiting").length - 1;
    e.target.style.display = "none";
    document.getElementById("out").innerHTML = `<div class="big">
      <p class="k">${t("issued")}</p>
      <p class="num">${num(seq)}</p>
      <p class="who">${esc(s[lang].name)} · ${esc(String(f.get("device")).slice(0, 60))} · ${money(s.price)} ${t("from")}</p>
      <p class="who">${t("queueAhead")}: <b>${ahead}</b></p>
      <p class="note" style="text-align:start;margin-top:12px">${t("sample")}</p>
      <p><a class="btn ghost" href="#/queue">${t("seeQueue")}</a></p>
    </div>`;
  });
}

function renderQueue(app) {
  const l = tickets();
  const now = l.find((x) => x.status === "repairing");
  const waiting = l.filter((x) => x.status === "waiting");
  const sOf = (x) => svc(x.service) || { [lang]: { name: x.service } };
  app.innerHTML = `
    <h1>${t("queueH")}</h1><p class="lead">${t("queueP")}</p>
    <div class="window">
      <div>
        <p class="lbl">${t("now")}</p>
        <p class="now">${now ? num(now.n) : "—"}</p>
      </div>
      <div>
        <p class="svc">${now ? esc(sOf(now)[lang].name) + " · " + esc(now.device) : t("nobody")}</p>
        <p class="svc">${now ? esc(now.name) : ""}</p>
      </div>
    </div>
    ${waiting.length ? `<div class="queue">${waiting.map((x, i) => `<div class="qcard">
      <span class="pos">${i === 0 ? t("next") : "+" + i}</span>
      <b>${num(x.n)}</b>
      <span>${esc(sOf(x)[lang].name)}</span>
      <span>${esc(x.device)}</span>
    </div>`).join("")}</div>` : `<p class="empty">${t("none")}</p>`}`;
}

function renderDesk(app) {
  const l = tickets();
  const sOf = (x) => svc(x.service) || { [lang]: { name: x.service } };
  const st = (x) => t(x.status === "waiting" ? "waiting" : x.status === "repairing" ? "inprogress" : "finished");
  app.innerHTML = `
    <h1>${t("deskH")}</h1><p class="lead">${t("deskP")}</p>
    ${l.length ? `<p style="margin:0 0 10px"><button class="btn green" id="call" ${l.some((x) => x.status === "repairing") ? "disabled" : ""}>${t("call")}</button></p>
    <div class="tw"><table>
      <thead><tr><th>${t("colnum")}</th><th>${t("colsvc")}</th><th>${t("colwho")}</th><th>${t("colst")}</th><th></th></tr></thead>
      <tbody>${l.map((x, i) => `<tr>
        <td data-label="${t("colnum")}"><b>${num(x.n)}</b></td>
        <td data-label="${t("colsvc")}">${esc(sOf(x)[lang].name)}<br><span style="color:#5C736A;font-size:12px">${esc(x.device)}</span></td>
        <td data-label="${t("colwho")}">${esc(x.name)}<br><span style="color:#5C736A;font-size:12px">${esc(x.phone)}</span></td>
        <td data-label="${t("colst")}">${st(x)}</td>
        <td class="acts" style="white-space:nowrap">
          ${x.status === "repairing" ? `<button class="btn" data-done="${i}">${t("done")}</button>` : ""}
          ${x.status === "waiting" ? `<button class="btn ghost" data-cancel="${i}">${t("cancel")}</button>` : ""}
        </td>
      </tr>`).join("")}</tbody></table></div>` : `<p class="empty">${t("none")}</p>`}`;
  const callBtn = document.getElementById("call");
  if (callBtn) callBtn.addEventListener("click", () => {
    const ll = tickets();
    if (ll.some((x) => x.status === "repairing")) return;
    const next = ll.find((x) => x.status === "waiting");
    if (!next) return;
    next.status = "repairing";
    save(ll); renderDesk(app);
  });
  app.querySelectorAll("[data-done]").forEach((b) => b.addEventListener("click", () => {
    const ll = tickets(); ll.splice(Number(b.dataset.done), 1); save(ll); renderDesk(app);
  }));
  app.querySelectorAll("[data-cancel]").forEach((b) => b.addEventListener("click", () => {
    const ll = tickets(); ll.splice(Number(b.dataset.cancel), 1); save(ll); renderDesk(app);
  }));
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("nomra.lang", lang);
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
