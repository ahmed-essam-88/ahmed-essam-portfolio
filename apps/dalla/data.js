/* DALLA — a pour-over worked out from dose, ratio and cup size. */
var LIM = { doseMin: 8, doseMax: 60, ratioMin: 10, ratioMax: 20, cupMin: 100, cupMax: 250 };

function brew(dose, ratio, cup) {
  var water = dose * ratio;
  var full = Math.floor(water / cup);
  var over = water - full * cup;
  var perCup = full > 0 ? Math.round(dose * 10 / full) : dose * 10;
  return { water: water, full: full, over: over, perCupTenths: perCup, grams: water };
}
