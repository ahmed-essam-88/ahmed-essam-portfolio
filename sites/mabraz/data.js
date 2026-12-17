/* MABRAZ — bakery data. Loaf weights in grams, tray holds twelve loaves, a tray bakes in 22 minutes. */
var LOAVES = [
  { id: 'small', g: 150, price: 4 },
  { id: 'medium', g: 250, price: 5 },
  { id: 'large', g: 400, price: 6 }
];
var TRAY = 12, TRAY_MIN = 22;
var LIM = { kgMin: 1, kgMax: 20, hourMin: 5, hourMax: 18, traysMax: 12 };
function loafById(id) {
  for (var i = 0; i < LOAVES.length; i++) if (LOAVES[i].id === id) return LOAVES[i];
  return LOAVES[0];
}
/* whole loaves only, then whole trays, and the clock is the start hour plus the bake */
function batchFor(kg, loafId, hour) {
  var l = loafById(loafId);
  var loaves = Math.floor(kg * 1000 / l.g);
  var trays = Math.ceil(loaves / TRAY);
  var mins = trays * TRAY_MIN;
  var total = hour * 60 + mins;
  var hh = Math.floor(total / 60) % 24, mm = total % 60;
  var clock = ('0' + hh).slice(-2) + ':' + ('0' + mm).slice(-2);
  var price = loaves * l.price;
  return { kg: kg, loaves: loaves, trays: trays, mins: mins, clock: clock, price: price, ok: trays <= LIM.traysMax };
}
