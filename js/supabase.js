(() => {
  const projectUrl = "https://nwsqelxvssltrbiaxmqp.supabase.co";
  const publishableKey = "sb_publishable_0ymvQKzs3e5nryliqx8XWA_ovxxQ_I7";
  const client = window.supabase?.createClient
    ? window.supabase.createClient(projectUrl, publishableKey)
    : null;

  async function fetchTable(table, order) {
    const url = new URL(`/rest/v1/${table}`, projectUrl);
    url.searchParams.set("select", "*");
    url.searchParams.set("is_active", "eq.true");
    url.searchParams.set("order", `${order}.asc`);

    const response = await fetch(url, {
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`
      }
    });
    if (!response.ok) {
      throw new Error(`Supabase ${table} request failed (${response.status})`);
    }
    return response.json();
  }

  function applyCatalogRows({ categories, companies, products, schemes }) {
    const localCategories = window.AGRIMART_CATEGORIES;
    const localCompanies = window.AGRIMART_COMPANIES;
    const localProducts = window.AGRIMART_PRODUCTS;
    const localSchemes = window.AGRIMART_SCHEMES || [];

    const categoryRows = new Map(categories.map((category) => [category.id, category]));
    window.AGRIMART_CATEGORIES = localCategories.map((category) => {
      const row = categoryRows.get(category.id);
      return row ? { ...category, name: row.name, icon: row.icon, image: row.image } : category;
    });

    const companyOrder = new Map(localCompanies.map((company, index) => [company.id, index]));
    window.AGRIMART_COMPANIES = companies
      .map((company) => ({ ...company }))
      .sort((a, b) => (
        (companyOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER)
        - (companyOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER)
      ));

    const localProductsById = new Map(localProducts.map((product) => [product.id, product]));
    const productOrder = new Map(localProducts.map((product, index) => [product.id, index]));
    window.AGRIMART_PRODUCTS = products
      .map((row) => {
        const sample = localProductsById.get(row.id) || {};
        const category = window.AGRIMART_CATEGORIES.find((item) => item.id === row.category_id);
        return {
          ...sample,
          id: row.id,
          name: row.name,
          category: row.category_id,
          subcategory: row.subcategory_id,
          companyId: row.company_id,
          price: Number(row.price),
          originalPrice: Number(row.original_price),
          cropIds: row.crop_ids || sample.cropIds || [],
          image: row.image || sample.image || category?.image || "",
          description: row.description || sample.description || "",
          rating: Number(row.rating),
          reviewCount: row.review_count,
          stock: row.stock,
          isNew: row.is_new,
          isBestSeller: row.is_best_seller
        };
      })
      .sort((a, b) => (
        (productOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER)
        - (productOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER)
      ));

    const localSchemesById = new Map(localSchemes.map((scheme) => [scheme.id, scheme]));
    window.AGRIMART_SCHEMES = schemes.map((row) => ({
      ...localSchemesById.get(row.id),
      id: row.id,
      name: row.name,
      category: row.category,
      categoryName: row.category_name,
      summary: row.summary,
      eligibleAudience: row.eligible_audience,
      country: row.country,
      location: row.location,
      states: row.states || [],
      applicationUrl: row.application_url,
      sourceUrl: row.source_url,
      lastVerified: row.last_verified
    }));

  }

  async function loadCatalog() {
    try {
      const [categories, companies, products, schemes] = await Promise.all([
        fetchTable("categories", "sort_order"),
        fetchTable("companies", "name"),
        fetchTable("products", "id"),
        fetchTable("schemes", "id")
      ]);
      if (!categories.length || !companies.length || !products.length) {
        throw new Error("Supabase catalog tables are empty; using bundled demo data.");
      }
      applyCatalogRows({ categories, companies, products, schemes });
      return { source: "supabase" };
    } catch (error) {
      console.error("Could not load the AgriMart Supabase catalog; using bundled demo data.", error);
      return { source: "bundled-demo", error };
    } finally {
      document.dispatchEvent(new CustomEvent("agrimart:backend-ready"));
    }
  }

  window.AgriMartBackend = {
    client,
    ready: loadCatalog()
  };
})();
