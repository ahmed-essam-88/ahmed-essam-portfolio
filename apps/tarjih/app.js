(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'TARJIH', sub: 'two offers weighed', navWeigh: 'Weigh', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Two offers weighed 01203151804', season: 'Tickets TRJ-26',
      kicker: 'Two offers weighed · sample pair',
      h1: 'Put two offers on the beam',
      lead: 'Give each offer its price and its size in grams. The beam tilts by the gap between the two prices for every hundred grams: the cheaper side rides up, the dearer side sinks, and a level beam means the two cost the same for the same weight.',
      sample: 'This is a sample pair. The pairs and the tickets are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to order on.',
      lpa: 'Offer A price (EGP)', lsa: 'Offer A size (grams)', lpb: 'Offer B price (EGP)', lsb: 'Offer B size (grams)',
      go: 'Weigh the two offers and save a ticket',
      fpa: 'A for 100 g (EGP)', fpb: 'B for 100 g (EGP)', fcheap: 'Cheaper',
      th2: 'Tickets', tempty: 'No tickets yet. Weigh a pair and it lands here.',
      hRef: 'Ref', hA: 'A', hB: 'B', hPA: 'A a 100 g', hPB: 'B a 100 g', hCheap: 'Cheaper', hDay: 'Day',
      epa: 'Enter a price from 1 to 9999 EGP.', esa: 'Enter a size from 1 to 10000 grams.',
      epb: 'Enter a price from 1 to 9999 EGP.', esb: 'Enter a size from 1 to 10000 grams.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample pair: the pairs and the tickets are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use TARJIH (PDF)',
      same: 'same', aWins: 'A is cheaper', bWins: 'B is cheaper', level: 'both cost the same',
      per100: 'for every 100 g', del: 'Delete'
    },
    ar: {
      brand: 'ترجيح', sub: 'ميزان عرضين', navWeigh: 'الميزان', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'ميزان عرضين 01203151804', season: 'تذاكر TRJ-26',
      kicker: 'ميزان عرضين · زوج تجريبي',
      h1: 'حط عرضين على الميزان',
      lead: 'ادّي كل عرض سعره وحجمه بالجرام. والميزان بيتمايل على قد الفرق بين سعر المية جرام في الاتنين: الرخيص بيطلع لفوق والغالي بينزل، والميزان المستوي معناه الاتنين بنفس السعر لنفس الوزن.',
      sample: 'ده زوج تجريبي. الأزواج والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تطلب بيه.',
      lpa: 'سعر العرض أ (جنيه)', lsa: 'حجم العرض أ (جرام)', lpb: 'سعر العرض ب (جنيه)', lsb: 'حجم العرض ب (جرام)',
      go: 'وزّن العرضين واحفظ تذكرة',
      fpa: 'أ لكل ١٠٠ جم (جنيه)', fpb: 'ب لكل ١٠٠ جم (جنيه)', fcheap: 'الأرخص',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. وزّن زوج وهتلاقيها هنا.',
      hRef: 'الرقم', hA: 'أ', hB: 'ب', hPA: 'أ لكل ١٠٠ جم', hPB: 'ب لكل ١٠٠ جم', hCheap: 'الأرخص', hDay: 'اليوم',
      epa: 'اكتب سعر من ١ لـ ٩٩٩٩ جنيه.', esa: 'اكتب حجم من ١ لـ ١٠٠٠٠ جرام.',
      epb: 'اكتب سعر من ١ لـ ٩٩٩٩ جنيه.', esb: 'اكتب حجم من ١ لـ ١٠٠٠٠ جرام.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'زوج تجريبي: الأزواج والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم ترجيح (PDF)',
      same: 'زي بعض', aWins: 'أ أرخص', bWins: 'ب أرخص', level: 'الاتنين بنفس السعر',
      per100: 'لكل ١٠٠ جم', del: 'حذف'
    }
  };

  var lang = 'en';
  var pa = 30, sa = 1000, pb = 25, sb = 800;
  var touched = { pa: false, sa: false, pb: false, sb: false };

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
  function money(hundredths) {
    var whole = Math.floor(hundredths / 100), frac = hundredths % 100;
    return digits(String(whole)) + (lang === 'ar' ? '\u066B' : '.') + digits((frac < 10 ? '0' : '') + frac);
  }
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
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

  function compute() { return weigh(pa, sa, pb, sb); }

  function drawBeam() {
    var c = compute();
    var a = Math.abs(c.tilt) * Math.PI / 180;
    var cx = 160, cy = 54, half = 118;
    var dy = half * Math.sin(a);
    var dx = half * Math.cos(a);
    var leftY = cy + (c.tilt > 0 ? dy : -dy);
    var rightY = cy - (c.tilt > 0 ? dy : -dy);
    var lx = cx - dx, rx = cx + dx;
    if (lang === 'ar') { var tmp = lx; lx = rx; rx = tmp; var ty = leftY; leftY = rightY; rightY = ty; }
    var s = '';
    s += '<polygon points="' + cx + ',' + (cy + 34) + ' ' + (cx - 16) + ',' + (cy + 74) + ' ' + (cx + 16) + ',' + (cy + 74) + '" fill="#B08A4A"/>';
    s += '<line x1="' + lx.toFixed(1) + '" y1="' + leftY.toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + rightY.toFixed(1) + '" stroke="#B08A4A" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#EFE7D8"/>';
    function pan(x, y, label, cheapSide) {
      var col = cheapSide ? '#6E8F6B' : '#A8553F';
      var py = y + 40;
      var o = '';
      o += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x - 22).toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#4A443B" stroke-width="1.5"/>';
      o += '<line x1="' + x.toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + 22).toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#4A443B" stroke-width="1.5"/>';
      o += '<rect x="' + (x - 26).toFixed(1) + '" y="' + py.toFixed(1) + '" width="52" height="24" rx="4" fill="' + col + '"/>';
      o += '<text x="' + x.toFixed(1) + '" y="' + (py + 17).toFixed(1) + '" font-family="Courier New,monospace" font-size="14" font-weight="bold" fill="#1B1916" text-anchor="middle">' + label + '</text>';
      return o;
    }
    s += pan(lx, leftY, 'A', c.cheaper === 'A');
    s += pan(rx, rightY, 'B', c.cheaper === 'B');
    s += '<line x1="30" y1="160" x2="290" y2="160" stroke="#4A443B" stroke-width="1"/>';
    el('beamg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navweigh').textContent = t('navWeigh');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lpa').textContent = t('lpa'); el('lsa').textContent = t('lsa');
    el('lpb').textContent = t('lpb'); el('lsb').textContent = t('lsb');
    el('go').textContent = t('go');
    el('fpa').textContent = t('fpa');
    el('fpb').textContent = t('fpb');
    el('fcheap').textContent = t('fcheap');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hA').textContent = t('hA');
    el('hB').textContent = t('hB'); el('hPA').textContent = t('hPA');
    el('hPB').textContent = t('hPB'); el('hCheap').textContent = t('hCheap');
    el('hDay').textContent = t('hDay');
    el('epa').textContent = t('epa'); el('esa').textContent = t('esa');
    el('epb').textContent = t('epb'); el('esb').textContent = t('esb');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.pa) el('pa').value = fmtInt(pa);
    if (!touched.sa) el('sa').value = fmtInt(sa);
    if (!touched.pb) el('pb').value = fmtInt(pb);
    if (!touched.sb) el('sb').value = fmtInt(sb);

    el('vpa').textContent = money(c.perA);
    el('vpb').textContent = money(c.perB);
    el('vcheap').textContent = c.cheaper === 'same' ? t('same') : c.cheaper;
    var who;
    if (c.cheaper === 'same') { who = t('level'); }
    else { who = (c.cheaper === 'A' ? t('aWins') : t('bWins')) + ' · ' + money(c.diff) + (lang === 'ar' ? ' جنيه ' : ' EGP ') + t('per100'); }
    el('wholine').textContent = who;
    el('chipline').textContent = 'A · ' + fmtInt(pa) + (lang === 'ar' ? ' جنيه' : ' EGP') + ' · ' + fmtInt(sa) + (lang === 'ar' ? ' جم' : ' g') +
      '  |  B · ' + fmtInt(pb) + (lang === 'ar' ? ' جنيه' : ' EGP') + ' · ' + fmtInt(sb) + (lang === 'ar' ? ' جم' : ' g');
    drawBeam();
    renderTickets();
  }

  function tickets() { return store('tarjih_tickets_v1') || []; }
  function saveTickets(list) { store('tarjih_tickets_v1', list); }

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
        '<td class="num">' + fmtInt(r.pa) + ' · ' + fmtInt(r.sa) + '</td>' +
        '<td class="num">' + fmtInt(r.pb) + ' · ' + fmtInt(r.sb) + '</td>' +
        '<td class="num">' + money(r.perA) + '</td>' +
        '<td class="num">' + money(r.perB) + '</td>' +
        '<td>' + (r.cheaper === 'same' ? t('same') : (r.cheaper === 'A' ? t('aWins') : t('bWins'))) + '</td>' +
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
    var a = readNum('pa'), b = readNum('sa'), c1 = readNum('pb'), d = readNum('sb');
    el('epa').hidden = true; el('esa').hidden = true; el('epb').hidden = true; el('esb').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.priceMin && a <= LIM.priceMax)) { el('epa').hidden = false; return; }
    if (!(b >= LIM.sizeMin && b <= LIM.sizeMax)) { el('esa').hidden = false; return; }
    if (!(c1 >= LIM.priceMin && c1 <= LIM.priceMax)) { el('epb').hidden = false; return; }
    if (!(d >= LIM.sizeMin && d <= LIM.sizeMax)) { el('esb').hidden = false; return; }
    pa = a; sa = b; pb = c1; sb = d;
    var c = compute();
    var list = tickets();
    var seq = store('tarjih_seq_v1') || 0;
    seq += 1;
    store('tarjih_seq_v1', seq);
    list.unshift({
      ref: 'TRJ-26-' + ('000' + seq).slice(-4), pa: pa, sa: sa, pb: pb, sb: sb,
      perA: c.perA, perB: c.perB, cheaper: c.cheaper, day: today()
    });
    saveTickets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var weighView = route !== '#/tickets';
    el('weighview').hidden = !weighView;
    el('tickets').hidden = weighView;
    el('navweigh').className = weighView ? 'on' : '';
    el('navtickets').className = weighView ? '' : 'on';
  }

  function live() {
    var a = readNum('pa'), b = readNum('sa'), c1 = readNum('pb'), d = readNum('sb');
    if (a >= LIM.priceMin && a <= LIM.priceMax) pa = a;
    if (b >= LIM.sizeMin && b <= LIM.sizeMax) sa = b;
    if (c1 >= LIM.priceMin && c1 <= LIM.priceMax) pb = c1;
    if (d >= LIM.sizeMin && d <= LIM.sizeMax) sb = d;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('pa').addEventListener('input', function () { touched.pa = true; live(); });
    el('sa').addEventListener('input', function () { touched.sa = true; live(); });
    el('pb').addEventListener('input', function () { touched.pb = true; live(); });
    el('sb').addEventListener('input', function () { touched.sb = true; live(); });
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
      store('tarjih.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('tarjih.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
