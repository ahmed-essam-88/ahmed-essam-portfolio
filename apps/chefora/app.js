const L = (k) => (window.T[window.lang] || {})[k] || k;
let items = [];
const QUICK = {
  en: ["eggs", "rice", "pasta", "chicken", "potato", "onion", "tomato", "tuna", "bread", "cheese", "lentils", "yogurt"],
  ar: ["بيض", "رز", "مكرونة", "فراخ", "بطاطس", "بصل", "طماطم", "تونة", "عيش", "جبنة", "عدس", "زبادي"],
};
const SYSTEM = `You are CHEFORA, a practical home cook. Write recipes only from the ingredients the user lists plus basic pantry staples (water, salt, pepper, oil, flour, sugar, common spices). Never require an ingredient the user did not list, unless it is a listed pantry staple, and never invent quantities that would not work.
Respect the time limit, the servings and the kitchen type. Keep steps short and ordered. Be honest if the ingredients only make a snack.
Reply with JSON only, in the user's language (Arabic if the request is Arabic, else English):
{"recipes":[{"name":"...","time":"25 minutes","servings":"2","uses":"which of their ingredients it uses","ingredients":["2 eggs","1 cup rice"],"steps":["..."],"tip":"one short cook's tip"}]}
Exactly 3 recipes.`;

function paintTags() {
  $("#tags").innerHTML = items.map((t, i) => '<span class="tag">' + escapeHtml(t) + '<button data-i="' + i + '" aria-label="remove">✕</button></span>').join("");
  $("#tags").querySelectorAll("button").forEach((b) => (b.onclick = () => { items.splice(+b.dataset.i, 1); paintTags(); }));
}
function paintQuick() {
  $("#quick").innerHTML = (QUICK[window.lang] || QUICK.en).map((q) => '<button class="chip" data-q="' + escapeHtml(q) + '">+ ' + escapeHtml(q) + "</button>").join("");
  $("#quick").querySelectorAll(".chip").forEach((b) => (b.onclick = () => { addItem(b.dataset.q); }));
}
function addItem(v) {
  v = String(v || "").trim().replace(/,$/, "");
  if (!v) return;
  v.split(/[,،]/).map((x) => x.trim()).filter(Boolean).forEach((x) => { if (!items.some((i) => i.toLowerCase() === x.toLowerCase())) items.push(x); });
  paintTags();
}
$("#add").onclick = () => { addItem($("#ing").value); $("#ing").value = ""; };
$("#ing").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); addItem($("#ing").value); $("#ing").value = ""; } });
$("#ing").addEventListener("blur", () => { if ($("#ing").value.trim()) { addItem($("#ing").value); $("#ing").value = ""; } });

function render(d) {
  const rs = Array.isArray(d.recipes) ? d.recipes : [];
  $("#out").innerHTML = rs.map((r, i) =>
    '<div class="item rec" style="animation-delay:' + i * 70 + 'ms"><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap"><h3>' + escapeHtml(r.name) + '</h3><span class="badge">' + escapeHtml([r.time, r.servings ? r.servings + " " + L("serv") : ""].filter(Boolean).join(" · ")) + "</span></div>" +
    '<div class="meta">' + (r.uses ? '<span class="mini">' + escapeHtml(r.uses) + "</span>" : "") + "</div>" +
    (Array.isArray(r.ingredients) && r.ingredients.length ? "<b>" + L("ingredients") + ":</b><ul>" + r.ingredients.map((x) => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>" : "") +
    (Array.isArray(r.steps) && r.steps.length ? '<ol class="steps">' + r.steps.map((x) => "<li>" + escapeHtml(x) + "</li>").join("") + "</ol>" : "") +
    (r.tip ? '<p class="mini" style="margin-top:10px"><b>' + L("tip") + ":</b> " + escapeHtml(r.tip) + "</p>" : "") +
    "</div>"
  ).join("") || '<div class="item"><p>' + escapeHtml(JSON.stringify(d)) + "</p></div>";
  $("#again").hidden = false;
}

async function run() {
  if (items.length < 2) { showError($("#out"), L("need")); return; }
  setBusy($("#go"), true, L("loading"));
  $("#out").innerHTML = skeleton(3);
  try {
    const text = await askAI({
      system: SYSTEM,
      messages: [{ role: "user", content: `Ingredients I have: ${items.join(", ")}. Servings: ${$("#serv").value}. Kitchen: ${$("#diet").value}. Time available: ${$("#time").value}. Language: ${window.lang === "ar" ? "Arabic" : "English"}.` }],
      temperature: 0.75, json: true, maxTokens: 1600,
    }, 75000);
    render(parseJSON(text));
  } catch (e) { showError($("#out"), e.message || "AI error"); $("#again").hidden = true; }
  finally { setBusy($("#go"), false); }
}
$("#go").onclick = run;
$("#again").onclick = run;
window.onLang = () => { paintTags(); paintQuick(); };
document.addEventListener("DOMContentLoaded", () => { paintTags(); paintQuick(); });
