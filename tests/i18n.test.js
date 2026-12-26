const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const i18nScript = fs.readFileSync(path.join(__dirname, "../js/i18n.js"), "utf8");
const dataScript = fs.readFileSync(path.join(__dirname, "../js/data.js"), "utf8");

function createHarness() {
  const storage = new Map();
  const document = {
    documentElement: {},
    addEventListener() {},
    dispatchEvent() {},
    querySelectorAll() {
      return [];
    }
  };
  const context = {
    window: {},
    document,
    localStorage: {
      getItem: (key) => storage.get(key) || null,
      setItem: (key, value) => storage.set(key, value)
    },
    CustomEvent: class {
      constructor(name, options) {
        this.name = name;
        this.detail = options?.detail;
      }
    }
  };

  vm.runInNewContext(i18nScript, context, { filename: "i18n.js" });
  vm.runInNewContext(dataScript, context, { filename: "data.js" });
  return context.window;
}

test("every bundled product name is translated in Hindi and Marathi", () => {
  const window = createHarness();

  for (const language of ["hi", "mr"]) {
    window.AgriMartI18n.setLang(language);
    for (const product of window.AGRIMART_PRODUCTS) {
      const translatedName = window.AgriMartI18n.translateProduct(product.id, product.name);
      assert.notEqual(translatedName, product.name, `${product.id} should have a ${language} name`);
    }
  }
});

test("uploaded crop photos are each matched to a catalog product and database listing", () => {
  const window = createHarness();
  const imagesDirectory = path.join(__dirname, "../assets/images");
  const imageFiles = fs.readdirSync(imagesDirectory)
    .filter((filename) => /\.(?:jpe?g|png|webp)$/i.test(filename))
    .sort();
  const products = window.AGRIMART_PRODUCTS.filter((product) => product.image.startsWith("/assets/images/"));
  const imagePaths = products.map((product) => product.image.replace("/assets/images/", ""));
  const migration = fs.readFileSync(
    path.join(__dirname, "../supabase/migrations/20261226001500_uploaded_seed_catalog.sql"),
    "utf8"
  );

  assert.equal(new Set(imagePaths).size, products.length, "each uploaded image should have one matching product");
  assert.deepEqual([...imagePaths].sort(), imageFiles, "every uploaded image should be used by the catalog");
  for (const product of products) {
    const imagePath = product.image.replaceAll("'", "''");
    assert.ok(
      migration.split("\n").some((line) => (
        line.startsWith(`  ('${product.id}',`) && line.includes(`'${imagePath}'`)
      )),
      `${product.id} and its image should be included in the Supabase migration`
    );
  }
});

test("product names fall back when no translation exists", () => {
  const i18n = createHarness().AgriMartI18n;
  i18n.setLang("hi");
  assert.equal(i18n.translateProduct("unknown-product", "Original product name"), "Original product name");
});
