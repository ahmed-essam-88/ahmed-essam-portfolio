/* SEED front-end. The bed and the saved plans stay in this browser. */
const UI = {
  stripcontact:["Allotment desk 01203151804","مكتب الحوش 01203151804"],
  brandsub:["sowing calendar","تقويم البذر"],
  brandname:["تقويم البذر","تقويم البذر"],
  navpackets:["Packets","الباكتات"], navbed:["My bed","حوضي"], navguide:["Guide","دليل"],
  kicker:["packet · month · bed","باكت · شهر · حوض"],
  h1:["Eight packets, twelve months.","تمن باكتات، واتناشر شهر."],
  lead:["Every packet says which months it goes in, how many days it takes and how much room it wants. Pick what you are sowing and the bed keeps the count for the width you have.",
        "كل باكت بيقول بينزل في أنهي شهور، وكام يوم ياخد، وقد إيه مساحة عايز. اختار اللي بتزرعه، والحوض بيحفظ العدد على العرض اللي عندك."],
  sample:["Sample packets: the packets, the months and the beds are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
          "باكتات نموذجية: الباكتات والشهور والأحواض سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."],
  nowH:["Sow this month","ازرع الشهر ده"],
  packetsH:["The packets","الباكتات"],
  monthsH:["The year","السنة"],
  bedH:["My bed","حوضي"],
  bedP:["What you marked, and how much of the bed it takes.","اللي علّمته، وقد إيه بياخد من الحوض."],
  add:["Add to the bed","ضيف للحوض"],
  added:["In the bed","في الحوض"],
  days:["days to harvest","يوم للحصاد"],
  space:["apart","بين كل واحدة"],
  width:["Bed width","عرض الحوض"],
  used:["Used","متاخد"],
  free:["Left","فاضي"],
  save:["Save the bed","احفظ الحوض"],
  saved:["Bed saved","الحوض اتحفظ"],
  savedP:["The plan is below and it stays in this browser.","الخطة تحت وبيفضل في المتصفح ده."],
  none:["Nothing in the bed yet.","مفيش حاجة في الحوض لسه."],
  nofit:["The bed has no room for this packet.","الحوض مفيهوش مكان للباكتة دي."],
  empty:["No packet is sown in this month.","مفيش باكت بينزل الشهر ده."],
  plansH:["Saved plans","الخطط المحفوظة"],
  nonePlan:["No saved plans yet.","مفيش خطط محفوظة لسه."],
  footguide:["How to use SEED (PDF)","طريقة استخدام تقويم البذر (PDF)"],
  fnote:["Sample packets: the packets, the months and the beds are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
         "باكتات نموذجية: الباكتات والشهور والأحواض سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("seed.lang") || "en";
let bed = [];
try { bed = JSON.parse(localStorage.getItem("seed.bed.v1")) || []; } catch (e) { bed = []; }
let lastRef = "";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => FMT.num(n, lang);
const pk = (id) => PACKETS.find((p) => p.id === id);
const monthNow = () => new Date().getMonth();
const KEY = "seed.plans.v1";
const plans = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const cm = () => (lang === "ar" ? "سم" : "cm");
const used = () => bed.reduce((s, id) => s + pk(id).spaceCm, 0);
const free = () => PLOT.bedWidthCm - used();
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navpackets","navbed","navguide","fnote","footguide"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
}
function monthStrip(p) {
  return `<span class="mo">${MONTHS.map((m, i) => `<i class="${p.sow.includes(i) ? "on" : ""}">${num(i + 1)}</i>`).join("")}</span>`;
}
function packetsPage() {
  const now = monthNow();
  const nowList = PACKETS.filter((p) => p.sow.includes(now));
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <h2>${t("nowH")} · ${esc(L(MONTHS[now]))}</h2>
    ${nowList.length ? `<ul class="nowlist">${nowList.map((p) => `<li><span>${esc(L(p.name))} <span class="d">· ${esc(L(p.note))}</span></span><span class="d"><bdi>${num(p.harvest)}</bdi> ${t("days")}</span></li>`).join("")}</ul>` : `<div class="sample">${t("empty")}</div>`}
    <h2>${t("monthsH")}</h2>
    <div class="months">${MONTHS.map((m, i) => `<span class="${i === now ? "now" : ""}">${esc(L(m))}</span>`).join("")}</div>
    <h2>${t("packetsH")}</h2>
    <div class="packets">${PACKETS.map((p) => `<div class="packet">
      <div class="nm">${esc(L(p.name))}</div><div class="lt">${esc(p.latin)}</div>
      <div class="mt"><bdi>${num(p.harvest)}</bdi> ${t("days")} · <bdi>${num(p.spaceCm)} ${esc(cm())}</bdi> ${t("space")}</div>
      ${monthStrip(p)}
      <div class="add"><button class="btn${bed.includes(p.id) ? " on" : ""}" data-add="${p.id}" type="button">${bed.includes(p.id) ? t("added") : t("add")}</button></div>
    </div>`).join("")}</div>
    <div class="err" id="e_add"></div>`;
}
const planNames = (p) => (p.itemIds || []).map((id) => { const k = pk(id); return k ? L(k.name) : ""; }).filter(Boolean);
function bedPage() {
  const l = plans();
  return `<p class="kicker">${t("navbed")}</p>
    <h1>${t("bedH")}</h1>
    <p class="lead">${t("bedP")}</p>
    <div class="sample">${t("width")}: <bdi>${num(PLOT.bedWidthCm)} ${esc(cm())}</bdi> · ${t("used")} <bdi>${num(used())} ${esc(cm())}</bdi> · ${t("free")} <bdi>${num(free())} ${esc(cm())}</bdi></div>
    ${bed.length ? `<ul class="bedlist">${bed.map((id) => `<li><span>${esc(L(pk(id).name))}</span><span class="note"><bdi>${num(pk(id).spaceCm)} ${esc(cm())}</bdi></span></li>`).join("")}</ul>` : `<div class="sample">${t("none")}</div>`}
    <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
    <div class="err" id="e_bed"></div>
    ${lastRef ? `<div class="out"><div class="ref">${esc(lastRef)}</div><p class="note" style="margin:7px 0 0">${t("savedP")}</p></div>` : ""}
    <h2>${t("plansH")}</h2>
    ${l.length ? `<ul class="bedlist">${l.slice().reverse().map((p) => `<li><span><b>${esc(p.ref)}</b> · ${esc(planNames(p).join(lang === "ar" ? "، " : ", "))}</span><span class="note"><bdi>${num(p.used)} ${esc(cm())}</bdi></span></li>`).join("")}</ul>` : `<div class="sample">${t("nonePlan")}</div>`}`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/bed") { el.innerHTML = bedPage(); document.getElementById("navbed").classList.add("on"); }
  else { el.innerHTML = packetsPage(); document.getElementById("navpackets").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.add;
    const slot = document.getElementById("e_add");
    if (bed.includes(id)) { bed = bed.filter((x) => x !== id); }
    else {
      const p = pk(id);
      if (used() + p.spaceCm > PLOT.bedWidthCm) {
        if (slot) slot.textContent = t("nofit") + " " + num(used()) + " + " + num(p.spaceCm) + " " + cm() + " > " + num(PLOT.bedWidthCm) + " " + cm();
        return;
      }
      bed.push(id);
    }
    if (slot) slot.textContent = "";
    localStorage.setItem("seed.bed.v1", JSON.stringify(bed));
    render();
  }));
  const sv = document.getElementById("save");
  if (sv) sv.addEventListener("click", () => {
    const e = document.getElementById("e_bed");
    if (!bed.length) { e.textContent = lang === "ar" ? "ضيف حاجة للحوض الأول." : "Add something to the bed first."; return; }
    e.textContent = "";
    const l = plans();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "SDP-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, itemIds: bed.slice(), used: used(), at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    lastRef = ref; render();
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("seed.lang", lang); render();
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
