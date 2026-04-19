const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: {
      type: String,
      enum: ["food", "water", "medicine", "shelter", "rescue_team", "vehicle", "equipment"],
      required: true,
    },
    quantity: { type: Number, required: true },
    unit: { type: String, default: "unit" },
    location: {
      district: { type: String, required: true },
      address: { type: String },
    },
    status: {
      type: String,
      enum: ["available", "deployed", "exhausted"],
      default: "available",
    },
    assignedDisaster: { type: mongoose.Schema.Types.ObjectId, ref: "Disaster" },
    managedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
