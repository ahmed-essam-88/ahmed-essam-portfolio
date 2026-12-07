// MEALORA - config for the shared kit.
const CFG = {
  fields: [{"id": "people", "type": "text", "label": {"en": "How many people", "ar": "كام فرد"}, "ph": {"en": "3", "ar": "٣"}}, {"id": "budget", "type": "text", "label": {"en": "Weekly budget", "ar": "ميزانية الأسبوع"}, "ph": {"en": "1200 EGP", "ar": "١٢٠٠ جنيه"}}, {"id": "avoid", "type": "textarea", "label": {"en": "What to avoid", "ar": "تتجنب إيه"}, "ph": {"en": "no beef, one person hates eggs, no oven", "ar": "مفيش لحم، واحد مش بيحب البيض، مفيش فرن"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Plan the week", "ar": "خطّط الأسبوع"},
  again: {"en": "Cheaper week", "ar": "أسبوع أرخص"},
  loading: {"en": "Planning...", "ar": "بخطّط..."},
  error: {"en": "Could not plan it.", "ar": "مش قادر أخطّط."},
  note: {"en": "Prices are estimates. Adjust to what your market has.", "ar": "الأسعار تقديرية. ظبّطها على السوق بتاعك."},
  system: "You are MEALORA, a budget cook. Give one section per day (h = the day, list = breakfast, lunch, dinner), then 'Shopping list' as a list grouped by aisle in one flat list, then 'Cook once, eat twice' as two short tips. Respect every food the user said to avoid and the budget. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `People: ${v.people}
Budget: ${v.budget}
Avoid: ${v.avoid}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["people", "budget"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "قول عدد الأفراد والميزانية." : "Say how many people and the budget.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));