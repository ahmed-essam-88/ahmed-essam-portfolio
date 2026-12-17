(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'SAQY', sub: 'irrigation plan', navPlan: 'Plan', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Irrigation plan 01203151804', season: 'Tickets SQY-26',
      kicker: 'Irrigation plan · sample field',
      h1: 'A field poured into tanks',
      lead: 'One row of ten pips for every tank the field needs. A full row is a full tank; the last row fills only as far as the last tank goes. Give the two sides of the field, the litres a square metre the crop wants, and the size of your tank.',
      sample: 'This is a sample field. The plans and the tickets are demo records kept in this browser only. No water is ordered and nothing is sent. 01203151804 is a contact number, not a number to order a tanker on.',
      lw: 'Field width (metres)', ll: 'Field length (metres)', lper: 'Litres a square metre', ltank: 'Tank size (litres)',
      go: 'Work out the tanks and save a ticket',
      flitres: 'Litres the field needs', ftanks: 'Tanks to fill', flast: 'Litres in the last tank',
      th2: 'Tickets', tempty: 'No tickets yet. Work out a plan and it lands here.',
      hRef: 'Ref', hSide: 'Field', hArea: 'Area', hPer: 'Litres a m²', hTank: 'Tank', hLitres: 'Litres', hTanks: 'Tanks', hLast: 'Last tank', hDay: 'Day',
      ew: 'Enter a side from 1 to 40 metres.', el: 'Enter a side from 1 to 40 metres.',
      eper: 'Enter litres a square metre from 1 to 10.', etank: 'Enter a tank from 100 to 2000 litres.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample field: the plans and the tickets are demo records kept in this browser. No water is ordered and nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use SAQY (PDF)',
      litres: 'litres', metres: 'metres', metre: 'square metres', tanks: 'tanks', tank: 'tank', full: 'full', part: 'part', showing: 'showing the first', of: 'of', del: 'Delete'
    },
    ar: {
      brand: 'سقي', sub: 'خطة ري', navPlan: 'الخطة', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'خطة ري 01203151804', season: 'تذاكر SQY-26',
      kicker: 'خطة ري · حقل تجريبي',
      h1: 'الحقل بيتقسم تانكات',
      lead: 'صف من عشر نقط لكل تانك الحقل محتاجه. الصف الكامل تانك كامل؛ وآخر صف بيتعبى على قد آخر تانك. اكتب ضلعين الحقل، واللترات اللي المتر المربع محتاجها، وحجم التانك بتاعك.',
      sample: 'ده حقل تجريبي. الخطط والتذاكر سجلات تجريبية محفوظة في المتصفح ده بس. مفيش مياه بتتطلب ولا حاجة بتتبعت. 01203151804 رقم للتواصل بس، مش رقم تطلب بيه تنكر.',
      lw: 'عرض الحقل (متر)', ll: 'طول الحقل (متر)', lper: 'لترات المتر المربع', ltank: 'حجم التانك (لتر)',
      go: 'احسب التانكات واحفظ تذكرة',
      flitres: 'اللترات اللي الحقل محتاجها', ftanks: 'تانكات تتعبى', flast: 'لترات في آخر تانك',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. احسب خطة وهتلاقيها هنا.',
      hRef: 'الرقم', hSide: 'الحقل', hArea: 'المساحة', hPer: 'لتر للمتر', hTank: 'التانك', hLitres: 'اللترات', hTanks: 'التانكات', hLast: 'آخر تانك', hDay: 'اليوم',
      ew: 'اكتب ضلع من ١ لـ ٤٠ متر.', el: 'اكتب ضلع من ١ لـ ٤٠ متر.',
      eper: 'اكتب لترات المتر من ١ لـ ١٠.', etank: 'اكتب تانك من ١٠٠ لـ ٢٠٠٠ لتر.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'حقل تجريبي: الخطط والتذاكر سجلات تجريبية محفوظة في المتصفح ده. مفيش مياه بتتطلب ولا حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم سقي (PDF)',
      litres: 'لتر', metres: 'متر', metre: 'متر مربع', tanks: 'تانكات', tank: 'تانك', full: 'كامل', part: 'جزء', showing: 'بيوري أول', of: 'من', del: 'حذف'
    }
  };

  var lang = 'en';
  var w = 10, l = 10, per = 4, tank = 100;
  var touched = { w: false, l: false, per: false, tank: false };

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
  function unit(n, one, many) { return fmtInt(n) + ' ' + (n === 1 ? one : many); }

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

  function compute() { return plan(w, l, per, tank); }

  function drawTanks() {
    var c = compute();
    var rows = Math.min(c.tanks, LIM.rowsMax);
    var pw = 26, gap = 4, x0 = 12, rh = 22;
    var H = 12 + rows * rh;
    el('tanks').setAttribute('viewBox', '0 0 320 ' + H);
    var s = '';
    for (var i = 0; i < rows; i++) {
      var y = 6 + i * rh;
      var filled = c.pips[i];
      for (var j = 0; j < 10; j++) {
        var k = (lang === 'ar') ? (9 - j) : j;
        var x = x0 + j * (pw + gap);
        var on = k < filled;
        var isLast = (i === rows - 1) && (c.tanks <= LIM.rowsMax);
        var fill = on ? (isLast ? '#C4713E' : '#2C7A8C') : '#FBF8F2';
        var stroke = on ? (isLast ? '#C4713E' : '#2C7A8C') : '#D6CDBE';
        s += '<rect x="' + x + '" y="' + y + '" width="' + pw + '" height="16" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>';
      }
    }
    el('tanksg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navplan').textContent = t('navPlan');
    el('navtickets').textContent = t('navTickets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lw').textContent = t('lw'); el('ll').textContent = t('ll');
    el('lper').textContent = t('lper'); el('ltank').textContent = t('ltank');
    el('go').textContent = t('go');
    el('flitres').textContent = t('flitres');
    el('ftanks').textContent = t('ftanks');
    el('flast').textContent = t('flast');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hSide').textContent = t('hSide');
    el('hArea').textContent = t('hArea'); el('hPer').textContent = t('hPer');
    el('hTank').textContent = t('hTank'); el('hLitres').textContent = t('hLitres');
    el('hTanks').textContent = t('hTanks'); el('hLast').textContent = t('hLast');
    el('hDay').textContent = t('hDay');
    el('ew').textContent = t('ew'); el('el').textContent = t('el');
    el('eper').textContent = t('eper'); el('etank').textContent = t('etank');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.w) el('w').value = fmtInt(w);
    if (!touched.l) el('l').value = fmtInt(l);
    if (!touched.per) el('per').value = fmtInt(per);
    if (!touched.tank) el('tank').value = fmtInt(tank);

    el('vlitres').textContent = fmtInt(c.litres);
    el('vtanks').textContent = fmtInt(c.tanks);
    el('vlast').textContent = fmtInt(c.last);
    el('wholine').textContent = unit(c.litres, t('litres'), t('litres')) + ' · ' + unit(c.tanks, t('tank'), t('tanks'));
    var chip = fmtInt(w) + '×' + fmtInt(l) + ' ' + t('metres') + ' · ' + fmtInt(c.area) + ' ' + t('metre') +
      ' · ' + fmtInt(per) + ' ' + t('litres') + ' · ' + fmtInt(tank) + ' ' + t('litres');
    if (c.tanks > LIM.rowsMax) chip += ' · ' + t('showing') + ' ' + fmtInt(LIM.rowsMax) + ' ' + t('of') + ' ' + fmtInt(c.tanks);
    el('chipline').textContent = chip;
    drawTanks();
    renderTickets();
  }

  function tickets() { return store('saqy_tickets_v1') || []; }
  function saveTickets(list) { store('saqy_tickets_v1', list); }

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
        '<td class="num">' + fmtInt(r.w) + '×' + fmtInt(r.l) + '</td>' +
        '<td class="num">' + fmtInt(r.area) + '</td>' +
        '<td class="num">' + fmtInt(r.per) + '</td>' +
        '<td class="num">' + fmtInt(r.tank) + '</td>' +
        '<td class="num">' + fmtInt(r.litres) + '</td>' +
        '<td class="num">' + fmtInt(r.tanks) + '</td>' +
        '<td class="num">' + fmtInt(r.last) + '</td>' +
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
    var a = readNum('w'), b = readNum('l'), c1 = readNum('per'), d = readNum('tank');
    el('ew').hidden = true; el('el').hidden = true; el('eper').hidden = true; el('etank').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.sideMin && a <= LIM.sideMax)) { el('ew').hidden = false; return; }
    if (!(b >= LIM.sideMin && b <= LIM.sideMax)) { el('el').hidden = false; return; }
    if (!(c1 >= LIM.perMin && c1 <= LIM.perMax)) { el('eper').hidden = false; return; }
    if (!(d >= LIM.tankMin && d <= LIM.tankMax)) { el('etank').hidden = false; return; }
    w = a; l = b; per = c1; tank = d;
    var c = compute();
    var list = tickets();
    var seq = store('saqy_seq_v1') || 0;
    seq += 1;
    store('saqy_seq_v1', seq);
    list.unshift({
      ref: 'SQY-26-' + ('000' + seq).slice(-4), w: w, l: l, area: c.area, per: per, tank: tank,
      litres: c.litres, tanks: c.tanks, last: c.last, day: today()
    });
    saveTickets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var planView = route !== '#/tickets';
    el('planview').hidden = !planView;
    el('tickets').hidden = planView;
    el('navplan').className = planView ? 'on' : '';
    el('navtickets').className = planView ? '' : 'on';
  }

  function wire() {
    function live() {
      var a = readNum('w'), b = readNum('l'), c1 = readNum('per'), d = readNum('tank');
      if (a >= LIM.sideMin && a <= LIM.sideMax) w = a;
      if (b >= LIM.sideMin && b <= LIM.sideMax) l = b;
      if (c1 >= LIM.perMin && c1 <= LIM.perMax) per = c1;
      if (d >= LIM.tankMin && d <= LIM.tankMax) tank = d;
      el('msg').hidden = true;
      render();
    }
    el('w').addEventListener('input', function () { touched.w = true; live(); });
    el('l').addEventListener('input', function () { touched.l = true; live(); });
    el('per').addEventListener('input', function () { touched.per = true; live(); });
    el('tank').addEventListener('input', function () { touched.tank = true; live(); });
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
      store('saqy.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('saqy.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
