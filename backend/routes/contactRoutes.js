const express = require("express");
const ContactMessage = require("../models/ContactMessage");

const router = express.Router();

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { fullName, email, message } = req.body;
    if (!fullName || !email || !message) {
      return res.status(400).json({ message: "All fields are required." });
    }
    const saved = await ContactMessage.create({ fullName, email, message });
    res.status(201).json({ message: "Message received.", data: saved });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
