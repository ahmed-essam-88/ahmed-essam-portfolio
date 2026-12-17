/* SHIFT — shift overlap on a 24-hour rail. Two people, whole hours, shifts may run past midnight. */
var LIM = { hourMin: 0, hourMax: 23, lenMin: 1, lenMax: 12 };
function blocks(start, len) {
  var out = [], a = start, b = start + len;
  if (b <= 24) { out.push([a, b]); } else { out.push([a, 24]); out.push([0, b - 24]); }
  return out;
}
function covered(start, len) {
  var m = {}, bs = blocks(start, len);
  for (var i = 0; i < bs.length; i++) { for (var h = bs[i][0]; h < bs[i][1]; h++) m[h] = 1; }
  return m;
}
function shifts(s1, l1, s2, l2) {
  var a = covered(s1, l1), b = covered(s2, l2), overlap = 0, union = 0;
  for (var h = 0; h < 24; h++) {
    if (a[h] && b[h]) overlap += 1;
    if (a[h] || b[h]) union += 1;
  }
  return { overlap: overlap, union: union, handover: s2, b1: blocks(s1, l1), b2: blocks(s2, l2) };
}
