(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };
  var DAYNAMES = {
    en: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    ar: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
  };
  var DAYSHORT = {
    en: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    ar: ['السبت', 'الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة']
  };

  var T = {
    en: {
      brand: 'USBU', sub: 'week of hours', navWeek: 'Week', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Week of hours 01203151804', season: 'Tickets USB-26',
      kicker: 'Week of hours · sample week',
      h1: 'Seven columns, one week',
      lead: 'One column for every day of the week, from Saturday to Friday, each drawn against a sixteen-hour top so the bars compare. The busiest day is gold and the dashed line is the average a day. Type the hours you worked each day.',
      sample: 'This is a sample week. The weeks and the tickets are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to report hours on.',
      lhours: 'Hours a day, Saturday to Friday',
      go: 'Work out the week and save a ticket',
      ftotal: 'Hours in the week', favg: 'Average a day', fbest: 'Busiest day',
      th2: 'Tickets', tempty: 'No tickets yet. Work out a week and it lands here.',
      hRef: 'Ref', hHours: 'Hours', hTotal: 'Total', hAvg: 'Average', hBest: 'Busiest', hDay: 'Day',
      ehours: 'Enter hours from 0 to 16 for every day.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample week: the weeks and the tickets are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use USBU (PDF)',
      hours: 'hours', hour: 'hour', none: 'no hours yet', top: 'the top of the chart is 16 hours', del: 'Delete'
    },
    ar: {
      brand: 'أسبوع', sub: 'ساعات الأسبوع', navWeek: 'الأسبوع', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'ساعات الأسبوع 01203151804', season: 'تذاكر USB-26',
      kicker: 'ساعات الأسبوع · أسبوع تجريبي',
      h1: 'سبع أعمدة، أسبوع واحد',
      lead: 'عمود لكل يوم في الأسبوع، من السبت للجمعة، وكل عمود مرسوم على قمة ١٦ ساعة عشان الأعمدة تتقارن. وأكتر يوم مشغول بالذهبي والخط المتقطع هو المتوسط في اليوم. اكتب ساعات شغلك كل يوم.',
      sample: 'ده أسبوع تجريبي. الأسابيع والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تبلّغ بيه بساعاتك.',
      lhours: 'ساعات اليوم، من السبت للجمعة',
      go: 'احسب الأسبوع واحفظ تذكرة',
      ftotal: 'ساعات الأسبوع', favg: 'المتوسط في اليوم', fbest: 'أكتر يوم مشغول',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. احسب أسبوع وهتلاقيها هنا.',
      hRef: 'الرقم', hHours: 'الساعات', hTotal: 'الإجمالي', hAvg: 'المتوسط', hBest: 'المشغول', hDay: 'اليوم',
      ehours: 'اكتب ساعات من ٠ لـ ١٦ لكل يوم.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'أسبوع تجريبي: الأسابيع والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم أسبوع (PDF)',
      hours: 'ساعات', hour: 'ساعة', none: 'مفيش ساعات لسه', top: 'قمة الرسم ١٦ ساعة', del: 'حذف'
    }
  };

  var lang = 'en';
  var hours = [8, 8, 8, 8, 8, 4, 0];
  var touched = [false, false, false, false, false, false, false];

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure goes through these, so the Arabic view never shows a Latin digit and no figure carries a thousands separator */
  var AR_D = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function digits(s) {
    if (lang !== 'ar') return s;
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      out += (c >= '0' && c <= '9') ? AR_D[+c] : c;
    }
    return out;
  }
  function fmtInt(n) { return digits(String(n)); }
  function fmtTenths(tn) {
    var whole = Math.floor(tn / 10), frac = tn % 10;
    if (frac === 0) return fmtInt(String(whole));
    return digits(String(whole)) + (lang === 'ar' ? '\u066B' : '.') + digits(String(frac));
  }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function hoursText(n) { return fmtInt(n) + ' ' + (n === 1 ? t('hour') : t('hours')); }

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

  function compute() { return week(hours); }

  function buildInputs() {
    var g = el('grid7');
    if (g.getAttribute('data-built') === '1') {
      for (var j = 0; j < 7; j++) {
        g.querySelector('[data-lbl="' + j + '"]').textContent = DAYNAMES[lang][j];
        if (!touched[j]) {
          var inp = g.querySelector('#h' + j);
          inp.value = fmtInt(hours[j]);
          inp.defaultValue = fmtInt(hours[j]);
          inp.setAttribute('value', fmtInt(hours[j]));
        }
      }
      return;
    }
    var s = '';
    for (var i = 0; i < 7; i++) {
      s += '<div class="cell"><span data-lbl="' + i + '"></span><input type="text" inputmode="numeric" id="h' + i + '" value="' + fmtInt(hours[i]) + '"></div>';
    }
    g.innerHTML = s;
    g.setAttribute('data-built', '1');
    for (var k = 0; k < 7; k++) {
      (function (idx) {
        el('h' + idx).addEventListener('input', function () { touched[idx] = true; live(); });
      })(k);
    }
    for (var m = 0; m < 7; m++) g.querySelector('[data-lbl="' + m + '"]').textContent = DAYNAMES[lang][m];
    for (var q = 0; q < 7; q++) { el('h' + q).value = fmtInt(hours[q]); el('h' + q).defaultValue = fmtInt(hours[q]); }
  }

  function drawChart() {
    var c = compute();
    var cols = el('cols');
    var s = '';
    for (var i = 0; i < 7; i++) {
      var pct = Math.round((hours[i] / LIM.top) * 100);
      s += '<div class="col"><div class="bar' + (i === c.best && c.total > 0 ? ' best' : '') + '" style="height:' + pct + '%"></div>' +
        '<b>' + fmtInt(hours[i]) + '</b><span>' + DAYSHORT[lang][i] + '</span></div>';
    }
    cols.innerHTML = s;
    var apct = (c.avg / LIM.top) * 100;
    el('avgline').style.bottom = apct + '%';
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navweek').textContent = t('navWeek');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lhours').textContent = t('lhours');
    el('go').textContent = t('go');
    el('ftotal').textContent = t('ftotal');
    el('favg').textContent = t('favg');
    el('fbest').textContent = t('fbest');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hHours').textContent = t('hHours');
    el('hTotal').textContent = t('hTotal'); el('hAvg').textContent = t('hAvg');
    el('hBest').textContent = t('hBest'); el('hDay').textContent = t('hDay');
    el('ehours').textContent = t('ehours');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    buildInputs();

    el('vtotal').textContent = fmtInt(c.total);
    el('vavg').textContent = fmtTenths(c.avgTenths);
    el('vbest').textContent = c.total === 0 ? t('none') : DAYNAMES[lang][c.best];
    el('wholine').textContent = c.total === 0 ? t('none') : DAYNAMES[lang][c.best] + ' · ' + hoursText(c.bestHours);
    el('chipline').textContent = t('top') + ' · ' + hoursText(c.total);
    drawChart();
    renderTickets();
  }

  function tickets() { return store('usbu_tickets_v1') || []; }
  function saveTickets(list) { store('usbu_tickets_v1', list); }

  function renderTickets() {
    var list = tickets();
    var tb = el('tbody');
    if (!list.length) {
      el('ttable').hidden = true; el('tempty').hidden = false; tb.innerHTML = '';
      return;
    }
    el('ttable').hidden = false; el('tempty').hidden = true;
    var s = '';
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      var hs = '';
      for (var j = 0; j < 7; j++) hs += (j ? ' · ' : '') + fmtInt(r.hours[j]);
      s += '<tr>' +
        '<td class="num"><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td class="num">' + hs + '</td>' +
        '<td class="num">' + fmtInt(r.total) + '</td>' +
        '<td class="num">' + fmtTenths(r.avgTenths) + '</td>' +
        '<td>' + DAYNAMES[lang][r.best] + '</td>' +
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
    var vals = [], ok = true, i;
    for (i = 0; i < 7; i++) {
      var v = readNum('h' + i);
      vals.push(v);
      if (!(v >= LIM.dayMin && v <= LIM.dayMax)) ok = false;
    }
    el('ehours').hidden = true; el('msg').hidden = true;
    if (!ok) { el('ehours').hidden = false; return; }
    hours = vals;
    var c = compute();
    var list = tickets();
    var seq = store('usbu_seq_v1') || 0;
    seq += 1;
    store('usbu_seq_v1', seq);
    list.unshift({
      ref: 'USB-26-' + ('000' + seq).slice(-4), hours: vals.slice(0), total: c.total,
      avgTenths: c.avgTenths, best: c.best, day: today()
    });
    saveTickets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var weekView = route !== '#/tickets';
    el('weekview').hidden = !weekView;
    el('tickets').hidden = weekView;
    el('navweek').className = weekView ? 'on' : '';
    el('navtickets').className = weekView ? '' : 'on';
  }

  function live() {
    for (var i = 0; i < 7; i++) {
      var v = readNum('h' + i);
      if (v >= LIM.dayMin && v <= LIM.dayMax) hours[i] = v;
    }
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveTickets(tickets().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderTickets();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('usbu.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('usbu.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
