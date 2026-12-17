const crypto = require("crypto");
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

function getJwtSecret() {
  return process.env.JWT_SECRET || "vrindavesh_dev_secret_change_in_prod";
}

function createToken(userId, extraClaims = {}, expiresIn = "7d") {
  return jwt.sign({ id: userId, ...extraClaims }, getJwtSecret(), { expiresIn });
}

function safeCompareSecret(provided, expected) {
  const hashA = crypto.createHash("sha256").update(String(provided || "")).digest();
  const hashB = crypto.createHash("sha256").update(String(expected || "")).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, contact, password } = req.body;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const cleanContact = String(contact || "").replace(/\D/g, "");

    if (!fullName || fullName.trim().length < 2) {
      return res.status(400).json({ message: "Full name must be at least 2 characters." });
    }
    if (!email || !emailPattern.test(email)) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }
    if (cleanContact.length < 10 || cleanContact.length > 15) {
      return res.status(400).json({ message: "Please provide a valid mobile number." });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: email.toLowerCase(),
      contact: cleanContact,
      password
    });
    const token = createToken(user._id);

    res.status(201).json({
      message: "Account created successfully.",
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, contact: user.contact, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login (accepts email or contact number)
router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({ message: "Email/contact and password are required." });
    }

    const user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { contact: identifier }]
    });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = createToken(user._id);
    res.json({
      message: "Login successful.",
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, contact: user.contact, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/admin/login -> Step 1: Verify admin email & password
router.post("/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Admin email and password are required." });
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase(), role: "admin" });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid admin email or password." });
    }

    const challengeToken = createToken(user._id, { step: "admin_secret_pending" }, "10m");
    res.json({
      message: "Credentials verified. Enter secret key to complete login.",
      challengeToken
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/admin/verify-secret -> Step 2: Verify admin secret key
router.post("/admin/verify-secret", async (req, res) => {
  try {
    const { challengeToken, secretKey } = req.body;
    if (!challengeToken || !secretKey) {
      return res.status(400).json({ message: "Challenge token and secret key are required." });
    }

    const expectedSecret = process.env.ADMIN_SECRET_KEY;
    if (!expectedSecret) {
      return res.status(500).json({ message: "Admin secret key is not configured on the server." });
    }

    let decoded;
    try {
      decoded = jwt.verify(challengeToken, getJwtSecret());
    } catch {
      return res.status(401).json({ message: "Verification step expired. Please sign in again." });
    }

    if (decoded.step !== "admin_secret_pending") {
      return res.status(401).json({ message: "Invalid verification token." });
    }

    if (!safeCompareSecret(String(secretKey).trim(), String(expectedSecret).trim())) {
      return res.status(401).json({ message: "Invalid secret key." });
    }

    const user = await User.findById(decoded.id);
    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const token = createToken(user._id, { role: "admin", adminVerified: true }, "7d");
    res.json({
      message: "Admin access granted.",
      token,
      user: { id: user._id, fullName: user.fullName, email: user.email, contact: user.contact, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
