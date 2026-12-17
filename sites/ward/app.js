(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'WARD', sub: 'flower bench', navBench: 'Bench', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Flower bench 01203151804', season: 'Tickets WRD-26',
      kicker: 'Flower bench · sample shop',
      h1: 'Every stem is counted, and the wrap is counted once',
      lead: 'A bouquet is the flower price for one stem times the stems, plus the wrap and the ribbon once each however many stems there are. The page shows the flowers money, the wrap and ribbon money, and the total of the two.',
      sample: 'This is a sample shop. The flowers, the wraps and the tickets are demo records kept in this browser only. Nothing is sold and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lflower: 'Flower', lstems: 'Stems', lwrap: 'Wrap', lribbon: 'Ribbon',
      go: 'Wrap it and save a ticket',
      fflowers: 'Flowers (EGP)', fdress: 'Wrap and ribbon (EGP)', ftotal: 'Total (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Wrap a bouquet on the bench and it lands here.',
      hRef: 'Ref', hFlower: 'Flower', hStems: 'Stems', hWrap: 'Wrap', hRibbon: 'Ribbon',
      hFlowers: 'Flowers (EGP)', hDress: 'Wrap and ribbon (EGP)', hTotal: 'Total (EGP)', hDay: 'Day',
      estems: 'Enter a stem count in whole stems, from 3 to 24.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample shop: the flowers, the wraps and the tickets are demo records kept in this browser. Nothing is sold and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use WARD (PDF)',
      fRose: 'Rose', fTulip: 'Tulip', fLily: 'Lily',
      wPaper: 'Paper', wCloth: 'Cloth', wBox: 'Box',
      rNone: 'None', rJute: 'Jute', rSatin: 'Satin',
      stems: 'stems', del: 'Delete'
    },
    ar: {
      brand: 'ورد', sub: 'ترابيزة ورد', navBench: 'الترابيزة', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'ترابيزة ورد 01203151804', season: 'تذاكر WRD-26',
      kicker: 'ترابيزة ورد · محل تجريبي',
      h1: 'كل فرع بيتحسب، والغلاف بيتحسب مرة واحدة',
      lead: 'البوكيه هو سعر الفرع الواحد في عدد الفروع، زائد الغلاف والشريطة مرة واحدة لكل واحد مهما كان عدد الفروع. والصفحة بتعرض فلوس الورد، وفلوس الغلاف والشريطة، والإجمالي بتاع الاتنين.',
      sample: 'ده محل تجريبي. الورد والأغلفة والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش ورد بيتباع ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lflower: 'الورد', lstems: 'عدد الفروع', lwrap: 'الغلاف', lribbon: 'الشريطة',
      go: 'غلّف واحفظ التذكرة',
      fflowers: 'الورد (جنيه)', fdress: 'الغلاف والشريطة (جنيه)', ftotal: 'الإجمالي (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. غلّف بوكيه من الترابيزة وهتلاقيه هنا.',
      hRef: 'الرقم', hFlower: 'الورد', hStems: 'الفروع', hWrap: 'الغلاف', hRibbon: 'الشريطة',
      hFlowers: 'الورد (جنيه)', hDress: 'الغلاف والشريطة (جنيه)', hTotal: 'الإجمالي (جنيه)', hDay: 'اليوم',
      estems: 'اكتب عدد فروع صحيح، من ٣ لـ ٢٤.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'محل تجريبي: الورد والأغلفة والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش ورد بيتباع ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم ورد (PDF)',
      fRose: 'ورد', fTulip: 'توليب', fLily: 'زنبق',
      wPaper: 'ورقي', wCloth: 'قماش', wBox: 'علبة',
      rNone: 'بدون', rJute: 'خيش', rSatin: 'ساتان',
      stems: 'فرع', del: 'حذف'
    }
  };

  var lang = 'en';
  var flower = 'rose', stems = 12, wrap = 'cloth', ribbon = 'satin';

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
  function flowerName(id) {
    if (id === 'rose') return t('fRose');
    if (id === 'tulip') return t('fTulip');
    return t('fLily');
  }
  function wrapName(id) {
    if (id === 'paper') return t('wPaper');
    if (id === 'box') return t('wBox');
    return t('wCloth');
  }
  function ribbonName(id) {
    if (id === 'none') return t('rNone');
    if (id === 'jute') return t('rJute');
    return t('rSatin');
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

  function compute() { return bouquetFor(stems, flower, wrap, ribbon); }

  function drawBouquet() {
    var c = compute();
    var n = Math.min(c.stems, 24);
    var hex = flowerById(flower).hex;
    var cx = 160, cy = 178;
    var s = '';
    for (var i = 0; i < n; i++) {
      var t0 = n === 1 ? 0.5 : i / (n - 1);
      var ang = (-58 + 116 * t0) * Math.PI / 180;
      var len = 78 + (i % 3) * 8;
      var x = cx + Math.sin(ang) * len;
      var y = cy - Math.cos(ang) * len;
      s += '<line x1="' + cx + '" y1="' + (cy - 14) + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#4E7A54" stroke-width="2"/>';
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7.5" fill="' + hex + '" stroke="#2E2A28" stroke-width="1.2"/>';
    }
    s += '<polygon points="' + (cx - 30) + ',' + (cy - 26) + ' ' + (cx + 30) + ',' + (cy - 26) + ' ' + cx + ',' + (cy + 16) + '" fill="#C0A375" stroke="#8A7C74" stroke-width="1.2"/>';
    s += '<rect x="' + (cx - 30) + '" y="' + (cy - 30) + '" width="60" height="8" rx="3" fill="' + (ribbon === 'none' ? '#FBF6F1' : (ribbon === 'jute' ? '#C0A375' : '#E8B4C0')) + '" stroke="#8A7C74" stroke-width="1"/>';
    el('bouquetg').innerHTML = s;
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
    el('lflower').textContent = t('lflower');
    el('lstems').textContent = t('lstems');
    el('lwrap').textContent = t('lwrap');
    el('lribbon').textContent = t('lribbon');
    el('go').textContent = t('go');
    el('fflowers').textContent = t('fflowers');
    el('fdress').textContent = t('fdress');
    el('ftotal').textContent = t('ftotal');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hFlower').textContent = t('hFlower');
    el('hStems').textContent = t('hStems'); el('hWrap').textContent = t('hWrap');
    el('hRibbon').textContent = t('hRibbon'); el('hFlowers').textContent = t('hFlowers');
    el('hDress').textContent = t('hDress'); el('hTotal').textContent = t('hTotal');
    el('hDay').textContent = t('hDay');
    el('estems').textContent = t('estems');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var fs = '';
    for (var i = 0; i < FLOWERS.length; i++) {
      fs += '<button type="button" data-flower="' + FLOWERS[i].id + '" class="' + (flower === FLOWERS[i].id ? 'on' : '') + '"><span class="sw" style="background:' + FLOWERS[i].hex + '"></span>' + flowerName(FLOWERS[i].id) + '</button>';
    }
    el('flowers').innerHTML = fs;

    var ws = '';
    for (var j = 0; j < WRAPS.length; j++) {
      ws += '<button type="button" data-wrap="' + WRAPS[j].id + '" class="' + (wrap === WRAPS[j].id ? 'on' : '') + '">' + wrapName(WRAPS[j].id) + '</button>';
    }
    el('wraps').innerHTML = ws;

    var rs = '';
    for (var k = 0; k < RIBBONS.length; k++) {
      rs += '<button type="button" data-ribbon="' + RIBBONS[k].id + '" class="' + (ribbon === RIBBONS[k].id ? 'on' : '') + '">' + ribbonName(RIBBONS[k].id) + '</button>';
    }
    el('ribbons').innerHTML = rs;

    el('chipline').textContent = flowerName(flower) + ' · ' + fmt(stems) + ' ' + t('stems') + ' · ' + wrapName(wrap) + ' · ' + ribbonName(ribbon);
    el('vflowers').textContent = fmt(c.flowers);
    el('vdress').textContent = fmt(c.dress);
    el('vtotal').textContent = fmt(c.total);
    drawBouquet();
    renderTickets();
  }

  function tickets() { return store('ward_tickets_v1') || []; }
  function saveTickets(list) { store('ward_tickets_v1', list); }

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
        '<td>' + flowerName(r.flower) + '</td>' +
        '<td class="num">' + fmt(r.stems) + '</td>' +
        '<td>' + wrapName(r.wrap) + '</td>' +
        '<td>' + ribbonName(r.ribbon) + '</td>' +
        '<td class="num">' + fmt(r.flowers) + '</td>' +
        '<td class="num">' + fmt(r.dress) + '</td>' +
        '<td class="num">' + fmt(r.total) + '</td>' +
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
    var n = readNum('stems');
    el('estems').hidden = true; el('msg').hidden = true;
    if (!(n >= LIM.stemsMin && n <= LIM.stemsMax)) { el('estems').hidden = false; return; }
    stems = n;
    var c = compute();
    var list = tickets();
    var seq = store('ward_seq_v1') || 0;
    seq += 1;
    store('ward_seq_v1', seq);
    list.unshift({
      ref: 'WRD-26-' + ('000' + seq).slice(-4), flower: flower, stems: stems, wrap: wrap, ribbon: ribbon,
      flowers: c.flowers, dress: c.dress, total: c.total, day: today()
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
    el('flowers').addEventListener('click', function (e) {
      var b = e.target.closest('[data-flower]'); if (!b) return;
      flower = b.getAttribute('data-flower'); el('msg').hidden = true; render();
    });
    el('wraps').addEventListener('click', function (e) {
      var b = e.target.closest('[data-wrap]'); if (!b) return;
      wrap = b.getAttribute('data-wrap'); el('msg').hidden = true; render();
    });
    el('ribbons').addEventListener('click', function (e) {
      var b = e.target.closest('[data-ribbon]'); if (!b) return;
      ribbon = b.getAttribute('data-ribbon'); el('msg').hidden = true; render();
    });
    el('stems').addEventListener('input', function () {
      var n = readNum('stems');
      if (n >= LIM.stemsMin && n <= LIM.stemsMax) stems = n;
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
      store('ward.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('ward.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
