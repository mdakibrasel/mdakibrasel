(() => {
  const root = document.documentElement;
  const storageKey = "portfolio-motion";
  const preference = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  let override = null;

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "on" || saved === "off") override = saved;
  } catch (error) {
    console.warn("Unable to read the saved motion preference; using the device setting.", error);
  }

  const systemMotionOn = () => preference ? !preference.matches : false;
  const motionIsOn = () => override === null ? systemMotionOn() : override === "on";

  const applyMotion = () => {
    const enabled = motionIsOn();
    root.dataset.motion = enabled ? "on" : "off";
    document.querySelectorAll(".motion-toggle").forEach((button) => {
      button.setAttribute("aria-pressed", String(enabled));
      button.setAttribute("aria-label", `Turn motion effects ${enabled ? "off" : "on"}`);
      button.title = `Motion effects are ${enabled ? "on" : "off"}. Select to turn them ${enabled ? "off" : "on"}.`;
      const label = button.querySelector(".motion-toggle-label");
      if (label) label.textContent = `Motion ${enabled ? "on" : "off"}`;
    });
  };

  const saveOverride = (enabled) => {
    override = enabled === null ? null : enabled ? "on" : "off";
    try {
      if (override === null) window.localStorage.removeItem(storageKey);
      else window.localStorage.setItem(storageKey, override);
    } catch (error) {
      console.warn("Unable to save the motion preference; the change applies to this page only.", error);
    }
    applyMotion();
  };

  applyMotion();

  const initializeControls = () => {
    applyMotion();
    document.querySelectorAll(".motion-toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const nextEnabled = !motionIsOn();
        saveOverride(nextEnabled === systemMotionOn() ? null : nextEnabled);
      });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeControls, { once: true });
  } else {
    initializeControls();
  }

  if (preference) {
    const handlePreferenceChange = () => {
      if (override === null) applyMotion();
    };
    if (typeof preference.addEventListener === "function") {
      preference.addEventListener("change", handlePreferenceChange);
    } else if (typeof preference.addListener === "function") {
      preference.addListener(handlePreferenceChange);
    }
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey) return;
    override = event.newValue === "on" || event.newValue === "off" ? event.newValue : null;
    applyMotion();
  });
})();
