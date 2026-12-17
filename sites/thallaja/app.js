/* THALLAJA front-end. The loads stay in this browser. */
const UI = {
  stripcontact: ["Cold store 01203151804", "مخزن تبريد 01203151804"],
  brandname: ["ثلاجة", "ثلاجة"],
  brandsub: ["cold store", "مخزن تبريد"],
  navintake: ["Intake", "الاستلام"], navloads: ["Loads", "الأحمال"], navguide: ["Guide", "دليل"],
  kicker: ["room · kilos · pull-down", "غرفة · كيلو · تبريد"],
  h1: ["Warm in, cold down.", "يدخل دافي، وينزل بارد."],
  lead: ["Pick the room, write the kilos, and the store works out the pull-down from a 28 degree yard, the price and a ticket before the door closes.",
         "اختار الغرفة واكتب الكيلو، والمخزن بيحسب التبريد من ساحة ٢٨ درجة، والسعر، وتذكرة قبل ما الباب يقفل."],
  sample: ["Sample cold store: the rooms, the rates and the loads are demo records kept in this browser. Nothing is stored or charged and 01203151804 is a contact number only.",
           "مخزن تبريد نموذجي: الغرف والأسعار والأحمال سجلات تجريبية في المتصفح ده. مفيش تخزين ولا تحصيل فعلاً و01203151804 رقم للتواصل بس."],
  roomsH: ["The rooms", "الغرف"],
  setH: ["Set point", "درجة الضبط"], rateH: ["Rate (EGP/kg)", "سعر الكيلو (جنيه)"],
  fKg: ["Weight (kg)", "الوزن (كجم)"],
  pullH: ["Pull-down", "التبريد"], priceH: ["Price (EGP)", "السعر (جنيه)"],
  min: ["min", "دقيقة"], kg: ["kg", "كجم"], c: ["°C", "°م"],
  save: ["Write the ticket", "اكتب التذكرة"],
  loadsH: ["Loads in the store", "الأحمال في المخزن"],
  none: ["No load in the store yet.", "مفيش حمل في المخزن لسه."],
  thref: ["Ticket", "التذكرة"], throw: ["Room", "الغرفة"], thkg: ["Weight", "الوزن"], thprice: ["Price (EGP)", "السعر (جنيه)"],
  errK: ["Weight must be a whole number of kilos from 50 to 20,000.", "الوزن لازم يكون رقم صحيح بالكيلو من ٥٠ لـ ٢٠٠٠٠."],
  ready: ["Ready by", "جاهز الساعة"],
  footguide: ["How to use THALLAJA (PDF)", "طريقة استخدام ثلاجة (PDF)"],
  fnote: ["Sample cold store: the rooms, the rates and the loads are demo records kept in this browser. Nothing is stored or charged and 01203151804 is a contact number only.",
          "مخزن تبريد نموذجي: الغرف والأسعار والأحمال سجلات تجريبية في المتصفح ده. مفيش تخزين ولا تحصيل فعلاً و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("thallaja.lang") || "en";
const KEY = "thallaja.loads.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const loads = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
let form = (() => {
  try { const s = JSON.parse(localStorage.getItem("thallaja.form")) || {}; return { kg: Number(s.kg) || 0, room: s.room || "frozen" }; }
  catch (e) { return { kg: 0, room: "frozen" }; }
})();
const roomOf = (id) => ROOMS.find((x) => x.id === id) || ROOMS[0];
const pullDown = () => Math.ceil((form.kg / 100) * (SHOP.ambient - roomOf(form.room).set));
const price = () => form.kg * roomOf(form.room).rate;
const store = () => localStorage.setItem("thallaja.form", JSON.stringify(form));
const clock = (d) => { const h = d.getHours(), m = d.getMinutes(); return FMT.digits(String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"), lang); };
const readyAt = () => { const d = new Date(); d.setMinutes(d.getMinutes() + pullDown() + 30); return d; };
const roomLabel = (id) => { const r = ROOMS.find((x) => x.id === id); return r ? L(r) : id; };
/* the gauge runs from -25 to +10 degrees */
const pct = (deg) => Math.round(4 + ((deg + 25) / 35) * 92);

function intakePage() {
  const last = loads().slice(-1)[0];
  const ok = form.kg >= SHOP.minKg;
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("roomsH")}</h2>
  <div class="gauge">
    <div class="scale">${[-25, -18, -10, 0, 10].map((d) => `<span style="inset-inline-start:${pct(d)}%">${FMT.digits(String(d), lang)}</span>`).join("")}</div>
    ${ROOMS.map((r) => `<div class="marker${form.room === r.id ? " on" : ""}" style="inset-inline-start:${pct(r.set)}%"><i></i></div>`).join("")}
  </div>
  <p class="legend">${ROOMS.map((r) => `<span class="${form.room === r.id ? "on" : ""}">${esc(L(r))} · <bdi dir="ltr">${FMT.digits(String(r.set), lang)}</bdi> ${t("c")}</span>`).join("")}</p>
  <div class="bench">
    <div class="row"><span class="lb">${t("roomsH")}</span><div class="opts">${ROOMS.map((r) => `<button type="button" class="opt${form.room === r.id ? " on" : ""}" data-room="${r.id}">${esc(L(r))}</button>`).join("")}</div></div>
    <div class="row"><span class="lb">${t("setH")}</span><span class="fig" data-set><bdi dir="ltr">${FMT.digits(String(roomOf(form.room).set), lang)}</bdi> ${t("c")}</span></div>
    <div class="row"><span class="lb">${t("rateH")}</span><span class="fig" data-rate>${money(roomOf(form.room).rate)}</span></div>
    <div class="row"><label for="kg">${t("fKg")}</label><input id="kg" type="text" inputmode="numeric" autocomplete="off" value="${form.kg ? FMT.digits(String(form.kg), lang) : ""}"></div>
  </div>
  <dl class="ticket">
    <div><dt>${t("pullH")}</dt><dd><span data-pull>${ok ? FMT.int(pullDown(), lang) + " " + t("min") : "—"}</span></dd></div>
    <div class="tot"><dt>${t("priceH")}</dt><dd data-price>${ok ? money(price()) : "—"}</dd></div>
  </dl>
  <div class="err" id="e_load"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(roomLabel(last.room))} · ${esc(FMT.int(last.kg, lang))} ${t("kg")} · ${money(last.price)} · ${t("ready")} ${clock(new Date(last.ready))}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function loadsPage() {
  const all = loads().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("loadsH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="loads"><thead><tr><th>${t("thref")}</th><th>${t("throw")}</th><th>${t("thkg")}</th><th>${t("thprice")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref" data-label="${t("thref")}">${esc(x.ref)}</td><td data-label="${t("throw")}">${esc(roomLabel(x.room))}</td><td data-label="${t("thkg")}">${esc(FMT.int(x.kg, lang))}</td><td data-label="${t("thprice")}">${money(x.price)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandname", "brandsub", "navintake", "navloads", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/loads") { el.innerHTML = loadsPage(); document.getElementById("navloads").classList.add("on"); }
  else { el.innerHTML = intakePage(); document.getElementById("navintake").classList.add("on"); }
  bind();
}

function refresh() {
  const ok = form.kg >= SHOP.minKg;
  const p = document.querySelector("[data-pull]"), pr = document.querySelector("[data-price]");
  const st = document.querySelector("[data-set]"), rt = document.querySelector("[data-rate]");
  if (p) p.textContent = ok ? FMT.int(pullDown(), lang) + " " + t("min") : "—";
  if (pr) pr.textContent = ok ? money(price()) : "—";
  if (st) st.innerHTML = '<bdi dir="ltr">' + FMT.digits(String(roomOf(form.room).set), lang) + '</bdi> ' + t("c");
  if (rt) rt.textContent = money(roomOf(form.room).rate);
  store();
}

function bind() {
  const num = (v) => { const raw = String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim(); return raw === "" ? 0 : Number(raw); };
  const kg = document.getElementById("kg");
  if (kg) kg.addEventListener("input", () => { form.kg = num(kg.value); refresh(); });
  document.querySelectorAll("[data-room]").forEach((b) => b.addEventListener("click", () => { form.room = b.dataset.room; render(); }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_load");
    const whole = (n) => Number.isFinite(n) && Math.floor(n) === n;
    if (!whole(form.kg) || form.kg < SHOP.minKg || form.kg > SHOP.maxKg) { e.textContent = t("errK"); return; }
    e.textContent = "";
    const all = loads();
    const ref = SHOP.ref + "-26-" + String(all.length + 1).padStart(4, "0");
    all.push({ ref, room: form.room, kg: form.kg, price: price(), ready: readyAt().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("thallaja.lang", lang); render(); });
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
