const out = $("#out"); let done = false;
const L = (a, b) => (window.lang === "ar" ? b : a);
const STOP = new Set("the a an and or of to in is are was were it this that for on with as at be by from not but you your i we they he she his her its if then so do does did have has had will would can could about into more most than when what who which".split(" "));
function syllables(w) { return (w.toLowerCase().match(/[aeiouy]+/g) || []).length || 1; }
function compute() {
  const t = $("#txt").value.trim();
  if (!t) { out.innerHTML = '<div class="err">' + L("Paste some text first.", "الصق نص الأول.") + "</div>"; return; }
  const words = t.split(/\s+/).filter(Boolean);
  const sent = (t.match(/[.!?؟।]+|\n+/g) || []).length || 1;
  const paras = t.split(/\n{1,}/).filter((s) => s.trim()).length || 1;
  const chars = t.length, charsNoSpace = t.replace(/\s/g, "").length;
  const mins = words.length / 200;
  const freq = {};
  words.forEach((w) => { const k = w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); if (k.length > 2 && !STOP.has(k)) freq[k] = (freq[k] || 0) + 1; });
  const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  const flesch = 206.835 - 1.015 * (words.length / sent) - 84.6 * (syl / Math.max(words.length, 1));
  const stat = (l, v, s) => '<div class="item"><p class="mini">' + l + '</p><h2 style="margin:6px 0 0">' + v + "</h2>" + (s ? '<p class="mini" style="margin-top:6px">' + s + "</p>" : "") + "</div>";
  const readLabel = flesch >= 60 ? L("Easy", "سهل") : flesch >= 40 ? L("Medium", "متوسط") : L("Hard", "صعب");
  const readCls = flesch >= 60 ? "lo" : flesch >= 40 ? "md" : "hi";
  out.innerHTML = '<div class="row">' + stat(L("Words", "كلمات"), words.length.toLocaleString(), L("Different words: ", "كلمات مختلفة: ") + Object.keys(freq).length) +
    stat(L("Sentences", "جمل"), sent, L("Average length: ", "متوسط الطول: ") + (words.length / sent).toFixed(1) + L(" words", " كلمة")) +
    stat(L("Reading time", "وقت القراءة"), (mins < 1 ? "<1" : Math.round(mins)) + " " + L("min", "دقيقة"), L("At 200 words a minute.", "على ٢٠٠ كلمة في الدقيقة.")) +
    stat(L("Characters", "حروف"), chars.toLocaleString(), L("Without spaces: ", "بدون مسافات: ") + charsNoSpace.toLocaleString()) +
    stat(L("Paragraphs", "فقرات"), paras, "") +
    '<div class="item"><p class="mini">' + L("Readability", "سهولة القراءة") + '</p><h2 style="margin:6px 0">' + Math.round(flesch) + ' / 100</h2><span class="badge ' + readCls + '">' + readLabel + "</span></div></div>" +
    '<div class="item"><h3>' + L("Most repeated words", "أكتر الكلمات تكرارًا") + '</h3><div class="chips">' + top.map(([w, c]) => '<span class="chip">' + w + " ×" + c + "</span>").join("") + "</div>" +
    '<p class="mini" style="margin-top:10px">' + L("Small words like the and and are left out.", "الكلمات الصغيرة زي the وand مش محسوبة.") + "</p></div>";
  done = true;
}
$("#go").onclick = compute;
window.onLang = () => { if (done) compute(); };
compute();
