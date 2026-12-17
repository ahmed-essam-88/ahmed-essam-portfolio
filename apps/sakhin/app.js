(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SAKHIN', sub: 'heat time', navRoute: 'Heat', navTickets: 'Tanks', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Heat time 01203151804', season: 'Tanks SKH-26',
      kicker: 'Heat time · sample tank',
      h1: 'How long the water takes',
      lead: 'Give the litres in the tank, the rise in temperature and the element in kilowatts. SAKHIN works out the energy the water needs and how long the element takes to put it in, and draws the tank with its element.',
      sample: 'This is a sample tank. The saved tanks are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a plumber on.',
      llitres: 'Tank (litres)', lrise: 'Heat rise (kelvin)', lkw: 'Element (kW)',
      go: 'Work out the heat time and save it',
      fkwh: 'Energy (kWh)', fmin: 'Time (minutes)', fhours: 'Time (hours)',
      th2: 'Saved tanks', tempty: 'No tanks yet. Work one out and it lands here.',
      hRef: 'Ref', hLitres: 'Tank', hRise: 'Rise', hKw: 'Element', hKwh: 'Energy', hMin: 'Minutes', hHours: 'Hours', hDay: 'Day',
      elitres: 'Enter a tank from 30 to 500 litres.',
      erise: 'Enter a rise from 10 to 70 kelvin.',
      ekw: 'Enter an element from 1 to 9 kW.',
      saved: 'Tank saved.', deleted: 'Tank deleted.',
      fnote: 'Sample tank: the saved tanks are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use SAKHIN (PDF)',
      litreWord: 'litres', litreOne: 'litre', litreDual: 'litres', kelvin: 'K', kw: 'kW', kwh: 'kWh',
      minutesWord: 'minutes', hoursWord: 'hours', hourOne: 'hour', tankWord: 'Tank', riseWord: 'rise',
      elementWord: 'element', atWord: 'at', del: 'Delete'
    },
    ar: {
      brand: 'سخّن', sub: 'وقت التسخين', navRoute: 'التسخين', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'وقت التسخين 01203151804', season: 'محفوظات SKH-26',
      kicker: 'وقت التسخين · تانك تجريبي',
      h1: 'المية بتاخد وقت قد إيه',
      lead: 'اكتب لترات التانك، وفرق الحرارة، وقدرة السخّان بالكيلووات. سخّن بيحسب الطاقة اللي المية محتاجاها وقد إيه السخّان ياخد عشان يحطها، وبيرسم التانك بسخّانه.',
      sample: 'ده تانك تجريبي. التانكات المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على سبّاك.',
      llitres: 'التانك (لتر)', lrise: 'فرق الحرارة (كلفن)', lkw: 'السخّان (كيلووات)',
      go: 'احسب وقت التسخين واحفظه',
      fkwh: 'الطاقة (كيلووات ساعة)', fmin: 'الوقت (دقيقة)', fhours: 'الوقت (ساعة)',
      th2: 'المحفوظ', tempty: 'مفيش تانكات لسه. احسب واحد وهتلاقيه هنا.',
      hRef: 'الرقم', hLitres: 'التانك', hRise: 'الفرق', hKw: 'السخّان', hKwh: 'الطاقة', hMin: 'دقايق', hHours: 'ساعات', hDay: 'اليوم',
      elitres: 'اكتب تانك من ٣٠ لـ ٥٠٠ لتر.',
      erise: 'اكتب فرق حرارة من ١٠ لـ ٧٠ كلفن.',
      ekw: 'اكتب سخّان من ١ لـ ٩ كيلووات.',
      saved: 'التانك اتحفظ.', deleted: 'التانك اتحذف.',
      fnote: 'تانك تجريبي: التانكات المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم سخّن (PDF)',
      litreWord: 'لتر', litreOne: 'لتر', litreDual: 'لترين', kelvin: 'كلفن', kw: 'كيلووات', kwh: 'كيلووات ساعة',
      minutesWord: 'دقيقة', hoursWord: 'ساعة', hourOne: 'ساعة', tankWord: 'التانك', riseWord: 'الفرق',
      elementWord: 'السخّان', atWord: 'على', del: 'حذف'
    }
  };

  var lang = 'en';
  var litres = 100, rise = 40, kwTenths = 20;
  var touched = { litres: false, rise: false, kw: false };

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure goes through these, so the Arabic view never shows a Latin digit and no figure carries a thousands separator */
  var AR_D = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function digits(s) {
    if (lang !== 'ar') return s;
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c >= '0' && c <= '9') out += AR_D[+c];
      else if (c === '.') out += '٫';
      else out += c;
    }
    return out;
  }
  function fmtInt(n) { return digits(String(n)); }
  function fmtTenths(h) {
    var whole = Math.floor(h / 10), frac = h - whole * 10;
    return digits(frac === 0 ? String(whole) : whole + '.' + frac);
  }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function litresText(n) {
    if (lang === 'ar') {
      if (n === 1) return t('litreOne') + ' واحد';
      if (n === 2) return t('litreDual');
      if (n <= 10) return fmtInt(n) + ' ' + t('litreWord');
      return fmtInt(n) + ' ' + t('litreOne');
    }
    return fmtInt(n) + ' ' + (n === 1 ? t('litreOne') : t('litreWord'));
  }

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

  function compute() { return heat(litres, rise, kwTenths); }

  function drawTank() {
    var rtl = lang === 'ar';
    var W = 320;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var x0 = 96, x1 = 216, top = 22, bot = 146;
    var s = '';
    s += '<rect x="' + mx(x0, x1 - x0) + '" y="' + top + '" width="' + (x1 - x0) + '" height="' + (bot - top) + '" rx="6" fill="#FFFDFB" stroke="#1F3B32" stroke-width="3"/>';
    s += '<rect x="' + mx(x0 + 4, x1 - x0 - 8) + '" y="' + (top + 30) + '" width="' + (x1 - x0 - 8) + '" height="' + (bot - top - 34) + '" rx="4" fill="#F2C9A8"/>';
    var zx = x0 + 16, zpts = [], zi;
    for (zi = 0; zi < 7; zi++) {
      zpts.push(mx(zx + zi * 12, 0) + ',' + ((zi % 2 === 0) ? (bot - 14) : (bot - 26)));
    }
    s += '<polyline points="' + zpts.join(' ') + '" fill="none" stroke="#D8622E" stroke-width="3" stroke-linejoin="round"/>';
    s += '<line x1="' + mx(160, 0) + '" y1="' + top + '" x2="' + mx(160, 0) + '" y2="' + (top - 12) + '" stroke="#1F3B32" stroke-width="3"/>';
    var barX = rtl ? 44 : 250;
    s += '<rect x="' + mx(barX, 20) + '" y="' + top + '" width="20" height="' + (bot - top) + '" rx="8" fill="#F2DEC8" stroke="#7B4B6E" stroke-width="2"/>';
    var fh = Math.round((bot - top - 6) * rise / 70);
    s += '<rect x="' + mx(barX + 3, 14) + '" y="' + (bot - 3 - fh) + '" width="14" height="' + fh + '" rx="6" fill="#D8622E"/>';
    el('tankg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navroute').textContent = t('navRoute');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('llitres').textContent = t('llitres'); el('lrise').textContent = t('lrise'); el('lkw').textContent = t('lkw');
    el('go').textContent = t('go');
    el('fkwh').textContent = t('fkwh'); el('fmin').textContent = t('fmin'); el('fhours').textContent = t('fhours');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hLitres').textContent = t('hLitres'); el('hRise').textContent = t('hRise');
    el('hKw').textContent = t('hKw'); el('hKwh').textContent = t('hKwh');
    el('hMin').textContent = t('hMin'); el('hHours').textContent = t('hHours'); el('hDay').textContent = t('hDay');
    el('elitres').textContent = t('elitres'); el('erise').textContent = t('erise'); el('ekw').textContent = t('ekw');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.litres) el('litres').value = fmtInt(litres);
    if (!touched.rise) el('rise').value = fmtInt(rise);
    if (!touched.kw) el('kw').value = fmtTenths(kwTenths);

    el('vkwh').textContent = fmtTenths(c.kwhTenths);
    el('vmin').textContent = fmtInt(c.minutes);
    el('vhours').textContent = fmtTenths(c.hoursTenths);

    el('wholine').textContent = litresText(litres) + ' · ' + fmtInt(rise) + ' ' + t('kelvin') + ' · ' + fmtTenths(kwTenths) + ' ' + t('kw');
    el('chipline').textContent = t('tankWord') + ' ' + fmtInt(litres) + ' ' + t('litreWord') + ' · ' +
      t('riseWord') + ' ' + fmtInt(rise) + ' ' + t('kelvin') + ' · ' +
      t('elementWord') + ' ' + fmtTenths(kwTenths) + ' ' + t('kw') + ' · ' +
      fmtInt(c.minutes) + ' ' + t('minutesWord');

    drawTank();
    renderTanks();
  }

  function tanks() { return store('sakhin_tanks_v1') || []; }
  function saveTanks(list) { store('sakhin_tanks_v1', list); }

  function renderTanks() {
    var list = tanks();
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
        '<td><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td>' + fmtInt(r.litres) + '</td>' +
        '<td>' + fmtInt(r.rise) + '</td>' +
        '<td>' + fmtTenths(r.kwTenths) + '</td>' +
        '<td>' + fmtTenths(r.kwhTenths) + '</td>' +
        '<td>' + fmtInt(r.minutes) + '</td>' +
        '<td>' + fmtTenths(r.hoursTenths) + '</td>' +
        '<td>' + dayString(r.day) + '</td>' +
        '<td><button type="button" data-del="' + r.ref + '">' + t('del') + '</button></td>' +
        '</tr>';
    }
    tb.innerHTML = s;
  }

  function showMsg(text) { var m = el('msg'); m.textContent = text; m.hidden = false; }

  function readNum(id) {
    var v = el(id).value.replace(/[٠-٩]/g, function (ch) { return String(AR_D.indexOf(ch)); }).replace(/[^\d]/g, '');
    return v === '' ? NaN : parseInt(v, 10);
  }
  function readTenths(id) {
    var s = String(el(id).value).replace(/[٠-٩]/g, function (ch) { return String(AR_D.indexOf(ch)); })
      .replace(/٫/g, '.').replace(/,/g, '.').replace(/[^\d.]/g, '');
    var first = s.indexOf('.');
    if (first >= 0) s = s.slice(0, first + 1) + s.slice(first + 1).replace(/\./g, '');
    if (s === '' || s === '.') return NaN;
    var f = parseFloat(s);
    return isNaN(f) ? NaN : Math.round(f * 10);
  }

  function attempt() {
    var a = readNum('litres'), b = readNum('rise'), c1 = readTenths('kw');
    el('elitres').hidden = true; el('erise').hidden = true; el('ekw').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.litresMin && a <= LIM.litresMax)) { el('elitres').hidden = false; return; }
    if (!(b >= LIM.riseMin && b <= LIM.riseMax)) { el('erise').hidden = false; return; }
    if (!(c1 >= LIM.kwMin && c1 <= LIM.kwMax)) { el('ekw').hidden = false; return; }
    litres = a; rise = b; kwTenths = c1;
    var c = compute();
    var list = tanks();
    var seq = store('sakhin_seq_v1') || 0;
    seq += 1;
    store('sakhin_seq_v1', seq);
    list.unshift({
      ref: 'SKH-26-' + ('000' + seq).slice(-4), litres: litres, rise: rise, kwTenths: kwTenths,
      kwhTenths: c.kwhTenths, minutes: c.minutes, hoursTenths: c.hoursTenths, day: today()
    });
    saveTanks(list);
    showMsg(t('saved'));
    render();
  }

  function go(routeName) {
    var routeView = routeName !== '#/tickets';
    el('routeview').hidden = !routeView;
    el('tickets').hidden = routeView;
    el('navroute').className = routeView ? 'on' : '';
    el('navtickets').className = routeView ? '' : 'on';
  }

  function live() {
    var a = readNum('litres'), b = readNum('rise'), c1 = readTenths('kw');
    if (a >= LIM.litresMin && a <= LIM.litresMax) litres = a;
    if (b >= LIM.riseMin && b <= LIM.riseMax) rise = b;
    if (c1 >= LIM.kwMin && c1 <= LIM.kwMax) kwTenths = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('litres').addEventListener('input', function () { touched.litres = true; live(); });
    el('rise').addEventListener('input', function () { touched.rise = true; live(); });
    el('kw').addEventListener('input', function () { touched.kw = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveTanks(tanks().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderTanks();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('sakhin.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('sakhin.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
