// CAREORA - config for the shared kit.
const CFG = {
  fields: [{"id": "symptoms", "type": "textarea", "label": {"en": "What you feel", "ar": "حاسس بإيه"}, "ph": {"en": "headache on the left side most afternoons, worse with screens, about 10 days", "ar": "صداع ناحية الشمال أغلب العصر، بيزيد مع الشاشات، حوالي ١٠ أيام"}}, {"id": "history", "type": "text", "label": {"en": "Anything else the doctor should know", "ar": "أي حاجة تانية الدكتور يعرفها"}, "ph": {"en": "on blood pressure tablets, no allergies", "ar": "باخد دوا ضغط، مفيش حساسية"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Prepare the summary", "ar": "جهّز الملخص"},
  again: {"en": "Shorter", "ar": "أقصر"},
  loading: {"en": "Preparing...", "ar": "بجهّز..."},
  error: {"en": "Could not prepare it.", "ar": "مش قادر أجهّزه."},
  note: {"en": "Sample only. This is not medical advice or a diagnosis.", "ar": "نموذج فقط. ده مش تشخيص ولا نصيحة طبية."},
  system: "You are CAREORA, a preparation assistant, never a doctor. Give 'The summary' as one short paragraph in the user's own words (their symptoms, how long, what makes it worse), then 'Questions to ask' as a list of six, then 'What to bring' as a short list. Never name a diagnosis, never suggest a medicine or a dose, and add one closing line saying this is preparation only. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  sample: true,
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Symptoms:
${v.symptoms}
History: ${v.history}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["symptoms"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب حاسس بإيه الأول." : "Write what you feel first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));