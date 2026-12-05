const KEY = "mindora.entries";
const EMO = ["😞", "😕", "😐", "🙂", "😄"];
let mood = 3;
const moodsEl = $("#moods"), out = $("#out"), note = $("#note");
const L = (k) => (window.T[window.lang] || {})[k] || k;

function entries() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } }
function saveAll(a) { localStorage.setItem(KEY, JSON.stringify(a.slice(-400))); }

function paintMoods() {
  moodsEl.innerHTML = EMO.map((e, i) =>
    '<button class="mood' + (mood === i + 1 ? " on" : "") + '" data-m="' + (i + 1) + '" aria-label="' + L("m" + (i + 1)) + '">' + e + "<span>" + L("m" + (i + 1)) + "</span></button>"
  ).join("");
  moodsEl.querySelectorAll(".mood").forEach((b) => (b.onclick = () => { mood = +b.dataset.m; paintMoods(); }));
}

function paintHist() {
  const a = entries().slice().reverse();
  $("#histcard").hidden = a.length === 0;
  $("#hist").innerHTML = a.length ? a.slice(0, 12).map((e, i) => {
    const d = new Date(e.ts);
    return '<div class="item" style="margin-bottom:10px"><div class="entry"><div><div class="d">' + d.toLocaleDateString(window.lang === "ar" ? "ar-EG" : "en-GB", { weekday: "short", day: "numeric", month: "short" }) + " · " + EMO[e.mood - 1] + " " + L("m" + e.mood) + "</div>" + (e.note ? "<p style='margin-top:4px'>" + escapeHtml(e.note).replace(/\n/g, "<br>") + "</p>" : "") + '</div><button class="del" data-i="' + (a.length - 1 - i) + '" aria-label="delete">✕</button></div></div>';
  }).join("") : "";
  $("#hist").querySelectorAll(".del").forEach((b) => (b.onclick = () => { const a2 = entries(); a2.splice(+b.dataset.i, 1); saveAll(a2); paintHist(); }));
}

$("#save").onclick = () => {
  const a = entries();
  a.push({ ts: Date.now(), mood, note: note.value.trim() });
  saveAll(a); note.value = ""; paintHist();
  out.innerHTML = '<div class="item"><p>' + L("saved") + "</p></div>";
};

async function reflect() {
  const a = entries();
  if (!a.length) { showError(out, L("empty")); return; }
  const today = a[a.length - 1];
  setBusy($("#reflect"), true, L("loading"));
  out.innerHTML = skeleton(2);
  try {
    const text = await askAI({
      system: `You are MINDORA, a calm, non-clinical journaling companion. You reflect back what the person wrote without diagnosing, without therapy claims, without toxic positivity. Be warm, specific, short. Never give medical advice. Reply in the user's language (Arabic if the entry is Arabic, else English). Reply with JSON only: {"reflection":"3-4 sentences that show you understood","pattern":"one honest observation about what helped or drained them","next_step":"one small concrete thing to try tomorrow"}`,
      messages: [{ role: "user", content: `Mood today: ${today.mood}/5 (${L("m" + today.mood)}). Entry: ${today.note || "(no words, just the mood)"}. Language: ${window.lang === "ar" ? "Arabic" : "English"}.` }],
      temperature: 0.7, json: true, maxTokens: 700,
    }, 60000);
    const d = parseJSON(text);
    out.innerHTML = '<div class="item"><h3>' + L("reflect_h") + "</h3><p>" + escapeHtml(d.reflection || "") + "</p></div>" +
      (d.pattern ? '<div class="item"><h3>' + L("pattern") + "</h3><p>" + escapeHtml(d.pattern) + "</p></div>" : "") +
      (d.next_step ? '<div class="item"><h3>' + L("step") + "</h3><p>" + escapeHtml(d.next_step) + "</p></div>" : "");
  } catch (e) { showError(out, e.message || "AI error"); }
  finally { setBusy($("#reflect"), false); }
}

async function week() {
  const a = entries();
  if (a.length < 2) { showError(out, window.lang === "ar" ? "محتاج يومين على الأقل عشان أشوف نمط." : "I need at least two entries to see a pattern."); return; }
  const weekAgo = Date.now() - 7 * 864e5;
  const recent = a.filter((e) => e.ts >= weekAgo);
  setBusy($("#week"), true, L("loading"));
  out.innerHTML = skeleton(3);
  try {
    const lines = recent.map((e) => `${new Date(e.ts).toLocaleDateString("en-GB")} — mood ${e.mood}/5 — ${e.note || "(no words)"}`).join("\n");
    const text = await askAI({
      system: `You are MINDORA, a calm journaling companion. Read the week of entries and answer honestly and gently. No diagnosis, no therapy claims, no clichés. Reply in the user's language. JSON only: {"summary":"3 sentences about this week","patterns":["up to 3 concrete patterns with days or situations"],"wins":["1-3 real positives"],"next_step":"one small concrete change for next week"}`,
      messages: [{ role: "user", content: `Entries for the last 7 days:\n${lines}\nLanguage: ${window.lang === "ar" ? "Arabic" : "English"}.` }],
      temperature: 0.65, json: true, maxTokens: 900,
    }, 60000);
    const d = parseJSON(text);
    const list = (arr, head) => (Array.isArray(arr) && arr.length ? '<div class="item"><h3>' + head + "</h3><ul>" + arr.map((x) => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul></div>" : "");
    out.innerHTML = '<div class="item"><h3>' + L("week_h") + "</h3><p>" + escapeHtml(d.summary || "") + "</p></div>" +
      list(d.patterns, window.lang === "ar" ? "أنماط" : "Patterns") + list(d.wins, window.lang === "ar" ? "حاجات حلوة" : "Wins") +
      (d.next_step ? '<div class="item"><h3>' + L("step") + "</h3><p>" + escapeHtml(d.next_step) + "</p></div>" : "");
  } catch (e) { showError(out, e.message || "AI error"); }
  finally { setBusy($("#week"), false); }
}

$("#reflect").onclick = reflect;
$("#week").onclick = week;
window.onLang = () => { paintMoods(); paintHist(); };
document.addEventListener("DOMContentLoaded", () => { paintMoods(); paintHist(); });
