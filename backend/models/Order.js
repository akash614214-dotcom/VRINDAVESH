const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },
    items: [
      {
        productId: { type: String, required: true },
        productName: { type: String, required: true },
        size: { type: String, default: "M" },
        color: { type: String, default: "" },
        image: { type: String, default: "" },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true, min: 0 }
      }
    ],
    shippingAddress: {
      fullName: { type: String, required: true },
      contact: { type: String, required: true },
      alternativeContact: { type: String, default: "" },
      addressLine: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pinCode: { type: String, required: true }
    },
    notes: {
      type: String,
      default: ""
    },
    cancellationReason: {
      type: String,
      default: ""
    },
    estimatedDelivery: {
      type: Date,
      default: () => new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    couponCode: {
      type: String,
      default: ""
    },
    discountAmount: {
      type: Number,
      default: 0,
      min: 0
    },
    paymentMethod: {
      type: String,
      enum: ["UPI", "Card", "NetBanking", "COD"],
      default: "UPI"
    },
    status: {
      type: String,
      enum: [
        "Order Placed",
        "Confirmed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled"
      ],
      default: "Order Placed"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
