const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const authScript = fs.readFileSync(path.join(__dirname, "../js/auth.js"), "utf8");

function createHarness({ session = null, remoteState = null, localState = {} } = {}) {
  const storage = new Map(Object.entries(localState).map(([key, value]) => [key, JSON.stringify(value)]));
  const writes = [];
  let authStateListener;

  const client = {
    auth: {
      onAuthStateChange(callback) {
        authStateListener = callback;
      },
      async getSession() {
        return { data: { session }, error: null };
      },
      async signOut() {
        authStateListener?.("SIGNED_OUT", null);
        return { error: null };
      }
    },
    from(table) {
      assert.equal(table, "user_app_state");
      return {
        select() {
          return {
            eq(column, userId) {
              assert.equal(column, "user_id");
              assert.equal(userId, session.user.id);
              return {
                async maybeSingle() {
                  return { data: remoteState, error: null };
                }
              };
            }
          };
        },
        async upsert(row, options) {
          writes.push({ row, options });
          return { error: null };
        }
      };
    }
  };

  const document = { dispatchEvent() {} };
  class CustomEvent {
    constructor(name, options) {
      this.name = name;
      this.detail = options?.detail;
    }
  }
  const window = {
    AgriMartBackend: { client, ready: Promise.resolve() },
    setTimeout,
    AgriMart: { updateHeaderCounts() {} }
  };
  const context = {
    window,
    document,
    localStorage: {
      getItem: (key) => storage.get(key) || null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key)
    },
    CustomEvent,
    console: { error() {} },
    setTimeout,
    clearTimeout,
    Promise,
    Map,
    Date,
    Object,
    Array,
    JSON
  };

  vm.runInNewContext(authScript, context, { filename: "auth.js" });

  return {
    auth: window.AgriMartAuth,
    backend: window.AgriMartBackend,
    localStorage: context.localStorage,
    writes
  };
}

test("existing cloud account state replaces stale browser account state", async () => {
  const harness = createHarness({
    session: { user: { id: "user-1", email: "grower@example.test" } },
    remoteState: {
      farm_profile: { location: "Nashik", crops: ["tomato"] },
      wishlist: ["seed-a"],
      cart: [{ productId: "seed-a", quantity: 2 }],
      demo_orders: [{ id: "AGR-1" }]
    },
    localState: {
      "agrimart-wishlist": ["stale-product"],
      "agrimart-cart": [],
      "agrimart-orders": []
    }
  });

  await harness.auth.ready;
  assert.deepEqual(JSON.parse(harness.localStorage.getItem("agrimart-wishlist")), ["seed-a"]);
  assert.deepEqual(JSON.parse(harness.localStorage.getItem("agrimart-cart")), [
    { productId: "seed-a", quantity: 2 }
  ]);
  assert.equal(harness.writes.length, 0);
  assert.equal(harness.auth.getUser().id, "user-1");
});

test("first sign-in imports existing browser data to the account", async () => {
  const harness = createHarness({
    session: { user: { id: "user-2", email: "new@example.test" } },
    localState: {
      "agrimart-farm-profile": { location: "Pune" },
      "agrimart-wishlist": ["tool-a"],
      "agrimart-cart": [{ productId: "tool-a", quantity: 1 }],
      "agrimart-orders": [{ id: "AGR-2" }]
    }
  });

  await harness.auth.ready;
  assert.equal(harness.writes.length, 1);
  assert.equal(harness.writes[0].row.user_id, "user-2");
  assert.deepEqual(harness.writes[0].row.farm_profile, { location: "Pune" });
  assert.deepEqual(harness.writes[0].row.wishlist, ["tool-a"]);
  assert.deepEqual(harness.writes[0].row.cart, [{ productId: "tool-a", quantity: 1 }]);
  assert.deepEqual(harness.writes[0].row.demo_orders, [{ id: "AGR-2" }]);
  assert.equal(harness.writes[0].options.onConflict, "user_id");
});

test("pending local changes are uploaded instead of overwritten by stale cloud data", async () => {
  const harness = createHarness({
    session: { user: { id: "user-4", email: "grower@example.test" } },
    remoteState: {
      farm_profile: null,
      wishlist: ["old-item"],
      cart: [],
      demo_orders: []
    },
    localState: { "agrimart-wishlist": ["new-item"] }
  });

  harness.localStorage.setItem("agrimart-account-sync-pending-user-4", "1");
  await harness.auth.ready;
  assert.equal(harness.writes.length, 1);
  assert.deepEqual(harness.writes[0].row.wishlist, ["new-item"]);
  assert.deepEqual(JSON.parse(harness.localStorage.getItem("agrimart-wishlist")), ["new-item"]);
  assert.equal(harness.localStorage.getItem("agrimart-account-sync-pending-user-4"), null);
});

test("signed-in account changes sync and sign-out clears account data locally", async () => {
  const harness = createHarness({
    session: { user: { id: "user-3", email: "grower@example.test" } },
    remoteState: { farm_profile: null, wishlist: [], cart: [], demo_orders: [] }
  });

  await harness.auth.ready;
  harness.localStorage.setItem("agrimart-cart", JSON.stringify([
    { productId: "fertilizer-a", quantity: 3 }
  ]));
  await harness.auth.syncNow();
  assert.deepEqual(harness.writes.at(-1).row.cart, [
    { productId: "fertilizer-a", quantity: 3 }
  ]);

  await harness.auth.signOut();
  assert.equal(harness.localStorage.getItem("agrimart-cart"), null);
  assert.equal(harness.localStorage.getItem("agrimart-wishlist"), null);
  assert.equal(harness.auth.getUser(), null);
});
