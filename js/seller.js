(() => {
  const container = document.querySelector("#seller-content");
  if (!container) return;

  const backend = window.AgriMartBackend;
  const escape = window.AgriMart.escapeHtml;
  let company = null;
  let products = [];

  function showMessage(message, isError = false) {
    const target = container.querySelector("[data-seller-message]");
    if (!target) return;
    target.textContent = message;
    target.classList.toggle("is-error", isError);
  }

  function applicationForm() {
    return `
      <section class="dashboard-card">
        <h2>Apply as a supplier company</h2>
        <p>Applications are reviewed before your company or listings appear in the public marketplace.</p>
        <form class="profile-form" id="supplier-application-form">
          <div class="profile-form-row">
            <label>Company name<input name="companyName" maxlength="120" required></label>
            <label>Contact name<input name="contactName" autocomplete="name" maxlength="100" required></label>
          </div>
          <div class="profile-form-row">
            <label>Contact email<input name="contactEmail" type="email" autocomplete="email" maxlength="254" required></label>
            <label>Phone<input name="phone" type="tel" autocomplete="tel" pattern="[0-9+() -]{8,20}" required></label>
          </div>
          <div class="profile-form-row">
            <label>State / region<input name="region" maxlength="100" required></label>
            <label>Product specialty<input name="specialty" maxlength="120" placeholder="Seeds, irrigation, crop nutrition…" required></label>
          </div>
          <label>About the company<textarea name="about" rows="4" minlength="10" maxlength="1000" required></textarea></label>
          <button class="button button-primary" type="submit">Submit company application</button>
          <p class="inline-message" data-seller-message role="status"></p>
        </form>
      </section>
    `;
  }

  function applicationStatus(application) {
    const approved = application.status === "approved";
    const rejected = application.status === "rejected";
    return `
      <section class="dashboard-card">
        <h2>Supplier application ${approved ? "approved" : rejected ? "not approved" : "pending"}</h2>
        <p>${approved
          ? "Your company is approved. You can manage product listings and fulfillment below."
          : rejected
            ? `Review note: ${escape(application.review_notes || "Please update your application and reapply.")}`
            : "Your application is with the AgriMart marketplace team. You can return here to see its status."}</p>
        ${rejected ? applicationForm() : ""}
        ${rejected ? "" : `<p class="product-category">Application reference: ${escape(application.id)}</p>`}
      </section>
    `;
  }

  function productRows() {
    if (!products.length) {
      return `<div class="empty-state"><span aria-hidden="true">🌱</span><h3>No product listings yet</h3><p>Create a listing; an administrator must approve it before it appears in the public catalog.</p></div>`;
    }

    return `<div class="admin-list">${products.map((product) => `
      <article class="dashboard-card admin-queue-card">
        <div>
          <p class="eyebrow">${escape(window.AgriMart.getCategory(product.category_id)?.name || product.category_id)}</p>
          <h3>${escape(product.name)}</h3>
          <p>${window.AgriMart.formatPrice(Number(product.price))} · Stock: ${Number(product.stock)}</p>
          <span class="stock-status${product.moderation_status === "approved" ? "" : " stock-out"}">${escape(product.moderation_status || (product.is_active ? "approved" : "pending"))}</span>
        </div>
        <button class="button button-small button-outline" type="button" data-edit-product="${escape(product.id)}">Edit listing</button>
      </article>
    `).join("")}</div>`;
  }

  function fulfillmentRows(orderItems) {
    const paidItems = orderItems.filter((item) => {
      const order = Array.isArray(item.orders) ? item.orders[0] : item.orders;
      return order?.payment_status === "paid" && item.fulfillment_status !== "cancelled";
    });
    if (!paidItems.length) {
      return `<div class="empty-state"><span aria-hidden="true">📦</span><h3>No paid orders to fulfill</h3><p>Paid orders containing your products will appear here.</p></div>`;
    }

    return `<div class="admin-list">${paidItems.map((item) => {
      const order = Array.isArray(item.orders) ? item.orders[0] : item.orders;
      const next = {
        pending: "processing",
        processing: "shipped",
        shipped: "delivered"
      }[item.fulfillment_status];
      return `
        <article class="dashboard-card admin-queue-card">
          <div>
            <p class="eyebrow">Order ${escape(order.order_number)}</p>
            <h3>${escape(item.product_name)} × ${Number(item.quantity)}</h3>
            <p>Deliver to ${escape(order.shipping_name)} · ${escape(order.shipping_city)}, ${escape(order.shipping_state)} · ${escape(order.shipping_phone)}</p>
            <p>Address: ${escape(order.shipping_address)} · ${escape(order.shipping_postal_code)}</p>
            <p class="order-status">${escape(item.fulfillment_status)}${item.tracking_number ? ` · Tracking: ${escape(item.tracking_number)}` : ""}</p>
          </div>
          ${next ? `
            <form class="seller-fulfillment-form" data-fulfillment-form="${escape(item.id)}">
              ${next === "shipped" ? `<label>Tracking reference<input name="trackingNumber" minlength="4" maxlength="100" required></label>` : ""}
              <button class="button button-small button-primary" type="submit" data-next-status="${next}">Mark ${next}</button>
            </form>
          ` : ""}
        </article>
      `;
    }).join("")}</div>`;
  }

  function productForm(product = null) {
    const categories = window.AGRIMART_CATEGORIES.filter((category) => !category.comingSoon);
    return `
      <section class="dashboard-card" id="supplier-product-editor">
        <h2>${product ? "Edit product listing" : "Add a product listing"}</h2>
        <p>New and edited listings return to review before being published.</p>
        <form class="profile-form" id="supplier-product-form" data-edit-id="${product ? escape(product.id) : ""}">
          <div class="profile-form-row">
            <label>Product name<input name="name" maxlength="120" required value="${escape(product?.name || "")}"></label>
            <label>Category<select name="categoryId" required>${categories.map((category) => `
              <option value="${escape(category.id)}" ${product?.category_id === category.id ? "selected" : ""}>${escape(category.name)}</option>
            `).join("")}</select></label>
          </div>
          <div class="profile-form-row">
            <label>Subcategory ID<input name="subcategoryId" maxlength="120" value="${escape(product?.subcategory_id || "")}"></label>
            <label>Crops (comma-separated IDs)<input name="cropIds" maxlength="500" value="${escape((product?.crop_ids || []).join(", "))}"></label>
          </div>
          <div class="profile-form-row">
            <label>Price (INR)<input name="price" type="number" min="0" step="0.01" required value="${product ? Number(product.price) : ""}"></label>
            <label>Compare-at price (INR)<input name="originalPrice" type="number" min="0" step="0.01" required value="${product ? Number(product.original_price) : ""}"></label>
            <label>Available stock<input name="stock" type="number" min="0" max="1000000" step="1" required value="${product ? Number(product.stock) : "0"}"></label>
          </div>
          <label>Product image (JPG, PNG, WebP; up to 5 MB)<input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp"></label>
          <label>Or image URL<input name="image" type="url" maxlength="1000" value="${escape(product?.image || "")}"></label>
          <label>Description<textarea name="description" rows="4" maxlength="2000">${escape(product?.description || "")}</textarea></label>
          <div class="profile-actions">
            <button class="button button-primary" type="submit">${product ? "Save and resubmit for review" : "Submit listing for review"}</button>
            ${product ? `<button class="button button-outline" type="button" data-cancel-edit>Cancel edit</button>` : ""}
          </div>
          <p class="inline-message" data-seller-message role="status"></p>
        </form>
      </section>
    `;
  }

  function renderDashboard(orderItems) {
    container.innerHTML = `
      <section class="dashboard-card supplier-workspace-heading">
        <div>
          <p class="eyebrow">Approved supplier</p>
          <h2>${escape(company.name)}</h2>
          <p>${escape(company.region)} · ${escape(company.specialty)}</p>
        </div>
        <a class="button button-outline" href="supplier.html?id=${encodeURIComponent(company.id)}">View public profile</a>
      </section>
      <section class="dashboard-card">
        <h2>Your product listings</h2>
        <p>Approved listings appear in the AgriMart catalog. Editing a listing sends it back for admin review.</p>
        ${productRows()}
      </section>
      ${productForm()}
      <section class="dashboard-card">
        <h2>Orders to fulfill</h2>
        <p>Shipment references are entered manually; no carrier connection is configured.</p>
        ${fulfillmentRows(orderItems)}
      </section>
      <p class="inline-message" data-seller-message role="status"></p>
    `;

    container.querySelectorAll("[data-edit-product]").forEach((button) => {
      button.addEventListener("click", () => {
        const product = products.find((entry) => entry.id === button.dataset.editProduct);
        if (!product) return;
        const editor = container.querySelector("#supplier-product-editor");
        editor.outerHTML = productForm(product);
        bindProductForm();
        container.querySelector("#supplier-product-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    bindProductForm();
    container.querySelectorAll("[data-fulfillment-form]").forEach((form) => {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const button = form.querySelector("button[type='submit']");
        button.disabled = true;
        try {
          await backend.updateSupplierFulfillment(
            form.dataset.fulfillmentForm,
            button.dataset.nextStatus,
            form.elements.trackingNumber?.value.trim() || ""
          );
          await render();
        } catch (error) {
          showMessage(error.message || "Could not update order fulfillment.", true);
          button.disabled = false;
        }
      });
    });
  }

  function bindProductForm() {
    const form = container.querySelector("#supplier-product-form");
    if (!form) return;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector("button[type='submit']");
      button.disabled = true;
      showMessage("Saving listing and sending it for review…");
      try {
        const formData = new FormData(form);
        await backend.saveSupplierProduct({
          name: formData.get("name").trim(),
          categoryId: formData.get("categoryId"),
          subcategoryId: formData.get("subcategoryId").trim(),
          price: Number(formData.get("price")),
          originalPrice: Number(formData.get("originalPrice")),
          stock: Number(formData.get("stock")),
          cropIds: formData.get("cropIds").split(",").map((id) => id.trim()).filter(Boolean),
          imageFile: form.elements.imageFile.files[0] || null,
          image: formData.get("image").trim(),
          description: formData.get("description").trim()
        }, form.dataset.editId || null);
        await render();
        showMessage("Listing saved. It will appear publicly after admin approval.");
      } catch (error) {
        showMessage(error.message || "Could not save product listing.", true);
        button.disabled = false;
      }
    });

    form.querySelector("[data-cancel-edit]")?.addEventListener("click", () => {
      renderDashboard(window.__agrimartSupplierOrderItems || []);
    });
  }

  async function render() {
    const user = window.AgriMartAuth?.getUser();
    if (!user) {
      container.innerHTML = `
        <div class="empty-state">
          <span aria-hidden="true">🏢</span>
          <h2>Sign in to manage a company</h2>
          <p>Use your AgriMart grower account to apply as a supplier or access an approved company workspace.</p>
          <a class="button button-primary" href="account.html">Sign in or create an account</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `<p class="inline-message" role="status">Loading your supplier workspace…</p>`;
    try {
      company = await backend.getOwnedCompany();
      const application = await backend.getSupplierApplication();
      if (company?.approval_status === "approved" && company.is_active) {
        const [ownedProducts, orderItems] = await Promise.all([
          backend.getSupplierProducts(company.id),
          backend.getSupplierOrderItems(company.id)
        ]);
        products = ownedProducts;
        window.__agrimartSupplierOrderItems = orderItems;
        renderDashboard(orderItems);
        return;
      }
      company = null;
      container.innerHTML = application
        ? applicationStatus(application)
        : applicationForm();
      container.querySelector("#supplier-application-form")?.addEventListener("submit", async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        const button = form.querySelector("button[type='submit']");
        button.disabled = true;
        showMessage("Submitting your application…");
        try {
          const formData = new FormData(form);
          await backend.applyAsSupplier({
            companyName: formData.get("companyName").trim(),
            contactName: formData.get("contactName").trim(),
            contactEmail: formData.get("contactEmail").trim(),
            phone: formData.get("phone").trim(),
            region: formData.get("region").trim(),
            specialty: formData.get("specialty").trim(),
            about: formData.get("about").trim()
          });
          await render();
        } catch (error) {
          showMessage(error.message || "Could not submit supplier application.", true);
          button.disabled = false;
        }
      });
    } catch (error) {
      container.innerHTML = `<div class="empty-state"><span aria-hidden="true">⚠️</span><h2>Could not load company workspace</h2><p>${escape(error.message || "Check your connection and try again.")}</p><button class="button button-outline" type="button" data-retry>Try again</button></div>`;
      container.querySelector("[data-retry]")?.addEventListener("click", render);
    }
  }

  backend.ready.then(render);
  document.addEventListener("agrimart:auth-state-changed", render);
})();
