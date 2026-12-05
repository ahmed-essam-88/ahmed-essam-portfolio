const core = require("../_core");
module.exports = async function handler(req, res) {
  if (!core.preflight(req, res, ["GET"])) return;
  res.status(200).json({ object: "list", data: [{ id: "free-ai", object: "model", owned_by: core.SERVICE }] });
};
