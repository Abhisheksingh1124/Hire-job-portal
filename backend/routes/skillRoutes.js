const express = require("express");
const router  = express.Router();
const protect = require("../middleware/authMiddleware");
const { addSkill, getSkills, updateSkill, deleteSkill } = require("../controllers/skillController");

router.post  ("/add",           protect, addSkill);
router.get   ("/",              protect, getSkills);
router.put   ("/update/:id",    protect, updateSkill);
router.delete("/delete/:id",    protect, deleteSkill);

module.exports = router;
