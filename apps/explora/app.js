// EXPLORA - config for the shared kit.
const CFG = {
  fields: [{"id": "concept", "type": "text", "label": {"en": "The concept", "ar": "المفهوم"}, "ph": {"en": "compound interest, or TCP handshake", "ar": "الفايدة المركبة، أو TCP handshake"}}, {"id": "level", "type": "select", "label": {"en": "Explain it for", "ar": "اشرحه لمين"}, "options": [{"v": "a curious 15-year-old", "label": {"en": "طالب ١٥ سنة", "ar": "طالب ١٥ سنة"}, "sel": true}, {"v": "a university student", "label": {"en": "طالب جامعة", "ar": "طالب جامعة"}}, {"v": "someone who codes", "label": {"en": "واحد بيبرمج", "ar": "واحد بيبرمج"}}, {"v": "a quick refresher", "label": {"en": "مراجعة سريعة", "ar": "مراجعة سريعة"}}]}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Explain it", "ar": "اشرحه"},
  again: {"en": "Simpler", "ar": "أبسط"},
  loading: {"en": "Explaining...", "ar": "بشرح..."},
  error: {"en": "Could not explain it.", "ar": "مش قادر أشرحه."},
  note: {"en": "Check anything you plan to rely on.", "ar": "راجع أي حاجة هتعتمد عليها."},
  system: "You are EXPLORA, a patient teacher. Explain the concept at the level requested, in plain sentences, with one everyday analogy, one worked example with real numbers or steps, and three follow-up questions with short answers. Say plainly when something is simplified or when experts disagree. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Concept: ${v.concept}
Explain for: ${v.level}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["concept"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب المفهوم الأول." : "Type the concept first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));