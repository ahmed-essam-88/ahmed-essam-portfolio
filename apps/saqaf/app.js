/* SAQAF — one dial, one button. Static app: everything stays on this device. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["spending dial", "قرص المصاريف"],
  spent: ["Spent (EGP)", "اتصرف (جنيه)"],
  left: ["left", "فاضي"],
  over: ["over the cap", "فوق السقف"],
  cap: ["Cap (EGP)", "السقف (جنيه)"],
  add: ["Add an expense", "ضيف مصروف"],
  reset: ["Reset this month", "ابدأ الشهر من جديد"],
  addH: ["Add an expense", "ضيف مصروف"],
  amount: ["Amount in EGP", "المبلغ بالجنيه"],
  what: ["What was it", "كان إيه"],
  save: ["Put it on the dial", "حطه على القرص"],
  close: ["Close", "اقفل"],
  setH: ["Settings", "الإعدادات"],
  capF: ["Monthly cap in EGP", "سقف الشهر بالجنيه"],
  langF: ["Language", "اللغة"],
  apply: ["Apply", "طبّق"],
  hint: ["Long-press the dial for settings", "اضغط مطوّل على القرص للإعدادات"],
  need: ["Type an amount above zero.", "اكتب مبلغ أكبر من صفر."],
  needcap: ["Type a cap above zero.", "اكتب سقف أكبر من صفر."],
  done: ["Added", "اتضاف"],
  resetq: ["Clear every expense this month?", "تمسح كل مصاريف الشهر ده؟"],
  resetdone: ["Month cleared.", "الشهر اتصفّر."],
  note: ["Sample dial: demo records on this device only. No payment, 01203151804 is a contact number.", "قرص نموذجي: سجلات تجريبية على الجهاز ده بس. مفيش دفع، و01203151804 رقم للتواصل."],
  footguide: ["How to use SAQAF (PDF)", "طريقة استخدام سقف (PDF)"],
  fnote: ["Sample dial: the cap and the expenses are demo records kept on this device. No payment is taken and no bank is connected.",
          "قرص نموذجي: السقف والمصاريف سجلات تجريبية على الجهاز ده. مفيش فلوس بتتحصل ومفيش بنك متوصل."],
  footlang: ["Offline · Arabic and English", "بدون إنترنت · عربي وإنجليزي"],
  langBtn: ["العربية", "English"],
  egp: ["EGP", "جنيه"]
};
const K = "saqaf.v1";
const money = (n) => FMT.int(n, lang);
let state = load();
let lang = localStorage.getItem("saqaf.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(K));
    if (v && typeof v.cap === "number" && Array.isArray(v.items)) return v;
  } catch (e) {}
  return { cap: 8000, items: [ { n: "Groceries", a: 1240 }, { n: "Petrol", a: 600 }, { n: "Phone bill", a: 310 } ] };
}
function save() { localStorage.setItem(K, JSON.stringify(state)); }
const spent = () => state.items.reduce((s, x) => s + Number(x.a || 0), 0);
const ratio = () => state.cap > 0 ? spent() / state.cap : 0;

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  ["stripcontact", "brandsub", "fnote", "footlang"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  document.getElementById("footguide").textContent = t("footguide");
  const lb = document.getElementById("langbtn");
  if (lb) {
    lb.textContent = t("langBtn");
    lb.setAttribute("aria-label", t("langF"));
    if (!lb.dataset.bound) {
      lb.dataset.bound = "1";
      lb.addEventListener("click", () => {
        lang = lang === "ar" ? "en" : "ar";
        localStorage.setItem("saqaf.lang", lang);
        render();
      });
    }
  }
  const r = Math.min(1.35, Math.max(0, ratio()));
  const mirror = lang === "ar" ? -1 : 1;
  const angle = (-120 + r * 240) * mirror;    // -120deg empty, +120deg at 135% of cap; mirrored in Arabic
  const left = state.cap - spent();
  const pct = Math.round(ratio() * 100);
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="gauge${lang === "ar" ? " mirror" : ""}" id="dial" role="img" aria-label="${esc(t("spent"))} ${money(spent())} ${esc(t("egp"))}">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <linearGradient id="arc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#4CC9C0"/><stop offset=".62" stop-color="#FFB020"/><stop offset="1" stop-color="#E0453A"/>
          </linearGradient>
        </defs>
        <path d="M 26 150 A 92 92 0 1 1 174 150" fill="none" stroke="#2E363F" stroke-width="12" stroke-linecap="round"/>
        <path d="M 26 150 A 92 92 0 1 1 174 150" fill="none" stroke="url(#arc)" stroke-width="12" stroke-linecap="round"
              stroke-dasharray="360" stroke-dashoffset="${360 - Math.min(1, r) * 360}" opacity=".85"/>
        ${[0, .25, .5, .75, 1].map((f, i) => {
          const a = (-120 + f * 240) * Math.PI / 180;
          const x1 = 100 + Math.sin(a) * 74, y1 = 100 - Math.cos(a) * 74;
          const x2 = 100 + Math.sin(a) * 84, y2 = 100 - Math.cos(a) * 84;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#3C454F" stroke-width="2"/>`;
        }).join("")}
      </svg>
      <div class="needle" style="--a:${angle}deg"></div>
      <div class="hub"></div>
      <div class="readout">
        <span class="num">${money(spent())}</span>
        <span class="unit">${t("spent")}</span>
        <span class="pct">${left >= 0 ? money(left) + " " + t("left") : money(-left) + " " + t("over")} · <bdi dir="ltr">${pct}%</bdi></span>
      </div>
    </div>
    <p class="cap">${t("cap")}: <b>${money(state.cap)}</b> · ${state.items.length} ${lang === "ar" ? "بند" : state.items.length === 1 ? "item" : "items"}</p>
    <div class="actions">
      <button class="chunky" id="addbtn" type="button">${t("add")}</button>
    </div>
    <p class="hint">${t("hint")}</p>
    <div class="scrim" id="scrim"></div>
    <div class="panel" id="panel"></div>`;
  wire();
}

function wire() {
  const panel = document.getElementById("panel");
  const scrim = document.getElementById("scrim");
  const closePanel = () => { panel.classList.remove("open"); scrim.classList.remove("on"); panel.innerHTML = ""; };
  scrim.addEventListener("click", closePanel);

  document.getElementById("addbtn").addEventListener("click", () => openAdd());
  function openAdd() {
    panel.innerHTML = `<h2>${t("addH")}</h2>
      <div class="row">
        <label>${t("amount")}<input id="amt" inputmode="decimal" placeholder="250" autocomplete="off"></label>
        <label>${t("what")}<input id="what" maxlength="40" placeholder="${lang === "ar" ? "عيش ولبن" : "Bread and milk"}" autocomplete="off"></label>
      </div>
      <p class="msg" id="msg"></p>
      <button class="chunky teal" id="savebtn" type="button" style="width:100%">${t("save")}</button>
      <button class="close" id="closebtn" type="button">${t("close")}</button>`;
    panel.classList.add("open"); scrim.classList.add("on");
    const amt = document.getElementById("amt");
    amt.focus();
    const commit = () => {
      const v = Number(String(amt.value).replace(/[^\d.]/g, ""));
      const msg = document.getElementById("msg");
      if (!v || v <= 0) { msg.textContent = t("need"); return; }
      state.items.push({ n: String(document.getElementById("what").value || "").slice(0, 40) || t("add"), a: v });
      save(); closePanel(); render();
    };
    document.getElementById("savebtn").addEventListener("click", commit);
    amt.addEventListener("keydown", (e) => { if (e.key === "Enter") commit(); });
    document.getElementById("closebtn").addEventListener("click", closePanel);
  }

  // long-press on the dial opens settings
  const dial = document.getElementById("dial");
  let timer = null;
  const start = () => { timer = setTimeout(() => { openSettings(); }, 600); };
  const stop = () => { if (timer) { clearTimeout(timer); timer = null; } };
  dial.addEventListener("pointerdown", start);
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => dial.addEventListener(ev, stop));
  dial.addEventListener("contextmenu", (e) => e.preventDefault());

  function openSettings() {
    panel.innerHTML = `<h2>${t("setH")}</h2>
      <div class="row">
        <label>${t("capF")}<input id="capin" inputmode="decimal" value="${state.cap}"></label>
        <label>${t("langF")}<select id="langin" style="width:100%;margin-top:6px;padding:14px 12px;background:#161B21;color:#F4F1E8;border:1px solid #2E363F;border-radius:10px;font:600 16px/1 Inter,sans-serif">
          <option value="en"${lang === "en" ? " selected" : ""}>English</option>
          <option value="ar"${lang === "ar" ? " selected" : ""}>العربية</option>
        </select></label>
      </div>
      <p class="msg" id="msg"></p>
      <button class="chunky" id="applybtn" type="button" style="width:100%">${t("apply")}</button>
      <button class="close" id="resetbtn" type="button">${t("reset")}</button>
      <button class="close" id="closebtn" type="button">${t("close")}</button>`;
    panel.classList.add("open"); scrim.classList.add("on");
    document.getElementById("applybtn").addEventListener("click", () => {
      const c = Number(String(document.getElementById("capin").value).replace(/[^\d.]/g, ""));
      if (!c || c <= 0) { document.getElementById("msg").textContent = t("needcap"); return; }
      state.cap = c; save();
      const l = document.getElementById("langin").value;
      if (l !== lang) { lang = l; localStorage.setItem("saqaf.lang", lang); }
      closePanel(); render();
    });
    document.getElementById("resetbtn").addEventListener("click", () => {
      if (!confirm(t("resetq"))) return;
      state.items = []; save(); closePanel(); render();
    });
    document.getElementById("closebtn").addEventListener("click", closePanel);
  }
}

document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const p = document.getElementById("panel"); if (p) { p.classList.remove("open"); document.getElementById("scrim").classList.remove("on"); } } });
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
