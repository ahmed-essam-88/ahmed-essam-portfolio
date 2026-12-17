/* SAMAK — fish counter data. Yield is the share of the weight that stays after the cleaning, as a percentage. */
var CLEANINGS = [
  { id: 'whole', yield: 100, rate: 180 },
  { id: 'scaled', yield: 92, rate: 210 },
  { id: 'fillet', yield: 55, rate: 320 }
];
var LIM = { wMin: 1, wMax: 20 };
function cleaningById(id) {
  for (var i = 0; i < CLEANINGS.length; i++) if (CLEANINGS[i].id === id) return CLEANINGS[i];
  return CLEANINGS[0];
}
/* the net is the weight the cleaning leaves, to one decimal, and the price is charged on that net */
function counterFor(weight, id) {
  var c = cleaningById(id);
  var net = Math.round((weight * c.yield / 100) * 10) / 10;
  var price = Math.round(net * c.rate);
  return { weight: weight, net: net, price: price, rate: c.rate, yieldPct: c.yield };
}
