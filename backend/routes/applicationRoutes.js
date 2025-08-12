const express = require("express");
const multer = require("multer");
const path = require("path");
const Application = require("../models/Application.js");

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/resumes");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// 📌 POST - Apply for a Job
router.post("/apply", upload.single("resume"), async (req, res) => {
  try {
    const { jobId, name, email } = req.body;

    if (!jobId || !name || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const resumePath = req.file ? req.file.path : null;

    const application = new Application({
      jobId,
      name,
      email,
      resumePath,
    });

    await application.save();

    res.status(201).json({ message: "Application submitted successfully" });
  } catch (error) {
    console.error("Error submitting application:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 📌 GET - View Applications for a Job
router.get("/applications/:jobId", async (req, res) => {
  try {
    const { jobId } = req.params;
    const applications = await Application.find({ jobId });
    res.status(200).json({ applications });
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
