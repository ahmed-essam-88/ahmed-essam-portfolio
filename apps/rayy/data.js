/* RAYY — irrigation planner. Area times litres a square metre, split into whole tanks. */
var LIM = { sideMin: 1, sideMax: 40, perMin: 1, perMax: 10, tankMin: 100, tankMax: 2000, rowsMax: 12 };
function plan(w, l, per, tank) {
  var area = w * l;
  var litres = area * per;
  var tanks = Math.ceil(litres / tank);
  var full = Math.floor(litres / tank);
  var last = litres - full * tank;
  if (last === 0 && litres > 0) { last = tank; }
  var pips = [];
  for (var i = 0; i < tanks; i++) {
    var inThis = (i < full) ? tank : last;
    pips.push(Math.round((inThis / tank) * 10));
  }
  return { area: area, litres: litres, tanks: tanks, full: full, last: last, pips: pips };
}
