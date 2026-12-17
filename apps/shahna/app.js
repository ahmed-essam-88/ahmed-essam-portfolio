(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SHAHNA', sub: 'battery runtime', navRoute: 'Runtime', navTickets: 'Runs', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Battery runtime 01203151804', season: 'Runs SHN-26',
      kicker: 'Battery runtime · sample run',
      h1: 'How long the battery holds',
      lead: 'Give the battery in watt hours, the load it feeds and how far you are willing to run it down. SHAHNA works out the energy you can actually use and how long it lasts, and fills the battery to that depth.',
      sample: 'This is a sample run. The saved runs are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call about a battery.',
      lcap: 'Battery (Wh)', lload: 'Load (W)', ldod: 'You will use it down to (%)',
      go: 'Work out the runtime and save it',
      fusable: 'Usable energy (Wh)', fhours: 'Runtime (hours)', fminutes: 'Runtime (minutes)',
      th2: 'Saved runs', tempty: 'No runs yet. Work one out and it lands here.',
      hRef: 'Ref', hCap: 'Battery', hLoad: 'Load', hDod: 'Used to', hUsable: 'Usable', hHours: 'Hours', hMinutes: 'Minutes', hDay: 'Day',
      ecap: 'Enter a battery from 20 to 2000 Wh.',
      eload: 'Enter a load from 5 to 2000 W.',
      edod: 'Enter a depth from 50 to 100 per cent.',
      saved: 'Run saved.', deleted: 'Run deleted.',
      fnote: 'Sample run: the saved runs are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use SHAHNA (PDF)',
      hoursWord: 'hours', hourOne: 'hour', hourDual: 'hours', minutesWord: 'minutes', wh: 'Wh', w: 'W', pct: '%',
      batteryWord: 'Battery', loadWord: 'load', usableWord: 'usable', toUseWord: 'to use', atWord: 'at', del: 'Delete'
    },
    ar: {
      brand: 'شحنة', sub: 'مدة البطارية', navRoute: 'المدة', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'مدة البطارية 01203151804', season: 'محفوظات SHN-26',
      kicker: 'مدة البطارية · تشغيلة تجريبية',
      h1: 'البطارية تشيل قد إيه',
      lead: 'اكتب سعة البطارية بالوات ساعة، والحمل اللي بتشغّله، وقد إيه مستعد تنزّلها. شحنة بيحسب الطاقة اللي تقدر تستخدمها فعلًا وقد إيه هتقعد، وبيملأ البطارية للمستوى ده.',
      sample: 'دي تشغيلة تجريبية. التشغيلات المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه بخصوص بطارية.',
      lcap: 'البطارية (وات ساعة)', lload: 'الحمل (وات)', ldod: 'هتنزّلها لحد (٪)',
      go: 'احسب المدة واحفظها',
      fusable: 'الطاقة المتاحة (وات ساعة)', fhours: 'المدة (ساعة)', fminutes: 'المدة (دقيقة)',
      th2: 'المحفوظ', tempty: 'مفيش تشغيلات لسه. احسب واحدة وهتلاقيها هنا.',
      hRef: 'الرقم', hCap: 'البطارية', hLoad: 'الحمل', hDod: 'لحد', hUsable: 'المتاح', hHours: 'ساعات', hMinutes: 'دقايق', hDay: 'اليوم',
      ecap: 'اكتب بطارية من ٢٠ لـ ٢٠٠٠ وات ساعة.',
      eload: 'اكتب حمل من ٥ لـ ٢٠٠٠ وات.',
      edod: 'اكتب نسبة استخدام من ٥٠ لـ ١٠٠ في المية.',
      saved: 'التشغيلة اتحفظت.', deleted: 'التشغيلة اتحذفت.',
      fnote: 'تشغيلة تجريبية: التشغيلات المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم شحنة (PDF)',
      hoursWord: 'ساعات', hourOne: 'ساعة', hourDual: 'ساعتين', minutesWord: 'دقيقة', wh: 'وات ساعة', w: 'وات', pct: '٪',
      batteryWord: 'البطارية', loadWord: 'الحمل', usableWord: 'المتاح', toUseWord: 'للاستخدام', atWord: 'على', del: 'حذف'
    }
  };

  var lang = 'en';
  var cap = 500, load = 100, dod = 90;
  var touched = { cap: false, load: false, dod: false };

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
  function fmtHours(hh) {
    if (hh >= 100) return fmtTenths(Math.round(hh / 10));
    return digits((hh / 100).toFixed(2));
  }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function hoursText(hh) {
    var v = hh / 100;
    if (lang === 'ar') {
      if (hh === 100) return t('hourOne') + ' واحدة';
      if (hh === 200) return t('hourDual');
      if (v > 2 && v < 11) return fmtHours(hh) + ' ' + t('hoursWord');
      return fmtHours(hh) + ' ' + t('hourOne');
    }
    return fmtHours(hh) + ' ' + (hh === 100 ? t('hourOne') : t('hoursWord'));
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

  function compute() { return runtime(cap, load, dod); }

  function drawBattery() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, x0 = 26, x1 = 272, top = 40, bot = 112;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var fillW = Math.max(3, Math.round((x1 - x0) * dod / 100));
    var s = '';
    s += '<rect x="' + mx(x0, x1 - x0) + '" y="' + top + '" width="' + (x1 - x0) + '" height="' + (bot - top) + '" rx="6" fill="#FFFFFF" stroke="#1E2A44" stroke-width="3"/>';
    s += '<rect x="' + mx(x1, 14) + '" y="' + (top + 18) + '" width="14" height="' + (bot - top - 36) + '" rx="3" fill="#1E2A44"/>';
    s += '<rect x="' + mx(x0 + 4, fillW) + '" y="' + (top + 4) + '" width="' + fillW + '" height="' + (bot - top - 8) + '" rx="4" fill="#C4643B"/>';
    var i;
    for (i = 1; i < 4; i++) {
      var gx = x0 + (x1 - x0) * i / 4;
      s += '<line x1="' + mx(gx, 0) + '" y1="' + (top + 4) + '" x2="' + mx(gx, 0) + '" y2="' + (bot - 4) + '" stroke="#1E2A44" stroke-width="1" opacity="0.35"/>';
    }
    el('batg').innerHTML = s;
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
    el('lcap').textContent = t('lcap'); el('lload').textContent = t('lload'); el('ldod').textContent = t('ldod');
    el('go').textContent = t('go');
    el('fusable').textContent = t('fusable'); el('fhours').textContent = t('fhours'); el('fminutes').textContent = t('fminutes');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hCap').textContent = t('hCap'); el('hLoad').textContent = t('hLoad');
    el('hDod').textContent = t('hDod'); el('hUsable').textContent = t('hUsable');
    el('hHours').textContent = t('hHours'); el('hMinutes').textContent = t('hMinutes'); el('hDay').textContent = t('hDay');
    el('ecap').textContent = t('ecap'); el('eload').textContent = t('eload'); el('edod').textContent = t('edod');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.cap) el('cap').value = fmtInt(cap);
    if (!touched.load) el('load').value = fmtInt(load);
    if (!touched.dod) el('dod').value = fmtInt(dod);

    el('vusable').textContent = fmtTenths(c.usableTenths);
    el('vhours').textContent = fmtHours(c.hoursHundredths);
    el('vminutes').textContent = fmtInt(c.minutes);

    el('wholine').textContent = hoursText(c.hoursHundredths) + ' ' + t('atWord') + ' ' + fmtInt(load) + ' ' + t('w');
    el('chipline').textContent = t('batteryWord') + ' ' + fmtInt(cap) + ' ' + t('wh') + ' · ' +
      t('loadWord') + ' ' + fmtInt(load) + ' ' + t('w') + ' · ' +
      t('usableWord') + ' ' + fmtTenths(c.usableTenths) + ' ' + t('wh') + ' (' + fmtInt(dod) + t('pct') + ')';

    drawBattery();
    renderRuns();
  }

  function runs() { return store('shahna_runs_v1') || []; }
  function saveRuns(list) { store('shahna_runs_v1', list); }

  function renderRuns() {
    var list = runs();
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
        '<td>' + fmtInt(r.cap) + '</td>' +
        '<td>' + fmtInt(r.load) + '</td>' +
        '<td>' + fmtInt(r.dod) + '</td>' +
        '<td>' + fmtTenths(r.usableTenths) + '</td>' +
        '<td>' + fmtHours(r.hoursHundredths) + '</td>' +
        '<td>' + fmtInt(r.minutes) + '</td>' +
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

  function attempt() {
    var a = readNum('cap'), b = readNum('load'), c1 = readNum('dod');
    el('ecap').hidden = true; el('eload').hidden = true; el('edod').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.capMin && a <= LIM.capMax)) { el('ecap').hidden = false; return; }
    if (!(b >= LIM.loadMin && b <= LIM.loadMax)) { el('eload').hidden = false; return; }
    if (!(c1 >= LIM.dodMin && c1 <= LIM.dodMax)) { el('edod').hidden = false; return; }
    cap = a; load = b; dod = c1;
    var c = compute();
    var list = runs();
    var seq = store('shahna_seq_v1') || 0;
    seq += 1;
    store('shahna_seq_v1', seq);
    list.unshift({
      ref: 'SHN-26-' + ('000' + seq).slice(-4), cap: cap, load: load, dod: dod,
      usableTenths: c.usableTenths, hoursHundredths: c.hoursHundredths, minutes: c.minutes, day: today()
    });
    saveRuns(list);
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
    var a = readNum('cap'), b = readNum('load'), c1 = readNum('dod');
    if (a >= LIM.capMin && a <= LIM.capMax) cap = a;
    if (b >= LIM.loadMin && b <= LIM.loadMax) load = b;
    if (c1 >= LIM.dodMin && c1 <= LIM.dodMax) dod = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('cap').addEventListener('input', function () { touched.cap = true; live(); });
    el('load').addEventListener('input', function () { touched.load = true; live(); });
    el('dod').addEventListener('input', function () { touched.dod = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveRuns(runs().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderRuns();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('shahna.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('shahna.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
