/* MASHGHA — embroidery workshop data. Stitch counts are quoted at a ten centimetre width. */
var MOTIFS = [
  { id: 'leaf', base: 2400 },
  { id: 'star', base: 1800 },
  { id: 'border', base: 3200 }
];
var THREADS = [
  { id: 'red', rate: 12, hex: '#C0392B' },
  { id: 'indigo', rate: 15, hex: '#2C3E6B' },
  { id: 'gold', rate: 18, hex: '#B08A5A' }
];
var SPEED = 700;            /* stitches a minute */
var EXTRA = 20;             /* EGP for every colour after the first */
var LIM = { wMin: 5, wMax: 30, hoopMargin: 2 };
function motifById(id) {
  for (var i = 0; i < MOTIFS.length; i++) if (MOTIFS[i].id === id) return MOTIFS[i];
  return MOTIFS[0];
}
function threadById(id) {
  for (var i = 0; i < THREADS.length; i++) if (THREADS[i].id === id) return THREADS[i];
  return THREADS[0];
}
/* the motif grows with the area, so twice the width is four times the stitches */
function stitchesFor(base, w) {
  return Math.round(base * (w / 10) * (w / 10));
}
function jobFor(motif, w, colours) {
  var st = stitchesFor(motifById(motif).base, w);
  var mins = Math.ceil(st / SPEED);
  var rate = threadById(colours[0]).rate;
  var price = Math.ceil(st / 100) * rate + (colours.length - 1) * EXTRA;
  return { stitches: st, mins: mins, price: price, rate: rate };
}
