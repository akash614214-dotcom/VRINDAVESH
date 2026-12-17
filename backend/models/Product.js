const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true
    },
    mainCategory: {
      type: String,
      required: [true, "Main category is required"],
      trim: true
    },
    subcategory: {
      type: String,
      required: [true, "Subcategory is required"],
      trim: true
    },
    productType: {
      type: String,
      trim: true,
      default: ""
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0
    },
    discountPrice: {
      type: Number,
      default: 0,
      min: 0
    },
    availableSizes: {
      type: [String],
      enum: ["S", "M", "L", "XL", "XXL", "Free Size"],
      default: ["S", "M", "L", "XL", "XXL"]
    },
    availableColors: {
      type: [String],
      default: []
    },
    fabric: {
      type: String,
      trim: true,
      default: ""
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    titefitEnabled: {
      type: Boolean,
      default: true
    },
    occasion: {
      type: String,
      trim: true,
      default: ""
    },
    washCare: {
      type: String,
      trim: true,
      default: ""
    },
    dispatchDays: {
      type: String,
      trim: true,
      default: "2-3 business days"
    },
    customNotes: {
      type: String,
      trim: true,
      default: ""
    },
    images: {
      type: [String],
      default: []
    },
    description: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
