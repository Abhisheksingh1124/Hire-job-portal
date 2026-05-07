const express = require("express");
const router  = express.Router();
const protect = require("../middleware/authMiddleware");
const { createJob, getRecruiterJobs, getAllJobs, updateJob, deleteJob } = require("../controllers/jobController");
const { applyJob, getStudentApplications, getRecruiterApplications, updateStatus } = require("../controllers/applicationController");

// Job routes
router.post  ("/jobs/create",        protect, createJob);
router.get   ("/jobs",               protect, getAllJobs);          // student: all active jobs
router.get   ("/jobs/mine",          protect, getRecruiterJobs);    // recruiter: own jobs
router.put   ("/jobs/update/:id",    protect, updateJob);
router.delete("/jobs/delete/:id",    protect, deleteJob);

// Application routes
router.post("/applications/apply/:jobId",  protect, applyJob);
router.get ("/applications/student",       protect, getStudentApplications);
router.get ("/applications/recruiter",     protect, getRecruiterApplications);
router.put ("/applications/status/:id",    protect, updateStatus);

module.exports = router;
