/* ZAHMA — hall data. Sample records only. */
const HALL = { minutesPerPerson: 4, countersMax: 6, openFrom: 9, openTo: 17 };
const SERVICES = [
  { id: "papers", mins: 6, en: "Papers",  ar: "أوراق",  note: { en: "Forms, stamps and signatures.", ar: "استمارات وأختام وتوقيعات." } },
  { id: "cash",   mins: 3, en: "Cashier", ar: "خزينة",  note: { en: "Payments and receipts only.",     ar: "دفع وإيصالات بس." } },
  { id: "repair", mins: 9, en: "Repairs", ar: "إصلاح",  note: { en: "A technician looks at the device.", ar: "فني بيبص على الجهاز." } },
  { id: "permit", mins: 7, en: "Permits", ar: "تصاريح", note: { en: "New permits and renewals.",        ar: "تصاريح جديدة وتجديد." } }
];
