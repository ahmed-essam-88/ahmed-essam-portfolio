/* MAKHZAN front-end. The ledger stays in this browser. */
const UI = {
  stripcontact: ["Grain store 01203151804", "مخزن الغلال 01203151804"],
  brandname: ["مخزن", "مخزن"],
  brandsub: ["grain store", "مخزن غلال"],
  navintake: ["Intake", "الاستلام"], navbook: ["Stock book", "دفتر المخزن"], navguide: ["Guide", "دليل"],
  kicker: ["crop · kilos · rate", "محصول · كيلو · سعر"],
  h1: ["Every sack on a line.", "كل شوال على سطر."],
  lead: ["Write what came in: the crop, the kilos and the rate. The store adds the value, writes the line in the book and carries the balance down.",
         "اكتب اللي وصل: المحصول والكيلو والسعر. المخزن بيجمع القيمة، وبيكتب السطر في الدفتر، وبيشيل الرصيد لتحت."],
  sample: ["Sample store: the crops, the rates and the ledger are demo records kept in this browser. Nothing is bought or sold and 01203151804 is a contact number only.",
           "مخزن نموذجي: المحاصيل والأسعار والدفتر سجلات تجريبية في المتصفح ده. مفيش بيع ولا شرا فعلاً و01203151804 رقم للتواصل بس."],
  intakeH: ["The intake", "الاستلام"],
  fCrop: ["Crop", "المحصول"], fKg: ["Weight (kg)", "الوزن (كجم)"], rateH: ["Rate (EGP/kg)", "سعر الكيلو (جنيه)"],
  valueH: ["Value (EGP)", "القيمة (جنيه)"], balanceH: ["Balance (EGP)", "الرصيد (جنيه)"],
  kg: ["kg", "كجم"], egp: ["EGP", "جنيه"],
  save: ["Write the line", "اكتب السطر"],
  bookH: ["Stock book", "دفتر المخزن"],
  none: ["The book is empty.", "الدفتر فاضي."],
  thref: ["Line", "السطر"], thcrop: ["Crop", "المحصول"], thkg: ["Weight", "الوزن"], thvalue: ["Value (EGP)", "القيمة (جنيه)"], thbal: ["Balance (EGP)", "الرصيد (جنيه)"],
  errK: ["Weight must be a whole number of kilos from 10 to 5,000.", "الوزن لازم يكون رقم صحيح بالكيلو من ١٠ لـ ٥٠٠٠."],
  ready: ["Written", "اتكتب"],
  footguide: ["How to use MAKHZAN (PDF)", "طريقة استخدام مخزن (PDF)"],
  fnote: ["Sample store: the crops, the rates and the ledger are demo records kept in this browser. Nothing is bought or sold and 01203151804 is a contact number only.",
          "مخزن نموذجي: المحاصيل والأسعار والدفتر سجلات تجريبية في المتصفح ده. مفيش بيع ولا شرا فعلاً و01203151804 رقم للتواصل بس."]
};
let lang = localStorage.getItem("makhzan.lang") || "en";
const KEY = "makhzan.book.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const book = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
let form = (() => {
  try { const s = JSON.parse(localStorage.getItem("makhzan.form")) || {}; return { kg: Number(s.kg) || 0, crop: s.crop || "wheat" }; }
  catch (e) { return { kg: 0, crop: "wheat" }; }
})();
const cropOf = (id) => CROPS.find((x) => x.id === id) || CROPS[0];
const value = () => form.kg * cropOf(form.crop).rate;
const balance = () => book().reduce((a, x) => a + x.value, 0);
const store = () => localStorage.setItem("makhzan.form", JSON.stringify(form));
const stamp = () => { const d = new Date(); return FMT.digits(String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0"), lang); };
const cropLabel = (id) => { const c = CROPS.find((x) => x.id === id); return c ? L(c) : id; };

function intakePage() {
  const last = book().slice(-1)[0];
  const ok = form.kg >= SHOP.minKg;
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <div class="spread">
    <section class="panel">
      <h2>${t("intakeH")}</h2>
      <div class="row"><span class="lb">${t("fCrop")}</span><div class="opts">${CROPS.map((c) => `<button type="button" class="opt${form.crop === c.id ? " on" : ""}" data-crop="${c.id}">${esc(L(c))}</button>`).join("")}</div></div>
      <div class="row"><label for="kg">${t("fKg")}</label><input id="kg" type="text" inputmode="numeric" autocomplete="off" value="${form.kg ? FMT.digits(String(form.kg), lang) : ""}"></div>
      <div class="row"><span class="lb">${t("rateH")}</span><span class="fig" data-rate>${money(cropOf(form.crop).rate)}</span></div>
      <div class="row tot"><span class="lb">${t("valueH")}</span><span class="fig big" data-value>${ok ? money(value()) : "—"}</span></div>
      <div class="err" id="e_line"></div>
      <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
      ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(cropLabel(last.crop))} · ${esc(FMT.int(last.kg, lang))} ${t("kg")} · ${money(last.value)} · ${t("ready")} ${stamp()}</p></div>` : `<p class="hint">${t("none")}</p>`}
    </section>
    <section class="panel ledger">
      <h2>${t("bookH")}</h2>
      ${book().length ? `<table class="book"><thead><tr><th>${t("thref")}</th><th>${t("thcrop")}</th><th>${t("thkg")}</th><th>${t("thvalue")}</th></tr></thead><tbody>
      ${book().slice(-6).reverse().map((x) => `<tr><td class="ref" data-label="${t("thref")}">${esc(x.ref)}</td><td data-label="${t("thcrop")}">${esc(cropLabel(x.crop))}</td><td data-label="${t("thkg")}">${esc(FMT.int(x.kg, lang))}</td><td data-label="${t("thvalue")}">${money(x.value)}</td></tr>`).join("")}
      </tbody><tfoot><tr><td colspan="3">${t("balanceH")}</td><td class="bal">${money(balance())}</td></tr></tfoot></table>` : `<p class="hint">${t("none")}</p>`}
    </section>
  </div>`;
}

function bookPage() {
  const all = book().slice().reverse();
  let run = 0;
  const rows = all.map((x) => { run += x.value; return `<tr><td class="ref" data-label="${t("thref")}">${esc(x.ref)}</td><td data-label="${t("thcrop")}">${esc(cropLabel(x.crop))}</td><td data-label="${t("thkg")}">${esc(FMT.int(x.kg, lang))}</td><td data-label="${t("thvalue")}">${money(x.value)}</td><td data-label="${t("thbal")}">${money(run)}</td></tr>`; }).join("");
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("bookH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="book full"><thead><tr><th>${t("thref")}</th><th>${t("thcrop")}</th><th>${t("thkg")}</th><th>${t("thvalue")}</th><th>${t("thbal")}</th></tr></thead><tbody>${rows}</tbody>
  <tfoot><tr><td colspan="4">${t("balanceH")}</td><td class="bal">${money(balance())}</td></tr></tfoot></table>` : `<p class="hint">${t("none")}</p>`}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandname", "brandsub", "navintake", "navbook", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/book") { el.innerHTML = bookPage(); document.getElementById("navbook").classList.add("on"); }
  else { el.innerHTML = intakePage(); document.getElementById("navintake").classList.add("on"); }
  bind();
}

function refresh() {
  const ok = form.kg >= SHOP.minKg;
  const v = document.querySelector("[data-value]"), r = document.querySelector("[data-rate]");
  if (v) v.textContent = ok ? money(value()) : "—";
  if (r) r.textContent = money(cropOf(form.crop).rate);
  store();
}

function bind() {
  const num = (v) => { const raw = String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim(); return raw === "" ? 0 : Number(raw); };
  const kg = document.getElementById("kg");
  if (kg) kg.addEventListener("input", () => { form.kg = num(kg.value); refresh(); });
  document.querySelectorAll("[data-crop]").forEach((b) => b.addEventListener("click", () => { form.crop = b.dataset.crop; render(); }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_line");
    const whole = (n) => Number.isFinite(n) && Math.floor(n) === n;
    if (!whole(form.kg) || form.kg < SHOP.minKg || form.kg > SHOP.maxKg) { e.textContent = t("errK"); return; }
    e.textContent = "";
    const all = book();
    const ref = SHOP.ref + "-26-" + String(all.length + 1).padStart(4, "0");
    all.push({ ref, crop: form.crop, kg: form.kg, value: value(), at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("makhzan.lang", lang); render(); });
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
  document.addEventListener("DOMContentLoaded", function () { fix(); var mo = new MutationObserver(fix); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); });
  setTimeout(fix, 60); setTimeout(fix, 400);
})();
