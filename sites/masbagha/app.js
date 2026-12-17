/* MASBAGHA front-end. The tickets stay in this browser. */
const UI = {
  stripcontact: ["Counter 01203151804", "الكاونتر 01203151804"],
  brandsub: ["laundry counter", "كاونتر المصبغة"],
  brandname: ["مصبغة", "مصبغة"],
  navticket: ["Ticket", "التذكرة"], navledger: ["Ledger", "الدفتر"], navguide: ["Guide", "دليل"],
  kicker: ["garment · wash · piece", "قطعة · غسيل · عدد"],
  h1: ["A tag for every garment, a line for every piece.", "تاج لكل قطعة، وسطر لكل عدد."],
  lead: ["Pick the wash for each garment, write how many pieces, and the ticket works out the price. Save it and the counter keeps the ticket with a reference, two days to collect.",
         "اختار الغسيل لكل قطعة، واكتب عدد القطع، والتذكرة بتحسب السعر. احفظها والكاونتر بيحتفظ بالتذكرة برقم، والاستلام بعد يومين."],
  sample: ["Sample counter: the garments, the prices and the tickets are demo records kept in this browser. Nothing is washed or charged and 01203151804 is a contact number only.",
           "كاونتر نموذجي: القطع والأسعار والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتغسل أو بتتحاسب فعلاً و01203151804 رقم للتواصل بس."],
  ticketH: ["The ticket", "التذكرة"],
  thgarment: ["Garment", "القطعة"], thwash: ["Wash", "الغسيل"], thqty: ["Pieces", "العدد"], thline: ["Price", "السعر"],
  totalH: ["Ticket total", "إجمالي التذكرة"],
  piecesH: ["pieces", "قطعة"],
  save: ["Save the ticket", "احفظ التذكرة"],
  ledgerH: ["Saved tickets", "التذاكر المحفوظة"],
  none: ["No ticket saved yet.", "مفيش تذكرة محفوظة لسه."],
  thref: ["Reference", "الرقم"], thpieces: ["Pieces", "القطع"], thtotal: ["Total", "الإجمالي"],
  errQty: ["Pieces must be a whole number from 0 to 99.", "العدد لازم يكون رقم صحيح من ٠ لـ ٩٩."],
  errEmpty: ["Write at least one piece before saving.", "اكتب قطعة واحدة على الأقل قبل الحفظ."],
  ready: ["Ready on", "جاهزة يوم"],
  footguide: ["How to use MASBAGHA (PDF)", "طريقة استخدام مصبغة (PDF)"],
  fnote: ["Sample counter: the garments, the prices and the tickets are demo records kept in this browser. Nothing is washed or charged and 01203151804 is a contact number only.",
          "كاونتر نموذجي: القطع والأسعار والتذاكر سجلات تجريبية في المتصفح ده. مفيش حاجة بتتغسل أو بتتحاسب فعلاً و01203151804 رقم للتواصل فقط."]
};
let lang = localStorage.getItem("masbagha.lang") || "en";
const KEY = "masbagha.tickets.v1";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const L = (o) => (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : (o.en || o.ar)));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => FMT.int(n, lang);
const tickets = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const lineState = () => {
  const s = {};
  GARMENTS.forEach((g) => { s[g.id] = { qty: 0, wash: "w1" }; });
  try {
    const saved = JSON.parse(localStorage.getItem("masbagha.lines")) || {};
    Object.keys(saved).forEach((k) => { if (s[k]) s[k] = { qty: Number(saved[k].qty) || 0, wash: saved[k].wash || "w1" }; });
  } catch (e) {}
  return s;
};
let lines = lineState();
const washOf = (id) => WASHES.find((w) => w.id === id) || WASHES[0];
const linePrice = (g) => {
  const st = lines[g.id];
  const w = washOf(st.wash);
  return (g.price + w.extra) * (Number(st.qty) || 0);
};
const pieces = () => GARMENTS.reduce((a, g) => a + (Number(lines[g.id].qty) || 0), 0);
const total = () => GARMENTS.reduce((a, g) => a + linePrice(g), 0);
const store = () => localStorage.setItem("masbagha.lines", JSON.stringify(lines));
const dayName = (d) => (lang === "ar" ? ["الأحد", "الاتنين", "التلات", "الأربع", "الخميس", "الجمعة", "السبت"][d.getDay()] : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()]);
const readyDate = () => { const d = new Date(); d.setDate(d.getDate() + SHOP.turnaround); return d; };

function ticketPage() {
  const last = tickets().slice(-1)[0];
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("h1")}</h1>
  <p class="lead">${t("lead")}</p>
  <div class="sample">${t("sample")}</div>
  <h2>${t("ticketH")}</h2>
  <div class="stub"><span class="ref">${last ? esc(last.ref) : "—"}</span><span class="tear"></span></div>
  <div class="wire">
    <div class="hd"><span>${t("thgarment")}</span><span>${t("thwash")}</span><span>${t("thqty")}</span><span>${t("thline")}</span></div>
    ${GARMENTS.map((g) => {
      const st = lines[g.id];
      return `<div class="tag" data-g="${g.id}">
        <span class="nm">${esc(L(g))}</span>
        <span class="ws"><select data-wash="${g.id}" aria-label="${esc(t("thwash"))}">${WASHES.map((w) => `<option value="${w.id}"${w.id === st.wash ? " selected" : ""}>${esc(L(w))}${w.extra ? " +" + money(w.extra) : ""}</option>`).join("")}</select></span>
        <span class="qt"><input data-qty="${g.id}" type="text" inputmode="numeric" autocomplete="off" aria-label="${esc(t("thqty"))}" value="${st.qty ? FMT.digits(String(st.qty), lang) : ""}"></span>
        <span class="ln" data-line="${g.id}">${linePrice(g) ? money(linePrice(g)) : "—"}</span>
      </div>`;
    }).join("")}
    <div class="tag foot"><span class="nm">${t("totalH")}</span><span></span><span class="pc"><b data-pieces>${FMT.int(pieces(), lang)}</b> ${t("piecesH")}</span><span class="ln"><b data-total>${total() ? money(total()) : "—"}</b></span></div>
  </div>
  <div class="err" id="e_ticket"></div>
  <div class="act"><button class="btn" id="save" type="button">${t("save")}</button></div>
  ${last ? `<div class="out"><div class="ref">${esc(last.ref)}</div><p class="hint">${t("totalH")} ${money(last.total)} · <bdi>${FMT.int(last.pieces, lang)}</bdi> ${t("piecesH")} · ${t("ready")} ${dayName(new Date(last.ready))}</p></div>` : `<p class="hint">${t("none")}</p>`}`;
}

function ledgerPage() {
  const all = tickets().slice().reverse();
  return `<p class="kicker">${t("kicker")}</p>
  <h1>${t("ledgerH")}</h1>
  <div class="sample">${t("sample")}</div>
  ${all.length ? `<table class="ledger"><thead><tr><th>${t("thref")}</th><th>${t("thpieces")}</th><th>${t("thtotal")}</th></tr></thead><tbody>
  ${all.map((x) => `<tr><td class="ref">${esc(x.ref)}</td><td>${FMT.int(x.pieces, lang)}</td><td>${money(x.total)}</td></tr>`).join("")}
  </tbody></table>` : `<p class="hint">${t("none")}</p>`}`;
}

function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "brandname", "navticket", "navledger", "navguide", "footguide", "fnote"].forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const h = location.hash || "#/";
  document.querySelectorAll("nav a").forEach((a) => a.classList.remove("on"));
  const el = document.getElementById("app");
  if (h === "#/ledger") { el.innerHTML = ledgerPage(); document.getElementById("navledger").classList.add("on"); }
  else { el.innerHTML = ticketPage(); document.getElementById("navticket").classList.add("on"); }
  bind();
}

function refresh() {
  GARMENTS.forEach((g) => { const cell = document.querySelector(`[data-line="${g.id}"]`); if (cell) cell.textContent = linePrice(g) ? money(linePrice(g)) : "—"; });
  const tp = document.querySelector("[data-total]"); if (tp) tp.textContent = total() ? money(total()) : "—";
  const pc = document.querySelector("[data-pieces]"); if (pc) pc.textContent = FMT.int(pieces(), lang);
  store();
}

function bind() {
  document.querySelectorAll("[data-qty]").forEach((inp) => inp.addEventListener("input", () => {
    const id = inp.dataset.qty;
    const raw = inp.value.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim();
    lines[id].qty = raw === "" ? 0 : Number(raw);
    refresh();
  }));
  document.querySelectorAll("[data-wash]").forEach((sel) => sel.addEventListener("change", () => {
    const id = sel.dataset.wash;
    lines[id].wash = sel.value;
    const tag = document.querySelector(`[data-g="${id}"]`);
    if (tag) { tag.classList.remove("swing"); void tag.offsetWidth; tag.classList.add("swing"); }
    refresh();
  }));
  const save = document.getElementById("save");
  if (save) save.addEventListener("click", () => {
    const e = document.getElementById("e_ticket");
    for (const g of GARMENTS) {
      const q = lines[g.id].qty;
      if (!Number.isFinite(q) || q < 0 || q > SHOP.maxQty || Math.floor(q) !== q) { e.textContent = t("errQty"); return; }
    }
    if (pieces() === 0) { e.textContent = t("errEmpty"); return; }
    e.textContent = "";
    const all = tickets();
    const n = all.length + 1;
    const ref = SHOP.ref + "-26-" + String(n).padStart(4, "0");
    const rec = { ref, pieces: pieces(), total: total(), ready: readyDate().toISOString(), lines: GARMENTS.map((g) => ({ id: g.id, qty: lines[g.id].qty, wash: lines[g.id].wash })) };
    all.push(rec);
    localStorage.setItem(KEY, JSON.stringify(all));
    render();
  });
}
document.getElementById("lang").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; localStorage.setItem("masbagha.lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Arabic digit and unit pass */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) { var out = "", last = 0, m; KEEP.lastIndex = 0; while ((m = KEEP.exec(s))) { out += AR(s.slice(last, m.index)) + m[0]; last = m.index + m[0].length; } return out + AR(s.slice(last)); }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try { var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { var el = n.parentElement; if (!el || el.closest("code,.ref,script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s; for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]); s = s.replace(/\s*·\s*/g, "، "); s = convert(s); if (s !== o) n.nodeValue = s; }
    } catch (e) {}
    busy = false;
  }
  function start() { fix(); try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
})();
