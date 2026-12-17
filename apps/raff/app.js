(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'RAFF', sub: 'shelf count', navRoute: 'Shelves', navTickets: 'Cases', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Shelf count 01203151804', season: 'Cases RFF-26',
      kicker: 'Shelf count · sample case',
      h1: 'How many shelves fit',
      lead: 'Give the height of the case, the height of a book and the thickness of one board. RAFF works out how many shelves fit, how much of the height they take and how much is left over.',
      sample: 'This is a sample case. The saved cases are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a carpenter on.',
      lheight: 'Case height (cm)', lbook: 'Book height (cm)', lboard: 'Board thickness (cm)',
      go: 'Work out the shelves and save it',
      fshelves: 'Shelves', fused: 'Height used (cm)', fspare: 'Left over (cm)',
      th2: 'Saved cases', tempty: 'No cases yet. Work one out and it lands here.',
      hRef: 'Ref', hHeight: 'Height', hBook: 'Book', hBoard: 'Board', hShelves: 'Shelves', hUsed: 'Used', hSpare: 'Spare', hDay: 'Day',
      eheight: 'Enter a case height from 60 to 300 cm.',
      ebook: 'Enter a book height from 10 to 35 cm.',
      eboard: 'Enter a board thickness from 1 to 5 cm.',
      saved: 'Case saved.', deleted: 'Case deleted.',
      fnote: 'Sample case: the saved cases are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use RAFF (PDF)',
      shelfWord: 'shelves', shelfOne: 'shelf', shelfDual: 'shelves', ofWord: 'of', eachShelf: 'each', cm: 'cm',
      heightWord: 'Height', bookWord: 'book', boardWord: 'board', spareWord: 'spare', del: 'Delete'
    },
    ar: {
      brand: 'رف', sub: 'حساب الأرفف', navRoute: 'الأرفف', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'حساب الأرفف 01203151804', season: 'محفوظات RFF-26',
      kicker: 'حساب الأرفف · دولاب تجريبي',
      h1: 'الدولاب بياخد كام رف',
      lead: 'اكتب ارتفاع الدولاب، وارتفاع الكتاب، وسُمك اللوح. رف بيحسب كام رف يدخل، والارتفاع اللي هياخدوه، والفاضل قد إيه.',
      sample: 'ده دولاب تجريبي. الدواليب المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على نجار.',
      lheight: 'ارتفاع الدولاب (سم)', lbook: 'ارتفاع الكتاب (سم)', lboard: 'سُمك اللوح (سم)',
      go: 'احسب الأرفف واحفظها',
      fshelves: 'عدد الأرفف', fused: 'الارتفاع المستخدم (سم)', fspare: 'الفاضل (سم)',
      th2: 'المحفوظ', tempty: 'مفيش دواليب لسه. احسب واحد وهتلاقيه هنا.',
      hRef: 'الرقم', hHeight: 'الارتفاع', hBook: 'الكتاب', hBoard: 'اللوح', hShelves: 'الأرفف', hUsed: 'المستخدم', hSpare: 'الفاضل', hDay: 'اليوم',
      eheight: 'اكتب ارتفاع دولاب من ٦٠ لـ ٣٠٠ سم.',
      ebook: 'اكتب ارتفاع كتاب من ١٠ لـ ٣٥ سم.',
      eboard: 'اكتب سُمك لوح من ١ لـ ٥ سم.',
      saved: 'الدولاب اتحفظ.', deleted: 'الدولاب اتحذف.',
      fnote: 'دولاب تجريبي: الدواليب المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم رف (PDF)',
      shelfWord: 'أرفف', shelfOne: 'رف', shelfDual: 'رفين', ofWord: 'بـ', eachShelf: 'للرف', cm: 'سم',
      heightWord: 'الارتفاع', bookWord: 'الكتاب', boardWord: 'اللوح', spareWord: 'الفاضل', del: 'حذف'
    }
  };

  var lang = 'en';
  var height = 200, book = 24, board = 2;
  var touched = { height: false, book: false, board: false };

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
  function dayString(o) { return digits(String(o.d)) + ' ' + MONTHS[lang][o.m] + ' ' + digits(String(o.y)); }
  function today() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }; }
  function shelvesText(n) {
    if (lang === 'ar') {
      if (n === 1) return t('shelfOne') + ' واحد';
      if (n === 2) return t('shelfDual');
      if (n <= 10) return fmtInt(n) + ' ' + t('shelfWord');
      return fmtInt(n) + ' ' + t('shelfOne');
    }
    return fmtInt(n) + ' ' + (n === 1 ? t('shelfOne') : t('shelfWord'));
  }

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

  function compute() { return shelf(height, book, board); }

  function drawCase() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320, x0 = 44, x1 = 276, top = 16, bot = 162;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var n = c.shelves, unit = (bot - top) / n;
    var s = '';
    s += '<rect x="' + mx(x0, x1 - x0) + '" y="' + top + '" width="' + (x1 - x0) + '" height="' + (bot - top) + '" fill="none" stroke="#1A1A1A" stroke-width="3"/>';
    var i, k, bw, bh, bx, by;
    for (i = 0; i < n; i++) {
      by = top + (i + 1) * unit;
      s += '<line x1="' + mx(x0, 0) + '" y1="' + by.toFixed(1) + '" x2="' + mx(x1, 0) + '" y2="' + by.toFixed(1) + '" stroke="#B98A5A" stroke-width="' + Math.max(1.5, unit * 0.12).toFixed(1) + '"/>';
      if (unit >= 9) {
        bx = x0 + 6;
        for (k = 0; k < 4; k++) {
          bw = 6 + (k % 3) * 2;
          bh = unit * (0.55 + (k % 2) * 0.1);
          s += '<rect x="' + mx(bx, bw) + '" y="' + (by - bh - 1).toFixed(1) + '" width="' + bw + '" height="' + bh.toFixed(1) + '" fill="' + (k % 2 === 0 ? '#D14B2C' : '#6E7A88') + '"/>';
          bx += bw + 3;
        }
      }
    }
    el('caseg').innerHTML = s;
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
    el('lheight').textContent = t('lheight'); el('lbook').textContent = t('lbook'); el('lboard').textContent = t('lboard');
    el('go').textContent = t('go');
    el('fshelves').textContent = t('fshelves'); el('fused').textContent = t('fused'); el('fspare').textContent = t('fspare');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hHeight').textContent = t('hHeight'); el('hBook').textContent = t('hBook');
    el('hBoard').textContent = t('hBoard'); el('hShelves').textContent = t('hShelves');
    el('hUsed').textContent = t('hUsed'); el('hSpare').textContent = t('hSpare'); el('hDay').textContent = t('hDay');
    el('eheight').textContent = t('eheight'); el('ebook').textContent = t('ebook'); el('eboard').textContent = t('eboard');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.height) el('height').value = fmtInt(height);
    if (!touched.book) el('book').value = fmtInt(book);
    if (!touched.board) el('board').value = fmtInt(board);

    el('vshelves').textContent = fmtInt(c.shelves);
    el('vused').textContent = fmtInt(c.used);
    el('vspare').textContent = fmtInt(c.spare);

    el('wholine').textContent = shelvesText(c.shelves) + ' · ' + fmtInt(c.unit) + ' ' + t('cm') + ' ' + t('eachShelf');
    el('chipline').textContent = t('heightWord') + ' ' + fmtInt(height) + ' ' + t('cm') + ' · ' +
      t('bookWord') + ' ' + fmtInt(book) + ' ' + t('cm') + ' · ' +
      t('boardWord') + ' ' + fmtInt(board) + ' ' + t('cm') + ' · ' +
      (lang === 'ar' ? t('spareWord') + ' ' + fmtInt(c.spare) + ' ' + t('cm') : fmtInt(c.spare) + ' ' + t('cm') + ' ' + t('spareWord'));

    drawCase();
    renderCases();
  }

  function cases() { return store('raff_cases_v1') || []; }
  function saveCases(list) { store('raff_cases_v1', list); }

  function renderCases() {
    var list = cases();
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
        '<td>' + fmtInt(r.height) + '</td>' +
        '<td>' + fmtInt(r.book) + '</td>' +
        '<td>' + fmtInt(r.board) + '</td>' +
        '<td>' + fmtInt(r.shelves) + '</td>' +
        '<td>' + fmtInt(r.used) + '</td>' +
        '<td>' + fmtInt(r.spare) + '</td>' +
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
    var a = readNum('height'), b = readNum('book'), c1 = readNum('board');
    el('eheight').hidden = true; el('ebook').hidden = true; el('eboard').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.heightMin && a <= LIM.heightMax)) { el('eheight').hidden = false; return; }
    if (!(b >= LIM.bookMin && b <= LIM.bookMax)) { el('ebook').hidden = false; return; }
    if (!(c1 >= LIM.boardMin && c1 <= LIM.boardMax)) { el('eboard').hidden = false; return; }
    height = a; book = b; board = c1;
    var c = compute();
    var list = cases();
    var seq = store('raff_seq_v1') || 0;
    seq += 1;
    store('raff_seq_v1', seq);
    list.unshift({
      ref: 'RFF-26-' + ('000' + seq).slice(-4), height: height, book: book, board: board,
      shelves: c.shelves, used: c.used, spare: c.spare, day: today()
    });
    saveCases(list);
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
    var a = readNum('height'), b = readNum('book'), c1 = readNum('board');
    if (a >= LIM.heightMin && a <= LIM.heightMax) height = a;
    if (b >= LIM.bookMin && b <= LIM.bookMax) book = b;
    if (c1 >= LIM.boardMin && c1 <= LIM.boardMax) board = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('height').addEventListener('input', function () { touched.height = true; live(); });
    el('book').addEventListener('input', function () { touched.book = true; live(); });
    el('board').addEventListener('input', function () { touched.board = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveCases(cases().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderCases();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('raff.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('raff.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
