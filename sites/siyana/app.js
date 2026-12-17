/* SIYANA front-end. Static site: service calls live in this browser. */
const UI = {
  stripcontact:["Service line 01203151804","خط الصيانة 01203151804"],
  brandsub:["home appliance service manual","دليل صيانة الأجهزة المنزلية"],
  brandname:["دليل صيانة الأجهزة","دليل صيانة الأجهزة"],
  navindex:["Contents","الفهرس"],
  navbook:["Call-out","زيارة فني"],
  navcalls:["My calls","زياراتي"],
  navhelp:["Notes","ملاحظات"],
  navguide:["Guide","دليل"],
  fnote:["Sample manual: appliances, prices and service calls are demo records kept in this browser. No payment is taken and no technician visits. 01203151804 is a contact number only.",
         "دليل نموذجي: الأجهزة والأسعار وطلبات الزيارة سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحصل ومفيش فني بييجي. و01203151804 رقم للتواصل بس."],
  footguide:["How to use SIYANA (PDF)","طريقة استخدام صيانة (PDF)"],
  kicker:["operating instructions · domestic appliances · edition 4","تعليمات التشغيل · أجهزة منزلية · إصدار ٤"],
  h1:["Keep the house running.","خلّي البيت شغّال."],
  h1thin:["a service manual for six appliances","دليل صيانة لست أجهزة"],
  lead:["Six appliances, each with its own chapter. Read the symptoms, see which part is likely and what it costs, log the last service so the next one is not forgotten, then book a technician visit. Everything is written the way a manual is written: numbered sections, figures, and a price beside every part.",
        "ست أجهزة، كل واحد ليه فصل لوحده. اقرا الأعراض، شوف القطعة المتوقعة وسعرها، سجّل آخر صيانة عشان متنساش اللي جاية، وبعدها احجز زيارة فني. كل حاجة مكتوبة زي الدليل: أقسام مرقّمة، ورسومات، وسعر جنب كل قطعة."],
  sample:["Sample manual. Prices and calls are demo records in this browser. No payment is taken, no technician visits, and 01203151804 is a contact number only.",
          "دليل نموذجي. الأسعار والزيارات سجلات تجريبية في المتصفح ده. مفيش دفع ومفيش زيارة فني، و01203151804 رقم للتواصل بس."],
  contentsH:["Contents","الفهرس"],
  contentsP:["Six chapters, one per appliance. Each chapter opens with a figure, then the symptom table, then the parts price list.",
             "ست فصول، فصل لكل جهاز. كل فصل بيبدأ برسمة، وبعدها جدول الأعراض، وبعدها لستة أسعار القطع."],
  readchapter:["Open chapter","افتح الفصل"],
  chapBack:["All chapters","كل الفصول"],
  symH:["Symptom table","جدول الأعراض"],
  symP:["Pick the symptom you see. The manual names the part it usually means and the price of that part.",
        "اختار العرض اللي شايفه. الدليل بيقول القطعة اللي غالباً هي السبب وسعرها."],
  colSym:["Symptom","العرض"],
  colPart:["Likely part","القطعة المتوقعة"],
  colPartNo:["Part no.","رقم القطعة"],
  colPrice:["Part price","سعر القطعة"],
  colPick:["",""],
  partsH:["Parts list","لستة القطع"],
  partsP:["Prices in Egyptian pounds, part only. Labour is 120 EGP per visit and the inspection fee is 60 EGP.",
          "الأسعار بالجنيه المصري، القطعة بس. المصنعية ١٢٠ جنيه للزيارة ورسوم الكشف ٦٠ جنيه."],
  estH:["Estimate for the picked symptom","تقدير العرض المختار"],
  estPart:["Part","القطعة"],
  estLabour:["Labour","المصنعية"],
  estCallout:["Inspection fee","رسوم الكشف"],
  estTotal:["Total","الإجمالي"],
  estNone:["Pick a symptom above and the estimate appears here.","اختار عرض من فوق والتقدير هيظهر هنا."],
  ivlH:["Service interval","ميعاد الصيانة"],
  ivlP:["Write the date of the last service. The manual works out the next one from the interval for this appliance.",
        "اكتب تاريخ آخر صيانة. الدليل بيحسب اللي جاية من مدة الصيانة الخاصة بالجهاز."],
  ivlLast:["Last service date","تاريخ آخر صيانة"],
  ivlSave:["Save date","سجّل التاريخ"],
  ivlSaved:["Saved in this browser.","اتسجل في المتصفح ده."],
  ivlNeed:["Write a date first.","اكتب تاريخ الأول."],
  ivlDue:["Next service due","الصيانة الجاية"],
  ivlIn:["days left","يوم فاضل"],
  ivlOver:["days overdue","يوم متأخر"],
  ivlToday:["due today","مستحقة النهاردة"],
  ivlEvery:["every","كل"],
  ivlMonths:["months","شهر"],
  bookThis:["Book a visit for this appliance","احجز زيارة للجهاز ده"],
  bookH:["Call-out form","طلب زيارة"],
  bookP:["Fill the six fields. The reference number is printed on the confirmation and kept in this browser.",
         "املا الست خانات. رقم الطلب بيطلع في التأكيد وبيتحفظ في المتصفح ده."],
  fApp:["Appliance","الجهاز"],
  fSym:["Symptom","العرض"],
  fName:["Your name","اسمك"],
  fPhone:["Phone","التليفون"],
  fAddr:["Address","العنوان"],
  fDay:["Day","اليوم"],
  fSlot:["Time slot","الميعاد"],
  pick:["Choose…","اختار…"],
  phName:["Ahmed Essam","احمد عصام"],
  phPhone:["01xxxxxxxxx","مثال: ٠١٢٠٣١٥١٨٠٤"],
  phAddr:["Street, building, floor, area","الشارع، العمارة، الدور، المنطقة"],
  send:["Send the call-out","ابعت طلب الزيارة"],
  eApp:["Pick an appliance.","اختار جهاز."],
  eSym:["Pick the symptom.","اختار العرض."],
  eName:["Write your name, at least 3 letters.","اكتب اسمك، ٣ حروف على الأقل."],
  ePhone:["Write 11 digits starting 01.","اكتب ١١ رقم يبدأوا بـ 01."],
  eAddr:["Write the address, at least 10 letters.","اكتب العنوان، ١٠ حروف على الأقل."],
  eDay:["Pick a day.","اختار يوم."],
  eSlot:["Pick a time slot.","اختار ميعاد."],
  doneH:["Call-out logged","الزيارة اتسجلت"],
  doneP:["The reference is below. Keep it: the notes page explains what it means.","الرقم تحت. احتفظ بيه: صفحة الملاحظات بتشرح معناه."],
  ref:["Reference","الرقم"],
  again:["Book another","احجز تاني"],
  goCalls:["See my calls","شوف زياراتي"],
  callsH:["My calls","زياراتي"],
  callsP:["Every call-out saved in this browser, newest first.","كل زيارة محفوظة في المتصفح ده، الأحدث الأول."],
  callsNone:["No calls yet. Book one from any chapter.","مفيش زيارات لسه. احجز من أي فصل."],
  stNew:["Logged","متسجل"],
  stWay:["Technician on the way","الفني في الطريق"],
  stDone:["Finished","خلصت"],
  stCancel:["Cancelled","ملغي"],
  cancel:["Cancel","إلغاء"],
  demo:["Demo control: this only moves the status inside this browser.","زر تجريبي: بيحرّك الحالة جوه المتصفح ده بس."],
  advance:["Move status","حرّك الحالة"],
  helpH:["Notes","ملاحظات"],
  helpP:["How the manual is put together, and what the reference number means.","الدليل مبني إزاي، ورقم الطلب معناه إيه."],
  faq1:["What is the reference number?","رقم الطلب إيه؟"],
  faq1a:["Every call-out gets one number, SIY- then the year, then four digits. It is made in this browser and kept with the call. It is not a payment reference and it is not sent anywhere.",
         "كل زيارة ليها رقم واحد، SIY- وبعدها السنة وبعدها أربع أرقام. بيتعمل في المتصفح ده وبيتحفظ مع الزيارة. مش رقم دفع ومش بيتبعت لحتة."],
  faq2:["How is the total worked out?","الإجمالي بيتحسب إزاي؟"],
  faq2a:["Part price from the parts list, plus 120 EGP labour, plus 60 EGP inspection fee. The figure on screen is an estimate: the technician confirms it after seeing the appliance.",
         "سعر القطعة من لستة القطع، زايد ١٢٠ جنيه مصنعية، زايد ٦٠ جنيه كشف. الرقم اللي على الشاشة تقديري: الفني بيأكده بعد ما يشوف الجهاز."],
  faq3:["Where are my dates and calls kept?","تواريخي وزياراتي بتتحفظ فين؟"],
  faq3a:["In this browser only, under the keys siyana.svc and siyana.calls. Clearing site data deletes them. Nothing is sent to a server and no account is needed.",
         "في المتصفح ده بس. لو مسحت بيانات الموقع، التواريخ والزيارات هيتشالوا معاها. مفيش حاجة بتتبعت لسيرفر ومفيش حساب مطلوب."],
  faq4:["What if the appliance is not in the six chapters?","لو الجهاز مش في الست فصول؟"],
  faq4a:["The manual covers washing machine, refrigerator, water heater, cooker, air conditioner and microwave. Anything else needs a call on 01203151804 first.",
         "الدليل بيغطي الغسالة والثلاجة والسخان والبوتاجاز والمكيف والميكروويف. أي حاجة تانية محتاجة تليفون على 01203151804 الأول."],
  faq5:["Can I cancel a call?","أقدر ألغي زيارة؟"],
  faq5a:["Yes, on the My calls page. A cancelled call stays in the list marked Cancelled and keeps its reference.",
         "أيوه، من صفحة زياراتي. الزيارة الملغية بتفضل في اللستة مكتوب عليها ملغي ورقمها بيفضل."],
  notFound:["That chapter is not in this manual.","الفصل ده مش في الدليل."]
};
const KEY_SVC = "siyana.svc", KEY_CALLS = "siyana.calls";
let lang = localStorage.getItem("siyana.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o) => (lang === "ar" ? o.ar : o.en);
const app_ = (id) => APPLIANCES.find((a) => a.id === id);
const money = (n) => n.toLocaleString(lang === "ar" ? "ar-EG" : "en-GB");
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const ar2en = (s) => String(s).replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
const readDate = (s) => {
  const m = ar2en(s).trim().match(/^([0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})$/);
  if (!m) return "";
  const d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]);
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return "";
  return ymd(dt);
};
const parse = (s) => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, m - 1, d); };
const dayName = (d) => d.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long" });
const dmy = (d) => String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear();
const calls = () => { try { return JSON.parse(localStorage.getItem(KEY_CALLS)) || []; } catch (e) { return []; } };
const saveCalls = (l) => localStorage.setItem(KEY_CALLS, JSON.stringify(l));
const svcMap = () => { try { return JSON.parse(localStorage.getItem(KEY_SVC)) || {}; } catch (e) { return {}; } };
const saveSvc = (m) => localStorage.setItem(KEY_SVC, JSON.stringify(m));
const statusName = (s) => t(s === "new" ? "stNew" : s === "way" ? "stWay" : s === "done" ? "stDone" : "stCancel");

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navindex", "navbook", "navcalls", "navhelp", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}
function go(h) { location.hash = h; }
window.addEventListener("hashchange", render);

/* ---------- figures: simple manual line drawings ---------- */
function fig(id) {
  const s = 'stroke="#33291C" stroke-width="2" fill="none"';
  const d = {
    washer:'<rect x="60" y="30" width="120" height="140" rx="6" '+s+'/><circle cx="120" cy="100" r="42" '+s+'/><circle cx="120" cy="100" r="20" '+s+'/><rect x="70" y="42" width="100" height="18" '+s+'/><path d="M96 42h48" '+s+'/>',
    fridge:'<rect x="70" y="24" width="110" height="152" rx="4" '+s+'/><path d="M70 86h110" '+s+'/><path d="M84 44v26M84 100v30" '+s+'/><circle cx="165" cy="140" r="10" '+s+'/>',
    heater:'<rect x="86" y="26" width="88" height="140" rx="30" '+s+'/><path d="M110 70c10 12 20 12 30 0s20-12 30 0" '+s+'/><path d="M120 166v22M140 166v22" '+s+'/><path d="M112 188h36" '+s+'/>',
    cooker:'<rect x="58" y="40" width="134" height="132" rx="4" '+s+'/><path d="M58 96h134" '+s+'/><circle cx="88" cy="68" r="12" '+s+'/><circle cx="126" cy="68" r="12" '+s+'/><circle cx="164" cy="68" r="12" '+s+'/><path d="M84 130h82M84 152h82" '+s+'/>',
    ac:'<rect x="46" y="48" width="158" height="58" rx="6" '+s+'/><path d="M60 92h130" '+s+'/><path d="M70 118c8 10 8 20 0 30M110 118c8 10 8 20 0 30M150 118c8 10 8 20 0 30" '+s+'/>',
    micro:'<rect x="56" y="46" width="146" height="106" rx="4" '+s+'/><rect x="70" y="60" width="86" height="78" '+s+'/><circle cx="184" cy="72" r="9" '+s+'/><path d="M176 120h16M176 134h16" '+s+'/>'
  };
  return '<svg viewBox="0 0 260 200" role="img" aria-hidden="true">' + (d[id] || '') +
    '<path d="M20 180h220" stroke="#6B5A44" stroke-width="1" stroke-dasharray="3 3"/></svg>';
}

/* ---------- cover ---------- */
function cover() {
  const cards = APPLIANCES.map((a) => `
    <a class="chap" href="#/ch/${a.id}">
      <span class="rn">${lang === "ar" ? a.rnAr : a.rn}</span>
      <span class="nm">${esc(L(a))}</span>
      <span class="ar">${esc(lang === "ar" ? a.figAr : a.ar)}</span>
      <span class="fig">${esc(lang === "ar" ? "فصل " + a.rnAr : a.fig)}</span>
    </a>`).join("");
  return `<div class="page">
    <p class="kicker">${t("kicker")}</p>
    <h1>${t("h1")}<span class="thin">${t("h1thin")}</span></h1>
    <p class="lead">${t("lead")}</p>
    <div class="sample"><b>${lang === "ar" ? "نموذج" : "Sample"}</b> — ${t("sample")}</div>
    <hr class="rule">
    <h2><span class="no">§</span>${t("contentsH")}</h2>
    <p>${t("contentsP")}</p>
    <div class="chapters">${cards}</div>
  </div>`;
}

/* ---------- chapter ---------- */
function chapter(id) {
  const a = app_(id);
  if (!a) return `<div class="page"><h1>${t("notFound")}</h1><div class="btnrow"><a class="btn ghost" href="#/">${t("chapBack")}</a></div></div>`;
  const pick = picked[a.id] ?? -1;
  const rows = a.symptoms.map((s, i) => `<tr>
    <td data-label="${t("colSym")}"><b>${esc(L(s))}</b></td>
    <td data-label="${t("colPart")}">${esc(lang === "ar" ? s.partAr : s.part)}</td>
    <td data-label="${t("colPartNo")}" class="num">${esc(s.partNo)}</td>
    <td data-label="${t("colPrice")}" class="num"><bdi>${money(s.price)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></td>
    <td data-label="" class="acts"><button class="btn ghost pick" data-app="${a.id}" data-i="${i}" type="button">${lang === "ar" ? "اختار" : "Pick"}</button></td>
  </tr>`).join("");
  const parts = a.symptoms.map((s) => `<tr>
    <td data-label="${t("colPartNo")}" class="num">${esc(s.partNo)}</td>
    <td data-label="${t("colPart")}">${esc(lang === "ar" ? s.partAr : s.part)}</td>
    <td data-label="${t("colPrice")}" class="num"><bdi>${money(s.price)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></td>
  </tr>`).join("");
  const svc = svcMap()[a.id] || "";
  return `<div class="page">
    <p class="kicker">${lang === "ar" ? "فصل " + a.rnAr + " · " + esc(a.figAr) : "chapter " + a.rn + " · " + esc(a.fig)}</p>
    <h1>${esc(L(a))}<span class="thin">${esc(lang === "ar" ? "قسم " + a.rnAr + " من ستة" : a.ar)}</span></h1>
    <figure>${fig(a.id)}<figcaption>${lang === "ar" ? esc(a.figAr) : esc(a.fig) + " · fig. " + a.rn}</figcaption></figure>
    <h2><span class="no">1.</span>${t("symH")}</h2>
    <p>${t("symP")}</p>
    <div class="tw"><table><thead><tr>
      <th>${t("colSym")}</th><th>${t("colPart")}</th><th>${t("colPartNo")}</th><th>${t("colPrice")}</th><th></th>
    </tr></thead><tbody>${rows}</tbody></table></div>
    <div class="verdict" id="verdict">${verdict(a, pick)}</div>
    <h2><span class="no">2.</span>${t("partsH")}</h2>
    <p>${t("partsP")}</p>
    <div class="tw"><table><thead><tr>
      <th>${t("colPartNo")}</th><th>${t("colPart")}</th><th>${t("colPrice")}</th>
    </tr></thead><tbody>${parts}</tbody></table></div>
    <h2><span class="no">3.</span>${t("ivlH")}</h2>
    <p>${t("ivlP")}</p>
    <div class="ivl">
      <div class="f"><label for="svcdate">${t("ivlLast")}</label><input type="text" id="svcdate" inputmode="numeric" placeholder="${lang === "ar" ? "يوم/شهر/سنة" : "dd/mm/yyyy"}" value="${esc(svc ? dmy(parse(svc)) : "")}"></div>
      <div class="btnrow"><button class="btn" id="svcsave" data-app="${a.id}" type="button">${t("ivlSave")}</button></div>
      <div class="out" id="ivlout">${intervalOut(a, svc)}</div>
    </div>
    <div class="btnrow"><a class="btn" href="#/book?app=${a.id}${pick >= 0 ? "&sym=" + pick : ""}">${t("bookThis")}</a>
      <a class="btn ghost" href="#/">${t("chapBack")}</a></div>
  </div>`;
}
function verdict(a, i) {
  if (i < 0 || !a.symptoms[i]) return `<div class="hd">${lang === "ar" ? "تقدير" : "estimate"}</div><div>${t("estNone")}</div>`;
  const s = a.symptoms[i], total = s.price + LABOUR + CALLOUT;
  return `<div class="hd">${t("estH")}</div>
    <div class="big">${esc(lang === "ar" ? s.partAr : s.part)} · <bdi>${money(total)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></div>
    <div>${t("estPart")}: <bdi>${money(s.price)}</bdi> · ${t("estLabour")}: <bdi>${money(LABOUR)}</bdi> · ${t("estCallout")}: <bdi>${money(CALLOUT)}</bdi></div>`;
}
function intervalOut(a, val) {
  if (!val) return `<span style="color:var(--ink2)">${t("ivlEvery")} ${money(a.months)} ${t("ivlMonths")}</span>`;
  const last = parse(val), due = new Date(last.getFullYear(), last.getMonth() + a.months, last.getDate());
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Math.round((due - today) / 86400000);
  const tail = days > 0 ? `<bdi>${money(days)}</bdi> ${t("ivlIn")}` : days < 0 ? `<bdi>${money(-days)}</bdi> ${t("ivlOver")}` : t("ivlToday");
  const cls = days < 0 ? "soon" : "due";
  return `${t("ivlDue")}: <span class="due"><bdi>${dmy(due)}</bdi></span> · <span class="${cls}">${tail}</span><br><span style="font-size:13px;color:var(--ink2)">${t("ivlEvery")} ${money(a.months)} ${t("ivlMonths")}</span>`;
}
let picked = {};

/* ---------- booking ---------- */
function days() {
  const out = [];
  for (let i = 1; i <= 5; i++) { const d = new Date(); d.setDate(d.getDate() + i); out.push(d); }
  return out;
}
function bookPage(q) {
  const preApp = q.get("app") || "", preSym = q.get("sym") || "";
  const appOpts = `<option value="">${t("pick")}</option>` + APPLIANCES.map((a) =>
    `<option value="${a.id}"${a.id === preApp ? " selected" : ""}>${esc(L(a))}</option>`).join("");
  const a = app_(preApp);
  const symOpts = `<option value="">${t("pick")}</option>` + (a ? a.symptoms.map((s, i) =>
    `<option value="${i}"${String(i) === preSym ? " selected" : ""}>${esc(L(s))}</option>`).join("") : "");
  const dayOpts = `<option value="">${t("pick")}</option>` + days().map((d) =>
    `<option value="${ymd(d)}">${esc(dayName(d))} ${dmy(d)}</option>`).join("");
  const slotOpts = `<option value="">${t("pick")}</option>` + SLOTS.map((s) =>
    `<option value="${s.id}">${esc(L(s))}</option>`).join("");
  return `<div class="page">
    <p class="kicker">${lang === "ar" ? "استمارة" : "form"} 7 · ${lang === "ar" ? "زيارة فني" : "technician call-out"}</p>
    <h1>${t("bookH")}</h1>
    <p class="lead">${t("bookP")}</p>
    <form id="bk" novalidate>
      <div class="form">
        <div class="f"><label for="f_app">${t("fApp")}</label><select id="f_app">${appOpts}</select><div class="err" id="e_app"></div></div>
        <div class="f"><label for="f_sym">${t("fSym")}</label><select id="f_sym">${symOpts}</select><div class="err" id="e_sym"></div></div>
        <div class="f"><label for="f_name">${t("fName")}</label><input id="f_name" placeholder="${t("phName")}" autocomplete="name"><div class="err" id="e_name"></div></div>
        <div class="f"><label for="f_phone">${t("fPhone")}</label><input id="f_phone" inputmode="numeric" placeholder="${t("phPhone")}" autocomplete="tel"><div class="err" id="e_phone"></div></div>
        <div class="f wide"><label for="f_addr">${t("fAddr")}</label><input id="f_addr" placeholder="${t("phAddr")}" autocomplete="street-address"><div class="err" id="e_addr"></div></div>
        <div class="f"><label for="f_day">${t("fDay")}</label><select id="f_day">${dayOpts}</select><div class="err" id="e_day"></div></div>
        <div class="f"><label for="f_slot">${t("fSlot")}</label><select id="f_slot">${slotOpts}</select><div class="err" id="e_slot"></div></div>
      </div>
      <div class="btnrow"><button class="btn" type="submit">${t("send")}</button><a class="btn ghost" href="#/">${t("chapBack")}</a></div>
    </form>
  </div>`;
}
function validate(f) {
  const errs = {};
  if (!f.app) errs.app = t("eApp");
  if (f.sym === "") errs.sym = t("eSym");
  if (f.name.trim().length < 3) errs.name = t("eName");
  if (!/^01[0125][0-9]{8}$/.test(f.phone.trim())) errs.phone = t("ePhone");
  if (f.addr.trim().length < 10) errs.addr = t("eAddr");
  if (!f.day) errs.day = t("eDay");
  if (!f.slot) errs.slot = t("eSlot");
  return errs;
}
function confirmation(call) {
  const a = app_(call.app), s = a.symptoms[Number(call.sym)];
  return `<div class="page">
    <p class="kicker">${lang === "ar" ? "تأكيد" : "confirmation"} · ${t("ref")} ${esc(call.ref)}</p>
    <h1>${t("doneH")}</h1>
    <p class="lead">${t("doneP")}</p>
    <div class="verdict"><div class="hd">${t("ref")}</div><div class="big num">${esc(call.ref)}</div>
      <div style="margin-top:8px">${esc(L(a))} · ${esc(L(s))}<br>${esc(dayName(parse(call.day)))} ${dmy(parse(call.day))} · ${esc(L(SLOTS.find((x) => x.id === call.slot)))}<br>
      ${t("estTotal")}: <bdi>${money(s.price + LABOUR + CALLOUT)} ${lang === "ar" ? "ج.م" : "EGP"}</bdi></div></div>
    <div class="btnrow"><a class="btn" href="#/calls">${t("goCalls")}</a><a class="btn ghost" href="#/book">${t("again")}</a></div>
  </div>`;
}

/* ---------- calls ---------- */
function callsPage() {
  const list = calls();
  if (!list.length) return `<div class="page"><h1>${t("callsH")}</h1><p class="lead">${t("callsP")}</p><div class="empty">${t("callsNone")}</div>
    <div class="btnrow"><a class="btn" href="#/book">${t("bookH")}</a></div></div>`;
  const cards = list.slice().reverse().map((c) => {
    const a = app_(c.app), s = a.symptoms[Number(c.sym)];
    const step = c.status === "new" ? 0 : c.status === "way" ? 1 : c.status === "done" ? 2 : -1;
    const trail = ["stNew", "stWay", "stDone"].map((k, i) => `<span class="${step >= i ? "done" : ""}">${t(k)}</span>`).join("");
    const acts = c.status === "done" || c.status === "cancel" ? "" : `
      <div class="demo">${t("demo")}
        ${step < 2 ? `<button class="btn" data-adv="${esc(c.ref)}" type="button">${t("advance")}</button>` : ""}
        <button class="btn ghost" data-cancel="${esc(c.ref)}" type="button">${t("cancel")}</button>
      </div>`;
    return `<div class="call">
      <div class="ref">${esc(c.ref)} · ${statusName(c.status)}</div>
      <div class="who">${esc(L(a))} · ${esc(L(s))}</div>
      <div class="meta">${esc(dayName(parse(c.day)))} ${dmy(parse(c.day))} · ${esc(L(SLOTS.find((x) => x.id === c.slot)))}<br>
        ${esc(c.name)} · <bdi>${esc(c.phone)}</bdi> · ${esc(c.addr)}</div>
      <div class="trail">${trail}</div>${acts}</div>`;
  }).join("");
  return `<div class="page"><h1>${t("callsH")}</h1><p class="lead">${t("callsP")}</p>${cards}
    <div class="btnrow"><a class="btn" href="#/book">${t("bookH")}</a></div></div>`;
}

/* ---------- notes ---------- */
function helpPage() {
  const q = [["faq1", "faq1a"], ["faq2", "faq2a"], ["faq3", "faq3a"], ["faq4", "faq4a"], ["faq5", "faq5a"]];
  return `<div class="page"><h1>${t("helpH")}</h1><p class="lead">${t("helpP")}</p>
    ${q.map(([a, b]) => `<details><summary>${t(a)}</summary><p>${t(b)}</p></details>`).join("")}
    <div class="sample mt"><b>${lang === "ar" ? "نموذج" : "Sample"}</b> — ${t("sample")}</div></div>`;
}

/* ---------- router ---------- */
function render() {
  applyLang();
  const h = location.hash || "#/";
  const [path, qs] = h.split("?");
  const q = new URLSearchParams(qs || "");
  const el = document.getElementById("app");
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  let html;
  if (path.startsWith("#/ch/")) { html = chapter(path.slice(5)); mark("navindex"); }
  else if (path === "#/book") { html = bookPage(q); mark("navbook"); }
  else if (path === "#/calls") { html = callsPage(); mark("navcalls"); }
  else if (path === "#/help") { html = helpPage(); mark("navhelp"); }
  else { html = cover(); mark("navindex"); }
  el.innerHTML = html;
  window.scrollTo(0, 0);
  const b = document.getElementById("svcsave");
  if (b) b.addEventListener("click", () => {
    const a = app_(b.dataset.app), raw = document.getElementById("svcdate").value;
    const v = readDate(raw);
    if (!v) { document.getElementById("ivlout").textContent = t("ivlNeed"); return; }
    const m = svcMap(); m[a.id] = v; saveSvc(m);
    document.getElementById("ivlout").innerHTML = intervalOut(a, v) + `<div style="font-size:13px;color:var(--avocado)">${t("ivlSaved")}</div>`;
  });
  const fApp = document.getElementById("f_app");
  if (fApp) fApp.addEventListener("change", () => {
    const a = app_(fApp.value), s = document.getElementById("f_sym");
    s.innerHTML = `<option value="">${t("pick")}</option>` + (a ? a.symptoms.map((x, i) => `<option value="${i}">${esc(L(x))}</option>`).join("") : "");
  });
  const form = document.getElementById("bk");
  if (form) form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = {
      app: document.getElementById("f_app").value, sym: document.getElementById("f_sym").value,
      name: document.getElementById("f_name").value, phone: document.getElementById("f_phone").value,
      addr: document.getElementById("f_addr").value, day: document.getElementById("f_day").value,
      slot: document.getElementById("f_slot").value
    };
    const errs = validate(f);
    ["app", "sym", "name", "phone", "addr", "day", "slot"].forEach((k) => { document.getElementById("e_" + k).textContent = errs[k] || ""; });
    if (Object.keys(errs).length) return;
    const list = calls();
    const yy = String(new Date().getFullYear()).slice(2);
    const ref = "SIY-" + yy + "-" + String(list.length + 1).padStart(4, "0");
    list.push({ ref, app: f.app, sym: f.sym, name: f.name.trim(), phone: f.phone.trim(), addr: f.addr.trim(), day: f.day, slot: f.slot, status: "new", at: new Date().toISOString() });
    saveCalls(list);
    document.getElementById("app").innerHTML = confirmation(list[list.length - 1]);
    window.scrollTo(0, 0);
  });
}
function mark(id) { const a = document.getElementById(id); if (a) a.classList.add("on"); }
document.addEventListener("click", (ev) => {
  const p = ev.target.closest(".pick");
  if (p) {
    const a = app_(p.dataset.app); picked[a.id] = Number(p.dataset.i);
    const a2 = app_(p.dataset.app); const url = "#/ch/" + p.dataset.app; location.hash = url;
    setTimeout(() => { const v = document.getElementById("verdict"); if (v) v.innerHTML = verdict(a2, picked[a2.id]); }, 0);
    return;
  }
  const adv = ev.target.closest("[data-adv]");
  if (adv) {
    const list = calls(); const c = list.find((x) => x.ref === adv.dataset.adv);
    if (c) { c.status = c.status === "new" ? "way" : "done"; saveCalls(list); render(); }
    return;
  }
  const cn = ev.target.closest("[data-cancel]");
  if (cn) {
    const list = calls(); const c = list.find((x) => x.ref === cn.dataset.cancel);
    if (c) { c.status = "cancel"; saveCalls(list); render(); }
  }
});
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("siyana.lang", lang);
  render();
});
render();

/* Arabic digit and unit pass: inside an Arabic view every number prints in Arabic-Indic
   digits, and a unit prints as an Arabic word. Phone numbers, references, accession
   numbers and Latin codes keep their Latin form, as do field values the user types. */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/\bLE\b/g, "جنيه"], [/cm\b/g, "سم"], [/\bmm\b/g, "مم"],
    [/\bm²/g, "م²"], [/\bm2\b/g, "م²"], [/\bkm\b/g, "كم"], [/\bkg\b/g, "كجم"], [/\bml\b/g, "مل"],
    [/\blitres?\b/gi, "لتر"], [/\bliters?\b/gi, "لتر"], [/\bGB\b/g, "جيجا"], [/\bMB\b/g, "ميجا"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) {
    var out = "", last = 0, m;
    KEEP.lastIndex = 0;
    while ((m = KEEP.exec(s))) {
      out += AR(s.slice(last, m.index)) + m[0];
      last = m.index + m[0].length;
    }
    return out + AR(s.slice(last));
  }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = w.nextNode())) {
        var el = n.parentElement;
        if (!el || el.closest("code,.ref,.acc,.num,[data-latin],script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s;
        for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]);
        s = s.replace(/\s*·\s*/g, "، "); s = convert(s);
        if (s !== o) n.nodeValue = s;
      }
    } catch (e) {}
    busy = false;
  }
  function start() {
    fix();
    try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
  document.addEventListener("input", function () { setTimeout(fix, 60); }, true);
})();
