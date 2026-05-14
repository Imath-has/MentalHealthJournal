const express = require("express");
const router = express.Router();
const {
  createJournal,
  getUserJournals,
  getJournalById,
  updateJournal,
  deleteJournal,
} = require("../controllers/journalController");

// POST create journal
router.route("/").post(createJournal);

// GET single journal entry by entry ID
router.route("/entry/:id").get(getJournalById);

// GET all journals for a user
router.route("/:userId").get(getUserJournals);

// PUT / DELETE specific journal entry
router.route("/:id").put(updateJournal).delete(deleteJournal);

module.exports = router;
