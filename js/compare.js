function renderComparePage() {
  const container = document.querySelector("#compare-content");
  if (!container) return;

  const compareIds = window.AgriMart.getCompare();
  const products = compareIds.map((id) => window.AgriMart.getProduct(id)).filter(Boolean);
  const availableToAdd = window.AGRIMART_PRODUCTS.filter((p) => !compareIds.includes(p.id));
  const atLimit = products.length >= window.AgriMart.MAX_COMPARE;

  const toolbar = `
    <div class="compare-toolbar">
      <form class="compare-add-form" id="compare-add-form">
        <label class="sr-only" for="compare-product-select">Add a product to compare</label>
        <select id="compare-product-select" ${atLimit ? "disabled" : ""}>
          <option value="">${atLimit ? `Maximum ${window.AgriMart.MAX_COMPARE} products selected` : "Choose a product to add..."}</option>
          ${availableToAdd.map((p) => `<option value="${p.id}">${window.AgriMart.escapeHtml(p.name)} — ${window.AgriMart.formatPrice(p.price)}</option>`).join("")}
        </select>
        <button class="button button-small button-outline" type="submit" ${atLimit ? "disabled" : ""}>Add to compare</button>
      </form>
      <div class="profile-actions">
        <span class="demo-note" style="margin:0">${products.length} of ${window.AgriMart.MAX_COMPARE} selected</span>
        ${products.length ? '<button type="button" class="text-button" data-clear-compare>Clear all</button>' : ""}
      </div>
    </div>
    <p class="inline-message" id="compare-status" role="status"></p>
  `;

  if (!products.length) {
    container.innerHTML = `
      ${toolbar}
      <div class="empty-state">
        <span aria-hidden="true">⚖️</span>
        <h2>No products selected yet</h2>
        <p>Click <strong>+ Compare</strong> on any product card, or choose a product from the dropdown above to start comparing.</p>
        <a class="button button-primary" href="products.html">Browse catalog</a>
      </div>
    `;
  } else {
    const lowestPrice = Math.min(...products.map((p) => p.price));
    const highestRating = Math.max(...products.map((p) => p.rating));

    container.innerHTML = `
      ${toolbar}
      <div class="table-scroll" role="region" aria-label="Product comparison table" tabindex="0">
        <table class="compare-table">
          <thead>
            <tr>
              <th scope="col">Product</th>
              ${products.map((product) => `
                <th scope="col">
                  <div class="compare-product-head">
                    <a href="product-details.html?id=${encodeURIComponent(product.id)}">
                      <img src="${window.AgriMart.escapeHtml(window.AgriMart.getProductImage(product))}" data-product-image="${window.AgriMart.escapeHtml(product.id)}" alt="${window.AgriMart.escapeHtml(window.AgriMart.getProductName(product))}" loading="lazy">
                    </a>
                    <a href="product-details.html?id=${encodeURIComponent(product.id)}">${window.AgriMart.escapeHtml(window.AgriMart.getProductName(product))}</a>
                  </div>
                </th>
              `).join("")}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Price</th>
              ${products.map((product) => {
                const discount = window.AgriMart.productDiscount(product);
                const isBest = products.length > 1 && product.price === lowestPrice;
                return `
                  <td>
                    <strong class="product-price">${window.AgriMart.formatPrice(product.price)}</strong>
                    ${isBest ? '<span class="compare-highlight">Lowest</span>' : ""}
                    ${discount ? `<br><del style="color:var(--muted);font-size:12px">${window.AgriMart.formatPrice(product.originalPrice)}</del> <span style="color:var(--amber-700);font-size:12px;font-weight:700">${discount}% off</span>` : ""}
                  </td>
                `;
              }).join("")}
            </tr>
            <tr>
              <th scope="row">Supplier</th>
              ${products.map((product) => {
                const company = window.AgriMart.getCompany(product.companyId);
                return `<td><a class="seller-link" href="supplier.html?id=${encodeURIComponent(product.companyId)}"><strong>${company ? window.AgriMart.escapeHtml(company.name) : "Independent supplier"}</strong></a>${company?.region ? `<br><span style="color:var(--muted);font-size:12px">${window.AgriMart.escapeHtml(company.region)}</span>` : ""}</td>`;
              }).join("")}
            </tr>
            <tr>
              <th scope="row">Category</th>
              ${products.map((product) => {
                const category = window.AgriMart.getCategory(product.category);
                return `<td>${category ? `${category.icon} ${category.name}` : "Farm supplies"}</td>`;
              }).join("")}
            </tr>
            <tr>
              <th scope="row">Rating</th>
              ${products.map((product) => {
                const isTop = products.length > 1 && product.rating === highestRating;
                return `
                  <td>
                    <div class="product-rating" style="margin-bottom:0">
                      ${window.AgriMart.renderStars(product.rating)}
                      <strong>${product.rating}</strong>
                      <span>(${product.reviewCount})</span>
                      ${isTop ? '<span class="compare-highlight">Top rated</span>' : ""}
                    </div>
                  </td>
                `;
              }).join("")}
            </tr>
            <tr>
              <th scope="row">Stock status</th>
              ${products.map((product) => {
                const stock = window.AgriMart.getEffectiveStock(product);
                const stockClass = stock < 1 ? " stock-out" : stock <= 10 ? " stock-low" : "";
                const stockText = stock < 1 ? "Out of stock" : stock > 10 ? `${stock} in stock` : `Only ${stock} left`;
                return `<td><span class="stock-status${stockClass}">${stockText}</span></td>`;
              }).join("")}
            </tr>
            <tr>
              <th scope="row">Summary</th>
              ${products.map((product) => `<td>${window.AgriMart.escapeHtml(product.description)}</td>`).join("")}
            </tr>
            <tr>
              <th scope="row">Actions</th>
              ${products.map((product) => {
                const stock = window.AgriMart.getEffectiveStock(product);
                const isAlertSaved = window.AgriMart.getStockAlerts().includes(product.id);
                return `
                  <td>
                    <div class="compare-actions-cell">
                      ${stock < 1
                        ? `<button class="button button-small button-outline stock-alert-btn${isAlertSaved ? " is-saved" : ""}" type="button" data-toggle-stock-alert="${product.id}" aria-pressed="${isAlertSaved}">${isAlertSaved ? "Alert saved" : "Notify me"}</button>`
                        : window.AgriMart.getCart().some((item) => item.productId === product.id)
                          ? `<a class="button button-small button-primary" href="cart.html" data-view-in-cart="${product.id}">${window.AgriMartI18n ? window.AgriMartI18n.t("card.viewInCart", "View in cart") : "View in cart"}</a>`
                          : `<button class="button button-small button-primary" type="button" data-compare-add-cart="${product.id}">${window.AgriMartI18n ? window.AgriMartI18n.t("card.addToCart", "Add to cart") : "Add to cart"}</button>`}
                      <button class="button button-small button-outline" type="button" data-compare-remove="${product.id}">Remove</button>
                    </div>
                  </td>
                `;
              }).join("")}
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  container.querySelector("#compare-add-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const select = container.querySelector("#compare-product-select");
    const status = container.querySelector("#compare-status");
    if (!select.value) {
      status.classList.add("is-error");
      status.textContent = "Choose a product from the dropdown first.";
      return;
    }
    const result = window.AgriMart.toggleCompare(select.value);
    if (result.limitReached && status) {
      status.classList.add("is-error");
      status.textContent = `Compare up to ${window.AgriMart.MAX_COMPARE} products at once.`;
    }
  });

  container.querySelectorAll("[data-compare-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = window.AgriMart.getCompare().filter((id) => id !== btn.dataset.compareRemove);
      window.AgriMart.saveCompare(next);
    });
  });

  container.querySelectorAll("[data-compare-add-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const status = container.querySelector("#compare-status");
      const productId = btn.dataset.compareAddCart;
      try {
        window.AgriMart.addToCart(productId);
        const product = window.AgriMart.getProduct(productId);
        const viewLabel = window.AgriMartI18n ? window.AgriMartI18n.t("card.viewInCart", "View in cart") : "View in cart";
        const link = document.createElement("a");
        link.className = btn.className;
        link.href = "cart.html";
        link.dataset.viewInCart = productId;
        link.textContent = viewLabel;
        btn.replaceWith(link);
        status.classList.remove("is-error");
        status.textContent = `${window.AgriMart.getProductName(product)} added to cart.`;
      } catch (error) {
        status.classList.add("is-error");
        status.textContent = error.message;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(renderComparePage);
});
document.addEventListener("agrimart:compare-updated", renderComparePage);
document.addEventListener("agrimart:stock-updated", renderComparePage);
document.addEventListener("agrimart:language-changed", renderComparePage);
