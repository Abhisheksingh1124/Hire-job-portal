const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId:        { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fileName:      { type: String, required: true },
    filePath:      { type: String, required: true },
    fileSize:      { type: Number },
    extractedText: { type: String },

    // ATS Analysis
    atsScore:      { type: Number, default: 0 },
    skills:        [String],
    suggestions:   [String],
    strongPoints:  [String],
    weakPoints:    [String],
    missingKeywords: [String],
    keywords:      [String],

    // Section scores (0-100)
    sectionScores: {
      contact:     { type: Number, default: 0 },
      education:   { type: Number, default: 0 },
      experience:  { type: Number, default: 0 },
      skills:      { type: Number, default: 0 },
      projects:    { type: Number, default: 0 },
      formatting:  { type: Number, default: 0 },
    },

    // AI summary
    aiSummary:     { type: String },
    jobCategory:   { type: String },
  },
  { timestamps: true }
);

resumeSchema.index({ userId: 1 }, { unique: true });
module.exports = mongoose.model("Resume", resumeSchema);
