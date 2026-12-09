const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const hx = (n) => n.toString(16).padStart(2, "0");
function toRgb(hex) { const h = hex.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function toHex(r, g, b) { return "#" + hx(Math.round(r)) + hx(Math.round(g)) + hx(Math.round(b)); }
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s * 100, l * 100];
}
function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0]; else if (h < 120) [r, g, b] = [x, c, 0]; else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c]; else if (h < 300) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
  return toHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}
function lum(hex) { const [r, g, b] = toRgb(hex).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
function ratio(a, b) { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }
function compute() {
  let hex = $("#hex").value.trim();
  if (!/^#?[0-9a-f]{6}$/i.test(hex)) hex = $("#base").value;
  hex = "#" + hex.replace("#", "").toLowerCase();
  const [h, s, l] = rgbToHsl(...toRgb(hex));
  const kind = $("#kind").value;
  let list;
  if (kind === "comp") list = [[h, s, l], [h + 180, s, l], [h + 180, Math.min(s, 70), Math.min(l + 18, 88)], [h, Math.max(s - 25, 20), Math.min(l + 25, 92)]];
  else if (kind === "tri") list = [[h, s, l], [h + 120, s, l], [h + 240, s, l], [h, Math.max(s - 30, 15), Math.min(l + 28, 94)]];
  else if (kind === "mono") list = [10, 25, 40, 55, 70, 85].map((v) => [h, Math.max(s - 10, 10), v]);
  else list = [[h - 30, s, l], [h, s, l], [h + 30, s, l], [h + 60, Math.max(s - 20, 20), Math.min(l + 15, 90)]];
  const cards = list.map(([hh, ss, ll]) => {
    const c = hslToHex(hh, ss, ll), [r, g, b] = toRgb(c);
    const rw = ratio(c, "#ffffff"), rb = ratio(c, "#000000");
    const cls = (x) => (x >= 4.5 ? "lo" : x >= 3 ? "md" : "hi");
    return '<div class="item" style="border-top:6px solid ' + c + '"><h3 style="font-family:var(--fh)">' + c.toUpperCase() + '</h3><p class="mini">rgb(' + r + ", " + g + ", " + b + ")</p>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><span class="badge ' + cls(rw) + '">' + L("on white ", "على الأبيض ") + rw.toFixed(2) + '</span><span class="badge ' + cls(rb) + '">' + L("on black ", "على الأسود ") + rb.toFixed(2) + "</span></div></div>";
  });
  out.innerHTML = '<div class="row" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' + cards.join("") + "</div>" +
    '<div class="item"><p class="mini">' + L("4.5 or more passes for normal text, 3 or more for large text. The ratio is the same whichever of the two colours is the text.", "٤.٥ أو أكتر يكفي للنص العادي، و٣ أو أكتر للنص الكبير. النسبة واحدة مهما كان أنهي لون هو النص.") + "</p></div>";
  $("#base").value = hex;
  done = true;
}
$("#go").onclick = compute;
$("#base").oninput = () => { $("#hex").value = $("#base").value; compute(); };
$("#hex").oninput = compute;
$("#kind").onchange = compute;
window.onLang = () => { if (done) compute(); };
compute();
