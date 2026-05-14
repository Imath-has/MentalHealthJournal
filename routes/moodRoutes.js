const express = require("express");
const router = express.Router();
const {
  logMood,
  getUserMoods,
  getMoodStats,
  updateMood,
  deleteMood,
} = require("../controllers/moodController");

// POST log mood
router.route("/").post(logMood);

// GET mood statistics for a user
router.route("/stats/:userId").get(getMoodStats);

// GET all mood logs for a user
router.route("/:userId").get(getUserMoods);

// PUT / DELETE specific mood log
router.route("/:id").put(updateMood).delete(deleteMood);

module.exports = router;
