(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SHIFT', sub: 'shift rail', navRail: 'Rail', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Shift rail 01203151804', season: 'Tickets SFT-26',
      kicker: 'Shift rail · sample day',
      h1: 'Two shifts on one rail',
      lead: 'Each person works a whole number of hours from a start hour. The rail is one day: the sky bar is the first person, the coral bar is the second, and the mint band is the hours both are on. A shift that runs past midnight is drawn in two pieces.',
      sample: 'This is a sample day. The shifts and the tickets are demo records kept in this browser only. Nobody is rostered and nothing is sent. 01203151804 is a contact number, not a number to call a shift in to.',
      ls1: 'First person starts at (hour)', ll1: 'First person works (hours)', ls2: 'Second person starts at (hour)', ll2: 'Second person works (hours)',
      go: 'Work out the overlap and save a ticket',
      fover: 'Hours both are on', fhand: 'Second one starts', funion: 'Hours covered between them',
      th2: 'Tickets', tempty: 'No tickets yet. Work out an overlap and it lands here.',
      hRef: 'Ref', hA: 'First', hB: 'Second', hOver: 'Overlap', hHand: 'Handover', hUnion: 'Covered', hDay: 'Day',
      es1: 'Enter a start hour from 0 to 23.', el1: 'Enter a shift of 1 to 12 hours.',
      es2: 'Enter a start hour from 0 to 23.', el2: 'Enter a shift of 1 to 12 hours.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample day: the shifts and the tickets are demo records kept in this browser. Nobody is rostered and nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use SHIFT (PDF)',
      hours: 'hours', hour: 'hour', first: 'First', second: 'Second', from: 'from', to: 'to', shared: 'shared', startsAt: 'the second one starts at', del: 'Delete'
    },
    ar: {
      brand: 'شيفت', sub: 'خط الشيفتات', navRail: 'الخط', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'خط الشيفتات 01203151804', season: 'تذاكر SFT-26',
      kicker: 'خط الشيفتات · يوم تجريبي',
      h1: 'شيفتين على خط واحد',
      lead: 'كل واحد بيشتغل عدد ساعات صحيح من ساعة بداية. والخط هو اليوم: الشريط السماوي أول واحد، والشريط المرجاني التاني، والشريط النعناعي هو الساعات اللي الاتنين فيها. والشيفت اللي بيعدي نص الليل بيترسم على قطعتين.',
      sample: 'ده يوم تجريبي. الشيفتات والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حد متكلف ولا حاجة بتتبعت. 01203151804 رقم للتواصل بس، مش رقم تبلغ بيه إنك مش جاي.',
      ls1: 'أول واحد بيبدأ الساعة', ll1: 'أول واحد بيشتغل (ساعات)', ls2: 'تاني واحد بيبدأ الساعة', ll2: 'تاني واحد بيشتغل (ساعات)',
      go: 'احسب التقاطع واحفظ تذكرة',
      fover: 'ساعات الاتنين فيها', fhand: 'التاني بيبدأ', funion: 'ساعات متغطية بينهم',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. احسب تقاطع وهتلاقيها هنا.',
      hRef: 'الرقم', hA: 'الأول', hB: 'التاني', hOver: 'التقاطع', hHand: 'التسليم', hUnion: 'المتغطي', hDay: 'اليوم',
      es1: 'اكتب ساعة بداية من ٠ لـ ٢٣.', el1: 'اكتب شيفت من ١ لـ ١٢ ساعة.',
      es2: 'اكتب ساعة بداية من ٠ لـ ٢٣.', el2: 'اكتب شيفت من ١ لـ ١٢ ساعة.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'يوم تجريبي: الشيفتات والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش حد متكلف ولا حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم شيفت (PDF)',
      hours: 'ساعات', hour: 'ساعة', first: 'الأول', second: 'التاني', from: 'من', to: 'لـ', shared: 'مشتركين', startsAt: 'التاني بيبدأ', del: 'حذف'
    }
  };

  var lang = 'en';
  var s1 = 8, l1 = 8, s2 = 14, l2 = 6;
  var touched = { s1: false, l1: false, s2: false, l2: false };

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
  function clock(h) { return digits(pad2(h % 24) + ':00'); }
  function endHour(s, l) { return (s + l) % 24; }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function hoursText(n) {
    var w;
    if (lang === 'ar') {
      if (n === 2) return 'ساعتين';
      w = n === 1 ? 'ساعة' : (n <= 10 ? 'ساعات' : 'ساعة');
      return fmtInt(n) + ' ' + w;
    }
    return fmtInt(n) + ' ' + (n === 1 ? t('hour') : t('hours'));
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

  function compute() { return shifts(s1, l1, s2, l2); }

  function drawRail() {
    var c = compute();
    var x0 = 20, x1 = 300, step = (x1 - x0) / 24;
    function px(h) { return lang === 'ar' ? x1 - h * step : x0 + h * step; }
    function rect(a, b, y, h, fill, stroke, sw) {
      var xa = px(a), xb = px(b);
      var left = Math.min(xa, xb), w = Math.abs(xb - xa);
      return '<rect x="' + left.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + h +
        '" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (sw || 1) + '"/>';
    }
    var s = '';
    s += rect(0, 24, 108, 2, '#2C3A52', '#2C3A52', 0);
    var i;
    for (i = 0; i < c.b1.length; i++) s += rect(c.b1[i][0], c.b1[i][1], 30, 24, '#4C8DF6', '#4C8DF6', 0);
    for (i = 0; i < c.b2.length; i++) s += rect(c.b2[i][0], c.b2[i][1], 62, 24, '#F2694C', '#F2694C', 0);
    for (i = 0; i < 24; i++) {
      if (covered(s1, l1)[i] && covered(s2, l2)[i]) s += rect(i, i + 1, 96, 10, '#35C08E', '#35C08E', 0);
    }
    var font = lang === 'ar' ? 'Segoe UI,Tahoma,Arial' : 'Courier New,monospace';
    for (i = 0; i <= 24; i += 3) {
      var x = px(i);
      s += '<line x1="' + x.toFixed(1) + '" y1="108" x2="' + x.toFixed(1) + '" y2="114" stroke="#2C3A52" stroke-width="1"/>';
      s += '<text x="' + x.toFixed(1) + '" y="132" font-family="' + font + '" font-size="11" fill="#93A1B8" text-anchor="middle">' + digits(String(i)) + '</text>';
    }
    el('railg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navrail').textContent = t('navRail');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('ls1').textContent = t('ls1'); el('ll1').textContent = t('ll1');
    el('ls2').textContent = t('ls2'); el('ll2').textContent = t('ll2');
    el('go').textContent = t('go');
    el('fover').textContent = t('fover');
    el('fhand').textContent = t('fhand');
    el('funion').textContent = t('funion');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hA').textContent = t('hA');
    el('hB').textContent = t('hB'); el('hOver').textContent = t('hOver');
    el('hHand').textContent = t('hHand'); el('hUnion').textContent = t('hUnion');
    el('hDay').textContent = t('hDay');
    el('es1').textContent = t('es1'); el('el1').textContent = t('el1');
    el('es2').textContent = t('es2'); el('el2').textContent = t('el2');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.s1) el('s1').value = fmtInt(s1);
    if (!touched.l1) el('l1').value = fmtInt(l1);
    if (!touched.s2) el('s2').value = fmtInt(s2);
    if (!touched.l2) el('l2').value = fmtInt(l2);

    el('vover').textContent = fmtInt(c.overlap);
    el('vhand').textContent = clock(c.handover);
    el('vunion').textContent = fmtInt(c.union);
    el('wholine').textContent = hoursText(c.overlap) + ' ' + t('shared') + ' · ' + t('startsAt') + ' ' + clock(c.handover);
    el('chipline').textContent = t('first') + ' ' + t('from') + ' ' + clock(s1) + ' ' + t('to') + ' ' + clock(endHour(s1, l1)) +
      ' · ' + t('second') + ' ' + t('from') + ' ' + clock(s2) + ' ' + t('to') + ' ' + clock(endHour(s2, l2));
    drawRail();
    renderTickets();
  }

  function tickets() { return store('shift_tickets_v1') || []; }
  function saveTickets(list) { store('shift_tickets_v1', list); }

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
        '<td class="num">' + clock(r.s1) + ' · ' + hoursText(r.l1) + '</td>' +
        '<td class="num">' + clock(r.s2) + ' · ' + hoursText(r.l2) + '</td>' +
        '<td class="num">' + hoursText(r.over) + '</td>' +
        '<td class="num">' + clock(r.hand) + '</td>' +
        '<td class="num">' + hoursText(r.union) + '</td>' +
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
    var a1 = readNum('s1'), b1 = readNum('l1'), a2 = readNum('s2'), b2 = readNum('l2');
    el('es1').hidden = true; el('el1').hidden = true; el('es2').hidden = true; el('el2').hidden = true; el('msg').hidden = true;
    if (!(a1 >= LIM.hourMin && a1 <= LIM.hourMax)) { el('es1').hidden = false; return; }
    if (!(b1 >= LIM.lenMin && b1 <= LIM.lenMax)) { el('el1').hidden = false; return; }
    if (!(a2 >= LIM.hourMin && a2 <= LIM.hourMax)) { el('es2').hidden = false; return; }
    if (!(b2 >= LIM.lenMin && b2 <= LIM.lenMax)) { el('el2').hidden = false; return; }
    s1 = a1; l1 = b1; s2 = a2; l2 = b2;
    var c = compute();
    var list = tickets();
    var seq = store('shift_seq_v1') || 0;
    seq += 1;
    store('shift_seq_v1', seq);
    list.unshift({
      ref: 'SFT-26-' + ('000' + seq).slice(-4), s1: s1, l1: l1, s2: s2, l2: l2,
      over: c.overlap, hand: c.handover, union: c.union, day: today()
    });
    saveTickets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var railView = route !== '#/tickets';
    el('railview').hidden = !railView;
    el('tickets').hidden = railView;
    el('navrail').className = railView ? 'on' : '';
    el('navtickets').className = railView ? '' : 'on';
  }

  function wire() {
    function live() {
      var a1 = readNum('s1'), b1 = readNum('l1'), a2 = readNum('s2'), b2 = readNum('l2');
      if (a1 >= LIM.hourMin && a1 <= LIM.hourMax) s1 = a1;
      if (b1 >= LIM.lenMin && b1 <= LIM.lenMax) l1 = b1;
      if (a2 >= LIM.hourMin && a2 <= LIM.hourMax) s2 = a2;
      if (b2 >= LIM.lenMin && b2 <= LIM.lenMax) l2 = b2;
      el('msg').hidden = true;
      render();
    }
    el('s1').addEventListener('input', function () { touched.s1 = true; live(); });
    el('l1').addEventListener('input', function () { touched.l1 = true; live(); });
    el('s2').addEventListener('input', function () { touched.s2 = true; live(); });
    el('l2').addEventListener('input', function () { touched.l2 = true; live(); });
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
      store('shift.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('shift.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
