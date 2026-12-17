/* MIZAN — weighbridge office. Gross and tare in kilos, the net in tonnes, the charge from the net.
   Arabic digit and unit pass: every figure goes through FMT with the page language, and every
   label that carries a unit names it (السعر (جنيه), الفئة (جنيه/طن)). */
(function () {
  var KEY = "mizan_book_v1", LKEY = "mizan.lang";
  var lang = (function () { try { return localStorage.getItem(LKEY) === "ar" ? "ar" : "en"; } catch (e) { return "en"; } })();
  var store = load();
  /* Identifiers (WB-26-0001, 01203151804, kg, t) are never run through FMT: they are written as
     Latin runs inside bdi dir="ltr", so the pattern below guards any string converted whole. */
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var T = {
    en: {
      brand: "MIZAN", sub: "weighbridge", navWeigh: "Weigh", navBook: "Book", navGuide: "Guide", langBtn: "العربية",
      strip: "Weighbridge office 01203151804",
      kicker: "Weighbridge · sample office", h1: "Gross, tare, and the net in tonnes",
      lead: "Weigh the truck loaded, weigh it empty, and the difference is the load. The net goes to three decimals of a tonne, the charge comes off the net at the goods rate, and the ticket keeps both weights so the net can be checked by eye.",
      sample: "This is a sample weighbridge. The goods, the rates and the tickets are demo records kept in this browser only. No truck is weighed, no load leaves and nothing is charged. 01203151804 is a contact number, not a number to transfer to.",
      gross: "Gross (kg)", tare: "Tare (kg)", goods: "Goods", plate: "Weighbridge", side: "Ticket panel",
      net: "Net", netT: "Net (t)", charge: "Charge (EGP)", rate: "Rate (EGP/t)", save: "Weigh and save ticket",
      saved: "Ticket saved.", bookTitle: "Book", bookLead: "Every weighing saved in this browser, newest first. A ticket keeps both weights and the charge at the rate it was issued at.",
      empty: "No tickets yet. Weigh a truck on the Weigh tab and it lands here.", del: "Delete", removed: "Ticket deleted.",
      eGross: "Enter a gross weight in whole kilos, from 1 to 60,000.", eTare: "Enter a tare in whole kilos, from 0 to 60,000.",
      eOrder: "The gross weight must be more than the tare.", eGoods: "Choose the goods.",
      gLab: "gross", tLab: "tare", nLab: "net", beamLab: "beam",
      tNet: "Net", tNetT: "Net (t)", tGross: "Gross", tTare: "Tare", tGoods: "Goods", tCharge: "Charge (EGP)", tRate: "Rate (EGP/t)", tWhen: "Issued",
      fnote: "Sample weighbridge: the goods, the rates and the tickets are demo records kept in this browser. No truck is weighed and nothing is charged, and 01203151804 is a contact number only.",
      fguide: "How to use MIZAN (PDF)"
    },
    ar: {
      brand: "ميزان", sub: "ميزان قبان", navWeigh: "الوزن", navBook: "الدفتر", navGuide: "الدليل", langBtn: "English",
      strip: "مكتب ميزان قبان 01203151804",
      kicker: "ميزان قبان · مكتب تجريبي", h1: "القائم والفارغ، والصافي بالطن",
      lead: "زِن العربية محمّلة، وزِنها فاضية، والفرق هو الحمل. الصافي بيتكتب بتلات أرقام بعد الفاصلة بالطن، والسعر بيطلع من الصافي على فئة البضاعة، والتذكرة بتحفظ الوزنين عشان الصافي يتأكد بالعين.",
      sample: "ده ميزان تجريبي. البضائع والأسعار والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش عربية بتتوزن ولا حمل بيخرج ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.",
      gross: "القائم (كجم)", tare: "الفارغ (كجم)", goods: "البضاعة", plate: "الميزان", side: "لوحة التذكرة",
      net: "الصافي", netT: "الصافي (طن)", charge: "السعر (جنيه)", rate: "الفئة (جنيه/طن)", save: "زِن واحفظ التذكرة",
      saved: "التذكرة اتحفظت.", bookTitle: "الدفتر", bookLead: "كل وزن محفوظ في المتصفح ده، الأحدث الأول. التذكرة بتحفظ الوزنين والسعر على الفئة اللي اتissued بيها.",
      empty: "مفيش تذاكر لسه. زِن عربية من تبويب الوزن وهتلاقيها هنا.", del: "حذف", removed: "التذكرة اتحذفت.",
      eGross: "اكتب وزن قائم بالكيلو الصحيح، من ١ لـ ٦٠٬٠٠٠.", eTare: "اكتب وزن فارغ بالكيلو الصحيح، من ٠ لـ ٦٠٬٠٠٠.",
      eOrder: "الوزن القائم لازم يبقى أكبر من الفارغ.", eGoods: "اختر البضاعة.",
      gLab: "القائم", tLab: "الفارغ", nLab: "الصافي", beamLab: "الكفة",
      tNet: "الصافي", tNetT: "الصافي (طن)", tGross: "القائم", tTare: "الفارغ", tGoods: "البضاعة", tCharge: "السعر (جنيه)", tRate: "الفئة (جنيه/طن)", tWhen: "تاريخ الإصدار",
      fnote: "ميزان تجريبي: البضائع والأسعار والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش عربية بتتوزن ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.",
      fguide: "إزاي تستخدم ميزان (PDF)"
    }
  };
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function N(n) { return FMT.int(n, lang); }
  function M(n) { return FMT.num(n, lang, { maximumFractionDigits: 0 }); }
  function tonnes(kg) { return kg / 1000; }
  /* Arabic raises the decimal separator and the fraction (٫ is that shape by design).
     English keeps the period on the baseline at digit size, so 12.480 never reads as a power. */
  function t3(kg) {
    var s = tonnes(kg).toFixed(3).split(".");
    return lang === "ar" ? FMT.int(s[0], lang) + '<span class="frac">\u066b' + FMT.digits(s[1], lang) + "</span>" : FMT.int(s[0], lang) + "." + s[1];
  }
  function t3plain(kg) { var s = tonnes(kg).toFixed(3); return lang === "ar" ? FMT.digits(s, lang) : s; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(store)); }
  function goodsOf(id) { for (var i = 0; i < GOODS.length; i++) if (GOODS[i].id === id) return GOODS[i]; return GOODS[0]; }

  var form = { gross: 28400, tare: 9800, goods: "sand" };
  var toast = "";

  function beamSvg(net, gross, tare) {
    var W = 520, H = 260, cx = W / 2, cy = 120;
    var maxKg = 60000;
    var frac = Math.max(0, Math.min(1, net / maxKg));
    var ang = (frac - 0.5) * 16;               /* tilts around level as the load grows */
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t("plate") + '">');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#2C3134"/>');
    s.push('<line x1="40" y1="' + (cy + 58) + '" x2="' + (W - 40) + '" y2="' + (cy + 58) + '" stroke="#4E565A" stroke-width="2"/>');
    s.push('<path d="M' + cx + " " + (cy - 6) + " l-26 " + 64 + " l52 0 z\" fill=\"#3A3F42\" stroke=\"#C9A227\" stroke-width=\"1.5\"/>");
    s.push('<g transform="rotate(' + ang + " " + cx + " " + cy + ')">');
    s.push('<line x1="' + (cx - 180) + '" y1="' + cy + '" x2="' + (cx + 180) + '" y2="' + cy + '" stroke="#C9A227" stroke-width="6" stroke-linecap="round"/>');
    s.push('<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#E8A33D"/>');
    /* left pan: the gross, fixed near the end; the counterweight slides out as the net grows */
    var lx = cx - 150;
    s.push('<line x1="' + lx + '" y1="' + cy + '" x2="' + lx + '" y2="' + (cy + 30) + '" stroke="#A9B2B6" stroke-width="1.5"/>');
    s.push('<rect x="' + (lx - 34) + '" y="' + (cy + 30) + '" width="68" height="7" fill="#A9B2B6"/>');
    var rx = cx + 60 + Math.round(frac * 110);
    s.push('<line x1="' + rx + '" y1="' + cy + '" x2="' + rx + '" y2="' + (cy + 30) + '" stroke="#E8A33D" stroke-width="1.5"/>');
    s.push('<rect x="' + (rx - 20) + '" y="' + (cy + 30) + '" width="40" height="7" fill="#E8A33D"/>');
    s.push("</g>");
    /* both readouts sit on their own row under the base line, so nothing crosses the beam */
    s.push('<rect x="26" y="' + (cy + 68) + '" width="' + (W / 2 - 40) + '" height="26" rx="3" fill="#3A3F42"/>');
    s.push('<text x="' + (W / 4 + 6) + '" y="' + (cy + 86) + '" text-anchor="middle" font-size="13" fill="#A9B2B6">' + t("gLab") + " " + N(gross) + U("kg") + "</text>");
    s.push('<rect x="' + (W / 2 + 14) + '" y="' + (cy + 68) + '" width="' + (W / 2 - 40) + '" height="26" rx="3" fill="#3A3F42"/>');
    s.push('<text x="' + (W * 3 / 4 - 6) + '" y="' + (cy + 86) + '" text-anchor="middle" font-size="13" fill="#E8A33D">' + t("nLab") + " " + t3plain(net) + U("t") + "</text>");
    s.push('<text x="' + cx + '" y="' + (H - 14) + '" text-anchor="middle" font-size="13" fill="#A9B2B6">' + t("tLab") + " " + N(tare) + U("kg") + "</text>");
    s.push("</svg>");
    return s.join("");
  }

  function U(u) { return lang === "ar" ? (u === "kg" ? " كجم" : " طن") : " " + u; }
  function fig(k, v, cls) { return '<div class="fig ' + (cls || "") + '"><p class="k">' + k + '</p><p class="v">' + v + "</p></div>"; }

  function viewWeigh() {
    var net = form.gross - form.tare;
    var g = goodsOf(form.goods);
    var charge = Math.round(tonnes(net) * g.rate);
    var opts = GOODS.map(function (x) {
      return '<option value="' + x.id + '"' + (x.id === form.goods ? " selected" : "") + ">" + x[lang] + " · " + N(x.rate) + (lang === "ar" ? " جنيه/طن" : " EGP/t") + "</option>";
    }).join("");
    return '' +
      '<p class="kicker">' + t("kicker") + "</p>" +
      "<h1>" + t("h1") + "</h1>" +
      '<p class="lead">' + t("lead") + "</p>" +
      '<p class="sample">' + t("sample") + "</p>" +
      (toast ? '<p class="toast">' + toast + "</p>" : "") +
      '<div class="grid"><div class="beam" id="beam">' + beamSvg(net, form.gross, form.tare) + "</div>" +
      '<div class="side">' +
        '<div class="field"><label for="gr">' + t("gross") + '</label><input id="gr" inputmode="numeric" value="' + form.gross + '"><p class="err" id="eg"></p></div>' +
        '<div class="field"><label for="ta">' + t("tare") + '</label><input id="ta" inputmode="numeric" value="' + form.tare + '"><p class="err" id="et"></p><p class="err" id="eo"></p></div>' +
        '<div class="field"><label for="gd">' + t("goods") + '</label><select id="gd">' + opts + "</select><p class=\"err\" id=\"ed\"></p></div>" +
        '<button class="go" id="go">' + t("save") + "</button>" +
      "</div></div>" +
      '<div class="figs">' +
        fig(t("net"), N(net) + (lang === "ar" ? " كجم" : " kg")) +
        fig(t("netT"), t3(net)) +
        fig(t("charge"), N(charge), "price") +
        fig(t("rate"), N(g.rate)) +
      "</div>";
  }

  function viewBook() {
    var list = store.length ? store.map(function (k) {
      var g = goodsOf(k.goods);
      return '<article class="ticket"><div class="row"><span class="ref"><bdi dir="ltr">' + k.ref + '</bdi></span>' +
        '<button data-del="' + k.ref + '">' + t("del") + "</button></div><dl>" +
        "<dt>" + t("tGoods") + "</dt><dd>" + g[lang] + "</dd>" +
        "<dt>" + t("tGross") + "</dt><dd>" + N(k.gross) + (lang === "ar" ? " كجم" : " kg") + "</dd>" +
        "<dt>" + t("tTare") + "</dt><dd>" + N(k.tare) + (lang === "ar" ? " كجم" : " kg") + "</dd>" +
        "<dt>" + t("tNet") + "</dt><dd>" + N(k.gross - k.tare) + (lang === "ar" ? " كجم" : " kg") + "</dd>" +
        "<dt>" + t("tNetT") + "</dt><dd>" + t3(k.gross - k.tare) + "</dd>" +
        "<dt>" + t("tRate") + "</dt><dd>" + N(g.rate) + "</dd>" +
        "<dt>" + t("tCharge") + "</dt><dd>" + N(k.charge) + "</dd>" +
        "<dt>" + t("tWhen") + "</dt><dd>" + FMT.digits(k.when, lang) + "</dd>" +
        "</dl></article>";
    }).join("") : '<p class="empty">' + t("empty") + "</p>";
    return '<p class="kicker">' + t("bookTitle") + "</p><h1>" + t("bookTitle") + " · " + N(store.length) + "</h1>" +
      '<p class="lead">' + t("bookLead") + "</p>" + (toast ? '<p class="toast">' + toast + "</p>" : "") + list;
  }

  function render() {
    var h = location.hash || "#/";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("brandname").textContent = t("brand");
    document.getElementById("brandsub").textContent = t("sub");
    document.getElementById("navweigh").textContent = t("navWeigh");
    document.getElementById("navbook").textContent = t("navBook");
    document.getElementById("navguide").textContent = t("navGuide");
    document.getElementById("lang").textContent = t("langBtn");
    document.getElementById("stripcontact").textContent = t("strip");
    document.getElementById("fnote").textContent = t("fnote");
    document.getElementById("footguide").textContent = t("fguide");
    document.getElementById("navweigh").className = h === "#/" ? "on" : "";
    document.getElementById("navbook").className = h === "#/book" ? "on" : "";
    document.getElementById("app").innerHTML = h === "#/book" ? viewBook() : viewWeigh();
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
    var gr = document.getElementById("gr"), ta = document.getElementById("ta"), gd = document.getElementById("gd");
    function upd() {
      var eg = "", et = "", eo = "";
      var gv = Number(gr.value), tv = Number(ta.value);
      if (!/^\d+$/.test(gr.value.trim()) || gv < 1 || gv > 60000) eg = t("eGross");
      if (!/^\d+$/.test(ta.value.trim()) || tv < 0 || tv > 60000) et = t("eTare");
      if (!eg && !et && gv <= tv) eo = t("eOrder");
      document.getElementById("eg").textContent = eg;
      document.getElementById("et").textContent = et;
      document.getElementById("eo").textContent = eo;
      form.goods = gd.value;
      if (!eg && !et && !eo) { form.gross = gv; form.tare = tv; }
      var net = form.gross - form.tare;
      var beam = document.getElementById("beam");
      if (beam) beam.innerHTML = beamSvg(net, form.gross, form.tare);
      var figs = document.querySelectorAll(".figs .fig .v");
      if (figs.length === 4) {
        var g = goodsOf(form.goods);
        figs[0].textContent = N(net) + (lang === "ar" ? " كجم" : " kg");
        figs[1].innerHTML = t3(net);
        figs[2].textContent = N(Math.round(tonnes(net) * g.rate));
        figs[3].textContent = N(g.rate);
      }
      return !eg && !et && !eo;
    }
    [gr, ta].forEach(function (el) { el.addEventListener("input", upd); });
    gd.addEventListener("change", upd);
    document.getElementById("go").addEventListener("click", function () {
      if (!upd()) return;
      var net = form.gross - form.tare, g = goodsOf(form.goods);
      var now = new Date();
      var when = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0") + " " + String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      store.unshift({ ref: SHOP.ref + "-26-" + String(store.length + 1).padStart(4, "0"), gross: form.gross, tare: form.tare, goods: form.goods, charge: Math.round(tonnes(net) * g.rate), when: when });
      save(); toast = t("saved"); render();
    });
  }

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "en" ? "ar" : "en"; try { localStorage.setItem(LKEY, lang); } catch (e) {} render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
