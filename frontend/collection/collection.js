// =========================================================
// 1. COMPLETE CATEGORY & SUB-CATEGORY TREE
// =========================================================
const CATEGORY_TREE = {
  mens: {
    title: "Men's Collection",
    groups: [
      {
        heading: "A. Kurta Collection",
        items: [
          "Regular Kurta", "Designer Kurta", "Cotton Kurta", "Silk Kurta",
          "White Kurta", "Embroidered Kurta", "Short Kurta", "Long Kurta"
        ]
      },
      {
        heading: "B. Dhoti Collection",
        items: [
          "Cotton Dhoti", "Silk Dhoti", "White Dhoti", "Border Dhoti",
          "Designer Dhoti", "Ready-to-Wear Dhoti", "Bengali Dhoti", "South Indian Dhoti"
        ]
      },
      {
        heading: "C. Kurta Dhoti Sets",
        items: [
          "White Kurta Dhoti Set", "Cotton Kurta Dhoti Set", "Silk Kurta Dhoti Set",
          "Designer Kurta Dhoti Set", "Festival Special Set"
        ]
      },
      {
        heading: "D. Traditional Lower Wear",
        items: ["Pajama", "Churidar", "Aligarh Pajama", "White Pant", "Traditional Pants"]
      },
      {
        heading: "E. Religious & Puja Wear",
        items: [
          "Pujari Dress", "Janeu (जनेऊ)", "Angavastram", "Gamcha",
          "Uparna", "Pitambar", "Bhagwa Vastra", "पूजा धोती"
        ]
      },
      {
        heading: "F. Men's Accessories",
        items: ["Traditional Dupatta", "Stoles", "Safa / Pagdi", "Religious Gamcha", "Cotton Shawl", "Kamarbandh"]
      }
    ]
  },
  womens: {
    title: "Women's Collection",
    groups: [
      {
        heading: "A. Saree Collection",
        items: [
          "Cotton Saree", "Silk Saree", "Banarasi Saree", "Kanjivaram Saree", "Chanderi Saree",
          "Bandhani Saree", "Printed Saree", "Traditional Puja Saree", "White Saree", "Red Saree"
        ]
      },
      {
        heading: "B. Suit Collection",
        items: [
          "Salwar Suit", "Anarkali Suit", "Straight Suit", "Cotton Suit",
          "Silk Suit", "Palazzo Suit", "Churidar Suit", "Embroidered Suit"
        ]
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
  kids: {
    title: "Kids Collection",
    groups: [
      {
        heading: "A. Boys",
        items: ["Kids Kurta Pajama", "Kids Dhoti Kurta", "Kids Traditional Set", "Kids Sherwani", "Kids Pitambar"]
      },
      {
        heading: "B. Girls",
        items: ["Kids Lehenga", "Kids Ghagra Choli", "Kids Traditional Suit", "Kids Saree", "Kids Poshak"]
      },
      {
        heading: "C. Religious Kids Wear",
        items: ["Bal Gopal Dress", "Krishna Dress", "Radha Dress", "Ladoo Gopal Dress", "Janmashtami Special Dress"]
      }
    ]
  },
  religious: {
    title: "Religious & Spiritual Collection",
    groups: [
      { heading: "Puja Vastra", items: ["Pitambar", "Dhoti", "Angavastram"] },
      { heading: "Janeu Collection", items: ["Cotton Janeu", "Yagyopavit"] },
      { heading: "Temple Wear", items: ["Pujari Dress", "Bhagwa Vastra"] },
      { heading: "Religious Cloth", items: ["Chunri", "Gamcha", "Uparna"] },
      { heading: "Deity Clothing", items: ["Laddu Gopal Poshak", "Thakur Ji Vastra"] },
      { heading: "Festival Wear", items: ["Janmashtami", "Holi", "Diwali Special"] }
    ]
  },
  festivals: {
    title: "Festival & Special Collections",
    groups: [
      {
        heading: "Occasion Collections",
        items: [
          "Janmashtami Special", "Holi Special", "Diwali Collection", "Radha Ashtami Collection",
          "Wedding Collection", "Vivah Special", "Pujan & Anushthan Collection",
          "Daily Temple Wear", "Summer Collection", "Winter Collection"
        ]
      }
    ]
  }
};

// =========================================================
// 2. STATIC SAMPLE PRODUCTS (Replace with MongoDB + Cloudinary later)
// =========================================================
const SAMPLE_PRODUCTS = [
  { id: 1, mainCat: "mens", subCat: "Cotton Kurta", name: "Handloom Cotton Kurta", price: 1299, mrp: 1599, discount: 19, size: "M", color: "Ivory", image: "../assets/kurta.png", alt: "Handloom Cotton Kurta" },
  { id: 2, mainCat: "mens", subCat: "Cotton Dhoti", name: "Pure Cotton Temple Dhoti", price: 999, mrp: 1199, discount: 17, size: "Free Size", color: "White", image: "../assets/dhoti.jpg", alt: "Pure Cotton Temple Dhoti" },
  { id: 3, mainCat: "mens", subCat: "Silk Kurta Dhoti Set", name: "Heritage Silk Kurta Dhoti Set", price: 3499, mrp: 4299, discount: 19, size: "L", color: "Gold", image: "../assets/festival.png", alt: "Heritage Silk Kurta Dhoti Set" },
  { id: 4, mainCat: "mens", subCat: "Angavastram", name: "Sacred Cotton Angavastram", price: 699, mrp: 899, discount: 22, size: "Free Size", color: "Saffron", image: "../assets/puja.png", alt: "Sacred Cotton Angavastram" },
  { id: 5, mainCat: "womens", subCat: "Banarasi Saree", name: "Banarasi Heritage Silk Saree", price: 4499, mrp: 5499, discount: 18, size: "Free Size", color: "Maroon", image: "../assets/women.png", alt: "Banarasi Heritage Silk Saree" },
  { id: 6, mainCat: "womens", subCat: "Anarkali Suit", name: "Chanderi Festive Anarkali Suit", price: 2799, mrp: 3499, discount: 20, size: "M", color: "Ivory", image: "../assets/women.png", alt: "Chanderi Festive Anarkali Suit" },
  { id: 7, mainCat: "kids", subCat: "Krishna Dress", name: "Janmashtami Bal Krishna Set", price: 1199, mrp: 1499, discount: 20, size: "S", color: "Saffron", image: "../assets/puja.png", alt: "Janmashtami Bal Krishna Set" },
  { id: 8, mainCat: "religious", subCat: "Pitambar", name: "Pure Silk Puja Pitambar", price: 1599, mrp: 1999, discount: 20, size: "Free Size", color: "Gold", image: "../assets/puja.png", alt: "Pure Silk Puja Pitambar" },
  { id: 9, mainCat: "festivals", subCat: "Diwali Collection", name: "Festive Embroidered Maroon Kurta", price: 2499, mrp: 3199, discount: 22, size: "XL", color: "Maroon", image: "../assets/festival.png", alt: "Festive Embroidered Maroon Kurta" }
];

// =========================================================
// 3. STATE & DOM REFERENCES
// =========================================================
const STORE_API = "https://vrindavesh.onrender.com/api";
let activeProducts = [...SAMPLE_PRODUCTS];
let dbProductsCache = [];
let feedMode = "static";
let totalSlides = 4;

const state = {
  mainCat: null,
  openGroupIndex: null,
  subCat: null,
  offersOnly: false,
  search: "",
  price: "all",
  size: "all",
  color: "all",
  minDiscount: 0,
  cart: 0,
  wishlist: 0
};

const sidebarTitle = document.getElementById("sidebarTitle");
const sidebarGroups = document.getElementById("sidebarGroups");
const productsGrid = document.getElementById("productsGrid");
const resultsCount = document.getElementById("resultsCount");
const activeScopeLabel = document.getElementById("activeScopeLabel");
const collToast = document.getElementById("collToast");

// =========================================================
// 4. SEQUENTIAL OFFER BANNER CAROUSEL
// =========================================================
const bannerTrack = document.getElementById("bannerTrack");
const dots = document.querySelectorAll(".banner-dots .dot");
let currentSlide = 0;

function goToSlide(index) {
  currentSlide = (index + totalSlides) % totalSlides;
  bannerTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll(".banner-dots .dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}

document.getElementById("bannerPrev").addEventListener("click", () => goToSlide(currentSlide - 1));
document.getElementById("bannerNext").addEventListener("click", () => goToSlide(currentSlide + 1));
dots.forEach((dot) => dot.addEventListener("click", () => goToSlide(Number(dot.dataset.slide))));
setInterval(() => goToSlide(currentSlide + 1), 4500);

// =========================================================
// 5. SIDEBAR & PRODUCT RENDERING
// =========================================================
function selectMainCategory(catKey) {
  state.mainCat = catKey;
  state.openGroupIndex = null;
  state.subCat = null;
  state.offersOnly = false;
  document.getElementById("offersFilterBtn").classList.remove("active");
  document.querySelectorAll(".circle-cat-item").forEach((c) => {
    c.classList.toggle("active", c.dataset.mainCat === catKey);
  });
  renderSidebar();
  renderProducts();
}

function renderSidebar() {
  if (!state.mainCat) {
    sidebarTitle.textContent = "All Collections";
    sidebarGroups.innerHTML = Object.entries(CATEGORY_TREE)
      .map(
        ([key, cat]) => `
        <div class="sidebar-group">
          <button type="button" class="sidebar-group-btn" data-pick-main="${key}">
            <span>${cat.title}</span>
            <span class="sidebar-chevron">&rsaquo;</span>
          </button>
        </div>`
      )
      .join("");
    return;
  }

  const catData = CATEGORY_TREE[state.mainCat];
  sidebarTitle.textContent = catData.title;

  sidebarGroups.innerHTML = catData.groups
    .map((group, idx) => {
      const isOpen = state.openGroupIndex === idx;
      return `
      <div class="sidebar-group ${isOpen ? "open" : ""}">
        <button type="button" class="sidebar-group-btn" data-group-idx="${idx}" aria-expanded="${isOpen}">
          <span>${group.heading}</span>
          <span class="sidebar-chevron">${isOpen ? "−" : "+"}</span>
        </button>
        <div class="sidebar-sub-list">
          ${group.items
            .map(
              (item) => `
              <button type="button" class="sub-btn ${state.subCat === item ? "active" : ""}" data-sub="${item}">
                ${item}
              </button>`
            )
            .join("")}
        </div>
      </div>
    `;
    })
    .join("");
}

function matchesPrice(price, rule) {
  if (rule === "under-1500") return price < 1500;
  if (rule === "1500-3000") return price >= 1500 && price <= 3000;
  if (rule === "above-3000") return price > 3000;
  return true;
}

// =========================================================
// 5B. FUSE.JS FUZZY SEARCH + TYPO TOLERANCE + AUTOCOMPLETE
// =========================================================
const searchInput = document.getElementById("searchInput");
const searchWrap = document.getElementById("searchWrap");
const searchSuggestions = document.getElementById("searchSuggestions");

function buildFuse(list) {
  if (typeof Fuse === "undefined") return null;
  return new Fuse(list, {
    keys: [
      { name: "name", weight: 0.45 },
      { name: "subCat", weight: 0.3 },
      { name: "color", weight: 0.15 },
      { name: "mainCat", weight: 0.1 }
    ],
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: 2
  });
}

let fuseIndex = buildFuse(activeProducts);

function getFuzzyMatches(query) {
  if (!query) return activeProducts;
  if (fuseIndex) {
    return fuseIndex.search(query).map((res) => res.item);
  }
  const q = query.toLowerCase();
  return activeProducts.filter((p) =>
    `${p.name} ${p.subCat} ${p.color}`.toLowerCase().includes(q)
  );
}

function renderSuggestions(query) {
  const trimmed = query.trim();
  if (!trimmed) {
    searchSuggestions.classList.remove("open");
    searchSuggestions.innerHTML = "";
    return;
  }

  const matches = getFuzzyMatches(trimmed).slice(0, 5);
  if (matches.length === 0) {
    searchSuggestions.innerHTML = `<div class="suggestion-empty">No matching outfits found for "${trimmed}"</div>`;
  } else {
    searchSuggestions.innerHTML = matches
      .map(
        (p) => `
        <button type="button" class="suggestion-item" data-suggest-name="${p.name}" role="option">
          <img src="${p.image}" alt="${p.alt}" class="suggestion-thumb" />
          <div class="suggestion-info">
            <strong>${p.name}</strong>
            <span>${p.subCat} &bull; ${p.color}</span>
          </div>
          <span class="suggestion-price">&#8377;${p.price.toLocaleString("en-IN")}</span>
        </button>`
      )
      .join("");
  }
  searchSuggestions.classList.add("open");
}

function renderProducts() {
  const baseList = state.search ? getFuzzyMatches(state.search) : activeProducts;

  const filtered = baseList.filter((p) => {
    if (!state.offersOnly && state.mainCat && p.mainCat !== state.mainCat) return false;
    if (state.subCat && p.subCat.toLowerCase() !== state.subCat.toLowerCase()) return false;
    if (state.offersOnly && p.discount < 20) return false;
    if (!matchesPrice(p.price, state.price)) return false;
    if (state.size !== "all") {
      const sizes = p.availableSizes || [p.size];
      if (!sizes.includes(state.size)) return false;
    }
    if (state.color !== "all") {
      const colors = p.availableColors || [p.color];
      if (!colors.includes(state.color)) return false;
    }
    if (p.discount < state.minDiscount) return false;
    return true;
  });

  // Sort by highest discount first when viewing the mixed feed (or offers)
  if (!state.mainCat || state.offersOnly) {
    filtered.sort((a, b) => b.discount - a.discount);
  }

  const catTitle = state.offersOnly
    ? "Offers & Sales (20%+ Off)"
    : state.mainCat
      ? CATEGORY_TREE[state.mainCat].title
      : "All Collections (Sorted by Highest Discount)";
  activeScopeLabel.textContent = state.subCat ? `${catTitle} → ${state.subCat}` : catTitle;
  resultsCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <p>No sample products match this exact filter yet. Click <strong>Reset</strong> or add more products in MongoDB later.</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filtered
    .map((p) => {
      const unavailable = p.isAvailable === false || p.stock === 0;
      const badgeHTML = unavailable
        ? `<span class="discount-tag unavailable">Unavailable</span>`
        : p.discount > 0
          ? `<span class="discount-tag">${p.discount}% OFF</span>`
          : "";
      const mrpHTML =
        p.mrp && p.mrp > p.price
          ? `<span class="item-mrp">&#8377;${p.mrp.toLocaleString("en-IN")}</span>`
          : "";

      return `
      <article class="item-card">
        <a href="../product/product.html?id=${p.id}" class="item-media">
          <img src="${p.image}" alt="${p.alt}" />
          ${badgeHTML}
        </a>
        <div class="item-body">
          <span class="item-sub">${p.subCat}</span>
          <h3 class="item-title"><a href="../product/product.html?id=${p.id}">${p.name}</a></h3>
          <p class="item-meta">Size: ${p.size} &bull; Colour: ${p.color}</p>
          <div class="item-price-row">
            <span class="item-price">&#8377;${p.price.toLocaleString("en-IN")}</span>
            ${mrpHTML}
          </div>
          <div class="item-actions">
            <button type="button" class="btn-bag" data-add-cart="${p.id}" ${unavailable ? "disabled" : ""}>
              ${unavailable ? "Out of Stock" : "Add to Cart"}
            </button>
            <button type="button" class="btn-wish" data-add-wish="${p.id}" aria-label="Add to Wishlist">&#9825;</button>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

// =========================================================
// 6. EVENT LISTENERS
// =========================================================
function showToast(msg, type = "default") {
  collToast.textContent = msg;
  collToast.classList.toggle("toast-success", type === "success");
  collToast.classList.add("show");
  setTimeout(() => collToast.classList.remove("show"), 2600);
}

// Circle main category click (clicking active category again returns to All Mix)
document.getElementById("mainCategoryRow").addEventListener("click", (e) => {
  const btn = e.target.closest(".circle-cat-item");
  if (!btn) return;

  const clickedCat = btn.dataset.mainCat;
  selectMainCategory(state.mainCat === clickedCat ? null : clickedCat);
});

// Sidebar main-category pick, accordion group toggle & sub-category click
sidebarGroups.addEventListener("click", (e) => {
  const pickMainBtn = e.target.closest("[data-pick-main]");
  if (pickMainBtn) {
    selectMainCategory(pickMainBtn.dataset.pickMain);
    return;
  }

  const groupBtn = e.target.closest(".sidebar-group-btn");
  if (groupBtn) {
    const idx = Number(groupBtn.dataset.groupIdx);
    state.openGroupIndex = state.openGroupIndex === idx ? null : idx;
    renderSidebar();
    return;
  }

  const subBtn = e.target.closest(".sub-btn");
  if (!subBtn) return;

  state.subCat = state.subCat === subBtn.dataset.sub ? null : subBtn.dataset.sub;
  state.offersOnly = false;
  renderSidebar();
  renderProducts();
});

// Offers & Sales toggle
document.getElementById("offersFilterBtn").addEventListener("click", (e) => {
  state.offersOnly = !state.offersOnly;
  state.subCat = null;
  e.target.classList.toggle("active", state.offersOnly);
  renderSidebar();
  renderProducts();
});

// Search & Autocomplete controls
searchInput.addEventListener("input", (e) => {
  state.search = e.target.value.trim();
  renderSuggestions(state.search);
  renderProducts();
});

searchSuggestions.addEventListener("click", (e) => {
  const item = e.target.closest("[data-suggest-name]");
  if (!item) return;

  const pickedName = item.dataset.suggestName;
  searchInput.value = pickedName;
  state.search = pickedName;
  state.mainCat = null;
  state.subCat = null;
  document.querySelectorAll(".circle-cat-item").forEach((c) => c.classList.remove("active"));
  searchSuggestions.classList.remove("open");
  renderSidebar();
  renderProducts();
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape" || e.key === "Enter") {
    searchSuggestions.classList.remove("open");
  }
});

document.addEventListener("click", (e) => {
  if (!searchWrap.contains(e.target)) {
    searchSuggestions.classList.remove("open");
  }
});

document.getElementById("priceFilter").addEventListener("change", (e) => {
  state.price = e.target.value;
  renderProducts();
});

document.getElementById("sizeFilter").addEventListener("change", (e) => {
  state.size = e.target.value;
  renderProducts();
});

document.getElementById("colorFilter").addEventListener("change", (e) => {
  state.color = e.target.value;
  renderProducts();
});

document.getElementById("discountFilter").addEventListener("change", (e) => {
  state.minDiscount = Number(e.target.value);
  renderProducts();
});

document.getElementById("clearFiltersBtn").addEventListener("click", () => {
  state.mainCat = null;
  state.openGroupIndex = null;
  state.subCat = null;
  state.offersOnly = false;
  state.search = "";
  state.price = "all";
  state.size = "all";
  state.color = "all";
  state.minDiscount = 0;
  document.querySelectorAll(".circle-cat-item").forEach((c) => c.classList.remove("active"));
  document.getElementById("searchInput").value = "";
  document.getElementById("priceFilter").value = "all";
  document.getElementById("sizeFilter").value = "all";
  document.getElementById("colorFilter").value = "all";
  document.getElementById("discountFilter").value = "0";
  document.getElementById("offersFilterBtn").classList.remove("active");
  renderSidebar();
  renderProducts();
});

// Cart & Wishlist clicks (saved per logged-in user in MongoDB)
productsGrid.addEventListener("click", async (e) => {
  const cartBtn = e.target.closest("[data-add-cart]");
  if (cartBtn) {
    const product = activeProducts.find((p) => String(p.id) === String(cartBtn.dataset.addCart));
    if (product && window.vrindaveshStore) {
      try {
        await window.vrindaveshStore.addToCart(product);
        showToast("Saved to your Cart", "success");
      } catch (err) {
        showToast(err.message);
      }
    }
  }

  const wishBtn = e.target.closest("[data-add-wish]");
  if (wishBtn) {
    const product = activeProducts.find((p) => String(p.id) === String(wishBtn.dataset.addWish));
    if (product && window.vrindaveshStore) {
      try {
        const added = await window.vrindaveshStore.toggleWishlist(product);
        if (added !== undefined) {
          showToast(added ? "Saved to your Wishlist" : "Removed from Wishlist", added ? "success" : "default");
        }
      } catch (err) {
        showToast(err.message);
      }
    }
  }
});

// Address PIN prompt (saves to MongoDB user.savedAddress when logged in)
document.getElementById("addressBtn").addEventListener("click", async () => {
  const pin = window.prompt("Enter your 6-digit delivery PIN code:");
  if (pin && pin.trim()) {
    const cleanPin = pin.trim();
    document.getElementById("addressText").textContent = `Deliver to: ${cleanPin}`;
    if (window.vrindaveshStore) {
      try {
        await window.vrindaveshStore.saveAddress({ pinCode: cleanPin });
        showToast("Delivery PIN saved", "success");
      } catch (err) {
        showToast(err.message);
      }
    }
  }
});

// =========================================================
// 7. READ URL QUERY PARAMS (When opened from Main Page)
// =========================================================
const params = new URLSearchParams(window.location.search);
const urlCat = params.get("category");
const urlSub = params.get("sub");

if (urlCat && CATEGORY_TREE[urlCat]) {
  state.mainCat = urlCat;
  document.querySelectorAll(".circle-cat-item").forEach((c) => {
    c.classList.toggle("active", c.dataset.mainCat === urlCat);
  });
}
if (urlSub) {
  state.subCat = urlSub;
}

document.getElementById("currentYear").textContent = new Date().getFullYear();
renderSidebar();
renderProducts();

// =========================================================
// 8. SYNC LIVE CATEGORIES, BANNERS & PRODUCTS FROM MONGODB
// =========================================================
async function loadLiveStorefront() {
  try {
    const [catRes, banRes, prodRes] = await Promise.all([
      fetch(`${STORE_API}/store/categories`),
      fetch(`${STORE_API}/store/banners`),
      fetch(`${STORE_API}/products`)
    ]);

    if (catRes.ok) {
      const dbCats = await catRes.json();
      if (Array.isArray(dbCats) && dbCats.length > 0) {
        Object.keys(CATEGORY_TREE).forEach((k) => delete CATEGORY_TREE[k]);
        dbCats.forEach((c) => {
          CATEGORY_TREE[c.key] = { title: c.title, groups: c.groups || [] };
        });

        const catRow = document.getElementById("mainCategoryRow");
        catRow.innerHTML = dbCats
          .map(
            (c) => `
            <button type="button" class="circle-cat-item ${state.mainCat === c.key ? "active" : ""}" data-main-cat="${c.key}">
              <div class="circle-img-wrap">
                <img src="${c.circleImage || "../assets/kurta.png"}" alt="${c.title}" />
              </div>
              <span>${c.title}</span>
            </button>`
          )
          .join("");
        renderSidebar();
      }
    }

    if (banRes.ok) {
      const dbBanners = await banRes.json();
      if (Array.isArray(dbBanners) && dbBanners.length > 0) {
        totalSlides = dbBanners.length;
        bannerTrack.innerHTML = dbBanners
          .map(
            (b) => `
            <div class="banner-slide">
              ${
                b.targetProductId
                  ? `<a href="../product/product.html?id=${b.targetProductId}" style="display:block;width:100%;height:100%;"><img src="${b.imageUrl}" alt="${b.title}" class="banner-img" /></a>`
                  : `<img src="${b.imageUrl}" alt="${b.title}" class="banner-img" />`
              }
            </div>`
          )
          .join("");
        const dotsWrap = document.getElementById("bannerDots");
        dotsWrap.innerHTML = dbBanners
          .map((_, idx) => `<button type="button" class="dot ${idx === 0 ? "active" : ""}" data-slide="${idx}"></button>`)
          .join("");
        dotsWrap.querySelectorAll(".dot").forEach((d) =>
          d.addEventListener("click", () => goToSlide(Number(d.dataset.slide)))
        );
        goToSlide(0);
      }
    }

    if (prodRes.ok) {
      const dbProds = await prodRes.json();
      if (Array.isArray(dbProds) && dbProds.length > 0) {
        const titleToKey = {};
        Object.entries(CATEGORY_TREE).forEach(([k, v]) => {
          titleToKey[v.title.toLowerCase()] = k;
        });

        dbProductsCache = dbProds.map((p) => {
          const sellPrice = p.discountPrice && p.discountPrice > 0 ? p.discountPrice : p.price;
          const mrpPrice = p.discountPrice && p.discountPrice > 0 ? p.price : 0;
          const discount = mrpPrice > sellPrice ? Math.round(((mrpPrice - sellPrice) / mrpPrice) * 100) : 0;
          return {
            id: p._id,
            mainCat: titleToKey[(p.mainCategory || "").toLowerCase()] || p.mainCategory,
            subCat: p.subcategory || p.productType || "Collection",
            name: p.productName,
            price: sellPrice,
            mrp: mrpPrice,
            discount,
            size: (p.availableSizes && p.availableSizes[0]) || "M",
            availableSizes: p.availableSizes || ["M"],
            color: (p.availableColors && p.availableColors[0]) || "Ivory",
            availableColors: p.availableColors || ["Ivory"],
            image: (p.images && p.images[0]) || "../assets/kurta.png",
            alt: p.productName,
            isAvailable: p.isAvailable,
            stock: p.stock
          };
        });
        setFeedMode("live");
      }
    }
  } catch {
    // Fallback to static catalog if backend server is offline
  }
}

const feedModeBtn = document.getElementById("feedModeBtn");
function setFeedMode(mode) {
  feedMode = mode;
  activeProducts = mode === "live" && dbProductsCache.length > 0 ? [...dbProductsCache] : [...SAMPLE_PRODUCTS];
  fuseIndex = buildFuse(activeProducts);
  if (feedModeBtn) {
    feedModeBtn.textContent = mode === "live" ? "Feed: Live DB" : "Feed: Static";
    feedModeBtn.classList.toggle("live", mode === "live");
  }
  renderProducts();
}

if (feedModeBtn) {
  feedModeBtn.addEventListener("click", () => {
    if (feedMode === "static") {
      if (dbProductsCache.length === 0) {
        showToast("No products in MongoDB yet — add one in Admin Studio.");
        return;
      }
      setFeedMode("live");
      showToast("Switched to Live MongoDB Feed", "success");
    } else {
      setFeedMode("static");
      showToast("Switched to Static Sample Feed");
    }
  });
}

loadLiveStorefront();
