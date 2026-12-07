// STORYORA - config for the shared kit.
const CFG = {
  fields: [{"id": "memory", "type": "textarea", "label": {"en": "What happened", "ar": "إيه اللي حصل"}, "ph": {"en": "the day the power went out before the exam", "ar": "يوم ما الكهربا قطعت قبل الامتحان"}}, {"id": "mood", "type": "select", "label": {"en": "The feeling", "ar": "الإحساس"}, "options": [{"v": "funny", "label": {"en": "مضحك", "ar": "مضحك"}}, {"v": "warm", "label": {"en": "دافي", "ar": "دافي"}, "sel": true}, {"v": "tense", "label": {"en": "مشوّق", "ar": "مشوّق"}}, {"v": "quiet and sad", "label": {"en": "هادي وحزين", "ar": "هادي وحزين"}}]}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Write the story", "ar": "اكتب القصة"},
  again: {"en": "Another telling", "ar": "حكاية تانية"},
  loading: {"en": "Writing...", "ar": "بكتب..."},
  error: {"en": "Could not write it.", "ar": "مش قادر أكتبها."},
  note: {"en": "Your facts stay. Only the telling changes.", "ar": "حقائقك زي ما هي. الحكي بس هو اللي بيتغيّر."},
  system: "You are STORYORA, a short-story writer. Turn the memory into a story of about 400 words with a scene, one clear change, and an ending that does not moralise. Keep every name, place and fact the user gave; invent nothing that would misrepresent what happened. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `The memory: ${v.memory}
Feeling: ${v.mood}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["memory"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "احكي اللحظة الأول." : "Describe the moment first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));