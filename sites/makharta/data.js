/* MAKHARTA — lathe shop data. Cutting speed in metres per minute, feed in mm per revolution. */
var MATS = [
  { id: 'steel', vc: 25, rate: 5 },
  { id: 'alu', vc: 90, rate: 6 },
  { id: 'brass', vc: 60, rate: 7 }
];
var FEEDS = [0.1, 0.15, 0.2, 0.3, 0.4];
var LIM = { dMin: 20, dMax: 200, lMin: 10, lMax: 500, pMin: 1, pMax: 6, dFloor: 10 };
function matById(id) {
  for (var i = 0; i < MATS.length; i++) if (MATS[i].id === id) return MATS[i];
  return MATS[0];
}
/* rpm = 1000 * vc / (pi * d), rounded to the nearest ten, never under 30 */
function rpmFor(vc, d) {
  var r = Math.round((1000 * vc) / (Math.PI * d) / 10) * 10;
  return r < 30 ? 30 : r;
}
/* one pass runs the length at feed mm per revolution; the whole job is passes of it, up to the minute */
function cutFor(d, l, feed, passes, vc) {
  var rpm = rpmFor(vc, d);
  var per = l / (feed * rpm);
  return { rpm: rpm, perPass: per, mins: Math.ceil(per * passes) };
}
