const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true
    },
    contact: {
      type: String,
      required: [true, "Contact number is required"],
      trim: true
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"]
    },
    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer"
    },
    wishlist: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        subCat: { type: String, default: "" },
        price: { type: Number, required: true },
        mrp: { type: Number, default: 0 },
        discount: { type: Number, default: 0 },
        size: { type: String, default: "M" },
        color: { type: String, default: "" },
        image: { type: String, default: "" }
      }
    ],
    cart: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        subCat: { type: String, default: "" },
        price: { type: Number, required: true },
        mrp: { type: Number, default: 0 },
        size: { type: String, default: "M" },
        color: { type: String, default: "" },
        image: { type: String, default: "" },
        quantity: { type: Number, default: 1, min: 1 }
      }
    ],
    savedAddress: {
      fullName: { type: String, default: "" },
      contact: { type: String, default: "" },
      alternativeContact: { type: String, default: "" },
      addressLine: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      pinCode: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

// Hash password automatically before saving a user
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Helper method to verify password during login
userSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
