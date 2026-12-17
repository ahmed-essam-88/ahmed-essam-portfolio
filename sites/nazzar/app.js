/* NAZZAR front-end. The orders stay in this browser. */
const UI = {
  stripcontact: ["Optician desk 01203151804", "مكتب النظارات 01203151804"],
  brandsub: ["optician", "نظارات"],
  brandname: ["نظّار", "نظّار"],
  navquote: ["Quote", "التقدير"], navorders: ["Orders", "الأوردرات"], navguide: ["Guide", "دليل"],
  kicker: ["frame · lens · coat", "إطار · عدسة · طبقة"],
  h1: ["Read the line, then choose the glass.", "اقرا السطر، وبعدها اختار العدسة."],
  lead: ["Pick a frame, a lens and a coating, write the prescription for each eye, and the page adds the price and writes an order with a reference you can bring back.",
         "اختار إطار وعدسة وطبقة، واكتب الروشتة لكل عين، والصفحة بتجمع السعر وبتكتب أوردر برقم ترجع بيه."],
  sample: ["Sample optician: the frames, the lenses and the orders are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
           "نظارات نموذجية: الإطارات والعدسات والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."],
  frameH: ["The frame", "الإطار"],
  lensH: ["The lens", "العدسة"],
  coatH: ["The coating", "الطبقة"],
  rxH: ["The prescription", "الروشتة"],
  eyeR: ["Right eye", "العين اليمين"], eyeL: ["Left eye", "العين الشمال"],
  sph: ["SPH", "الكروي"], cyl: ["CYL", "الأسطواني"],
  priceH: ["Total", "الإجمالي"],
  egp: ["EGP", "جنيه"],
  order: ["Write the order", "اكتب الأوردر"],
  none: ["No order yet. Write one and it stays in this browser.", "مفيش أوردر لسه. اكتب واحد وهيفضل في المتصفح ده."],
  thref: ["Order", "الأوردر"], thframe: ["Frame", "الإطار"], thlens: ["Lens", "العدسة"], thtotal: ["Total", "الإجمالي"],
  rxRead: ["Read as", "المقروء"],
  errSph: ["SPH must be between -10 and 10, in steps of a quarter.", "الكروي لازم يكون بين ١٠- و١٠، بخطوات ربع."],
  errCyl: ["CYL must be between -4 and 0, in steps of a quarter.", "الأسطواني لازم يكون بين ٤- و٠، بخطوات ربع."],
  footguide: ["How to use NAZZAR (PDF)", "طريقة استخدام نظّار (PDF)"],
  fnote: ["Sample optician: the frames, the lenses and the orders are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
          "نظارات نموذجية: الإطارات والعدسات والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("nazzar.lang") || "en";
let frame = localStorage.getItem("nazzar.frame") || FRAMES[0].id;
let lens = localStorage.getItem("nazzar.lens") || LENSES[0].id;
let coat = localStorage.getItem("nazzar.coat") || COATINGS[0].id;
let rx = (() => { try { return JSON.parse(localStorage.getItem("nazzar.rx")) || { sphR: -1.5, sphL: -1.25, cylR: 0, cylL: 0 }; } catch (e) { return { sphR: -1.5, sphL: -1.25, cylR: 0, cylL: 0 }; } })();
const KEY = "nazzar.orders.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.int(n, lang);
const dec = (n) => FMT.dec(n, lang, 2);
const toLatin = (v) => String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\u066B/g, ".").replace(/\u066C/g, "").replace(/\u2212/g, "-");
const fr = () => FRAMES.find((x) => x.id === frame) || FRAMES[0];
const ln = () => LENSES.find((x) => x.id === lens) || LENSES[0];
const ct = () => COATINGS.find((x) => x.id === coat) || COATINGS[0];
const total = () => fr().price + ln().price + ct().price;
const orders = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const step = (v) => Math.round(v * 4) / 4;
const okSph = (v) => Number.isFinite(v) && v >= SHOP.sphMin && v <= SHOP.sphMax && Math.abs(v - step(v)) < 1e-9;
const okCyl = (v) => Number.isFinite(v) && v >= SHOP.cylMin && v <= SHOP.cylMax && Math.abs(v - step(v)) < 1e-9;
const rxFrac = (v) => {
  const n = Number(v) || 0;
  const sign = n < 0 ? "−" : "";
  const abs = Math.abs(n);
  const whole = Math.floor(abs);
  const part = String(Math.round((abs - whole) * 100)).padStart(2, "0");
  const sep = lang === "ar" ? "٫" : ".";
  return `<span class="sg">${sign}</span><span class="pp">${FMT.int(whole, lang)}</span><span class="sep">${sep}</span><span class="fr">${FMT.digits(part, lang)}</span>`;
};
function quotePage() {
  const last = orders().slice(-1)[0];
  const box = (k, label) => `<label class="rxbox"><span>${label}</span><input id="rx_${k}" type="text" inputmode="text" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(rx[k]), "ar").replace("-", "−") : rx[k]}"></label>`;
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <div class="chart" aria-hidden="true"><span class="l1">E</span><span class="l2">F P</span><span class="l3">T O Z</span><span class="l4">L P E D</span></div>
  <h2>${t("frameH")}</h2>
  <div class="chips">${FRAMES.map((f) => `<button type="button" class="chip${f.id === frame ? " on" : ""}" data-frame="${f.id}">${esc(L(f))} · ${num(f.price)}</button>`).join("")}</div>
  <h2>${t("lensH")}</h2>
  <div class="chips">${LENSES.map((x) => `<button type="button" class="chip${x.id === lens ? " on" : ""}" data-lens="${x.id}">${esc(L(x))} · ${num(x.price)}</button>`).join("")}</div>
  <h2>${t("coatH")}</h2>
  <div class="chips">${COATINGS.map((x) => `<button type="button" class="chip${x.id === coat ? " on" : ""}" data-coat="${x.id}">${esc(L(x))} · ${num(x.price)}</button>`).join("")}</div>
  <h2>${t("rxH")}</h2>
  <div class="rx">
    <div class="eye"><h3>${t("eyeR")}</h3>${box("sphR", t("sph"))}${box("cylR", t("cyl"))}</div>
    <div class="eye"><h3>${t("eyeL")}</h3>${box("sphL", t("sph"))}${box("cylL", t("cyl"))}</div>
  </div>
  <div class="err" id="e_form"></div>
  <div class="rxread"><span class="lbl">${t("rxRead")}</span>
    <span class="eye1">${t("eyeR")} <b>${rxFrac(rx.sphR)}</b> / <b>${rxFrac(rx.cylR)}</b></span>
    <span class="eye2">${t("eyeL")} <b>${rxFrac(rx.sphL)}</b> / <b>${rxFrac(rx.cylL)}</b></span>
  </div>
  <div class="sum"><span>${t("priceH")}</span><b>${num(total())} ${t("egp")}</b></div>
  <div class="act"><button class="btn" id="write" type="button">${t("order")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(frameName(last))} · ${esc(lensName(last))} · ${num(last.total)} ${t("egp")}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}
function ordersPage() {
  const l = orders().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("navorders")}</h1>
  <div class="tw"><table><thead><tr><th>${t("thref")}</th><th>${t("thframe")}</th><th>${t("thlens")}</th><th>${t("thtotal")}</th></tr></thead><tbody>
  ${l.length ? l.map((x) => `<tr><td data-label="${t("thref")}"><b class="ref">${esc(x.ref)}</b></td><td data-label="${t("thframe")}">${esc(frameName(x))}</td><td data-label="${t("thlens")}">${esc(lensName(x))}</td><td data-label="${t("thtotal")}"><bdi>${num(x.total)}</bdi> ${t("egp")}</td></tr>`).join("") : `<tr><td colspan="4">${t("none")}</td></tr>`}
  </tbody></table></div>`;
}
const frameName = (x) => { const f = FRAMES.find((y) => y.id === x.frameId); return f ? L(f) : ""; };
const lensName = (x) => { const f = LENSES.find((y) => y.id === x.lensId); return f ? L(f) : ""; };
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navquote", "navorders", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/orders") { el.innerHTML = ordersPage(); document.getElementById("navorders").classList.add("on"); }
  else { el.innerHTML = quotePage(); document.getElementById("navquote").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-frame]").forEach((b) => b.addEventListener("click", () => { frame = b.dataset.frame; localStorage.setItem("nazzar.frame", frame); render(); }));
  document.querySelectorAll("[data-lens]").forEach((b) => b.addEventListener("click", () => { lens = b.dataset.lens; localStorage.setItem("nazzar.lens", lens); render(); }));
  document.querySelectorAll("[data-coat]").forEach((b) => b.addEventListener("click", () => { coat = b.dataset.coat; localStorage.setItem("nazzar.coat", coat); render(); }));
  ["sphR", "sphL", "cylR", "cylL"].forEach((k) => {
    const el = document.getElementById("rx_" + k);
    if (el) el.addEventListener("input", () => { const v = Number(toLatin(el.value).replace(/[^0-9.\-]/g, "")); if (Number.isFinite(v)) { rx[k] = v; localStorage.setItem("nazzar.rx", JSON.stringify(rx)); } });
  });
  const w = document.getElementById("write");
  if (w) w.addEventListener("click", () => {
    const e = document.getElementById("e_form");
    const bad = ["sphR", "sphL"].filter((k) => !okSph(Number(rx[k])));
    if (bad.length) { e.textContent = t("errSph"); return; }
    const bad2 = ["cylR", "cylL"].filter((k) => !okCyl(Number(rx[k])));
    if (bad2.length) { e.textContent = t("errCyl"); return; }
    e.textContent = "";
    const l = orders();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "NZR-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, frameId: frame, lensId: lens, coatId: coat, rx: Object.assign({}, rx), total: total(), at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("nazzar.lang", lang); render(); });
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
