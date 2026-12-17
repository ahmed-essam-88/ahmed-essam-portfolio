/* One number formatter for every item. Do not fork this file: the Arabic half
   must never print Latin digits, and a copy per item is how that drifts. */
(function () {
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function toAr(s) {
    return String(s).replace(/[0-9]/g, function (d) { return AR[+d]; })
                    .replace(/,/g, "٬").replace(/\./g, "٫");
  }
  var FMT = {
    num: function (n, lang, opts) {
      var o = Object.assign({ maximumFractionDigits: 2 }, opts || {});
      var v = Number(n || 0).toLocaleString("en-US", o);
      return lang === "ar" ? toAr(v) : v;
    },
    int: function (n, lang) { return FMT.num(n, lang, { maximumFractionDigits: 0 }); },
    dec: function (n, lang, d) {
      var v = Number(n || 0).toFixed(d == null ? 1 : d);
      return lang === "ar" ? toAr(v) : v;
    },
    money: function (n, lang) { return FMT.int(n, lang); },
    digits: function (s, lang) { return lang === "ar" ? toAr(s) : String(s); }
  };
  window.FMT = FMT;
})();
