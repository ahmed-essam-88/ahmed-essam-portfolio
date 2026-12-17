/* WARD — flower bench data. Flower prices are for a single stem, the wrap and the ribbon are charged once. */
var FLOWERS = [
  { id: 'rose', stem: 25, hex: '#C2445A' },
  { id: 'tulip', stem: 18, hex: '#E0A21B' },
  { id: 'lily', stem: 30, hex: '#F0E3D0' }
];
var WRAPS = [
  { id: 'paper', price: 15 },
  { id: 'cloth', price: 35 },
  { id: 'box', price: 60 }
];
var RIBBONS = [
  { id: 'none', price: 0 },
  { id: 'jute', price: 8 },
  { id: 'satin', price: 12 }
];
var LIM = { stemsMin: 3, stemsMax: 24 };
function flowerById(id) {
  for (var i = 0; i < FLOWERS.length; i++) if (FLOWERS[i].id === id) return FLOWERS[i];
  return FLOWERS[0];
}
function wrapById(id) {
  for (var i = 0; i < WRAPS.length; i++) if (WRAPS[i].id === id) return WRAPS[i];
  return WRAPS[0];
}
function ribbonById(id) {
  for (var i = 0; i < RIBBONS.length; i++) if (RIBBONS[i].id === id) return RIBBONS[i];
  return RIBBONS[0];
}
function bouquetFor(stems, flowerId, wrapId, ribbonId) {
  var f = flowerById(flowerId), w = wrapById(wrapId), r = ribbonById(ribbonId);
  var flowers = stems * f.stem;
  var dress = w.price + r.price;
  return { stems: stems, flowers: flowers, dress: dress, total: flowers + dress, stemPrice: f.stem };
}
