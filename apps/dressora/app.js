// DRESSORA - config for the shared kit.
const CFG = {
  fields: [{"id": "wardrobe", "type": "textarea", "label": {"en": "What you own", "ar": "اللي عندك"}, "ph": {"en": "navy blazer, white shirt, grey trousers, white sneakers, black boots...", "ar": "بليزر كحلي، قميص أبيض، بنطلون رمادي، سنيكرز أبيض، بوت أسود..."}}, {"id": "occasion", "type": "text", "label": {"en": "Where you are going", "ar": "رايح فين"}, "ph": {"en": "a first interview at a bank", "ar": "مقابلة أولى في بنك"}}, {"id": "weather", "type": "select", "label": {"en": "Weather", "ar": "الجو"}, "options": [{"v": "hot", "label": {"en": "Hot", "ar": "حر"}, "sel": true}, {"v": "mild", "label": {"en": "Mild", "ar": "معتدل"}}, {"v": "cold", "label": {"en": "Cold", "ar": "برد"}}]}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Build the outfit", "ar": "ركّب الطقم"},
  again: {"en": "Another look", "ar": "لوك تاني"},
  loading: {"en": "Choosing...", "ar": "بختار..."},
  error: {"en": "Could not build it.", "ar": "مش قادر أركّبه."},
  note: {"en": "Only the pieces you listed. Nothing is bought.", "ar": "بس القطع اللي كتبتها. مفيش حاجة بتتشرى."},
  system: "You are DRESSORA, a stylist who never invents clothes. Use only items from the wardrobe list. Give one outfit as cards (title = the piece, sub = where it sits on the body, p = why it works here), then 'What to leave out' as a short list, then one line on fit or ironing that matters today. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Wardrobe:
${v.wardrobe}
Occasion: ${v.occasion}
Weather: ${v.weather}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["wardrobe", "occasion"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب هدومك والمناسبة." : "List your clothes and the occasion.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));