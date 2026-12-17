const express = require("express");
const multer = require("multer");
const requireAuth = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");
const {
  cloudinary,
  isCloudinaryConfigured,
  uploadBufferToCloudinary
} = require("../config/cloudinary");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) return cb(null, true);
    cb(new Error("Only image files are allowed."));
  }
});

// TEMP TESTING: Auth disabled temporarily for admin UI testing (re-enable before launch!)
// router.use(requireAuth, requireAdmin);

// POST /api/admin/upload -> Upload 1 to 8 images to Cloudinary
router.post("/", upload.array("images", 8), async (req, res) => {
  try {
    if (!isCloudinaryConfigured()) {
      return res.status(500).json({
        message:
          "Cloudinary credentials are missing in backend/.env (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)."
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "Please select at least one image to upload." });
    }

    const folderMap = {
      products: "vrindavesh/products",
      banners: "vrindavesh/banners",
      categories: "vrindavesh/categories"
    };
    const folder = folderMap[req.query.folder] || "vrindavesh/products";

    const uploaded = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer, folder))
    );

    res.status(201).json({
      message: `${uploaded.length} image(s) uploaded successfully.`,
      urls: uploaded.map((item) => item.url),
      images: uploaded
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/admin/upload -> Remove an image from Cloudinary by publicId
router.delete("/", async (req, res) => {
  try {
    const { publicId } = req.body;
    if (!publicId) return res.status(400).json({ message: "publicId is required." });
    await cloudinary.uploader.destroy(publicId);
    res.json({ message: "Image deleted from Cloudinary." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
