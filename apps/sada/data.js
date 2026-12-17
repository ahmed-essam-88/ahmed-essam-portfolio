/* SADA — speaker delay: distance, air temperature, and the delay that lines them up. */
var LIM = { distMin: 5, distMax: 300, tempMin: 0, tempMax: 40 };

function delay(distTenths, temp) {
  var metres = distTenths / 10;
  var speedTenths = Math.round((331.3 + 0.606 * temp) * 10);
  var speed = speedTenths / 10;
  var msTenths = Math.round(metres / speed * 1000 * 10);
  var samples = Math.round(metres / speed * 48000);
  return { speedTenths: speedTenths, msTenths: msTenths, samples: samples };
}
