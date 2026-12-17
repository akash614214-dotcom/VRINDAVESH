let currentLang = "en";

// =========================================================
// 1. GALLERY MODAL (Opens ONLY when clicking Navbar -> Gallery)
// =========================================================
const openGalleryLink = document.getElementById("openGalleryLink");
const galleryModal = document.getElementById("galleryModal");
const closeGalleryBtn = document.getElementById("closeGalleryBtn");

openGalleryLink.addEventListener("click", (event) => {
  event.preventDefault();
  galleryModal.classList.add("open");
  galleryModal.setAttribute("aria-hidden", "false");
});

function closeGallery() {
  galleryModal.classList.remove("open");
  galleryModal.setAttribute("aria-hidden", "true");
}

closeGalleryBtn.addEventListener("click", closeGallery);
galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) closeGallery();
});

// =========================================================
// 2. COLLECTION / SHOP NOW PLACEHOLDER NOTICE (Separate window coming next)
// =========================================================
const toastNotice = document.getElementById("toastNotice");
let toastTimer;

function showNotice(message) {
  toastNotice.textContent = message;
  toastNotice.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastNotice.classList.remove("show");
  }, 3000);
}

// Arch collection cards open collection.html with the matching category selected
document.querySelectorAll(".arch-card[data-target-cat]").forEach((card) => {
  card.addEventListener("click", () => {
    const targetCat = card.dataset.targetCat;
    window.location.href = `../collection/collection.html?category=${encodeURIComponent(targetCat)}`;
  });
});

document.querySelectorAll(".collection-trigger").forEach((el) => {
  el.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = "../collection/collection.html";
  });
});

// Interactive category pills in Our Collections section
const collectionPills = document.getElementById("collectionPills");
if (collectionPills) {
  collectionPills.addEventListener("click", (event) => {
    const pill = event.target.closest(".coll-pill");
    if (!pill) return;

    collectionPills.querySelectorAll(".coll-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");

    const selected = pill.dataset.filter;
    document.querySelectorAll(".arch-card").forEach((card) => {
      card.classList.toggle("highlighted", card.dataset.cat === selected);
    });
  });
}

// =========================================================
// 3. LANGUAGE TOGGLE (English <-> Hindi)
// =========================================================
const langToggle = document.getElementById("langToggle");
const langLabel = document.getElementById("langLabel");

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "hi" : "en";
  langLabel.textContent = currentLang === "en" ? "EN | हिं" : "हिं | EN";

  document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
    el.textContent = el.dataset[currentLang];
  });
});

// =========================================================
// 4. MOBILE MENU & CONTACT FORM VALIDATION
// =========================================================
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in your name, email, and message.";
    return;
  }

  formStatus.textContent = "Sending message...";
  try {
    const res = await fetch("https://vrindavesh.onrender.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName: name, email, message })
    });
    const data = await res.json();
    if (!res.ok) {
      formStatus.textContent = data.message || "Could not send message.";
      return;
    }
    formStatus.style.color = "#1F5E3B";
    formStatus.textContent = `Thank you, ${name}. Your message has been sent to Vrindavesh!`;
    contactForm.reset();
  } catch {
    formStatus.textContent = "Cannot reach server right now. Start backend with npm run dev.";
  }
});

// Set footer year automatically
document.getElementById("currentYear").textContent = new Date().getFullYear();
