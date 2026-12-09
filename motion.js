/* =========================================================
   MOTION LAYER — boot screen controller and scroll reveals.
   No libraries. Fails safe: the page always becomes visible.
   ========================================================= */
(function () {
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var boot = document.getElementById('boot');
  var code = document.getElementById('bootCode');
  var fill = document.getElementById('bootFill');
  var label = document.getElementById('bootLabel');
  var finished = false;
  var t0 = Date.now();

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function finish() {
    if (finished) return;
    finished = true;
    document.body.classList.add('booted');
    if (fill) fill.style.width = '100%';
    if (boot) {
      boot.classList.add('done');
      setTimeout(function () { if (boot.parentNode) boot.remove(); }, 1000);
    }
  }

  var LINES = [
    { t: '$ flutter build apk --release', c: 'pr' },
    { t: '✓ 50 android apps ready', c: 'ok' },
    { t: '✓ 60 web apps live', c: 'ok' },
    { t: '✓ 110 projects in orbit', c: 'ok' }
  ];

  function type() {
    if (!code) { finish(); return; }
    var doneLines = [LINES[0]], i = 1, j = 0;
    function paint(partial) {
      var html = '';
      for (var k = 0; k < doneLines.length; k++) {
        html += '<span class="' + doneLines[k].c + '">' + esc(doneLines[k].t) + '</span>\n';
      }
      if (partial !== null) {
        html += '<span class="' + LINES[i].c + '">' + esc(partial) + '</span><span class="boot-cursor"></span>';
      }
      code.innerHTML = html;
      var total = 0;
      for (var m = 0; m < LINES.length; m++) total += LINES[m].t.length;
      var typed = 0;
      for (var n = 0; n < doneLines.length; n++) typed += doneLines[n].t.length;
      typed += (partial === null ? 0 : partial.length);
      if (fill) fill.style.width = Math.min(100, Math.round((typed / total) * 100)) + '%';
    }
    function tick() {
      var line = LINES[i];
      if (!line) { paint(null); finish(); return; }
      if (j <= line.t.length) {
        paint(line.t.slice(0, j));
        j += 1;
        setTimeout(tick, 11);
      } else {
        doneLines.push(line);
        i += 1; j = 0;
        setTimeout(tick, 90);
      }
    }
    tick();
  }

  // labels follow the site language
  function labelLang() {
    if (!label) return;
    var lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
    label.textContent = label.dataset[lang] || label.textContent;
  }
  labelLang();
  var langBtn = document.getElementById('lang');
  if (langBtn) langBtn.addEventListener('click', function () { setTimeout(labelLang, 0); });

  if (RM) {
    finish();
  } else {
    type();
    // hand over as soon as the page is usable, but never hold the curtain long
    addEventListener('load', function () {
      var wait = Math.max(0, 1000 - (Date.now() - t0));
      setTimeout(finish, wait);
    });
    if (document.readyState === 'complete') setTimeout(finish, 900);
    setTimeout(finish, 2600);
  }
  // absolute failsafe, even if something above throws
  setTimeout(finish, 4200);

  /* ---------- reveal on scroll ---------- */
  var nodes = [].slice.call(document.querySelectorAll('[data-reveal]'));
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window) || RM) {
    nodes.forEach(function (n) { n.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  nodes.forEach(function (n) { io.observe(n); });
  // anything still hidden after a while is shown anyway
  setTimeout(function () { nodes.forEach(function (n) { n.classList.add('in'); }); }, 5000);
})();
