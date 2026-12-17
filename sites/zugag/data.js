/* ZUGAG — glass cutting rates. Sample records only. */
const GLASS = [
  { id: "t4", en: "4 mm clear", ar: "٤ مم شفاف", rate: 320 },
  { id: "t6", en: "6 mm clear", ar: "٦ مم شفاف", rate: 480 },
  { id: "t8", en: "8 mm clear", ar: "٨ مم شفاف", rate: 640 }
];
const EDGES = [
  { id: "e0", en: "Cut edge", ar: "حرف مقطوع", perMetre: 0 },
  { id: "e1", en: "Polished", ar: "مصقول", perMetre: 90 },
  { id: "e2", en: "Bevel", ar: "مشطوف", perMetre: 150 }
];
const SHOP = { ref: "ZGG", maxCm: 300, minCm: 10, days: 2 };
