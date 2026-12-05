// SCHOLARA - config for the shared kit.
const CFG = {
  fields: [{"id": "subjects", "type": "text", "label": {"en": "Subjects", "ar": "المواد"}, "ph": {"en": "maths, physics, english", "ar": "رياضة، فيزياء، إنجليزي"}}, {"id": "date", "type": "text", "label": {"en": "Exam date (or days left)", "ar": "تاريخ الامتحان (أو الأيام الباقية)"}, "ph": {"en": "18 December, or 12 days", "ar": "١٨ ديسمبر، أو ١٢ يوم"}}, {"id": "hours", "type": "select", "label": {"en": "Study hours per day", "ar": "ساعات المذاكرة يوميًا"}, "options": [{"v": "1-2 hours", "label": {"en": "1-2", "ar": "١-٢"}}, {"v": "3-4 hours", "label": {"en": "3-4", "ar": "٣-٤"}, "sel": true}, {"v": "5+ hours", "label": {"en": "5+", "ar": "٥+"}}]}, {"id": "weak", "type": "text", "label": {"en": "Weakest topics", "ar": "أضعف المواضيع"}, "ph": {"en": "integration, circuits", "ar": "التكامل، الدوائر"}}],
  submit: {"en": "Build my plan", "ar": "اعمل الخطة"},
  again: {"en": "Another plan", "ar": "خطة تانية"},
  loading: {"en": "Planning your days...", "ar": "بخطط أيامك..."},
  error: {"en": "Could not build the plan.", "ar": "مش قادر أعمل الخطة."},
  note: {"en": "A plan, not a promise. Adjust it when a day goes wrong instead of abandoning it.", "ar": "خطة، مش وعد. عدّلها لو يوم مشي غلط بدل ما تسيبها."},
  system: "You are SCHOLARA, a study planner for students. Build a day-by-day plan using the days available, alternating subjects, putting the weakest topics earlier, and including active recall and a revision day before the exam. Do not claim to know the syllabus in detail. Sections: 'The plan' as cards (title = Day 1 / date, sub = total hours, lines = what to study and how), 'Rules that make it work' as a list, 'Before the exam' as a list. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Subjects: ${v.subjects}. Time until exam: ${v.date}. Daily hours: ${v.hours}. Weakest topics: ${v.weak}. Language: the user's language (Arabic if the input is Arabic, else English).`,
  validate: (v) => { const need = ["subjects", "date"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب المواد وتاريخ الامتحان." : "Add your subjects and the exam date.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));