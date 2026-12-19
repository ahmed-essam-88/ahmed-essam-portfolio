/* MAQAM front-end. Trial requests stay in this browser. */
const UI = {
  stripcontact:["School desk 01203151804","مكتب المدرسة 01203151804"],
  brandsub:["music school","مدرسة موسيقى"],
  brandname:["مدرسة مقام","مدرسة مقام"],
  navcourses:["Courses","الكورسات"], navtrial:["Trial lesson","حصة تجريبية"], navguide:["Guide","دليل"],
  kicker:["term · course · teacher","ترم · كورس · مدرس"],
  h1:["Five courses, one staff.","خمس كورسات، ونوته واحدة."],
  lead:["Every course below is one lesson a week for the term, with the day, the hour and the teacher written on the line. Pick a course and ask for a trial lesson; the desk answers with a reference.",
        "كل كورس تحت حصة في الأسبوع طول الترم، واليوم والساعة والمدرس مكتوبين على السطر. اختار كورس واطلب حصة تجريبية؛ والمكتب بيرد برقم."],
  sample:["Sample school: the courses, the times and the trial requests are demo records kept in this browser. Nothing is booked and 01203151804 is a contact number only.",
          "مدرسة نموذجية: الكورسات والمواعيد وطلبات الحصص سجلات تجريبية في المتصفح ده. مفيش حاجة بتتحجز و01203151804 رقم للتواصل بس."],
  coursesH:["The courses","الكورسات"],
  teachersH:["Who teaches","مين بيدرّس"],
  termH:["The term","الترم"],
  trialH:["Ask for a trial lesson","اطلب حصة تجريبية"],
  trialP:["One lesson, at the course time, with the teacher of that course.","حصة واحدة، في ميعاد الكورس، مع مدرس الكورس ده."],
  fName:["Your name","اسمك"], fPhone:["Phone","التليفون"], fCourse:["Course","الكورس"], fDay:["Preferred day","اليوم اللي يناسبك"],
  phName:["Ahmed Essam","احمد عصام"], phPhone:["01xxxxxxxxx","مثال: ٠١٢٠٣١٥١٨٠٤"], choose:["Choose…","اختار…"],
  eName:["Write your name, at least 3 letters.","اكتب اسمك، ٣ حروف على الأقل."],
  ePhone:["Write 11 digits starting 01.","اكتب ١١ رقم يبدأوا بـ <span class=\"num\">01</span>."],
  eCourse:["Pick a course.","اختار كورس."],
  eDay:["Pick a day.","اختار يوم."],
  send:["Send the request","ابعت الطلب"],
  doneP:["The reference is below. It stays in this browser with your other requests.","الرقم تحت. بيفضل في المتصفح ده مع باقي طلباتك."],
  reqH:["Your requests","طلباتك"],
  reqP:["Every trial you asked for in this browser, newest first.","كل حصة طلبتها في المتصفح ده، الأحدث الأول."],
  none:["No requests yet.","مفيش طلبات لسه."],
  perMonth:["a month","في الشهر"],
  lessons:["lessons","حصة"],
  mins:["minutes","دقيقة"],
  footguide:["How to use MAQAM (PDF)","طريقة استخدام مدرسة مقام (PDF)"],
  fnote:["Sample school: the courses, the times and the trial requests are demo records kept in this browser. Nothing is booked and 01203151804 is a contact number only.",
         "مدرسة نموذجية: الكورسات والمواعيد وطلبات الحصص سجلات تجريبية في المتصفح ده. مفيش حاجة بتتحجز و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("maqam.lang") || "en";
let lastRef = "";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => FMT.num(n, lang);
const money = (n) => (lang === "ar" ? num(n) + " " + SCHOOL.currency.ar : num(n) + " " + SCHOOL.currency.en);
const course = (id) => COURSES.find((c) => c.id === id);
const teacher = (id) => TEACHERS.find((x) => x.id === id);
const KEY = "maqam.trials.v1";
const onList = (x) => !!x && COURSES.some((c) => c.id === x.course) && Number.isInteger(x.day) && x.day >= 0 && x.day < DAYS.length;
const trials = () => {
  let raw;
  try { raw = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  if (!Array.isArray(raw)) return [];
  const kept = raw.filter(onList);
  if (kept.length !== raw.length) { try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch (e) {} }
  return kept;
};
const dayName = (i) => L(DAYS[i]);
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navcourses","navtrial","navguide","fnote","footguide"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
}
function coursesPage() {
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <h2>${t("coursesH")}</h2>
    ${COURSES.map((c) => `<div class="course"><span class="nm">${esc(L(c.name))}</span><span class="pr">${esc(money(c.perMonth))} · ${t("perMonth")}</span>
      <span class="mt"><b>${esc(dayName(c.day))}</b> <bdi>${esc(c.at)}</bdi> · <bdi>${num(SCHOOL.lessonMinutes)}</bdi> ${t("mins")} · ${esc(L(teacher(c.teacher).name))}</span>
      <span class="mt">${esc(L(c.note))}</span></div>`).join("")}
    <h2>${t("teachersH")}</h2>
    <ul class="teachers">${TEACHERS.map((x) => `<li><span>${esc(L(x.name))}</span><span class="in">${esc(L(x.in))}</span></li>`).join("")}</ul>
    <h2>${t("termH")}</h2>
    <p class="note"><bdi>${num(SCHOOL.termWeeks)}</bdi> ${t("lessons")} · <bdi>${num(SCHOOL.lessonMinutes)}</bdi> ${t("mins")} ${lang === "ar" ? "لكل حصة" : "a lesson"}</p>`;
}
function courseLabel(x) {
  try { const c = course(x.course); if (c && c.name) return L(c.name); } catch (e) {}
  return x.courseName || "";
}
function dayLabel(x) {
  try { if (x.day != null && x.day >= 0 && x.day < DAYS.length) return dayName(x.day); } catch (e) {}
  return x.dayName || "";
}
function trialPage() {
  const l = trials();
  return `<p class="kicker">${t("navtrial")}</p>
    <h1>${t("trialH")}</h1>
    <p class="lead">${t("trialP")}</p>
    <form id="tf" novalidate><div class="form">
      <div class="f"><label for="tname">${t("fName")}</label><input id="tname" placeholder="${t("phName")}"><div class="err" id="e_tname"></div></div>
      <div class="f"><label for="tphone">${t("fPhone")}</label><input id="tphone" inputmode="numeric" placeholder="${t("phPhone")}"><div class="err" id="e_tphone"></div></div>
      <div class="f"><label for="tcourse">${t("fCourse")}</label><select id="tcourse"><option value="">${t("choose")}</option>${COURSES.map((c) => `<option value="${c.id}">${esc(L(c.name))}</option>`).join("")}</select><div class="err" id="e_tcourse"></div></div>
      <div class="f"><label for="tday">${t("fDay")}</label><select id="tday"><option value="">${t("choose")}</option>${DAYS.map((d, i) => `<option value="${i}">${esc(L(d))}</option>`).join("")}</select><div class="err" id="e_tday"></div></div>
    </div><div class="act"><button class="btn" type="submit">${t("send")}</button></div></form>
    ${lastRef ? `<div class="out"><div class="ref">${esc(lastRef)}</div><p class="note" style="margin:7px 0 0">${t("doneP")}</p></div>` : ""}
    <h2>${t("reqH")}</h2>
    <p class="note">${t("reqP")}</p>
    ${l.length ? `<ul class="list">${l.slice().reverse().map((x) => `<li><b>${esc(x.ref)}</b> · ${esc(x.name)}<br><span class="note">${esc(courseLabel(x))} · ${esc(dayLabel(x))} · <bdi>${esc(x.phone)}</bdi></span></li>`).join("")}</ul>` : `<div class="sample">${t("none")}</div>`}`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/trial") { el.innerHTML = trialPage(); document.getElementById("navtrial").classList.add("on"); }
  else { el.innerHTML = coursesPage(); document.getElementById("navcourses").classList.add("on"); }
  bind();
}
function bind() {
  const f = document.getElementById("tf");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("tname").value.trim();
    const phone = document.getElementById("tphone").value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).trim();
    const cid = document.getElementById("tcourse").value;
    const dRaw = document.getElementById("tday").value;
    const errs = {};
    if (name.length < 3) errs.tname = t("eName");
    if (!/^01[0125][0-9]{8}$/.test(phone)) errs.tphone = t("ePhone");
    if (!cid || !COURSES.some((c) => c.id === cid)) errs.tcourse = t("eCourse");
    if (dRaw === "" || !Number.isInteger(Number(dRaw)) || Number(dRaw) < 0 || Number(dRaw) >= DAYS.length) errs.tday = t("eDay");
    ["tname","tphone","tcourse","tday"].forEach((k) => { const el = document.getElementById("e_" + k); if (el) el.innerHTML = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    const l = trials();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "MSQ-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, name, phone, course: cid, day: Number(dRaw), at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    lastRef = ref; render();
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("maqam.lang", lang); render();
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
