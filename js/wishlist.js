function renderWishlist() {
  const container = document.querySelector("#wishlist-content");
  if (!container) return;

  const products = window.AgriMart.getWishlist()
    .map((productId) => window.AgriMart.getProduct(productId))
    .filter(Boolean);

  container.innerHTML = products.length
    ? `<div class="product-grid">${products.map((product) => window.AgriMart.productCard(product)).join("")}</div>`
    : `<div class="empty-state"><span aria-hidden="true">♡</span><h2>No saved products yet</h2><p>Use the heart on a product card to save it here.</p><a class="button button-primary" href="products.html">Browse products</a></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(renderWishlist);
});
document.addEventListener("agrimart:wishlist-updated", renderWishlist);
document.addEventListener("agrimart:language-changed", renderWishlist);
