const Skill = require("../models/Skill");

exports.addSkill = async (req, res) => {
  try {
    const { skillName, level, category, experience } = req.body;
    if (!skillName || level === undefined || !category || !experience)
      return res.status(400).json({ message: "All fields are required" });

    const skill = await Skill.create({ userId: req.user._id, skillName, level, category, experience });
    res.status(201).json({ success: true, skill });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSkills = async (req, res) => {
  try {
    const skills = await Skill.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, skills });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findOne({ _id: req.params.id, userId: req.user._id });
    if (!skill) return res.status(404).json({ message: "Skill not found" });

    const { skillName, level, category, experience } = req.body;
    if (skillName  !== undefined) skill.skillName  = skillName;
    if (level      !== undefined) skill.level      = level;
    if (category   !== undefined) skill.category   = category;
    if (experience !== undefined) skill.experience = experience;

    await skill.save();
    res.json({ success: true, skill });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!skill) return res.status(404).json({ message: "Skill not found" });
    res.json({ success: true, message: "Skill deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
