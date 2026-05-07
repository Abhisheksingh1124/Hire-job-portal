const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title:       { type: String, required: true, trim: true },
    company:     { type: String, required: true, trim: true },
    description: { type: String, required: true },
    skills:      [String],
    location:    { type: String, default: "Remote" },
    status:      { type: String, enum: ["Active", "Closed"], default: "Active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);
