(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'BANZIN', sub: 'fuel cost', navTrip: 'Trip', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Fuel cost 01203151804', season: 'Tickets BNZ-26',
      kicker: 'Fuel cost · sample car',
      h1: 'The gauge shows the fuel, the ticket shows the money',
      lead: 'A car drinks its consumption for every hundred kilometres, so a trip is the distance times that, over a hundred. The litres are what you buy, the cost is the litres at the price a litre, and the cost a kilometre is the cost spread over the trip.',
      sample: 'This is a sample car. The cars, the trips and the tickets are demo records kept in this browser only. No fuel is bought and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lcar: 'Car', lcons: 'Consumption (litres for every hundred km)', ldist: 'Trip (km)', lprice: 'Price a litre (EGP)',
      go: 'Work out the trip and save a ticket',
      flitres: 'Litres', fcost: 'Cost (EGP)', fkm: 'Cost a km (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Work out a trip and it lands here.',
      hRef: 'Ref', hCar: 'Car', hDist: 'Trip', hLitres: 'Litres', hPrice: 'Price a litre', hCost: 'Cost', hKm: 'Cost a km', hDay: 'Day',
      econs: 'Enter a consumption from 4 to 20 litres for every hundred kilometres.',
      edist: 'Enter a distance in whole kilometres, from 1 to 999.',
      eprice: 'Enter a price a litre in whole EGP, from 10 to 30.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample car: the cars, the trips and the tickets are demo records kept in this browser. No fuel is bought and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use BANZIN (PDF)',
      cSmall: 'Small car', cMid: 'Mid car', cBig: 'Big car',
      litre: 'litres', km: 'km', del: 'Delete', per100: 'L/100 km'
    },
    ar: {
      brand: 'بنزين', sub: 'حساب بنزين', navTrip: 'المشوار', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'حساب بنزين 01203151804', season: 'تذاكر BNZ-26',
      kicker: 'حساب بنزين · عربية تجريبية',
      h1: 'العداد بيوري البنزين، والتذكرة بتوري الفلوس',
      lead: 'العربية بتشرب استهلاكها لكل مية كيلومتر، فالمشوار هو المسافة في الاستهلاك على مية. واللترات هي اللي بتشتريها، والتكلفة هي اللترات على سعر اللتر، وتكلفة الكيلومتر هي التكلفة موزّعة على المشوار.',
      sample: 'ده عربية تجريبية. العربيات والمشاوير والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش بنزين بيتشتري ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lcar: 'العربية', lcons: 'الاستهلاك (لتر لكل مية كيلومتر)', ldist: 'المشوار (كم)', lprice: 'سعر اللتر (جنيه)',
      go: 'احسب المشوار واحفظ تذكرة',
      flitres: 'اللترات', fcost: 'التكلفة (جنيه)', fkm: 'تكلفة الكيلومتر (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. احسب مشوار وهتلاقيها هنا.',
      hRef: 'الرقم', hCar: 'العربية', hDist: 'المشوار', hLitres: 'اللترات', hPrice: 'سعر اللتر', hCost: 'التكلفة', hKm: 'تكلفة الكيلومتر', hDay: 'اليوم',
      econs: 'اكتب استهلاك من ٤ لـ ٢٠ لتر لكل مية كيلومتر.',
      edist: 'اكتب مسافة بالكيلومتر الصحيح، من ١ لـ ٩٩٩.',
      eprice: 'اكتب سعر لتر بالجنيه الصحيح، من ١٠ لـ ٣٠.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'عربية تجريبية: العربيات والمشاوير والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش بنزين بيتشتري ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم بنزين (PDF)',
      cSmall: 'عربية صغيرة', cMid: 'عربية وسط', cBig: 'عربية كبيرة',
      litre: 'لتر', km: 'كم', del: 'حذف', per100: 'لتر لكل ١٠٠ كم'
    }
  };

  var lang = 'en';
  var carId = 'mid', consTenths = 74, dist = 120, price = 14;
  var touched = { cons: false, dist: false, price: false };

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure goes through these, so the Arabic view never shows a Latin digit, never carries a thousands separator, and uses the raised Arabic decimal separator */
  var AR_D = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function digits(s) {
    if (lang !== 'ar') return s;
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      out += (c >= '0' && c <= '9') ? AR_D[+c] : c;
    }
    return out;
  }
  function fmtInt(n) { return digits(String(n)); }
  function fmt1(tenths) { return digits(Math.floor(tenths / 10) + '.' + (tenths % 10)).replace('.', lang === 'ar' ? '٫' : '.'); }
  function fmt2(cents) { return digits(Math.floor(cents / 100) + '.' + ('0' + (cents % 100)).slice(-2)).replace('.', lang === 'ar' ? '٫' : '.'); }
  function carName(id) {
    if (id === 'small') return t('cSmall');
    if (id === 'big') return t('cBig');
    return t('cMid');
  }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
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

  function compute() { return trip(carId, consTenths, dist, price); }

  function drawGauge() {
    var c = compute();
    var cx = 150, cy = 132, r = 108;
    var s = '';
    var share = Math.max(0.02, Math.min(1, c.share));
    function pt(frac, rad) {
      var a = Math.PI * (1 - frac);
      return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)];
    }
    function arcPath(frac, rad) {
      var steps = Math.max(2, Math.round(frac * 60));
      var d = '';
      for (var i = 0; i <= steps; i++) {
        var q = pt(frac * i / steps, rad);
        d += (i ? ' L ' : 'M ') + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
      }
      return d;
    }
    s += '<path d="' + arcPath(1, r) + '" fill="none" stroke="#2E373E" stroke-width="14" stroke-linecap="round"/>';
    s += '<path d="' + arcPath(share, r) + '" fill="none" stroke="#F2A33C" stroke-width="14" stroke-linecap="round"/>';
    for (var i = 0; i <= 8; i++) {
      var a1 = pt(i / 8, r - 20), a2 = pt(i / 8, r - 12);
      s += '<line x1="' + a1[0].toFixed(1) + '" y1="' + a1[1].toFixed(1) + '" x2="' + a2[0].toFixed(1) + '" y2="' + a2[1].toFixed(1) + '" stroke="#8B9AA3" stroke-width="2"/>';
    }
    var n = pt(share, r - 26);
    s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + n[0].toFixed(1) + '" y2="' + n[1].toFixed(1) + '" stroke="#F7F7F5" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#F7F7F5"/>';
    el('gaugeg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navtrip').textContent = t('navTrip');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lcar').textContent = t('lcar');
    el('lcons').textContent = t('lcons');
    el('ldist').textContent = t('ldist');
    el('lprice').textContent = t('lprice');
    el('go').textContent = t('go');
    el('flitres').textContent = t('flitres');
    el('fcost').textContent = t('fcost');
    el('fkm').textContent = t('fkm');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hCar').textContent = t('hCar');
    el('hDist').textContent = t('hDist'); el('hLitres').textContent = t('hLitres');
    el('hPrice').textContent = t('hPrice'); el('hCost').textContent = t('hCost');
    el('hKm').textContent = t('hKm'); el('hDay').textContent = t('hDay');
    el('econs').textContent = t('econs');
    el('edist').textContent = t('edist');
    el('eprice').textContent = t('eprice');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var s = '';
    for (var i = 0; i < CARS.length; i++) {
      var cr = CARS[i];
      s += '<button type="button" data-car="' + cr.id + '" class="' + (carId === cr.id ? 'on' : '') + '">' + carName(cr.id) + ' · ' + fmt1(Math.round(cr.cons * 10)) + '</button>';
    }
    el('cars').innerHTML = s;

    if (!touched.cons) el('cons').value = fmt1(consTenths);
    if (!touched.dist) el('dist').value = fmtInt(dist);
    if (!touched.price) el('price').value = fmtInt(price);

    el('vlitres').textContent = fmt1(c.tenths);
    el('vcost').textContent = fmtInt(c.cost);
    el('vkm').textContent = fmt2(Math.round(c.perKm * 100));
    el('chipline').textContent = carName(carId) + ' · ' + fmt1(consTenths) + ' ' + t('per100') + ' · ' + fmtInt(dist) + ' ' + t('km');
    drawGauge();
    renderTickets();
  }

  function tickets() { return store('banzin_tickets_v1') || []; }
  function saveTickets(list) { store('banzin_tickets_v1', list); }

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
        '<td>' + carName(r.car) + '</td>' +
        '<td class="num">' + fmtInt(r.dist) + '</td>' +
        '<td class="num">' + fmt1(r.tenths) + '</td>' +
        '<td class="num">' + fmtInt(r.price) + '</td>' +
        '<td class="num">' + fmtInt(r.cost) + '</td>' +
        '<td class="num">' + fmt2(Math.round(r.perKm * 100)) + '</td>' +
        '<td>' + dayString(r.day) + '</td>' +
        '<td><button type="button" data-del="' + r.ref + '">' + t('del') + '</button></td>' +
        '</tr>';
    }
    tb.innerHTML = s;
  }

  function showMsg(text) { var m = el('msg'); m.textContent = text; m.hidden = false; }

  function readNum(id, allowDecimal) {
    var v = el(id).value.replace(/[٠-٩]/g, function (ch) { return String(AR_D.indexOf(ch)); }).replace(/٫/g, '.').replace(/[^\d.]/g, '');
    if (allowDecimal) {
      var parts = v.split('.');
      if (parts.length > 2) v = parts[0] + '.' + parts[1];
      return v === '' || v === '.' ? NaN : parseFloat(v);
    }
    v = v.replace(/\./g, '');
    return v === '' ? NaN : parseInt(v, 10);
  }

  function attempt() {
    var cn = readNum('cons', true), ds = readNum('dist', false), pr = readNum('price', false);
    el('econs').hidden = true; el('edist').hidden = true; el('eprice').hidden = true; el('msg').hidden = true;
    if (!(cn >= LIM.consMin && cn <= LIM.consMax)) { el('econs').hidden = false; return; }
    if (!(ds >= LIM.distMin && ds <= LIM.distMax)) { el('edist').hidden = false; return; }
    if (!(pr >= LIM.priceMin && pr <= LIM.priceMax)) { el('eprice').hidden = false; return; }
    consTenths = Math.round(cn * 10); dist = ds; price = pr;
    var c = compute();
    var list = tickets();
    var seq = store('banzin_seq_v1') || 0;
    seq += 1;
    store('banzin_seq_v1', seq);
    list.unshift({
      ref: 'BNZ-26-' + ('000' + seq).slice(-4), car: carId, cons: c.cons, dist: dist,
      tenths: c.tenths, price: price, cost: c.cost, perKm: c.perKm, day: today()
    });
    saveTickets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var tripView = route !== '#/tickets';
    el('trip').hidden = !tripView;
    el('tickets').hidden = tripView;
    el('navtrip').className = tripView ? 'on' : '';
    el('navtickets').className = tripView ? '' : 'on';
  }

  function wire() {
    el('cars').addEventListener('click', function (e) {
      var b = e.target.closest('[data-car]'); if (!b) return;
      carId = b.getAttribute('data-car');
      consTenths = Math.round(carById(carId).cons * 10);
      touched.cons = false;
      el('msg').hidden = true;
      render();
    });
    function live() {
      var cn = readNum('cons', true), ds = readNum('dist', false), pr = readNum('price', false);
      if (cn >= LIM.consMin && cn <= LIM.consMax) consTenths = Math.round(cn * 10);
      if (ds >= LIM.distMin && ds <= LIM.distMax) dist = ds;
      if (pr >= LIM.priceMin && pr <= LIM.priceMax) price = pr;
      el('msg').hidden = true;
      render();
    }
    el('cons').addEventListener('input', function () { touched.cons = true; live(); });
    el('dist').addEventListener('input', function () { touched.dist = true; live(); });
    el('price').addEventListener('input', function () { touched.price = true; live(); });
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
      store('banzin.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('banzin.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
