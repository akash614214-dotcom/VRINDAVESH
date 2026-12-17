const jwt = require("jsonwebtoken");

// Verifies JWT token and attaches req.userId for user-specific routes
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "Please log in to continue." });
  }

  try {
    const secret = process.env.JWT_SECRET || "vrindavesh_dev_secret_change_in_prod";
    const decoded = jwt.verify(token, secret);
    req.userId = decoded.id;
    req.adminVerified = Boolean(decoded.adminVerified);
    next();
  } catch {
    return res.status(401).json({ message: "Session expired. Please log in again." });
  }
}

module.exports = requireAuth;
