const checkoutPaymentMethods = {
  cash_on_delivery: "Cash on delivery (demo)",
  upi: "UPI",
  credit_debit_card: "Credit / debit card",
  net_banking: "Net banking",
  wallet: "Digital wallet"
};

function checkoutPaymentOptions() {
  return `
    <fieldset class="checkout-payment-options">
      <legend>Payment method</legend>
      ${Object.entries(checkoutPaymentMethods).map(([value, label]) => `
        <label class="checkout-payment-option">
          <input type="radio" name="paymentMethod" value="${value}" ${value === "credit_debit_card" ? "checked" : ""} required>
          <span>${label}</span>
        </label>
      `).join("")}
      <p class="demo-note">Demo only: every option is simulated. No card, UPI, bank, wallet, or cash payment is processed or collected.</p>
    </fieldset>
  `;
}

function isCheckoutPaymentMethod(value) {
  return Object.hasOwn(checkoutPaymentMethods, value);
}

function renderLocalDemoCheckout(container, items) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  container.innerHTML = `
    <div class="checkout-layout">
      <form class="checkout-form" id="checkout-form">
        <h2>Delivery details</h2>
        <div class="form-grid">
          <label>Full name<input name="name" autocomplete="name" required maxlength="100"></label>
          <label>Email address<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
          <label>Phone number<input name="phone" type="tel" autocomplete="tel" pattern="[0-9+\\(\\)\\- ]{8,20}" required></label>
          <label>Postal code<input name="postalCode" autocomplete="postal-code" pattern="[0-9A-Za-z\\- ]{4,10}" required></label>
          <label class="form-wide">Street address<input name="address" autocomplete="street-address" required maxlength="200"></label>
          <label>City<input name="city" autocomplete="address-level2" required maxlength="80"></label>
          <label>State<input name="state" autocomplete="address-level1" required maxlength="80"></label>
        </div>
        ${checkoutPaymentOptions()}
        <p class="demo-note">This guest checkout creates a browser-only sample order. Delivery details are not saved or sent anywhere.</p>
        <button class="button button-primary" type="submit">Place demo order</button>
        <p class="inline-message" id="checkout-message" role="status"></p>
      </form>
      <aside class="cart-summary checkout-summary"><h2>Order summary</h2>
        ${checkoutSummary(items)}
        <div class="summary-row summary-row-total"><span>Subtotal</span><strong>${window.AgriMart.formatPrice(subtotal)}</strong></div>
        <p class="summary-note">No payment or shipping is arranged.</p>
      </aside>
    </div>
    <p class="demo-note">Want an account order with sandbox payment and fulfillment tracking? <a href="account.html">Sign in</a>.</p>
  `;

  container.querySelector("#checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const paymentMethod = formData.get("paymentMethod");
    if (!isCheckoutPaymentMethod(paymentMethod)) {
      const message = form.querySelector("#checkout-message");
      message.textContent = "Choose a supported payment method.";
      message.classList.add("is-error");
      return;
    }
    const order = {
      id: `AGR-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      total: subtotal,
      paymentMethod,
      status: "Local demo order received",
      items: items.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity
      }))
    };
    const orders = window.AgriMart.getOrders();
    orders.unshift(order);
    window.AgriMart.saveOrders(orders);
    window.AgriMart.saveCart([]);
    container.innerHTML = `
      <div class="empty-state order-success"><span aria-hidden="true">✓</span><h2>Local demo order created</h2>
        <p>Order ID: <strong>${window.AgriMart.escapeHtml(order.id)}</strong>. Method: ${window.AgriMart.escapeHtml(checkoutPaymentMethods[order.paymentMethod])}. This is a local demo; no payment was collected and no delivery was arranged.</p>
        <a class="button button-primary" href="orders.html">View order history</a>
        <a class="continue-shopping" href="products.html">Continue shopping</a>
      </div>`;
  });
}

function checkoutSummary(items) {
  return items.map(({ product, quantity }) => `
    <div class="summary-row">
      <span><span data-checkout-product-name="${window.AgriMart.escapeHtml(product.id)}">${window.AgriMart.escapeHtml(window.AgriMart.getProductName(product))}</span> × ${quantity}</span>
      <strong>${window.AgriMart.formatPrice(product.price * quantity)}</strong>
    </div>
  `).join("");
}

function renderSandboxPayment(container, order) {
  const safeNumber = window.AgriMart.escapeHtml(order.orderNumber);
  const paymentMethod = checkoutPaymentMethods[order.paymentMethod] || checkoutPaymentMethods.credit_debit_card;
  const isCod = order.paymentMethod === "cash_on_delivery";
  container.innerHTML = `
    <div class="empty-state sandbox-payment-step">
      <span aria-hidden="true">🧪</span>
      <h2>Order ${safeNumber} is ready for ${window.AgriMart.escapeHtml(paymentMethod)} simulation</h2>
      <p>Total: <strong>${window.AgriMart.formatPrice(Number(order.total))}</strong>. ${isCod ? "COD selection is only a demo; a successful simulation records the order as sandbox-paid so the sample fulfillment flow can continue." : "This is a local simulation."} No payment details or cash are collected.</p>
      <div class="sandbox-payment-actions">
        <button class="button button-primary" type="button" data-sandbox-payment="true">Simulate ${isCod ? "COD confirmation" : "successful payment"}</button>
        <button class="button button-outline" type="button" data-sandbox-payment="false">Simulate ${isCod ? "COD cancellation" : "declined payment"}</button>
      </div>
      <p class="inline-message" data-payment-message role="status"></p>
    </div>
  `;
  container.querySelectorAll("[data-sandbox-payment]").forEach((button) => {
    button.addEventListener("click", async () => {
      button.disabled = true;
      container.querySelectorAll("[data-sandbox-payment]").forEach((other) => { other.disabled = true; });
      const message = container.querySelector("[data-payment-message]");
      message.textContent = "Recording sandbox result…";
      try {
        const result = await window.AgriMartBackend.completeSandboxPayment(
          order.id,
          button.dataset.sandboxPayment === "true"
        );
        if (result.paymentStatus === "paid") {
          window.AgriMart.saveCart([]);
          container.innerHTML = `
            <div class="empty-state order-success">
              <span aria-hidden="true">✓</span><h2>${isCod ? "Demo COD order confirmed" : "Sandbox payment successful"}</h2>
              <p>Order ${window.AgriMart.escapeHtml(result.orderNumber)} is recorded as sandbox-paid. No money or cash was collected.</p>
              <a class="button button-primary" href="orders.html">View order and fulfillment</a>
              <a class="continue-shopping" href="products.html">Continue shopping</a>
            </div>`;
        } else {
          message.textContent = isCod
            ? "Demo COD cancelled. No payment was collected and your cart is unchanged."
            : "Sandbox payment declined. Your order is saved as unpaid; your cart is unchanged. You can retry the sandbox payment.";
          container.querySelectorAll("[data-sandbox-payment]").forEach((other) => { other.disabled = false; });
        }
      } catch (error) {
        message.textContent = error.message || "Could not record sandbox payment.";
        message.classList.add("is-error");
        container.querySelectorAll("[data-sandbox-payment]").forEach((other) => { other.disabled = false; });
      }
    });
  });
}

function renderPersistentCheckout(container, items, user) {
  if (!items.length) {
    container.innerHTML = `<div class="empty-state"><span aria-hidden="true">🧺</span><h2>Your cart is empty</h2><p>Add products before continuing to checkout.</p><a class="button button-primary" href="products.html">Browse products</a></div>`;
    return;
  }

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  container.innerHTML = `
    <div class="checkout-layout">
      <form class="checkout-form" id="checkout-form">
        <h2>Delivery details</h2>
        <div class="form-grid">
          <label>Full name<input name="name" autocomplete="name" required maxlength="100"></label>
          <label>Email address<input name="email" type="email" autocomplete="email" required maxlength="254" value="${window.AgriMart.escapeHtml(user.email || "")}"></label>
          <label>Phone number<input name="phone" type="tel" autocomplete="tel" pattern="[0-9+\\(\\)\\- ]{8,20}" required></label>
          <label>Postal code<input name="postalCode" autocomplete="postal-code" pattern="[0-9A-Za-z\\- ]{4,10}" required></label>
          <label class="form-wide">Street address<input name="address" autocomplete="street-address" required maxlength="200"></label>
          <label>City<input name="city" autocomplete="address-level2" required maxlength="80"></label>
          <label>State<input name="state" autocomplete="address-level1" required maxlength="80"></label>
        </div>
        ${checkoutPaymentOptions()}
        <p class="demo-note">Delivery details are sent to AgriMart's Supabase database to create this order. They are visible to you, authorized suppliers fulfilling it, and platform administrators.</p>
        <button class="button button-primary" type="submit">Place order</button>
        <p class="inline-message" id="checkout-message" role="status"></p>
      </form>
      <aside class="cart-summary checkout-summary"><h2>Order summary</h2>
        ${checkoutSummary(items)}
        <div class="summary-row summary-row-total"><span>Subtotal</span><strong>${window.AgriMart.formatPrice(subtotal)}</strong></div>
        <p class="summary-note">All listed methods are simulated; no money or payment details are collected.</p>
      </aside>
    </div>
  `;

  container.querySelector("#checkout-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const button = form.querySelector("button[type='submit']");
    const message = form.querySelector("#checkout-message");
    button.disabled = true;
    message.textContent = "Creating your order…";
    try {
      const formData = new FormData(form);
      const paymentMethod = formData.get("paymentMethod");
      if (!isCheckoutPaymentMethod(paymentMethod)) {
        throw new Error("Choose a supported payment method.");
      }
      const order = await window.AgriMartBackend.createMarketplaceOrder(
        items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
        {
          name: formData.get("name").trim(),
          email: formData.get("email").trim(),
          phone: formData.get("phone").trim(),
          postalCode: formData.get("postalCode").trim(),
          address: formData.get("address").trim(),
          city: formData.get("city").trim(),
          state: formData.get("state").trim()
        },
        paymentMethod
      );
      renderSandboxPayment(container, order);
    } catch (error) {
      message.textContent = error.message || "Could not create your order.";
      message.classList.add("is-error");
      button.disabled = false;
    }
  });
}

function renderCheckout() {
  const container = document.querySelector("#checkout-content");
  if (!container) return;

  const items = window.AgriMart.getCart()
    .map((item) => ({ ...item, product: window.AgriMart.getProduct(item.productId) }))
    .filter((item) => item.product);

  const user = window.AgriMartAuth.getUser();
  if (user) renderPersistentCheckout(container, items, user);
  else renderLocalDemoCheckout(container, items);
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(renderCheckout);
});
document.addEventListener("agrimart:auth-state-changed", renderCheckout);
document.addEventListener("agrimart:language-changed", () => {
  document.querySelectorAll("[data-checkout-product-name]").forEach((element) => {
    const product = window.AgriMart.getProduct(element.dataset.checkoutProductName);
    if (product) element.textContent = window.AgriMart.getProductName(product);
  });
});
