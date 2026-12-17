const User = require("../models/User");
const Category = require("../models/Category");
const StoreSettings = require("../models/StoreSettings");

const DEFAULT_CATEGORIES = [
  {
    key: "mens",
    title: "Men's Collection",
    circleImage: "../assets/kurta.png",
    displayOrder: 1,
    groups: [
      {
        heading: "A. Kurta Collection",
        items: ["Regular Kurta", "Designer Kurta", "Cotton Kurta", "Silk Kurta", "White Kurta", "Embroidered Kurta", "Short Kurta", "Long Kurta"]
      },
      {
        heading: "B. Dhoti Collection",
        items: ["Cotton Dhoti", "Silk Dhoti", "White Dhoti", "Border Dhoti", "Designer Dhoti", "Ready-to-Wear Dhoti", "Bengali Dhoti", "South Indian Dhoti"]
      },
      {
        heading: "C. Kurta Dhoti Sets",
        items: ["White Kurta Dhoti Set", "Cotton Kurta Dhoti Set", "Silk Kurta Dhoti Set", "Designer Kurta Dhoti Set", "Festival Special Set"]
      },
      {
        heading: "D. Traditional Lower Wear",
        items: ["Pajama", "Churidar", "Aligarh Pajama", "White Pant", "Traditional Pants"]
      },
      {
        heading: "E. Religious & Puja Wear",
        items: ["Pujari Dress", "Janeu (जनेऊ)", "Angavastram", "Gamcha", "Uparna", "Pitambar", "Bhagwa Vastra", "पूजा धोती"]
      },
      {
        heading: "F. Men's Accessories",
        items: ["Traditional Dupatta", "Stoles", "Safa / Pagdi", "Religious Gamcha", "Cotton Shawl", "Kamarbandh"]
      }
    ]
  },
  {
    key: "womens",
    title: "Women's Collection",
    circleImage: "../assets/women.png",
    displayOrder: 2,
    groups: [
      {
        heading: "A. Saree Collection",
        items: ["Cotton Saree", "Silk Saree", "Banarasi Saree", "Kanjivaram Saree", "Chanderi Saree", "Bandhani Saree", "Printed Saree", "Traditional Puja Saree", "White Saree", "Red Saree"]
      },
      {
        heading: "B. Suit Collection",
        items: ["Salwar Suit", "Anarkali Suit", "Straight Suit", "Cotton Suit", "Silk Suit", "Palazzo Suit", "Churidar Suit", "Embroidered Suit"]
      },
      {
        heading: "C. Lehenga Collection",
        items: ["Traditional Lehenga", "Bridal Lehenga", "Festive Lehenga", "Silk Lehenga", "Designer Lehenga"]
      },
      {
        heading: "D. Traditional Wear",
        items: ["Ghagra Choli", "Dupatta", "Odhani", "Traditional Skirt", "Poshak", "Vrindavani Traditional Dress"]
      },
      {
        heading: "E. Religious & Puja Wear",
        items: ["Pujan Saree", "White Puja Saree", "Bhagwa Vastra", "Sadhvi Vastra", "Temple Wear", "Vrindavan Special Dress"]
      },
      {
        heading: "F. Women's Accessories",
        items: ["Traditional Shawl", "Stoles", "Chunri", "Religious Dupatta", "Cotton Gamcha"]
      }
    ]
  },
  {
    key: "kids",
    title: "Kids Collection",
    circleImage: "../assets/kid.png",
    displayOrder: 3,
    groups: [
      { heading: "A. Boys", items: ["Kids Kurta Pajama", "Kids Dhoti Kurta", "Kids Traditional Set", "Kids Sherwani", "Kids Pitambar"] },
      { heading: "B. Girls", items: ["Kids Lehenga", "Kids Ghagra Choli", "Kids Traditional Suit", "Kids Saree", "Kids Poshak"] },
      { heading: "C. Religious Kids Wear", items: ["Bal Gopal Dress", "Krishna Dress", "Radha Dress", "Ladoo Gopal Dress", "Janmashtami Special Dress"] }
    ]
  },
  {
    key: "religious",
    title: "Religious & Spiritual Collection",
    circleImage: "../assets/puja.png",
    displayOrder: 4,
    groups: [
      { heading: "Puja Vastra", items: ["Pitambar", "Dhoti", "Angavastram"] },
      { heading: "Janeu Collection", items: ["Cotton Janeu", "Yagyopavit"] },
      { heading: "Temple Wear", items: ["Pujari Dress", "Bhagwa Vastra"] },
      { heading: "Religious Cloth", items: ["Chunri", "Gamcha", "Uparna"] },
      { heading: "Deity Clothing", items: ["Laddu Gopal Poshak", "Thakur Ji Vastra"] },
      { heading: "Festival Wear", items: ["Janmashtami", "Holi", "Diwali Special"] }
    ]
  },
  {
    key: "festivals",
    title: "Festival & Special Collections",
    circleImage: "../assets/festival.png",
    displayOrder: 5,
    groups: [
      {
        heading: "Occasion Collections",
        items: ["Janmashtami Special", "Holi Special", "Diwali Collection", "Radha Ashtami Collection", "Wedding Collection", "Vivah Special", "Pujan & Anushthan Collection", "Daily Temple Wear", "Summer Collection", "Winter Collection"]
      }
    ]
  }
];

async function seedAdminAndDefaults() {
  // 1. Seed or sync single Admin account if ADMIN_EMAIL & ADMIN_PASSWORD are provided in backend/.env
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const normalizedEmail = adminEmail.trim().toLowerCase();
    const existingAdmin = await User.findOne({ role: "admin" });
    if (!existingAdmin) {
      await User.create({
        fullName: process.env.ADMIN_NAME || "Vrindavesh Admin",
        email: normalizedEmail,
        contact: process.env.ADMIN_CONTACT || "0000000000",
        password: adminPassword,
        role: "admin"
      });
      console.log(`Single admin account created for ${normalizedEmail}`);
    } else {
      let updated = false;
      if (existingAdmin.email !== normalizedEmail) {
        existingAdmin.email = normalizedEmail;
        updated = true;
      }
      if (!(await existingAdmin.comparePassword(adminPassword))) {
        existingAdmin.password = adminPassword;
        updated = true;
      }
      if (updated) {
        await existingAdmin.save();
        console.log(`Single admin account synced for ${normalizedEmail}`);
      }
    }
  }

  // 2. Seed default 5 categories once if empty
  const catCount = await Category.countDocuments();
  if (catCount === 0) {
    await Category.insertMany(DEFAULT_CATEGORIES);
    console.log("Default 5 Vrindavesh categories seeded.");
  }

  // 3. Seed default store settings once if empty
  const settingsCount = await StoreSettings.countDocuments();
  if (settingsCount === 0) {
    await StoreSettings.create({});
    console.log("Default store settings created.");
  }
}

module.exports = seedAdminAndDefaults;
