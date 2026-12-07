// REPLYORA - config for the shared kit.
const CFG = {
  fields: [{"id": "incoming", "type": "textarea", "label": {"en": "What they sent", "ar": "اللي بعتوه"}, "ph": {"en": "paste their message", "ar": "الصق رسالتهم"}}, {"id": "goal", "type": "text", "label": {"en": "What you want out of it", "ar": "عايز إيه من الرد"}, "ph": {"en": "say no politely, ask for a refund, keep the door open", "ar": "أرفض بلطف، أطلب استرداد، أسيب الباب مفتوح"}}, {"id": "tone", "type": "select", "label": {"en": "Tone", "ar": "الأسلوب"}, "options": [{"v": "firm but polite", "label": {"en": "حازم ومهذب", "ar": "حازم ومهذب"}, "sel": true}, {"v": "warm and friendly", "label": {"en": "ودود", "ar": "ودود"}}, {"v": "formal", "label": {"en": "رسمي", "ar": "رسمي"}}, {"v": "short and direct", "label": {"en": "قصير ومباشر", "ar": "قصير ومباشر"}}]}, {"id": "lang", "type": "select", "label": {"en": "Language", "ar": "اللغة"}, "options": [{"v": "English", "label": {"en": "English", "ar": "إنجليزي"}, "sel": true}, {"v": "Arabic", "label": {"en": "Arabic", "ar": "عربي"}}]}],
  submit: {"en": "Write the reply", "ar": "اكتب الرد"},
  again: {"en": "Another version", "ar": "نسخة تانية"},
  loading: {"en": "Writing...", "ar": "بكتب..."},
  error: {"en": "Could not write it.", "ar": "مش قادر أكتبه."},
  note: {"en": "Read it once before you send it.", "ar": "اقراها مرة قبل ما تبعتها."},
  system: "You are REPLYORA, a careful correspondent. Write one reply that fits the stated goal and tone, keeps the facts the sender gave, and never promises anything the user did not ask for. Give the reply in a card with the full text in p, then a short 'What this does' list explaining the three moves you made. Reply with JSON only, in the language the user asked for, exactly in this shape: {\"title\":\"short title\",\"summary\":\"1-2 sentences\",\"sections\":[{\"h\":\"heading\",\"p\":\"optional paragraph\",\"list\":[\"optional bullet\"],\"cards\":[{\"title\":\"\",\"sub\":\"\",\"lines\":[\"\"],\"p\":\"\"}],\"kv\":[{\"k\":\"\",\"v\":\"\"}]}],\"plain\":[\"optional preformatted lines, one per array item\"],\"closing\":\"optional short note\"} Omit keys you do not need. Never invent facts about the person that they did not give.",
  temp: 0.6,
  maxTokens: 1700,
  build: (v) => `Their message:
${v.incoming}
What I want: ${v.goal}
Tone: ${v.tone}
Language: ${v.lang}.`,
  validate: (v) => { const need = ["incoming"]; const miss = need.find((k) => !String(v[k] || '').trim()); return miss ? (window.lang === 'ar' ? "الصق رسالتهم الأول." : "Paste their message first.") : ''; },
};
document.addEventListener('DOMContentLoaded', () => Kit.mount(CFG));