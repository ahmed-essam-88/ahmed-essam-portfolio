(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'HALLAQ', sub: 'barber queue', navBench: 'Chair', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Barber queue 01203151804', season: 'Tickets HLQ-26',
      kicker: 'Barber queue · sample shop',
      h1: 'The queue is minutes, and the chair is the clock',
      lead: 'Every person ahead of you is a quarter of an hour, and every service you pick adds its own minutes on top. The clock you are out is the hour you sit down plus all of it, and the price is the services added.',
      sample: 'This is a sample shop. The services, the queue and the tickets are demo records kept in this browser only. Nobody is cut and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lserv: 'Services', lahead: 'People ahead', lhour: 'Sit down at',
      go: 'Take the chair and save a ticket',
      fmins: 'Minutes', fclock: 'Out at', fprice: 'Price (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Take the chair and it lands here.',
      hRef: 'Ref', hServ: 'Services', hAhead: 'Ahead', hMins: 'Minutes', hClock: 'Out at', hPrice: 'Price (EGP)', hDay: 'Day',
      eserv: 'Pick at least one service.',
      eahead: 'Enter people ahead in whole people, from 0 to 6.',
      ehour: 'Enter an hour from 9 to 20.',
      eshut: 'That lands past nine at night, and the shop is shut by then.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample shop: the services, the queue and the tickets are demo records kept in this browser. Nobody is cut and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use HALLAQ (PDF)',
      sHair: 'Haircut', sBeard: 'Beard', sFacial: 'Facial',
      min: 'min', ahead: 'ahead', del: 'Delete'
    },
    ar: {
      brand: 'حلاق', sub: 'طابور حلاق', navBench: 'الكرسي', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'طابور حلاق 01203151804', season: 'تذاكر HLQ-26',
      kicker: 'طابور حلاق · محل تجريبي',
      h1: 'الطابور دقايق، والكرسي هو الساعة',
      lead: 'كل واحد قدامك ربع ساعة، وكل خدمة تختارها بتزوّد دقايقها فوق كده. والساعة اللي بتخرج فيها هي الساعة اللي بتقعد فيها زائد كل ده، والسعر هو الخدمات مجموعين.',
      sample: 'ده محل تجريبي. الخدمات والطابور والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حد بيتحلق ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lserv: 'الخدمات', lahead: 'اللي قدامك', lhour: 'بتقعد الساعة',
      go: 'اقعد على الكرسي واحفظ التذكرة',
      fmins: 'الدقايق', fclock: 'الخروج', fprice: 'السعر (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. اقعد على الكرسي وهتلاقيها هنا.',
      hRef: 'الرقم', hServ: 'الخدمات', hAhead: 'قدامك', hMins: 'الدقايق', hClock: 'الخروج', hPrice: 'السعر (جنيه)', hDay: 'اليوم',
      eserv: 'اختار خدمة واحدة على الأقل.',
      eahead: 'اكتب عدد اللي قدامك بالأرقام الصحيحة، من ٠ لـ ٦.',
      ehour: 'اكتب ساعة من ٩ لـ ٢٠.',
      eshut: 'الوقت ده بيعدي تسعة بالليل، والمحل بيقفل قبلها.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'محل تجريبي: الخدمات والطابور والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش حد بيتحلق ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم حلاق (PDF)',
      sHair: 'قص شعر', sBeard: 'دقن', sFacial: 'تنظيف بشرة',
      min: 'دقيقة', ahead: 'قدامك', del: 'حذف'
    }
  };

  var lang = 'en';
  var chosen = ['hair', 'beard'], ahead = 2, hour = 10;
  var touched = { ahead: false, hour: false };

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure and every chip label goes through fmt(), so the Arabic view never shows a Latin digit and no figure carries a thousands separator */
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
  function servName(id) {
    if (id === 'hair') return t('sHair');
    if (id === 'beard') return t('sBeard');
    return t('sFacial');
  }
  function dayString(o) { return fmt(o.d) + ' ' + MONTHS[lang][o.m] + ' ' + fmt(o.y); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }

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

  function compute() { return chairFor(chosen, ahead, hour); }

  function drawChairs() {
    var s = '';
    for (var i = 0; i < 6; i++) {
      var x = 16 + (lang === 'ar' ? (5 - i) : i) * 50;
      var mine = i < ahead;
      s += '<rect x="' + x + '" y="' + (mine ? 40 : 44) + '" width="40" height="' + (mine ? 44 : 40) + '" rx="4" fill="' + (mine ? '#C0392B' : '#41525C') + '" stroke="#9FB0B8" stroke-width="1"/>';
      s += '<rect x="' + (x + 4) + '" y="' + (mine ? 34 : 38) + '" width="32" height="10" rx="3" fill="' + (mine ? '#C0392B' : '#41525C') + '" stroke="#9FB0B8" stroke-width="1"/>';
      s += '<line x1="' + (x + 8) + '" y1="' + (mine ? 84 : 84) + '" x2="' + (x + 8) + '" y2="100" stroke="#9FB0B8" stroke-width="2"/>';
      s += '<line x1="' + (x + 32) + '" y1="84" x2="' + (x + 32) + '" y2="100" stroke="#9FB0B8" stroke-width="2"/>';
    }
    s += '<line x1="10" y1="100" x2="310" y2="100" stroke="#9FB0B8" stroke-width="2"/>';
    el('chaing').innerHTML = s;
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
    el('lserv').textContent = t('lserv');
    el('lahead').textContent = t('lahead');
    el('lhour').textContent = t('lhour');
    el('go').textContent = t('go');
    el('fmins').textContent = t('fmins');
    el('fclock').textContent = t('fclock');
    el('fprice').textContent = t('fprice');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hServ').textContent = t('hServ');
    el('hAhead').textContent = t('hAhead'); el('hMins').textContent = t('hMins');
    el('hClock').textContent = t('hClock'); el('hPrice').textContent = t('hPrice');
    el('hDay').textContent = t('hDay');
    el('eserv').textContent = t('eserv');
    el('eahead').textContent = t('eahead');
    el('ehour').textContent = t('ehour');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var s = '';
    for (var i = 0; i < SERVICES.length; i++) {
      var sv = SERVICES[i];
      s += '<button type="button" data-serv="' + sv.id + '" class="' + (chosen.indexOf(sv.id) >= 0 ? 'on' : '') + '">' + servName(sv.id) + ' · ' + fmt(sv.min) + ' ' + t('min') + '</button>';
    }
    el('servs').innerHTML = s;

    var names = [];
    for (var j = 0; j < chosen.length; j++) names.push(servName(chosen[j]));
    el('chipline').textContent = names.join(' + ') + ' · ' + fmt(ahead) + ' ' + t('ahead');
    if (!touched.ahead) el('ahead').value = fmt(ahead);
    if (!touched.hour) el('hour').value = fmt(hour);
    el('vmins').textContent = fmt(c.mins);
    el('vclock').textContent = c.shut ? '—' : fmt(c.clock).replace(/([٠-٩])/g, '$1');
    el('vprice').textContent = fmt(c.price);
    drawChairs();
    renderTickets();
  }

  function tickets() { return store('hallaq_tickets_v1') || []; }
  function saveTickets(list) { store('hallaq_tickets_v1', list); }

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
      var nm = [];
      for (var j = 0; j < r.services.length; j++) nm.push(servName(r.services[j]));
      s += '<tr>' +
        '<td class="num"><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td>' + nm.join(' + ') + '</td>' +
        '<td class="num">' + fmt(r.ahead) + '</td>' +
        '<td class="num">' + fmt(r.mins) + '</td>' +
        '<td class="num"><bdi dir="ltr">' + r.clock + '</bdi></td>' +
        '<td class="num">' + fmt(r.price) + '</td>' +
        '<td>' + dayString(r.day) + '</td>' +
        '<td><button type="button" data-del="' + r.ref + '">' + t('del') + '</button></td>' +
        '</tr>';
    }
    tb.innerHTML = s;
  }

  function showMsg(text) { var m = el('msg'); m.textContent = text; m.hidden = false; }

  function readNum(id) {
    var v = el(id).value.replace(/[٠-٩]/g, function (c) { return String(AR_D.indexOf(c)); }).replace(/[^\d]/g, '');
    return v === '' ? NaN : parseInt(v, 10);
  }

  function attempt() {
    var ah = readNum('ahead'), hr = readNum('hour');
    el('eserv').hidden = true; el('eahead').hidden = true; el('ehour').hidden = true; el('msg').hidden = true;
    el('ehour').textContent = t('ehour');
    if (!chosen.length) { el('eserv').hidden = false; return; }
    if (!(ah >= 0 && ah <= LIM.aheadMax)) { el('eahead').hidden = false; return; }
    if (!(hr >= OPEN_HOUR && hr <= 20)) { el('ehour').hidden = false; return; }
    var test = chairFor(chosen, ah, hr);
    if (test.shut) {
      var e = el('ehour');
      e.textContent = t('eshut');
      e.hidden = false;
      return;
    }
    ahead = ah; hour = hr;
    var c = compute();
    var list = tickets();
    var seq = store('hallaq_seq_v1') || 0;
    seq += 1;
    store('hallaq_seq_v1', seq);
    list.unshift({
      ref: 'HLQ-26-' + ('000' + seq).slice(-4), services: chosen.slice(), ahead: ahead, hour: hour,
      mins: c.mins, clock: c.clock, price: c.price, day: today()
    });
    saveTickets(list);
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
    el('servs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-serv]'); if (!b) return;
      var id = b.getAttribute('data-serv');
      var at = chosen.indexOf(id);
      if (at >= 0) chosen.splice(at, 1); else chosen.push(id);
      el('msg').hidden = true; render();
    });
    function live() {
      var ah = readNum('ahead'), hr = readNum('hour');
      if (ah >= 0 && ah <= LIM.aheadMax) ahead = ah;
      if (hr >= OPEN_HOUR && hr <= 20) hour = hr;
      el('msg').hidden = true;
      render();
    }
    el('ahead').addEventListener('input', function () { touched.ahead = true; live(); });
    el('hour').addEventListener('input', function () { touched.hour = true; live(); });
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
      store('hallaq.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('hallaq.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
