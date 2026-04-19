const mongoose = require("mongoose");

const disasterSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["flood", "cyclone", "earthquake", "landslide", "drought", "other"],
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String },
    severity: {
      type: String,
      enum: ["low", "moderate", "high", "critical"],
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "monitoring", "resolved"],
      default: "active",
    },
    location: {
      district: { type: String, required: true },
      division: { type: String },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },
    affectedPeople: { type: Number, default: 0 },
    casualties: { type: Number, default: 0 },
    injured: { type: Number, default: 0 },
    // Physics data fields
    physicsData: {
      // For flood
      waterLevel: { type: Number }, // meters
      flowRate: { type: Number }, // m³/s
      pressure: { type: Number }, // Pascal
      // For cyclone
      windSpeed: { type: Number }, // km/h
      airPressure: { type: Number }, // hPa
      // For earthquake
      magnitude: { type: Number }, // Richter scale
      depth: { type: Number }, // km
      peakGroundAcceleration: { type: Number }, // g
    },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Disaster", disasterSchema);
