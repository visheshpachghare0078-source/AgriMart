function renderCart() {
  const cartContainer = document.querySelector("#cart-content");
  if (!cartContainer) return;

  const cart = window.AgriMart.getCart();
  const cartProducts = cart.map((item) => {
    const product = window.AgriMart.getProduct(item.productId);
    return {
      ...item,
      product,
      company: product && window.AGRIMART_COMPANIES.find((company) => company.id === product.companyId)
    };
  }).filter((item) => item.product);

  if (cartProducts.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-state cart-empty">
        <span aria-hidden="true">🧺</span><h2>Your cart is ready to grow</h2>
        <p>Explore farm essentials and add something useful for your next season.</p>
        <a class="button button-primary" href="products.html">Browse products</a>
      </div>
    `;
    return;
  }

  const subtotal = cartProducts.reduce((total, item) => total + item.product.price * item.quantity, 0);
  cartContainer.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">
        ${cartProducts.map(({ product, company, quantity }) => `
          <article class="cart-item">
            <a class="cart-item-image" href="product-details.html?id=${encodeURIComponent(product.id)}"><img src="${window.AgriMart.escapeHtml(window.AgriMart.getProductImage(product))}" data-product-image="${window.AgriMart.escapeHtml(product.id)}" alt=""></a>
            <div class="cart-item-info">
              <span class="product-category">By ${company ? company.name : "Independent supplier"}</span>
              <h2><a href="product-details.html?id=${encodeURIComponent(product.id)}">${window.AgriMart.escapeHtml(window.AgriMart.getProductName(product))}</a></h2>
              <span class="cart-item-price">${window.AgriMart.formatPrice(product.price)}</span>
            </div>
            <div class="cart-item-actions">
              <label class="sr-only" for="quantity-${product.id}">Quantity of ${window.AgriMart.escapeHtml(window.AgriMart.getProductName(product))}</label>
              <input id="quantity-${product.id}" class="quantity-input" type="number" min="1" max="99" value="${quantity}" data-quantity="${product.id}">
              <button class="remove-button" type="button" data-remove="${product.id}">Remove</button>
            </div>
            <strong class="cart-line-total">${window.AgriMart.formatPrice(product.price * quantity)}</strong>
          </article>
        `).join("")}
      </div>
      <aside class="cart-summary">
        <h2>Order summary</h2>
        <div class="summary-row"><span>Subtotal</span><strong>${window.AgriMart.formatPrice(subtotal)}</strong></div>
        <p class="summary-note">Shipping and any applicable taxes will be calculated at checkout.</p>
        <a class="button button-primary button-full" href="checkout.html">Continue to checkout</a>
        <a class="continue-shopping" href="products.html">← Continue shopping</a>
      </aside>
    </div>
  `;

  cartContainer.querySelectorAll("[data-quantity]").forEach((input) => {
    input.addEventListener("change", () => {
      const quantity = Number.parseInt(input.value, 10);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        input.value = cart.find((item) => item.productId === input.dataset.quantity).quantity;
        input.setAttribute("aria-invalid", "true");
        return;
      }

      input.removeAttribute("aria-invalid");
      const updatedCart = window.AgriMart.getCart().map((item) => (
        item.productId === input.dataset.quantity ? { ...item, quantity } : item
      ));
      window.AgriMart.saveCart(updatedCart);
      renderCart();
    });
  });

  cartContainer.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      const updatedCart = window.AgriMart.getCart().filter((item) => item.productId !== button.dataset.remove);
      window.AgriMart.saveCart(updatedCart);
      renderCart();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(renderCart);
});
document.addEventListener("agrimart:language-changed", renderCart);
