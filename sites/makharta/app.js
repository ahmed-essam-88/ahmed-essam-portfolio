(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'MAKHARTA', sub: 'turning shop', navBench: 'Bench', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Turning shop 01203151804', season: 'Tickets LAT-26',
      kicker: 'Turning shop · sample works',
      h1: 'Every pass takes a step, and the minutes follow the feed',
      lead: 'A shaft is turned at the cutting speed its metal allows, so the spindle speed falls as the diameter grows. Each pass runs the whole length at the feed you pick, which makes the minutes the passes times the length divided by the feed and the spindle speed. The price is those minutes at the shop rate.',
      sample: 'This is a sample works. The metals, the speeds and the job tickets are demo records kept in this browser only. No shaft is cut and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lmat: 'Material', ldia: 'Diameter (mm)', llen: 'Length (mm)', lfeed: 'Feed (mm per rev)', lpass: 'Passes',
      go: 'Turn the shaft and save a ticket',
      frpm: 'Spindle speed (rpm)', fmins: 'Cutting time (min)', fprice: 'Price (EGP)',
      chip: 'material · rpm · passes',
      th2: 'Tickets', tempty: 'No tickets yet. Turn a shaft on the Bench and it lands here.',
      hRef: 'Ref', hMat: 'Material', hSize: 'Sizes', hFeed: 'Feed', hPass: 'Passes', hRpm: 'RPM', hMin: 'Min', hPrice: 'Price (EGP)', hDay: 'Day',
      edia: 'Enter a diameter in whole millimetres, from 20 to 200.',
      elen: 'Enter a length in whole millimetres, from 10 to 500.',
      epass: 'That is too many passes for this diameter: the finished diameter has to stay at least 10 mm.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample works: the metals, the speeds and the job tickets are demo records kept in this browser. No shaft is cut and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use MAKHARTA (PDF)',
      mSteel: 'Steel', mAlu: 'Aluminium', mBrass: 'Brass', del: 'Delete', uRpm: 'rpm', uPass: 'passes'
    },
    ar: {
      brand: 'مخرطة', sub: 'ورشة خراطة', navBench: 'الماكينة', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'مخرطة 01203151804', season: 'تذاكر LAT-26',
      kicker: 'مخرطة · ورشة تجريبية',
      h1: 'كل قلامة بتاخد خطوة، والدقايق ماشية مع التغذية',
      lead: 'الشافت بيتخرط بسرعة قطع بتسمح بها الخامة، فسرعة الدوران بتنقص كل ما القطر يكبر. وكل قلامة بتمشي الطول كله على التغذية اللي تختارها، فالدقايق هي عدد القلامات في الطول مقسوم على التغذية وسرعة الدوران. والسعر هو الدقايق دي على سعر دقيقة الورشة.',
      sample: 'ده ورشة تجريبية. المعادن والسرعات وتذاكر الشغل سجلات تجريبية محفوظة في المتصفح ده بس. مفيش شافت بيتخرط ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lmat: 'الخامة', ldia: 'القطر (مم)', llen: 'الطول (مم)', lfeed: 'التغذية (مم/لفة)', lpass: 'عدد القلامات',
      go: 'اخرط الشافت واحفظ التذكرة',
      frpm: 'سرعة الدوران (لفة/دقيقة)', fmins: 'وقت الخراطة (دقيقة)', fprice: 'السعر (جنيه)',
      chip: 'الخامة · اللفة · القلامات',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. اخرط شافت من الماكينة وهتلاقيها هنا.',
      hRef: 'الرقم', hMat: 'الخامة', hSize: 'المقاسات', hFeed: 'التغذية', hPass: 'القلامات', hRpm: 'اللفة', hMin: 'الدقايق', hPrice: 'السعر (جنيه)', hDay: 'اليوم',
      edia: 'اكتب قطر بالمليمتر الصحيح، من ٢٠ لـ ٢٠٠.',
      elen: 'اكتب طول بالمليمتر الصحيح، من ١٠ لـ ٥٠٠.',
      epass: 'القلامات كتير على القطر ده: القطر النهائي لازم يفضل ١٠ مم على الأقل.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'ورشة تجريبية: المعادن والسرعات وتذاكر الشغل سجلات تجريبية محفوظة في المتصفح ده. مفيش شافت بيتخرط ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم مخرطة (PDF)',
      mSteel: 'صلب', mAlu: 'ألومنيوم', mBrass: 'نحاس', del: 'حذف', uRpm: 'لفة/دقيقة', uPass: 'قلامة'
    }
  };

  var lang = 'en';
  var mat = 'steel', dia = 50, len = 200, feed = 0.2, passes = 3;

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure and every chip label goes through fmt()/unit(), so the Arabic view never shows a Latin digit and never mixes a decimal with a thousands separator */
  var AR_D = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function fmt(n) {
    var s = String(n);
    if (lang !== 'ar') return s;
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      out += (c >= '0' && c <= '9') ? AR_D[+c] : c;
    }
    return out;
  }
  function fmtFeed(x) {
    var s = (Math.round(x * 100) / 100).toFixed(2).replace(/0$/, '');
    if (lang === 'ar') return s.replace('0.', '٠٫').replace(/[0-9]/g, function (c) { return AR_D[+c]; });
    return s;
  }
  function matName(id) {
    if (id === 'steel') return t('mSteel');
    if (id === 'alu') return t('mAlu');
    return t('mBrass');
  }
  function dayString(o) {
    return fmt(o.d) + ' ' + MONTHS[lang][o.m] + ' ' + fmt(o.y);
  }
  function today() {
    var n = new Date();
    return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() };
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

  function compute() {
    var m = matById(mat);
    var c = cutFor(dia, len, feed, passes, m.vc);
    var price = c.mins * m.rate;
    return { rpm: c.rpm, mins: c.mins, price: price, rate: m.rate };
  }

  function drawShaft() {
    var H = 24 + (dia / 200) * 46;
    var base = 98, x0 = 24, totalW = 256;
    var segW = 26, zone = Math.min(120, passes * segW);
    var xEnd = x0 + totalW;
    var g = el('shaftg');
    var s = '';
    s += '<rect x="' + x0 + '" y="' + (base - H) + '" width="' + (totalW - zone) + '" height="' + H + '" fill="#8C939A" stroke="#2B2F33" stroke-width="1.5"/>';
    var zoneStart = xEnd - zone;
    for (var i = 0; i < passes; i++) {
      var h = H * (passes - i) / (passes + 1);
      var x = zoneStart + i * (zone / passes);
      s += '<rect x="' + x + '" y="' + (base - h) + '" width="' + (zone / passes) + '" height="' + h + '" fill="' + (i === passes - 1 ? '#E0A21B' : '#8C939A') + '" stroke="#2B2F33" stroke-width="1.5"/>';
    }
    g.innerHTML = s;
    var toolX = zoneStart - 2;
    var cutTop = base - H * (passes) / (passes + 1);
    var tg = el('toolg');
    tg.innerHTML =
      '<rect x="' + (toolX - 12) + '" y="' + (cutTop - 22) + '" width="12" height="22" fill="#2B2F33"/>' +
      '<polygon points="' + toolX + ',' + cutTop + ' ' + (toolX + 9) + ',' + (cutTop - 5) + ' ' + (toolX + 9) + ',' + (cutTop + 5) + '" fill="#2B2F33"/>' +
      '<line x1="' + (toolX + 16) + '" y1="26" x2="' + (toolX + 4) + '" y2="' + (cutTop - 2) + '" stroke="#2E9EAD" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="' + (toolX + 26) + '" y1="26" x2="' + (toolX + 10) + '" y2="' + (cutTop - 2) + '" stroke="#2E9EAD" stroke-width="1.4" stroke-dasharray="3 4" opacity=".7"/>';
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navbench').textContent = t('navBench');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lmat').textContent = t('lmat');
    el('ldia').textContent = t('ldia');
    el('llen').textContent = t('llen');
    el('lfeed').textContent = t('lfeed');
    el('lpass').textContent = t('lpass');
    el('go').textContent = t('go');
    el('frpm').textContent = t('frpm');
    el('fmins').textContent = t('fmins');
    el('fprice').textContent = t('fprice');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hMat').textContent = t('hMat');
    el('hSize').textContent = t('hSize'); el('hFeed').textContent = t('hFeed');
    el('hPass').textContent = t('hPass'); el('hRpm').textContent = t('hRpm');
    el('hMin').textContent = t('hMin'); el('hPrice').textContent = t('hPrice');
    el('hDay').textContent = t('hDay');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');
    el('edia').textContent = t('edia');
    el('elen').textContent = t('elen');

    var mb = '';
    for (var i = 0; i < MATS.length; i++) {
      mb += '<button type="button" data-mat="' + MATS[i].id + '" class="' + (mat === MATS[i].id ? 'on' : '') + '">' + matName(MATS[i].id) + '</button>';
    }
    el('mats').innerHTML = mb;
    var fb = '';
    for (var j = 0; j < FEEDS.length; j++) {
      fb += '<button type="button" data-feed="' + FEEDS[j] + '" class="' + (Math.abs(feed - FEEDS[j]) < 1e-9 ? 'on' : '') + '">' + fmtFeed(FEEDS[j]) + '</button>';
    }
    el('feeds').innerHTML = fb;
    var pb = '';
    for (var k = 1; k <= 6; k++) {
      pb += '<button type="button" data-pass="' + k + '" class="' + (passes === k ? 'on' : '') + '">' + fmt(k) + '</button>';
    }
    el('passes').innerHTML = pb;

    el('chipmat').textContent = matName(mat) + ' · ' + fmt(c.rpm) + ' ' + t('uRpm') + ' · ' + fmt(passes) + ' ' + t('uPass');
    el('vrpm').textContent = fmt(c.rpm);
    el('vmins').textContent = fmt(c.mins);
    el('vprice').textContent = fmt(c.price);
    drawShaft();
    renderTickets();
  }

  function tickets() { return store('makharta_tickets_v1') || []; }
  function saveTickets(list) { store('makharta_tickets_v1', list); }

  function renderTickets() {
    var list = tickets();
    var tb = el('tbody');
    if (!list.length) {
      el('ttable').hidden = true;
      el('tempty').hidden = false;
      tb.innerHTML = '';
      return;
    }
    el('ttable').hidden = false;
    el('tempty').hidden = true;
    var s = '';
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      s += '<tr>' +
        '<td class="num"><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td>' + matName(r.mat) + '</td>' +
        '<td class="num">' + fmt(r.d) + ' × ' + fmt(r.l) + '</td>' +
        '<td class="num">' + fmtFeed(r.feed) + '</td>' +
        '<td class="num">' + fmt(r.passes) + '</td>' +
        '<td class="num">' + fmt(r.rpm) + '</td>' +
        '<td class="num">' + fmt(r.mins) + '</td>' +
        '<td class="num">' + fmt(r.price) + '</td>' +
        '<td>' + dayString(r.day) + '</td>' +
        '<td><button type="button" data-del="' + r.ref + '">' + t('del') + '</button></td>' +
        '</tr>';
    }
    tb.innerHTML = s;
  }

  function showMsg(text) {
    var m = el('msg');
    m.textContent = text;
    m.hidden = false;
  }

  function readNum(id) {
    var v = el(id).value.replace(/[٠-٩]/g, function (c) { return String(AR_D.indexOf(c)); }).replace(/[^\d]/g, '');
    return v ? parseInt(v, 10) : NaN;
  }

  function attempt() {
    var d = readNum('dia'), l = readNum('len');
    el('edia').hidden = true; el('elen').hidden = true; el('msg').hidden = true;
    if (!(d >= LIM.dMin && d <= LIM.dMax)) { el('edia').hidden = false; return; }
    if (!(l >= LIM.lMin && l <= LIM.lMax)) { el('elen').hidden = false; return; }
    if (d - 2 * passes < LIM.dFloor) {
      var e = el('edia');
      e.textContent = t('epass');
      e.hidden = false;
      return;
    }
    dia = d; len = l;
    var c = compute();
    var list = tickets();
    var seq = store('makharta_seq_v1') || 0;
    seq += 1;
    store('makharta_seq_v1', seq);
    var ref = 'LAT-26-' + ('000' + seq).slice(-4);
    list.unshift({
      ref: ref, mat: mat, d: dia, l: len, feed: feed, passes: passes,
      rpm: c.rpm, mins: c.mins, price: c.price, day: today()
    });
    saveTickets(list);
    el('edia').textContent = t('edia');
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var bench = route !== '#/tickets';
    el('bench').hidden = !bench;
    el('tickets').hidden = bench;
    el('navbench').className = bench ? 'on' : '';
    el('navtickets').className = bench ? '' : 'on';
  }

  function wire() {
    el('mats').addEventListener('click', function (e) {
      var b = e.target.closest('[data-mat]'); if (!b) return;
      mat = b.getAttribute('data-mat'); el('msg').hidden = true; render();
    });
    el('feeds').addEventListener('click', function (e) {
      var b = e.target.closest('[data-feed]'); if (!b) return;
      feed = parseFloat(b.getAttribute('data-feed')); el('msg').hidden = true; render();
    });
    el('passes').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pass]'); if (!b) return;
      passes = parseInt(b.getAttribute('data-pass'), 10); el('msg').hidden = true; render();
    });
    el('go').addEventListener('click', attempt);
    function live() {
      var d = readNum('dia'), l = readNum('len');
      if (d >= LIM.dMin && d <= LIM.dMax) dia = d;
      if (l >= LIM.lMin && l <= LIM.lMax) len = l;
      el('msg').hidden = true;
      render();
    }
    el('dia').addEventListener('input', live);
    el('len').addEventListener('input', live);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      var list = tickets().filter(function (r) { return r.ref !== ref; });
      saveTickets(list);
      showMsg(t('deleted'));
      renderTickets();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('makharta.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      el('edia').textContent = t('edia');
      el('elen').textContent = t('elen');
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('makharta.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
