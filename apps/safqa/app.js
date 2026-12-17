
/* SAFQA — a buy-check deck. Everything stays in this browser. */
const Q = [
  { id: "weekly", w: 2, en: "Will you use it at least once a week?", ar: "هتستخدمه مرة على الأقل كل أسبوع؟",
    hen: "Weekly use is what separates a tool from a toy.", har: "الاستخدام الأسبوعي هو اللي بيفرق بين أداة وحاجة تتفرج عليها." },
  { id: "dupe", w: -2, en: "Do you already own something that does this job?", ar: "عندك حاجة بالفعل بتعمل نفس الشغلانة؟",
    hen: "If you already own it, this is a second one, not a need.", har: "لو عندك حاجة بتعمل كده، دي تانية مش احتياج." },
  { id: "six", w: 2, en: "Will you still be using it in six months?", ar: "هتكون لسه بتستخدمه بعد ست شهور؟",
    hen: "Six months is a fair test of whether the excitement was the product.", har: "ست شهور اختبار عادل إذا كان الحماس هو المنتج نفسه." },
  { id: "broken", w: 1, en: "Is it replacing something that is broken or finished?", ar: "بيحل محل حاجة بايظة أو خلصت؟",
    hen: "Replacing beats adding.", har: "التبديل أحسن من الزيادة." },
  { id: "sale", w: -2, en: "Are you buying it mainly because it is discounted?", ar: "بتشتريه أساسًا لأنه عليه خصم؟",
    hen: "A discount on something you did not need is a cost, not a saving.", har: "خصم على حاجة مش محتاجها تكلفة مش توفير." },
  { id: "budget", w: 2, en: "Can you pay for it without touching money set aside for something else?", ar: "تقدر تدفع من غير ما تلمس فلوس متحجزة لحاجة تانية؟",
    hen: "Money that is already promised is not available money.", har: "الفلوس الموعودة مش فلوس متاحة." }
];
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["buy-check deck", "كوتشينة قبل الشراء"],
  navguide: ["Guide", "دليل"],
  fnote: ["SAFQA keeps everything in this browser: no account, no server, nothing sent anywhere. 01203151804 is a contact number, not a payment target.",
          "سفقة بتحفظ كل حاجة في المتصفح ده: مفيش حساب ولا سيرفر ولا حاجة بتتبعت. و01203151804 رقم للتواصل مش للدفع."],
  footguide: ["How to use SAFQA (PDF)", "طريقة استخدام سفقة (PDF)"],
  startk: ["Before you buy", "قبل ما تشتري"],
  starth: ["Six questions between you and the checkout.", "ست أسئلة بينك وبين الشرا."],
  startp: ["Name the thing and its price, then answer honestly. SAFQA scores the answers and gives you one of three verdicts. Nothing leaves this browser.",
           "اكتب الحاجة وسعرها، وجاوب بصراحة. سفقة بتحسب الإجابات وتديك واحد من تلات قرارات. ومفيش حاجة بتطلع من المتصفح ده."],
  name: ["What are you about to buy?", "هتشتري إيه؟"],
  price: ["Price in EGP", "السعر بالجنيه"],
  begin: ["Start the deck", "ابدأ الكوتشينة"],
  yes: ["Yes", "أيوه"],
  no: ["No", "لأ"],
  maybe: ["Not sure", "مش متأكد"],
  qof: ["Question", "سؤال"],
  of: ["of", "من"],
  buy: ["Buy it", "اشتريه"],
  wait: ["Wait a week", "استنى أسبوع"],
  skip: ["Skip it", "سيبه"],
  score: ["Score", "النتيجة"],
  savedline: ["This keeps EGP {x} in your pocket for now.", "كده بتحتفظ بـ {x} جنيه في جيبك دلوقتي."],
  buylines: ["The answers support it. Buy it once and use it well.", "الإجابات بتدعم الشرا. اشتريه مرة واستخدمه كويس."],
  again: ["Check another thing", "افحص حاجة تانية"],
  history: ["Recent checks", "آخر الفحوصات"],
  saved: ["Kept back so far", "اتوفر لحد دلوقتي"],
  empty: ["Nothing checked yet.", "مفيش حاجة اتفحصت لسه."],
  needname: ["Name the thing and its price first.", "اكتب الحاجة وسعرها الأول."],
  restart: ["Clear the history", "امسح السجل"]
};
const KEY = "safqa.decisions.v1";
let lang = localStorage.getItem("safqa.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hist = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const saveHist = (l) => localStorage.setItem(KEY, JSON.stringify(l));
let item = null, step = 0, score = 0;

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}

function verdictFor(s) { return s >= 5 ? "buy" : s >= 1 ? "wait" : "skip"; }

function renderStart() {
  const list = hist();
  const saved = list.filter((h) => h.verdict !== "buy").reduce((a, h) => a + Number(h.price || 0), 0);
  document.getElementById("app").innerHTML = `
    <div class="card">
      <p class="kicker">${t("startk")}</p>
      <h2>${t("starth")}</h2>
      <p>${t("startp")}</p>
      <div class="field">
        <label>${t("name")}<input id="iname" maxlength="60" placeholder="${lang === "en" ? "Headphones" : "سماعات"}"></label>
        <label>${t("price")}<input id="iprice" type="number" min="0" step="1" value="0"></label>
        <button class="btn" id="begin" type="button">${t("begin")}</button>
      </div>
    </div>
    <section class="history">
      <h3>${t("history")} · ${t("saved")}: ${FMT.int(saved, lang)} ${lang === "ar" ? "جنيه" : "EGP"}</h3>
      ${list.length ? list.slice(0, 8).map((h) => `<div class="hrow"><span><b>${esc(h.name)}</b> · ${h.price} EGP</span><span class="tag ${h.verdict}">${t(h.verdict)}</span></div>`).join("") : `<p class="empty">${t("empty")}</p>`}
      ${list.length ? `<p style="margin-top:14px"><button class="btn ghost" id="clear" type="button">${t("restart")}</button></p>` : ""}
    </section>`;
  document.getElementById("begin").addEventListener("click", () => {
    const name = document.getElementById("iname").value.trim();
    const price = Number(document.getElementById("iprice").value || 0);
    if (!name) { alert(t("needname")); return; }
    item = { name: name.slice(0, 60), price };
    step = 0; score = 0;
    renderCard();
  });
  const clr = document.getElementById("clear");
  if (clr) clr.addEventListener("click", () => { saveHist([]); renderStart(); });
}

function renderCard() {
  const q = Q[step];
  const dots = Q.map((_, i) => `<span class="dot ${i <= step ? "on" : ""}"></span>`).join("");
  document.getElementById("app").innerHTML = `
    <div class="deck">
      <div class="card back2"></div><div class="card back1"></div>
      <div class="card">
        <p class="kicker">${t("qof")} ${step + 1} ${t("of")} ${Q.length} · ${esc(item.name)}</p>
        <h2>${q[lang === "ar" ? "ar" : "en"]}</h2>
        <p>${q[lang === "ar" ? "har" : "hen"]}</p>
        <div class="answers">
          <button class="ans yes" data-a="1" type="button">${t("yes")}</button>
          <button class="ans maybe" data-a="0.5" type="button">${t("maybe")}</button>
          <button class="ans no" data-a="0" type="button">${t("no")}</button>
        </div>
      </div>
    </div>
    <div class="dots">${dots}</div>`;
  document.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => {
    score += Number(b.dataset.a) * q.w;
    step += 1;
    if (step < Q.length) renderCard(); else renderVerdict();
  }));
}

function renderVerdict() {
  const v = verdictFor(score);
  const list = hist();
  list.unshift({ name: item.name, price: item.price, verdict: v, score, at: new Date().toISOString().slice(0, 16).replace("T", " ") });
  saveHist(list);
  document.getElementById("app").innerHTML = `
    <div class="card verdict">
      <p class="kicker">${esc(item.name)} · ${item.price} EGP</p>
      <div class="score">${Math.round(score)}</div>
      <span class="tag ${v}">${t(v)}</span>
      <h2>${t(v)}</h2>
      <p>${v === "buy" ? t("buylines") : t("savedline").replace("{x}", FMT.int(item.price, lang))}</p>
      <div class="answers" style="grid-template-columns:1fr 1fr;margin-top:22px">
        <button class="btn" id="again" type="button">${t("again")}</button>
        <button class="btn ghost" id="back" type="button">${t("history")}</button>
      </div>
    </div>`;
  document.getElementById("again").addEventListener("click", renderStart);
  document.getElementById("back").addEventListener("click", renderStart);
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("safqa.lang", lang);
  applyLang();
  if (item && step < Q.length) renderCard(); else renderStart();
});
applyLang(); renderStart();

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
