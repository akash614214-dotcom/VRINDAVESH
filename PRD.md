# Product Requirements Document (PRD) — Vrindavesh (Traditional Indian Wear E-Commerce Website)

> **Status:** Draft (Understanding & Planning Phase — No Code Yet)  
> **Brand Name:** Vrindavesh  
> **Target Market:** India (with potential international expansion in the future)

---

## 1. Product Overview & Vision

### 1.1 Purpose
Build a premium, modern, and trustworthy e-commerce website for **Vrindavesh**, an Indian traditional clothing brand specializing in authentic ethnic wear. The site must feel like a dedicated **Indian heritage clothing label**, not a generic fashion marketplace.

### 1.2 Core Product Categories
- Kurta
- Dhoti-Kurta Sets
- Traditional Men's Wear
- Pooja & Religious Wear
- Festive and Wedding Collections
- Ethnic Accessories *(future expansion)*

### 1.3 Brand Personality
`Premium` | `Traditional` | `Elegant` | `Authentic` | `Trustworthy`

**Core Brand Philosophy:**  
*"Keeping Indian tradition alive through timeless clothing, craftsmanship and contemporary elegance."*

---

## 2. Design System ("Rooted in Indian Heritage")

### 2.1 Color Palette

| Color Name | Hex Code | Usage |
| :--- | :--- | :--- |
| Warm Ivory | `#F8F4EC` | Main background |
| Sandstone Beige | `#E9DDCA` | Secondary backgrounds |
| Deep Maroon | `#641E2B` | Primary brand accent |
| Antique Gold | `#B08A4A` | Borders, icons, highlights |
| Dark Brown | `#30251F` | Text and headings |
| White | `#FFFFFF` | Product card / photo backgrounds |

### 2.2 Typography
- **Headings:** Playfair Display / Cormorant Garamond
- **Body Text:** Inter / Lato
- **Buttons:** Clean, modern sans-serif typography

### 2.3 Visual & UX Rules
- Use subtle cultural details (temple-inspired pillars, sandstone textures, arches, brass/floral motifs, warm sunlight) without cluttering the shopping experience.
- **Do NOT** use generic AI-generated e-commerce templates, excessive gradients, or unnecessary animations.
- **Do NOT** bake text, logos, or UI buttons inside background images—all text and buttons must be editable HTML.
- Keep product images realistic, consistent, and never stretched or distorted.
- Maintain accessible color contrast and polished mobile responsiveness.

---

## 3. User Roles

| Role | What They Do on the Website |
| :--- | :--- |
| **Customer (Guest or Logged-In)** | Browses clothes, filters products, checks PIN code delivery, adds to wishlist/cart, places orders, tracks order status, and submits genuine reviews. |
| **Administrator (Store Owner / Team)** | Manages products, categories, stock, discounts, orders, customers, homepage banners/announcements, and views store analytics. |

---

## 4. Functional Requirements

### 4.1 Homepage Sections (A–J)

| Section | Key Requirements |
| :--- | :--- |
| **A. Announcement Bar** | Slim top bar for active-only messages (e.g., *Free shipping above `₹[amount]`*, *New collection now available*). |
| **B. Navigation Header** | Brand logo, links (`Home`, `Shop`, `Kurta`, `Dhoti-Kurta`, `Collections`, `About Us`, `Contact`), plus `Search`, `Account`, `Wishlist`, and `Cart` icons. |
| **C. Hero Section** | Temple architecture + golden-hour sunlight + male model in kurta/dhoti (clean photo, no baked text). HTML headline (*"Rooted in Tradition. Designed for Today."*), supporting text, and CTAs (*Explore Collection*, *Shop Now*). |
| **D. Featured Categories** | Cards for *Kurta*, *Dhoti-Kurta Sets*, *Traditional Wear*, *Pooja Wear*, *Festive Collection* (image, name, short description, Explore button). |
| **E. Featured Products** | Grid with image, name, price, original price & discount % (if discounted), color options, wishlist button, Quick Add to Cart, and availability. |
| **F. Brand Story** | Heading: *"Tradition Woven Into Every Thread"* with lifestyle photography and short copy on heritage and fabric quality. |
| **G. Promotional Banner** | Seasonal/festive highlight (e.g., *"Celebrate Every Occasion in Indian Tradition."*) with *Explore Festive Collection* CTA. |
| **H. Customer Reviews** | Genuine reviews only (customer name, rating, review, product purchased). **No fake testimonials.** |
| **I. Newsletter** | Email subscription for new collections, launches, offers, and festive updates. |
| **J. Footer** | Logo & short description, quick links, categories, contact info, Shipping/Return/Privacy/Terms policies, social links, copyright. |

### 4.2 Shop / Collection Page
- Multi-column product grid on desktop; 2-column grid on mobile.
- **Search** products by keyword.
- **Filters:** Category, Price range, Size, Color, Availability.
- **Sorting:** Price, Newest, Popularity, Featured.

### 4.3 Product Details Page
- Multi-image gallery, product name, price & discount, description, and specifications.
- **Fabric details** and **Size guide** so buyers understand fabric, fit, and color before purchasing.
- Selectable **Sizes**, **Colors**, and **Quantity**.
- **PIN code** delivery availability checker.
- **Add to Cart** and **Buy Now** buttons.
- Shipping & return info, genuine customer reviews, and related products.

### 4.4 Cart, Checkout & Payments
- **Cart:** Product image, name, selected size, selected color, quantity controls, item price, remove option, subtotal, shipping charges, discount, final payable amount, and Checkout button (persistent & dynamically updated).
- **Checkout Flow (6 Steps):**
  1. Customer details
  2. Delivery address
  3. Shipping method
  4. Order summary
  5. Payment method
  6. Order confirmation
- **Payments:** UPI, Debit/Credit Cards, Net Banking, supported wallets, and Cash on Delivery *(if enabled)* via a trusted gateway (e.g., Razorpay). **Never store raw card details.**
- **Guest Checkout:** Supported to reduce friction.

### 4.5 User Accounts & Order Management
- **Auth:** Sign up, Login, Forgot password, optional Google OAuth.
- **Account Features:** Profile management, saved addresses, wishlist, order history.
- **Order Tracking & Actions:** View order details, track status, request cancellation (where permitted), request return/exchange per policy.
- **Order Statuses:** `Order Placed` → `Confirmed` → `Processing` → `Shipped` → `Out for Delivery` → `Delivered` *(plus `Cancelled` and `Return / Refund Processing`)*.

### 4.6 Admin Dashboard
- **Products:** Add/edit/delete products, multiple images, sizes/colors, prices, discounts, stock.
- **Orders:** View orders & customer details, update order status, handle cancellations/returns/refunds.
- **Categories:** Create/edit categories and collections.
- **Customers:** View registered customers and their order history.
- **Content:** Update homepage banners, featured products, promotions, announcements.
- **Analytics:** Total orders, revenue, pending orders, best-selling products, low-stock alerts.

---

## 5. Required Pages & Priority

| Page | Priority |
| :--- | :--- |
| Homepage | Essential |
| Shop / All Products | Essential |
| Category / Collection | Essential |
| Product Details | Essential |
| Cart | Essential |
| Checkout | Essential |
| Login / Signup | Essential |
| My Account | Essential |
| Order History | Essential |
| Shipping Policy | Essential |
| Return & Refund Policy | Essential |
| Privacy Policy | Essential |
| Terms & Conditions | Essential |
| Admin Dashboard | Essential |
| Wishlist | Important |
| About Us | Important |
| Contact Us | Important |

---

## 6. Proposed Technical Stack & Quality Standards

> *Note: This is a proposed architecture, to be finalized based on cost, maintainability, and expected traffic.*

- **Frontend:** React.js, Vite, Tailwind CSS, React Router, Lucide Icons
- **Backend:** Node.js, Express.js (REST APIs)
- **Database:** MongoDB (MongoDB Atlas)
- **Authentication:** Secure session/token-based auth (+ optional Google OAuth)
- **Media & Payments:** Cloudinary (image storage) + Razorpay (payments)
- **Hosting:** Vercel / Netlify (Frontend) + Node.js hosting (Backend)
- **Quality & UX Standards:** Fast loading, SEO-friendly URLs, optimized images, form validation, WhatsApp contact integration, clear loading/empty/error/success states.

---

## 7. Development Roadmap (5 Phases)

1. **Phase 1 — Brand & Design:** Finalize the visual logo for **Vrindavesh**, colors, typography, design system, homepage & product page designs.
2. **Phase 2 — Frontend:** Navigation, homepage, product listings, product details, cart, responsive layouts.
3. **Phase 3 — Backend:** Database, product/auth/cart/wishlist/order/admin APIs.
4. **Phase 4 — Integrations:** Payment gateway, image storage, email notifications, WhatsApp integration (if required).
5. **Phase 5 — Testing & Launch:** Mobile & browser testing, checkout testing, security checks, performance, SEO, production deployment.

---

## 8. Open Decisions to Confirm Before Coding

1. **Brand Logo:** Prepare and finalize the visual logo file for **Vrindavesh**.
2. **Free Shipping & COD Rules:** Confirm the exact `₹[amount]` threshold for free shipping and whether Cash on Delivery is enabled.
3. **Contact & Policy Details:** Provide real support email, WhatsApp/phone number, business address, and legal policy text.
4. **Real Assets:** Gather the hero temple-model image, real product photos, fabric descriptions, and size chart measurements.
