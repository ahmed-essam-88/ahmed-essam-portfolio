/* TALI — plating bath rates. Sample records only. */
const METALS = [
  { id: "cu", en: "Copper", ar: "نحاس", rate: 140, micronPerMin: 0.4 },
  { id: "ni", en: "Nickel", ar: "نيكل", rate: 190, micronPerMin: 0.3 },
  { id: "br", en: "Brass", ar: "نحاس أصفر", rate: 160, micronPerMin: 0.35 }
];
const STEPS = [
  { id: "s1", en: "Degrease", ar: "إزالة الشحم", minutes: 12 },
  { id: "s2", en: "Plate", ar: "الطلي", minutes: 0 },
  { id: "s3", en: "Rinse", ar: "الشطف", minutes: 4 },
  { id: "s4", en: "Buff", ar: "التلميع", minutes: 8 }
];
const SHOP = { ref: "PLT", minDm2: 1, maxDm2: 400, minMicron: 5, maxMicron: 60, days: 3 };
