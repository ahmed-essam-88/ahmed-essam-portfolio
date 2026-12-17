/* TARJIH — two offers weighed. Unit price in hundredths of an EGP for every 100 g. */
var LIM = { priceMin: 1, priceMax: 9999, sizeMin: 1, sizeMax: 10000 };
function weigh(pa, sa, pb, sb) {
  var perA = Math.round((pa * 100 * 100) / sa);
  var perB = Math.round((pb * 100 * 100) / sb);
  var cheaper = perA < perB ? 'A' : (perB < perA ? 'B' : 'same');
  var diff = Math.abs(perA - perB);
  var big = Math.max(perA, perB);
  var tilt = 0;
  if (big > 0 && diff > 0) { tilt = Math.min(12, Math.max(2, Math.round((diff / big) * 60 * 10) / 10)); }
  if (cheaper === 'A') { tilt = -tilt; }
  if (cheaper === 'same') { tilt = 0; }
  return { perA: perA, perB: perB, cheaper: cheaper, diff: diff, tilt: tilt };
}
