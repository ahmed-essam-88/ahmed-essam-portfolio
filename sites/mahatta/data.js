/* MAHATTA sample timetable. Demo content for a portfolio piece. */
const SERVICES = [
  { id: "phone", en: { name: "Phone screen", note: "Cracked glass, touch still works or not." }, ar: { name: "شاشة موبايل", note: "زجاج مكسور، اللمس شغال أو مش شغال." }, fare: 850, departs: "09:15", arrives: "13:40", platform: 1 },
  { id: "battery", en: { name: "Battery swap", note: "Phone dies before the day ends." }, ar: { name: "تغيير بطارية", note: "الموبايل بيموت قبل آخر اليوم." }, fare: 420, departs: "10:00", arrives: "11:30", platform: 2 },
  { id: "laptop", en: { name: "Laptop board", note: "No power, no charge light." }, ar: { name: "بورد لابتوب", note: "مفيش بور، ولمبة الشحن مطفية." }, fare: 1650, departs: "08:40", arrives: "17:20", platform: 3 },
  { id: "console", en: { name: "Console cleaning", note: "Fans loud, shuts down in games." }, ar: { name: "تنظيف كونسول", note: "المراوح عالية، وبيقفل في الألعاب." }, fare: 350, departs: "11:30", arrives: "14:10", platform: 2 },
  { id: "tablet", en: { name: "Tablet charging port", note: "Cable falls out, charges slowly." }, ar: { name: "منفذ شحن تابلت", note: "الكابل بيقع، وبيشحن ببطء." }, fare: 480, departs: "12:10", arrives: "15:00", platform: 1 },
  { id: "watch", en: { name: "Watch glass", note: "Scratched face, still ticking." }, ar: { name: "زجاج ساعة", note: "وش مخدوش، ولسه شغالة." }, fare: 300, departs: "13:00", arrives: "15:45", platform: 4 }
];
const PLATFORMS = [1, 2, 3, 4];
