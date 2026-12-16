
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
  blockCm: ["Block size (cm, L×H)", "مقاس البلوك (سم، طول×ارتفاع)"],
  priceBlock: ["Price per block", "سعر البلوكة"],
  blockCount: ["blocks", "بلوكة"], mortar: ["mortar bags", "شكاوي مونة"],
  cost: ["Cost estimate", "تقدير التكلفة"],
  sample: ["Estimates only: check with your supplier before ordering.", "تقديرات بس: راجع المورد قبل ما تطلب."],
  needNums: ["Fill the measurements first.", "اكتب المقاسات الأول."],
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
  return [["wallL", 4], ["wallH", 2.5], ["blockCm", 40], ["priceBlock", 9]];
}

function compute(kind, v) {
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
  const [bl, bh] = String(v.blockCm).split("x").map(Number);
  const blockM2 = ((bl || 40) / 100) * ((bh || 20) / 100);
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
    <div class="grid">${fields.map(([k]) => `<label>${t(k)}<input data-k="${k}" type="number" min="0" step="0.1" value="${v[k]}"></label>`).join("")}</div>
    <div class="readout">
      <p class="big">${r.big}</p>
      <p class="unit">${r.unit}</p>
      <div class="lines">${r.lines.map(([a, b]) => `<div class="line"><span>${a}</span><b><bdi>${b}</bdi></b></div>`).join("")}</div>
    </div>
    <p class="note">${t("sample")}</p>`;
  document.querySelectorAll("[data-k]").forEach((el) => el.addEventListener("input", () => {
    vals[el.dataset.k] = Number(el.value || 0);
    const rr = compute(tool, vals);
    const big = document.querySelector(".readout .big");
    if (big) big.textContent = rr.big;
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
