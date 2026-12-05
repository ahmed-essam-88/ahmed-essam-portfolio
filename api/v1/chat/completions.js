/** OpenAI-compatible /api/v1/chat/completions. */
const core = require("../../_core");
module.exports = async function handler(req, res) {
  if (!core.preflight(req, res, ["POST"])) return;
  if (req.method !== "POST") { res.status(405).json({ error: { message: "POST only" } }); return; }
  if (core.rateLimited(core.clientIp(req))) { res.status(429).json({ error: { message: "Too many requests, try again in a few minutes." } }); return; }
  const body = core.parseBody(req);
  const out = await core.generate({
    messages: body.messages,
    temperature: body.temperature,
    maxTokens: body.max_tokens,
    json: body.response_format && body.response_format.type === "json_object",
  });
  if (!out.ok) { res.status(502).json({ error: { message: out.error, detail: out.detail } }); return; }
  res.status(200).json({
    id: "chatcmpl-" + Date.now(), object: "chat.completion", created: Math.floor(Date.now() / 1000), model: out.model,
    choices: [{ index: 0, message: { role: "assistant", content: out.text }, finish_reason: "stop" }],
    usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
  });
};
