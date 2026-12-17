/* TIRS — a drivetrain: chainring, cog, wheel and cadence. */
var LIM = { ringMin: 28, ringMax: 58, cogMin: 11, cogMax: 32, wheelMin: 120, wheelMax: 230, cadMin: 50, cadMax: 120 };

function drive(ring, cog, wheel, cad) {
  var ratioH = Math.round(ring * 100 / cog);
  var devH = Math.round(ring * wheel / cog);
  var speedTenths = Math.round(cad * (ring / cog) * (wheel / 100) * 0.06 * 10);
  return { ratioH: ratioH, devH: devH, speedTenths: speedTenths, wheelMetres: wheel / 100 };
}
