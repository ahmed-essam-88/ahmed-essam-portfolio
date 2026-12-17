(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'KAHROBA', sub: 'load board', navBench: 'Board', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Load board 01203151804', season: 'Tickets KRB-26',
      kicker: 'Load board · sample workshop',
      h1: 'The load picks the breaker, and the run picks the drop',
      lead: 'Every appliance on the list adds its watts, and the total over two hundred and thirty volts is the current. The board takes the next breaker above that current, that breaker sets the cable, and the cable and the length of the run set the voltage drop: two times the run times the current times the copper resistance, over the cable size, as a share of the volts.',
      sample: 'This is a sample workshop. The appliances, the breakers and the tickets are demo records kept in this browser only. Nothing is wired and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lapp: 'Appliances', lrun: 'Run length (m)',
      go: 'Check the board and save a ticket',
      famp: 'Current (A)', fbr: 'Breaker (A)', fdrop: 'Voltage drop (%)',
      th2: 'Tickets', tempty: 'No tickets yet. Check a board and it lands here.',
      hRef: 'Ref', hLoad: 'Load', hAmp: 'Current', hBr: 'Breaker', hCable: 'Cable', hDrop: 'Drop', hDay: 'Day',
      erun: 'Enter a run length in whole metres, from 5 to 50.',
      ezero: 'Put at least one appliance on the board.',
      eover: 'That load is over 63 amps, and the board has no breaker that size.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample workshop: the appliances, the breakers and the tickets are demo records kept in this browser. Nothing is wired and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use KAHROBA (PDF)',
      note: 'Teaching display, not an installation specification: the cable table assumes PVC insulated copper clipped direct, 30 °C, one circuit. A real installation needs a qualified electrician.',
      aLight: 'Lamps', aSocket: 'Sockets', aAc: 'Air conditioner', aHeater: 'Water heater',
      w: 'W', amps: 'A', mm2: 'mm²', del: 'Delete', unit: 'units', one: 'unit'
    },
    ar: {
      brand: 'كهربا', sub: 'لوحة أحمال', navBench: 'اللوحة', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'لوحة أحمال 01203151804', season: 'تذاكر KRB-26',
      kicker: 'لوحة أحمال · ورشة تجريبية',
      h1: 'الحمل بيختار القاطع، والمسافة بتختار الهبوط',
      lead: 'كل جهاز في الليستة بيزوّد واطه، والإجمالي على مية وتلاتين وميتين فولت هو التيار. واللوحة بتاخد أول قاطع فوق التيار ده، والقاطع بيثبّت الكابل، والكابل وطول المسافة بيثبّتوا هبوط الجهد: اتنين في المسافة في التيار في مقاومة النحاس، على مقاس الكابل، كنسبة من الفولت.',
      sample: 'ده ورشة تجريبية. الأجهزة والقواطع والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتوصل ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lapp: 'الأجهزة', lrun: 'طول المسافة (م)',
      go: 'اتأكد من اللوحة واحفظ التذكرة',
      famp: 'التيار (أمبير)', fbr: 'القاطع (أمبير)', fdrop: 'هبوط الجهد (٪)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. اتأكد من لوحة وهتلاقيها هنا.',
      hRef: 'الرقم', hLoad: 'الحمل', hAmp: 'التيار', hBr: 'القاطع', hCable: 'الكابل', hDrop: 'الهبوط', hDay: 'اليوم',
      erun: 'اكتب طول مسافة بالمتر الصحيح، من ٥ لـ ٥٠.',
      ezero: 'حط جهاز واحد على الأقل على اللوحة.',
      eover: 'الحمل ده أكبر من ٦٣ أمبير، ومفيش قاطع بالمقاس ده في اللوحة.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'ورشة تجريبية: الأجهزة والقواطع والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتوصل ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم كهربا (PDF)',
      note: 'عرض تعليمي مش مواصفة تركيب: جدول الكابلات مفترض نحاس معزول PVC ومثبّت مباشر، ٣٠ درجة، دايرة واحدة. والتركيب الحقيقي محتاج كهربائي مؤهل.',
      aLight: 'لمبات', aSocket: 'برايز', aAc: 'تكييف', aHeater: 'سخان',
      w: 'واط', amps: 'أمبير', mm2: 'مم²', del: 'حذف', unit: 'وحدة', one: 'وحدة'
    }
  };

  var lang = 'en';
  var counts = { light: 6, socket: 4, ac: 2, heater: 0 };
  var run = 20;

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
  function fmtNum(x) {
    var s = String(x);
    if (lang !== 'ar') return s;
    return s.replace('.', '٫').replace(/[0-9]/g, function (c) { return AR_D[+c]; });
  }
  function fmtDec(x) {
    var s = (Math.round(x * 10) / 10).toFixed(1);
    if (lang !== 'ar') return s;
    return s.replace('.', '٫').replace(/[0-9]/g, function (c) { return AR_D[+c]; });
  }
  function appName(id) {
    if (id === 'light') return t('aLight');
    if (id === 'socket') return t('aSocket');
    if (id === 'ac') return t('aAc');
    return t('aHeater');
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

  function load() {
    var sum = 0;
    for (var i = 0; i < APPLIANCES.length; i++) sum += APPLIANCES[i].w * counts[APPLIANCES[i].id];
    return sum;
  }
  function compute() { return boardFor(load(), run); }

  function drawBoard() {
    var c = compute();
    var s = '';
    var x0 = 18, step = 32;
    for (var i = 0; i < BREAKERS.length; i++) {
      var on = BREAKERS[i] === c.breaker;
      var x = x0 + i * step;
      s += '<rect x="' + x + '" y="20" width="26" height="52" rx="2" fill="' + (on ? '#2FA36B' : '#3A434C') + '" stroke="#4A555F" stroke-width="1"/>';
      s += '<rect x="' + (x + 6) + '" y="' + (on ? 24 : 34) + '" width="14" height="' + (on ? 22 : 14) + '" rx="1.5" fill="' + (on ? '#0F1A14' : '#8B959E') + '"/>';
      s += '<text x="' + (x + 13) + '" y="88" font-family="Courier New,monospace" font-size="10" fill="' + (on ? '#2FA36B' : '#9BA6AF') + '" text-anchor="middle">' + fmt(BREAKERS[i]) + '</text>';
    }
    el('brg').innerHTML = s;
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
    el('lapp').textContent = t('lapp');
    el('lrun').textContent = t('lrun');
    el('go').textContent = t('go');
    el('famp').textContent = t('famp');
    el('fbr').textContent = t('fbr');
    el('fdrop').textContent = t('fdrop');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hLoad').textContent = t('hLoad');
    el('hAmp').textContent = t('hAmp'); el('hBr').textContent = t('hBr');
    el('hCable').textContent = t('hCable'); el('hDrop').textContent = t('hDrop');
    el('hDay').textContent = t('hDay');
    el('erun').textContent = t('erun');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');
    el('note').textContent = t('note');

    var s = '';
    for (var i = 0; i < APPLIANCES.length; i++) {
      var a = APPLIANCES[i];
      s += '<div class="arow"><div><span class="an">' + appName(a.id) + '</span><span class="aw">' + fmt(a.w) + ' ' + t('w') + '</span></div>' +
        '<div class="step"><button type="button" data-dec="' + a.id + '">−</button><b>' + fmt(counts[a.id]) + '</b><button type="button" data-inc="' + a.id + '">+</button></div></div>';
    }
    el('appl').innerHTML = s;

    el('chipline').textContent = fmt(load()) + ' ' + t('w') + ' · ' + (c.breaker ? fmtNum(c.cable) + ' ' + t('mm2') : '—');
    el('vamp').textContent = fmtDec(c.amps);
    el('vbr').textContent = c.breaker ? fmt(c.breaker) : '—';
    el('vdrop').textContent = c.breaker ? fmtDec(c.drop) : '—';
    drawBoard();
    renderTickets();
  }

  function tickets() { return store('kahroba_tickets_v1') || []; }
  function saveTickets(list) { store('kahroba_tickets_v1', list); }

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
        '<td class="num">' + fmt(r.load) + ' ' + t('w') + '</td>' +
        '<td class="num">' + fmtDec(r.amps) + ' ' + t('amps') + '</td>' +
        '<td class="num">' + fmt(r.breaker) + ' ' + t('amps') + '</td>' +
        '<td class="num">' + fmtNum(r.cable) + ' ' + t('mm2') + '</td>' +
        '<td class="num">' + fmtDec(r.drop) + '٪</td>' +
        '<td>' + dayString(r.day) + '</td>' +
        '<td><button type="button" data-del="' + r.ref + '">' + t('del') + '</button></td>' +
        '</tr>';
    }
    tb.innerHTML = s;
  }

  function showMsg(text) { var m = el('msg'); m.textContent = text; m.hidden = false; }

  function readNum(id) {
    var v = el(id).value.replace(/[٠-٩]/g, function (c) { return String(AR_D.indexOf(c)); }).replace(/[^\d]/g, '');
    return v ? parseInt(v, 10) : NaN;
  }

  function attempt() {
    var r = readNum('run');
    el('erun').hidden = true; el('msg').hidden = true;
    if (!(r >= LIM.mMin && r <= LIM.mMax)) { el('erun').hidden = false; return; }
    if (load() <= 0) { var e = el('erun'); e.textContent = t('ezero'); e.hidden = false; return; }
    var c = boardFor(load(), r);
    if (!c.ok) { var e2 = el('erun'); e2.textContent = t('eover'); e2.hidden = false; return; }
    run = r;
    var list = tickets();
    var seq = store('kahroba_seq_v1') || 0;
    seq += 1;
    store('kahroba_seq_v1', seq);
    list.unshift({
      ref: 'KRB-26-' + ('000' + seq).slice(-4), counts: { light: counts.light, socket: counts.socket, ac: counts.ac, heater: counts.heater },
      run: run, load: c.load, amps: c.amps, breaker: c.breaker, cable: c.cable, drop: c.drop, day: today()
    });
    saveTickets(list);
    el('erun').textContent = t('erun');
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
    el('appl').addEventListener('click', function (e) {
      var b = e.target.closest('[data-inc],[data-dec]');
      if (!b) return;
      var id = b.getAttribute('data-inc') || b.getAttribute('data-dec');
      var d = b.getAttribute('data-inc') ? 1 : -1;
      var v = counts[id] + d;
      if (v < 0) v = 0;
      if (v > LIM.countMax) v = LIM.countMax;
      counts[id] = v;
      el('msg').hidden = true; el('erun').hidden = true;
      render();
    });
    el('run').addEventListener('input', function () {
      var r = readNum('run');
      if (r >= LIM.mMin && r <= LIM.mMax) run = r;
      el('msg').hidden = true;
      render();
    });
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
      store('kahroba.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('kahroba.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
