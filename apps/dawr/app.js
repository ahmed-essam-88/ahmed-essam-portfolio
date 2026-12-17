(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'DAWR', sub: 'duty ring', navRing: 'Ring', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Duty ring 01203151804', season: 'Tickets DWR-26',
      kicker: 'Duty ring · sample rota',
      h1: 'The ring turns one segment at a time',
      lead: 'Everyone on the rota takes the duty in order, each for the same number of days. The ring shows where the rota has got to: the lime segment is the person on duty now, the violet outline is the person after them, and the marker at the top is where the count starts.',
      sample: 'This is a sample rota. The turns and the tickets are demo records kept in this browser only. Nobody is assigned and nothing is sent. 01203151804 is a contact number, not a number to transfer to.',
      lpeople: 'People on the rota', lturn: 'Days each person takes', ldays: 'Days into the rota, today counted as 0',
      go: 'Work out the turn and save a ticket',
      fon: 'On duty (person)', fleft: 'Days left in the turn', frounds: 'Rounds done',
      th2: 'Tickets', tempty: 'No tickets yet. Work out a turn and it lands here.',
      hRef: 'Ref', hPeople: 'People', hTurn: 'Turn', hDays: 'Days in', hOn: 'On duty', hLeft: 'Days left', hRounds: 'Rounds', hDay: 'Day',
      epeople: 'Enter a number of people from 2 to 8.',
      eturn: 'Enter a turn of 1 to 14 days.',
      edays: 'Enter days into the rota from 0 to 365.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample rota: the turns and the tickets are demo records kept in this browser. Nobody is assigned and nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use DAWR (PDF)',
      person: 'Person', of: 'of', onDuty: 'on duty', daysLeft: 'days left', day: 'day', days: 'days', del: 'Delete'
    },
    ar: {
      brand: 'دور', sub: 'دور النوبتجية', navRing: 'الحلقة', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'دور النوبتجية 01203151804', season: 'تذاكر DWR-26',
      kicker: 'دور النوبتجية · جدول تجريبي',
      h1: 'الحلقة بتلف قطاع كل مرة',
      lead: 'كل واحد في الجدول بياخد النوبتجية بالترتيب، وكل واحد بنفس عدد الأيام. والحلقة بتوري الجدول وصل لفين: القطاع الليموني هو اللي عليه الدور دلوقتي، والإطار البنفسجي هو اللي بعده، والعلامة اللي فوق هي بداية العد.',
      sample: 'ده جدول تجريبي. الأدوار والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حد بيتكلف ولا حاجة بتتبعت. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lpeople: 'عدد الناس في الجدول', lturn: 'أيام كل واحد', ldays: 'كام يوم في الجدول، النهاردة صفر',
      go: 'احسب الدور واحفظ تذكرة',
      fon: 'الدور على (رقم)', fleft: 'أيام فاضلة في الدور', frounds: 'الدورات اللي خلصت',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. احسب دور وهتلاقيها هنا.',
      hRef: 'الرقم', hPeople: 'الناس', hTurn: 'الأيام', hDays: 'يوم في الجدول', hOn: 'الدور على', hLeft: 'فاضل', hRounds: 'الدورات', hDay: 'اليوم',
      epeople: 'اكتب عدد ناس من ٢ لـ ٨.',
      eturn: 'اكتب مدة دور من ١ لـ ١٤ يوم.',
      edays: 'اكتب عدد أيام في الجدول من ٠ لـ ٣٦٥.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'جدول تجريبي: الأدوار والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش حد بيتكلف ولا حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم دور (PDF)',
      person: 'الشخص', of: 'من', onDuty: 'عليه الدور', daysLeft: 'يوم فاضل', day: 'يوم', days: 'أيام', del: 'حذف'
    }
  };

  var lang = 'en';
  var people = 4, turn = 7, daysIn = 9;
  var touched = { people: false, turn: false, days: false };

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
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function dayText(n) { return fmtInt(n) + ' ' + (n === 1 ? t('day') : t('days')); }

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

  function compute() { return roster(people, turn, daysIn); }

  function drawRing() {
    var c = compute();
    var cx = 160, cy = 150, rOut = 118, rIn = 82;
    var gap = 0.035;
    var s = '';
    for (var i = 0; i < people; i++) {
      var a0 = Math.PI / 2 - (i / people) * Math.PI * 2 - gap;
      var a1 = Math.PI / 2 - ((i + 1) / people) * Math.PI * 2 + gap;
      if (lang === 'ar') {
        a0 = Math.PI / 2 + (i / people) * Math.PI * 2 + gap;
        a1 = Math.PI / 2 + ((i + 1) / people) * Math.PI * 2 - gap;
      }
      var p1 = [cx + rOut * Math.cos(a0), cy - rOut * Math.sin(a0)];
      var p2 = [cx + rOut * Math.cos(a1), cy - rOut * Math.sin(a1)];
      var p3 = [cx + rIn * Math.cos(a1), cy - rIn * Math.sin(a1)];
      var p4 = [cx + rIn * Math.cos(a0), cy - rIn * Math.sin(a0)];
      var large = (Math.abs(a1 - a0) > Math.PI) ? 1 : 0;
      var sweepOut = (a1 < a0) ? 1 : 0;
      var sweepIn = 1 - sweepOut;
      var d = 'M ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) +
        ' A ' + rOut + ' ' + rOut + ' 0 ' + large + ' ' + sweepOut + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) +
        ' L ' + p3[0].toFixed(1) + ' ' + p3[1].toFixed(1) +
        ' A ' + rIn + ' ' + rIn + ' 0 ' + large + ' ' + sweepIn + ' ' + p4[0].toFixed(1) + ' ' + p4[1].toFixed(1) + ' Z';
      var fill = '#232833', stroke = '#3A4150', sw = 1.5;
      if (i === c.pos) { fill = '#A3C644'; stroke = '#A3C644'; }
      else if (i === c.nextPos) { fill = '#232833'; stroke = '#7B6CF6'; sw = 2.5; }
      s += '<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
      var mid = (a0 + a1) / 2;
      var rm = (rOut + rIn) / 2;
      var tx = cx + rm * Math.cos(mid), ty = cy - rm * Math.sin(mid) + 5;
      s += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" font-family="Courier New,monospace" font-size="15" fill="' + (i === c.pos ? '#1C1F26' : '#E8ECF1') + '" text-anchor="middle">' + fmtInt(i + 1) + '</text>';
    }
    s += '<line x1="160" y1="18" x2="160" y2="34" stroke="#A3C644" stroke-width="3" stroke-linecap="round"/>';
    el('dialg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navring').textContent = t('navRing');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lpeople').textContent = t('lpeople');
    el('lturn').textContent = t('lturn');
    el('ldays').textContent = t('ldays');
    el('go').textContent = t('go');
    el('fon').textContent = t('fon');
    el('fleft').textContent = t('fleft');
    el('frounds').textContent = t('frounds');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hPeople').textContent = t('hPeople');
    el('hTurn').textContent = t('hTurn'); el('hDays').textContent = t('hDays');
    el('hOn').textContent = t('hOn'); el('hLeft').textContent = t('hLeft');
    el('hRounds').textContent = t('hRounds'); el('hDay').textContent = t('hDay');
    el('epeople').textContent = t('epeople');
    el('eturn').textContent = t('eturn');
    el('edays').textContent = t('edays');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.people) el('people').value = fmtInt(people);
    if (!touched.turn) el('turn').value = fmtInt(turn);
    if (!touched.days) el('days').value = fmtInt(daysIn);

    el('von').textContent = fmtInt(c.pos + 1);
    el('vleft').textContent = fmtInt(c.left);
    el('vrounds').textContent = fmtInt(c.rounds);
    el('wholine').textContent = t('person') + ' ' + fmtInt(c.pos + 1) + ' ' + t('of') + ' ' + fmtInt(people) + ' ' + t('onDuty');
    el('chipline').textContent = fmtInt(people) + ' · ' + dayText(turn) + ' · ' + dayText(daysIn);
    drawRing();
    renderTickets();
  }

  function tickets() { return store('dawr_tickets_v1') || []; }
  function saveTickets(list) { store('dawr_tickets_v1', list); }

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
        '<td class="num">' + fmtInt(r.people) + '</td>' +
        '<td class="num">' + fmtInt(r.turn) + '</td>' +
        '<td class="num">' + fmtInt(r.daysIn) + '</td>' +
        '<td class="num">' + fmtInt(r.on) + '</td>' +
        '<td class="num">' + fmtInt(r.left) + '</td>' +
        '<td class="num">' + fmtInt(r.rounds) + '</td>' +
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
    var p = readNum('people'), tr = readNum('turn'), dy = readNum('days');
    el('epeople').hidden = true; el('eturn').hidden = true; el('edays').hidden = true; el('msg').hidden = true;
    if (!(p >= LIM.peopleMin && p <= LIM.peopleMax)) { el('epeople').hidden = false; return; }
    if (!(tr >= LIM.turnMin && tr <= LIM.turnMax)) { el('eturn').hidden = false; return; }
    if (!(dy >= 0 && dy <= LIM.daysMax)) { el('edays').hidden = false; return; }
    people = p; turn = tr; daysIn = dy;
    var c = compute();
    var list = tickets();
    var seq = store('dawr_seq_v1') || 0;
    seq += 1;
    store('dawr_seq_v1', seq);
    list.unshift({
      ref: 'DWR-26-' + ('000' + seq).slice(-4), people: people, turn: turn, daysIn: daysIn,
      on: c.pos + 1, left: c.left, rounds: c.rounds, day: today()
    });
    saveTickets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var ringView = route !== '#/tickets';
    el('ring').hidden = !ringView;
    el('tickets').hidden = ringView;
    el('navring').className = ringView ? 'on' : '';
    el('navtickets').className = ringView ? '' : 'on';
  }

  function wire() {
    function live() {
      var p = readNum('people'), tr = readNum('turn'), dy = readNum('days');
      if (p >= LIM.peopleMin && p <= LIM.peopleMax) people = p;
      if (tr >= LIM.turnMin && tr <= LIM.turnMax) turn = tr;
      if (dy >= 0 && dy <= LIM.daysMax) daysIn = dy;
      el('msg').hidden = true;
      render();
    }
    el('people').addEventListener('input', function () { touched.people = true; live(); });
    el('turn').addEventListener('input', function () { touched.turn = true; live(); });
    el('days').addEventListener('input', function () { touched.days = true; live(); });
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
      store('dawr.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('dawr.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
