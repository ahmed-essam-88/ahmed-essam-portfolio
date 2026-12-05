/* 3D corridor of the 40 projects. three.js r128, vendored in assets/. */
(function () {
  var cv = document.getElementById('c');
  var fb = document.getElementById('fallback');
  var mobile = innerWidth < 800;
  var lang = 'en';
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: !mobile, powerPreference: 'high-performance' });
  } catch (e) { fb.style.display = 'grid'; return; }

  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.setClearColor(0x04050a, 1);

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04050a, 0.022);

  var camera = new THREE.PerspectiveCamera(mobile ? 72 : 58, innerWidth / innerHeight, 0.1, 500);
  camera.position.set(0, 0, 12);

  /* ---------- lights ---------- */
  scene.add(new THREE.AmbientLight(0x2b3552, 1.1));
  var cyanL = new THREE.PointLight(0x41e6d0, 3.2, 80, 2); cyanL.position.set(-9, 7, -6); scene.add(cyanL);
  var violetL = new THREE.PointLight(0x8b7dff, 2.8, 80, 2); violetL.position.set(9, -6, -30); scene.add(violetL);
  var keyL = new THREE.DirectionalLight(0xdfe9ff, 1.0); keyL.position.set(4, 9, 12); scene.add(keyL);
  var rimL = new THREE.DirectionalLight(0x2f6bff, 0.6); rimL.position.set(-6, -4, -12); scene.add(rimL);

  /* ---------- soft glow sprite ---------- */
  function glowTex() {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, 'rgba(255,255,255,0.42)');
    g.addColorStop(0.6, 'rgba(255,255,255,0.08)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }
  var GLOW = glowTex();

  /* ---------- stars ---------- */
  var starN = mobile ? 900 : 2200;
  var sp = new Float32Array(starN * 3);
  for (var s = 0; s < starN; s++) {
    sp[s * 3] = (Math.random() - 0.5) * 120;
    sp[s * 3 + 1] = (Math.random() - 0.5) * 80;
    sp[s * 3 + 2] = -Math.random() * 360;
  }
  var starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xbfd4ff, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.8, depthWrite: false }));
  scene.add(stars);

  /* ---------- drifting dust ---------- */
  function dust(count, spread, size, color, opacity) {
    var p = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * spread;
      p[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.6;
      p[i * 3 + 2] = -Math.random() * 360 + 20;
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    var m = new THREE.Points(g, new THREE.PointsMaterial({ color: color, size: size, sizeAttenuation: true, transparent: true, opacity: opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(m);
    return m;
  }
  var dustA = dust(mobile ? 300 : 700, 26, 0.09, 0x8ff3e6, 0.5);
  var dustB = dust(mobile ? 180 : 420, 40, 0.16, 0xa99cff, 0.35);

  /* ---------- nebula clouds ---------- */
  var nebulas = [];
  for (var n = 0; n < (mobile ? 6 : 12); n++) {
    var mat = new THREE.SpriteMaterial({
      map: GLOW, color: n % 2 ? 0x6f5cff : 0x2fd6c8, transparent: true,
      opacity: 0.10 + Math.random() * 0.10, depthWrite: false, blending: THREE.AdditiveBlending
    });
    var spr = new THREE.Sprite(mat);
    spr.position.set((Math.random() - 0.5) * 46, (Math.random() - 0.5) * 26, -Math.random() * 330 - 10);
    var sc = 26 + Math.random() * 40;
    spr.scale.set(sc, sc, 1);
    scene.add(spr); nebulas.push(spr);
  }

  /* ---------- floor grid ---------- */
  var grid = new THREE.GridHelper(320, 90, 0x1d5b66, 0x0c2530);
  grid.position.set(0, -6.4, -120);
  grid.material.transparent = true;
  grid.material.opacity = 0.5;
  scene.add(grid);

  /* ---------- the 40 objects ---------- */
  var GAP = mobile ? 12 : 8.4, R = mobile ? 2.4 : 6.6;
  var CY = 0x41e6d0, VI = 0x8b7dff;
  var geos = [
    new THREE.IcosahedronGeometry(0.95, 0),
    new THREE.BoxGeometry(1.2, 1.2, 1.2),
    new THREE.TorusKnotGeometry(0.52, 0.17, 72, 10),
    new THREE.OctahedronGeometry(1.0, 0),
    new THREE.TorusGeometry(0.78, 0.2, 14, 40),
    new THREE.DodecahedronGeometry(0.95, 0),
    new THREE.ConeGeometry(0.8, 1.5, 6),
    new THREE.TetrahedronGeometry(1.1, 0),
    new THREE.CylinderGeometry(0.6, 0.6, 1.3, 24),
    new THREE.SphereGeometry(0.85, 24, 18)
  ];

  var list = [], labels = [], hovered = null, ready = false;

  function makeLabel(item, color) {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 112;
    var L = { canvas: c, ctx: c.getContext('2d'), item: item, color: color };
    var tex = new THREE.CanvasTexture(c);
    L.texture = tex;
    var sm = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.95 });
    var sprite = new THREE.Sprite(sm);
    L.sprite = sprite;
    L.w = mobile ? 3.4 : 4.6; L.h = mobile ? 0.74 : 1.0;
    drawLabel(L);
    labels.push(L);
    return L;
  }

  function drawLabel(L) {
    var x = L.ctx, txt = lang === 'ar' ? L.item.ar : L.item.name;
    x.clearRect(0, 0, 512, 112);
    x.font = lang === 'ar' ? '600 46px "Segoe UI", "Noto Naskh Arabic", system-ui, sans-serif' : '600 42px "Space Grotesk", system-ui, sans-serif';
    x.fillStyle = L.color;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.direction = lang === 'ar' ? 'rtl' : 'ltr';
    x.shadowColor = L.color; x.shadowBlur = 18;
    x.fillText(txt, 256, 58);
    L.texture.needsUpdate = true;
  }

  function build(items) {
    items.forEach(function (item, i) {
      var col = item.kind === 'web' ? CY : VI;
      var a = i * 1.02 + (i % 2) * 0.6;
      var geo = geos[i % geos.length];
      var mat = new THREE.MeshStandardMaterial({
        color: 0x0b1220, metalness: 0.62, roughness: 0.28,
        emissive: col, emissiveIntensity: 0.42, flatShading: true,
        transparent: true, opacity: 1
      });
      var m = new THREE.Mesh(geo, mat);
      m.position.set(Math.cos(a) * R, Math.sin(a * 0.9) * 2.4, -i * GAP - 16 - (i % 3) * 1.1);
      var sc = 0.82 + (i % 5) * 0.11;
      m.scale.setScalar(sc);
      m.rotation.set(i * 0.4, i * 0.7, i * 0.2);
      m.userData = { item: item, base: col, spin: 0.12 + (i % 5) * 0.05, sc: sc };

      var wire = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, wireframe: true, transparent: true, opacity: 0.16, depthWrite: false }));
      wire.scale.setScalar(1.14);
      m.add(wire);
      m.userData.wire = wire;

      var halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: col, transparent: true, opacity: 0.34, depthWrite: false, blending: THREE.AdditiveBlending }));
      halo.scale.set(4.2 * sc, 4.2 * sc, 1);
      m.add(halo);
      m.userData.halo = halo;

      scene.add(m);

      var L = makeLabel(item, item.kind === 'web' ? '#9df0e4' : '#c3b9ff');
      L.sprite.position.copy(m.position).add(new THREE.Vector3(0, 2.0 * sc, 0));
      scene.add(L.sprite);
      m.userData.label = L.sprite;
      m.userData.labelData = L;

      list.push(m);
    });

    /* portal rings along the corridor */
    for (var i = 4; i < items.length; i += 5) {
      var ringCol = (i / 5) % 2 ? VI : CY;
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(mobile ? 3.6 : 7.4, 0.035, 6, 96),
        new THREE.MeshBasicMaterial({ color: ringCol, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      ring.position.set(0, 0, -i * GAP - 16 - GAP * 0.5);
      scene.add(ring);
    }
    ready = true;
  }

  fetch('data.json').then(function (r) { return r.json(); }).then(build).catch(function () {
    fb.style.display = 'grid';
  });

  /* ---------- language ---------- */
  function applyLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    var els = document.querySelectorAll('[data-en]');
    for (var i = 0; i < els.length; i++) {
      var v = els[i].getAttribute('data-' + l);
      if (v) els[i].innerHTML = v;
    }
    labels.forEach(drawLabel);
    if (soundBtn) soundBtn.textContent = soundOn ? (l === 'ar' ? 'الصوت: يعمل' : 'sound on') : (l === 'ar' ? 'الصوت: مغلق' : 'sound off');
    var lb = document.getElementById('lang');
    if (lb) lb.textContent = l === 'en' ? 'عربي' : 'EN';
    if (hovered) pill(hovered);
  }
  var langBtn = document.getElementById('lang');
  if (langBtn) langBtn.addEventListener('click', function () { applyLang(lang === 'en' ? 'ar' : 'en'); });


  /* ---------- sound (off until the visitor turns it on) ---------- */
  var audio = null, soundOn = false, soundBtn = document.getElementById('sound');
  function initAudio() {
    if (audio) return audio;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audio = new AC();
    var master = audio.createGain(); master.gain.value = 0; master.connect(audio.destination);
    var o1 = audio.createOscillator(); o1.type = 'sine'; o1.frequency.value = 52;
    var o2 = audio.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 78;
    var g2 = audio.createGain(); g2.gain.value = 0.22;
    o1.connect(master); o2.connect(g2); g2.connect(master); o1.start(); o2.start();
    var len = Math.floor(audio.sampleRate * 2);
    var buf = audio.createBuffer(1, len, audio.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
    var src = audio.createBufferSource(); src.buffer = buf; src.loop = true;
    var bp = audio.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 380; bp.Q.value = 0.9;
    var ng = audio.createGain(); ng.gain.value = 0;
    src.connect(bp); bp.connect(ng); ng.connect(master); src.start();
    audio._m = master; audio._bp = bp; audio._ng = ng;
    window.__audio = audio;
    return audio;
  }
  if (soundBtn) soundBtn.addEventListener('click', function () {
    var a = initAudio(); if (!a) return;
    if (a.state === 'suspended') a.resume();
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? (lang === 'ar' ? 'الصوت: يعمل' : 'sound on') : (lang === 'ar' ? 'الصوت: مغلق' : 'sound off');
    soundBtn.classList.toggle('on', soundOn);
  });

  /* ---------- interaction ---------- */
  var scrollP = 0, targetP = 0, yaw = 0, pitch = 0, tYaw = 0, tPitch = 0;
  var drag = false, lx = 0, ly = 0, moved = 0, mx = -1, my = -1;
  var bar = document.getElementById('bar');
  function onScroll() {
    var max = document.body.scrollHeight - innerHeight;
    targetP = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (bar) bar.style.width = (targetP * 100) + '%';
  }
  addEventListener('scroll', onScroll, { passive: true });
  setTimeout(onScroll, 60);

  var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  var nameEl = document.getElementById('name');

  function pickAt(x, y) {
    if (!ready) return null;
    ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    var hits = ray.intersectObjects(list, false);
    return hits.length ? hits[0].object : null;
  }

  function pill(m) {
    if (!nameEl) return;
    var it = m.userData.item;
    nameEl.innerHTML = (lang === 'ar' ? it.ar : it.name) + '<em>' + (lang === 'ar' ? 'افتح ↗' : 'open ↗') + '</em>';
    nameEl.style.opacity = 1;
    nameEl.style.transform = 'translate(' + Math.min(innerWidth - 200, Math.max(8, mx + 18)) + 'px,' + Math.max(8, my - 54) + 'px)';
  }
  function unpill() { if (nameEl) nameEl.style.opacity = 0; }

  cv.addEventListener('pointerdown', function (e) { drag = true; moved = 0; lx = e.clientX; ly = e.clientY; });
  addEventListener('pointerup', function () { drag = false; });
  cv.addEventListener('pointermove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (drag) {
      moved += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly);
      tYaw += (e.clientX - lx) * 0.0035;
      tPitch = Math.max(-0.6, Math.min(0.6, tPitch + (e.clientY - ly) * 0.0025));
      lx = e.clientX; ly = e.clientY;
      cv.style.cursor = 'grabbing';
      return;
    }
    var h = pickAt(mx, my);
    if (h !== hovered) {
      if (hovered) { hovered.userData.halo.material.opacity = 0.34; hovered.userData.wire.material.opacity = 0.16; }
      hovered = h;
      if (hovered) { hovered.userData.halo.material.opacity = 0.85; hovered.userData.wire.material.opacity = 0.5; pill(hovered); }
      else unpill();
    } else if (hovered) pill(hovered);
    cv.style.cursor = hovered ? 'pointer' : 'grab';
  }, { passive: true });

  cv.addEventListener('click', function () {
    if (moved > 10 || !hovered) return;
    var href = hovered.userData.item.href;
    if (href) location.href = href;
  });

  addEventListener('resize', function () {
    mobile = innerWidth < 800;
    camera.aspect = innerWidth / innerHeight;
    camera.fov = mobile ? 72 : 58;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.setSize(innerWidth, innerHeight, false);
    onScroll();
  });

  /* ---------- loop ---------- */
  var t = 0, running = true, look = new THREE.Vector3(), prevP = 0, speed = 0;
  document.addEventListener('visibilitychange', function () { running = !document.hidden; });
  var clock = new THREE.Clock();

  function frame() {
    requestAnimationFrame(frame);
    if (!running) return;
    var dt = Math.min(0.05, clock.getDelta());
    t += dt;
    scrollP += (targetP - scrollP) * Math.min(1, dt * 4.5);
    yaw += (tYaw - yaw) * Math.min(1, dt * 5);
    pitch += (tPitch - pitch) * Math.min(1, dt * 5);

    var z = 12 - scrollP * (list.length * GAP - 2);
    camera.position.z = z;
    camera.position.x = Math.sin(scrollP * Math.PI * 3) * 0.8;
    camera.position.y = Math.cos(scrollP * Math.PI * 2) * 0.7;
    look.set(yaw * 6, pitch * 5, z - 14);
    camera.lookAt(look);
    camera.rotation.z += Math.sin(scrollP * Math.PI * 2) * 0.035;

    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      m.rotation.y += dt * m.userData.spin;
      m.rotation.x += dt * m.userData.spin * 0.4;
      m.position.y += Math.sin(t * 0.8 + i) * 0.0022;
      var lab = m.userData.label;
      if (lab) {
        var d = camera.position.distanceTo(m.position);
        lab.visible = d > 5.5 && d < 50;
        var k = Math.min(1.5, Math.max(0.5, d / 16));
        var w = m.userData.labelData.w, hh = m.userData.labelData.h;
        lab.scale.set(w * k, hh * k, 1);
      }
      var dd = camera.position.distanceTo(m.position);
      m.material.opacity = Math.min(1, Math.max(0, (dd - 2.4) / 3.4));
      m.visible = dd > 1.6;
      var hh2 = m.userData.halo;
      if (hh2) hh2.material.opacity = (m === hovered ? 0.85 : 0.30) + Math.sin(t * 1.4 + i) * 0.05;
    }

    stars.rotation.z = t * 0.008;
    dustA.rotation.y = Math.sin(t * 0.06) * 0.05;
    dustB.rotation.y = Math.cos(t * 0.05) * 0.05;
    dustA.position.z = z * 0.15;
    dustB.position.z = z * 0.1;
    for (var q = 0; q < nebulas.length; q++) nebulas[q].material.opacity = (0.09 + 0.05 * Math.sin(t * 0.4 + q)) + 0.04;

    speed += (Math.min(1, Math.abs(scrollP - prevP) * 42) - speed) * Math.min(1, dt * 6);
    prevP = scrollP;
    if (audio && soundOn) {
      var now = audio.currentTime;
      audio._m.gain.setTargetAtTime(0.16, now, 0.25);
      audio._ng.gain.setTargetAtTime(0.03 + speed * 0.5, now, 0.18);
      audio._bp.frequency.setTargetAtTime(320 + speed * 2400, now, 0.18);
    } else if (audio) {
      audio._m.gain.setTargetAtTime(0, audio.currentTime, 0.2);
    }

    grid.position.z = z - 120;
    cyanL.position.z = z - 8;
    violetL.position.z = z - 26;

    renderer.render(scene, camera);
  }
  frame();
  applyLang('en');
})();
