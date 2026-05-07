const express    = require("express");
const router     = express.Router();
const multer     = require("multer");
const path       = require("path");
const protect    = require("../middleware/authMiddleware");
const { uploadResume, getResume, analyzeResume, deleteResume } = require("../controllers/resumeController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename:    (req, file, cb) => cb(null, Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) =>
    file.mimetype === "application/pdf" ? cb(null, true) : cb(new Error("Only PDF files allowed"), false),
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post  ("/upload",  protect, upload.single("resume"), uploadResume);
router.get   ("/mine",    protect, getResume);
router.post  ("/analyze", protect, analyzeResume);
router.delete("/delete",  protect, deleteResume);

module.exports = router;
