/* TAJLEED front-end. The orders stay in this browser. */
const UI = {
  stripcontact: ["Bindery 01203151804", "المجلدة 01203151804"],
  brandsub: ["bookbindery", "مجلدة كتب"],
  brandname: ["تجليد", "تجليد"],
  navorder: ["Order", "الأوردر"], navledger: ["Ledger", "الدفتر"], navguide: ["Guide", "دليل"],
  kicker: ["pages · signatures · cover", "ورق · ملازم · غلاف"],
  h1: ["Sixteen pages to a signature, then the cover.", "ستاشر ورقة في الملزمة، وبعدها الغلاف."],
  lead: ["Write the page count and the block is sewn into signatures of sixteen. Pick the size and the cover, add foil lettering if you want it, and the price is worked out before you write the order.",
         "اكتب عدد الورق والبلوك بيتخيط ملازم كل واحدة ستاشر ورقة. اختار المقاس والغلاف، وزود حروف مذهبة لو عايز، والسعر بيتحسب قبل ما تكتب الأوردر."],
  sample: ["Sample bindery: the covers, the prices and the orders are demo records kept in this browser. Nothing is bound or charged and 01203151804 is a contact number only.",
           "مجلدة نموذجية: الأغلفة والأسعار والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتجليد أو بتتحاسب فعلاً و01203151804 رقم للتواصل بس."],
  orderH: ["The bench", "الترابيزة"],
  fPages: ["Pages", "الورق"], fSize: ["Size", "المقاس"], fCover: ["Cover", "الغلاف"], fFoil: ["Foil lettering", "حروف مذهبة"],
  sigH: ["Signatures", "الملازم"],
  blockH: ["Block", "البلوك"], coverH: ["Cover", "الغلاف"], foilH: ["Foil", "التذهيب"], totalH: ["Total", "الإجمالي"],
  save: ["Write the order", "اكتب الأوردر"],
  ledgerH: ["Orders", "الأوردرات"],
  none: ["No order written yet.", "مفيش أوردر مكتوب لسه."],
  thref: ["Reference", "الرقم"], thpages: ["Pages", "الورق"], thcover: ["Cover", "الغلاف"], thtotal: ["Total", "الإجمالي"],
  errPages: ["Pages must be a whole number from 1 to 960.", "الورق لازم يكون رقم صحيح من ١ لـ ٩٦٠."],
  ready: ["Ready on", "جاهز يوم"],
  footguide: ["How to use TAJLEED (PDF)", "طريقة استخدام تجليد (PDF)"],
  fnote: ["Sample bindery: the covers, the prices and the orders are demo records kept in this browser. Nothing is bound or charged and 01203151804 is a contact number only.",
          "مجلدة نموذجية: الأغلفة والأسعار والأوردرات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتجليد أو بتتحاسب فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("tajleed.lang") || "en";
const KEY = "tajleed.orders.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const orders = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
let form = (() => {
  try { const s = JSON.parse(localStorage.getItem("tajleed.form")) || {}; return { pages: Number(s.pages) || 0, size: s.size || "s1", cover: s.cover || "c1", foil: !!s.foil }; }
  catch (e) { return { pages: 0, size: "s1", cover: "c1", foil: false }; }
})();
const sizeOf = (id) => SIZES.find((x) => x.id === id) || SIZES[0];
const coverOf = (id) => COVERS.find((x) => x.id === id) || COVERS[0];
const signatures = () => (form.pages > 0 ? Math.ceil(form.pages / SHOP.perSignature) : 0);
const blockPrice = () => signatures() * sizeOf(form.size).base;
const coverPrice = () => coverOf(form.cover).price;
const foilPrice = () => (form.foil ? SHOP.foil : 0);
const total = () => blockPrice() + coverPrice() + foilPrice();
const store = () => localStorage.setItem("tajleed.form", JSON.stringify(form));
const dayName = (d) => (lang === "ar" ? ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"][d.getDay()] : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()]);
const readyDate = () => { const d = new Date(); d.setDate(d.getDate() + SHOP.days); return d; };

function orderPage() {
  const last = orders().slice(-1)[0];
  const bars = signatures();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("orderH")}</h2>
  <div class="bench">
    <div class="row"><label for="pages">${t("fPages")}</label><input id="pages" type="text" inputmode="numeric" autocomplete="off" value="${form.pages ? FMT.digits(String(form.pages), lang) : ""}"></div>
    <div class="row"><span class="lb">${t("fSize")}</span><div class="swatches">${SIZES.map((x) => `<button type="button" class="sw${form.size === x.id ? " on" : ""}" data-size="${x.id}">${esc(L(x))}<span class="pr">${money(x.base)}</span></button>`).join("")}</div></div>
    <div class="row"><span class="lb">${t("fCover")}</span><div class="swatches">${COVERS.map((x) => `<button type="button" class="sw${form.cover === x.id ? " on" : ""}" data-cover="${x.id}">${esc(L(x))}<span class="pr">${money(x.price)}</span></button>`).join("")}</div></div>
    <div class="row"><label class="chk"><input id="foil" type="checkbox"${form.foil ? " checked" : ""}><span>${t("fFoil")}<span class="pr">+${money(SHOP.foil)}</span></span></label></div>
  </div>
  <h2>${t("sigH")} <span class="count" data-sig>${bars ? FMT.int(bars, lang) : "—"}</span></h2>
  <div class="stack" data-stack>${Array.from({ length: Math.min(bars, 24) }).map((_, i) => `<i class="sig" style="--i:${i}"></i>`).join("")}</div>
  <dl class="price">
    <div><dt>${t("blockH")}</dt><dd data-block>${blockPrice() ? money(blockPrice()) : "—"}</dd></div>
    <div><dt>${t("coverH")}</dt><dd data-coverp>${money(coverPrice())}</dd></div>
    <div><dt>${t("foilH")}</dt><dd data-foilp>${form.pages >= 1 ? money(foilPrice()) : "—"}</dd></div>
    <div class="tot"><dt>${t("totalH")}</dt><dd data-total>${form.pages >= 1 ? money(total()) : "—"}</dd></div>
  </dl>
  <div class="err" id="e_order"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${t("totalH")} ${money(last.total)} · <bdi>${FMT.int(last.pages, lang)}</bdi> · ${t("ready")} ${dayName(new Date(last.ready))}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function ledgerPage() {
  const all = orders().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("ledgerH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="ledger"><thead><tr><th>${t("thref")}</th><th>${t("thpages")}</th><th>${t("thcover")}</th><th>${t("thtotal")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref">${esc(x.ref)}</td><td>${FMT.int(x.pages, lang)}</td><td>${esc(coverLabel(x.cover))}</td><td>${money(x.total)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}
/* The order stores the cover id; the label is resolved here, in the language of the moment. */
function coverLabel(id) { const c = COVERS.find((x) => x.id === id); return c ? L(c) : id; }

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navorder", "navledger", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/ledger") { el.innerHTML = ledgerPage(); document.getElementById("navledger").classList.add("on"); }
  else { el.innerHTML = orderPage(); document.getElementById("navorder").classList.add("on"); }
  bind();
}

function refresh(changed) {
  const dp = document.querySelector("[data-block]"), dc = document.querySelector("[data-coverp]"), df = document.querySelector("[data-foilp]"), dt = document.querySelector("[data-total]");
  if (dp) dp.textContent = blockPrice() ? money(blockPrice()) : "—";
  if (dc) dc.textContent = money(coverPrice());
  if (df) df.textContent = form.pages >= 1 ? money(foilPrice()) : "—";
  if (dt) dt.textContent = form.pages >= 1 ? money(total()) : "—";
  const sg = document.querySelector("[data-sig]"); if (sg) sg.textContent = signatures() ? FMT.int(signatures(), lang) : "—";
  const stack = document.querySelector("[data-stack]");
  if (stack) {
    const want = Math.min(signatures(), 24);
    const have = stack.querySelectorAll(".sig").length;
    if (want !== have) {
      stack.innerHTML = Array.from({ length: want }).map((_, i) => `<i class="sig" style="--i:${i}"></i>`).join("");
      if (changed === "pages" && want > have) { const lastBar = stack.lastElementChild; if (lastBar) lastBar.classList.add("slide"); }
    }
  }
  store();
}

function bind() {
  const pg = document.getElementById("pages");
  if (pg) pg.addEventListener("input", () => {
    const raw = pg.value.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim();
    form.pages = raw === "" ? 0 : Number(raw);
    refresh("pages");
  });
  document.querySelectorAll("[data-size]").forEach((b) => b.addEventListener("click", () => { form.size = b.dataset.size; render(); }));
  document.querySelectorAll("[data-cover]").forEach((b) => b.addEventListener("click", () => { form.cover = b.dataset.cover; render(); }));
  const f = document.getElementById("foil");
  if (f) f.addEventListener("change", () => { form.foil = f.checked; refresh(); });
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_order");
    const p = form.pages;
    if (!Number.isFinite(p) || p < 1 || p > SHOP.maxPages || Math.floor(p) !== p) { e.textContent = t("errPages"); return; }
    e.textContent = "";
    const all = orders();
    const ref = SHOP.ref + "-26-" + String(all.length + 1).padStart(4, "0");
    all.push({ ref, pages: p, signatures: signatures(), size: form.size, cover: form.cover, foil: form.foil, total: total(), ready: readyDate().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("tajleed.lang", lang); render(); });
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
