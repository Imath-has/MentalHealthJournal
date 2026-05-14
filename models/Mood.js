const mongoose = require("mongoose");

const moodSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    mood: {
      type: String,
      enum: {
        values: ["happy", "sad", "anxious", "calm", "angry", "confused", "hopeful", "tired"],
        message: "{VALUE} is not a valid mood",
      },
      required: [true, "Mood is required"],
    },
    intensity: {
      type: Number,
      required: [true, "Intensity is required"],
      min: [1, "Intensity must be at least 1"],
      max: [10, "Intensity cannot exceed 10"],
    },
    note: {
      type: String,
      maxlength: [300, "Note cannot exceed 300 characters"],
      default: "",
    },
    loggedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Mood", moodSchema);
