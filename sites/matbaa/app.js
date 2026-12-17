/* MATBA'A front-end. The ticket stays in this browser. */
const UI = {
  stripcontact: ["Press desk 01203151804", "مكتب المطبعة 01203151804"],
  brandsub: ["letterpress", "حروف بارزة"],
  brandname: ["مطبعة", "مطبعة"],
  navquote: ["Quote", "تقدير"], navstocks: ["Stocks", "الورق"], navguide: ["Guide", "دليل"],
  kicker: ["sheet · plate · pull", "فرخ · قالب · سحبة"],
  h1: ["Three passes, one sheet.", "تلات مرورات، وفرخ واحد."],
  lead: ["Pick the job, the stock and how many sheets you need. The press adds the paper, the plates and the make-ready, and writes the ticket with a reference you can bring back.",
         "اختار الشغل والورق وعدد الفرخات اللي محتاجها. المطبعة بتجمع الورق والأقلام والتجهيز، وبتكتب التذكرة برقم ترجع بيه."],
  sample: ["Sample press: the stocks, the jobs and the tickets are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
           "مطبعة نموذجية: الورق والشغل والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."],
  jobH: ["The job", "الشغل"],
  stockH: ["The stock", "الورق"],
  qtyH: ["Sheets", "عدد الفرخات"],
  qtyHelp: ["Any number from 50 to 5000.", "أي رقم من ٥٠ لـ ٥٠٠٠."],
  calc: ["Write the ticket", "اكتب التذكرة"],
  paper: ["Paper", "الورق"],
  plates: ["Plates", "الأقلام"],
  setup: ["Make-ready", "التجهيز"],
  total: ["Total (EGP)", "الإجمالي (جنيه)"],
  ticketH: ["The ticket", "التذكرة"],
  ref: ["Reference", "الرقم"],
  none: ["No ticket yet. Write one and it stays in this browser.", "مفيش تذكرة لسه. اكتب واحدة وهتفضل في المتصفح ده."],
  stocksH: ["What is on the shelf", "اللي على الرف"],
  stocksP: ["Five stocks, weighed in grams and priced by the hundred sheets.", "خمس أنواع ورق، بالجرام، وسعرها لكل مية فرخ."],
  thstock: ["Stock", "النوع"], thgsm: ["Weight", "الوزن"], thsize: ["Sheet", "الفرخ"], thprice: ["Per 100 (EGP)", "لكل ١٠٠ (جنيه)"],
  empty: ["—", "—"],
  gsm: ["g/m²", "جم/م²"],
  footguide: ["How to use MATBA'A (PDF)", "طريقة استخدام مطبعة (PDF)"],
  fnote: ["Sample press: the stocks, the jobs and the tickets are demo records kept in this browser. Nothing is ordered and 01203151804 is a contact number only.",
          "مطبعة نموذجية: الورق والشغل والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطلب و01203151804 رقم للتواصل بس."],
  errQty: ["Write a number of sheets between 50 and 5000.", "اكتب عدد فرخات بين ٥٠ و٥٠٠٠."]
};
let lang = localStorage.getItem("matbaa.lang") || "en";
let job = localStorage.getItem("matbaa.job") || JOBS[0].id;
let stock = localStorage.getItem("matbaa.stock") || STOCKS[0].id;
let qty = Number(localStorage.getItem("matbaa.qty") || 250);
const KEY = "matbaa.tickets.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.int(n, lang);
const toLatin = (v) => String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
const qtyText = () => (lang === "ar" ? FMT.digits(String(qty), "ar") : String(qty));
const egp = () => (lang === "ar" ? "جنيه" : "EGP");
const jb = () => JOBS.find((j) => j.id === job) || JOBS[0];
const st = () => STOCKS.find((s) => s.id === stock) || STOCKS[0];
const tickets = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };

function quote(n) {
  const j = jb(), s = st();
  const batches = Math.ceil(n / PRESS.sheetBatch);
  const paper = Math.round(batches * s.price * j.mult);
  const plates = PRESS.plateCount * PRESS.plateCost;
  const setup = PRESS.setup;
  return { batches, paper, plates, setup, total: paper + plates + setup };
}

const jobName = (x) => { const j = JOBS.find((y) => y.id === x.jobId); return j ? L(j) : (x.job || ""); };
const stockName = (x) => { const s2 = STOCKS.find((y) => y.id === x.stockId); return s2 ? L(s2) : (x.stock || ""); };
function quotePage() {
  const q = quote(qty);
  const last = tickets().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <div class="cols">
    <section class="panel">
      <h2><i>01</i>${t("jobH")}</h2>
      <div class="chips">${JOBS.map((j) => `<button type="button" class="chip${j.id === job ? " on" : ""}" data-job="${j.id}">${esc(L(j))}</button>`).join("")}</div>
      <p class="hint">${esc(L(jb().note))}</p>
      <h2><i>02</i>${t("stockH")}</h2>
      <div class="chips">${STOCKS.map((s) => `<button type="button" class="chip${s.id === stock ? " on" : ""}" data-stock="${s.id}">${esc(L(s))}</button>`).join("")}</div>
      <p class="hint"><bdi>${num(st().gsm)}</bdi> ${t("gsm")} · <bdi>${num(st().w)} × ${num(st().h)}</bdi> ${lang === "ar" ? "سم" : "cm"} · <bdi>${num(st().price)}</bdi> ${egp()} ${lang === "ar" ? "لكل ١٠٠ فرخ" : "per 100 sheets"}</p>
      <h2><i>03</i>${t("qtyH")}</h2>
      <label class="field"><span>${t("qtyH")}</span><input id="qty" type="text" inputmode="numeric" autocomplete="off" value="${qtyText()}"><em>${t("qtyHelp")}</em></label>
      <div class="err" id="e_qty"></div>
      <div class="press"><button class="btn" id="write" type="button">${t("calc")}</button></div>
    </section>
    <aside class="ticket">
      <h2><i>04</i>${t("total")}</h2>
      <dl class="lines">
        <dt>${t("paper")} <small>${num(q.batches)} × ${num(st().price)} × ${FMT.dec(jb().mult, lang, 2)}</small></dt><dd>${num(q.paper)} ${egp()}</dd>
        <dt>${t("plates")} <small>${num(PRESS.plateCount)} × ${num(PRESS.plateCost)}</small></dt><dd>${num(q.plates)} ${egp()}</dd>
        <dt>${t("setup")}</dt><dd>${num(q.setup)} ${egp()}</dd>
      </dl>
      <p class="sum"><span>${t("total")}</span><b>${num(q.total)}</b></p>
      <h2><i>05</i>${t("ticketH")}</h2>
      ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(jobName(last))} · ${esc(stockName(last))} · <bdi>${num(last.qty)}</bdi> ${t("qtyH")} · ${num(last.total)} ${egp()}</p></div>` : `<p class="hint">${t("none")}</p>`}
    </aside>
  </div>`;
}

function stocksPage() {
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("stocksH")}</h1>
  <p class="lead">${t("stocksP")}</p>
  <div class="tw"><table><thead><tr><th>${t("thstock")}</th><th>${t("thgsm")}</th><th>${t("thsize")}</th><th>${t("thprice")}</th></tr></thead><tbody>
  ${STOCKS.map((s) => `<tr><td data-label="${t("thstock")}"><b>${esc(L(s))}</b></td><td data-label="${t("thgsm")}"><bdi>${num(s.gsm)}</bdi> ${t("gsm")}</td><td data-label="${t("thsize")}"><bdi>${num(s.w)} × ${num(s.h)}</bdi> ${lang === "ar" ? "سم" : "cm"}</td><td data-label="${t("thprice")}"><bdi>${num(s.price)}</bdi></td></tr>`).join("")}
  </tbody></table></div>`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navquote", "navstocks", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/stocks") { el.innerHTML = stocksPage(); document.getElementById("navstocks").classList.add("on"); }
  else { el.innerHTML = quotePage(); document.getElementById("navquote").classList.add("on"); }
  bind();
}

function bind() {
  document.querySelectorAll("[data-job]").forEach((b) => b.addEventListener("click", () => {
    job = b.dataset.job; localStorage.setItem("matbaa.job", job); render();
  }));
  document.querySelectorAll("[data-stock]").forEach((b) => b.addEventListener("click", () => {
    stock = b.dataset.stock; localStorage.setItem("matbaa.stock", stock); render();
  }));
  const q = document.getElementById("qty");
  if (q) q.addEventListener("input", () => {
    const v = Number(toLatin(q.value).replace(/[^0-9]/g, ""));
    if (Number.isFinite(v) && v > 0) { qty = v; localStorage.setItem("matbaa.qty", String(qty)); }
  });
  const w = document.getElementById("write");
  if (w) w.addEventListener("click", () => {
    const e = document.getElementById("e_qty");
    const v = Number(toLatin(document.getElementById("qty").value).replace(/[^0-9]/g, ""));
    if (!Number.isFinite(v) || v < 50 || v > 5000) { e.textContent = t("errQty"); return; }
    e.textContent = "";
    qty = v; localStorage.setItem("matbaa.qty", String(qty));
    const list = tickets();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "MTB-" + yy + "-" + String(list.length + 1).padStart(4, "0");
    list.push({ ref, jobId: job, stockId: stock, qty, total: quote(v).total, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(list));
    render();
  });
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en"; localStorage.setItem("matbaa.lang", lang); render();
});
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/\bLE\b/g, "جنيه"], [/cm\b/g, "سم"], [/\bmm\b/g, "مم"], [/\bkg\b/g, "كجم"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) {
    var out = "", last = 0, m; KEEP.lastIndex = 0;
    while ((m = KEEP.exec(s))) { out += AR(s.slice(last, m.index)) + m[0]; last = m.index + m[0].length; }
    return out + AR(s.slice(last));
  }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var el = n.parentElement;
        if (!el || el.closest("code,.ref,.acc,script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s;
        for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]);
        s = s.replace(/\s*·\s*/g, "، "); s = convert(s);
        if (s !== o) n.nodeValue = s;
      }
    } catch (e) {}
    busy = false;
  }
  function start() { fix(); try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
})();
