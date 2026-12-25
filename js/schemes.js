(function () {
  function formatVerifiedDate(dateString) {
    const date = new Date(`${dateString}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? "Unavailable"
      : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date);
  }

  function escapeSchemeText(value) {
    return String(value || "Unavailable")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function schemeCard(scheme) {
    const categoryLabel = scheme.categoryName || "General";
    return `
      <article class="scheme-card">
        <div class="scheme-card-header">
          <span class="scheme-category-pill">${escapeSchemeText(categoryLabel)}</span>
          <span class="scheme-country-pill">${escapeSchemeText(scheme.country)}</span>
        </div>
        <h3>${escapeSchemeText(scheme.name)}</h3>
        <p class="scheme-summary">${escapeSchemeText(scheme.summary)}</p>
        <dl class="scheme-details">
          <div><dt>Eligible audience</dt><dd>${escapeSchemeText(scheme.eligibleAudience)}</dd></div>
          <div><dt>Location</dt><dd>${escapeSchemeText(scheme.location || "Unavailable")}</dd></div>
        </dl>
        <div class="scheme-verification">
          <span>Last verified: ${escapeSchemeText(formatVerifiedDate(scheme.lastVerified))}</span>
          <a href="${scheme.sourceUrl}" target="_blank" rel="noopener noreferrer">Official source ↗</a>
        </div>
        <a class="button button-primary scheme-action" href="${scheme.applicationUrl}" target="_blank" rel="noopener noreferrer">
          Visit official page <span aria-hidden="true">↗</span>
        </a>
      </article>
    `;
  }

  function matchesLocation(scheme, country, state) {
    if (country && scheme.country !== country) return false;
    if (!state) return true;
    return !scheme.states || scheme.states.length === 0 || scheme.states.includes(state);
  }

  function getFilteredSchemes(country = "India", state = "", category = "") {
    return (window.AGRIMART_SCHEMES || []).filter((scheme) => (
      matchesLocation(scheme, country, state)
      && (!category || scheme.category === category)
    ));
  }

  function renderSchemeGrid(container, schemes) {
    if (!container) return;
    container.innerHTML = schemes.length
      ? schemes.map(schemeCard).join("")
      : `<div class="empty-state"><span aria-hidden="true">🏛️</span><h2>No matching schemes found</h2><p>Try another location or category. AgriMart has not guessed or invented a State-specific listing.</p></div>`;
  }

  function renderHomeSchemes() {
    const container = document.querySelector("#home-schemes");
    if (!container) return;

    const countrySelect = document.querySelector("[data-scheme-country]");
    const stateSelect = document.querySelector("[data-scheme-state]");

    const render = () => {
      const schemes = getFilteredSchemes(countrySelect?.value || "India", stateSelect?.value || "");
      renderSchemeGrid(container, schemes.slice(0, 4));
    };

    countrySelect?.addEventListener("change", render);
    stateSelect?.addEventListener("change", render);
    render();
  }

  function renderSchemeDirectory() {
    const container = document.querySelector("#scheme-grid");
    if (!container) return;

    const countrySelect = document.querySelector("#scheme-country");
    const stateSelect = document.querySelector("#scheme-state");
    const categorySelect = document.querySelector("#scheme-category");
    const summary = document.querySelector("#scheme-results-summary");

    const render = () => {
      const schemes = getFilteredSchemes(countrySelect.value, stateSelect.value, categorySelect.value);
      summary.textContent = `${schemes.length} ${schemes.length === 1 ? "scheme" : "schemes"} found`;
      renderSchemeGrid(container, schemes);
    };

    countrySelect.addEventListener("change", render);
    stateSelect.addEventListener("change", render);
    categorySelect.addEventListener("change", render);
    render();
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.AgriMartBackend.ready.then(() => {
      renderHomeSchemes();
      renderSchemeDirectory();
    });
  });
})();
