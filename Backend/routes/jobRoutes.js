const express = require("express");
const Job = require("../models/job");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create job
router.post("/", authMiddleware, async (req, res) => {
  try {
    const job = new Job({
      ...req.body,
      userId: req.userId,
    });
    const savedJob = await job.save();
    res.status(201).json(savedJob);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get jobs
router.get("/", authMiddleware, async (req, res) => {
  const jobs = await Job.find({ userId: req.userId });
  res.json(jobs);
});

// Update job
router.put("/:id", authMiddleware, async (req, res) => {
  const job = await Job.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    req.body,
    { new: true },
  );

  if (!job)
    return res.status(404).json({ error: "Not found or not authorized" });

  res.json(job);
});

// Delete job
router.delete("/:id", authMiddleware, async (req, res) => {
  const job = await Job.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!job)
    return res.status(404).json({ error: "Not found or not authorized" });

  res.json({ message: "Deleted successfully" });
});

module.exports = router;
