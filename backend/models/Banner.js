const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Banner title is required"],
      trim: true
    },
    imageUrl: {
      type: String,
      required: [true, "Banner image URL is required"],
      trim: true
    },
    targetUrl: {
      type: String,
      default: "",
      trim: true
    },
    targetProductId: {
      type: String,
      default: "",
      trim: true
    },
    displayOrder: {
      type: Number,
      default: 1
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Banner", bannerSchema);
