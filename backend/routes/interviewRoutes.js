const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  generateQuestions,
  saveResult,
  getStats,
  mockInterview,
} = require("../controllers/interviewController");

router.post("/generate", generateQuestions);
router.post("/save-result", protect, saveResult);
router.get("/stats", protect, getStats);
router.post("/mock", mockInterview);

module.exports = router;
