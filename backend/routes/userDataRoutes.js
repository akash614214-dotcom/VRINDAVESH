const express = require("express");
const User = require("../models/User");
const requireAuth = require("../middleware/authMiddleware");

const router = express.Router();

// All routes below require a logged-in user
router.use(requireAuth);

// GET /api/user/state -> Fetch current user's wishlist, cart, and savedAddress
router.get("/state", async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("wishlist cart savedAddress");
    if (!user) return res.status(404).json({ message: "User not found." });
    res.json({ wishlist: user.wishlist, cart: user.cart, savedAddress: user.savedAddress || {} });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/user/address -> Save or update user's full address and PIN code
router.put("/address", async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    user.savedAddress = {
      ...(user.savedAddress?.toObject ? user.savedAddress.toObject() : user.savedAddress || {}),
      ...req.body
    };
    await user.save();
    res.json({ savedAddress: user.savedAddress });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/user/wishlist/toggle -> Add or remove item from user's wishlist
router.post("/wishlist/toggle", async (req, res) => {
  try {
    const item = req.body;
    const productId = String(item.productId || item.id);
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    const existingIndex = user.wishlist.findIndex((w) => w.productId === productId);
    let added = false;

    if (existingIndex > -1) {
      user.wishlist.splice(existingIndex, 1);
    } else {
      user.wishlist.push({
        productId,
        name: item.name,
        subCat: item.subCat || "",
        price: item.price,
        mrp: item.mrp || 0,
        discount: item.discount || 0,
        size: item.size || "M",
        color: item.color || "",
        image: item.image || ""
      });
      added = true;
    }

    await user.save();
    res.json({ added, wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/user/cart/add -> Add item or increase quantity in user's cart
router.post("/cart/add", async (req, res) => {
  try {
    const item = req.body;
    const productId = String(item.productId || item.id);
    const size = item.size || "M";
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    const existing = user.cart.find((c) => c.productId === productId && c.size === size);
    if (existing) {
      existing.quantity += 1;
    } else {
      user.cart.push({
        productId,
        name: item.name,
        subCat: item.subCat || "",
        price: item.price,
        mrp: item.mrp || 0,
        size,
        color: item.color || "",
        image: item.image || "",
        quantity: 1
      });
    }

    await user.save();
    res.json({ cart: user.cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/user/cart/update -> Update item quantity or remove if <= 0
router.patch("/cart/update", async (req, res) => {
  try {
    const { productId, size = "M", quantity } = req.body;
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    const idx = user.cart.findIndex(
      (c) => c.productId === String(productId) && c.size === size
    );
    if (idx === -1) return res.status(404).json({ message: "Item not in cart." });

    if (quantity <= 0) {
      user.cart.splice(idx, 1);
    } else {
      user.cart[idx].quantity = quantity;
    }

    await user.save();
    res.json({ cart: user.cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
