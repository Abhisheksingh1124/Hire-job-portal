const express = require("express");
const router  = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  addToShortlist, getShortlist, updateShortlist,
  removeFromShortlist, getShortlistStats,
} = require("../controllers/shortlistController");

router.post  ("/shortlist/add",           protect, addToShortlist);
router.get   ("/shortlist",               protect, getShortlist);
router.get   ("/shortlist/stats",         protect, getShortlistStats);
router.put   ("/shortlist/update/:id",    protect, updateShortlist);
router.delete("/shortlist/remove/:id",    protect, removeFromShortlist);

module.exports = router;
