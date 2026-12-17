/* TADHKIRA front-end. The tags and their times stay in this browser. */
const TAG = { prefix: "C-", width: 3, max: 40, colours: ["green", "red", "grey"] };
const UI = {
  stripcontact:["Rail desk 01203151804","مكتب الأمانة 01203151804"],
  brandsub:["cloakroom","الأمانة"],
  brandname:["تذاكر الأمانة","تذاكر الأمانة"],
  navrail:["Rail","الشماعة"],
  navback:["Returned","المرتجع"],
  navguide:["Guide","دليل"],
  kicker:["check in · tag · hand back","سلّم · خد تذكرة · رجّع"],
  h1:["A tag for every coat, a number for every tag.","تذكرة لكل بالطو، ورقم لكل تذكرة."],
  lead:["Write what is handed in, and the roll gives it the next tag number. The rail lists what is still held, newest first; handing an item back tears its tag and moves it to the returned pile.",
        "اكتب اللي بيتسلم، والرول بيدي التذكرة اللي بعدها رقمها. والشماعة بتوري اللي لسه محفوظ، الأحدث الأول؛ وترجيع الحاجة بيقطع تذكرتها وينقلها للمرتجع."],
  sample:["Sample cloakroom: the items, the tags and the times are demo records kept in this browser. Nothing is stored anywhere else and 01203151804 is a contact number only.",
          "أمانة نموذجية: الحاجات والتذاكر والمواعيد سجلات تجريبية في المتصفح ده. مفيش حاجة متخزنة في أي حتة تانية، ومفيش حاجة بتتطلب، و01203151804 رقم للتواصل بس."],
  formH:["Hand something in","سلّم حاجة"],
  fWhat:["What is it","إيه هي"],
  fColour:["Tag colour","لون التذكرة"],
  phWhat:["Black coat, torn lining","بالطو أسود، بطانة مقطوعة"],
  phWho:["Ahmed Essam","احمد عصام"],
  fWho:["Name on the ticket","الاسم على التذكرة"],
  colourGreen:["Green","أخضر"],
  colourRed:["Red","أحمر"],
  colourGrey:["Grey","رمادي"],
  take:["Take the tag","خد التذكرة"],
  eWhat:["Write what it is, at least 3 letters.","اكتب إيه هي، ٣ حروف على الأقل."],
  eWho:["Write the name, at least 3 letters.","اكتب الاسم، ٣ حروف على الأقل."],
  railH:["On the rail","على الشماعة"],
  railP:["What is still held, newest first.","اللي لسه محفوظ، الأحدث الأول."],
  backH:["Returned","المرتجع"],
  backP:["What has been handed back, newest first.","اللي اترجع، الأحدث الأول."],
  give:["Hand it back","رجّعه"],
  empty:["Nothing on the rail.","مفيش حاجة على الشماعة."],
  emptyBack:["Nothing handed back yet.","مفيش حاجة اترجعت لسه."],
  tagWord:["Tag","تذكرة"],
  at:["at","الساعة"],
  by:["for","لـ"],
  full:["The rail is full. Hand something back before taking another tag.","الشماعة اتملت. رجّع حاجة قبل ما تاخد تذكرة تانية."],
  done:["Tag","تذكرة"],
  doneP:["written on the ticket and kept on the rail.","اتكتبت على التذكرة واتحفظت على الشماعة."],
  footguide:["How to use TADHKIRA (PDF)","طريقة استخدام تذاكر الأمانة (PDF)"],
  fnote:["Sample cloakroom: the items, the tags and the times are demo records kept in this browser. Nothing is stored anywhere else and 01203151804 is a contact number only.",
         "أمانة نموذجية: الحاجات والتذاكر والمواعيد سجلات تجريبية في المتصفح ده. مفيش حاجة متخزنة في أي حتة تانية، ومفيش حاجة بتتطلب، و01203151804 رقم للتواصل بس."]
};
/* every statement that carries a number is derived from TAG and from the stored list */
function facts(list) {
  const held = list.filter((x) => !x.back).length;
  const free = TAG.max - held;
  const next = tagNo(list);
  return { held, free, next, cap: TAG.max, width: TAG.width, prefix: TAG.prefix,
           first: TAG.prefix + String(1).padStart(TAG.width, "0"),
           last: TAG.prefix + String(TAG.max).padStart(TAG.width, "0") };
}
function tagNo(list) {
  const used = list.map((x) => Number(String(x.no).replace(/\D/g, "")) || 0);
  const n = (used.length ? Math.max(...used) : 0) + 1;
  return TAG.prefix + String(n).padStart(TAG.width, "0");
}
let justNo = "";
let lang = localStorage.getItem("tadhkira.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.num(n, lang);
const KEY = "tadhkira.tags.v1";
const list = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const save = (l) => localStorage.setItem(KEY, JSON.stringify(l));
const clock = (iso) => { const d = new Date(iso); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
const day = (iso) => { const d = new Date(iso); return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear(); };

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navrail","navback","navguide","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function checkin(f) {
  return `<h2>${t("formH")}</h2>
    <form id="cf" novalidate><div class="checkin">
      <div class="f"><label for="cwhat">${t("fWhat")}</label><input id="cwhat" placeholder="${t("phWhat")}"><div class="err" id="e_cwhat"></div></div>
      <div class="f"><label for="cwho">${t("fWho")}</label><input id="cwho" placeholder="${t("phWho")}"><div class="err" id="e_cwho"></div></div>
      <div class="f"><label for="ccol">${t("fColour")}</label><select id="ccol"><option value="green">${t("colourGreen")}</option><option value="red">${t("colourRed")}</option><option value="grey">${t("colourGrey")}</option></select></div>
      <div class="f"><button class="btn" type="submit">${t("take")}</button></div>
    </div></form>
    <p class="count">${t("tagWord")} <bdi>${f.next}</bdi> · <bdi>${num(f.held)}</bdi> / <bdi>${num(f.cap)}</bdi></p>`;
}
function tagRow(x) {
  return `<li class="tag${x.back ? " back" : ""}">
    <span class="num">${esc(x.no)}</span>
    <span class="what">${esc(x.what)}</span>
    <span class="tear">${x.back ? `<span class="note">${t("at")} <bdi>${clock(x.backAt)}</bdi></span>` : `<button class="btn red" data-back="${esc(x.id)}" type="button">${t("give")}</button>`}</span>
    <span class="meta">${t("by")} ${esc(x.who)} · ${t("at")} <bdi>${clock(x.at)}</bdi> · <bdi>${day(x.at)}</bdi></span>
    <span class="perf"></span>
  </li>`;
}
function railPage() {
  const l = list(), f = facts(l);
  const held = l.filter((x) => !x.back).slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    ${checkin(f)}
    ${justNo ? `<div class="out"><div class="ref">${t("done")} ${esc(justNo)}</div><p class="note" style="margin:8px 0 0">${t("doneP")}</p></div>` : ""}
    <h2>${t("railH")}</h2>
    <p class="count">${t("railP")}</p>
    <ul class="tags">${held.length ? held.map(tagRow).join("") : `<li class="empty">${t("empty")}</li>`}</ul>`;
}
function backPage() {
  const l = list().filter((x) => x.back).slice().reverse();
  return `<p class="kicker">${t("navback")}</p>
    <h1>${t("backH")}</h1>
    <p class="lead">${t("backP")}</p>
    <ul class="tags">${l.length ? l.map(tagRow).join("") : `<li class="empty">${t("emptyBack")}</li>`}</ul>`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/back") { el.innerHTML = backPage(); document.getElementById("navback").classList.add("on"); }
  else { el.innerHTML = railPage(); document.getElementById("navrail").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-back]").forEach((b) => b.addEventListener("click", () => {
    justNo = "";
    const l = list(); const x = l.find((y) => y.id === b.dataset.back);
    if (x) { x.back = true; x.backAt = new Date().toISOString(); save(l); }
    render();
  }));
  const f = document.getElementById("cf");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const l = list();
    const what = document.getElementById("cwhat").value.trim();
    const who = document.getElementById("cwho").value.trim();
    const col = document.getElementById("ccol").value;
    const errs = {};
    if (what.length < 3) errs.cwhat = t("eWhat");
    if (who.length < 3) errs.cwho = t("eWho");
    ["cwhat","cwho"].forEach((k) => { document.getElementById("e_" + k).textContent = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    if (facts(l).free <= 0) {
      const box = document.getElementById("app");
      const warn = document.createElement("div");
      warn.className = "out"; warn.innerHTML = `<div class="ref">${t("full")}</div>`;
      box.insertBefore(warn, document.querySelector(".tags"));
      return;
    }
    const no = tagNo(l);
    l.push({ id: "t" + Date.now(), no, what, who, col, at: new Date().toISOString(), back: false });
    save(l);
    justNo = no;
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("tadhkira.lang", lang); render();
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
