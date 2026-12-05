/** Shared free-AI core for every Ahmed Essam site. Not routed (leading underscore). */
const GEMINI_MODELS = ["gemini-2.0-flash", "gemini-2.0-flash-lite"];
const GROQ_MODEL = "llama-3.3-70b-versatile";
const POLL_MODEL = "openai-fast";
const SERVICE = "ahmed-essam-ai";

const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 40;

function rateLimited(ip) {
  const now = Date.now();
  const rec = hits.get(ip) || { start: now, n: 0 };
  if (now - rec.start > WINDOW_MS) { rec.start = now; rec.n = 0; }
  rec.n += 1;
  hits.set(ip, rec);
  if (hits.size > 5000) hits.clear();
  return rec.n > MAX_PER_WINDOW;
}

function clientIp(req) {
  return String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon";
}

function normalise(body) {
  let messages = Array.isArray(body.messages) ? body.messages : [];
  if (!messages.length && typeof body.prompt === "string") messages = [{ role: "user", content: body.prompt }];
  messages = messages
    .filter((m) => m && typeof m.content === "string")
    .map((m) => ({ role: ["system", "assistant", "user"].includes(m.role) ? m.role : "user", content: String(m.content).slice(0, 8000) }));
  if (body.system && typeof body.system === "string") messages.unshift({ role: "system", content: String(body.system).slice(0, 4000) });
  return messages.slice(-12);
}

async function callGemini(key, messages, opts) {
  const system = messages.filter((m) => m.role === "system").map((m) => m.content).join("\n");
  const contents = messages.filter((m) => m.role !== "system").map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));
  const payload = {
    contents,
    generationConfig: {
      temperature: typeof opts.temperature === "number" ? opts.temperature : 0.7,
      maxOutputTokens: Math.min(Number(opts.maxTokens || opts.max_tokens) || 900, 2048),
      ...(opts.json ? { responseMimeType: "application/json" } : {}),
    },
    ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
  };
  let lastErr = "";
  for (const model of GEMINI_MODELS) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(40000),
    });
    const j = await r.json().catch(() => null);
    if (r.ok) {
      const text = (j?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
      if (text) return { text, provider: "gemini", model };
      lastErr = "gemini empty reply";
      continue;
    }
    lastErr = `gemini ${r.status}: ${j?.error?.message || "error"}`;
    if (r.status === 400 || r.status === 403) break;
  }
  throw new Error(lastErr);
}

async function callGroq(key, messages, opts) {
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: GROQ_MODEL, messages,
      temperature: typeof opts.temperature === "number" ? opts.temperature : 0.7,
      max_tokens: Math.min(Number(opts.maxTokens || opts.max_tokens) || 900, 2048),
      ...(opts.json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: AbortSignal.timeout(40000),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`groq ${r.status}: ${j?.error?.message || "error"}`);
  const text = String(j?.choices?.[0]?.message?.content || "").trim();
  if (!text) throw new Error("groq empty reply");
  return { text, provider: "groq", model: GROQ_MODEL };
}

async function callPollinations(messages, opts) {
  const r = await fetch("https://text.pollinations.ai/openai", {
    method: "POST",
    headers: { "content-type": "application/json", referer: "https://ahmed-essam-portfolio-tau.vercel.app/" },
    body: JSON.stringify({
      model: POLL_MODEL, messages,
      temperature: typeof opts.temperature === "number" ? opts.temperature : 0.7,
      ...(opts.json ? { response_format: { type: "json_object" } } : {}),
    }),
    signal: AbortSignal.timeout(50000),
  });
  const raw = await r.text();
  if (!r.ok) throw new Error(`pollinations ${r.status}`);
  let text = "";
  try { text = String(JSON.parse(raw)?.choices?.[0]?.message?.content || ""); } catch { text = raw; }
  text = text.trim();
  if (!text) throw new Error("pollinations empty reply");
  return { text, provider: "pollinations", model: POLL_MODEL };
}

async function generate(body) {
  const opts = body || {};
  const messages = normalise(opts);
  if (!messages.length) throw new Error("no messages");
  const errors = [];
  const chain = [];
  if (process.env.GEMINI_API_KEY) chain.push(() => callGemini(process.env.GEMINI_API_KEY, messages, opts));
  if (process.env.GROQ_API_KEY) chain.push(() => callGroq(process.env.GROQ_API_KEY, messages, opts));
  chain.push(() => callPollinations(messages, opts));
  for (const step of chain) {
    try { return { ok: true, ...(await step()) }; }
    catch (e) { errors.push(String(e && e.message ? e.message : e).slice(0, 200)); }
  }
  return { ok: false, error: "all providers failed", detail: errors };
}

function providers() {
  return [...(process.env.GEMINI_API_KEY ? ["gemini"] : []), ...(process.env.GROQ_API_KEY ? ["groq"] : []), "pollinations"];
}

function preflight(req, res, methods) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", methods.join(", ") + ", OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type, authorization");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") { res.status(204).end(); return false; }
  return true;
}

function parseBody(req) {
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  return body && typeof body === "object" ? body : {};
}

module.exports = { generate, providers, rateLimited, clientIp, preflight, parseBody, SERVICE };
