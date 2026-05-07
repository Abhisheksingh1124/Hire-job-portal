const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  updateProfile
} = require("../controllers/userController");

router.get("/profile", protect, (req, res) => {

  res.status(200).json({
    success: true,
    user: req.user
  });

});

router.put("/update", protect, updateProfile);

module.exports = router;