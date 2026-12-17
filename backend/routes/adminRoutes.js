const express = require("express");
const requireAuth = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

const Product = require("../models/Product");
const Category = require("../models/Category");
const Banner = require("../models/Banner");
const Offer = require("../models/Offer");
const Order = require("../models/Order");
const User = require("../models/User");
const ContactMessage = require("../models/ContactMessage");
const StoreSettings = require("../models/StoreSettings");
const Review = require("../models/Review");

const router = express.Router();

// TEMP TESTING: Auth disabled temporarily for admin UI testing (re-enable before launch!)
// router.use(requireAuth, requireAdmin);

function summarizeOrders(orders) {
  const paymentTotals = { UPI: 0, Card: 0, NetBanking: 0, COD: 0 };
  let revenue = 0;
  let cancelledCount = 0;
  const itemCounts = {};

  orders.forEach((ord) => {
    if (ord.status === "Cancelled") {
      cancelledCount += 1;
      return;
    }
    revenue += ord.totalAmount || 0;
    if (paymentTotals[ord.paymentMethod] !== undefined) {
      paymentTotals[ord.paymentMethod] += ord.totalAmount || 0;
    }
    (ord.items || []).forEach((item) => {
      itemCounts[item.productName] = (itemCounts[item.productName] || 0) + (item.quantity || 1);
    });
  });

  const topProducts = Object.entries(itemCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, qty]) => ({ name, qty }));

  return {
    totalOrders: orders.length,
    activeOrders: orders.length - cancelledCount,
    cancelledCount,
    revenue,
    paymentTotals,
    topProducts
  };
}

// =========================================================
// 1. DASHBOARD SUMMARY & DAILY / MONTHLY REPORTS
// =========================================================
router.get("/reports/summary", async (req, res) => {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [todayOrders, pendingOrders, lowStockCount, totalProducts, totalCustomers] =
      await Promise.all([
        Order.find({ createdAt: { $gte: startOfToday } }),
        Order.countDocuments({ status: { $in: ["Order Placed", "Confirmed", "Processing"] } }),
        Product.countDocuments({ stock: { $lte: 5 } }),
        Product.countDocuments(),
        User.countDocuments({ role: "customer" })
      ]);

    const todaySummary = summarizeOrders(todayOrders);

    res.json({
      todayOrders: todaySummary.totalOrders,
      todayRevenue: todaySummary.revenue,
      pendingOrders,
      lowStockCount,
      totalProducts,
      totalCustomers
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/reports/daily", async (req, res) => {
  try {
    const dateStr = req.query.date || new Date().toISOString().slice(0, 10);
    const start = new Date(`${dateStr}T00:00:00.000Z`);
    const end = new Date(`${dateStr}T23:59:59.999Z`);

    const orders = await Order.find({ createdAt: { $gte: start, $lte: end } }).sort({ createdAt: -1 });
    res.json({ date: dateStr, ...summarizeOrders(orders), orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/reports/monthly", async (req, res) => {
  try {
    const monthStr = req.query.month || new Date().toISOString().slice(0, 7);
    const [year, month] = monthStr.split("-").map(Number);
    const start = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0));
    const end = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999));

    const orders = await Order.find({ createdAt: { $gte: start, $lte: end } }).sort({ createdAt: -1 });
    res.json({ month: monthStr, ...summarizeOrders(orders), orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================
// 2. PRODUCTS (CRUD + Availability Toggle + Duplicate)
// =========================================================
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/products/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: "Product not found." });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.patch("/products/:id/availability", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });

    product.isAvailable =
      typeof req.body.isAvailable === "boolean" ? req.body.isAvailable : !product.isAvailable;
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/products/:id/duplicate", async (req, res) => {
  try {
    const source = await Product.findById(req.params.id).lean();
    if (!source) return res.status(404).json({ message: "Product not found." });

    delete source._id;
    delete source.createdAt;
    delete source.updatedAt;
    source.productName = `${source.productName} (Copy)`;

    const copy = await Product.create(source);
    res.status(201).json(copy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found." });
    res.json({ message: "Product deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================
// 3. CATEGORIES (Dynamic Main & Sub-categories)
// =========================================================
router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/categories", async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/categories/:id", async (req, res) => {
  try {
    const updated = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: "Category not found." });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/categories/:id", async (req, res) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Category not found." });
    res.json({ message: "Category deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================
// 4. BANNERS & OFFERS
// =========================================================
router.get("/banners", async (req, res) => {
  try {
    const banners = await Banner.find().sort({ displayOrder: 1 });
    res.json(banners);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/banners", async (req, res) => {
  try {
    const banner = await Banner.create(req.body);
    res.status(201).json(banner);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/banners/:id", async (req, res) => {
  try {
    const updated = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Banner not found." });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/banners/:id", async (req, res) => {
  try {
    const deleted = await Banner.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Banner not found." });
    res.json({ message: "Banner deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/offers", async (req, res) => {
  try {
    const offers = await Offer.find().sort({ createdAt: -1 });
    res.json(offers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/offers", async (req, res) => {
  try {
    const offer = await Offer.create(req.body);
    res.status(201).json(offer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/offers/:id", async (req, res) => {
  try {
    const updated = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Offer not found." });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/offers/:id", async (req, res) => {
  try {
    const deleted = await Offer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Offer not found." });
    res.json({ message: "Offer deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// =========================================================
// 5. ORDERS MANAGEMENT
// =========================================================
router.get("/orders", async (req, res) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const orders = await Order.find(filter)
      .populate("user", "fullName email contact")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/orders/:id/status", async (req, res) => {
  try {
    const { status, estimatedDelivery } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found." });

    if (status) order.status = status;
    if (estimatedDelivery) order.estimatedDelivery = new Date(estimatedDelivery);
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// =========================================================
// 6. CUSTOMERS, CONTACT INBOX & STORE SETTINGS
// =========================================================
router.get("/customers", async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" })
      .select("fullName email contact savedAddress createdAt")
      .sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/contacts", async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/contacts/:id", async (req, res) => {
  try {
    await ContactMessage.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/settings", async (req, res) => {
  try {
    let settings = await StoreSettings.findOne();
    if (!settings) settings = await StoreSettings.create({});
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/settings", async (req, res) => {
  try {
    let settings = await StoreSettings.findOne();
    if (!settings) {
      settings = await StoreSettings.create(req.body);
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// =========================================================
// 7. GENUINE REVIEWS MODERATION
// =========================================================
router.get("/reviews", async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/reviews/:id", async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
