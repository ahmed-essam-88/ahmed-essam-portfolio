/* KHIYATA front-end. The orders stay in this browser. */
const UI = {
  stripcontact: ["Atelier desk 01203151804", "مكتب الأتيليه 01203151804"],
  brandsub: ["tailoring", "خياطة"],
  brandname: ["خياطة", "خياطة"],
  navcard: ["Card", "الكارت"], navorders: ["Orders", "الأوردرات"], navguide: ["Guide", "دليل"],
  kicker: ["garment · measure · order", "قطعة · قياس · أوردر"],
  h1: ["Six numbers and the cut is yours.", "ست أرقام والقصّة تبقى بتاعتك."],
  lead: ["Pick the garment, write the six measurements in centimetres, and the card holds the price for that garment and writes an order with a reference you can bring back to the atelier.",
         "اختار القطعة، واكتب الست قياسات بالسنتيمتر، والكارت بيحفظ سعر القطعة دي وبيكتب أوردر برقم ترجع بيه للأتيليه."],
  sample: ["Sample atelier: the garments, the measurements and the orders are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
           "أتيليه نموذجي: القطع والقياسات والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."],
  garmentH: ["The garment", "القطعة"],
  measureH: ["The measurements", "القياسات"],
  cm: ["cm", "سم"],
  priceH: ["Price", "السعر"],
  order: ["Write the order", "اكتب الأوردر"],
  ordersH: ["The order", "الأوردر"],
  none: ["No order yet. Write one and it stays in this browser.", "مفيش أوردر لسه. اكتب واحد وهيفضل في المتصفح ده."],
  thref: ["Order", "الأوردر"], thgar: ["Garment", "القطعة"], thprice: ["Price", "السعر"], thdate: ["Written", "اتكتب"],
  errField: ["Write a number inside the range printed under the field.", "اكتب رقم جوه المدى المكتوب تحت الخانة."],
  tick: ["✓", "✓"],
  valid: ["All six measurements are in range.", "الست قياسات كلها في المدى."],
  footguide: ["How to use KHIYATA (PDF)", "طريقة استخدام خياطة (PDF)"],
  fnote: ["Sample atelier: the garments, the measurements and the orders are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
          "أتيليه نموذجي: القطع والقياسات والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("khiyata.lang") || "en";
let garment = localStorage.getItem("khiyata.garment") || GARMENTS[0].id;
let vals = (() => { try { return JSON.parse(localStorage.getItem("khiyata.vals")) || { chest: 96, waist: 84, shoulder: 46, sleeve: 62, length: 148, neck: 40 }; } catch (e) { return { chest: 96, waist: 84, shoulder: 46, sleeve: 62, length: 148, neck: 40 }; } })();
const KEY = "khiyata.orders.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.int(n, lang);
const toLatin = (v) => String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const gar = () => GARMENTS.find((g) => g.id === garment) || GARMENTS[0];
const orders = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const price = () => ATELIER.pricePerGarment[gar().id];
const ok = (f) => { const v = Number(vals[f.id]); return Number.isFinite(v) && v >= f.min && v <= f.max; };

function cardPage() {
  const last = orders().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("garmentH")}</h2>
  <div class="chips">${GARMENTS.map((g) => `<button type="button" class="chip${g.id === garment ? " on" : ""}" data-gar="${g.id}">${esc(L(g))}</button>`).join("")}</div>
  <p class="hint">${esc(L(gar().note))}</p>
  <h2>${t("measureH")}</h2>
  <div class="grid">
  ${FIELDS.map((f) => `<label class="field${ok(f) ? " ok" : ""}"><span>${esc(L(f))}</span>
    <input id="f_${f.id}" type="text" inputmode="numeric" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(vals[f.id]), "ar") : vals[f.id]}">
    <em><bdi>${num(f.min)}–${num(f.max)}</bdi> ${t("cm")}</em><i class="tick">${ok(f) ? t("tick") : ""}</i></label>`).join("")}
  </div>
  <div class="err" id="e_form"></div>
  <div class="act"><button class="btn" id="write" type="button">${t("order")}</button></div>
  <div class="foot-block">
    <div class="row"><span>${t("priceH")}</span><b>${num(price())} ${lang === "ar" ? "جنيه" : "EGP"}</b></div>
    ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(last.garmentName)} · <bdi>${num(last.price)}</bdi> ${lang === "ar" ? "جنيه" : "EGP"}</p></div>` : `<p class="hint">${t("none")}</p>`}
  </div>`;
}
function ordersPage() {
  const l = orders().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("ordersH")}</h1>
  <div class="tw"><table><thead><tr><th>${t("thref")}</th><th>${t("thgar")}</th><th>${t("thprice")}</th><th>${t("thdate")}</th></tr></thead><tbody>
  ${l.length ? l.map((x) => `<tr><td data-label="${t("thref")}"><b class="ref">${esc(x.ref)}</b></td><td data-label="${t("thgar")}">${esc(garName(x))}</td><td data-label="${t("thprice")}"><bdi>${num(x.price)}</bdi> ${lang === "ar" ? "جنيه" : "EGP"}</td><td data-label="${t("thdate")}"><bdi>${esc(x.at)}</bdi></td></tr>`).join("") : `<tr><td colspan="4">${t("none")}</td></tr>`}
  </tbody></table></div>`;
}
const garName = (x) => { const f = GARMENTS.find((g) => g.id === x.garmentId); return f ? L(f) : (x.garmentName || ""); };
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navcard", "navorders", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/orders") { el.innerHTML = ordersPage(); document.getElementById("navorders").classList.add("on"); }
  else { el.innerHTML = cardPage(); document.getElementById("navcard").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-gar]").forEach((b) => b.addEventListener("click", () => { garment = b.dataset.gar; localStorage.setItem("khiyata.garment", garment); render(); }));
  FIELDS.forEach((f) => {
    const el = document.getElementById("f_" + f.id);
    if (!el) return;
    el.addEventListener("input", () => {
      const v = Number(toLatin(el.value).replace(/[^0-9]/g, ""));
      vals[f.id] = el.value === "" ? "" : v;
      localStorage.setItem("khiyata.vals", JSON.stringify(vals));
      const wrap = el.closest(".field");
      const good = ok(f);
      wrap.classList.toggle("ok", good);
      wrap.querySelector(".tick").textContent = good ? t("tick") : "";
    });
  });
  const w = document.getElementById("write");
  if (w) w.addEventListener("click", () => {
    const e = document.getElementById("e_form");
    const bad = FIELDS.filter((f) => !ok(f));
    if (bad.length) { e.textContent = t("errField") + " " + bad.map((f) => L(f)).join("، "); return; }
    e.textContent = "";
    const l = orders();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "KHY-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    const d = new Date();
    l.push({ ref, garmentId: garment, garmentName: L(gar()), price: price(), vals: Object.assign({}, vals), at: d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() });
    localStorage.setItem(KEY, JSON.stringify(l));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("khiyata.lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/\bcm\b/g, "سم"]];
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
