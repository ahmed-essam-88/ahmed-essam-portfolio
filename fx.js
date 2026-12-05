/* HELIX — WebGL background: a warp field you scroll through.
   One shader, no libraries. Falls back to a static gradient when WebGL is off. */
(function(){
  var cv = document.getElementById('gl');
  if(!cv) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gl = cv.getContext('webgl', {antialias:false, alpha:false, depth:false, powerPreference:'low-power'});
  var scroll = 0, target = 0, mx = 0, my = 0, tmx = 0, tmy = 0, running = true;

  var vs = 'attribute vec2 p; void main(){ gl_Position = vec4(p,0.0,1.0); }';
  var fs = [
    'precision mediump float;',
    'uniform vec2 u_res; uniform float u_time; uniform float u_scroll; uniform vec2 u_mouse;',
    'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }',
    'void main(){',
    '  vec2 uv = (gl_FragCoord.xy - 0.5*u_res) / u_res.y;',
    '  uv += u_mouse * 0.06;',
    '  float t = u_time * 0.05 + u_scroll * 0.00045;',
    '  float r = length(uv) + 0.0001;',
    '  float a = atan(uv.y, uv.x);',
    '  float z = 1.0 / (r + 0.22);',
    '  vec2 g = vec2(a / 3.14159265 * 7.0, z * 1.4 + t * 3.0);',
    '  vec2 f = abs(fract(g) - 0.5);',
    '  float line = smoothstep(0.44, 0.5, max(f.x, f.y));',
    '  float glow = pow(max(0.0, 1.0 - r * 1.15), 3.0);',
    '  vec3 c1 = vec3(0.10, 0.42, 0.85);',
    '  vec3 c2 = vec3(0.42, 0.30, 0.95);',
    '  vec3 c3 = vec3(0.20, 0.90, 0.80);',
    '  vec3 col = mix(c1, c2, 0.5 + 0.5 * sin(a * 1.4 + t * 2.2));',
    '  col = mix(col, c3, glow * 0.75);',
    '  float grid = line * smoothstep(1.15, 0.15, r) * 0.26;',
    '  vec2 sp = uv * 140.0 + vec2(t * 6.0, t * 2.0);',
    '  float h = hash(floor(sp));',
    '  float star = pow(h, 34.0) * (0.55 + 0.45 * sin(u_time * 1.7 + h * 28.0));',
    '  vec3 outc = col * grid + vec3(0.75, 0.85, 1.0) * star * 0.5;',
    '  outc *= 1.0 - 0.62 * smoothstep(0.15, 1.05, r);',
    '  outc *= 0.62;',
    '  gl_FragColor = vec4(outc, 1.0);',
    '}'
  ].join('\n');

  function compile(type, src){
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
    return s;
  }
  var prog = null, uRes, uTime, uScroll, uMouse;
  if(gl){
    var v = compile(gl.VERTEX_SHADER, vs), f = compile(gl.FRAGMENT_SHADER, fs);
    if(v && f){
      prog = gl.createProgram();
      gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
      if(!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
    }
  }
  if(!prog){
    cv.style.display = 'none';
    document.body.classList.add('no-webgl');
    return;
  }
  gl.useProgram(prog);
  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  uRes = gl.getUniformLocation(prog, 'u_res');
  uTime = gl.getUniformLocation(prog, 'u_time');
  uScroll = gl.getUniformLocation(prog, 'u_scroll');
  uMouse = gl.getUniformLocation(prog, 'u_mouse');

  var small = innerWidth < 760;
  function resize(){
    var dpr = Math.min(devicePixelRatio || 1, small ? 1 : 1.25);
    cv.width = Math.max(1, Math.round(cv.clientWidth * dpr));
    cv.height = Math.max(1, Math.round(cv.clientHeight * dpr));
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(uRes, cv.width, cv.height);
  }
  resize();
  addEventListener('resize', function(){ small = innerWidth < 760; resize(); }, {passive:true});

  addEventListener('scroll', function(){ target = scrollY; }, {passive:true});
  if(matchMedia('(hover:hover)').matches){
    addEventListener('pointermove', function(e){
      tmx = (e.clientX / innerWidth - 0.5) * 2;
      tmy = (e.clientY / innerHeight - 0.5) * 2;
    }, {passive:true});
  }
  document.addEventListener('visibilitychange', function(){
    running = !document.hidden;
    if(running) requestAnimationFrame(frame);
  });

  var start = performance.now(), drawn = false;
  function frame(now){
    if(!running) return;
    var time = (now - start) / 1000;
    scroll += (target - scroll) * 0.06;
    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;
    gl.uniform1f(uTime, time);
    gl.uniform1f(uScroll, scroll);
    gl.uniform2f(uMouse, mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    drawn = true;
    cv.style.opacity = String(Math.max(0.18, 1 - scroll / 900));
    if(!RM) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  // static render if the visitor asked for less motion
  if(RM){ setTimeout(function(){ if(!drawn) frame(performance.now()); }, 60); }

  // holo parallax
  var holo = document.querySelector('.holo');
  if(holo && matchMedia('(hover:hover)').matches && !RM){
    var stage = holo.closest('.hero-stage') || holo.parentNode;
    stage.addEventListener('pointermove', function(e){
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5;
      var y = (e.clientY - r.top) / r.height - .5;
      holo.style.transform = 'rotateY(' + (x * 12).toFixed(2) + 'deg) rotateX(' + (-y * 12).toFixed(2) + 'deg)';
    }, {passive:true});
    stage.addEventListener('pointerleave', function(){ holo.style.transform = ''; });
  }
})();
