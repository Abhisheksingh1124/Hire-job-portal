const User = require("../models/User");

exports.updateProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.name = req.body.name || user.name;

    user.skills = req.body.skills || user.skills;

    user.education = req.body.education || user.education;

    user.experience = req.body.experience || user.experience;

    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      updatedUser
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};