/* MA'RAD front-end. Seen marks and viewing requests stay in this browser. */
const UI = {
  stripcontact:["Gallery desk 01203151804","مكتب المعرض 01203151804"],
  brandsub:["winter exhibition","معرض الشتا"],
  brandname:["معرض","معرض"],
  navworks:["Exhibition","المعرض"],
  navviewings:["Viewings","الزيارات"],
  navguide:["Guide","دليل"],
  kicker:["exhibition · eight works · three rooms","معرض · تمن أعمال · تلات قاعات"],
  h1:["Eight photographs, three rooms, one winter.","تمن صور، تلات قاعات، شتا واحد."],
  lead:["Every work hangs with its own wall label: an accession number, a title, the medium, the size and the edition. Walk the plan, mark what you have seen, and ask for a viewing on any piece. The gallery keeps your marks and your requests in this browser.",
        "كل عمل معلّق بليبل بتاعه: رقم الجرد، والعنوان، والخامة، والمقاس، والطبعة. اتمشى على المخطط، وعلّم اللي شفته، واطلب زيارة لأي قطعة. والمعرض بيحتفظ بعلاماتك وطلباتك في المتصفح ده."],
  sample:["Sample exhibition: the works, the rooms and the viewing requests are demo records kept in this browser. Nothing is for sale here and 01203151804 is a contact number only.",
          "معرض نموذجي: الأعمال والقاعات وطلبات الزيارة سجلات تجريبية في المتصفح ده. مفيش حاجة للبيع هنا و01203151804 رقم للتواصل بس."],
  infoH:["The exhibition","المعرض"],
  iDates:["Dates","الميعاد"],
  iDatesV:["12 December 2026 to 28 February 2027","١٢ ديسمبر ٢٠٢٦ لحد ٢٨ فبراير ٢٠٢٧"],
  iHours:["Hours","المواعيد"],
  iHoursV:["Daily 10:00 to 20:00, closed Mondays","يوميًا ١٠:٠٠ لحد ٢٠:٠٠، مقفول الاتنين"],
  iPlace:["Where","المكان"],
  iPlaceV:["Three rooms, first floor","تلات قاعات، الدور الأول"],
  worksH:["The works","الأعمال"],
  allRooms:["All rooms","كل القاعات"],
  room:["Room","قاعة"],
  count:["of","من"],
  seen:["seen","اتشاف"],
  lblYear:["Year","السنة"],
  lblMedium:["Medium","الخامة"],
  lblSize:["Size","المقاس"],
  lblEdition:["Edition","الطبعة"],
  lblAcc:["Accession","الجرد"],
  markSeen:["Mark as seen","علّمه كمتشاف"],
  markedSeen:["Seen","متشاف"],
  askViewing:["Request a viewing","اطلب زيارة"],
  planH:["The plan","المخطط"],
  planP:["Three rooms on one floor. Tap a number to open its label.","تلات قاعات في دور واحد. دوس على رقم يفتح الليبل بتاعه."],
  formH:["Request a viewing","اطلب زيارة"],
  formP:["Four fields. The reference prints under them.","أربع خانات. والرقم بيطلع تحتهم."],
  fName:["Your name","اسمك"],
  fPhone:["Phone","التليفون"],
  fWork:["Work","العمل"],
  fDate:["Preferred day","اليوم اللي يناسبك"],
  fNote:["Anything to add","حاجة تحب تضيفها"],
  phName:["Ahmed Essam","احمد عصام"],
  phPhone:["01xxxxxxxxx","مثال: ٠١٢٠٣١٥١٨٠٤"],
  phDate:["dd/mm/yyyy","يوم/شهر/سنة"],
  phNote:["I would like to see this one in daylight","عايز أشوف القطعة دي في نور النهار"],
  choose:["Choose…","اختار…"],
  send:["Send the request","ابعت الطلب"],
  eName:["Write your name, at least 3 letters.","اكتب اسمك، ٣ حروف على الأقل."],
  ePhone:["Write 11 digits starting 01.","اكتب ١١ رقم يبدأوا بـ 01."],
  eWork:["Pick a work.","اختار عمل."],
  eDate:["Write a day as dd/mm/yyyy.","اكتب اليوم كده: يوم/شهر/سنة."],
  doneH:["Request logged","الطلب اتسجل"],
  doneP:["The reference is below. It stays in this browser with the rest of your requests.","الرقم تحت. بيفضل في المتصفح ده مع باقي طلباتك."],
  ref:["Reference","الرقم"],
  viewingsH:["Your viewings","زياراتك"],
  viewingsP:["Every request you logged in this browser, newest first.","كل طلب سجلته في المتصفح ده، الأحدث الأول."],
  none:["No requests yet. Open a work and ask for a viewing.","مفيش طلبات لسه. افتح عمل واطلب زيارة."],
  fnote:["Sample exhibition: the works, the rooms and the viewing requests are demo records kept in this browser. Nothing is for sale here and 01203151804 is a contact number only.",
         "معرض نموذجي: الأعمال والقاعات وطلبات الزيارة سجلات تجريبية في المتصفح ده. مفيش حاجة للبيع هنا و01203151804 رقم للتواصل بس."],
  footguide:["How to use MA'RAD (PDF)","طريقة استخدام معرض (PDF)"],
  noWork:["Pick a work from the list or the plan first.","اختار عمل من اللستة أو المخطط الأول."]
};
let lang = localStorage.getItem("marad.lang") || "en";
let room = 0, sel = null;
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => FMT.num(n, lang);
const yr = (n) => (lang === "ar" ? String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]) : String(n));
const dg = (v) => (lang === "ar" ? String(v).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]) : String(v));
const ar2en = (v) => String(v).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
const parseDate = (v) => { const m = ar2en(v).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/); if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]); const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return "";
  return String(d).padStart(2, "0") + "/" + String(mo).padStart(2, "0") + "/" + y; };
const KEYS = "marad.seen.v1", KEYV = "marad.viewings.v1";
const seen = () => { try { return new Set(JSON.parse(localStorage.getItem(KEYS)) || []); } catch (e) { return new Set(); } };
const viewings = () => { try { return JSON.parse(localStorage.getItem(KEYV)) || []; } catch (e) { return []; } };
const work = (id) => WORKS.find((w) => w.id === id);

function workTitle(v){ try{ const w=work(v.work); if(w&&w.title) return L(w.title); }catch(e){} return v.title||""; }
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navworks","navviewings","navguide","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function label(w, open) {
  const s = seen().has(w.id);
  return `<div class="work${sel === w.id ? " on" : ""}${s ? " seen" : ""}" data-work="${w.id}" role="button" tabindex="0">
    <span class="acc">${esc(w.acc)}</span>
    <span class="ttl">${esc(L(w.title))}</span>
    <span class="meta">
      <span>${t("lblYear")} ${yr(w.year)}</span>
      <span>${esc(L(w.medium))}</span>
      <span>${t("lblSize")} ${lang === "ar" ? `<bdi dir="rtl">${esc(dg(w.dims).replace(/cm/g, "سم"))}</bdi>` : `<bdi>${esc(w.dims)}</bdi>`}</span>
      <span>${t("lblEdition")} <bdi>${esc(dg(w.ed))}</bdi></span>
    </span>
    <span class="red"></span>
    <span class="note">${esc(L(w.note))}</span>
    ${sel === w.id ? `<span class="act"><button class="btn red" data-seen="${w.id}" type="button">${s ? t("markedSeen") : t("markSeen")}</button><button class="btn" data-ask="${w.id}" type="button">${t("askViewing")}</button></span>` : ""}
  </div>`;
}
function plan() {
  const rooms = [1, 2, 3];
  const dots = WORKS.map((w, k) => {
    const idx = WORKS.filter((x) => x.room === w.room).indexOf(w);
    const base = { 1: 20, 2: 140, 3: 260 }[w.room];
    return `<g class="dot${sel === w.id ? " on" : ""}" data-work="${w.id}"><circle cx="${base + idx * 32}" cy="52" r="10"></circle><text x="${base + idx * 32}" y="56" text-anchor="middle">${num(k + 1)}</text></g>`;
  }).join("");
  const rects = rooms.map((r, k) => `<rect class="room" x="${k * 120 + 2}" y="16" width="112" height="72"></rect>
    <text class="rm" x="${k * 120 + 10}" y="104">${t("room").toUpperCase()} ${num(r)}</text>`).join("");
  return `<svg viewBox="0 0 356 130" role="img" aria-label="${esc(t("planH"))}">
    ${rects}${dots}
    <line x1="0" y1="120" x2="356" y2="120" stroke="#1A1A18" stroke-width="1"></line>
  </svg>`;
}
function worksPage() {
  const list = WORKS.filter((w) => !room || w.room === room);
  const s = seen();
  const tabs = `<div class="rooms">${[0, 1, 2, 3].map((r) => `<button class="${room === r ? "on" : ""}" data-room="${r}" type="button">${r ? `${t("room")} ${num(r)}` : t("allRooms")}</button>`).join("")}</div>`;
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <h2>${t("infoH")}</h2>
    <dl class="info">
      <div><dt>${t("iDates")}</dt><dd>${t("iDatesV")}</dd></div>
      <div><dt>${t("iHours")}</dt><dd>${t("iHoursV")}</dd></div>
      <div><dt>${t("iPlace")}</dt><dd>${t("iPlaceV")}</dd></div>
    </dl>
    <h2>${t("worksH")}</h2>
    ${tabs}
    <p class="count"><bdi>${num(s.size)}</bdi> ${t("count")} <bdi>${num(WORKS.length)}</bdi> ${t("seen")}</p>
    <ul class="works">${list.map((w) => `<li>${label(w)}</li>`).join("")}</ul>
    <h2>${t("planH")}</h2>
    <p class="count">${t("planP")}</p>
    <div class="plan">${plan()}</div>
    ${viewForm()}`;
}
function viewForm() {
  return `<h2>${t("formH")}</h2><p class="count">${t("formP")}</p>
    <form id="vf" novalidate><div class="form">
      <div class="f"><label for="vname">${t("fName")}</label><input id="vname" placeholder="${t("phName")}"><div class="err" id="e_vname"></div></div>
      <div class="f"><label for="vphone">${t("fPhone")}</label><input id="vphone" inputmode="numeric" placeholder="${t("phPhone")}"><div class="err" id="e_vphone"></div></div>
      <div class="f"><label for="vwork">${t("fWork")}</label><select id="vwork"><option value="">${t("choose")}</option>${WORKS.map((w) => `<option value="${w.id}"${sel === w.id ? " selected" : ""}>${esc(L(w.title))}</option>`).join("")}</select><div class="err" id="e_vwork"></div></div>
      <div class="f"><label for="vdate">${t("fDate")}</label><input id="vdate" inputmode="numeric" placeholder="${t("phDate")}"><div class="err" id="e_vdate"></div></div>
      <div class="f wide"><label for="vnote">${t("fNote")}</label><textarea id="vnote" placeholder="${t("phNote")}"></textarea><div class="err" id="e_vnote"></div></div>
    </div><div class="act"><button class="btn" type="submit">${t("send")}</button></div></form>`;
}
function viewingsPage() {
  const l = viewings();
  const rows = l.length ? l.slice().reverse().map((v) => `<li><b>${esc(v.ref)}</b><br>${esc(workTitle(v))}
    <span class="m">${esc(v.name)} · <bdi>${esc(v.phone)}</bdi> · <bdi>${esc(dg(v.date))}</bdi>${v.note ? " · <bdi dir=\"auto\">" + esc(v.note) + "</bdi>" : ""}</span></li>`).join("")
    : `<li>${t("none")}</li>`;
  return `<p class="kicker">${t("navviewings")}</p><h1>${t("viewingsH")}</h1><p class="lead">${t("viewingsP")}</p><ul class="notes">${rows}</ul>`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/viewings") { el.innerHTML = viewingsPage(); document.getElementById("navviewings").classList.add("on"); }
  else { el.innerHTML = worksPage(); document.getElementById("navworks").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-room]").forEach((b) => b.addEventListener("click", () => { room = Number(b.dataset.room); render(); }));
  document.querySelectorAll("[data-work]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.work;
    sel = sel === id ? null : id; render();
    if (sel) { const el = document.querySelector(`.work[data-work="${sel}"]`); if (el) el.scrollIntoView({ block: "center", behavior: "smooth" }); }
  }));
  document.querySelectorAll("[data-seen]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    const s = seen(); if (s.has(b.dataset.seen)) s.delete(b.dataset.seen); else s.add(b.dataset.seen);
    localStorage.setItem(KEYS, JSON.stringify([...s])); render();
  }));
  document.querySelectorAll("[data-ask]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation(); sel = b.dataset.ask; render();
    const f = document.getElementById("vf"); if (f) f.scrollIntoView({ block: "center", behavior: "smooth" });
  }));
  const f = document.getElementById("vf");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("vname").value.trim();
    const phone = ar2en(document.getElementById("vphone").value.trim());
    const wid = document.getElementById("vwork").value;
    const date = parseDate(document.getElementById("vdate").value);
    const note = document.getElementById("vnote").value.trim();
    const errs = {};
    if (name.length < 3) errs.vname = t("eName");
    if (!/^01[0125][0-9]{8}$/.test(phone)) errs.vphone = t("ePhone");
    if (!wid) errs.vwork = t("eWork");
    if (!date) errs.vdate = t("eDate");
    ["vname","vphone","vwork","vdate"].forEach((k) => { document.getElementById("e_" + k).textContent = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    const l = viewings();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "MRD-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, name, phone, work: wid, date, note, at: new Date().toISOString() });
    localStorage.setItem(KEYV, JSON.stringify(l));
    const box = document.createElement("div");
    box.className = "done";
    box.innerHTML = `<div class="ref">${esc(ref)}</div><p class="count" style="margin:8px 0 0">${t("doneP")}</p>`;
    f.parentNode.insertBefore(box, f.nextSibling);
    f.reset(); sel = null;
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("marad.lang", lang); render();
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
