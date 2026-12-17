
/* TAQSEEM — bill splitter. Nothing leaves this browser. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["bill splitter", "تقسيم الحساب"],
  navguide: ["Guide", "دليل"],
  fnote: ["TAQSEEM works out the split and nothing else: no account, no server, no payment. 01203151804 is a contact number, not a payment target.",
          "تقسييم بيحسب التقسيم وبس: مفيش حساب ولا سيرفر ولا دفع. و01203151804 رقم للتواصل مش للدفع."],
  footguide: ["How to use TAQSEEM (PDF)", "طريقة استخدام تقسييم (PDF)"],
  bill: ["Bill", "الحساب"],
  people: ["People", "الأشخاص"],
  tip: ["Tip", "البقشيش"],
  extra: ["Extras", "إضافات"],
  split: ["Split it", "قسّمه"],
  total: ["Total", "الإجمالي"],
  each: ["Each pays", "كل واحد"],
  roundup: ["Round up to the nearest 5", "قرّب لأقرب ٥"],
  rounded: ["Rounded up", "بعد التقريب"],
  leftover: ["Extra from rounding", "الزيادة من التقريب"],
  summary: ["Copy the summary", "انسخ الملخص"],
  copied: ["Copied.", "اتنسخ."],
  back: ["Back", "رجوع"],
  needbill: ["Enter the bill first.", "اكتب الحساب الأول."],
  needpeople: ["At least one person.", "شخص واحد على الأقل."],
  shares: ["Shares", "الأنصبة"],
  even: ["Split evenly", "بالتساوي"],
  weighted: ["Split by shares", "بالحصص"],
  addshare: ["Add a person", "ضيف شخص"],
  name: ["Name", "الاسم"],
  share: ["Share", "الحصة"],
  remove: ["Remove", "شيل"],
  summaryline: ["Bill {b} + tip {t} + extras {e} = {total}, split {n} ways = {each} each.", "الحساب {b} + بقشيش {t} + إضافات {e} = {total}، على {n} = {each} للفرد."],
  sample: ["Nothing is charged here. This only does the arithmetic.", "مفيش أي مبلغ بيتحصل هنا. ده بيحسب الأرقام وبس."]
};
let lang = localStorage.getItem("taqseem.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const defaultName = (i) => (lang === "ar" ? "شخص " + (i + 1) : "Person " + (i + 1));
const money = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let state = { bill: 0, people: 2, tip: 10, extra: 0, mode: "even", shares: [], round: false };

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  app.innerHTML = `
    <p class="k">${t("bill")} · ${t("people")} · ${t("tip")}</p>
    <h1 class="big"><span id="biglabel">${state.mode === "even" ? t("each") : t("total")}</span><br><span id="bigval">0.00</span></h1>
    <div class="grid" style="margin-top:22px">
      <label>${t("bill")}<input id="bill" type="number" min="0" step="0.5" value="${state.bill}"></label>
      <label>${t("people")}<input id="people" type="number" min="1" step="1" value="${state.people}"></label>
      <label>${t("tip")} %<input id="tip" type="number" min="0" step="1" value="${state.tip}"></label>
      <label>${t("extra")}<input id="extra" type="number" min="0" step="0.5" value="${state.extra}"></label>
    </div>
    <div class="chips">
      <button class="chip" id="m-even" aria-pressed="${state.mode === "even"}">${t("even")}</button>
      <button class="chip" id="m-share" aria-pressed="${state.mode === "weighted"}">${t("weighted")}</button>
      <button class="chip" id="round" aria-pressed="${state.round}">${t("roundup")}</button>
    </div>
    <div id="sharebox"></div>
    <div class="rows" id="rows"></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="ghost solid" id="calc" type="button">${t("split")}</button>
      <button class="ghost" id="copy" type="button">${t("summary")}</button>
    </div>
    <p class="note">${t("sample")}</p>
    <div id="out"></div>`;
  const bind = (id, key) => document.getElementById(id).addEventListener("input", (e) => {
    state[key] = Number(e.target.value || 0);
    if (key === "people") state.people = Math.max(1, Math.round(state.people));
    update();
  });
  bind("bill", "bill"); bind("people", "people"); bind("tip", "tip"); bind("extra", "extra");
  document.getElementById("m-even").addEventListener("click", () => { state.mode = "even"; render(); });
  document.getElementById("m-share").addEventListener("click", () => { state.mode = "weighted"; render(); });
  document.getElementById("round").addEventListener("click", () => { state.round = !state.round; render(); });
  document.getElementById("calc").addEventListener("click", update);
  document.getElementById("copy").addEventListener("click", () => {
    const r = calc();
    const line = t("summaryline").replace("{b}", money(state.bill)).replace("{t}", money(r.tip)).replace("{e}", money(state.extra))
      .replace("{total}", money(r.total)).replace("{n}", state.mode === "even" ? state.people : state.shares.length || 1).replace("{each}", money(r.each));
    navigator.clipboard?.writeText(line).then(() => { document.getElementById("out").textContent = t("copied"); }, () => {});
  });
  renderShares();
  update();
}

function renderShares() {
  const box = document.getElementById("sharebox");
  if (state.mode !== "weighted") { box.innerHTML = ""; return; }
  if (!state.shares.length) state.shares = [{ n: "", w: 1 }, { n: "", w: 1 }];
  box.innerHTML = `
    <p class="k" style="margin-top:20px">${t("shares")}</p>
    ${state.shares.map((p, i) => `<div class="grid" style="grid-template-columns:2fr 1fr auto;gap:10px;margin-top:8px">
      <label>${t("name")}<input data-n="${i}" value="${esc(p.n || defaultName(i))}" maxlength="30"></label>
      <label>${t("share")}<input data-w="${i}" type="number" min="0" step="0.5" value="${p.w}"></label>
      <label>&nbsp;<button class="ghost" data-rm="${i}" type="button">${t("remove")}</button></label>
    </div>`).join("")}
    <p style="margin-top:10px"><button class="ghost" id="addshare" type="button">${t("addshare")}</button></p>`;
  box.querySelectorAll("[data-n]").forEach((el) => el.addEventListener("input", () => {
    const i = Number(el.dataset.n);
    state.shares[i].n = el.value === defaultName(i) ? "" : el.value;
    update();
  }));
  box.querySelectorAll("[data-w]").forEach((el) => el.addEventListener("input", () => { state.shares[Number(el.dataset.w)].w = Number(el.value || 0); update(); }));
  box.querySelectorAll("[data-rm]").forEach((el) => el.addEventListener("click", () => { state.shares.splice(Number(el.dataset.rm), 1); render(); }));
  document.getElementById("addshare").addEventListener("click", () => {
    state.shares.push({ n: "", w: 1 });
    render();
  });
}

function calc() {
  const base = Number(state.bill || 0);
  const tip = base * (Number(state.tip || 0) / 100);
  const extra = Number(state.extra || 0);
  const total = base + tip + extra;
  const n = state.mode === "even" ? Math.max(1, Math.round(state.people)) : Math.max(1, state.shares.filter((s) => Number(s.w) > 0).length);
  let each = total / n;
  if (state.round) each = Math.ceil(each / 5) * 5;
  let collected = each * n;
  if (state.mode === "weighted") {
    const tw = state.shares.reduce((a, x) => a + Number(x.w || 0), 0) || 1;
    collected = state.shares.reduce((a, p) => {
      const amt = total * (Number(p.w || 0) / tw);
      return a + (state.round ? Math.ceil(amt / 5) * 5 : amt);
    }, 0);
  }
  return { base, tip, extra, total, n, each, collected };
}

function update() {
  const r = calc();
  const label = document.getElementById("biglabel");
  const big = document.getElementById("bigval");
  if (label) label.textContent = state.mode === "even" ? t("each") : t("total");
  if (big) big.textContent = money(state.mode === "even" ? r.each : r.total);
  document.getElementById("rows").innerHTML = `
    <div class="row"><span>${t("bill")}</span><b>${money(r.base)}</b></div>
    <div class="row"><span>${t("tip")} ${state.tip}%</span><b>${money(r.tip)}</b></div>
    <div class="row"><span>${t("extra")}</span><b>${money(r.extra)}</b></div>
    <div class="row"><span>${t("total")}</span><b>${money(r.total)}</b></div>
    <div class="row"><span>${state.mode === "even" ? t("people") : t("shares")}</span><b>${r.n}</b></div>
    ${state.round ? `<div class="row"><span>${t("leftover")}</span><b>${money(r.collected - r.total)}</b></div>` : ""}
    ${state.mode === "weighted" ? state.shares.map((p) => {
      const tw = state.shares.reduce((a, x) => a + Number(x.w || 0), 0) || 1;
      const amt = r.total * (Number(p.w || 0) / tw);
      return `<div class="row"><span>${esc(p.n || defaultName(state.shares.indexOf(p)))} · ${p.w}</span><b>${money(state.round ? Math.ceil(amt / 5) * 5 : amt)}</b></div>`;
    }).join("") : ""}`;
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("taqseem.lang", lang);
  render();
});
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
        s = convert(s);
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
