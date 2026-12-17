const ORDER_STEPS = [
  "Order Placed",
  "Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered"
];

const NEXT_STEP_MAP = {
  "Order Placed": "Our team will confirm your order and begin garment preparation.",
  "Confirmed": "Your garments are queued for quality check and packing.",
  "Processing": "Your order is being packed and will be handed to our delivery partner soon.",
  "Shipped": "Your parcel is on the way to your city hub.",
  "Out for Delivery": "Our delivery partner is out for delivery today — keep your phone handy.",
  "Delivered": "Delivered! Thank you for shopping with Vrindavesh.",
  "Cancelled": "This order was cancelled. Contact support if you need help."
};

const ordersContainer = document.getElementById("ordersContainer");
const ordersToast = document.getElementById("ordersToast");

function showOrdersToast(msg, type = "default") {
  ordersToast.textContent = msg;
  ordersToast.classList.toggle("toast-success", type === "success");
  ordersToast.classList.add("show");
  setTimeout(() => ordersToast.classList.remove("show"), 2600);
}

function formatEstimate(order) {
  if (order.status === "Cancelled") return "Cancelled";
  if (order.status === "Delivered") return "Delivered";
  const est = order.estimatedDelivery
    ? new Date(order.estimatedDelivery)
    : new Date(new Date(order.createdAt).getTime() + 5 * 24 * 60 * 60 * 1000);
  return est.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

async function loadOrders() {
  const token = localStorage.getItem("vrindaveshToken");
  if (!token) {
    const loginUrl = `../login/login.html?redirect=${encodeURIComponent(window.location.href)}`;
    ordersContainer.innerHTML = `
      <div class="orders-empty-card">
        <h3>Please Log In to View Your Orders</h3>
        <p>Sign in to track order status, estimated delivery, and manage cancellations.</p>
        <a href="${loginUrl}" class="btn btn-primary">Sign In / Register</a>
      </div>
    `;
    return;
  }

  try {
    const res = await fetch("https://vrindavesh.onrender.com/api/orders/my", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const orders = await res.json();
    if (!res.ok) throw new Error(orders.message || "Could not load orders.");

    if (!orders.length) {
      ordersContainer.innerHTML = `
        <div class="orders-empty-card">
          <h3>No Orders Yet</h3>
          <p>You have not placed any orders yet. Explore our traditional collection to get started.</p>
          <a href="../collection/collection.html" class="btn btn-primary">Explore Collection</a>
        </div>
      `;
      return;
    }

    ordersContainer.innerHTML = orders
      .map((ord) => {
        const isCancelled = ord.status === "Cancelled";
        const isDelivered = ord.status === "Delivered";
        const canCancel = ["Order Placed", "Confirmed", "Processing"].includes(ord.status);
        const currentStepIdx = ORDER_STEPS.indexOf(ord.status);
        const pillClass = isCancelled ? "cancelled" : isDelivered ? "delivered" : "";
        const addr = ord.shippingAddress || {};

        const stepperHTML = isCancelled
          ? ""
          : `<div class="stepper-row">
              ${ORDER_STEPS.map((step, idx) => {
                const cls = idx < currentStepIdx ? "done" : idx === currentStepIdx ? "current" : "";
                return `
                  <div class="step-node ${cls}">
                    <span class="step-dot">${idx < currentStepIdx ? "&#10003;" : idx + 1}</span>
                    <span class="step-label">${step}</span>
                  </div>`;
              }).join("")}
            </div>`;

        return `
          <article class="track-card" data-order-id="${ord._id}">
            <div class="track-header">
              <div>
                <div class="track-id">Order #${ord._id.slice(-6).toUpperCase()}</div>
                <div class="track-meta">
                  Placed on ${new Date(ord.createdAt).toLocaleDateString("en-IN")} &bull;
                  Payment: ${ord.paymentMethod} &bull;
                  <strong>Total: &#8377;${Number(ord.totalAmount).toLocaleString("en-IN")}</strong>
                </div>
              </div>
              <span class="track-status-pill ${pillClass}">${ord.status}</span>
            </div>

            <div class="estimate-box">
              <div><strong>Estimated Delivery:</strong> ${formatEstimate(ord)}</div>
              <div><strong>Next Step:</strong> ${NEXT_STEP_MAP[ord.status] || ""}</div>
            </div>

            ${stepperHTML}

            <div class="track-body-grid">
              <div class="track-items">
                ${ord.items
                  .map(
                    (item) => `
                  <div class="track-item-row">
                    <img src="${item.image || "../assets/kurta.png"}" alt="${item.productName}" />
                    <div>
                      <strong>${item.productName}</strong><br>
                      <span class="track-meta">
                        Size: ${item.size} &bull; Color: ${item.color || "—"} &bull; Qty: ${item.quantity} &bull;
                        &#8377;${Number(item.price).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>

              <div class="track-address-box">
                <strong>Delivery Address</strong>
                <span>${addr.fullName || ""} (${addr.contact || ""})</span>
                ${addr.alternativeContact ? `<span>Alt Contact: ${addr.alternativeContact}</span>` : ""}
                <span>${addr.addressLine || ""}, ${addr.city || ""}, ${addr.state || ""} - ${addr.pinCode || ""}</span>
                ${ord.notes ? `<span><em>Note: ${ord.notes}</em></span>` : ""}
                ${ord.cancellationReason ? `<span><em>Reason: ${ord.cancellationReason}</em></span>` : ""}
              </div>
            </div>

            <div class="track-actions">
              ${
                canCancel
                  ? `<button type="button" class="btn-cancel-order" data-cancel-id="${ord._id}">Cancel Order</button>`
                  : ""
              }
              ${
                isDelivered
                  ? `<button type="button" class="btn-order-util" data-review-toggle="${ord._id}">Rate &amp; Review</button>`
                  : ""
              }
              <button type="button" class="btn-order-util" onclick="window.print()">Print Summary</button>
              <a href="../main/index.html#contact" class="btn-order-util">Need Help?</a>
              <a href="../collection/collection.html" class="btn-order-util">Shop More</a>
            </div>
            ${
              isDelivered
                ? `<form class="checkout-form" id="reviewForm-${ord._id}" data-review-form="${ord._id}" hidden style="margin-top:10px;padding-top:12px;border-top:1px solid rgba(176,138,74,0.3);">
                    <div class="inline-controls">
                      <label style="font-size:0.86rem;font-weight:600;">Rating:
                        <select name="rating" required style="padding:6px 10px;border-radius:10px;border:1px solid var(--gold);">
                          <option value="5">5 &#9733; — Excellent</option>
                          <option value="4">4 &#9733; — Good</option>
                          <option value="3">3 &#9733; — Average</option>
                          <option value="2">2 &#9733; — Fair</option>
                          <option value="1">1 &#9733; — Poor</option>
                        </select>
                      </label>
                    </div>
                    <textarea name="comment" rows="2" placeholder="Share your genuine feedback about fabric, fit, and delivery..." required style="padding:8px 12px;border-radius:12px;border:1px solid rgba(176,138,74,0.5);"></textarea>
                    <button type="submit" class="btn btn-primary" style="justify-self:start;">Submit Review</button>
                  </form>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  } catch (err) {
    ordersContainer.innerHTML = `<div class="orders-empty-card"><p>${err.message}</p></div>`;
  }
}

// Cancel Order & Toggle Review Form
ordersContainer.addEventListener("click", async (e) => {
  const revBtn = e.target.closest("[data-review-toggle]");
  if (revBtn) {
    const form = document.getElementById(`reviewForm-${revBtn.dataset.reviewToggle}`);
    if (form) form.hidden = !form.hidden;
    return;
  }

  const cancelBtn = e.target.closest("[data-cancel-id]");
  if (!cancelBtn) return;

  const reason = window.prompt("Optional: Why would you like to cancel this order?", "Changed my mind");
  if (reason === null) return; // User pressed Cancel on prompt

  const token = localStorage.getItem("vrindaveshToken");
  try {
    const res = await fetch(`https://vrindavesh.onrender.com/api/orders/${cancelBtn.dataset.cancelId}/cancel`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ reason: reason.trim() || "Cancelled by customer" })
    });
    const data = await res.json();
    if (!res.ok) {
      showOrdersToast(data.message || "Could not cancel order.");
      return;
    }

    showOrdersToast("Order cancelled successfully.", "success");
    loadOrders();
  } catch {
    showOrdersToast("Cannot reach backend server.");
  }
});

// Submit Rating & Comment after Delivery
ordersContainer.addEventListener("submit", async (e) => {
  const form = e.target.closest("[data-review-form]");
  if (!form) return;
  e.preventDefault();

  const token = localStorage.getItem("vrindaveshToken");
  const rating = form.querySelector("[name='rating']").value;
  const comment = form.querySelector("[name='comment']").value.trim();

  try {
    const res = await fetch(`https://vrindavesh.onrender.com/api/orders/${form.dataset.reviewForm}/review`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ rating, comment })
    });
    const data = await res.json();
    if (!res.ok) {
      showOrdersToast(data.message || "Could not submit review.");
      return;
    }
    showOrdersToast("Thank you for your review!", "success");
    form.hidden = true;
    form.reset();
  } catch {
    showOrdersToast("Cannot reach backend server.");
  }
});

loadOrders();
