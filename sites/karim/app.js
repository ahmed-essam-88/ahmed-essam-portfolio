
/* KARIM front-end. Static site: tickets live in this browser. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["one screen · Alexandria", "شاشة واحدة · إسكندرية"],
  navfilms: ["Films", "الأفلام"],
  navbookings: ["My tickets", "تذاكري"],
  navdesk: ["Box office", "شباك التذاكر"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample cinema: films, showtimes, seats and tickets are demo records kept in this browser. No payment is taken and no ticket is issued for real.",
          "سينما نموذجية: الأفلام والمواعيد والكراسي والتذاكر سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحصل ومفيش تذكرة بتتصدر بجد."],
  footguide: ["How to use KARIM (PDF)", "طريقة استخدام كريم (PDF)"],
  nowshowing: ["Now showing", "بيتعرض دلوقتي"],
  pick: ["Pick seats", "اختار كراسي"],
  showtimes: ["Showtimes", "المواعيد"],
  runtime: ["min", "دقيقة"],
  lang: ["Language", "اللغة"],
  subs: ["Subtitles", "الترجمة"],
  screen: ["SCREEN", "الشاشة"],
  available: ["Free", "فاضي"],
  taken: ["Taken", "محجوز"],
  yours: ["Yours", "كراسيك"],
  choose: ["Choose your seats", "اختار كراسيك"],
  selected: ["seats selected", "كرسي مختار"],
  total: ["Total", "الإجمالي"],
  perSeat: ["per seat, EGP 90", "للكرسي ٩٠ جنيه"],
  name: ["Your name", "اسمك"],
  phone: ["Phone", "التليفون"],
  confirm: ["Confirm the booking", "أكّد الحجز"],
  ticket: ["Your ticket", "تذكرتك"],
  mytickets: ["My tickets", "تذاكري"],
  mylead: ["Every ticket booked in this browser. Show the code at the door.", "كل تذكرة اتحجزت في المتصفح ده. ورّي الكود على الباب."],
  desk: ["Box office", "شباك التذاكر"],
  desklead: ["Demo desk: it lists and cancels the tickets saved in this browser only. No real sales, no payment.", "شباك تجريبي: بيعرض ويلغي التذاكر المحفوظة في المتصفح ده بس. مفيش بيع حقيقي ولا دفع."],
  cancel: ["Cancel", "إلغاء"],
  none: ["Nothing booked yet. Pick a film and choose your seats.", "مفيش حجز لسه. اختار فيلم واختار كراسيك."],
  seatsLabel: ["Seats", "الكراسي"],
  film: ["Film", "الفيلم"],
  when: ["Show", "العرض"],
  code: ["Code", "الكود"],
  sample: ["Sample cinema: demo tickets only, no payment taken, 01203151804 is a contact number.", "سينما نموذجية: تذاكر تجريبية بس، مفيش دفع، و01203151804 رقم للتواصل."],
  full: ["Those seats are taken. Pick another.", "الكراسي دي محجوزة. اختار غيرها."],
  need: ["Pick at least one seat.", "اختار كرسي واحد على الأقل."],
  details: ["Fill your name and phone.", "اكتب اسمك وتليفونك."],
  back: ["Back", "رجوع"]
};
const PRICE = 90;
const KEY = "karim.bookings.v1";
let lang = localStorage.getItem("karim.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const film = (id) => FILMS.find((f) => f.id === id);
const seatSort = (a) => a.slice().sort((x, y) => x[0] === y[0] ? Number(x.slice(1)) - Number(y.slice(1)) : x[0].localeCompare(y[0]));
const stamp = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes()); };
const bookings = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const save = (l) => localStorage.setItem(KEY, JSON.stringify(l));

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navfilms", "navbookings", "navdesk", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(id);
  });
}

function takenFor(filmId, time) {
  const sold = soldSeats(filmId, time);
  const mine = bookings().filter((b) => b.film === filmId && b.time === time).flatMap((b) => b.seats);
  return new Set([...sold, ...mine]);
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const parts = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (parts[0] === "film" && parts[1]) return renderFilm(app, parts[1]);
  if (parts[0] === "seats" && parts[1] && parts[2]) return renderSeats(app, parts[1], parts[2]);
  if (parts[0] === "bookings") return renderBookings(app);
  if (parts[0] === "desk") return renderDesk(app);
  return renderHome(app);
}

function renderHome(app) {
  app.innerHTML = `
    <section class="poster">
      <div>
        <h1>${lang === "en" ? "Six films, <i>one screen</i>, seats you pick yourself." : "ستة أفلام، <i>شاشة واحدة</i>، وكراسي تختارها بنفسك."}</h1>
        <p>${lang === "en" ? "KARIM is a single-screen cinema front: the programme, the showtimes, a seat map with the sold seats already blocked out, a booking code, and a box office desk that can cancel."
                        : "كريم واجهة سينما بشاشة واحدة: البرنامج والمواعيد وخريطة كراسي والمحجوز مقفول فيها، وكود حجز، وشباك تذاكر يقدر يلغي."}</p>
        <p class="note">${t("sample")}</p>
      </div>
      <aside class="marquee">
        <h3>${lang === "en" ? "Tonight" : "النهاردة"}</h3>
        <ol>${FILMS.slice(0, 3).map((f) => `<li>${f.times[0]} · ${esc(f[lang].title)}</li>`).join("")}</ol>
      </aside>
    </section>
    <section class="films">
      ${FILMS.map((f) => `
        <a class="film" href="#/film/${f.id}">
          <span class="k">${esc(f[lang].kind)}</span>
          <h3>${esc(f[lang].title)}</h3>
          <p class="en">${esc(f[lang].blurb)}</p>
          <div class="meta"><span>${f.mins} ${t("runtime")} · ${f.rating}</span><span>${f.times.join(" · ")}</span></div>
        </a>`).join("")}
    </section>`;
}

function renderFilm(app, id) {
  const f = film(id);
  if (!f) { location.hash = "#/"; return; }
  app.innerHTML = `
    <section class="sheet">
      <a class="chip" href="#/">${t("back")}</a>
      <p class="k" style="margin-top:16px;color:var(--red);font:700 10px/1 ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase">${esc(f[lang].kind)}</p>
      <h2>${esc(f[lang].title)}</h2>
      <p class="lead">${esc(f[lang].blurb)}</p>
      <p class="row" style="font:600 12px/1.6 ui-monospace,monospace;color:#a89d8b">
        <span>${f.mins} ${t("runtime")}</span><span>·</span><span>${f.rating}</span><span>·</span>
        <span>${t("lang")}: ${esc(f.lang)}</span><span>·</span><span>${t("subs")}: ${esc(f.subs)}</span>
      </p>
      <h3 style="margin:26px 0 0;font-size:16px">${t("showtimes")}</h3>
      <div class="chips">${f.times.map((tm) => `<a class="chip" href="#/seats/${f.id}/${tm.replace(":", "")}">${tm}</a>`).join("")}</div>
      <p class="note">${t("sample")}</p>
    </section>`;
}

function renderSeats(app, id, timeRaw) {
  const f = film(id);
  if (!f) { location.hash = "#/"; return; }
  const time = f.times.find((x) => x.replace(":", "") === timeRaw) || f.times[0];
  const taken = takenFor(f.id, time);
  let picked = [];
  const rowsHtml = ROWS.map((r) => Array.from({ length: COLS }, (_, i) => {
    const sid = r + (i + 1);
    const isTaken = taken.has(sid);
    return `<button class="seat ${isTaken ? "taken" : ""}" data-seat="${sid}" ${isTaken ? "disabled" : ""} aria-pressed="false" aria-label="${sid}">${sid}</button>`;
  }).join("")).join("");
  app.innerHTML = `
    <section class="sheet">
      <a class="chip" href="#/film/${f.id}">${t("back")}</a>
      <h2>${t("choose")}</h2>
      <p class="lead">${esc(f[lang].title)} · ${time} · ${t("perSeat")}</p>
      <div class="screen">${t("screen")}</div>
      <div class="seats">${rowsHtml}</div>
      <div class="legend"><span>■ ${t("available")}</span><span style="color:#5b5245">■ ${t("taken")}</span><span style="color:var(--mustard)">■ ${t("yours")}</span></div>
      <div class="ticket">
        <p class="row"><b id="count">0</b> <span>${t("selected")}</span> · <span>${t("total")}: <b id="total">0</b> EGP</span></p>
        <div class="row" style="margin-top:12px">
          <input id="bname" maxlength="50" placeholder="${t("name")}" style="max-width:220px">
          <input id="bphone" maxlength="20" inputmode="tel" placeholder="${t("phone")}" style="max-width:180px">
          <button class="btn" id="confirm" type="button">${t("confirm")}</button>
        </div>
        <p class="note" id="msg" style="display:none"></p>
      </div>
      <div id="out"></div>
    </section>`;
  const upd = () => {
    document.getElementById("count").textContent = picked.length;
    document.getElementById("total").textContent = picked.length * PRICE;
  };
  app.querySelectorAll("[data-seat]").forEach((b) => b.addEventListener("click", () => {
    const sid = b.dataset.seat;
    if (picked.includes(sid)) { picked = picked.filter((x) => x !== sid); b.setAttribute("aria-pressed", "false"); }
    else { picked.push(sid); b.setAttribute("aria-pressed", "true"); }
    upd();
  }));
  document.getElementById("confirm").addEventListener("click", () => {
    const msg = document.getElementById("msg");
    const name = document.getElementById("bname").value.trim();
    const phone = document.getElementById("bphone").value.trim();
    const fail = (m) => { msg.style.display = "block"; msg.textContent = m; };
    if (!picked.length) return fail(t("need"));
    if (!name || !phone) return fail(t("details"));
    const nowTaken = takenFor(f.id, time);
    if (picked.some((s) => nowTaken.has(s))) return fail(t("full"));
    const code = "KR-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const list = bookings();
    list.unshift({ code, film: f.id, time, seats: seatSort(picked), name, phone, total: picked.length * PRICE, at: stamp() });
    save(list);
    app.querySelectorAll("[data-seat]").forEach((b) => { if (picked.includes(b.dataset.seat)) { b.disabled = true; b.classList.add("taken"); } });
    document.getElementById("out").innerHTML = `
      <div class="ticket">
        <p class="k" style="color:var(--mustard);font:700 10px/1 ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase">${t("ticket")}</p>
        <p class="code">${code}</p>
        <p>${esc(f[lang].title)} · ${time} · ${t("seatsLabel")}: <b>${seatSort(picked).join(", ")}</b></p>
        <p style="color:#a89d8b">${picked.length} × ${PRICE} = ${picked.length * PRICE} EGP · ${t("sample")}</p>
        <a class="btn ghost" href="#/bookings">${t("mytickets")}</a>
      </div>`;
    picked = []; upd();
  });
}

function renderBookings(app) {
  const list = bookings();
  app.innerHTML = `
    <section class="sheet">
      <h2>${t("mytickets")}</h2>
      <p class="lead">${t("mylead")}</p>
      ${list.length ? `<div class="tw"><table><thead><tr><th>${t("code")}</th><th>${t("film")}</th><th>${t("when")}</th><th>${t("seatsLabel")}</th><th>${t("total")}</th></tr></thead><tbody>
        ${list.map((b) => `<tr><td data-label="${t("code")}"><b>${esc(b.code)}</b></td><td data-label="${t("film")}">${esc((film(b.film) || {})[lang]?.title || b.film)}</td><td data-label="${t("when")}">${esc(b.time)}</td><td data-label="${t("seatsLabel")}">${esc(b.seats.join(", "))}</td><td data-label="${t("total")}">${b.total} EGP</td></tr>`).join("")}
      </tbody></table></div>` : `<p class="empty">${t("none")}</p>`}
    </section>`;
}

function renderDesk(app) {
  const list = bookings();
  app.innerHTML = `
    <section class="sheet">
      <h2>${t("desk")}</h2>
      <p class="lead">${t("desklead")}</p>
      ${list.length ? `<div class="tw"><table><thead><tr><th>${t("code")}</th><th>${t("film")}</th><th>${t("when")}</th><th>${t("seatsLabel")}</th><th>${t("name")}</th><th></th></tr></thead><tbody>
        ${list.map((b, i) => `<tr>
          <td data-label="${t("code")}"><b>${esc(b.code)}</b><br><span style="color:#8d8375;font-size:12px">${esc(b.at)}</span></td>
          <td data-label="${t("film")}">${esc((film(b.film) || {})[lang]?.title || b.film)}</td>
          <td data-label="${t("when")}">${esc(b.time)}</td>
          <td data-label="${t("seatsLabel")}">${esc(b.seats.join(", "))}</td>
          <td data-label="${t("name")}">${esc(b.name)}<br><span style="color:#8d8375;font-size:12px">${esc(b.phone)}</span></td>
          <td class="acts"><button class="chip" data-cancel="${i}">${t("cancel")}</button></td>
        </tr>`).join("")}
      </tbody></table></div>` : `<p class="empty">${t("none")}</p>`}
    </section>`;
  app.querySelectorAll("[data-cancel]").forEach((btn) => btn.addEventListener("click", () => {
    const l = bookings(); l.splice(Number(btn.dataset.cancel), 1); save(l); renderDesk(app);
  }));
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("karim.lang", lang);
  render();
});
window.addEventListener("hashchange", render);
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
