
/* MIQDAR — materials bench. Arithmetic only; nothing is ordered. */
const TOOLS = ["paint", "tiles", "concrete", "blocks"];
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["materials bench", "ترابيزة المقادير"],
  navguide: ["Guide", "دليل"],
  fnote: ["MIQDAR only does the arithmetic. Quantities are estimates with the wastage you choose; no order is placed, no money moves, and 01203151804 is a contact number, not a payment target.",
          "مقدار بيحسب الأرقام وبس. الكميات تقديرية بنسبة الهالك اللي تختارها؛ مفيش طلب بيتعمل ولا فلوس بتتحرك، و01203151804 رقم للتواصل مش للدفع."],
  footguide: ["How to use MIQDAR (PDF)", "طريقة استخدام مقدار (PDF)"],
  paint: ["Paint", "دهان"], tiles: ["Tiles", "سيراميك"], concrete: ["Concrete", "خرسانة"], blocks: ["Blocks", "بلوك"],
  paintH: ["How much paint", "الدهان بكام"],
  concreteH: ["How much concrete", "الخرسانة بكام"],
  concreteS: ["Slab size and thickness, with the standard mix proportions.", "مقاس البلاطة والسُمك بنسب الخلطة المعتادة."],
  blocksH: ["How many blocks", "البلوك بكام"],
  blocksS: ["Wall size and block size, with mortar allowance.", "مقاس الحيطة ومقاس البلوك مع حساب المونة."],
  paintS: ["Wall area, coats and the coverage on the tin.", "مساحة الحيطة وعدد الأوجه والتغطية اللي على العلبة."],
  length: ["Length (m)", "الطول (م)"], height: ["Height (m)", "الارتفاع (م)"],
  coats: ["Coats", "عدد الأوجه"], coverage: ["Coverage (m² per litre)", "التغطية (م² للتر)"],
  priceL: ["Price per litre", "سعر اللتر"],
  litres: ["litres needed", "لتر مطلوب"], cans: ["Buy 4-litre tins", "علب ٤ لتر"],
  tilesH: ["How many tiles", "السيراميك بكام"],
  tilesS: ["Room size, tile size, and the wastage you are willing to carry.", "مقاس الأوضة ومقاس البلاطة والهالك اللي تقدر تشيله."],
  roomL: ["Room length (m)", "طول الأوضة (م)"], roomW: ["Room width (m)", "عرض الأوضة (م)"],
  tileCm: ["Tile size (cm)", "مقاس البلاطة (سم)"], waste: ["Wastage %", "الهالك %"],
  priceTile: ["Price per tile", "سعر البلاطة"],
  tilesUnit: ["tiles", "بلاطة"], area: ["area (m²)", "المساحة (م²)"], boxes: ["boxes of 10", "كراتين ١٠"],
  thick: ["Thickness (cm)", "السُمك (سم)"],
  priceM3: ["Price per m³", "سعر المتر المكعب"],
  volume: ["m³ of concrete", "متر مكعب خرسانة"], cement: ["cement bags (50 kg)", "شكاير أسمنت (٥٠ كجم)"],
  sand: ["sand (m³)", "رمل (م³)"], gravel: ["gravel (m³)", "سن (م³)"],
  wallL: ["Wall length (m)", "طول الحيطة (م)"], wallH: ["Wall height (m)", "ارتفاع الحيطة (م)"],
  blockCm: ["Block size (cm, like 40x20)", "مقاس البلوك (سم، زي 40x20)"],
  priceBlock: ["Price per block", "سعر البلوكة"],
  blockCount: ["blocks", "بلوكة"], mortar: ["mortar bags", "شكاوي مونة"],
  cost: ["Cost estimate", "تقدير التكلفة"],
  sample: ["Estimates only: check with your supplier before ordering.", "تقديرات بس: راجع المورد قبل ما تطلب."],
  needNums: ["Fill these first:", "اكتب دول الأول:"],
  per: ["per", "لكل"]
};
let lang = localStorage.getItem("miqdar.lang") || "en";
let tool = localStorage.getItem("miqdar.tool") || "paint";
let vals = {};
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const money = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
const num = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}

function fieldsFor(kind) {
  if (kind === "paint") return [["length", 5], ["height", 3], ["coats", 2], ["coverage", 10], ["priceL", 180]];
  if (kind === "tiles") return [["roomL", 4], ["roomW", 3], ["tileCm", 60], ["waste", 10], ["priceTile", 120]];
  if (kind === "concrete") return [["roomL", 4], ["roomW", 3], ["thick", 15], ["priceM3", 2400]];
  return [["wallL", 4], ["wallH", 2.5], ["blockCm", "40x20"], ["priceBlock", 9]];
}

function missing(kind, v) {
  const need = kind === "paint" ? ["length", "height", "coverage"]
    : kind === "tiles" ? ["roomL", "roomW", "tileCm"]
    : kind === "concrete" ? ["roomL", "roomW", "thick"]
    : ["wallL", "wallH", "blockCm"];
  const gaps = need.filter((k) => (k === "blockCm" ? !/[0-9]+\s*[x×]\s*[0-9]+/.test(String(v[k] || "")) : !(Number(v[k]) > 0)));
  return gaps;
}

function compute(kind, v) {
  const gaps = missing(kind, v);
  if (gaps.length) return { error: true, gaps };
  if (kind === "paint") {
    const area = v.length * v.height;
    const litres = (area * v.coats) / (v.coverage || 1);
    return { big: num(litres), unit: t("litres"),
      lines: [[t("area"), num(area) + " m²"], [t("cans"), Math.ceil(litres / 4)], [t("cost"), money(litres * v.priceL) + " EGP"]] };
  }
  if (kind === "tiles") {
    const area = v.roomL * v.roomW;
    const tileM2 = (v.tileCm / 100) * (v.tileCm / 100);
    const tiles = Math.ceil((area / tileM2) * (1 + v.waste / 100));
    return { big: tiles, unit: t("tilesUnit"),
      lines: [[t("area"), num(area) + " m²"], [t("boxes"), Math.ceil(tiles / 10)], [t("cost"), money(tiles * v.priceTile) + " EGP"]] };
  }
  if (kind === "concrete") {
    const vol = v.roomL * v.roomW * (v.thick / 100);
    return { big: num(vol), unit: t("volume"),
      lines: [[t("cement"), Math.ceil(vol * 7)], [t("sand"), num(vol * 0.45)], [t("gravel"), num(vol * 0.9)], [t("cost"), money(vol * v.priceM3) + " EGP"]] };
  }
  const area = v.wallL * v.wallH;
  const mm = String(v.blockCm).match(/(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)/);
  const bl = mm ? Number(mm[1]) : 40, bh = mm ? Number(mm[2]) : 20;
  const blockM2 = (bl / 100) * (bh / 100);
  const count = Math.ceil((area / blockM2) * 1.05);
  return { big: count, unit: t("blockCount"),
    lines: [[t("area"), num(area) + " m²"], [t("mortar"), Math.ceil(area * 0.3)], [t("cost"), money(count * v.priceBlock) + " EGP"]] };
}

function renderTray() {
  document.getElementById("tray").innerHTML = TOOLS.map((k) =>
    `<button class="tool" data-tool="${k}" aria-pressed="${tool === k}">${t(k)}<span>${t(k + "H")}</span></button>`).join("");
  document.querySelectorAll("[data-tool]").forEach((b) => b.addEventListener("click", () => {
    tool = b.dataset.tool; localStorage.setItem("miqdar.tool", tool); vals = {}; render();
  }));
}

function render() {
  applyLang();
  const fields = fieldsFor(tool);
  const v = {};
  fields.forEach(([k, d]) => { v[k] = vals[k] !== undefined ? vals[k] : d; });
  vals = v;
  const r = compute(tool, v);
  document.getElementById("app").innerHTML = `
    <h1>${t(tool + "H")}</h1>
    <p class="sub">${t(tool + "S")}</p>
    <div class="grid">${fields.map(([k]) => `<label>${t(k)}<input data-k="${k}" type="${k === "blockCm" ? "text" : "number"}" ${k === "blockCm" ? 'inputmode="numeric" maxlength="9"' : 'min="0" step="0.1"'} value="${v[k]}"></label>`).join("")}</div>
    ${r.error ? `<p class="note" id="err">${t("needNums")} ${r.gaps.map((g) => t(g)).join(" · ")}</p>` : ""}
    <div class="readout" ${r.error ? 'style="display:none"' : ""}>
      <p class="big">${r.big}</p>
      <p class="unit">${r.unit}</p>
      <div class="lines">${r.lines.map(([a, b]) => `<div class="line"><span>${a}</span><b><bdi>${b}</bdi></b></div>`).join("")}</div>
    </div>
    <p class="note">${t("sample")}</p>`;
  document.querySelectorAll("[data-k]").forEach((el) => el.addEventListener("input", () => {
    vals[el.dataset.k] = el.dataset.k === "blockCm" ? el.value : Number(el.value || 0);
    const rr = compute(tool, vals);
    const box = document.querySelector(".readout");
    const err = document.getElementById("err");
    if (rr.error) {
      if (box) box.style.display = "none";
      if (err) { err.style.display = "block"; err.textContent = t("needNums") + " " + rr.gaps.map((g) => t(g)).join(" · "); }
      else if (box) { const p = document.createElement("p"); p.className = "note"; p.id = "err"; p.textContent = t("needNums") + " " + rr.gaps.map((g) => t(g)).join(" · "); box.parentNode.insertBefore(p, box); }
      return;
    }
    if (err) err.remove();
    if (box) box.style.display = "";
    const big = document.querySelector(".readout .big");
    if (big) big.textContent = rr.big;
    const unit = document.querySelector(".readout .unit");
    if (unit) unit.textContent = rr.unit;
    const lines = document.querySelector(".lines");
    if (lines) lines.innerHTML = rr.lines.map(([a, b]) => `<div class="line"><span>${a}</span><b><bdi>${b}</bdi></b></div>`).join("");
  }));
  renderTray();
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("miqdar.lang", lang);
  render();
});
render();

/* Arabic digit and unit pass: inside an Arabic view every number prints in Arabic-Indic
   digits, and a unit prints as an Arabic word. Phone numbers, references, accession
   numbers and Latin codes keep their Latin form, as do field values the user types. */
(function () {
  var UNITS = [[/\bEGP\b/g, "جنيه"], [/\bLE\b/g, "جنيه"], [/cm\b/g, "سم"], [/\bmm\b/g, "مم"],
    [/\bm²/g, "م²"], [/\bm2\b/g, "م²"], [/\bkm\b/g, "كم"], [/\bkg\b/g, "كجم"], [/\bml\b/g, "مل"],
    [/\blitres?\b/gi, "لتر"], [/\bliters?\b/gi, "لتر"], [/\bGB\b/g, "جيجا"], [/\bMB\b/g, "ميجا"]];
  var KEEP = /(\b01[0-9]{9}\b|[A-Za-z][A-Za-z0-9._\-]*|[0-9][0-9._\-]*\.[A-Za-z]{2,})/g;
  var AR = function (s) { return s.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
  function convert(s) {
    var out = "", last = 0, m;
    KEEP.lastIndex = 0;
    while ((m = KEEP.exec(s))) {
      out += AR(s.slice(last, m.index)) + m[0];
      last = m.index + m[0].length;
    }
    return out + AR(s.slice(last));
  }
  var busy = false;
  function fix() {
    if (busy || document.documentElement.lang !== "ar") return;
    busy = true;
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = w.nextNode())) {
        var el = n.parentElement;
        if (!el || el.closest("code,.ref,.acc,.num,[data-latin],script,style,option,select,input,textarea")) continue;
        var s = n.nodeValue, o = s;
        for (var i = 0; i < UNITS.length; i++) s = s.replace(UNITS[i][0], UNITS[i][1]);
        s = convert(s);
        if (s !== o) n.nodeValue = s;
      }
    } catch (e) {}
    busy = false;
  }
  function start() {
    fix();
    try { new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  document.addEventListener("click", function () { setTimeout(fix, 30); setTimeout(fix, 200); }, true);
  document.addEventListener("input", function () { setTimeout(fix, 60); }, true);
})();
