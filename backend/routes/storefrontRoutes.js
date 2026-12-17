const express = require("express");
const Category = require("../models/Category");
const Banner = require("../models/Banner");
const Offer = require("../models/Offer");
const StoreSettings = require("../models/StoreSettings");
const Review = require("../models/Review");

const router = express.Router();

// GET /api/store/categories -> Active categories & subcategories for collection.html
router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ displayOrder: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/store/banners -> Active 12:2 sequential offer banners
router.get("/banners", async (req, res) => {
  try {
    const banners = await Banner.find({ isActive: true }).sort({ displayOrder: 1 });
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/store/offers -> Active, non-expired offers
router.get("/offers", async (req, res) => {
  try {
    const now = new Date();
    const offers = await Offer.find({
      isActive: true,
      $or: [{ validTill: null }, { validTill: { $gte: now } }]
    }).sort({ createdAt: -1 });
    res.json(offers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/store/settings -> Store shipping & TiteFit settings
router.get("/settings", async (req, res) => {
  try {
    const settings = await StoreSettings.findOne();
    res.json(settings || {});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/store/offers/validate -> Validate a coupon code during checkout
router.post("/offers/validate", async (req, res) => {
  try {
    const { code, orderAmount = 0 } = req.body;
    if (!code) return res.status(400).json({ message: "Please enter a coupon code." });

    const now = new Date();
    const offer = await Offer.findOne({
      code: String(code).trim().toUpperCase(),
      isActive: true,
      $or: [{ validTill: null }, { validTill: { $gte: now } }]
    });

    if (!offer) return res.status(404).json({ message: "Invalid or expired coupon code." });
    if (orderAmount < (offer.minOrderAmount || 0)) {
      return res.status(400).json({
        message: `Minimum order of ₹${offer.minOrderAmount} required for ${offer.code}.`
      });
    }

    const discountAmount =
      offer.discountType === "percent"
        ? Math.round((orderAmount * offer.discountValue) / 100)
        : Math.min(offer.discountValue, orderAmount);

    res.json({ valid: true, discountAmount, offer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/store/reviews/:productId -> Genuine approved reviews for a product
router.get("/reviews/:productId", async (req, res) => {
  try {
    const reviews = await Review.find({
      productId: req.params.productId,
      isApproved: true
    }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
