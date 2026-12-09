const out = $("#out"); let done = false, audio = null;
const L = (a, b) => (window.lang === "ar" ? b : a);
const MAP = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..", 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.", ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--", "/": "-..-.", "-": "-....-", "(": "-.--.", ")": "-.--.-", ":": "---...", "'": ".----.", "=": "-...-" };
const REV = Object.fromEntries(Object.entries(MAP).map(([k, v]) => [v, k]));
function toMorse(t) {
  return t.toUpperCase().split("\n").map((line) => line.split(/\s+/).map((w) => [...w].map((c) => MAP[c] || "").filter(Boolean).join(" ")).filter(Boolean).join(" / ")).join("\n");
}
function fromMorse(t) {
  return t.split("\n").map((line) => line.split("/").map((w) => w.trim().split(/\s+/).map((s) => REV[s] || "?").join("")).join(" ")).join("\n");
}
function compute() {
  const t = $("#txt").value, m = toMorse(t);
  out.innerHTML = '<div class="item"><p class="mini">' + L("Morse", "مورس") + '</p><h2 style="font-family:ui-monospace,monospace;word-break:break-all;letter-spacing:.12em;font-size:1.15rem;margin:6px 0">' + (m.replace(/</g, "&lt;") || "—") + "</h2>" +
    '<p class="mini">' + L("A slash separates words. Three dashes of silence between words.", "الشرطة المايلة بتفصل الكلمات. مسافة تلات شرطات بين الكلمات.") + "</p></div>";
  done = true;
}
function play() {
  const seq = toMorse($("#txt").value).replace(/\s+/g, " ").split("");
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  audio = audio || new C();
  const unit = 0.06, t0 = audio.currentTime + 0.1;
  let t = t0, on = null;
  for (const ch of seq) {
    if (ch === "." || ch === "-") {
      const dur = ch === "." ? unit : unit * 3;
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 620; o.type = "sine"; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.2, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.01); on = o;
      t += dur + unit;
    } else if (ch === " ") { t += unit * 2; } else if (ch === "/") { t += unit * 2; }
  }
}
$("#go").onclick = compute;
$("#play").onclick = play;
$("#stop").onclick = () => { if (audio) { audio.close(); audio = null; } };
$("#go2").onclick = () => { out.innerHTML = '<div class="item"><p class="mini">' + L("Text", "النص") + '</p><h2 style="margin:6px 0">' + fromMorse($("#back").value).replace(/</g, "&lt;") + "</h2><p class='mini'>" + L("A question mark is a code it does not know.", "علامة الاستفهام معناها كود مش معروف.") + "</p></div>"; };
window.onLang = () => { if (done) compute(); };
compute();
