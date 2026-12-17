/* MOUN — pantry shelf. Items stay in this browser. */
const CATS = [
  { id:"dry", en:"Dry goods", ar:"جاف" },
  { id:"fridge", en:"Fridge", ar:"التلاجة" },
  { id:"freezer", en:"Freezer", ar:"الفريزر" },
  { id:"clean", en:"Cleaning", ar:"منظفات" }
];
const UNITS = [
  { id:"pc", en:"pcs", ar:"قطعة" },
  { id:"kg", en:"kg", ar:"كجم" },
  { id:"l", en:"litre", ar:"لتر" }
];
const UI = {
  stripcontact:["01203151804","01203151804"],
  brandsub:["pantry shelf","رف المونة"],
  brandname:["مون","مون"],
  navguide:["Guide","دليل"],
  kicker:["shelf by shelf · what you have, what runs out","رف رف · اللي عندك واللي بيخلص"],
  h1:["Your pantry, priced and dated.","مونتك، بسعرها وميعادها."],
  lead:["Every shelf holds its items as shelf-edge labels: how much is left, what it cost, and when it goes off. Anything down to its last one drops onto the shopping list by itself, and an expiry dot turns amber then red before you find out the hard way.",
        "كل رف بيحمل حاجته على شكل ليبلات رف: الفاضل، وسعره، وامتى بيخلص. وأي حاجة وصلت لآخر واحدة بتنزل على لستة الشرا لوحدها، ونقطة الصلاحية بتبقى عسلي وبعدها حمرا قبل ما تعرف بالطريقة الوحشة."],
  statItemsL:["items on the shelves","حاجة على الأرفف"],
  statLowL:["running out","قربت تخلص"],
  statSoonL:["going off soon","قربت تبوظ"],
  statValueL:["shelf value","قيمة الرف"],
  searchPh:["Search the shelves…","ابحث في الأرفف…"],
  searchAria:["Search the shelves","ابحث في الأرفف"],
  addbtn:["Add an item","ضيف حاجة"],
  fName:["Item","الحاجة"],
  fNamePh:["Milk","لبن"],
  fCat:["Shelf","الرف"],
  fQty:["How many","كام"],
  fQtyPh:["2","٢"],
  fUnit:["Unit","الوحدة"],
  fPrice:["Price each","سعر الواحدة"],
  fPricePh:["32","٣٢"],
  fExp:["Goes off on","بيخلص في"],
  fExpPh:["dd/mm/yyyy","يوم/شهر/سنة"],
  submit:["Put it on the shelf","حطها على الرف"],
  cancel:["Cancel","إلغاء"],
  eName:["Write the item, at least 2 letters.","اكتب الحاجة، حرفين على الأقل."],
  eCat:["Pick a shelf.","اختار رف."],
  eQty:["Write a number from 0.5 to 99.","اكتب رقم من ٠٫٥ لـ ٩٩."],
  eUnit:["Pick a unit.","اختار وحدة."],
  ePrice:["Write the price, or 0 if it is free.","اكتب السعر، أو ٠ لو ببلاش."],
  eExp:["Write the date as day/month/year.","اكتب التاريخ يوم/شهر/سنة."],
  low:["Low","قليل"],
  plus:["Restock","زوّد"],
  minus:["Use one","استخدم"],
  del:["Delete","امسح"],
  expOk:["days left","يوم فاضل"],
  expToday:["goes off today","بيخلص النهاردة"],
  expPast:["days past","يوم عدّى"],
  expNone:["no date","من غير تاريخ"],
  empty:["No items on this shelf. Press Add an item.","مفيش حاجة على الرف ده. دوس ضيف حاجة."],
  noMatch:["Nothing on the shelves matches that search.","مفيش حاجة على الأرفف مطابقة للبحث."],
  listH:["Shopping list","لستة الشرا"],
  listP:["Anything down to its last one lands here by itself. Tick it off when it is bought.","أي حاجة وصلت لآخر واحدة بتنزل هنا لوحدها. علّم عليها لما تتشري."],
  whyLow:["running out","قربت تخلص"],
  whyAdded:["added by hand","اتضافت بإيدك"],
  listEmpty:["Nothing to buy yet.","مفيش حاجة تتشري لسه."],
  confirmDel:["Delete this item from the shelf?","تمسح الحاجة دي من الرف؟"],
  fnote:["Demo pantry: items, prices and dates are sample records kept in this browser. Nothing is bought or delivered and 01203151804 is a contact number only.",
         "مونة تجريبية: الحاجات والأسعار والتواريخ سجلات تجريبية في المتصفح ده. مفيش شرا ومفيش توصيل و01203151804 رقم للتواصل بس."],
  footguide:["How to use MOUN (PDF)","طريقة استخدام مون (PDF)"],
  catCount:["items","حاجة"],
  catCount1:["item","حاجة"]
};
let lang = localStorage.getItem("moun.lang") || "en";
let q = "";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { maximumFractionDigits: 2 });
const money = (n) => Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { maximumFractionDigits: 2 });
const catName = (id) => { const c = CATS.find((x) => x.id === id); return c ? L(c) : id; };
const unitName = (id) => { const u = UNITS.find((x) => x.id === id); return u ? L(u) : id; };
const ar2en = (v) => String(v).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/٫/g, ".");
const KEY = "moun.items.v1", KEYSHOP = "moun.shop.v1";
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());
const dmy = (v) => { const p = String(v).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(v); };
const parseDate = (v) => { const m = ar2en(v).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/); if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]); const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return "";
  return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0"); };
const daysTo = (iso) => { if (!iso) return null; const a = new Date(today() + "T00:00:00"), b = new Date(iso + "T00:00:00"); return Math.round((b - a) / 86400000); };
function seed() {
  const back = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
  const s = [
    { id:"i1", name:{ en:"Milk", ar:"لبن" }, cat:"fridge", qty:1, unit:"l", price:32, exp:back(3) },
    { id:"i2", name:{ en:"Eggs", ar:"بيض" }, cat:"fridge", qty:12, unit:"pc", price:4, exp:back(9) },
    { id:"i3", name:{ en:"Rice", ar:"رز" }, cat:"dry", qty:2, unit:"kg", price:38, exp:"" },
    { id:"i4", name:{ en:"Pasta", ar:"مكرونة" }, cat:"dry", qty:4, unit:"pc", price:14, exp:back(210) },
    { id:"i5", name:{ en:"Frozen peas", ar:"بسلة مجمدة" }, cat:"freezer", qty:1, unit:"pc", price:26, exp:back(120) },
    { id:"i6", name:{ en:"Dish soap", ar:"سايل مواعين" }, cat:"clean", qty:2, unit:"l", price:45, exp:"" }
  ];
  localStorage.setItem(KEY, JSON.stringify(s));
  localStorage.setItem(KEYSHOP, JSON.stringify([{ id:"i1", why:"low", done:false }]));
  return s;
}
const items = () => { try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) {} return seed(); };
let list = items();
const save = () => localStorage.setItem(KEY, JSON.stringify(list));
const shop = () => { try { return JSON.parse(localStorage.getItem(KEYSHOP)) || []; } catch (e) { return []; } };
const saveShop = (l) => localStorage.setItem(KEYSHOP, JSON.stringify(l));
const isLow = (it) => Number(it.qty) <= 1;
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navguide","kicker","h1","lead","statItemsL","statLowL","statSoonL","statValueL","listH","listP","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  const qEl = document.getElementById("q");
  qEl.placeholder = t("searchPh"); qEl.setAttribute("aria-label", t("searchAria"));
  document.getElementById("addtoggle").textContent = t("addbtn");
  document.getElementById("fcat").innerHTML = `<option value="">${t("fCat")}…</option>` + CATS.map((c) => `<option value="${c.id}">${esc(L(c))}</option>`).join("");
  document.getElementById("funit").innerHTML = `<option value="">${t("fUnit")}…</option>` + UNITS.map((u) => `<option value="${u.id}">${esc(L(u))}</option>`).join("");
  document.getElementById("fname").placeholder = t("fNamePh");
  document.getElementById("fqty").placeholder = t("fQtyPh");
  document.getElementById("fprice").placeholder = t("fPricePh");
  document.getElementById("fexp").placeholder = t("fExpPh");
  const lbl = document.querySelectorAll("#addform label");
  [t("fName"), t("fCat"), t("fQty"), t("fUnit"), t("fPrice"), t("fExp")].forEach((x, i) => { if (lbl[i]) lbl[i].textContent = x; });
  document.querySelector("#addform button[type=submit]").textContent = t("submit");
  document.getElementById("addcancel").textContent = t("cancel");
  document.getElementById("footcontact").textContent = "01203151804";
}
function expClass(it) {
  const d = daysTo(it.exp);
  if (d === null) return "none";
  if (d < 0) return "bad";
  if (d <= 7) return "soon";
  return "ok";
}
function expText(it) {
  const d = daysTo(it.exp);
  if (d === null) return t("expNone");
  if (d < 0) return num(-d) + " " + t("expPast");
  if (d === 0) return t("expToday");
  return num(d) + " " + t("expOk");
}
function render() {
  applyLang();
  document.getElementById("statItems").textContent = num(list.length);
  document.getElementById("statLow").textContent = num(list.filter(isLow).length);
  document.getElementById("statSoon").textContent = num(list.filter((i) => { const d = daysTo(i.exp); return d !== null && d <= 7; }).length);
  document.getElementById("statValue").textContent = money(list.reduce((a, i) => a + Number(i.price) * Number(i.qty), 0));
  const needle = q.trim().toLowerCase();
  const shelves = document.getElementById("shelves");
  const shown = list.filter((i) => !needle || L(i.name).toLowerCase().includes(needle) || catName(i.cat).toLowerCase().includes(needle));
  if (!list.length) { shelves.innerHTML = `<div class="empty">${t("empty")}</div>`; }
  else if (!shown.length) { shelves.innerHTML = `<div class="empty">${t("noMatch")}</div>`; }
  else {
    shelves.innerHTML = CATS.map((c) => {
      const rows = shown.filter((i) => i.cat === c.id);
      if (!rows.length) return "";
      return `<section class="shelf"><div class="railhead"><h3>${esc(L(c))}</h3><span>${num(rows.length)} ${t(rows.length === 1 ? "catCount1" : "catCount")}</span></div>
        <div class="rows">${rows.map((i) => `<div class="row" data-id="${i.id}">
          <div class="nm"><span class="dot ${expClass(i)}"></span>${esc(L(i.name))}${isLow(i) ? `<span class="lowtag">${t("low")}</span>` : ""}
            <small>${expText(i)}</small></div>
          <div class="qty"><button data-act="minus" type="button">−</button><b>${num(i.qty)}</b><button data-act="plus" type="button">+</button>
            <small>${esc(unitName(i.unit))}</small></div>
          <div class="price">${money(Number(i.price) * Number(i.qty))}<small>${money(i.price)} / ${esc(unitName(i.unit))}</small></div>
          <div class="acts"><button data-act="del" type="button">${t("del")}</button></div>
        </div>`).join("")}</div></section>`;
    }).join("");
  }
  const s = shop();
  const ul = document.getElementById("shop");
  if (!s.length) ul.innerHTML = `<li><span class="t">${t("listEmpty")}</span></li>`;
  else ul.innerHTML = s.map((x) => {
    const it = list.find((y) => y.id === x.id);
    const name = it ? L(it.name) : x.id;
    return `<li class="${x.done ? "done" : ""}" data-shop="${x.id}"><button class="tick" type="button"></button>
      <span class="t">${esc(name)}</span><span class="why">${x.why === "low" ? t("whyLow") : t("whyAdded")}</span></li>`;
  }).join("");
}
/* events */
document.getElementById("q").addEventListener("input", (e) => { q = e.target.value; render(); });
document.getElementById("addtoggle").addEventListener("click", () => {
  const f = document.getElementById("addform"); f.hidden = !f.hidden;
  if (!f.hidden) document.getElementById("fname").focus();
});
document.getElementById("addcancel").addEventListener("click", () => { document.getElementById("addform").hidden = true; clearErr(); });
function clearErr() { ["e_name","e_cat","e_qty","e_unit","e_price","e_exp"].forEach((id) => { document.getElementById(id).textContent = ""; }); }
document.getElementById("shelves").addEventListener("click", (e) => {
  const row = e.target.closest(".row"); if (!row) return;
  const b = e.target.closest("[data-act]"); if (!b) return;
  const it = list.find((x) => x.id === row.dataset.id); if (!it) return;
  const s = shop();
  if (b.dataset.act === "plus") { it.qty = Math.min(99, Number(it.qty) + 1); }
  if (b.dataset.act === "minus") {
    it.qty = Math.max(0, Number(it.qty) - 1);
    if (isLow(it) && !s.some((x) => x.id === it.id)) s.push({ id: it.id, why: "low", done: false });
    saveShop(s);
  }
  if (b.dataset.act === "del") { if (!confirm(t("confirmDel"))) return; list = list.filter((x) => x.id !== it.id); save(); saveShop(shop().filter((x) => x.id !== it.id)); render(); return; }
  save(); render();
});
document.getElementById("shop").addEventListener("click", (e) => {
  const li = e.target.closest("[data-shop]"); if (!li) return;
  const s = shop(); const x = s.find((y) => y.id === li.dataset.shop); if (!x) return;
  x.done = !x.done; saveShop(s); render();
});
document.getElementById("addform").addEventListener("submit", (e) => {
  e.preventDefault(); clearErr();
  const name = document.getElementById("fname").value.trim();
  const cat = document.getElementById("fcat").value;
  const qtyRaw = ar2en(document.getElementById("fqty").value).trim();
  const unit = document.getElementById("funit").value;
  const priceRaw = ar2en(document.getElementById("fprice").value).trim();
  const expRaw = document.getElementById("fexp").value;
  const qty = Number(qtyRaw), price = Number(priceRaw);
  const exp = expRaw.trim() ? parseDate(expRaw) : "";
  let bad = false;
  if (name.length < 2) { document.getElementById("e_name").textContent = t("eName"); bad = true; }
  if (!cat) { document.getElementById("e_cat").textContent = t("eCat"); bad = true; }
  if (!qtyRaw || isNaN(qty) || qty < 0.5 || qty > 99) { document.getElementById("e_qty").textContent = t("eQty"); bad = true; }
  if (!unit) { document.getElementById("e_unit").textContent = t("eUnit"); bad = true; }
  if (priceRaw === "" || isNaN(price) || price < 0) { document.getElementById("e_price").textContent = t("ePrice"); bad = true; }
  if (expRaw.trim() && !exp) { document.getElementById("e_exp").textContent = t("eExp"); bad = true; }
  if (bad) return;
  const id = "i" + Date.now();
  list.push({ id, name: { en: name, ar: name }, cat, qty, unit, price, exp });
  save();
  if (isLow({ qty })) { const s = shop(); if (!s.some((x) => x.id === id)) { s.push({ id, why: "low", done: false }); saveShop(s); } }
  document.getElementById("addform").reset();
  document.getElementById("addform").hidden = true;
  render();
});
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("moun.lang", lang);
  render();
});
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
        s = convert(s);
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
