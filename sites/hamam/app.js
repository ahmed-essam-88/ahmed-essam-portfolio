/* HAMAM — racing pigeon loft. A distance and a release hour give the expected clock time.
   Arabic digit and unit pass: every figure goes through FMT with the page language, and every
   label that carries a unit names it (السرعة (كم/س), الوقت المتوقع). No decimals anywhere. */
(function () {
  var KEY = "hamam_races_v1", LKEY = "hamam.lang";
  var lang = (function () { try { return localStorage.getItem(LKEY) === "ar" ? "ar" : "en"; } catch (e) { return "en"; } })();
  var store = load();
  /* Identifiers (RNG-26-0001, 01203151804, km) are never run through FMT: they are written as
     Latin runs inside bdi dir="ltr", so the pattern below guards any string converted whole. */
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var T = {
    en: {
      brand: "HAMAM", sub: "loft", navRace: "Race", navList: "Races", navGuide: "Guide", langBtn: "العربية",
      strip: "Racing loft 01203151804", season: "Ring series RNG-26",
      kicker: "Racing loft · sample club", h1: "Sixty an hour, and the wind has the last word",
      lead: "A pigeon flies at sixty kilometres an hour in still air, so the distance in kilometres is also the minutes in the air. The wind takes a share off that or adds a share to it, and the release hour turns the flight into a clock time.",
      sample: "This is a sample loft. The winds, the rings and the race tickets are demo records kept in this browser only. No bird is released and nothing is charged. 01203151804 is a contact number, not a number to transfer to.",
      km: "Distance (km)", hour: "Release hour", wind: "Wind", wall: "Loft wall", side: "Race panel",
      mins: "Flight time (min)", clock: "Expected clock", speed: "Speed (km/h)", save: "Basket the bird and save race",
      saved: "Race saved.", listTitle: "Races", listLead: "Every race saved in this browser, newest first. A race keeps its distance, its wind and the clock time it was issued with.",
      empty: "No races yet. Basket a bird on the Race tab and it lands here.", del: "Delete", removed: "Race deleted.",
      eKm: "Enter a distance in whole kilometres, from 50 to 600.", eHour: "Enter a release hour from 5 to 12.", eWind: "Choose the wind.",
      box: "box", ring: "ring",
      tKm: "Distance", tHour: "Release hour", tWind: "Wind", tMins: "Flight time", tClock: "Expected clock", tSpeed: "Speed (km/h)", tRing: "Ring", tWhen: "Booked",
      fnote: "Sample loft: the winds, the rings and the race tickets are demo records kept in this browser. No bird is released and nothing is charged, and 01203151804 is a contact number only.",
      fguide: "How to use HAMAM (PDF)"
    },
    ar: {
      brand: "حمام", sub: "برج حمام", navRace: "السباق", navList: "السباقات", navGuide: "الدليل", langBtn: "English",
      strip: "برج حمام سباق 01203151804", season: "سلسلة حلقات RNG-26",
      kicker: "برج حمام سباق · نادي تجريبي", h1: "ستين في الساعة، والريح هي اللي بتحكم",
      lead: "الحمامة بتطير ستين كيلومتر في الساعة في هوا ساكن، فالمسافة بالكيلومتر هي نفسها الدقايق في الجو. والريح بتاخد نصيب من ده أو بتزود نصيب، وساعة الإطلاق بتحول الطيران لوقت ساعة.",
      sample: "ده برج تجريبي. الرياح والحلقات وتذاكر السباق سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حمامة بتتنقل ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.",
      km: "المسافة (كم)", hour: "ساعة الإطلاق", wind: "الريح", wall: "حوش البرج", side: "لوحة السباق",
      mins: "وقت الطيران (دقيقة)", clock: "الوقت المتوقع", speed: "السرعة (كم/س)", save: "حط الحمامة واحفظ السباق",
      saved: "السباق اتحفظ.", listTitle: "السباقات", listLead: "كل سباق محفوظ في المتصفح ده، الأحدث الأول. السباق بيحفظ مسافته وريحه ووقت الساعة اللي اتصدر بيه.",
      empty: "مفيش سباقات لسه. حط حمامة من تبويب السباق وهتلاقيها هنا.", del: "حذف", removed: "السباق اتحذف.",
      eKm: "اكتب مسافة بالكيلومتر الصحيح، من ٥٠ لـ ٦٠٠.", eHour: "اكتب ساعة إطلاق من ٥ لـ ١٢.", eWind: "اختر الريح.",
      box: "عشة", ring: "حلقة",
      tKm: "المسافة", tHour: "ساعة الإطلاق", tWind: "الريح", tMins: "وقت الطيران", tClock: "الوقت المتوقع", tSpeed: "السرعة (كم/س)", tRing: "الحلقة", tWhen: "تاريخ الحجز",
      fnote: "برج تجريبي: الرياح والحلقات وتذاكر السباق سجلات تجريبية محفوظة في المتصفح ده. مفيش حمامة بتتنقل ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.",
      fguide: "إزاي تستخدم حمام (PDF)"
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function N(n) { return FMT.int(n, lang); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(store)); }
  function windOf(id) { for (var i = 0; i < WINDS.length; i++) if (WINDS[i].id === id) return WINDS[i]; return WINDS[2]; }
  function speedOf(pct) { return Math.round(SHOP.speed * (1 + pct / 100)); }
  function minsOf(km, pct) { return Math.round(km / (1 + pct / 100)); }
  function clockOf(hour, mins) {
    var total = hour * 60 + mins, h = Math.floor(total / 60) % 24, m = total % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
  }
  function clockOut(s) { return '<bdi dir="ltr">' + FMT.digits(s, lang) + "</bdi>"; }
  var MON = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
  };
  function dayWord(iso) {
    var y = iso.slice(0, 4), m = Number(iso.slice(5, 7)) - 1, d = Number(iso.slice(8, 10));
    return N(d) + " " + MON[lang][m] + " " + FMT.digits(y, lang);
  }

  var form = { km: 240, hour: 7, wind: "w0" };
  var toast = "";

  /* The loft wall: a grid of nest boxes with the bird's own box lit. The box comes from the ring
     number, so the same ring always sits in the same box. */
  function wallSvg(boxNo) {
    var W = 520, H = 250, cols = 6, rows = 4, pad = 18;
    var bw = (W - pad * 2) / cols, bh = (H - pad * 2 - 24) / rows;
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t("wall") + '">');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff"/>');
    s.push('<rect x="' + pad + '" y="' + pad + '" width="' + (W - pad * 2) + '" height="' + (H - pad * 2 - 24) + '" fill="#F4F8FA" stroke="#6E7377" stroke-width="2"/>');
    for (var i = 0; i < SHOP.boxes; i++) {
      var c = i % cols, r = Math.floor(i / cols);
      var x = pad + c * bw + 6, y = pad + r * bh + 6, w = bw - 12, h = bh - 12;
      var on = (i + 1) === boxNo;
      s.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (on ? "#B4553F" : "#FFFFFF") + '" stroke="' + (on ? "#B4553F" : "#C8D3DA") + '" stroke-width="' + (on ? 2 : 1) + '"/>');
      s.push('<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" font-size="12" fill="' + (on ? "#FFFFFF" : "#5F686E") + '">' + N(i + 1) + "</text>");
    }
    s.push('<text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="12" fill="#5F686E">' + t("box") + " " + N(boxNo) + "</text>");
    s.push("</svg>");
    return s.join("");
  }

  function fig(k, v, cls) { return '<div class="fig ' + (cls || "") + '"><p class="k">' + k + '</p><p class="v">' + v + "</p></div>"; }

  function viewRace() {
    var w = windOf(form.wind);
    var mins = minsOf(form.km, w.pct);
    var clock = clockOf(form.hour, mins);
    var boxNo = (store.length % SHOP.boxes) + 1;
    var opts = WINDS.map(function (x) {
      return '<option value="' + x.id + '"' + (x.id === form.wind ? " selected" : "") + ">" + x[lang] + "</option>";
    }).join("");
    return '' +
      '<p class="kicker">' + t("kicker") + "</p>" +
      "<h1>" + t("h1") + "</h1>" +
      '<p class="lead">' + t("lead") + "</p>" +
      '<p class="sample">' + t("sample") + "</p>" +
      (toast ? '<p class="toast">' + toast + "</p>" : "") +
      '<div class="grid"><div><div class="wall" id="wallpane">' + wallSvg(boxNo) + "</div>" +
      '<div class="legend" id="legend"><span>' + N(form.km) + (lang === "ar" ? " كم" : " km") + '</span><span>' + t("ring") + " " + '<bdi dir="ltr">RNG-26-' + String(store.length + 1).padStart(4, "0") + "</bdi></span></div></div>" +
      '<div class="side">' +
        '<div class="field"><label for="km">' + t("km") + '</label><input id="km" inputmode="numeric" value="' + form.km + '"><p class="err" id="ek"></p></div>' +
        '<div class="field"><label for="hr">' + t("hour") + '</label><input id="hr" inputmode="numeric" value="' + form.hour + '"><p class="err" id="eh"></p></div>' +
        '<div class="field"><label for="wd">' + t("wind") + '</label><select id="wd">' + opts + "</select><p class=\"err\" id=\"ew\"></p></div>" +
        '<button class="go" id="go">' + t("save") + "</button>" +
      "</div></div>" +
      '<div class="figs">' +
        fig(t("mins"), N(mins)) +
        fig(t("clock"), clockOut(clock), "clock") +
        fig(t("speed"), N(speedOf(w.pct))) +
      "</div>";
  }

  function viewList() {
    var list = store.length ? store.map(function (k) {
      var w = windOf(k.wind);
      return '<article class="ticket"><div class="row"><span class="ref"><bdi dir="ltr">' + k.ref + '</bdi></span>' +
        '<button data-del="' + k.ref + '">' + t("del") + "</button></div><dl>" +
        "<dt>" + t("tRing") + "</dt><dd><bdi dir=\"ltr\">" + k.ref + "</bdi></dd>" +
        "<dt>" + t("tKm") + "</dt><dd>" + N(k.km) + (lang === "ar" ? " كم" : " km") + "</dd>" +
        "<dt>" + t("tHour") + "</dt><dd>" + clockOut(String(k.hour).padStart(2, "0") + ":00") + "</dd>" +
        "<dt>" + t("tWind") + "</dt><dd>" + w[lang] + "</dd>" +
        "<dt>" + t("tMins") + "</dt><dd>" + N(k.mins) + "</dd>" +
        "<dt>" + t("tClock") + "</dt><dd>" + clockOut(k.clock) + "</dd>" +
        "<dt>" + t("tSpeed") + "</dt><dd>" + N(k.speed) + "</dd>" +
        "<dt>" + t("tWhen") + "</dt><dd>" + dayWord(k.when) + "</dd>" +
        "</dl></article>";
    }).join("") : '<p class="empty">' + t("empty") + "</p>";
    return '<p class="kicker">' + t("listTitle") + "</p><h1>" + t("listTitle") + " · " + N(store.length) + "</h1>" +
      '<p class="lead">' + t("listLead") + "</p>" + (toast ? '<p class="toast">' + toast + "</p>" : "") + list;
  }

  function render() {
    var h = location.hash || "#/";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("brandname").textContent = t("brand");
    document.getElementById("brandsub").textContent = t("sub");
    document.getElementById("navrace").textContent = t("navRace");
    document.getElementById("navlist").textContent = t("navList");
    document.getElementById("navguide").textContent = t("navGuide");
    document.getElementById("lang").textContent = t("langBtn");
    document.getElementById("stripcontact").textContent = t("strip");
    document.getElementById("stripseason").innerHTML = '<bdi dir="ltr">' + t("season") + "</bdi>";
    document.getElementById("fnote").textContent = t("fnote");
    document.getElementById("footguide").textContent = t("fguide");
    document.getElementById("navrace").className = h === "#/" ? "on" : "";
    document.getElementById("navlist").className = h === "#/races" ? "on" : "";
    document.getElementById("app").innerHTML = h === "#/races" ? viewList() : viewRace();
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
    var km = document.getElementById("km"), hr = document.getElementById("hr"), wd = document.getElementById("wd");
    function upd() {
      var ek = "", eh = "";
      var kv = Number(km.value), hv = Number(hr.value);
      if (!/^\d+$/.test(km.value.trim()) || kv < SHOP.minKm || kv > SHOP.maxKm) ek = t("eKm");
      if (!/^\d+$/.test(hr.value.trim()) || hv < SHOP.minHour || hv > SHOP.maxHour) eh = t("eHour");
      document.getElementById("ek").textContent = ek;
      document.getElementById("eh").textContent = eh;
      form.wind = wd.value;
      if (!ek && !eh) { form.km = kv; form.hour = hv; }
      var w = windOf(form.wind), mins = minsOf(form.km, w.pct);
      var figs = document.querySelectorAll(".figs .fig .v");
      if (figs.length === 3) {
        figs[0].textContent = N(mins);
        figs[1].innerHTML = clockOut(clockOf(form.hour, mins));
        figs[2].textContent = N(speedOf(w.pct));
      }
      var lg = document.getElementById("legend");
      if (lg) lg.innerHTML = '<span>' + N(form.km) + (lang === "ar" ? " كم" : " km") + '</span><span>' + t("ring") + " " + '<bdi dir="ltr">RNG-26-' + String(store.length + 1).padStart(4, "0") + "</bdi></span>";
      return !ek && !eh;
    }
    [km, hr].forEach(function (el) { el.addEventListener("input", upd); });
    wd.addEventListener("change", upd);
    document.getElementById("go").addEventListener("click", function () {
      if (!upd()) return;
      var w = windOf(form.wind), mins = minsOf(form.km, w.pct);
      var now = new Date();
      var when = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
      store.unshift({ ref: SHOP.ref + "-26-" + String(store.length + 1).padStart(4, "0"), km: form.km, hour: form.hour, wind: form.wind, mins: mins, clock: clockOf(form.hour, mins), speed: speedOf(w.pct), when: when });
      save(); toast = t("saved"); render();
    });
  }

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "en" ? "ar" : "en"; try { localStorage.setItem(LKEY, lang); } catch (e) {} render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
