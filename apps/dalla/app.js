(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'DALLA', sub: 'pour-over', navRoute: 'Brew', navTickets: 'Brews', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Pour-over 01203151804', season: 'Brews DLA-26',
      kicker: 'Pour-over · sample brew',
      h1: 'Grounds, water, cups',
      lead: 'Give the dose of ground coffee, the ratio of water to coffee and the size of one cup. DALLA works out the water in millilitres, how many full cups that pours and what is left over, and draws the server at that level.',
      sample: 'This is a sample brew. The saved brews are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to order beans on.',
      ldose: 'Dose of coffee (g)', lratio: 'Ratio (one part coffee to)', lcup: 'Cup size (mL)',
      go: 'Work out the brew and save it',
      fwater: 'Water (mL)', fcups: 'Full cups', fover: 'Left over (mL)',
      th2: 'Saved brews', tempty: 'No brews yet. Work one out and it lands here.',
      hRef: 'Ref', hDose: 'Dose', hRatio: 'Ratio', hCup: 'Cup', hWater: 'Water', hCups: 'Cups', hPer: 'Per cup', hOver: 'Over', hDay: 'Day',
      edose: 'Enter a dose from 8 to 60 g.',
      eratio: 'Enter a ratio from 10 to 20.',
      ecup: 'Enter a cup size from 100 to 250 mL.',
      saved: 'Brew saved.', deleted: 'Brew deleted.',
      fnote: 'Sample brew: the saved brews are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use DALLA (PDF)',
      gramsWord: 'g', ratioWord: 'at', cupWord: 'cup', cupsWord: 'cups', ofWord: 'of', mL: 'mL',
      waterWord: 'Water', overWord: 'over', noCup: 'no full cup', gPerCup: 'g a cup', del: 'Delete'
    },
    ar: {
      brand: 'دلّة', sub: 'قهوة مقطّرة', navRoute: 'التحضير', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'قهوة مقطّرة 01203151804', season: 'محفوظات DLA-26',
      kicker: 'قهوة مقطّرة · تحضيرة تجريبية',
      h1: 'بن ومية وكوبايات',
      lead: 'اكتب وزن البن المطحون، ونسبة المية للبن، وحجم الكوب. دلّة بتحسب المية بالمللي، وكام كوب كامل هتطلع، والفاضل قد إيه، وبترسم الإبريق على المستوى ده.',
      sample: 'دي تحضيرة تجريبية. التحضيرات المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تطلب بيه بن.',
      ldose: 'وزن البن (جم)', lratio: 'النسبة (جزء بن لـ)', lcup: 'حجم الكوب (مل)',
      go: 'احسب التحضيرة واحفظها',
      fwater: 'المية (مل)', fcups: 'كوبايات كاملة', fover: 'الفاضل (مل)',
      th2: 'المحفوظ', tempty: 'مفيش تحضيرات لسه. احسب تحضيرة وهتلاقيها هنا.',
      hRef: 'الرقم', hDose: 'البن', hRatio: 'النسبة', hCup: 'الكوب', hWater: 'المية', hCups: 'الكوبايات', hPer: 'للكوب', hOver: 'الفاضل', hDay: 'اليوم',
      edose: 'اكتب وزن بن من ٨ لـ ٦٠ جم.',
      eratio: 'اكتب نسبة من ١٠ لـ ٢٠.',
      ecup: 'اكتب حجم كوب من ١٠٠ لـ ٢٥٠ مل.',
      saved: 'التحضيرة اتحفظت.', deleted: 'التحضيرة اتحذفت.',
      fnote: 'تحضيرة تجريبية: التحضيرات المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم دلّة (PDF)',
      gramsWord: 'جم', ratioWord: 'بنسبة', cupWord: 'كوب', cupsWord: 'كوبايات', ofWord: 'بـ', mL: 'مل',
      waterWord: 'المية', overWord: 'زيادة', noCup: 'مفيش كوب كامل', gPerCup: 'جم للكوب', del: 'حذف'
    }
  };

  var lang = 'en';
  var dose = 18, ratio = 16, cup = 150;
  var touched = { dose: false, ratio: false, cup: false };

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
  function cupsText(n) {
    if (lang === 'ar') {
      if (n === 0) return t('noCup');
      if (n === 1) return t('cupWord') + ' واحد';
      if (n === 2) return t('cupWord') + 'ين';
      if (n <= 10) return fmtInt(n) + ' ' + t('cupsWord');
      return fmtInt(n) + ' ' + t('cupWord');
    }
    if (n === 0) return t('noCup');
    return fmtInt(n) + ' ' + (n === 1 ? t('cupWord') : t('cupsWord'));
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

  function compute() { return brew(dose, ratio, cup); }

  function drawServer() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var sx = 122, sw = 76, stop = 82, sbot = 162;
    var fillH = Math.max(4, Math.min(stop - 8, Math.round(c.water / 600 * (sbot - stop - 6))));
    var liqTop = sbot - fillH;
    var s = '';
    s += '<polygon points="' + mx(126, 0) + ',20 ' + mx(194, 0) + ',20 ' + mx(180, 0) + ',70 ' + mx(140, 0) + ',70" fill="#3A2C22" stroke="#4A3A2C" stroke-width="1.5"/>';
    s += '<line x1="' + mx(160, 0) + '" y1="70" x2="' + mx(160, 0) + '" y2="' + (liqTop - 4) + '" stroke="#C98B4B" stroke-width="2"/>';
    s += '<rect x="' + mx(sx, sw) + '" y="' + stop + '" width="' + sw + '" height="' + (sbot - stop) + '" rx="4" fill="#1A130F" stroke="#4A3A2C" stroke-width="2"/>';
    s += '<rect x="' + mx(sx + 2, sw - 4) + '" y="' + liqTop + '" width="' + (sw - 4) + '" height="' + (fillH - 1) + '" rx="3" fill="#6B4A32"/>';
    s += '<rect x="' + mx(sx + 2, sw - 4) + '" y="' + liqTop + '" width="' + (sw - 4) + '" height="2.5" fill="#C98B4B"/>';
    var ty = stop + 10, k;
    for (k = 0; k < 4; k++) {
      s += '<line x1="' + mx(sx - 4 - 10, 0) + '" y1="' + ty + '" x2="' + mx(sx - 4, 0) + '" y2="' + ty + '" stroke="#7E9C8E" stroke-width="1.5"/>';
      ty += 18;
    }
    s += '<line x1="' + mx(96, 0) + '" y1="' + (sbot + 3) + '" x2="' + mx(224, 0) + '" y2="' + (sbot + 3) + '" stroke="#4A3A2C" stroke-width="2"/>';
    el('dripg').innerHTML = s;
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
    el('ldose').textContent = t('ldose'); el('lratio').textContent = t('lratio'); el('lcup').textContent = t('lcup');
    el('go').textContent = t('go');
    el('fwater').textContent = t('fwater'); el('fcups').textContent = t('fcups'); el('fover').textContent = t('fover');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hDose').textContent = t('hDose'); el('hRatio').textContent = t('hRatio');
    el('hCup').textContent = t('hCup'); el('hWater').textContent = t('hWater');
    el('hCups').textContent = t('hCups'); el('hPer').textContent = t('hPer'); el('hOver').textContent = t('hOver'); el('hDay').textContent = t('hDay');
    el('edose').textContent = t('edose'); el('eratio').textContent = t('eratio'); el('ecup').textContent = t('ecup');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.dose) el('dose').value = fmtInt(dose);
    if (!touched.ratio) el('ratio').value = fmtInt(ratio);
    if (!touched.cup) el('cup').value = fmtInt(cup);

    el('vwater').textContent = fmtInt(c.water);
    el('vcups').textContent = fmtInt(c.full);
    el('vover').textContent = fmtInt(c.over);

    el('wholine').textContent = fmtInt(dose) + ' ' + t('gramsWord') + ' ' + t('ratioWord') + ' ' +
      digits('1:' + ratio) + ' · ' + cupsText(c.full) + ' ' + t('ofWord') + ' ' + fmtInt(cup) + ' ' + t('mL');
    el('chipline').textContent = t('waterWord') + ' ' + fmtInt(c.water) + ' ' + t('mL') + ' · ' +
      fmtTenths(c.perCupTenths) + ' ' + t('gPerCup') + ' · ' + fmtInt(c.over) + ' ' + t('mL') + ' ' + t('overWord');

    drawServer();
    renderBrews();
  }

  function brews() { return store('dalla_brews_v1') || []; }
  function saveBrews(list) { store('dalla_brews_v1', list); }

  function renderBrews() {
    var list = brews();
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
        '<td>' + fmtInt(r.dose) + '</td>' +
        '<td><bdi dir="ltr">' + digits('1:' + r.ratio) + '</bdi></td>' +
        '<td>' + fmtInt(r.cup) + '</td>' +
        '<td>' + fmtInt(r.water) + '</td>' +
        '<td>' + fmtInt(r.full) + '</td>' +
        '<td>' + fmtTenths(r.perCupTenths) + '</td>' +
        '<td>' + fmtInt(r.over) + '</td>' +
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
    var a = readNum('dose'), b = readNum('ratio'), c1 = readNum('cup');
    el('edose').hidden = true; el('eratio').hidden = true; el('ecup').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.doseMin && a <= LIM.doseMax)) { el('edose').hidden = false; return; }
    if (!(b >= LIM.ratioMin && b <= LIM.ratioMax)) { el('eratio').hidden = false; return; }
    if (!(c1 >= LIM.cupMin && c1 <= LIM.cupMax)) { el('ecup').hidden = false; return; }
    dose = a; ratio = b; cup = c1;
    var c = compute();
    var list = brews();
    var seq = store('dalla_seq_v1') || 0;
    seq += 1;
    store('dalla_seq_v1', seq);
    list.unshift({
      ref: 'DLA-26-' + ('000' + seq).slice(-4), dose: dose, ratio: ratio, cup: cup,
      water: c.water, full: c.full, perCupTenths: c.perCupTenths, over: c.over, day: today()
    });
    saveBrews(list);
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
    var a = readNum('dose'), b = readNum('ratio'), c1 = readNum('cup');
    if (a >= LIM.doseMin && a <= LIM.doseMax) dose = a;
    if (b >= LIM.ratioMin && b <= LIM.ratioMax) ratio = b;
    if (c1 >= LIM.cupMin && c1 <= LIM.cupMax) cup = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('dose').addEventListener('input', function () { touched.dose = true; live(); });
    el('ratio').addEventListener('input', function () { touched.ratio = true; live(); });
    el('cup').addEventListener('input', function () { touched.cup = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveBrews(brews().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderBrews();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('dalla.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('dalla.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
