/* HELIX 3 — ORBIT
   The 40 projects as a draggable 3D constellation around the portrait.
   Plain canvas 2D with hand-rolled 3D math: no libraries, ~40 nodes, cheap on phones. */
(function () {
  var cv = document.getElementById('orbit');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HOVER = matchMedia('(hover:hover)').matches;
  var small = innerWidth < 760;

  /* ---------- data ---------- */
  var webList = [], appList = [];
  if (typeof platforms !== 'undefined') webList = webList.concat(platforms.map(function (p) { return { name: p[0], id: p[1], kind: 'web' }; }));
  if (typeof labs !== 'undefined') webList = webList.concat(labs.map(function (p) { return { name: p[0], id: p[1], kind: 'web' }; }));
  if (typeof apps !== 'undefined') appList = apps.map(function (p) { return { name: p[0], id: p[1], kind: 'app' }; });

  var nodes = [];
  function sphere(list, radius, offset) {
    var n = list.length, ga = Math.PI * (3 - Math.sqrt(5));
    list.forEach(function (item, i) {
      var y = 1 - (i / (n - 1 || 1)) * 2;
      var r = Math.sqrt(Math.max(0, 1 - y * y));
      var th = ga * i + offset;
      nodes.push({
        name: item.name, id: item.id, kind: item.kind,
        x: Math.cos(th) * r * radius,
        y: y * radius * 0.82,
        z: Math.sin(th) * r * radius,
        sx: 0, sy: 0, sz: 0, sc: 1, lit: 0
      });
    });
  }
  sphere(webList, 1.0, 0.4);
  sphere(appList, 1.62, 1.9);
  if (!nodes.length) cv.style.display = 'none';

  /* each node linked to its two closest neighbours, computed once */
  var pairs = [];
  for (var a1 = 0; a1 < nodes.length; a1++) {
    var best = [], na = nodes[a1];
    for (var b1 = 0; b1 < nodes.length; b1++) {
      if (a1 === b1) continue;
      var nb = nodes[b1];
      var d2 = (na.x - nb.x) * (na.x - nb.x) + (na.y - nb.y) * (na.y - nb.y) + (na.z - nb.z) * (na.z - nb.z);
      best.push([d2, b1]);
    }
    best.sort(function (p, q) { return p[0] - q[0]; });
    for (var e1 = 0; e1 < 2 && e1 < best.length; e1++) {
      if (best[e1][1] > a1) pairs.push([a1, best[e1][1]]);
    }
  }

  /* ---------- state ---------- */
  var rx = -0.28, ry = 0.4, vx = 0, vy = 0;
  var drag = false, lastX = 0, lastY = 0, moved = 0, px = 0, py = 0, hovered = null;
  var w = 0, h = 0, dpr = 1, cx = 0, cy = 0, unit = 200, focal = 3.1;

  function size() {
    var r = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 2);
    w = Math.max(1, Math.round(r.width));
    h = Math.max(1, Math.round(r.height));
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = w / 2; cy = h / 2;
    unit = Math.min(w, h) * (small ? 0.29 : 0.30);
  }
  size();
  addEventListener('resize', function () { small = innerWidth < 760; size(); }, { passive: true });

  /* ---------- drag ---------- */
  function down(e) {
    drag = true; moved = 0;
    lastX = e.clientX; lastY = e.clientY;
    cv.setPointerCapture && e.pointerId != null && cv.setPointerCapture(e.pointerId);
    cv.classList.add('grabbing');
  }
  function move(e) {
    px = e.clientX; py = e.clientY;
    if (drag) {
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      ry += dx * 0.006;
      rx += dy * 0.005;
      rx = Math.max(-1.15, Math.min(1.15, rx));
      vy = dx * 0.006; vx = dy * 0.005;
    } else {
      var r = cv.getBoundingClientRect();
      hovered = pick(e.clientX - r.left, e.clientY - r.top);
      cv.style.cursor = hovered ? 'pointer' : 'grab';
      setLabel(hovered ? hovered.name : '');
    }
  }
  function up() {
    drag = false;
    cv.classList.remove('grabbing');
    if (moved < 6 && hovered) { go(hovered); }
  }
  cv.addEventListener('pointerdown', down);
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerup', up);
  cv.addEventListener('pointerleave', function () { hovered = null; setLabel(''); });
  cv.addEventListener('click', function () { if (hovered && moved < 6) go(hovered); });

  var lab = document.getElementById('orbitLabel');
  function setLabel(t) {
    if (!lab) return;
    lab.textContent = t;
    lab.classList.toggle('on', !!t);
  }
  function go(n) {
    var el = document.getElementById(n.id);
    if (!el) return;
    el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' });
    el.classList.add('flash');
    setTimeout(function () { el.classList.remove('flash'); }, 1600);
  }

  /* ---------- math ---------- */
  function project(n) {
    var cy1 = Math.cos(ry), sy1 = Math.sin(ry);
    var x1 = n.x * cy1 - n.z * sy1;
    var z1 = n.x * sy1 + n.z * cy1;
    var cx1 = Math.cos(rx), sx1 = Math.sin(rx);
    var y1 = n.y * cx1 - z1 * sx1;
    var z2 = n.y * sx1 + z1 * cx1;
    var d = focal + z2 * 0.55;
    var k = focal / Math.max(0.35, d);
    n.sx = cx + x1 * unit * k;
    n.sy = cy + y1 * unit * k;
    n.sz = z2;
    n.sc = k;
  }
  function pick(x, y) {
    var best = null, bd = 26 * 26;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i], dx = n.sx - x, dy = n.sy - y, d = dx * dx + dy * dy;
      if (d < bd && n.sz > -0.9) { bd = d; best = n; }
    }
    return best;
  }

  var WEB = [65, 230, 208], APP = [150, 128, 255];
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')'; }

  function ring(radius, tilt, alpha) {
    ctx.beginPath();
    for (var i = 0; i <= 72; i++) {
      var a = (i / 72) * Math.PI * 2;
      var x = Math.cos(a) * radius, z = Math.sin(a) * radius, y = Math.sin(a * 2) * tilt;
      var cy1 = Math.cos(ry), sy1 = Math.sin(ry);
      var x1 = x * cy1 - z * sy1, z1 = x * sy1 + z * cy1;
      var cx1 = Math.cos(rx), sx1 = Math.sin(rx);
      var y1 = y * cx1 - z1 * sx1, z2 = y * sx1 + z1 * cx1;
      var k = focal / Math.max(0.35, focal + z2 * 0.55);
      var sx = cx + x1 * unit * k, sy2 = cy + y1 * unit * k;
      i ? ctx.lineTo(sx, sy2) : ctx.moveTo(sx, sy2);
    }
    ctx.strokeStyle = 'rgba(120,200,255,' + alpha + ')';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  function draw() {
    if (!nodes.length) return;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';

    ring(1.0, 0.0, 0.13);
    ring(1.62, 0.0, 0.09);

    nodes.forEach(project);
    nodes.sort(function (a, b) { return a.sz - b.sz; });

    /* links from the portrait out to each project */
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var near = hovered === n;
      var fade = Math.max(0, Math.min(1, (n.sz + 1.4) / 2.6));
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(n.sx, n.sy);
      ctx.strokeStyle = rgba(n.kind === 'web' ? WEB : APP, (near ? 0.55 : 0.07 + fade * 0.13));
      ctx.lineWidth = near ? 1.4 : 0.7;
      ctx.stroke();
    }

    /* constellation: nearest neighbours, a star map rather than a wheel */
    for (var s1 = 0; s1 < pairs.length; s1++) {
      var pa = pairs[s1][0], pb = pairs[s1][1];
      var depth = Math.max(0, Math.min(1, (Math.min(pa.sz, pb.sz) + 1.4) / 2.6));
      ctx.beginPath();
      ctx.moveTo(pa.sx, pa.sy);
      ctx.lineTo(pb.sx, pb.sy);
      ctx.strokeStyle = 'rgba(150,190,255,' + (0.05 + depth * 0.10).toFixed(3) + ')';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }

    /* nodes */
    for (var j = 0; j < nodes.length; j++) {
      var m = nodes[j], col = m.kind === 'web' ? WEB : APP;
      var near2 = hovered === m;
      var a = Math.max(0.12, Math.min(1, (m.sz + 1.5) / 2.6));
      var rr = (near2 ? 6.4 : 3.3) * m.sc * (small ? 1.08 : 1);
      ctx.beginPath();
      ctx.arc(m.sx, m.sy, rr * 3.1, 0, 6.2832);
      ctx.fillStyle = rgba(col, 0.16 * a);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(m.sx, m.sy, rr, 0, 6.2832);
      ctx.fillStyle = rgba(col, (near2 ? 1 : 0.7) * a + 0.2);
      ctx.fill();
    }

    /* labels for the front half */
    ctx.globalCompositeOperation = 'source-over';
    ctx.textAlign = 'center';
    var fs = small ? 8.5 : 10;
    ctx.font = '600 ' + fs + 'px "Space Grotesk",system-ui,sans-serif';
    var shown = 0;
    for (var k = nodes.length - 1; k >= 0 && shown < (small ? 9 : 15); k--) {
      var q = nodes[k];
      if (q.sz < -0.35 && hovered !== q) continue;
      var al = hovered === q ? 1 : Math.max(0, Math.min(0.72, (q.sz + 0.35) / 1.5));
      if (al <= 0.02) continue;
      ctx.fillStyle = hovered === q ? '#fff' : 'rgba(214,229,255,' + al.toFixed(2) + ')';
      ctx.fillText(q.name, q.sx, q.sy - 9 * q.sc);
      shown++;
    }
    if (hovered) {
      ctx.font = '700 ' + (fs + 1) + 'px "Space Grotesk",system-ui,sans-serif';
      ctx.fillStyle = '#fff';
      ctx.fillText(hovered.name, hovered.sx, hovered.sy - 12 * hovered.sc);
    }
  }

  /* ---------- loop ---------- */
  var running = true, last = performance.now();
  document.addEventListener('visibilitychange', function () {
    running = !document.hidden;
    if (running) { last = performance.now(); requestAnimationFrame(frame); }
  });

  function frame(now) {
    if (!running) return;
    var dt = Math.min(48, now - last) / 16.67;
    last = now;
    if (!drag) {
      ry += (0.0022 + vy) * dt;
      rx += vx * dt;
      vx *= 0.94; vy *= 0.94;
      rx = Math.max(-1.1, Math.min(1.1, rx));
      rx += (-0.22 - rx) * 0.004 * dt;
    }
    draw();
    if (!RM) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (RM) draw();

  /* ---------- manifest band: every name again, huge ---------- */
  var rowA = document.getElementById('rowA'), rowB = document.getElementById('rowB');
  function fill(el, list) {
    if (!el) return;
    var html = list.map(function (x) { return '<b>' + x.name + '</b><i>·</i>'; }).join('');
    el.innerHTML = html + html;
  }
  if (rowA) fill(rowA, webList);
  if (rowB) fill(rowB, appList);

  /* ---------- custom cursor ---------- */
  if (HOVER && !RM) {
    var dot = document.getElementById('curDot'), ringEl = document.getElementById('curRing');
    if (dot && ringEl) {
      var tx = -100, ty = -100, rx2 = -100, ry2 = -100, seen = false;
      addEventListener('pointermove', function (e) {
        tx = e.clientX; ty = e.clientY; seen = true;
        dot.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
        var t = e.target.closest ? e.target.closest('a,button,.card,.dir-list a') : null;
        document.body.classList.toggle('cur-hot', !!t);
      }, { passive: true });
      (function loop() {
        rx2 += (tx - rx2) * 0.18; ry2 += (ty - ry2) * 0.18;
        ringEl.style.transform = 'translate(' + rx2 + 'px,' + ry2 + 'px)';
        requestAnimationFrame(loop);
      })();
      addEventListener('mouseleave', function () { document.body.classList.remove('cur-on'); });
      addEventListener('mouseenter', function () { document.body.classList.add('cur-on'); });
      document.body.classList.add('cur-on');
    }
  }

  /* ---------- scroll: numerals drift, sections wake ---------- */
  var nums = [].slice.call(document.querySelectorAll('[data-num]'));
  var heroText = document.querySelector('.hero-text');
  var bands = [].slice.call(document.querySelectorAll('.band'));
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var vh = innerHeight;
      nums.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var p = (vh - r.top) / (vh + r.height);
        el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
      });
      if (heroText) {
        var y = Math.min(innerHeight, scrollY);
        document.documentElement.style.setProperty('--hy', (-y * 0.06).toFixed(1) + 'px');
      }
      bands.forEach(function (b) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--in', (1 - Math.max(0, Math.min(1, r.top / vh))).toFixed(3));
      });
      ticking = false;
    });
  }
  /* section progress drives the 3D entrance of every heading */
  var secs = [].slice.call(document.querySelectorAll('.section'));
  function secProgress() {
    var vh = innerHeight;
    secs.forEach(function (sec) {
      var r = sec.getBoundingClientRect();
      var p = (vh * 0.92 - r.top) / (vh * 0.55);
      sec.style.setProperty('--sp', Math.max(0, Math.min(1, p)).toFixed(3));
    });
  }
  addEventListener('scroll', secProgress, { passive: true });
  secProgress();

  /* pointer-driven 3D: cards, buttons, panels lean towards the cursor */
  if (HOVER && !RM) {
    var lean = null, lx = 0, ly = 0, pending = false;
    document.addEventListener('pointermove', function (e) {
      var t = e.target.closest ? e.target.closest('.card,.btn,.bento>div,.dir-col,.contacts a') : null;
      if (lean && lean !== t) { lean.style.transform = ''; lean.style.removeProperty('--tx'); lean.style.removeProperty('--ty'); }
      lean = t;
      if (!t) return;
      lx = e.clientX; ly = e.clientY;
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () {
        pending = false;
        if (!lean) return;
        var r = lean.getBoundingClientRect();
        var px2 = (lx - r.left) / r.width - .5, py2 = (ly - r.top) / r.height - .5;
        if (lean.classList.contains('card')) {
          lean.style.setProperty('--tx', (-py2 * 4).toFixed(2) + 'deg');
          lean.style.setProperty('--ty', (px2 * 6).toFixed(2) + 'deg');
        } else {
          lean.style.transform = 'perspective(900px) rotateX(' + (-py2 * 9).toFixed(2) + 'deg) rotateY(' + (px2 * 11).toFixed(2) + 'deg) translateZ(14px)';
        }
      });
    }, { passive: true });

    /* the whole constellation leans with the pointer */
    var orb = document.querySelector('.orbit');
    if (orb) {
      var heroStage = orb.closest('.hero-stage') || orb.parentNode;
      heroStage.addEventListener('pointermove', function (e) {
        var r = heroStage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        orb.style.transform = 'perspective(1100px) rotateY(' + (x * 9).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg)';
      }, { passive: true });
      heroStage.addEventListener('pointerleave', function () { orb.style.transform = ''; });
    }
  }

  /* cinematic intro: hand over to the page */
  var intro = document.getElementById('intro');
  if (intro) {
    var kill = function () { intro.classList.add('done'); setTimeout(function () { intro.remove(); }, 1300); };
    if (RM) { intro.remove(); } else { setTimeout(kill, 1500); }
  }

  /* cards ride a 3D curve: left of centre leans one way, right the other */
  var cards = [].slice.call(document.querySelectorAll('.card'));
  function curve() {
    var vh = innerHeight;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var r = c.getBoundingClientRect();
      if (!c.classList.contains('in')) {
        if (r.top < vh * 0.98 && r.bottom > 0) c.classList.add('in');
        else continue;
      }
      if (r.bottom < -200 || r.top > vh + 200) continue;
      var mid = r.top + r.height / 2;
      var d = (mid - vh / 2) / vh;
      var deg = Math.max(-4.5, Math.min(4.5, d * 9));
      var horiz = (r.left + r.width / 2 - innerWidth / 2) / innerWidth;
      c.style.setProperty('--cx', deg.toFixed(2) + 'deg');
      c.style.setProperty('--cy', (-horiz * 7).toFixed(2) + 'deg');
    }
    var hero = document.querySelector('.hero');
    if (hero) {
      var hr = hero.getBoundingClientRect();
      document.documentElement.style.setProperty('--hs', Math.max(0, Math.min(1, -hr.top / (hr.height || 1))).toFixed(3));
    }
  }
  addEventListener('scroll', curve, { passive: true });
  addEventListener('resize', curve, { passive: true });
  curve();

  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
