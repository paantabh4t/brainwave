const mongoose = require("mongoose");

const ThreatSchema = new mongoose.Schema({
  imageId: { type: mongoose.Schema.Types.ObjectId, ref: "Image" },
  type: String,            // Tank, Aircraft, Building
  confidence: Number,
  bbox: {
    x: Number,
    y: Number,
    width: Number,
    height: Number,
  },
  riskLevel: String,
  detectedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Threat", ThreatSchema);
