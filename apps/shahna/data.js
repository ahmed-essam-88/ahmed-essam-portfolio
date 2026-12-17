/* SHAHNA — runtime from a battery, a load and the depth you are willing to use. */
var LIM = { capMin: 20, capMax: 2000, loadMin: 5, loadMax: 2000, dodMin: 50, dodMax: 100 };

function runtime(cap, load, dod) {
  var usableTenths = Math.round(cap * dod / 10);
  var hoursHundredths = Math.round(usableTenths / 10 / load * 100);
  var minutes = Math.round(usableTenths / 10 / load * 60);
  return { usableTenths: usableTenths, hoursHundredths: hoursHundredths, minutes: minutes };
}
