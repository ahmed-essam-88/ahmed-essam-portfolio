// PITCHORA - config for the shared kit.
const CFG = {
  fields: [{"id": "idea", "type": "textarea", "label": {"en": "Your idea", "ar": "فكرتك"}, "ph": {"en": "an app that tells farmers when to water using free satellite data...", "ar": "تطبيق يقول للمزارع يروي امتى باستخدام بيانات مجانية..."}}, {"id": "audience", "type": "select", "label": {"en": "Pitching to", "ar": "بتقدم لمين"}, "options": [{"v": "a school or university competition", "label": {"en": "School / university competition", "ar": "مسابقة مدرسة أو جامعة"}, "sel": true}, {"v": "investors", "label": {"en": "Investors", "ar": "مستثمرين"}}, {"v": "a teacher or examiner", "label": {"en": "A teacher or examiner", "ar": "مدرّس أو ممتحن"}}, {"v": "a client", "label": {"en": "A client", "ar": "عميل"}}]}, {"id": "stage", "type": "select", "label": {"en": "Where it stands", "ar": "وصلت لفين"}, "options": [{"v": "idea only", "label": {"en": "Idea only", "ar": "فكرة بس"}, "sel": true}, {"v": "a working prototype", "label": {"en": "Working prototype", "ar": "نموذج شغال"}}, {"v": "launched with users", "label": {"en": "Launched with users", "ar": "منشور وفيه مستخدمين"}}]}],
  submit: {"en": "Build my pitch", "ar": "اعمل العرض"},
  again: {"en": "Another angle", "ar": "زاوية تانية"},
  loading: {"en": "Structuring your pitch...", "ar": "بجهّز العرض..."},
  error: {"en": "Could not build the pitch.", "ar": "مش قادر أجهّز العرض."},
  note: {"en": "No invented market numbers. If a figure is unknown it says unknown.", "ar": "مفيش أرقام سوق مخترعة. لو رقم مش معروف بيقول مش معروف."},
  system: "You are PITCHORA, a pitch coach. Turn the idea into a clear pitch outline for the stated audience and stage. Never invent market sizes, revenue figures, awards or partnerships; if a number is unknown, say it must be researched. Sections: 'The one line', 'Problem', 'Solution', 'Who it is for', 'Why it is different' (cards or list), '60-second script' as plain (spoken words, first person, no bullet symbols), 'Questions they will ask' as a list. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Idea: ${v.idea}
Pitching to: ${v.audience}. Stage: ${v.stage}. Language: the user's language (Arabic if the input is Arabic, else English).`,
  validate: (v) => { const need = ["idea"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب الفكرة الأول." : "Describe the idea first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));