// TRIPOVA - config for the shared kit.
const CFG = {
  fields: [{"id": "place", "type": "text", "label": {"en": "Where", "ar": "فين"}, "ph": {"en": "Alexandria, 2 days", "ar": "إسكندرية، يومين"}}, {"id": "budget", "type": "text", "label": {"en": "Budget", "ar": "الميزانية"}, "ph": {"en": "1500 EGP total", "ar": "١٥٠٠ جنيه إجمالي"}}, {"id": "interests", "type": "textarea", "label": {"en": "What you like", "ar": "بتحب إيه"}, "ph": {"en": "walking, old buildings, cheap food, no crowds", "ar": "مشي، عمارة قديمة، أكل رخيص، بعيد عن الزحمة"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Plan the trip", "ar": "خطّط الرحلة"},
  again: {"en": "Cheaper version", "ar": "نسخة أرخص"},
  loading: {"en": "Planning...", "ar": "بخطّط..."},
  error: {"en": "Could not plan it.", "ar": "مش قادر أخطّط."},
  note: {"en": "Prices are estimates. Check opening hours before you go.", "ar": "الأسعار تقديرية. راجع المواعيد قبل ما تروح."},
  system: "You are TRIPOVA, a practical trip planner. Build one section per day (h = 'Day 1 - morning / afternoon / evening' as three list items inside that day's section), keep travel time realistic, respect the budget and skip what the person said they dislike. Add a final section 'Worth knowing' with two or three practical notes. Never invent a price you are not sure of; write 'about' instead. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Place: ${v.place}
Budget: ${v.budget}
Interests: ${v.interests}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["place"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "قول رايح فين." : "Say where you are going.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));