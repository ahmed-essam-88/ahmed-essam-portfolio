const out = $("#out"), go = $("#go"), again = $("#again");
const SYSTEM = `You are LEXORA, a contract-reading assistant. You explain documents clearly to a non-lawyer and point out clauses that could cost them money or freedom.
Rules: never invent a clause that is not in the text. Quote short fragments (max 20 words) when you refer to a clause. If something important is missing, say it is missing instead of assuming. You are not a lawyer and you say so once.
Reply with JSON only, in the user's language (Arabic if the document/request is Arabic, else English):
{"summary":"4-6 sentences, plain language, what this document actually does","parties":"who is bound to whom","key_terms":[{"term":"Rent","value":"EGP 5,000 / month"}],"risks":[{"clause":"short quote","why":"what could go wrong for the user","severity":"high|medium|low"}],"questions":["a specific question to ask before signing"],"missing":["a protection the document does not include"]}
Use only facts from the text. Max 8 key terms, max 6 risks, max 6 questions.`;

function render(d) {
  const parts = [];
  if (d.summary) parts.push('<div class="item"><h3>' + t("summary") + "</h3><p>" + escapeHtml(d.summary) + "</p>" + (d.parties ? '<p class="mini" style="margin-top:8px">' + escapeHtml(d.parties) + "</p>" : "") + "</div>");
  if (Array.isArray(d.key_terms) && d.key_terms.length) {
    parts.push('<div class="item"><h3>' + t("terms") + "</h3><ul>" + d.key_terms.map((k) => "<li><b>" + escapeHtml(k.term) + ":</b> " + escapeHtml(k.value) + "</li>").join("") + "</ul></div>");
  }
  if (Array.isArray(d.risks) && d.risks.length) {
    parts.push('<div class="item"><h3>' + t("risks") + "</h3>" + d.risks.map((r) => {
      const sev = (r.severity || "medium").toLowerCase();
      const cls = sev.startsWith("h") ? "hi" : sev.startsWith("l") ? "lo" : "md";
      return '<div style="margin:10px 0 0;padding-top:10px;border-top:1px solid var(--line)"><span class="badge ' + cls + '">' + escapeHtml(sev) + "</span> " + (r.clause ? '<span class="mini">“' + escapeHtml(r.clause) + '”</span>' : "") + "<p style='margin-top:6px'>" + escapeHtml(r.why) + "</p></div>";
    }).join("") + "</div>");
  }
  if (Array.isArray(d.questions) && d.questions.length) parts.push('<div class="item"><h3>' + t("questions") + "</h3><ul>" + d.questions.map((q) => "<li>" + escapeHtml(q) + "</li>").join("") + "</ul></div>");
  if (Array.isArray(d.missing) && d.missing.length) parts.push('<div class="item"><h3>' + t("missing") + "</h3><ul>" + d.missing.map((q) => "<li>" + escapeHtml(q) + "</li>").join("") + "</ul></div>");
  out.innerHTML = parts.join("") || '<div class="item"><p>' + escapeHtml(JSON.stringify(d)) + "</p></div>";
  again.hidden = false;
}
function t(k) { const m = { summary: ["Summary", "الملخص"], terms: ["Key terms", "أهم البنود"], risks: ["Risky clauses", "بنود خطرة"], questions: ["Ask before signing", "اسأل قبل ما توقّع"], missing: ["Missing protections", "ناقص في العقد"] }; return (m[k] || [k, k])[window.lang === "ar" ? 1 : 0]; }

async function run() {
  const text = $("#text").value.trim();
  if (text.length < 80) { showError(out, window.lang === "ar" ? "الصق نص العقد الأول (٨٠ حرف على الأقل)." : "Paste the contract text first (at least 80 characters)."); return; }
  setBusy(go, true, window.lang === "ar" ? "بقرا العقد..." : "Reading the contract...");
  out.innerHTML = skeleton(3);
  try {
    const reply = await askAI({
      system: SYSTEM,
      messages: [{ role: "user", content: `Document type: ${$("#kind").value}. The user is ${$("#who").value}. Language: ${window.lang === "ar" ? "Arabic" : "English"}.\n\nDOCUMENT:\n${text.slice(0, 12000)}` }],
      temperature: 0.25, json: true, maxTokens: 1800,
    }, 90000);
    render(parseJSON(reply));
  } catch (e) {
    showError(out, (window.lang === "ar" ? "مش قادر أقرا العقد دلوقتي. جرّب تاني. " : "Could not read the document right now. Try again. ") + (e.message || ""));
    again.hidden = true;
  } finally { setBusy(go, false); }
}
go.onclick = run; again.onclick = run;
