const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    studentId:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    jobId:       { type: mongoose.Schema.Types.ObjectId, ref: "Job",  required: true },
    status:      { type: String, enum: ["Pending", "Accepted", "Declined"], default: "Pending" },
  },
  { timestamps: true }
);

// One application per student per job
applicationSchema.index({ studentId: 1, jobId: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);
