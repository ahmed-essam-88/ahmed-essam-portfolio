const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
function compute() {
  const raw = $("#val").value.trim().replace(/\s/g, ""), base = +$("#base").value;
  const n = parseInt(raw, base);
  if (!isFinite(n) || isNaN(n)) { out.innerHTML = '<div class="err">' + L("That is not a valid number in this base.", "الرقم مش صحيح في النظام ده.") + "</div>"; return; }
  const u = n >>> 0;
  const bin = u.toString(2).padStart(32, "0");
  const grouped = bin.replace(/(.{4})(?=.)/g, "$1 ");
  const stat = (l, v) => '<div class="item"><p class="mini">' + l + '</p><h2 style="margin:6px 0;font-family:ui-monospace,monospace;word-break:break-all;font-size:1.2rem">' + v + "</h2></div>";
  out.innerHTML = '<div class="row">' + stat(L("Decimal", "عشري"), n.toLocaleString()) + stat("Hex", "0x" + (n < 0 ? u.toString(16) : n.toString(16)).toUpperCase()) +
    stat("Octal", "0o" + (n < 0 ? u.toString(8) : n.toString(8))) + stat(L("Binary", "ثنائي"), (n < 0 ? u.toString(2) : n.toString(2))) + "</div>" +
    '<div class="item"><h3>' + L("Bits", "البتات") + '</h3><p style="font-family:ui-monospace,monospace;letter-spacing:.08em;word-break:break-all">' + grouped + "</p>" +
    '<p class="mini" style="margin-top:8px">8-bit: ' + (u & 255) + " · 16-bit: " + (u & 65535) + " · 32-bit: " + u + "</p>" +
    '<p class="mini">' + L("Signed 32-bit: ", "بالإشارة ٣٢ بت: ") + (n | 0) + " · " + L("Bytes: ", "بايتات: ") + Math.ceil((n < 0 ? 32 : Math.max(n.toString(2).length, 1)) / 8) + "</p></div>";
  done = true;
}
$("#go").onclick = compute;
$("#val").oninput = compute;
$("#base").onchange = compute;
window.onLang = () => { if (done) compute(); };
compute();
