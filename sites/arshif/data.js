/* ARSHIF — microfiche archive data. Sample reels only. */
const ARCHIVE = { copyPrice:15, roomOpen:"10:00", roomClose:"17:00", maxFrames:12 };
const REELS = [
  { id:"r01", no:"01", year:1974, name:{en:"The harbour year",ar:"سنة المينا"}, frames:12,
    note:{en:"Twelve frames from the year the harbour wall was rebuilt.",ar:"اتناشر فريم من السنة اللي اتبنى فيها حيطة المينا."},
    headline:{en:"Harbour wall finished after two winters",ar:"حيطة المينا خلصت بعد شتاين"} },
  { id:"r02", no:"02", year:1979, name:{en:"The first bus line",ar:"أول خط أتوبيس"}, frames:8,
    note:{en:"Eight frames on the line that joined the two halves of the town.",ar:"تمن فريمات عن الخط اللي وصّل نصين البلد."},
    headline:{en:"Bus line opens, fare set at two piastres",ar:"خط الأتوبيس افتتح، والتذكرة بتعرين قرشين"} },
  { id:"r03", no:"03", year:1983, name:{en:"The market fire",ar:"حريقة السوق"}, frames:10,
    note:{en:"Ten frames from the week the covered market burned and was rebuilt.",ar:"عشر فريمات من الأسبوع اللي السوق اتولد فيه واتبنى تاني."},
    headline:{en:"Market roof lost, stalls back within a month",ar:"سقف السوق راح، والبسطات رجعت في شهر"} },
  { id:"r04", no:"04", year:1991, name:{en:"The last tram",ar:"آخر ترام"}, frames:6,
    note:{en:"Six frames from the final week of the tram line.",ar:"ست فريمات من آخر أسبوع في خط الترام."},
    headline:{en:"Tram makes its last run at dusk",ar:"الترام بيعمل آخر مشواره وقت المغرب"} },
  { id:"r05", no:"05", year:1998, name:{en:"The new school",ar:"المدرسة الجديدة"}, frames:9,
    note:{en:"Nine frames on the school that took four years to open.",ar:"تسع فريمات عن المدرسة اللي خدت أربع سنين لحد ما تفتح."},
    headline:{en:"School opens four years after the first stone",ar:"المدرسة فتحت بعد أربع سنين من أول حجر"} }
];
