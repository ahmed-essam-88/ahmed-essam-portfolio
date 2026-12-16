
/* SALAMA sample register. Demo content for a portfolio piece. */
const TYPES = [["powder", "Powder", "بودرة"], ["co2", "CO2", "ثاني أكسيد الكربون"], ["water", "Water", "مياه"], ["foam", "Foam", "فوم"]];
const ZONES = [["entrance", "Entrance", "المدخل"], ["kitchen", "Kitchen", "المطبخ"], ["store", "Store", "المخزن"], ["floor1", "First floor", "الدور الأول"], ["parking", "Parking", "الجراج"]];
function isoAgo(months) { const d = new Date(); d.setMonth(d.getMonth() - months); return d.toISOString().slice(0, 10); }
const SEED = [
  { id: "u1", code: "EX-014", zone: "kitchen", type: "foam", size: "6 kg", installed: isoAgo(40), last: isoAgo(13) },
  { id: "u2", code: "EX-021", zone: "entrance", type: "powder", size: "6 kg", installed: isoAgo(30), last: isoAgo(9) },
  { id: "u3", code: "EX-033", zone: "store", type: "co2", size: "5 kg", installed: isoAgo(18), last: isoAgo(3) },
  { id: "u4", code: "EX-041", zone: "floor1", type: "water", size: "9 L", installed: isoAgo(52), last: isoAgo(14) },
  { id: "u5", code: "EX-052", zone: "parking", type: "powder", size: "12 kg", installed: isoAgo(8), last: isoAgo(8) }
];
