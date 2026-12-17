const express = require("express");
const Order = require("../models/Order");
const User = require("../models/User");
const Offer = require("../models/Offer");
const Review = require("../models/Review");
const requireAuth = require("../middleware/authMiddleware");

const router = express.Router();

// All order routes require a logged-in user
router.use(requireAuth);

// POST /api/orders -> Supports Cart checkout, Buy Now, and Coupon Discount
router.post("/", async (req, res) => {
  try {
    const {
      shippingAddress,
      paymentMethod = "UPI",
      items: directItems,
      notes = "",
      couponCode = ""
    } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    const isBuyNow = Array.isArray(directItems) && directItems.length > 0;
    const sourceItems = isBuyNow ? directItems : user.cart;

    if (!sourceItems || sourceItems.length === 0) {
      return res.status(400).json({ message: "No items to order." });
    }

    const items = sourceItems.map((c) => ({
      productId: String(c.productId || c.id),
      productName: c.productName || c.name,
      size: c.size || "M",
      color: c.color || "",
      image: c.image || "",
      quantity: Number(c.quantity) || 1,
      price: Number(c.price)
    }));

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let discountAmount = 0;
    let appliedCode = "";

    if (couponCode) {
      const now = new Date();
      const offer = await Offer.findOne({
        code: String(couponCode).trim().toUpperCase(),
        isActive: true,
        $or: [{ validTill: null }, { validTill: { $gte: now } }]
      });
      if (offer && subtotal >= (offer.minOrderAmount || 0)) {
        appliedCode = offer.code;
        discountAmount =
          offer.discountType === "percent"
            ? Math.round((subtotal * offer.discountValue) / 100)
            : Math.min(offer.discountValue, subtotal);
      }
    }

    const totalAmount = Math.max(0, subtotal - discountAmount);

    const order = await Order.create({
      user: user._id,
      items,
      shippingAddress,
      notes,
      couponCode: appliedCode,
      discountAmount,
      totalAmount,
      paymentMethod
    });

    // Save user's latest shipping address & PIN code so they don't have to re-enter it
    if (shippingAddress) {
      user.savedAddress = {
        fullName: shippingAddress.fullName || user.fullName,
        contact: shippingAddress.contact || user.contact,
        alternativeContact: shippingAddress.alternativeContact || "",
        addressLine: shippingAddress.addressLine || "",
        city: shippingAddress.city || "",
        state: shippingAddress.state || "",
        pinCode: shippingAddress.pinCode || ""
      };
    }

    // Clear cart only when ordering from cart (not direct Buy Now)
    if (!isBuyNow) {
      user.cart = [];
    }
    await user.save();

    res.status(201).json({
      message: "Order placed successfully.",
      order,
      savedAddress: user.savedAddress
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/orders/my -> Fetch logged-in user's order history
router.get("/my", async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/orders/:orderId/cancel -> Cancel an order before it is shipped
router.patch("/:orderId/cancel", async (req, res) => {
  try {
    const { reason = "Cancelled by customer" } = req.body;
    const order = await Order.findOne({ _id: req.params.orderId, user: req.userId });
    if (!order) return res.status(404).json({ message: "Order not found." });

    const cancellable = ["Order Placed", "Confirmed", "Processing"];
    if (!cancellable.includes(order.status)) {
      return res.status(400).json({
        message: `Order cannot be cancelled once it is ${order.status}.`
      });
    }

    order.status = "Cancelled";
    order.cancellationReason = reason;
    await order.save();

    res.json({ message: "Order cancelled successfully.", order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/orders/:orderId/review -> Submit rating & comment after Delivered
router.post("/:orderId/review", async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const order = await Order.findOne({ _id: req.params.orderId, user: req.userId });
    if (!order) return res.status(404).json({ message: "Order not found." });
    if (order.status !== "Delivered") {
      return res.status(400).json({ message: "You can review an order only after it is Delivered." });
    }
    if (!rating || !comment || !comment.trim()) {
      return res.status(400).json({ message: "Please provide both a star rating and a comment." });
    }

    const user = await User.findById(req.userId).select("fullName");
    const firstItem = order.items[0] || {};
    const review = await Review.create({
      user: req.userId,
      order: order._id,
      productId: firstItem.productId || "general",
      productName: firstItem.productName || "Vrindavesh Order",
      customerName: user?.fullName || order.shippingAddress?.fullName || "Verified Buyer",
      rating: Number(rating),
      comment: comment.trim()
    });

    res.status(201).json({ message: "Thank you for your review!", review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
