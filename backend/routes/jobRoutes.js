const express = require("express");
const router  = express.Router();
const protect = require("../middleware/authMiddleware");
const { createJob, getRecruiterJobs, getAllJobs, updateJob, deleteJob } = require("../controllers/jobController");

router.post  ("/create",       protect, createJob);
router.get   ("/",             protect, getAllJobs);
router.get   ("/mine",         protect, getRecruiterJobs);
router.put   ("/update/:id",   protect, updateJob);
router.delete("/delete/:id",   protect, deleteJob);

module.exports = router;
