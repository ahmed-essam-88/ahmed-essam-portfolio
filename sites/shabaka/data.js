/* SHABAKA — net loft data. Mesh in centimetres, twine in millimetres, rate in EGP a square metre. */
var TWINES = [
  { id: 't05', mm: 0.5, rate: 120 },
  { id: 't10', mm: 1, rate: 180 },
  { id: 't15', mm: 1.5, rate: 260 }
];
var MESHES = [4, 6, 8, 10];
var KNOT_CHARGE = 40;      /* EGP for every thousand knots */
var LIM = { wMin: 1, wMax: 20, hMin: 1, hMax: 10, knotsMax: 60000 };
function twineById(id) {
  for (var i = 0; i < TWINES.length; i++) if (TWINES[i].id === id) return TWINES[i];
  return TWINES[0];
}
/* the panel is sold by the area, and the knots are one for every cell across and down */
function netFor(w, h, mesh, twineId) {
  var tw = twineById(twineId);
  var area = Math.round(w * h * 10) / 10;
  var cells = Math.round((w * 100) / mesh) * Math.round((h * 100) / mesh);
  var knots = cells;
  var price = Math.round(area * tw.rate + (knots / 1000) * KNOT_CHARGE);
  return { w: w, h: h, mesh: mesh, area: area, knots: knots, price: price, rate: tw.rate, ok: knots <= LIM.knotsMax };
}
