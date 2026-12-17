/* SHAGARA — plant clinic data. Demo records only. */
const PLANTS = [
  { id:"monstera", en:"Monstera", ar:"مونستيرا", latin:"Monstera deliciosa", water:7, light:"bright indirect", lightAr:"ضوء قوي غير مباشر" },
  { id:"basil", en:"Basil", ar:"ريحان", latin:"Ocimum basilicum", water:2, light:"full sun", lightAr:"شمس مباشرة" },
  { id:"snake", en:"Snake plant", ar:"نبات الثعبان", latin:"Dracaena trifasciata", water:21, light:"low light", lightAr:"ضوء ضعيف" },
  { id:"mint", en:"Mint", ar:"نعناع", latin:"Mentha spicata", water:2, light:"part sun", lightAr:"شمس جزئية" },
  { id:"fiddle", en:"Fiddle-leaf fig", ar:"فيكس", latin:"Ficus lyrata", water:10, light:"bright indirect", lightAr:"ضوء قوي غير مباشر" },
  { id:"pothos", en:"Pothos", ar:"بوتس", latin:"Epipremnum aureum", water:9, light:"low to bright", lightAr:"من الضعيف للقوي" }
];
const SYMPTOMS = [
  { id:"yellow", en:"Yellow leaves", ar:"ورق أصفر", weight:{ over:3, light:1 } },
  { id:"brown", en:"Brown dry tips", ar:"أطراف بنية ناشفة", weight:{ under:3, sun:2 } },
  { id:"droop", en:"Drooping", ar:"متهدل", weight:{ under:3, cold:1 } },
  { id:"spots", en:"Dark spots", ar:"بقع غامقة", weight:{ over:3, pest:1 } },
  { id:"slow", en:"No new growth", ar:"مفيش نمو جديد", weight:{ light:3, under:1 } },
  { id:"pests", en:"Small insects", ar:"حشرات صغيرة", weight:{ pest:4 } },
  { id:"pale", en:"Pale, washed-out leaves", ar:"ورق باهت", weight:{ light:3, over:1 } },
  { id:"crisp", en:"Crisp edges", ar:"حواف ناشفة", weight:{ sun:3, under:2 } }
];
const CAUSES = {
  over:{ en:"Too much water", ar:"مياه زيادة", why:{ en:"The roots are sitting wet. Let the top two fingers of soil dry before the next watering, and check the pot has a hole.",
            ar:"الجذور قاعدة في البلل. سيب أول طبقة من التراب تنشف قبل الرية الجاية، واتأكد إن الحوض فيه خرم." } },
  under:{ en:"Too little water", ar:"مياه قليلة", why:{ en:"The plant is drying out between drinks. Water until it runs out of the bottom, then wait for the soil to dry to your first knuckle.",
            ar:"النبات بينشف بين الرية والرية. اسقي لحد ما المية تطلع من تحت، وبعدها استنى التراب ينشف لحد أول مفصلة في صباعك." } },
  light:{ en:"Not enough light", ar:"ضوء قليل", why:{ en:"It cannot make food where it stands. Move it one step closer to a window, out of direct midday sun.",
            ar:"مش قادر يعمل غذاه في مكانه. قرّبه خطوة ناحية الشباك، بعيد عن شمس الضهر المباشرة." } },
  sun:{ en:"Too much direct sun", ar:"شمس مباشرة زيادة", why:{ en:"The leaves are being scorched. Pull it back behind a curtain or into a spot that gets morning sun only.",
            ar:"الورق بيتحرق. رجّعه ورا ستارة أو مكان بياخد شمس الصبح بس." } },
  cold:{ en:"A cold draught", ar:"تيار هوا بارد", why:{ en:"The plant is sitting in moving cold air. Move it away from the window gap or the air conditioner.",
            ar:"النبات قاعد في هوا بارد متحرك. بعدّه عن فتحة الشباك أو التكييف." } },
  pest:{ en:"Insects on the leaves", ar:"حشرات على الورق", why:{ en:"Check under the leaves for fine webbing or little shells. Wipe them off with a damp cloth and repeat every three days.",
            ar:"بص تحت الورق على خيوط رفيعة أو قشور صغيرة. امسحها بقماشة مبلولة وكرر كل تلات أيام." } }
};
