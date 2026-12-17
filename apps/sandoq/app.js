/* SANDOQ — moving box inventory. Records live in this browser. */
const ROOMS = [
  { id:"kitchen", en:"Kitchen", ar:"المطبخ" },
  { id:"living", en:"Living room", ar:"الصالة" },
  { id:"bedroom", en:"Bedroom", ar:"غرفة النوم" },
  { id:"bath", en:"Bathroom", ar:"الحمام" },
  { id:"office", en:"Office", ar:"المكتب" },
  { id:"store", en:"Storage", ar:"المخزن" }
];
const UI = {
  stripcontact:["01203151804","01203151804"],
  brandsub:["moving box inventory","حصر صناديق النقل"],
  brandname:["صندوق","صندوق"],
  navguide:["Guide","دليل"],
  kicker:["one label per box · write it as you pack","ليبل لكل صندوق · اكتبه وانت بتحزم"],
  h1:["Know what is in every box.","اعرف كل حاجة في أي صندوق."],
  lead:["Write a box number, the room it belongs to and what went inside. Seal the box when the tape goes on, tick things off as you unpack, and search the whole move when one cable is missing.",
        "اكتب رقم الصندوق، والأوضة اللي بيتبعها، واللي دخل جواه. اقفل الصندوق لما اللزق يتحط، وعلّم على الحاجات وانت بتفك، وابحث في النقلة كلها لما سلك يغيب."],
  statPackedL:["boxes sealed","صندوق مقفول"],
  statItemsL:["things listed","حاجة متسجلة"],
  statLeftL:["still in boxes","لسه في الصناديق"],
  allrooms:["All rooms","كل الأوض"],
  searchPh:["Search contents…","ابحث في المحتوى…"],
  searchAria:["Search contents","ابحث في المحتوى"],
  unpackOn:["Unpack mode","وضع التفكيك"],
  unpackOff:["Unpack mode","وضع التفكيك"],
  unpackhint:["Unpack mode is on: tap a line to tick it off.","وضع التفكيك شغال: دوس على السطر عشان تعلّم عليه."],
  sealed:["Sealed","مقفول"],
  open:["Open","مفتوح"],
  fragile:["Fragile","قابل للكسر"],
  seal:["Seal the box","اقفل الصندوق"],
  unseal:["Open it again","افتحه تاني"],
  del:["Delete","امسح"],
  newbox:["New box","صندوق جديد"],
  room:["Room","الأوضة"],
  num:["Box number","رقم الصندوق"],
  numPh:["auto","تلقائي",""],
  contents:["What is inside, one thing per line","اللي جوه، حاجة في كل سطر"],
  contentsPh:["Kettle\nTwo mugs\nTea tin","كنكة\nكوبين\nعلبة شاي"],
  note:["Note on the label","ملاحظة على الليبل"],
  notePh:["Under the sink","تحت الحوض"],
  frag:["Mark the box fragile","علّم إن الصندوق قابل للكسر"],
  stick:["Stick the label","حط الليبل"],
  cancel:["Cancel","إلغاء"],
  eRoom:["Pick a room.","اختار أوضة."],
  eNum:["Write a box number, or leave it empty and one is given.","اكتب رقم الصندوق، أو سيبه فاضي وهو هيتحدد لوحده."],
  eNumTaken:["That box number is used already.","رقم الصندوق ده مستخدم."],
  eCont:["Write at least one thing inside.","اكتب حاجة واحدة على الأقل جوه."],
  eNote:["The note is too long, keep it under 60 letters.","الملاحظة طويلة، خليها أقل من ٦٠ حرف."],
  empty:["No boxes yet. Press New box and stick the first label.","مفيش صناديق لسه. دوس صندوق جديد وحط أول ليبل."],
  nomatch:["No box matches that search.","مفيش صندوق مطابق للبحث."],
  boxword:["box","صندوق"],
  itemsword:["items","حاجة"],
  doneword:["unpacked","اتفك"],
  confirmDel:["Delete this box and its list?","تمسح الصندوق ده ولستته؟"],
  fnote:["Demo inventory: boxes and contents are sample records kept in this browser. Nothing is shipped and 01203151804 is a contact number only.",
         "حصر تجريبي: الصناديق والمحتوى سجلات تجريبية في المتصفح ده. مفيش حاجة بتتشحن و01203151804 رقم للتواصل بس."],
  footguide:["How to use SANDOQ (PDF)","طريقة استخدام صندوق (PDF)"],
  seednote:["Sample move: three boxes are already on the labels so you can see the pattern. Delete them and start your own.",
            "نقلة تجريبية: تلات صناديق محطوطة على الليبلات عشان تشوف الشكل. امسحهم وابدأ بتاعتك."]
};
let lang = localStorage.getItem("sandoq.lang") || "en";
let room = "all", q = "", unpack = false;
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const roomName = (id) => { const r = ROOMS.find((x) => x.id === id); return r ? (lang === "ar" ? r.ar : r.en) : id; };
const KEY = "sandoq.boxes.v1";
const IT = (i) => (typeof i === "string" ? i : (lang === "ar" ? (i.ar || i.en) : (i.en || i.ar)));
const NT = (n) => (typeof n === "string" ? n : (lang === "ar" ? (n.ar || n.en) : (n.en || n.ar)));
const num = (n) => Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB");
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return seed();
}
function seed() {
  const s = [
    { id:"b1", num:1, room:"kitchen", note:{en:"Under the sink",ar:"تحت الحوض"}, frag:false, sealed:true,
      items:[{en:"Kettle",ar:"كنكة",done:false},{en:"Two mugs",ar:"كوبين",done:false},{en:"Tea tin",ar:"علبة شاي",done:false},{en:"Dish rack",ar:"رف الأطباق",done:true}] },
    { id:"b2", num:2, room:"living", note:{en:"Behind the sofa",ar:"ورا الكنبة"}, frag:false, sealed:false,
      items:[{en:"Router and its power supply",ar:"الراوتر ومحوله",done:false},{en:"HDMI cable, 2 m",ar:"سلك شاشة، ٢ متر",done:false},{en:"Extension lead",ar:"مشترك كهربا",done:false}] },
    { id:"b3", num:3, room:"kitchen", note:{en:"The glasses",ar:"الكوبايات"}, frag:true, sealed:false,
      items:[{en:"Six water glasses",ar:"ست كوبايات مية",done:false},{en:"Glass jug",ar:"كوز بلور",done:false}] }
  ];
  localStorage.setItem(KEY, JSON.stringify(s));
  return s;
}
let boxes = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(boxes));
const totalItems = () => boxes.reduce((a, b) => a + b.items.length, 0);
const itemsLeft = () => boxes.reduce((a, b) => a + b.items.filter((i) => !i.done).length, 0);
const sealedCount = () => boxes.filter((b) => b.sealed).length;

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navguide", "kicker", "h1", "lead", "statPackedL", "statItemsL", "statLeftL", "fnote", "footguide", "unpackhint"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  const qEl = document.getElementById("q");
  qEl.placeholder = t("searchPh");
  qEl.setAttribute("aria-label", t("searchAria"));
  document.getElementById("unpackbtn").textContent = t(unpack ? "unpackOff" : "unpackOn");
  document.getElementById("addtoggle").textContent = t("newbox");
  document.getElementById("froom").innerHTML = `<option value="">${t("room")}…</option>` + ROOMS.map((r) => `<option value="${r.id}">${esc(lang === "ar" ? r.ar : r.en)}</option>`).join("");
  document.getElementById("fnum").placeholder = t("numPh");
  document.getElementById("fcont").placeholder = t("contentsPh");
  document.getElementById("f_notetext").placeholder = t("notePh");
  const labels = document.querySelectorAll("#addform label");
  const txt = [t("room"), t("num"), t("contents"), t("note")];
  labels.forEach((l, i) => { if (txt[i]) l.textContent = txt[i]; });
  document.querySelector(".check span").textContent = t("frag");
  document.querySelector("#addform button[type=submit]").textContent = t("stick");
  document.getElementById("addcancel").textContent = t("cancel");
  document.getElementById("footcontact").textContent = "01203151804";
}

function render() {
  applyLang();
  document.getElementById("statPacked").textContent = num(sealedCount()) + "/" + num(boxes.length);
  document.getElementById("statItems").textContent = num(totalItems());
  document.getElementById("statLeft").textContent = num(itemsLeft());
  document.getElementById("unpackhint").hidden = !unpack;
  const roomsPresent = ["all"].concat([...new Set(boxes.map((b) => b.room))]);
  document.getElementById("tabs").innerHTML = roomsPresent.map((r) => {
    const count = r === "all" ? boxes.length : boxes.filter((b) => b.room === r).length;
    return `<button class="tab${room === r ? " on" : ""}" data-room="${r}" type="button">${esc(r === "all" ? t("allrooms") : roomName(r))}<small>${num(count)}</small></button>`;
  }).join("");
  const needle = q.trim().toLowerCase();
  let list = boxes.filter((b) => room === "all" || b.room === room);
  if (needle) {
    list = list.filter((b) => b.items.some((i) => IT(i).toLowerCase().includes(needle)) ||
      NT(b.note || "").toLowerCase().includes(needle) || roomName(b.room).toLowerCase().includes(needle) ||
      String(b.num) === needle);
  }
  if (!boxes.length) { document.getElementById("list").innerHTML = `<div class="empty">${t("empty")}</div>`; return; }
  if (!list.length) { document.getElementById("list").innerHTML = `<div class="empty">${t("nomatch")}</div>`; return; }
  document.getElementById("list").innerHTML = list.map((b) => {
    const items = (needle ? b.items.filter((i) => IT(i).toLowerCase().includes(needle)) : b.items);
    return `<article class="label${b.sealed ? " sealed" : ""}" data-id="${b.id}">
      <span class="num">${t("boxword").toUpperCase()} ${num(b.num)}</span>
      ${b.frag ? `<span class="frag">${t("fragile")}</span>` : ""}
      <h2 class="room">${esc(roomName(b.room))}</h2>
      ${b.note ? `<p class="note">${esc(NT(b.note))}</p>` : ""}
      <ul class="contents">${items.map((i, k) => {
        const idx = b.items.indexOf(i);
        return `<li class="${i.done ? "done" : ""}" data-item="${idx}"><span class="tick"></span><span>${esc(IT(i))}</span></li>`;
      }).join("")}</ul>
      <div class="labelacts">
        <button class="seal" data-act="seal" type="button">${b.sealed ? t("unseal") : t("seal")}</button>
        <button data-act="del" type="button">${t("del")}</button>
      </div>
      <span class="tape"></span>
    </article>`;
  }).join("");
}

/* ---------- events ---------- */
document.getElementById("tabs").addEventListener("click", (e) => {
  const b = e.target.closest(".tab"); if (!b) return;
  room = b.dataset.room; render();
});
document.getElementById("q").addEventListener("input", (e) => { q = e.target.value; render(); });
document.getElementById("unpackbtn").addEventListener("click", () => { unpack = !unpack; render(); });
document.getElementById("addtoggle").addEventListener("click", () => {
  const f = document.getElementById("addform");
  f.hidden = !f.hidden;
  if (!f.hidden) { document.getElementById("froom").focus(); }
});
document.getElementById("addcancel").addEventListener("click", () => {
  document.getElementById("addform").hidden = true;
  clearErrors();
});
function clearErrors() {
  ["e_room", "e_num", "e_cont", "e_note", "e_frag"].forEach((id) => { document.getElementById(id).textContent = ""; });
}
document.getElementById("list").addEventListener("click", (e) => {
  const card = e.target.closest(".label"); if (!card) return;
  const b = boxes.find((x) => x.id === card.dataset.id); if (!b) return;
  const act = e.target.closest("[data-act]");
  if (act) {
    if (act.dataset.act === "seal") { b.sealed = !b.sealed; save(); render(); }
    if (act.dataset.act === "del") {
      if (confirm(t("confirmDel"))) { boxes = boxes.filter((x) => x.id !== b.id); save(); render(); }
    }
    return;
  }
  const li = e.target.closest("[data-item]");
  if (li && unpack) {
    const i = Number(li.dataset.item);
    b.items[i].done = !b.items[i].done;
    save(); render();
  }
});
document.getElementById("addform").addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  const r = document.getElementById("froom").value;
  const rawNum = document.getElementById("fnum").value.trim();
  const cont = document.getElementById("fcont").value.split("\n").map((s) => s.trim()).filter(Boolean);
  const note = document.getElementById("f_notetext").value.trim();
  const frag = document.getElementById("ffrag").checked;
  let bad = false;
  if (!r) { document.getElementById("e_room").textContent = t("eRoom"); bad = true; }
  let n = boxes.length ? Math.max(...boxes.map((b) => b.num)) + 1 : 1;
  if (rawNum) {
    if (!/^[0-9]{1,3}$/.test(rawNum)) { document.getElementById("e_num").textContent = t("eNum"); bad = true; }
    else if (boxes.some((b) => b.num === Number(rawNum))) { document.getElementById("e_num").textContent = t("eNumTaken"); bad = true; }
    else n = Number(rawNum);
  }
  if (!cont.length) { document.getElementById("e_cont").textContent = t("eCont"); bad = true; }
  if (note.length > 60) { document.getElementById("e_note").textContent = t("eNote"); bad = true; }
  if (bad) return;
  boxes.push({ id: "b" + Date.now(), num: n, room: r, note, frag, sealed: false, items: cont.map((x) => ({ en: x, ar: x, done: false })) });
  save();
  document.getElementById("addform").reset();
  document.getElementById("addform").hidden = true;
  room = "all"; q = ""; document.getElementById("q").value = "";
  render();
  const last = document.querySelector(`.label[data-id="${boxes[boxes.length - 1].id}"]`);
  if (last) last.scrollIntoView({ block: "center", behavior: "smooth" });
});
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("sandoq.lang", lang);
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
        s = convert(s);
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
