function initCropCalendar() {
  const cropSelect = document.querySelector("#calendar-crop");
  const regionSelect = document.querySelector("#calendar-region");
  const output = document.querySelector("#calendar-output");
  if (!cropSelect || !regionSelect || !output) return;

  const profile = window.AgriMart.getFarmProfile();
  const params = new URLSearchParams(window.location.search);

  function populateCropOptions() {
    const prev = cropSelect.value;
    const tCrop = (crop) => (window.AgriMartI18n ? window.AgriMartI18n.translateCrop(crop.id, crop.name) : crop.name);
    cropSelect.innerHTML = window.AGRIMART_CROPS.map((crop) => `<option value="${crop.id}">${crop.icon} ${tCrop(crop)}</option>`).join("");
    if (prev) cropSelect.value = prev;
  }

  populateCropOptions();
  regionSelect.innerHTML = (window.AGRIMART_REGIONS || []).map((region) => `<option value="${region.id}">${region.name}</option>`).join("");

  const requestedCrop = params.get("crop");
  if (requestedCrop && window.AGRIMART_SAMPLE_CROP_CALENDAR?.[requestedCrop]) {
    cropSelect.value = requestedCrop;
  } else if (profile?.crops?.length && window.AGRIMART_SAMPLE_CROP_CALENDAR?.[profile.crops[0]]) {
    cropSelect.value = profile.crops[0];
  }

  if (profile?.region && window.AGRIMART_REGIONS?.some((r) => r.id === profile.region)) {
    regionSelect.value = profile.region;
  }

  function render() {
    const cropId = cropSelect.value;
    const regionId = regionSelect.value;
    const crop = window.AGRIMART_CROPS.find((c) => c.id === cropId);
    const region = window.AGRIMART_REGIONS?.find((r) => r.id === regionId);
    const calendar = window.AGRIMART_SAMPLE_CROP_CALENDAR?.[cropId];

    if (!calendar) {
      output.innerHTML = `<div class="empty-state"><p>No sample calendar data available for this crop yet.</p></div>`;
      return;
    }

    const regionNote = calendar.regionNotes?.[regionId] || calendar.regionNotes?.general || "";
    const relatedProducts = window.AGRIMART_PRODUCTS.filter((p) => (p.cropIds || []).includes(cropId)).slice(0, 4);

    output.innerHTML = `
      <div class="calendar-summary-card">
        <div>
          <p class="eyebrow" style="margin-bottom:4px">Sample seasonal guide · ${window.AgriMart.escapeHtml(calendar.season)}</p>
          <h2>${crop ? `${crop.icon} ${crop.name}` : cropId} — ${region ? window.AgriMart.escapeHtml(region.name) : regionId}</h2>
          <p>${window.AgriMart.escapeHtml(regionNote)}</p>
        </div>
        <a class="button button-outline" href="account.html#farm-profile">Update farm profile</a>
      </div>

      <div class="calendar-stage-grid">
        ${calendar.stages.map((stage, index) => `
          <article class="calendar-stage-card">
            <div class="calendar-stage-head">
              <span class="product-category" style="margin:0">Stage ${index + 1}</span>
              <span class="calendar-month-pill">${window.AgriMart.escapeHtml(stage.months)}</span>
            </div>
            <h3>${window.AgriMart.escapeHtml(stage.stage)}</h3>
            <p>${window.AgriMart.escapeHtml(stage.task)}</p>
            <div class="calendar-cat-links">
              ${(stage.categories || []).map((catId) => {
                const cat = window.AgriMart.getCategory(catId);
                return cat ? `<a href="products.html?category=${encodeURIComponent(catId)}">${cat.icon} ${cat.name}</a>` : "";
              }).join("")}
            </div>
          </article>
        `).join("")}
      </div>

      ${relatedProducts.length ? `
        <section class="related-section" aria-labelledby="calendar-products-title">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Matching supplies</p>
              <h2 id="calendar-products-title">Products tagged for ${crop ? crop.name : cropId}</h2>
            </div>
            <a class="text-link" href="products.html?crop=${encodeURIComponent(cropId)}">View all <span aria-hidden="true">→</span></a>
          </div>
          <div class="product-grid">${relatedProducts.map((p) => window.AgriMart.productCard(p)).join("")}</div>
        </section>
      ` : ""}
    `;
  }

  cropSelect.addEventListener("change", render);
  regionSelect.addEventListener("change", render);
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  window.AgriMartBackend.ready.then(initCropCalendar);
});
document.addEventListener("agrimart:stock-updated", initCropCalendar);
document.addEventListener("agrimart:language-changed", initCropCalendar);
