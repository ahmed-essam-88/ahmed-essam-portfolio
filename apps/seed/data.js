/* SEED — sowing calendar data. Sample packets only. */
const PLOT = { bedWidthCm:120, frostMonth:1, currency:{en:"EGP",ar:"جنيه"} };
const MONTHS = [
  {en:"Jan",ar:"يناير"},{en:"Feb",ar:"فبراير"},{en:"Mar",ar:"مارس"},{en:"Apr",ar:"أبريل"},
  {en:"May",ar:"مايو"},{en:"Jun",ar:"يونيو"},{en:"Jul",ar:"يوليو"},{en:"Aug",ar:"أغسطس"},
  {en:"Sep",ar:"سبتمبر"},{en:"Oct",ar:"أكتوبر"},{en:"Nov",ar:"نوفمبر"},{en:"Dec",ar:"ديسمبر"}
];
const PACKETS = [
  { id:"tomato", name:{en:"Tomato",ar:"طماطم"}, latin:"Solanum lycopersicum", sow:[1,2,8,9], harvest:75, spaceCm:50, price:25,
    note:{en:"Start indoors, plant out after the last cold night.",ar:"ابدأ جوه البيت، وانقل برة بعد آخر ليلة برد."} },
  { id:"cucumber", name:{en:"Cucumber",ar:"خيار"}, latin:"Cucumis sativus", sow:[2,3,4], harvest:55, spaceCm:40, price:20,
    note:{en:"Wants heat and water; do not let it dry out.",ar:"عايز شمس ومية؛ متسيبهوش ينشف."} },
  { id:"lettuce", name:{en:"Lettuce",ar:"خس"}, latin:"Lactuca sativa", sow:[8,9,10,1,2], harvest:45, spaceCm:25, price:15,
    note:{en:"Sow shallow, thin to a hand span apart.",ar:"ازرع سطحي، وخفّهم على مسافة شبر."} },
  { id:"radish", name:{en:"Radish",ar:"فجل"}, latin:"Raphanus sativus", sow:[9,10,11,1,2,3], harvest:25, spaceCm:10, price:12,
    note:{en:"Fastest crop in the bed; pull before it goes woody.",ar:"أسرع محصول في الحوض؛ اشيله قبل ما يخشب."} },
  { id:"fava", name:{en:"Fava beans",ar:"فول"}, latin:"Vicia faba", sow:[9,10,11], harvest:120, spaceCm:20, price:18,
    note:{en:"Fix their own nitrogen; do not feed them.",ar:"بيثبتوا النيتروجين بنفسهم؛ متغذيهمش."} },
  { id:"onion", name:{en:"Onion sets",ar:"بصل"}, latin:"Allium cepa", sow:[10,11,12], harvest:150, spaceCm:12, price:22,
    note:{en:"Push the sets in so the tip shows only.",ar:"اغرس الشتلة بحيث يبان طرفها بس."} },
  { id:"coriander", name:{en:"Coriander",ar:"كزبرة"}, latin:"Coriandrum sativum", sow:[2,3,9,10], harvest:40, spaceCm:15, price:10,
    note:{en:"Bolts in heat; sow again every three weeks.",ar:"بيطلع بذر في الحر؛ ازرع تاني كل تلات أسابيع."} },
  { id:"basil", name:{en:"Basil",ar:"ريحان"}, latin:"Ocimum basilicum", sow:[3,4,5], harvest:60, spaceCm:20, price:14,
    note:{en:"Pinch the tops or it flowers and stops leafing.",ar:"اقطف القمم وإلا يزهر ويسيب الورق."} }
];
