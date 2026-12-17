# Vrindavesh — Complete Admin Panel Guide & Workflow

> **Purpose:** Blueprint for building the **Single-Admin Panel** for **Vrindavesh** (`frontend/admin/` + `backend/`), based on an analysis of your existing codebase, schemas, and [PRD.md](PRD.md).  
> **Admin Model:** **1 Single Admin** controls Products, Categories, Banners, Offers, Orders, Reports, and Store Settings.

---

## 1. Current Project Analysis (What Already Exists vs. What Admin Needs)

### 1.1 What Is Already Built in Your Workspace
| Layer | Existing Files | What Works Today |
| :--- | :--- | :--- |
| **Main Website** | `frontend/main/index.html`, `styles.css`, `script.js` | Hero, Our Collections, Gallery modal, About Us, Contact Us, Footer |
| **Auth** | `frontend/login/login.html`, `auth.css`, `auth.js` | Register, Login, JWT session, smart redirect back |
| **Collection** | `frontend/collection/collection.html`, `collection.css`, `collection.js` | 4 banners, 5 circle categories, accordion sidebar, Fuse.js search, filters |
| **Product Detail** | `frontend/product/product.html`, `product.css`, `product.js` | 4 thumbnails + arrows, Standard + TiteFit (cm), Colour, Add to Cart, Buy Now |
| **Order Tracking** | `frontend/orders/orders.html`, `orders.css`, `orders.js` | 6-step status bar, estimated delivery, next steps, Cancel Order |
| **Backend & DB** | `backend/server.js`, `models/` (`User`, `Product`, `Order`, `ContactMessage`), `routes/` | Auth, Per-user Wishlist/Cart/SavedAddress, Orders, Contact APIs |

### 1.2 Gaps That the Admin Panel Will Solve
1. **Static → Live Database:** Right now `collection.js` and `product.js` use static arrays (`SAMPLE_PRODUCTS` / `CATALOG_ITEMS`), and banners/categories are hardcoded in HTML/JS. Admin will manage all of these in **MongoDB**.
2. **Image Uploads:** `Product.js` has `images: [String]`, ready for **Cloudinary** multi-image uploads.
3. **Single-Admin Protection:** `User.js` already has `role: ["customer", "admin"]`, but we need a `requireAdmin` middleware so **only the single admin** can access admin routes.
4. **Availability & Specific Requirements:** `Product.js` needs `isAvailable` (Available / Not Available toggle), `titefitAvailable`, `specifications`, and `careInstructions`.

---

## 2. Single-Admin Security & Login Workflow

- **Only 1 Admin Account:** Public registration (`POST /api/auth/register`) always sets `role: "customer"`. The single admin account is seeded securely via `backend/.env` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`).
- **Two-Layer Protection:**
  1. `requireAuth` (`backend/middleware/authMiddleware.js`) verifies the JWT token.
  2. `requireAdmin` (new middleware) checks `user.role === "admin"` in MongoDB before allowing any create, update, delete, or report request.
- **Admin Entry Page:** `frontend/admin/admin.html` (clean Warm Ivory `#F8F4EC` + Deep Maroon `#641E2B` + Antique Gold `#B08A4A` dashboard).

---

## 3. Complete Admin Features (Designed for Easy Manual Work)

### 3.1 Dashboard Overview & Daily / Monthly Reports
| Report / Metric | What Admin Sees | Why It Helps |
| :--- | :--- | :--- |
| **Today's Snapshot** | Today's orders, today's revenue, pending orders to pack, low-stock count | Know what needs attention in 5 seconds |
| **Daily Report** | Filter by any date: total orders, delivered vs. cancelled, UPI vs. COD vs. Card totals | Easy daily cash & online tally |
| **Monthly Report** | Month-by-month revenue, total orders, best-selling products, category-wise breakdown | Track festive spikes (Janmashtami, Diwali, Wedding) |
| **1-Click CSV Export** | Download Daily or Monthly report as `.csv` (opens in Excel / Google Sheets) | Zero manual calculation needed |

---

### 3.2 Product Management (Full Details + Multiple Photos + Availability)
To keep manual data entry **fast and effortless**, the Add/Edit Product form should include:

| Field Group | Fields Included | Easy Manual-Work Helpers |
| :--- | :--- | :--- |
| **Basic Info** | `productName`, `mainCategory`, `subcategory`, `productType` | Cascading dropdowns (pick Main Category → Subcategory auto-fills) |
| **Pricing & Stock** | `price`, `discountPrice`, `stock`, `isAvailable` | Auto-calculates `% OFF`; **1-click Available / Not Available toggle** |
| **Multiple Photos** | `images[]` (up to 6+ photos via **Cloudinary**) | Multi-file select, preview grid, click to set **Main Cover Photo**, remove any photo |
| **Sizes & TiteFit** | Standard checkboxes (`S, M, L, XL, XXL, Free Size`) + `titefitEnabled` toggle | 1 click to allow custom cm measurements (`Chest`, `Length`, `Shoulder`) |
| **Colors** | Multi-select swatches (`Ivory`, `Maroon`, `Saffron`, `Gold`, `White`, or custom) | Clickable color chips instead of typing |
| **Specific Requirements** | `fabric`, `occasion`, `washCare`, `dispatchDays`, `customNotes`, `description` | Optional preset templates (e.g., *"Dry Clean Only"*, *"Handloom Cotton"*) |
| **Quick Actions** | **Duplicate Product**, **Inline Stock/Price Edit**, **Availability Switch** | Copy an existing kurta to list a new color/design in 10 seconds |

> **Availability vs. Not Available:**  
> Turning `isAvailable` **OFF** (or setting `stock: 0`) marks the product as **Out of Stock / Unavailable** on `collection.html` and disables **Add to Cart / Buy Now** on `product.html`—without deleting your product data!

---

### 3.3 Dynamic Category & Sub-Category Management
Instead of editing HTML/JS whenever you want a new category:
- **New `Category` Model in MongoDB:**
  - `key` (e.g., `"mens"`, `"womens"`, `"handloom"`)
  - `title` (e.g., `"Men's Collection"`)
  - `circleImage` (Cloudinary URL for the circle on `collection.html`)
  - `groups`: `[{ heading: "A. Kurta Collection", items: ["Regular Kurta", ...] }]`
  - `isActive` (show/hide category on the store)
- **What Admin Can Do:**
  - Add a **new Main Category** (creates a new circle on `collection.html` + sidebar section).
  - Add/rename/remove **Sub-category Groups** and **Sub-items** inside any category.
  - Seeded initially with your 5 existing categories so nothing is lost.

---

### 3.4 Sequential Banner & Offer Management
- **New `Banner` Model in MongoDB:**
  - `title`, `imageUrl` (Cloudinary `12:2` wide banner), `targetUrl` (e.g. `collection.html?category=festivals`), `displayOrder` (`1, 2, 3, 4...`), `isActive` (toggle on/off).
- **New `Offer` / `Coupon` Model in MongoDB:**
  - `code` (e.g. `FESTIVE10`), `discountType` (`percent` or `flat`), `discountValue`, `minOrderAmount`, `isActive`, `validTill`.
  - Admin can also toggle a **Festive Sale** tag on products or create announcement bar messages for `index.html`.

---

### 3.5 Order Management (Connected to Customer `orders.html`)
| Admin Action | What Happens for Customer |
| :--- | :--- |
| **View All Orders** | Filter by status (`Order Placed`, `Confirmed`, `Processing`, `Shipped`, `Out for Delivery`, `Delivered`, `Cancelled`) or search by Order ID / Customer name |
| **Inspect Full Details** | See ordered items, **TiteFit custom cm measurements**, **Delivery Address + PIN**, **Mobile + Alternative Contact**, **Payment Method**, and **Order Notes** |
| **Update Status & Estimate** | Change status dropdown (e.g. `Order Placed` → `Confirmed` → `Shipped`) and update `estimatedDelivery` date — customer's `orders.html` 6-step bar updates immediately |
| **Print Packing Slip** | 1-click print-friendly slip with address, items, and TiteFit measurements for tailoring/packing |

---

### 3.6 Other Essential Features to Include
1. **Store Settings (`StoreSettings` Model):**
   - Free shipping threshold (`₹[amount]`), standard shipping charge, **Cash on Delivery (COD) On/Off** switch, and homepage announcement bar text.
2. **Customer Directory (Read-Only):**
   - View registered customers (`fullName`, `email`, `contact`, `savedAddress.pinCode`, total orders placed).
3. **Contact Us Inbox (`ContactMessage` Model):**
   - Read messages submitted from `index.html#contact` and mark them as **Pending** / **Resolved**.
4. **Genuine Reviews Moderation:**
   - Approve or hide genuine customer reviews before they appear on `product.html`.

---

## 4. Complete End-to-End Admin Workflow

```mermaid
flowchart TD
    A["Single Admin Logs In (admin.html)"] --> B{"Admin Action"}
    B -->|"Categories"| C["Add/Edit Main Category & Subcategories -> MongoDB"]
    B -->|"Products"| D["Upload Multiple Photos (Cloudinary) + Details + Availability -> MongoDB"]
    B -->|"Banners & Offers"| E["Upload 12:2 Banners + Toggle Active Offers -> MongoDB"]
    B -->|"Orders"| F["View TiteFit/Address -> Update Status & Estimate -> MongoDB"]
    B -->|"Reports"| G["View Daily / Monthly Sales & Export CSV"]

    C --> H["collection.html updates Circles & Sidebar live"]
    D --> H
    D --> I["product.html shows Multi-Photos, Specs & Availability"]
    E --> H
    F --> J["Customer orders.html 6-Step Tracker updates live"]
```

---

## 5. Recommended Step-by-Step Build Plan

| Step | What We Build | Result |
| :--- | :--- | :--- |
| **Step 1** | `requireAdmin` middleware + single admin seed script + `StoreSettings`, `Category`, `Banner`, `Offer` models + updated `Product` schema | Secure admin backend foundation |
| **Step 2** | **Cloudinary** image upload route (`POST /api/admin/upload`) using `multer` | Multi-photo & banner uploads work |
| **Step 3** | Admin APIs (`products`, `categories`, `banners`, `offers`, `orders`, `reports/daily`, `reports/monthly`, `contacts`) | Complete backend ready |
| **Step 4** | Build `frontend/admin/admin.html` (Login + Sidebar Dashboard: Overview/Reports, Products, Categories, Banners/Offers, Orders, Customers, Inbox, Settings) | Full visual Admin Panel |
| **Step 5** | Connect `collection.js`, `product.js`, and `index.html` to fetch live data from MongoDB instead of static arrays | Website & Admin fully synced |
