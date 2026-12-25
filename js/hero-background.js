(() => {
  const element = document.querySelector("#hero-birds-background");
  if (!element) return;

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motionPreference.matches) return;

  const threeUrl = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js";
  const vantaUrl = "https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.birds.min.js";
  let effect = null;
  let loadPromise = null;
  let loadFailed = false;
  let isVisible = false;
  let disposed = false;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Could not load visual effect library: ${new URL(src).host}`));
      document.head.append(script);
    });
  }

  async function loadVanta() {
    if (!window.THREE) await loadScript(threeUrl);
    if (!window.VANTA?.BIRDS) await loadScript(vantaUrl);
    if (!window.THREE || !window.VANTA?.BIRDS) {
      throw new Error("Vanta Birds or Three.js did not initialize.");
    }
  }

  function stopEffect() {
    if (!effect) return;
    effect.destroy();
    effect = null;
  }

  async function startEffect() {
    if (effect || loadFailed || disposed || !isVisible || document.hidden || motionPreference.matches) return;

    try {
      if (!loadPromise) loadPromise = loadVanta();
      await loadPromise;
      if (effect || disposed || !isVisible || document.hidden || motionPreference.matches) return;

      const isMobile = window.matchMedia("(max-width: 640px)").matches;
      effect = window.VANTA.BIRDS({
        el: element,
        THREE: window.THREE,
        mouseControls: false,
        touchControls: false,
        gyroControls: false,
        minHeight: 240,
        minWidth: 240,
        scale: 1,
        scaleMobile: 0.65,
        backgroundColor: 0xf2f7f1,
        backgroundAlpha: 0,
        color1: 0x1f4f38,
        color2: 0x935c12,
        colorMode: "lerp",
        quantity: isMobile ? 5 : 3,
        birdSize: isMobile ? 0.6 : 1,
        wingSpan: 26,
        speedLimit: 3.5,
        separation: 28,
        alignment: 18,
        cohesion: 18
      });
    } catch (error) {
      loadFailed = true;
      console.error("Could not start the AgriMart hero background; keeping the static hero design.", error);
    }
  }

  function updateVisibility(entries) {
    isVisible = entries.some((entry) => entry.isIntersecting);
    if (isVisible) startEffect();
    else stopEffect();
  }

  function handleDocumentVisibility() {
    if (document.hidden) stopEffect();
    else if (isVisible) startEffect();
  }

  function handleMotionPreference(event) {
    if (event.matches) stopEffect();
    else if (isVisible) startEffect();
  }

  const observer = typeof window.IntersectionObserver === "function"
    ? new window.IntersectionObserver(updateVisibility, { threshold: 0.05 })
    : null;

  if (observer) observer.observe(element);
  else {
    isVisible = true;
    startEffect();
  }

  document.addEventListener("visibilitychange", handleDocumentVisibility);
  motionPreference.addEventListener?.("change", handleMotionPreference);
  window.addEventListener("pagehide", () => {
    disposed = true;
    observer?.disconnect();
    document.removeEventListener("visibilitychange", handleDocumentVisibility);
    motionPreference.removeEventListener?.("change", handleMotionPreference);
    stopEffect();
  }, { once: true });
})();
