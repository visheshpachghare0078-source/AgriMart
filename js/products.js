function renderCategoryTiles() {
  const categoryGrid = document.querySelector("#home-categories");
  if (!categoryGrid) return;

  const t = (k, fb) => (window.AgriMartI18n ? window.AgriMartI18n.t(k, fb) : fb);
  const tCat = (cat) => (window.AgriMartI18n ? window.AgriMartI18n.translateCategory(cat.id, cat.name) : cat.name);

  categoryGrid.innerHTML = window.AGRIMART_CATEGORIES.map((category) => {
    const awaiting = window.AgriMart.isCategoryAwaitingListings(category);
    const typeCount = category.subcategories.reduce((count, item) => count + (item.items?.length || 1), 0);
    const productCount = window.AgriMart.countCategoryProducts(category.id);
    const metaText = awaiting
      ? t("card.awaitingListings", "Awaiting supplier listings")
      : `${productCount} ${productCount === 1 ? t("card.product", "product") : t("card.products", "products")} · ${typeCount} ${t("card.types", "types")}`;

    return `
      <a class="category-tile" href="pages/products.html?category=${encodeURIComponent(category.id)}" style="--category-image:url('${category.image}')">
        <div class="category-tile-top">
          <span class="category-icon" aria-hidden="true">${category.icon}</span>
          ${awaiting ? `<span class="category-status-pill">${t("nav.awaitingFull", "Awaiting listings")}</span>` : ""}
        </div>
        <strong>${tCat(category)}</strong>
        <span class="category-tile-meta">${metaText} <span aria-hidden="true">→</span></span>
      </a>
    `;
  }).join("");
  categoryGrid.setAttribute("aria-busy", "false");
}

function renderProductCollection(selector, products) {
  const container = document.querySelector(selector);
  if (!container) return;
  container.innerHTML = products.length
    ? products.map((product) => window.AgriMart.productCard(product)).join("")
    : `<div class="empty-state"><p>Products will be added soon.</p></div>`;
  container.setAttribute("aria-busy", "false");
}

function renderHomeCollections() {
  const bestSellers = window.AGRIMART_PRODUCTS.filter((product) => product.isBestSeller).slice(0, 4);
  const newArrivals = window.AGRIMART_PRODUCTS.filter((product) => product.isNew).slice(0, 4);
  const offerProducts = window.AGRIMART_PRODUCTS.filter((product) => window.AgriMart.productDiscount(product) > 0).slice(0, 4);

  renderProductCollection("#best-selling-products", bestSellers);
  renderProductCollection("#new-arrival-products", newArrivals);
  renderProductCollection("#offer-products", offerProducts);

  const brandGrid = document.querySelector("#featured-brands");
  if (brandGrid) {
    brandGrid.innerHTML = window.AGRIMART_COMPANIES.slice(0, 8).map((company) => {
      const count = window.AGRIMART_PRODUCTS.filter((p) => p.companyId === company.id).length;
      return `
        <a class="brand-tile" href="pages/supplier.html?id=${encodeURIComponent(company.id)}">
          <span class="brand-monogram" aria-hidden="true">${company.mark}</span>
          <span class="brand-tile-info">
            <span>${company.name}</span>
            <small>${count} ${count === 1 ? "listing" : "listings"}${company.region ? ` · ${company.region}` : ""}</small>
          </span>
        </a>
      `;
    }).join("");
  }

  renderHomeFarmRecommendations();

  const cropGrid = document.querySelector("#crop-grid");
  if (cropGrid) {
    const tCrop = (crop) => (window.AgriMartI18n ? window.AgriMartI18n.translateCrop(crop.id, crop.name) : crop.name);
    cropGrid.innerHTML = window.AGRIMART_CROPS.map((crop) => `
      <a class="crop-tile" href="pages/products.html?crop=${encodeURIComponent(crop.id)}">
        <span aria-hidden="true">${crop.icon}</span><strong>${tCrop(crop)}</strong>
      </a>
    `).join("");
  }

  const reviewGrid = document.querySelector("#review-grid");
  if (reviewGrid) {
    reviewGrid.innerHTML = window.AGRIMART_REVIEWS.map((review) => `
      <article class="review-card">
        <div class="review-stars" aria-label="${review.rating} out of 5 stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</div>
        <blockquote>“${review.quote}”</blockquote>
        <p><strong>${review.name}</strong><span>${review.location}</span></p>
      </article>
    `).join("");
  }
}

function renderHomeFarmRecommendations() {
  const section = document.querySelector("#farm-recommendations-section");
  const grid = document.querySelector("#farm-recommendations");
  const subtitle = document.querySelector("#farm-rec-subtitle");
  if (!section || !grid) return;

  const profile = window.AgriMart.getFarmProfile();
  const tailored = window.AgriMart.getTailoredProducts(profile, 4);
  if (!profile || !tailored.length) {
    section.hidden = true;
    grid.innerHTML = "";
    grid.setAttribute("aria-busy", "false");
    return;
  }

  section.hidden = false;
  if (subtitle) {
    const bits = [];
    if (profile.location) bits.push(profile.location);
    if (profile.farmSize) bits.push(`${profile.farmSize} ${profile.sizeUnit}`);
    subtitle.textContent = bits.length
      ? `Suggestions based on ${bits.join(" · ")}.`
      : "Suggestions based on your saved crops.";
  }

  grid.innerHTML = tailored.map(({ product, reason }) => `
    <div class="tailored-card-wrap">
      <p class="tailored-reason">${window.AgriMart.escapeHtml(reason)}</p>
      ${window.AgriMart.productCard(product)}
    </div>
  `).join("");
  grid.setAttribute("aria-busy", "false");
}

function renderProductCatalog() {
  const productList = document.querySelector("#product-list");
  if (!productList) return;

  const params = new URLSearchParams(window.location.search);
  let visualSearch = null;
  let visualSearchError = false;
  if (params.get("imageSearch") === "1") {
    try {
      const savedSearch = JSON.parse(sessionStorage.getItem("agrimart-image-search") || "null");
      if (savedSearch && /^[01]{64}$/.test(savedSearch.hash) && typeof savedSearch.name === "string") {
        visualSearch = { hash: savedSearch.hash, name: savedSearch.name };
        sessionStorage.removeItem("agrimart-image-search");
      } else {
        visualSearchError = true;
      }
    } catch {
      visualSearchError = true;
    }
  }
  let visualSearchPending = Boolean(visualSearch);
  let visualSearchDistances = null;
  const initialCategory = params.get("category") === "animal-care"
    ? "animal-husbandry"
    : params.get("category");
  const selectedCategories = new Set(initialCategory ? [initialCategory] : []);
  const selectedCompanies = new Set(params.get("company") ? [params.get("company")] : []);
  let selectedSubcategory = params.get("subcategory") || "";
  let selectedCrop = params.get("crop") || "";
  let offersOnly = params.get("offers") === "1";
  const validSorts = new Set(["featured", "popular", "newest", "rating", "price-low", "price-high", "name"]);

  const categoryFilters = document.querySelector("#category-filters");
  const companyFilters = document.querySelector("#company-filters");
  const subcategorySelect = document.querySelector("#subcategory-filter");
  const subcategoryControl = document.querySelector("#subcategory-control");
  const offersOnlyCheckbox = document.querySelector("#offers-only-filter");
  const searchInput = document.querySelector('#site-search[name="q"]');
  const sortSelect = document.querySelector("#sort-products");
  const resultSummary = document.querySelector("#results-summary");
  const clearButton = document.querySelector("#clear-filters");
  const minimumPriceInput = document.querySelector("#minimum-price");
  const maximumPriceInput = document.querySelector("#maximum-price");
  const activeFiltersContainer = document.querySelector("#active-filters");
  const filterPanel = document.querySelector("#filter-panel");
  const mobileFilterToggle = document.querySelector("#mobile-filter-toggle");
  const filterCountBadge = document.querySelector("#filter-count-badge");

  if (searchInput) searchInput.value = params.get("q") || "";
  if (validSorts.has(params.get("sort"))) sortSelect.value = params.get("sort");
  if (offersOnlyCheckbox) offersOnlyCheckbox.checked = offersOnly;

  mobileFilterToggle?.addEventListener("click", () => {
    if (!filterPanel) return;
    const isOpen = filterPanel.classList.toggle("is-open");
    mobileFilterToggle.setAttribute("aria-expanded", String(isOpen));
  });

  categoryFilters.innerHTML = `
    <label class="filter-option">
      <input type="checkbox" value="all" ${selectedCategories.size === 0 ? "checked" : ""}>
      <span>All categories</span>
    </label>
    ${window.AGRIMART_CATEGORIES.map((category) => {
      const awaiting = window.AgriMart.isCategoryAwaitingListings(category);
      return `
        <label class="filter-option">
          <input type="checkbox" value="${category.id}" ${selectedCategories.has(category.id) ? "checked" : ""}>
          <span>${category.name}</span>
          ${awaiting ? '<span class="filter-option-badge">Soon</span>' : ""}
        </label>
      `;
    }).join("")}
  `;

  companyFilters.innerHTML = window.AGRIMART_COMPANIES.map((company) => `
    <label class="filter-option">
      <input type="checkbox" value="${company.id}" ${selectedCompanies.has(company.id) ? "checked" : ""}>
      <span>${company.name}</span>
    </label>
  `).join("");

  function updateSubcategoryOptions() {
    const categories = selectedCategories.size
      ? window.AGRIMART_CATEGORIES.filter((category) => selectedCategories.has(category.id))
      : window.AGRIMART_CATEGORIES;
    const subcategories = categories.flatMap((category) => category.subcategories.flatMap((subcategory) => [
      {
        id: subcategory.id,
        name: subcategory.name,
        categoryName: category.name,
        parentId: subcategory.id,
        hasItems: Boolean(subcategory.items?.length)
      },
      ...(subcategory.items || []).map((item) => ({
        ...item,
        categoryName: category.name,
        parentId: subcategory.id,
        parentName: subcategory.name,
        isItem: true
      }))
    ]));

    subcategoryControl.hidden = subcategories.length === 0;
    subcategorySelect.innerHTML = `<option value="">All subcategories</option>${subcategories.map((subcategory) => `
      <option value="${subcategory.id}" ${selectedSubcategory === subcategory.id ? "selected" : ""}>${subcategory.isItem ? `— ${subcategory.name}` : `${subcategory.name}${subcategory.hasItems ? " (all types)" : ""}`}</option>
    `).join("")}`;
    if (!subcategories.some((subcategory) => subcategory.id === selectedSubcategory)) {
      selectedSubcategory = "";
      subcategorySelect.value = "";
    }
  }

  function renderActiveChips(searchText, minVal, maxVal) {
    if (!activeFiltersContainer) return;
    const chips = [];

    selectedCategories.forEach((catId) => {
      const cat = window.AgriMart.getCategory(catId);
      if (cat) chips.push({ type: "category", value: catId, label: cat.name });
    });
    if (selectedSubcategory) {
      const optionText = subcategorySelect.options[subcategorySelect.selectedIndex]?.textContent?.replace(/^—\s*/, "") || selectedSubcategory;
      chips.push({ type: "subcategory", value: selectedSubcategory, label: optionText });
    }
    selectedCompanies.forEach((companyId) => {
      const company = window.AgriMart.getCompany(companyId);
      if (company) chips.push({ type: "company", value: companyId, label: company.name });
    });
    if (selectedCrop) {
      const crop = window.AGRIMART_CROPS.find((c) => c.id === selectedCrop);
      chips.push({ type: "crop", value: selectedCrop, label: `Crop: ${crop ? crop.name : selectedCrop}` });
    }
    if (offersOnly) chips.push({ type: "offers", value: "1", label: "Special offers" });
    if (minVal !== "") chips.push({ type: "min", value: minVal, label: `Min ₹${minVal}` });
    if (maxVal !== "") chips.push({ type: "max", value: maxVal, label: `Max ₹${maxVal}` });
    if (searchText) chips.push({ type: "search", value: searchText, label: `“${searchText}”` });

    if (filterCountBadge) {
      filterCountBadge.textContent = chips.length;
      filterCountBadge.hidden = chips.length === 0;
    }

    activeFiltersContainer.hidden = chips.length === 0;
    activeFiltersContainer.innerHTML = chips.map((chip) => `
      <button class="filter-chip" type="button" data-remove-chip="${chip.type}" data-chip-value="${chip.value}" aria-label="Remove filter ${chip.label}">
        <span>${chip.label}</span>
        <span aria-hidden="true">×</span>
      </button>
    `).join("");
  }

  function render() {
    const searchRaw = searchInput ? searchInput.value.trim() : "";
    const searchText = searchRaw.toLocaleLowerCase();
    const sortBy = sortSelect.value;
    const minRaw = minimumPriceInput.value.trim();
    const maxRaw = maximumPriceInput.value.trim();
    const minimumPrice = minRaw === "" ? 0 : Math.max(0, Number(minRaw) || 0);
    const maximumPrice = maxRaw === "" ? Number.POSITIVE_INFINITY : Math.max(0, Number(maxRaw) || 0);

    if (visualSearchPending) {
      resultSummary.textContent = "Comparing your image with catalog photos…";
      productList.innerHTML = '<div class="empty-state"><p role="status">Finding visually similar products…</p></div>';
      productList.setAttribute("aria-busy", "true");
      return;
    }
    if (visualSearchError) {
      resultSummary.textContent = "Image search could not be loaded.";
      productList.innerHTML = '<div class="empty-state"><p>Could not read the selected image search. Choose an image and try again.</p></div>';
      productList.setAttribute("aria-busy", "false");
      return;
    }

    renderActiveChips(searchRaw, minRaw, maxRaw);

    let filteredProducts = window.AGRIMART_PRODUCTS.filter((product) => {
      const category = window.AgriMart.getCategory(product.category);
      const company = window.AgriMart.getCompany(product.companyId);
      const subcategoryGroup = category?.subcategories.find((item) => (
        item.id === product.subcategoryGroup
        || item.id === product.subcategory
        || item.items?.some((child) => child.id === product.subcategory)
      ));
      const productType = subcategoryGroup?.items?.find((item) => item.id === product.subcategory);
      const cropNames = (product.cropIds || [])
        .map((cropId) => window.AGRIMART_CROPS.find((crop) => crop.id === cropId)?.name || "")
        .join(" ");
      const searchableText = `${product.name} ${window.AgriMart.getProductName(product)} ${company?.name || ""} ${category?.name || ""} ${subcategoryGroup?.name || ""} ${productType?.name || ""} ${cropNames}`.toLocaleLowerCase();
      const matchesCategory = selectedCategories.size === 0 || selectedCategories.has(product.category);
      const matchesSubcategory = !selectedSubcategory
        || product.subcategory === selectedSubcategory
        || subcategoryGroup?.id === selectedSubcategory;
      const matchesCompany = selectedCompanies.size === 0 || selectedCompanies.has(product.companyId);
      const matchesPrice = product.price >= minimumPrice && product.price <= maximumPrice;
      const matchesSearch = searchableText.includes(searchText);
      const matchesOffers = !offersOnly || window.AgriMart.productDiscount(product) > 0;
      const matchesCrop = !selectedCrop || (product.cropIds || []).includes(selectedCrop);
      return matchesCategory && matchesSubcategory && matchesCompany && matchesPrice && matchesSearch && matchesOffers && matchesCrop;
    });

    if (visualSearchDistances) {
      filteredProducts = filteredProducts
        .map((product) => ({ product, distance: visualSearchDistances.get(product.id) }))
        .filter((match) => Number.isFinite(match.distance) && match.distance <= 28)
        .sort((first, second) => first.distance - second.distance)
        .slice(0, 12)
        .map((match) => match.product);
    }

    if (sortBy === "popular") filteredProducts.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount);
    if (sortBy === "newest") filteredProducts.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sortBy === "rating") filteredProducts.sort((a, b) => b.rating - a.rating);
    if (sortBy === "price-low") filteredProducts.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") filteredProducts.sort((a, b) => b.price - a.price);
    if (sortBy === "name") filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

    resultSummary.textContent = visualSearch
      ? `${filteredProducts.length} visual matches for ${visualSearch.name} (site photos only)`
      : `${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"} found${offersOnly ? " on offer" : ""}`;

    const singleSelectedCategory = selectedCategories.size === 1
      ? window.AgriMart.getCategory([...selectedCategories][0])
      : null;
    const categoryAwaiting = singleSelectedCategory
      && window.AgriMart.isCategoryAwaitingListings(singleSelectedCategory);

    if (filteredProducts.length) {
      productList.innerHTML = filteredProducts.map((product) => window.AgriMart.productCard(product)).join("");
    } else if (categoryAwaiting) {
      const subPills = singleSelectedCategory.subcategories.slice(0, 12)
        .map((sub) => `<span class="empty-subcategory-pill">${sub.name}</span>`)
        .join("");
      productList.innerHTML = `
        <div class="empty-state">
          <span aria-hidden="true">${singleSelectedCategory.icon}</span>
          <h2>Awaiting listings</h2>
          <p>${singleSelectedCategory.name} is ready for supplier listings. No products have been added yet.</p>
          ${subPills ? `<div class="empty-subcategory-list" aria-label="Planned subcategories">${subPills}</div>` : ""}
          <button class="button button-outline" type="button" data-reset-all-filters>Browse all products</button>
        </div>
      `;
    } else {
      productList.innerHTML = `
        <div class="empty-state">
          <span aria-hidden="true">🌱</span>
          <h2>${visualSearch ? "No close matches in site photos" : "No products found"}</h2>
          <p>${visualSearch ? "Try another photo or use the search box to describe what you need." : "Try a different search or remove one of your active filters."}</p>
          <button class="button button-outline" type="button" data-reset-all-filters>Clear filters</button>
        </div>
      `;
    }
    productList.setAttribute("aria-busy", "false");
  }

  function resetAllFilters() {
    selectedCategories.clear();
    selectedCompanies.clear();
    selectedSubcategory = "";
    selectedCrop = "";
    offersOnly = false;
    if (searchInput) searchInput.value = "";
    minimumPriceInput.value = "";
    maximumPriceInput.value = "";
    sortSelect.value = "featured";
    if (offersOnlyCheckbox) offersOnlyCheckbox.checked = false;
    categoryFilters.querySelectorAll("input").forEach((checkbox) => {
      checkbox.checked = checkbox.value === "all";
    });
    companyFilters.querySelectorAll("input").forEach((checkbox) => {
      checkbox.checked = false;
    });
    updateSubcategoryOptions();
    render();
  }

  categoryFilters.addEventListener("change", (event) => {
    if (event.target.value === "all") {
      selectedCategories.clear();
    } else if (event.target.checked) {
      selectedCategories.add(event.target.value);
    } else {
      selectedCategories.delete(event.target.value);
    }

    categoryFilters.querySelector('input[value="all"]').checked = selectedCategories.size === 0;
    categoryFilters.querySelectorAll('input:not([value="all"])').forEach((checkbox) => {
      checkbox.checked = selectedCategories.has(checkbox.value);
    });
    updateSubcategoryOptions();
    render();
  });

  companyFilters.addEventListener("change", (event) => {
    if (event.target.checked) selectedCompanies.add(event.target.value);
    else selectedCompanies.delete(event.target.value);
    render();
  });

  subcategorySelect.addEventListener("change", () => {
    selectedSubcategory = subcategorySelect.value;
    render();
  });

  offersOnlyCheckbox?.addEventListener("change", () => {
    offersOnly = offersOnlyCheckbox.checked;
    render();
  });

  activeFiltersContainer?.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-remove-chip]");
    if (!chip) return;
    const { removeChip: type, chipValue: value } = chip.dataset;

    if (type === "category") {
      selectedCategories.delete(value);
      categoryFilters.querySelector('input[value="all"]').checked = selectedCategories.size === 0;
      const checkbox = categoryFilters.querySelector(`input[value="${value}"]`);
      if (checkbox) checkbox.checked = false;
      updateSubcategoryOptions();
    } else if (type === "subcategory") {
      selectedSubcategory = "";
      subcategorySelect.value = "";
    } else if (type === "company") {
      selectedCompanies.delete(value);
      const checkbox = companyFilters.querySelector(`input[value="${value}"]`);
      if (checkbox) checkbox.checked = false;
    } else if (type === "crop") {
      selectedCrop = "";
    } else if (type === "offers") {
      offersOnly = false;
      if (offersOnlyCheckbox) offersOnlyCheckbox.checked = false;
    } else if (type === "min") {
      minimumPriceInput.value = "";
    } else if (type === "max") {
      maximumPriceInput.value = "";
    } else if (type === "search" && searchInput) {
      searchInput.value = "";
    }
    render();
  });

  productList.addEventListener("click", (event) => {
    if (event.target.closest("[data-reset-all-filters]")) {
      resetAllFilters();
    }
  });

  searchInput?.addEventListener("input", render);
  sortSelect.addEventListener("change", render);
  minimumPriceInput.addEventListener("input", render);
  maximumPriceInput.addEventListener("input", render);
  clearButton.addEventListener("click", resetAllFilters);

  updateSubcategoryOptions();
  render();
  if (visualSearch) {
    const localProducts = window.AGRIMART_PRODUCTS.filter((product) => {
      try {
        return new URL(window.AgriMart.getProductImage(product), window.location.href).origin === window.location.origin;
      } catch {
        return false;
      }
    });
    Promise.all(localProducts.map(async (product) => {
      try {
        const productHash = await window.AgriMartVisualSearch.hashUrl(window.AgriMart.getProductImage(product));
        return [product.id, window.AgriMartVisualSearch.distance(visualSearch.hash, productHash)];
      } catch {
        return null;
      }
    })).then((matches) => {
      visualSearchDistances = new Map(matches.filter(Boolean));
      visualSearchPending = false;
      if (visualSearchDistances.size === 0) visualSearchError = true;
      render();
    });
  }
}

function renderProductDetails() {
  const detailContainer = document.querySelector("#product-detail");
  if (!detailContainer) return;

  const productId = new URLSearchParams(window.location.search).get("id");
  const product = productId && window.AgriMart.getProduct(productId);
  if (!product) {
    detailContainer.innerHTML = `
      <div class="empty-state detail-not-found">
        <span aria-hidden="true">🌱</span><h1>We couldn't find that product</h1>
        <p>It may have moved. Browse the catalog to find something for your farm.</p>
        <a class="button button-primary" href="products.html">Browse products</a>
      </div>
    `;
    return;
  }

  const category = window.AgriMart.getCategory(product.category);
  const subcategoryGroup = category?.subcategories.find((item) => (
    item.id === product.subcategoryGroup
    || item.id === product.subcategory
    || item.items?.some((child) => child.id === product.subcategory)
  ));
  const productType = subcategoryGroup?.items?.find((item) => item.id === product.subcategory);
  const company = window.AgriMart.getCompany(product.companyId);
  const productName = window.AgriMart.getProductName(product);
  const relatedProducts = window.AGRIMART_PRODUCTS
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4);
  const discount = window.AgriMart.productDiscount(product);
  const isWishlisted = window.AgriMart.getWishlist().includes(product.id);
  const isCompared = window.AgriMart.getCompare().includes(product.id);
  const isAlertSaved = window.AgriMart.getStockAlerts().includes(product.id);
  const effectiveStock = window.AgriMart.getEffectiveStock(product);
  const stockClass = effectiveStock < 1 ? " stock-out" : effectiveStock <= 10 ? " stock-low" : "";
  const stockText = effectiveStock < 1
    ? "Out of stock"
    : effectiveStock > 10
      ? `${effectiveStock} available in stock`
      : `Only ${effectiveStock} left in stock`;

  const sampleReviews = window.AGRIMART_SAMPLE_PRODUCT_REVIEWS?.[product.id] || [
    { name: "Sample Grower", location: "Marketplace Demo", rating: Math.round(product.rating), date: "2026-10-15", title: "Sample review placeholder", body: `Placeholder review illustrating grower feedback for ${productName}.` }
  ];
  const userReviews = window.AgriMart.getUserReviews(product.id);
  const allReviews = [...userReviews, ...sampleReviews];

  const sampleQa = window.AGRIMART_SAMPLE_QA?.[product.id] || [
    { question: `Is ${productName} suitable for my region?`, author: "Sample Grower", date: "2026-10-18", answer: "Demo sample note: Check the product label and consult local agricultural guidance for regional suitability." }
  ];
  const userQa = window.AgriMart.getUserQuestions(product.id);
  const allQa = [...userQa, ...sampleQa];

  document.title = `${productName} | AgriMart`;
  detailContainer.innerHTML = `
    <article class="product-detail">
      <div class="detail-image-wrap">
        <img class="detail-image" src="${window.AgriMart.escapeHtml(window.AgriMart.getProductImage(product))}" data-product-image="${window.AgriMart.escapeHtml(product.id)}" alt="${window.AgriMart.escapeHtml(productName)}">
        ${(product.isNew || discount) ? `
          <div class="product-badges">
            ${product.isNew ? '<span class="product-badge badge-new">New arrival</span>' : ""}
            ${discount ? `<span class="product-badge badge-discount">${discount}% off</span>` : ""}
          </div>
        ` : ""}
      </div>
      <div class="detail-info">
        <span class="product-category">${category ? category.name : "Farm supplies"}</span>
        <h1>${window.AgriMart.escapeHtml(productName)}</h1>
        ${subcategoryGroup ? `<p class="product-subcategory">${productType ? `${subcategoryGroup.name} · ${productType.name}` : subcategoryGroup.name}</p>` : ""}
        <div class="detail-seller-box">
          <span>Listed by</span>
          <a class="seller-link" href="supplier.html?id=${encodeURIComponent(product.companyId)}"><strong>${company ? window.AgriMart.escapeHtml(company.name) : "Independent supplier"}</strong></a>
        </div>
        <div class="detail-rating" aria-label="${product.rating} out of 5 stars from ${product.reviewCount} reviews">
          ${window.AgriMart.renderStars(product.rating)}
          <strong>${product.rating}</strong>
          <span>(${product.reviewCount} reviews)</span>
        </div>
        <div class="detail-price-row">
          <p class="detail-price">${window.AgriMart.formatPrice(product.price)}</p>
          ${discount ? `<del>${window.AgriMart.formatPrice(product.originalPrice)}</del><span class="discount-pill">Save ${discount}%</span>` : ""}
        </div>
        <p class="stock-status${stockClass}">${stockText}</p>
        <p class="detail-description">${window.AgriMart.escapeHtml(product.description)}</p>
        <div class="detail-actions">
          <label class="detail-quantity">Quantity
            <input type="number" value="1" min="1" max="${Math.max(1, effectiveStock)}" id="detail-quantity" ${effectiveStock < 1 ? "disabled" : ""}>
          </label>
          ${effectiveStock < 1
            ? `<button class="button button-primary stock-alert-btn${isAlertSaved ? " is-saved" : ""}" type="button" data-toggle-stock-alert="${product.id}" aria-pressed="${isAlertSaved}">${isAlertSaved ? "Alert saved (in-app)" : "Notify me when in stock"}</button>`
            : `${window.AgriMart.getCart().some((item) => item.productId === product.id)
                ? `<a class="button button-primary" href="cart.html" data-view-in-cart="${product.id}">${window.AgriMartI18n ? window.AgriMartI18n.t("card.viewInCart", "View in cart") : "View in cart"}</a>`
                : `<button class="button button-primary" type="button" data-detail-add="${product.id}">${window.AgriMartI18n ? window.AgriMartI18n.t("card.addToCart", "Add to cart") : "Add to cart"}</button>`}
              <button class="button button-outline" type="button" data-detail-buy="${product.id}">Buy now</button>`}
          <button class="button button-outline${isCompared ? " is-selected" : ""}" type="button" data-toggle-compare="${product.id}" aria-pressed="${isCompared}">${isCompared ? "✓ In compare" : "Compare"}</button>
          <button class="wishlist-button detail-wishlist${isWishlisted ? " is-saved" : ""}" type="button" data-toggle-wishlist="${product.id}" aria-label="${isWishlisted ? "Remove from" : "Add to"} wishlist" aria-pressed="${isWishlisted}">${isWishlisted ? "♥" : "♡"}</button>
        </div>
        <p class="inline-message" data-cart-message role="status" aria-live="polite"></p>
        <p class="detail-assurance"><span aria-hidden="true">✓</span> Marketplace mediator listing from <a class="seller-link" href="supplier.html?id=${encodeURIComponent(product.companyId)}">${company ? window.AgriMart.escapeHtml(company.name) : "an independent company"}</a>.</p>
        <div class="demo-stock-box">
          <div class="demo-stock-box-row">
            <p><strong>Demo stock simulator:</strong> Toggle stock locally to test in-app stock alerts (browser-only, no email/SMS).</p>
            <button type="button" class="button button-small button-outline" id="demo-stock-toggle-btn">
              ${effectiveStock < 1 ? "Simulate restock" : "Simulate out of stock"}
            </button>
          </div>
        </div>
      </div>
    </article>

    <section class="community-section" aria-labelledby="community-heading">
      <h2 id="community-heading" class="sr-only">Reviews and questions</h2>
      <div class="community-tabs" role="tablist" aria-label="Product feedback tabs">
        <button class="community-tab" type="button" role="tab" id="tab-reviews" aria-selected="true" aria-controls="panel-reviews">Reviews (${allReviews.length})</button>
        <button class="community-tab" type="button" role="tab" id="tab-qa" aria-selected="false" aria-controls="panel-qa">Questions &amp; answers (${allQa.length})</button>
      </div>

      <div id="panel-reviews" role="tabpanel" aria-labelledby="tab-reviews">
        <div class="community-layout">
          <div class="community-list">
            ${allReviews.map((review) => `
              <article class="community-card">
                <div class="community-card-head">
                  <div>
                    ${window.AgriMart.renderStars(review.rating)}
                    <strong style="margin-left:6px;font-size:13px">${window.AgriMart.escapeHtml(review.name)}</strong>
                    ${review.location ? `<span style="color:var(--muted);font-size:12px"> · ${window.AgriMart.escapeHtml(review.location)}</span>` : ""}
                  </div>
                  <span class="community-badge${review.isUserSubmitted ? " community-badge-user" : ""}">${review.isUserSubmitted ? "Your demo review" : "Sample review"}</span>
                </div>
                ${review.title ? `<h4>${window.AgriMart.escapeHtml(review.title)}</h4>` : ""}
                <p>${window.AgriMart.escapeHtml(review.body)}</p>
              </article>
            `).join("")}
          </div>
          <form class="community-form" id="review-demo-form">
            <h3>Write a review (demo)</h3>
            <label>Your name<input name="name" type="text" required maxlength="60" placeholder="e.g. Ramesh P."></label>
            <label>Rating
              <select name="rating" required>
                <option value="5">5 stars — Excellent</option>
                <option value="4">4 stars — Good</option>
                <option value="3">3 stars — Average</option>
                <option value="2">2 stars — Below average</option>
                <option value="1">1 star — Poor</option>
              </select>
            </label>
            <label>Headline<input name="title" type="text" maxlength="100" placeholder="Short summary"></label>
            <label>Review<textarea name="body" required maxlength="600" placeholder="Share your thoughts on this product..."></textarea></label>
            <button class="button button-primary button-small" type="submit">Post demo review</button>
            <p class="demo-note" style="margin:0">Demo only: saved locally in this browser and not sent to any server.</p>
            <p class="inline-message" id="review-status" role="status" style="margin:0"></p>
          </form>
        </div>
      </div>

      <div id="panel-qa" role="tabpanel" aria-labelledby="tab-qa" hidden>
        <div class="community-layout">
          <div class="community-list">
            ${allQa.map((item) => `
              <article class="community-card">
                <div class="community-card-head">
                  <strong style="font-size:13px">Q: ${window.AgriMart.escapeHtml(item.question)}</strong>
                  <span class="community-badge${item.isUserSubmitted ? " community-badge-user" : ""}">${item.isUserSubmitted ? "Your demo question" : "Sample Q&A"}</span>
                </div>
                <p style="color:var(--muted);font-size:12px">Asked by ${window.AgriMart.escapeHtml(item.author)} · ${window.AgriMart.escapeHtml(item.date)}</p>
                ${item.answer
                  ? `<div class="community-answer">${window.AgriMart.escapeHtml(item.answer)}</div>`
                  : `<div class="community-answer">Demo notice: Supplier replies are not connected in this browser-only prototype.</div>`}
              </article>
            `).join("")}
          </div>
          <form class="community-form" id="qa-demo-form">
            <h3>Ask a question (demo)</h3>
            <label>Your name<input name="author" type="text" required maxlength="60" placeholder="e.g. Meena S."></label>
            <label>Your question<textarea name="question" required maxlength="400" placeholder="Ask about sizing, usage, or suitability..."></textarea></label>
            <button class="button button-primary button-small" type="submit">Submit demo question</button>
            <p class="demo-note" style="margin:0">Demo only: saved locally in this browser; not sent to the supplier.</p>
            <p class="inline-message" id="qa-status" role="status" style="margin:0"></p>
          </form>
        </div>
      </div>
    </section>

    ${relatedProducts.length ? `<section class="section related-section" aria-labelledby="related-title"><div class="section-heading"><div><p class="eyebrow">More for your farm</p><h2 id="related-title">Related products</h2></div></div><div class="product-grid">${relatedProducts.map((item) => window.AgriMart.productCard(item)).join("")}</div></section>` : ""}
  `;

  detailContainer.querySelector("[data-detail-add]")?.addEventListener("click", (event) => {
    const addButton = event.currentTarget;
    const quantity = Number.parseInt(detailContainer.querySelector("#detail-quantity").value, 10);
    const message = detailContainer.querySelector("[data-cart-message]");
    try {
      window.AgriMart.addToCart(product.id, quantity);
      const viewLabel = window.AgriMartI18n ? window.AgriMartI18n.t("card.viewInCart", "View in cart") : "View in cart";
      const link = document.createElement("a");
      link.className = addButton.className;
      link.href = "cart.html";
      link.dataset.viewInCart = product.id;
      link.textContent = viewLabel;
      addButton.replaceWith(link);
      message.classList.remove("is-error");
      message.textContent = `${window.AgriMart.getProductName(product)} added to your cart.`;
    } catch (error) {
      message.classList.add("is-error");
      message.textContent = error.message;
    }
  });

  detailContainer.querySelector("[data-detail-buy]")?.addEventListener("click", () => {
    const quantity = Number.parseInt(detailContainer.querySelector("#detail-quantity").value, 10);
    const message = detailContainer.querySelector("[data-cart-message]");
    try {
      window.AgriMart.addToCart(product.id, quantity);
      window.location.href = "checkout.html";
    } catch (error) {
      message.classList.add("is-error");
      message.textContent = error.message;
    }
  });

  detailContainer.querySelector("#demo-stock-toggle-btn")?.addEventListener("click", () => {
    const nextStock = effectiveStock < 1 ? Math.max(1, product.stock) : 0;
    window.AgriMart.setDemoStock(product.id, nextStock);
    renderProductDetails();
  });

  const tabReviews = detailContainer.querySelector("#tab-reviews");
  const tabQa = detailContainer.querySelector("#tab-qa");
  const panelReviews = detailContainer.querySelector("#panel-reviews");
  const panelQa = detailContainer.querySelector("#panel-qa");

  function switchCommunityTab(showReviews) {
    tabReviews.setAttribute("aria-selected", String(showReviews));
    tabQa.setAttribute("aria-selected", String(!showReviews));
    panelReviews.hidden = !showReviews;
    panelQa.hidden = showReviews;
  }

  tabReviews?.addEventListener("click", () => switchCommunityTab(true));
  tabQa?.addEventListener("click", () => switchCommunityTab(false));

  detailContainer.querySelector("#review-demo-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    window.AgriMart.addUserReview(product.id, {
      name: form.elements.name.value,
      rating: form.elements.rating.value,
      title: form.elements.title.value,
      body: form.elements.body.value
    });
    renderProductDetails();
    const status = detailContainer.querySelector("#review-status");
    if (status) status.textContent = "Demo review saved locally in this browser.";
  });

  detailContainer.querySelector("#qa-demo-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    window.AgriMart.addUserQuestion(product.id, {
      author: form.elements.author.value,
      question: form.elements.question.value
    });
    renderProductDetails();
    switchCommunityTab(false);
    const newTabReviews = detailContainer.querySelector("#tab-reviews");
    const newTabQa = detailContainer.querySelector("#tab-qa");
    const newPanelReviews = detailContainer.querySelector("#panel-reviews");
    const newPanelQa = detailContainer.querySelector("#panel-qa");
    newTabReviews?.setAttribute("aria-selected", "false");
    newTabQa?.setAttribute("aria-selected", "true");
    if (newPanelReviews) newPanelReviews.hidden = true;
    if (newPanelQa) newPanelQa.hidden = false;
    const status = detailContainer.querySelector("#qa-status");
    if (status) status.textContent = "Demo question saved locally in this browser.";
  });
}

function showInitialSkeletons() {
  document.querySelectorAll(".product-grid").forEach((grid) => {
    if (grid.children.length || grid.closest("[hidden]")) return;
    grid.setAttribute("aria-busy", "true");
    const count = grid.id === "product-list" ? 6 : 4;
    grid.innerHTML = Array.from({ length: count }, () => `
      <div class="product-skeleton-card" aria-hidden="true">
        <div class="skeleton-block skeleton-media"></div>
        <div class="skeleton-block skeleton-line skeleton-line-short"></div>
        <div class="skeleton-block skeleton-line skeleton-line-medium"></div>
        <div class="skeleton-block skeleton-line"></div>
        <div class="skeleton-block skeleton-button"></div>
      </div>
    `).join("");
  });

  const categories = document.querySelector("#home-categories");
  if (categories && !categories.children.length) {
    categories.setAttribute("aria-busy", "true");
    categories.innerHTML = Array.from({ length: 4 }, () => (
      '<div class="category-skeleton-card" aria-hidden="true"></div>'
    )).join("");
  }
}

showInitialSkeletons();

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(() => {
    renderCategoryTiles();
    renderHomeCollections();
    renderProductCatalog();
    renderProductDetails();
  });
});

document.addEventListener("agrimart:language-changed", () => {
  renderCategoryTiles();
  renderHomeCollections();
  renderProductCatalog();
  renderProductDetails();
});
