/* TIBAA — darkroom print queue. Sample records only. */
const PAPERS = [
  { id: "a4", en: "A4 sheet", ar: "ورقة A4", rate: 18 },
  { id: "a3", en: "A3 sheet", ar: "ورقة A3", rate: 32 },
  { id: "s10", en: "10 × 15 print", ar: "طبعة ١٠ × ١٥", rate: 9 }
];
const STEPS = [
  { id: "expose", en: "Expose", ar: "التعريض", fixed: 0 },
  { id: "develop", en: "Develop", ar: "التحميض", fixed: 90 },
  { id: "stop", en: "Stop", ar: "الإيقاف", fixed: 30 },
  { id: "fix", en: "Fix", ar: "التثبيت", fixed: 120 }
];
const SHOP = { ref: "PRN", minCopies: 1, maxCopies: 60, minSeconds: 5, maxSeconds: 120 };
