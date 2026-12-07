// NAMORA - config for the shared kit.
const CFG = {
  fields: [{"id": "what", "type": "textarea", "label": {"en": "What it is", "ar": "الحاجة دي إيه"}, "ph": {"en": "an offline app that splits bills between friends", "ar": "تطبيق بدون إنترنت بيقسم الفاتورة بين الأصحاب"}}, {"id": "feel", "type": "text", "label": {"en": "The feel you want", "ar": "الإحساس اللي عايزه"}, "ph": {"en": "calm, technical, friendly, Arabic-first", "ar": "هادي، تقني، ودود، عربي أولاً"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Give me names", "ar": "هات أسماء"},
  again: {"en": "More names", "ar": "أسماء تانية"},
  loading: {"en": "Thinking of names...", "ar": "بفكر في أسماء..."},
  error: {"en": "Could not think of names.", "ar": "مش قادر أجيب أسماء."},
  note: {"en": "A name is only free after you check the domain and the store listing.", "ar": "الاسم مش مضمون غير لما تتأكد من الدومين والمتجر."},
  system: "You are NAMORA, a naming partner. Produce twelve names in three groups of four (plain, invented, Arabic-friendly), each with a one-line reason and a note on how it reads in Arabic script. Add a short list of names to avoid and why, and a checklist for checking availability. Invent nothing about trademarks; tell the user to verify. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `What it is: ${v.what}
Feel: ${v.feel}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["what"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اوصف الحاجة الأول." : "Describe what it is first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));