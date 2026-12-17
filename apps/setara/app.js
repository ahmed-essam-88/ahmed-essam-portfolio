(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SETARA', sub: 'curtain cut', navRoute: 'Cut', navTickets: 'Cuts', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Curtain cut 01203151804', season: 'Cuts STR-26',
      kicker: 'Curtain cut · sample window',
      h1: 'How much fabric the window takes',
      lead: 'Give the width of the window, how full you want the curtains and the width of the fabric on the bolt. SETARA works out the fabric the window needs, how many panels that cuts into and what is left over, and hangs the panels across the window.',
      sample: 'This is a sample window. The saved cuts are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a tailor on.',
      lwidth: 'Window width (cm)', lfull: 'Fullness (times the width)', lbolt: 'Fabric width on the bolt (cm)',
      go: 'Work out the cut and save it',
      ffabric: 'Fabric needed (cm)', fpanels: 'Panels', fleft: 'Left over (cm)',
      th2: 'Saved cuts', tempty: 'No cuts yet. Work one out and it lands here.',
      hRef: 'Ref', hWidth: 'Window', hFull: 'Fullness', hBolt: 'Bolt', hFabric: 'Fabric', hPanels: 'Panels', hPer: 'Per panel', hLeft: 'Left over', hDay: 'Day',
      ewidth: 'Enter a window width from 60 to 400 cm.',
      efull: 'Enter a fullness from 1.5 to 3.',
      ebolt: 'Enter a fabric width from 110 to 300 cm.',
      saved: 'Cut saved.', deleted: 'Cut deleted.',
      fnote: 'Sample window: the saved cuts are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use SETARA (PDF)',
      panelWord: 'panels', panelOne: 'panel', panelDual: 'panels', ofWord: 'of', cm: 'cm',
      windowWord: 'Window', fullWord: 'fullness', boltWord: 'bolt', overWord: 'over', eachWord: 'each', del: 'Delete'
    },
    ar: {
      brand: 'ستارة', sub: 'قص القماش', navRoute: 'القص', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'قص القماش 01203151804', season: 'محفوظات STR-26',
      kicker: 'قص القماش · شباك تجريبي',
      h1: 'الشباك بياخد قماش قد إيه',
      lead: 'اكتب عرض الشباك، والكثافة اللي عايزها للستارة، وعرض القماش في التوب. ستارة بتحسب القماش اللي الشباك بياخده، وكام ستارة هيتقسم عليهم، والفاضل قد إيه، وبتعلّق الستائر على الشباك.',
      sample: 'ده شباك تجريبي. القصّات المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على ترزي.',
      lwidth: 'عرض الشباك (سم)', lfull: 'الكثافة (ضعف العرض)', lbolt: 'عرض القماش في التوب (سم)',
      go: 'احسب القص واحفظه',
      ffabric: 'القماش المطلوب (سم)', fpanels: 'عدد الستائر', fleft: 'الفاضل (سم)',
      th2: 'المحفوظ', tempty: 'مفيش قصّات لسه. احسب واحدة وهتلاقيها هنا.',
      hRef: 'الرقم', hWidth: 'الشباك', hFull: 'الكثافة', hBolt: 'التوب', hFabric: 'القماش', hPanels: 'الستائر', hPer: 'للواحدة', hLeft: 'الفاضل', hDay: 'اليوم',
      ewidth: 'اكتب عرض شباك من ٦٠ لـ ٤٠٠ سم.',
      efull: 'اكتب كثافة من ١٫٥ لـ ٣.',
      ebolt: 'اكتب عرض قماش من ١١٠ لـ ٣٠٠ سم.',
      saved: 'القص اتحفظ.', deleted: 'القص اتحذف.',
      fnote: 'شباك تجريبي: القصّات المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم ستارة (PDF)',
      panelWord: 'ستائر', panelOne: 'ستارة', panelDual: 'ستارتين', ofWord: 'بعرض', cm: 'سم',
      windowWord: 'الشباك', fullWord: 'الكثافة', boltWord: 'التوب', overWord: 'زيادة', eachWord: 'للواحدة', del: 'حذف'
    }
  };

  var lang = 'en';
  var width = 200, fullTenths = 20, bolt = 140;
  var touched = { width: false, full: false, bolt: false };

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
  function panelsText(n) {
    if (lang === 'ar') {
      if (n === 1) return t('panelOne') + ' واحدة';
      if (n === 2) return t('panelDual');
      if (n <= 10) return fmtInt(n) + ' ' + t('panelWord');
      return fmtInt(n) + ' ' + t('panelOne');
    }
    return fmtInt(n) + ' ' + (n === 1 ? t('panelOne') : t('panelWord'));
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

  function compute() { return curtain(width, fullTenths, bolt); }

  function drawWindow() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, x0 = 40, x1 = 280, top = 32, bot = 150;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var s = '';
    s += '<rect x="' + mx(x0, x1 - x0) + '" y="' + top + '" width="' + (x1 - x0) + '" height="' + (bot - top) + '" fill="#EADFD6" stroke="#3B2A32" stroke-width="2"/>';
    s += '<line x1="' + mx(x0, 0) + '" y1="' + (top + (bot - top) / 2) + '" x2="' + mx(x1, 0) + '" y2="' + (top + (bot - top) / 2) + '" stroke="#3B2A32" stroke-width="1.5"/>';
    s += '<line x1="' + mx(24, 0) + '" y1="22" x2="' + mx(296, 0) + '" y2="22" stroke="#3B2A32" stroke-width="3"/>';
    s += '<circle cx="' + mx(24, 0) + '" cy="22" r="4" fill="#3B2A32"/>';
    s += '<circle cx="' + mx(296, 0) + '" cy="22" r="4" fill="#3B2A32"/>';
    var n = c.panels, pw = (x1 - x0) / n, i, k, px, fill;
    for (i = 0; i < n; i++) {
      px = x0 + i * pw;
      fill = i % 2 === 0 ? '#B0577A' : '#8E4663';
      s += '<rect x="' + mx(px + 1, pw - 2) + '" y="26" width="' + (pw - 2) + '" height="' + (bot - 24) + '" fill="' + fill + '"/>';
      for (k = 1; k <= 2; k++) {
        var wx = px + pw * k / 3;
        s += '<line x1="' + mx(wx, 0) + '" y1="30" x2="' + mx(wx, 0) + '" y2="' + (bot - 4) + '" stroke="#F5EEF0" stroke-width="1" opacity="0.5"/>';
      }
    }
    el('wing').innerHTML = s;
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
    el('lwidth').textContent = t('lwidth'); el('lfull').textContent = t('lfull'); el('lbolt').textContent = t('lbolt');
    el('go').textContent = t('go');
    el('ffabric').textContent = t('ffabric'); el('fpanels').textContent = t('fpanels'); el('fleft').textContent = t('fleft');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hWidth').textContent = t('hWidth'); el('hFull').textContent = t('hFull');
    el('hBolt').textContent = t('hBolt'); el('hFabric').textContent = t('hFabric');
    el('hPanels').textContent = t('hPanels'); el('hPer').textContent = t('hPer'); el('hLeft').textContent = t('hLeft'); el('hDay').textContent = t('hDay');
    el('ewidth').textContent = t('ewidth'); el('efull').textContent = t('efull'); el('ebolt').textContent = t('ebolt');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.width) el('width').value = fmtInt(width);
    if (!touched.full) el('full').value = fmtTenths(fullTenths);
    if (!touched.bolt) el('bolt').value = fmtInt(bolt);

    el('vfabric').textContent = fmtInt(c.fabric);
    el('vpanels').textContent = fmtInt(c.panels);
    el('vleft').textContent = fmtInt(c.leftover);

    el('wholine').textContent = panelsText(c.panels) + ' ' + t('ofWord') + ' ' + fmtTenths(c.perPanelTenths) + ' ' + t('cm');
    el('chipline').textContent = t('windowWord') + ' ' + fmtInt(width) + ' ' + t('cm') + ' · ' +
      t('fullWord') + ' ' + fmtTenths(fullTenths) + ' · ' +
      t('boltWord') + ' ' + fmtInt(bolt) + ' ' + t('cm') + ' · ' +
      fmtInt(c.leftover) + ' ' + t('cm') + ' ' + t('overWord');

    drawWindow();
    renderCuts();
  }

  function cuts() { return store('setara_cuts_v1') || []; }
  function saveCuts(list) { store('setara_cuts_v1', list); }

  function renderCuts() {
    var list = cuts();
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
        '<td>' + fmtInt(r.width) + '</td>' +
        '<td>' + fmtTenths(r.fullTenths) + '</td>' +
        '<td>' + fmtInt(r.bolt) + '</td>' +
        '<td>' + fmtInt(r.fabric) + '</td>' +
        '<td>' + fmtInt(r.panels) + '</td>' +
        '<td>' + fmtTenths(r.perPanelTenths) + '</td>' +
        '<td>' + fmtInt(r.leftover) + '</td>' +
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
    var a = readNum('width'), b = readTenths('full'), c1 = readNum('bolt');
    el('ewidth').hidden = true; el('efull').hidden = true; el('ebolt').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.widthMin && a <= LIM.widthMax)) { el('ewidth').hidden = false; return; }
    if (!(b >= LIM.fullMin && b <= LIM.fullMax)) { el('efull').hidden = false; return; }
    if (!(c1 >= LIM.boltMin && c1 <= LIM.boltMax)) { el('ebolt').hidden = false; return; }
    width = a; fullTenths = b; bolt = c1;
    var c = compute();
    var list = cuts();
    var seq = store('setara_seq_v1') || 0;
    seq += 1;
    store('setara_seq_v1', seq);
    list.unshift({
      ref: 'STR-26-' + ('000' + seq).slice(-4), width: width, fullTenths: fullTenths, bolt: bolt,
      fabric: c.fabric, panels: c.panels, perPanelTenths: c.perPanelTenths, leftover: c.leftover, day: today()
    });
    saveCuts(list);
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
    var a = readNum('width'), b = readTenths('full'), c1 = readNum('bolt');
    if (a >= LIM.widthMin && a <= LIM.widthMax) width = a;
    if (b >= LIM.fullMin && b <= LIM.fullMax) fullTenths = b;
    if (c1 >= LIM.boltMin && c1 <= LIM.boltMax) bolt = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('width').addEventListener('input', function () { touched.width = true; live(); });
    el('full').addEventListener('input', function () { touched.full = true; live(); });
    el('bolt').addEventListener('input', function () { touched.bolt = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveCuts(cuts().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderCuts();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('setara.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('setara.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
