(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'BOSTA', sub: 'parcel postage', navParcel: 'Parcel', navSlips: 'Slips', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Parcel postage 01203151804', season: 'Slips BST-26',
      kicker: 'Parcel postage · sample counter',
      h1: 'The box is weighed, the zone sets the price',
      lead: 'A parcel costs a base plus a rate for every kilo, and the zone it is going to takes its share on top. The weight is what the counter puts on the box, the price is what you pay at the window, and the days are how long it takes to arrive.',
      sample: 'This is a sample counter. The services, the zones and the slips are demo records kept in this browser only. No parcel is sent and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lserv: 'Service', lzone: 'Zone', lkg: 'Weight (kg)',
      go: 'Weigh it and save a slip',
      fprice: 'Price (EGP)', fdays: 'Arrives in', fkg: 'Price a kg (EGP)',
      th2: 'Slips', tempty: 'No slips yet. Weigh a parcel and it lands here.',
      hRef: 'Ref', hServ: 'Service', hZone: 'Zone', hKg: 'Weight', hPrice: 'Price', hDays: 'Arrives in', hPerKg: 'Price a kg', hDay: 'Day',
      ekg: 'Enter a weight in whole kilos, from 1 to 30.',
      saved: 'Slip saved.', deleted: 'Slip deleted.',
      fnote: 'Sample counter: the services, the zones and the slips are demo records kept in this browser. No parcel is sent and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use BOSTA (PDF)',
      sStd: 'Standard', sExp: 'Express', sSame: 'Same day',
      zCairo: 'Cairo', zAlex: 'Alexandria', zUpper: 'Upper Egypt',
      today: 'today', day: 'day', days: 'days', del: 'Delete', kg: 'kg'
    },
    ar: {
      brand: 'بوسطة', sub: 'حساب شحن', navParcel: 'الشنطة', navSlips: 'البوالص', navGuide: 'الدليل', langBtn: 'English',
      strip: 'حساب شحن 01203151804', season: 'بوالص BST-26',
      kicker: 'حساب شحن · شباك تجريبي',
      h1: 'الكرتونة بتتوزن، والمنطقة هي اللي بتحدد السعر',
      lead: 'الشحنة بتتكلف أساسي زائد سعر لكل كيلو، والمنطقة اللي رايحة لها بتاخد نسبتها فوق كده. والوزن هو اللي الشباك بيحطه على الكرتونة، والسعر هو اللي بتدفعه عند الشباك، والأيام هي مدة الوصول.',
      sample: 'ده شباك تجريبي. الخدمات والمناطق والبوالص سجلات تجريبية محفوظة في المتصفح ده بس. مفيش شحنة بتتبعت ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lserv: 'الخدمة', lzone: 'المنطقة', lkg: 'الوزن (كجم)',
      go: 'وزنها واحفظ بوليصة',
      fprice: 'السعر (جنيه)', fdays: 'الوصول', fkg: 'سعر الكيلو (جنيه)',
      th2: 'البوالص', tempty: 'مفيش بوالص لسه. وزن شحنة وهتلاقيها هنا.',
      hRef: 'الرقم', hServ: 'الخدمة', hZone: 'المنطقة', hKg: 'الوزن', hPrice: 'السعر', hDays: 'الوصول', hPerKg: 'سعر الكيلو', hDay: 'اليوم',
      ekg: 'اكتب وزن بالكيلو الصحيح، من ١ لـ ٣٠.',
      saved: 'البوليصة اتحفظت.', deleted: 'البوليصة اتحذفت.',
      fnote: 'شباك تجريبي: الخدمات والمناطق والبوالص سجلات تجريبية محفوظة في المتصفح ده. مفيش شحنة بتتبعت ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم بوسطة (PDF)',
      sStd: 'عادي', sExp: 'سريع', sSame: 'نفس اليوم',
      zCairo: 'القاهرة', zAlex: 'الإسكندرية', zUpper: 'الصعيد',
      today: 'النهاردة', day: 'يوم', days: 'أيام', del: 'حذف', kg: 'كجم'
    }
  };

  var lang = 'en';
  var servId = 'std', zoneId = 'cairo', kg = 5;
  var touched = { kg: false };

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure and every chip label goes through these, so the Arabic view never shows a Latin digit and no figure carries a thousands separator */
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
  function fmt2(cents) { return digits(Math.floor(cents / 100) + '.' + ('0' + (cents % 100)).slice(-2)).replace('.', lang === 'ar' ? '٫' : '.'); }
  function servName(id) {
    if (id === 'exp') return t('sExp');
    if (id === 'same') return t('sSame');
    return t('sStd');
  }
  function zoneName(id) {
    if (id === 'alex') return t('zAlex');
    if (id === 'upper') return t('zUpper');
    return t('zCairo');
  }
  function daysText(d) {
    if (d === 0) return t('today');
    return fmtInt(d) + ' ' + (d === 1 ? t('day') : t('days'));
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

  function compute() { return parcel(servId, zoneId, kg); }

  function drawBox() {
    var c = compute();
    var grow = Math.min(1, kg / LIM.kgMax);
    var w = 88 + grow * 36, h = 56 + grow * 26, d = 28 + grow * 14;
    var cx = 160, top = 140 - h - d;
    var left = cx - w / 2, right = cx + w / 2, base = 140;
    var s = '';
    s += '<polygon points="' + left + ',' + (top + d) + ' ' + cx + ',' + top + ' ' + right + ',' + (top + d) + ' ' + cx + ',' + (top + d * 2) + '" fill="#E3D6BF" stroke="#23201C" stroke-width="1.5"/>';
    s += '<polygon points="' + left + ',' + (top + d) + ' ' + cx + ',' + (top + d * 2) + ' ' + cx + ',' + base + ' ' + left + ',' + (base - d) + '" fill="#D9C9AC" stroke="#23201C" stroke-width="1.5"/>';
    s += '<polygon points="' + right + ',' + (top + d) + ' ' + cx + ',' + (top + d * 2) + ' ' + cx + ',' + base + ' ' + right + ',' + (base - d) + '" fill="#CBB998" stroke="#23201C" stroke-width="1.5"/>';
    s += '<line x1="' + cx + '" y1="' + top + '" x2="' + cx + '" y2="' + (top + d * 2) + '" stroke="#23201C" stroke-width="1.5"/>';
    s += '<line x1="' + (left + 14) + '" y1="' + (top + d + 7) + '" x2="' + (left + 14) + '" y2="' + (base - d + 7) + '" stroke="#1F5673" stroke-width="2" stroke-dasharray="5 4"/>';
    s += '<circle cx="' + (left + 14) + '" cy="' + (base - d + 7) + '" r="3" fill="#1F5673"/>';
    el('boxg').innerHTML = s;
  }

  function render() {
    var c = compute();
    el('stripcontact').textContent = t('strip');
    el('stripseason').innerHTML = '<bdi dir="ltr">' + t('season') + '</bdi>';
    el('brandname').textContent = t('brand');
    el('brandsub').textContent = t('sub');
    el('navparcel').textContent = t('navParcel');
    el('navslips').textContent = t('navSlips');
    el('navguide').textContent = t('navGuide');
    el('lang').textContent = t('langBtn');
    el('kicker').textContent = t('kicker');
    el('h1').textContent = t('h1');
    el('lead').textContent = t('lead');
    el('sample').textContent = t('sample');
    el('lserv').textContent = t('lserv');
    el('lzone').textContent = t('lzone');
    el('lkg').textContent = t('lkg');
    el('go').textContent = t('go');
    el('fprice').textContent = t('fprice');
    el('fdays').textContent = t('fdays');
    el('fkg').textContent = t('fkg');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hServ').textContent = t('hServ');
    el('hZone').textContent = t('hZone'); el('hKg').textContent = t('hKg');
    el('hPrice').textContent = t('hPrice'); el('hDays').textContent = t('hDays');
    el('hPerKg').textContent = t('hPerKg'); el('hDay').textContent = t('hDay');
    el('ekg').textContent = t('ekg');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var s = '';
    for (var i = 0; i < SERVICES.length; i++) {
      var sv = SERVICES[i];
      s += '<button type="button" data-serv="' + sv.id + '" class="' + (servId === sv.id ? 'on' : '') + '">' + servName(sv.id) + ' · ' + fmtInt(sv.base) + '</button>';
    }
    el('servs').innerHTML = s;
    var z = '';
    for (var j = 0; j < ZONES.length; j++) {
      var zn = ZONES[j];
      z += '<button type="button" data-zone="' + zn.id + '" class="' + (zoneId === zn.id ? 'on' : '') + '">' + zoneName(zn.id) + '</button>';
    }
    el('zones').innerHTML = z;

    if (!touched.kg) el('kg').value = fmtInt(kg);

    el('vprice').textContent = fmtInt(c.total);
    el('vdays').textContent = daysText(c.days);
    el('vkg').textContent = fmt2(Math.round(c.perKg * 100));
    el('chipline').textContent = servName(servId) + ' · ' + zoneName(zoneId) + ' · ' + fmtInt(kg) + ' ' + t('kg');
    drawBox();
    renderSlips();
  }

  function slips() { return store('bosta_slips_v1') || []; }
  function saveSlips(list) { store('bosta_slips_v1', list); }

  function renderSlips() {
    var list = slips();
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
        '<td>' + servName(r.serv) + '</td>' +
        '<td>' + zoneName(r.zone) + '</td>' +
        '<td class="num">' + fmtInt(r.kg) + '</td>' +
        '<td class="num">' + fmtInt(r.total) + '</td>' +
        '<td>' + daysText(r.days) + '</td>' +
        '<td class="num">' + fmt2(Math.round(r.perKg * 100)) + '</td>' +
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
    var w = readNum('kg');
    el('ekg').hidden = true; el('msg').hidden = true;
    if (!(w >= LIM.kgMin && w <= LIM.kgMax)) { el('ekg').hidden = false; return; }
    kg = w;
    var c = compute();
    var list = slips();
    var seq = store('bosta_seq_v1') || 0;
    seq += 1;
    store('bosta_seq_v1', seq);
    list.unshift({
      ref: 'BST-26-' + ('000' + seq).slice(-4), serv: servId, zone: zoneId, kg: kg,
      total: c.total, days: c.days, perKg: c.perKg, day: today()
    });
    saveSlips(list);
    showMsg(t('saved'));
    render();
  }

  function go(route) {
    var parcelView = route !== '#/slips';
    el('parcel').hidden = !parcelView;
    el('slips').hidden = parcelView;
    el('navparcel').className = parcelView ? 'on' : '';
    el('navslips').className = parcelView ? '' : 'on';
  }

  function wire() {
    el('servs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-serv]'); if (!b) return;
      servId = b.getAttribute('data-serv');
      el('msg').hidden = true; render();
    });
    el('zones').addEventListener('click', function (e) {
      var b = e.target.closest('[data-zone]'); if (!b) return;
      zoneId = b.getAttribute('data-zone');
      el('msg').hidden = true; render();
    });
    el('kg').addEventListener('input', function () {
      touched.kg = true;
      var w = readNum('kg');
      if (w >= LIM.kgMin && w <= LIM.kgMax) kg = w;
      el('msg').hidden = true;
      render();
    });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveSlips(slips().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderSlips();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('bosta.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('bosta.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
