(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'BARR', sub: 'plate loader', navRoute: 'Load', navTickets: 'Sheets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Plate loader 01203151804', season: 'Sheets BRR-26',
      kicker: 'Plate loader · sample load',
      h1: 'What goes on the bar',
      lead: 'Give the weight you want, the bar and the smallest plate you own. BARR works out what sits on one side, draws it, and says whether the bar can make that weight exactly.',
      sample: 'This is a sample load. The sheets are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a coach on.',
      ltarget: 'Target weight (kg)', lbar: 'Bar (kg)', lsmall: 'Smallest plate (kg)',
      go: 'Load the bar and save a sheet',
      fper: 'Per side (kg)', fcount: 'Plates each side', ftotal: 'Total on the bar (kg)',
      th2: 'Sheets', tempty: 'No sheets yet. Load a bar and it lands here.',
      hRef: 'Ref', hTarget: 'Target', hBar: 'Bar', hSmall: 'Smallest', hPlates: 'Plates each side', hPer: 'Per side', hTotal: 'Total', hDay: 'Day',
      etarget: 'Enter a target from 20 to 500 kg.',
      ebar: 'Enter a bar from 5 to 25 kg.',
      esmall: 'Enter a smallest plate of 1.25, 2.5 or 5 kg.',
      eheavy: 'The target has to be heavier than the bar.',
      saved: 'Sheet saved.', deleted: 'Sheet deleted.',
      fnote: 'Sample load: the sheets are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use BARR (PDF)',
      perSide: 'per side', barOnly: 'bar only', each: 'each', kg: 'kg',
      barWord: 'Bar', smallWord: 'smallest plate', exact: 'exact load', short: 'short by',
      platesWord: 'plates', plateWord: 'plate', del: 'Delete', none: 'none'
    },
    ar: {
      brand: 'بار', sub: 'تحميل الأثقال', navRoute: 'التحميل', navTickets: 'الكروت', navGuide: 'الدليل', langBtn: 'English',
      strip: 'تحميل الأثقال 01203151804', season: 'كروت BRR-26',
      kicker: 'تحميل الأثقال · تحميلة تجريبية',
      h1: 'إيه اللي يتحط على البار',
      lead: 'اكتب الوزن اللي عايزه والبار وأصغر طبق عندك. بار بيحسب اللي يتحط في ناحية واحدة، ويرسمه، ويقول لو البار يقدر يوصل الوزن ده بالظبط.',
      sample: 'دي تحميلة تجريبية. الكروت سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على كوتش.',
      ltarget: 'الوزن المطلوب (كجم)', lbar: 'البار (كجم)', lsmall: 'أصغر طبق (كجم)',
      go: 'حمّل البار واحفظ كارت',
      fper: 'في كل ناحية (كجم)', fcount: 'أطباق كل ناحية', ftotal: 'الوزن على البار (كجم)',
      th2: 'الكروت', tempty: 'مفيش كروت لسه. حمّل بار وهتلاقيه هنا.',
      hRef: 'الرقم', hTarget: 'المطلوب', hBar: 'البار', hSmall: 'أصغر طبق', hPlates: 'أطباق كل ناحية', hPer: 'في الناحية', hTotal: 'الوزن', hDay: 'اليوم',
      etarget: 'اكتب وزن من ٢٠ لـ ٥٠٠ كجم.',
      ebar: 'اكتب وزن البار من ٥ لـ ٢٥ كجم.',
      esmall: 'اكتب أصغر طبق ١٫٢٥ أو ٢٫٥ أو ٥ كجم.',
      eheavy: 'الوزن لازم يبقى أتقل من البار.',
      saved: 'الكارت اتحفظ.', deleted: 'الكارت اتحذف.',
      fnote: 'تحميلة تجريبية: الكروت سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم بار (PDF)',
      perSide: 'في كل ناحية', barOnly: 'البار لوحده', each: 'لكل واحد', kg: 'كجم',
      barWord: 'البار', smallWord: 'أصغر طبق', exact: 'الوزن مظبوط', short: 'ناقص',
      platesWord: 'أطباق', plateWord: 'طبق', del: 'حذف', none: 'مفيش'
    }
  };

  var lang = 'en';
  var targetH = 10000, barH = 2000, smallH = 125;
  var touched = { target: false, bar: false, small: false };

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
  function fmtKg(h) {
    var whole = Math.floor(h / 100), frac = h - whole * 100, s = String(whole);
    if (frac !== 0) {
      if (frac % 10 === 0) s += '.' + (frac / 10);
      else s += '.' + (frac < 10 ? '0' + frac : String(frac));
    }
    return digits(s);
  }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function platesText(plates) {
    if (!plates.length) return t('barOnly');
    var parts = [];
    for (var i = 0; i < plates.length; i++) {
      for (var k = 0; k < plates[i].n; k++) parts.push(fmtKg(plates[i].w));
    }
    return parts.join(' + ');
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

  function parseKg(str) {
    var s = String(str).replace(/[٠-٩]/g, function (ch) { return String(AR_D.indexOf(ch)); })
      .replace(/٫/g, '.').replace(/,/g, '.').replace(/[^\d.]/g, '');
    var first = s.indexOf('.');
    if (first >= 0) s = s.slice(0, first + 1) + s.slice(first + 1).replace(/\./g, '');
    if (s === '' || s === '.') return NaN;
    var f = parseFloat(s);
    if (isNaN(f)) return NaN;
    return Math.round(f * 100);
  }

  function compute() { return load(targetH, barH, smallH); }

  function drawBar() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 340, y = 80, barX0 = 14, barX1 = 326, collarL = 120, collarR = 220;
    var pw = c.count <= 5 ? 12 : 8;
    function rx(x, w) { return rtl ? W - (x + w) : x; }
    var s = '';
    s += '<rect x="' + rx(barX0, barX1 - barX0) + '" y="' + (y - 3.5) + '" width="' + (barX1 - barX0) + '" height="7" rx="3" fill="#7C8890"/>';
    s += '<rect x="' + rx(collarL - 10, 10) + '" y="' + (y - 24) + '" width="10" height="48" fill="#3B3730"/>';
    s += '<rect x="' + rx(collarR, 10) + '" y="' + (y - 24) + '" width="10" height="48" fill="#3B3730"/>';
    var i, k, off, h, fill, cx, leftX, rightX;
    off = 0;
    for (i = 0; i < c.plates.length; i++) {
      var p = c.plates[i];
      h = 20 + Math.round(p.w / 2500 * 70);
      fill = p.w >= 2000 ? '#C0452C' : (p.w >= 1000 ? '#E3C158' : '#7C8890');
      for (k = 0; k < p.n; k++) {
        leftX = collarL - 10 - (off + pw);
        rightX = collarR + 10 + off;
        s += '<rect x="' + rx(leftX, pw) + '" y="' + (y - h / 2) + '" width="' + pw + '" height="' + h + '" fill="' + fill + '" stroke="#22201D" stroke-width="1"/>';
        s += '<rect x="' + rx(rightX, pw) + '" y="' + (y - h / 2) + '" width="' + pw + '" height="' + h + '" fill="' + fill + '" stroke="#22201D" stroke-width="1"/>';
        off += pw;
      }
    }
    el('barg').innerHTML = s;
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
    el('ltarget').textContent = t('ltarget'); el('lbar').textContent = t('lbar'); el('lsmall').textContent = t('lsmall');
    el('go').textContent = t('go');
    el('fper').textContent = t('fper'); el('fcount').textContent = t('fcount'); el('ftotal').textContent = t('ftotal');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hTarget').textContent = t('hTarget'); el('hBar').textContent = t('hBar');
    el('hSmall').textContent = t('hSmall'); el('hPlates').textContent = t('hPlates');
    el('hPer').textContent = t('hPer'); el('hTotal').textContent = t('hTotal'); el('hDay').textContent = t('hDay');
    el('etarget').textContent = t('etarget'); el('ebar').textContent = t('ebar'); el('esmall').textContent = t('esmall');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.target) el('target').value = fmtKg(targetH);
    if (!touched.bar) el('barw').value = fmtInt(barH / 100);
    if (!touched.small) el('small').value = fmtKg(smallH);

    el('vper').textContent = fmtKg(c.perH);
    el('vcount').textContent = fmtInt(c.count);
    el('vtotal').textContent = fmtKg(c.loadedH);

    var who;
    if (!c.plates.length) who = t('barOnly');
    else who = platesText(c.plates) + ' ' + t('perSide');
    el('wholine').textContent = who;
    var chip = t('barWord') + ' ' + fmtKg(barH) + ' ' + t('kg') + ' · ' + t('smallWord') + ' ' + fmtKg(smallH) + ' ' + t('kg') + ' · ';
    chip += c.exact ? t('exact') : (t('short') + ' ' + fmtKg(c.shortH) + ' ' + t('kg'));
    el('chipline').textContent = chip;

    drawBar();
    renderSheets();
  }

  function sheets() { return store('barr_sheets_v1') || []; }
  function saveSheets(list) { store('barr_sheets_v1', list); }

  function renderSheets() {
    var list = sheets();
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
        '<td>' + fmtKg(r.targetH) + '</td>' +
        '<td>' + fmtKg(r.barH) + '</td>' +
        '<td>' + fmtKg(r.smallH) + '</td>' +
        '<td>' + platesText(r.plates) + '</td>' +
        '<td>' + fmtKg(r.perH) + '</td>' +
        '<td>' + fmtKg(r.loadedH) + '</td>' +
        '<td>' + dayString(r.day) + '</td>' +
        '<td><button type="button" data-del="' + r.ref + '">' + t('del') + '</button></td>' +
        '</tr>';
    }
    tb.innerHTML = s;
  }

  function showMsg(text) { var m = el('msg'); m.textContent = text; m.hidden = false; }

  function attempt() {
    var a = parseKg(el('target').value), b = parseKg(el('barw').value), c1 = parseKg(el('small').value);
    el('etarget').hidden = true; el('ebar').hidden = true; el('esmall').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.targetMin && a <= LIM.targetMax)) { el('etarget').hidden = false; return; }
    if (!(b >= LIM.barMin && b <= LIM.barMax)) { el('ebar').hidden = false; return; }
    if (LIM.smallOk.indexOf(c1) < 0) { el('esmall').hidden = false; return; }
    if (!(a > b)) { el('etarget').textContent = t('eheavy'); el('etarget').hidden = false; return; }
    targetH = a; barH = b; smallH = c1;
    var c = compute();
    var list = sheets();
    var seq = store('barr_seq_v1') || 0;
    seq += 1;
    store('barr_seq_v1', seq);
    list.unshift({
      ref: 'BRR-26-' + ('000' + seq).slice(-4), targetH: targetH, barH: barH, smallH: smallH,
      plates: c.plates, perH: c.perH, loadedH: c.loadedH, shortH: c.shortH, day: today()
    });
    saveSheets(list);
    showMsg(t('saved'));
    el('etarget').textContent = t('etarget');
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
    var a = parseKg(el('target').value), b = parseKg(el('barw').value), c1 = parseKg(el('small').value);
    if (a >= LIM.targetMin && a <= LIM.targetMax) targetH = a;
    if (b >= LIM.barMin && b <= LIM.barMax) barH = b;
    if (LIM.smallOk.indexOf(c1) >= 0) smallH = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('target').addEventListener('input', function () { touched.target = true; live(); });
    el('barw').addEventListener('input', function () { touched.bar = true; live(); });
    el('small').addEventListener('input', function () { touched.small = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveSheets(sheets().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderSheets();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('barr.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('barr.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
