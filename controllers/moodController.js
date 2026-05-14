const Mood = require("../models/Mood");
const User = require("../models/User");

// @desc    Log a mood
// @route   POST /api/moods
// @access  Public
const logMood = async (req, res, next) => {
  try {
    const { userId, mood, intensity, note } = req.body;

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const moodLog = await Mood.create({ userId, mood, intensity, note });

    res.status(201).json({
      success: true,
      message: "Mood logged successfully",
      data: moodLog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all mood logs for a user
// @route   GET /api/moods/:userId
// @access  Public
const getUserMoods = async (req, res, next) => {
  try {
    const moods = await Mood.find({ userId: req.params.userId }).sort({
      loggedAt: -1,
    });

    res.status(200).json({
      success: true,
      count: moods.length,
      data: moods,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get mood statistics/summary for a user
// @route   GET /api/moods/stats/:userId
// @access  Public
const getMoodStats = async (req, res, next) => {
  try {
    const moods = await Mood.find({ userId: req.params.userId });

    if (moods.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No mood data found for this user",
        data: {},
      });
    }

    // Count frequency of each mood
    const moodCount = {};
    let totalIntensity = 0;

    moods.forEach((entry) => {
      moodCount[entry.mood] = (moodCount[entry.mood] || 0) + 1;
      totalIntensity += entry.intensity;
    });

    // Find most frequent mood
    const mostFrequentMood = Object.keys(moodCount).reduce((a, b) =>
      moodCount[a] > moodCount[b] ? a : b
    );

    const averageIntensity = (totalIntensity / moods.length).toFixed(2);

    // Get last 7 days of mood logs
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentMoods = moods.filter((m) => m.loggedAt >= sevenDaysAgo);

    res.status(200).json({
      success: true,
      data: {
        totalLogs: moods.length,
        mostFrequentMood,
        averageIntensity: parseFloat(averageIntensity),
        moodBreakdown: moodCount,
        last7DaysCount: recentMoods.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a mood log
// @route   PUT /api/moods/:id
// @access  Public
const updateMood = async (req, res, next) => {
  try {
    const { mood, intensity, note } = req.body;

    const moodLog = await Mood.findByIdAndUpdate(
      req.params.id,
      { mood, intensity, note },
      { new: true, runValidators: true }
    );

    if (!moodLog) {
      return res.status(404).json({
        success: false,
        message: "Mood log not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Mood log updated successfully",
      data: moodLog,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a mood log
// @route   DELETE /api/moods/:id
// @access  Public
const deleteMood = async (req, res, next) => {
  try {
    const moodLog = await Mood.findByIdAndDelete(req.params.id);

    if (!moodLog) {
      return res.status(404).json({
        success: false,
        message: "Mood log not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Mood log deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { logMood, getUserMoods, getMoodStats, updateMood, deleteMood };
