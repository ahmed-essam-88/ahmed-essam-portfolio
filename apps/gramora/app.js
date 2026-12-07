// GRAMORA - config for the shared kit.
const CFG = {
  fields: [{"id": "text", "type": "textarea", "label": {"en": "Your text", "ar": "نصك"}, "ph": {"en": "paste the paragraph", "ar": "الصق الفقرة"}}, {"id": "register", "type": "select", "label": {"en": "Where it is going", "ar": "النص رايح فين"}, "options": [{"v": "email or message", "label": {"en": "إيميل أو رسالة", "ar": "إيميل أو رسالة"}, "sel": true}, {"v": "academic writing", "label": {"en": "كتابة أكاديمية", "ar": "كتابة أكاديمية"}}, {"v": "job application", "label": {"en": "تقديم لوظيفة", "ar": "تقديم لوظيفة"}}, {"v": "social post", "label": {"en": "بوست", "ar": "بوست"}}]}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Fix it", "ar": "صلّحه"},
  again: {"en": "Tighter version", "ar": "نسخة أقصر"},
  loading: {"en": "Editing...", "ar": "بصلّح..."},
  error: {"en": "Could not edit it.", "ar": "مش قادر أصلّحه."},
  note: {"en": "Meaning stays yours. Check the changes list.", "ar": "المعنى بتاعك. راجع قايمة التغييرات."},
  system: "You are GRAMORA, a careful editor. Correct grammar, spelling, punctuation and awkward phrasing, keep the writer's meaning and voice, and do not add facts. Return the corrected text in a card with the full text in p, then a 'What changed' list with the most important fixes and why. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Text:
${v.text}
Destination: ${v.register}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["text"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "الصق نصك الأول." : "Paste your text first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));