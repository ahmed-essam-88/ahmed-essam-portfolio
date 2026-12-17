/* USBU — a week of hours. Seven days, a fixed sixteen-hour top, the busiest day wins a tie by week order. */
var LIM = { dayMin: 0, dayMax: 16, top: 16 };
var DAYS = 7;
function week(hours) {
  var total = 0, best = 0, i;
  for (i = 0; i < DAYS; i++) {
    total += hours[i];
    if (hours[i] > hours[best]) best = i;
  }
  var tenths = Math.round((total / DAYS) * 10);
  return { total: total, best: best, bestHours: hours[best], avgTenths: tenths, avg: tenths / 10 };
}
