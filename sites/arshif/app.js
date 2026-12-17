/* ARSHIF front-end. The copy requests stay in this browser. */
const UI = {
  stripcontact:["Reading room 01203151804","غرفة القراءة 01203151804"],
  brandsub:["microfiche","ميكروفيش"],
  brandname:["غرفة الميكروفيش","غرفة الميكروفيش"],
  navreels:["Reels","البكرات"],
  navcopies:["Copies","النسخ"],
  navguide:["Guide","دليل"],
  kicker:["reel · frame · reading room","بكرة · فريم · غرفة قراءة"],
  h1:["Five reels, one town.","خمس بكرات، وبلد واحدة."],
  lead:["Pick a reel and read it frame by frame in the viewer. Each reel is one year of the town's paper, and a copy of any frame can be asked for at the foot of the page.",
        "اختار بكرة واقراها فريم فريم في العارضة. كل بكرة سنة من جرايد البلد، وتقدر تطلب نسخة من أي فريم من آخر الصفحة."],
  sample:["Sample archive: the issues, the frames and the copy requests are demo records kept in this browser. Nothing is printed or charged and 01203151804 is a contact number only.",
          "أرشيف نموذجي: الأعداد والفريمات وطلبات النسخ سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطبع ولا بتتحاسب و01203151804 رقم للتواصل بس."],
  frames:["Reels","البكرات"],
  reelWord:["REEL","بكرة"],
  reelsH:["The reels","البكرات"],
  searchPh:["Search the reels","دوّر في البكرات"],
  allYears:["All years","كل السنين"],
  frameOf:["Frame","فريم"],
  openH:["In the viewer","في العارضة"],
  prev:["Previous frame","الفريم اللي فات"],
  next:["Next frame","الفريم اللي بعده"],
  copyThis:["Ask for a copy","اطلب نسخة"],
  copyH:["Ask for a copy","اطلب نسخة"],
  copyP:["One frame, printed at the desk. The reference prints under the form.","فريم واحد، بيتطبع على المكتب. والرقم بيطلع تحت الفورم."],
  fName:["Your name","اسمك"],
  fPhone:["Phone","التليفون"],
  fReel:["Reel","البكرة"],
  fFrame:["Frame number","رقم الفريم"],
  phName:["Ahmed Essam","احمد عصام"],
  phPhone:["01xxxxxxxxx","مثال: ٠١٢٠٣١٥١٨٠٤"],
  choose:["Choose…","اختار…"],
  eName:["Write your name, at least 3 letters.","اكتب اسمك، ٣ حروف على الأقل."],
  ePhone:["Write 11 digits starting 01.","اكتب ١١ رقم يبدأوا بـ <span class=\"num\">01</span>."],
  eReel:["Pick a reel.","اختار بكرة."],
  eFrame:["Write a frame number between 1 and the last frame.","اكتب رقم فريم من ١ لآخر فريم في البكرة."],
  send:["Send the request","ابعت الطلب"],
  doneP:["The reference is below. It stays in this browser with your other requests.","الرقم تحت. بيفضل في المتصفح ده مع باقي طلباتك."],
  copiesH:["Your copies","نسخك"],
  copiesP:["Every copy you asked for in this browser, newest first.","كل نسخة طلبتها في المتصفح ده، الأحدث الأول."],
  none:["No copies asked for yet.","مفيش نسخ اتطلبت لسه."],
  priceH:["The desk (EGP)","المكتب (جنيه)"],
  noMatch:["No reel matches that word.","مفيش بكرة فيها الكلمة دي."],
  footguide:["How to use ARSHIF (PDF)","طريقة استخدام غرفة الميكروفيش (PDF)"],
  fnote:["Sample archive: the issues, the frames and the copy requests are demo records kept in this browser. Nothing is printed or charged and 01203151804 is a contact number only.",
         "أرشيف نموذجي: الأعداد والفريمات وطلبات النسخ سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطبع ولا بتتحاسب و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("arshif.lang") || "en";
let year = 0, q = "", open = null, frame = 1, lastRef = "";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => FMT.num(n, lang);
const yr = (n) => String(n);
const reelNo = (r) => t("reelWord") + " " + num(r.no);
const reel = (id) => REELS.find((r) => r.id === id);
const KEY = "arshif.copies.v1";
const copies = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const hours = () => ARCHIVE.roomOpen + " – " + ARCHIVE.roomClose;
const price = () => (lang === "ar" ? num(ARCHIVE.copyPrice) + " جنيه" : num(ARCHIVE.copyPrice) + " EGP");
const priceNum = () => num(ARCHIVE.copyPrice);

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navreels","navcopies","navguide","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function reelsPage() {
  const list = REELS.filter((r) => (!year || r.year === year) && (!q || (L(r.name) + " " + L(r.headline) + " " + L(r.note)).toLowerCase().includes(q.toLowerCase())));
  const years = [0].concat(REELS.map((r) => r.year));
  const sel = open ? reel(open) : null;
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <div class="frames"><span>${t("frames")}: ${num(REELS.length)}</span><span>${t("priceH")}: ${esc(hours())} · <bdi>${num(priceNum())}</bdi></span></div>
    <h2>${t("reelsH")}</h2>
    <div class="chips">${years.map((y) => `<button class="chip${year === y ? " on" : ""}" data-year="${y}" type="button">${y ? yr(y) : t("allYears")}</button>`).join("")}</div>
    <div class="search"><input id="q" placeholder="${t("searchPh")}" value="${esc(q)}"></div>
    <ul class="reels">${list.length ? list.map((r) => `<li><button class="reel-row${open === r.id ? " on" : ""}" data-reel="${r.id}" type="button">
        <span class="no">${esc(reelNo(r))}</span><span class="hd">${esc(L(r.name))}</span><span class="yr">${yr(r.year)}</span>
        <span class="mt">${esc(L(r.note))}</span></button></li>`).join("") : `<li class="empty">${t("noMatch")}</li>`}</ul>
    ${sel ? viewer(sel) : ""}`;
}
function viewer(r) {
  const f = Math.min(Math.max(1, frame), r.frames);
  return `<h2>${t("openH")}</h2>
    <div class="viewer">
      <div class="vh"><span>${esc(reelNo(r))}</span><span>${t("frameOf")} <bdi>${num(f)}</bdi> / <bdi>${num(r.frames)}</bdi></span><span>${yr(r.year)}</span></div>
      <h3>${esc(L(r.headline))}</h3>
      <p>${esc(L(r.note))}</p>
      <div class="pager">
        <button class="btn" data-frame="-1" type="button">${t("prev")}</button>
        <button class="btn" data-frame="1" type="button">${t("next")}</button>
        <button class="btn tab" data-copy="${r.id}" data-copyframe="${f}" type="button">${t("copyThis")}</button>
      </div>
    </div>`;
}
function copiesPage() {
  const l = copies();
  const pre = open || (REELS[0] && REELS[0].id);
  return `<p class="kicker">${t("navcopies")}</p>
    <h1>${t("copyH")}</h1>
    <p class="lead">${t("copyP")}</p>
    <form id="cf" novalidate><div class="form">
      <div class="f"><label for="cname">${t("fName")}</label><input id="cname" placeholder="${t("phName")}"><div class="err" id="e_cname"></div></div>
      <div class="f"><label for="cphone">${t("fPhone")}</label><input id="cphone" inputmode="numeric" placeholder="${t("phPhone")}"><div class="err" id="e_cphone"></div></div>
      <div class="f"><label for="creel">${t("fReel")}</label><select id="creel">${REELS.map((r) => `<option value="${r.id}"${r.id === pre ? " selected" : ""}>${esc(reelNo(r))} · ${esc(L(r.name))}</option>`).join("")}</select><div class="err" id="e_creel"></div></div>
      <div class="f"><label for="cframe">${t("fFrame")}</label><input id="cframe" inputmode="numeric" value="${num(frame)}"><div class="err" id="e_cframe"></div></div>
    </div><div class="pager" style="margin-top:12px"><button class="btn" type="submit">${t("send")}</button></div></form>
    ${lastRef ? `<div class="out"><div class="ref">${esc(lastRef)}</div><p class="note" style="margin:8px 0 0">${t("doneP")}</p></div>` : ""}
    <h2>${t("copiesH")}</h2>
    <p class="note">${t("copiesP")}</p>
    ${l.length ? `<ul class="reels">${l.slice().reverse().map((c) => `<li><div class="reel-row"><span class="no">${esc(c.ref)}</span><span class="hd">${esc(c.reelLabel)} · ${t("frameOf")} <bdi>${num(c.frame)}</bdi></span><span class="yr">${esc(price())}</span><span class="mt">${esc(c.name)} · <bdi>${esc(c.phone)}</bdi></span></div></li>`).join("")}</ul>` : `<div class="empty">${t("none")}</div>`}`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/copies") { el.innerHTML = copiesPage(); document.getElementById("navcopies").classList.add("on"); }
  else { el.innerHTML = reelsPage(); document.getElementById("navreels").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-year]").forEach((b) => b.addEventListener("click", () => { year = Number(b.dataset.year); render(); }));
  document.querySelectorAll("[data-reel]").forEach((b) => b.addEventListener("click", () => {
    open = open === b.dataset.reel ? null : b.dataset.reel; frame = 1; render();
  }));
  document.querySelectorAll("[data-frame]").forEach((b) => b.addEventListener("click", () => {
    const r = reel(open); if (!r) return;
    frame = Math.min(Math.max(1, frame + Number(b.dataset.frame)), r.frames); render();
  }));
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => {
    open = b.dataset.copy; frame = Number(b.dataset.copyframe); location.hash = "#/copies";
  }));
  const qEl = document.getElementById("q");
  if (qEl) qEl.addEventListener("input", () => { q = qEl.value; const pos = qEl.selectionStart; render(); const n = document.getElementById("q"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
  const f = document.getElementById("cf");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cname").value.trim();
    const phone = document.getElementById("cphone").value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).trim();
    const rid = document.getElementById("creel").value;
    const rawF = document.getElementById("cframe").value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[^0-9]/g, "");
    const r = reel(rid);
    const fn = Number(rawF);
    const errs = {};
    if (name.length < 3) errs.cname = t("eName");
    if (!/^01[0125][0-9]{8}$/.test(phone)) errs.cphone = t("ePhone");
    if (!r) errs.creel = t("eReel");
    if (!fn || !r || fn < 1 || fn > r.frames) errs.cframe = t("eFrame");
    ["cname","cphone","creel","cframe"].forEach((k) => { const el = document.getElementById("e_" + k); if (el) el.innerHTML = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    const l = copies();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "ARS-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, name, phone, reel: rid, reelLabel: reelNo(r), frame: fn, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    lastRef = ref; render();
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("arshif.lang", lang); render();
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
