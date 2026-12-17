(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'BALAT', sub: 'tiling bench', navBench: 'Floor', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Tiling bench 01203151804', season: 'Tickets BLT-26',
      kicker: 'Tiling bench · sample workshop',
      h1: 'The tile sets the count, and the box rounds it up again',
      lead: 'The floor is the width times the length, and the tiles are that area over one tile with ten per cent added for cuts. Tiles are sold whole by the box, so the boxes are the tiles rounded up again, and the price is the boxes times the price of a box.',
      sample: 'This is a sample workshop. The tiles, the boxes and the tickets are demo records kept in this browser only. Nothing is laid and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      ltile: 'Tile', lrw: 'Room width (m)', lrl: 'Room length (m)',
      go: 'Lay it and save a ticket',
      ftiles: 'Tiles', fboxes: 'Boxes', fprice: 'Price (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Lay a floor at the bench and it lands here.',
      hRef: 'Ref', hRoom: 'Room', hTile: 'Tile', hTiles: 'Tiles', hBoxes: 'Boxes', hPrice: 'Price (EGP)', hDay: 'Day',
      erw: 'Enter a room width in whole metres, from 1 to 10.',
      erl: 'Enter a room length in whole metres, from 1 to 10.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample workshop: the tiles, the boxes and the tickets are demo records kept in this browser. Nothing is laid and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use BALAT (PDF)',
      m: 'm', cm: 'cm', tiles: 'tiles', boxes: 'boxes', box: 'box', perBox: 'in a box', del: 'Delete', waste: 'waste'
    },
    ar: {
      brand: 'بلاط', sub: 'ترابيزة بلاط', navBench: 'الأرضية', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'ترابيزة بلاط 01203151804', season: 'تذاكر BLT-26',
      kicker: 'ترابيزة بلاط · ورشة تجريبية',
      h1: 'مقاس البلاطة هو اللي بيحدد العدد، والكرتونة بتقرّب تاني',
      lead: 'الأرضية هي العرض في الطول، والبلاط هو المساحة دي على بلاطة واحدة زائد عشرة في المية للقص. والبلاط بيتباع كرتونات كاملة، فالكراتين هي البلاط مقرّب تاني، والسعر هو الكراتين في سعر الكرتونة.',
      sample: 'ده ورشة تجريبية. البلاط والكراتين والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش أرضية بتتفرش ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      ltile: 'البلاطة', lrw: 'عرض الأوضة (م)', lrl: 'طول الأوضة (م)',
      go: 'افرش واحفظ التذكرة',
      ftiles: 'عدد البلاط', fboxes: 'الكراتين', fprice: 'السعر (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. افرش أرضية من الترابيزة وهتلاقيها هنا.',
      hRef: 'الرقم', hRoom: 'الأوضة', hTile: 'البلاطة', hTiles: 'البلاط', hBoxes: 'الكراتين', hPrice: 'السعر (جنيه)', hDay: 'اليوم',
      erw: 'اكتب عرض أوضة بالمتر الصحيح، من ١ لـ ١٠.',
      erl: 'اكتب طول أوضة بالمتر الصحيح، من ١ لـ ١٠.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'ورشة تجريبية: البلاط والكراتين والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش أرضية بتتفرش ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم بلاط (PDF)',
      m: 'م', cm: 'سم', tiles: 'بلاطة', boxes: 'كرتونة', box: 'كرتونة', perBox: 'في الكرتونة', del: 'حذف', waste: 'هدر'
    }
  };

  var lang = 'en';
  var tile = 's30', rw = 4, rl = 3;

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
  function tileLabel(id) {
    var t2 = tileById(id);
    return fmt(t2.w) + '×' + fmt(t2.h) + ' ' + t('cm');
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

  function compute() { return floorFor(rw, rl, tile); }

  function drawFloor() {
    var c = compute();
    var t2 = tileById(tile);
    var pw = 150, ph = 150;
    var scale = Math.min(pw / c.rw, ph / c.rl);
    var w = c.rw * scale, h = c.rl * scale;
    var x = 160 - w / 2, y = 20;
    var cols = Math.round(c.rw * 100 / t2.w);
    var rows = Math.round(c.rl * 100 / t2.h);
    var cw = w / cols, ch = h / rows;
    var s = '';
    for (var i = 0; i < cols; i++) {
      for (var j = 0; j < rows; j++) {
        var cut = (i === cols - 1) || (j === rows - 1);
        s += '<rect x="' + (x + i * cw).toFixed(1) + '" y="' + (y + j * ch).toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + ch.toFixed(1) + '" fill="' + (cut ? '#9DB3C4' : '#5B7C99') + '" stroke="#C9D2D8" stroke-width="1"/>';
      }
    }
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#26303A" stroke-width="2"/>';
    el('floorg').innerHTML = s;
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
    el('ltile').textContent = t('ltile');
    el('lrw').textContent = t('lrw');
    el('lrl').textContent = t('lrl');
    el('go').textContent = t('go');
    el('ftiles').textContent = t('ftiles');
    el('fboxes').textContent = t('fboxes');
    el('fprice').textContent = t('fprice');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hRoom').textContent = t('hRoom');
    el('hTile').textContent = t('hTile'); el('hTiles').textContent = t('hTiles');
    el('hBoxes').textContent = t('hBoxes'); el('hPrice').textContent = t('hPrice');
    el('hDay').textContent = t('hDay');
    el('erw').textContent = t('erw');
    el('erl').textContent = t('erl');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var s = '';
    for (var i = 0; i < TILES.length; i++) {
      s += '<button type="button" data-tile="' + TILES[i].id + '" class="' + (tile === TILES[i].id ? 'on' : '') + '">' + tileLabel(TILES[i].id) + '</button>';
    }
    el('tiles').innerHTML = s;

    el('chipline').textContent = tileLabel(tile) + ' · ' + fmt(rw) + '×' + fmt(rl) + ' ' + t('m') + ' · ' + fmt(c.box) + ' ' + t('perBox') + ' · ' + fmt(WASTE) + (lang === 'ar' ? '٪ ' : '% ') + t('waste');
    el('vtiles').textContent = fmt(c.tiles);
    el('vboxes').textContent = fmt(c.boxes);
    el('vprice').textContent = fmt(c.price);
    drawFloor();
    renderTickets();
  }

  function tickets() { return store('balat_tickets_v1') || []; }
  function saveTickets(list) { store('balat_tickets_v1', list); }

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
        '<td class="num"><bdi dir="ltr">' + fmt(r.rw) + ' × ' + fmt(r.rl) + '</bdi> ' + t('m') + '</td>' +
        '<td class="num">' + tileLabel(r.tile) + '</td>' +
        '<td class="num">' + fmt(r.tiles) + '</td>' +
        '<td class="num">' + fmt(r.boxes) + '</td>' +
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
    var w = readNum('rw'), l = readNum('rl');
    el('erw').hidden = true; el('erl').hidden = true; el('msg').hidden = true;
    if (!(w >= LIM.wMin && w <= LIM.wMax)) { el('erw').hidden = false; return; }
    if (!(l >= LIM.lMin && l <= LIM.lMax)) { el('erl').hidden = false; return; }
    rw = w; rl = l;
    var c = compute();
    var list = tickets();
    var seq = store('balat_seq_v1') || 0;
    seq += 1;
    store('balat_seq_v1', seq);
    list.unshift({
      ref: 'BLT-26-' + ('000' + seq).slice(-4), tile: tile, rw: rw, rl: rl,
      tiles: c.tiles, boxes: c.boxes, price: c.price, day: today()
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
    el('tiles').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tile]'); if (!b) return;
      tile = b.getAttribute('data-tile'); el('msg').hidden = true; render();
    });
    function live() {
      var w = readNum('rw'), l = readNum('rl');
      if (w >= LIM.wMin && w <= LIM.wMax) rw = w;
      if (l >= LIM.lMin && l <= LIM.lMax) rl = l;
      el('msg').hidden = true;
      render();
    }
    el('rw').addEventListener('input', live);
    el('rl').addEventListener('input', live);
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
      store('balat.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('balat.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
