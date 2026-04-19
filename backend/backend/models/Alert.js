const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ["warning", "danger", "info", "evacuation"],
      required: true,
    },
    targetDistricts: [{ type: String }],
    disaster: { type: mongoose.Schema.Types.ObjectId, ref: "Disaster" },
    isActive: { type: Boolean, default: true },
    expiresAt: { type: Date },
    issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Alert", alertSchema);
