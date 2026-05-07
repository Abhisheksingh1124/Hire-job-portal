const mongoose = require("mongoose");

const quizResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    language: String,
    difficulty: String,
    category: String,
    score: Number,
    total: Number,
    percentage: Number,
    weakTopics: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("QuizResult", quizResultSchema);
