/* SAKHIN — heating time for a tank of water. Specific heat of water 4186 J per kg per kelvin. */
var LIM = { litresMin: 30, litresMax: 500, riseMin: 10, riseMax: 70, kwMin: 10, kwMax: 90 };
var SHC = 4186;

function heat(litres, rise, kwTenths) {
  var joules = litres * SHC * rise;
  var watts = kwTenths * 100;
  var seconds = joules / watts;
  var kwhTenths = Math.round(joules / 3600000 * 10);
  var minutes = Math.round(seconds / 60);
  var hoursTenths = Math.round(seconds / 3600 * 10);
  return { kwhTenths: kwhTenths, minutes: minutes, hoursTenths: hoursTenths };
}
