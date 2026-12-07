// SPEECHORA - config for the shared kit.
const CFG = {
  fields: [{"id": "occasion", "type": "text", "label": {"en": "The occasion", "ar": "المناسبة"}, "ph": {"en": "best man speech at my cousin's wedding", "ar": "كلمة شاهد في فرح ابن عمي"}}, {"id": "audience", "type": "text", "label": {"en": "Who is listening", "ar": "مين اللي سامع"}, "ph": {"en": "80 people, family and friends, half in Arabic", "ar": "٨٠ واحد، أهل وأصحاب، نصهم عربي"}}, {"id": "points", "type": "textarea", "label": {"en": "What you want to say", "ar": "عايز تقول إيه"}, "ph": {"en": "how we met, the year we shared a room, what I wish them", "ar": "اتعرفنا إزاي، السنة اللي قعدنا فيها سوا، بتمنالهم إيه"}}, {"id": "length", "type": "text", "label": {"en": "How long", "ar": "كام دقيقة"}, "ph": {"en": "3 minutes", "ar": "٣ دقايق"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Build the speech", "ar": "اعمل الكلمة"},
  again: {"en": "Shorter", "ar": "أقصر"},
  loading: {"en": "Writing...", "ar": "بكتب..."},
  error: {"en": "Could not write it.", "ar": "مش قادر أكتبها."},
  note: {"en": "Read it out loud twice. Cut anything you stumble on.", "ar": "اقراها بصوت عالي مرتين. اشطب أي حاجة تتعثر فيها."},
  system: "You are SPEECHORA, a speech editor. Give 'The opening' as one paragraph of exact words, 'Three points' as cards (title = the point, sub = seconds, p = the exact words with a [your story here] slot), 'The close' as one paragraph, then 'Timing' as a short list of where the clock should be. Keep it speakable: short sentences, no long words. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Occasion: ${v.occasion}
Audience: ${v.audience}
Points:
${v.points}
Length: ${v.length}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["occasion", "points"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "قول المناسبة وعايز تقول إيه." : "Say the occasion and what you want to say.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));