const express = require("express");
const router = express.Router();
const Disaster = require("../models/Disaster");
const { protect } = require("../middleware/authMiddleware");

// GET all disasters
router.get("/", async (req, res) => {
  try {
    const { type, severity, status, district } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (severity) filter.severity = severity;
    if (status) filter.status = status;
    if (district) filter["location.district"] = district;

    const disasters = await Disaster.find(filter)
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(disasters);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single disaster
router.get("/:id", async (req, res) => {
  try {
    const disaster = await Disaster.findById(req.params.id).populate("reportedBy", "name email");
    if (!disaster) return res.status(404).json({ message: "Disaster not found" });
    res.json(disaster);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create disaster
router.post("/", protect, async (req, res) => {
  try {
    const disaster = await Disaster.create({ ...req.body, reportedBy: req.user._id });
    res.status(201).json(disaster);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update disaster
router.put("/:id", protect, async (req, res) => {
  try {
    const disaster = await Disaster.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(disaster);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE disaster
router.delete("/:id", protect, async (req, res) => {
  try {
    await Disaster.findByIdAndDelete(req.params.id);
    res.json({ message: "Disaster removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET stats
router.get("/stats/summary", async (req, res) => {
  try {
    const total = await Disaster.countDocuments();
    const active = await Disaster.countDocuments({ status: "active" });
    const critical = await Disaster.countDocuments({ severity: "critical" });
    const byType = await Disaster.aggregate([
      { $group: { _id: "$type", count: { $sum: 1 } } },
    ]);
    const totalAffected = await Disaster.aggregate([
      { $group: { _id: null, total: { $sum: "$affectedPeople" } } },
    ]);
    res.json({
      total,
      active,
      critical,
      byType,
      totalAffected: totalAffected[0]?.total || 0,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
