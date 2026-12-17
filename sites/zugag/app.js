/* ZUGAG front-end. The tickets stay in this browser. */
const UI = {
  stripcontact: ["Cutting bench 01203151804", "ترابيزة القص 01203151804"],
  brandsub: ["glass cutter", "قص زجاج"],
  brandname: ["زجاج", "زجاج"],
  navcut: ["Cut", "القص"], navtickets: ["Tickets", "التذاكر"], navguide: ["Guide", "دليل"],
  kicker: ["width · height · edge", "عرض · ارتفاع · حرف"],
  h1: ["Two dimensions, one cut line.", "مقاسين، وخط قص واحد."],
  lead: ["Write the width and the height in centimetres, pick the glass and the edge, and the bench works out the square metres, the running metres and the price before the cut.",
         "اكتب العرض والارتفاع بالسنتيمتر، واختار الزجاج والحرف، والترابيزة بتحسب المتر المربع والمتر الطولي والسعر قبل القص."],
  sample: ["Sample bench: the glass, the rates and the tickets are demo records kept in this browser. Nothing is cut or charged and 01203151804 is a contact number only.",
           "ترابيزة نموذجية: الزجاج والأسعار والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتقص أو بتتحاسب فعلاً و01203151804 رقم للتواصل بس."],
  benchH: ["The pane", "اللوح"],
  fW: ["Width (cm)", "العرض (سم)"], fH: ["Height (cm)", "الارتفاع (سم)"],
  fGlass: ["Glass", "الزجاج"], fEdge: ["Edge", "الحرف"],
  areaH: ["Area", "المساحة"], perimH: ["Edge run", "طول الحرف"],
  sqm: ["m²", "م²"], m: ["m", "م"],
  priceH: ["Price (EGP)", "السعر (جنيه)"],
  save: ["Cut the ticket", "اقص التذكرة"],
  ticketsH: ["Cut tickets", "تذاكر القص"],
  none: ["No ticket cut yet.", "مفيش تذكرة مقصوصة لسه."],
  thref: ["Ticket", "التذكرة"], thsize: ["Size", "المقاس"], thglass: ["Glass", "الزجاج"], thprice: ["Price (EGP)", "السعر (جنيه)"],
  errW: ["Width must be a whole number of centimetres from 10 to 300.", "العرض لازم يكون رقم صحيح بالسنتيمتر من ١٠ لـ ٣٠٠."],
  errH: ["Height must be a whole number of centimetres from 10 to 300.", "الارتفاع لازم يكون رقم صحيح بالسنتيمتر من ١٠ لـ ٣٠٠."],
  ready: ["Ready on", "جاهز يوم"],
  footguide: ["How to use ZUGAG (PDF)", "طريقة استخدام زجاج (PDF)"],
  fnote: ["Sample bench: the glass, the rates and the tickets are demo records kept in this browser. Nothing is cut or charged and 01203151804 is a contact number only.",
          "ترابيزة نموذجية: الزجاج والأسعار والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتقص أو بتتحاسب فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("zugag.lang") || "en";
const KEY = "zugag.tickets.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const tickets = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
let form = (() => {
  try { const s = JSON.parse(localStorage.getItem("zugag.form")) || {}; return { w: Number(s.w) || 0, h: Number(s.h) || 0, glass: s.glass || "t4", edge: s.edge || "e0" }; }
  catch (e) { return { w: 0, h: 0, glass: "t4", edge: "e0" }; }
})();
const glassOf = (id) => GLASS.find((x) => x.id === id) || GLASS[0];
const edgeOf = (id) => EDGES.find((x) => x.id === id) || EDGES[0];
const area = () => (form.w * form.h) / 10000;
const perim = () => (2 * (form.w + form.h)) / 100;
const price = () => Math.round(area() * glassOf(form.glass).rate + perim() * edgeOf(form.edge).perMetre);
const store = () => localStorage.setItem("zugag.form", JSON.stringify(form));
const dayName = (d) => (lang === "ar" ? ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"][d.getDay()] : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()]);
const readyDate = () => { const d = new Date(); d.setDate(d.getDate() + SHOP.days); return d; };
const sizeLabel = (x) => FMT.int(x.w, lang) + " × " + FMT.int(x.h, lang);

function cutPage() {
  const last = tickets().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("benchH")}</h2>
  <div class="pane" data-pane>
    <span class="dim dim-w" data-dimw>${form.w ? FMT.int(form.w, lang) : "—"}</span>
    <span class="dim dim-h" data-dimh>${form.h ? FMT.int(form.h, lang) : "—"}</span>
    <svg class="cutline" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><line x1="4" y1="30" x2="96" y2="30"/></svg>
  </div>
  <div class="bench">
    <div class="row"><label for="w">${t("fW")}</label><input id="w" type="text" inputmode="numeric" autocomplete="off" value="${form.w ? FMT.digits(String(form.w), lang) : ""}"></div>
    <div class="row"><label for="h">${t("fH")}</label><input id="h" type="text" inputmode="numeric" autocomplete="off" value="${form.h ? FMT.digits(String(form.h), lang) : ""}"></div>
    <div class="row"><span class="lb">${t("fGlass")}</span><div class="opts">${GLASS.map((x) => `<button type="button" class="opt${form.glass === x.id ? " on" : ""}" data-glass="${x.id}">${esc(L(x))}<span class="pr">${money(x.rate)}</span></button>`).join("")}</div></div>
    <div class="row"><span class="lb">${t("fEdge")}</span><div class="opts">${EDGES.map((x) => `<button type="button" class="opt${form.edge === x.id ? " on" : ""}" data-edge="${x.id}">${esc(L(x))}<span class="pr">${money(x.perMetre)}</span></button>`).join("")}</div></div>
  </div>
  <dl class="ticket">
    <div><dt>${t("areaH")}</dt><dd><span data-area>${form.w && form.h ? FMT.dec(area(), lang, 2) : "—"}</span> ${t("sqm")}</dd></div>
    <div><dt>${t("perimH")}</dt><dd><span data-perim>${form.w && form.h ? FMT.dec(perim(), lang, 2) : "—"}</span> ${t("m")}</dd></div>
    <div class="tot"><dt>${t("priceH")}</dt><dd data-price>${form.w && form.h ? money(price()) : "—"}</dd></div>
  </dl>
  <div class="err" id="e_cut"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(sizeLabel(last))} · ${money(last.price)} · ${t("ready")} ${dayName(new Date(last.ready))}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function ticketsPage() {
  const all = tickets().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("ticketsH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="tickets"><thead><tr><th>${t("thref")}</th><th>${t("thsize")}</th><th>${t("thglass")}</th><th>${t("thprice")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref">${esc(x.ref)}</td><td>${esc(sizeLabel(x))}</td><td>${esc(glassLabel(x.glass))}</td><td>${money(x.price)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}
/* The ticket stores the glass id; the label is resolved here, in the language of the moment. */
function glassLabel(id) { const g = GLASS.find((x) => x.id === id); return g ? L(g) : id; }

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navcut", "navtickets", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/tickets") { el.innerHTML = ticketsPage(); document.getElementById("navtickets").classList.add("on"); }
  else { el.innerHTML = cutPage(); document.getElementById("navcut").classList.add("on"); }
  bind();
}

function refresh(changed) {
  const a = document.querySelector("[data-area]"), p = document.querySelector("[data-perim]"), pr = document.querySelector("[data-price]");
  const ok = form.w >= SHOP.minCm && form.h >= SHOP.minCm;
  if (a) a.textContent = ok ? FMT.dec(area(), lang, 2) : "—";
  if (p) p.textContent = ok ? FMT.dec(perim(), lang, 2) : "—";
  if (pr) pr.textContent = ok ? money(price()) : "—";
  const dw = document.querySelector("[data-dimw]"), dh = document.querySelector("[data-dimh]");
  if (dw) dw.textContent = form.w ? FMT.int(form.w, lang) : "—";
  if (dh) dh.textContent = form.h ? FMT.int(form.h, lang) : "—";
  if (changed) {
    const line = document.querySelector(".cutline line");
    if (line) { line.classList.remove("draw"); void line.getBoundingClientRect(); line.classList.add("draw"); }
  }
  store();
}

function bind() {
  const num = (v) => { const raw = String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim(); return raw === "" ? 0 : Number(raw); };
  const w = document.getElementById("w"), h = document.getElementById("h");
  if (w) w.addEventListener("input", () => { form.w = num(w.value); refresh("w"); });
  if (h) h.addEventListener("input", () => { form.h = num(h.value); refresh("h"); });
  document.querySelectorAll("[data-glass]").forEach((b) => b.addEventListener("click", () => { form.glass = b.dataset.glass; render(); }));
  document.querySelectorAll("[data-edge]").forEach((b) => b.addEventListener("click", () => { form.edge = b.dataset.edge; render(); }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_cut");
    const whole = (n) => Number.isFinite(n) && Math.floor(n) === n;
    if (!whole(form.w) || form.w < SHOP.minCm || form.w > SHOP.maxCm) { e.textContent = t("errW"); return; }
    if (!whole(form.h) || form.h < SHOP.minCm || form.h > SHOP.maxCm) { e.textContent = t("errH"); return; }
    e.textContent = "";
    const all = tickets();
    const ref = SHOP.ref + "-26-" + String(all.length + 1).padStart(4, "0");
    all.push({ ref, w: form.w, h: form.h, glass: form.glass, edge: form.edge, area: area(), price: price(), ready: readyDate().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("zugag.lang", lang); render(); });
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
  function start() { fix(); try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
})();
