/* RAFF — how many shelves fit a bookcase. */
var LIM = { heightMin: 60, heightMax: 300, bookMin: 10, bookMax: 35, boardMin: 1, boardMax: 5 };

function shelf(height, book, board) {
  var unit = book + board;
  var shelves = Math.floor(height / unit);
  if (shelves < 1) shelves = 1;
  var used = shelves * unit;
  return { shelves: shelves, used: used, spare: height - used, unit: unit };
}
