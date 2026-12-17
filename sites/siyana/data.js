/* SIYANA — sample appliance manual data. Demo records only. */
const APPLIANCES = [
  { id:"washer", rn:"I", rnAr:"١", figAr:"شكل ١ — الحلة والطلمبة والسير", en:"Washing machine", ar:"غسالة أوتوماتيك", months:12,
    fig:"fig. 1 — drum, pump and belt",
    symptoms:[
      { en:"Water will not drain", ar:"المياه مش بتصرف", part:"Drain pump", partAr:"طلمبة الطرد", partNo:"WM-PMP-14", price:260 },
      { en:"Drum roars when spinning", ar:"الحلة بتلف بصوت عالي", part:"Drum bearing set", partAr:"رولمان بلي الحلة", partNo:"WM-BRG-08", price:420 },
      { en:"Machine walks across the floor", ar:"الغسالة بترج جامد", part:"Shock absorbers", partAr:"المساعدين", partNo:"WM-ABS-22", price:340 }
    ]},
  { id:"fridge", rn:"II", rnAr:"٢", figAr:"شكل ٢ — الدايرة والترموستات", en:"Refrigerator", ar:"ثلاجة", months:12,
    fig:"fig. 2 — circuit and thermostat",
    symptoms:[
      { en:"Fridge is not cold", ar:"مش بتبرد", part:"Gas charge", partAr:"شحنة فريون", partNo:"RF-GAS-01", price:450 },
      { en:"Ice builds up in the freezer", ar:"التلج بيزيد في الفريزر", part:"Thermostat", partAr:"الترموستات", partNo:"RF-THR-31", price:380 },
      { en:"Water pools at the bottom", ar:"المية بتنقط جوه", part:"Drain hose", partAr:"خرطوم التصريف", partNo:"RF-HSE-09", price:120 }
    ]},
  { id:"heater", rn:"III", rnAr:"٣", figAr:"شكل ٣ — الهيتر وصمام الأمان", en:"Water heater", ar:"سخان مياه", months:12,
    fig:"fig. 3 — element and safety valve",
    symptoms:[
      { en:"Water stays cold", ar:"المية ساقعة", part:"Heating element", partAr:"الهيتر", partNo:"WH-ELM-40", price:300 },
      { en:"It trips after a minute", ar:"بتفصل بسرعة", part:"Safety thermostat", partAr:"ترموستات أمان", partNo:"WH-THR-12", price:240 },
      { en:"It leaks from below", ar:"بتسرب من تحت", part:"Tank gasket", partAr:"جاكت السخان", partNo:"WH-GSK-07", price:380 }
    ]},
  { id:"cooker", rn:"IV", rnAr:"٤", figAr:"شكل ٤ — الشعلة وصمام الفرن", en:"Cooker", ar:"بوتاجاز", months:12,
    fig:"fig. 4 — burner and oven valve",
    symptoms:[
      { en:"A burner will not light", ar:"الشعلة مش بتولع", part:"Burner head", partAr:"رأس الشعلة", partNo:"CK-BRN-05", price:150 },
      { en:"Oven does not heat", ar:"الفرن مش بيسخن", part:"Oven valve", partAr:"صمام الفرن", partNo:"CK-VLV-18", price:320 },
      { en:"It cuts out while cooking", ar:"الأمان بيقطع", part:"Thermocouple", partAr:"ثرموكابل", partNo:"CK-TCP-02", price:180 }
    ]},
  { id:"ac", rn:"V", rnAr:"٥", figAr:"شكل ٥ — الكوندنسر والتصريف", en:"Air conditioner", ar:"مكيف", months:6,
    fig:"fig. 5 — condenser and drain",
    symptoms:[
      { en:"It cools weakly", ar:"مش بتبرد كفاية", part:"Refrigerant charge", partAr:"شحنة فريون", partNo:"AC-GAS-11", price:400 },
      { en:"Water sprays from the indoor unit", ar:"بترش مية", part:"Condensate pump", partAr:"طلمبة التكثيف", partNo:"AC-PMP-16", price:220 },
      { en:"It clicks and rattles", ar:"صوت طقطقة", part:"Blower blade", partAr:"ريشة مكسورة", partNo:"AC-BLD-03", price:190 }
    ]},
  { id:"micro", rn:"VI", rnAr:"٦", figAr:"شكل ٦ — الماجنترون والترن تيبل", en:"Microwave", ar:"ميكروويف", months:12,
    fig:"fig. 6 — magnetron and turntable",
    symptoms:[
      { en:"It runs but does not heat", ar:"مش بتسخن", part:"Magnetron", partAr:"ماجنترون", partNo:"MW-MAG-01", price:520 },
      { en:"The display is dead", ar:"الشاشة مطفية", part:"Control board", partAr:"بورد كنترول", partNo:"MW-BRD-24", price:430 },
      { en:"The plate does not turn", ar:"الترن تيبل مش بيلف", part:"Turntable motor", partAr:"موتور الدوران", partNo:"MW-MTR-06", price:160 }
    ]}
];
const LABOUR = 120;   /* EGP per visit */
const CALLOUT = 60;   /* EGP inspection fee */
const SLOTS = [
  { id:"am", en:"Morning, 9 to 12", ar:"صباحاً، ٩ لـ ١٢" },
  { id:"pm", en:"Afternoon, 12 to 4", ar:"بعد الضهر، ١٢ لـ ٤" },
  { id:"ev", en:"Evening, 4 to 7", ar:"بالليل، ٤ لـ ٧" }
];
