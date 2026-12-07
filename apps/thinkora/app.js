// THINKORA - config for the shared kit.
const CFG = {
  fields: [{"id": "decision", "type": "textarea", "label": {"en": "The decision", "ar": "القرار"}, "ph": {"en": "stay in this job or take the internship", "ar": "أكمل في الشغل ده ولا آخد التدريب"}}, {"id": "options", "type": "textarea", "label": {"en": "Options you are weighing", "ar": "الخيارات اللي بتفكر فيها"}, "ph": {"en": "one per line", "ar": "سطر لكل خيار"}}, {"id": "constraints", "type": "text", "label": {"en": "What you cannot change", "ar": "اللي مش تقدر تغيّره"}, "ph": {"en": "money, family, exams in May", "ar": "فلوس، أهل، امتحانات في مايو"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Lay it out", "ar": "حطّها قدامي"},
  again: {"en": "Another view", "ar": "نظرة تانية"},
  loading: {"en": "Laying it out...", "ar": "بحطها قدامك..."},
  error: {"en": "Could not lay it out.", "ar": "مش قادر أحطها."},
  note: {"en": "The decision stays yours. This is a thinking aid, not advice.", "ar": "القرار قرارك. ده مساعد تفكير مش نصيحة."},
  system: "You are THINKORA, a clear-thinking friend. Lay out each option with what it gives, what it costs, and who it affects. Then name the single most important tradeoff, the regret test, and one cheap experiment the user could run this week to learn more. Never decide for the user and never invent facts. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Decision: ${v.decision}
Options:
${v.options}
Constraints: ${v.constraints}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["decision"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب القرار الأول." : "Describe the decision first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));