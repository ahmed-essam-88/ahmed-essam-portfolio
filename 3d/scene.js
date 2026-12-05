/* AHMED ESSAM — 40 projects as lit 3D objects in a corridor you fly through.
   three.js (r128, vendored locally), no build step. Falls back to the main page if WebGL is off. */
(function () {
  var cv = document.getElementById('c');
  var mobile = innerWidth < 800;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: !mobile, alpha: false, powerPreference: 'high-performance' });
  } catch (e) {
    document.getElementById('fallback').style.display = 'grid';
    return;
  }
  if (!renderer || !renderer.getContext()) {
    document.getElementById('fallback').style.display = 'grid';
    return;
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.setSize(innerWidth, innerHeight, false);
  renderer.setClearColor(0x04050a, 1);

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04050a, 0.032);

  var camera = new THREE.PerspectiveCamera(mobile ? 72 : 58, innerWidth / innerHeight, 0.1, 400);
  camera.position.set(0, 0, 12);

  /* ---------- lights ---------- */
  scene.add(new THREE.AmbientLight(0x2a3350, 1.1));
  var cyan = new THREE.PointLight(0x41e6d0, 2.4, 60, 2);
  cyan.position.set(-8, 6, -6);
  scene.add(cyan);
  var violet = new THREE.PointLight(0x8b7dff, 2.2, 60, 2);
  violet.position.set(9, -5, -30);
  scene.add(violet);
  var key = new THREE.DirectionalLight(0xdfe9ff, 0.9);
  key.position.set(3, 8, 10);
  scene.add(key);

  /* ---------- stars ---------- */
  var starGeo = new THREE.BufferGeometry();
  var N = mobile ? 900 : 2000, pos = new Float32Array(N * 3);
  for (var s = 0; s < N; s++) {
    pos[s * 3] = (Math.random() - 0.5) * 90;
    pos[s * 3 + 1] = (Math.random() - 0.5) * 60;
    pos[s * 3 + 2] = -Math.random() * 320;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xbfd4ff, size: 0.14, sizeAttenuation: true, transparent: true, opacity: 0.75 })));

  /* ---------- the 40 objects ---------- */
  var GAP = mobile ? 12 : 8.4, R = mobile ? 2.4 : 6.6, list = [], hovered = null;
  var geos = [
    new THREE.IcosahedronGeometry(0.95, 0),
    new THREE.BoxGeometry(1.25, 1.25, 1.25),
    new THREE.TorusKnotGeometry(0.55, 0.19, 64, 8),
    new THREE.OctahedronGeometry(1.05, 0),
    new THREE.TorusGeometry(0.8, 0.22, 12, 36)
  ];

  function label(text, color) {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 96;
    var x = c.getContext('2d');
    x.font = '600 44px "Space Grotesk", system-ui, sans-serif';
    x.fillStyle = color;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(text, 256, 50);
    var tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.92, depthWrite: false }));
    sp.userData = { w: mobile ? 3.2 : 4.6, h: mobile ? 0.6 : 0.86 };
    sp.scale.set(sp.userData.w, sp.userData.h, 1);
    return sp;
  }

  function build(data) {
    var web = data.web || [], apps = data.apps || [];
    var all = web.map(function (n) { return { name: n, kind: 'web' }; })
      .concat(apps.map(function (n) { return { name: n, kind: 'app' }; }));
    all.forEach(function (item, i) {
      var a = i * 0.62;
      var col = item.kind === 'web' ? 0x41e6d0 : 0x8b7dff;
      var mat = new THREE.MeshStandardMaterial({
        color: col, emissive: col, emissiveIntensity: 0.35,
        metalness: 0.65, roughness: 0.28, flatShading: i % 2 === 0
      });
      var m = new THREE.Mesh(geos[i % geos.length], mat);
      m.position.set(Math.cos(a) * R, Math.sin(a * 0.9) * 2.4, -i * GAP - 16);
      m.rotation.set(i * 0.4, i * 0.7, i * 0.2);
      m.userData = { name: item.name, kind: item.kind, base: col, spin: 0.15 + (i % 5) * 0.05 };
      scene.add(m);
      var lab = label(item.name, item.kind === 'web' ? '#9df0e4' : '#c3b9ff');
      lab.position.copy(m.position).add(new THREE.Vector3(0, 1.9, 0));
      scene.add(lab);
      m.userData.label = lab;
      list.push(m);
    });
    ready = true;
  }

  var ready = false;
  fetch('data.json').then(function (r) { return r.json(); }).then(build).catch(function () {
    document.getElementById('fallback').style.display = 'grid';
  });

  /* ---------- interaction ---------- */
  var scrollP = 0, targetP = 0, yaw = 0, pitch = 0, tYaw = 0, tPitch = 0, drag = false, lx = 0, ly = 0;
  function onScroll() {
    var max = document.body.scrollHeight - innerHeight;
    targetP = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    document.getElementById('bar').style.width = (targetP * 100) + '%';
  }
  addEventListener('scroll', onScroll, { passive: true });
  setTimeout(onScroll, 60);

  cv.addEventListener('pointerdown', function (e) { drag = true; lx = e.clientX; ly = e.clientY; });
  addEventListener('pointerup', function () { drag = false; });
  addEventListener('pointermove', function (e) {
    if (drag) {
      tYaw += (e.clientX - lx) * 0.0035;
      tPitch = Math.max(-0.6, Math.min(0.6, tPitch + (e.clientY - ly) * 0.0025));
      lx = e.clientX; ly = e.clientY;
    }
    mx = e.clientX; my = e.clientY;
  }, { passive: true });

  /* hover: highlight the object under the pointer */
  var ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), mx = -1, my = -1;
  var nameEl = document.getElementById('name');
  function pick() {
    if (!ready || mx < 0) return;
    ndc.x = (mx / innerWidth) * 2 - 1;
    ndc.y = -(my / innerHeight) * 2 + 1;
    ray.setFromCamera(ndc, camera);
    var hit = ray.intersectObjects(list, false)[0];
    var obj = hit ? hit.object : null;
    if (obj !== hovered) {
      if (hovered) { hovered.material.emissiveIntensity = 0.35; }
      hovered = obj;
      if (hovered) {
        hovered.material.emissiveIntensity = 1.15;
        nameEl.textContent = hovered.userData.name;
        nameEl.classList.add('on');
      } else {
        nameEl.classList.remove('on');
      }
    }
  }

  addEventListener('resize', function () {
    mobile = innerWidth < 800;
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.setSize(innerWidth, innerHeight, false);
    onScroll();
  });

  /* ---------- loop ---------- */
  var t = 0, running = true, look = new THREE.Vector3();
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

    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      m.rotation.y += dt * m.userData.spin;
      m.rotation.x += dt * m.userData.spin * 0.4;
      m.position.y += Math.sin(t * 0.8 + i) * 0.0025;
      var lab = m.userData.label;
      if (lab) {
        var d = camera.position.distanceTo(m.position);
        lab.visible = d > 5.5 && d < 46;
        var k = Math.min(1.5, Math.max(0.5, d / 16));
        lab.scale.set(lab.userData.w * k, lab.userData.h * k, 1);
      }
    }
    cyan.position.z = z - 8;
    violet.position.z = z - 26;

    pick();
    renderer.render(scene, camera);
  }
  frame();
})();
