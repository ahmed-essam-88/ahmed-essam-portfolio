(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SALLAM', sub: 'stair rule', navRoute: 'Stair', navTickets: 'Stairs', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Stair rule 01203151804', season: 'Stairs SLM-26',
      kicker: 'Stair rule · sample stair',
      h1: 'A stair that lands level',
      lead: 'Give the total rise from floor to floor, the riser height you would like and the depth of one tread. SALLAM rounds the number of risers to the nearest whole one, works out the riser you actually get, and draws the flight.',
      sample: 'This is a sample stair. The saved stairs are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a builder on.',
      lrise: 'Total rise (cm)', lideal: 'Riser you would like (cm)', lgoing: 'Tread depth (cm)',
      go: 'Work out the stair and save it',
      frisers: 'Risers', friser: 'Riser height (cm)', frun: 'Horizontal run (cm)',
      th2: 'Saved stairs', tempty: 'No stairs yet. Work one out and it lands here.',
      hRef: 'Ref', hRise: 'Rise', hIdeal: 'Wanted', hGoing: 'Tread', hRisers: 'Risers', hRiser: 'Riser', hRun: 'Run', hStringer: 'Stringer', hDay: 'Day',
      erise: 'Enter a rise from 30 to 400 cm.',
      eideal: 'Enter a riser you would like from 10 to 25 cm.',
      egoing: 'Enter a tread depth from 20 to 35 cm.',
      saved: 'Stair saved.', deleted: 'Stair deleted.',
      fnote: 'Sample stair: the saved stairs are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use SALLAM (PDF)',
      riserWord: 'risers', riserOne: 'riser', riserDual: 'risers', treadWord: 'treads', treadOne: 'tread', treadDual: 'treads',
      ofWord: 'of', cm: 'cm', riseWord: 'Rise', goingWord: 'going', stringerWord: 'stringer', del: 'Delete'
    },
    ar: {
      brand: 'سلّم', sub: 'حساب القوايم', navRoute: 'السلّم', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'حساب السلّم 01203151804', season: 'سلالم SLM-26',
      kicker: 'حساب السلّم · سلّم تجريبي',
      h1: 'سلّم بيوصل على نفس المستوى',
      lead: 'اكتب الارتفاع الكلي من دور لدور، وارتفاع القايمة اللي عايزه، وعمق الدرجة. سلّم بيقرّب عدد القوايم لأقرب رقم صحيح، ويحسب القايمة اللي هتطلع فعلًا، ويرسم القلبة.',
      sample: 'ده سلّم تجريبي. السلالم المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على مقاول.',
      lrise: 'الارتفاع الكلي (سم)', lideal: 'ارتفاع القايمة اللي عايزه (سم)', lgoing: 'عمق الدرجة (سم)',
      go: 'احسب السلّم واحفظه',
      frisers: 'عدد القوايم', friser: 'ارتفاع القايمة (سم)', frun: 'المسافة الأفقية (سم)',
      th2: 'المحفوظ', tempty: 'مفيش سلالم لسه. احسب سلّم وهتلاقيه هنا.',
      hRef: 'الرقم', hRise: 'الارتفاع', hIdeal: 'المطلوب', hGoing: 'الدرجة', hRisers: 'القوايم', hRiser: 'القايمة', hRun: 'المسافة', hStringer: 'الوتر', hDay: 'اليوم',
      erise: 'اكتب ارتفاع من ٣٠ لـ ٤٠٠ سم.',
      eideal: 'اكتب ارتفاع قايمة من ١٠ لـ ٢٥ سم.',
      egoing: 'اكتب عمق درجة من ٢٠ لـ ٣٥ سم.',
      saved: 'السلّم اتحفظ.', deleted: 'السلّم اتحذف.',
      fnote: 'سلّم تجريبي: السلالم المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم سلّم (PDF)',
      riserWord: 'قوايم', riserOne: 'قايمة', riserDual: 'قايمتين', treadWord: 'درجات', treadOne: 'درجة', treadDual: 'درجتين',
      ofWord: 'بعرض', cm: 'سم', riseWord: 'الارتفاع', goingWord: 'عرض الدرجة', stringerWord: 'الوتر', del: 'حذف'
    }
  };

  var lang = 'en';
  var rise = 270, ideal = 18, going = 28;
  var touched = { rise: false, ideal: false, going: false };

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
  function countText(n, one, many, dual) {
    if (lang === 'ar') {
      if (n === 2) return dual;
      if (n >= 3 && n <= 10) return fmtInt(n) + ' ' + many;
      return fmtInt(n) + ' ' + one;
    }
    return fmtInt(n) + ' ' + (n === 1 ? one : many);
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

  function compute() { return stair(rise, ideal, going); }

  function drawStair() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, x0 = 12, y0 = 132, boxW = 296, boxH = 108;
    var runCm = c.treads * going;
    var sc = Math.min(boxW / runCm, boxH / rise);
    var stepW = going * sc, stepH = c.riserTenths / 10 * sc;
    function mx(x) { return rtl ? W - x : x; }
    var pts = [[x0, y0]], i, x, y;
    for (i = 1; i <= c.risers; i++) {
      x = x0 + i * stepW;
      y = y0 - i * stepH;
      pts.push([x, y0 - (i - 1) * stepH]);
      pts.push([x, y]);
    }
    var poly = pts.map(function (p) { return mx(p[0]).toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    var s = '';
    s += '<line x1="' + mx(x0) + '" y1="' + (y0 + 2) + '" x2="' + mx(x0 + runCm * sc) + '" y2="' + (y0 + 2) + '" stroke="#C99A3E" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<polyline points="' + poly + '" fill="none" stroke="#1F3A2E" stroke-width="3" stroke-linejoin="miter"/>';
    s += '<line x1="' + mx(x0 + runCm * sc) + '" y1="' + y0 + '" x2="' + mx(x0 + runCm * sc) + '" y2="' + (y0 - rise * sc) + '" stroke="#A34A32" stroke-width="1.5" stroke-dasharray="3 3"/>';
    el('stairg').innerHTML = s;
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
    el('lrise').textContent = t('lrise'); el('lideal').textContent = t('lideal'); el('lgoing').textContent = t('lgoing');
    el('go').textContent = t('go');
    el('frisers').textContent = t('frisers'); el('friser').textContent = t('friser'); el('frun').textContent = t('frun');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hRise').textContent = t('hRise'); el('hIdeal').textContent = t('hIdeal');
    el('hGoing').textContent = t('hGoing'); el('hRisers').textContent = t('hRisers');
    el('hRiser').textContent = t('hRiser'); el('hRun').textContent = t('hRun'); el('hStringer').textContent = t('hStringer'); el('hDay').textContent = t('hDay');
    el('erise').textContent = t('erise'); el('eideal').textContent = t('eideal'); el('egoing').textContent = t('egoing');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.rise) el('rise').value = fmtInt(rise);
    if (!touched.ideal) el('ideal').value = fmtInt(ideal);
    if (!touched.going) el('going').value = fmtInt(going);

    el('vrisers').textContent = fmtInt(c.risers);
    el('vriser').textContent = fmtTenths(c.riserTenths);
    el('vrun').textContent = fmtInt(c.run);

    el('wholine').textContent = countText(c.risers, t('riserOne'), t('riserWord'), t('riserDual')) + ' · ' +
      countText(c.treads, t('treadOne'), t('treadWord'), t('treadDual')) + ' ' + t('ofWord') + ' ' + fmtInt(going) + ' ' + t('cm');
    el('chipline').textContent = t('riseWord') + ' ' + fmtInt(rise) + ' ' + t('cm') + ' · ' +
      t('goingWord') + ' ' + fmtInt(going) + ' ' + t('cm') + ' · ' +
      t('stringerWord') + ' ' + fmtTenths(c.stringerTenths) + ' ' + t('cm');

    drawStair();
    renderStairs();
  }

  function stairs() { return store('sallam_stairs_v1') || []; }
  function saveStairs(list) { store('sallam_stairs_v1', list); }

  function renderStairs() {
    var list = stairs();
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
        '<td>' + fmtInt(r.ideal) + '</td>' +
        '<td>' + fmtInt(r.going) + '</td>' +
        '<td>' + fmtInt(r.risers) + '</td>' +
        '<td>' + fmtTenths(r.riserTenths) + '</td>' +
        '<td>' + fmtInt(r.run) + '</td>' +
        '<td>' + fmtTenths(r.stringerTenths) + '</td>' +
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
    var a = readNum('rise'), b = readNum('ideal'), c1 = readNum('going');
    el('erise').hidden = true; el('eideal').hidden = true; el('egoing').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.riseMin && a <= LIM.riseMax)) { el('erise').hidden = false; return; }
    if (!(b >= LIM.idealMin && b <= LIM.idealMax)) { el('eideal').hidden = false; return; }
    if (!(c1 >= LIM.goingMin && c1 <= LIM.goingMax)) { el('egoing').hidden = false; return; }
    rise = a; ideal = b; going = c1;
    var c = compute();
    var list = stairs();
    var seq = store('sallam_seq_v1') || 0;
    seq += 1;
    store('sallam_seq_v1', seq);
    list.unshift({
      ref: 'SLM-26-' + ('000' + seq).slice(-4), rise: rise, ideal: ideal, going: going,
      risers: c.risers, riserTenths: c.riserTenths, run: c.run, stringerTenths: c.stringerTenths, day: today()
    });
    saveStairs(list);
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
    var a = readNum('rise'), b = readNum('ideal'), c1 = readNum('going');
    if (a >= LIM.riseMin && a <= LIM.riseMax) rise = a;
    if (b >= LIM.idealMin && b <= LIM.idealMax) ideal = b;
    if (c1 >= LIM.goingMin && c1 <= LIM.goingMax) going = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('rise').addEventListener('input', function () { touched.rise = true; live(); });
    el('ideal').addEventListener('input', function () { touched.ideal = true; live(); });
    el('going').addEventListener('input', function () { touched.going = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveStairs(stairs().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderStairs();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('sallam.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('sallam.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
