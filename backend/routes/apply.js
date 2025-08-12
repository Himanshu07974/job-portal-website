const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Application = require("../models/Application");

// Configure file storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/resumes");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Apply route
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { jobId, name, email } = req.body;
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
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
