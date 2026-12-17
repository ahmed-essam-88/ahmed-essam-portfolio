/* BANZIN — fuel cost data. Consumption is litres for every hundred kilometres. */
var CARS = [
  { id: 'small', cons: 6.2 },
  { id: 'mid', cons: 7.4 },
  { id: 'big', cons: 9.1 }
];
var LIM = { distMin: 1, distMax: 999, consMin: 4, consMax: 20, priceMin: 10, priceMax: 30, tank: 50 };
function carById(id) {
  for (var i = 0; i < CARS.length; i++) if (CARS[i].id === id) return CARS[i];
  return CARS[0];
}
/* tenths keeps the litres to one decimal without floating point drift */
function trip(carId, consTenths, dist, price) {
  var cons = consTenths / 10;
  var tenths = Math.max(1, Math.ceil(dist * consTenths / 100));
  var litres = tenths / 10;
  var cost = Math.ceil(litres * price - 1e-9);
  var perKm = dist > 0 ? Math.round((cost / dist) * 100) / 100 : 0;
  var share = Math.min(1, litres / LIM.tank);
  return { cons: cons, litres: litres, tenths: tenths, cost: cost, perKm: perKm, share: share, needle: share };
}
