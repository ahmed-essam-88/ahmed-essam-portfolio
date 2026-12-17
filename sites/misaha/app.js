/* MISAHA — setting-out office. All figures are computed from the two sides.
   Arabic digit and unit pass: every figure goes through FMT with the page language,
   and every label that carries a unit names it (السعر (جنيه), الفئة (جنيه/م²)). */
(function () {
  var KEY = "misaha_tickets_v1";
  var lang = (function(){ try { var v = localStorage.getItem("misaha.lang"); return v === "ar" ? "ar" : "en"; } catch (e) { return "en"; } })();
  var store = load();

  var T = {
    en: {
      brand: "MISAHA", sub: "setting-out office", navPlan: "Plan", navSites: "Sites", navGuide: "Guide", langBtn: "العربية",
      kicker: "Plot set-out · sample office", h1: "Two sides, and the corner is checked",
      lead: "Set out a rectangular plot from its width and depth. The area, the perimeter and the diagonal come out of those two numbers, and the diagonal is what the tape is checked against on site.",
      sample: "This is a sample office. The packages, the rates and the tickets below are demo records kept in this browser only. No site is measured, no one is sent out and nothing is charged. 01203151804 is a contact number, not a number to transfer to.",
      width: "Width (m)", depth: "Depth (m)", bearing: "Bearing (°)", pkg: "Package",
      plan: "Plan", side: "Side panel", area: "Area", perimeter: "Perimeter", diagonal: "Diagonal",
      price: "Price (EGP)", rate: "Rate (EGP/m²)", save: "Set out and save ticket", saved: "Ticket saved.",
      sitesTitle: "Tickets", sitesLead: "Every set-out saved in this browser. A ticket keeps the two sides, the bearing and the price it was issued at.",
      empty: "No tickets yet. Set out a plot on the Plan tab and it lands here.",
      del: "Delete", removed: "Ticket deleted.", count: "tickets",
      eWidth: "Enter a width in whole metres, from 5 to 200.", eDepth: "Enter a depth in whole metres, from 5 to 200.",
      eBearing: "Enter a bearing from 0 to 359.", ePkg: "Choose a package.",
      wLab: "width", dLab: "depth", diagLab: "diagonal check", north: "N",
      strip: "Setting-out office 01203151804", fnote: "Sample office: the packages, the rates and the tickets are demo records kept in this browser. No site is measured and nothing is charged, and 01203151804 is a contact number only.", fguide: "How to use MISAHA (PDF)",
      tArea: "Area", tPerim: "Perimeter", tDiag: "Diagonal", tPrice: "Price (EGP)", tBearing: "Bearing", tPkg: "Package", tWhen: "Issued"
    },
    ar: {
      brand: "مساحة", sub: "مكتب توقيع", navPlan: "المخطط", navSites: "التذاكر", navGuide: "الدليل", langBtn: "English",
      kicker: "توقيع قطعة · مكتب تجريبي", h1: "ضلعين، والركن بيتأكد",
      lead: "وقّع قطعة مستطيلة من عرضها وعمقها. المساحة والمحيط والوتر بيطلعوا من الرقمين دول، والوتر هو اللي بيتقاس عليه الشريط في الموقع.",
      sample: "ده مكتب تجريبي. الباقات والأسعار والتذاكر هنا سجلات تجريبية محفوظة في المتصفح ده بس. مفيش قطعة بتتقاس ولا حد بيتبعت ولا فلوس بتتحول. 01203151804 رقم للتواصل بس، مش رقم للتحويل.",
      width: "العرض (م)", depth: "العمق (م)", bearing: "الاتجاه (°)", pkg: "الباقة",
      plan: "المخطط", side: "اللوحة الجانبية", area: "المساحة", perimeter: "المحيط", diagonal: "الوتر",
      price: "السعر (جنيه)", rate: "الفئة (جنيه/م²)", save: "وقّع واحفظ التذكرة", saved: "التذكرة اتحفظت.",
      sitesTitle: "التذاكر", sitesLead: "كل توقيع محفوظ في المتصفح ده. التذكرة بتحفظ الضلعين والاتجاه والسعر اللي اتissued بيه.",
      empty: "مفيش تذاكر لسه. وقّع قطعة من تبويب المخطط وهتلاقيها هنا.",
      del: "حذف", removed: "التذكرة اتحذفت.", count: "تذكرة",
      eWidth: "اكتب عرض بالمتر الصحيح، من ٥ لـ ٢٠٠.", eDepth: "اكتب عمق بالمتر الصحيح، من ٥ لـ ٢٠٠.",
      eBearing: "اكتب اتجاه من ٠ لـ ٣٥٩.", ePkg: "اختر باقة.",
      wLab: "العرض", dLab: "العمق", diagLab: "تأكيد الوتر", north: "ش",
      strip: "مكتب توقيع 01203151804", fnote: "مكتب تجريبي: الباقات والأسعار والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش قطعة بتتقاس ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.", fguide: "إزاي تستخدم مساحة (PDF)",
      tArea: "المساحة", tPerim: "المحيط", tDiag: "الوتر", tPrice: "السعر (جنيه)", tBearing: "الاتجاه", tPkg: "الباقة", tWhen: "تاريخ الإصدار"
    }
  };
  /* Identifiers (SIT-26-0001, 01203151804, m², EGP) are never run through FMT: they are
     written as Latin runs inside bdi dir="ltr", so the pattern below is the guard for any
     string that is converted whole. */
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function N(n) { return FMT.int(n, lang); }
  function D(n) { return FMT.dec(n, lang, 1); }
  function split(n) {
    var s = Number(n).toFixed(1).split(".");
    return { whole: FMT.int(s[0], lang), frac: lang === "ar" ? "\u066b" + FMT.digits(s[1], lang) : s[1] };
  }
  /* Arabic raises the decimal separator and the fraction (\u066b is that shape by design).
     English keeps the period on the baseline at digit size, so 47.2 never reads as 47 squared. */
  function diagHtml(n) {
    var d = split(n);
    return lang === "ar" ? d.whole + '<span class="frac">' + d.frac + "</span>" : d.whole + "." + d.frac;
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save() { localStorage.setItem(KEY, JSON.stringify(store)); }

  var form = { w: 40, d: 25, bearing: 30, pkg: "plot" };
  var toast = "";

  function pkgName(id) { for (var i = 0; i < PACKAGES.length; i++) if (PACKAGES[i].id === id) return PACKAGES[i][lang]; return id; }
  function pkg() { for (var i = 0; i < PACKAGES.length; i++) if (PACKAGES[i].id === form.pkg) return PACKAGES[i]; return PACKAGES[0]; }
  function calc(w, d) {
    var area = w * d, per = 2 * (w + d), diag = Math.sqrt(w * w + d * d);
    return { area: area, per: per, diag: diag, price: area * pkg().rate };
  }

  function svgPlan(w, d, bearing) {
    var W = 520, H = 340, pad = 56;
    var maxW = W - pad * 2, maxH = H - pad * 2 - 10;
    var sc = Math.min(maxW / w, maxH / d);
    var pw = w * sc, ph = d * sc;
    var x = (W - pw) / 2, y = (H - ph) / 2 + 6;
    var s = [];
    s.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + t("plan") + '">');
    s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#fff"/>');
    for (var gx = 0; gx < W; gx += 26) s.push('<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="' + H + '" stroke="#1F4E79" stroke-opacity=".07"/>');
    for (var gy = 0; gy < H; gy += 26) s.push('<line x1="0" y1="' + gy + '" x2="' + W + '" y2="' + gy + '" stroke="#1F4E79" stroke-opacity=".07"/>');
    s.push('<rect x="' + x + '" y="' + y + '" width="' + pw + '" height="' + ph + '" fill="#FAFAF7" stroke="#2B2B2B" stroke-width="2"/>');
    s.push('<line x1="' + x + '" y1="' + (y + ph) + '" x2="' + (x + pw) + '" y2="' + y + '" stroke="#E2641B" stroke-width="1.5" stroke-dasharray="6 4"/>');
    s.push('<text x="' + (x + pw / 2) + '" y="' + (y + ph + 26) + '" text-anchor="middle" font-size="15" fill="#2B2B2B">' + t("wLab") + " " + N(w) + (lang === "ar" ? " م" : " m") + "</text>");
    s.push('<text x="' + (x - 14) + '" y="' + (y + ph / 2) + '" text-anchor="middle" font-size="15" fill="#2B2B2B" transform="rotate(-90 ' + (x - 14) + " " + (y + ph / 2) + ')">' + t("dLab") + " " + N(d) + (lang === "ar" ? " م" : " m") + "</text>");
    var dlx = x + pw / 2 + 26, dly = y + ph / 2 - 16;
    s.push('<rect x="' + (dlx - 74) + '" y="' + (dly - 15) + '" width="148" height="21" rx="2" fill="#FAFAF7"/>');
    s.push('<text x="' + dlx + '" y="' + dly + '" text-anchor="middle" font-size="13" fill="#E2641B">' + t("diagLab") + " " + D(Math.sqrt(w * w + d * d)) + (lang === "ar" ? " م" : " m") + "</text>");
    var nx = 34, ny = 44;
    s.push('<g transform="rotate(' + (-bearing) + " " + nx + " " + ny + ')">');
    s.push('<line x1="' + nx + '" y1="' + (ny + 20) + '" x2="' + nx + '" y2="' + (ny - 20) + '" stroke="#1F4E79" stroke-width="2"/>');
    s.push('<path d="M' + nx + " " + (ny - 28) + " l-6 12 l6 -4 l6 4 z\" fill=\"#1F4E79\"/>");
    s.push('<text x="' + nx + '" y="' + (ny + 38) + '" text-anchor="middle" font-size="13" fill="#1F4E79">' + t("north") + "</text></g>");
    s.push("</svg>");
    return s.join("");
  }

  function fig(k, v, cls) { return '<div class="fig ' + (cls || "") + '"><p class="k">' + k + '</p><p class="v">' + v + "</p></div>"; }

  function viewPlan() {
    var c = calc(form.w, form.d);
    var opts = PACKAGES.map(function (p) {
      return '<option value="' + p.id + '"' + (p.id === form.pkg ? " selected" : "") + ">" + p[lang] + " · " + N(p.rate) + (lang === "ar" ? " جنيه/م²" : " EGP/m²") + "</option>";
    }).join("");
    return '' +
      '<p class="kicker">' + t("kicker") + "</p>" +
      '<h1>' + t("h1") + "</h1>" +
      '<p class="lead">' + t("lead") + "</p>" +
      '<p class="sample">' + t("sample") + "</p>" +
      (toast ? '<p class="toast" id="toast">' + toast + "</p>" : "") +
      '<div class="grid"><div class="pane" id="planpane">' + svgPlan(form.w, form.d, form.bearing) + "</div>" +
      '<div class="side">' +
        '<div class="field"><label for="w">' + t("width") + '</label><input id="w" inputmode="numeric" value="' + form.w + '"><p class="err" id="ew"></p></div>' +
        '<div class="field"><label for="d">' + t("depth") + '</label><input id="d" inputmode="numeric" value="' + form.d + '"><p class="err" id="ed"></p></div>' +
        '<div class="field"><label for="b">' + t("bearing") + '</label><input id="b" inputmode="numeric" value="' + form.bearing + '"><p class="err" id="eb"></p></div>' +
        '<div class="field"><label for="p">' + t("pkg") + '</label><select id="p">' + opts + '</select><p class="err" id="ep"></p></div>' +
        '<button class="go" id="go">' + t("save") + "</button>" +
      "</div></div>" +
      '<div class="figs">' +
        fig(t("area"), N(c.area) + (lang === "ar" ? " م²" : " m²")) +
        fig(t("perimeter"), N(c.per) + (lang === "ar" ? " م" : " m")) +
        fig(t("diagonal"), diagHtml(c.diag) + (lang === "ar" ? " م" : " m")) +
        fig(t("price"), N(c.price), "price") +
        fig(t("rate"), N(pkg().rate)) +
      "</div>";
  }

  function viewSites() {
    var list = store.length ? store.map(function (k) {
      return '<article class="ticket"><div class="row"><span class="ref"><bdi dir="ltr">' + k.ref + '</bdi></span>' +
        '<button data-del="' + k.ref + '">' + t("del") + "</button></div><dl>" +
        "<dt>" + t("tArea") + "</dt><dd>" + N(k.area) + (lang === "ar" ? " م²" : " m²") + "</dd>" +
        "<dt>" + t("tPerim") + "</dt><dd>" + N(k.per) + (lang === "ar" ? " م" : " m") + "</dd>" +
        "<dt>" + t("tDiag") + "</dt><dd>" + D(k.diag) + (lang === "ar" ? " م" : " m") + "</dd>" +
        "<dt>" + t("tBearing") + "</dt><dd>" + N(k.bearing) + "°</dd>" +
        "<dt>" + t("tPkg") + "</dt><dd>" + pkgName(k.pkg) + "</dd>" +
        "<dt>" + t("tPrice") + "</dt><dd>" + N(k.price) + "</dd>" +
        "<dt>" + t("tWhen") + "</dt><dd>" + FMT.digits(k.when, lang) + "</dd>" +
        "</dl></article>";
    }).join("") : '<p class="empty">' + t("empty") + "</p>";
    return '<p class="kicker">' + t("sitesTitle") + "</p><h1>" + t("sitesTitle") + " · " + N(store.length) + "</h1>" +
      '<p class="lead">' + t("sitesLead") + "</p>" + (toast ? '<p class="toast">' + toast + "</p>" : "") + list;
  }

  function render() {
    var h = location.hash || "#/";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("brandname").textContent = t("brand");
    document.getElementById("brandsub").textContent = t("sub");
    document.getElementById("navplan").textContent = t("navPlan");
    document.getElementById("navsites").textContent = t("navSites");
    document.getElementById("navguide").textContent = t("navGuide");
    document.getElementById("lang").textContent = t("langBtn");
    document.getElementById("stripcontact").textContent = t("strip");
    document.getElementById("fnote").textContent = t("fnote");
    document.getElementById("footguide").textContent = t("fguide");
    document.getElementById("navplan").className = h === "#/" ? "on" : "";
    document.getElementById("navsites").className = h === "#/sites" ? "on" : "";
    document.getElementById("app").innerHTML = h === "#/sites" ? viewSites() : viewPlan();
    if (h === "#/") wire();
    else {
      Array.prototype.forEach.call(document.querySelectorAll("[data-del]"), function (b) {
        b.addEventListener("click", function () {
          var ref = b.getAttribute("data-del");
          store = store.filter(function (k) { return k.ref !== ref; }); save(); toast = t("removed"); render();
        });
      });
    }
    toast = "";
  }

  function wire() {
    var w = document.getElementById("w"), d = document.getElementById("d"), b = document.getElementById("b"), p = document.getElementById("p");
    function upd(showErr) {
      var ew = "", ed = "", eb = "";
      var wv = Number(w.value), dv = Number(d.value), bv = Number(b.value);
      if (!/^\d+$/.test(w.value.trim()) || wv < SHOP.minSide || wv > SHOP.maxSide) ew = t("eWidth");
      if (!/^\d+$/.test(d.value.trim()) || dv < SHOP.minSide || dv > SHOP.maxSide) ed = t("eDepth");
      if (!/^\d+$/.test(b.value.trim()) || bv < 0 || bv > 359) eb = t("eBearing");
      document.getElementById("ew").textContent = ew;
      document.getElementById("ed").textContent = ed;
      document.getElementById("eb").textContent = eb;
      if (!ew && !ed) { form.w = wv; form.d = dv; }
      if (!eb) form.bearing = bv;
      form.pkg = p.value;
      var pane = document.getElementById("planpane");
      if (pane && !ew && !ed) pane.innerHTML = svgPlan(form.w, form.d, form.bearing);
      var c = calc(form.w, form.d);
      var figs = document.querySelectorAll(".figs .fig .v");
      if (figs.length === 5) {
        figs[0].textContent = N(c.area) + (lang === "ar" ? " م²" : " m²");
        figs[1].textContent = N(c.per) + (lang === "ar" ? " م" : " m");
        figs[2].innerHTML = diagHtml(c.diag) + (lang === "ar" ? " م" : " m");
        figs[3].textContent = N(c.price);
        figs[4].textContent = N(pkg().rate);
      }
      return !ew && !ed && !eb;
    }
    [w, d, b].forEach(function (el) { el.addEventListener("input", function () { upd(true); }); });
    p.addEventListener("change", function () { upd(false); });
    document.getElementById("go").addEventListener("click", function () {
      if (!upd(true)) return;
      var c = calc(form.w, form.d);
      var n = store.length + 1;
      var now = new Date();
      var when = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0") + " " + String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
      store.unshift({ ref: SHOP.ref + "-26-" + String(n).padStart(4, "0"), w: form.w, d: form.d, bearing: form.bearing, pkg: form.pkg, area: c.area, per: c.per, diag: c.diag, price: c.price, when: when });
      save(); toast = t("saved"); render();
    });
  }

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "en" ? "ar" : "en"; try { localStorage.setItem("misaha.lang", lang); } catch (e) {} render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
