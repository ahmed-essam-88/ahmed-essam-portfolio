(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'TIRS', sub: 'drivetrain', navRoute: 'Gears', navTickets: 'Setups', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Drivetrain 01203151804', season: 'Setups TRS-26',
      kicker: 'Drivetrain · sample setup',
      h1: 'Teeth, turns, speed',
      lead: 'Give the chainring, the cog, the wheel circumference and the cadence you turn. TIRS works out the gear ratio, the metres one turn of the crank carries you and the speed at that cadence, and draws the two sprockets to their teeth.',
      sample: 'This is a sample setup. The saved setups are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a mechanic on.',
      lring: 'Chainring (teeth)', lcog: 'Cog (teeth)', lwheel: 'Wheel circumference (cm)', lcad: 'Cadence (turns a minute)',
      go: 'Work out the gear and save it',
      fratio: 'Ratio (to one)', fdev: 'One crank turn (m)', fspeed: 'Speed (km/h)',
      th2: 'Saved setups', tempty: 'No setups yet. Work one out and it lands here.',
      hRef: 'Ref', hRing: 'Ring', hCog: 'Cog', hWheel: 'Wheel', hCad: 'Cadence', hRatio: 'Ratio', hDev: 'A turn', hSpeed: 'Speed', hDay: 'Day',
      ering: 'Enter a chainring from 28 to 58 teeth.',
      ecog: 'Enter a cog from 11 to 32 teeth.',
      ewheel: 'Enter a wheel circumference from 120 to 230 cm.',
      ecad: 'Enter a cadence from 50 to 120 turns a minute.',
      saved: 'Setup saved.', deleted: 'Setup deleted.',
      fnote: 'Sample setup: the saved setups are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use TIRS (PDF)',
      teeth: 'teeth', byWord: 'by', toOne: 'to one', turnWord: 'a turn', atWord: 'at', rpm: 'rpm',
      devWord: 'Development', mWord: 'm', kmh: 'km/h', wheelWord: 'wheel', cm: 'cm', del: 'Delete'
    },
    ar: {
      brand: 'ترس', sub: 'مجموعة الجر', navRoute: 'التروس', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'مجموعة الجر 01203151804', season: 'محفوظات TRS-26',
      kicker: 'مجموعة الجر · ضبطة تجريبية',
      h1: 'سنان ولفات وسرعة',
      lead: 'اكتب سنّة الطبق الأمامي والترس الخلفي ومحيط العجلة وعدد اللفات في الدقيقة. ترس بيحسب نسبة التروس، والأمتار اللي بتقطعها لفة واحدة من البدال، والسرعة على اللفات دي، وبيرسم الترسين على قد سنانهم.',
      sample: 'دي ضبطة تجريبية. الضبطات المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على ميكانيكي.',
      lring: 'الطبق الأمامي (سن)', lcog: 'الترس الخلفي (سن)', lwheel: 'محيط العجلة (سم)', lcad: 'اللفات في الدقيقة',
      go: 'احسب النسبة واحفظها',
      fratio: 'النسبة (لواحد)', fdev: 'لفة بدال واحدة (م)', fspeed: 'السرعة (كم/س)',
      th2: 'المحفوظ', tempty: 'مفيش ضبطات لسه. احسب واحدة وهتلاقيها هنا.',
      hRef: 'الرقم', hRing: 'الأمامي', hCog: 'الخلفي', hWheel: 'العجلة', hCad: 'اللفات', hRatio: 'النسبة', hDev: 'اللفة', hSpeed: 'السرعة', hDay: 'اليوم',
      ering: 'اكتب طبق أمامي من ٢٨ لـ ٥٨ سن.',
      ecog: 'اكتب ترس خلفي من ١١ لـ ٣٢ سن.',
      ewheel: 'اكتب محيط عجلة من ١٢٠ لـ ٢٣٠ سم.',
      ecad: 'اكتب لفات من ٥٠ لـ ١٢٠ لفة في الدقيقة.',
      saved: 'الضبطة اتحفظت.', deleted: 'الضبطة اتحذفت.',
      fnote: 'ضبطة تجريبية: الضبطات المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم ترس (PDF)',
      teeth: 'سن', byWord: 'على', toOne: 'لكل لفة', turnWord: 'لكل لفة', atWord: 'على', rpm: 'لفة',
      devWord: 'المسافة', mWord: 'م', kmh: 'كم/س', wheelWord: 'العجلة', cm: 'سم', del: 'حذف'
    }
  };

  var lang = 'en';
  var ring = 50, cog = 16, wheel = 210, cad = 90;
  var touched = { ring: false, cog: false, wheel: false, cad: false };

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure goes through these, so the Arabic view never shows a Latin digit and no figure carries a thousands separator */
  var AR_D = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function digits(s) {
    if (lang !== 'ar') return s;
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (c >= '0' && c <= '9') out += AR_D[+c];
      else if (c === '.') out += '٫';
      else out += c;
    }
    return out;
  }
  function fmtInt(n) { return digits(String(n)); }
  function fmtH(h) {
    var whole = Math.floor(h / 100), frac = h - whole * 100;
    if (frac === 0) return digits(String(whole));
    var s = (frac % 10 === 0) ? whole + '.' + (frac / 10) : whole + '.' + (frac < 10 ? '0' + frac : String(frac));
    return digits(s);
  }
  function fmtTenths(h) {
    var whole = Math.floor(h / 10), frac = h - whole * 10;
    return digits(frac === 0 ? String(whole) : whole + '.' + frac);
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

  function compute() { return drive(ring, cog, wheel, cad); }

  function drawDrive() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, cy = 75, xRing = 96, xCog = 236;
    var rRing = 26 + (ring - 28) * 0.35;
    var rCog = 10 + (cog - 11) * 0.45;
    function mx(x) { return rtl ? W - x : x; }
    var s = '', i, a, len;
    s += '<line x1="' + mx(xRing) + '" y1="' + (cy - rRing) + '" x2="' + mx(xCog) + '" y2="' + (cy - rCog) + '" stroke="#8A949B" stroke-width="2.5"/>';
    s += '<line x1="' + mx(xRing) + '" y1="' + (cy + rRing) + '" x2="' + mx(xCog) + '" y2="' + (cy + rCog) + '" stroke="#8A949B" stroke-width="2.5"/>';
    for (i = 0; i < 20; i++) {
      a = i * Math.PI * 2 / 20;
      len = 4;
      s += '<line x1="' + mx(xRing + Math.cos(a) * rRing).toFixed(1) + '" y1="' + (cy + Math.sin(a) * rRing).toFixed(1) + '" x2="' + mx(xRing + Math.cos(a) * (rRing + len)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (rRing + len)).toFixed(1) + '" stroke="#FF6A2B" stroke-width="2"/>';
      s += '<line x1="' + mx(xCog + Math.cos(a) * rCog).toFixed(1) + '" y1="' + (cy + Math.sin(a) * rCog).toFixed(1) + '" x2="' + mx(xCog + Math.cos(a) * (rCog + len)).toFixed(1) + '" y2="' + (cy + Math.sin(a) * (rCog + len)).toFixed(1) + '" stroke="#FF6A2B" stroke-width="2"/>';
    }
    s += '<circle cx="' + mx(xRing) + '" cy="' + cy + '" r="' + rRing.toFixed(1) + '" fill="none" stroke="#FF6A2B" stroke-width="2.5"/>';
    s += '<circle cx="' + mx(xCog) + '" cy="' + cy + '" r="' + rCog.toFixed(1) + '" fill="none" stroke="#FF6A2B" stroke-width="2.5"/>';
    s += '<circle cx="' + mx(xRing) + '" cy="' + cy + '" r="3" fill="#7FD1A0"/>';
    s += '<circle cx="' + mx(xCog) + '" cy="' + cy + '" r="3" fill="#7FD1A0"/>';
    el('driveg').innerHTML = s;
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
    el('lring').textContent = t('lring'); el('lcog').textContent = t('lcog');
    el('lwheel').textContent = t('lwheel'); el('lcad').textContent = t('lcad');
    el('go').textContent = t('go');
    el('fratio').textContent = t('fratio'); el('fdev').textContent = t('fdev'); el('fspeed').textContent = t('fspeed');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hRing').textContent = t('hRing'); el('hCog').textContent = t('hCog');
    el('hWheel').textContent = t('hWheel'); el('hCad').textContent = t('hCad');
    el('hRatio').textContent = t('hRatio'); el('hDev').textContent = t('hDev'); el('hSpeed').textContent = t('hSpeed'); el('hDay').textContent = t('hDay');
    el('ering').textContent = t('ering'); el('ecog').textContent = t('ecog');
    el('ewheel').textContent = t('ewheel'); el('ecad').textContent = t('ecad');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.ring) el('ring').value = fmtInt(ring);
    if (!touched.cog) el('cog').value = fmtInt(cog);
    if (!touched.wheel) el('wheel').value = fmtInt(wheel);
    if (!touched.cad) el('cad').value = fmtInt(cad);

    el('vratio').textContent = fmtH(c.ratioH);
    el('vdev').textContent = fmtH(c.devH);
    el('vspeed').textContent = fmtTenths(c.speedTenths);

    el('wholine').textContent = fmtInt(ring) + ' ' + t('byWord') + ' ' + fmtInt(cog) + ' · ' + fmtH(c.ratioH) + ' ' + t('toOne');
    el('chipline').textContent = t('devWord') + ' ' + fmtH(c.devH) + ' ' + t('mWord') + ' ' + t('turnWord') + ' · ' +
      fmtTenths(c.speedTenths) + ' ' + t('kmh') + ' ' + t('atWord') + ' ' + fmtInt(cad) + ' ' + t('rpm') + ' · ' +
      t('wheelWord') + ' ' + fmtInt(wheel) + ' ' + t('cm');

    drawDrive();
    renderSetups();
  }

  function setups() { return store('tirs_setups_v1') || []; }
  function saveSetups(list) { store('tirs_setups_v1', list); }

  function renderSetups() {
    var list = setups();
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
        '<td><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td>' + fmtInt(r.ring) + '</td>' +
        '<td>' + fmtInt(r.cog) + '</td>' +
        '<td>' + fmtInt(r.wheel) + '</td>' +
        '<td>' + fmtInt(r.cad) + '</td>' +
        '<td>' + fmtH(r.ratioH) + '</td>' +
        '<td>' + fmtH(r.devH) + '</td>' +
        '<td>' + fmtTenths(r.speedTenths) + '</td>' +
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
    var a = readNum('ring'), b = readNum('cog'), c1 = readNum('wheel'), d = readNum('cad');
    el('ering').hidden = true; el('ecog').hidden = true; el('ewheel').hidden = true; el('ecad').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.ringMin && a <= LIM.ringMax)) { el('ering').hidden = false; return; }
    if (!(b >= LIM.cogMin && b <= LIM.cogMax)) { el('ecog').hidden = false; return; }
    if (!(c1 >= LIM.wheelMin && c1 <= LIM.wheelMax)) { el('ewheel').hidden = false; return; }
    if (!(d >= LIM.cadMin && d <= LIM.cadMax)) { el('ecad').hidden = false; return; }
    ring = a; cog = b; wheel = c1; cad = d;
    var c = compute();
    var list = setups();
    var seq = store('tirs_seq_v1') || 0;
    seq += 1;
    store('tirs_seq_v1', seq);
    list.unshift({
      ref: 'TRS-26-' + ('000' + seq).slice(-4), ring: ring, cog: cog, wheel: wheel, cad: cad,
      ratioH: c.ratioH, devH: c.devH, speedTenths: c.speedTenths, day: today()
    });
    saveSetups(list);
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
    var a = readNum('ring'), b = readNum('cog'), c1 = readNum('wheel'), d = readNum('cad');
    if (a >= LIM.ringMin && a <= LIM.ringMax) ring = a;
    if (b >= LIM.cogMin && b <= LIM.cogMax) cog = b;
    if (c1 >= LIM.wheelMin && c1 <= LIM.wheelMax) wheel = c1;
    if (d >= LIM.cadMin && d <= LIM.cadMax) cad = d;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('ring').addEventListener('input', function () { touched.ring = true; live(); });
    el('cog').addEventListener('input', function () { touched.cog = true; live(); });
    el('wheel').addEventListener('input', function () { touched.wheel = true; live(); });
    el('cad').addEventListener('input', function () { touched.cad = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveSetups(setups().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderSetups();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('tirs.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('tirs.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
