/* ITAR — a frame, its mat and the moulding around it. */
var LIM = { imgMin: 5, imgMax: 100, matMin: 0, matMax: 15 };

function frame(imgW, imgH, mat) {
  var outerW = imgW + 2 * mat;
  var outerH = imgH + 2 * mat;
  return { outerW: outerW, outerH: outerH, moulding: 2 * (outerW + outerH) };
}
