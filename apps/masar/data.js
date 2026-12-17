/* MASAR — a route of equal legs. Minutes done and left, and the clock you arrive. */
var LIM = { legsMin: 1, legsMax: 12, perMin: 1, perMax: 60, startMin: 0, startMax: 23 };
function route(legs, per, done, start) {
  var total = legs * per;
  var doneMin = done * per;
  var leftMin = total - doneMin;
  var arrival = (start * 60 + total) % 1440;
  return {
    total: total, doneMin: doneMin, leftMin: leftMin,
    arrH: Math.floor(arrival / 60), arrM: arrival % 60,
    wrapped: (start * 60 + total) >= 1440
  };
}
