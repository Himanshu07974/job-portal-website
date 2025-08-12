const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();
const jobModel = require("../models/Job");
const roleMiddleare = require("../middleware/roleMiddleare");


//Create Job
router.post("/jobs", authMiddleware,roleMiddleare(["employer"]), async (req, res) => {
  try {
    const { title, description, skill, location, salary } = req.body;
    const postedBy = req.user.userId;
    const job = new jobModel({
      title,
      description,
      skill,
      location,
      salary,
      postedBy,
    });
    await job.save();
    res.status(200).json({
      message: "Job Created Successfully",
    });
  } catch (error) {
    res.status(404).json({
      message: "Server error while creating Jobs",
    });
  }
});

//Get all Jobs
router.get("/jobs", async (req, res) => {
  try {
    const { skill } = req.query; // Get skill from query string
    let filter = {};

    if (skill) {
      filter.skill = { $regex: skill, $options: "i" }; // Case-insensitive match
    }

    const jobs = await jobModel.find(filter).populate("postedBy", "name email");
    res.status(200).json({ jobs });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving jobs",
    });
  }
});


//if you want to check a job offcourse you can check
router.get("/jobs/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const job = await jobModel.findById(id);
    if (!job) {
      res.json({
        message: "Job not Found",
      });
    }
    res.json({
      job,
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "Server Error",
    });
  }
});

// Update

router.put("/jobs/:id", authMiddleware, async (req, res) => {
  try {
    const id = req.params.id;
    const updateData = req.body;

    // Find the job first
    const job = await jobModel.findById(id);
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    if (job.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "You are not authorized to update this job",
      });
    }
    const updatedJob = await jobModel.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    res.json({
      job: updatedJob,
      message: "Job has been updated",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server error",
    });
  }
});
//Delete

router.delete("/jobs/:id", authMiddleware, async (req, res) => {
  const id = req.params.id;
  const job = await jobModel.findById(id);
  if (!job) {
    return res.json({
      message: "Job not found",
    });
  }

  if (job.postedBy.toString() !== req.user.userId) {
    return res.json({
      message: "You are not authorized to delete this job",
    });
  }
  await jobModel.findByIdAndDelete(id);
  res.json({
    message: "Job Has been Deleted",
  });
});

module.exports = router;
