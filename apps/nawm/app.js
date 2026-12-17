
/* NAWM — sleep-cycle arithmetic with a radial wheel. Nothing is stored. */
const UI = {
  stripcontact: ["Contact 01203151804", "للتواصل 01203151804"],
  brandsub: ["sleep cycles", "دورات النوم"],
  navguide: ["Guide", "دليل"],
  fnote: ["NAWM only does the arithmetic on sleep cycles. It is not medical advice, it stores nothing, and 01203151804 is a contact number, not a payment target.",
          "نوم بيحسب دورات النوم وبس. ده مش نصيحة طبية، ومش بيحفظ أي حاجة، و01203151804 رقم للتواصل مش للدفع."],
  footguide: ["How to use NAWM (PDF)", "طريقة استخدام نوم (PDF)"],
  bedMode: ["I go to bed at", "هنام الساعة"],
  wakeMode: ["I must wake at", "لازم أصحى الساعة"],
  bedtimes: ["Go to bed at one of these", "نام في واحد من دول"],
  wakes: ["Wake at one of these", "اصحى في واحد من دول"],
  cycles: ["cycles", "دورات"],
  hours: ["hours", "ساعات"],
  wheelHint: ["Turn the wheel to set the time, then confirm.", "لُف العجلة تظبط الوقت، وبعدين أكّد."],
  confirm: ["Confirm", "أكّد"],
  now: ["Use now", "استخدم دلوقتي"],
  fallAsleep: ["Time to fall asleep", "وقت الدخول في النوم"],
  minutes: ["min", "دقيقة"],
  note: ["Sleep cycles run about 90 minutes. Waking at the end of one is easier than in the middle. This is arithmetic, not medical advice.",
         "دورة النوم حوالي ٩٠ دقيقة. الصحيان في آخر دورة أسهل من نصها. ده حساب، مش نصيحة طبية."],
  title: ["Sleep cycles", "دورات النوم"],
  sub: ["Set a bedtime to see four wake times, or a wake time to see four bedtimes.", "ظبط وقت النوم وتشوف أربع أوقات صحيان، أو وقت الصحيان وتشوف أربع أوقات نوم."]
};
let lang = localStorage.getItem("nawm.lang") || "en";
let mode = "bed";          // bed | wake
let minutes = 23 * 60;     // selected time in minutes
let fallAsleep = 15;
const t = (k) => (UI[k] ? UI[k][lang === "ar" ? 1 : 0] : k);
const pad = (n) => String(n).padStart(2, "0");
const fmt = (m) => { const x = ((m % 1440) + 1440) % 1440; return pad(Math.floor(x / 60)) + ":" + pad(x % 60); };

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("lang").textContent = lang === "en" ? "العربية" : "English";
  ["stripcontact", "brandsub", "navguide", "fnote", "footguide"].forEach((id) => {
    const el = document.getElementById(id); if (el) el.textContent = t(id);
  });
}

function results() {
  const out = [];
  for (let i = 4; i <= 7; i++) {
    const mins = i * 90;
    const at = mode === "bed" ? minutes + fallAsleep + mins : minutes - mins - fallAsleep;
    out.push({ at: fmt(at), cycles: i, hours: mins / 60 });
  }
  return mode === "bed" ? out.reverse() : out;
}

function wheelSvg() {
  const R = 120, cx = 150, cy = 150;
  let ticks = "";
  for (let i = 0; i < 24; i++) {
    const a = Math.PI + (i / 24) * Math.PI;         // semicircle across the top
    const major = i % 3 === 0;
    const x1 = cx + Math.cos(a) * (R - (major ? 20 : 12));
    const y1 = cy + Math.sin(a) * (R - (major ? 20 : 12));
    const x2 = cx + Math.cos(a) * R, y2 = cy + Math.sin(a) * R;
    ticks += `<line class="tick ${major ? "major" : ""}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
    if (major) {
      const lx = cx + Math.cos(a) * (R + 14), ly = cy + Math.sin(a) * (R + 14) + 4;
      ticks += `<text class="label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${pad(i)}</text>`;
    }
  }
  const frac = (((minutes / 60) % 24) + 24) % 24 / 24;
  const ang = Math.PI + frac * Math.PI;
  const nx = cx + Math.cos(ang) * (R - 26), ny = cy + Math.sin(ang) * (R - 26);
  return `<svg class="wheel" id="wheel" viewBox="0 0 300 300" aria-hidden="true">
    <circle class="hub" cx="${cx}" cy="${cy}" r="${R - 34}"/>
    ${ticks}
    <line class="needle" x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"/>
    <circle class="knob" cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="7"/>
  </svg>`;
}

function render() {
  applyLang();
  const rows = results();
  document.getElementById("app").innerHTML = `
    <h1>${t("title")}</h1>
    <p class="sub">${t("sub")}</p>
    <div class="mode">
      <button class="chip" id="m-bed" aria-pressed="${mode === "bed"}">${t("bedMode")}</button>
      <button class="chip" id="m-wake" aria-pressed="${mode === "wake"}">${t("wakeMode")}</button>
    </div>
    <div class="readout">
      <p class="k">${mode === "bed" ? t("bedMode") : t("wakeMode")}</p>
      <p class="big">${fmt(minutes)}</p>
      <p class="k">${t("fallAsleep")}: ${fallAsleep} ${t("minutes")}</p>
    </div>
    <div class="list">
      <p class="k" style="margin-top:16px">${mode === "bed" ? t("wakes") : t("bedtimes")}</p>
      ${rows.map((r) => `<div class="row"><b>${r.at}</b><span>${r.cycles} ${t("cycles")} · ${FMT.dec(r.hours, lang, 1)} ${t("hours")}</span></div>`).join("")}
    </div>
    <p class="note">${t("note")}</p>
    <div class="wheelbox">${wheelSvg()}</div>
    <button class="btn confirm" id="now">${t("now")}</button>`;
  document.getElementById("m-bed").addEventListener("click", () => { mode = "bed"; render(); });
  document.getElementById("m-wake").addEventListener("click", () => { mode = "wake"; render(); });
  document.getElementById("now").addEventListener("click", () => {
    const d = new Date(); minutes = d.getHours() * 60 + d.getMinutes(); render();
  });
  const wheel = document.getElementById("wheel");
  let dragging = false;
  const setFromEvent = (ev) => {
    const r = wheel.getBoundingClientRect();
    const x = (ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left;
    const y = (ev.touches ? ev.touches[0].clientY : ev.clientY) - r.top;
    const cx = r.width / 2, cy = r.height / 2;
    let a = Math.atan2(y - cy, x - cx);          // -PI..PI
    if (a > 0) a = a - Math.PI;                   // fold to the upper semicircle
    const frac = (a + Math.PI) / Math.PI;         // 0..1
    minutes = Math.round(frac * 24 * 60 / 5) * 5;
    if (minutes >= 1440) minutes = 0;
    render();
  };
  wheel.addEventListener("pointerdown", (ev) => { dragging = true; setFromEvent(ev); });
  wheel.addEventListener("pointermove", (ev) => { if (dragging) setFromEvent(ev); });
  window.addEventListener("pointerup", () => { dragging = false; }, { once: true });
}
document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("nawm.lang", lang);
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
        s = s.replace(/\s*·\s*/g, "، "); s = convert(s);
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
