// TRANSORA - config for the shared kit.
const CFG = {
  fields: [{"id": "text", "type": "textarea", "label": {"en": "The text", "ar": "النص"}, "ph": {"en": "paste what you need translated", "ar": "الصق اللي عايز تترجمه"}}, {"id": "dir", "type": "select", "label": {"en": "Direction", "ar": "الاتجاه"}, "options": [{"v": "Arabic to English", "label": {"en": "عربي لإنجليزي", "ar": "عربي لإنجليزي"}, "sel": true}, {"v": "English to Arabic", "label": {"en": "إنجليزي لعربي", "ar": "إنجليزي لعربي"}}]}, {"id": "where", "type": "select", "label": {"en": "Where it will be used", "ar": "هيتستخدم فين"}, "options": [{"v": "message to a person", "label": {"en": "رسالة لشخص", "ar": "رسالة لشخص"}, "sel": true}, {"v": "official document", "label": {"en": "ورقة رسمية", "ar": "ورقة رسمية"}}, {"v": "product page", "label": {"en": "صفحة منتج", "ar": "صفحة منتج"}}, {"v": "social post", "label": {"en": "بوست", "ar": "بوست"}}]}],
  submit: {"en": "Translate", "ar": "ترجم"},
  again: {"en": "Another version", "ar": "نسخة تانية"},
  loading: {"en": "Translating...", "ar": "بترجم..."},
  error: {"en": "Could not translate it.", "ar": "مش قادر أترجمه."},
  note: {"en": "For contracts and official papers, have a human check it.", "ar": "للعقود والأوراق الرسمية، خلي حد بشري يراجعها."},
  system: "You are TRANSORA, a careful translator. Translate faithfully, keep names and numbers exact, and state the register you chose. Then list anything that loses meaning in translation and the closest equivalent you used. Never add or drop information. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Text:
${v.text}
Direction: ${v.dir}
Used in: ${v.where}.`,
  validate: (v) => { const need = ["text"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "الصق النص الأول." : "Paste the text first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));