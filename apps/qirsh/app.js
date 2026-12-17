/* QIRSH front-end. The receipts stay in this browser. */
const UI = {
  stripcontact: ["Counter desk 01203151804", "مكتب الكاشير 01203151804"],
  brandsub: ["change machine", "ماكينة فكة"],
  brandname: ["فكة", "فكة"],
  navchange: ["Change", "الفكة"], navreceipts: ["Receipts", "الإيصالات"], navguide: ["Guide", "دليل"],
  kicker: ["total · cash · change", "الإجمالي · الكاش · الفكة"],
  h1: ["Round it, then count the change.", "قرّبها، وبعدها عدّ الفكة."],
  lead: ["Write the bill total and the cash handed over. The machine rounds the total to the nearest quarter pound, works out the change and breaks it into the notes and coins the counter keeps.",
         "اكتب إجمالي الفاتورة والكاش اللي اتسلّم. الماكينة بتقرّب الإجمالي لأقرب ربع جنيه، وبتطلع الفكة، وبتفصّلها على الفئات اللي الكاشير عنده."],
  sample: ["Sample counter: the amounts and the receipts are demo records kept in this browser. Nothing is charged and 01203151804 is a contact number only.",
           "كاشير نموذجي: المبالغ والإيصالات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتحصل و01203151804 رقم للتواصل بس."],
  totalH: ["Bill total", "إجمالي الفاتورة"],
  cashH: ["Cash given", "الكاش المستلم"],
  egp: ["EGP", "جنيه"],
  roundedH: ["Rounded total", "الإجمالي بعد التقريب"],
  changeH: ["Change", "الفكة"],
  countH: ["Count", "العدد"],
  receipt: ["Print the receipt", "اطبع الإيصال"],
  none: ["No receipt yet. Print one and it stays in this browser.", "مفيش إيصال لسه. اطبع واحد وهيفضل في المتصفح ده."],
  thref: ["Receipt", "الإيصال"], thtotal: ["Total", "الإجمالي"], thcash: ["Cash", "الكاش"], thchange: ["Change", "الفكة"],
  errTotal: ["Write a total from 1 to 5000.", "اكتب إجمالي من ١ لـ ٥٠٠٠."],
  errCash: ["Cash given must be at least the rounded total.", "الكاش المستلم لازم يكون على الأقل الإجمالي بعد التقريب."],
  footguide: ["How to use QIRSH (PDF)", "طريقة استخدام فكة (PDF)"],
  fnote: ["Sample counter: the amounts and the receipts are demo records kept in this browser. Nothing is charged and 01203151804 is a contact number only.",
          "كاشير نموذجي: المبالغ والإيصالات سجلات تجريبية في المتصفح ده. مفيش حاجة بتتحصل و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("qirsh.lang") || "en";
let total = Number(localStorage.getItem("qirsh.total") || 137.4);
let cash = Number(localStorage.getItem("qirsh.cash") || 200);
const KEY = "qirsh.receipts.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const toLatin = (v) => String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\u066B/g, ".").replace(/\u066C/g, "");
const money = (n) => FMT.num(Math.round(n * 100) / 100, lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const round25 = (n) => Math.round(n / COUNTER.step) * COUNTER.step;
/* Money drawn as a whole part and a raised fraction, so the mark is visible at a glance. */
const frac = (n) => {
  const v = Math.round(Number(n) * 100) / 100;
  const whole = Math.floor(v);
  const part = String(Math.round((v - whole) * 100)).padStart(2, "0");
  const sep = lang === "ar" ? "٫" : ".";
  return `<span class="pp">${FMT.int(whole, lang)}</span><span class="sep">${sep}</span><span class="fr">${FMT.digits(part, lang)}</span>`;
};
const receipts = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
function breakdown(change) {
  let left = Math.round(change * 100);
  return DENOMS.map((d) => {
    const unit = Math.round(d.v * 100);
    const n = Math.floor(left / unit);
    left -= n * unit;
    return { d, n };
  }).filter((x) => x.n > 0);
}
function changePage() {
  const r = round25(total);
  const change = Math.max(0, cash - r);
  const rows = breakdown(change);
  const last = receipts().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <div class="leds">
    <label class="field"><span>${t("totalH")}</span><input id="total" type="text" inputmode="decimal" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(total), "ar") : total}"></label>
    <label class="field"><span>${t("cashH")}</span><input id="cash" type="text" inputmode="decimal" autocomplete="off" value="${lang === "ar" ? FMT.digits(String(cash), "ar") : cash}"></label>
    <div class="readout"><span>${t("roundedH")}</span><b>${frac(r)}</b></div>
    <div class="readout big"><span>${t("changeH")}</span><b>${frac(change)}</b></div>
  </div>
  <div class="err" id="e_form"></div>
  <h2>${t("changeH")}</h2>
  <div class="coins">${rows.length ? rows.map((x) => `<div class="coin"><span class="dn">${esc(L(x.d))}</span><span class="ct">${FMT.int(x.n, lang)}</span></div>`).join("") : `<div class="coin"><span class="dn">—</span><span class="ct">—</span></div>`}</div>
  <div class="act"><button class="btn" id="print" type="button">${t("receipt")}</button></div>
  <div class="out-block">
    ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${t("thtotal")} ${frac(last.total)} · ${t("thcash")} ${frac(last.cash)} · ${t("thchange")} ${frac(last.change)}</p></div>` : `<p class="hint">${t("none")}</p>`}
  </div>`;
}
function receiptsPage() {
  const l = receipts().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("navreceipts")}</h1>
  <div class="tw"><table><thead><tr><th>${t("thref")}</th><th>${t("thtotal")}</th><th>${t("thcash")}</th><th>${t("thchange")}</th></tr></thead><tbody>
  ${l.length ? l.map((x) => `<tr><td data-label="${t("thref")}"><b class="ref">${esc(x.ref)}</b></td><td data-label="${t("thtotal")}"><bdi>${money(x.total)}</bdi></td><td data-label="${t("thcash")}"><bdi>${money(x.cash)}</bdi></td><td data-label="${t("thchange")}"><bdi>${money(x.change)}</bdi></td></tr>`).join("") : `<tr><td colspan="4">${t("none")}</td></tr>`}
  </tbody></table></div>`;
}
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navchange", "navreceipts", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/receipts") { el.innerHTML = receiptsPage(); document.getElementById("navreceipts").classList.add("on"); }
  else { el.innerHTML = changePage(); document.getElementById("navchange").classList.add("on"); }
  bind();
}
function bind() {
  const tot = document.getElementById("total"), csh = document.getElementById("cash");
  const sync = () => {
    const a = Number(toLatin(tot.value).replace(/[^0-9.]/g, "") || "0");
    const b = Number(toLatin(csh.value).replace(/[^0-9.]/g, "") || "0");
    if (Number.isFinite(a) && a > 0) { total = a; localStorage.setItem("qirsh.total", String(total)); }
    if (Number.isFinite(b) && b > 0) { cash = b; localStorage.setItem("qirsh.cash", String(cash)); }
    const r = round25(total), ch = Math.max(0, cash - r);
    const b1 = document.querySelectorAll(".readout b");
    if (b1.length === 2) { b1[0].innerHTML = frac(r); b1[1].innerHTML = frac(ch); }
    const rows = breakdown(ch), box = document.querySelector(".coins");
    if (box) box.innerHTML = rows.length ? rows.map((x) => `<div class="coin"><span class="dn">${esc(L(x.d))}</span><span class="ct">${FMT.int(x.n, lang)}</span></div>`).join("") : `<div class="coin"><span class="dn">—</span><span class="ct">—</span></div>`;
  };
  if (tot) tot.addEventListener("input", sync);
  if (csh) csh.addEventListener("input", sync);
  const p = document.getElementById("print");
  if (p) p.addEventListener("click", () => {
    const e = document.getElementById("e_form");
    const a = Number(toLatin(document.getElementById("total").value).replace(/[^0-9.]/g, "") || "0");
    const b = Number(toLatin(document.getElementById("cash").value).replace(/[^0-9.]/g, "") || "0");
    if (!Number.isFinite(a) || a < COUNTER.minTotal || a > COUNTER.maxTotal) { e.textContent = t("errTotal"); return; }
    const r = round25(a);
    if (!Number.isFinite(b) || b < r) { e.textContent = t("errCash"); return; }
    e.textContent = ""; total = a; cash = b;
    localStorage.setItem("qirsh.total", String(total)); localStorage.setItem("qirsh.cash", String(cash));
    const l = receipts();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "QRS-" + yy + "-" + String(l.length + 1).padStart(4, "0");
    l.push({ ref, total: r, cash: b, change: Math.round((b - r) * 100) / 100, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(l));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("qirsh.lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/\bLE\b/g, "جنيه"]];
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
