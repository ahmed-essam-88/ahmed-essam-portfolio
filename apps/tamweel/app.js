(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'TAMWEEL', sub: 'instalment plan', navPlan: 'Plan', navSheets: 'Sheets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Instalment plan 01203151804', season: 'Sheets TMW-26',
      kicker: 'Instalment plan · sample office',
      h1: 'The bar is what you borrow, the rust is what it costs',
      lead: 'A flat rate takes its share of the amount once for every year you take, and the monthly payment spreads the amount and that share over the months. The bar shows the amount in brass and the interest in rust, to scale, with a tick for every month.',
      sample: 'This is a sample office. The plans and the sheets are demo records kept in this browser only. No loan is made and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lamt: 'Amount (EGP)', lmon: 'Months', lrate: 'Flat annual rate (per cent)',
      go: 'Work out the plan and save a sheet',
      fmonthly: 'Every month (EGP)', finterest: 'Interest (EGP)', ftotal: 'Total paid (EGP)',
      th2: 'Sheets', tempty: 'No sheets yet. Work out a plan and it lands here.',
      hRef: 'Ref', hAmt: 'Amount', hMon: 'Months', hRate: 'Rate', hMonthly: 'Every month', hInterest: 'Interest', hTotal: 'Total paid', hDay: 'Day',
      eamt: 'Enter an amount in whole EGP, from 1000 to 100000.',
      emon: 'Enter a number of months from 3 to 36.',
      erate: 'Enter a flat annual rate from 0 to 30 per cent.',
      saved: 'Sheet saved.', deleted: 'Sheet deleted.',
      fnote: 'Sample office: the plans and the sheets are demo records kept in this browser. No loan is made and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use TAMWEEL (PDF)',
      principal: 'Amount', interest: 'Interest', month: 'month', months: 'months', del: 'Delete', egp: 'EGP'
    },
    ar: {
      brand: 'تمويل', sub: 'خطة تقسيط', navPlan: 'الخطة', navSheets: 'الكشوف', navGuide: 'الدليل', langBtn: 'English',
      strip: 'خطة تقسيط 01203151804', season: 'كشوف TMW-26',
      kicker: 'خطة تقسيط · مكتب تجريبي',
      h1: 'الشريط هو اللي بتاخده، والصدأ هو اللي بيتكلفه',
      lead: 'الفايدة الثابتة بتاخد نسبتها من المبلغ مرة لكل سنة بتاخدها، والقسط الشهري بيوزّع المبلغ والنسبة على الشهور. والشريط بيوري المبلغ بالنحاسي والفايدة بالصدأ، بمقياس، وشرطة لكل شهر.',
      sample: 'ده مكتب تجريبي. الخطط والكشوف سجلات تجريبية محفوظة في المتصفح ده بس. مفيش تمويل بيتم ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lamt: 'المبلغ (جنيه)', lmon: 'الشهور', lrate: 'الفايدة السنوية الثابتة (في المية)',
      go: 'احسب الخطة واحفظ كشف',
      fmonthly: 'كل شهر (جنيه)', finterest: 'الفايدة (جنيه)', ftotal: 'الإجمالي المدفوع (جنيه)',
      th2: 'الكشوف', tempty: 'مفيش كشوف لسه. احسب خطة وهتلاقيها هنا.',
      hRef: 'الرقم', hAmt: 'المبلغ', hMon: 'الشهور', hRate: 'الفايدة', hMonthly: 'كل شهر', hInterest: 'الفايدة', hTotal: 'الإجمالي', hDay: 'اليوم',
      eamt: 'اكتب مبلغ بالجنيه الصحيح، من ١٠٠٠ لـ ١٠٠٠٠٠.',
      emon: 'اكتب عدد شهور من ٣ لـ ٣٦.',
      erate: 'اكتب فايدة سنوية ثابتة من ٠ لـ ٣٠ في المية.',
      saved: 'الكشف اتحفظ.', deleted: 'الكشف اتحذف.',
      fnote: 'مكتب تجريبي: الخطط والكشوف سجلات تجريبية محفوظة في المتصفح ده. مفيش تمويل بيتم ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم تمويل (PDF)',
      principal: 'المبلغ', interest: 'الفايدة', month: 'شهر', months: 'شهور', del: 'حذف', egp: 'جنيه'
    }
  };

  var lang = 'en';
  var amount = 20000, months = 12, rate = 15;
  var touched = { amt: false, mon: false, rate: false };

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
  function monText(n) { return fmtInt(n) + ' ' + (n === 1 ? t('month') : t('months')); }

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

  function compute() { return plan(amount, months, rate); }

  function drawBar() {
    var c = compute();
    var x0 = 16, w = 288, y = 44, h = 34;
    var share = Math.max(0, Math.min(1, c.share));
    var rustW = w * share, brassW = w - rustW;
    var rustX = lang === 'ar' ? x0 : x0 + brassW;
    var brassX = lang === 'ar' ? x0 + rustW : x0;
    var s = '';
    s += '<rect x="' + brassX.toFixed(1) + '" y="' + y + '" width="' + brassW.toFixed(1) + '" height="' + h + '" fill="#C9A227"/>';
    if (share > 0.002) {
      s += '<rect x="' + rustX.toFixed(1) + '" y="' + y + '" width="' + rustW.toFixed(1) + '" height="' + h + '" fill="#B4552D"/>';
    }
    s += '<rect x="' + x0 + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#F3EFE4" stroke-width="1"/>';
    for (var i = 0; i <= months; i++) {
      var mx = x0 + w * i / months;
      var tall = (i === 0 || i === months) ? 10 : 6;
      s += '<line x1="' + mx.toFixed(1) + '" y1="' + (y + h + 4) + '" x2="' + mx.toFixed(1) + '" y2="' + (y + h + 4 + tall) + '" stroke="#9DB5AC" stroke-width="1"/>';
    }
    el('barg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navplan').textContent = t('navPlan');
    el('navsheets').textContent = t('navSheets');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lamt').textContent = t('lamt');
    el('lmon').textContent = t('lmon');
    el('lrate').textContent = t('lrate');
    el('go').textContent = t('go');
    el('fmonthly').textContent = t('fmonthly');
    el('finterest').textContent = t('finterest');
    el('ftotal').textContent = t('ftotal');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hAmt').textContent = t('hAmt');
    el('hMon').textContent = t('hMon'); el('hRate').textContent = t('hRate');
    el('hMonthly').textContent = t('hMonthly'); el('hInterest').textContent = t('hInterest');
    el('hTotal').textContent = t('hTotal'); el('hDay').textContent = t('hDay');
    el('eamt').textContent = t('eamt');
    el('emon').textContent = t('emon');
    el('erate').textContent = t('erate');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.amt) el('amt').value = fmtInt(amount);
    if (!touched.mon) el('mon').value = fmtInt(months);
    if (!touched.rate) el('rate').value = fmtInt(rate);

    el('vmonthly').textContent = fmtInt(c.monthly);
    el('vinterest').textContent = fmtInt(c.interest);
    el('vtotal').textContent = fmtInt(c.total);
    el('chipline').textContent = fmtInt(amount) + ' ' + t('egp') + ' · ' + monText(months) + ' · ' + fmtInt(rate) + '%';
    el('legend').innerHTML = '<span><i style="background:#C9A227"></i>' + t('principal') + '</span>' + (c.share > 0.002 ? '<span><i style="background:#B4552D"></i>' + t('interest') + '</span>' : '');
    drawBar();
    renderSheets();
  }

  function sheets() { return store('tamweel_sheets_v1') || []; }
  function saveSheets(list) { store('tamweel_sheets_v1', list); }

  function renderSheets() {
    var list = sheets();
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
        '<td class="num">' + fmtInt(r.amount) + '</td>' +
        '<td class="num">' + fmtInt(r.months) + '</td>' +
        '<td class="num">' + fmtInt(r.rate) + '%</td>' +
        '<td class="num">' + fmtInt(r.monthly) + '</td>' +
        '<td class="num">' + fmtInt(r.interest) + '</td>' +
        '<td class="num">' + fmtInt(r.total) + '</td>' +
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
    var a = readNum('amt'), m = readNum('mon'), r = readNum('rate');
    el('eamt').hidden = true; el('emon').hidden = true; el('erate').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.amtMin && a <= LIM.amtMax)) { el('eamt').hidden = false; return; }
    if (!(m >= LIM.monMin && m <= LIM.monMax)) { el('emon').hidden = false; return; }
    if (!(r >= LIM.rateMin && r <= LIM.rateMax)) { el('erate').hidden = false; return; }
    amount = a; months = m; rate = r;
    var c = compute();
    var list = sheets();
    var seq = store('tamweel_seq_v1') || 0;
    seq += 1;
    store('tamweel_seq_v1', seq);
    list.unshift({
      ref: 'TMW-26-' + ('000' + seq).slice(-4), amount: amount, months: months, rate: rate,
      monthly: c.monthly, interest: c.interest, total: c.total, day: today()
    });
    saveSheets(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var planView = route !== '#/sheets';
    el('plan').hidden = !planView;
    el('sheets').hidden = planView;
    el('navplan').className = planView ? 'on' : '';
    el('navsheets').className = planView ? '' : 'on';
  }

  function wire() {
    function live() {
      var a = readNum('amt'), m = readNum('mon'), r = readNum('rate');
      if (a >= LIM.amtMin && a <= LIM.amtMax) amount = a;
      if (m >= LIM.monMin && m <= LIM.monMax) months = m;
      if (r >= LIM.rateMin && r <= LIM.rateMax) rate = r;
      el('msg').hidden = true;
      render();
    }
    el('amt').addEventListener('input', function () { touched.amt = true; live(); });
    el('mon').addEventListener('input', function () { touched.mon = true; live(); });
    el('rate').addEventListener('input', function () { touched.rate = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveSheets(sheets().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderSheets();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('tamweel.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('tamweel.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
