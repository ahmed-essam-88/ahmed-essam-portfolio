(function () {
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;

  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  };

  var T = {
    en: {
      brand: 'MASHGHA', sub: 'embroidery workshop', navBench: 'Hoop', navTickets: 'Tickets', navGuide: 'Guide', langBtn: 'العربية',
      strip: 'Embroidery 01203151804', season: 'Tickets EMB-26',
      kicker: 'Embroidery workshop · sample studio',
      h1: 'The motif grows with the square of its width',
      lead: 'A motif is quoted in stitches at a ten centimetre width, and a hoop twice that wide needs four times the stitches, because the thread has to fill the area. The machine lays seven hundred stitches a minute, so the minutes are the stitches over seven hundred, rounded up to the whole minute. The price is the stitches in whole hundreds, rounded up, at the rate of the first thread, plus twenty pounds for every colour after the first.',
      sample: 'This is a sample studio. The motifs, the threads and the job tickets are demo records kept in this browser only. Nothing is stitched and nothing is charged. 01203151804 is a contact number, not a number to transfer to.',
      lmotif: 'Motif', lwid: 'Width (cm)', lthreads: 'Threads',
      go: 'Stitch it and save a ticket',
      fst: 'Stitches', fmins: 'Stitching time (min)', fprice: 'Price (EGP)',
      th2: 'Tickets', tempty: 'No tickets yet. Stitch a motif on the Hoop and it lands here.',
      hRef: 'Ref', hMotif: 'Motif', hWid: 'Width', hSt: 'Stitches', hCol: 'Threads', hMin: 'Min', hPrice: 'Price (EGP)', hDay: 'Day',
      ewid: 'Enter a width in whole centimetres, from 5 to 30.',
      saved: 'Ticket saved.', deleted: 'Ticket deleted.',
      fnote: 'Sample studio: the motifs, the threads and the job tickets are demo records kept in this browser. Nothing is stitched and nothing is charged, and 01203151804 is a contact number only.',
      fguide: 'How to use MASHGHA (PDF)',
      mLeaf: 'Leaf', mStar: 'Star', mBorder: 'Border',
      tRed: 'Red', tIndigo: 'Indigo', tGold: 'Gold', del: 'Delete', cm: 'cm', colours: 'threads', oneThread: 'one thread'
    },
    ar: {
      brand: 'مشغل', sub: 'مشغل تطريز', navBench: 'الطارة', navTickets: 'التذاكر', navGuide: 'الدليل', langBtn: 'English',
      strip: 'مشغل تطريز 01203151804', season: 'تذاكر EMB-26',
      kicker: 'مشغل تطريز · ورشة تجريبية',
      h1: 'الموتيف بيكبر بمربع عرضه',
      lead: 'الموتيف بيتحسب بالغرز على عرض عشرة سنتيمتر، والطارة اللي عرضها الضعف محتاجة أربع أضعاف الغرز، لأن الخيط بيملا المساحة. والماكينة بتحط سبعمية غرزة في الدقيقة، فالدقايق هي الغرز على سبعمية مقرّبة لفوق للدقيقة الكاملة. والسعر هو الغرز بالميات مقرّبة لفوق بسعر أول خيط، وزائد عشرين جنيه لكل لون بعد الأول.',
      sample: 'ده مشغل تجريبي. الموتيفات والخيوط وتذاكر الشغل سجلات تجريبية محفوظة في المتصفح ده بس. مفيش حاجة بتتطرّز ولا فلوس بتتحصل. 01203151804 رقم للتواصل بس، مش رقم للتحويل.',
      lmotif: 'الموتيف', lwid: 'العرض (سم)', lthreads: 'الخيوط',
      go: 'طرّز واحفظ التذكرة',
      fst: 'عدد الغرز', fmins: 'وقت التطريز (دقيقة)', fprice: 'السعر (جنيه)',
      th2: 'التذاكر', tempty: 'مفيش تذاكر لسه. طرّز موتيف من الطارة وهتلاقيها هنا.',
      hRef: 'الرقم', hMotif: 'الموتيف', hWid: 'العرض', hSt: 'الغرز', hCol: 'الخيوط', hMin: 'الدقايق', hPrice: 'السعر (جنيه)', hDay: 'اليوم',
      ewid: 'اكتب عرض بالسنتيمتر الصحيح، من ٥ لـ ٣٠.',
      saved: 'التذكرة اتحفظت.', deleted: 'التذكرة اتحذفت.',
      fnote: 'مشغل تجريبي: الموتيفات والخيوط وتذاكر الشغل سجلات تجريبية محفوظة في المتصفح ده. مفيش حاجة بتتطرّز ولا فلوس بتتحصل، و01203151804 رقم للتواصل بس.',
      fguide: 'إزاي تستخدم مشغل (PDF)',
      mLeaf: 'ورقة', mStar: 'نجمة', mBorder: 'شريط',
      tRed: 'أحمر', tIndigo: 'كحلي', tGold: 'ذهبي', del: 'حذف', cm: 'سم', colours: 'خيوط', oneThread: 'خيط واحد'
    }
  };

  var lang = 'en';
  var motif = 'leaf', width = 10, colours = ['red'];

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function el(id) { return document.getElementById(id); }

  /* Arabic digit and unit pass: every figure and every chip label goes through fmt(), so the Arabic view never shows a Latin digit and no figure ever carries a thousands separator */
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
  function motifName(id) {
    if (id === 'leaf') return t('mLeaf');
    if (id === 'star') return t('mStar');
    return t('mBorder');
  }
  function threadName(id) {
    if (id === 'red') return t('tRed');
    if (id === 'indigo') return t('tIndigo');
    return t('tGold');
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

  function compute() { return jobFor(motif, width, colours); }

  function inside(dx, dy, rr) {
    var rad = Math.sqrt(dx * dx + dy * dy);
    if (rad > rr) return false;
    if (motif === 'leaf') {
      var half = rr * 0.62 * (1 - Math.pow(Math.abs(dy) / (rr * 0.95), 1.8));
      return Math.abs(dx) <= half;
    }
    if (motif === 'star') {
      var ang = Math.atan2(dy, dx);
      var t = Math.abs(Math.cos(2.5 * ang));
      return rad <= rr * (0.34 + 0.62 * Math.pow(t, 1.5));
    }
    return rad >= rr * 0.62;
  }

  function drawHoop() {
    var r = 58 + ((width - LIM.wMin) / (LIM.wMax - LIM.wMin)) * 34;
    el('hoop').setAttribute('r', r + 6);
    el('cloth').setAttribute('r', r);
    var c = compute();
    var n = Math.min(150, Math.max(12, Math.round(c.stitches / 80)));
    var cols = Math.ceil(Math.sqrt(n));
    var span = r * 1.5;
    var step = span / cols;
    var hex = threadById(colours[0]).hex;
    var s = '';
    var placed = 0;
    for (var row = 0; row < cols && placed < n; row++) {
      for (var col = 0; col < cols && placed < n; col++) {
        var x = 160 - span / 2 + step / 2 + col * step;
        var y = 100 - span / 2 + step / 2 + row * step;
        var dx = x - 160, dy = y - 100;
        if (!inside(dx, dy, r * 0.9)) continue;
        var k = Math.max(2.4, step * 0.28);
        s += '<path d="M' + (x - k) + ' ' + (y - k) + 'L' + (x + k) + ' ' + (y + k) + 'M' + (x + k) + ' ' + (y - k) + 'L' + (x - k) + ' ' + (y + k) + '" stroke="' + hex + '" stroke-width="1.7" stroke-linecap="round"/>';
        placed++;
      }
    }
    el('stitchg').innerHTML = s;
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
    el('lmotif').textContent = t('lmotif');
    el('lwid').textContent = t('lwid');
    el('lthreads').textContent = t('lthreads');
    el('go').textContent = t('go');
    el('fst').textContent = t('fst');
    el('fmins').textContent = t('fmins');
    el('fprice').textContent = t('fprice');
    el('th2').textContent = t('th2');
    el('tempty').textContent = t('tempty');
    el('hRef').textContent = t('hRef'); el('hMotif').textContent = t('hMotif');
    el('hWid').textContent = t('hWid'); el('hSt').textContent = t('hSt');
    el('hCol').textContent = t('hCol'); el('hMin').textContent = t('hMin');
    el('hPrice').textContent = t('hPrice'); el('hDay').textContent = t('hDay');
    el('ewid').textContent = t('ewid');
    el('fnote').textContent = t('fnote');
    el('fguide').textContent = t('fguide');

    var mb = '';
    for (var i = 0; i < MOTIFS.length; i++) {
      mb += '<button type="button" data-motif="' + MOTIFS[i].id + '" class="' + (motif === MOTIFS[i].id ? 'on' : '') + '">' + motifName(MOTIFS[i].id) + '</button>';
    }
    el('motifs').innerHTML = mb;

    var tb = '';
    for (var j = 0; j < THREADS.length; j++) {
      var on = colours.indexOf(THREADS[j].id) >= 0;
      tb += '<button type="button" data-thread="' + THREADS[j].id + '" class="' + (on ? 'on' : '') + '"><span class="sw" style="background:' + THREADS[j].hex + '"></span>' + threadName(THREADS[j].id) + '</button>';
    }
    el('threads').innerHTML = tb;

    el('chipmat').textContent = motifName(motif) + ' · ' + fmt(width) + ' ' + t('cm') + ' · ' + (colours.length === 1 ? t('oneThread') : fmt(colours.length) + ' ' + t('colours'));
    el('vst').textContent = fmt(c.stitches);
    el('vmins').textContent = fmt(c.mins);
    el('vprice').textContent = fmt(c.price);
    drawHoop();
    renderTickets();
  }

  function tickets() { return store('mashgha_tickets_v1') || []; }
  function saveTickets(list) { store('mashgha_tickets_v1', list); }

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
      var names = [];
      for (var j = 0; j < r.colours.length; j++) names.push(threadName(r.colours[j]));
      s += '<tr>' +
        '<td class="num"><bdi dir="ltr">' + r.ref + '</bdi></td>' +
        '<td>' + motifName(r.motif) + '</td>' +
        '<td class="num">' + fmt(r.width) + ' ' + t('cm') + '</td>' +
        '<td class="num">' + fmt(r.stitches) + '</td>' +
        '<td>' + names.join(' · ') + '</td>' +
        '<td class="num">' + fmt(r.mins) + '</td>' +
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
    var w = readNum('wid');
    el('ewid').hidden = true; el('msg').hidden = true;
    if (!(w >= LIM.wMin && w <= LIM.wMax)) { el('ewid').hidden = false; return; }
    width = w;
    var c = compute();
    var list = tickets();
    var seq = store('mashgha_seq_v1') || 0;
    seq += 1;
    store('mashgha_seq_v1', seq);
    list.unshift({
      ref: 'EMB-26-' + ('000' + seq).slice(-4), motif: motif, width: width,
      stitches: c.stitches, colours: colours.slice(), mins: c.mins, price: c.price, day: today()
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
    el('motifs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-motif]'); if (!b) return;
      motif = b.getAttribute('data-motif'); el('msg').hidden = true; render();
    });
    el('threads').addEventListener('click', function (e) {
      var b = e.target.closest('[data-thread]'); if (!b) return;
      var id = b.getAttribute('data-thread');
      var at = colours.indexOf(id);
      if (at >= 0) {
        if (colours.length === 1) return;
        colours.splice(at, 1);
      } else {
        colours.push(id);
      }
      el('msg').hidden = true; render();
    });
    el('wid').addEventListener('input', function () {
      var w = readNum('wid');
      if (w >= LIM.wMin && w <= LIM.wMax) width = w;
      el('msg').hidden = true;
      render();
    });
    el('go').addEventListener('click', attempt);
    el('tbody').addEventListener('click', function (e) {
      var b = e.target.closest('[data-del]'); if (!b) return;
      var ref = b.getAttribute('data-del');
      saveTickets(tickets().filter(function (r) { return r.ref !== ref; }));
      showMsg(t('deleted'));
      renderTickets();
    });
    el('lang').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('mashgha.lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      render();
    });
    window.addEventListener('hashchange', function () { go(location.hash); });
  }

  var savedLang = store('mashgha.lang');
  if (savedLang === 'ar' || savedLang === 'en') lang = savedLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  wire();
  render();
  go(location.hash);
})();
