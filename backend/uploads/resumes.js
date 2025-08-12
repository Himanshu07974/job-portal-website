const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Application = require("../models/Application"); // Your DB model

const router = express.Router();

// Ensure uploads/resumes folder exists
const uploadDir = path.join(__dirname, "../uploads/resumes.js");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage setup
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({ storage: storage });

// POST - Apply for a job
router.post("/apply", upload.single("resume"), async (req, res) => {
    try {
        const { name, email, jobId } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: "Resume file is required" });
        }

        const newApplication = new Application({
            name,
            email,
            jobId,
            resumePath: `/uploads/resumes/${req.file.filename}`
        });

        await newApplication.save();

        res.status(201).json({
            message: "Application submitted successfully",
            application: newApplication
        });
    } catch (error) {
        console.error("Error while applying:", error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
