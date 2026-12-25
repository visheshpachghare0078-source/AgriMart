function renderCheckout() {
  const container = document.querySelector("#checkout-content");
  if (!container) return;

  const items = window.AgriMart.getCart()
    .map((item) => ({ ...item, product: window.AgriMart.getProduct(item.productId) }))
    .filter((item) => item.product);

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
          <label>Email address<input name="email" type="email" autocomplete="email" required></label>
          <label>Phone number<input name="phone" type="tel" autocomplete="tel" inputmode="numeric" pattern="[0-9]{10}" required></label>
          <label>Postal code<input name="postalCode" autocomplete="postal-code" inputmode="numeric" pattern="[0-9]{5,10}" required></label>
          <label class="form-wide">Street address<input name="address" autocomplete="street-address" required maxlength="200"></label>
          <label>City<input name="city" autocomplete="address-level2" required maxlength="80"></label>
          <label>State<input name="state" autocomplete="address-level1" required maxlength="80"></label>
        </div>
        <p class="demo-note">Submitting creates a sample order. Signed-in order history syncs to your account; delivery details are not saved.</p>
        <button class="button button-primary" type="submit">Place sample order</button>
        <p class="inline-message" id="checkout-message" role="status"></p>
      </form>
      <aside class="cart-summary checkout-summary"><h2>Order summary</h2>
        ${items.map(({ product, quantity }) => `<div class="summary-row"><span><span data-checkout-product-name="${window.AgriMart.escapeHtml(product.id)}">${window.AgriMart.escapeHtml(window.AgriMart.getProductName(product))}</span> × ${quantity}</span><strong>${window.AgriMart.formatPrice(product.price * quantity)}</strong></div>`).join("")}
        <div class="summary-row summary-row-total"><span>Subtotal</span><strong>${window.AgriMart.formatPrice(subtotal)}</strong></div>
        <p class="summary-note">Shipping and payment are not processed in this demo.</p>
      </aside>
    </div>
  `;

  container.querySelector("#checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const order = {
      id: `AGR-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      total: subtotal,
      status: "Demo order received",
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
      <div class="empty-state order-success"><span aria-hidden="true">✓</span><h2>Sample order created</h2>
        <p>Your demo order ID is <strong>${order.id}</strong>. No payment was collected and no delivery was arranged.</p>
        <a class="button button-primary" href="orders.html">View order history</a>
        <a class="continue-shopping" href="products.html">Continue shopping</a>
      </div>`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(renderCheckout);
});
document.addEventListener("agrimart:language-changed", () => {
  document.querySelectorAll("[data-checkout-product-name]").forEach((element) => {
    const product = window.AgriMart.getProduct(element.dataset.checkoutProductName);
    if (product) element.textContent = window.AgriMart.getProductName(product);
  });
});
