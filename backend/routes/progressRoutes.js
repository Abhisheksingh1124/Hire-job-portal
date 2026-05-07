const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { getProgress, getJobRecommendations, getAchievements, updateProfile } = require("../controllers/progressController");

router.get("/progress",          protect, getProgress);
router.get("/jobs/recommend",    protect, getJobRecommendations);
router.get("/achievements",      protect, getAchievements);
router.put("/profile",           protect, updateProfile);

module.exports = router;
