/* MAQHA — menu data. Sample cart only. */
const CART = { currency:{en:"EGP",ar:"جنيه"}, open:"08:00", close:"23:00", lastOrder:"22:30", prep:15 };
const CATS = [
  { id:"coffee", name:{en:"Coffee",ar:"قهوة"} },
  { id:"cold", name:{en:"Cold",ar:"بارد"} },
  { id:"sweet", name:{en:"Sweet",ar:"حلو"} }
];
const MENU = [
  { id:"espresso", cat:"coffee", name:{en:"Espresso",ar:"إسبريسو"}, price:35, desc:{en:"Single shot, 30 ml, drunk at the counter",ar:"شوت واحد، ٣٠ مل، بيتشرب على الكاونتر"}, tags:["hot"] },
  { id:"flat", cat:"coffee", name:{en:"Flat white",ar:"فلات وايت"}, price:55, desc:{en:"Double shot with steamed milk, 160 ml",ar:"شوت مزدوج مع لبن مبخّر، ١٦٠ مل"}, tags:["milk"] },
  { id:"turkish", cat:"coffee", name:{en:"Turkish coffee",ar:"قهوة تركي"}, price:30, desc:{en:"Ground fine, cooked on the sand, no milk",ar:"مطحونة ناعم، بتتعمل على الرملة، من غير لبن"}, tags:["hot"] },
  { id:"iced", cat:"cold", name:{en:"Iced coffee",ar:"قهوة مثلجة"}, price:60, desc:{en:"Cold brew over ice, 300 ml, no sugar unless asked",ar:"كولد برو على تلج، ٣٠٠ مل، من غير سكر إلا لو طلبت"}, tags:["ice"] },
  { id:"lemon", cat:"cold", name:{en:"Lemon and mint",ar:"ليمون ونعناع"}, price:45, desc:{en:"Pressed lemon with mint and ice, 350 ml",ar:"ليمون معصور مع نعناع وتلج، ٣٥٠ مل"}, tags:["ice","vegan"] },
  { id:"karkade", cat:"cold", name:{en:"Karkade",ar:"كركديه"}, price:40, desc:{en:"Hibiscus, brewed cold overnight, 350 ml",ar:"كركديه، منقوع بارد طول الليل، ٣٥٠ مل"}, tags:["vegan"] },
  { id:"basbousa", cat:"sweet", name:{en:"Basbousa",ar:"بسبوسة"}, price:35, desc:{en:"One square, syrup poured at the counter",ar:"مربع واحد، الشربات بيتصب على الكاونتر"}, tags:["nuts","milk"] },
  { id:"cookie", cat:"sweet", name:{en:"Chocolate cookie",ar:"كوكيز شوكولاتة"}, price:30, desc:{en:"Baked at eight every morning, one size",ar:"بتتعمل الساعة ٨ كل صباح، مقاس واحد"}, tags:["nuts"] },
  { id:"datecake", cat:"sweet", name:{en:"Date cake",ar:"كيكة بلح"}, price:40, desc:{en:"Slice with whole dates, no added sugar",ar:"شريحة ببلح كامل، من غير سكر مضاف"}, tags:["vegan"] }
];
/* the special of the day is derived from the weekday, not typed twice */
const SPECIALS = { 0:"datecake", 1:"flat", 2:"karkade", 3:"basbony", 4:"iced", 5:"lemon", 6:"basbousa" };
const WEEK = [
  { en:"Sunday", ar:"الأحد" }, { en:"Monday", ar:"الاتنين" }, { en:"Tuesday", ar:"التلات" },
  { en:"Wednesday", ar:"الأربع", ar:"الأربع" }, { en:"Thursday", ar:"الخميس" }, { en:"Friday", ar:"الجمعة" }, { en:"Saturday", ar:"السبت" }
];
