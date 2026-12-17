/* SHAGARA front-end. Notes and visits stay in this browser. */
const UI = {
  stripcontact:["Clinic line 01203151804","خط العيادة 01203151804"],
  brandsub:["plant clinic","عيادة النباتات"],
  brandname:["عيادة النباتات","عيادة النباتات"],
  navclinic:["Clinic","العيادة"],
  navnotes:["Notes","ملاحظات"],
  navhelp:["Advice","نصايح"],
  navguide:["Guide","دليل"],
  kicker:["pick the plant · tick what you see · read the prescription","اختار النبات · علّم على اللي شايفه · اقرا الروشتة"],
  h1:["Bring the plant, not the worry.","هات النبات، مش القلق."],
  lead:["Choose the plant on the bench, tick the symptoms you can see, and the clinic works out the likeliest cause and writes the treatment on one card. Each plant also keeps its own watering date, so the next drink is never a guess.",
        "اختار النبات اللي على الترابيزة، وعلّم على الأعراض اللي شايفها، والعيادة تحدد السبب الأقرب وتكتب العلاج على كارت واحد. وكل نبات ليه تاريخ ريّته، فالرية الجاية مش تخمين."],
  sample:["Sample clinic: the plants, symptoms and visits are demo records kept in this browser. No visit is booked and 01203151804 is a contact number only.",
          "عيادة نموذجية: النباتات والأعراض والزيارات سجلات تجريبية في المتصفح ده. مفيش زيارة بتتحجز و01203151804 رقم للتواصل بس."],
  pickPlant:["The bench","الترابيزة"],
  pickPlantP:["Six plants on the bench. Tap one to start a case.","ست نباتات على الترابيزة. دوس على واحد تبدأ حالة."],
  symptomsH:["What do you see?","بتشوف إيه؟"],
  symptomsP:["Tick everything that is true. Two ticks are better than one.","علّم على كل اللي صح. علامتين أحسن من واحدة."],
  diagnose:["Read the prescription","اقرا الروشتة"],
  noPlant:["Pick a plant first.","اختار نبات الأول."],
  noSym:["Tick at least one symptom.","علّم على عرض واحد على الأقل."],
  cardH:["Prescription","الروشتة"],
  cause:["Likely cause","السبب الأقرب"],
  lightRow:["Light","الضوء"],
  waterRow:["Watering","الريّ"],
  every:["every","كل"],
  days:["days","أيام"],
  day:["day","يوم"],
  fix:["What to do","اعمل إيه"],
  second:["Also check","اتأكد كمان من"],
  waterH:["Watering diary","دفتر الريّ"],
  waterP:["Write the last day you watered it. The clinic counts the next one from this plant's own interval.",
          "اكتب آخر يوم سقيت فيه. العيادة بتحسب اللي جاية من ميعاد النبات ده."],
  lastWatered:["Last watered","آخر ريّة"],
  saveDate:["Save the date","سجّل التاريخ"],
  saved:["Saved in this browser.","اتسجل في المتصفح ده."],
  needDate:["Write a date first.","اكتب تاريخ الأول."],
  nextDue:["Next watering","الرية الجاية"],
  dueIn:["left","فاضل"],
  dueOver:["late","متأخر"],
  dueToday:["today","النهاردة"],
  notesH:["Clinic notes","ملاحظات العيادة"],
  notesP:["Every case you closed in this browser, newest first.","كل حالة قفلتها في المتصفح ده، الأحدث الأول."],
  notesNone:["No cases yet. Pick a plant and read a prescription.","مفيش حالات لسه. اختار نبات واقرا روشتة."],
  saveCase:["Keep this case","احفظ الحالة"],
  caseSaved:["Case kept.","الحالة اتحفظت."],
  visitH:["Ask the clinic to visit","اطلب زيارة من العيادة"],
  visitP:["Four fields, and the reference is printed under them.","أربع خانات، والرقم بيطلع تحتهم."],
  fName:["Your name","اسمك"],
  fPhone:["Phone","التليفون"],
  fPlant:["Plant","النبات"],
  fNote:["What you noticed","لاحظت إيه"],
  phName:["Ahmed Essam","احمد عصام"],
  phPhone:["01xxxxxxxxx","مثال: ٠١٢٠٣١٥١٨٠٤"],
  phNote:["Lower leaves yellow after repotting","الورق اللي تحت اصفر بعد ما غيرت الحوض"],
  send:["Send the request","ابعت الطلب"],
  eName:["Write your name, at least 3 letters.","اكتب اسمك، ٣ حروف على الأقل."],
  ePhone:["Write 11 digits starting 01.","اكتب ١١ رقم يبدأوا بـ 01."],
  ePlant:["Pick the plant.","اختار النبات."],
  eNote:["Write what you noticed, at least 6 letters.","اكتب اللي لاحظته، ٦ حروف على الأقل."],
  doneH:["Request logged","الطلب اتسجل"],
  doneP:["The reference is below. It is kept in this browser with the case.","الرقم تحت. بيتحفظ في المتصفح ده مع الحالة."],
  ref:["Reference","الرقم"],
  helpH:["Advice","نصايح"],
  helpP:["How the clinic reads symptoms, and what it will not do.","العيادة بتقرا الأعراض إزاي، واللي مش هتعمله."],
  faq1:["How is the cause chosen?","السبب بيتحدد إزاي؟"],
  faq1a:["Each symptom adds weight to the causes it points at. The heaviest total wins, and the card always shows the runner-up under Also check.",
         "كل عرض بيضيف وزن للأسباب اللي بيشاور عليها. الأعلى مجموع بيكسب، والكارت دايمًا بيوري السبب التاني تحت اتأكد كمان من."],
  faq2:["Why does the watering interval differ?","ليه ميعاد الريّ بيختلف؟"],
  faq2a:["Each plant carries its own interval in days: basil and mint two, the snake plant twenty-one. The diary counts from the date you saved.",
         "كل نبات ليه ميعاده بالأيام: الريحان والنعناع يومين، ونبات الثعبان ٢١ يوم. والدفتر بيحسب من التاريخ اللي سجلته."],
  faq3:["Is this a real diagnosis?","ده تشخيص حقيقي؟"],
  faq3a:["No. It is a demo that follows the common causes in the order a gardener would check them. For a plant you cannot lose, ask someone who can look at it.",
         "لأ. ده نموذج بيمشي على الأسباب الشايعة بترتيب ما حد بيسأل عنه. وللنبات اللي مش قادر تخسره، اسأل حد يشوفه بعينه."],
  faq4:["Where are the notes kept?","الملاحظات بتتحفظ فين؟"],
  faq4a:["In this browser only. Clearing site data deletes the cases and the dates. There is no account and nothing is sent anywhere.",
         "في المتصفح ده بس. لو مسحت بيانات الموقع الحالات والتواريخ بتروح. مفيش حساب ومفيش حاجة بتتبعت لحتة."],
  fnote:["Sample clinic: the plants, symptoms and visits are demo records kept in this browser. No visit is booked and 01203151804 is a contact number only.",
         "عيادة نموذجية: النباتات والأعراض والزيارات سجلات تجريبية في المتصفح ده. مفيش زيارة بتتحجز و01203151804 رقم للتواصل بس."],
  footguide:["How to use SHAGARA (PDF)","طريقة استخدام شجرة (PDF)"],
  caseOf:["case","حالة"]
};
let lang = localStorage.getItem("shagara.lang") || "en";
let plantId = null, ticks = new Set();
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => FMT.num(n, lang);
const ar2en = (v) => String(v).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const today = () => ymd(new Date());
const dmy = (v) => { const p = String(v).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(v); };
const dmyL = (v) => { const x = dmy(v); return lang === "ar" ? x.replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]) : x; };
const parseDate = (v) => { const m = ar2en(v).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/); if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]); const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return "";
  return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0"); };
const plant = (id) => PLANTS.find((p) => p.id === id);
const lightOf = (p) => (lang === "ar" ? p.lightAr : p.light);
const KEYW = "shagara.water.v1", KEYC = "shagara.cases.v1", KEYV = "shagara.visits.v1";
const waters = () => { try { return JSON.parse(localStorage.getItem(KEYW)) || {}; } catch (e) { return {}; } };
const cases = () => { try { return JSON.parse(localStorage.getItem(KEYC)) || []; } catch (e) { return []; } };
const visits = () => { try { return JSON.parse(localStorage.getItem(KEYV)) || []; } catch (e) { return []; } };
function plantName(c){ try{ const x=PLANTS.find((y)=>y.id===c.plantId); if(x) return L(x); }catch(e){} return c.plant||""; }
function causeName(c){ try{ const x=CAUSES[c.causeId]; if(x) return L(x); }catch(e){} return c.cause||""; }
function symptomNames(c){ return (c.symptomIds||[]).map((id)=>{ const s=SYMPTOMS.find((x)=>x.id===id); return s?L(s):""; }).filter(Boolean); }
function diagnose() {
  const score = {};
  ticks.forEach((id) => {
    const s = SYMPTOMS.find((x) => x.id === id); if (!s) return;
    Object.keys(s.weight).forEach((k) => { score[k] = (score[k] || 0) + s.weight[k]; });
  });
  const ranked = Object.keys(score).sort((a, b) => score[b] - score[a]);
  return { first: ranked[0], second: ranked[1], score };
}
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navclinic","navnotes","navhelp","navguide","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function clinicPage() {
  const p = plantId ? plant(plantId) : null;
  const plants = PLANTS.map((x) => `<button class="plant${plantId === x.id ? " on" : ""}" data-plant="${x.id}" type="button">
      <span class="nm">${esc(L(x))}</span><span class="lat">${esc(x.latin)}</span>
      <span class="meta">${esc(lightOf(x))} · ${daysN(x.water)}</span></button>`).join("");
  const syms = SYMPTOMS.map((s) => `<label class="sym${ticks.has(s.id) ? " on" : ""}">
      <input type="checkbox" data-sym="${s.id}"${ticks.has(s.id) ? " checked" : ""}><span>${esc(L(s))}</span></label>`).join("");
  const water = p ? waters()[p.id] || "" : "";
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <h2>${t("pickPlant")}</h2>
    <p class="note">${t("pickPlantP")}</p>
    <div class="plants">${plants}</div>
    <h2>${t("symptomsH")}</h2>
    <p class="note">${t("symptomsP")}</p>
    <div class="syms">${syms}</div>
    <div class="btnrow"><button class="btn" id="diagbtn" type="button">${t("diagnose")}</button></div>
    <div id="result">${card(p)}</div>
    ${p ? `<h2>${t("waterH")}</h2><p class="note">${t("waterP")}</p>
      <div class="water">
        <div class="f"><label for="wdate">${t("lastWatered")}</label><input id="wdate" inputmode="numeric" placeholder="${lang === "ar" ? "يوم/شهر/سنة" : "dd/mm/yyyy"}" value="${esc(water ? dmyL(water) : "")}"></div>
        <div class="btnrow"><button class="btn" id="wsave" type="button">${t("saveDate")}</button></div>
        <div class="out" id="wout">${waterOut(p, water)}</div>
      </div>` : ""}
    ${visitForm(p)}`;
}
function daysN(n) {
  if (lang === "ar") {
    if (n === 1) return t("day");
    if (n === 2) return "يومين";
    if (n <= 10) return `${num(n)} ${t("days")}`;
    return `${num(n)} ${t("day")}`;
  }
  return `${num(n)} ${n === 1 ? "day" : "days"}`;
}
function everyDays(n) {
  if (lang === "ar") {
    if (n === 1) return `${t("every")} ${t("day")}`;
    if (n === 2) return `${t("every")} يومين`;
    if (n <= 10) return `${t("every")} ${num(n)} ${t("days")}`;
    return `${t("every")} ${num(n)} ${t("day")}`;
  }
  return `${t("every")} ${num(n)} ${n === 1 ? t("day") : t("days")}`;
}
function inDays(n) {
  if (lang === "ar") {
    if (n === 1) return "يوم";
    if (n === 2) return "يومين";
    if (n <= 10) return `${num(n)} أيام`;
    return `${num(n)} يوم`;
  }
  return `${num(n)} ${n === 1 ? "day" : "days"}`;
}
function card(p) {
  if (!p || !ticks.size) return "";
  const d = diagnose();
  const c = CAUSES[d.first];
  const second = d.second ? CAUSES[d.second] : null;
  return `<div class="card"><span class="tag">${t("cardH")}</span>
    <div class="diag">${esc(L(c))}</div>
    <p class="why">${esc(L(c.why))}</p>
    <dl>
      <dt>${t("cause")}</dt><dd>${esc(L(c))}</dd>
      <dt>${t("lightRow")}</dt><dd>${esc(lightOf(p))}</dd>
      <dt>${t("waterRow")}</dt><dd>${everyDays(p.water)}</dd>
      ${second ? `<dt>${t("second")}</dt><dd>${esc(L(second))}</dd>` : ""}
    </dl>
    <div class="btnrow"><button class="btn ghost" id="savecase" type="button">${t("saveCase")}</button></div>
  </div>`;
}
function waterOut(p, val) {
  if (!val) return everyDays(p.water);
  const last = new Date(val + "T00:00:00"); const due = new Date(last.getFullYear(), last.getMonth(), last.getDate() + p.water);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = Math.round((due - now) / 86400000);
  const tail = days > 0
    ? (lang === "ar" ? `${t("dueIn")} <bdi>${inDays(days)}</bdi>` : `<bdi>${inDays(days)}</bdi> ${t("dueIn")}`)
    : days < 0
    ? (lang === "ar" ? `${t("dueOver")} <bdi>${inDays(-days)}</bdi>` : `<bdi>${inDays(-days)}</bdi> ${t("dueOver")}`)
    : t("dueToday");
  return `${t("nextDue")}: <bdi>${dmyL(ymd(due))}</bdi> · ${tail}`;
}
function visitForm(p) {
  return `<h2>${t("visitH")}</h2><p class="note">${t("visitP")}</p>
    <form id="vf" novalidate><div class="form">
      <div class="f"><label for="vname">${t("fName")}</label><input id="vname" placeholder="${t("phName")}"><div class="err" id="e_vname"></div></div>
      <div class="f"><label for="vphone">${t("fPhone")}</label><input id="vphone" inputmode="numeric" placeholder="${t("phPhone")}"><div class="err" id="e_vphone"></div></div>
      <div class="f"><label for="vplant">${t("fPlant")}</label><select id="vplant"><option value="">${lang === "ar" ? "اختار…" : "Choose…"}</option>${PLANTS.map((x) => `<option value="${x.id}"${p && p.id === x.id ? " selected" : ""}>${esc(L(x))}</option>`).join("")}</select><div class="err" id="e_vplant"></div></div>
      <div class="f wide"><label for="vnote">${t("fNote")}</label><input id="vnote" placeholder="${t("phNote")}"><div class="err" id="e_vnote"></div></div>
    </div><div class="btnrow"><button class="btn" type="submit">${t("send")}</button></div></form>`;
}
function notesPage() {
  const l = cases();
  const rows = l.length ? l.slice().reverse().map((c) => `<li><b>${esc(plantName(c))}</b> · ${esc(causeName(c))}<br><span class="note">${esc(symptomNames(c).join(", "))} · ${esc(dmyL(c.day))}</span></li>`).join("")
    : `<li>${t("notesNone")}</li>`;
  return `<p class="kicker">${t("navnotes")}</p><h1>${t("notesH")}</h1><p class="lead">${t("notesP")}</p><div class="notes"><ul>${rows}</ul></div>`;
}
function helpPage() {
  const q = [["faq1","faq1a"],["faq2","faq2a"],["faq3","faq3a"],["faq4","faq4a"]];
  return `<p class="kicker">${t("navhelp")}</p><h1>${t("helpH")}</h1><p class="lead">${t("helpP")}</p>
    ${q.map(([a,b]) => `<details><summary>${t(a)}</summary><p style="margin-top:6px">${t(b)}</p></details>`).join("")}
    <div class="sample" style="margin-top:16px">${t("sample")}</div>`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/notes") { el.innerHTML = notesPage(); document.getElementById("navnotes").classList.add("on"); }
  else if (h === "#/help") { el.innerHTML = helpPage(); document.getElementById("navhelp").classList.add("on"); }
  else { el.innerHTML = clinicPage(); document.getElementById("navclinic").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-plant]").forEach((b) => b.addEventListener("click", () => { plantId = b.dataset.plant; render(); }));
  document.querySelectorAll("[data-sym]").forEach((c) => c.addEventListener("change", () => {
    if (c.checked) ticks.add(c.dataset.sym); else ticks.delete(c.dataset.sym);
    const r = document.getElementById("result"); if (r) r.innerHTML = card(plant(plantId));
    document.querySelectorAll(".sym").forEach((s) => { const i = s.querySelector("input"); s.classList.toggle("on", i.checked); });
    bind();
  }));
  const d = document.getElementById("diagbtn");
  if (d) d.addEventListener("click", () => {
    const r = document.getElementById("result");
    if (!plantId) { r.innerHTML = `<div class="card"><div class="diag">${t("noPlant")}</div></div>`; return; }
    if (!ticks.size) { r.innerHTML = `<div class="card"><div class="diag">${t("noSym")}</div></div>`; return; }
    r.innerHTML = card(plant(plantId)); bind();
  });
  const sc = document.getElementById("savecase");
  if (sc) sc.addEventListener("click", () => {
    const p = plant(plantId); if (!p || !ticks.size) return;
    const dg = diagnose();
    const l = cases();
    l.push({ id: "c" + Date.now(), plantId: p.id, causeId: dg.first, symptomIds: [...ticks], day: today() });
    localStorage.setItem(KEYC, JSON.stringify(l));
    sc.textContent = t("caseSaved");
  });
  const ws = document.getElementById("wsave");
  if (ws) ws.addEventListener("click", () => {
    const p = plant(plantId); const raw = document.getElementById("wdate").value; const v = parseDate(raw);
    const out = document.getElementById("wout");
    if (!v) { out.textContent = t("needDate"); return; }
    const w = waters(); w[p.id] = v; localStorage.setItem(KEYW, JSON.stringify(w));
    document.getElementById("wdate").value = dmyL(v);
    out.innerHTML = waterOut(p, v) + ` <span class="note">${t("saved")}</span>`;
  });
  const f = document.getElementById("vf");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("vname").value.trim();
    const phone = document.getElementById("vphone").value.trim();
    const pl = document.getElementById("vplant").value;
    const note = document.getElementById("vnote").value.trim();
    const errs = {};
    if (name.length < 3) errs.vname = t("eName");
    if (!/^01[0125][0-9]{8}$/.test(phone)) errs.vphone = t("ePhone");
    if (!pl) errs.vplant = t("ePlant");
    if (note.length < 6) errs.vnote = t("eNote");
    ["vname","vphone","vplant","vnote"].forEach((k) => { document.getElementById("e_" + k).textContent = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    const l = visits();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "SHG-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, name, phone, plant: pl, note, at: new Date().toISOString() });
    localStorage.setItem(KEYV, JSON.stringify(l));
    const box = document.createElement("div");
    box.className = "done";
    box.innerHTML = `<div class="ref">${esc(ref)}</div><p class="note" style="margin:8px 0 0">${t("doneP")}</p>`;
    f.parentNode.insertBefore(box, f.nextSibling);
    f.reset();
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("shagara.lang", lang);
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
