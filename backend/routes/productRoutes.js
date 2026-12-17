const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// GET /api/products (with optional category, size, color, search filters)
router.get("/", async (req, res) => {
  try {
    const { mainCategory, subcategory, productType, size, color, search } = req.query;
    const filter = {};

    if (mainCategory) filter.mainCategory = mainCategory;
    if (subcategory) filter.subcategory = subcategory;
    if (productType) filter.productType = productType;
    if (size) filter.availableSizes = size;
    if (color) filter.availableColors = color;
    if (search) {
      filter.$or = [
        { productName: { $regex: search, $options: "i" } },
        { productType: { $regex: search, $options: "i" } }
      ];
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products (Admin: create product)
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/products/:id (Admin: update product)
router.put("/:id", async (req, res) => {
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

// DELETE /api/products/:id (Admin: delete product)
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found." });
    res.json({ message: "Product deleted." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
