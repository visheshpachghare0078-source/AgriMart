const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const backgroundScript = fs.readFileSync(path.join(__dirname, "../js/hero-background.js"), "utf8");

function createHarness({ reducedMotion = false, availableVanta = false, mobile = false } = {}) {
  const listeners = new Map();
  const windowListeners = new Map();
  const element = {};
  let effectOptions = null;
  let destroyCount = 0;
  let appendedScripts = 0;

  const document = {
    hidden: false,
    querySelector(selector) {
      assert.equal(selector, "#hero-birds-background");
      return element;
    },
    addEventListener(name, callback) {
      listeners.set(name, callback);
    },
    removeEventListener(name) {
      listeners.delete(name);
    },
    head: {
      append() {
        appendedScripts += 1;
      }
    }
  };

  const window = {
    matchMedia(query) {
      return {
        matches: query === "(prefers-reduced-motion: reduce)"
          ? reducedMotion
          : query === "(max-width: 640px)" && mobile,
        addEventListener() {},
        removeEventListener() {}
      };
    },
    addEventListener(name, callback) {
      windowListeners.set(name, callback);
    },
    IntersectionObserver: class {
      constructor(callback) {
        this.callback = callback;
      }
      observe() {
        this.callback([{ isIntersecting: true }]);
      }
      disconnect() {}
    },
    THREE: availableVanta ? {} : null,
    VANTA: availableVanta
      ? {
          BIRDS(options) {
            effectOptions = options;
            return { destroy() { destroyCount += 1; } };
          }
        }
      : null
  };

  vm.runInNewContext(backgroundScript, { window, document, console }, {
    filename: "hero-background.js"
  });

  return {
    get appendedScripts() { return appendedScripts; },
    get destroyCount() { return destroyCount; },
    get effectOptions() { return effectOptions; },
    listeners,
    windowListeners
  };
}

test("reduced motion skips loading the Vanta and Three.js libraries", () => {
  const harness = createHarness({ reducedMotion: true });
  assert.equal(harness.appendedScripts, 0);
  assert.equal(harness.effectOptions, null);
});

test("Vanta birds use AgriMart colors and are destroyed when leaving the page", async () => {
  const harness = createHarness({ availableVanta: true });
  await Promise.resolve();
  await Promise.resolve();

  assert.equal(harness.effectOptions.backgroundAlpha, 0);
  assert.equal(harness.effectOptions.color1, 0x1f4f38);
  assert.equal(harness.effectOptions.color2, 0x935c12);
  assert.equal(harness.effectOptions.quantity, 3);
  assert.equal(harness.effectOptions.birdSize, 1);
  assert.equal(harness.effectOptions.mouseControls, false);

  harness.windowListeners.get("pagehide")();
  assert.equal(harness.destroyCount, 1);
});

test("mobile Birds use a denser flock at a smaller size", async () => {
  const harness = createHarness({ availableVanta: true, mobile: true });
  await Promise.resolve();
  await Promise.resolve();

  assert.equal(harness.effectOptions.quantity, 5);
  assert.equal(harness.effectOptions.birdSize, 0.6);
});
