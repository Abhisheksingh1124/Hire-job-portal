const mongoose = require("mongoose");

const shortlistSchema = new mongoose.Schema(
  {
    recruiterId:   { type: mongoose.Schema.Types.ObjectId, ref: "User",        required: true },
    studentId:     { type: mongoose.Schema.Types.ObjectId, ref: "User",        required: true },
    applicationId: { type: mongoose.Schema.Types.ObjectId, ref: "Application", required: true },
    jobId:         { type: mongoose.Schema.Types.ObjectId, ref: "Job",         required: true },
    status: {
      type: String,
      enum: ["Shortlisted", "Interview Scheduled", "Selected", "Rejected"],
      default: "Shortlisted",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

// One shortlist entry per application
shortlistSchema.index({ applicationId: 1 }, { unique: true });

module.exports = mongoose.model("ShortlistedCandidate", shortlistSchema);
