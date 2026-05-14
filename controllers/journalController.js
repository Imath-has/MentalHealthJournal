const Journal = require("../models/Journal");
const User = require("../models/User");

// @desc    Create a journal entry
// @route   POST /api/journals
// @access  Public
const createJournal = async (req, res, next) => {
  try {
    const { userId, title, content, mood, tags, isPrivate } = req.body;

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const journal = await Journal.create({
      userId,
      title,
      content,
      mood,
      tags,
      isPrivate,
    });

    res.status(201).json({
      success: true,
      message: "Journal entry created successfully",
      data: journal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all journal entries for a user
// @route   GET /api/journals/:userId
// @access  Public
const getUserJournals = async (req, res, next) => {
  try {
    const { mood, tag } = req.query;

    let filter = { userId: req.params.userId };

    // Optional filter by mood
    if (mood) filter.mood = mood;

    // Optional filter by tag
    if (tag) filter.tags = { $in: [tag] };

    const journals = await Journal.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: journals.length,
      data: journals,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single journal entry
// @route   GET /api/journals/entry/:id
// @access  Public
const getJournalById = async (req, res, next) => {
  try {
    const journal = await Journal.findById(req.params.id).populate(
      "userId",
      "name email"
    );

    if (!journal) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found",
      });
    }

    res.status(200).json({
      success: true,
      data: journal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a journal entry
// @route   PUT /api/journals/:id
// @access  Public
const updateJournal = async (req, res, next) => {
  try {
    const { title, content, mood, tags, isPrivate } = req.body;

    const journal = await Journal.findByIdAndUpdate(
      req.params.id,
      { title, content, mood, tags, isPrivate },
      { new: true, runValidators: true }
    );

    if (!journal) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Journal entry updated successfully",
      data: journal,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a journal entry
// @route   DELETE /api/journals/:id
// @access  Public
const deleteJournal = async (req, res, next) => {
  try {
    const journal = await Journal.findByIdAndDelete(req.params.id);

    if (!journal) {
      return res.status(404).json({
        success: false,
        message: "Journal entry not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Journal entry deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createJournal,
  getUserJournals,
  getJournalById,
  updateJournal,
  deleteJournal,
};
