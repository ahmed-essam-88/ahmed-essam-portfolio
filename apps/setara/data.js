/* SETARA — curtain fabric worked out from the window, the fullness and the bolt. */
var LIM = { widthMin: 60, widthMax: 400, fullMin: 15, fullMax: 30, boltMin: 110, boltMax: 300 };

function curtain(width, fullTenths, bolt) {
  var fabric = Math.round(width * fullTenths / 10);
  var panels = Math.ceil(fabric / bolt);
  var leftover = panels * bolt - fabric;
  var perPanelTenths = Math.round(fabric * 10 / panels);
  return { fabric: fabric, panels: panels, leftover: leftover, perPanelTenths: perPanelTenths };
}
