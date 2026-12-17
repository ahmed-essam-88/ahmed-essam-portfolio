/* MAYL — a slope worked out from rise and run. */
var LIM = { riseMin: 3, riseMax: 200, runMin: 20, runMax: 300 };

function slope(rise, run) {
  var gradeTenths = Math.round(rise * 1000 / run);
  var degTenths = Math.round(Math.atan2(rise, run) * 180 / Math.PI * 10);
  var lengthTenths = Math.round(Math.sqrt(rise * rise + run * run) * 10);
  return { gradeTenths: gradeTenths, degTenths: degTenths, lengthTenths: lengthTenths };
}
