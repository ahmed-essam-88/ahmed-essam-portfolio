/* DOKKAN sample pegboard. Demo content for a portfolio piece. */
const GROUPS = [
  { id: "phones", en: "Phones", ar: "موبايلات" },
  { id: "laptops", en: "Laptops", ar: "لابتوبات" },
  { id: "appliances", en: "Appliances", ar: "أجهزة منزلية" }
];
const SERVICES = [
  { id: "screen", g: "phones", en: { name: "Screen", note: "Cracked glass or dead touch." }, ar: { name: "شاشة", note: "زجاج مكسور أو لمس مش شغال." }, price: 850, tilt: -2 },
  { id: "battery", g: "phones", en: { name: "Battery", note: "Dies before the day ends." }, ar: { name: "بطارية", note: "بتموت قبل آخر اليوم." }, price: 420, tilt: 1.5 },
  { id: "port", g: "phones", en: { name: "Charging port", note: "Cable falls out." }, ar: { name: "منفذ شحن", note: "الكابل بيقع." }, price: 480, tilt: -1 },
  { id: "board", g: "laptops", en: { name: "Board repair", note: "No power, no charge light." }, ar: { name: "إصلاح بورد", note: "مفيش بور، ولمبة الشحن مطفية." }, price: 1650, tilt: 2 },
  { id: "keyboard", g: "laptops", en: { name: "Keyboard", note: "Keys sticking or dead." }, ar: { name: "كيبورد", note: "مفاتيح بتعلق أو ميتة." }, price: 750, tilt: -1.5 },
  { id: "clean", g: "appliances", en: { name: "Deep clean", note: "Fans loud, shuts down." }, ar: { name: "تنظيف عميق", note: "المراوح عالية، وبيقفل." }, price: 350, tilt: 1 },
  { id: "motor", g: "appliances", en: { name: "Washing machine motor", note: "Drum will not turn." }, ar: { name: "موتور غسالة", note: "الحلة مش بتلف." }, price: 1200, tilt: -2.5 },
  { id: "fridge", g: "appliances", en: { name: "Fridge gas top-up", note: "Freezer cold, fridge warm." }, ar: { name: "شحن غاز تلاجة", note: "الفريزر ساقع والتلاجة دافية." }, price: 950, tilt: 1.8 }
];
