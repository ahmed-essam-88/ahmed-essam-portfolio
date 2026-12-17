/* TIBAA front-end. The queue stays in this browser. */
const UI = {
  stripcontact: ["Night darkroom 01203151804", "دارك روم بالليل 01203151804"],
  brandname: ["طباعة", "طباعة"],
  brandsub: ["darkroom", "دارك روم"],
  navprint: ["Print", "الطباعة"], navqueue: ["Queue", "الطابور"], navguide: ["Guide", "دليل"],
  kicker: ["expose · develop · fix", "تعريض · تحميض · تثبيت"],
  h1: ["One exposure, four baths.", "تعريض واحد، وأربع أحواض."],
  lead: ["Set the paper, the copies and the exposure in seconds, and the strip works out the minutes at every bath and the price before the first sheet goes in.",
         "حدّد الورق والعدد والتعريض بالثواني، والشريط بيحسب الدقايق عند كل حوض والسعر قبل أول ورقة ما تدخل."],
  sample: ["Sample darkroom: the papers, the rates and the queue are demo records kept in this browser. Nothing is printed or charged and 01203151804 is a contact number only.",
           "دارك روم نموذجي: الورق والأسعار والطابور سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطبع أو بتتحاسب فعلاً و01203151804 رقم للتواصل بس."],
  stripH: ["The strip", "الشريط"],
  fCopies: ["Copies", "العدد"], fSeconds: ["Exposure (seconds)", "التعريض (ثانية)"], fPaper: ["Paper", "الورق"],
  rateH: ["Rates in EGP, per print", "الأسعار بالجنيه، للطبعة"],
  totalH: ["Time per print", "وقت الطبعة"], priceH: ["Price (EGP)", "السعر (جنيه)"],
  sec: ["s", "ث"], min: ["min", "دقيقة"],
  save: ["Start the print", "ابدأ الطباعة"],
  queueH: ["Print queue", "طابور الطباعة"],
  none: ["Nothing in the queue yet.", "مفيش حاجة في الطابور لسه."],
  thref: ["Ticket", "التذكرة"], thpaper: ["Paper", "الورق"], thcopies: ["Copies", "العدد"], thprice: ["Price (EGP)", "السعر (جنيه)"],
  errC: ["Copies must be a whole number from 1 to 60.", "العدد لازم يكون رقم صحيح من ١ لـ ٦٠."],
  errS: ["Exposure must be a whole number of seconds from 5 to 120.", "التعريض لازم يكون رقم صحيح بالثواني من ٥ لـ ١٢٠."],
  ready: ["Ready by", "جاهز الساعة"],
  footguide: ["How to use TIBAA (PDF)", "طريقة استخدام طباعة (PDF)"],
  fnote: ["Sample darkroom: the papers, the rates and the queue are demo records kept in this browser. Nothing is printed or charged and 01203151804 is a contact number only.",
          "دارك روم نموذجي: الورق والأسعار والطابور سجلات تجريبية في المتصفح ده. مفيش حاجة بتتطبع أو بتتحاسب فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("tibaa.lang") || "en";
const KEY = "tibaa.queue.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const queue = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
let form = (() => {
  try { const s = JSON.parse(localStorage.getItem("tibaa.form")) || {}; return { n: Number(s.n) || 0, s: Number(s.s) || 0, paper: s.paper || "a4" }; }
  catch (e) { return { n: 0, s: 0, paper: "a4" }; }
})();
const paperOf = (id) => PAPERS.find((x) => x.id === id) || PAPERS[0];
const price = () => form.n * paperOf(form.paper).rate;
const totalSeconds = () => form.s + STEPS.reduce((a, x) => a + x.fixed, 0);
const store = () => localStorage.setItem("tibaa.form", JSON.stringify(form));
const clock = (d) => { const h = d.getHours(), m = d.getMinutes(); return FMT.digits(String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"), lang); };
const readyAt = () => { const d = new Date(); d.setMinutes(d.getMinutes() + Math.ceil(totalSeconds() / 60) * form.n + 15); return d; };
const paperLabel = (id) => { const p = PAPERS.find((x) => x.id === id); return p ? L(p) : id; };

function printPage() {
  const last = queue().slice(-1)[0];
  const ok = form.n >= SHOP.minCopies && form.s >= SHOP.minSeconds;
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("stripH")}</h2>
  <ol class="strip-frames">
    ${STEPS.map((st, i) => {
      const secs = st.id === "expose" ? (ok ? form.s : 0) : st.fixed;
      return `<li class="${st.id === "expose" ? "live" : ""}">
        <span class="no">${FMT.int(i + 1, lang)}</span>
        <span class="nm">${esc(L(st))}</span>
        <span class="tm">${secs ? FMT.int(secs, lang) + " " + t("sec") : "—"}</span>
      </li>`;
    }).join("")}
  </ol>
  <div class="exposure"><div class="beam" data-beam style="width:${ok ? Math.min(100, Math.round(form.s / SHOP.maxSeconds * 100)) : 0}%"></div></div>
  <div class="bench">
    <div class="row"><label for="n">${t("fCopies")}</label><input id="n" type="text" inputmode="numeric" autocomplete="off" value="${form.n ? FMT.digits(String(form.n), lang) : ""}"></div>
    <div class="row"><label for="s">${t("fSeconds")}</label><input id="s" type="text" inputmode="numeric" autocomplete="off" value="${form.s ? FMT.digits(String(form.s), lang) : ""}"></div>
    <div class="row"><span class="lb">${t("fPaper")}</span><div class="opts-wrap"><p class="rate-head">${t("rateH")}</p><div class="opts">${PAPERS.map((p) => `<button type="button" class="opt${form.paper === p.id ? " on" : ""}" data-paper="${p.id}">${esc(L(p))}<span class="pr">${money(p.rate)}</span></button>`).join("")}</div></div></div>
  </div>
  <dl class="ticket">
    <div><dt>${t("totalH")}</dt><dd><span data-total>${ok ? FMT.int(Math.ceil(totalSeconds() / 60), lang) + " " + t("min") : "—"}</span></dd></div>
    <div class="tot"><dt>${t("priceH")}</dt><dd data-price>${ok ? money(price()) : "—"}</dd></div>
  </dl>
  <div class="err" id="e_print"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${esc(paperLabel(last.paper))} · ${esc(FMT.int(last.n, lang))} · ${money(last.price)} · ${t("ready")} ${clock(new Date(last.ready))}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function queuePage() {
  const all = queue().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("queueH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="queue"><thead><tr><th>${t("thref")}</th><th>${t("thpaper")}</th><th>${t("thcopies")}</th><th>${t("thprice")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref" data-label="${t("thref")}">${esc(x.ref)}</td><td data-label="${t("thpaper")}">${esc(paperLabel(x.paper))}</td><td data-label="${t("thcopies")}">${esc(FMT.int(x.n, lang))}</td><td data-label="${t("thprice")}">${money(x.price)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandname", "brandsub", "navprint", "navqueue", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/queue") { el.innerHTML = queuePage(); document.getElementById("navqueue").classList.add("on"); }
  else { el.innerHTML = printPage(); document.getElementById("navprint").classList.add("on"); }
  bind();
}

function refresh() {
  const ok = form.n >= SHOP.minCopies && form.s >= SHOP.minSeconds;
  const tt = document.querySelector("[data-total]"), pr = document.querySelector("[data-price]"), bm = document.querySelector("[data-beam]");
  if (tt) tt.textContent = ok ? FMT.int(Math.ceil(totalSeconds() / 60), lang) + " " + t("min") : "—";
  if (pr) pr.textContent = ok ? money(price()) : "—";
  if (bm) bm.style.width = (ok ? Math.min(100, Math.round(form.s / SHOP.maxSeconds * 100)) : 0) + "%";
  store();
}

function bind() {
  const num = (v) => { const raw = String(v).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim(); return raw === "" ? 0 : Number(raw); };
  const n = document.getElementById("n"), s = document.getElementById("s");
  if (n) n.addEventListener("input", () => { form.n = num(n.value); refresh(); });
  if (s) s.addEventListener("input", () => { form.s = num(s.value); refresh(); });
  document.querySelectorAll("[data-paper]").forEach((b) => b.addEventListener("click", () => { form.paper = b.dataset.paper; render(); }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_print");
    const whole = (x) => Number.isFinite(x) && Math.floor(x) === x;
    if (!whole(form.n) || form.n < SHOP.minCopies || form.n > SHOP.maxCopies) { e.textContent = t("errC"); return; }
    if (!whole(form.s) || form.s < SHOP.minSeconds || form.s > SHOP.maxSeconds) { e.textContent = t("errS"); return; }
    e.textContent = "";
    const all = queue();
    const ref = SHOP.ref + "-26-" + String(all.length + 1).padStart(4, "0");
    all.push({ ref, n: form.n, s: form.s, paper: form.paper, price: price(), ready: readyAt().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("tibaa.lang", lang); render(); });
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
