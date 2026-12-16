
/* KARIM sample programme. Demo content for a portfolio piece. */
const FILMS = [
  { id: "nile", times: ["16:30", "19:00", "21:30"], rating: "12+", mins: 118, lang: "Arabic", subs: "none",
    en: { title: "The Long Way Home", kind: "Drama", blurb: "A Cairo taxi driver takes one last fare to Alexandria and spends the night finding out why the passenger will not say where he is going." },
    ar: { title: "الطريق الطويل للبيت", kind: "دراما", blurb: "سواق تاكسي في القاهرة بياخد آخر مشوار لإسكندرية، ويقضي الليل يحاول يعرف راكبه رايح فين وليه مش عايز يقول." } },
  { id: "salt", times: ["15:00", "18:15", "21:00"], rating: "PG", mins: 96, lang: "Arabic", subs: "English",
    en: { title: "Salt and Bread", kind: "Comedy", blurb: "Two brothers inherit a bakery, one oven and a debt. They have thirty days to keep it open and no idea how to bake." },
    ar: { title: "ملح وعيش", kind: "كوميديا", blurb: "أخين بيورثوا فرن وطابونة واحدة ودين. عندهم تلاتين يوم يخلوه شغال، ومش عارفين يخبزوا." } },
  { id: "deep", times: ["17:45", "20:45"], rating: "15+", mins: 132, lang: "English", subs: "Arabic",
    en: { title: "Deep Water, Quiet Town", kind: "Thriller", blurb: "A diving instructor finds a car under the harbour wall. The town would rather the water stayed unclear." },
    ar: { title: "ميه عميقة وبلد هادية", kind: "إثارة", blurb: "مدرب غطس بيلاقي عربية تحت حيطة المينا. والبلد تفضل إن الميه تفضل مش واضحة." } },
  { id: "letters", times: ["14:30", "19:30"], rating: "PG", mins: 88, lang: "Arabic", subs: "none",
    en: { title: "Four Letters", kind: "Romance", blurb: "A postal clerk in a small office starts delivering letters that were never addressed to the people who need them." },
    ar: { title: "أربع خطابات", kind: "رومانسي", blurb: "موظف بريد في مكتب صغير بيبدأ يوصّل خطابات ما اتكتبتش أصلًا للناس اللي محتاجاها." } },
  { id: "machine", times: ["16:00", "20:00"], rating: "12+", mins: 104, lang: "English", subs: "Arabic",
    en: { title: "The Machine That Learned to Wait", kind: "Science fiction", blurb: "An engineer programs a factory line to stop when a worker is tired. The factory has other plans for the schedule." },
    ar: { title: "الماكينة اللي اتعلمت تستنى", kind: "خيال علمي", blurb: "مهندس بيبرمج خط إنتاج يقف لما العامل يتعب. والمصنع عنده خطة تانية للجدول." } },
  { id: "summer", times: ["15:45", "18:45", "22:00"], rating: "PG", mins: 92, lang: "Arabic", subs: "English",
    en: { title: "Summer of the Bicycle", kind: "Family", blurb: "A twelve-year-old spends one summer rebuilding a bicycle with the neighbour nobody else talks to." },
    ar: { title: "صيف العجلة", kind: "عائلي", blurb: "ولد عنده اتناشر سنة بيقضي صيف كامل يصلّح عجلة مع الجار اللي محدش بيكلمه." } }
];
const ROWS = ["A", "B", "C", "D", "E", "F"];
const COLS = 10;

/* Seats already sold, stable per film and time so the map does not shuffle on reload. */
function soldSeats(filmId, time) {
  let h = 0;
  const s = filmId + "|" + time;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003;
  const out = [];
  for (let n = 0; n < 18; n++) {
    h = (h * 37 + 11) % 100003;
    const row = ROWS[h % ROWS.length];
    const col = 1 + ((h >> 3) % COLS);
    const id = row + col;
    if (!out.includes(id)) out.push(id);
  }
  return out;
}
