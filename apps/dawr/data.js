/* DAWR — round-robin duty. People take the duty in order, each for the same number of days. */
var LIM = { peopleMin: 2, peopleMax: 8, turnMin: 1, turnMax: 14, daysMax: 365 };
function roster(people, turn, daysIn) {
  var rounds = Math.floor(daysIn / (people * turn));
  var pos = Math.floor(daysIn / turn) % people;
  var intoTurn = daysIn % turn;
  var left = turn - intoTurn;
  var nextPos = (pos + 1) % people;
  return { pos: pos, nextPos: nextPos, left: left, rounds: rounds, people: people, turn: turn };
}
