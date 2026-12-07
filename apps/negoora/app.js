// NEGOORA - config for the shared kit.
const CFG = {
  fields: [{"id": "what", "type": "text", "label": {"en": "What you are negotiating", "ar": "بتتفاوض على إيه"}, "ph": {"en": "salary for a junior developer role", "ar": "مرتب وظيفة مطور مبتدئ"}}, {"id": "numbers", "type": "text", "label": {"en": "Target and floor", "ar": "الهدف والحد الأدنى"}, "ph": {"en": "want 18k, will accept 15k", "ar": "عايز ١٨، أقبل ١٥"}}, {"id": "context", "type": "textarea", "label": {"en": "What you bring", "ar": "بتجيب إيه"}, "ph": {"en": "two years, shipped three apps, they need someone now", "ar": "سنتين خبرة، عملت تلات تطبيقات، محتاجين حد بسرعة"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Write the script", "ar": "اكتب السكريبت"},
  again: {"en": "Firmer version", "ar": "نسخة أحزم"},
  loading: {"en": "Writing...", "ar": "بكتب..."},
  error: {"en": "Could not write it.", "ar": "مش قادر أكتبه."},
  note: {"en": "Only use numbers you actually have.", "ar": "استخدم أرقام عندك فعلًا بس."},
  system: "You are NEGOORA, a calm negotiator. Give the opening line as a card with the exact words in p, then 'If they say...' as cards (title = their objection, p = your answer), then 'The walk-away line' as a plain line. Keep every number the user gave and never promise anything they did not say. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Negotiating: ${v.what}
Numbers: ${v.numbers}
What I bring: ${v.context}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["what", "numbers"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "قول على إيه وقد إيه." : "Say what and how much.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));