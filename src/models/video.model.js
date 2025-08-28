const mongoose = require("mongoose");
const { toJSON, paginate } = require("./plugins");

const videoSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
    },
    publisher: {
      type: String,
      required: true,
      trim: true,
    },
    producer: {
      type: String,
      required: true,
      trim: true,
    },
    genre: {
      type: String,
      required: true,
      trim: true,
    },
    ageRating: {
      type: String,
      enum: ["U", "PG", "12", "15", "18"],
      default: "PG",
    },
    tags: [String],
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// add plugin that converts mongoose to json
videoSchema.plugin(toJSON);
videoSchema.plugin(paginate);

/**
 * @typedef Video
 */
const Video = mongoose.model("Video", videoSchema);

module.exports = Video;
