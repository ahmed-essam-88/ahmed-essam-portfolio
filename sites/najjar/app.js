
/* NAJJAR front-end. Static site: orders live in this browser. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["carpentry bench", "ترابيزة النجارة"],
  navpieces: ["Pieces", "القطع"],
  navtrack: ["Track", "تابع"],
  navdesk: ["Bench", "الورشة"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample workshop: pieces, orders and stages are demo records kept in this browser. No payment is taken and nothing is built or shipped.",
          "ورشة نموذجية: القطع والطلبات والمراحل سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحصل ومفيش حاجة بتتصنع أو بتتشحن."],
  footguide: ["How to use NAJJAR (PDF)", "طريقة استخدام نجّار (PDF)"],
  hero1: ["Made to order,", "مصنوع على الطلب،"],
  hero2: ["and you can watch it move.", "وتقدر تتابعه بيتحرك."],
  heroP: ["Every piece goes down the bench: cutting, assembly, finishing, checking, ready. Place an order and you get a reference, then follow the stage it is at.",
          "كل قطعة بتمشي على الترابيزة: تقطيع، تجميع، تشطيب، مراجعة، جاهز. اعمل طلب وخد رقم، وتابع هو في أنهي مرحلة."],
  pieces: ["The catalogue", "الكتالوج"],
  from: ["from", "من"],
  days: ["days on the bench", "يوم على الترابيزة"],
  order: ["Order this piece", "اطلب القطعة دي"],
  size: ["Size or note", "المقاس أو ملاحظة"],
  finish: ["Finish", "التشطيب"],
  name: ["Your name", "اسمك"],
  phone: ["Phone", "التليفون"],
  place: ["Place the order", "اعمل الطلب"],
  price: ["Estimated price", "السعر التقديري"],
  ref: ["Reference", "الرقم"],
  stage: ["Stage", "المرحلة"],
  trackH: ["Track an order", "تابع طلب"],
  trackP: ["Every order placed in this browser, newest first, with the stage it has reached.", "كل طلب اتعمل في المتصفح ده، الأحدث الأول، والمرحلة اللي وصلها."],
  desk: ["The bench", "الورشة"],
  deskP: ["Demo bench: it lists the orders in this browser and moves each one to the next stage. No real build, no payment.", "ورشة تجريبية: بتعرض الطلبات في المتصفح ده وبتنقل كل طلب للمرحلة اللي بعدها. مفيش تصنيع حقيقي ولا دفع."],
  advance: ["Move to next stage", "انقل للمرحلة اللي بعدها"],
  done: ["Order placed", "اتعمل الطلب"],
  sample: ["Sample workshop: demo orders only, no payment, 01203151804 is a contact number.", "ورشة نموذجية: طلبات تجريبية بس، مفيش دفع، و01203151804 رقم للتواصل."],
  none: ["Nothing ordered yet.", "مفيش طلب لسه."],
  back: ["Back", "رجوع"],
  need: ["Fill your name and phone.", "اكتب اسمك وتليفونك."],
  when: ["Placed", "اتعمل"],
  piece: ["Piece", "القطعة"]
};
const KEY = "najjar.orders.v1";
let lang = localStorage.getItem("najjar.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const piece = (id) => PIECES.find((p) => p.id === id);
const stageName = (id) => { const s = STAGES.find((x) => x[0] === id); return s ? s[lang === "ar" ? 2 : 1] : id; };
const finishOf = (id) => FINISH.find((f) => f[0] === id) || FINISH[0];
const orders = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const save = (l) => localStorage.setItem(KEY, JSON.stringify(l));
const money = (n) => FMT.money(n, lang);

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navpieces", "navtrack", "navdesk", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}

function beltHtml(current) {
  const idx = STAGES.findIndex((s) => s[0] === current);
  return `<div class="belt">${STAGES.map((s, i) => `<div class="stage ${i === idx ? "on" : i < idx ? "done" : ""}">
    <b>${s[lang === "ar" ? 2 : 1]}</b><span>${i + 1} / ${STAGES.length}</span></div>`).join("")}</div>`;
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const p = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (p[0] === "piece" && p[1]) return renderPiece(app, p[1]);
  if (p[0] === "track") return renderTrack(app);
  if (p[0] === "desk") return renderDesk(app);
  return renderHome(app);
}

function renderHome(app) {
  app.innerHTML = `
    <section class="hero">
      <h1>${t("hero1")}<br><span>${t("hero2")}</span></h1>
      <p>${t("heroP")}</p>
      <p class="note">${t("sample")}</p>
    </section>
    ${beltHtml("cut")}
    <section class="sheet">
      <h2>${t("pieces")}</h2>
      <div class="pieces">${PIECES.map((x) => `<a class="piece" href="#/piece/${x.id}">
        <h3>${esc(x[lang].name)}</h3><p>${esc(x[lang].note)}</p>
        <p class="price">${t("from")} ${money(x.base)} EGP · ${x.days} ${t("days")}</p></a>`).join("")}</div>
    </section>`;
}

function renderPiece(app, id) {
  const x = piece(id);
  if (!x) { location.hash = "#/"; return; }
  app.innerHTML = `
    <section class="sheet">
      <a class="btn ghost" href="#/" style="padding:8px 12px;font-size:11px">${t("back")}</a>
      <h2 style="margin-top:16px">${esc(x[lang].name)}</h2>
      <p class="lead">${esc(x[lang].note)} · ${x.days} ${t("days")}</p>
      <form id="f">
        <div class="grid">
          <label>${t("size")}<input name="size" maxlength="80" placeholder="${lang === "en" ? "160 x 80 cm, oak" : "١٦٠ × ٨٠ سم، زان"}"></label>
          <label>${t("finish")}<select name="finish">${FINISH.map((f) => `<option value="${f[0]}">${f[lang === "ar" ? 2 : 1]} (+${f[3]} EGP)</option>`).join("")}</select></label>
          <label>${t("name")}<input name="name" required maxlength="50"></label>
          <label>${t("phone")}<input name="phone" required maxlength="20" inputmode="tel"></label>
        </div>
        <p class="note">${t("price")}: <b id="est">${money(x.base)}</b> EGP</p>
        <button class="btn" type="submit">${t("place")}</button>
      </form>
      <div id="out"></div>
    </section>`;
  const fin = document.querySelector('[name=finish]');
  fin.addEventListener("change", () => {
    document.getElementById("est").textContent = money(x.base + Number(finishOf(fin.value)[3]));
  });
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const total = x.base + Number(finishOf(f.get("finish"))[3]);
    const ref = "NJ-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const l = orders();
    l.unshift({ ref, piece: x.id, finish: f.get("finish"), size: String(f.get("size") || "").slice(0, 80),
      name: String(f.get("name")).slice(0, 50), phone: String(f.get("phone")).slice(0, 20), total, stage: "cut",
      at: (() => { const d = new Date(), q = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + q(d.getMonth() + 1) + "-" + q(d.getDate()); })() });
    save(l);
    e.target.style.display = "none";
    document.getElementById("out").innerHTML = `<div class="ticket"><p class="code">${ref}</p>
      <p>${esc(x[lang].name)} · ${money(total)} EGP · ${t("stage")}: <b>${stageName("cut")}</b></p>
      <p class="note" style="margin-bottom:0">${t("sample")}</p>
      <p><a class="btn ghost" href="#/track">${t("trackH")}</a></p></div>`;
  });
}

function renderTrack(app) {
  const l = orders();
  app.innerHTML = `<section class="sheet"><h2>${t("trackH")}</h2><p class="lead">${t("trackP")}</p>
    ${l.length ? l.map((o) => {
      const x = piece(o.piece) || { [lang]: { name: o.piece } };
      return `<div class="ticket">
        <p class="code">${esc(o.ref)}</p>
        <p>${esc(x[lang].name)} · ${money(o.total)} EGP · ${t("when")}: ${esc(o.at)}</p>
        <div class="steps">${STAGES.map((s, i) => {
          const idx = STAGES.findIndex((y) => y[0] === o.stage);
          return `<span class="step ${i === idx ? "on" : i < idx ? "done" : ""}">${s[lang === "ar" ? 2 : 1]}</span>`;
        }).join("")}</div>
      </div>`;
    }).join("") : `<p class="empty">${t("none")}</p>`}</section>`;
}

function renderDesk(app) {
  const l = orders();
  app.innerHTML = `<section class="sheet"><h2>${t("desk")}</h2><p class="lead">${t("deskP")}</p>
    ${l.length ? `<div class="tw"><table><thead><tr><th>${t("ref")}</th><th>${t("piece")}</th><th>${t("size")}</th><th>${t("finish")}</th><th>${t("stage")}</th><th></th></tr></thead><tbody>
      ${l.map((o, i) => {
        const x = piece(o.piece) || { [lang]: { name: o.piece } };
        return `<tr><td data-label="${t("ref")}"><b>${esc(o.ref)}</b><br><span class="lead" style="font-size:12px">${esc(o.name)}</span></td>
          <td data-label="${t("piece")}">${esc(x[lang].name)}</td><td data-label="${t("size")}">${esc(o.size || "—")}</td><td data-label="${t("finish")}">${esc(finishOf(o.finish)[lang === "ar" ? 2 : 1])}</td>
          <td data-label="${t("stage")}">${stageName(o.stage)}</td>
          <td class="acts">${o.stage !== "ready" ? `<button class="btn" data-adv="${i}" style="padding:9px 11px;font-size:11px">${t("advance")}</button>` : ""}</td></tr>`;
      }).join("")}</tbody></table></div>` : `<p class="empty">${t("none")}</p>`}</section>`;
  app.querySelectorAll("[data-adv]").forEach((b) => b.addEventListener("click", () => {
    const ll = orders(); const o = ll[Number(b.dataset.adv)];
    const idx = STAGES.findIndex((s) => s[0] === o.stage);
    o.stage = STAGES[Math.min(STAGES.length - 1, idx + 1)][0];
    save(ll); renderDesk(app);
  }));
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("najjar.lang", lang);
  render();
});
window.addEventListener("hashchange", render);
render();

/* ---- no browser validation bubbles: every form is checked in the page, in the page's own language ---- */
(function () {
  const msgText = () => (document.documentElement.lang === "ar"
    ? "راجع الخانات: فيه خانة مطلوبة فاضية أو فيها قيمة مش مقبولة."
    : "Check the fields: one is required and empty, or holds a value that is not accepted.");
  const constrained = (el) => el.matches("input,select,textarea") &&
    (el.required || el.getAttribute("pattern") || el.type === "email" || el.getAttribute("min") || el.getAttribute("max") || el.getAttribute("step"));
  function show(form, bad) {
    let m = form.querySelector(".reqmsg");
    if (!m) {
      m = document.createElement("div");
      m.className = "reqmsg";
      m.style.cssText = "margin-top:8px;font:700 12.5px/1.5 inherit;color:#E4572E";
      form.appendChild(m);
    }
    m.textContent = msgText();
    if (bad[0] && bad[0].focus) bad[0].focus();
  }
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!form || form.tagName !== "FORM") return;
    form.setAttribute("novalidate", "novalidate");
    const bad = [...form.elements].filter((el) => constrained(el) && !el.checkValidity());
    const old = form.querySelector(".reqmsg");
    if (old) old.textContent = "";
    if (bad.length) { e.preventDefault(); e.stopPropagation(); show(form, bad); }
  }, true);
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("form").forEach((f) => f.setAttribute("novalidate", "novalidate"));
  });
  document.querySelectorAll("form").forEach((f) => f.setAttribute("novalidate", "novalidate"));
})();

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
