const ShortlistedCandidate = require("../models/ShortlistedCandidate");
const Application = require("../models/Application");
const Skill = require("../models/Skill");
const Resume = require("../models/Resume");
const QuizResult = require("../models/QuizResult");

// Add to shortlist (called when recruiter accepts)
exports.addToShortlist = async (req, res) => {
  try {
    const { applicationId } = req.body;

    const app = await Application.findOne({ _id: applicationId, recruiterId: req.user._id });
    if (!app) return res.status(404).json({ message: "Application not found" });

    // Upsert — avoid duplicates
    const entry = await ShortlistedCandidate.findOneAndUpdate(
      { applicationId },
      {
        recruiterId:   req.user._id,
        studentId:     app.studentId,
        applicationId: app._id,
        jobId:         app.jobId,
        status:        "Shortlisted",
      },
      { upsert: true, new: true }
    );

    res.status(201).json({ success: true, entry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all shortlisted candidates for recruiter (enriched)
exports.getShortlist = async (req, res) => {
  try {
    const list = await ShortlistedCandidate.find({ recruiterId: req.user._id })
      .populate("studentId",     "name email education experience")
      .populate("jobId",         "title company skills")
      .populate("applicationId", "status createdAt")
      .sort({ createdAt: -1 });

    const enriched = await Promise.all(
      list.map(async (entry) => {
        const skills    = await Skill.find({ userId: entry.studentId._id });
        const resume    = await Resume.findOne({ userId: entry.studentId._id });
        const quizzes   = await QuizResult.find({ userId: entry.studentId._id });

        const avgQuiz = quizzes.length
          ? Math.round(quizzes.reduce((s, q) => s + q.percentage, 0) / quizzes.length)
          : 0;

        const jobSkills     = (entry.jobId?.skills || []).map((s) => s.toLowerCase());
        const studentSkills = skills.map((s) => s.skillName.toLowerCase());
        const matched       = jobSkills.filter((s) => studentSkills.includes(s));
        const match         = jobSkills.length
          ? Math.round((matched.length / jobSkills.length) * 100)
          : 50;

        return {
          ...entry.toObject(),
          skills,
          atsScore:      resume?.atsScore || 0,
          resumePath:    resume?.filePath || null,
          interviewScore: avgQuiz,
          match,
        };
      })
    );

    res.json({ success: true, shortlist: enriched });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update shortlist status / notes
exports.updateShortlist = async (req, res) => {
  try {
    const { status, notes } = req.body;
    const entry = await ShortlistedCandidate.findOne({ _id: req.params.id, recruiterId: req.user._id });
    if (!entry) return res.status(404).json({ message: "Entry not found" });

    if (status) entry.status = status;
    if (notes  !== undefined) entry.notes = notes;
    await entry.save();

    res.json({ success: true, entry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Remove from shortlist
exports.removeFromShortlist = async (req, res) => {
  try {
    const entry = await ShortlistedCandidate.findOneAndDelete({ _id: req.params.id, recruiterId: req.user._id });
    if (!entry) return res.status(404).json({ message: "Entry not found" });
    res.json({ success: true, message: "Removed from shortlist" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Analytics summary
exports.getShortlistStats = async (req, res) => {
  try {
    const all = await ShortlistedCandidate.find({ recruiterId: req.user._id });
    const total       = all.length;
    const shortlisted = all.filter((e) => e.status === "Shortlisted").length;
    const scheduled   = all.filter((e) => e.status === "Interview Scheduled").length;
    const selected    = all.filter((e) => e.status === "Selected").length;
    const rejected    = all.filter((e) => e.status === "Rejected").length;
    res.json({ success: true, stats: { total, shortlisted, scheduled, selected, rejected } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
