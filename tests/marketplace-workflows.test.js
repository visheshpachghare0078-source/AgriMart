const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const dataScript = fs.readFileSync(path.join(__dirname, "../js/data.js"), "utf8");
const backendScript = fs.readFileSync(path.join(__dirname, "../js/supabase.js"), "utf8");

function createHarness() {
  const calls = [];
  let user = null;
  const window = {
    supabase: {
      createClient() {
        return {
          rpc(name, args) {
            calls.push({ type: "rpc", name, args });
            return Promise.resolve({
              data: name === "is_platform_admin" ? true : { id: "order-id", orderNumber: "AGR-123" },
              error: null
            });
          },
          from(table) {
            const query = {
              table,
              select(columns) {
                calls.push({ type: "select", table, columns });
                return this;
              },
              eq(column, value) {
                calls.push({ type: "filter", table, column, value });
                return this;
              },
              order(column, options) {
                calls.push({ type: "order", table, column, options });
                return this;
              },
              limit(value) {
                calls.push({ type: "limit", table, value });
                return this;
              },
              maybeSingle() {
                return Promise.resolve({ data: null, error: null });
              },
              then(resolve, reject) {
                return Promise.resolve({ data: [], error: null }).then(resolve, reject);
              }
            };
            return query;
          }
        };
      }
    },
    AgriMartAuth: {
      getUser: () => user
    }
  };
  const document = { dispatchEvent() {} };
  const context = {
    window,
    document,
    URL,
    URLSearchParams,
    CustomEvent: class {
      constructor(name) {
        this.name = name;
      }
    },
    fetch: async (url) => {
      const table = new URL(url).pathname.split("/").at(-1);
      let rows = [];
      if (table === "categories") {
        rows = window.AGRIMART_CATEGORIES.map((category) => ({
          id: category.id,
          name: category.name,
          icon: category.icon,
          image: category.image
        }));
      } else if (table === "companies") {
        rows = window.AGRIMART_COMPANIES.map((company) => ({ ...company }));
      } else if (table === "products") {
        const product = window.AGRIMART_PRODUCTS[0];
        rows = [{
          id: product.id,
          name: product.name,
          category_id: product.category,
          subcategory_id: product.subcategory,
          company_id: product.companyId,
          price: product.price,
          original_price: product.originalPrice,
          crop_ids: product.cropIds,
          image: product.image,
          description: product.description,
          rating: product.rating,
          review_count: product.reviewCount,
          stock: product.stock,
          is_new: product.isNew,
          is_best_seller: product.isBestSeller
        }];
      }
      return { ok: true, json: async () => rows };
    },
    console: { error() {} },
    Promise,
    Map,
    Number,
    Object,
    Array,
    String,
    JSON
  };

  vm.runInNewContext(dataScript, context, { filename: "data.js" });
  vm.runInNewContext(backendScript, context, { filename: "supabase.js" });
  return {
    backend: window.AgriMartBackend,
    calls,
    setUser: (nextUser) => { user = nextUser; }
  };
}

test("marketplace order creation requires sign-in and sends item and delivery data to the RPC", async () => {
  const harness = createHarness();
  await harness.backend.ready;
  const items = [{ productId: "seed-1", quantity: 2 }];
  const shipping = {
    name: "Farm Buyer",
    email: "buyer@example.test",
    phone: "+91 98765 43210",
    postalCode: "411001",
    address: "12 Farm Road",
    city: "Pune",
    state: "Maharashtra"
  };

  await assert.rejects(harness.backend.createMarketplaceOrder(items, shipping), /Sign in/);
  assert.equal(harness.calls.filter((call) => call.name === "create_marketplace_order").length, 0);

  harness.setUser({ id: "buyer-1" });
  await harness.backend.createMarketplaceOrder(items, shipping, "upi");
  const call = harness.calls.find((entry) => entry.name === "create_marketplace_order_with_payment");
  assert.deepEqual(JSON.parse(JSON.stringify(call.args)), {
    p_items: [{ productId: "seed-1", quantity: 2 }],
    p_shipping: shipping,
    p_payment_method: "upi"
  });
});

test("admin queue loads pending product moderation status rather than all inactive products", async () => {
  const harness = createHarness();
  await harness.backend.ready;
  await harness.backend.getAdminQueues();
  assert.ok(harness.calls.some((call) => (
    call.type === "filter"
    && call.table === "products"
    && call.column === "moderation_status"
    && call.value === "pending"
  )));
});
