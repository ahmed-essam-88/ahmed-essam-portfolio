/* KHIYATA — atelier data. Sample records only. */
const ATELIER = { unitCm: true, minChest: 70, maxChest: 140, pricePerGarment: { thobe: 850, jacket: 1200, trousers: 520 } };
const GARMENTS = [
  { id: "thobe", en: "Thobe", ar: "ثوب", note: { en: "Long cut, one fitting.", ar: "قصّة طويلة، قياسة واحدة." } },
  { id: "jacket", en: "Jacket", ar: "جاكيت", note: { en: "Two fittings, canvas front.", ar: "قياستين، وبطانة كتان." } },
  { id: "trousers", en: "Trousers", ar: "بنطلون", note: { en: "One fitting, hem left open.", ar: "قياسة واحدة، والطرف سايب." } }
];
const FIELDS = [
  { id: "chest", en: "Chest", ar: "الصدر", min: 70, max: 140 },
  { id: "waist", en: "Waist", ar: "الوسط", min: 55, max: 135 },
  { id: "shoulder", en: "Shoulder", ar: "الكتف", min: 35, max: 60 },
  { id: "sleeve", en: "Sleeve", ar: "الكم", min: 45, max: 75 },
  { id: "length", en: "Length", ar: "الطول", min: 55, max: 165 },
  { id: "neck", en: "Neck", ar: "الرقبة", min: 30, max: 52 }
];
