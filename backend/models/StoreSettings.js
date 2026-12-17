const mongoose = require("mongoose");

const storeSettingsSchema = new mongoose.Schema(
  {
    freeShippingAbove: {
      type: Number,
      default: 0,
      min: 0
    },
    shippingCharge: {
      type: Number,
      default: 0,
      min: 0
    },
    titefitCharge: {
      type: Number,
      default: 0,
      min: 0
    },
    codEnabled: {
      type: Boolean,
      default: true
    },
    announcementText: {
      type: String,
      default: "",
      trim: true
    },
    supportEmail: {
      type: String,
      default: "",
      trim: true
    },
    supportPhone: {
      type: String,
      default: "",
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("StoreSettings", storeSettingsSchema);
