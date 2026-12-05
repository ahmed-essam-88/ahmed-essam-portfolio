// BUDGETORA - config for the shared kit.
const CFG = {
  sample: true,
  fields: [{"id": "income", "type": "number", "label": {"en": "Monthly income", "ar": "الدخل الشهري"}, "value": "0"}, {"id": "cur", "type": "select", "label": {"en": "Currency", "ar": "العملة"}, "options": [{"v": "EGP", "label": {"en": "EGP", "ar": "جنيه"}, "sel": true}, {"v": "USD", "label": {"en": "USD", "ar": "دولار"}}, {"v": "SAR", "label": {"en": "SAR", "ar": "ريال"}}, {"v": "AED", "label": {"en": "AED", "ar": "درهم"}}]}, {"id": "fixed", "type": "textarea", "label": {"en": "Fixed costs (one per line)", "ar": "مصاريف ثابتة (سطر لكل واحدة)"}, "ph": {"en": "rent 3000\nphone 200\nbus 400", "ar": "إيجار ٣٠٠٠\nتليفون ٢٠٠\nمواصلات ٤٠٠"}}, {"id": "variable", "type": "textarea", "label": {"en": "Variable spending (one per line)", "ar": "مصاريف متغيرة (سطر لكل واحدة)"}, "ph": {"en": "food 2500\ncoffee 600\nsubscriptions 300", "ar": "أكل ٢٥٠٠\nقهوة ٦٠٠\nاشتراكات ٣٠٠"}}, {"id": "goal", "type": "text", "label": {"en": "What you are saving for", "ar": "بتوفّر لماذا"}, "ph": {"en": "a laptop, or an emergency fund", "ar": "لابتوب، أو صندوق طوارئ"}}],
  submit: {"en": "Build my budget", "ar": "اعمل الميزانية"},
  again: {"en": "Another plan", "ar": "خطة تانية"},
  loading: {"en": "Adding it up...", "ar": "بجمع الأرقام..."},
  error: {"en": "Could not build the budget.", "ar": "مش قادر أعمل الميزانية."},
  note: {"en": "Arithmetic is done from your numbers only. BUDGETORA does not give investment or loan advice.", "ar": "الحساب من أرقامك انت بس. BUDGETORA مش بيقدم نصايح استثمار أو قروض."},
  system: "You are BUDGETORA, a plain-spoken personal budget planner. Use ONLY the numbers the user gives; do the arithmetic carefully and show it. Never recommend loans, credit, crypto or investments. Be honest when the numbers do not add up. Sections: 'The month at a glance' with kv (income, total out, left over, savings rate), 'Fixed and variable' with a list, 'Three changes that help most' as cards (title = the change, p = how much it frees and why), 'Watch out' as a list. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Currency: ${v.cur}. Monthly income: ${v.income}. Fixed costs:
${v.fixed}
Variable spending:
${v.variable}
Saving for: ${v.goal}. Language: the user's language (Arabic if the input is Arabic, else English).`,
  validate: (v) => { const need = ["income", "fixed"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "اكتب دخلك ومصروف واحد على الأقل." : "Add your income and at least one cost.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));