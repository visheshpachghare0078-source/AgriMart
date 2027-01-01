window.AgriMartVisualSearch = (() => {
  async function hashImage(source, isFile = false) {
    const objectUrl = isFile ? URL.createObjectURL(source) : null;
    const image = new Image();
    if (!isFile) image.crossOrigin = "anonymous";

    try {
      const loaded = new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error("Image could not be loaded."));
      });
      let timeoutId;
      const timedOut = new Promise((resolve, reject) => {
        timeoutId = window.setTimeout(() => reject(new Error("Image loading timed out.")), 6000);
      });
      image.src = objectUrl || source;
      try {
        await Promise.race([loaded, timedOut]);
      } finally {
        window.clearTimeout(timeoutId);
      }

      const canvas = document.createElement("canvas");
      canvas.width = 9;
      canvas.height = 8;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) throw new Error("Image comparison is unavailable.");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const brightness = [];

      for (let index = 0; index < pixels.length; index += 4) {
        brightness.push((pixels[index] * 299 + pixels[index + 1] * 587 + pixels[index + 2] * 114) / 1000);
      }

      let hash = "";
      for (let row = 0; row < 8; row += 1) {
        for (let column = 0; column < 8; column += 1) {
          const pixel = row * 9 + column;
          hash += brightness[pixel] > brightness[pixel + 1] ? "1" : "0";
        }
      }
      return hash;
    } finally {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    }
  }

  function hashFile(file) {
    return hashImage(file, true);
  }

  function hashUrl(url) {
    return hashImage(url);
  }

  function distance(first, second) {
    let differences = 0;
    for (let index = 0; index < first.length; index += 1) {
      if (first[index] !== second[index]) differences += 1;
    }
    return differences;
  }

  return { distance, hashFile, hashUrl };
})();

window.AgriMart = (() => {
  const cartStorageKey = "agrimart-cart";
  const wishlistStorageKey = "agrimart-wishlist";
  const compareStorageKey = "agrimart-compare";
  const farmProfileStorageKey = "agrimart-farm-profile";
  const stockAlertsStorageKey = "agrimart-stock-alerts";
  const stockOverridesStorageKey = "agrimart-stock-overrides";
  const userReviewsStorageKey = "agrimart-product-reviews";
  const userQuestionsStorageKey = "agrimart-product-questions";
  const ordersStorageKey = "agrimart-orders";
  const MAX_COMPARE = 4;

  function t(key, fallback, vars = null) {
    return window.AgriMartI18n ? window.AgriMartI18n.t(key, fallback, vars) : (fallback ?? key);
  }

  function tCat(category) {
    if (!category) return "Farm supplies";
    return window.AgriMartI18n ? window.AgriMartI18n.translateCategory(category.id, category.name) : category.name;
  }

  function tCrop(crop) {
    if (!crop) return "";
    return window.AgriMartI18n ? window.AgriMartI18n.translateCrop(crop.id, crop.name) : crop.name;
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }

  function readJson(storageKey, fallback) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function readList(storageKey) {
    const parsed = readJson(storageKey, []);
    return Array.isArray(parsed) ? parsed : [];
  }

  function readMap(storageKey) {
    const parsed = readJson(storageKey, {});
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  }

  function scheduleUserDataSync() {
    window.AgriMartAuth?.scheduleDataSync();
  }

  function getCart() {
    return readList(cartStorageKey);
  }

  function getWishlist() {
    return readList(wishlistStorageKey);
  }

  function getCompare() {
    return readList(compareStorageKey);
  }

  function getOrders() {
    return readList(ordersStorageKey);
  }

  function getFarmProfile() {
    const profile = readJson(farmProfileStorageKey, null);
    if (!profile || typeof profile !== "object") return null;
    return {
      location: typeof profile.location === "string" ? profile.location : "",
      region: typeof profile.region === "string" ? profile.region : "general",
      farmSize: typeof profile.farmSize === "string" ? profile.farmSize : "",
      sizeUnit: profile.sizeUnit === "hectares" ? "hectares" : "acres",
      crops: Array.isArray(profile.crops) ? profile.crops : []
    };
  }

  function saveFarmProfile(profile) {
    localStorage.setItem(farmProfileStorageKey, JSON.stringify(profile));
    scheduleUserDataSync();
    document.dispatchEvent(new CustomEvent("agrimart:profile-updated"));
  }

  function clearFarmProfile() {
    localStorage.removeItem(farmProfileStorageKey);
    scheduleUserDataSync();
    document.dispatchEvent(new CustomEvent("agrimart:profile-updated"));
  }

  function getStockAlerts() {
    return readList(stockAlertsStorageKey);
  }

  function saveStockAlerts(alerts) {
    localStorage.setItem(stockAlertsStorageKey, JSON.stringify(alerts));
    renderStockAlertBanner();
    document.dispatchEvent(new CustomEvent("agrimart:stock-alerts-updated"));
  }

  function getStockOverrides() {
    return readMap(stockOverridesStorageKey);
  }

  function getEffectiveStock(product) {
    if (!product) return 0;
    const overrides = getStockOverrides();
    if (Object.prototype.hasOwnProperty.call(overrides, product.id)) {
      return Math.max(0, Number.parseInt(overrides[product.id], 10) || 0);
    }
    return product.stock;
  }

  function setDemoStock(productId, stockValue) {
    const product = getProduct(productId);
    if (!product) return 0;
    const overrides = getStockOverrides();
    const normalized = Math.max(0, Number.parseInt(stockValue, 10) || 0);
    if (normalized === product.stock) {
      delete overrides[productId];
    } else {
      overrides[productId] = normalized;
    }
    localStorage.setItem(stockOverridesStorageKey, JSON.stringify(overrides));
    renderStockAlertBanner();
    document.dispatchEvent(new CustomEvent("agrimart:stock-updated", { detail: { productId, stock: normalized } }));
    return normalized;
  }

  function toggleStockAlert(productId) {
    if (!getProduct(productId)) throw new Error(`Could not find product "${productId}".`);
    const alerts = getStockAlerts();
    const exists = alerts.includes(productId);
    const updated = exists ? alerts.filter((id) => id !== productId) : [...alerts, productId];
    saveStockAlerts(updated);
    return !exists;
  }

  function getUserReviews(productId) {
    const map = readMap(userReviewsStorageKey);
    return Array.isArray(map[productId]) ? map[productId] : [];
  }

  function addUserReview(productId, entry) {
    const map = readMap(userReviewsStorageKey);
    const existing = Array.isArray(map[productId]) ? map[productId] : [];
    const review = {
      name: String(entry.name || "Grower").trim().slice(0, 60),
      location: String(entry.location || "").trim().slice(0, 80),
      rating: Math.max(1, Math.min(5, Number.parseInt(entry.rating, 10) || 5)),
      title: String(entry.title || "").trim().slice(0, 100),
      body: String(entry.body || "").trim().slice(0, 600),
      date: new Date().toISOString().slice(0, 10),
      isUserSubmitted: true
    };
    map[productId] = [review, ...existing];
    localStorage.setItem(userReviewsStorageKey, JSON.stringify(map));
    return review;
  }

  function getUserQuestions(productId) {
    const map = readMap(userQuestionsStorageKey);
    return Array.isArray(map[productId]) ? map[productId] : [];
  }

  function addUserQuestion(productId, entry) {
    const map = readMap(userQuestionsStorageKey);
    const existing = Array.isArray(map[productId]) ? map[productId] : [];
    const item = {
      author: String(entry.author || "Grower").trim().slice(0, 60),
      question: String(entry.question || "").trim().slice(0, 400),
      date: new Date().toISOString().slice(0, 10),
      answer: "",
      isUserSubmitted: true
    };
    map[productId] = [item, ...existing];
    localStorage.setItem(userQuestionsStorageKey, JSON.stringify(map));
    return item;
  }

  function saveCart(cart) {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    scheduleUserDataSync();
    updateHeaderCounts();
  }

  function saveWishlist(wishlist) {
    localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlist));
    scheduleUserDataSync();
    updateHeaderCounts();
  }

  function saveOrders(orders) {
    localStorage.setItem(ordersStorageKey, JSON.stringify(orders));
    scheduleUserDataSync();
    document.dispatchEvent(new CustomEvent("agrimart:orders-updated"));
  }

  function saveCompare(compareList) {
    const unique = [...new Set(compareList)].slice(0, MAX_COMPARE);
    localStorage.setItem(compareStorageKey, JSON.stringify(unique));
    updateHeaderCounts();
    renderCompareBar();
    document.dispatchEvent(new CustomEvent("agrimart:compare-updated"));
  }

  function toggleCompare(productId) {
    if (!getProduct(productId)) throw new Error(`Could not find product "${productId}".`);
    const list = getCompare();
    const isAdded = list.includes(productId);
    if (isAdded) {
      saveCompare(list.filter((id) => id !== productId));
      return { selected: false, count: list.length - 1 };
    }
    if (list.length >= MAX_COMPARE) {
      return { selected: false, limitReached: true, count: list.length };
    }
    saveCompare([...list, productId]);
    return { selected: true, count: list.length + 1 };
  }

  function updateHeaderCounts() {
    const cartCount = getCart().reduce((total, item) => total + item.quantity, 0);
    const wishlistCount = getWishlist().length;
    const compareCount = getCompare().length;
    document.querySelectorAll("[data-cart-count]").forEach((counter) => {
      counter.textContent = cartCount;
      counter.setAttribute("aria-label", `${cartCount} ${cartCount === 1 ? "item" : "items"} in cart`);
    });
    document.querySelectorAll("[data-wishlist-count]").forEach((counter) => {
      counter.textContent = wishlistCount;
      counter.setAttribute("aria-label", `${wishlistCount} saved ${wishlistCount === 1 ? "product" : "products"}`);
    });
    document.querySelectorAll("[data-compare-count]").forEach((counter) => {
      counter.textContent = compareCount;
      counter.setAttribute("aria-label", `${compareCount} ${compareCount === 1 ? "product" : "products"} in comparison`);
    });
  }

  function formatPrice(price) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(price);
  }

  function getProduct(productId) {
    return window.AGRIMART_PRODUCTS.find((product) => product.id === productId);
  }

  function getProductName(product) {
    return window.AgriMartI18n?.translateProduct(product?.id, product?.name) || product?.name || "";
  }

  function getCategory(categoryId) {
    return window.AGRIMART_CATEGORIES.find((category) => category.id === categoryId);
  }

  function getProductImage(product) {
    const image = typeof product?.image === "string" ? product.image.trim() : "";
    return image || getCategory(product?.category)?.image || getProductFallbackImage(product);
  }

  function getProductFallbackImage(product) {
    const category = getCategory(product?.category);
    const name = escapeHtml(getProductName(product) || "Farm product");
    const categoryName = escapeHtml(category?.name || "Farm supplies");
    const icon = escapeHtml(category?.icon || "🌱");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#edf5ee"/><text x="400" y="255" text-anchor="middle" font-size="112">${icon}</text><text x="400" y="365" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#204b37">${name}</text><text x="400" y="420" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" fill="#52665a">${categoryName}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function getCompany(companyId) {
    return window.AGRIMART_COMPANIES.find((company) => company.id === companyId);
  }

  function countCategoryProducts(categoryId) {
    return window.AGRIMART_PRODUCTS.filter((product) => product.category === categoryId).length;
  }

  function isCategoryAwaitingListings(category) {
    return Boolean(category?.comingSoon) || countCategoryProducts(category.id) === 0;
  }

  function productDiscount(product) {
    return product.originalPrice > product.price
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0;
  }

  function renderStars(rating) {
    const clamped = Math.max(0, Math.min(5, Number(rating) || 0));
    const percent = (clamped / 5) * 100;
    return `<span class="stars" style="--rating-percent: ${percent.toFixed(1)}%" aria-hidden="true"><span class="stars-fill"></span></span>`;
  }

  function getTailoredProducts(profile, limit = 4) {
    if (!profile) return [];
    const sizeNum = Number.parseFloat(profile.farmSize) || 0;
    const sizeInAcres = profile.sizeUnit === "hectares" ? sizeNum * 2.47 : sizeNum;
    const isLargerFarm = sizeInAcres >= 5;
    const scored = window.AGRIMART_PRODUCTS.map((product) => {
      let score = 0;
      const reasons = [];
      const matchingCrops = (product.cropIds || []).filter((id) => profile.crops.includes(id));
      if (matchingCrops.length) {
        score += 10 + matchingCrops.length * 4;
        const names = matchingCrops
          .map((id) => window.AGRIMART_CROPS.find((c) => c.id === id)?.name)
          .filter(Boolean);
        reasons.push(`Matches ${names.join(", ")}`);
      }
      if (isLargerFarm && ["machinery", "irrigation", "smart-farming"].includes(product.category)) {
        score += 3;
        reasons.push("Good fit for larger plots");
      } else if (sizeInAcres > 0 && !isLargerFarm && ["tools", "farm-supplies", "seeds", "fertilizers"].includes(product.category)) {
        score += 2;
        if (!reasons.length) reasons.push("Suited for compact farms");
      }
      if (product.isBestSeller) score += 1;
      return { product, score, reason: reasons.join(" · ") || "Popular grower pick" };
    }).filter((item) => item.score > 1);

    scored.sort((a, b) => b.score - a.score || b.product.rating - a.product.rating);
    return scored.slice(0, limit);
  }

  function addToCart(productId, quantity = 1) {
    const product = getProduct(productId);
    if (!product) throw new Error(`Could not find product "${productId}".`);
    const available = getEffectiveStock(product);
    if (available < 1) throw new Error(`${getProductName(product)} is currently out of stock.`);
    if (!Number.isInteger(quantity) || quantity < 1) throw new Error("Quantity must be a positive whole number.");
    if (quantity > available) throw new Error(`${getProductName(product)} only has ${available} in stock.`);

    const cart = getCart();
    const existingItem = cart.find((item) => item.productId === productId);
    if (existingItem) {
      if (existingItem.quantity + quantity > available) {
        throw new Error(`${getProductName(product)} only has ${available} in stock.`);
      }
      existingItem.quantity += quantity;
    } else {
      cart.push({ productId, quantity });
    }
    saveCart(cart);

    return cart;
  }

  function toggleWishlist(productId) {
    if (!getProduct(productId)) throw new Error(`Could not find product "${productId}".`);
    const wishlist = getWishlist();
    const isSaved = wishlist.includes(productId);
    const updatedWishlist = isSaved
      ? wishlist.filter((id) => id !== productId)
      : [...wishlist, productId];
    saveWishlist(updatedWishlist);
    return !isSaved;
  }

  function productCard(product) {
    const category = getCategory(product.category);
    const company = getCompany(product.companyId);
    const isPage = window.location.pathname.includes("/pages/");
    const detailPage = isPage ? "product-details.html" : "pages/product-details.html";
    const supplierPage = isPage ? "supplier.html" : "pages/supplier.html";
    const checkoutPage = isPage ? "checkout.html" : "pages/checkout.html";
    const cartPage = isPage ? "cart.html" : "pages/cart.html";
    const productName = getProductName(product);
    const isWishlisted = getWishlist().includes(product.id);
    const isCompared = getCompare().includes(product.id);
    const isAlertSaved = getStockAlerts().includes(product.id);
    const inCart = getCart().some((item) => item.productId === product.id);
    const discount = productDiscount(product);
    const stock = getEffectiveStock(product);
    const stockClass = stock < 1 ? " stock-out" : stock <= 10 ? " stock-low" : "";
    const stockText = stock < 1
      ? t("card.outOfStock", "Out of stock")
      : stock > 10
        ? t("card.inStock", "In stock")
        : t("card.onlyLeft", `Only ${stock} left`, { count: stock });

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card-media">
          <a class="product-image-link" href="${detailPage}?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHtml(productName)}">
            <img class="product-image" src="${escapeHtml(getProductImage(product))}" data-product-image="${escapeHtml(product.id)}" alt="${escapeHtml(productName)}" loading="lazy">
          </a>
          ${(product.isNew || discount) ? `
            <div class="product-badges">
              ${product.isNew ? `<span class="product-badge badge-new">${t("card.new", "New")}</span>` : ""}
              ${discount ? `<span class="product-badge badge-discount">${discount}${t("card.off", "% off")}</span>` : ""}
            </div>
          ` : ""}
          <button class="wishlist-button${isWishlisted ? " is-saved" : ""}" type="button" data-toggle-wishlist="${product.id}" aria-label="${isWishlisted ? "Remove" : "Add"} ${escapeHtml(productName)} ${isWishlisted ? "from" : "to"} wishlist" aria-pressed="${isWishlisted}">${isWishlisted ? "♥" : "♡"}</button>
        </div>
        <div class="product-card-body">
          <div class="product-card-meta-row">
            <span class="product-category">${tCat(category)}</span>
            <button class="compare-toggle-btn${isCompared ? " is-selected" : ""}" type="button" data-toggle-compare="${product.id}" aria-pressed="${isCompared}" aria-label="${isCompared ? "Remove" : "Add"} ${escapeHtml(productName)} ${isCompared ? "from" : "to"} comparison">
              ${isCompared ? t("card.comparing", "✓ Comparing") : t("card.compare", "+ Compare")}
            </button>
          </div>
          <h3><a href="${detailPage}?id=${encodeURIComponent(product.id)}">${escapeHtml(productName)}</a></h3>
          <p class="product-seller">${t("card.by", "By")} <a class="seller-link" href="${supplierPage}?id=${encodeURIComponent(product.companyId)}"><strong>${company ? escapeHtml(company.name) : "Independent supplier"}</strong></a></p>
          <div class="product-rating" aria-label="${product.rating} out of 5 stars from ${product.reviewCount} reviews">
            ${renderStars(product.rating)}
            <strong>${product.rating}</strong>
            <span>(${product.reviewCount})</span>
          </div>
          <div class="product-card-bottom">
            <span class="price-stack">
              <strong class="product-price">${formatPrice(product.price)}</strong>
              ${discount ? `<del>${formatPrice(product.originalPrice)}</del>` : ""}
            </span>
            <span class="stock-status${stockClass}">${stockText}</span>
          </div>
          <div class="product-card-actions">
            <a class="button button-small button-outline" href="${detailPage}?id=${encodeURIComponent(product.id)}">${t("card.details", "Details")}</a>
            ${stock < 1
              ? `<button class="button button-small button-outline stock-alert-btn${isAlertSaved ? " is-saved" : ""}" type="button" data-toggle-stock-alert="${product.id}" aria-pressed="${isAlertSaved}">${isAlertSaved ? t("card.alertSaved", "Alert saved") : t("card.notifyMe", "Notify me")}</button>`
              : `${inCart
                  ? `<a class="button button-small button-primary" href="${cartPage}" data-view-in-cart="${product.id}">${t("card.viewInCart", "View in cart")}</a>`
                  : `<button class="button button-small button-primary" type="button" data-add-to-cart="${product.id}">${t("card.addToCart", "Add to cart")}</button>`}
                <button class="button button-small button-outline" type="button" data-buy-now="${product.id}" data-checkout-url="${checkoutPage}">${t("card.buyNow", "Buy now")}</button>`}
          </div>
          <p class="card-action-message" data-cart-message role="status" aria-live="polite"></p>
        </div>
      </article>
    `;
  }

  function renderStockAlertBanner() {
    const existing = document.querySelector("[data-stock-alert-banner]");
    const header = document.querySelector(".site-header");
    if (!header) return;

    const restockedProducts = getStockAlerts()
      .map((id) => getProduct(id))
      .filter((product) => product && getEffectiveStock(product) > 0);

    if (!restockedProducts.length) {
      existing?.remove();
      return;
    }

    const isPage = window.location.pathname.includes("/pages/");
    const detailPage = isPage ? "product-details.html" : "pages/product-details.html";
    const markup = `
      <div class="stock-alert-banner" role="status" aria-live="polite" data-stock-alert-banner>
        <div class="container stock-alert-banner-inner">
          <div>
            <strong>${t("alert.restockPrefix", "In-app restock alert (demo):")}</strong>
            ${restockedProducts.map((product) => `<a href="${detailPage}?id=${encodeURIComponent(product.id)}">${escapeHtml(getProductName(product))}</a>`).join(", ")}
            ${restockedProducts.length === 1 ? t("alert.restockSingle", "is now available in demo stock.") : t("alert.restockMulti", "are now available in demo stock.")}
            <span class="alert-demo-tag">${t("alert.browserOnly", "Browser-only — no email/SMS sent")}</span>
          </div>
          <button type="button" class="text-button" data-dismiss-restock-alerts aria-label="${t("alert.dismiss", "Dismiss")}">${t("alert.dismiss", "Dismiss")}</button>
        </div>
      </div>
    `;

    if (existing) {
      existing.outerHTML = markup;
    } else {
      header.insertAdjacentHTML("afterend", markup);
    }
  }

  function renderCompareBar() {
    let bar = document.querySelector("[data-compare-bar]");
    const compareIds = getCompare().filter((id) => getProduct(id));
    const onComparePage = window.location.pathname.endsWith("/compare.html");

    if (!compareIds.length || onComparePage) {
      bar?.remove();
      document.body.classList.remove("has-compare-bar");
      return;
    }

    const isPage = window.location.pathname.includes("/pages/");
    const compareUrl = isPage ? "compare.html" : "pages/compare.html";
    const names = compareIds.map((id) => getProduct(id)?.name).filter(Boolean);

    const html = `
      <aside class="compare-bar" data-compare-bar aria-label="Product comparison tray">
        <div class="container compare-bar-inner">
          <div class="compare-bar-info">
            <strong>${t("compare.trayTitle", "Compare")} (${compareIds.length}/${MAX_COMPARE})</strong>
            <span>${names.map(escapeHtml).join(" · ")}</span>
          </div>
          <div class="compare-bar-actions">
            <button type="button" class="text-button" data-clear-compare>${t("compare.clear", "Clear")}</button>
            <a class="button button-small button-primary" href="${compareUrl}">${t("compare.open", "Compare side by side →")}</a>
          </div>
        </div>
      </aside>
    `;

    if (bar) {
      bar.outerHTML = html;
    } else {
      document.body.insertAdjacentHTML("beforeend", html);
    }
    document.body.classList.add("has-compare-bar");
  }

  function renderMegaMenu(productsUrl) {
    const categories = window.AGRIMART_CATEGORIES;
    const tabs = categories.map((category, index) => {
      const awaiting = isCategoryAwaitingListings(category);
      return `
        <button
          class="mega-tab"
          type="button"
          role="tab"
          id="mega-tab-${category.id}"
          aria-selected="${index === 0 ? "true" : "false"}"
          aria-controls="mega-pane-${category.id}"
          data-mega-tab="${category.id}"
        >
          <span class="mega-tab-main">
            <span aria-hidden="true">${category.icon}</span>
            <span>${tCat(category)}</span>
          </span>
          ${awaiting ? `<span class="mega-tab-badge">${t("nav.awaiting", "Soon")}</span>` : ""}
        </button>
      `;
    }).join("");

    const panes = categories.map((category, index) => {
      const awaiting = isCategoryAwaitingListings(category);
      const hasDeepItems = category.subcategories.some((sub) => sub.items?.length);
      return `
        <div
          class="mega-pane"
          role="tabpanel"
          id="mega-pane-${category.id}"
          aria-labelledby="mega-tab-${category.id}"
          data-mega-pane="${category.id}"
          ${index === 0 ? "" : "hidden"}
        >
          <div class="mega-pane-header">
            <h3 class="mega-pane-title">
              <span aria-hidden="true">${category.icon}</span>
              <span>${tCat(category)}</span>
              ${awaiting ? `<span class="mega-status-pill">${t("nav.awaitingFull", "Awaiting listings")}</span>` : ""}
            </h3>
            <a class="text-link" href="${productsUrl}?category=${encodeURIComponent(category.id)}">${t("nav.viewCategory", "View")} ${tCat(category)} <span aria-hidden="true">→</span></a>
          </div>
          <div class="mega-subgrid${hasDeepItems ? "" : " mega-subgrid-compact"}">
            ${category.subcategories.map((subcategory) => subcategory.items?.length
              ? `
                <div class="mega-subcategory-group">
                  <a class="mega-subcategory-heading" href="${productsUrl}?category=${encodeURIComponent(category.id)}&subcategory=${encodeURIComponent(subcategory.id)}">${subcategory.name}</a>
                  ${subcategory.items.map((item) => `<a class="mega-subcategory-link" href="${productsUrl}?category=${encodeURIComponent(category.id)}&subcategory=${encodeURIComponent(item.id)}">${item.name}</a>`).join("")}
                </div>
              `
              : `<a class="mega-subcategory-heading" href="${productsUrl}?category=${encodeURIComponent(category.id)}&subcategory=${encodeURIComponent(subcategory.id)}">${subcategory.name}</a>`
            ).join("")}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="mega-menu" aria-label="All product categories">
        <div class="container">
          <div class="mega-menu-panel">
            <div class="mega-sidebar" role="tablist" aria-label="Category list" aria-orientation="vertical">${tabs}</div>
            <div class="mega-content">${panes}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderMobileDrawer(root, productsUrl) {
    const categoryAccordions = window.AGRIMART_CATEGORIES.map((category) => {
      const awaiting = isCategoryAwaitingListings(category);
      return `
        <details class="mobile-cat-accordion">
          <summary>
            <span><span aria-hidden="true">${category.icon}</span> ${tCat(category)}${awaiting ? ` <span class="mega-tab-badge">${t("nav.awaiting", "Soon")}</span>` : ""}</span>
          </summary>
          <div class="mobile-cat-links">
            <a class="mobile-cat-all" href="${productsUrl}?category=${encodeURIComponent(category.id)}">${t("nav.browse", "Browse")} ${tCat(category)} →</a>
            ${category.subcategories.map((subcategory) => subcategory.items?.length
              ? `
                <div class="mobile-cat-sub">
                  <a href="${productsUrl}?category=${encodeURIComponent(category.id)}&subcategory=${encodeURIComponent(subcategory.id)}">${subcategory.name}</a>
                  <div class="mobile-cat-sub-items">
                    ${subcategory.items.map((item) => `<a href="${productsUrl}?category=${encodeURIComponent(category.id)}&subcategory=${encodeURIComponent(item.id)}">${item.name}</a>`).join("")}
                  </div>
                </div>
              `
              : `<a href="${productsUrl}?category=${encodeURIComponent(category.id)}&subcategory=${encodeURIComponent(subcategory.id)}">${subcategory.name}</a>`
            ).join("")}
          </div>
        </details>
      `;
    }).join("");

    return `
      <div class="mobile-nav-backdrop" data-mobile-nav-backdrop></div>
      <aside class="mobile-nav-drawer" id="mobile-nav-drawer" aria-label="Mobile navigation" aria-hidden="true">
        <div class="mobile-drawer-header">
          <strong>${t("header.browseTitle", "Browse KSAMPADA")}</strong>
          <button class="mobile-drawer-close" type="button" data-mobile-menu-close aria-label="${t("header.closeMenu", "Close menu")}">×</button>
        </div>
        <div class="mobile-drawer-body">
          <div class="mobile-quick-links">
            <a href="${root}index.html">${t("nav.home", "Home")}</a>
            <a href="${productsUrl}">${t("nav.allProducts", "All products")}</a>
            <a href="${productsUrl}?category=value-added-products">${t("nav.foodZone", "Food Zone")}</a>
            <a href="${root}pages/compare.html">${t("header.compare", "Compare")}</a>
            <a href="${root}pages/supplier.html">${t("nav.suppliers", "Suppliers")}</a>
            <a href="${root}pages/crop-calendar.html">${t("nav.cropCalendar", "Crop Calendar")}</a>
            <a href="${root}pages/schemes.html">${t("nav.schemes", "Subsidies & Schemes")}</a>
            <a class="mobile-offers-link" href="${productsUrl}?offers=1">${t("nav.specialOffers", "Special offers")}</a>
            <a href="${root}pages/account.html">${t("nav.farmProfile", "Farm profile")}</a>
            <a href="${root}pages/orders.html">${t("nav.orderHistory", "Order history")}</a>
          </div>
          <p class="mobile-section-label">${t("nav.categories", "Categories")}</p>
          ${categoryAccordions}
        </div>
      </aside>
    `;
  }

  function applyActiveNavState() {
    const path = window.location.pathname;
    const params = new URLSearchParams(window.location.search);
    const activeCategory = params.get("category") === "animal-care"
      ? "animal-husbandry"
      : params.get("category");
    const isOffers = params.get("offers") === "1";

    document.querySelectorAll(".nav-inner .nav-link").forEach((link) => {
      const target = link.dataset.navKey;
      let isActive = false;

      if (target === "home" && !path.includes("/pages/")) isActive = true;
      if (target === "offers" && path.includes("/products.html") && isOffers) isActive = true;
      if (target === "suppliers" && path.includes("/supplier.html")) isActive = true;
      if (target === "crop-calendar" && path.includes("/crop-calendar.html")) isActive = true;
      if (target === "schemes" && path.includes("/schemes.html")) isActive = true;
      if (activeCategory && target === activeCategory && path.includes("/products.html") && !isOffers) isActive = true;

      link.classList.toggle("nav-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    document.querySelectorAll(".header-icon-link").forEach((link) => {
      const page = link.dataset.headerPage;
      const isActive = Boolean(page && path.includes(`/pages/${page}`));
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
    });
  }

  function initNavigationInteractions() {
    const dropdown = document.querySelector(".nav-dropdown");
    const megaTabs = document.querySelectorAll("[data-mega-tab]");
    const megaPanes = document.querySelectorAll("[data-mega-pane]");

    function selectMegaTab(categoryId) {
      megaTabs.forEach((tab) => {
        tab.setAttribute("aria-selected", String(tab.dataset.megaTab === categoryId));
      });
      megaPanes.forEach((pane) => {
        pane.hidden = pane.dataset.megaPane !== categoryId;
      });
    }

    megaTabs.forEach((tab) => {
      tab.addEventListener("click", () => selectMegaTab(tab.dataset.megaTab));
      tab.addEventListener("mouseenter", () => selectMegaTab(tab.dataset.megaTab));
      tab.addEventListener("focus", () => selectMegaTab(tab.dataset.megaTab));
    });

    if (dropdown) {
      document.addEventListener("click", (event) => {
        if (dropdown.open && !dropdown.contains(event.target)) {
          dropdown.open = false;
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && dropdown.open) {
          dropdown.open = false;
          dropdown.querySelector("summary")?.focus();
        }
      });
    }

    const drawer = document.querySelector("#mobile-nav-drawer");
    const backdrop = document.querySelector("[data-mobile-nav-backdrop]");
    const openBtn = document.querySelector("[data-mobile-menu-open]");
    const closeBtn = document.querySelector("[data-mobile-menu-close]");

    function setDrawerOpen(isOpen) {
      if (!drawer || !backdrop || !openBtn) return;
      drawer.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      openBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
      if (isOpen) closeBtn?.focus();
      else openBtn.focus();
    }

    openBtn?.addEventListener("click", () => setDrawerOpen(true));
    closeBtn?.addEventListener("click", () => setDrawerOpen(false));
    backdrop?.addEventListener("click", () => setDrawerOpen(false));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer?.classList.contains("is-open")) {
        setDrawerOpen(false);
      }
    });
  }

  function initSearchTools(productsUrl) {
    const searchForm = document.querySelector(".search-form");
    const searchInput = searchForm?.querySelector('input[name="q"]');
    const voiceButton = searchForm?.querySelector("[data-search-voice]");
    const imageButton = searchForm?.querySelector("[data-search-image]");
    const imageInput = document.querySelector("[data-search-image-input]");
    const status = document.querySelector("[data-search-status]");
    if (!searchForm || !searchInput || !voiceButton || !imageButton || !imageInput || !status) return;

    const setStatus = (message) => {
      status.textContent = message;
      status.hidden = !message;
    };

    voiceButton.addEventListener("click", () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) {
        setStatus(t("search.voiceUnsupported", "Voice search isn't supported in this browser. Type your search instead."));
        return;
      }

      const recognition = new Recognition();
      const language = window.AgriMartI18n?.getLang() || "en";
      recognition.lang = { en: "en-IN", hi: "hi-IN", mr: "mr-IN" }[language] || "en-IN";
      recognition.onstart = () => {
        voiceButton.setAttribute("aria-pressed", "true");
        setStatus(t("search.listening", "Listening…"));
      };
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim();
        if (!transcript) {
          setStatus(t("search.voiceEmpty", "No words were recognized. Try again or type your search."));
          return;
        }
        searchInput.value = transcript;
        setStatus("");
        if (window.location.pathname.endsWith("/pages/products.html")) {
          searchInput.dispatchEvent(new Event("input", { bubbles: true }));
        } else {
          searchForm.requestSubmit();
        }
      };
      recognition.onerror = (event) => {
        voiceButton.setAttribute("aria-pressed", "false");
        setStatus(event.error === "not-allowed"
          ? t("search.microphoneDenied", "Microphone access was denied. Allow it in your browser settings or type your search.")
          : t("search.voiceError", "Voice search couldn't start. Try again or type your search."));
      };
      recognition.onend = () => {
        voiceButton.setAttribute("aria-pressed", "false");
        if (status.textContent === t("search.listening", "Listening…")) {
          setStatus(t("search.voiceEmpty", "No words were recognized. Try again or type your search."));
        }
      };
      try {
        recognition.start();
      } catch {
        setStatus(t("search.voiceError", "Voice search couldn't start. Try again or type your search."));
      }
    });

    imageButton.addEventListener("click", () => imageInput.click());
    imageInput.addEventListener("change", async () => {
      const [file] = imageInput.files || [];
      imageInput.value = "";
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        setStatus(t("search.imageUnsupported", "Choose a JPG, PNG, or WebP image."));
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setStatus(t("search.imageTooLarge", "Choose an image smaller than 10 MB."));
        return;
      }

      setStatus(t("search.imageAnalyzing", "Comparing this image with site-hosted product photos in your browser…"));
      let hash;
      try {
        hash = await window.AgriMartVisualSearch.hashFile(file);
      } catch {
        setStatus(t("search.imageError", "Couldn't read that image. Try a JPG, PNG, or WebP file."));
        return;
      }
      try {
        sessionStorage.setItem("agrimart-image-search", JSON.stringify({ hash, name: file.name }));
      } catch {
        setStatus(t("search.imageStorageError", "Your browser couldn't prepare image search. Check its storage settings and try again."));
        return;
      }
      window.location.assign(`${productsUrl}?imageSearch=1`);
    });
  }

  function renderSharedLayout() {
    const isPage = window.location.pathname.includes("/pages/");
    const root = isPage ? "../" : "";
    const productsUrl = `${root}pages/products.html`;
    const headerContainer = document.querySelector("[data-site-header]");
    const footerContainer = document.querySelector("[data-site-footer]");

    const mainEl = document.querySelector("main");
    if (mainEl && !mainEl.id) mainEl.id = "main-content";

    const currentLang = window.AgriMartI18n ? window.AgriMartI18n.getLang() : "en";
    const existingSearchVal = document.querySelector('#site-search[name="q"]')?.value;

    if (headerContainer) {
      headerContainer.innerHTML = `
        <a class="skip-link" href="#main-content">${t("skipToContent", "Skip to main content")}</a>
        <header class="site-header">
          <div class="utility-bar">
            <div class="container utility-bar-inner">
              <p><span class="utility-pill">${t("utility.demo", "Demo")}</span> ${t("utility.marketplaceNote", "Products are listed by independent agricultural companies.")}</p>
              <div class="lang-switcher-wrap">
                <p class="utility-bar-secondary" style="margin-right:10px">${t("utility.noBackend", "Accounts & orders connected · sandbox payment only")}</p>
                <label for="lang-switcher">${t("utility.languageLabel", "Language")}</label>
                <select id="lang-switcher" class="lang-switcher" data-lang-switcher aria-label="${t("utility.languageLabel", "Language")}">
                  <option value="en" ${currentLang === "en" ? "selected" : ""}>English</option>
                  <option value="hi" ${currentLang === "hi" ? "selected" : ""}>हिन्दी</option>
                  <option value="mr" ${currentLang === "mr" ? "selected" : ""}>मराठी</option>
                </select>
              </div>
            </div>
          </div>
          <div class="header-main container">
            <a class="brand" href="${root}index.html" aria-label="KSAMPADA home">
              <img class="brand-mark" src="/assets/images/agrimart-logo.jpg" alt="">
              <span>KSAMPADA</span>
            </a>
            <div class="search-container">
              <form class="search-form" action="${productsUrl}" role="search">
                <label class="sr-only" for="site-search">${t("search.ariaLabel", "Search agricultural products")}</label>
                <input id="site-search" type="search" name="q" placeholder="${t("search.placeholder", "Search seeds, fertilizers, companies, crops...")}" autocomplete="off">
                <button class="search-tool-button" type="button" data-search-voice aria-label="${t("search.voice", "Search by voice")}" aria-pressed="false" title="${t("search.voice", "Search by voice")}">
                  <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12" rx="3"></rect><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"></path></svg>
                </button>
                <button class="search-tool-button" type="button" data-search-image aria-label="${t("search.image", "Search by image")}" title="${t("search.image", "Search by image")}">
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"></path><circle cx="12" cy="13" r="3.5"></circle></svg>
                </button>
                <button class="search-button" type="submit" aria-label="${t("search.button", "Search")}">
                  <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
                </button>
              </form>
              <input type="file" accept="image/*" data-search-image-input hidden>
              <p class="search-status" data-search-status role="status" aria-live="polite" hidden></p>
            </div>
            <div class="header-actions">
              <a class="header-icon-link" data-header-page="compare.html" href="${root}pages/compare.html" aria-label="${t("header.compare", "Compare")}">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5H5v14h4M19 5h-4v14h4M9 12h6"></path></svg>
                <span class="utility-label">${t("header.compare", "Compare")}</span>
                <span class="utility-count" data-compare-count>0</span>
              </a>
              <a class="header-icon-link" data-header-page="account.html" href="${root}pages/account.html" aria-label="${t("header.account", "Account")}">
                <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"></circle><path d="M4 20c1.8-3.8 5-5.5 8-5.5s6.2 1.7 8 5.5"></path></svg>
                <span class="utility-label">${t("header.account", "Account")}</span>
              </a>
              <a class="header-icon-link" data-header-page="wishlist.html" href="${root}pages/wishlist.html" aria-label="${t("header.saved", "Saved")}">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.4 5.6a5 5 0 0 0-7.1 0L12 6.9l-1.3-1.3a5 5 0 0 0-7.1 7.1l1.3 1.3L12 21l7.1-7 1.3-1.3a5 5 0 0 0 0-7.1Z"></path></svg>
                <span class="utility-label">${t("header.saved", "Saved")}</span>
                <span class="utility-count" data-wishlist-count>0</span>
              </a>
              <a class="header-icon-link" data-header-page="cart.html" href="${root}pages/cart.html" aria-label="${t("header.cart", "Cart")}">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"></path><circle cx="10" cy="21" r="1"></circle><circle cx="18" cy="21" r="1"></circle></svg>
                <span class="utility-label">${t("header.cart", "Cart")}</span>
                <span class="cart-count" data-cart-count>0</span>
              </a>
              <button class="mobile-menu-toggle" type="button" data-mobile-menu-open aria-label="${t("header.openMenu", "Open menu")}" aria-controls="mobile-nav-drawer" aria-expanded="false">
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>
              </button>
            </div>
          </div>
          <nav class="main-nav" aria-label="Main navigation">
            <div class="container nav-inner">
              <details class="nav-dropdown">
                <summary>${t("nav.allCategories", "All Categories")} <span class="chevron" aria-hidden="true"></span></summary>
                ${renderMegaMenu(productsUrl)}
              </details>
              <a class="nav-link" data-nav-key="home" href="${root}index.html">${t("nav.home", "Home")}</a>
              <a class="nav-link" data-nav-key="seeds" href="${productsUrl}?category=seeds">${t("nav.seeds", "Seeds")}</a>
              <a class="nav-link" data-nav-key="fertilizers" href="${productsUrl}?category=fertilizers">${t("nav.fertilizers", "Fertilizers")}</a>
              <a class="nav-link" data-nav-key="irrigation" href="${productsUrl}?category=irrigation">${t("nav.irrigation", "Irrigation")}</a>
              <a class="nav-link" data-nav-key="exotic-specialty-farming" href="${productsUrl}?category=exotic-specialty-farming">${t("nav.exotic", "Exotic & Specialty")}</a>
              <a class="nav-link" data-nav-key="value-added-products" href="${productsUrl}?category=value-added-products">${t("nav.foodZone", "Food Zone")}</a>
              <a class="nav-link" data-nav-key="suppliers" href="${root}pages/supplier.html">${t("nav.suppliers", "Suppliers")}</a>
              <a class="nav-link" data-nav-key="crop-calendar" href="${root}pages/crop-calendar.html">${t("nav.cropCalendar", "Crop Calendar")}</a>
              <a class="nav-link" data-nav-key="schemes" href="${root}pages/schemes.html">${t("nav.schemes", "Subsidies & Schemes")}</a>
              <a class="nav-link offers-nav" data-nav-key="offers" href="${productsUrl}?offers=1">${t("nav.offers", "Offers")}</a>
            </div>
          </nav>
        </header>
        ${renderMobileDrawer(root, productsUrl)}
      `;
    }

    if (footerContainer) {
      footerContainer.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-grid">
            <div class="footer-about">
              <a class="brand footer-brand" href="${root}index.html"><img class="brand-mark" src="/assets/images/agrimart-logo.jpg" alt=""><span>KSAMPADA</span></a>
              <p>${t("footer.about", "A front-end agriculture marketplace connecting growers with independent agricultural companies.")}</p>
              <span class="footer-support">${t("footer.demoPill", "Prototype · sandbox payment · manual fulfillment")}</span>
            </div>
            <div>
              <h2>${t("footer.shop", "Shop")}</h2>
              <a href="${productsUrl}">${t("nav.allProducts", "All products")}</a>
              <a href="${root}pages/supplier.html">${t("footer.suppliers", "Suppliers directory")}</a>
              <a href="${root}pages/seller.html">${t("footer.sellerWorkspace", "Company workspace")}</a>
              <a href="${root}pages/compare.html">${t("footer.compare", "Compare products")}</a>
              <a href="${productsUrl}?category=exotic-specialty-farming">${t("nav.exotic", "Exotic & Specialty")}</a>
              <a href="${productsUrl}?category=value-added-products">${t("nav.foodZone", "Food Zone")}</a>
              <a href="${productsUrl}?offers=1">${t("nav.specialOffers", "Special offers")}</a>
            </div>
            <div>
              <h2>${t("footer.growerTools", "Grower tools")}</h2>
              <a href="${root}pages/account.html">${t("nav.farmProfile", "Farm profile")}</a>
              <a href="${root}pages/crop-calendar.html">${t("nav.cropCalendar", "Crop Calendar")}</a>
              <a href="${root}pages/schemes.html">${t("nav.schemes", "Subsidies & Schemes")}</a>
              <a href="${root}pages/orders.html">${t("nav.orderHistory", "Order history")}</a>
              <a href="${root}pages/wishlist.html">${t("header.saved", "Saved")}</a>
            </div>
            <div>
              <h2>${t("footer.info", "Marketplace info")}</h2>
              <a href="${root}pages/account.html#demo-notice">${t("footer.howDemoWorks", "How this demo works")}</a>
              <a href="${root}pages/admin.html">${t("footer.adminWorkspace", "Marketplace administration")}</a>
              <a href="${root}index.html#why-agrimart">${t("footer.whyAgriMart", "Why KSAMPADA")}</a>
              <span>${t("footer.support", "Support (placeholder): help@ksampada.example")}</span>
              <span>${t("footer.hours", "Mon–Sat · 9:00–17:00")}</span>
            </div>
          </div>
          <div class="container footer-bottom">
            <span>© <span data-current-year></span> ${t("footer.copyright", "KSAMPADA Marketplace Demo")}</span>
            <span>${t("footer.disclaimer", "Products are supplied by independent companies. Payments are sandbox-only; shipping, alerts, and calendar data are not externally connected.")}</span>
          </div>
        </footer>
      `;
    }

    updateHeaderCounts();
    applyActiveNavState();
    initNavigationInteractions();
    renderStockAlertBanner();
    renderCompareBar();

    document.querySelectorAll("[data-current-year]").forEach((element) => {
      element.textContent = new Date().getFullYear();
    });

    const searchForm = document.querySelector(".search-form");
    const searchInput = searchForm && searchForm.querySelector('input[name="q"]');
    const searchTerm = existingSearchVal ?? new URLSearchParams(window.location.search).get("q");
    if (searchInput && searchTerm) searchInput.value = searchTerm;
    initSearchTools(productsUrl);
  }

  function mountAppLoader() {
    const loader = document.createElement("div");
    loader.className = "app-loader";
    loader.setAttribute("role", "status");
    loader.setAttribute("aria-live", "polite");
    loader.innerHTML = '<span class="app-loader-mark" aria-hidden="true">🌱</span><span class="app-loader-label">Preparing KSAMPADA…</span>';
    document.body.append(loader);

    let isVisible = false;
    const showTimer = window.setTimeout(() => {
      isVisible = true;
      loader.classList.add("is-visible");
    }, 180);

    const finish = () => {
      window.clearTimeout(showTimer);
      window.requestAnimationFrame(() => {
        if (!isVisible) {
          loader.remove();
          return;
        }
        loader.classList.remove("is-visible");
        window.setTimeout(() => loader.remove(), 300);
      });
    };

    window.AgriMartBackend.ready.then(finish, finish);
  }

  function addPointerMotion() {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    let pending = null;
    let frameRequested = false;

    document.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target.closest?.(".product-card, .category-tile, .hero-photo-frame");
      if (!target) return;
      pending = { target, x: event.clientX, y: event.clientY };
      if (frameRequested) return;

      frameRequested = true;
      window.requestAnimationFrame(() => {
        frameRequested = false;
        const motion = pending;
        pending = null;
        if (!motion?.target.isConnected) return;
        const { target: element, x, y } = motion;
        const bounds = element.getBoundingClientRect();
        const relativeX = Math.max(0, Math.min(1, (x - bounds.left) / bounds.width));
        const relativeY = Math.max(0, Math.min(1, (y - bounds.top) / bounds.height));
        element.style.setProperty("--pointer-x", `${relativeX * 100}%`);
        element.style.setProperty("--pointer-y", `${relativeY * 100}%`);
        element.style.setProperty("--parallax-x", `${(relativeX - 0.5) * -8}px`);
        element.style.setProperty("--parallax-y", `${(relativeY - 0.5) * -8}px`);
        element.classList.add("has-pointer-glow");
      });
    }, { passive: true });

    document.addEventListener("pointerout", (event) => {
      const target = event.target.closest?.(".product-card, .category-tile, .hero-photo-frame");
      if (target && !target.contains(event.relatedTarget)) {
        target.classList.remove("has-pointer-glow");
        if (pending?.target === target) pending = null;
      }
    }, true);
  }

  mountAppLoader();
  addPointerMotion();

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) {
      const productId = addButton.dataset.addToCart;
      const card = addButton.closest(".product-card");
      const status = card?.querySelector("[data-cart-message]");
      const isPage = window.location.pathname.includes("/pages/");
      const cartPage = isPage ? "cart.html" : "pages/cart.html";
      try {
        addToCart(productId);
        const viewLabel = t("card.viewInCart", "View in cart");
        document.querySelectorAll(`[data-add-to-cart="${productId}"]`).forEach((btn) => {
          const link = document.createElement("a");
          link.className = btn.className;
          link.href = cartPage;
          link.dataset.viewInCart = productId;
          link.textContent = viewLabel;
          btn.replaceWith(link);
        });
        if (status) {
          status.classList.remove("is-error");
          status.textContent = `${getProductName(getProduct(productId))} added to cart.`;
        }
      } catch (error) {
        if (status) {
          status.classList.add("is-error");
          status.textContent = error.message;
        }
      }
    }

    const buyButton = event.target.closest("[data-buy-now]");
    if (buyButton) {
      try {
        addToCart(buyButton.dataset.buyNow);
        window.location.href = buyButton.dataset.checkoutUrl;
      } catch (error) {
        const status = buyButton.closest(".product-card")?.querySelector("[data-cart-message]");
        if (status) {
          status.classList.add("is-error");
          status.textContent = error.message;
        }
      }
    }

    const wishlistButton = event.target.closest("[data-toggle-wishlist]");
    if (wishlistButton) {
      const isSaved = toggleWishlist(wishlistButton.dataset.toggleWishlist);
      const product = getProduct(wishlistButton.dataset.toggleWishlist);
      wishlistButton.classList.toggle("is-saved", isSaved);
      wishlistButton.setAttribute("aria-pressed", String(isSaved));
      wishlistButton.setAttribute("aria-label", `${isSaved ? "Remove" : "Add"} ${getProductName(product)} ${isSaved ? "from" : "to"} wishlist`);
      wishlistButton.textContent = isSaved ? "♥" : "♡";
      document.dispatchEvent(new CustomEvent("agrimart:wishlist-updated"));
    }

    const compareButton = event.target.closest("[data-toggle-compare]");
    if (compareButton) {
      const productId = compareButton.dataset.toggleCompare;
      const card = compareButton.closest(".product-card");
      const status = card?.querySelector("[data-cart-message]");
      const result = toggleCompare(productId);
      if (result.limitReached) {
        if (status) {
          status.classList.add("is-error");
          status.textContent = `Compare up to ${MAX_COMPARE} products at once.`;
        }
        return;
      }
      document.querySelectorAll(`[data-toggle-compare="${productId}"]`).forEach((btn) => {
        btn.classList.toggle("is-selected", result.selected);
        btn.setAttribute("aria-pressed", String(result.selected));
        if (btn.classList.contains("compare-toggle-btn")) {
          btn.textContent = result.selected ? "✓ Comparing" : "+ Compare";
        } else {
          btn.textContent = result.selected ? "✓ In compare" : "Compare";
        }
      });
      if (status) {
        status.classList.remove("is-error");
        status.textContent = result.selected
          ? `Added to compare (${result.count}/${MAX_COMPARE}).`
          : "Removed from compare.";
      }
    }

    const stockAlertButton = event.target.closest("[data-toggle-stock-alert]");
    if (stockAlertButton) {
      const productId = stockAlertButton.dataset.toggleStockAlert;
      const isSaved = toggleStockAlert(productId);
      const card = stockAlertButton.closest(".product-card");
      const status = card?.querySelector("[data-cart-message]");
      document.querySelectorAll(`[data-toggle-stock-alert="${productId}"]`).forEach((btn) => {
        btn.classList.toggle("is-saved", isSaved);
        btn.setAttribute("aria-pressed", String(isSaved));
        btn.textContent = isSaved ? "Alert saved" : "Notify me";
      });
      if (status) {
        status.classList.remove("is-error");
        status.textContent = isSaved
          ? "In-app stock alert saved in this browser."
          : "Stock alert removed.";
      }
    }

    if (event.target.closest("[data-clear-compare]")) {
      saveCompare([]);
      document.querySelectorAll("[data-toggle-compare]").forEach((btn) => {
        btn.classList.remove("is-selected");
        btn.setAttribute("aria-pressed", "false");
        if (btn.classList.contains("compare-toggle-btn")) btn.textContent = "+ Compare";
        else btn.textContent = "Compare";
      });
    }

    if (event.target.closest("[data-dismiss-restock-alerts]")) {
      const alerts = getStockAlerts();
      const remaining = alerts.filter((id) => {
        const product = getProduct(id);
        return !product || getEffectiveStock(product) < 1;
      });
      saveStockAlerts(remaining);
    }

    const removeButton = event.target.closest("[data-remove-wishlist]");
    if (removeButton) {
      saveWishlist(getWishlist().filter((productId) => productId !== removeButton.dataset.removeWishlist));
      document.dispatchEvent(new CustomEvent("agrimart:wishlist-updated"));
    }
  });

  document.addEventListener("agrimart:language-changed", () => {
    renderSharedLayout();
    document.querySelector("[data-lang-switcher]")?.focus();
  });

  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.dataset.productImage) return;
    if (image.dataset.imageFallback === "true") return;
    const product = getProduct(image.dataset.productImage);
    if (!product) return;
    image.dataset.imageFallback = "true";
    image.src = getProductFallbackImage(product);
  }, true);

  document.addEventListener("DOMContentLoaded", () => {
    window.AgriMartBackend.ready.then(() => {
      renderSharedLayout();

      const newsletterForm = document.querySelector("#newsletter-form");
      if (newsletterForm) {
        newsletterForm.addEventListener("submit", (event) => {
          event.preventDefault();
          const status = newsletterForm.querySelector("[role='status']");
          status.textContent = t("home.newsThanks", "Thanks for your interest. Newsletter sign-ups are demo-only and are not sent or stored.");
          newsletterForm.reset();
        });
      }
    });
  });

  return {
    MAX_COMPARE,
    addToCart,
    addUserQuestion,
    addUserReview,
    clearFarmProfile,
    countCategoryProducts,
    escapeHtml,
    formatPrice,
    getCart,
    getCategory,
    getCompany,
    getCompare,
    getEffectiveStock,
    getFarmProfile,
    getOrders,
    getProduct,
    getProductFallbackImage,
    getProductImage,
    getProductName,
    getStockAlerts,
    getTailoredProducts,
    getUserQuestions,
    getUserReviews,
    getWishlist,
    isCategoryAwaitingListings,
    productCard,
    productDiscount,
    renderStars,
    saveCart,
    saveCompare,
    saveFarmProfile,
    saveOrders,
    saveStockAlerts,
    saveWishlist,
    setDemoStock,
    toggleCompare,
    toggleStockAlert,
    toggleWishlist,
    updateHeaderCounts
  };
})();
