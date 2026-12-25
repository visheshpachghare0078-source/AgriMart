function renderSupplierDirectory(container) {
  document.title = "Suppliers | AgriMart";
  container.innerHTML = `
    <section class="page-heading">
      <p class="eyebrow">Marketplace directory</p>
      <h1>Supplier companies</h1>
      <p class="page-intro">AgriMart connects growers with independent agricultural companies. Open any supplier page to view its details and product listings.</p>
    </section>
    <div class="demo-banner" role="note">
      <span aria-hidden="true">ℹ️</span>
      <div><strong>Demo directory:</strong> Supplier profiles, regions, and founding years are sample marketplace data for this front-end prototype.</div>
    </div>
    <div class="supplier-directory-grid">
      ${window.AGRIMART_COMPANIES.map((company) => {
        const products = window.AGRIMART_PRODUCTS.filter((p) => p.companyId === company.id);
        const avgRating = products.length
          ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
          : "—";
        return `
          <a class="supplier-directory-card" href="supplier.html?id=${encodeURIComponent(company.id)}">
            <div class="supplier-card-top">
              <span class="brand-monogram" aria-hidden="true">${window.AgriMart.escapeHtml(company.mark)}</span>
              <div>
                <h2>${window.AgriMart.escapeHtml(company.name)}</h2>
                <p>${window.AgriMart.escapeHtml(company.region || "Marketplace supplier")}</p>
              </div>
            </div>
            <p class="supplier-card-desc">${window.AgriMart.escapeHtml(company.about || company.specialty || "Independent agricultural supplier listed on AgriMart.")}</p>
            <div class="supplier-card-meta">
              <span>${products.length} ${products.length === 1 ? "listing" : "listings"}</span>
              <span>Avg rating: ${avgRating} ★</span>
            </div>
          </a>
        `;
      }).join("")}
    </div>
  `;
}

function renderSupplierProfile(container, company) {
  const breadcrumbs = document.querySelector("#supplier-breadcrumbs");
  if (breadcrumbs) {
    breadcrumbs.innerHTML = `<a href="../index.html">Home</a><span aria-hidden="true">/</span><a href="supplier.html">Suppliers</a><span aria-hidden="true">/</span><span>${window.AgriMart.escapeHtml(company.name)}</span>`;
  }

  document.title = `${company.name} | AgriMart Supplier`;
  const products = window.AGRIMART_PRODUCTS.filter((p) => p.companyId === company.id);
  const categories = [...new Set(products.map((p) => window.AgriMart.getCategory(p.category)?.name).filter(Boolean))];
  const avgRating = products.length
    ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
    : "—";

  container.innerHTML = `
    <section class="supplier-hero">
      <span class="supplier-monogram-lg" aria-hidden="true">${window.AgriMart.escapeHtml(company.mark)}</span>
      <div>
        <p class="eyebrow">Supplier profile · Sample demo details</p>
        <h1>${window.AgriMart.escapeHtml(company.name)}</h1>
        <p>${window.AgriMart.escapeHtml(company.about || "Independent agricultural company listed on AgriMart.")}</p>
      </div>
      <a class="button button-outline" href="products.html?company=${encodeURIComponent(company.id)}">Filter in catalog</a>
    </section>

    <div class="supplier-stats">
      <div class="supplier-stat-card">
        <strong>${products.length}</strong>
        <span>Active product ${products.length === 1 ? "listing" : "listings"}</span>
      </div>
      <div class="supplier-stat-card">
        <strong>${avgRating} ★</strong>
        <span>Average product rating</span>
      </div>
      <div class="supplier-stat-card">
        <strong>${window.AgriMart.escapeHtml(company.region || "India")}</strong>
        <span>${company.since ? `Listed since ${window.AgriMart.escapeHtml(company.since)} (demo)` : "Marketplace supplier"}</span>
      </div>
    </div>

    ${company.specialty || categories.length ? `
      <div class="demo-banner" role="note" style="background:var(--white);border-color:var(--line);color:var(--ink-soft)">
        <span aria-hidden="true">🏷️</span>
        <div>
          <strong>Specialty:</strong> ${window.AgriMart.escapeHtml(company.specialty || categories.join(", "))}
          ${categories.length ? ` &nbsp;·&nbsp; <strong>Categories:</strong> ${categories.join(", ")}` : ""}
        </div>
      </div>
    ` : ""}

    <section aria-labelledby="supplier-products-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Marketplace catalog</p>
          <h2 id="supplier-products-title">Products from ${window.AgriMart.escapeHtml(company.name)}</h2>
        </div>
        <a class="text-link" href="supplier.html">← All suppliers</a>
      </div>
      ${products.length
        ? `<div class="product-grid">${products.map((product) => window.AgriMart.productCard(product)).join("")}</div>`
        : `<div class="empty-state"><span aria-hidden="true">🌱</span><h2>No listings yet</h2><p>This supplier does not have active products listed right now.</p></div>`}
    </section>
  `;
}

function initSupplierPage() {
  const container = document.querySelector("#supplier-content");
  if (!container) return;

  const companyId = new URLSearchParams(window.location.search).get("id");
  if (!companyId) {
    renderSupplierDirectory(container);
    return;
  }

  const company = window.AgriMart.getCompany(companyId);
  if (!company) {
    container.innerHTML = `
      <div class="empty-state">
        <span aria-hidden="true">🏢</span>
        <h1>Supplier not found</h1>
        <p>We couldn't find that supplier company. Browse the full directory below.</p>
        <a class="button button-primary" href="supplier.html">View all suppliers</a>
      </div>
    `;
    return;
  }

  renderSupplierProfile(container, company);
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(initSupplierPage);
});
document.addEventListener("agrimart:stock-updated", initSupplierPage);
document.addEventListener("agrimart:language-changed", initSupplierPage);
