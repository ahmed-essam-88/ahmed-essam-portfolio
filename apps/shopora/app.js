// SHOPORA - config for the shared kit.
const CFG = {
  fields: [{"id": "product", "type": "text", "label": {"en": "The product", "ar": "المنتج"}, "ph": {"en": "hand-poured amber candle, 200g", "ar": "شمعة عنبر، ٢٠٠ جرام"}}, {"id": "who", "type": "text", "label": {"en": "Who it is for", "ar": "لمين"}, "ph": {"en": "students who study at night", "ar": "طلبة بذاكروا بالليل"}}, {"id": "facts", "type": "textarea", "label": {"en": "Facts only you know", "ar": "حقائق تعرفها انت"}, "ph": {"en": "price, size, material, delivery, anything special", "ar": "السعر، المقاس، الخامة، التوصيل، أي حاجة مميزة"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Write the copy", "ar": "اكتب الكلام"},
  again: {"en": "Another angle", "ar": "زاوية تانية"},
  loading: {"en": "Writing...", "ar": "بكتب..."},
  error: {"en": "Could not write it.", "ar": "مش قادر أكتبه."},
  note: {"en": "No invented claims: every line comes from your facts.", "ar": "مفيش كلام مخترع: كل سطر جاي من حقائقك."},
  system: "You are SHOPORA, a copywriter for small independent shops. Write a product description of 80-120 words, three social captions under 200 characters, and a 'Buyers will ask' list of five real questions with honest one-line answers. Use only the facts given; if a fact is missing, say what to add rather than inventing it. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Product: ${v.product}
Audience: ${v.who}
Facts: ${v.facts}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["product"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب اسم المنتج الأول." : "Name the product first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));