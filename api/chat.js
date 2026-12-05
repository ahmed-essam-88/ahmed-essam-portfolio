/** Ollama-compatible /api/chat. */
const core = require("./_core");
module.exports = async function handler(req, res) {
  if (!core.preflight(req, res, ["POST"])) return;
  if (req.method !== "POST") { res.status(405).json({ error: "POST only" }); return; }
  if (core.rateLimited(core.clientIp(req))) { res.status(429).json({ error: "Too many requests, try again in a few minutes." }); return; }
  const body = core.parseBody(req);
  const out = await core.generate({
    messages: body.messages,
    system: body.system,
    temperature: body.options && typeof body.options.temperature === "number" ? body.options.temperature : body.temperature,
    json: body.format === "json" || body.json === true,
  });
  if (!out.ok) { res.status(502).json({ error: out.error, detail: out.detail }); return; }
  res.status(200).json({ model: out.model, created_at: new Date().toISOString(), message: { role: "assistant", content: out.text }, done: true, provider: out.provider });
};
