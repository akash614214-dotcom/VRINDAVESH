# Vrindavesh

Full-stack e-commerce web application for **Vrindavesh** — an Indian traditional wear storefront featuring curated collections, custom **TiteFit** sizing, user accounts, order tracking, and a single-admin management dashboard.

---

## Features

### Customer Storefront
- **Landing Page (`frontend/main/`):** Hero showcase, featured collections, gallery modal, About Us, and Contact Us form.
- **Collection & Search (`frontend/collection/`):** Promotional banners, category filters, accordion filter sidebar, and client-side search.
- **Product Detail (`frontend/product/`):** Multi-image gallery with thumbnails, standard size & custom **TiteFit (cm)** sizing, colour selection, Add to Cart, Wishlist, and Buy Now.
- **Authentication (`frontend/login/`):** Registration and login with JWT-based session handling and smart redirects.
- **Order Tracking (`frontend/orders/`):** Multi-step order status tracking, estimated delivery details, and order cancellation.

### Single-Admin Panel (`frontend/admin/`)
- **Dashboard & Reports:** Overview metrics, activity logs, and sales/inventory reports (`admin.html`, `reports.html`, `activity.html`).
- **Catalog Management:** Products, categories, inventory, and product reviews (`products.html`, `categories.html`, `inventory.html`, `reviews.html`).
- **Storefront & Promotions:** Banners/content, coupons/offers, and store settings (`content.html`, `coupons.html`, `settings.html`).
- **Operations:** Orders, customers, payments, shipping, notifications, and admin profile (`orders.html`, `customers.html`, `payments.html`, `shipping.html`, `notifications.html`, `profile.html`).

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js (`^4.21.2`)
- **Database:** MongoDB with Mongoose (`^8.9.5`)
- **Authentication & Security:** JSON Web Tokens (`jsonwebtoken`), `bcryptjs`
- **Media Uploads:** `multer`, `cloudinary`

---

## Project Structure

```text
.
├── .gitignore
├── README.md
├── PRD.md
├── ADMIN_PANEL_GUIDE.md
├── dharmiya-website-requirements.md
├── backend/
│   ├── config/
│   │   ├── cloudinary.js
│   │   └── db.js
│   ├── middleware/
│   │   ├── adminMiddleware.js
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Banner.js
│   │   ├── Category.js
│   │   ├── ContactMessage.js
│   │   ├── Offer.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   ├── Review.js
│   │   ├── StoreSettings.js
│   │   └── User.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── storefrontRoutes.js
│   │   ├── uploadRoutes.js
│   │   └── userDataRoutes.js
│   ├── utils/
│   │   └── seedAdminAndDefaults.js
│   ├── package.json
│   └── server.js
└── frontend/
    ├── admin/          # Admin dashboard pages, styles, and shell script
    ├── assets/         # Brand logos, banners, and product imagery
    ├── collection/     # Collection listing, filters, and search
    ├── login/          # Login & registration
    ├── main/           # Home / landing page
    ├── orders/         # Order history & tracking
    ├── product/        # Product detail & sizing
    └── shared/         # Shared profile menu, terms, and user store utilities
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended, for `--watch` support in dev mode)
- **MongoDB** (local instance or MongoDB Atlas connection URI)
- **Cloudinary** account (optional, for admin image uploads)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `backend/.env` file with the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# Single-admin seed credentials
ADMIN_EMAIL=admin@vrindavesh.com
ADMIN_PASSWORD=your_secure_password
ADMIN_NAME=Vrindavesh Admin
ADMIN_CONTACT=0000000000

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

```bash
# Development (auto-reloads on file changes)
npm run dev

# Production
npm start
```

The server connects to MongoDB, seeds default data and the admin account, and listens on `http://localhost:5000` (health check at `GET /api/health`).

### 2. Frontend

Open `frontend/main/index.html` using a local static server (such as VS Code Live Server or `npx serve frontend`) while the backend is running.

---

## API Routes Overview

| Base Path | Purpose |
| :--- | :--- |
| `/api/health` | Server health check |
| `/api/auth` | User registration, login, and authentication |
| `/api/products` | Product catalog & details |
| `/api/store` | Storefront banners, categories, offers, and settings |
| `/api/user` | Per-user cart, wishlist, and saved addresses |
| `/api/orders` | Order creation, tracking, and cancellation |
| `/api/contact` | Contact form submissions |
| `/api/admin` | Admin dashboard, catalog, order, and settings management |
| `/api/admin/upload` | Image uploads via Multer & Cloudinary |

---

## Additional Documentation

- [PRD.md](PRD.md) — Product Requirements Document
- [ADMIN_PANEL_GUIDE.md](ADMIN_PANEL_GUIDE.md) — Single-Admin Panel architecture and workflow
- [dharmiya-website-requirements.md](dharmiya-website-requirements.md) — Website requirements specification
- [backend/README.md](backend/README.md) — Backend phase notes
