/* QATRA — a drip chamber worked out from volume, hours and drop factor. */
var LIM = { volMin: 50, volMax: 5000, hoursMin: 1, hoursMax: 24, factors: [10, 15, 20, 60] };

function drip(vol, hours, factor) {
  var total = vol * factor;
  var minutes = hours * 60;
  var raw = total / minutes;
  var perMin = raw < 1 ? Math.round(raw * 10) / 10 : Math.round(raw);
  var secPer = Math.round((hours * 3600 / total) * 100) / 100;
  return { total: total, perMin: perMin, secPer: secPer, perHour: Math.round(total / hours) };
}
