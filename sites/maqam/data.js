/* MAQAM — music school data. Sample courses only. */
const SCHOOL = { lessonMinutes:50, termWeeks:12, currency:{en:"EGP",ar:"جنيه"}, firstDay:1 };
const COURSES = [
  { id:"oud", name:{en:"Oud, first year",ar:"عود، سنة أولى"}, perMonth:600, day:1, at:"17:00", teacher:"karim",
    note:{en:"Hold, plectrum, and the first five maqams. Bring your own oud.",ar:"المسكة والريشة وأول خمس مقامات. هات عودك."} },
  { id:"piano", name:{en:"Piano, beginners",ar:"بيانو، مبتدئين"}, perMonth:700, day:3, at:"18:00", teacher:"mona",
    note:{en:"Both hands from the first month, reading a staff from the second.",ar:"الاتنين إيد من أول شهر، وقراية النوته من الشهر التاني."} },
  { id:"voice", name:{en:"Voice and breath",ar:"صوت ونَفَس"}, perMonth:550, day:2, at:"19:00", teacher:"hala",
    note:{en:"Breathing first, then the song. No audition to join.",ar:"النَفَس الأول، وبعدها الأغنية. مفيش اختبار للدخول."} },
  { id:"nay", name:{en:"Nay, one year in",ar:"ناي، بعد سنة"}, perMonth:600, day:4, at:"17:30", teacher:"karim",
    note:{en:"For players who already hold a note. We work on the long phrase.",ar:"للّي بيمسك نغمة خلاص. بنشتغل على الجملة الطويلة."} },
  { id:"theory", name:{en:"Theory, once a week",ar:"نظريات، مرة في الأسبوع"}, perMonth:400, day:6, at:"11:00", teacher:"mona",
    note:{en:"Intervals, keys and rhythm, written and heard.",ar:"المسافات والمقامات والإيقاع، مكتوب ومسموع."} }
];
const TEACHERS = [
  { id:"karim", name:{en:"Karim Halim",ar:"كريم حليم"}, in:{en:"oud and nay",ar:"عود وناي"} },
  { id:"mona", name:{en:"Mona Fahmy",ar:"منى فهمي"}, in:{en:"piano and theory",ar:"بيانو ونظريات"} },
  { id:"hala", name:{en:"Hala Sobhy",ar:"هالة صبحي"}, in:{en:"voice",ar:"صوت"} }
];
const DAYS = [
  { en:"Sunday", ar:"الأحد" }, { en:"Monday", ar:"الاتنين" }, { en:"Tuesday", ar:"التلات" },
  { en:"Wednesday", ar:"الأربع" }, { en:"Thursday", ar:"الخميس" }, { en:"Friday", ar:"الجمعة" }, { en:"Saturday", ar:"السبت" }
];
