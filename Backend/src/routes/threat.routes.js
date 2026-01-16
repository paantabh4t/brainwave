const router = require("express").Router();
const Threat = require("../models/Threat");

router.get("/", async (_, res) => {
  const threats = await Threat.find().sort({ detectedAt: -1 });
  res.json(threats);
});

module.exports = router;
