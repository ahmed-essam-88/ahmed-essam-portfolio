/** Ollama-compatible model list so local-AI clients see a ready model. */
const core = require("./_core");
const ALIASES = ["free-ai", "llama3.2", "llama3.2:latest", "llama3.2:1b", "llama3.2:3b", "llama3.1", "qwen2.5", "qwen2.5:1.5b", "qwen2.5:7b", "mistral", "phi3"];
module.exports = async function handler(req, res) {
  if (!core.preflight(req, res, ["GET"])) return;
  res.status(200).json({
    models: ALIASES.map((name) => ({ name, model: name, size: 0, digest: "free-ai", details: { family: "free-ai", parameter_size: "hosted" } })),
  });
};
