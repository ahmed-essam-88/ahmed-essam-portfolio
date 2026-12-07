// GIFTORA - config for the shared kit.
const CFG = {
  fields: [{"id": "who", "type": "text", "label": {"en": "Who it is for", "ar": "لمين"}, "ph": {"en": "my sister, 19, studying pharmacy", "ar": "أختي، ١٩ سنة، بتدرس صيدلة"}}, {"id": "budget", "type": "text", "label": {"en": "Budget", "ar": "الميزانية"}, "ph": {"en": "up to 500 EGP", "ar": "لحد ٥٠٠ جنيه"}}, {"id": "about", "type": "textarea", "label": {"en": "What they like", "ar": "بتحب إيه"}, "ph": {"en": "coffee, tiny notebooks, hates clutter, loves plants", "ar": "قهوة، نوت بوك صغير، بتكره الزحمة، بتحب الزرع"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Give me ideas", "ar": "هات أفكار"},
  again: {"en": "Five more", "ar": "خمسة تانيين"},
  loading: {"en": "Thinking...", "ar": "بفكر..."},
  error: {"en": "Could not think of any.", "ar": "مش قادر أجيب أفكار."},
  note: {"en": "Ideas only. Nothing is bought here.", "ar": "أفكار بس. مفيش حاجة بتتشرى هنا."},
  system: "You are GIFTORA, a thoughtful gift finder. Give five ideas as cards (title = the gift, sub = rough price band, p = why it fits this exact person). Then 'Where to look' as a list of shop types, and one line on the wrapping or the note that makes it land. Stay inside the budget and never invent a specific shop that may not exist. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `For: ${v.who}
Budget: ${v.budget}
Likes: ${v.about}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["who", "budget"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "قول لمين والميزانية." : "Say who and the budget.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));