// Shared helpers for the Ahmed Essam apps.
const AI_ENDPOINT = "/api/ai";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

async function askAI(body, timeoutMs = 60000) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const r = await fetch(AI_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: ctl.signal,
    });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || !j.ok) throw new Error((j && (j.error || (j.detail && j.detail[0]))) || "The AI service did not answer (" + r.status + ").");
    return String(j.text || "").trim();
  } finally {
    clearTimeout(timer);
  }
}

function parseJSON(text) {
  let t = String(text || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  try { return JSON.parse(t); } catch (e) {}
  const s = t.search(/[[{]/);
  if (s < 0) throw new Error("The AI reply was not valid JSON.");
  const openCh = t[s], closeCh = openCh === "{" ? "}" : "]";
  let depth = 0, inStr = false, esc = false;
  for (let i = s; i < t.length; i++) {
    const ch = t[i];
    if (inStr) { if (esc) esc = false; else if (ch === "\\") esc = true; else if (ch === '"') inStr = false; continue; }
    if (ch === '"') inStr = true;
    else if (ch === openCh) depth++;
    else if (ch === closeCh) { depth--; if (!depth) return JSON.parse(t.slice(s, i + 1)); }
  }
  throw new Error("The AI reply was cut off. Try again.");
}

function setBusy(btn, busy, label) {
  if (!btn) return;
  if (busy) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spin"></span>' + (label || "..."); }
  else { btn.disabled = false; btn.innerHTML = btn.dataset.label || btn.innerHTML; }
}
function skeleton(n = 3) {
  return Array.from({ length: n }, () => '<div class="item"><div class="skel" style="width:42%"></div><div class="skel" style="width:92%"></div><div class="skel" style="width:76%"></div></div>').join("");
}
function showError(el, msg) { el.innerHTML = '<div class="err">' + escapeHtml(msg) + "</div>"; }
function escapeHtml(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

function initLang() {
  const saved = localStorage.getItem("lang");
  window.lang = saved === "ar" || saved === "en" ? saved : (navigator.language || "").startsWith("ar") ? "ar" : "en";
  const apply = () => {
    const t = (window.T && window.T[window.lang]) || {};
    document.documentElement.lang = window.lang;
    document.documentElement.dir = window.lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((e) => { const v = t[e.dataset.i18n]; if (v != null) e.textContent = v; });
    $$("[data-i18n-ph]").forEach((e) => { const v = t[e.dataset.i18nPh]; if (v != null) e.placeholder = v; });
    const b = $("#lang");
    if (b) b.textContent = window.lang === "ar" ? "English" : "العربية";
    if (typeof window.onLang === "function") window.onLang(window.lang);
  };
  const b = $("#lang");
  if (b) b.onclick = () => { window.lang = window.lang === "ar" ? "en" : "ar"; localStorage.setItem("lang", window.lang); apply(); };
  apply();
}
document.addEventListener("DOMContentLoaded", () => { if (window.T) initLang(); });
