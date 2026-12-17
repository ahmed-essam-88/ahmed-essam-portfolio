/* HALLAQ — barber queue data. Services in minutes and EGP, every person ahead takes 15 minutes. */
var SERVICES = [
  { id: 'hair', min: 30, price: 60 },
  { id: 'beard', min: 15, price: 40 },
  { id: 'facial', min: 25, price: 80 }
];
var AHEAD_MIN = 15, OPEN_HOUR = 9, SHUT_HOUR = 21;
var LIM = { aheadMax: 6 };
function serviceById(id) {
  for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
  return SERVICES[0];
}
function chairFor(chosen, ahead, hour) {
  var mins = ahead * AHEAD_MIN, price = 0;
  for (var i = 0; i < chosen.length; i++) {
    var s = serviceById(chosen[i]);
    mins += s.min;
    price += s.price;
  }
  var total = hour * 60 + mins;
  var hh = Math.floor(total / 60), mm = total % 60;
  var clock = ('0' + hh).slice(-2) + ':' + ('0' + mm).slice(-2);
  return { mins: mins, price: price, clock: clock, shut: hh >= SHUT_HOUR, hour: hour };
}
