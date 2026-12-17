(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'MASAR', sub: 'route line', navRoute: 'Route', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Route line 01203151804', season: 'Tickets MSR-26',
      kicker: 'Route line · sample run',
      h1: 'The route, leg by leg',
      lead: 'One dot for every leg of the route. The legs behind you are filled amber, the station you are at is ringed, the ones ahead are hollow. Give the number of legs, the minutes a leg, how many legs are done and the hour you started.',
      sample: 'This is a sample run. The runs and the tickets are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a driver on.',
      llegs: 'Legs on the route', lper: 'Minutes a leg', ldone: 'Legs done', lstart: 'Started at (hour)',
      go: 'Work out the route and save a ticket',
      fdone: 'Minutes done', fleft: 'Minutes left', farr: 'Arrival clock',
      th2: 'Tickets', tempty: 'No tickets yet. Work out a route and it lands here.',
      hRef: 'Ref', hLegs: 'Legs', hPer: 'Min a leg', hDone: 'Done', hStart: 'Start', hDoneMin: 'Done min', hLeftMin: 'Left min', hArr: 'Arrive', hDay: 'Day',
      elegs: 'Enter legs from 1 to 12.',
      eper: 'Enter minutes a leg from 1 to 60.',
      edone: 'Enter legs done from 0 to the number of legs.',
      estart: 'Enter a start hour from 0 to 23.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample run: the runs and the tickets are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use MASAR (PDF)',
      legsWord: 'legs', legWord: 'leg', minutes: 'minutes', minute: 'minute', perLegWord: 'each',
      at: 'at', doneWord: 'done', leftWord: 'left', arriveAt: 'arrive', del: 'Delete'
    },
    ar: {
      brand: 'مسار', sub: 'خط المسار', navRoute: 'المسار', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'خط المسار 01203151804', season: 'تذاكر MSR-26',
      kicker: 'خط المسار · مشوار تجريبي',
      h1: 'المسار مرحلة مرحلة',
      lead: 'نقطة لكل مرحلة في المسار. المراحل اللي وراك مليانة نحاسي، والمحطة اللي انت فيها بإطار، واللي جاي فاضية. اكتب عدد المراحل ودقايق المرحلة وكام مرحلة خلصت والساعة اللي بدأت فيها.',
      sample: 'ده مشوار تجريبي. المشاوير والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على سواق.',
      llegs: 'مراحل المسار', lper: 'دقايق المرحلة', ldone: 'مراحل خلصت', lstart: 'بدأت الساعة',
      go: 'احسب المسار واحفظ تذكرة',
      fdone: 'دقايق خلصت', fleft: 'دقايق فاضلة', farr: 'ساعة الوصول',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. احسب مسار وهتلاقيها هنا.',
      hRef: 'الرقم', hLegs: 'المراحل', hPer: 'دقايق المرحلة', hDone: 'خلصت', hStart: 'البداية', hDoneMin: 'دقايق خلصت', hLeftMin: 'دقايق فاضلة', hArr: 'الوصول', hDay: 'اليوم',
      elegs: 'اكتب مراحل من ١ لـ ١٢.',
      eper: 'اكتب دقايق المرحلة من ١ لـ ٦٠.',
      edone: 'اكتب مراحل خلصت من ٠ لـ عدد المراحل.',
      estart: 'اكتب ساعة بداية من ٠ لـ ٢٣.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'مشوار تجريبي: المشاوير والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم مسار (PDF)',
      legsWord: 'مراحل', legWord: 'مرحلة', minutes: 'دقيقة', minute: 'دقيقة', perLegWord: 'للمرحلة',
      at: 'الساعة', doneWord: 'خلصت', leftWord: 'فاضلة', arriveAt: 'الوصول', del: 'حذف'
    }
  };

  var lang = 'en';
  var legs = 6, per = 15, done = 2, start = 9;
  var touched = { legs: false, per: false, done: false, start: false };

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
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clock(h, m) { return digits(pad2(h) + ':' + pad2(m)); }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function minsText(n) { return fmtInt(n) + ' ' + t('minutes'); }
  function legsText(n) {
    if (lang === 'ar') {
      if (n === 2) return 'مرحلتين';
      return fmtInt(n) + ' ' + (n === 1 ? t('legWord') : t('legsWord'));
    }
    return fmtInt(n) + ' ' + (n === 1 ? t('legWord') : t('legsWord'));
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

  function compute() { return route(legs, per, done, start); }

  function drawLine() {
    var c = compute();
    var x0 = 26, x1 = 294, y = 40;
    var step = legs > 1 ? (x1 - x0) / (legs - 1) : 0;
    function px(i) { return lang === 'ar' ? x1 - i * step : x0 + i * step; }
    var s = '';
    if (legs > 1) {
      s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="#2C5B55" stroke-width="2"/>';
    }
    for (var i = 0; i < legs; i++) {
      var x = legs > 1 ? px(i) : 160;
      var fill, stroke = '#2C5B55', sw = 2;
      if (i < done) { fill = '#E0A458'; stroke = '#E0A458'; }
      else if (i === done) { fill = '#0C2725'; stroke = '#E0A458'; sw = 3; }
      else { fill = '#0C2725'; stroke = '#7FB3A6'; }
      var r = (i === done) ? 8 : 6;
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
      s += '<text x="' + x.toFixed(1) + '" y="70" font-family="Courier New,monospace" font-size="11" fill="#9FC2BA" text-anchor="middle">' + fmtInt(i + 1) + '</text>';
    }
    el('lineg').innerHTML = s;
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
    el('llegs').textContent = t('llegs'); el('lper').textContent = t('lper');
    el('ldone').textContent = t('ldone'); el('lstart').textContent = t('lstart');
    el('go').textContent = t('go');
    el('fdone').textContent = t('fdone');
    el('fleft').textContent = t('fleft');
    el('farr').textContent = t('farr');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hLegs').textContent = t('hLegs');
    el('hPer').textContent = t('hPer'); el('hDone').textContent = t('hDone');
    el('hStart').textContent = t('hStart'); el('hDoneMin').textContent = t('hDoneMin');
    el('hLeftMin').textContent = t('hLeftMin'); el('hArr').textContent = t('hArr');
    el('hDay').textContent = t('hDay');
    el('elegs').textContent = t('elegs'); el('eper').textContent = t('eper');
    el('edone').textContent = t('edone'); el('estart').textContent = t('estart');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.legs) el('legs').value = fmtInt(legs);
    if (!touched.per) el('per').value = fmtInt(per);
    if (!touched.done) el('done').value = fmtInt(done);
    if (!touched.start) el('start').value = fmtInt(start);

    el('vdone').textContent = fmtInt(c.doneMin);
    el('vleft').textContent = fmtInt(c.leftMin);
    el('varr').textContent = clock(c.arrH, c.arrM);
    el('wholine').textContent = legsText(done) + ' ' + t('doneWord') + ' · ' + legsText(legs - done) + ' ' + t('leftWord');
    el('chipline').textContent = legsText(legs) + ' · ' + minsText(per) + ' ' + t('perLegWord') + ' · ' + t('at') + ' ' + clock(start, 0);
    drawLine();
    renderTickets();
  }

  function tickets() { return store('masar_tickets_v1') || []; }
  function saveTickets(list) { store('masar_tickets_v1', list); }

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
      s += '<tr>' +
        '<td class="num"><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td class="num">' + fmtInt(r.legs) + '</td>' +
        '<td class="num">' + fmtInt(r.per) + '</td>' +
        '<td class="num">' + fmtInt(r.done) + '</td>' +
        '<td class="num">' + clock(r.start, 0) + '</td>' +
        '<td class="num">' + fmtInt(r.doneMin) + '</td>' +
        '<td class="num">' + fmtInt(r.leftMin) + '</td>' +
        '<td class="num">' + clock(r.arrH, r.arrM) + '</td>' +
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
    var a = readNum('legs'), b = readNum('per'), c1 = readNum('done'), d = readNum('start');
    el('elegs').hidden = true; el('eper').hidden = true; el('edone').hidden = true; el('estart').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.legsMin && a <= LIM.legsMax)) { el('elegs').hidden = false; return; }
    if (!(b >= LIM.perMin && b <= LIM.perMax)) { el('eper').hidden = false; return; }
    if (!(c1 >= 0 && c1 <= a)) { el('edone').hidden = false; return; }
    if (!(d >= LIM.startMin && d <= LIM.startMax)) { el('estart').hidden = false; return; }
    legs = a; per = b; done = c1; start = d;
    var c = compute();
    var list = tickets();
    var seq = store('masar_seq_v1') || 0;
    seq += 1;
    store('masar_seq_v1', seq);
    list.unshift({
      ref: 'MSR-26-' + ('000' + seq).slice(-4), legs: legs, per: per, done: done, start: start,
      doneMin: c.doneMin, leftMin: c.leftMin, arrH: c.arrH, arrM: c.arrM, day: today()
    });
    saveTickets(list);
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
    var a = readNum('legs'), b = readNum('per'), c1 = readNum('done'), d = readNum('start');
    if (a >= LIM.legsMin && a <= LIM.legsMax) legs = a;
    if (b >= LIM.perMin && b <= LIM.perMax) per = b;
    if (c1 >= 0 && c1 <= legs) done = c1;
    if (d >= LIM.startMin && d <= LIM.startMax) start = d;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('legs').addEventListener('input', function () { touched.legs = true; live(); });
    el('per').addEventListener('input', function () { touched.per = true; live(); });
    el('done').addEventListener('input', function () { touched.done = true; live(); });
    el('start').addEventListener('input', function () { touched.start = true; live(); });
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
      store('masar.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('masar.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
