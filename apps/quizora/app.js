// QUIZORA - config for the shared kit.
const CFG = {
  fields: [{"id": "notes", "type": "textarea", "label": {"en": "Your notes or lesson text", "ar": "ملاحظاتك أو نص الدرس"}, "ph": {"en": "Paste the lesson here...", "ar": "الصق الدرس هنا..."}}, {"id": "count", "type": "select", "label": {"en": "How many cards", "ar": "عدد الكروت"}, "options": [{"v": "6", "label": {"en": "6", "ar": "٦"}}, {"v": "10", "label": {"en": "10", "ar": "١٠"}, "sel": true}, {"v": "15", "label": {"en": "15", "ar": "١٥"}}]}, {"id": "level", "type": "select", "label": {"en": "Level", "ar": "المستوى"}, "options": [{"v": "school", "label": {"en": "School", "ar": "مدرسة"}, "sel": true}, {"v": "university", "label": {"en": "University", "ar": "جامعة"}}, {"v": "professional", "label": {"en": "Professional", "ar": "احترافي"}}]}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Make my cards", "ar": "اعمل الكروت"},
  again: {"en": "Another set", "ar": "مجموعة تانية"},
  loading: {"en": "Reading your notes...", "ar": "بقرا ملاحظاتك..."},
  error: {"en": "Could not build the cards.", "ar": "مش قادر أعمل الكروت."},
  note: {"en": "Only what is in your notes. If the notes are thin, the cards will say so.", "ar": "بس اللي في ملاحظاتك. لو الملاحظات قليلة، الكروت هتقول كده."},
  system: "You are QUIZORA, a study assistant. Turn the given notes into flashcards and a quiz, using only facts in the notes. Never add outside facts; if the notes do not cover something, do not invent it. Questions must be answerable from the notes. Sections: 'Flashcards' as cards (title = question, p = short answer), 'Quiz' as cards (title = question, lines = four options), 'Answers' as a list. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Notes:
${v.notes}

Make ${v.count} flashcards, level: ${v.level}. Language: ${v.lang}.`,
  validate: (v) => { const need = ["notes"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "الصق ملاحظاتك الأول (٦٠ حرف على الأقل)." : "Paste your notes first (at least 60 characters).") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));