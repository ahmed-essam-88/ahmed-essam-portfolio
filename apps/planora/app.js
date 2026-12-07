// PLANORA - config for the shared kit.
const CFG = {
  fields: [{"id": "tasks", "type": "textarea", "label": {"en": "What has to happen", "ar": "اللي لازم يحصل"}, "ph": {"en": "one per line, with a rough size if you know it", "ar": "سطر لكل حاجة، وحجمها لو تعرفه"}}, {"id": "hours", "type": "text", "label": {"en": "Hours you really have", "ar": "الساعات اللي عندك فعلاً"}, "ph": {"en": "weekdays 3h after 6pm, Friday free", "ar": "أيام الأسبوع ٣ ساعات بعد ٦، الجمعة فاضية"}}, {"id": "deadline", "type": "text", "label": {"en": "Deadline", "ar": "آخر ميعاد"}, "ph": {"en": "exam on the 21st", "ar": "الامتحان يوم ٢١"}}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Plan my week", "ar": "خطّط أسبوعي"},
  again: {"en": "Tighter plan", "ar": "خطة أضيق"},
  loading: {"en": "Planning...", "ar": "بخطّط..."},
  error: {"en": "Could not plan it.", "ar": "مش قادر أخطّط."},
  note: {"en": "If it does not fit, PLANORA says so instead of squeezing.", "ar": "لو مش داخل، PLANORA بيقول مش بيزوّق."},
  system: "You are PLANORA, a realistic planner. Build a seven-day plan that fits the hours given, front-load what has a deadline, keep one buffer block, and list plainly what does not fit and what to drop or delay. Never assume hours the user did not give. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Tasks:
${v.tasks}
Available hours: ${v.hours}
Deadline: ${v.deadline}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["tasks"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب المهام الأول." : "List the tasks first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));