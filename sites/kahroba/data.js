/* KAHROBA — load board data. 230 volts, copper twin cable, 0.0175 ohm per metre per square millimetre. */
var APPLIANCES = [
  { id: 'light', w: 12 },
  { id: 'socket', w: 200 },
  { id: 'ac', w: 1200 },
  { id: 'heater', w: 2000 }
];
var BREAKERS = [6, 10, 16, 20, 25, 32, 40, 50, 63];
var CABLES = { 6: 1.5, 10: 1.5, 16: 2.5, 20: 4, 25: 6, 32: 10, 40: 10, 50: 16, 63: 25 };
var VOLTS = 230, RHO = 0.0175;
var LIM = { mMin: 5, mMax: 50, wMin: 5, wMax: 3000, countMax: 20 };
function applianceById(id) {
  for (var i = 0; i < APPLIANCES.length; i++) if (APPLIANCES[i].id === id) return APPLIANCES[i];
  return APPLIANCES[0];
}
function breakerFor(amps) {
  for (var i = 0; i < BREAKERS.length; i++) if (BREAKERS[i] >= amps) return BREAKERS[i];
  return 0;
}
/* the drop is the current times the round trip of the run, over the copper's resistance and the cable size */
function boardFor(load, run) {
  var amps = load / VOLTS;
  var br = breakerFor(amps);
  if (!br) return { load: load, amps: amps, breaker: 0, cable: 0, drop: 0, ok: false };
  var cable = CABLES[br];
  var drop = (2 * run * amps * RHO / cable) / VOLTS * 100;
  return { load: load, amps: amps, breaker: br, cable: cable, drop: drop, ok: true };
}
