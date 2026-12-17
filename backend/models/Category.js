const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    circleImage: {
      type: String,
      default: ""
    },
    displayOrder: {
      type: Number,
      default: 1
    },
    isActive: {
      type: Boolean,
      default: true
    },
    groups: [
      {
        heading: { type: String, required: true, trim: true },
        items: { type: [String], default: [] }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Category", categorySchema);
