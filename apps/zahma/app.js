/* ZAHMA front-end. The ticket stays in this browser. */
const UI = {
  stripcontact: ["Hall desk 01203151804", "مكتب القاعة 01203151804"],
  brandsub: ["queue board", "لوحة الانتظار"],
  brandname: ["لوحة الانتظار", "لوحة الانتظار"],
  navboard: ["Board", "اللوحة"], navticket: ["Ticket", "التذكرة"], navguide: ["Guide", "دليل"],
  kicker: ["service · ahead · counters", "خدمة · قدامك · شبابيك"],
  h1: ["The board tells you when.", "اللوحة بتقولك إمتى."],
  lead: ["Pick the service, say how many people are ahead of you and how many counters are open. The board works out the wait and writes you a ticket with a number to watch.",
         "اختار الخدمة، وقول قدامك كام واحد، وكام شباك فاتح. اللوحة بتحسب الانتظار وبتكتبلك تذكرة برقم تتابعه."],
  sample: ["Sample hall: the services, the counters and the tickets are demo records kept in this browser. Nothing is booked and 01203151804 is a contact number only.",
           "قاعة نموذجية: الخدمات والشبابيك والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة محجوزة و01203151804 رقم للتواصل بس."],
  boardH: ["The board", "اللوحة"],
  svcH: ["Service", "الخدمة"],
  aheadH: ["People ahead", "قدامك"],
  countersH: ["Counters open", "شبابيك فاتحة"],
  waitH: ["Wait", "الانتظار"],
  mins: ["min", "دقيقة"],
  go: ["Take a number", "خد رقم"],
  ticketH: ["Your number", "رقمك"],
  none: ["No number yet. Take one and it stays in this browser.", "مفيش رقم لسه. خد رقم وهيفضل في المتصفح ده."],
  aheadNote: ["One person ahead is counted as one turn at a counter.", "الواحد اللي قدامك بيتحسب دور واحد على الشباك."],
  errAhead: ["Write how many people are ahead, from 0 to 60.", "اكتب قدامك كام واحد، من ٠ لـ ٦٠."],
  errCounters: ["Counters open must be 1 to 6.", "الشبابيك الفاتحة لازم تكون من ١ لـ ٦."],
  thsvc: ["Service", "الخدمة"], thahead: ["Ahead", "قدامك"], thcount: ["Counters", "شبابيك"], thwait: ["Wait", "الانتظار"],
  footguide: ["How to use ZAHMA (PDF)", "طريقة استخدام زحمة (PDF)"],
  fnote: ["Sample hall: the services, the counters and the tickets are demo records kept in this browser. Nothing is booked and 01203151804 is a contact number only.",
          "قاعة نموذجية: الخدمات والشبابيك والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة محجوزة و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("zahma.lang") || "en";
let svc = localStorage.getItem("zahma.svc") || SERVICES[0].id;
let ahead = Number(localStorage.getItem("zahma.ahead") || 6);
let counters = Number(localStorage.getItem("zahma.counters") || 2);
const KEY = "zahma.tickets.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.int(n, lang);
const toLatin = (v) => String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const sv = () => SERVICES.find((s) => s.id === svc) || SERVICES[0];
const svcName = (x) => { const f = SERVICES.find((s) => s.id === x.svcId); return f ? L(f) : (x.svc || ""); };
const tickets = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
function waitMins(a, c, id) {
  const s = SERVICES.find((x) => x.id === id) || SERVICES[0];
  return Math.ceil(a / c) * s.mins;
}
function boardPage() {
  const rows = SERVICES.map((s) => `<div class="row${s.id === svc ? " on" : ""}" data-svc="${s.id}">
      <span class="nm">${esc(L(s))}</span>
      <span class="wt"><b>${num(waitMins(ahead, counters, s.id))}</b> ${t("mins")}</span>
      <span class="ct">${num(counters)}</span>
    </div>`).join("");
  const last = tickets().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("boardH")}</h2>
  <div class="rows">${rows}</div>
  <div class="cols">
    <section class="panel">
      <h2>${t("svcH")}</h2>
      <div class="chips">${SERVICES.map((s) => `<button type="button" class="chip${s.id === svc ? " on" : ""}" data-pick="${s.id}">${esc(L(s))}</button>`).join("")}</div>
      <p class="hint">${esc(L(sv().note))}</p>
      <label class="field"><span>${t("aheadH")}</span><input id="ahead" type="text" inputmode="numeric" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(ahead), "ar") : ahead}"><em>${t("aheadNote")}</em></label>
      <label class="field"><span>${t("countersH")}</span><input id="counters" type="text" inputmode="numeric" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(counters), "ar") : counters}"></label>
      <div class="err" id="e_form"></div>
      <div class="act"><button class="btn" id="take" type="button">${t("go")}</button></div>
    </section>
    <aside class="ticket">
      <h2>${t("ticketH")}</h2>
      ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(svcName(last))} · <bdi>${num(last.wait)}</bdi> ${t("mins")} · <bdi>${num(last.counters)}</bdi> ${t("countersH")}</p></div>` : `<p class="hint">${t("none")}</p>`}
    </aside>
  </div>`;
}
function ticketPage() {
  const l = tickets().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("navticket")}</h1>
  <div class="tw"><table><thead><tr><th>${t("ticketH")}</th><th>${t("thsvc")}</th><th>${t("thahead")}</th><th>${t("thcount")}</th><th>${t("thwait")}</th></tr></thead><tbody>
  ${l.length ? l.map((x) => `<tr><td data-label="${t("ticketH")}"><b class="ref">${esc(x.ref)}</b></td><td data-label="${t("thsvc")}">${esc(svcName(x))}</td><td data-label="${t("thahead")}"><bdi>${num(x.ahead)}</bdi></td><td data-label="${t("thcount")}"><bdi>${num(x.counters)}</bdi></td><td data-label="${t("thwait")}"><bdi>${num(x.wait)}</bdi> ${t("mins")}</td></tr>`).join("") : `<tr><td colspan="5">${t("none")}</td></tr>`}
  </tbody></table></div>`;
}
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navboard", "navticket", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/ticket") { el.innerHTML = ticketPage(); document.getElementById("navticket").classList.add("on"); }
  else { el.innerHTML = boardPage(); document.getElementById("navboard").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => { svc = b.dataset.pick; localStorage.setItem("zahma.svc", svc); render(); }));
  document.querySelectorAll("[data-svc]").forEach((r) => r.addEventListener("click", () => { svc = r.dataset.svc; localStorage.setItem("zahma.svc", svc); render(); }));
  const a = document.getElementById("ahead"), c = document.getElementById("counters");
  const sync = () => {
    const av = Number(toLatin(a.value).replace(/[^0-9]/g, "") || "0");
    const cv = Number(toLatin(c.value).replace(/[^0-9]/g, "") || "0");
    if (av >= 0 && av <= 60) { ahead = av; localStorage.setItem("zahma.ahead", String(ahead)); }
    if (cv >= 1 && cv <= HALL.countersMax) { counters = cv; localStorage.setItem("zahma.counters", String(counters)); }
  };
  if (a) a.addEventListener("input", () => { sync(); const rows = document.querySelectorAll(".row .wt b"); const vals = SERVICES.map((s) => waitMins(ahead, counters, s.id)); rows.forEach((r, i) => { if (r.textContent !== String(vals[i])) { r.textContent = lang === "ar" ? FMT.digits(String(vals[i]), "ar") : String(vals[i]); r.parentElement.classList.remove("flip"); void r.parentElement.offsetWidth; r.parentElement.classList.add("flip"); } }); });
  if (c) c.addEventListener("input", sync);
  const tk = document.getElementById("take");
  if (tk) tk.addEventListener("click", () => {
    const e = document.getElementById("e_form");
    const av = Number(toLatin(document.getElementById("ahead").value).replace(/[^0-9]/g, "") || "0");
    const cv = Number(toLatin(document.getElementById("counters").value).replace(/[^0-9]/g, "") || "0");
    if (!Number.isFinite(av) || av < 0 || av > 60) { e.textContent = t("errAhead"); return; }
    if (!Number.isFinite(cv) || cv < 1 || cv > HALL.countersMax) { e.textContent = t("errCounters"); return; }
    e.textContent = ""; ahead = av; counters = cv;
    localStorage.setItem("zahma.ahead", String(ahead)); localStorage.setItem("zahma.counters", String(counters));
    const l = tickets();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "ZHM-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, svcId: svc, svc: L(sv()), ahead, counters, wait: waitMins(ahead, counters, svc), at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("zahma.lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/cm\b/g, "سم"], [/\bkg\b/g, "كجم"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) { var out = "", last = 0, m; KEEP.lastIndex = 0; while ((m = KEEP.exec(s))) { out += AR(s.slice(last, m.index)) + m[0]; last = m.index + m[0].length; } return out + AR(s.slice(last)); }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try { var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { var el = n.parentElement; if (!el || el.closest("code,.ref,script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s; for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]); s = s.replace(/\s*·\s*/g, "، "); s = convert(s); if (s !== o) n.nodeValue = s; }
    } catch (e) {}
    busy = false;
  }
  function start() { fix(); try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
})();
