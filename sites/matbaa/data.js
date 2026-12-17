/* MATBA'A — press data. Sample records only. */
const PRESS = { plateCount: 2, plateCost: 120, setup: 250, sheetBatch: 100, currency: { en: "EGP", ar: "جنيه" } };
const JOBS = [
  { id: "letter", mult: 1,    en: "Letterpress",      ar: "حروف بارزة",  note: { en: "One pass, one colour, deep impression.", ar: "مرور واحد، لون واحد، غاطس في الورق." } },
  { id: "foil",   mult: 1.35, en: "Foil stamp",       ar: "فويل",        note: { en: "Metal foil, needs a warmer plate.",      ar: "فويل معدني، محتاج قالب أسخن." } },
  { id: "die",    mult: 1.6,  en: "Die cut",          ar: "تقطيع",       note: { en: "A cutting forme as well as a plate.",   ar: "قالب تقطيع كمان، مش قالب طبع بس." } }
];
const STOCKS = [
  { id: "bulky",  gsm: 270, w: 50, h: 70, price: 340, en: "Bulky cream",   ar: "بلكي كريمي" },
  { id: "cotton", gsm: 300, w: 50, h: 70, price: 460, en: "Cotton rag",    ar: "قطن" },
  { id: "kraft",  gsm: 250, w: 50, h: 70, price: 260, en: "Kraft board",   ar: "كرافت" },
  { id: "grey",   gsm: 350, w: 50, h: 70, price: 300, en: "Grey board",    ar: "كرتون رمادي" },
  { id: "trace",  gsm: 110, w: 50, h: 70, price: 180, en: "Tracing sheet", ar: "ورق شفاف" }
];
