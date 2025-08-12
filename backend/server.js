const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Import Routes
const authRoutes = require("./routes/authRoutes.js");
const jobRoutes = require("./routes/job.js");
const applicationRoutes = require("./routes/applicationRoutes.js");
const resumeRoutes = require('./routes/resume');
// MongoDB Connection
const { mongoConnet } = require("./config/db.js");

dotenv.config();

const app = express();

// ✅ Enable CORS
app.use(cors({
  origin: "http://localhost:3001", // React frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use('/uploads/resumes', express.static('uploads/resumes'));

// Use the route
app.use('/api', resumeRoutes);
// Routes
app.use("/api/auth", authRoutes);
app.use("/api", jobRoutes);
app.use("/api", applicationRoutes);

// Connect DB
mongoConnet();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
