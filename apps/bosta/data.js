/* BOSTA — parcel postage. Base and rate are EGP; a zone multiplies the total. */
var SERVICES = [
  { id: 'std', base: 35, rate: 6, days: 3 },
  { id: 'exp', base: 55, rate: 9, days: 1 },
  { id: 'same', base: 85, rate: 12, days: 0 }
];
var ZONES = [
  { id: 'cairo', mult: 100, extra: 0 },
  { id: 'alex', mult: 115, extra: 0 },
  { id: 'upper', mult: 130, extra: 1 }
];
var LIM = { kgMin: 1, kgMax: 30 };
function serviceById(id) {
  for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
  return SERVICES[0];
}
function zoneById(id) {
  for (var i = 0; i < ZONES.length; i++) if (ZONES[i].id === id) return ZONES[i];
  return ZONES[0];
}
/* money is worked in whole pounds: the base, then the weight at the rate, then the zone share, rounded up */
function parcel(servId, zoneId, kg) {
  var s = serviceById(servId), z = zoneById(zoneId);
  var raw = s.base + s.rate * kg;
  var total = Math.ceil(raw * z.mult / 100 - 1e-9);
  var days = s.days + z.extra;
  var perKg = kg > 0 ? Math.round((total / kg) * 100) / 100 : 0;
  return { raw: raw, total: total, days: days, perKg: perKg };
}
