(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SHABAKA', sub: 'net loft', navBench: 'Loft', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Net loft 01203151804', season: 'Tickets SHB-26',
      kicker: 'Net loft · sample workshop',
      h1: 'Every cell is a knot, and the mesh sets the cells',
      lead: 'A panel is sold by its area, and the knots are one for every cell across and one for every cell down, so a finer mesh is far more work for the same metres. The area times the twine rate a square metre, plus forty pounds for every thousand knots, is the price.',
      sample: 'This is a sample loft. The twines, the meshes and the tickets are demo records kept in this browser only. No net is knotted and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      ltwine: 'Twine', lwid: 'Width (m)', lhgt: 'Height (m)', lmesh: 'Mesh (cm)',
      go: 'Knot it and save a ticket',
      farea: 'Area (m²)', fknots: 'Knots', fprice: 'Price (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Knot a panel at the loft and it lands here.',
      hRef: 'Ref', hTwine: 'Twine', hPanel: 'Panel', hMesh: 'Mesh', hArea: 'Area', hKnots: 'Knots', hPrice: 'Price (EGP)', hDay: 'Day',
      ewid: 'Enter a width in whole metres, from 1 to 20.',
      ehgt: 'Enter a height in whole metres, from 1 to 10.',
      eknots: 'That panel is over sixty thousand knots, and the loft cannot knot it in a day.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample loft: the twines, the meshes and the tickets are demo records kept in this browser. No net is knotted and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use SHABAKA (PDF)',
      tFine: 'Fine', tMed: 'Medium', tHeavy: 'Heavy',
      m: 'm', cm: 'cm', m2: 'm²', mm: 'mm', del: 'Delete'
    },
    ar: {
      brand: 'شباكة', sub: 'مشغل شبك', navBench: 'المشغل', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'مشغل شبك 01203151804', season: 'تذاكر SHB-26',
      kicker: 'مشغل شبك · ورشة تجريبية',
      h1: 'كل عين عقدة، والمقاس هو اللي بيحدد العين',
      lead: 'الشبكة بتتباع بمساحتها، والعقد عقدة لكل عين في العرض وعقدة لكل عين في الطول، فالعين الصغيرة شغل أكتر بكتير على نفس الأمتار. والمساحة في سعر الخيط للمتر المربع، زائد أربعين جنيه لكل ألف عقدة، هو السعر.',
      sample: 'ده مشغل تجريبي. الخيوط والمقاسات والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش شبكة بتتعقد ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      ltwine: 'الخيط', lwid: 'العرض (م)', lhgt: 'الطول (م)', lmesh: 'مقاس العين (سم)',
      go: 'اعقد واحفظ التذكرة',
      farea: 'المساحة (م²)', fknots: 'العقد', fprice: 'السعر (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. اعقد شبكة من المشغل وهتلاقيها هنا.',
      hRef: 'الرقم', hTwine: 'الخيط', hPanel: 'الشبكة', hMesh: 'العين', hArea: 'المساحة', hKnots: 'العقد', hPrice: 'السعر (جنيه)', hDay: 'اليوم',
      ewid: 'اكتب عرض بالمتر الصحيح، من ١ لـ ٢٠.',
      ehgt: 'اكتب طول بالمتر الصحيح، من ١ لـ ١٠.',
      eknots: 'الشبكة دي أكتر من ستين ألف عقدة، والمشغل مش بيعقدها في يوم.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'مشغل تجريبي: الخيوط والمقاسات والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش شبكة بتتعقد ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم شباكة (PDF)',
      tFine: 'رفيع', tMed: 'وسط', tHeavy: 'تخين',
      m: 'م', cm: 'سم', m2: 'م²', mm: 'مم', del: 'حذف'
    }
  };

  var lang = 'en';
  var twine = 't10', width = 10, height = 5, mesh = 10;

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure and every chip label goes through fmt()/fmtNum(), so the Arabic view never shows a Latin digit and no figure carries a thousands separator */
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
  function twineName(id) {
    if (id === 't05') return t('tFine');
    if (id === 't15') return t('tHeavy');
    return t('tMed');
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

  function compute() { return netFor(width, height, mesh, twine); }

  function drawNet() {
    var pw = 60 + width * 8;
    var ph = 46 + height * 9;
    if (ph > 132) ph = 132;
    var x = 160 - pw / 2, y = 14;
    var step = 4 + mesh * 1.1;
    var cell = el('netcell');
    cell.setAttribute('d', 'M' + (step / 2) + ' 0 L' + step + ' ' + (step / 2) + ' L' + (step / 2) + ' ' + step + ' L0 ' + (step / 2) + ' Z');
    var pat = el('netpat');
    pat.setAttribute('width', step); pat.setAttribute('height', step);
    var s = '';
    s += '<rect x="' + x + '" y="' + y + '" width="' + pw + '" height="' + ph + '" fill="url(#netpat)" stroke="#A8894F" stroke-width="3"/>';
    el('netg').innerHTML = s;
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
    el('ltwine').textContent = t('ltwine');
    el('lwid').textContent = t('lwid');
    el('lhgt').textContent = t('lhgt');
    el('lmesh').textContent = t('lmesh');
    el('go').textContent = t('go');
    el('farea').textContent = t('farea');
    el('fknots').textContent = t('fknots');
    el('fprice').textContent = t('fprice');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hTwine').textContent = t('hTwine');
    el('hPanel').textContent = t('hPanel'); el('hMesh').textContent = t('hMesh');
    el('hArea').textContent = t('hArea'); el('hKnots').textContent = t('hKnots');
    el('hPrice').textContent = t('hPrice'); el('hDay').textContent = t('hDay');
    el('ewid').textContent = t('ewid');
    el('ehgt').textContent = t('ehgt');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var s = '';
    for (var i = 0; i < TWINES.length; i++) {
      s += '<button type="button" data-twine="' + TWINES[i].id + '" class="' + (twine === TWINES[i].id ? 'on' : '') + '">' + twineName(TWINES[i].id) + ' · ' + fmtNum(TWINES[i].mm) + ' ' + t('mm') + '</button>';
    }
    el('twines').innerHTML = s;

    var ms = '';
    for (var j = 0; j < MESHES.length; j++) {
      ms += '<button type="button" data-mesh="' + MESHES[j] + '" class="' + (mesh === MESHES[j] ? 'on' : '') + '">' + fmt(MESHES[j]) + ' ' + t('cm') + '</button>';
    }
    el('meshes').innerHTML = ms;

    el('chipline').textContent = twineName(twine) + ' · ' + t('lwid') + ' ' + fmt(width) + ' · ' + t('lhgt') + ' ' + fmt(height) + ' · ' + t('lmesh') + ' ' + fmt(mesh);
    el('varea').textContent = fmtNum(c.area);
    el('vknots').textContent = fmt(c.knots);
    el('vprice').textContent = c.ok ? fmt(c.price) : '—';
    drawNet();
    renderTickets();
  }

  function tickets() { return store('shabaka_tickets_v1') || []; }
  function saveTickets(list) { store('shabaka_tickets_v1', list); }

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
        '<td>' + twineName(r.twine) + '</td>' +
        '<td class="num"><bdi dir="ltr">' + fmt(r.w) + ' × ' + fmt(r.h) + '</bdi> ' + t('m') + '</td>' +
        '<td class="num">' + fmt(r.mesh) + ' ' + t('cm') + '</td>' +
        '<td class="num">' + fmtNum(r.area) + ' ' + t('m2') + '</td>' +
        '<td class="num">' + fmt(r.knots) + '</td>' +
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
    var w = readNum('wid'), h = readNum('hgt');
    el('ewid').hidden = true; el('ehgt').hidden = true; el('msg').hidden = true;
    el('ewid').textContent = t('ewid');
    el('ehgt').textContent = t('ehgt');
    if (!(w >= LIM.wMin && w <= LIM.wMax)) { el('ewid').hidden = false; return; }
    if (!(h >= LIM.hMin && h <= LIM.hMax)) { el('ehgt').hidden = false; return; }
    var test = netFor(w, h, mesh, twine);
    if (!test.ok) {
      var e = el('ehgt');
      e.textContent = t('eknots');
      e.hidden = false;
      return;
    }
    width = w; height = h;
    var c = compute();
    var list = tickets();
    var seq = store('shabaka_seq_v1') || 0;
    seq += 1;
    store('shabaka_seq_v1', seq);
    list.unshift({
      ref: 'SHB-26-' + ('000' + seq).slice(-4), twine: twine, w: width, h: height, mesh: mesh,
      area: c.area, knots: c.knots, price: c.price, day: today()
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
    el('twines').addEventListener('click', function (e) {
      var b = e.target.closest('[data-twine]'); if (!b) return;
      twine = b.getAttribute('data-twine'); el('msg').hidden = true; render();
    });
    el('meshes').addEventListener('click', function (e) {
      var b = e.target.closest('[data-mesh]'); if (!b) return;
      mesh = parseInt(b.getAttribute('data-mesh'), 10); el('msg').hidden = true; render();
    });
    function live() {
      var w = readNum('wid'), h = readNum('hgt');
      if (w >= LIM.wMin && w <= LIM.wMax) width = w;
      if (h >= LIM.hMin && h <= LIM.hMax) height = h;
      el('msg').hidden = true;
      render();
    }
    el('wid').addEventListener('input', live);
    el('hgt').addEventListener('input', live);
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
      store('shabaka.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('shabaka.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
