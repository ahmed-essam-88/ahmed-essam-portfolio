(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SAMAK', sub: 'fish counter', navBench: 'Counter', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Fish counter 01203151804', season: 'Tickets SMK-26',
      kicker: 'Fish counter · sample shop',
      h1: 'The cleaning decides what you pay for',
      lead: 'A fish is weighed whole, and every cleaning keeps a share of that weight: whole keeps all of it, scaled keeps ninety two per cent, and fillet keeps fifty five. The net is the weight times that share, to one decimal, and the price is the net times the rate for the cleaning.',
      sample: 'This is a sample shop. The fish, the cleanings and the tickets are demo records kept in this browser only. Nothing is sold and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lclean: 'Cleaning', lwt: 'Weight (kg)',
      go: 'Weigh it and save a ticket',
      fnet: 'Net weight (kg)', fprice: 'Price (EGP)', frate: 'Rate a kilo (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Weigh a fish at the counter and it lands here.',
      hRef: 'Ref', hClean: 'Cleaning', hWt: 'Weight', hNet: 'Net', hRate: 'Rate a kilo', hPrice: 'Price (EGP)', hDay: 'Day',
      ewt: 'Enter a weight in whole kilos, from 1 to 20.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample shop: the fish, the cleanings and the tickets are demo records kept in this browser. Nothing is sold and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use SAMAK (PDF)',
      cWhole: 'Whole', cScaled: 'Scaled', cFillet: 'Fillet',
      kg: 'kg', pctWord: '%', del: 'Delete'
    },
    ar: {
      brand: 'سمك', sub: 'كاونتر سمك', navBench: 'الكاونتر', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'كاونتر سمك 01203151804', season: 'تذاكر SMK-26',
      kicker: 'كاونتر سمك · محل تجريبي',
      h1: 'التنضيف هو اللي بيحدد الوزن اللي بتدفع عليه',
      lead: 'السمكة بتتوزن كاملة، وكل تنضيف بيسيب نسبة من الوزن ده: كاملة بتسيب الكل، ومقشّرة بتسيب اتنين وتسعين في المية، وفيليه بتسيب خمسة وخمسين. والصافي هو الوزن في النسبة دي، برقم واحد بعد الفاصلة، والسعر هو الصافي في سعر الكيلو للتنضيف.',
      sample: 'ده محل تجريبي. السمك والتنضيفات والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش سمك بيتباع ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lclean: 'التنضيف', lwt: 'الوزن (كجم)',
      go: 'وزّن واحفظ التذكرة',
      fnet: 'الصافي (كجم)', fprice: 'السعر (جنيه)', frate: 'سعر الكيلو (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. وزّن سمكة من الكاونتر وهتلاقيها هنا.',
      hRef: 'الرقم', hClean: 'التنضيف', hWt: 'الوزن', hNet: 'الصافي', hRate: 'سعر الكيلو', hPrice: 'السعر (جنيه)', hDay: 'اليوم',
      ewt: 'اكتب وزن بالكيلو الصحيح، من ١ لـ ٢٠.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'محل تجريبي: السمك والتنضيفات والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش سمك بيتباع ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم سمك (PDF)',
      cWhole: 'كاملة', cScaled: 'مقشّرة', cFillet: 'فيليه',
      kg: 'كجم', pctWord: 'بالميّة', del: 'حذف'
    }
  };

  var lang = 'en';
  var clean = 'whole', weight = 3;

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure and every chip label goes through fmt()/fmtDec(), so the Arabic view never shows a Latin digit and no figure carries a thousands separator */
  var AR_D = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function fmt(n) {
    var s = String(n);
    if (lang !== 'ar') return s;
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      out += (c >= '0' && c <= '9') ? AR_D[+c] : c;
    }
    return out;
  }
  function fmtNum(x) {
    var s = String(x);
    if (lang !== 'ar') return s;
    return s.replace('.', '٫').replace(/[0-9]/g, function (c) { return AR_D[+c]; });
  }
  function cleanName(id) {
    if (id === 'whole') return t('cWhole');
    if (id === 'scaled') return t('cScaled');
    return t('cFillet');
  }
  function dayString(o) { return fmt(o.d) + ' ' + MONTHS[lang][o.m] + ' ' + fmt(o.y); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }

  function store(key, val) {
    try {
      if (val === undefined) {
        var r = localStorage.getItem(key);
        if (!r) return null;
        try { return JSON.parse(r); } catch (e2) { return r; }
      }
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { }
    return null;
  }

  function compute() { return counterFor(weight, clean); }

  function drawFish() {
    var c = compute();
    var len = 130 + weight * 5;
    var x0 = 160 - len / 2;
    var h = 26 + weight * 1.6;
    var cy = 74;
    var body = 'M' + x0 + ' ' + cy +
      ' C' + (x0 + len * 0.2) + ' ' + (cy - h) + ' ' + (x0 + len * 0.62) + ' ' + (cy - h * 0.95) + ' ' + (x0 + len * 0.86) + ' ' + cy +
      ' C' + (x0 + len * 0.62) + ' ' + (cy + h * 0.95) + ' ' + (x0 + len * 0.2) + ' ' + (cy + h) + ' ' + x0 + ' ' + cy + ' Z';
    var tail = 'M' + (x0 + len * 0.84) + ' ' + cy + ' L' + (x0 + len * 0.99) + ' ' + (cy - h * 0.72) +
      ' L' + (x0 + len * 0.94) + ' ' + cy + ' L' + (x0 + len * 0.99) + ' ' + (cy + h * 0.72) + ' Z';
    var removed = (100 - c.yieldPct) / 100;
    var s = '';
    s += '<path d="' + tail + '" fill="#7D8C93"/>';
    s += '<path d="' + body + '" fill="#BFD8DE" stroke="#1E3A3F" stroke-width="1.6"/>';
    if (removed > 0) {
      s += '<clipPath id="fishclip"><path d="' + body + '"/></clipPath>';
      s += '<rect x="' + (x0 - 2) + '" y="' + (cy - h - 2) + '" width="' + (len * 1.05) + '" height="' + (h * 2 * removed) + '" fill="#8E9B9F" opacity=".55" clip-path="url(#fishclip)"/>';
    }
    s += '<circle cx="' + (x0 + len * 0.14) + '" cy="' + (cy - h * 0.22) + '" r="2.6" fill="#1E3A3F"/>';
    el('fishg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navbench').textContent = t('navBench');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lclean').textContent = t('lclean');
    el('lwt').textContent = t('lwt');
    el('go').textContent = t('go');
    el('fnet').textContent = t('fnet');
    el('fprice').textContent = t('fprice');
    el('frate').textContent = t('frate');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hClean').textContent = t('hClean');
    el('hWt').textContent = t('hWt'); el('hNet').textContent = t('hNet');
    el('hRate').textContent = t('hRate'); el('hPrice').textContent = t('hPrice');
    el('hDay').textContent = t('hDay');
    el('ewt').textContent = t('ewt');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var s = '';
    for (var i = 0; i < CLEANINGS.length; i++) {
      var c2 = CLEANINGS[i];
      s += '<button type="button" data-clean="' + c2.id + '" class="' + (clean === c2.id ? 'on' : '') + '">' + cleanName(c2.id) + ' · ' + fmt(c2.yield) + ' ' + t('pctWord') + '</button>';
    }
    el('cleans').innerHTML = s;

    el('chipline').textContent = cleanName(clean) + ' · ' + fmt(weight) + ' ' + t('kg') + ' → ' + fmtNum(c.net) + ' ' + t('kg');
    el('vnet').textContent = fmtNum(c.net);
    el('vprice').textContent = fmt(c.price);
    el('vrate').textContent = fmt(c.rate);
    drawFish();
    renderTickets();
  }

  function tickets() { return store('samak_tickets_v1') || []; }
  function saveTickets(list) { store('samak_tickets_v1', list); }

  function renderTickets() {
    var list = tickets();
    var tb = el('tbody');
    if (!list.length) {
      el('ttable').hidden = true; el('tempty').hidden = false; tb.innerHTML = '';
      return;
    }
    el('ttable').hidden = false; el('tempty').hidden = true;
    var s = '';
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      s += '<tr>' +
        '<td class="num"><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td>' + cleanName(r.clean) + '</td>' +
        '<td class="num">' + fmt(r.weight) + ' ' + t('kg') + '</td>' +
        '<td class="num">' + fmtNum(r.net) + ' ' + t('kg') + '</td>' +
        '<td class="num">' + fmt(r.rate) + '</td>' +
        '<td class="num">' + fmt(r.price) + '</td>' +
        '<td>' + dayString(r.day) + '</td>' +
        '<td><button type="button" data-del="' + r.ref + '">' + t('del') + '</button></td>' +
        '</tr>';
    }
    tb.innerHTML = s;
  }

  function showMsg(text) { var m = el('msg'); m.textContent = text; m.hidden = false; }

  function readNum(id) {
    var v = el(id).value.replace(/[٠-٩]/g, function (c) { return String(AR_D.indexOf(c)); }).replace(/[^\d]/g, '');
    return v ? parseInt(v, 10) : NaN;
  }

  function attempt() {
    var w = readNum('wt');
    el('ewt').hidden = true; el('msg').hidden = true;
    if (!(w >= LIM.wMin && w <= LIM.wMax)) { el('ewt').hidden = false; return; }
    weight = w;
    var c = compute();
    var list = tickets();
    var seq = store('samak_seq_v1') || 0;
    seq += 1;
    store('samak_seq_v1', seq);
    list.unshift({
      ref: 'SMK-26-' + ('000' + seq).slice(-4), clean: clean, weight: weight,
      net: c.net, rate: c.rate, price: c.price, day: today()
    });
    saveTickets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var bench = route !== '#/tickets';
    el('bench').hidden = !bench;
    el('tickets').hidden = bench;
    el('navbench').className = bench ? 'on' : '';
    el('navtickets').className = bench ? '' : 'on';
  }

  function wire() {
    el('cleans').addEventListener('click', function (e) {
      var b = e.target.closest('[data-clean]'); if (!b) return;
      clean = b.getAttribute('data-clean'); el('msg').hidden = true; render();
    });
    el('wt').addEventListener('input', function () {
      var w = readNum('wt');
      if (w >= LIM.wMin && w <= LIM.wMax) weight = w;
      el('msg').hidden = true;
      render();
    });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveTickets(tickets().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderTickets();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('samak.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('samak.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
