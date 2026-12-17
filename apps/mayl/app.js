(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'MAYL', sub: 'slope rule', navRoute: 'Slope', navTickets: 'Slopes', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Slope rule 01203151804', season: 'Slopes MYL-26',
      kicker: 'Slope rule · sample slope',
      h1: 'How steep is it',
      lead: 'Give the rise and the run of a slope and MAYL works out the grade in percent, the angle in degrees and the length of the ramp itself. The triangle is drawn to scale with the angle marked.',
      sample: 'This is a sample slope. The saved slopes are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a surveyor on.',
      lrise: 'Rise (cm)', lrun: 'Run (cm)',
      go: 'Work out the slope and save it',
      fgrade: 'Grade (%)', fdeg: 'Angle (degrees)', flen: 'Ramp length (cm)',
      th2: 'Saved slopes', tempty: 'No slopes yet. Work one out and it lands here.',
      hRef: 'Ref', hRise: 'Rise', hRun: 'Run', hGrade: 'Grade', hDeg: 'Angle', hLen: 'Ramp', hDay: 'Day',
      erise: 'Enter a rise from 3 to 200 cm.',
      erun: 'Enter a run from 20 to 300 cm.',
      saved: 'Slope saved.', deleted: 'Slope deleted.',
      fnote: 'Sample slope: the saved slopes are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use MAYL (PDF)',
      riseWord: 'Rise', runWord: 'run', gradeWord: 'Grade', degWord: 'angle', degUnit: 'degrees', lenWord: 'ramp', cm: 'cm', deg: 'degrees',
      atWord: 'over', del: 'Delete'
    },
    ar: {
      brand: 'ميل', sub: 'حساب الميل', navRoute: 'الميل', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'حساب الميل 01203151804', season: 'محفوظات MYL-26',
      kicker: 'حساب الميل · ميل تجريبي',
      h1: 'الميل حاد قد إيه',
      lead: 'اكتب ارتفاع الميل ومسافته الأفقية، وميل بيحسب النسبة في المية والزاوية بالدرجات وطول المنحدر نفسه. والمثلث بيترسم بمقياسه والزاوية متعلّم عليها.',
      sample: 'ده ميل تجريبي. الأميال المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على مساح.',
      lrise: 'الارتفاع (سم)', lrun: 'المسافة الأفقية (سم)',
      go: 'احسب الميل واحفظه',
      fgrade: 'النسبة (%)', fdeg: 'الزاوية (درجة)', flen: 'طول المنحدر (سم)',
      th2: 'المحفوظ', tempty: 'مفيش أميال لسه. احسب ميل وهتلاقيه هنا.',
      hRef: 'الرقم', hRise: 'الارتفاع', hRun: 'المسافة', hGrade: 'النسبة', hDeg: 'الزاوية', hLen: 'المنحدر', hDay: 'اليوم',
      erise: 'اكتب ارتفاع من ٣ لـ ٢٠٠ سم.',
      erun: 'اكتب مسافة أفقية من ٢٠ لـ ٣٠٠ سم.',
      saved: 'الميل اتحفظ.', deleted: 'الميل اتحذف.',
      fnote: 'ميل تجريبي: الأميال المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم ميل (PDF)',
      riseWord: 'الارتفاع', runWord: 'المسافة', gradeWord: 'النسبة', degWord: 'الزاوية', degUnit: 'درجة', lenWord: 'الطول', cm: 'سم', deg: 'درجة',
      atWord: 'على', del: 'حذف'
    }
  };

  var lang = 'en';
  var rise = 50, run = 100;
  var touched = { rise: false, run: false };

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

  function compute() { return slope(rise, run); }

  function drawSlope() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, x0 = 20, y0 = 122, boxW = 250, boxH = 92;
    var sc = Math.min(boxW / run, boxH / rise);
    var baseLen = run * sc, riseLen = rise * sc;
    function mx(x) { return rtl ? W - x : x; }
    var x1 = x0 + baseLen, y1 = y0 - riseLen;
    var r = 26;
    var theta = Math.atan2(riseLen, baseLen);
    var ax0 = x0 + r, ay0 = y0;
    var ax1 = x0 + r * Math.cos(theta), ay1 = y0 - r * Math.sin(theta);
    var s = '';
    s += '<line x1="' + mx(x0) + '" y1="' + y0 + '" x2="' + mx(x1) + '" y2="' + y0 + '" stroke="#22262B" stroke-width="2.5"/>';
    s += '<line x1="' + mx(x1) + '" y1="' + y0 + '" x2="' + mx(x1) + '" y2="' + y1 + '" stroke="#22262B" stroke-width="2.5"/>';
    s += '<line x1="' + mx(x0) + '" y1="' + y0 + '" x2="' + mx(x1) + '" y2="' + y1 + '" stroke="#C0362C" stroke-width="3"/>';
    s += '<path d="M ' + mx(ax0) + ' ' + ay0 + ' A ' + r + ' ' + r + ' 0 0 ' + (rtl ? 1 : 0) + ' ' + mx(ax1).toFixed(1) + ' ' + ay1.toFixed(1) + '" fill="none" stroke="#C9A227" stroke-width="2.5"/>';
    s += '<circle cx="' + mx(x0) + '" cy="' + y0 + '" r="3" fill="#C0362C"/>';
    s += '<circle cx="' + mx(x1) + '" cy="' + y0 + '" r="3" fill="#C0362C"/>';
    s += '<circle cx="' + mx(x1) + '" cy="' + y1 + '" r="3" fill="#C0362C"/>';
    el('slopeg').innerHTML = s;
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
    el('lrise').textContent = t('lrise'); el('lrun').textContent = t('lrun');
    el('go').textContent = t('go');
    el('fgrade').textContent = t('fgrade'); el('fdeg').textContent = t('fdeg'); el('flen').textContent = t('flen');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hRise').textContent = t('hRise'); el('hRun').textContent = t('hRun');
    el('hGrade').textContent = t('hGrade'); el('hDeg').textContent = t('hDeg'); el('hLen').textContent = t('hLen'); el('hDay').textContent = t('hDay');
    el('erise').textContent = t('erise'); el('erun').textContent = t('erun');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.rise) el('rise').value = fmtInt(rise);
    if (!touched.run) el('run').value = fmtInt(run);

    el('vgrade').textContent = fmtTenths(c.gradeTenths);
    el('vdeg').textContent = fmtTenths(c.degTenths);
    el('vlen').textContent = fmtTenths(c.lengthTenths);

    el('wholine').textContent = t('riseWord') + ' ' + fmtInt(rise) + ' ' + t('cm') + ' ' + t('atWord') + ' ' + t('runWord') + ' ' + fmtInt(run) + ' ' + t('cm');
    el('chipline').textContent = t('gradeWord') + ' ' + fmtTenths(c.gradeTenths) + '% · ' +
      t('degWord') + ' ' + fmtTenths(c.degTenths) + ' ' + t('degUnit') + ' · ' +
      t('lenWord') + ' ' + fmtTenths(c.lengthTenths) + ' ' + t('cm');

    drawSlope();
    renderSlopes();
  }

  function slopes() { return store('mayl_slopes_v1') || []; }
  function saveSlopes(list) { store('mayl_slopes_v1', list); }

  function renderSlopes() {
    var list = slopes();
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
        '<td>' + fmtInt(r.rise) + '</td>' +
        '<td>' + fmtInt(r.run) + '</td>' +
        '<td>' + fmtTenths(r.gradeTenths) + '</td>' +
        '<td>' + fmtTenths(r.degTenths) + '</td>' +
        '<td>' + fmtTenths(r.lengthTenths) + '</td>' +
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
    var a = readNum('rise'), b = readNum('run');
    el('erise').hidden = true; el('erun').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.riseMin && a <= LIM.riseMax)) { el('erise').hidden = false; return; }
    if (!(b >= LIM.runMin && b <= LIM.runMax)) { el('erun').hidden = false; return; }
    rise = a; run = b;
    var c = compute();
    var list = slopes();
    var seq = store('mayl_seq_v1') || 0;
    seq += 1;
    store('mayl_seq_v1', seq);
    list.unshift({
      ref: 'MYL-26-' + ('000' + seq).slice(-4), rise: rise, run: run,
      gradeTenths: c.gradeTenths, degTenths: c.degTenths, lengthTenths: c.lengthTenths, day: today()
    });
    saveSlopes(list);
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
    var a = readNum('rise'), b = readNum('run');
    if (a >= LIM.riseMin && a <= LIM.riseMax) rise = a;
    if (b >= LIM.runMin && b <= LIM.runMax) run = b;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('rise').addEventListener('input', function () { touched.rise = true; live(); });
    el('run').addEventListener('input', function () { touched.run = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveSlopes(slopes().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderSlopes();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('mayl.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('mayl.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
