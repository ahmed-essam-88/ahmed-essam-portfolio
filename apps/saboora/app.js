/* SABOORA front-end. The sheets stay in this browser. */
const UI = {
  stripcontact: ["Staff room 01203151804", "غرفة المدرسين 01203151804"],
  brandsub: ["class marks", "درجات الفصل"],
  brandname: ["سبورة", "سبورة"],
  navsheet: ["Sheet", "الكشف"], navsaved: ["Saved", "المحفوظ"], navguide: ["Guide", "دليل"],
  kicker: ["student · mark · average", "طالب · درجة · متوسط"],
  h1: ["Three marks and the average is chalked.", "تلات درجات والمتوسط بيتكتب بالطباشير."],
  lead: ["Write each student's three marks out of twenty. The board works out the average for each student and the average for the class, and a saved sheet keeps the reference.",
         "اكتب تلات درجات لكل طالب من عشرين. اللوحة بتحسب متوسط كل طالب ومتوسط الفصل، والكشف المحفوظ بيحتفظ بالرقم."],
  sample: ["Sample class: the students, the marks and the saved sheets are demo records kept in this browser. Nothing is sent anywhere and 01203151804 is a contact number only.",
           "فصل نموذجي: الطلبة والدرجات والكشوف المحفوظة سجلات تجريبية في المتصفح ده. مفيش حاجة بتتبعت في أي مكان و01203151804 رقم للتواصل بس."],
  sheetH: ["The sheet", "الكشف"],
  thname: ["Student", "الطالب"], th1: ["First", "الأولى"], th2: ["Second", "التانية"], th3: ["Third", "التالتة"], thavg: ["Average", "المتوسط"],
  classH: ["Class average", "متوسط الفصل"],
  save: ["Save the sheet", "احفظ الكشف"],
  savedH: ["Saved sheets", "الكشوف المحفوظة"],
  none: ["No sheet saved yet.", "مفيش كشف محفوظ لسه."],
  errMark: ["A mark must be a number from 0 to 20, in halves.", "الدرجة لازم تكون رقم من ٠ لـ ٢٠، بأنصاف."],
  footguide: ["How to use SABOORA (PDF)", "طريقة استخدام سبورة (PDF)"],
  fnote: ["Sample class: the students, the marks and the saved sheets are demo records kept in this browser. Nothing is sent anywhere and 01203151804 is a contact number only.",
          "فصل نموذجي: الطلبة والدرجات والكشوف المحفوظة سجلات تجريبية في المتصفح ده. مفيش حاجة بتتبعت في أي مكان و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("saboora.lang") || "en";
let marks = (() => { try { return JSON.parse(localStorage.getItem("saboora.marks")) || { s1: [15, 12, 18], s2: [19, 17, 16], s3: [8, 11, 9], s4: [14, 14, 13] }; } catch (e) { return { s1: [15, 12, 18], s2: [19, 17, 16], s3: [8, 11, 9], s4: [14, 14, 13] }; } })();
const KEY = "saboora.sheets.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dec = (n) => FMT.dec(n, lang, 1);
const toLatin = (v) => String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\u066B/g, ".").replace(/\u066C/g, "");
const sheets = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const avg = (arr) => arr.reduce((a, b) => a + Number(b || 0), 0) / arr.length;
const classAvg = () => STUDENTS.reduce((a, s) => a + avg(marks[s.id] || [0, 0, 0]), 0) / STUDENTS.length;
const okMark = (v) => Number.isFinite(v) && v >= 0 && v <= CLASS.maxMark && Math.abs(v * 2 - Math.round(v * 2)) < 1e-9;
/* Averages print with the decimal mark given room, so 17.3 cannot read as 173. */
const avgHtml = (n) => {
  const v = Math.round(Number(n) * 10) / 10;
  if (lang !== "ar") return FMT.dec(v, "en", 1);
  const whole = Math.floor(v);
  const part = String(Math.round((v - whole) * 10));
  return `${FMT.int(whole, lang)}<span class="sep">٫</span>${FMT.digits(part, lang)}`;
};
function sheetPage() {
  const last = sheets().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("sheetH")}</h2>
  <div class="board">
    <div class="hd"><span>${t("thname")}</span><span>${t("th1")}</span><span>${t("th2")}</span><span>${t("th3")}</span><span>${t("thavg")}</span></div>
    ${STUDENTS.map((s) => `<div class="row"><span class="nm">${esc(L(s))}</span>
      ${[0, 1, 2].map((i) => `<label class="cell"><input id="m_${s.id}_${i}" type="text" inputmode="decimal" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(marks[s.id][i]), "ar") : marks[s.id][i]}"></label>`).join("")}
      <span class="av">${avgHtml(avg(marks[s.id] || [0, 0, 0]))}</span></div>`).join("")}
    <div class="row total"><span class="nm">${t("classH")}</span><span></span><span></span><span></span><span class="av">${avgHtml(classAvg())}</span></div>
  </div>
  <div class="err" id="e_form"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${t("classH")} ${avgHtml(last.classAvg)} · <bdi>${FMT.int(last.count, lang)}</bdi></p></div>` : `<p class="hint">${t("none")}</p>`}`;
}
function savedPage() {
  const l = sheets().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("savedH")}</h1>
  <div class="tw"><table><thead><tr><th>${t("savedH")}</th><th>${t("classH")}</th><th>${t("thavg")}</th></tr></thead><tbody>
  ${l.length ? l.map((x) => `<tr><td data-label="${t("savedH")}"><b class="ref">${esc(x.ref)}</b></td><td data-label="${t("classH")}"><bdi>${avgHtml(x.classAvg)}</bdi></td><td data-label="${t("thavg")}">${x.rows.map((r) => `<bdi>${avgHtml(r)}</bdi>`).join(" · ")}</td></tr>`).join("") : `<tr><td colspan="3">${t("none")}</td></tr>`}
  </tbody></table></div>`;
}
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navsheet", "navsaved", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/saved") { el.innerHTML = savedPage(); document.getElementById("navsaved").classList.add("on"); }
  else { el.innerHTML = sheetPage(); document.getElementById("navsheet").classList.add("on"); }
  bind();
}
function bind() {
  STUDENTS.forEach((s) => [0, 1, 2].forEach((i) => {
    const el = document.getElementById("m_" + s.id + "_" + i);
    if (!el) return;
    el.addEventListener("input", () => {
      const v = Number(toLatin(el.value).replace(/[^0-9.]/g, ""));
      marks[s.id][i] = Number.isFinite(v) ? v : 0;
      localStorage.setItem("saboora.marks", JSON.stringify(marks));
      const row = el.closest(".row");
      row.querySelector(".av").innerHTML = avgHtml(avg(marks[s.id]));
      const tot = document.querySelector(".row.total .av");
      if (tot) tot.innerHTML = avgHtml(classAvg());
    });
  }));
  const sv = document.getElementById("save");
  if (sv) sv.addEventListener("click", () => {
    const e = document.getElementById("e_form");
    const bad = STUDENTS.some((s) => marks[s.id].some((v) => !okMark(Number(v))));
    if (bad) { e.textContent = t("errMark"); return; }
    e.textContent = "";
    const l = sheets();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "SBR-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, classAvg: classAvg(), rows: STUDENTS.map((s) => avg(marks[s.id])), count: STUDENTS.length, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("saboora.lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) { var out = "", last = 0, m; KEEP.lastIndex = 0; while ((m = KEEP.exec(s))) { out += AR(s.slice(last, m.index)) + m[0]; last = m.index + m[0].length; } return out + AR(s.slice(last)); }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try { var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { var el = n.parentElement; if (!el || el.closest("code,.ref,script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s; for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]); s = s.replace(/\s*·\s*/g, "، "); s = convert(s); if (s !== o) n.nodeValue = s; }
    } catch (e) {}
    busy = false;
  }
  function start() { fix(); try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
})();
