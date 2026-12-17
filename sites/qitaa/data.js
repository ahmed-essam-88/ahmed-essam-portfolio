/* QITAA — sample scooter parts catalogue. Demo records only. */
const GROUPS = [
  { id:"engine", en:"Engine", ar:"الموتور" },
  { id:"brakes", en:"Brakes", ar:"الفرامل" },
  { id:"body", en:"Body", ar:"الهيكل" },
  { id:"electric", en:"Electrical", ar:"الكهربا" }
];
const PARTS = [
  { n:1, id:"p1", g:"engine", en:"Cylinder head gasket", ar:"جوان رأس الموتور", code:"QT-EN-101", price:180, stock:6, x:150, y:250,
    models:["Vento 150","Vento 200"], note:{en:"Fits 57 mm bore",ar:"يركب على قطر ٥٧ مم"} },
  { n:2, id:"p2", g:"engine", en:"Piston ring set", ar:"طقم شمبر", code:"QT-EN-102", price:260, stock:3, x:196, y:268,
    models:["Vento 150"], note:{en:"Standard size, 3 rings",ar:"مقاس ستاندرد، ٣ حلقات"} },
  { n:3, id:"p3", g:"engine", en:"Carburettor", ar:"كاربريتر", code:"QT-EN-103", price:940, stock:2, x:238, y:236,
    models:["Vento 150","Vento 200","City 125"], note:{en:"Vacuum type, 24 mm",ar:"نوع فاكيوم، ٢٤ مم"} },
  { n:4, id:"p4", g:"engine", en:"Exhaust gasket", ar:"جوان الشكمان", code:"QT-EN-104", price:45, stock:14, x:300, y:300,
    models:["Vento 150","City 125"], note:{en:"Copper crush ring",ar:"حلقة نحاس"} },
  { n:5, id:"p5", g:"brakes", en:"Front brake pads", ar:"تيل فرامل أمامي", code:"QT-BR-201", price:220, stock:9, x:640, y:300,
    models:["Vento 150","Vento 200","City 125"], note:{en:"Sintered, sold as a pair",ar:"سينترد، بيتباع الجوز"} },
  { n:6, id:"p6", g:"brakes", en:"Brake disc", ar:"قرص فرامل", code:"QT-BR-202", price:520, stock:4, x:676, y:322,
    models:["Vento 200"], note:{en:"220 mm, 5 bolts",ar:"٢٢٠ مم، ٥ مسامير"} },
  { n:7, id:"p7", g:"brakes", en:"Rear brake cable", ar:"سلك فرامل خلفي", code:"QT-BR-203", price:95, stock:11, x:420, y:330,
    models:["Vento 150","City 125"], note:{en:"1,480 mm outer",ar:"الغلاف ١٤٨٠ مم"} },
  { n:8, id:"p8", g:"body", en:"Front mudguard", ar:"رفرف أمامي", code:"QT-BD-301", price:340, stock:2, x:700, y:236,
    models:["Vento 150"], note:{en:"Unpainted black",ar:"أسود غير دهان"} },
  { n:9, id:"p9", g:"body", en:"Seat cover", ar:"كسوة الكرسي", code:"QT-BD-302", price:280, stock:5, x:470, y:196,
    models:["Vento 150","Vento 200"], note:{en:"Stapled, no foam",ar:"بتتدبس، من غير إسفنج"} },
  { n:10, id:"p10", g:"body", en:"Side panel, left", ar:"جنب شمال", code:"QT-BD-303", price:410, stock:1, x:520, y:250,
    models:["City 125"], note:{en:"Primed, decal not included",ar:"برايمر، من غير ستيكر"} },
  { n:11, id:"p11", g:"electric", en:"Battery 12V 6Ah", ar:"بطارية ١٢ فولت ٦ أمبير", code:"QT-EL-401", price:760, stock:7, x:392, y:214,
    models:["Vento 150","Vento 200","City 125"], note:{en:"Sealed, no acid included",ar:"مقفولة، من غير حمض"} },
  { n:12, id:"p12", g:"electric", en:"Headlamp bulb", ar:"لمبة كشاف", code:"QT-EL-402", price:70, stock:22, x:740, y:206,
    models:["Vento 150","City 125"], note:{en:"H4, 35/35 W",ar:"H4، ٣٥/٣٥ واط"} },
  { n:13, id:"p13", g:"electric", en:"Starter relay", ar:"كتاوت مارش", code:"QT-EL-403", price:150, stock:8, x:352, y:246,
    models:["Vento 200"], note:{en:"4 pin, 12 V",ar:"٤ أطراف، ١٢ فولت"} },
  { n:14, id:"p14", g:"electric", en:"Indicator lens", ar:"فانوس إشارة", code:"QT-EL-404", price:60, stock:16, x:770, y:250,
    models:["Vento 150","Vento 200","City 125"], note:{en:"Amber, sold singly",ar:"أمبر، بيتباع بالفرد"} }
];
const MODELS = ["Vento 150","Vento 200","City 125"];
