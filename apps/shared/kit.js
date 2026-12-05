// Generic form + result engine for the small AI apps. Keeps every app consistent.
(function () {
  const L = (v) => (v && typeof v === "object" ? v[window.lang] || v.en : v);
  let cfg = null;

  const NOTICE = (sample) => ({
    en: (sample ? "Sample data only. " : "") + "This is a free public demo: what you type is sent to a free shared service. Use sample details, not real personal data.",
    ar: (sample ? "بيانات تجريبية بس. " : "") + "دي نسخة تجريبية مجانية: اللي بتكتبه بيتبعت لخدمة مشتركة مجانية. استخدم بيانات تجريبية مش بياناتك الحقيقية.",
  });
  const SAMPLE = { en: "Sample data only", ar: "بيانات تجريبية بس" };


  function fieldHtml(f) {
    const id = f.id;
    const lab = '<label class="f" for="' + id + '">' + L(f.label) + "</label>";
    if (f.type === "select") {
      return '<div><label class="f" for="' + id + '">' + L(f.label) + "</label><select id=\"" + id + '">' +
        f.options.map((o) => '<option value="' + escapeHtml(L(o.v) || o.v) + '"' + (o.sel ? " selected" : "") + ">" + escapeHtml(L(o.label || o.v)) + "</option>").join("") +
        "</select></div>";
    }
    if (f.type === "textarea") {
      return '<div style="grid-column:1/-1">' + lab + '<textarea id="' + id + '" placeholder="' + escapeHtml(L(f.ph) || "") + '">' + escapeHtml(f.value || "") + "</textarea></div>";
    }
    if (f.type === "number") {
      return '<div><label class="f" for="' + id + '">' + L(f.label) + "</label><input type=\"number\" id=\"" + id + '" value="' + (f.value || "") + '" min="0" style="width:100%;background:#0a0c14;border:1px solid var(--line2);color:var(--tx);border-radius:12px;padding:12px 14px;font:inherit"></div>';
    }
    return '<div><label class="f" for="' + id + '">' + L(f.label) + "</label><input type=\"text\" id=\"" + id + '" placeholder="' + escapeHtml(L(f.ph) || "") + '" value="' + escapeHtml(f.value || "") + '"></div>';
  }

  function mount(config) {
    cfg = config;
    const host = document.getElementById("form");
    host.innerHTML =
      '<div class="row">' + cfg.fields.map(fieldHtml).join("") + "</div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button class="btn primary" id="go">' + L(cfg.submit) + '</button>' +
      '<button class="btn" id="again" hidden>' + L(cfg.again) + "</button></div>" +
      (cfg.note ? '<p class="mini" style="margin-top:12px">' + L(cfg.note) + "</p>" : "") +
      '<p class="mini" style="margin-top:6px;opacity:.72">' + L(NOTICE(cfg.sample)) + "</p>";
    document.getElementById("go").onclick = run;
    document.getElementById("again").onclick = run;
  }

  function values() {
    const v = {};
    cfg.fields.forEach((f) => { const el = document.getElementById(f.id); if (el) v[f.id] = el.value; });
    return v;
  }

  // One generic renderer for the shared output contract.
  function render(d) {
    const out = document.getElementById("out");
    const parts = [];
    if (d.title) parts.push('<div class="item"><h2>' + escapeHtml(d.title) + "</h2>" + (d.summary ? '<p style="margin-top:6px">' + escapeHtml(d.summary) + "</p>" : "") + "</div>");
    else if (d.summary) parts.push('<div class="item"><p>' + escapeHtml(d.summary) + "</p></div>");
    (Array.isArray(d.sections) ? d.sections : []).forEach((s, i) => {
      let h = "";
      if (s.h) h += "<h3>" + escapeHtml(s.h) + "</h3>";
      if (s.p) h += "<p>" + escapeHtml(s.p).replace(/\n/g, "<br>") + "</p>";
      if (Array.isArray(s.list) && s.list.length) h += "<ul>" + s.list.map((x) => "<li>" + escapeHtml(typeof x === "string" ? x : JSON.stringify(x)) + "</li>").join("") + "</ul>";
      if (Array.isArray(s.cards) && s.cards.length) {
        h += s.cards.map((c) =>
          '<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)"><div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><b>' + escapeHtml(c.title || "") + "</b>" + (c.sub ? '<span class="badge">' + escapeHtml(c.sub) + "</span>" : "") + "</div>" +
          (Array.isArray(c.lines) && c.lines.length ? "<ul>" + c.lines.map((x) => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>" : "") +
          (c.p ? "<p>" + escapeHtml(c.p) + "</p>" : "") + "</div>").join("");
      }
      if (Array.isArray(s.kv) && s.kv.length) h += '<ul style="list-style:none;padding:0">' + s.kv.map((x) => '<li><b>' + escapeHtml(x.k || "") + ":</b> " + escapeHtml(x.v || "") + "</li>").join("") + "</ul>";
      parts.push('<div class="item" style="animation-delay:' + i * 55 + 'ms">' + h + "</div>");
    });
    if (d.closing) parts.push('<div class="item"><p class="mini">' + escapeHtml(d.closing) + "</p></div>");
    if (Array.isArray(d.plain) && d.plain.length) parts.push('<div class="item"><p style="white-space:pre-wrap">' + escapeHtml(d.plain.join("\n")) + "</p></div>");
    out.innerHTML = parts.join("") || '<div class="item"><p>' + escapeHtml(JSON.stringify(d)) + "</p></div>";
    const again = document.getElementById("again");
    if (again) again.hidden = false;
    if (typeof cfg.after === "function") cfg.after(d);
  }

  async function run() {
    const out = document.getElementById("out"), btn = document.getElementById("go");
    const v = values();
    if (cfg.validate) { const msg = cfg.validate(v); if (msg) { showError(out, msg); return; } }
    setBusy(btn, true, L(cfg.loading));
    out.innerHTML = skeleton(3);
    try {
      const text = await askAI({ system: cfg.system, messages: [{ role: "user", content: cfg.build(v) }], temperature: cfg.temp == null ? 0.6 : cfg.temp, json: true, maxTokens: cfg.maxTokens || 1500 }, cfg.timeout || 80000);
      render(parseJSON(text));
    } catch (e) {
      showError(out, L(cfg.error) + " " + (e.message || ""));
      const again = document.getElementById("again"); if (again) again.hidden = true;
    } finally { setBusy(btn, false); }
  }

  window.Kit = { mount, render, values, run, remount: () => cfg && mount(cfg) };
})();
