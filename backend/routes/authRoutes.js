const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

function createToken(userId) {
  const secret = process.env.JWT_SECRET || "vrindavesh_dev_secret_change_in_prod";
  return jwt.sign({ id: userId }, secret, { expiresIn: "7d" });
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

module.exports = router;
