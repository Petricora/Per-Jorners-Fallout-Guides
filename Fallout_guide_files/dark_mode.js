// Loaded in <head> without "defer" so the settings apply before the page is
// first painted. Otherwise dark theme users would see a flash of light.
(function () {
  "use strict";

  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  // Kept in memory so the menu works even if storage is unavailable
  let theme = readSetting("theme", ["light", "dark"], "system");
  let pattern = readSetting("pattern", ["off"], "on");

  applySettings();

  systemDark.addEventListener("change", applySettings);

  document.addEventListener("DOMContentLoaded", function () {
    updateMenu();
    getMenu().addEventListener("change", handleChange);
    getMenu().addEventListener("toggle", focusSelectedTheme);
  });

  // Browsers may restore old form values when a page is reloaded
  window.addEventListener("pageshow", updateMenu);

  // Accessing localStorage can throw when the browser blocks site data
  function readSetting(key, allowed, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return allowed.includes(value) ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function storeSetting(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // The setting still applies, it just won't be remembered
    }
  }

  function getMenu() {
    return document.querySelector("#displayMenu");
  }

  function applySettings() {
    const dark = theme === "dark" || (theme === "system" && systemDark.matches);
    root.classList.toggle("dark", dark);
    root.classList.toggle("no-pattern", pattern === "off");
  }

  function updateMenu() {
    const menu = getMenu();
    menu.querySelector(`[name="theme"][value="${theme}"]`).checked = true;
    menu.querySelector('[name="pattern"]').checked = pattern === "on";
  }

  // Lets the arrow keys work as soon as the menu opens
  function focusSelectedTheme(event) {
    if (event.newState === "open") {
      getMenu().querySelector('[name="theme"]:checked').focus();
    }
  }

  function handleChange(event) {
    if (event.target.name === "theme") {
      theme = event.target.value;
      storeSetting("theme", theme);
    } else {
      pattern = event.target.checked ? "on" : "off";
      storeSetting("pattern", pattern);
    }
    applySettings();
  }
})();
