(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'ITAR', sub: 'frame cut', navRoute: 'Frame', navTickets: 'Frames', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Frame cut 01203151804', season: 'Frames ITR-26',
      kicker: 'Frame cut · sample picture',
      h1: 'What the frame measures',
      lead: 'Give the width and height of the picture and the width of the mat you want around it. ITAR works out the outside of the frame in both directions and how much moulding goes round it, and draws the picture inside its mat.',
      sample: 'This is a sample picture. The saved frames are demo records kept in this browser only. Nothing is sent anywhere. 01203151804 is a contact number, not a number to call a framer on.',
      limgw: 'Picture width (cm)', limgh: 'Picture height (cm)', lmat: 'Mat around it (cm)',
      go: 'Work out the frame and save it',
      foutw: 'Frame outside (cm wide)', fouth: 'Frame outside (cm tall)', fmould: 'Moulding round it (cm)',
      th2: 'Saved frames', tempty: 'No frames yet. Work one out and it lands here.',
      hRef: 'Ref', hImgW: 'Width', hImgH: 'Height', hMat: 'Mat', hOutW: 'Outside W', hOutH: 'Outside H', hMould: 'Moulding', hDay: 'Day',
      eimgw: 'Enter a picture width from 5 to 100 cm.',
      eimgh: 'Enter a picture height from 5 to 100 cm.',
      emat: 'Enter a mat from 0 to 15 cm.',
      saved: 'Frame saved.', deleted: 'Frame deleted.',
      fnote: 'Sample picture: the saved frames are demo records kept in this browser. Nothing is sent, and 01203151804 is a contact number only.',
      fguide: 'How to use ITAR (PDF)',
      byWord: 'by', matWord: 'mat', cm: 'cm', pictureWord: 'Picture', matLabel: 'mat', outsideWord: 'outside', mouldWord: 'moulding', del: 'Delete'
    },
    ar: {
      brand: 'إطار', sub: 'قص البرواز', navRoute: 'الإطار', navTickets: 'المحفوظ', navGuide: 'الدليل', langBtn: 'English',
      strip: 'قص البرواز 01203151804', season: 'محفوظات ITR-26',
      kicker: 'قص البرواز · صورة تجريبية',
      h1: 'البرواز مقاسه قد إيه',
      lead: 'اكتب عرض الصورة وارتفاعها، وعرض البرواز اللي عايزه حواليها. إطار بيحسب البرواز من برة في الاتجاهين، وقد إيه خشب هيلف حواليه، وبيرسم الصورة جوّه بروازها.',
      sample: 'دي صورة تجريبية. البراويز المحفوظة سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتبعت لأي مكان. 01203151804 رقم للتواصل بس، مش رقم تتصل بيه على بروازي.',
      limgw: 'عرض الصورة (سم)', limgh: 'ارتفاع الصورة (سم)', lmat: 'البرواز حواليها (سم)',
      go: 'احسب البرواز واحفظه',
      foutw: 'البرواز من برة (سم عرض)', fouth: 'البرواز من برة (سم طول)', fmould: 'الخشب اللي هيلف (سم)',
      th2: 'المحفوظ', tempty: 'مفيش براويز لسه. احسب واحد وهتلاقيه هنا.',
      hRef: 'الرقم', hImgW: 'العرض', hImgH: 'الطول', hMat: 'البرواز', hOutW: 'العرض من برة', hOutH: 'الطول من برة', hMould: 'الخشب', hDay: 'اليوم',
      eimgw: 'اكتب عرض صورة من ٥ لـ ١٠٠ سم.',
      eimgh: 'اكتب ارتفاع صورة من ٥ لـ ١٠٠ سم.',
      emat: 'اكتب برواز من ٠ لـ ١٥ سم.',
      saved: 'البرواز اتحفظ.', deleted: 'البرواز اتحذف.',
      fnote: 'صورة تجريبية: البراويز المحفوظة سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتبعت، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم إطار (PDF)',
      byWord: 'في', matWord: 'برواز', cm: 'سم', pictureWord: 'الصورة', matLabel: 'البرواز', outsideWord: 'من برة', mouldWord: 'الخشب', del: 'حذف'
    }
  };

  var lang = 'en';
  var imgW = 30, imgH = 40, mat = 5;
  var touched = { imgw: false, imgh: false, mat: false };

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

  function compute() { return frame(imgW, imgH, mat); }

  function drawFrame() {
    var c = compute();
    var rtl = lang === 'ar';
    var W = 320;
    function mx(x, w) { return rtl ? W - (x + w) : x; }
    var maxW = 250, maxH = 130;
    var sc = Math.min(maxW / c.outerW, maxH / c.outerH);
    var ow = c.outerW * sc, oh = c.outerH * sc;
    var ox = (W - ow) / 2, oy = (170 - oh) / 2;
    var mw = mat * sc;
    var s = '';
    s += '<rect x="' + mx(ox, ow).toFixed(1) + '" y="' + oy.toFixed(1) + '" width="' + ow.toFixed(1) + '" height="' + oh.toFixed(1) + '" fill="#3B3730" stroke="#C98A5B" stroke-width="2"/>';
    s += '<rect x="' + mx(ox + mw, ow - 2 * mw).toFixed(1) + '" y="' + (oy + mw).toFixed(1) + '" width="' + (ow - 2 * mw).toFixed(1) + '" height="' + (oh - 2 * mw).toFixed(1) + '" fill="#EDEFE6"/>';
    s += '<rect x="' + mx(ox + 2 * mw, ow - 4 * mw).toFixed(1) + '" y="' + (oy + 2 * mw).toFixed(1) + '" width="' + (ow - 4 * mw).toFixed(1) + '" height="' + (oh - 4 * mw).toFixed(1) + '" fill="#8FA37A"/>';
    el('frameg').innerHTML = s;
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
    el('limgw').textContent = t('limgw'); el('limgh').textContent = t('limgh'); el('lmat').textContent = t('lmat');
    el('go').textContent = t('go');
    el('foutw').textContent = t('foutw'); el('fouth').textContent = t('fouth'); el('fmould').textContent = t('fmould');
    el('th2').textContent = t('th2'); el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hImgW').textContent = t('hImgW'); el('hImgH').textContent = t('hImgH');
    el('hMat').textContent = t('hMat'); el('hOutW').textContent = t('hOutW'); el('hOutH').textContent = t('hOutH');
    el('hMould').textContent = t('hMould'); el('hDay').textContent = t('hDay');
    el('eimgw').textContent = t('eimgw'); el('eimgh').textContent = t('eimgh'); el('emat').textContent = t('emat');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    if (!touched.imgw) el('imgw').value = fmtInt(imgW);
    if (!touched.imgh) el('imgh').value = fmtInt(imgH);
    if (!touched.mat) el('mat').value = fmtInt(mat);

    el('voutw').textContent = fmtInt(c.outerW);
    el('vouth').textContent = fmtInt(c.outerH);
    el('vmould').textContent = fmtInt(c.moulding);

    el('wholine').textContent = t('pictureWord') + ' ' + fmtInt(imgW) + ' ' + t('byWord') + ' ' + fmtInt(imgH) + ' ' + t('cm') + ' · ' + t('matWord') + ' ' + fmtInt(mat) + ' ' + t('cm');
    el('chipline').textContent = t('outsideWord') + ' ' + fmtInt(c.outerW) + ' × ' + fmtInt(c.outerH) + ' ' + t('cm') + ' · ' +
      t('mouldWord') + ' ' + fmtInt(c.moulding) + ' ' + t('cm');

    drawFrame();
    renderFrames();
  }

  function frames() { return store('itar_frames_v1') || []; }
  function saveFrames(list) { store('itar_frames_v1', list); }

  function renderFrames() {
    var list = frames();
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
        '<td>' + fmtInt(r.imgW) + '</td>' +
        '<td>' + fmtInt(r.imgH) + '</td>' +
        '<td>' + fmtInt(r.mat) + '</td>' +
        '<td>' + fmtInt(r.outerW) + '</td>' +
        '<td>' + fmtInt(r.outerH) + '</td>' +
        '<td>' + fmtInt(r.moulding) + '</td>' +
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
    var a = readNum('imgw'), b = readNum('imgh'), c1 = readNum('mat');
    el('eimgw').hidden = true; el('eimgh').hidden = true; el('emat').hidden = true; el('msg').hidden = true;
    if (!(a >= LIM.imgMin && a <= LIM.imgMax)) { el('eimgw').hidden = false; return; }
    if (!(b >= LIM.imgMin && b <= LIM.imgMax)) { el('eimgh').hidden = false; return; }
    if (!(c1 >= LIM.matMin && c1 <= LIM.matMax)) { el('emat').hidden = false; return; }
    imgW = a; imgH = b; mat = c1;
    var c = compute();
    var list = frames();
    var seq = store('itar_seq_v1') || 0;
    seq += 1;
    store('itar_seq_v1', seq);
    list.unshift({
      ref: 'ITR-26-' + ('000' + seq).slice(-4), imgW: imgW, imgH: imgH, mat: mat,
      outerW: c.outerW, outerH: c.outerH, moulding: c.moulding, day: today()
    });
    saveFrames(list);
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
    var a = readNum('imgw'), b = readNum('imgh'), c1 = readNum('mat');
    if (a >= LIM.imgMin && a <= LIM.imgMax) imgW = a;
    if (b >= LIM.imgMin && b <= LIM.imgMax) imgH = b;
    if (c1 >= LIM.matMin && c1 <= LIM.matMax) mat = c1;
    el('msg').hidden = true;
    render();
  }

  function wire() {
    el('imgw').addEventListener('input', function () { touched.imgw = true; live(); });
    el('imgh').addEventListener('input', function () { touched.imgh = true; live(); });
    el('mat').addEventListener('input', function () { touched.mat = true; live(); });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveFrames(frames().filter(function (x) { return x.ref !== ref; }));
      showMsg(t('deleted'));
      renderFrames();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('itar.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('itar.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
