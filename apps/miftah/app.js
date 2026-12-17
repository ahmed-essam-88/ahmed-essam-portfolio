/* MIFTAH front-end. The log stays in this browser. */
const UI = {
  stripcontact: ["Front desk 01203151804", "مكتب الاستقبال 01203151804"],
  brandsub: ["key cabinet", "لوحة المفاتيح"],
  brandname: ["مفتاح", "مفتاح"],
  navboard: ["Cabinet", "اللوحة"], navlog: ["Log", "السجل"], navguide: ["Guide", "دليل"],
  kicker: ["hook · key · holder", "علاقة · مفتاح · مستلم"],
  h1: ["Every key has a hook and a name.", "كل مفتاح له علاقة واسم."],
  lead: ["Pick a key, write who is taking it, and the cabinet records the issue. Bring the key back and the same hook returns it to the board. Every move is kept in the log with a reference.",
         "اختار مفتاح، واكتب مين بياخده، واللوحة بتسجل التسليم. ولما المفتاح يرجع، نفس العلاقة بترجعه للوحة. وكل حركة بتتحفظ في السجل برقم."],
  sample: ["Sample cabinet: the keys, the staff names and the log are demo records kept in this browser. Nothing is issued for real and 01203151804 is a contact number only.",
           "لوحة نموذجية: المفاتيح وأسماء الموظفين والسجل سجلات تجريبية في المتصفح ده. مفيش حاجة بتتسلّم فعلاً و01203151804 رقم للتواصل بس."],
  boardH: ["The board", "اللوحة"],
  takeH: ["Take a key", "سلّم مفتاح"],
  nameH: ["Name of the holder", "اسم المستلم"],
  take: ["Issue the key", "سلّم المفتاح"],
  back: ["Return", "رجّع"],
  out: ["Out", "مسلّم"],
  in: ["On the hook", "على العلاقة"],
  none: ["No key is out.", "مفيش مفتاح مسلّم."],
  logH: ["The log", "السجل"],
  noneLog: ["Nothing in the log yet.", "مفيش حاجة في السجل لسه."],
  thref: ["Reference", "الرقم"], thkey: ["Key", "المفتاح"], thwho: ["Holder", "المستلم"], thwhat: ["Move", "الحركة"], thwhen: ["Time", "الوقت"],
  issued: ["Issued", "تسليم"], returned: ["Returned", "استرجاع"],
  errName: ["Write the holder's name, three letters or more.", "اكتب اسم المستلم، تلات حروف أو أكتر."],
  errKey: ["Pick a key that is on the hook.", "اختار مفتاح على العلاقة."],
  footguide: ["How to use MIFTAH (PDF)", "طريقة استخدام مفتاح (PDF)"],
  fnote: ["Sample cabinet: the keys, the staff names and the log are demo records kept in this browser. Nothing is issued for real and 01203151804 is a contact number only.",
          "لوحة نموذجية: المفاتيح وأسماء الموظفين والسجل سجلات تجريبية في المتصفح ده. مفيش حاجة بتتسلّم فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("miftah.lang") || "en";
let pick = localStorage.getItem("miftah.pick") || KEYS[0].id;
let holder = localStorage.getItem("miftah.holder") || "";
const KEY = "miftah.log.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (n) => FMT.int(n, lang);
const log = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const outMap = () => { const m = {}; log().forEach((x) => { if (x.move === "issued") m[x.keyId] = x; else delete m[x.keyId]; }); return m; };
const keyName = (id) => { const k = KEYS.find((y) => y.id === id); return k ? L(k) : ""; };
const now = () => { const d = new Date(); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
function boardPage() {
  const out = outMap();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("boardH")}</h2>
  <div class="board">${KEYS.map((k) => `<button type="button" class="hook${k.id === pick ? " on" : ""}${out[k.id] ? " away" : ""}" data-key="${k.id}">
      <span class="tag"><b>${esc(L(k))}</b><i>${num(k.hook)}</i></span>
      <span class="state">${out[k.id] ? `${t("out")} · ${esc(out[k.id].holder)}` : t("in")}</span>
    </button>`).join("")}</div>
  <h2>${t("takeH")}</h2>
  <div class="take">
    <label class="field"><span>${t("nameH")}</span><input id="holder" type="text" maxlength="${CABINET.maxNameLength}" autocomplete="off" value="${esc(holder)}"></label>
    <button class="btn" id="issue" type="button">${t("take")}</button>
  </div>
  <div class="err" id="e_form"></div>
  ${Object.keys(out).length ? `<div class="backrow">${Object.keys(out).map((id) => `<button type="button" class="btn ghost" data-back="${id}">${t("back")} · ${esc(keyName(id))}</button>`).join("")}</div>` : `<p class="hint">${t("none")}</p>`}`;
}
function logPage() {
  const l = log().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("logH")}</h1>
  <div class="tw"><table><thead><tr><th>${t("thref")}</th><th>${t("thkey")}</th><th>${t("thwho")}</th><th>${t("thwhat")}</th><th>${t("thwhen")}</th></tr></thead><tbody>
  ${l.length ? l.map((x) => `<tr><td data-label="${t("thref")}"><b class="ref">${esc(x.ref)}</b></td><td data-label="${t("thkey")}">${esc(keyName(x.keyId))}</td><td data-label="${t("thwho")}">${esc(x.holder)}</td><td data-label="${t("thwhat")}">${x.move === "issued" ? t("issued") : t("returned")}</td><td data-label="${t("thwhen")}"><bdi>${esc(x.time)}</bdi></td></tr>`).join("") : `<tr><td colspan="5">${t("noneLog")}</td></tr>`}
  </tbody></table></div>`;
}
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navboard", "navlog", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/log") { el.innerHTML = logPage(); document.getElementById("navlog").classList.add("on"); }
  else { el.innerHTML = boardPage(); document.getElementById("navboard").classList.add("on"); }
  bind();
}
function write(move, keyId, name) {
  const l = log();
  const yy = String(new Date().getFullYear()).slice(2);
  const ref = "MFT-" + yy + "-" + String(l.length + 1).padStart(4, "0");
  l.push({ ref, keyId, holder: name, move, time: now(), at: new Date().toISOString() });
  localStorage.setItem(KEY, JSON.stringify(l));
  render();
}
function bind() {
  document.querySelectorAll("[data-key]").forEach((b) => b.addEventListener("click", () => { pick = b.dataset.key; localStorage.setItem("miftah.pick", pick); render(); }));
  const h = document.getElementById("holder");
  if (h) h.addEventListener("input", () => { holder = h.value; localStorage.setItem("miftah.holder", holder); });
  const btn = document.getElementById("issue");
  if (btn) btn.addEventListener("click", () => {
    const e = document.getElementById("e_form");
    const name = (document.getElementById("holder").value || "").trim();
    const out = outMap();
    if (out[pick]) { e.textContent = t("errKey"); return; }
    if (name.length < 3) { e.textContent = t("errName"); return; }
    e.textContent = ""; holder = name; localStorage.setItem("miftah.holder", holder);
    write("issued", pick, name);
  });
  document.querySelectorAll("[data-back]").forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.back; const out = outMap();
    write("returned", id, out[id] ? out[id].holder : "");
  }));
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("miftah.lang", lang); render(); });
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
