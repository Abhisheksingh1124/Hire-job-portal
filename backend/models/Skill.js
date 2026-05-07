const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    skillName: { type: String, required: true, trim: true },
    level:     { type: Number, required: true, min: 0, max: 100 },
    category:  { type: String, required: true },
    experience:{ type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Skill", skillSchema);
