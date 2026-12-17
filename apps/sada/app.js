(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SADA', sub: 'delay line', navRoute: 'Delay', navTickets: 'Setups', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Delay line 01203151804', season: 'Setups SDA-26',
      kicker: 'Delay line · sample room',
      h1: 'How late the sound arrives',
      lead: 'Give the distance from the speaker to the listener and the air temperature. SADA works out the speed of sound, how many milliseconds the sound takes to cross the room and how many samples that is at 48 kHz, and draws the room with the wave reaching the listener.',
      sample: 'This is a sample room. The saved setups are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a sound engineer on.',
      ldist: 'Distance (metres)', ltemp: 'Air temperature (C)',
      go: 'Work out the delay and save it',
      fspeed: 'Speed of sound (m/s)', fms: 'Delay (ms)', fsamples: 'Delay (samples at 48 kHz)',
      th2: 'Saved setups', tempty: 'No setups yet. Work one out and it lands here.',
      hRef: 'Ref', hDist: 'Distance', hTemp: 'Temp', hSpeed: 'Speed', hMs: 'Delay', hSamples: 'Samples', hDay: 'Day',
      edist: 'Enter a distance from 0.5 to 30 metres.',
      etemp: 'Enter a temperature from 0 to 40 C.',
      saved: 'Setup saved.', deleted: 'Setup deleted.',
      fnote: 'Sample room: the saved setups are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use SADA (PDF)',
      metreWord: 'metres', metreOne: 'metre', atWord: 'at', cWord: 'C', msWord: 'ms', samplesWord: 'samples',
      distanceWord: 'Distance', tempWord: 'temperature', speedWord: 'Speed', del: 'Delete'
    },
    ar: {
      brand: 'صدى', sub: 'خط التأخير', navRoute: 'التأخير', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'خط التأخير 01203151804', season: 'محفوظات SDA-26',
      kicker: 'خط التأخير · اوضة تجريبية',
      h1: 'الصوت بيوصل متأخر قد إيه',
      lead: 'اكتب المسافة من السماعة للمستمع وحرارة الهوا. صدى بيحسب سرعة الصوت، وكام ملي ثانية الصوت بياخدها عشان يقطع الاوضة، وكام عيّنة ده على ٤٨ كيلوهرتز، وبيرسم الاوضة والموجة بتوصل للمستمع.',
      sample: 'دي اوضة تجريبية. الضبطات المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على مهندس صوت.',
      ldist: 'المسافة (متر)', ltemp: 'حرارة الهوا (مئوية)',
      go: 'احسب التأخير واحفظه',
      fspeed: 'سرعة الصوت (م/ث)', fms: 'التأخير (ملي ثانية)', fsamples: 'التأخير (عيّنة على ٤٨ كيلوهرتز)',
      th2: 'المحفوظ', tempty: 'مفيش ضبطات لسه. احسب واحدة وهتلاقيها هنا.',
      hRef: 'الرقم', hDist: 'المسافة', hTemp: 'الحرارة', hSpeed: 'السرعة', hMs: 'التأخير', hSamples: 'العيّنات', hDay: 'اليوم',
      edist: 'اكتب مسافة من ٠٫٥ لـ ٣٠ متر.',
      etemp: 'اكتب حرارة من ٠ لـ ٤٠ مئوية.',
      saved: 'الضبطة اتحفظت.', deleted: 'الضبطة اتحذفت.',
      fnote: 'اوضة تجريبية: الضبطات المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم صدى (PDF)',
      metreWord: 'متر', metreOne: 'متر', atWord: 'على', cWord: 'مئوية', msWord: 'ملي ثانية', samplesWord: 'عيّنة',
      distanceWord: 'المسافة', tempWord: 'الحرارة', speedWord: 'السرعة', del: 'حذف'
    }
  };

  var lang = 'en';
  var distTenths = 100, temp = 20;
  var touched = { dist: false, temp: false };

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
  function metresText(h) { return fmtTenths(h) + ' ' + t('metreWord'); }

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

  function compute() { return delay(distTenths, temp); }

  function drawRoom() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, sx = 46, lx = 268, base = 116;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var s = '';
    s += '<rect x="' + mx(sx - 14, 28) + '" y="56" width="28" height="60" rx="3" fill="#241B3A"/>';
    s += '<circle cx="' + mx(sx, 0) + '" cy="70" r="5" fill="#35B8C0"/>';
    s += '<circle cx="' + mx(sx, 0) + '" cy="100" r="5" fill="#35B8C0"/>';
    var i, r;
    for (i = 0; i < 4; i++) {
      r = 16 + i * 16;
      s += '<path d="M ' + mx(sx + r * 0.7, 0).toFixed(1) + ' ' + (86 - r * 0.7).toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 ' + (rtl ? 1 : 0) + ' ' + mx(sx + r * 0.7, 0).toFixed(1) + ' ' + (86 + r * 0.7).toFixed(1) + '" fill="none" stroke="#6B4BE0" stroke-width="1.5" opacity="' + (0.7 - i * 0.14).toFixed(2) + '"/>';
    }
    s += '<line x1="' + mx(sx, 0) + '" y1="' + (base + 6) + '" x2="' + mx(lx, 0) + '" y2="' + (base + 6) + '" stroke="#8B87A0" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s += '<circle cx="' + mx(lx, 0) + '" cy="86" r="9" fill="none" stroke="#241B3A" stroke-width="2.5"/>';
    s += '<circle cx="' + mx(lx, 0) + '" cy="86" r="3" fill="#241B3A"/>';
    el('roomg').innerHTML = s;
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
    el('ldist').textContent = t('ldist'); el('ltemp').textContent = t('ltemp');
    el('go').textContent = t('go');
    el('fspeed').textContent = t('fspeed'); el('fms').textContent = t('fms'); el('fsamples').textContent = t('fsamples');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hDist').textContent = t('hDist'); el('hTemp').textContent = t('hTemp');
    el('hSpeed').textContent = t('hSpeed'); el('hMs').textContent = t('hMs'); el('hSamples').textContent = t('hSamples'); el('hDay').textContent = t('hDay');
    el('edist').textContent = t('edist'); el('etemp').textContent = t('etemp');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.dist) el('dist').value = fmtTenths(distTenths);
    if (!touched.temp) el('temp').value = fmtInt(temp);

    el('vspeed').textContent = fmtTenths(c.speedTenths);
    el('vms').textContent = fmtTenths(c.msTenths);
    el('vsamples').textContent = fmtInt(c.samples);

    el('wholine').textContent = metresText(distTenths) + ' ' + t('atWord') + ' ' + fmtInt(temp) + ' ' + t('cWord');
    el('chipline').textContent = t('distanceWord') + ' ' + fmtTenths(distTenths) + ' ' + t('metreWord') + ' · ' +
      t('tempWord') + ' ' + fmtInt(temp) + ' ' + t('cWord') + ' · ' +
      fmtTenths(c.msTenths) + ' ' + t('msWord') + ' · ' +
      fmtInt(c.samples) + ' ' + t('samplesWord');

    drawRoom();
    renderSetups();
  }

  function setups() { return store('sada_setups_v1') || []; }
  function saveSetups(list) { store('sada_setups_v1', list); }

  function renderSetups() {
    var list = setups();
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
        '<td>' + fmtTenths(r.distTenths) + '</td>' +
        '<td>' + fmtInt(r.temp) + '</td>' +
        '<td>' + fmtTenths(r.speedTenths) + '</td>' +
        '<td>' + fmtTenths(r.msTenths) + '</td>' +
        '<td>' + fmtInt(r.samples) + '</td>' +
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
    var a = readTenths('dist'), b = readNum('temp');
    el('edist').hidden = true; el('etemp').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.distMin && a <= LIM.distMax)) { el('edist').hidden = false; return; }
    if (!(b >= LIM.tempMin && b <= LIM.tempMax)) { el('etemp').hidden = false; return; }
    distTenths = a; temp = b;
    var c = compute();
    var list = setups();
    var seq = store('sada_seq_v1') || 0;
    seq += 1;
    store('sada_seq_v1', seq);
    list.unshift({
      ref: 'SDA-26-' + ('000' + seq).slice(-4), distTenths: distTenths, temp: temp,
      speedTenths: c.speedTenths, msTenths: c.msTenths, samples: c.samples, day: today()
    });
    saveSetups(list);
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
    var a = readTenths('dist'), b = readNum('temp');
    if (a >= LIM.distMin && a <= LIM.distMax) distTenths = a;
    if (b >= LIM.tempMin && b <= LIM.tempMax) temp = b;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('dist').addEventListener('input', function () { touched.dist = true; live(); });
    el('temp').addEventListener('input', function () { touched.temp = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveSetups(setups().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderSetups();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('sada.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('sada.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
