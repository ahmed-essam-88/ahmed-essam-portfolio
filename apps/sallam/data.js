/* SALLAM — a straight staircase: risers, riser height, run and stringer. */
var LIM = { riseMin: 30, riseMax: 400, idealMin: 10, idealMax: 25, goingMin: 20, goingMax: 35 };

function stair(rise, ideal, going) {
  var risers = Math.round(rise / ideal);
  if (risers < 2) risers = 2;
  var riserTenths = Math.round(rise * 10 / risers);
  var treads = risers - 1;
  var run = treads * going;
  var stringerTenths = Math.round(Math.sqrt(run * run + rise * rise) * 10);
  return { risers: risers, riserTenths: riserTenths, treads: treads, run: run, stringerTenths: stringerTenths };
}
