require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const seedAdminAndDefaults = require("./utils/seedAdminAndDefaults");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const contactRoutes = require("./routes/contactRoutes");
const userDataRoutes = require("./routes/userDataRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const storefrontRoutes = require("./routes/storefrontRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Vrindavesh Backend" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/user", userDataRoutes);
app.use("/api/admin/upload", uploadRoutes);
app.use("/api/store", storefrontRoutes);
app.use("/api/admin", adminRoutes);

// Connect MongoDB first, seed defaults, then start server
connectDB()
  .then(async () => {
    await seedAdminAndDefaults();
    app.listen(PORT, () => {
      console.log(`Vrindavesh server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
