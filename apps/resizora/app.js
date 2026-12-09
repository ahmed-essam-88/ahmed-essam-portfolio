const out = $("#out"); let done = false, lastUrl = null;
const L = (a, b) => (window.lang === "ar" ? b : a);
const kb = (n) => (n / 1024).toFixed(0) + " KB";
function compute() {
  const f = $("#file").files[0];
  if (!f) { out.innerHTML = '<div class="err">' + L("Choose an image first.", "اختار صورة الأول.") + "</div>"; return; }
  const maxW = Math.max(100, +$("#w").value || 1200), q = +$("#q").value / 100, fmt = $("#fmt").value;
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, maxW / img.width);
    const cw = Math.round(img.width * scale), chh = Math.round(img.height * scale);
    const c = document.createElement("canvas"); c.width = cw; c.height = chh;
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high"; ctx.drawImage(img, 0, 0, cw, chh);
    c.toBlob((blob) => {
      if (!blob) { out.innerHTML = '<div class="err">' + L("This browser could not encode that image.", "المتصفح مش قادر يرمّز الصورة دي.") + "</div>"; return; }
      if (lastUrl) URL.revokeObjectURL(lastUrl);
      lastUrl = URL.createObjectURL(blob);
      const stat = (l, v, s) => '<div class="item"><p class="mini">' + l + '</p><h2 style="margin:6px 0 0">' + v + "</h2>" + (s ? '<p class="mini" style="margin-top:6px">' + s + "</p>" : "") + "</div>";
      out.innerHTML = '<div class="row">' + stat(L("Before", "قبل"), kb(f.size), img.width + " × " + img.height + " px") +
        stat(L("After", "بعد"), kb(blob.size), cw + " × " + chh + " px") +
        stat(L("Saved", "اللي اتوفر"), (100 - (blob.size / f.size) * 100).toFixed(0) + "%", fmt === "image/webp" ? "WebP" : "JPEG") + "</div>" +
        '<div class="item"><img src="' + lastUrl + '" alt="" style="max-width:100%;border-radius:12px;display:block"><a class="btn primary" style="margin-top:14px" href="' + lastUrl + '" download="resized.' + (fmt === "image/webp" ? "webp" : "jpg") + '">' + L("Download", "نزّل الصورة") + "</a></div>";
      done = true;
    }, fmt, q);
  };
  img.onerror = () => { out.innerHTML = '<div class="err">' + L("That file is not an image this browser can read.", "الملف ده مش صورة المتصفح يقدر يقراها.") + "</div>"; };
  img.src = URL.createObjectURL(f);
}
$("#go").onclick = compute;
$("#file").onchange = compute;
window.onLang = () => { if (done) compute(); };
