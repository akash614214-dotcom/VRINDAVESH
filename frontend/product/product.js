// Same catalog items so clicking any product on collection.html loads here
const CATALOG_ITEMS = [
  {
    id: 1,
    subCat: "Cotton Kurta",
    name: "Handloom Cotton Kurta",
    price: 1299,
    mrp: 1599,
    discount: 19,
    color: "Ivory",
    description: "Breathable handloom cotton kurta tailored for daily comfort, temple visits, and traditional gatherings.",
    images: ["../assets/kurta.png", "../assets/hero-bg.png", "../assets/festival.png", "../assets/puja.png"]
  },
  {
    id: 2,
    subCat: "Cotton Dhoti",
    name: "Pure Cotton Temple Dhoti",
    price: 999,
    mrp: 1199,
    discount: 17,
    color: "White",
    description: "Soft pure cotton dhoti with a traditional border, designed for pooja and sacred rituals.",
    images: ["../assets/dhoti.jpg", "../assets/hero-bg.png", "../assets/puja.png", "../assets/kurta.png"]
  },
  {
    id: 3,
    subCat: "Silk Kurta Dhoti Set",
    name: "Heritage Silk Kurta Dhoti Set",
    price: 3499,
    mrp: 4299,
    discount: 19,
    color: "Gold",
    description: "Rich silk kurta and dhoti ensemble crafted for weddings, festivals, and special ceremonies.",
    images: ["../assets/festival.png", "../assets/kurta.png", "../assets/dhoti.jpg", "../assets/hero-bg.png"]
  },
  {
    id: 4,
    subCat: "Angavastram",
    name: "Sacred Cotton Angavastram",
    price: 699,
    mrp: 899,
    discount: 22,
    color: "Saffron",
    description: "Lightweight traditional cotton angavastram suitable for daily worship and temple wear.",
    images: ["../assets/puja.png", "../assets/dhoti.jpg", "../assets/kurta.png", "../assets/festival.png"]
  },
  {
    id: 5,
    subCat: "Banarasi Saree",
    name: "Banarasi Heritage Silk Saree",
    price: 4499,
    mrp: 5499,
    discount: 18,
    color: "Maroon",
    description: "Timeless Banarasi weave with traditional motifs for weddings and auspicious occasions.",
    images: ["../assets/women.png", "../assets/festival.png", "../assets/puja.png", "../assets/women.png"]
  },
  {
    id: 6,
    subCat: "Anarkali Suit",
    name: "Chanderi Festive Anarkali Suit",
    price: 2799,
    mrp: 3499,
    discount: 20,
    color: "Ivory",
    description: "Graceful Chanderi festive suit combining traditional silhouette with soft breathable comfort.",
    images: ["../assets/women.png", "../assets/puja.png", "../assets/festival.png", "../assets/women.png"]
  },
  {
    id: 7,
    subCat: "Krishna Dress",
    name: "Janmashtami Bal Krishna Set",
    price: 1199,
    mrp: 1499,
    discount: 20,
    color: "Saffron",
    description: "Festive traditional attire for kids, designed for Janmashtami and cultural celebrations.",
    images: ["../assets/puja.png", "../assets/kid.png", "../assets/festival.png", "../assets/puja.png"]
  },
  {
    id: 8,
    subCat: "Pitambar",
    name: "Pure Silk Puja Pitambar",
    price: 1599,
    mrp: 1999,
    discount: 20,
    color: "Gold",
    description: "Traditional golden silk pitambar crafted for pooja, anushthan, and temple rituals.",
    images: ["../assets/puja.png", "../assets/dhoti.jpg", "../assets/festival.png", "../assets/puja.png"]
  },
  {
    id: 9,
    subCat: "Diwali Collection",
    name: "Festive Embroidered Maroon Kurta",
    price: 2499,
    mrp: 3199,
    discount: 22,
    color: "Maroon",
    description: "Deep maroon embroidered kurta celebrating Indian heritage and festive craftsmanship.",
    images: ["../assets/festival.png", "../assets/kurta.png", "../assets/hero-bg.png", "../assets/festival.png"]
  }
];

const params = new URLSearchParams(window.location.search);
const rawId = params.get("id") || "1";
let product = CATALOG_ITEMS.find((p) => String(p.id) === rawId) || CATALOG_ITEMS[0];

let selectedSize = "M";
let quantity = 1;
let titefitCharge = 0;
let appliedCouponCode = "";
let couponDiscount = 0;

function applyProductToUI(prod) {
  product = prod;

  document.getElementById("crumbSub").textContent = prod.subCat || prod.subcategory || "Collection";
  document.getElementById("prodTitle").textContent = prod.name || prod.productName;
  document.getElementById("prodPrice").textContent = `₹${prod.price.toLocaleString("en-IN")}`;
  document.getElementById("prodDescription").textContent = prod.description || "";

  const mrpEl = document.getElementById("prodMrp");
  const discEl = document.getElementById("prodDiscount");
  if (prod.mrp && prod.mrp > prod.price && prod.discount > 0) {
    mrpEl.style.display = "";
    discEl.style.display = "";
    mrpEl.textContent = `₹${prod.mrp.toLocaleString("en-IN")}`;
    discEl.textContent = `${prod.discount}% OFF`;
  } else {
    mrpEl.style.display = "none";
    discEl.style.display = "none";
  }

  const unavailable = prod.isAvailable === false || prod.stock === 0;
  const addBtn = document.getElementById("addToCartBtn");
  const buyBtn = document.getElementById("buyNowBtn");
  addBtn.disabled = unavailable;
  buyBtn.disabled = unavailable;
  addBtn.textContent = unavailable ? "Currently Unavailable" : "Add to Cart";

  // Refresh images
  const imgs = prod.images && prod.images.length ? prod.images : ["../assets/kurta.png"];
  product.images = imgs;
  thumbList.innerHTML = imgs
    .map(
      (imgSrc, idx) => `
      <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-idx="${idx}">
        <img src="${imgSrc}" alt="${prod.name} view ${idx + 1}" />
      </button>`
    )
    .join("");
  setActiveImage(0);
}

// Render 4 thumbnails + main image with arrow slide controls
const mainImg = document.getElementById("mainProductImg");
const thumbList = document.getElementById("thumbList");
let currentImageIndex = 0;

function setActiveImage(index) {
  const total = product.images.length;
  currentImageIndex = (index + total) % total;
  mainImg.src = product.images[currentImageIndex];
  mainImg.alt = product.name;
  thumbList.querySelectorAll(".thumb-btn").forEach((b, idx) => {
    b.classList.toggle("active", idx === currentImageIndex);
  });
}

thumbList.innerHTML = product.images
  .map(
    (imgSrc, idx) => `
    <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-idx="${idx}">
      <img src="${imgSrc}" alt="${product.name} view ${idx + 1}" />
    </button>`
  )
  .join("");

setActiveImage(0);
applyProductToUI(product);

// Fetch live product from MongoDB if rawId is a MongoDB ObjectId (24 chars), plus store shipping settings
(async function loadLiveProductAndSettings() {
  try {
    const settingsRes = await fetch("https://vrindavesh.onrender.com/api/store/settings");
    if (settingsRes.ok) {
      const s = await settingsRes.json();
      titefitCharge = Number(s.titefitCharge) || 0;
      const tfPill = document.querySelector(".titefit-pill");
      if (tfPill && titefitCharge > 0) {
        tfPill.textContent = `TiteFit (+₹${titefitCharge})`;
      }
      const shipSpan = document.querySelector(".benefits-strip .benefit-item span");
      if (shipSpan && s.freeShippingAbove > 0) {
        shipSpan.textContent = `Free shipping above ₹${s.freeShippingAbove}`;
      }
    }

    if (rawId.length === 24) {
      const res = await fetch(`https://vrindavesh.onrender.com/api/products/${rawId}`);
      if (res.ok) {
        const dbP = await res.json();
        const sellPrice = dbP.discountPrice && dbP.discountPrice > 0 ? dbP.discountPrice : dbP.price;
        const mrpPrice = dbP.discountPrice && dbP.discountPrice > 0 ? dbP.price : 0;
        const discount = mrpPrice > sellPrice ? Math.round(((mrpPrice - sellPrice) / mrpPrice) * 100) : 0;

        applyProductToUI({
          id: dbP._id,
          subCat: dbP.productType || dbP.subcategory,
          name: dbP.productName,
          price: sellPrice,
          mrp: mrpPrice,
          discount,
          color: (dbP.availableColors && dbP.availableColors[0]) || "Ivory",
          availableColors: dbP.availableColors,
          description: dbP.description || `${dbP.fabric || ""} ${dbP.occasion || ""}`.trim(),
          images: dbP.images && dbP.images.length ? dbP.images : ["../assets/kurta.png"],
          isAvailable: dbP.isAvailable,
          stock: dbP.stock
        });
      }
    }
  } catch {
    // Keep static fallback if backend is offline
  }
})();

thumbList.addEventListener("click", (e) => {
  const btn = e.target.closest(".thumb-btn");
  if (!btn) return;
  setActiveImage(Number(btn.dataset.idx));
});

document.getElementById("imgPrevBtn").addEventListener("click", () => {
  setActiveImage(currentImageIndex - 1);
});

document.getElementById("imgNextBtn").addEventListener("click", () => {
  setActiveImage(currentImageIndex + 1);
});

// Size + TiteFit (manual cms)
const selectedSizeLabel = document.getElementById("selectedSizeLabel");
const titefitBox = document.getElementById("titefitBox");

document.getElementById("sizePills").addEventListener("click", (e) => {
  const pill = e.target.closest(".size-pill");
  if (!pill) return;

  document.querySelectorAll(".size-pill").forEach((p) => p.classList.remove("active"));
  pill.classList.add("active");
  selectedSize = pill.dataset.size;
  selectedSizeLabel.textContent = selectedSize;
  titefitBox.hidden = selectedSize !== "TiteFit";
});

function getFormattedSize() {
  if (selectedSize !== "TiteFit") return selectedSize;
  const chest = document.getElementById("tfChest").value.trim();
  const length = document.getElementById("tfLength").value.trim();
  const shoulder = document.getElementById("tfShoulder").value.trim();
  if (!chest || !length || !shoulder) return null;
  return `TiteFit (Chest:${chest}cm, Length:${length}cm, Shoulder:${shoulder}cm)`;
}

// Quantity stepper
const qtyValueEl = document.getElementById("qtyValue");
document.getElementById("qtyMinus").addEventListener("click", () => {
  if (quantity > 1) {
    quantity -= 1;
    qtyValueEl.textContent = quantity;
  }
});
document.getElementById("qtyPlus").addEventListener("click", () => {
  quantity += 1;
  qtyValueEl.textContent = quantity;
});

const prodToast = document.getElementById("prodToast");
function showProdToast(msg, type = "default") {
  prodToast.textContent = msg;
  prodToast.classList.toggle("toast-success", type === "success");
  prodToast.classList.add("show");
  setTimeout(() => prodToast.classList.remove("show"), 2600);
}

// Add to Cart (saved per user in MongoDB)
document.getElementById("addToCartBtn").addEventListener("click", async () => {
  const finalSize = getFormattedSize();
  if (!finalSize) {
    showProdToast("Please enter Chest, Length, and Shoulder in cm for TiteFit.");
    return;
  }

  if (!window.vrindaveshStore) return;
  try {
    const unitPrice = product.price + (selectedSize === "TiteFit" ? titefitCharge : 0);
    await window.vrindaveshStore.addToCart({
      id: product.id,
      name: product.name,
      subCat: product.subCat,
      price: unitPrice,
      mrp: product.mrp,
      size: finalSize,
      image: product.images[0]
    });
    showProdToast("Saved to your Cart", "success");
  } catch (err) {
    showProdToast(err.message);
  }
});

// Buy Now (requires login -> opens checkout modal)
const buyNowModal = document.getElementById("buyNowModal");
const buyNowSummary = document.getElementById("buyNowSummary");
const buyNowStatus = document.getElementById("buyNowStatus");

document.getElementById("buyNowBtn").addEventListener("click", () => {
  const token = localStorage.getItem("vrindaveshToken");
  if (!token) {
    sessionStorage.setItem(
      "vrindaveshPendingBuyNow",
      JSON.stringify({ id: product.id, size: selectedSize, color: selectedColor, qty: quantity })
    );
    showProdToast("Please log in to continue with Buy Now.");
    setTimeout(() => {
      window.location.href = `../login/login.html?redirect=${encodeURIComponent(window.location.href)}`;
    }, 900);
    return;
  }

  const finalSize = getFormattedSize();
  if (!finalSize) {
    showProdToast("Please enter Chest, Length, and Shoulder in cm for TiteFit.");
    return;
  }

  const user = JSON.parse(localStorage.getItem("vrindaveshUser") || "{}");
  const saved = window.vrindaveshStore?.getSavedAddress?.() || {};
  document.getElementById("bnFullName").value = saved.fullName || user.fullName || "";
  document.getElementById("bnMobile").value = saved.contact || user.contact || "";
  document.getElementById("bnAltMobile").value = saved.alternativeContact || "";
  document.getElementById("bnPin").value = saved.pinCode || "";
  document.getElementById("bnAddress").value = saved.addressLine || "";
  document.getElementById("bnCity").value = saved.city || "";
  document.getElementById("bnState").value = saved.state || "";

  appliedCouponCode = "";
  couponDiscount = 0;
  document.getElementById("bnCouponInput").value = "";
  document.getElementById("bnCouponMsg").textContent = "";

  const unitPrice = product.price + (selectedSize === "TiteFit" ? titefitCharge : 0);
  const total = unitPrice * quantity;
  buyNowSummary.innerHTML = `
    <strong>${product.name}</strong><br>
    Size: ${finalSize} &bull; Qty: ${quantity}${selectedSize === "TiteFit" && titefitCharge > 0 ? ` &bull; TiteFit: +&#8377;${titefitCharge}/item` : ""}<br>
    <strong>Total Payable: &#8377;${total.toLocaleString("en-IN")}</strong>
  `;

  buyNowModal.classList.add("open");
  buyNowModal.setAttribute("aria-hidden", "false");
});

document.getElementById("closeBuyNowBtn").addEventListener("click", () => {
  buyNowModal.classList.remove("open");
  buyNowModal.setAttribute("aria-hidden", "true");
});

document.getElementById("bnApplyCouponBtn").addEventListener("click", async () => {
  const code = document.getElementById("bnCouponInput").value.trim();
  const msgEl = document.getElementById("bnCouponMsg");
  const unitPrice = product.price + (selectedSize === "TiteFit" ? titefitCharge : 0);
  const subtotal = unitPrice * quantity;

  try {
    const res = await fetch("https://vrindavesh.onrender.com/api/store/offers/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, orderAmount: subtotal })
    });
    const data = await res.json();
    if (!res.ok) {
      appliedCouponCode = "";
      couponDiscount = 0;
      msgEl.style.color = "#8E2222";
      msgEl.textContent = data.message;
      return;
    }
    appliedCouponCode = data.offer.code;
    couponDiscount = data.discountAmount;
    const finalTotal = Math.max(0, subtotal - couponDiscount);
    msgEl.style.color = "#1F5E3B";
    msgEl.textContent = `Coupon ${appliedCouponCode} applied! You save ₹${couponDiscount}. Final Payable: ₹${finalTotal.toLocaleString("en-IN")}`;
  } catch {
    msgEl.textContent = "Could not validate coupon.";
  }
});

document.getElementById("buyNowForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const token = localStorage.getItem("vrindaveshToken");
  const finalSize = getFormattedSize();

  const fullName = document.getElementById("bnFullName").value.trim();
  const contact = document.getElementById("bnMobile").value.trim();
  const alternativeContact = document.getElementById("bnAltMobile").value.trim();
  const addressLine = document.getElementById("bnAddress").value.trim();
  const city = document.getElementById("bnCity").value.trim();
  const state = document.getElementById("bnState").value.trim();
  const pinCode = document.getElementById("bnPin").value.trim();
  const paymentMethod = document.getElementById("bnPayment").value;
  const notes = document.getElementById("bnNotes").value.trim();

  if (!fullName || !contact || !addressLine || !city || !state || !pinCode) {
    buyNowStatus.textContent = "Please fill in all required address and contact fields.";
    return;
  }

  buyNowStatus.textContent = "Placing your order...";
  try {
    const res = await fetch("https://vrindavesh.onrender.com/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        items: [
          {
            productId: product.id,
            productName: product.name,
            size: finalSize,
            image: product.images[0],
            quantity,
            price: product.price + (selectedSize === "TiteFit" ? titefitCharge : 0)
          }
        ],
        shippingAddress: {
          fullName,
          contact,
          alternativeContact,
          addressLine,
          city,
          state,
          pinCode
        },
        paymentMethod,
        notes,
        couponCode: appliedCouponCode
      })
    });
    const data = await res.json();
    if (!res.ok) {
      buyNowStatus.textContent = data.message || "Could not place order.";
      return;
    }

    buyNowModal.classList.remove("open");
    showProdToast("Order placed successfully! Opening My Orders...", "success");
    await window.vrindaveshStore?.syncFromDB();
    setTimeout(() => {
      window.location.href = "../orders/orders.html";
    }, 900);
  } catch {
    buyNowStatus.textContent = "Cannot reach backend server. Start it with: cd backend && npm run dev";
  }
});

// Auto-reopen Buy Now modal if user just returned from logging in
const pendingBuyRaw = sessionStorage.getItem("vrindaveshPendingBuyNow");
if (pendingBuyRaw && localStorage.getItem("vrindaveshToken")) {
  try {
    const pending = JSON.parse(pendingBuyRaw);
    if (pending.id === product.id) {
      sessionStorage.removeItem("vrindaveshPendingBuyNow");
      if (pending.qty) {
        quantity = pending.qty;
        qtyValueEl.textContent = quantity;
      }
      document.getElementById("buyNowBtn").click();
    }
  } catch {
    sessionStorage.removeItem("vrindaveshPendingBuyNow");
  }
}
