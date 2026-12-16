
/* NAJJAR sample catalogue. Demo content for a portfolio piece. */
const STAGES = [["cut", "Cutting", "التقطيع"], ["assemble", "Assembly", "التجميع"], ["finish", "Finishing", "التشطيب"], ["check", "Checking", "المراجعة"], ["ready", "Ready", "جاهز"]];
const PIECES = [
  { id: "desk", base: 4200, days: 9, en: { name: "Writing desk", note: "Solid beech top, two drawers, cable gap at the back." },
    ar: { name: "مكتب كتابة", note: "سطح زان طبيعي، درجين، وفتحة كابلات من ورا." } },
  { id: "shelf", base: 1900, days: 5, en: { name: "Wall shelf", note: "Three boards with hidden brackets, any length up to 180 cm." },
    ar: { name: "رف حيطة", note: "تلات ألواح بحوامل مخفية، أي طول لحد ١٨٠ سم." } },
  { id: "table", base: 6800, days: 12, en: { name: "Dining table", note: "Pine top with a breadboard end, seats four to six." },
    ar: { name: "ترابيزة سفرة", note: "سطح موسكي بأطراف متينة، بتقعد أربعة لستة." } },
  { id: "bed", base: 7400, days: 14, en: { name: "Bed frame", note: "Slatted base, no headboard, fits a 160 by 200 mattress." },
    ar: { name: "سرير خشب", note: "قاعدة شرائح بدون ظهر، مقاس ١٦٠ في ٢٠٠." } },
  { id: "tv", base: 2400, days: 6, en: { name: "TV unit", note: "Low unit with two open bays and one drawer." },
    ar: { name: "وحدة تلفزيون", note: "وحدة واطية بفتحتين ودرج." } },
  { id: "door", base: 3200, days: 8, en: { name: "Room door", note: "Solid core door, sanded and ready for paint or varnish." },
    ar: { name: "باب غرفة", note: "باب قلب مصمت، مصنفر وجاهز للدهان أو الورنيش." } }
];
const FINISH = [["none", "Unfinished", "بدون تشطيب", 0], ["varnish", "Clear varnish", "ورنيش شفاف", 400], ["paint", "Painted", "دهان", 550]];
