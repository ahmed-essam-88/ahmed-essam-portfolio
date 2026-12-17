/* FURN front-end. The orders stay in this browser. */
const UI = {
  stripcontact: ["Bakery desk 01203151804", "مكتب الفرن 01203151804"],
  brandsub: ["bakery", "فرن"],
  brandname: ["فرن", "فرن"],
  navboard: ["Board", "اللوحة"], navorders: ["Orders", "الأوردرات"], navguide: ["Guide", "دليل"],
  kicker: ["bread · hour · order", "عيش · ساعة · أوردر"],
  h1: ["The board says what comes out when.", "اللوحة بتقول إيه بيطلع إمتى."],
  lead: ["Every bread on this board comes out of the oven at fixed hours. Pick the bread and how many loaves, and the board works out the weight and the price and writes an order with a reference.",
         "كل عيش على اللوحة دي بيطلع من الفرن في ساعات ثابتة. اختار العيش وعدد الأرغفة، واللوحة بتحسب الوزن والسعر وبتكتب أوردر برقم."],
  sample: ["Sample bakery: the breads, the hours and the orders are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
           "فرن نموذجي: أنواع العيش والساعات والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."],
  boardH: ["The bake board", "لوحة الخبيز"],
  orderH: ["The order", "الأوردر"],
  loavesH: ["Loaves", "عدد الأرغفة"],
  weightH: ["Weight", "الوزن"],
  priceH: ["Price", "السعر"],
  kg: ["kg", "كجم"],
  egp: ["EGP", "جنيه"],
  bagsH: ["Bags", "أكياس"],
  go: ["Write the order", "اكتب الأوردر"],
  none: ["No order yet. Write one and it stays in this browser.", "مفيش أوردر لسه. اكتب واحد وهيفضل في المتصفح ده."],
  thref: ["Order", "الأوردر"], thbread: ["Bread", "العيش"], thcount: ["Loaves", "أرغفة"], thweight: ["Weight", "الوزن"], thprice: ["Price", "السعر"],
  errLoaves: ["Write a number of loaves from 1 to 200.", "اكتب عدد أرغفة من ١ لـ ٢٠٠."],
  footguide: ["How to use FURN (PDF)", "طريقة استخدام فرن (PDF)"],
  fnote: ["Sample bakery: the breads, the hours and the orders are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
          "فرن نموذجي: أنواع العيش والساعات والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("furn.lang") || "en";
let bread = localStorage.getItem("furn.bread") || BREADS[0].id;
let loaves = Number(localStorage.getItem("furn.loaves") || 12);
const KEY = "furn.orders.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.int(n, lang);
const toLatin = (v) => String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\u066B/g, ".").replace(/\u066C/g, "");
const br = () => BREADS.find((b) => b.id === bread) || BREADS[0];
const orders = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const weightKg = (n) => Math.round((n * br().grams) / 100) / 10;
const priceOf = (n) => n * br().price;
const bags = (n) => Math.ceil(n / OVEN.bagCapacity);
const hours = () => Array.from(new Set(BREADS.flatMap((b) => b.hours))).sort((a, b) => a - b);
function boardPage() {
  const last = orders().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("boardH")}</h2>
  <div class="board">${hours().map((h) => `<div class="hour"><span class="hh"><bdi>${num(h)}:٠٠</bdi></span><span class="bd">${BREADS.filter((b) => b.hours.includes(h)).map((b) => `<button type="button" class="pill${b.id === bread ? " on" : ""}" data-bread="${b.id}">${esc(L(b))}</button>`).join("")}</span></div>`).join("")}</div>
  <h2>${t("orderH")}</h2>
  <div class="order">
    <label class="field"><span>${t("loavesH")}</span><input id="loaves" type="text" inputmode="numeric" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(loaves), "ar") : loaves}"></label>
    <div class="facts">
      <div><span>${t("weightH")}</span><b><bdi>${num(weightKg(loaves) * 10)}</bdi> ${lang === "ar" ? "٠" : ""}${lang === "ar" ? "" : ""}${num(weightKg(loaves))} ${t("kg")}</b></div>
      <div><span>${t("priceH")}</span><b>${num(priceOf(loaves))} ${t("egp")}</b></div>
      <div><span>${t("bagsH")}</span><b>${num(bags(loaves))}</b></div>
    </div>
  </div>
  <div class="err" id="e_form"></div>
  <div class="act"><button class="btn" id="write" type="button">${t("go")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(last.breadName)} · <bdi>${num(last.loaves)}</bdi> ${t("loavesH")} · ${num(last.price)} ${t("egp")}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}
function ordersPage() {
  const l = orders().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("navorders")}</h1>
  <div class="tw"><table><thead><tr><th>${t("thref")}</th><th>${t("thbread")}</th><th>${t("thcount")}</th><th>${t("thweight")}</th><th>${t("thprice")}</th></tr></thead><tbody>
  ${l.length ? l.map((x) => `<tr><td data-label="${t("thref")}"><b class="ref">${esc(x.ref)}</b></td><td data-label="${t("thbread")}">${esc(brName(x))}</td><td data-label="${t("thcount")}"><bdi>${num(x.loaves)}</bdi></td><td data-label="${t("thweight")}"><bdi>${num(x.weight)}</bdi> ${t("kg")}</td><td data-label="${t("thprice")}"><bdi>${num(x.price)}</bdi> ${t("egp")}</td></tr>`).join("") : `<tr><td colspan="5">${t("none")}</td></tr>`}
  </tbody></table></div>`;
}
const brName = (x) => { const f = BREADS.find((b) => b.id === x.breadId); return f ? L(f) : (x.breadName || ""); };
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navboard", "navorders", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/orders") { el.innerHTML = ordersPage(); document.getElementById("navorders").classList.add("on"); }
  else { el.innerHTML = boardPage(); document.getElementById("navboard").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-bread]").forEach((b) => b.addEventListener("click", () => { bread = b.dataset.bread; localStorage.setItem("furn.bread", bread); render(); }));
  const lv = document.getElementById("loaves");
  if (lv) lv.addEventListener("input", () => {
    const v = Number(toLatin(lv.value).replace(/[^0-9]/g, ""));
    if (Number.isFinite(v) && v > 0) { loaves = v; localStorage.setItem("furn.loaves", String(loaves)); }
    const bs = document.querySelectorAll(".facts b");
    if (bs.length === 3) { bs[0].innerHTML = `${num(weightKg(loaves))} ${t("kg")}`; bs[1].textContent = `${num(priceOf(loaves))} ${t("egp")}`; bs[2].textContent = num(bags(loaves)); }
  });
  const w = document.getElementById("write");
  if (w) w.addEventListener("click", () => {
    const e = document.getElementById("e_form");
    const v = Number(toLatin(document.getElementById("loaves").value).replace(/[^0-9]/g, ""));
    if (!Number.isFinite(v) || v < OVEN.minLoaves || v > OVEN.maxLoaves) { e.textContent = t("errLoaves"); return; }
    e.textContent = ""; loaves = v; localStorage.setItem("furn.loaves", String(loaves));
    const l = orders();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "FRN-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, breadId: bread, breadName: L(br()), loaves, weight: weightKg(loaves), price: priceOf(loaves), at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("furn.lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/\bkg\b/g, "كجم"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) { var out = "", last = 0, m; KEEP.lastIndex = 0; while ((m = KEEP.exec(s))) { out += AR(s.slice(last, m.index)) + m[0]; last = m.index + m[0].length; } return out + AR(s.slice(last)); }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try { var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { var el = n.parentElement; if (!el || el.closest("code,.ref,script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s; for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]); s = convert(s); if (s !== o) n.nodeValue = s; }
    } catch (e) {}
    busy = false;
  }
  function start() { fix(); try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
})();
