const API_BASE = "https://vrindavesh.onrender.com/api/auth";

// =========================================================
// 1. TAB SWITCHING (Login <-> Register)
// =========================================================
const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    authTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const showLogin = tab.dataset.tab === "login";
    loginForm.classList.toggle("active", showLogin);
    registerForm.classList.toggle("active", !showLogin);
  });
});

// =========================================================
// 2. PASSWORD SHOW / HIDE TOGGLE
// =========================================================
document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.togglePass);
    input.type = input.type === "password" ? "text" : "password";
  });
});

// =========================================================
// 3. LOGIN, GOOGLE AUTH & REGISTER WITH MONGODB BACKEND
// =========================================================
const loginStatus = document.getElementById("loginStatus");
const registerStatus = document.getElementById("registerStatus");
const authToast = document.getElementById("authToast");

function showSuccessPopup(message) {
  if (!authToast) return;
  authToast.textContent = message;
  authToast.classList.add("toast-success", "show");
}

function saveSession(data) {
  localStorage.setItem("vrindaveshToken", data.token);
  localStorage.setItem("vrindaveshUser", JSON.stringify(data.user));
}

function getRedirectTarget() {
  const paramRedirect = new URLSearchParams(window.location.search).get("redirect");
  if (paramRedirect) return paramRedirect;
  if (document.referrer && !document.referrer.includes("login.html")) {
    return document.referrer;
  }
  return "../main/index.html";
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const identifier = document.getElementById("loginIdentifier").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!identifier || password.length < 6) {
    loginStatus.textContent = "Enter your email/mobile and a password (at least 6 characters).";
    return;
  }

  loginStatus.textContent = "Signing in...";
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password })
    });
    const data = await res.json();

    if (!res.ok) {
      loginStatus.textContent = data.message || "Login failed.";
      return;
    }

    saveSession(data);
    loginStatus.style.color = "#1F5E3B";
    loginStatus.textContent = `Welcome back, ${data.user.fullName}! Redirecting...`;
    showSuccessPopup(`Login successful! Welcome back, ${data.user.fullName}`);
    setTimeout(() => {
      window.location.href = getRedirectTarget();
    }, 1100);
  } catch (err) {
    loginStatus.textContent = "Cannot reach backend server. Start it with: cd backend && npm run dev";
  }
});

document.getElementById("googleAuthBtn").addEventListener("click", () => {
  loginStatus.textContent = "Google OAuth requires Google Client ID setup before connecting live.";
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const fullName = document.getElementById("regFullName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const mobile = document.getElementById("regMobile").value.trim();
  const pass = document.getElementById("regPassword").value;
  const confirmPass = document.getElementById("regConfirmPassword").value;
  const accepted = document.getElementById("acceptTerms").checked;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileDigits = mobile.replace(/\D/g, "");

  if (fullName.length < 2) {
    registerStatus.textContent = "Please enter your full name (at least 2 characters).";
    return;
  }
  if (!emailPattern.test(email)) {
    registerStatus.textContent = "Please enter a valid email address.";
    return;
  }
  if (mobileDigits.length < 10 || mobileDigits.length > 15) {
    registerStatus.textContent = "Please enter a valid 10-digit mobile number.";
    return;
  }
  if (pass.length < 6) {
    registerStatus.textContent = "Password must be at least 6 characters.";
    return;
  }
  if (pass !== confirmPass) {
    registerStatus.textContent = "Create Password and Confirm Password do not match.";
    return;
  }
  if (!accepted) {
    registerStatus.textContent = "Please accept the Terms and Conditions to create an account.";
    return;
  }

  registerStatus.textContent = "Creating your account...";
  try {
    const res = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        email,
        contact: mobileDigits,
        password: pass
      })
    });
    const data = await res.json();

    if (!res.ok) {
      registerStatus.textContent = data.message || "Registration failed.";
      return;
    }

    saveSession(data);
    registerStatus.style.color = "#1F5E3B";
    registerStatus.textContent = `Welcome, ${data.user.fullName}! Account saved. Redirecting...`;
    showSuccessPopup(`Account created! Welcome, ${data.user.fullName}`);
    registerForm.reset();
    setTimeout(() => {
      window.location.href = getRedirectTarget();
    }, 1200);
  } catch (err) {
    registerStatus.textContent = "Cannot reach backend server. Start it with: cd backend && npm run dev";
  }
});
