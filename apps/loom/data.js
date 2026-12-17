/* LOOM — pattern data. Sample patterns only. */
const PATTERNS = [
  { id:"scarf", name:{en:"Ribbed scarf",ar:"سكارف مضلّع"}, sts:24, rows:40, rep:4,
    rule:{en:"Knit two, purl two, to the end",ar:"اتنين عدل، اتنين مقلوب، لحد آخر السطر"},
    yarn:{perRow:0.55, skein:200} },
  { id:"cowl", name:{en:"Moss stitch cowl",ar:"كوفية غرزة الطحلب"}, sts:18, rows:24, rep:2,
    rule:{en:"Knit one, purl one, and flip every square on the next row",ar:"واحد عدل، واحد مقلوب، واقلب كل مربع في السطر اللي بعده"},
    yarn:{perRow:0.42, skein:150} },
  { id:"blanket", name:{en:"Chevron blanket",ar:"بطانية شيفرون"}, sts:30, rows:20, rep:10,
    rule:{en:"A decrease, five knit, three purl, then a yarn over",ar:"تنقيص، خمسة عدل، تلاتة مقلوب، وبعدهم لفّة"},
    yarn:{perRow:0.8, skein:400} }
];
function chartRows(p) {
  const out = [];
  for (let r = 1; r <= p.rows; r++) {
    const cells = [];
    for (let s = 1; s <= p.sts; s++) {
      let c = "k";
      if (p.id === "scarf") c = (Math.floor((s - 1) / 2) % 2 === 0) ? "k" : "p";
      else if (p.id === "cowl") c = ((s + r) % 2 === 0) ? "k" : "p";
      else { const m = s % 10; c = m === 0 ? "y" : m === 1 ? "d" : m <= 6 ? "k" : "p"; }
      cells.push(c);
    }
    out.push(cells);
  }
  return out;
}
