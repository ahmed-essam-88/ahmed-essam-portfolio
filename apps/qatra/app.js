(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'QATRA', sub: 'drip rate', navRoute: 'Rate', navTickets: 'Rates', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Drip rate 01203151804', season: 'Rates DRP-26',
      kicker: 'Drip rate · sample run',
      h1: 'Drops a minute, worked out',
      lead: 'Give the volume, the hours it runs over and the drop factor printed on the giving set. QATRA works out the drops a minute, the seconds between drops and the drops in all, and draws the chamber at that rate.',
      sample: 'This is a sample run. The saved rates are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number only, not a number to call about a drip rate.',
      scope: 'A study and classroom tool, not for clinical use. The rate that counts is the one on the prescription and the giving set in front of you.',
      lvol: 'Volume (mL)', lhours: 'Hours', lfactor: 'Drop factor (drops a mL)',
      go: 'Work out the rate and save it',
      fper: 'Drops a minute', fsec: 'One drop every (s)', ftotal: 'Drops in all',
      th2: 'Saved rates', tempty: 'No rates yet. Work one out and it lands here.',
      hRef: 'Ref', hVol: 'Volume', hHours: 'Hours', hFactor: 'Factor', hPer: 'Drops a min', hSec: 'Seconds a drop', hTotal: 'Drops in all', hDay: 'Day',
      evol: 'Enter a volume from 50 to 5000 mL.',
      ehours: 'Enter hours from 1 to 24.',
      efactor: 'Enter a drop factor of 10, 15, 20 or 60.',
      saved: 'Rate saved.', deleted: 'Rate deleted.',
      fnote: 'Sample run: the saved rates are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use QATRA (PDF)',
      perMin: 'drops a minute', dropEvery: 'one drop every', seconds: 'seconds', second: 'second',
      dropsAll: 'drops in all', volWord: 'mL', hoursWord: 'hours', hourWord: 'hour', factorWord: 'drop factor',
      del: 'Delete'
    },
    ar: {
      brand: 'قطرة', sub: 'حساب التنقيط', navRoute: 'الحساب', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'حساب التنقيط 01203151804', season: 'محفوظات DRP-26',
      kicker: 'حساب التنقيط · تشغيلة تجريبية',
      h1: 'كام قطرة في الدقيقة',
      lead: 'اكتب الحجم وعدد الساعات اللي بيشتغل فيها ومعامل التنقيط المكتوب على طقم المحلول. قطرة بيحسب القطرات في الدقيقة والثواني بين كل قطرة والقطرات كلها، وبيرسم الغرفة على السرعة دي.',
      sample: 'دي تشغيلة تجريبية. المحفوظات سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه بخصوص سرعة تنقيط.',
      scope: 'دي أداة للمذاكرة والفصل، مش للاستخدام الإكليني. السرعة اللي تتحسب هي اللي في الروشتة وعلى طقم المحلول اللي قدامك.',
      lvol: 'الحجم (مل)', lhours: 'عدد الساعات', lfactor: 'معامل التنقيط (قطرة لكل مل)',
      go: 'احسب السرعة واحفظها',
      fper: 'قطرة في الدقيقة', fsec: 'قطرة كل (ثانية)', ftotal: 'القطرات كلها',
      th2: 'المحفوظات', tempty: 'مفيش حاجة محفوظة لسه. احسب سرعة وهتلاقيها هنا.',
      hRef: 'الرقم', hVol: 'الحجم', hHours: 'الساعات', hFactor: 'المعامل', hPer: 'قطرة/دقيقة', hSec: 'ثانية للقطرة', hTotal: 'القطرات', hDay: 'اليوم',
      evol: 'اكتب حجم من ٥٠ لـ ٥٠٠٠ مل.',
      ehours: 'اكتب ساعات من ١ لـ ٢٤.',
      efactor: 'اكتب معامل تنقيط ١٠ أو ١٥ أو ٢٠ أو ٦٠.',
      saved: 'السرعة اتحفظت.', deleted: 'السرعة اتحذفت.',
      fnote: 'تشغيلة تجريبية: المحفوظات سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم قطرة (PDF)',
      perMin: 'قطرة في الدقيقة', dropEvery: 'قطرة كل', seconds: 'ثانية', second: 'ثانية',
      dropsAll: 'قطرة في الإجمالي', volWord: 'مل', hoursWord: 'ساعات', hourWord: 'ساعة', factorWord: 'معامل التنقيط',
      del: 'حذف'
    }
  };

  var lang = 'en';
  var vol = 500, hours = 4, factor = 20;
  var touched = { vol: false, hours: false, factor: false };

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
  function fmtDec(x) {
    var s = (Math.round(x * 100) / 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    return digits(s);
  }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function hoursText(n) {
    if (lang === 'ar') {
      if (n === 1) return 'ساعة واحدة';
      if (n === 2) return 'ساعتين';
      return fmtInt(n) + ' ' + t('hoursWord');
    }
    return fmtInt(n) + ' ' + (n === 1 ? t('hourWord') : t('hoursWord'));
  }
  function secText(x) { return fmtDec(x) + ' ' + t('seconds'); }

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

  function compute() { return drip(vol, hours, factor); }

  function drawChamber() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, cx = 160;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var bodyX = 124, bodyW = 72, top = 26, bottom = 168;
    var fillH = 26 + Math.round(vol / 5000 * 108);
    var liqTop = bottom - fillH;
    var sp = Math.max(7, Math.min(24, Math.round(c.secPer * 8)));
    var s = '';
    s += '<rect x="' + mx(155, 10) + '" y="6" width="10" height="20" fill="#8FB6D6"/>';
    s += '<rect x="' + mx(bodyX, bodyW) + '" y="' + top + '" width="' + bodyW + '" height="' + (bottom - top) + '" rx="8" fill="#0A1521" stroke="#23405C" stroke-width="2"/>';
    s += '<rect x="' + mx(bodyX + 2, bodyW - 4) + '" y="' + liqTop + '" width="' + (bodyW - 4) + '" height="' + (fillH - 2) + '" rx="6" fill="#1E5A7A"/>';
    s += '<rect x="' + mx(bodyX + 2, bodyW - 4) + '" y="' + liqTop + '" width="' + (bodyW - 4) + '" height="3" fill="#B7F06A"/>';
    var y = 40, i;
    for (i = 0; i < 3; i++) {
      if (y + 4 > liqTop) break;
      s += '<ellipse cx="' + cx + '" cy="' + y + '" rx="4" ry="5.5" fill="#B7F06A"/>';
      y += sp;
    }
    var ty = top + 10, k;
    for (k = 0; k < 5; k++) {
      var tickLen = (k % 2 === 0) ? 12 : 7;
      s += '<line x1="' + mx(bodyX - 6 - tickLen, 0) + '" y1="' + ty + '" x2="' + mx(bodyX - 6, 0) + '" y2="' + ty + '" stroke="#8FB6D6" stroke-width="1.5"/>';
      ty += Math.round((bottom - top - 20) / 4);
    }
    el('chamberg').innerHTML = s;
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
    el('scope').textContent = t('scope');
    el('lvol').textContent = t('lvol'); el('lhours').textContent = t('lhours'); el('lfactor').textContent = t('lfactor');
    el('go').textContent = t('go');
    el('fper').textContent = t('fper'); el('fsec').textContent = t('fsec'); el('ftotal').textContent = t('ftotal');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hVol').textContent = t('hVol'); el('hHours').textContent = t('hHours');
    el('hFactor').textContent = t('hFactor'); el('hPer').textContent = t('hPer');
    el('hSec').textContent = t('hSec'); el('hTotal').textContent = t('hTotal'); el('hDay').textContent = t('hDay');
    el('evol').textContent = t('evol'); el('ehours').textContent = t('ehours'); el('efactor').textContent = t('efactor');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.vol) el('vol').value = fmtInt(vol);
    if (!touched.hours) el('hours').value = fmtInt(hours);
    if (!touched.factor) el('factor').value = fmtInt(factor);

    el('vper').textContent = fmtDec(c.perMin);
    el('vsec').textContent = fmtDec(c.secPer);
    el('vtotal').textContent = fmtInt(c.total);
    el('wholine').textContent = fmtDec(c.perMin) + ' ' + t('perMin') + ' · ' + t('dropEvery') + ' ' + secText(c.secPer);
    el('chipline').textContent = fmtInt(vol) + ' ' + t('volWord') + ' · ' + hoursText(hours) + ' · ' + t('factorWord') + ' ' + fmtInt(factor) + ' · ' + fmtInt(c.total) + ' ' + t('dropsAll');

    drawChamber();
    renderRates();
  }

  function rates() { return store('qatra_rates_v1') || []; }
  function saveRates(list) { store('qatra_rates_v1', list); }

  function renderRates() {
    var list = rates();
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
        '<td>' + fmtInt(r.vol) + '</td>' +
        '<td>' + fmtInt(r.hours) + '</td>' +
        '<td>' + fmtInt(r.factor) + '</td>' +
        '<td>' + fmtDec(r.perMin) + '</td>' +
        '<td>' + fmtDec(r.secPer) + '</td>' +
        '<td>' + fmtInt(r.total) + '</td>' +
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
    var a = readNum('vol'), b = readNum('hours'), c1 = readNum('factor');
    el('evol').hidden = true; el('ehours').hidden = true; el('efactor').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.volMin && a <= LIM.volMax)) { el('evol').hidden = false; return; }
    if (!(b >= LIM.hoursMin && b <= LIM.hoursMax)) { el('ehours').hidden = false; return; }
    if (LIM.factors.indexOf(c1) < 0) { el('efactor').hidden = false; return; }
    vol = a; hours = b; factor = c1;
    var c = compute();
    var list = rates();
    var seq = store('qatra_seq_v1') || 0;
    seq += 1;
    store('qatra_seq_v1', seq);
    list.unshift({
      ref: 'DRP-26-' + ('000' + seq).slice(-4), vol: vol, hours: hours, factor: factor,
      perMin: c.perMin, secPer: c.secPer, total: c.total, day: today()
    });
    saveRates(list);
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
    var a = readNum('vol'), b = readNum('hours'), c1 = readNum('factor');
    if (a >= LIM.volMin && a <= LIM.volMax) vol = a;
    if (b >= LIM.hoursMin && b <= LIM.hoursMax) hours = b;
    if (LIM.factors.indexOf(c1) >= 0) factor = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('vol').addEventListener('input', function () { touched.vol = true; live(); });
    el('hours').addEventListener('input', function () { touched.hours = true; live(); });
    el('factor').addEventListener('input', function () { touched.factor = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveRates(rates().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderRates();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('qatra.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('qatra.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
