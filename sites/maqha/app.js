/* MAQHA front-end. The order and the sent slips stay in this browser. */
const UI = {
  stripcontact:["Counter 01203151804","الكاونتر 01203151804"],
  brandsub:["coffee cart","عربية قهوة"],
  brandname:["قهوة على الرصيف","قهوة على الرصيف"],
  navmenu:["Menu","المنيو"],
  navorder:["Order","الطلب"],
  navguide:["Guide","دليل"],
  kicker:["menu · chalk · one cart","منيو · طباشير · عربية واحدة"],
  h1:["Nine things, written up in chalk.","تسع حاجات، مكتوبة بالطباشير."],
  lead:["Everything on the cart is on this board: nine drinks and sweets, the price of each, and one special that changes with the day. Pick what you want and the slip adds it up before you send it.",
        "كل حاجة على العربية على اللوحة دي: تسع مشروبات وحلويات، وسعر كل واحدة، وواحدة مميزة بتتغير مع اليوم. اختار اللي عايزه والفاتورة بتجمعهم قبل ما تبعت."],
  sample:["Sample cart: the menu, the prices and the orders are demo records kept in this browser. Nothing is charged and 01203151804 is a contact number only.",
          "عربية نموذجية: المنيو والأسعار والطلبات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتحاسب و01203151804 رقم للتواصل بس."],
  todayH:["Today","النهاردة"],
  todayTag:["Special","مميز النهاردة"],
  menuH:["The board","اللوحة"],
  allCats:["Everything","كل حاجة"],
  add:["Add","ضيف"],
  added:["Added","اتضاف"],
  slipH:["The slip","الفاتورة"],
  slipEmpty:["Nothing on the slip yet. Add something from the board.","مفيش حاجة في الفاتورة لسه. ضيف حاجة من اللوحة."],
  total:["Total","الإجمالي"],
  clear:["Clear the slip","فضّي الفاتورة"],
  sendH:["Send the order","ابعت الطلب"],
  fName:["Your name","اسمك"],
  fPhone:["Phone","التليفون"],
  fTime:["Collection time","وقت الاستلام"],
  phName:["Ahmed Essam","احمد عصام"],
  phPhone:["01xxxxxxxxx","مثال: ٠١٢٠٣١٥١٨٠٤"],
  phTime:["hh:mm","ساعة:دقيقة"],
  eName:["Write your name, at least 3 letters.","اكتب اسمك، ٣ حروف على الأقل."],
  ePhone:["Write 11 digits starting 01.","اكتب ١١ رقم يبدأوا بـ <span class=\"num\">01</span>."],
  eTime:["Write the time as hh:mm.","اكتب الوقت كده: ساعة:دقيقة."],
  eSlip:["Add something to the slip first.","ضيف حاجة للفاتورة الأول."],
  doneH:["Order taken","الطلب اتاخد"],
  doneP:["The number is below. It stays in this browser with the rest of your orders.","الرقم تحت. بيفضل في المتصفح ده مع باقي طلباتك."],
  ordersH:["Your orders","طلباتك"],
  ordersP:["Every order you sent in this browser, newest first.","كل طلب بعتته في المتصفح ده، الأحدث الأول."],
  ordersNone:["No orders yet.","مفيش طلبات لسه."],
  hoursH:["The cart","العربية"],
  tagHot:["hot","سخن"],
  tagIce:["ice","تلج"],
  tagMilk:["milk","لبن"],
  tagNuts:["nuts","مكسرات"],
  tagVegan:["vegan","نباتي"],
  footguide:["How to use MAQHA (PDF)","طريقة استخدام قهوة على الرصيف (PDF)"],
  fnote:["Sample cart: the menu, the prices and the orders are demo records kept in this browser. Nothing is charged and 01203151804 is a contact number only.",
         "عربية نموذجية: المنيو والأسعار والطلبات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتحاسب و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("maqha.lang") || "en";
let cat = "";
let slip = {};
let lastRef = "";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => FMT.num(n, lang);
const item = (id) => MENU.find((x) => x.id === id);
const money = (n) => (lang === "ar" ? num(n) + " " + CART.currency.ar : num(n) + " " + CART.currency.en);
const dayIndex = () => new Date().getDay();
const special = () => item(SPECIALS[dayIndex()]);
const total = () => Object.keys(slip).reduce((s, id) => s + item(id).price * slip[id], 0);
const count = () => Object.keys(slip).reduce((s, id) => s + slip[id], 0);
const ORD = "maqha.orders.v1";
const orders = () => { try { return JSON.parse(localStorage.getItem(ORD)) || []; } catch (e) { return []; } };

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navmenu","navorder","navguide","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function tagWord(x) { return x === "hot" ? t("tagHot") : x === "ice" ? t("tagIce") : x === "milk" ? t("tagMilk") : x === "nuts" ? t("tagNuts") : t("tagVegan"); }
function row(x) {
  return `<li class="item">
    <span class="nm">${esc(L(x.name))}</span>
    <span class="pr">${esc(money(x.price))}</span>
    <span class="add"><button class="btn" data-add="${x.id}" type="button">${slip[x.id] ? `${t("added")} · ${num(slip[x.id])}` : t("add")}</button></span>
    <span class="ds">${esc(L(x.desc))}</span>
    <span class="tags">${x.tags.map((g) => `<span>${esc(tagWord(g))}</span>`).join("")}</span>
  </li>`;
}
function menuPage() {
  const sp = special();
  const list = MENU.filter((x) => !cat || x.cat === cat);
  const hours = `${CART.open} – ${CART.close}`;
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <h2>${t("todayH")}</h2>
    <div class="today">
      <div class="day">${esc(L(WEEK[dayIndex()]))} · ${esc(t("todayTag"))}</div>
      <div class="what">${esc(L(sp.name))}</div>
      <div class="price">${esc(money(sp.price))}</div>
    </div>
    <h2>${t("menuH")}</h2>
    <div class="cats"><button class="cat${cat === "" ? " on" : ""}" data-cat="" type="button">${t("allCats")}</button>${CATS.map((c) => `<button class="cat${cat === c.id ? " on" : ""}" data-cat="${c.id}" type="button">${esc(L(c.name))}</button>`).join("")}</div>
    <ul class="items">${list.map(row).join("")}</ul>
    <p class="note">${t("hoursH")}: <bdi>${hours}</bdi></p>`;
}
function slipBlock() {
  const ids = Object.keys(slip);
  if (!ids.length) return `<div class="empty">${t("slipEmpty")}</div>`;
  return `<div class="slip">${ids.map((id) => `<div class="row"><span>${esc(L(item(id).name))} × <bdi>${num(slip[id])}</bdi></span><b>${esc(money(item(id).price * slip[id]))}</b></div>`).join("")}
    <div class="tot"><span>${t("total")}</span><span>${esc(money(total()))}</span></div></div>`;
}
function orderPage() {
  const l = orders();
  return `<p class="kicker">${t("navorder")}</p>
    <h1>${t("slipH")}</h1>
    ${slipBlock()}
    <h2>${t("sendH")}</h2>
    <form id="of" novalidate><div class="form">
      <div class="f"><label for="oname">${t("fName")}</label><input id="oname" placeholder="${t("phName")}"><div class="err" id="e_oname"></div></div>
      <div class="f"><label for="ophone">${t("fPhone")}</label><input id="ophone" inputmode="numeric" placeholder="${t("phPhone")}"><div class="err" id="e_ophone"></div></div>
      <div class="f"><label for="otime">${t("fTime")}</label><input id="otime" inputmode="numeric" placeholder="${t("phTime")}"><div class="err" id="e_otime"></div></div>
    </div><div class="act" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button class="btn y" type="submit">${t("sendH")}</button><button class="btn" id="clear" type="button">${t("clear")}</button></div></form>
    ${lastRef ? `<div class="out"><div class="ref">${esc(lastRef)}</div><p class="note" style="margin:8px 0 0">${t("doneP")}</p></div>` : ""}
    <h2>${t("ordersH")}</h2>
    <p class="note">${t("ordersP")}</p>
    ${l.length ? `<div class="slip">${l.slice().reverse().map((o) => `<div class="row"><span><b>${esc(o.ref)}</b> · ${esc(o.name)} · <bdi>${esc(o.phone)}</bdi> · <bdi>${esc(o.time)}</bdi></span><b>${esc(money(o.total))}</b></div>`).join("")}</div>` : `<div class="empty">${t("ordersNone")}</div>`}`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/order") { el.innerHTML = orderPage(); document.getElementById("navorder").classList.add("on"); }
  else { el.innerHTML = menuPage(); document.getElementById("navmenu").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => { cat = b.dataset.cat; render(); }));
  document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.add; slip[id] = (slip[id] || 0) + 1; lastRef = ""; render();
  }));
  const cl = document.getElementById("clear");
  if (cl) cl.addEventListener("click", () => { slip = {}; lastRef = ""; render(); });
  const f = document.getElementById("of");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("oname").value.trim();
    const phone = document.getElementById("ophone").value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).trim();
    const time = document.getElementById("otime").value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).trim();
    const errs = {};
    if (name.length < 3) errs.oname = t("eName");
    if (!/^01[0125][0-9]{8}$/.test(phone)) errs.ophone = t("ePhone");
    const tm = time.match(/^([0-9]{1,2}):([0-9]{2})$/);
    const okTime = tm && Number(tm[1]) >= Number(CART.open.slice(0, 2)) && (Number(tm[1]) * 60 + Number(tm[2])) <= (Number(CART.lastOrder.slice(0, 2)) * 60 + Number(CART.lastOrder.slice(3)));
    if (!tm) errs.otime = t("eTime");
    else if (!okTime) errs.otime = lang === "ar"
      ? `العربية بتاخد الطلبات من ${CART.open} لـ${CART.lastOrder}، وآخر طلب ${CART.lastOrder}.`
      : `The cart takes orders from ${CART.open} to ${CART.lastOrder}, and the last order is ${CART.lastOrder}.`;
    ["oname","ophone","otime"].forEach((k) => { const el = document.getElementById("e_" + k); if (el) el.innerHTML = errs[k] || ""; });
    if (!Object.keys(slip).length) { document.getElementById("e_otime").textContent = document.getElementById("e_otime").textContent || t("eSlip"); }
    if (Object.keys(errs).length || !Object.keys(slip).length) return;
    const l = orders();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "MQH-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, name, phone, time, total: total(), items: Object.keys(slip).map((id) => ({ id, q: slip[id] })), at: new Date().toISOString() });
    localStorage.setItem(ORD, JSON.stringify(l));
    lastRef = ref; slip = {}; render();
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("maqha.lang", lang); render();
});
window.addEventListener("hashchange", render);
render();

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
