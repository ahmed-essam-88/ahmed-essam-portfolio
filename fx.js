/* HELIX field: a receding perspective grid + slow stars. Cheap and bounded. */
(function(){
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv = document.getElementById('field');
  if(!cv) return;
  var cx = cv.getContext('2d', { alpha: true });
  var W=0, H=0, DPR=1, running=true, t=0;
  var stars=[];

  function resize(){
    DPR = Math.min(window.devicePixelRatio||1, 1.5);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR);
    cx.setTransform(DPR,0,0,DPR,0,0);
    var n = W < 700 ? 34 : 70;
    stars = [];
    for(var i=0;i<n;i++) stars.push({x:Math.random()*W, y:Math.random()*H*0.72, r:Math.random()*1.2+0.3, a:Math.random()*0.5+0.15, s:Math.random()*0.02+0.004});
  }

  function draw(){
    cx.clearRect(0,0,W,H);
    var horizon = H*0.62;
    // horizon glow
    var g = cx.createLinearGradient(0, horizon-120, 0, horizon+40);
    g.addColorStop(0,'rgba(74,168,255,0)');
    g.addColorStop(0.75,'rgba(74,168,255,0.10)');
    g.addColorStop(1,'rgba(65,230,208,0.16)');
    cx.fillStyle = g;
    cx.fillRect(0, horizon-120, W, 160);

    // converging vertical lines
    var vpx = W*0.5;
    cx.lineWidth = 1;
    var cols = W < 700 ? 9 : 15;
    for(var i=0;i<=cols;i++){
      var xTop = vpx + (i/cols - 0.5) * W * 0.12;
      var xBot = vpx + (i/cols - 0.5) * W * 2.4;
      cx.strokeStyle = 'rgba(120,170,255,'+(i%3===0?0.16:0.08)+')';
      cx.beginPath(); cx.moveTo(xTop, horizon); cx.lineTo(xBot, H); cx.stroke();
    }
    // horizontal rungs moving toward the viewer
    var rows = 16;
    for(var j=0;j<rows;j++){
      var p = ((j + (t*0.12)%1) / rows);
      var y = horizon + Math.pow(p, 2.2) * (H - horizon) * 1.15;
      if(y>H+2) continue;
      var alpha = 0.05 + p*0.16;
      cx.strokeStyle = 'rgba(65,230,208,'+alpha.toFixed(3)+')';
      cx.beginPath(); cx.moveTo(0,y); cx.lineTo(W,y); cx.stroke();
    }
    // stars
    for(var k=0;k<stars.length;k++){
      var st = stars[k];
      st.y -= st.s*3;
      if(st.y < -4){ st.y = H*0.62; st.x = Math.random()*W; }
      cx.fillStyle = 'rgba(190,215,255,'+st.a+')';
      cx.beginPath(); cx.arc(st.x, st.y, st.r, 0, 6.2832); cx.fill();
    }
  }

  function loop(){
    if(!running) return;
    t += 1;
    draw();
    requestAnimationFrame(loop);
  }

  resize();
  addEventListener('resize', function(){ resize(); if(RM) draw(); }, {passive:true});
  document.addEventListener('visibilitychange', function(){
    running = !document.hidden;
    if(running && !RM) requestAnimationFrame(loop);
  });
  if(RM){ draw(); } else { requestAnimationFrame(loop); }

  // holo parallax (pointer devices only)
  var holo = document.querySelector('.holo');
  if(holo && matchMedia('(hover:hover)').matches && !RM){
    var stage = holo.closest('.hero-stage') || holo.parentNode;
    stage.addEventListener('pointermove', function(e){
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left)/r.width - .5;
      var y = (e.clientY - r.top)/r.height - .5;
      holo.style.transform = 'rotateY('+(x*10).toFixed(2)+'deg) rotateX('+(-y*10).toFixed(2)+'deg) translateZ(0)';
    }, {passive:true});
    stage.addEventListener('pointerleave', function(){ holo.style.transform=''; });
  }
})();
