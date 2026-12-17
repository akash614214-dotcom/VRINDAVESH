// Shared Terms & Conditions Modal used by both index.html (footer) and login.html (register form)
(function initVrindaveshTermsModal() {
  const modalHTML = `
    <div class="modal-backdrop" id="termsModal" aria-hidden="true">
      <div class="modal-box terms-modal-box" role="dialog" aria-labelledby="termsModalTitle">
        <div class="modal-header">
          <div>
            <span class="section-label">LEGAL &amp; HERITAGE POLICY</span>
            <h3 id="termsModalTitle">Vrindavesh — Terms &amp; Conditions</h3>
          </div>
          <button type="button" class="modal-close" id="closeTermsBtn" aria-label="Close Terms">&times;</button>
        </div>

        <div class="terms-body">
          <p><strong>1. Welcome to Vrindavesh:</strong> By creating an account or browsing Vrindavesh, you agree to these Terms &amp; Conditions.</p>
          <p><strong>2. Account &amp; Security:</strong> You are responsible for keeping your login password confidential and providing accurate name, email, and mobile details for order updates.</p>
          <p><strong>3. Products &amp; Craftsmanship:</strong> Our kurtas, dhoti sets, pooja wear, and festive garments are crafted from traditional Indian textiles. Slight natural variations in weave or color tone are part of authentic craftsmanship.</p>
          <p><strong>4. Orders, Pricing &amp; Payments:</strong> All prices are listed in Indian Rupees (INR). Orders are confirmed only after successful payment or Cash on Delivery verification (when enabled).</p>
          <p><strong>5. Shipping &amp; Returns:</strong> Delivery timelines and return/exchange eligibility depend on your PIN code and product condition (unused, unwashed, with original tags).</p>
          <p><strong>6. Privacy:</strong> We respect your privacy and never store raw debit/credit card details on our website.</p>
          <p><strong>7. Contact Us:</strong> For any questions regarding these terms, please contact us at <em>[Add your real support email]</em>.</p>
        </div>

        <div class="terms-footer-action">
          <button type="button" class="btn btn-primary" id="acceptTermsModalBtn">Close</button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);

  const termsModal = document.getElementById("termsModal");
  const closeTermsBtn = document.getElementById("closeTermsBtn");
  const acceptTermsModalBtn = document.getElementById("acceptTermsModalBtn");

  function openTerms(event) {
    event.preventDefault();
    termsModal.classList.add("open");
    termsModal.setAttribute("aria-hidden", "false");
  }

  function closeTerms() {
    termsModal.classList.remove("open");
    termsModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-open-terms]").forEach((trigger) => {
    trigger.addEventListener("click", openTerms);
  });

  closeTermsBtn.addEventListener("click", closeTerms);
  acceptTermsModalBtn.addEventListener("click", closeTerms);
  termsModal.addEventListener("click", (event) => {
    if (event.target === termsModal) closeTerms();
  });
})();
