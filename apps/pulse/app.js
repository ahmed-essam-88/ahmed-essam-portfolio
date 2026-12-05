const out = $("#out");
const go = $("#go"), again = $("#again");
const SYSTEM = `You are PULSE, a careful strength and conditioning coach writing a plan for one person.
Rules: respect the stated level, equipment and any limitation the user gives. Never include an exercise that needs equipment they do not have.
No medical claims, no supplements, no calorie numbers as facts. Keep the tone practical and short.
Reply with JSON only, in the user's language (Arabic if the request is Arabic, otherwise English), with this exact shape:
{"summary":"2 sentences on the approach","week":[{"day":"Day 1","focus":"full body strength","minutes":40,"exercises":[{"name":"Goblet squat","sets":"3","reps":"10","note":"2 min rest"}],"finish":"5 min easy walk"}],"nutrition":["habit 1","habit 2","habit 3"],"cautions":["..."]}
Give exactly the number of training days asked for. Every exercise must be doable with the listed equipment.`;

function values() {
  return {
    goal: $("#goal").value, level: $("#level").value, days: $("#days").value,
    mins: $("#mins").value, gear: $("#gear").value, notes: $("#notes").value.trim(),
  };
}

function render(d) {
  const week = Array.isArray(d.week) ? d.week : [];
  const parts = [];
  if (d.summary) parts.push('<div class="item"><h3>' + (window.lang === "ar" ? "الخلاصة" : "The plan") + "</h3><p>" + escapeHtml(d.summary) + "</p></div>");
  week.forEach((day, i) => {
    const ex = (day.exercises || []).map((e) =>
      '<li><b>' + escapeHtml(e.name) + "</b>" + (e.sets || e.reps ? " — " + escapeHtml([e.sets, e.reps].filter(Boolean).join(" × ")) : "") + (e.note ? ' <span class="mini">(' + escapeHtml(e.note) + ")</span>" : "") + "</li>"
    ).join("");
    parts.push('<div class="item" style="animation-delay:' + i * 60 + 'ms"><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline"><h3>' + escapeHtml(day.day || "Day " + (i + 1)) + '</h3><span class="badge">' + escapeHtml(day.focus || "") + (day.minutes ? " · " + escapeHtml(String(day.minutes)) + " min" : "") + "</span></div><ul>" + ex + "</ul>" + (day.finish ? '<p class="mini" style="margin-top:8px">' + escapeHtml(day.finish) + "</p>" : "") + "</div>");
  });
  if (Array.isArray(d.nutrition) && d.nutrition.length) {
    parts.push('<div class="item"><h3>' + (window.lang === "ar" ? "عادات تغذية" : "Nutrition habits") + "</h3><ul>" + d.nutrition.map((n) => "<li>" + escapeHtml(n) + "</li>").join("") + "</ul></div>");
  }
  if (Array.isArray(d.cautions) && d.cautions.length) {
    parts.push('<div class="item"><h3>' + (window.lang === "ar" ? "خد بالك" : "Watch out for") + "</h3><ul>" + d.cautions.map((n) => "<li>" + escapeHtml(n) + "</li>").join("") + "</ul></div>");
  }
  out.innerHTML = parts.join("") || '<div class="item"><p>' + escapeHtml(JSON.stringify(d)) + "</p></div>";
  again.hidden = false;
}

async function build() {
  const v = values();
  setBusy(go, true, window.lang === "ar" ? "بجهّز خطتك..." : "Building your week...");
  out.innerHTML = skeleton(3);
  try {
    const text = await askAI({
      system: SYSTEM,
      messages: [{ role: "user", content: `Goal: ${v.goal}. Level: ${v.level}. Training days per week: ${v.days}. Minutes per session: ${v.mins}. Equipment: ${v.gear}. Limitations/notes: ${v.notes || "none"}. Language: ${window.lang === "ar" ? "Arabic" : "English"}.` }],
      temperature: 0.6,
      json: true,
      maxTokens: 1600,
    }, 75000);
    render(parseJSON(text));
  } catch (e) {
    showError(out, (window.lang === "ar" ? "مش عارف أجهز الخطة دلوقتي. جرّب تاني بعد لحظة. " : "Could not build the plan right now. Try again in a moment. ") + (e.message || ""));
    again.hidden = true;
  } finally {
    setBusy(go, false);
  }
}
go.onclick = build;
again.onclick = build;
window.onLang = () => { if (!out.innerHTML) return; };
