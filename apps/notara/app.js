// NOTARA - config for the shared kit.
const CFG = {
  fields: [{"id": "notes", "type": "textarea", "label": {"en": "What was said", "ar": "اللي اتقال"}, "ph": {"en": "paste the notes or the transcript here", "ar": "الصق الملاحظات أو النص هنا"}}, {"id": "lang", "type": "select", "label": {"en": "Output language", "ar": "لغة المخرجات"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Sort the notes", "ar": "رتّب الملاحظات"},
  again: {"en": "Again", "ar": "تاني"},
  loading: {"en": "Sorting...", "ar": "برتّب..."},
  error: {"en": "Could not sort them now.", "ar": "مش قادر أرتّبهم دلوقتي."},
  note: {"en": "Only what your notes contain. Nothing is added.", "ar": "بس اللي في ملاحظاتك. مفيش حاجة بتتضاف."},
  system: "You are NOTARA, a precise meeting scribe. Split what was said into decisions, action items with an owner and a due date when one was said, open questions, and risks. Never invent an owner or a date. Sections: 'Decisions' as a list, 'Action items' as cards (title = the task, sub = owner, p = detail), 'Still open' as a list. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Notes:
${v.notes}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["notes"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "الصق الملاحظات الأول." : "Paste the notes first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));