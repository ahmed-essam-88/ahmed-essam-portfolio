/* SABGHA front-end. The batches stay in this browser. */
const UI = {
  stripcontact: ["Dye house 01203151804", "بيت الصباغة 01203151804"],
  brandname: ["صباغة", "صباغة"],
  brandsub: ["dye house", "بيت صباغة"],
  navmix: ["Mix", "الخلطة"], navbatches: ["Batches", "الدفعات"], navguide: ["Guide", "دليل"],
  kicker: ["three dyes · one hundred", "تلات أصباغ · مية"],
  h1: ["Three dyes, a hundred parts.", "تلات أصباغ، ومية جزء."],
  lead: ["Set how much of each dye goes into the vat as a share of a hundred, and the swatch takes the colour of the mix. The weight in kilos turns the shares into grams of each dye and the batch into a price.",
         "حدّد كل صبغة بتاخد كام من المية في الحوض، والعيّنة بتاخد لون الخلطة. والوزن بالكيلو بيحوّل النسب لجرامات من كل صبغة، والدفعة لسعر."],
  sample: ["Sample house: the dyes, the rates and the batches are demo records kept in this browser. Nothing is dyed or charged and 01203151804 is a contact number only.",
           "بيت نموذجي: الأصباغ والأسعار والدفعات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتصبغ أو بتتحاسب فعلاً و01203151804 رقم للتواصل بس."],
  mixH: ["The mix", "الخلطة"],
  fWeight: ["Weight (kg)", "الوزن (كجم)"],
  sharesH: ["Shares of a hundred", "نسب من المية"],
  sumL: ["Total", "المجموع"],
  rateH: ["Rate (EGP/kg)", "سعر الكيلو (جنيه)"],
  gramsH: ["Grams in the vat", "الجرامات في الحوض"],
  priceH: ["Price (EGP)", "السعر (جنيه)"],
  g: ["g", "جم"], kg: ["kg", "كجم"], egp: ["EGP", "جنيه"],
  save: ["Start the batch", "ابدأ الدفعة"],
  batchesH: ["Dye batches", "دفعات الصباغة"],
  none: ["No batch started yet.", "مفيش دفعة اتبدأت لسه."],
  thref: ["Batch", "الدفعة"], thspec: ["Weight", "الوزن"], thmix: ["Mix", "الخلطة"], thprice: ["Price (EGP)", "السعر (جنيه)"],
  errSum: ["The three shares must add up to exactly 100.", "التلات نسب لازم يجمعوا ١٠٠ بالظبط."],
  errKg: ["Weight must be a whole number of kilos from 1 to 200.", "الوزن لازم يكون رقم صحيح بالكيلو من ١ لـ ٢٠٠."],
  ready: ["Ready on", "جاهز يوم"],
  footguide: ["How to use SABGHA (PDF)", "طريقة استخدام صباغة (PDF)"],
  fnote: ["Sample house: the dyes, the rates and the batches are demo records kept in this browser. Nothing is dyed or charged and 01203151804 is a contact number only.",
          "بيت نموذجي: الأصباغ والأسعار والدفعات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتصبغ أو بتتحاسب فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("sabgha.lang") || "en";
const KEY = "sabgha.batches.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const batches = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
let mix = (() => {
  try { const s = JSON.parse(localStorage.getItem("sabgha.mix")) || {}; const m = {}; DYES.forEach((d) => { m[d.id] = Number(s[d.id]) || 0; }); return { kg: Number(s.kg) || 0, p: m }; }
  catch (e) { const m = {}; DYES.forEach((d) => { m[d.id] = 0; }); return { kg: 0, p: m }; }
})();
const sum = () => DYES.reduce((a, d) => a + (mix.p[d.id] || 0), 0);
const grams = (d) => Math.round(mix.kg * 1000 * (mix.p[d.id] || 0) / 100);
/* Dyes mix the way pigments do: each colour absorbs light, the absorptions add,
   and the dominant dye is weighted harder than its share so a 60-part indigo
   still reads as indigo rather than as the mud an even average gives. */
const blend = () => {
  const raw = DYES.map((d) => Math.pow(mix.p[d.id] || 0, 2));
  const tot = raw.reduce((a, b) => a + b, 0) || 1;
  return [0, 1, 2].map((ch) => {
    const absorb = DYES.reduce((acc, d, k) => acc + (raw[k] / tot) * (1 - d.rgb[ch] / 255), 0);
    return Math.round(255 * Math.min(1, Math.max(0, 1 - absorb)));
  });
};
const dyeCost = () => DYES.reduce((a, d) => a + (grams(d) / 1000) * d.perKg, 0);
const price = () => Math.round(mix.kg * SHOP.rate + dyeCost());
const store = () => localStorage.setItem("sabgha.mix", JSON.stringify(Object.assign({ kg: mix.kg }, mix.p)));
const dayName = (d) => (lang === "ar" ? ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"][d.getDay()] : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()]);
const readyDate = () => { const d = new Date(); d.setDate(d.getDate() + SHOP.days); return d; };
const mixLabel = (x) => DYES.map((d) => FMT.int(x.p[d.id] || 0, lang)).join(" / ");
function dyeLabel(id) { const d = DYES.find((x) => x.id === id); return d ? L(d) : id; }

function mixPage() {
  const last = batches().slice(-1)[0];
  const ok = mix.kg >= SHOP.minKg && sum() === 100;
  const c = blend();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("mixH")}</h2>
  <div class="swatch" data-swatch style="background:rgb(${c[0]},${c[1]},${c[2]})"><span>${sum() ? FMT.int(sum(), lang) : "—"} / ${FMT.int(100, lang)}</span></div>
  <div class="recipebar">${DYES.map((d) => `<i style="width:${(mix.p[d.id] || 0)}%;background:rgb(${d.rgb.join(",")})"></i>`).join("")}</div>
  <div class="bench">
    <div class="row"><label for="kg">${t("fWeight")}</label><input id="kg" type="text" inputmode="numeric" autocomplete="off" value="${mix.kg ? FMT.digits(String(mix.kg), lang) : ""}"></div>
    <h3 class="sub2">${t("sharesH")}</h3>
    <div class="row share head"><span class="lb"></span><span class="ph"></span><span class="rate-head">${t("rateH")}</span></div>
    ${DYES.map((d) => `<div class="row share"><label for="p_${d.id}">${esc(L(d))}</label><input id="p_${d.id}" type="text" inputmode="numeric" autocomplete="off" value="${mix.p[d.id] ? FMT.digits(String(mix.p[d.id]), lang) : ""}" data-share="${d.id}"><span class="rate">${money(d.perKg)}</span></div>`).join("")}
  </div>
  <dl class="ticket">
    <div><dt>${t("sumL")}</dt><dd><span data-sum>${sum() ? FMT.int(sum(), lang) : "—"}</span></dd></div>
    ${DYES.map((d) => `<div><dt>${esc(L(d))}</dt><dd><span data-g="${d.id}">${ok ? FMT.int(grams(d), lang) + " " + t("g") : "—"}</span></dd></div>`).join("")}
    <div class="tot"><dt>${t("priceH")}</dt><dd data-price>${ok ? money(price()) : "—"}</dd></div>
  </dl>
  <div class="err" id="e_batch"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(FMT.int(last.kg, lang))} ${t("kg")} · ${esc(mixLabel(last))} · ${money(last.price)} · ${t("ready")} ${dayName(new Date(last.ready))}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function batchesPage() {
  const all = batches().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("batchesH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="batches"><thead><tr><th>${t("thref")}</th><th>${t("thspec")}</th><th>${t("thmix")}</th><th>${t("thprice")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref" data-label="${t("thref")}">${esc(x.ref)}</td><td data-label="${t("thspec")}">${esc(FMT.int(x.kg, lang))} ${t("kg")}</td><td data-label="${t("thmix")}">${esc(mixLabel(x))}</td><td data-label="${t("thprice")}">${money(x.price)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandname", "brandsub", "navmix", "navbatches", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/batches") { el.innerHTML = batchesPage(); document.getElementById("navbatches").classList.add("on"); }
  else { el.innerHTML = mixPage(); document.getElementById("navmix").classList.add("on"); }
  bind();
}

function refresh() {
  const ok = mix.kg >= SHOP.minKg && sum() === 100;
  const c = blend();
  const sw = document.querySelector("[data-swatch]");
  if (sw) { sw.style.background = "rgb(" + c.join(",") + ")"; const sp = sw.querySelector("span"); if (sp) sp.textContent = (sum() ? FMT.int(sum(), lang) : "—") + " / " + FMT.int(100, lang); }
  document.querySelectorAll(".recipebar i").forEach((el, i) => { el.style.width = (mix.p[DYES[i].id] || 0) + "%"; });
  const sEl = document.querySelector("[data-sum]"); if (sEl) sEl.textContent = sum() ? FMT.int(sum(), lang) : "—";
  DYES.forEach((d) => { const el = document.querySelector('[data-g="' + d.id + '"]'); if (el) el.textContent = ok ? FMT.int(grams(d), lang) + " " + t("g") : "—"; });
  const pr = document.querySelector("[data-price]"); if (pr) pr.textContent = ok ? money(price()) : "—";
  store();
}

function bind() {
  const num = (v) => { const raw = String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim(); return raw === "" ? 0 : Number(raw); };
  const kg = document.getElementById("kg");
  if (kg) kg.addEventListener("input", () => { mix.kg = num(kg.value); refresh(); });
  document.querySelectorAll("[data-share]").forEach((inp) => inp.addEventListener("input", () => { mix.p[inp.dataset.share] = num(inp.value); refresh(); }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_batch");
    const whole = (n) => Number.isFinite(n) && Math.floor(n) === n;
    if (sum() !== 100) { e.textContent = t("errSum"); return; }
    if (!whole(mix.kg) || mix.kg < SHOP.minKg || mix.kg > SHOP.maxKg) { e.textContent = t("errKg"); return; }
    e.textContent = "";
    const all = batches();
    const ref = SHOP.ref + "-26-" + String(all.length + 1).padStart(4, "0");
    const p = {}; DYES.forEach((d) => { p[d.id] = mix.p[d.id] || 0; });
    all.push({ ref, kg: mix.kg, p: p, price: price(), ready: readyDate().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("sabgha.lang", lang); render(); });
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
