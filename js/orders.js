(() => {
  const escape = window.AgriMart.escapeHtml;
  const list = document.querySelector("#orders-list");
  let currentOrders = [];
  let isPersistent = false;

  function displayDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleDateString();
  }

  function statusLabel(status) {
    return String(status || "unknown").replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  function persistentItems(order) {
    return (order.order_items || []).map((item) => {
      const product = window.AgriMart.getProduct(item.product_id);
      const name = product ? window.AgriMart.getProductName(product) : item.product_name;
      const productAttribute = product ? `data-order-product-name="${escape(product.id)}"` : "";
      return `
        <li>
          <span ${productAttribute}>${escape(name)}</span> × ${Number(item.quantity)}
          <span class="order-line-meta">${window.AgriMart.formatPrice(Number(item.unit_price) * Number(item.quantity))}</span>
          <span class="order-status">${escape(statusLabel(item.fulfillment_status))}</span>
          ${item.tracking_number ? `<span class="order-line-meta">Tracking reference: ${escape(item.tracking_number)}</span>` : ""}
        </li>
      `;
    }).join("");
  }

  function guestItems(order) {
    return (order.items || []).map((item) => {
      const product = item.productId ? window.AgriMart.getProduct(item.productId) : null;
      const name = product ? window.AgriMart.getProductName(product) : item.name;
      const productAttribute = product ? `data-order-product-name="${escape(product.id)}"` : "";
      return `<li><span ${productAttribute}>${escape(name)}</span> × ${Number(item.quantity)}</li>`;
    }).join("");
  }

  function orderCard(order) {
    if (!isPersistent) {
      const paymentMethods = {
        cash_on_delivery: "Cash on delivery (demo)",
        upi: "UPI (sandbox)",
        credit_debit_card: "Credit / debit card (sandbox)",
        net_banking: "Net banking (sandbox)",
        wallet: "Digital wallet (sandbox)"
      };
      return `<article class="order-card" id="order-${encodeURIComponent(order.id)}">
        <div class="order-card-heading"><div><span class="product-category">Order ${escape(order.id)}</span><p>Placed ${displayDate(order.createdAt)}</p></div><strong>${window.AgriMart.formatPrice(Number(order.total))}</strong></div>
        <p class="order-status"><span aria-hidden="true">●</span> ${escape(order.status)} · Method: ${escape(paymentMethods[order.paymentMethod] || "Not specified")}</p>
        <ul>${guestItems(order)}</ul>
      </article>`;
    }

    const requestList = (order.order_resolution_requests || [])
      .slice()
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    const pendingRequest = requestList.find((request) => request.status === "pending");
    const lastRequest = requestList[0];
    const events = (order.order_events || [])
      .slice()
      .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    const items = persistentItems(order);
    const canRequest = order.payment_status === "paid" && !pendingRequest;
    const paymentMethods = {
      cash_on_delivery: "Cash on delivery (demo)",
      upi: "UPI (sandbox)",
      credit_debit_card: "Credit / debit card (sandbox)",
      net_banking: "Net banking (sandbox)",
      wallet: "Digital wallet (sandbox)"
    };
    return `<article class="order-card" id="order-${encodeURIComponent(order.id)}">
      <div class="order-card-heading">
        <div><span class="product-category">Order ${escape(order.order_number)}</span><p>Placed ${displayDate(order.created_at)}</p></div>
        <strong>${window.AgriMart.formatPrice(Number(order.total))}</strong>
      </div>
      <p class="order-status"><span aria-hidden="true">●</span> ${escape(statusLabel(order.status))} · Payment: ${escape(statusLabel(order.payment_status))} · Method: ${escape(paymentMethods[order.payment_method] || "Sandbox")}</p>
      <ul>${items}</ul>
      <details class="order-events">
        <summary>Order activity</summary>
        <ol>${events.map((event) => `<li><strong>${escape(statusLabel(event.status))}</strong> · ${displayDate(event.created_at)}${event.note ? `<br>${escape(event.note)}` : ""}</li>`).join("")}</ol>
      </details>
      ${pendingRequest
        ? `<p class="demo-note">Your ${escape(pendingRequest.request_type)} request is awaiting administrator review.</p>`
        : lastRequest
          ? `<p class="demo-note">Last ${escape(lastRequest.request_type)} request: ${escape(statusLabel(lastRequest.status))}${lastRequest.review_note ? ` · ${escape(lastRequest.review_note)}` : ""}</p>`
          : ""}
      ${canRequest ? `<form class="order-resolution-form profile-form" data-order-resolution="${escape(order.id)}">
        <h3>Request cancellation or refund review</h3>
        <label>Request type<select name="requestType" required><option value="cancellation">Cancellation</option><option value="refund">Refund review</option></select></label>
        <label>Reason<textarea name="reason" minlength="10" maxlength="1000" rows="3" required></textarea></label>
        <button class="button button-small button-outline" type="submit">Submit request for review</button>
        <p class="inline-message" data-resolution-message role="status"></p>
      </form>` : ""}
    </article>`;
  }

  function renderTrackingResult(query) {
    const result = document.querySelector("#tracking-result");
    const match = currentOrders.find((order) => (
      isPersistent
        ? order.order_number.toUpperCase() === query
        : order.id.toUpperCase() === query
    ));
    if (!match) {
      result.textContent = isPersistent
        ? "No matching order number was found in your account."
        : "No matching local demo order was found in this browser.";
      return;
    }
    if (!isPersistent) {
      result.textContent = `${match.id}: ${match.status}. This is a local demo status; shipment tracking is not connected.`;
      return;
    }
    const fulfillment = (match.order_items || []).map((item) => {
      const tracking = item.tracking_number ? ` (tracking reference: ${item.tracking_number})` : "";
      return `${item.product_name}: ${statusLabel(item.fulfillment_status)}${tracking}`;
    }).join("; ");
    result.textContent = `${match.order_number}: ${statusLabel(match.status)}. ${fulfillment || "No fulfillment details yet."}`;
  }

  function bindInteractions() {
    document.querySelectorAll("[data-order-resolution]").forEach((form) => {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const button = form.querySelector("button[type='submit']");
        const message = form.querySelector("[data-resolution-message]");
        button.disabled = true;
        message.textContent = "Submitting request…";
        try {
          await window.AgriMartBackend.requestOrderResolution(
            form.dataset.orderResolution,
            form.elements.requestType.value,
            form.elements.reason.value.trim()
          );
          await renderOrders();
        } catch (error) {
          message.textContent = error.message || "Could not submit the request.";
          message.classList.add("is-error");
          button.disabled = false;
        }
      });
    });
  }

  async function renderOrders() {
    if (!list) return;
    const user = window.AgriMartAuth.getUser();
    list.innerHTML = `<p class="inline-message" role="status">Loading order history…</p>`;
    try {
      if (user) {
        isPersistent = true;
        currentOrders = await window.AgriMartBackend.getBuyerOrders();
      } else {
        isPersistent = false;
        currentOrders = window.AgriMart.getOrders();
      }

      list.innerHTML = currentOrders.length
        ? currentOrders.map(orderCard).join("")
        : `<div class="empty-state"><span aria-hidden="true">📦</span><h2>No orders yet</h2><p>${user ? "Your marketplace orders will appear here after checkout." : "Local sample orders appear here after guest demo checkout."}</p><a class="button button-primary" href="products.html">Browse products</a>${user ? "" : ` <a class="button button-outline" href="account.html">Sign in</a>`}</div>`;
      bindInteractions();
    } catch (error) {
      list.innerHTML = `<div class="empty-state"><span aria-hidden="true">⚠️</span><h2>Could not load order history</h2><p>${escape(error.message || "Check your connection and try again.")}</p><button class="button button-outline" type="button" data-orders-retry>Try again</button></div>`;
      list.querySelector("[data-orders-retry]")?.addEventListener("click", renderOrders);
    }
  }

  document.querySelector("#tracking-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    renderTrackingResult(event.currentTarget.elements.orderId.value.trim().toUpperCase());
  });

  document.addEventListener("DOMContentLoaded", () => {
    window.AgriMartBackend.ready.then(renderOrders);
  });
  document.addEventListener("agrimart:auth-state-changed", renderOrders);
  document.addEventListener("agrimart:language-changed", () => {
    document.querySelectorAll("[data-order-product-name]").forEach((element) => {
      const product = window.AgriMart.getProduct(element.dataset.orderProductName);
      if (product) element.textContent = window.AgriMart.getProductName(product);
    });
  });
})();
