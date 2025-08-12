const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

// MongoDB model
const ResumeSchema = new mongoose.Schema({
    name: String,
    email: String,
    resumeFile: String,
    appliedAt: { type: Date, default: Date.now }
});
const ResumeModel = mongoose.model('Resume', ResumeSchema);

// Ensure uploads/resumes folder exists
const resumePath = path.join(__dirname, '..', 'uploads', 'resumes');
if (!fs.existsSync(resumePath)) {
    fs.mkdirSync(resumePath, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, resumePath);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// POST /apply route
router.post('/apply', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const { name, email } = req.body;
        if (!name || !email) {
            return res.status(400).json({ error: 'Name and Email are required' });
        }

        // Save to MongoDB
        const newApplication = new ResumeModel({
            name,
            email,
            resumeFile: req.file.filename
        });
        await newApplication.save();

        res.json({
            message: 'Application submitted successfully',
            data: newApplication
        });
    } catch (error) {
        res.status(500).json({ error: 'Something went wrong', details: error.message });
    }
});

module.exports = router;
