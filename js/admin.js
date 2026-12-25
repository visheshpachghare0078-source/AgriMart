(() => {
  const container = document.querySelector("#admin-content");
  if (!container) return;

  const backend = window.AgriMartBackend;
  const escape = window.AgriMart.escapeHtml;

  function safeImageUrl(value) {
    try {
      const url = new URL(value, window.location.href);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  }

  function renderQueues(queues) {
    container.innerHTML = `
      <div class="admin-dashboard-grid">
        <section class="dashboard-card">
          <h2>Supplier applications <span class="utility-count">${queues.applications.length}</span></h2>
          ${queues.applications.length ? `<div class="admin-list">${queues.applications.map((application) => `
            <article class="dashboard-card admin-queue-card">
              <div>
                <p class="eyebrow">${escape(application.companies?.region || "Supplier application")}</p>
                <h3>${escape(application.companies?.name || "Company")}</h3>
                <p>${escape(application.companies?.specialty || "")}</p>
                <p>${escape(application.contact_name)} · ${escape(application.contact_email)} · ${escape(application.phone)}</p>
                <p>${escape(application.companies?.about || "")}</p>
              </div>
              <div class="admin-review-actions">
                <label class="sr-only" for="application-note-${escape(application.id)}">Review note</label>
                <input id="application-note-${escape(application.id)}" data-review-note="${escape(application.id)}" maxlength="1000" placeholder="Optional review note">
                <button class="button button-small button-primary" type="button" data-review-kind="application" data-id="${escape(application.id)}" data-approved="true">Approve</button>
                <button class="button button-small button-outline" type="button" data-review-kind="application" data-id="${escape(application.id)}" data-approved="false">Reject</button>
              </div>
            </article>
          `).join("")}</div>` : `<p class="demo-note">No supplier applications are waiting for review.</p>`}
        </section>

        <section class="dashboard-card">
          <h2>Product listings <span class="utility-count">${queues.products.length}</span></h2>
          ${queues.products.length ? `<div class="admin-list">${queues.products.map((product) => {
            const imageUrl = safeImageUrl(product.image);
            return `
              <article class="dashboard-card admin-queue-card">
                <div>
                  ${imageUrl ? `<img class="admin-product-image" src="${escape(imageUrl)}" alt="">` : ""}
                  <p class="eyebrow">${escape(product.companies?.name || "Supplier")}</p>
                  <h3>${escape(product.name)}</h3>
                  <p>${window.AgriMart.formatPrice(Number(product.price))} · Stock: ${Number(product.stock)}</p>
                  <p>${escape(product.description || "")}</p>
                </div>
                <div class="admin-review-actions">
                  <button class="button button-small button-primary" type="button" data-review-kind="product" data-id="${escape(product.id)}" data-approved="true">Approve</button>
                  <button class="button button-small button-outline" type="button" data-review-kind="product" data-id="${escape(product.id)}" data-approved="false">Reject</button>
                </div>
              </article>
            `;
          }).join("")}</div>` : `<p class="demo-note">No product listings are waiting for review.</p>`}
        </section>

        <section class="dashboard-card">
          <h2>Cancellation and refund requests <span class="utility-count">${queues.requests.length}</span></h2>
          ${queues.requests.length ? `<div class="admin-list">${queues.requests.map((request) => `
            <article class="dashboard-card admin-queue-card">
              <div>
                <p class="eyebrow">${escape(request.request_type)} · Order ${escape(request.orders?.order_number || "")}</p>
                <h3>${window.AgriMart.formatPrice(Number(request.orders?.total || 0))}</h3>
                <p>${escape(request.reason)}</p>
              </div>
              <div class="admin-review-actions">
                <label class="sr-only" for="request-note-${escape(request.id)}">Review note</label>
                <input id="request-note-${escape(request.id)}" data-review-note="${escape(request.id)}" maxlength="1000" placeholder="Optional review note">
                <button class="button button-small button-primary" type="button" data-review-kind="request" data-id="${escape(request.id)}" data-approved="true">Approve</button>
                <button class="button button-small button-outline" type="button" data-review-kind="request" data-id="${escape(request.id)}" data-approved="false">Reject</button>
              </div>
            </article>
          `).join("")}</div>` : `<p class="demo-note">No customer requests are waiting for review.</p>`}
        </section>
      </div>
      <p class="inline-message" id="admin-message" role="status" aria-live="polite"></p>
    `;

    container.querySelectorAll("[data-review-kind]").forEach((button) => {
      button.addEventListener("click", async () => {
        button.disabled = true;
        const card = button.closest(".admin-queue-card");
        const note = card.querySelector(`[data-review-note="${CSS.escape(button.dataset.id)}"]`)?.value.trim() || "";
        try {
          const approved = button.dataset.approved === "true";
          if (button.dataset.reviewKind === "application") {
            await backend.reviewSupplierApplication(button.dataset.id, approved ? "approved" : "rejected", note);
          } else if (button.dataset.reviewKind === "product") {
            await backend.reviewSupplierProduct(button.dataset.id, approved);
          } else {
            await backend.reviewOrderResolution(button.dataset.id, approved, note);
          }
          await render();
          const message = container.querySelector("#admin-message");
          if (message) message.textContent = approved ? "Review saved." : "Request rejected.";
        } catch (error) {
          const message = container.querySelector("#admin-message");
          if (message) {
            message.textContent = error.message || "Could not save this review.";
            message.classList.add("is-error");
          }
          button.disabled = false;
        }
      });
    });
  }

  async function render() {
    container.innerHTML = `<p class="inline-message" role="status">Checking administrator access…</p>`;
    try {
      const queues = await backend.getAdminQueues();
      renderQueues(queues);
    } catch (error) {
      container.innerHTML = `
        <div class="empty-state">
          <span aria-hidden="true">🔒</span>
          <h2>Administrator access unavailable</h2>
          <p>${escape(error.message || "Sign in with an authorized platform administrator account.")}</p>
          <a class="button button-primary" href="account.html">Open account sign-in</a>
        </div>
      `;
    }
  }

  backend.ready.then(render);
  document.addEventListener("agrimart:auth-state-changed", render);
})();
