/* MASBAGHA — price list and wash types. Sample records only. */
const GARMENTS = [
  { id: "g1", en: "Shirt", ar: "قميص", price: 25 },
  { id: "g2", en: "Trousers", ar: "بنطلون", price: 30 },
  { id: "g3", en: "Suit", ar: "بدلة", price: 90 },
  { id: "g4", en: "Blanket", ar: "بطانية", price: 70 }
];
const WASHES = [
  { id: "w1", en: "Normal wash", ar: "غسيل عادي", extra: 0 },
  { id: "w2", en: "Gentle wash", ar: "غسيل لطيف", extra: 10 },
  { id: "w3", en: "Dry clean", ar: "تنظيف جاف", extra: 25 }
];
const SHOP = { ref: "MSB", maxQty: 99, turnaround: 2 };
