(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'MABRAZ', sub: 'bakery', navBench: 'Oven', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Bakery 01203151804', season: 'Tickets MBZ-26',
      kicker: 'Bakery · sample oven',
      h1: 'The dough becomes trays, and a tray takes its time',
      lead: 'The dough in kilos is divided by the loaf weight, so a small loaf gives more loaves than a large one from the same dough. A tray holds twelve loaves and bakes in twenty two minutes, so the clock the last tray comes out is the start hour plus the bake.',
      sample: 'This is a sample oven. The loaves, the trays and the tickets are demo records kept in this browser only. Nothing is baked and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lloaf: 'Loaf', ldough: 'Dough (kg)', lhour: 'Start hour',
      go: 'Bake it and save a ticket',
      floaves: 'Loaves', fmins: 'Oven time (min)', fprice: 'Price (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Bake a batch at the oven and it lands here.',
      hRef: 'Ref', hLoaf: 'Loaf', hDough: 'Dough', hLoaves: 'Loaves', hTrays: 'Trays', hClock: 'Out at', hPrice: 'Price (EGP)', hDay: 'Day',
      edough: 'Enter a dough weight in whole kilos, from 1 to 20.',
      ehour: 'Enter a start hour from 5 to 18.',
      etrays: 'That batch is over eight trays, and the oven only takes eight a morning.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample oven: the loaves, the trays and the tickets are demo records kept in this browser. Nothing is baked and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use MABRAZ (PDF)',
      lSmall: 'Small', lMedium: 'Medium', lLarge: 'Large',
      g: 'g', kg: 'kg', min: 'min', tray: 'tray', trays: 'trays', del: 'Delete'
    },
    ar: {
      brand: 'مخبز', sub: 'مخبز', navBench: 'الفرن', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'مخبز 01203151804', season: 'تذاكر MBZ-26',
      kicker: 'مخبز · فرن تجريبي',
      h1: 'العجين بيتحول صواني، والصينية بتاخد وقتها',
      lead: 'العجين بالكيلو بيتقسم على وزن الرغيف، فالرغيف الصغير بيدي أرغفة أكتر من الكبير من نفس العجين. والصينية بتشيل اتناشر رغيف وبتاخد اتنين وعشرين دقيقة في الفرن، فالساعة اللي بتخرج فيها آخر صينية هي ساعة البداية زائد الوقت ده.',
      sample: 'ده فرن تجريبي. الأرغفة والصواني والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش خبز بيتعمل ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lloaf: 'الرغيف', ldough: 'العجين (كجم)', lhour: 'ساعة البداية',
      go: 'اخبز واحفظ التذكرة',
      floaves: 'عدد الأرغفة', fmins: 'وقت الفرن (دقيقة)', fprice: 'السعر (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. اخبز عجينة من الفرن وهتلاقيها هنا.',
      hRef: 'الرقم', hLoaf: 'الرغيف', hDough: 'العجين', hLoaves: 'الأرغفة', hTrays: 'الصواني', hClock: 'الخروج', hPrice: 'السعر (جنيه)', hDay: 'اليوم',
      edough: 'اكتب وزن عجين بالكيلو الصحيح، من ١ لـ ٢٠.',
      ehour: 'اكتب ساعة بداية من ٥ لـ ١٨.',
      etrays: 'العجين ده أكتر من تمان صواني، والفرن بياخد تمان في الصبح بس.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'فرن تجريبي: الأرغفة والصواني والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش خبز بيتعمل ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم مخبز (PDF)',
      lSmall: 'صغير', lMedium: 'وسط', lLarge: 'كبير',
      g: 'جم', kg: 'كجم', min: 'دقيقة', tray: 'صينية', trays: 'صواني', del: 'حذف'
    }
  };

  var lang = 'en';
  var loaf = 'medium', dough = 3, hour = 6;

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
  function loafName(id) {
    if (id === 'small') return t('lSmall');
    if (id === 'large') return t('lLarge');
    return t('lMedium');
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

  function compute() { return batchFor(dough, loaf, hour); }

  function drawTrays() {
    var c = compute();
    var s = '';
    var traysShown = Math.min(c.trays, 2);
    var left = c.loaves;
    for (var i = 0; i < traysShown; i++) {
      var ox = 16 + i * 150;
      var oy = 18;
      s += '<rect x="' + ox + '" y="' + oy + '" width="132" height="104" rx="6" fill="#E8D9BC" stroke="#A6402A" stroke-width="2"/>';
      for (var r = 0; r < 3; r++) {
        for (var col = 0; col < 4; col++) {
          var filled = left > 0;
          if (filled) left--;
          var x = ox + 10 + col * 30, y = oy + 12 + r * 30;
          s += '<rect x="' + x + '" y="' + y + '" width="24" height="24" rx="6" fill="' + (filled ? '#C9873A' : '#FBF3E4') + '" stroke="#B08A5A" stroke-width="1"/>';
        }
      }
    }
    if (c.trays > 2) {
      s += '<text x="' + (16 + 2 * 150 - 8) + '" y="78" font-family="Courier New,monospace" font-size="15" fill="#A6402A" text-anchor="middle">+' + fmt(c.trays - 2) + '</text>';
    }
    el('trayg').innerHTML = s;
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
    el('lloaf').textContent = t('lloaf');
    el('ldough').textContent = t('ldough');
    el('lhour').textContent = t('lhour');
    el('go').textContent = t('go');
    el('floaves').textContent = t('floaves');
    el('fmins').textContent = t('fmins');
    el('fprice').textContent = t('fprice');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hLoaf').textContent = t('hLoaf');
    el('hDough').textContent = t('hDough'); el('hLoaves').textContent = t('hLoaves');
    el('hTrays').textContent = t('hTrays'); el('hClock').textContent = t('hClock');
    el('hPrice').textContent = t('hPrice'); el('hDay').textContent = t('hDay');
    el('edough').textContent = t('edough');
    el('ehour').textContent = t('ehour');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var s = '';
    for (var i = 0; i < LOAVES.length; i++) {
      var l = LOAVES[i];
      s += '<button type="button" data-loaf="' + l.id + '" class="' + (loaf === l.id ? 'on' : '') + '">' + loafName(l.id) + ' · ' + fmt(l.g) + ' ' + t('g') + '</button>';
    }
    el('loaves').innerHTML = s;

    el('chipline').textContent = loafName(loaf) + ' · ' + fmt(dough) + ' ' + t('kg') + ' · ' + fmt(c.loaves) + ' ' + (lang === 'ar' ? 'رغيف' : 'loaves') + ' · ' + fmt(c.trays) + ' ' + (c.trays === 1 ? t('tray') : t('trays'));
    el('vloaves').textContent = fmt(c.loaves);
    el('vmins').textContent = fmt(c.mins);
    el('vprice').textContent = c.ok ? fmt(c.price) : '—';
    drawTrays();
    renderTickets();
  }

  function tickets() { return store('mabraz_tickets_v1') || []; }
  function saveTickets(list) { store('mabraz_tickets_v1', list); }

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
        '<td>' + loafName(r.loaf) + '</td>' +
        '<td class="num">' + fmt(r.dough) + ' ' + t('kg') + '</td>' +
        '<td class="num">' + fmt(r.loaves) + '</td>' +
        '<td class="num">' + fmt(r.trays) + '</td>' +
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
    return v ? parseInt(v, 10) : NaN;
  }

  function attempt() {
    var kg = readNum('dough'), hr = readNum('hour');
    el('edough').hidden = true; el('ehour').hidden = true; el('msg').hidden = true;
    el('edough').textContent = t('edough');
    el('ehour').textContent = t('ehour');
    if (!(kg >= LIM.kgMin && kg <= LIM.kgMax)) { el('edough').hidden = false; return; }
    if (!(hr >= LIM.hourMin && hr <= LIM.hourMax)) { el('ehour').hidden = false; return; }
    var test = batchFor(kg, loaf, hr);
    if (!test.ok) {
      var e = el('edough');
      e.textContent = t('etrays');
      e.hidden = false;
      return;
    }
    dough = kg; hour = hr;
    var c = compute();
    var list = tickets();
    var seq = store('mabraz_seq_v1') || 0;
    seq += 1;
    store('mabraz_seq_v1', seq);
    list.unshift({
      ref: 'MBZ-26-' + ('000' + seq).slice(-4), loaf: loaf, dough: dough, hour: hour,
      loaves: c.loaves, trays: c.trays, clock: c.clock, price: c.price, day: today()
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
    el('loaves').addEventListener('click', function (e) {
      var b = e.target.closest('[data-loaf]'); if (!b) return;
      loaf = b.getAttribute('data-loaf'); el('msg').hidden = true; render();
    });
    function live() {
      var kg = readNum('dough'), hr = readNum('hour');
      if (kg >= LIM.kgMin && kg <= LIM.kgMax) dough = kg;
      if (hr >= LIM.hourMin && hr <= LIM.hourMax) hour = hr;
      el('msg').hidden = true;
      render();
    }
    el('dough').addEventListener('input', live);
    el('hour').addEventListener('input', live);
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
      store('mabraz.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('mabraz.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
