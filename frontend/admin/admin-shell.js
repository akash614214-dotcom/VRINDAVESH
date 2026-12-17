// Shared Admin Sidebar, Topbar, API Fetch & Activity Logger across all 16 Admin Pages
(function initAdminShell() {
  const API_ROOT = "http://localhost:5000/api";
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

    mainEl.insertAdjacentHTML(
      "afterbegin",
      `<header class="admin-topbar">
        <div>
          <h1>${pageTitle}</h1>
          <p>${pageDesc}</p>
        </div>
        <span class="admin-user-pill">Admin (Test Mode)</span>
      </header>`
    );
  }

  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="toast-notice" id="shellToast" role="status" aria-live="polite"></div>`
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
