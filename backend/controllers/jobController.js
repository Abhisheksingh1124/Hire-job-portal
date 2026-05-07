const Job = require("../models/Job");
const Application = require("../models/Application");
const Skill = require("../models/Skill");

// Recruiter: create job
exports.createJob = async (req, res) => {
  try {
    const { title, company, description, skills, location } = req.body;
    if (!title || !company || !description)
      return res.status(400).json({ message: "title, company and description are required" });

    const skillsArr = Array.isArray(skills)
      ? skills
      : (skills || "").split(",").map((s) => s.trim()).filter(Boolean);

    const job = await Job.create({
      recruiterId: req.user._id,
      title, company, description,
      skills: skillsArr,
      location: location || "Remote",
    });
    res.status(201).json({ success: true, job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Recruiter: get own jobs with applicant counts
exports.getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiterId: req.user._id }).sort({ createdAt: -1 });
    const jobsWithCount = await Promise.all(
      jobs.map(async (job) => {
        const count = await Application.countDocuments({ jobId: job._id });
        return { ...job.toObject(), applicantCount: count };
      })
    );
    res.json({ success: true, jobs: jobsWithCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student: get all active jobs with match % based on their skills
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "Active" })
      .populate("recruiterId", "name email")
      .sort({ createdAt: -1 });

    // Fetch student's skills for match scoring
    const studentSkills = await Skill.find({ userId: req.user._id });
    const skillNames = studentSkills.map((s) => s.skillName.toLowerCase());

    // Fetch already-applied job IDs
    const applications = await Application.find({ studentId: req.user._id });
    const appliedJobIds = new Set(applications.map((a) => a.jobId.toString()));

    const scored = jobs.map((job) => {
      const required = job.skills.map((s) => s.toLowerCase());
      const matched  = required.filter((s) => skillNames.includes(s));
      const missing  = job.skills.filter((s) => !skillNames.includes(s.toLowerCase()));
      const match    = required.length
        ? Math.min(99, Math.round((matched.length / required.length) * 100))
        : 50;

      return {
        ...job.toObject(),
        match,
        missing,
        applied: appliedJobIds.has(job._id.toString()),
      };
    });

    scored.sort((a, b) => b.match - a.match);
    res.json({ success: true, jobs: scored });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Recruiter: update job (status, details)
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, recruiterId: req.user._id });
    if (!job) return res.status(404).json({ message: "Job not found" });

    const fields = ["title", "company", "description", "skills", "location", "status"];
    fields.forEach((f) => { if (req.body[f] !== undefined) job[f] = req.body[f]; });
    await job.save();
    res.json({ success: true, job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Recruiter: delete job
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, recruiterId: req.user._id });
    if (!job) return res.status(404).json({ message: "Job not found" });
    await Application.deleteMany({ jobId: req.params.id });
    res.json({ success: true, message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
