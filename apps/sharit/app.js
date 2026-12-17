/* SHARIT front-end. The rolls stay in this browser. */
const UI = {
  stripcontact: ["Darkroom 01203151804", "الدارك روم 01203151804"],
  brandsub: ["contact sheet", "شريط أفلام"],
  brandname: ["شريط", "شريط"],
  navroll: ["Roll", "الشريط"], navrolls: ["Rolls", "الأشرطة"], navguide: ["Guide", "دليل"],
  kicker: ["frame · pick · roll", "كادر · اختيار · شريط"],
  h1: ["Twelve frames, one circle on the keepers.", "اتناشر كادر، ودائرة على اللي هيتفضل."],
  lead: ["Mark each frame as a pick or a reject, and the sheet counts what is left. Save the sheet and the darkroom keeps the roll with a reference, the picks and the rejects by frame number.",
         "علّم كل كادر إنه مختار أو مرفوض، والشريط بيعد اللي فاضل. احفظ الشريط والدارك روم بيحتفظ بيه برقم، والمختار والمرفوض بأرقام الكادرات."],
  sample: ["Sample roll: the frames, the picks and the saved rolls are demo records kept in this browser. No film was shot or developed and 01203151804 is a contact number only.",
           "شريط نموذجي: الكادرات والاختيارات والأشرطة المحفوظة سجلات تجريبية في المتصفح ده. مفيش فيلم بيتصور أو بيتحمّض فعلاً و01203151804 رقم للتواصل بس."],
  rollH: ["The sheet", "الشريط"],
  pick: ["Pick", "اختار"], reject: ["Reject", "ارفض"],
  picked: ["Picked", "مختار"], rejected: ["Rejected", "مرفوض"], open: ["Unmarked", "من غير علامة"],
  counts: ["picked", "مختار"],
  save: ["Save the roll", "احفظ الشريط"],
  rollsH: ["Saved rolls", "الأشرطة المحفوظة"],
  none: ["No roll saved yet.", "مفيش شريط محفوظ لسه."],
  thref: ["Roll", "الشريط"], thpicks: ["Picks", "المختار"], threjects: ["Rejects", "المرفوض"], thwhen: ["Developed", "اتحمّض"],
  frame: ["Frame", "كادر"],
  errEmpty: ["Mark at least one frame as a pick before saving the roll.", "علّم كادر واحد على الأقل إنه مختار قبل ما تحفظ الشريط."],
  footguide: ["How to use SHARIT (PDF)", "طريقة استخدام شريط (PDF)"],
  fnote: ["Sample roll: the frames, the picks and the saved rolls are demo records kept in this browser. No film was shot or developed and 01203151804 is a contact number only.",
          "شريط نموذجي: الكادرات والاختيارات والأشرطة المحفوظة سجلات تجريبية في المتصفح ده. مفيش فيلم بيتصور أو بيتحمّض فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("sharit.lang") || "en";
const KEY = "sharit.rolls.v1";
const MARKKEY = "sharit.marks.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rolls = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const marks = () => { try { return JSON.parse(localStorage.getItem(MARKKEY)) || {}; } catch (e) { return {}; } };
let state = marks();
const frameNo = (id) => id.replace("f", "");
const picks = () => FRAMES.filter((f) => state[f.id] === "pick").map((f) => f.id);
const rejects = () => FRAMES.filter((f) => state[f.id] === "reject").map((f) => f.id);
const unmarked = () => FRAMES.filter((f) => !state[f.id]).map((f) => f.id);
const store = () => localStorage.setItem(MARKKEY, JSON.stringify(state));

function rollPage() {
  const last = rolls().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("rollH")}</h2>
  <div class="stripfilm">
    <div class="holes" aria-hidden="true">${"<i></i>".repeat(12)}</div>
    <div class="frames">
      ${FRAMES.map((f) => {
        const m = state[f.id] || "";
        return `<div class="frame ${m}" data-f="${f.id}">
          <span class="no">${FMT.digits(frameNo(f.id), lang)}</span>
          <span class="cap">${esc(L(f))}</span>
          <span class="ring" aria-hidden="true"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><ellipse cx="50" cy="30" rx="46" ry="26"/></svg></span>
          <span class="mk">
            <button type="button" class="p${m === "pick" ? " on" : ""}" data-pick="${f.id}" aria-label="${esc(t("pick"))}">${t("pick")}</button>
            <button type="button" class="r${m === "reject" ? " on" : ""}" data-reject="${f.id}" aria-label="${esc(t("reject"))}">${t("reject")}</button>
          </span>
        </div>`;
      }).join("")}
    </div>
    <div class="holes" aria-hidden="true">${"<i></i>".repeat(12)}</div>
  </div>
  <div class="tally">
    <span class="p"><b data-picks>${FMT.int(picks().length, lang)}</b> ${t("picked")}</span>
    <span class="r"><b data-rejects>${FMT.int(rejects().length, lang)}</b> ${t("rejected")}</span>
    <span class="o"><b data-open>${FMT.int(unmarked().length, lang)}</b> ${t("open")}</span>
  </div>
  <div class="err" id="e_roll"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${t("thpicks")} <bdi>${FMT.int(last.picks.length, lang)}</bdi> · ${t("threjects")} <bdi>${FMT.int(last.rejects.length, lang)}</bdi> · <bdi>${esc(last.frames)}</bdi></p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function rollsPage() {
  const all = rolls().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("rollsH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="rolls"><thead><tr><th>${t("thref")}</th><th>${t("thpicks")}</th><th>${t("threjects")}</th><th>${t("thwhen")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref">${esc(x.ref)}</td><td>${esc(x.pickList)}</td><td>${esc(x.rejectList)}</td><td class="ref">${esc(x.iso)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navroll", "navrolls", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/rolls") { el.innerHTML = rollsPage(); document.getElementById("navrolls").classList.add("on"); }
  else { el.innerHTML = rollPage(); document.getElementById("navroll").classList.add("on"); }
  bind();
}

function refresh() {
  FRAMES.forEach((f) => {
    const el = document.querySelector(`[data-f="${f.id}"]`);
    if (!el) return;
    el.classList.remove("pick", "reject");
    if (state[f.id]) el.classList.add(state[f.id]);
    const pb = el.querySelector("[data-pick]"), rb = el.querySelector("[data-reject]");
    if (pb) pb.classList.toggle("on", state[f.id] === "pick");
    if (rb) rb.classList.toggle("on", state[f.id] === "reject");
  });
  const a = document.querySelector("[data-picks]"), b = document.querySelector("[data-rejects]"), c = document.querySelector("[data-open]");
  if (a) a.textContent = FMT.int(picks().length, lang);
  if (b) b.textContent = FMT.int(rejects().length, lang);
  if (c) c.textContent = FMT.int(unmarked().length, lang);
  store();
}

function bind() {
  document.querySelectorAll("[data-pick]").forEach((btn) => btn.addEventListener("click", () => {
    const id = btn.dataset.pick;
    state[id] = state[id] === "pick" ? "" : "pick";
    if (!state[id]) delete state[id];
    const el = document.querySelector(`[data-f="${id}"]`);
    if (el && state[id] === "pick") { el.classList.remove("draw"); void el.offsetWidth; el.classList.add("draw"); }
    refresh();
  }));
  document.querySelectorAll("[data-reject]").forEach((btn) => btn.addEventListener("click", () => {
    const id = btn.dataset.reject;
    state[id] = state[id] === "reject" ? "" : "reject";
    if (!state[id]) delete state[id];
    refresh();
  }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_roll");
    if (picks().length === 0) { e.textContent = t("errEmpty"); return; }
    e.textContent = "";
    const all = rolls();
    const ref = "SHR-26-" + String(all.length + 1).padStart(4, "0");
    const d = new Date();
    const iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    all.push({
      ref, iso, frames: String(ROLL.frames),
      picks: picks(), rejects: rejects(),
      pickList: picks().map(frameNo).join(", "),
      rejectList: rejects().length ? rejects().map(frameNo).join(", ") : "—"
    });
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("sharit.lang", lang); render(); });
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
