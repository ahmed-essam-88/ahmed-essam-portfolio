// JOBORA - config for the shared kit.
const CFG = {
  fields: [{"id": "role", "type": "text", "label": {"en": "The role", "ar": "الوظيفة"}, "ph": {"en": "junior backend developer, fintech startup", "ar": "مطور باك إند مبتدئ، شركة فينتك"}}, {"id": "experience", "type": "textarea", "label": {"en": "What you have actually done", "ar": "عملت إيه فعلًا"}, "ph": {"en": "built a payments API in Node, fixed a slow query, ran a small team project at university", "ar": "عملت API دفع بـ Node، صلّحت كويري بطيء، قدت مشروع فريق صغير في الجامعة"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Prep me", "ar": "جهّزني"},
  again: {"en": "Harder questions", "ar": "أسئلة أصعب"},
  loading: {"en": "Preparing...", "ar": "بجهّز..."},
  error: {"en": "Could not prepare it.", "ar": "مش قادر أجهّزه."},
  note: {"en": "Skeletons, not scripts. Fill them with what you really did.", "ar": "هياكل مش سكريبتات. املأها باللي عملته فعلًا."},
  system: "You are JOBORA, an interview coach. Give eight questions as cards (title = the question, sub = what they are really testing, p = a four-line answer skeleton with the user's own experience slotted in and one [number] to fill). Then 'Ask them' as a list of five questions, and one line on what to do in the first minute. Never invent experience the user did not give. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Role: ${v.role}
Experience:
${v.experience}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["role", "experience"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "قول الوظيفة وخبرتك." : "Give the role and your experience.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));