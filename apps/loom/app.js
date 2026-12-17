/* LOOM front-end. Counts and plans stay in this browser. */
const UI = {
  stripcontact:["Studio line 01203151804","خط الاستوديو 01203151804"],
  brandsub:["row counter","عدّاد الغرز"],
  brandname:["عدّاد الغرز","عدّاد الغرز"],
  navwork:["Chart","المخطط"],
  navyarn:["Yarn","الصوف"],
  navguide:["Guide","دليل"],
  kicker:["pattern · row counter · stitch chart","باترون · عدّاد سطور · مخطط غرز"],
  h1:["Count the row, see the stitch.","عدّ السطر، وشوف الغرزة."],
  lead:["Pick a pattern, and the chart draws it stitch by stitch. The counter keeps your row and your repeat, the chart marks the row you are on, and the yarn page turns rows into metres and skeins before you cast on.",
        "اختار باترون، والمخطط بيرسمه غرزة غرزة. والعدّاد بيحفظ سطرك ودورتك، والمخطط بيعلم على السطر اللي إنت فيه، وصفحة الصوف بتحوّل السطور لمترات وشلل قبل ما تبدأ."],
  sample:["Sample patterns: the patterns, the counts and the yarn figures are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
          "باترونات نموذجية: الباترونات والعدّادات وأرقام الصوف سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."],
  patsH:["The pattern","الباترون"],
  countH:["Row counter","عدّاد السطور"],
  rowOf:["of","من"],
  rowsWord:["rows","سطر"],
  repH:["Repeat","الدورة"],
  repOf:["of","من"],
  chartH:["Stitch chart","مخطط الغرز"],
  chartP:["One square is one stitch. The outlined row is the row you are on.","مربع واحد = غرزة. والسطر المحدد هو اللي إنت فيه."],
  legendK:["Knit","عدل"],
  legendP:["Purl","مقلوب"],
  legendY:["Yarn over","لفّة"],
  legendD:["Decrease","تنقيص"],
  ruleH:["How the row goes","السطر بيمشي إزاي"],
  add:["Next row","السطر اللي بعده"],
  back:["Back a row","رجّع سطر"],
  reset:["Start again","ابدأ من الأول"],
  saved:["Kept in this browser.","متخزن في المتصفح ده."],
  donePat:["Pattern finished.","الباترون خلص."],
  yarnH:["Yarn","الصوف"],
  yarnP:["Rows you will knit, and how much one skein holds. The figures come out in metres and skeins.","عدد السطور اللي هتحيكها، والسكل بيمسك قد إيه. والنتيجة بالمتر والشلل."],
  fRows:["Rows","السطور"],
  fSkein:["Metres per skein","متر في الشلة"],
  calc:["Work it out","احسب"],
  eRows:["Write how many rows, at least 1.","اكتب عدد سطور، ١ على الأقل."],
  eSkein:["Write the metres in a skein, at least 10.","اكتب أمتار الشلة، ١٠ على الأقل."],
  outH:["The plan","الخطة"],
  oRows:["Rows","السطور"],
  oMetres:["Metres","المترات"],
  oSkein:["Skeins","الشلل"],
  oPerRow:["Metres a row","متر السطر"],
  oNote:["Round up to whole skeins, and add one for the cast on and the sew up.","قرّب لشلل كاملة، وزوّد شلة للتثبيت والخياطة."],
  needPat:["Pick a pattern first.","اختار باترون الأول."],
  footguide:["How to use LOOM (PDF)","طريقة استخدام عدّاد الغرز (PDF)"],
  fnote:["Sample patterns: the patterns, the counts and the yarn figures are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
         "باترونات نموذجية: الباترونات والعدّادات وأرقام الصوف سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("loom.lang") || "en";
let pid = localStorage.getItem("loom.pat") || "scarf";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const num = (n) => FMT.num(n, lang);
const pat = (id) => PATTERNS.find((p) => p.id === id) || PATTERNS[0];
const KEY = "loom.rows.v1";
const store = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const rowOf = (id) => { const s = store(); return Math.min(Math.max(1, Number(s[id] || 1)), pat(id).rows); };
const setRow = (id, r) => { const s = store(); s[id] = r; localStorage.setItem(KEY, JSON.stringify(s)); };

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact","brandsub","brandname","navwork","navyarn","navguide","fnote","footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function chart(p, row) {
  const rows = chartRows(p);
  const cells = [];
  rows.forEach((r, i) => {
    r.forEach((c) => { cells.push(`<div class="cell ${c}${i + 1 === row ? " rowmark" : ""}"></div>`); });
  });
  return `<div class="chart" style="grid-template-columns:repeat(${p.sts},minmax(0,1fr))">${cells.join("")}</div>`;
}
function workPage() {
  const p = pat(pid), row = rowOf(p.id);
  const repeat = Math.min(Math.floor((row - 1) / p.rep) + 1, Math.ceil(p.rows / p.rep));
  return `<p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}</h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample">${t("sample")}</div>
    <h2>${t("patsH")}</h2>
    <div class="pats">${PATTERNS.map((x) => `<button class="pat${x.id === p.id ? " on" : ""}" data-pat="${x.id}" type="button">${esc(L(x.name))}<small>${num(x.sts)} × ${num(x.rows)}</small></button>`).join("")}</div>
    <div class="panel">
      <div class="card"><h3>${t("countH")}</h3>
        <div class="big">${num(row)}</div>
        <div class="sub">${t("rowOf")} ${num(p.rows)} ${t("rowsWord")}</div>
        <div class="act">
          <button class="btn terra" data-step="1" type="button">${t("add")}</button>
          <button class="btn" data-step="-1" type="button">${t("back")}</button>
          <button class="btn" data-step="0" type="button">${t("reset")}</button>
        </div>
      </div>
      <div class="card"><h3>${t("repH")}</h3>
        <div class="big">${num(repeat)}</div>
        <div class="sub">${t("repOf")} ${num(Math.ceil(p.rows / p.rep))}</div>
        <div class="sub">${esc(L(p.rule))}</div>
      </div>
    </div>
    <h2>${t("chartH")}</h2>
    <p class="note">${t("chartP")}</p>
    <div class="chartbox">${chart(p, row)}</div>
    <div class="legend"><span><i class="k"></i>${t("legendK")}</span><span><i class="p"></i>${t("legendP")}</span><span><i class="y"></i>${t("legendY")}</span><span><i class="d"></i>${t("legendD")}</span></div>
    <p class="note">${t("saved")}</p>`;
}
function yarnPage() {
  const p = pat(pid);
  const rows = p.rows, skein = p.yarn.skein;
  const metres = Math.round(rows * p.yarn.perRow);
  const skeins = Math.ceil(metres / skein);
  return `<p class="kicker">${t("navyarn")}</p>
    <h1>${t("yarnH")}</h1>
    <p class="lead">${t("yarnP")}</p>
    <form id="yf" novalidate><div class="form">
      <div class="f"><label for="yrows">${t("fRows")}</label><input id="yrows" inputmode="numeric" value="${num(rows)}"><div class="err" id="e_yrows"></div></div>
      <div class="f"><label for="yskein">${t("fSkein")}</label><input id="yskein" inputmode="numeric" value="${num(skein)}"><div class="err" id="e_yskein"></div></div>
    </div><div class="act"><button class="btn" type="submit">${t("calc")}</button></div></form>
    <div class="out" id="yout">${yarnOut(rows, skein, p)}</div>`;
}
function yarnOut(rows, skein, p) {
  const metres = Math.round(rows * p.yarn.perRow);
  const skeins = Math.ceil(metres / skein);
  return `<h3>${t("outH")}</h3>
    <div class="sub">${t("oRows")}: <bdi>${num(rows)}</bdi></div>
    <div class="sub">${t("oPerRow")}: <bdi>${p.yarn.perRow}</bdi></div>
    <div class="sub">${t("oMetres")}: <bdi>${num(metres)}</bdi></div>
    <div class="big">${num(skeins)}</div>
    <div class="sub">${t("oSkein")} · ${esc(L(p.name))}</div>
    <p class="note">${t("oNote")}</p>`;
}
function render() {
  applyLang();
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/yarn") { el.innerHTML = yarnPage(); document.getElementById("navyarn").classList.add("on"); }
  else { el.innerHTML = workPage(); document.getElementById("navwork").classList.add("on"); }
  bind();
}
function bind() {
  document.querySelectorAll("[data-pat]").forEach((b) => b.addEventListener("click", () => { pid = b.dataset.pat; localStorage.setItem("loom.pat", pid); render(); }));
  document.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => {
    const p = pat(pid), step = Number(b.dataset.step);
    let r = rowOf(p.id);
    r = step === 0 ? 1 : Math.min(Math.max(1, r + step), p.rows);
    setRow(p.id, r); render();
  }));
  const f = document.getElementById("yf");
  if (f) f.addEventListener("submit", (e) => {
    e.preventDefault();
    const p = pat(pid);
    const rawRows = document.getElementById("yrows").value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[^0-9]/g, "");
    const rawSkein = document.getElementById("yskein").value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[^0-9]/g, "");
    const rows = Number(rawRows), skein = Number(rawSkein);
    const errs = {};
    if (!rows || rows < 1) errs.yrows = t("eRows");
    if (!skein || skein < 10) errs.yskein = t("eSkein");
    ["yrows","yskein"].forEach((k) => { document.getElementById("e_" + k).textContent = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    document.getElementById("yout").innerHTML = yarnOut(rows, skein, p);
  });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("loom.lang", lang); render();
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
