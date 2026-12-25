function initAccountPage() {
  const form = document.querySelector("#farm-profile-form");
  const regionSelect = document.querySelector("#profile-region");
  const cropsContainer = document.querySelector("#profile-crops");
  const summaryContainer = document.querySelector("#farm-profile-summary");
  const messageEl = document.querySelector("#profile-message");
  const clearBtn = document.querySelector("#clear-profile-btn");
  if (!form || !regionSelect || !cropsContainer) return;

  regionSelect.innerHTML = (window.AGRIMART_REGIONS || [])
    .map((region) => `<option value="${region.id}">${region.name}</option>`)
    .join("");

  cropsContainer.innerHTML = window.AGRIMART_CROPS.map((crop) => `
    <label>
      <input type="checkbox" name="crops" value="${crop.id}">
      <span>${crop.icon} ${crop.name}</span>
    </label>
  `).join("");

  function populateForm() {
    const profile = window.AgriMart.getFarmProfile();
    form.elements.location.value = profile?.location || "";
    form.elements.region.value = profile?.region || "general";
    form.elements.farmSize.value = profile?.farmSize || "";
    form.elements.sizeUnit.value = profile?.sizeUnit || "acres";
    const cropSet = new Set(profile?.crops || []);
    cropsContainer.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
      checkbox.checked = cropSet.has(checkbox.value);
    });

    if (profile && (profile.location || profile.farmSize || profile.crops.length)) {
      const parts = [];
      if (profile.location) parts.push(window.AgriMart.escapeHtml(profile.location));
      if (profile.farmSize) parts.push(`${window.AgriMart.escapeHtml(profile.farmSize)} ${profile.sizeUnit}`);
      if (profile.crops.length) {
        const names = profile.crops
          .map((id) => window.AGRIMART_CROPS.find((c) => c.id === id)?.name)
          .filter(Boolean);
        if (names.length) parts.push(names.join(", "));
      }
      summaryContainer.innerHTML = `<div class="profile-saved-pill">✓ Saved: ${parts.join(" · ")}</div>`;
    } else {
      summaryContainer.innerHTML = "";
    }
  }

  function renderRecommendations() {
    const section = document.querySelector("#account-recommendations-section");
    const grid = document.querySelector("#account-recommendations");
    if (!section || !grid) return;

    const profile = window.AgriMart.getFarmProfile();
    const tailored = window.AgriMart.getTailoredProducts(profile, 4);
    if (!profile || !tailored.length) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    grid.innerHTML = tailored.map(({ product, reason }) => `
      <div class="tailored-card-wrap">
        <p class="tailored-reason">${window.AgriMart.escapeHtml(reason)}</p>
        ${window.AgriMart.productCard(product)}
      </div>
    `).join("");
  }

  function renderStockAlerts() {
    const container = document.querySelector("#account-stock-alerts");
    if (!container) return;

    const alerts = window.AgriMart.getStockAlerts()
      .map((id) => window.AgriMart.getProduct(id))
      .filter(Boolean);

    if (!alerts.length) {
      container.innerHTML = `<p class="demo-note" style="margin:0">No stock alerts saved yet. Open any product details page (or use the demo out-of-stock toggle there) to save an alert.</p>`;
      return;
    }

    container.innerHTML = alerts.map((product) => {
      const stock = window.AgriMart.getEffectiveStock(product);
      const isAvailable = stock > 0;
      return `
        <div class="alert-list-item">
          <div>
            <strong><a href="product-details.html?id=${encodeURIComponent(product.id)}" class="seller-link">${window.AgriMart.escapeHtml(product.name)}</a></strong>
            <div><span class="stock-status${isAvailable ? "" : " stock-out"}">${isAvailable ? `Available (${stock} demo stock)` : "Out of stock"}</span></div>
          </div>
          <div class="alert-item-actions">
            ${!isAvailable ? `<button class="button button-small button-primary" type="button" data-demo-restock="${product.id}">Simulate restock</button>` : ""}
            <button class="button button-small button-outline" type="button" data-remove-alert="${product.id}">Remove</button>
          </div>
        </div>
      `;
    }).join("");

    container.querySelectorAll("[data-demo-restock]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = window.AgriMart.getProduct(btn.dataset.demoRestock);
        window.AgriMart.setDemoStock(btn.dataset.demoRestock, product?.stock || 10);
      });
    });

    container.querySelectorAll("[data-remove-alert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const updated = window.AgriMart.getStockAlerts().filter((id) => id !== btn.dataset.removeAlert);
        window.AgriMart.saveStockAlerts(updated);
      });
    });
  }

  function renderAccountOrders() {
    const container = document.querySelector("#account-orders-list");
    if (!container) return;

    const orders = window.AgriMart.getOrders().slice(0, 3);
    if (!orders.length) {
      container.innerHTML = `<p class="demo-note" style="margin:0">No demo orders placed in this browser yet. <a class="seller-link" href="products.html"><strong>Browse products</strong></a> to try demo checkout.</p>`;
      return;
    }

    container.innerHTML = orders.map((order) => `
      <div class="alert-list-item">
        <div>
          <strong>Order ${window.AgriMart.escapeHtml(order.id)}</strong>
          <div style="color:var(--muted);font-size:12px">${new Date(order.createdAt).toLocaleDateString()} · ${window.AgriMart.escapeHtml(order.status)}</div>
        </div>
        <div style="text-align:right">
          <strong style="display:block">${window.AgriMart.formatPrice(order.total)}</strong>
          <a class="text-link" style="font-size:12px" href="orders.html#order-${encodeURIComponent(order.id)}">View →</a>
        </div>
      </div>
    `).join("");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedCrops = [...cropsContainer.querySelectorAll('input[type="checkbox"]:checked')].map((el) => el.value);
    const profile = {
      location: form.elements.location.value.trim(),
      region: form.elements.region.value,
      farmSize: form.elements.farmSize.value.trim(),
      sizeUnit: form.elements.sizeUnit.value,
      crops: selectedCrops
    };
    window.AgriMart.saveFarmProfile(profile);
    populateForm();
    renderRecommendations();
    messageEl.classList.remove("is-error");
    messageEl.textContent = "Farm profile saved locally in this browser.";
  });

  clearBtn?.addEventListener("click", () => {
    window.AgriMart.clearFarmProfile();
    populateForm();
    renderRecommendations();
    messageEl.classList.remove("is-error");
    messageEl.textContent = "Farm profile cleared.";
  });

  populateForm();
  renderRecommendations();
  renderStockAlerts();
  renderAccountOrders();

  document.addEventListener("agrimart:stock-alerts-updated", renderStockAlerts);
  document.addEventListener("agrimart:stock-updated", () => {
    renderStockAlerts();
    renderRecommendations();
  });
  document.addEventListener("agrimart:language-changed", () => {
    renderRecommendations();
    renderStockAlerts();
    renderAccountOrders();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(initAccountPage);
});
