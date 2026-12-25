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

test("product names fall back when no translation exists", () => {
  const i18n = createHarness().AgriMartI18n;
  i18n.setLang("hi");
  assert.equal(i18n.translateProduct("unknown-product", "Original product name"), "Original product name");
});
