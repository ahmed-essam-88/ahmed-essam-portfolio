/* TALI front-end. The tickets stay in this browser. */
const UI = {
  stripcontact: ["Plating bath 01203151804", "حوض الطلي 01203151804"],
  brandname: ["طلي", "طلي"],
  brandsub: ["metal finishing", "تشطيب معادن"],
  navbath: ["Bath", "الحوض"], navtickets: ["Tickets", "التذاكر"], navguide: ["Guide", "دليل"],
  kicker: ["area · thickness · metal", "مساحة · سمك · معدن"],
  h1: ["Four rungs, one thickness.", "أربع درجات، وسمك واحد."],
  lead: ["Give the part's surface area in square decimetres and the thickness you want in microns, and the bath works out the dwell at every rung, the plating minutes and the price before the part goes in.",
         "اكتب مساحة القطعة بالدسيمتر المربع والسمك اللي عايزه بالميكرون، والحوض بيحسب الوقفة عند كل درجة، ودقايق الطلي، والسعر قبل ما القطعة تدخل."],
  sample: ["Sample bath: the metals, the rates and the tickets are demo records kept in this browser. Nothing is plated or charged and 01203151804 is a contact number only.",
           "حوض نموذجي: المعادن والأسعار والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلي أو بتتحاسب فعلاً و01203151804 رقم للتواصل بس."],
  ladderH: ["The ladder", "الدرجات"],
  fArea: ["Area (dm²)", "المساحة (دسم²)"], fMicron: ["Thickness (µm)", "السمك (ميكرون)"],
  fMetal: ["Metal", "المعدن"],
  plateH: ["Plating time", "زمن الطلي"], priceH: ["Price (EGP)", "السعر (جنيه)"],
  min: ["min", "دقيقة"], egp: ["EGP", "جنيه"],
  unitA: ["dm²", "دسم²"], unitM: ["µm", "ميكرون"],
  save: ["Start the bath", "ابدأ الحوض"],
  ticketsH: ["Plating tickets", "تذاكر الطلي"],
  none: ["No ticket started yet.", "مفيش تذكرة اتبدأت لسه."],
  thref: ["Ticket", "التذكرة"], thspec: ["Part", "القطعة"], thmetal: ["Metal", "المعدن"], thprice: ["Price (EGP)", "السعر (جنيه)"],
  errA: ["Area must be a whole number of square decimetres from 1 to 400.", "المساحة لازم تكون رقم صحيح بالدسيمتر المربع من ١ لـ ٤٠٠."],
  errM: ["Thickness must be a whole number of microns from 5 to 60.", "السمك لازم يكون رقم صحيح بالميكرون من ٥ لـ ٦٠."],
  ready: ["Ready on", "جاهز يوم"],
  footguide: ["How to use TALI (PDF)", "طريقة استخدام طلي (PDF)"],
  fnote: ["Sample bath: the metals, the rates and the tickets are demo records kept in this browser. Nothing is plated or charged and 01203151804 is a contact number only.",
          "حوض نموذجي: المعادن والأسعار والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلي أو بتتحاسب فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("tali.lang") || "en";
const KEY = "tali.tickets.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const tickets = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
let form = (() => {
  try { const s = JSON.parse(localStorage.getItem("tali.form")) || {}; return { a: Number(s.a) || 0, m: Number(s.m) || 0, metal: s.metal || "cu" }; }
  catch (e) { return { a: 0, m: 0, metal: "cu" }; }
})();
const metalOf = (id) => METALS.find((x) => x.id === id) || METALS[0];
const plateMinutes = () => Math.ceil(form.m / metalOf(form.metal).micronPerMin);
const price = () => Math.round(form.a * metalOf(form.metal).rate * (form.m / 10));
const store = () => localStorage.setItem("tali.form", JSON.stringify(form));
const dayName = (d) => (lang === "ar" ? ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"][d.getDay()] : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()]);
const readyDate = () => { const d = new Date(); d.setDate(d.getDate() + SHOP.days); return d; };
const specLabel = (x) => FMT.int(x.a, lang) + " " + t("unitA") + " · " + FMT.int(x.m, lang) + " " + t("unitM");
function metalLabel(id) { const g = METALS.find((x) => x.id === id); return g ? L(g) : id; }

function bathPage() {
  const last = tickets().slice(-1)[0];
  const ok = form.a >= SHOP.minDm2 && form.m >= SHOP.minMicron;
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("ladderH")}</h2>
  <ol class="ladder">
    ${STEPS.map((s, i) => {
      const mins = s.id === "s2" ? (ok ? plateMinutes() : 0) : s.minutes;
      return `<li class="${s.id === "s2" && ok ? "live" : ""}">
        <span class="rung">${FMT.int(i + 1, lang)}</span>
        <span class="nm">${esc(L(s))}</span>
        <span class="dw">${mins ? FMT.int(mins, lang) + " " + t("min") : "—"}</span>
      </li>`;
    }).join("")}
  </ol>
  <div class="bath"><div class="level" data-level style="height:${ok ? Math.min(100, 18 + form.m) : 8}%"></div></div>
  <div class="bench">
    <div class="row"><label for="a">${t("fArea")}</label><input id="a" type="text" inputmode="numeric" autocomplete="off" value="${form.a ? FMT.digits(String(form.a), lang) : ""}"></div>
    <div class="row"><label for="m">${t("fMicron")}</label><input id="m" type="text" inputmode="numeric" autocomplete="off" value="${form.m ? FMT.digits(String(form.m), lang) : ""}"></div>
    <div class="row"><span class="lb">${t("fMetal")}</span><div class="opts">${METALS.map((x) => `<button type="button" class="opt${form.metal === x.id ? " on" : ""}" data-metal="${x.id}">${esc(L(x))}<span class="pr">${money(x.rate)}</span></button>`).join("")}</div></div>
  </div>
  <dl class="ticket">
    <div><dt>${t("plateH")}</dt><dd><span data-plate>${ok ? FMT.int(plateMinutes(), lang) + " " + t("min") : "—"}</span></dd></div>
    <div class="tot"><dt>${t("priceH")}</dt><dd data-price>${ok ? money(price()) : "—"}</dd></div>
  </dl>
  <div class="err" id="e_bath"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(specLabel(last))} · ${money(last.price)} · ${t("ready")} ${dayName(new Date(last.ready))}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function ticketsPage() {
  const all = tickets().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("ticketsH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="tickets"><thead><tr><th>${t("thref")}</th><th>${t("thspec")}</th><th>${t("thmetal")}</th><th>${t("thprice")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref" data-label="${t("thref")}">${esc(x.ref)}</td><td data-label="${t("thspec")}">${esc(specLabel(x))}</td><td data-label="${t("thmetal")}">${esc(metalLabel(x.metal))}</td><td data-label="${t("thprice")}">${money(x.price)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandname", "brandsub", "navbath", "navtickets", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/tickets") { el.innerHTML = ticketsPage(); document.getElementById("navtickets").classList.add("on"); }
  else { el.innerHTML = bathPage(); document.getElementById("navbath").classList.add("on"); }
  bind();
}

function refresh() {
  const ok = form.a >= SHOP.minDm2 && form.m >= SHOP.minMicron;
  const p = document.querySelector("[data-plate]"), pr = document.querySelector("[data-price]"), lv = document.querySelector("[data-level]");
  if (p) p.textContent = ok ? FMT.int(plateMinutes(), lang) + " " + t("min") : "—";
  if (pr) pr.textContent = ok ? money(price()) : "—";
  if (lv) lv.style.height = (ok ? Math.min(100, 18 + form.m) : 8) + "%";
  store();
}

function bind() {
  const num = (v) => { const raw = String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim(); return raw === "" ? 0 : Number(raw); };
  const a = document.getElementById("a"), m = document.getElementById("m");
  if (a) a.addEventListener("input", () => { form.a = num(a.value); refresh(); });
  if (m) m.addEventListener("input", () => { form.m = num(m.value); refresh(); });
  document.querySelectorAll("[data-metal]").forEach((b) => b.addEventListener("click", () => { form.metal = b.dataset.metal; render(); }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_bath");
    const whole = (n) => Number.isFinite(n) && Math.floor(n) === n;
    if (!whole(form.a) || form.a < SHOP.minDm2 || form.a > SHOP.maxDm2) { e.textContent = t("errA"); return; }
    if (!whole(form.m) || form.m < SHOP.minMicron || form.m > SHOP.maxMicron) { e.textContent = t("errM"); return; }
    e.textContent = "";
    const all = tickets();
    const ref = SHOP.ref + "-26-" + String(all.length + 1).padStart(4, "0");
    all.push({ ref, a: form.a, m: form.m, metal: form.metal, price: price(), ready: readyDate().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("tali.lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"]];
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
  document.addEventListener("DOMContentLoaded", function () { fix(); var mo = new MutationObserver(fix); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); });
  setTimeout(fix, 60); setTimeout(fix, 400);
})();
