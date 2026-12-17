// Shared Logged-In Profile Dropdown Menu for Main & Collection pages
(function initVrindaveshProfileMenu() {
  const rawUser = localStorage.getItem("vrindaveshUser");
  const profileBtn = document.getElementById("profileBtn");
  if (!profileBtn) return;

  if (!rawUser) {
    profileBtn.href = `../login/login.html?redirect=${encodeURIComponent(window.location.href)}`;
    return;
  }

  let user;
  try {
    user = JSON.parse(rawUser);
  } catch {
    return;
  }
  if (!user || !user.fullName) return;

  const firstName = user.fullName.trim().split(" ")[0];
  profileBtn.classList.add("profile-logged-in");
  profileBtn.title = `Hii, ${user.fullName}`;

  const navActions = profileBtn.closest(".nav-actions");
  navActions.classList.add("has-profile-menu");

  const menuHTML = `
    <div class="profile-dropdown" id="profileDropdown" role="menu" aria-hidden="true">
      <div class="profile-greeting">
        <strong>Hii, ${firstName}</strong>
        <span>${user.email || ""}</span>
      </div>
      <button type="button" class="profile-menu-item" data-profile-action="profile">Profile</button>
      <button type="button" class="profile-menu-item" data-profile-action="wishlist">Wishlist</button>
      <button type="button" class="profile-menu-item" data-profile-action="cart">Cart</button>
      <button type="button" class="profile-menu-item" data-profile-action="order">Order</button>
      <a href="../main/index.html#contact" class="profile-menu-item">Contact Us</a>
      <button type="button" class="profile-menu-item profile-logout" data-profile-action="logout">Logout</button>
    </div>

    <div class="modal-backdrop" id="profileInfoModal" aria-hidden="true">
      <div class="modal-box terms-modal-box" role="dialog" aria-labelledby="profileInfoTitle">
        <div class="modal-header">
          <div>
            <span class="section-label">MY ACCOUNT</span>
            <h3 id="profileInfoTitle">Hii, ${user.fullName}</h3>
          </div>
          <button type="button" class="modal-close" id="closeProfileInfoBtn" aria-label="Close">&times;</button>
        </div>
        <div class="terms-body">
          <p><strong>Full Name:</strong> ${user.fullName}</p>
          <p><strong>Email:</strong> ${user.email || "—"}</p>
          <p><strong>Contact:</strong> ${user.contact || "—"}</p>
        </div>
      </div>
    </div>
  `;

  navActions.insertAdjacentHTML("beforeend", menuHTML);

  const dropdown = document.getElementById("profileDropdown");
  const infoModal = document.getElementById("profileInfoModal");
  const closeInfoBtn = document.getElementById("closeProfileInfoBtn");

  function closeMenu() {
    dropdown.classList.remove("open");
    dropdown.setAttribute("aria-hidden", "true");
  }

  profileBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const willOpen = !dropdown.classList.contains("open");
    dropdown.classList.toggle("open", willOpen);
    dropdown.setAttribute("aria-hidden", String(!willOpen));
  });

  dropdown.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-profile-action]");
    if (!actionBtn) return;

    const action = actionBtn.dataset.profileAction;
    closeMenu();

    if (action === "profile") {
      infoModal.classList.add("open");
      infoModal.setAttribute("aria-hidden", "false");
    } else if (action === "logout") {
      localStorage.removeItem("vrindaveshToken");
      localStorage.removeItem("vrindaveshUser");
      window.location.reload();
    } else if (action === "wishlist") {
      window.vrindaveshStore?.openWishlist();
    } else if (action === "cart") {
      window.vrindaveshStore?.openCart();
    } else if (action === "order") {
      window.vrindaveshStore?.openOrders();
    }
  });

  closeInfoBtn.addEventListener("click", () => {
    infoModal.classList.remove("open");
    infoModal.setAttribute("aria-hidden", "true");
  });

  infoModal.addEventListener("click", (event) => {
    if (event.target === infoModal) {
      infoModal.classList.remove("open");
      infoModal.setAttribute("aria-hidden", "true");
    }
  });

  document.addEventListener("click", (event) => {
    if (!navActions.contains(event.target)) closeMenu();
  });
})();

// Hidden double-click shortcut on footer credit -> opens Admin Studio
document.getElementById("adminSecretTrigger")?.addEventListener("dblclick", () => {
  window.location.href = "../admin/admin.html";
});
