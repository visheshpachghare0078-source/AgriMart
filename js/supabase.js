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
      if (!row) return category;
      const useLocalImage = typeof category.image === "string"
        && category.image.startsWith("/assets/images/")
        && (!row.image || row.image.includes("unsplash.com"));
      return {
        ...category,
        name: row.name,
        icon: row.icon,
        image: useLocalImage ? category.image : (row.image || category.image)
      };
    });

    const companyOrder = new Map(localCompanies.map((company, index) => [company.id, index]));
    const remoteCompanyIds = new Set(companies.map((company) => company.id));
    window.AGRIMART_COMPANIES = [
      ...companies.map((company) => ({ ...company })),
      ...localCompanies.filter((company) => !remoteCompanyIds.has(company.id)).map((company) => ({ ...company }))
    ].sort((a, b) => (
      (companyOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER)
      - (companyOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER)
    ));

    const localProductsById = new Map(localProducts.map((product) => [product.id, product]));
    const productOrder = new Map(localProducts.map((product, index) => [product.id, index]));
    const remoteProductIds = new Set(products.map((row) => row.id));
    window.AGRIMART_PRODUCTS = [
      ...products.map((row) => {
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
          image: (typeof sample.image === "string" && sample.image.startsWith("/assets/images/") && (!row.image || row.image.includes("unsplash.com")))
            ? sample.image
            : (row.image || sample.image || category?.image || ""),
          description: row.description || sample.description || "",
          rating: Number(row.rating),
          reviewCount: row.review_count,
          stock: row.stock,
          isNew: row.is_new,
          isBestSeller: row.is_best_seller
        };
      }),
      ...localProducts.filter((product) => !remoteProductIds.has(product.id)).map((product) => ({ ...product }))
    ].sort((a, b) => (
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

  function requireClient() {
    if (!client) throw new Error("Supabase is unavailable. Check your connection and refresh.");
    return client;
  }

  function requireUser() {
    const user = window.AgriMartAuth?.getUser();
    if (!user) throw new Error("Sign in to continue.");
    return user;
  }

  async function unwrap(query) {
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }

  async function getOwnedCompany() {
    const user = requireUser();
    return unwrap(
      requireClient()
        .from("companies")
        .select("*")
        .eq("owner_user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle()
    );
  }

  async function getSupplierApplication() {
    const user = requireUser();
    const applications = await unwrap(
      requireClient()
        .from("supplier_applications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
    );
    return applications[0] || null;
  }

  async function getSupplierProducts(companyId) {
    return unwrap(
      requireClient()
        .from("products")
        .select("*")
        .eq("company_id", companyId)
        .order("created_at", { ascending: false })
    );
  }

  async function getSupplierOrderItems(companyId) {
    return unwrap(
      requireClient()
        .from("order_items")
        .select("*, orders(*)")
        .eq("company_id", companyId)
        .order("created_at", { ascending: false })
    );
  }

  async function getBuyerOrders() {
    const user = requireUser();
    return unwrap(
      requireClient()
        .from("orders")
        .select("*, order_items(*), order_events(*), order_resolution_requests(*)")
        .eq("buyer_id", user.id)
        .order("created_at", { ascending: false })
    );
  }

  async function applyAsSupplier(application) {
    const { data, error } = await requireClient().rpc("apply_as_supplier", {
      p_company_name: application.companyName,
      p_contact_name: application.contactName,
      p_contact_email: application.contactEmail,
      p_phone: application.phone,
      p_region: application.region,
      p_specialty: application.specialty,
      p_about: application.about
    });
    if (error) throw error;
    return data;
  }

  async function uploadSupplierImage(companyId, file) {
    if (!(file instanceof File)) throw new Error("Choose an image file to upload.");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      throw new Error("Use a JPG, PNG, or WebP image.");
    }
    if (file.size > 5 * 1024 * 1024) throw new Error("Product images must be 5 MB or smaller.");

    const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
    const path = `${companyId}/${crypto.randomUUID()}.${extension}`;
    const storage = requireClient().storage.from("agrimart-product-images");
    const { error } = await storage.upload(path, file, {
      contentType: file.type,
      upsert: false
    });
    if (error) throw error;
    return storage.getPublicUrl(path).data.publicUrl;
  }

  async function saveSupplierProduct(product, existingProductId = null) {
    const clientRef = requireClient();
    const user = requireUser();
    const company = await getOwnedCompany();
    if (!company || company.approval_status !== "approved") {
      throw new Error("An approved supplier company is required to manage listings.");
    }

    const imageUrl = product.imageFile
      ? await uploadSupplierImage(company.id, product.imageFile)
      : product.image;
    const params = {
      p_name: product.name,
      p_category_id: product.categoryId,
      p_subcategory_id: product.subcategoryId,
      p_price: product.price,
      p_original_price: product.originalPrice,
      p_stock: product.stock,
      p_crop_ids: product.cropIds,
      p_image: imageUrl,
      p_description: product.description
    };

    const { data, error } = existingProductId
      ? await clientRef.rpc("update_supplier_product", {
        p_product_id: existingProductId,
        ...params
      })
      : await clientRef.rpc("create_supplier_product", {
        p_company_id: company.id,
        ...params
      });
    if (error) throw error;
    if (window.AgriMartAuth?.getUser()?.id !== user.id) {
      throw new Error("Your session changed. Sign in again before editing this listing.");
    }
    return data;
  }

  async function createMarketplaceOrder(items, shipping, paymentMethod) {
    requireUser();
    const { data, error } = await requireClient().rpc("create_marketplace_order_with_payment", {
      p_items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity
      })),
      p_shipping: shipping,
      p_payment_method: paymentMethod
    });
    if (error) throw error;
    return data;
  }

  async function completeSandboxPayment(orderId, succeeded) {
    const { data, error } = await requireClient().rpc("complete_sandbox_payment", {
      p_order_id: orderId,
      p_succeeded: succeeded
    });
    if (error) throw error;
    return data;
  }

  async function updateSupplierFulfillment(orderItemId, status, trackingNumber = "") {
    const { error } = await requireClient().rpc("update_seller_fulfillment", {
      p_order_item_id: orderItemId,
      p_status: status,
      p_tracking_number: trackingNumber
    });
    if (error) throw error;
  }

  async function requestOrderResolution(orderId, requestType, reason) {
    const { data, error } = await requireClient().rpc("request_order_resolution", {
      p_order_id: orderId,
      p_request_type: requestType,
      p_reason: reason
    });
    if (error) throw error;
    return data;
  }

  async function isPlatformAdmin() {
    const { data, error } = await requireClient().rpc("is_platform_admin");
    if (error) throw error;
    return data === true;
  }

  async function getAdminQueues() {
    if (!await isPlatformAdmin()) throw new Error("Platform administrator access is required.");
    const clientRef = requireClient();
    const [applications, products, requests] = await Promise.all([
      unwrap(clientRef.from("supplier_applications")
        .select("*, companies(name, region, specialty, about)")
        .eq("status", "pending")
        .order("created_at", { ascending: true })),
      unwrap(clientRef.from("products")
        .select("*, companies(name)")
        .eq("moderation_status", "pending")
        .order("created_at", { ascending: true })),
      unwrap(clientRef.from("order_resolution_requests")
        .select("*, orders(order_number, total, status, payment_status)")
        .eq("status", "pending")
        .order("created_at", { ascending: true }))
    ]);
    return { applications, products, requests };
  }

  async function reviewSupplierApplication(applicationId, decision, notes = "") {
    const { error } = await requireClient().rpc("review_supplier_application", {
      p_application_id: applicationId,
      p_decision: decision,
      p_review_notes: notes
    });
    if (error) throw error;
  }

  async function reviewSupplierProduct(productId, approved) {
    const { error } = await requireClient().rpc("review_supplier_product", {
      p_product_id: productId,
      p_approved: approved
    });
    if (error) throw error;
  }

  async function reviewOrderResolution(requestId, approved, note = "") {
    const { error } = await requireClient().rpc("review_order_resolution", {
      p_request_id: requestId,
      p_approved: approved,
      p_review_note: note
    });
    if (error) throw error;
  }

  window.AgriMartBackend = {
    client,
    ready: loadCatalog(),
    applyAsSupplier,
    completeSandboxPayment,
    createMarketplaceOrder,
    getAdminQueues,
    getBuyerOrders,
    getOwnedCompany,
    getSupplierApplication,
    getSupplierOrderItems,
    getSupplierProducts,
    isPlatformAdmin,
    requestOrderResolution,
    reviewOrderResolution,
    reviewSupplierApplication,
    reviewSupplierProduct,
    saveSupplierProduct,
    updateSupplierFulfillment
  };
})();
