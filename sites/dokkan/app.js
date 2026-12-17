/* DOKKAN front-end. Static site: work orders live in this browser. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["the repair pegboard", "لوحة الصيانة"],
  navboard: ["Board", "اللوحة"],
  navorders: ["Work orders", "أوامر الشغل"],
  navdesk: ["Bench", "الترابيزة"],
  navguide: ["Guide", "دليل"],
  fnote: ["Sample pegboard: services, work orders and the hook row are demo records kept in this browser. No payment is taken and nothing is repaired for real.",
          "لوحة نموذجية: الخدمات وأوامر الشغل وصف الحُكام سجلات تجريبية في المتصفح ده. مفيش فلوس بتتحصل ومفيش حاجة بتتصلح بجد."],
  footguide: ["How to use DOKKAN (PDF)", "طريقة استخدام دكان (PDF)"],
  footlang: ["Offline · Arabic and English", "بدون إنترنت · عربي وإنجليزي"],
  hero1: ["Every repair hangs", "كل صيانة معلّقة"],
  hero2: ["on its own hook.", "على حُكّها."],
  heroP: ["Pick a tag off the board, clip a work order to it, and watch the hooks fill as the jobs queue up. The bench moves each order from hanging to done.",
          "اختار تاج من اللوحة، وعلّق عليه أمر شغل، وشوف الحُكام بتتملي والشغل بيدخل الطابور. والترابيزة بتنقل كل أمر من التعليق للخلوص."],
  sample: ["Sample pegboard: demo orders only, no payment, 01203151804 is a contact number.", "لوحة نموذجية: أوامر تجريبية بس، مفيش دفع، و01203151804 رقم للتواصل."],
  hook: ["Order this", "اطلب دي"],
  orderH: ["The work order", "أمر الشغل"],
  device: ["Device model", "موديل الجهاز"],
  devicePh: ["Redmi Note 12", "ريدمي نوت ١٢"],
  fault: ["What is wrong", "العيب إيه"],
  faultPh: ["Screen cracked at the corner", "الشاشة مكسورة من الجناب"],
  name: ["Your name", "اسمك"],
  phone: ["Phone", "التليفون"],
  clip: ["Clip it to the board", "علّقه على اللوحة"],
  back: ["Back", "رجوع"],
  clipped: ["Clipped to the board", "اتعلّق على اللوحة"],
  ordersH: ["Work orders", "أوامر الشغل"],
  ordersP: ["Every order in this browser, in the order it was clipped. The hook row shows how many are still open.", "كل أمر في المتصفح ده، بترتيب تعليقه. وصف الحُكام بيوري كام أمر لسه مفتوح."],
  benchH: ["The bench", "الترابيزة"],
  benchP: ["Demo bench: it lists the orders in this browser and moves each one along. No real repair, no payment.", "ترابيزة تجريبية: بتعرض الأوامر في المتصفح ده وبتنقل كل واحد للمرحلة اللي بعدها. مفيش تصليح حقيقي ولا دفع."],
  hanging: ["Hanging", "معلّق"],
  onbench: ["On the bench", "على الترابيزة"],
  done: ["Done", "خلص"],
  next: ["Move along", "حرّك"],
  cancel: ["Cancel", "إلغاء"],
  colcode: ["Order", "الأمر"],
  colsvc: ["Service", "الخدمة"],
  colwho: ["Customer", "العميل"],
  colst: ["Status", "الحالة"],
  none: ["Nothing on the board yet. Pick a tag to clip the first work order.", "مفيش حاجة على اللوحة لسه. اختار تاج لتعلّق أول أمر شغل."],
  hooksEmpty: ["No open orders.", "مفيش أوامر مفتوحة."],
  need: ["Fill the device, your name and the phone.", "اكتب الجهاز واسمك والتليفون."]
};
const K = "dokkan.orders.v1";
let lang = localStorage.getItem("dokkan.lang") || "en";
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const svc = (id) => SERVICES.find((s) => s.id === id);
const orders = () => { try { return JSON.parse(localStorage.getItem(K)) || []; } catch (e) { return []; } };
const save = (l) => localStorage.setItem(K, JSON.stringify(l));
const ymd = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const money = (n) => FMT.int(n, lang);
const stName = (s) => t(s === "hanging" ? "hanging" : s === "bench" ? "onbench" : "done");

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navboard", "navorders", "navdesk", "navguide", "fnote", "footlang"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
  document.getElementById("footguide").textContent = t("footguide");
}

function render() {
  applyLang();
  const app = document.getElementById("app");
  const p = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (p[0] === "order" && p[1]) return renderOrder(app, p[1]);
  if (p[0] === "orders") return renderOrders(app);
  if (p[0] === "desk") return renderDesk(app);
  return renderBoard(app);
}

function renderBoard(app) {
  app.innerHTML = `
    <h1>${t("hero1")}<br><em>${t("hero2")}</em></h1>
    <p class="lead">${t("heroP")}</p>
    <p class="note">${t("sample")}</p>
    ${GROUPS.map((g) => `<h2>${esc(g[lang])}</h2>
      <div class="group">${SERVICES.filter((s) => s.g === g.id).map((s) => `<article class="tag" style="--tilt:${s.tilt}deg">
        <span class="price">${money(s.price)} ${lang === "ar" ? "جنيه" : "EGP"}</span>
        <h3>${esc(s[lang].name)}</h3>
        <p>${esc(s[lang].note)}</p>
        <a class="btn green" href="#/order/${s.id}">${t("hook")}</a>
      </article>`).join("")}</div>`).join("")}`;
}

function renderOrder(app, id) {
  const s = svc(id);
  if (!s) { location.hash = "#/"; return; }
  app.innerHTML = `
    <a class="btn ghost" href="#/">${t("back")}</a>
    <h1 style="margin-top:16px">${t("orderH")}</h1>
    <p class="lead">${esc(s[lang].name)} · ${money(s.price)} ${lang === "ar" ? "جنيه" : "EGP"}</p>
    <form id="f" class="order">
      <div class="grid">
        <label>${t("device")}<input name="device" required maxlength="60" placeholder="${t("devicePh")}"></label>
        <label>${t("fault")}<input name="fault" maxlength="120" placeholder="${t("faultPh")}"></label>
        <label>${t("name")}<input name="name" required maxlength="50"></label>
        <label>${t("phone")}<input name="phone" required maxlength="20" inputmode="tel"></label>
      </div>
      <p style="margin-top:16px"><button class="btn green" type="submit">${t("clip")}</button></p>
    </form>
    <div id="out"></div>`;
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const l = orders();
    const code = "DK-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    l.push({ code, service: s.id, device: String(f.get("device")).slice(0, 60), fault: String(f.get("fault") || "").slice(0, 120),
      name: String(f.get("name")).slice(0, 50), phone: String(f.get("phone")).slice(0, 20), price: s.price,
      status: "hanging", at: ymd(new Date()) });
    save(l);
    e.target.style.display = "none";
    document.getElementById("out").innerHTML = `<div class="ticket">
      <p class="k">${t("clipped")}</p>
      <p class="code">${code}</p>
      <p>${esc(s[lang].name)} · ${esc(String(f.get("device")).slice(0, 60))} · ${money(s.price)} ${lang === "ar" ? "جنيه" : "EGP"}</p>
      <p class="note" style="margin-bottom:0">${t("sample")}</p>
      <p><a class="btn ghost" href="#/orders">${t("navorders")}</a></p>
    </div>`;
  });
}

function renderOrders(app) {
  const l = orders();
  const open = l.filter((x) => x.status !== "done");
  const sOf = (x) => svc(x.service) || { [lang]: { name: x.service } };
  app.innerHTML = `
    <h1>${t("ordersH")}</h1><p class="lead">${t("ordersP")}</p>
    ${l.length ? `<div class="hooks">${open.length ? open.map((x) => `<div class="hook">
        <b>${esc(x.code)}</b>
        <span>${esc(sOf(x)[lang].name)}</span>
        <span>${esc(x.device)}</span>
        <span class="st">${stName(x.status)}</span>
      </div>`).join("") : `<p class="empty">${t("hooksEmpty")}</p>`}</div>
      <div class="tw" style="margin-top:18px"><table>
        <thead><tr><th>${t("colcode")}</th><th>${t("colsvc")}</th><th>${t("colwho")}</th><th>${t("colst")}</th></tr></thead>
        <tbody>${l.map((x) => `<tr>
          <td data-label="${t("colcode")}"><b>${esc(x.code)}</b></td>
          <td data-label="${t("colsvc")}">${esc(sOf(x)[lang].name)}<br><span style="color:#6B5842;font-size:12px">${esc(x.device)}</span></td>
          <td data-label="${t("colwho")}">${esc(x.name)}<br><span style="color:#6B5842;font-size:12px">${esc(x.phone)}</span></td>
          <td data-label="${t("colst")}">${stName(x.status)}</td>
        </tr>`).join("")}</tbody></table></div>` : `<p class="empty">${t("none")}</p>`}`;
}

function renderDesk(app) {
  const l = orders();
  const sOf = (x) => svc(x.service) || { [lang]: { name: x.service } };
  app.innerHTML = `
    <h1>${t("benchH")}</h1><p class="lead">${t("benchP")}</p>
    ${l.length ? `<div class="tw"><table>
      <thead><tr><th>${t("colcode")}</th><th>${t("colsvc")}</th><th>${t("colwho")}</th><th>${t("colst")}</th><th></th></tr></thead>
      <tbody>${l.map((x, i) => `<tr>
        <td data-label="${t("colcode")}"><b>${esc(x.code)}</b></td>
        <td data-label="${t("colsvc")}">${esc(sOf(x)[lang].name)}<br><span style="color:#6B5842;font-size:12px">${esc(x.device)}</span></td>
        <td data-label="${t("colwho")}">${esc(x.name)}<br><span style="color:#6B5842;font-size:12px">${esc(x.phone)}</span></td>
        <td data-label="${t("colst")}">${stName(x.status)}</td>
        <td class="acts" style="white-space:nowrap">
          ${x.status !== "done" ? `<button class="btn" data-adv="${i}">${t("next")}</button>` : ""}
          <button class="btn ghost" data-cancel="${i}">${t("cancel")}</button>
        </td>
      </tr>`).join("")}</tbody></table></div>` : `<p class="empty">${t("none")}</p>`}`;
  app.querySelectorAll("[data-adv]").forEach((b) => b.addEventListener("click", () => {
    const ll = orders(); const x = ll[Number(b.dataset.adv)];
    x.status = x.status === "hanging" ? "bench" : "done";
    save(ll); renderDesk(app);
  }));
  app.querySelectorAll("[data-cancel]").forEach((b) => b.addEventListener("click", () => {
    const ll = orders(); ll.splice(Number(b.dataset.cancel), 1); save(ll); renderDesk(app);
  }));
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("dokkan.lang", lang);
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
