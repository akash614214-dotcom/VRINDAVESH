const User = require("../models/User");

// Ensures only the single Admin user (who completed 2-step verification) can access admin-only routes
async function requireAdmin(req, res, next) {
  try {
    if (!req.adminVerified) {
      return res.status(403).json({ message: "Access denied. Admin verification required." });
    }
    const user = await User.findById(req.userId).select("role");
    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }
    next();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = requireAdmin;
