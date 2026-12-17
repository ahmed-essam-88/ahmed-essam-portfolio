/* BARR — a barbell loaded from the plates that fit on one side. */
var LIM = { targetMin: 2000, targetMax: 50000, barMin: 500, barMax: 2500, smallOk: [125, 250, 500] };
var PLATES = [2500, 2000, 1500, 1000, 500, 250, 125];

function load(targetH, barH, smallH) {
  var diff = targetH - barH;
  var perH = Math.floor(diff / 2);
  var rest = diff - perH * 2;
  var rem = perH, plates = [], i, n;
  for (i = 0; i < PLATES.length; i++) {
    if (PLATES[i] < smallH) continue;
    n = Math.floor(rem / PLATES[i]);
    if (n > 0) { plates.push({ w: PLATES[i], n: n }); rem -= n * PLATES[i]; }
  }
  var loadedH = barH + 2 * (perH - rem);
  return {
    perH: perH, restH: rest, plates: plates, count: plates.reduce(function (a, p) { return a + p.n; }, 0),
    loadedH: loadedH, shortH: targetH - loadedH, exact: (targetH - loadedH) === 0
  };
}
