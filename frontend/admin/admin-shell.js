// Shared Admin Sidebar, Topbar, API Fetch & Activity Logger across all 16 Admin Pages
(function initAdminShell() {
  const API_ROOT = "https://vrindavesh.onrender.com/api";
  const NAV_ITEMS = [
    { href: "admin.html", label: "Dashboard", desc: "Business overview" },
    { href: "products.html", label: "Products", desc: "Products and variants" },
    { href: "categories.html", label: "Categories", desc: "Categories and subcategories" },
    { href: "orders.html", label: "Orders", desc: "Orders and returns" },
    { href: "inventory.html", label: "Inventory", desc: "Stock and alerts" },
    { href: "customers.html", label: "Customers", desc: "Customer records" },
    { href: "coupons.html", label: "Coupons & Discounts", desc: "Promotional offers" },
    { href: "reviews.html", label: "Reviews", desc: "Ratings and feedback" },
    { href: "payments.html", label: "Payments", desc: "Transactions and refunds" },
    { href: "shipping.html", label: "Shipping", desc: "Delivery and tracking" },
    { href: "content.html", label: "Website Content", desc: "Banners and homepage" },
    { href: "notifications.html", label: "Notifications", desc: "Customer and admin alerts" },
    { href: "reports.html", label: "Reports & Analytics", desc: "Business performance" },
    { href: "settings.html", label: "Store Settings", desc: "Store configuration" },
    { href: "activity.html", label: "Activity Logs", desc: "Admin activity and backups" },
    { href: "profile.html", label: "My Profile", desc: "Admin account" }
  ];

  const currentPage = window.location.pathname.split("/").pop() || "admin.html";
  const pageTitle = document.body.dataset.pageTitle || "Dashboard";
  const pageDesc = document.body.dataset.pageDesc || "Business overview";
  const mainEl = document.querySelector("main.admin-main");

  // Wrap <main> inside .admin-shell and inject sidebar + topbar
  const shell = document.createElement("div");
  shell.className = "admin-shell";

  const sidebar = document.createElement("aside");
  sidebar.className = "admin-sidebar";
  sidebar.innerHTML = `
    <div class="admin-brand-box">
      <img src="../assets/logo.png" alt="Vrindavesh Logo" class="brand-logo" />
      <div>
        <strong>Vrindavesh</strong>
        <span>Admin Studio</span>
      </div>
    </div>
    <nav class="admin-nav">
      ${NAV_ITEMS.map(
        (item) => `
        <a href="${item.href}" class="admin-nav-link ${currentPage === item.href ? "active" : ""}">
          <span>${item.label}</span>
        </a>`
      ).join("")}
    </nav>
    <div class="admin-sidebar-foot">
      <a href="../main/index.html" class="admin-foot-link" target="_blank">View Storefront &rarr;</a>
      <button type="button" class="admin-logout-btn" id="shellLogoutBtn">Logout</button>
    </div>
  `;

  if (mainEl) {
    mainEl.parentNode.insertBefore(shell, mainEl);
    shell.appendChild(sidebar);
    shell.appendChild(mainEl);

    const storedUser = (() => {
      try {
        return JSON.parse(localStorage.getItem("vrindaveshAdminUser") || "null");
      } catch {
        return null;
      }
    })();

    mainEl.insertAdjacentHTML(
      "afterbegin",
      `<header class="admin-topbar">
        <div>
          <h1>${pageTitle}</h1>
          <p>${pageDesc}</p>
        </div>
        <span class="admin-user-pill" id="adminUserPill">${storedUser?.fullName || "Admin"}</span>
      </header>`
    );
  }

  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="toast-notice" id="shellToast" role="status" aria-live="polite"></div>
    <div class="admin-auth-gate" id="adminAuthGate" role="dialog" aria-modal="true" aria-labelledby="adminGateTitle">
      <div class="admin-auth-card">
        <div class="admin-auth-head">
          <img src="../assets/logo.png" alt="Vrindavesh Logo" />
          <div>
            <h2 id="adminGateTitle">Admin Access</h2>
            <p id="adminGateSubtitle">Step 1 of 2: Sign in with admin credentials</p>
          </div>
        </div>
        <form class="admin-auth-form" id="adminStep1Form">
          <label>
            Admin Email
            <input type="email" id="adminLoginEmail" required autocomplete="username" placeholder="Enter admin email" />
          </label>
          <label>
            Password
            <input type="password" id="adminLoginPassword" required autocomplete="current-password" placeholder="Enter password" />
          </label>
          <p class="admin-auth-error" id="adminStep1Error"></p>
          <div class="admin-auth-actions">
            <a href="../main/index.html" class="admin-auth-btn-secondary" style="text-decoration:none;">Storefront</a>
            <button type="submit" class="admin-auth-btn-primary" id="adminStep1Btn">Continue</button>
          </div>
        </form>
        <form class="admin-auth-form" id="adminStep2Form" style="display:none;">
          <label>
            Secret Key
            <input type="password" id="adminSecretKeyInput" required autocomplete="one-time-code" placeholder="Enter admin secret key" />
          </label>
          <p class="admin-auth-error" id="adminStep2Error"></p>
          <div class="admin-auth-actions">
            <button type="button" class="admin-auth-btn-secondary" id="adminStep2BackBtn">Back</button>
            <button type="submit" class="admin-auth-btn-primary" id="adminStep2Btn">Verify &amp; Enter</button>
          </div>
        </form>
      </div>
    </div>`
  );

  function showAdminToast(msg, type = "default") {
    const t = document.getElementById("shellToast");
    t.textContent = msg;
    t.classList.toggle("toast-success", type === "success");
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2600);
  }

  function logActivity(action) {
    const logs = JSON.parse(localStorage.getItem("vrindaveshAdminLogs") || "[]");
    logs.unshift({ action, time: new Date().toLocaleString("en-IN") });
    localStorage.setItem("vrindaveshAdminLogs", JSON.stringify(logs.slice(0, 50)));
  }

  const authGate = document.getElementById("adminAuthGate");
  const step1Form = document.getElementById("adminStep1Form");
  const step2Form = document.getElementById("adminStep2Form");
  const gateSubtitle = document.getElementById("adminGateSubtitle");
  const step1Error = document.getElementById("adminStep1Error");
  const step2Error = document.getElementById("adminStep2Error");
  let pendingChallengeToken = null;

  function openAdminGate() {
    pendingChallengeToken = null;
    step1Form.style.display = "flex";
    step2Form.style.display = "none";
    gateSubtitle.textContent = "Step 1 of 2: Sign in with admin credentials";
    step1Error.textContent = "";
    step2Error.textContent = "";
    authGate.classList.add("open");
  }

  step1Form.addEventListener("submit", async (e) => {
    e.preventDefault();
    step1Error.textContent = "";
    const btn = document.getElementById("adminStep1Btn");
    btn.disabled = true;
    try {
      const email = document.getElementById("adminLoginEmail").value.trim();
      const password = document.getElementById("adminLoginPassword").value;
      const res = await fetch(`${API_ROOT}/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Invalid credentials.");
      pendingChallengeToken = data.challengeToken;
      step1Form.style.display = "none";
      step2Form.style.display = "flex";
      gateSubtitle.textContent = "Step 2 of 2: Enter admin secret key";
      document.getElementById("adminSecretKeyInput").value = "";
      document.getElementById("adminSecretKeyInput").focus();
    } catch (err) {
      step1Error.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("adminStep2BackBtn").addEventListener("click", openAdminGate);

  step2Form.addEventListener("submit", async (e) => {
    e.preventDefault();
    step2Error.textContent = "";
    const btn = document.getElementById("adminStep2Btn");
    btn.disabled = true;
    try {
      const secretKey = document.getElementById("adminSecretKeyInput").value.trim();
      const res = await fetch(`${API_ROOT}/auth/admin/verify-secret`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeToken: pendingChallengeToken, secretKey })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Secret key verification failed.");
      localStorage.setItem("vrindaveshAdminToken", data.token);
      localStorage.setItem("vrindaveshAdminUser", JSON.stringify(data.user));
      authGate.classList.remove("open");
      window.location.reload();
    } catch (err) {
      step2Error.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  });

  if (!localStorage.getItem("vrindaveshAdminToken")) {
    openAdminGate();
  }

  async function adminFetch(path, options = {}) {
    const token = localStorage.getItem("vrindaveshAdminToken");
    const isForm = options.body instanceof FormData;
    const res = await fetch(`${API_ROOT}${path}`, {
      ...options,
      headers: {
        ...(isForm ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    });
    const data = await res.json();
    if (res.status === 401 || res.status === 403) {
      localStorage.removeItem("vrindaveshAdminToken");
      localStorage.removeItem("vrindaveshAdminUser");
      openAdminGate();
      throw new Error(data.message || "Admin authentication required.");
    }
    if (!res.ok) throw new Error(data.message || "Request failed.");
    return data;
  }

  document.getElementById("shellLogoutBtn").addEventListener("click", () => {
    localStorage.removeItem("vrindaveshAdminToken");
    localStorage.removeItem("vrindaveshAdminUser");
    window.location.href = "../main/index.html";
  });

  window.adminCore = { API_ROOT, adminFetch, showAdminToast, logActivity };
})();
