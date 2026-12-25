function loadOrders() {
  return window.AgriMart.getOrders();
}

function orderCard(order) {
  const orderDate = new Date(order.createdAt).toLocaleDateString();
  const items = order.items.map((item) => {
    const product = item.productId ? window.AgriMart.getProduct(item.productId) : null;
    const name = product ? window.AgriMart.getProductName(product) : item.name;
    const productAttribute = product ? `data-order-product-name="${window.AgriMart.escapeHtml(product.id)}"` : "";
    return `<li><span ${productAttribute}>${window.AgriMart.escapeHtml(name)}</span> × ${item.quantity}</li>`;
  }).join("");
  return `<article class="order-card" id="order-${encodeURIComponent(order.id)}">
    <div class="order-card-heading"><div><span class="product-category">Order ${order.id}</span><p>Placed ${orderDate}</p></div><strong>${window.AgriMart.formatPrice(order.total)}</strong></div>
    <p class="order-status"><span aria-hidden="true">●</span> ${order.status}</p>
    <ul>${items}</ul>
  </article>`;
}

function renderOrders() {
  const container = document.querySelector("#orders-list");
  if (!container) return;
  const orders = loadOrders();
  container.innerHTML = orders.length
    ? orders.map(orderCard).join("")
    : `<div class="empty-state"><span aria-hidden="true">📦</span><h2>No orders yet</h2><p>Your sample orders will appear here after demo checkout.</p><a class="button button-primary" href="products.html">Browse products</a></div>`;

  const trackingForm = document.querySelector("#tracking-form");
  const trackingResult = document.querySelector("#tracking-result");
  trackingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = trackingForm.elements.orderId.value.trim().toUpperCase();
    const match = orders.find((order) => order.id.toUpperCase() === query);
    trackingResult.textContent = match
      ? `${match.id}: ${match.status}. This is a local demo status; shipment tracking is not connected.`
      : "No matching demo order was found in this browser.";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(renderOrders);
});
document.addEventListener("agrimart:language-changed", () => {
  document.querySelectorAll("[data-order-product-name]").forEach((element) => {
    const product = window.AgriMart.getProduct(element.dataset.orderProductName);
    if (product) element.textContent = window.AgriMart.getProductName(product);
  });
});
