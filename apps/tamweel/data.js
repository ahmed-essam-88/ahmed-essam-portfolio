/* TAMWEEL — flat rate instalments. Interest is a flat annual share of the amount, not a reducing balance. */
var LIM = { amtMin: 1000, amtMax: 100000, monMin: 3, monMax: 36, rateMin: 0, rateMax: 30 };
function plan(amount, months, rate) {
  var interest = Math.round(amount * rate * months / 1200);
  var monthly = Math.ceil((amount + interest) / months - 1e-9);
  var total = monthly * months;
  var share = total > 0 ? interest / (amount + interest) : 0;
  return { interest: interest, monthly: monthly, total: total, share: share, principal: amount };
}
