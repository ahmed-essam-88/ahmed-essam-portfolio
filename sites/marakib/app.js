/* MARAKIB — boatyard slipway. A hull's length sets the hours and the price of a refit job.
   Arabic digit and unit pass: every figure goes through FMT with the page language, and every
   label that carries a unit names it (السعر (جنيه), الفئة (جنيه/م)). No decimals anywhere. */
(function () {
  var KEY = "marakib_orders_v1", LKEY = "marakib.lang";
  var lang = (function () { try { return localStorage.getItem(LKEY) === "ar" ? "ar" : "en"; } catch (e) { return "en"; } })();
  var store = load();
  /* Identifiers (MRK-26-0001, 01203151804, m) are never run through FMT: they are written as
     Latin runs inside bdi dir="ltr", so the pattern below guards any string converted whole. */
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var T = {
    en: {
      brand: "MARAKIB", sub: "boatyard", navSlip: "Slipway", navOrders: "Orders", navGuide: "Guide", langBtn: "العربية",
      strip: "Boatyard slipway 01203151804",
      kicker: "Slipway · sample yard", h1: "The length pays for the hours",
      lead: "A hull on the slip is priced by the metre, and the hours come from the job. Pick the length and the beam, pick the job, and the page gives the hours on the hull, the working days on the slip, the launch date and the price.",
      sample: "This is a sample boatyard. The jobs, the rates and the orders are demo records kept in this browser only. No hull is scraped and nothing is charged. 01203151804 is a contact number, not a number to transfer to.",
      length: "Length (m)", beam: "Beam (m)", job: "Job", hull: "Hull", side: "Slipway panel",
      hours: "Hours on the hull", days: "Working days", launch: "Launch on", price: "Price (EGP)", rate: "Rate (EGP/m)", save: "Book the slip and save order",
      saved: "Order saved.", ordersTitle: "Orders", ordersLead: "Every order saved in this browser, newest first. An order keeps the hours and the price it was issued at.",
      empty: "No orders yet. Book a hull on the Slipway tab and it lands here.", del: "Delete", removed: "Order deleted.",
      eLength: "Enter a length in whole metres, from 4 to 24.", eBeam: "Enter a beam in whole metres, from 1 to 6.", eJob: "Choose a job.",
      waterline: "waterline", draft: "draft",
      tLength: "Length", tBeam: "Beam", tJob: "Job", tHours: "Hours on the hull", tDays: "Working days", tLaunch: "Launch on", tPrice: "Price (EGP)", tRate: "Rate (EGP/m)", tWhen: "Booked",
      fnote: "Sample boatyard: the jobs, the rates and the orders are demo records kept in this browser. No hull is scraped and nothing is charged, and 01203151804 is a contact number only.",
      fguide: "How to use MARAKIB (PDF)"
    },
    ar: {
      brand: "مراكب", sub: "ترسانة", navSlip: "الحوض", navOrders: "الأوردرات", navGuide: "الدليل", langBtn: "English",
      strip: "حوض الترسانة 01203151804",
      kicker: "حوض ترسانة · ورشة تجريبية", h1: "الطول هو اللي بيدفع ساعات الشغل",
      lead: "الجسم اللي في الحوض بيتحاسب بالمتر، والساعات بتيجي من نوع الشغل. اختار الطول والعرض، واختار الشغل، والصفحة بتطلع الساعات على الجسم وأيام الشغل في الحوض ويوم النزول والسعر.",
      sample: "دي ترسانة تجريبية. الأعمال والأسعار والأوردرات سجلات تجريبية محفوظة في المتصفح ده بس. مفيش جسم بيتكشط ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.",
      length: "الطول (م)", beam: "العرض (م)", job: "الشغل", hull: "الجسم", side: "لوحة الحوض",
      hours: "الساعات على الجسم", days: "أيام الشغل", launch: "النزول في", price: "السعر (جنيه)", rate: "الفئة (جنيه/م)", save: "احجز الحوض واحفظ الأوردر",
      saved: "الأوردر اتحفظ.", ordersTitle: "الأوردرات", ordersLead: "كل أوردر محفوظ في المتصفح ده، الأحدث الأول. الأوردر بتحفظ الساعات والسعر على الفئة اللي اتصدرت بيها.",
      empty: "مفيش أوردرات لسه. احجز جسم من تبويب الحوض وهتلاقيه هنا.", del: "حذف", removed: "الأوردر اتحذف.",
      eLength: "اكتب طول بالمتر الصحيح، من ٤ لـ ٢٤.", eBeam: "اكتب عرض بالمتر الصحيح، من ١ لـ ٦.", eJob: "اختر الشغل.",
      waterline: "خط الماء", draft: "الغاطس",
      tLength: "الطول", tBeam: "العرض", tJob: "الشغل", tHours: "الساعات على الجسم", tDays: "أيام الشغل", tLaunch: "النزول في", tPrice: "السعر (جنيه)", tRate: "الفئة (جنيه/م)", tWhen: "تاريخ الحجز",
      fnote: "ترسانة تجريبية: الأعمال والأسعار والأوردرات سجلات تجريبية محفوظة في المتصفح ده. مفيش جسم بيتكشط ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.",
      fguide: "إزاي تستخدم مراكب (PDF)"
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function N(n) { return FMT.int(n, lang); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(store)); }
  function jobOf(id) { for (var i = 0; i < JOBS.length; i++) if (JOBS[i].id === id) return JOBS[i]; return JOBS[0]; }
  function hours(L, jobId) { return L * jobOf(jobId).hpm; }
  function days(L, jobId) { return Math.ceil(hours(L, jobId) / SHOP.hoursPerDay); }
  var MON = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
  };
  function dayWord(iso) {
    var y = iso.slice(0, 4), m = Number(iso.slice(5, 7)) - 1, d = Number(iso.slice(8, 10));
    return N(d) + " " + MON[lang][m] + " " + FMT.digits(y, lang);
  }
  function isoPlus(n) {
    var d = new Date(); d.setDate(d.getDate() + n);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dateOut(n) { return dayWord(isoPlus(n)); }

  var form = { L: 12, B: 4, job: "antifoul" };
  var toast = "";

  /* Hull elevation to scale: the waterline is fixed, so a longer hull draws longer and a wider
     one draws deeper. The antifoul band is the part of the hull under the waterline. */
  function hullSvg(L, B, jobId) {
    var W = 520, H = 260;
    var span = 120 + (L / SHOP.maxL) * 300;
    var yWater = 150;
    var freeboard = 16 + B * 2;
    var yDeck = yWater - freeboard;
    var yKeel = yWater + 8 + B * 6;
    var x0 = (W - span) / 2, x1 = x0 + span;
    /* sheer line on top, a raked stem at the bow, a long flat bottom and a near-vertical transom */
    var hull = "M" + x0 + " " + yDeck + " L" + x1 + " " + yDeck +
      " Q" + (x1 - 2) + " " + (yDeck + (yKeel - yDeck) * 0.55) + " " + (x1 - 16) + " " + yKeel +
      " L" + (x0 + 16) + " " + yKeel +
      " Q" + (x0 + 2) + " " + (yDeck + (yKeel - yDeck) * 0.55) + " " + x0 + " " + yDeck + " Z";
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t("hull") + '">');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff"/>');
    s.push('<rect x="0" y="' + yWater + '" width="' + W + '" height="' + (H - yWater) + '" fill="#E8F0F4"/>');
    s.push('<defs><clipPath id="hl"><path d="' + hull + '"/></clipPath></defs>');
    s.push('<path d="' + hull + '" fill="#F3EFE6" stroke="#12303F" stroke-width="2"/>');
    s.push('<g clip-path="url(#hl)"><rect x="0" y="' + yWater + '" width="' + W + '" height="' + (H - yWater) + '" fill="#C0603A" fill-opacity=".85"/></g>');
    s.push('<path d="' + hull + '" fill="none" stroke="#12303F" stroke-width="2"/>');
    s.push('<line x1="0" y1="' + yWater + '" x2="' + W + '" y2="' + yWater + '" stroke="#12303F" stroke-width="1.5" stroke-dasharray="7 5"/>');
    s.push('<text x="' + (W / 2) + '" y="' + (yDeck - 12) + '" text-anchor="middle" font-size="13" fill="#12303F">' + N(L) + " " + (lang === "ar" ? "م" : "m") + " · " + jobOf(jobId)[lang] + "</text>");
    s.push("</svg>");
    return s.join("");
  }

  function jobList(L, jobId) {
    var j = jobOf(jobId);
    return '<div class="job"><span class="jn">' + t("hours") + '</span><span class="jv">' + N(hours(L, jobId)) + " " + (lang === "ar" ? "ساعة" : "h") + "</span></div>" +
      '<div class="job"><span class="jn">' + t("days") + '</span><span class="jv">' + N(days(L, jobId)) + " " + (lang === "ar" ? "يوم" : "d") + "</span></div>" +
      '<div class="job"><span class="jn">' + t("rate") + '</span><span class="jv">' + N(j.rate) + "</span></div>";
  }

  function fig(k, v, cls) { return '<div class="fig ' + (cls || "") + '"><p class="k">' + k + '</p><p class="v">' + v + "</p></div>"; }

  function viewSlip() {
    var j = jobOf(form.job), hrs = hours(form.L, form.job), dys = days(form.L, form.job), price = form.L * j.rate;
    var opts = JOBS.map(function (x) {
      return '<option value="' + x.id + '"' + (x.id === form.job ? " selected" : "") + ">" + x[lang] + " · " + N(x.hpm) + (lang === "ar" ? " ساعة/م" : " h/m") + " · " + N(x.rate) + (lang === "ar" ? " جنيه/م" : " EGP/m") + "</option>";
    }).join("");
    return '' +
      '<p class="kicker">' + t("kicker") + "</p>" +
      "<h1>" + t("h1") + "</h1>" +
      '<p class="lead">' + t("lead") + "</p>" +
      '<p class="sample">' + t("sample") + "</p>" +
      (toast ? '<p class="toast">' + toast + "</p>" : "") +
      '<div class="grid"><div><div class="hull" id="hullpane">' + hullSvg(form.L, form.B, form.job) + "</div>" +
      '<div class="legend" id="legend"><span>' + t("waterline") + '</span><span>' + t("draft") + " " + N(form.B) + (lang === "ar" ? " م" : " m") + "</span></div></div>" +
      '<div class="side">' +
        '<div class="field"><label for="ln">' + t("length") + '</label><input id="ln" inputmode="numeric" value="' + form.L + '"><p class="err" id="el"></p></div>' +
        '<div class="field"><label for="bm">' + t("beam") + '</label><input id="bm" inputmode="numeric" value="' + form.B + '"><p class="err" id="eb"></p></div>' +
        '<div class="field"><label for="jb">' + t("job") + '</label><select id="jb">' + opts + "</select><p class=\"err\" id=\"ej\"></p></div>" +
        '<button class="go" id="go">' + t("save") + "</button>" +
      "</div></div>" +
      '<div class="jobs" id="jobs">' + jobList(form.L, form.job) + "</div>" +
      '<div class="figs">' +
        fig(t("hours"), N(hrs)) +
        fig(t("days"), N(dys)) +
        fig(t("launch"), dateOut(dys)) +
        fig(t("price"), N(price), "price") +
        fig(t("rate"), N(j.rate)) +
      "</div>";
  }

  function viewOrders() {
    var list = store.length ? store.map(function (k) {
      var j = jobOf(k.job);
      return '<article class="ticket"><div class="row"><span class="ref"><bdi dir="ltr">' + k.ref + '</bdi></span>' +
        '<button data-del="' + k.ref + '">' + t("del") + "</button></div><dl>" +
        "<dt>" + t("tJob") + "</dt><dd>" + j[lang] + "</dd>" +
        "<dt>" + t("tLength") + "</dt><dd>" + N(k.L) + (lang === "ar" ? " م" : " m") + "</dd>" +
        "<dt>" + t("tBeam") + "</dt><dd>" + N(k.B) + (lang === "ar" ? " م" : " m") + "</dd>" +
        "<dt>" + t("tHours") + "</dt><dd>" + N(k.hours) + "</dd>" +
        "<dt>" + t("tDays") + "</dt><dd>" + N(k.days) + "</dd>" +
        "<dt>" + t("tRate") + "</dt><dd>" + N(j.rate) + "</dd>" +
        "<dt>" + t("tPrice") + "</dt><dd>" + N(k.price) + "</dd>" +
        "<dt>" + t("tLaunch") + "</dt><dd>" + dayWord(k.launch) + "</dd>" +
        "<dt>" + t("tWhen") + "</dt><dd>" + dayWord(k.when) + "</dd>" +
        "</dl></article>";
    }).join("") : '<p class="empty">' + t("empty") + "</p>";
    return '<p class="kicker">' + t("ordersTitle") + "</p><h1>" + t("ordersTitle") + " · " + N(store.length) + "</h1>" +
      '<p class="lead">' + t("ordersLead") + "</p>" + (toast ? '<p class="toast">' + toast + "</p>" : "") + list;
  }

  function render() {
    var h = location.hash || "#/";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("brandname").textContent = t("brand");
    document.getElementById("brandsub").textContent = t("sub");
    document.getElementById("navslip").textContent = t("navSlip");
    document.getElementById("navorders").textContent = t("navOrders");
    document.getElementById("navguide").textContent = t("navGuide");
    document.getElementById("lang").textContent = t("langBtn");
    document.getElementById("stripcontact").textContent = t("strip");
    document.getElementById("fnote").textContent = t("fnote");
    document.getElementById("footguide").textContent = t("fguide");
    document.getElementById("navslip").className = h === "#/" ? "on" : "";
    document.getElementById("navorders").className = h === "#/orders" ? "on" : "";
    document.getElementById("app").innerHTML = h === "#/orders" ? viewOrders() : viewSlip();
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
    var ln = document.getElementById("ln"), bm = document.getElementById("bm"), jb = document.getElementById("jb");
    function upd() {
      var el = "", eb = "";
      var lv = Number(ln.value), bv = Number(bm.value);
      if (!/^\d+$/.test(ln.value.trim()) || lv < SHOP.minL || lv > SHOP.maxL) el = t("eLength");
      if (!/^\d+$/.test(bm.value.trim()) || bv < SHOP.minB || bv > SHOP.maxB) eb = t("eBeam");
      document.getElementById("el").textContent = el;
      document.getElementById("eb").textContent = eb;
      form.job = jb.value;
      if (!el && !eb) { form.L = lv; form.B = bv; }
      var pane = document.getElementById("hullpane");
      if (pane) pane.innerHTML = hullSvg(form.L, form.B, form.job);
      var lg = document.getElementById("legend");
      if (lg) lg.innerHTML = '<span>' + t("waterline") + '</span><span>' + t("draft") + " " + N(form.B) + (lang === "ar" ? " م" : " m") + "</span>";
      var jl = document.getElementById("jobs");
      if (jl) jl.innerHTML = jobList(form.L, form.job);
      var figs = document.querySelectorAll(".figs .fig .v");
      if (figs.length === 5) {
        var j = jobOf(form.job), hrs = hours(form.L, form.job), dys = days(form.L, form.job);
        figs[0].textContent = N(hrs);
        figs[1].textContent = N(dys);
        figs[2].textContent = dateOut(dys);
        figs[3].textContent = N(form.L * j.rate);
        figs[4].textContent = N(j.rate);
      }
      return !el && !eb;
    }
    [ln, bm].forEach(function (el) { el.addEventListener("input", upd); });
    jb.addEventListener("change", upd);
    document.getElementById("go").addEventListener("click", function () {
      if (!upd()) return;
      var j = jobOf(form.job), hrs = hours(form.L, form.job), dys = days(form.L, form.job);
      var now = new Date();
      var when = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
      store.unshift({ ref: SHOP.ref + "-26-" + String(store.length + 1).padStart(4, "0"), L: form.L, B: form.B, job: form.job, hours: hrs, days: dys, price: form.L * j.rate, launch: isoPlus(dys), when: when });
      save(); toast = t("saved"); render();
    });
  }

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "en" ? "ar" : "en"; try { localStorage.setItem(LKEY, lang); } catch (e) {} render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
