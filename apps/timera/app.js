const out = $("#out"); let timer = null, left = 0, round = 1, phase = "work", running = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
function beep(freq, dur) {
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ctx = new C(), o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq; o.type = "sine"; o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch (e) {}
}
function total() { return Math.round((phase === "work" ? +$("#work").value : +$("#rest").value) * 60); }
function paint() {
  const mm = Math.floor(left / 60), ss = left % 60;
  const pct = 100 * (1 - left / Math.max(total(), 1));
  out.innerHTML = '<div class="item"><p class="mini">' + (phase === "work" ? L("Work", "شغل") : L("Rest", "راحة")) + " · " + L("round ", "جولة ") + round + " / " + $("#rounds").value + '</p>' +
    '<h2 style="font-size:3rem;margin:6px 0;font-variant-numeric:tabular-nums">' + mm + ":" + String(ss).padStart(2, "0") + '</h2>' +
    '<div style="height:8px;background:#ffffff12;border-radius:99px;overflow:hidden"><div style="height:100%;width:' + pct.toFixed(1) + '%;background:linear-gradient(90deg,var(--a),var(--b))"></div></div></div>';
}
function tick() {
  left--;
  if (left <= 0) {
    if (phase === "work") { phase = "rest"; beep(880, 0.25); }
    else { phase = "work"; round++; beep(520, 0.4); }
    if (round > +$("#rounds").value) { stop(); out.innerHTML = '<div class="item"><h2>' + L("All rounds done", "خلصت الجولات") + '</h2><p class="mini">' + L("Take the break you earned.", "خد الراحة اللي استحقيتها.") + "</p></div>"; return; }
    left = total();
  }
  paint();
}
function stop() { running = false; if (timer) clearInterval(timer); timer = null; }
$("#start").onclick = () => { if (running) return; if (left <= 0) left = total(); running = true; beep(660, 0.12); timer = setInterval(tick, 1000); paint(); };
$("#pause").onclick = () => { stop(); paint(); };
$("#reset").onclick = () => { stop(); phase = "work"; round = 1; left = total(); paint(); };
$("#work").onchange = $("#rest").onchange = () => { if (!running) { left = total(); paint(); } };
window.onLang = () => paint();
left = total(); paint();
