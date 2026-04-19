const express = require("express");
const router = express.Router();
const Resource = require("../models/Resource");
const { protect } = require("../middleware/authMiddleware");

router.get("/", async (req, res) => {
  try {
    const { type, status, district } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (status) filter.status = status;
    if (district) filter["location.district"] = district;

    const resources = await Resource.find(filter)
      .populate("managedBy", "name")
      .sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const resource = await Resource.create({ ...req.body, managedBy: req.user._id });
    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: "Resource removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
