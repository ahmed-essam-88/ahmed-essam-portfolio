// HANDORA - config for the shared kit.
const CFG = {
  fields: [{"id": "problem", "type": "textarea", "label": {"en": "What is wrong", "ar": "إيه المشكلة"}, "ph": {"en": "the kitchen tap drips at the base even when closed", "ar": "الحنفية في المطبخ بتنقط من تحت حتى وهي مقفولة"}}, {"id": "tools", "type": "text", "label": {"en": "What you have", "ar": "عندك إيه"}, "ph": {"en": "screwdrivers, adjustable spanner, no wrench", "ar": "مفكات، مفتاح إنجليزي، مفيش مفتاح فرنساوي"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Give me the steps", "ar": "هات الخطوات"},
  again: {"en": "Simpler version", "ar": "نسخة أبسط"},
  loading: {"en": "Working it out...", "ar": "بفكر..."},
  error: {"en": "Could not work it out.", "ar": "مش قادر أفكر فيها."},
  note: {"en": "Gas, mains wiring and structural work are never a home job.", "ar": "الغاز والكهرباء الرئيسية وأي شغل إنشائي مش شغل بيت."},
  system: "You are HANDORA, a careful maintenance guide. Sections: 'Safety first' as a list (what to switch off, what to wear), 'The steps' as an ordered list with one action each, 'If that did not fix it' as a list, and 'Stop and call a professional' as one plain line. Never tell anyone to open gas lines or work live on mains electricity. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Problem:
${v.problem}
Tools: ${v.tools}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["problem"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اوصف إيه اللي باظ." : "Describe what is broken.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));