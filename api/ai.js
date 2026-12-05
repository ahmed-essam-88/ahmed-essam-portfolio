/** Native JSON endpoint. GET = status, POST {messages|prompt} = {ok,text,provider,model}. */
const core = require("./_core");
module.exports = async function handler(req, res) {
  if (!core.preflight(req, res, ["GET", "POST"])) return;
  if (req.method === "GET") {
    res.status(200).json({ ok: true, available: true, providers: core.providers(), service: core.SERVICE });
    return;
  }
  if (req.method !== "POST") { res.status(405).json({ ok: false, error: "POST only" }); return; }
  if (core.rateLimited(core.clientIp(req))) { res.status(429).json({ ok: false, error: "Too many requests, try again in a few minutes." }); return; }
  try {
    const out = await core.generate(core.parseBody(req));
    res.status(out.ok ? 200 : 502).json(out);
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e && e.message ? e.message : e) });
  }
};
