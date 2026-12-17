/* DABBAGH — tannery floor. A hide's weight and area give the days in the pit and the price.
   Arabic digit and unit pass: every figure goes through FMT with the page language, and every
   label that carries a unit names it (السعر (جنيه), الفئة (جنيه/قدم²)). No decimals anywhere,
   so a thousands figure and a decimal never sit side by side in the Arabic readout. */
(function () {
  var KEY = "dabbagh_hides_v1", LKEY = "dabbagh.lang";
  var lang = (function () { try { return localStorage.getItem(LKEY) === "ar" ? "ar" : "en"; } catch (e) { return "en"; } })();
  var store = load();
  /* Identifiers (DBB-26-0001, 01203151804, ft²) are never run through FMT: they are written as
     Latin runs inside bdi dir="ltr", so the pattern below guards any string converted whole. */
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var T = {
    en: {
      brand: "DABBAGH", sub: "tannery", navPit: "Pit", navHides: "Hides", navGuide: "Guide", langBtn: "العربية",
      strip: "Tannery floor 01203151804",
      kicker: "Tannery floor · sample workshop", h1: "Three days in the soak, and the rest follows the weight",
      lead: "A hide goes through three stages: the soak, the tan and the finish. The soak is three days for every hide. The tan is half the hide's weight in days, rounded up. The finish is the finish you picked. The price is the area at the rate.",
      sample: "This is a sample tannery. The finishes, the rates and the tickets are demo records kept in this browser only. No hide is soaked and nothing is charged. 01203151804 is a contact number, not a number to transfer to.",
      weight: "Weight (kg)", area: "Area (ft²)", finish: "Finish", hide: "Hide", side: "Pit panel",
      days: "Days in the pit", ready: "Ready on", price: "Price (EGP)", rate: "Rate (EGP/ft²)", save: "Put in the pit and save ticket",
      saved: "Ticket saved.", hidesTitle: "Hides", hidesLead: "Every hide saved in this browser, newest first. A ticket keeps the days and the price it was issued at.",
      empty: "No hides yet. Put one in the pit on the Pit tab and it lands here.", del: "Delete", removed: "Ticket deleted.",
      eWeight: "Enter a weight in whole kilos, from 1 to 40.", eArea: "Enter an area in whole square feet, from 8 to 60.", eFinish: "Choose a finish.",
      soak: "Soak", tan: "Tan", finishStage: "Finish", stageDays: "days",
      tWeight: "Weight", tArea: "Area", tFinish: "Finish", tDays: "Days in the pit", tReady: "Ready on", tPrice: "Price (EGP)", tRate: "Rate (EGP/ft²)", tWhen: "Issued",
      fnote: "Sample tannery: the finishes, the rates and the tickets are demo records kept in this browser. No hide is soaked and nothing is charged, and 01203151804 is a contact number only.",
      fguide: "How to use DABBAGH (PDF)"
    },
    ar: {
      brand: "دباغة", sub: "مدبغة", navPit: "الحوض", navHides: "الجلود", navGuide: "الدليل", langBtn: "English",
      strip: "أرض المدبغة 01203151804",
      kicker: "أرض المدبغة · ورشة تجريبية", h1: "تلات أيام في النقع، والباقي على الوزن",
      lead: "الجلد بيمشي على تلات مراحل: النقع، والدباغ، والتشطيب. النقع تلات أيام لكل جلد. والدباغ نص وزن الجلد بالأيام مرفوع لأقرب يوم. والتشطيب هو اللي انت اخترته. والسعر هو المساحة على الفئة.",
      sample: "دي مدبغة تجريبية. التشطيبات والأسعار والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش جلد بينقع ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.",
      weight: "الوزن (كجم)", area: "المساحة (قدم²)", finish: "التشطيب", hide: "الجلد", side: "لوحة الحوض",
      days: "الأيام في الحوض", ready: "جاهز في", price: "السعر (جنيه)", rate: "الفئة (جنيه/قدم²)", save: "حطّه في الحوض واحفظ التذكرة",
      saved: "التذكرة اتحفظت.", hidesTitle: "الجلود", hidesLead: "كل جلد محفوظ في المتصفح ده، الأحدث الأول. التذكرة بتحفظ الأيام والسعر على الفئة اللي اتصدرت بيها.",
      empty: "مفيش جلود لسه. حطّ جلد في الحوض من تبويب الحوض وهتلاقيه هنا.", del: "حذف", removed: "التذكرة اتحذفت.",
      eWeight: "اكتب وزن بالكيلو الصحيح، من ١ لـ ٤٠.", eArea: "اكتب مساحة بالقدم المربع الصحيح، من ٨ لـ ٦٠.", eFinish: "اختر تشطيب.",
      soak: "النقع", tan: "الدباغ", finishStage: "التشطيب", stageDays: "يوم",
      tWeight: "الوزن", tArea: "المساحة", tFinish: "التشطيب", tDays: "الأيام في الحوض", tReady: "جاهز في", tPrice: "السعر (جنيه)", tRate: "الفئة (جنيه/قدم²)", tWhen: "تاريخ الإصدار",
      fnote: "مدبغة تجريبية: التشطيبات والأسعار والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش جلد بينقع ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.",
      fguide: "إزاي تستخدم دباغة (PDF)"
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function N(n) { return FMT.int(n, lang); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(store)); }
  function finOf(id) { for (var i = 0; i < FINISHES.length; i++) if (FINISHES[i].id === id) return FINISHES[i]; return FINISHES[0]; }
  function tanDays(kg) { return Math.ceil(kg / 2); }
  function totalDays(kg, finId) { return SHOP.soakDays + tanDays(kg) + finOf(finId).days; }
  var MON = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
  };
  /* A date is written as a day, a month name and a year, never as an ISO run: hyphens between
     Arabic-Indic digits reverse in a right-to-left line, and a month name cannot be misread. */
  function dayWord(iso) {
    var y = iso.slice(0, 4), m = Number(iso.slice(5, 7)) - 1, d = Number(iso.slice(8, 10));
    return N(d) + " " + MON[lang][m] + " " + FMT.digits(y, lang);
  }
  function dateOut(days) {
    var d = new Date(); d.setDate(d.getDate() + days);
    var mm = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
    return dayWord(d.getFullYear() + "-" + mm + "-" + dd);
  }

  function dateOutFrom(iso) { return dayWord(iso); }
  function stampOut(st) { return dayWord(st.slice(0, 10)) + " · " + '<bdi dir="ltr">' + FMT.digits(st.slice(11), lang) + "</bdi>"; }
  var form = { kg: 24, ft: 42, fin: "veg" };
  var toast = "";

  /* A hide outline whose filled part is the tan's share of the days in the pit:
     the tan is the longest stage, so the fill is the part of the wait that is tanning. */
  function hideSvg(kg, finId, days) {
    var W = 520, H = 250;
    var f = finOf(finId);
    var tan = tanDays(kg);
    var share = days ? tan / days : 0;
    var path = "M260 40 C300 20 360 24 392 44 C410 56 404 74 424 84 C448 96 452 120 436 134 C420 148 400 146 396 166 C392 186 404 200 386 214 C364 230 336 218 316 206 C300 196 284 196 268 206 C246 220 216 232 194 216 C176 202 188 188 182 168 C176 146 156 148 140 134 C124 118 128 96 152 84 C172 74 166 56 184 44 C212 24 236 22 260 40 Z";
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t("hide") + '">');
    s.push('<defs><clipPath id="hc"><path d="' + path + '"/></clipPath></defs>');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff"/>');
    s.push('<path d="' + path + '" fill="#F1E7D6" stroke="#6B4A2F" stroke-width="2"/>');
    var fillH = Math.round(226 * share);
    s.push('<g clip-path="url(#hc)"><rect x="0" y="' + (226 - fillH) + '" width="' + W + '" height="' + fillH + '" fill="#6B4A2F" fill-opacity=".85"/></g>');
    s.push('<path d="' + path + '" fill="none" stroke="#6B4A2F" stroke-width="2"/>');
    s.push('<text x="' + (W / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="12" fill="#7A6A57">' + t("tan") + " " + N(tan) + " / " + N(days) + " " + t("stageDays") + "</text>");
    s.push("</svg>");
    return s.join("");
  }

  function stageList(kg, finId) {
    var f = finOf(finId), tan = tanDays(kg);
    var rows = [[t("soak"), SHOP.soakDays], [t("tan"), tan], [t("finishStage") + " · " + f[lang], f.days]];
    return rows.map(function (r) {
      return '<div class="stage"><span class="sn">' + r[0] + "</span><span class=\"sd\">" + N(r[1]) + " " + t("stageDays") + "</span></div>";
    }).join("");
  }

  function fig(k, v, cls) { return '<div class="fig ' + (cls || "") + '"><p class="k">' + k + '</p><p class="v">' + v + "</p></div>"; }

  function viewPit() {
    var days = totalDays(form.kg, form.fin), f = finOf(form.fin), price = form.ft * f.rate;
    var opts = FINISHES.map(function (x) {
      return '<option value="' + x.id + '"' + (x.id === form.fin ? " selected" : "") + ">" + x[lang] + " · " + N(x.rate) + (lang === "ar" ? " جنيه/قدم²" : " EGP/ft²") + "</option>";
    }).join("");
    return '' +
      '<p class="kicker">' + t("kicker") + "</p>" +
      "<h1>" + t("h1") + "</h1>" +
      '<p class="lead">' + t("lead") + "</p>" +
      '<p class="sample">' + t("sample") + "</p>" +
      (toast ? '<p class="toast">' + toast + "</p>" : "") +
      '<div class="grid"><div class="hidepane" id="hidepane">' + hideSvg(form.kg, form.fin, days) + "</div>" +
      '<div class="side">' +
        '<div class="field"><label for="kg">' + t("weight") + '</label><input id="kg" inputmode="numeric" value="' + form.kg + '"><p class="err" id="ek"></p></div>' +
        '<div class="field"><label for="ft">' + t("area") + '</label><input id="ft" inputmode="numeric" value="' + form.ft + '"><p class="err" id="ef"></p></div>' +
        '<div class="field"><label for="fi">' + t("finish") + '</label><select id="fi">' + opts + "</select><p class=\"err\" id=\"ei\"></p></div>" +
        '<button class="go" id="go">' + t("save") + "</button>" +
      "</div></div>" +
      '<div class="stages" id="stages">' + stageList(form.kg, form.fin) + "</div>" +
      '<div class="figs">' +
        fig(t("days"), N(days)) +
        fig(t("ready"), dateOut(days)) +
        fig(t("price"), N(price), "price") +
        fig(t("rate"), N(f.rate)) +
      "</div>";
  }

  function viewHides() {
    var list = store.length ? store.map(function (k) {
      var f = finOf(k.fin);
      return '<article class="ticket"><div class="row"><span class="ref"><bdi dir="ltr">' + k.ref + '</bdi></span>' +
        '<button data-del="' + k.ref + '">' + t("del") + "</button></div><dl>" +
        "<dt>" + t("tFinish") + "</dt><dd>" + f[lang] + "</dd>" +
        "<dt>" + t("tWeight") + "</dt><dd>" + N(k.kg) + (lang === "ar" ? " كجم" : " kg") + "</dd>" +
        "<dt>" + t("tArea") + "</dt><dd>" + N(k.ft) + (lang === "ar" ? " قدم²" : " ft²") + "</dd>" +
        "<dt>" + t("tDays") + "</dt><dd>" + N(k.days) + "</dd>" +
        "<dt>" + t("tRate") + "</dt><dd>" + N(f.rate) + "</dd>" +
        "<dt>" + t("tPrice") + "</dt><dd>" + N(k.price) + "</dd>" +
        "<dt>" + t("tReady") + "</dt><dd>" + dateOutFrom(k.ready) + "</dd>" +
        "<dt>" + t("tWhen") + "</dt><dd>" + stampOut(k.when) + "</dd>" +
        "</dl></article>";
    }).join("") : '<p class="empty">' + t("empty") + "</p>";
    return '<p class="kicker">' + t("hidesTitle") + "</p><h1>" + t("hidesTitle") + " · " + N(store.length) + "</h1>" +
      '<p class="lead">' + t("hidesLead") + "</p>" + (toast ? '<p class="toast">' + toast + "</p>" : "") + list;
  }

  function render() {
    var h = location.hash || "#/";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("brandname").textContent = t("brand");
    document.getElementById("brandsub").textContent = t("sub");
    document.getElementById("navpit").textContent = t("navPit");
    document.getElementById("navhides").textContent = t("navHides");
    document.getElementById("navguide").textContent = t("navGuide");
    document.getElementById("lang").textContent = t("langBtn");
    document.getElementById("stripcontact").textContent = t("strip");
    document.getElementById("fnote").textContent = t("fnote");
    document.getElementById("footguide").textContent = t("fguide");
    document.getElementById("navpit").className = h === "#/" ? "on" : "";
    document.getElementById("navhides").className = h === "#/hides" ? "on" : "";
    document.getElementById("app").innerHTML = h === "#/hides" ? viewHides() : viewPit();
    if (h === "#/") wire();
    else Array.prototype.forEach.call(document.querySelectorAll("[data-del]"), function (b) {
      b.addEventListener("click", function () {
        var ref = b.getAttribute("data-del");
        store = store.filter(function (k) { return k.ref !== ref; }); save(); toast = t("removed"); render();
      });
    });
    toast = "";
  }

  function wire() {
    var kg = document.getElementById("kg"), ft = document.getElementById("ft"), fi = document.getElementById("fi");
    function upd() {
      var ek = "", ef = "";
      var kv = Number(kg.value), fv = Number(ft.value);
      if (!/^\d+$/.test(kg.value.trim()) || kv < SHOP.minKg || kv > SHOP.maxKg) ek = t("eWeight");
      if (!/^\d+$/.test(ft.value.trim()) || fv < SHOP.minFt || fv > SHOP.maxFt) ef = t("eArea");
      document.getElementById("ek").textContent = ek;
      document.getElementById("ef").textContent = ef;
      form.fin = fi.value;
      if (!ek && !ef) { form.kg = kv; form.ft = fv; }
      var days = totalDays(form.kg, form.fin), f = finOf(form.fin);
      var pane = document.getElementById("hidepane");
      if (pane) pane.innerHTML = hideSvg(form.kg, form.fin, days);
      var st = document.getElementById("stages");
      if (st) st.innerHTML = stageList(form.kg, form.fin);
      var figs = document.querySelectorAll(".figs .fig .v");
      if (figs.length === 4) {
        figs[0].textContent = N(days);
        figs[1].textContent = dateOut(days);
        figs[2].textContent = N(form.ft * f.rate);
        figs[3].textContent = N(f.rate);
      }
      return !ek && !ef;
    }
    [kg, ft].forEach(function (el) { el.addEventListener("input", upd); });
    fi.addEventListener("change", upd);
    document.getElementById("go").addEventListener("click", function () {
      if (!upd()) return;
      var days = totalDays(form.kg, form.fin), f = finOf(form.fin);
      var now = new Date();
      var when = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0") + " " + String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      var d = new Date(); d.setDate(d.getDate() + days);
      var ready = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      store.unshift({ ref: SHOP.ref + "-26-" + String(store.length + 1).padStart(4, "0"), kg: form.kg, ft: form.ft, fin: form.fin, days: days, price: form.ft * f.rate, ready: ready, when: when });
      save(); toast = t("saved"); render();
    });
  }

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "en" ? "ar" : "en"; try { localStorage.setItem(LKEY, lang); } catch (e) {} render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
