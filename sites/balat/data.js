/* BALAT — tiling bench data. Tile sizes in centimetres, prices and tiles per box by size, waste a flat ten per cent. */
var TILES = [
  { id: 's30', w: 30, h: 30, box: 4, price: 180 },
  { id: 's40', w: 40, h: 40, box: 4, price: 240 },
  { id: 's60', w: 60, h: 60, box: 3, price: 390 },
  { id: 's612', w: 60, h: 120, box: 2, price: 620 }
];
var WASTE = 10;
var LIM = { wMin: 1, wMax: 10, lMin: 1, lMax: 10 };
function tileById(id) {
  for (var i = 0; i < TILES.length; i++) if (TILES[i].id === id) return TILES[i];
  return TILES[0];
}
/* tiles are rounded up to whole tiles with the waste on, then up again to whole boxes */
function floorFor(rw, rl, tileId) {
  var t = tileById(tileId);
  var area = rw * rl;
  var perTile = (t.w * t.h) / 10000;
  var exact = area / perTile;
  var tiles = Math.ceil(exact * (1 + WASTE / 100));
  var boxes = Math.ceil(tiles / t.box);
  return { rw: rw, rl: rl, area: area, tiles: tiles, boxes: boxes, price: boxes * t.price, box: t.box, tilePrice: t.price };
}
