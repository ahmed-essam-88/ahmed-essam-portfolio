/* TILL front-end. Counts and slips stay in this browser. */
const TILL = { notes:[200,100,50,20,10,5,1], openFloat:500, currency:{en:"EGP",ar:"جنيه"} };
const UI = {
  brandname:["تفقيل الكاشير","تفقيل الكاشير"],
  navcount:["Cash up","التفقيل"], navslips:["Slips","القيود"], navguide:["Guide","دليل"],
  kicker:["count · total · difference","عدّ · إجمالي · فرق"],
  h1:["Count the drawer, print the slip.","عدّ الدرج، واطبع القيد."],
  lead:["Count each note and coin, and the slip adds the drawer up, compares it with the float you started with, and prints the difference before you close.",
        "عدّ كل ورقة وعملة، والقيد بيجمع الدرج، ويقارنه بالعهدة اللي بدأت بيها، ويطبع الفرق قبل ما تقفل."],
  sample:["Sample till: the counts and the slips are demo records kept in this browser. No money moves and 01203151804 is a contact number only.",
          "كاشير نموذجي: العدّات والقيود سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحرك و01203151804 رقم للتواصل بس."],
  countH:["In the drawer","في الدرج"],
  countP:["How many of each. Leave the ones you have none of at zero.","كام من كل فئة. سيب اللي مش عندك منه صفر."],
  totalH:["Counted","المعدود"],
  floatH:["Float at opening","العهدة أول اليوم"],
  diffH:["Difference","الفرق"],
  over:["Over","زيادة"], short:["Short","عجز"], even:["Even","مظبوط"],
  saveH:["Close the day","اقفل اليوم"],
  fName:["Who counted","مين عدّ"],
  phName:["Ahmed Essam","احمد عصام"],
  eName:["Write the name, at least 3 letters.","اكتب الاسم، ٣ حروف على الأقل."],
  eCount:["Count at least one note or coin before closing.","عدّ ورقة أو عملة واحدة على الأقل قبل ما تقفل."],
  eFloat:["Write the float as a number, zero or more.","اكتب العهدة رقم، صفر أو أكتر."],
  save:["Print the slip","اطبع القيد"],
  savedP:["The slip is below and it stays in this browser.","القيد تحت وبيفضل في المتصفح ده."],
  slipsH:["Your slips","قيودك"],
  slipsP:["Every day you closed in this browser, newest first.","كل يوم قفلته في المتصفح ده، الأحدث الأول."],
  none:["No slips yet.","مفيش قيود لسه."],
  counted:["Counted","المعدود"], float:["Float","العهدة"], diff:["Difference","الفرق"],
  footguide:["How to use TILL (PDF)","طريقة استخدام تفقيل الكاشير (PDF)"],
  fnote:["Sample till: the counts and the slips are demo records kept in this browser. No money moves and 01203151804 is a contact number only.",
         "كاشير نموذجي: العدّات والقيود سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحرك و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("till.lang") || "en";
let counts = {}, who = "", float = String(TILL.openFloat), lastRef = "";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.num(n, lang);
const money = (n) => (lang === "ar" ? num(n) + " " + TILL.currency.ar : num(n) + " " + TILL.currency.en);
const KEY = "till.slips.v1";
const slips = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const counted = () => TILL.notes.reduce((s, v) => s + v * (Number(counts[v]) || 0), 0);
const pieces = () => TILL.notes.reduce((s, v) => s + (Number(counts[v]) || 0), 0);
const diff = () => counted() - (Number(float) || 0);
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["brandname","navcount","navslips","navguide","fnote","footguide"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
}
function denRows() {
  return TILL.notes.map((v) => `<div class="den"><span class="v">${esc(money(v))}</span>
    <input inputmode="numeric" data-den="${v}" value="${counts[v] ? esc(String(counts[v])) : ""}" placeholder="${lang === "ar" ? "٠" : "0"}">
    <span class="lv">${esc(money(v * (Number(counts[v]) || 0)))}</span></div>`).join("");
}
function countPage() {
  const d = diff();
  const state = d > 0 ? t("over") : d < 0 ? t("short") : t("even");
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <h2>${t("countH")}</h2>
    <p class="note">${t("countP")}</p>
    ${denRows()}
    <div class="tot"><span>${t("totalH")}</span><span>${esc(money(counted()))}</span></div>
    <div class="f"><label for="float">${t("floatH")}</label><input id="float" inputmode="numeric" value="${esc(float)}"><div class="err" id="e_float"></div></div>
    <div class="diff ${d > 0 ? "over" : d < 0 ? "short" : ""}"><span>${t("diffH")}</span><span>${esc(state)} · ${esc(money(Math.abs(d)))}</span></div>
    <h2>${t("saveH")}</h2>
    <div class="f"><label for="who">${t("fName")}</label><input id="who" value="${esc(who)}" placeholder="${t("phName")}"><div class="err" id="e_who"></div></div>
    <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
    <div class="err" id="e_count"></div>
    ${lastRef ? `<div class="out"><div class="ref">${esc(lastRef)}</div><p class="note" style="margin:6px 0 0">${t("savedP")}</p></div>` : ""}`;
}
function slipsPage() {
  const l = slips();
  return `<p class="kicker">${t("navslips")}</p><h1>${t("slipsH")}</h1><p class="lead">${t("slipsP")}</p>
    ${l.length ? `<ul class="slips">${l.slice().reverse().map((s) => `<li><span><b>${esc(s.ref)}</b> · ${esc(s.who)}<br><span class="note">${esc(s.day)}</span></span>
      <span>${t("counted")} <bdi>${esc(money(s.counted))}</bdi><br>${t("float")} <bdi>${esc(money(s.float))}</bdi><br>${t("diff")} <bdi>${esc(money(s.diff))}</bdi></span></li>`).join("")}</ul>` : `<div class="empty">${t("none")}</div>`}`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/slips") { el.innerHTML = slipsPage(); document.getElementById("navslips").classList.add("on"); }
  else { el.innerHTML = countPage(); document.getElementById("navcount").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-den]").forEach((inp) => inp.addEventListener("input", () => {
    const v = inp.dataset.den;
    const digits = inp.value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[^0-9]/g, "");
    counts[v] = digits === "" ? 0 : Number(digits);
    const pos = inp.selectionStart;
    render();
    const again = document.querySelector(`[data-den="${v}"]`);
    if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
  }));
  const fl = document.getElementById("float");
  if (fl) fl.addEventListener("input", () => {
    float = fl.value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[^0-9.]/g, "");
    const el = document.querySelector(".diff");
    if (el) { const d = diff(); el.className = "diff " + (d > 0 ? "over" : d < 0 ? "short" : ""); el.innerHTML = `<span>${t("diffH")}</span><span>${esc(d > 0 ? t("over") : d < 0 ? t("short") : t("even"))} · ${esc(money(Math.abs(d)))}</span>`; }
    const tot = document.querySelector(".tot");
    if (tot) tot.innerHTML = `<span>${t("totalH")}</span><span>${esc(money(counted()))}</span>`;
  });
  const w = document.getElementById("who");
  if (w) w.addEventListener("input", () => { who = w.value; });
  const sv = document.getElementById("save");
  if (sv) sv.addEventListener("click", () => {
    who = (document.getElementById("who").value || "").trim();
    const errs = {};
    if (who.length < 3) errs.who = t("eName");
    if (pieces() < 1) errs.count = t("eCount");
    if (float === "" || Number(float) < 0) errs.float = t("eFloat");
    document.getElementById("e_who").textContent = errs.who || "";
    document.getElementById("e_count").textContent = errs.count || "";
    const ef = document.getElementById("e_float"); if (ef) ef.textContent = errs.float || "";
    if (Object.keys(errs).length) return;
    const l = slips();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "TIL-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0") + "/" + String(now.getMonth() + 1).padStart(2, "0") + "/" + now.getFullYear() + " " + String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    l.push({ ref, who, day, counted: counted(), float: Number(float), diff: diff(), counts: Object.assign({}, counts) });
    localStorage.setItem(KEY, JSON.stringify(l));
    lastRef = ref; counts = {}; render();
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("till.lang", lang); render();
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
