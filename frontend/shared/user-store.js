// Shared Per-User Wishlist, Cart & Orders Manager (MongoDB Backend)
(function initVrindaveshStore() {
  const API_ROOT = "https://vrindavesh.onrender.com/api";
  let userWishlist = [];
  let userCart = [];
  let savedAddress = {};

  function updateAddressDisplay() {
    const addrEl = document.getElementById("addressText");
    if (addrEl && savedAddress && savedAddress.pinCode) {
      addrEl.textContent = `Deliver to: ${savedAddress.pinCode}`;
    }
  }

  function getToken() {
    return localStorage.getItem("vrindaveshToken");
  }

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem("vrindaveshUser") || "null");
    } catch {
      return null;
    }
  }

  function updateBadges() {
    const totalCartQty = userCart.reduce((sum, item) => sum + item.quantity, 0);
    ["wishlistBadge", "likedCount"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = userWishlist.length;
    });
    ["cartBadge", "cartCount"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = totalCartQty;
    });
  }

  async function apiFetch(path, options = {}) {
    const token = getToken();
    const res = await fetch(`${API_ROOT}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Request failed.");
    return data;
  }

  // Inject shared modal container once
  const modalHTML = `
    <div class="modal-backdrop" id="storeModal" aria-hidden="true">
      <div class="modal-box store-modal-box" role="dialog" aria-labelledby="storeModalTitle">
        <div class="modal-header">
          <div>
            <span class="section-label" id="storeModalEyebrow">MY ACCOUNT</span>
            <h3 id="storeModalTitle">Vrindavesh</h3>
          </div>
          <button type="button" class="modal-close" id="closeStoreModalBtn" aria-label="Close">&times;</button>
        </div>
        <div id="storeModalBody"></div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  const storeModal = document.getElementById("storeModal");
  const storeEyebrow = document.getElementById("storeModalEyebrow");
  const storeTitle = document.getElementById("storeModalTitle");
  const storeBody = document.getElementById("storeModalBody");

  function openModal(eyebrow, title, html) {
    storeEyebrow.textContent = eyebrow;
    storeTitle.textContent = title;
    storeBody.innerHTML = html;
    storeModal.classList.add("open");
    storeModal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    storeModal.classList.remove("open");
    storeModal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("closeStoreModalBtn").addEventListener("click", closeModal);
  storeModal.addEventListener("click", (e) => {
    if (e.target === storeModal) closeModal();
  });

  function requireLogin() {
    if (getToken()) return true;
    const loginUrl = `../login/login.html?redirect=${encodeURIComponent(window.location.href)}`;
    openModal(
      "SIGN IN REQUIRED",
      "Please Log In",
      `<p class="modal-note">Log in to save your Wishlist, Cart, and Orders to your Vrindavesh account.</p>
       <a href="${loginUrl}" class="btn btn-primary">Go to Sign In / Register</a>`
    );
    return false;
  }

  async function syncFromDB() {
    if (!getToken()) return;
    try {
      const data = await apiFetch("/user/state");
      userWishlist = data.wishlist || [];
      userCart = data.cart || [];
      savedAddress = data.savedAddress || {};
      updateBadges();
      updateAddressDisplay();
    } catch {
      // Server may be offline during static preview
    }
  }

  async function saveAddress(addrPayload) {
    if (!getToken()) {
      savedAddress = { ...savedAddress, ...addrPayload };
      updateAddressDisplay();
      return savedAddress;
    }
    const data = await apiFetch("/user/address", {
      method: "PUT",
      body: JSON.stringify(addrPayload)
    });
    savedAddress = data.savedAddress || {};
    updateAddressDisplay();
    return savedAddress;
  }

  function getSavedAddress() {
    return savedAddress;
  }

  async function addToCart(product) {
    if (!requireLogin()) return;
    const data = await apiFetch("/user/cart/add", {
      method: "POST",
      body: JSON.stringify({ ...product, productId: product.id || product.productId })
    });
    userCart = data.cart;
    updateBadges();
  }

  async function toggleWishlist(product) {
    if (!requireLogin()) return;
    const data = await apiFetch("/user/wishlist/toggle", {
      method: "POST",
      body: JSON.stringify({ ...product, productId: product.id || product.productId })
    });
    userWishlist = data.wishlist;
    updateBadges();
    return data.added;
  }

  async function openWishlist() {
    if (!requireLogin()) return;
    await syncFromDB();

    if (userWishlist.length === 0) {
      openModal("SAVED ITEMS", "My Wishlist", `<p class="modal-note">Your wishlist is empty.</p>`);
      return;
    }

    const listHTML = userWishlist
      .map(
        (item) => `
        <div class="store-row">
          <img src="${item.image}" alt="${item.name}" class="store-thumb" />
          <div class="store-row-info">
            <strong>${item.name}</strong>
            <span>${item.subCat} &bull; &#8377;${Number(item.price).toLocaleString("en-IN")}</span>
          </div>
          <div class="store-row-actions">
            <button type="button" class="btn-store-sm" data-move-cart="${item.productId}">Move to Cart</button>
            <button type="button" class="btn-store-outline" data-remove-wish="${item.productId}">Remove</button>
          </div>
        </div>`
      )
      .join("");

    openModal("SAVED ITEMS", "My Wishlist", `<div class="store-list">${listHTML}</div>`);
  }

  async function openCart() {
    if (!requireLogin()) return;
    await syncFromDB();

    if (userCart.length === 0) {
      openModal("SHOPPING BAG", "My Cart", `<p class="modal-note">Your cart is empty.</p>`);
      return;
    }

    const user = getUser() || {};
    const total = userCart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    window.__cartCouponCode = "";

    const itemsHTML = userCart
      .map(
        (item) => `
        <div class="store-row">
          <img src="${item.image}" alt="${item.name}" class="store-thumb" />
          <div class="store-row-info">
            <strong>${item.name}</strong>
            <span>Size: ${item.size} &bull; &#8377;${Number(item.price).toLocaleString("en-IN")}</span>
          </div>
          <div class="qty-controls">
            <button type="button" data-qty-change="-1" data-pid="${item.productId}" data-size="${item.size}">-</button>
            <span>${item.quantity}</span>
            <button type="button" data-qty-change="1" data-pid="${item.productId}" data-size="${item.size}">+</button>
          </div>
        </div>`
      )
      .join("");

    const checkoutHTML = `
      <div class="store-list">${itemsHTML}</div>
      <div class="store-total">Total Payable: <strong>&#8377;${total.toLocaleString("en-IN")}</strong></div>
      <form id="checkoutForm" class="checkout-form">
        <h4>Delivery Details</h4>
        <div class="checkout-grid">
          <input type="text" id="shipName" placeholder="Full Name" value="${savedAddress.fullName || user.fullName || ""}" required />
          <input type="tel" id="shipContact" placeholder="Mobile Number" value="${savedAddress.contact || user.contact || ""}" required />
          <input type="text" id="shipAddress" placeholder="House / Street Address" value="${savedAddress.addressLine || ""}" required />
          <input type="text" id="shipCity" placeholder="City" value="${savedAddress.city || ""}" required />
          <input type="text" id="shipState" placeholder="State" value="${savedAddress.state || ""}" required />
          <input type="text" id="shipPin" placeholder="PIN Code" value="${savedAddress.pinCode || ""}" required />
        </div>
        <select id="shipPayment" aria-label="Payment Method">
          <option value="UPI">Payment: UPI</option>
          <option value="Card">Payment: Debit / Credit Card</option>
          <option value="NetBanking">Payment: Net Banking</option>
          <option value="COD">Payment: Cash on Delivery</option>
        </select>
        <div class="coupon-row">
          <input type="text" id="cartCouponInput" placeholder="Coupon Code (e.g. FESTIVE10)" />
          <button type="button" class="btn-coupon" id="cartApplyCouponBtn">Apply</button>
        </div>
        <p class="coupon-msg" id="cartCouponMsg" aria-live="polite"></p>
        <button type="submit" class="btn btn-primary">Place Order</button>
        <p class="form-status" id="checkoutStatus"></p>
      </form>
    `;

    openModal("SHOPPING BAG", "My Cart & Checkout", checkoutHTML);
  }

  function openOrders() {
    if (!requireLogin()) return;
    window.location.href = "../orders/orders.html";
  }

  // Handle Coupon Apply inside Cart Modal
  storeBody.addEventListener("click", async (e) => {
    if (e.target.id === "cartApplyCouponBtn") {
      const code = document.getElementById("cartCouponInput").value.trim();
      const msgEl = document.getElementById("cartCouponMsg");
      const subtotal = userCart.reduce((sum, i) => sum + i.price * i.quantity, 0);
      try {
        const res = await fetch(`${API_ROOT}/store/offers/validate`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, orderAmount: subtotal })
        });
        const data = await res.json();
        if (!res.ok) {
          window.__cartCouponCode = "";
          msgEl.style.color = "#8E2222";
          msgEl.textContent = data.message;
          return;
        }
        window.__cartCouponCode = data.offer.code;
        msgEl.style.color = "#1F5E3B";
        msgEl.textContent = `Coupon ${data.offer.code} applied! Savings: ₹${data.discountAmount}`;
      } catch {
        msgEl.textContent = "Could not validate coupon.";
      }
      return;
    }

    const moveBtn = e.target.closest("[data-move-cart]");
    if (moveBtn) {
      const item = userWishlist.find((w) => w.productId === moveBtn.dataset.moveCart);
      if (item) {
        await addToCart(item);
        await toggleWishlist(item);
        openWishlist();
      }
      return;
    }

    const remWish = e.target.closest("[data-remove-wish]");
    if (remWish) {
      const item = userWishlist.find((w) => w.productId === remWish.dataset.removeWish);
      if (item) {
        await toggleWishlist(item);
        openWishlist();
      }
      return;
    }

    const qtyBtn = e.target.closest("[data-qty-change]");
    if (qtyBtn) {
      const pid = qtyBtn.dataset.pid;
      const size = qtyBtn.dataset.size;
      const delta = Number(qtyBtn.dataset.qtyChange);
      const current = userCart.find((c) => c.productId === pid && c.size === size);
      if (!current) return;

      const data = await apiFetch("/user/cart/update", {
        method: "PATCH",
        body: JSON.stringify({ productId: pid, size, quantity: current.quantity + delta })
      });
      userCart = data.cart;
      updateBadges();
      openCart();
    }
  });

  storeBody.addEventListener("submit", async (e) => {
    if (e.target.id !== "checkoutForm") return;
    e.preventDefault();
    const statusEl = document.getElementById("checkoutStatus");
    statusEl.textContent = "Placing your order...";

    try {
      const resData = await apiFetch("/orders", {
        method: "POST",
        body: JSON.stringify({
          shippingAddress: {
            fullName: document.getElementById("shipName").value.trim(),
            contact: document.getElementById("shipContact").value.trim(),
            addressLine: document.getElementById("shipAddress").value.trim(),
            city: document.getElementById("shipCity").value.trim(),
            state: document.getElementById("shipState").value.trim(),
            pinCode: document.getElementById("shipPin").value.trim()
          },
          paymentMethod: document.getElementById("shipPayment").value,
          couponCode: window.__cartCouponCode || ""
        })
      });
      if (resData.savedAddress) {
        savedAddress = resData.savedAddress;
        updateAddressDisplay();
      }
      userCart = [];
      updateBadges();
      openOrders();
    } catch (err) {
      statusEl.textContent = err.message;
    }
  });

  // Wire navbar buttons on both Main & Collection pages
  ["wishlistNavBtn", "likedBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", openWishlist);
  });
  ["cartNavBtn", "cartBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", openCart);
  });
  document.getElementById("ordersNavBtn")?.addEventListener("click", openOrders);

  window.vrindaveshStore = {
    addToCart,
    toggleWishlist,
    openWishlist,
    openCart,
    openOrders,
    syncFromDB,
    saveAddress,
    getSavedAddress
  };
  syncFromDB();
})();
