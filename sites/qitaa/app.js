/* QITAA front-end. Parts list and requests stay in this browser. */
const UI = {
  stripcontact:["Parts desk 01203151804","مكتب القطع 01203151804"],
  brandsub:["scooter parts, drawn apart","قطع غيار بالسكتش"],
  brandname:["قطع غيار بالسكتش","قطع غيار بالسكتش"],
  navdraw:["Drawing","الرسمة"],
  navlist:["Parts list","لستة القطع"],
  navhelp:["Notes","ملاحظات"],
  navguide:["Guide","دليل"],
  kicker:["exploded view · 14 callouts · one drawing per model","رسمة مفكوكة · ١٤ رقم · رسمة لكل موديل"],
  h1:["Find the part on the drawing.","لاقي القطعة على الرسمة."],
  lead:["Every part has a number on the exploded view. Tap a number to read its name, code, price and stock, then add it to a parts list and send the list to the desk. The drawing is the catalogue: nothing is buried in a menu.",
        "كل قطعة ليها رقم على الرسمة المفكوكة. دوس على الرقم تقرا اسمها وكودها وسعرها والمتوفر منها، وبعدها ضيفها للستة وابعت اللستة للمكتب. الرسمة هي الكتالوج: مفيش حاجة مدفونة في قايمة."],
  sample:["Sample catalogue: parts, prices and stock are demo records kept in this browser. Nothing is ordered or shipped and 01203151804 is a contact number only.",
          "كتالوج نموذجي: القطع والأسعار والمتوفر سجلات تجريبية في المتصفح ده. مفيش طلب ومفيش شحن و01203151804 رقم للتواصل بس."],
  legend:["Tap a number on the drawing","دوس على رقم على الرسمة"],
  pickPrompt:["No part picked yet. Tap a number on the drawing, or use the list under it.",
              "مفيش قطعة مختارة لسه. دوس على رقم على الرسمة، أو استخدم اللستة اللي تحتها."],
  fCode:["Code","الكود"],
  fPrice:["Price","السعر"],
  fStock:["In stock","المتوفر"],
  fModels:["Fits","بيركب على"],
  fNote:["Note","ملاحظة"],
  addToList:["Add to the parts list","ضيف للستة"],
  inList:["In the list","في اللستة"],
  groupsAll:["All groups","كل الأقسام"],
  tableH:["Parts, in number order","القطع بترتيب الأرقام"],
  colNo:["#","#"],
  colName:["Part","القطعة"],
  colCode:["Code","الكود"],
  colPrice:["Price","السعر"],
  colStock:["Stock","المتوفر"],
  colAdd:["",""],
  add:["Add","ضيف"],
  low:["Low","قليل"],
  out:["Out","خلص"],
  listH:["Parts list","لستة القطع"],
  listEmpty:["The list is empty. Pick a part from the drawing or the table.","اللستة فاضية. اختار قطعة من الرسمة أو الجدول."],
  colQty:["Qty","الكمية"],
  colSum:["Line","الإجمالي"],
  total:["Total","الإجمالي"],
  clear:["Empty the list","فضّي اللستة"],
  send:["Send the request","ابعت الطلب"],
  reqH:["Send the list to the desk","ابعت اللستة للمكتب"],
  fName:["Your name","اسمك"],
  fPhone:["Phone","التليفون"],
  fModel:["Your model","موديلك"],
  fReqNote:["Note for the desk","ملاحظة للمكتب"],
  phName:["Ahmed Essam","احمد عصام"],
  phPhone:["01xxxxxxxxx","مثال: ٠١٢٠٣١٥١٨٠٤"],
  phNote:["Needed before Thursday","محتاجها قبل الخميس"],
  pick2:["Choose…","اختار…"],
  eName:["Write your name, at least 3 letters.","اكتب اسمك، ٣ حروف على الأقل."],
  ePhone:["Write 11 digits starting 01.","اكتب ١١ رقم يبدأوا بـ 01."],
  eModel:["Pick your model.","اختار موديلك."],
  eList:["The list is empty. Add a part first.","اللستة فاضية. ضيف قطعة الأول."],
  eQty:["Quantity must be between 1 and 9.","الكمية لازم تكون من ١ لـ ٩."],
  doneH:["Request logged","الطلب اتسجل"],
  doneP:["Give this reference to the desk. It is kept in this browser with the list.","ادي الرقم ده للمكتب. بيتحفظ في المتصفح ده مع اللستة."],
  ref:["Reference","الرقم"],
  again:["Start another list","ابدأ لستة تانية"],
  helpH:["Notes","ملاحظات"],
  helpP:["How the drawing works, and what happens to a request.","الرسمة بتشتغل إزاي، والطلب بيحصل فيه إيه."],
  faq1:["Why is the part on a drawing?","ليه القطعة على رسمة؟"],
  faq1a:["A part is easier to find when you see where it sits. Every number on the drawing is the same number in the table under it, so the two always agree.",
         "القطعة أسهل لما تشوف مكانها. كل رقم على الرسمة هو نفسه في الجدول اللي تحتها، فالاتنين عمرهم ما يختلفوا."],
  faq2:["What does stock mean here?","المتوفر معناه إيه هنا؟"],
  faq2a:["It is a demo figure kept in this browser. Low means five or fewer, Out means none. Nothing is reserved and nothing is held for you.",
         "رقم تجريبي في المتصفح ده. قليل يعني خمسة أو أقل، وخلص يعني مفيش. مفيش حجز ومفيش حاجة بتتحفظ لك."],
  faq3:["What happens when I send the list?","لما ابعت اللستة بيحصل إيه؟"],
  faq3a:["A request is saved in this browser with a reference of its own, the parts, the quantities and the total. Nothing is sent anywhere and no money is taken.",
         "الطلب بيتحفظ في المتصفح ده برقم خاص بيه والقطع والكميات والإجمالي. مفيش حاجة بتتبعت لحتة ومفيش فلوس بتتحصل."],
  faq4:["Can I order a part that is out of stock?","أقدر أطلب قطعة خلصت؟"],
  faq4a:["Yes. The request still saves and the desk sees the line; the stock figure is only a demo note.",
         "أيوه. الطلب بيتحفظ برضه والمكتب بيشوف السطر؛ ورقم المتوفر ملاحظة تجريبية بس."],
  faq5:["Where does my list live?","لستتي عايشة فين؟"],
  faq5a:["In this browser only. Clearing site data deletes the list and every request. There is no account and no server.",
         "في المتصفح ده بس. لو مسحت بيانات الموقع اللستة وكل الطلبات بتروح. مفيش حساب ومفيش سيرفر."],
  fnote:["Sample catalogue: parts, prices and stock are demo records kept in this browser. Nothing is ordered or shipped and 01203151804 is a contact number only.",
         "كتالوج نموذجي: القطع والأسعار والمتوفر سجلات تجريبية في المتصفح ده. مفيش طلب ومفيش شحن و01203151804 رقم للتواصل بس."],
  footguide:["How to use QITAA (PDF)","طريقة استخدام قطعة (PDF)"]
};
let lang = localStorage.getItem("qitaa.lang") || "en";
let group = "all", sel = null;
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const money = (n) => Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB");
const num = (n) => Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB");
const part = (id) => PARTS.find((p) => p.id === id);
const groupName = (id) => { const g = GROUPS.find((x) => x.id === id); return g ? L(g) : id; };
const KEY = "qitaa.list.v1", KEYREQ = "qitaa.req.v1";
const basket = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const saveBasket = (l) => localStorage.setItem(KEY, JSON.stringify(l));
const reqs = () => { try { return JSON.parse(localStorage.getItem(KEYREQ)) || []; } catch (e) { return []; } };
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navdraw","navlist","navhelp","navguide","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function drawSVG() {
  const s = 'stroke="#23282D" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const thin = 'stroke="#23282D" stroke-width="1.6" fill="none" stroke-linecap="round"';
  const body = `
    <circle cx="212" cy="380" r="66" ${s}/><circle cx="212" cy="380" r="12" ${s}/>
    <circle cx="688" cy="380" r="66" ${s}/><circle cx="688" cy="380" r="12" ${s}/>
    <path d="M300 330 L455 330" ${s}/>
    <path d="M455 330 L470 286" ${s}/>
    <path d="M470 286 L520 268" ${s}/>
    <path d="M520 268 L620 268" ${s}/>
    <path d="M620 268 L688 380" ${s}/>
    <path d="M620 268 L660 250" ${s}/>
    <path d="M660 250 L700 226" ${s}/>
    <path d="M700 226 L742 236" ${s}/>
    <path d="M742 236 L756 214" ${s}/>
    <path d="M726 200 L776 220" ${s}/>
    <path d="M660 268 C660 224 700 210 742 214" ${thin}/>
    <path d="M560 268 C560 232 600 218 640 220" ${s}/>
    <rect x="380" y="238" width="170" height="22" rx="11" ${s}/>
    <path d="M300 330 L296 268 L360 250" ${s}/>
    <rect x="140" y="238" width="118" height="62" rx="6" ${s}/>
    <path d="M150 268 L250 268M150 292 L250 292" ${thin}/>
    <path d="M258 300 L300 330" ${s}/>
    <path d="M258 268 L296 268" ${s}/>
    <path d="M470 330 L520 330 L540 268" ${thin}/>
    <path d="M212 314 L212 300 M688 314 L688 300" ${thin}/>`;
  const hot = PARTS.map((p) => {
    const dim = group !== "all" && p.g !== group ? " dim" : "";
    const on = sel === p.id ? " on" : "";
    return `<g class="hot${dim}${on}" data-part="${p.id}" tabindex="0" role="button" aria-label="${esc(L(p))}">
      <circle cx="${p.x}" cy="${p.y}" r="15"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle">${p.n}</text></g>`;
  }).join("");
  return `<svg viewBox="0 0 900 500" role="img" aria-label="${t("tableH")}">${body}${hot}</svg>`;
}
function panel() {
  if (!sel) return `<div class="panel"><p class="empty">${t("pickPrompt")}</p></div>`;
  const p = part(sel);
  const stock = p.stock === 0 ? `<span class="tag low">${t("out")}</span>` : p.stock <= 5 ? `<span class="tag low">${t("low")} · ${num(p.stock)}</span>` : `<span class="tag">${num(p.stock)}</span>`;
  return `<div class="panel">
    <div class="no">${num(p.n)}</div>
    <div class="nm">${esc(L(p))}</div>
    <div class="code">${esc(p.code)} · ${esc(groupName(p.g))}</div>
    <dl>
      <dt>${t("fPrice")}</dt><dd><bdi>${money(p.price)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></dd>
      <dt>${t("fStock")}</dt><dd>${stock}</dd>
      <dt>${t("fModels")}</dt><dd>${esc(p.models.join(", "))}</dd>
      <dt>${t("fNote")}</dt><dd>${esc(L(p.note))}</dd>
    </dl>
    <div class="btnrow"><button class="btn" data-add="${p.id}" type="button">${t("addToList")}</button></div>
  </div>`;
}
function table() {
  const rows = PARTS.filter((p) => group === "all" || p.g === group).map((p) => `<tr>
    <td data-label="${t("colNo")}"><b>${num(p.n)}</b></td>
    <td data-label="${t("colName")}">${esc(L(p))}</td>
    <td data-label="${t("colCode")}" class="num">${esc(p.code)}</td>
    <td data-label="${t("colPrice")}" class="num"><bdi>${money(p.price)}</bdi></td>
    <td data-label="${t("colStock")}">${p.stock === 0 ? t("out") : num(p.stock)}</td>
    <td data-label="" class="acts"><button class="pick" data-add="${p.id}" type="button">${t("add")}</button></td>
  </tr>`).join("");
  return `<div class="tw" style="overflow-x:auto"><table class="parts"><thead><tr>
    <th>${t("colNo")}</th><th>${t("colName")}</th><th>${t("colCode")}</th><th>${t("colPrice")}</th><th>${t("colStock")}</th><th></th>
  </tr></thead><tbody>${rows}</tbody></table></div>`;
}
function listBlock() {
  const l = basket();
  if (!l.length) return `<div class="basket"><h2>${t("listH")}</h2><p class="note">${t("listEmpty")}</p></div>`;
  const rows = l.map((x) => {
    const p = part(x.id);
    return `<tr>
      <td>${num(p.n)} · ${esc(L(p))}<div class="code">${esc(p.code)}</div></td>
      <td><div class="qty"><button data-dec="${p.id}" type="button">−</button><span>${num(x.q)}</span><button data-inc="${p.id}" type="button">+</button></div></td>
      <td class="num"><bdi>${money(p.price * x.q)}</bdi></td>
      <td><button class="pick" data-del="${p.id}" type="button">×</button></td>
    </tr>`;
  }).join("");
  const total = l.reduce((a, x) => a + part(x.id).price * x.q, 0);
  return `<div class="basket"><h2>${t("listH")}</h2>
    <table><tbody>${rows}</tbody><tfoot><tr><td colspan="2">${t("total")}</td><td class="num"><bdi>${money(total)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></td><td></td></tr></tfoot></table>
    <div class="btnrow"><button class="btn ghost" data-clear="1" type="button">${t("clear")}</button><button class="btn" data-send="1" type="button">${t("send")}</button></div></div>`;
}
function requestForm() {
  const l = basket();
  if (!l.length) return "";
  const models = `<option value="">${t("pick2")}</option>` + MODELS.map((m) => `<option value="${m}">${esc(m)}</option>`).join("");
  return `<div class="basket" id="reqbox"><h2>${t("reqH")}</h2>
    <form id="rq" novalidate>
      <div class="form">
        <div class="f"><label for="rname">${t("fName")}</label><input id="rname" placeholder="${t("phName")}" autocomplete="name"><div class="err" id="e_rname"></div></div>
        <div class="f"><label for="rphone">${t("fPhone")}</label><input id="rphone" inputmode="numeric" placeholder="${t("phPhone")}" autocomplete="tel"><div class="err" id="e_rphone"></div></div>
        <div class="f"><label for="rmodel">${t("fModel")}</label><select id="rmodel">${models}</select><div class="err" id="e_rmodel"></div></div>
        <div class="f"><label for="rnote">${t("fReqNote")}</label><input id="rnote" placeholder="${t("phNote")}"><div class="err" id="e_rnote"></div></div>
      </div>
      <div class="btnrow"><button class="btn" type="submit">${t("send")}</button></div>
    </form></div>`;
}
function page() {
  const groups = `<button class="gbtn${group === "all" ? " on" : ""}" data-group="all" type="button">${t("groupsAll")}</button>` +
    GROUPS.map((g) => `<button class="gbtn${group === g.id ? " on" : ""}" data-group="${g.id}" type="button">${esc(L(g))}</button>`).join("");
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <div class="groups">${groups}</div>
    <div class="stage">
      <div><div class="draw">${drawSVG()}</div><p class="legend">${t("legend")}</p></div>
      ${panel()}
    </div>
    <h2>${t("tableH")}</h2>
    ${table()}
    ${listBlock()}
    ${requestForm()}`;
}
function helpPage() {
  const q = [["faq1","faq1a"],["faq2","faq2a"],["faq3","faq3a"],["faq4","faq4a"],["faq5","faq5a"]];
  return `<p class="kicker">${t("navhelp")}</p><h1>${t("helpH")}</h1><p class="lead">${t("helpP")}</p>
    ${q.map(([a,b]) => `<details style="border-bottom:1px solid var(--hair);padding:10px 0"><summary style="cursor:pointer;font-weight:800">${t(a)}</summary><p style="margin-top:6px">${t(b)}</p></details>`).join("")}
    <div class="sample" style="margin-top:16px">${t("sample")}</div>`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  const el = document.getElementById("app");
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  if (h === "#/list") { el.innerHTML = listPage(); mark("navlist"); }
  else if (h === "#/help") { el.innerHTML = helpPage(); mark("navhelp"); }
  else { el.innerHTML = page(); mark("navdraw"); }
  bind();
}
function listPage() {
  const l = basket();
  const rows = l.length ? l.map((x) => {
    const p = part(x.id);
    return `<tr><td data-label="${t("colNo")}"><b>${num(p.n)}</b></td><td data-label="${t("colName")}">${esc(L(p))}</td>
      <td data-label="${t("colQty")}"><div class="qty"><button data-dec="${p.id}" type="button">−</button><span>${num(x.q)}</span><button data-inc="${p.id}" type="button">+</button></div></td>
      <td data-label="${t("colSum")}" class="num"><bdi>${money(p.price * x.q)}</bdi></td></tr>`;
  }).join("") : `<tr><td colspan="4">${t("listEmpty")}</td></tr>`;
  const total = l.reduce((a, x) => a + part(x.id).price * x.q, 0);
  return `<p class="kicker">${t("navlist")}</p><h1>${t("listH")}</h1>
    <div class="tw" style="overflow-x:auto"><table class="parts"><thead><tr><th>${t("colNo")}</th><th>${t("colName")}</th><th>${t("colQty")}</th><th>${t("colSum")}</th></tr></thead>
    <tbody>${rows}</tbody></table></div>
    <p class="note" style="margin-top:10px">${t("total")}: <bdi>${money(total)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></p>
    ${requestForm()}`;
}
function mark(id) { const a = document.getElementById(id); if (a) a.classList.add("on"); }
function bind() {
  document.querySelectorAll("[data-group]").forEach((b) => b.addEventListener("click", () => { group = b.dataset.group; render(); }));
  document.querySelectorAll(".hot").forEach((g) => {
    const pickIt = () => { sel = g.dataset.part; render(); };
    g.addEventListener("click", pickIt);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickIt(); } });
  });
  document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.add, l = basket(), hit = l.find((x) => x.id === id);
    if (hit) { if (hit.q < 9) hit.q++; } else l.push({ id, q: 1 });
    saveBasket(l); render();
  }));
  document.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => {
    const l = basket(), x = l.find((y) => y.id === b.dataset.inc); if (x && x.q < 9) x.q++; saveBasket(l); render();
  }));
  document.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => {
    let l = basket(); const x = l.find((y) => y.id === b.dataset.dec);
    if (x) { x.q--; if (x.q < 1) l = l.filter((y) => y.id !== b.dataset.dec); }
    saveBasket(l); render();
  }));
  document.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
    saveBasket(basket().filter((y) => y.id !== b.dataset.del)); render();
  }));
  const cl = document.querySelector("[data-clear]");
  if (cl) cl.addEventListener("click", () => { saveBasket([]); render(); });
  const sd = document.querySelector("[data-send]");
  if (sd) sd.addEventListener("click", () => { const f = document.getElementById("reqbox"); if (f) f.scrollIntoView({ block: "center" }); });
  const form = document.getElementById("rq");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rname").value.trim();
    const phone = document.getElementById("rphone").value.trim();
    const model = document.getElementById("rmodel").value;
    const note = document.getElementById("rnote").value.trim();
    const errs = {};
    if (name.length < 3) errs.rname = t("eName");
    if (!/^01[0125][0-9]{8}$/.test(phone)) errs.rphone = t("ePhone");
    if (!model) errs.rmodel = t("eModel");
    ["rname","rphone","rmodel","rnote"].forEach((k) => { document.getElementById("e_" + k).textContent = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    const l = basket();
    if (!l.length) return;
    const list = reqs();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "QTA-" + yy + "-" + String(list.length + 1).padStart(4, "0");
    list.push({ ref, name, phone, model, note, items: l, total: l.reduce((a, x) => a + part(x.id).price * x.q, 0), at: new Date().toISOString() });
    localStorage.setItem(KEYREQ, JSON.stringify(list));
    saveBasket([]);
    document.getElementById("app").innerHTML = `<p class="kicker">${t("ref")} ${esc(ref)}</p><h1>${t("doneH")}</h1><p class="lead">${t("doneP")}</p>
      <div class="done"><div class="ref">${esc(ref)}</div><p class="note" style="margin:8px 0 0">${t("total")}: <bdi>${money(list[list.length - 1].total)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></p></div>
      <div class="btnrow"><a class="btn" href="#/">${t("again")}</a></div>`;
    window.scrollTo(0, 0);
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("qitaa.lang", lang);
  render();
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
