const Application = require("../models/Application");
const Job = require("../models/Job");
const User = require("../models/User");
const Skill = require("../models/Skill");
const ShortlistedCandidate = require("../models/ShortlistedCandidate");

// Student: apply to a job
exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.status === "Closed") return res.status(400).json({ message: "Job is closed" });

    const existing = await Application.findOne({ studentId: req.user._id, jobId: req.params.jobId });
    if (existing) return res.status(400).json({ message: "Already applied" });

    const application = await Application.create({
      studentId:   req.user._id,
      recruiterId: job.recruiterId,
      jobId:       req.params.jobId,
    });

    res.status(201).json({ success: true, application });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Student: get own applications with job details
exports.getStudentApplications = async (req, res) => {
  try {
    const apps = await Application.find({ studentId: req.user._id })
      .populate("jobId", "title company skills location status")
      .populate("recruiterId", "name")
      .sort({ createdAt: -1 });
    res.json({ success: true, applications: apps });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Recruiter: get all applications for their jobs, with student details
exports.getRecruiterApplications = async (req, res) => {
  try {
    const { jobId } = req.query;
    const filter = { recruiterId: req.user._id };
    if (jobId) filter.jobId = jobId;

    const apps = await Application.find(filter)
      .populate("studentId", "name email skills education experience")
      .populate("jobId", "title company skills")
      .sort({ createdAt: -1 });

    // Attach student's Skill documents for richer data
    const enriched = await Promise.all(
      apps.map(async (app) => {
        const skills = await Skill.find({ userId: app.studentId._id });
        const topSkill = skills.length
          ? skills.reduce((a, b) => (a.level > b.level ? a : b))
          : null;
        const avgLevel = skills.length
          ? Math.round(skills.reduce((s, k) => s + k.level, 0) / skills.length)
          : 0;

        // Match % against job required skills
        const jobSkills = (app.jobId?.skills || []).map((s) => s.toLowerCase());
        const studentSkillNames = skills.map((s) => s.skillName.toLowerCase());
        const matched = jobSkills.filter((s) => studentSkillNames.includes(s));
        const match = jobSkills.length
          ? Math.round((matched.length / jobSkills.length) * 100)
          : 50;

        return {
          ...app.toObject(),
          studentSkills: skills,
          topSkill: topSkill?.skillName || "—",
          avgLevel,
          match,
        };
      })
    );

    res.json({ success: true, applications: enriched });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Recruiter: update application status + auto shortlist/remove
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Pending", "Accepted", "Declined"].includes(status))
      return res.status(400).json({ message: "Invalid status" });

    const app = await Application.findOne({ _id: req.params.id, recruiterId: req.user._id });
    if (!app) return res.status(404).json({ message: "Application not found" });

    app.status = status;
    await app.save();

    // Auto-manage shortlist
    if (status === "Accepted") {
      await ShortlistedCandidate.findOneAndUpdate(
        { applicationId: app._id },
        { recruiterId: req.user._id, studentId: app.studentId, applicationId: app._id, jobId: app.jobId, status: "Shortlisted" },
        { upsert: true, new: true }
      );
    } else if (status === "Declined") {
      await ShortlistedCandidate.findOneAndDelete({ applicationId: app._id });
    }

    res.json({ success: true, application: app });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
