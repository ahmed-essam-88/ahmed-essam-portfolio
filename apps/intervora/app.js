// INTERVORA - config for the shared kit.
const CFG = {
  sample: true,
  fields: [{"id": "role", "type": "text", "label": {"en": "Role", "ar": "الوظيفة"}, "ph": {"en": "junior data analyst", "ar": "محلل بيانات مبتدئ"}}, {"id": "type", "type": "select", "label": {"en": "Interview type", "ar": "نوع المقابلة"}, "options": [{"v": "general and behavioural", "label": {"en": "General / behavioural", "ar": "عامة وسلوكية"}, "sel": true}, {"v": "technical", "label": {"en": "Technical", "ar": "تقنية"}}, {"v": "school or university admission", "label": {"en": "School / university admission", "ar": "قبول مدرسة أو جامعة"}}]}, {"id": "level", "type": "select", "label": {"en": "Level", "ar": "المستوى"}, "options": [{"v": "first job, little experience", "label": {"en": "First job", "ar": "أول شغل"}, "sel": true}, {"v": "some experience", "label": {"en": "Some experience", "ar": "فيه خبرة"}}, {"v": "senior", "label": {"en": "Senior", "ar": "خبير"}}]}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Give me the questions", "ar": "هات الأسئلة"},
  again: {"en": "Another set", "ar": "أسئلة تانية"},
  loading: {"en": "Preparing questions...", "ar": "بجهّز الأسئلة..."},
  error: {"en": "Could not prepare questions.", "ar": "مش قادر أجهّز الأسئلة."},
  note: {"en": "Practice out loud: reading an answer is not the same as saying it.", "ar": "اتمرن بصوت عالي: القراية مش زي الكلام."},
  system: "You are INTERVORA, an interview coach. Give the questions that are actually asked for this role and type, ordered from opener to hard. For each: what a strong answer contains, and the mistake to avoid. No invented company facts. Sections: 'The questions' as cards (title = the question, sub = why they ask it, lines = what a strong answer contains), 'Your questions for them' as a list, 'Three rules' as a list. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Role: ${v.role}. Interview type: ${v.type}. Level: ${v.level}. Language: ${v.lang}.`,
  validate: (v) => { const need = ["role"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب الوظيفة الأول." : "Add the role first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));