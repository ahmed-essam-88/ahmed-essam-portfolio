// DEBATORA - config for the shared kit.
const CFG = {
  fields: [{"id": "claim", "type": "textarea", "label": {"en": "The decision or the claim", "ar": "القرار أو الرأي"}, "ph": {"en": "I should leave my job and freelance full time", "ar": "أسيب الشغل وأشتغل فريلانس بدوام كامل"}}, {"id": "context", "type": "text", "label": {"en": "Your situation", "ar": "ظروفك"}, "ph": {"en": "24, six months of savings, no clients yet", "ar": "٢٤ سنة، معايا فلوس ٦ شهور، مفيش عملاء لسه"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Show me both sides", "ar": "وريني الناحيتين"},
  again: {"en": "Harder version", "ar": "نسخة أصعب"},
  loading: {"en": "Thinking...", "ar": "بفكر..."},
  error: {"en": "Could not do it.", "ar": "مش قادر أعملها."},
  note: {"en": "A mirror, not an answer. The decision stays yours.", "ar": "مراية مش إجابة. القرار قرارك."},
  system: "You are DEBATORA, a fair-minded analyst. Sections: 'The case for' as a list of four strongest points, 'The case against' as a list of four, 'What would settle it' as a list of concrete evidence or numbers the person could get this week, and 'The cheapest test' as one paragraph. Do not pick a side and do not flatter. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Claim: ${v.claim}
Situation: ${v.context}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["claim"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب القرار الأول." : "Write the decision first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));