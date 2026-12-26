// Loaded in <head> without "defer" so the theme is set before the page is
// first painted. Otherwise dark theme users would see a flash of light.
(function () {
  "use strict";

  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  // Remembers the choice for this visit even if storage is unavailable
  let chosenTheme = readStoredTheme();

  applyTheme();

  systemDark.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", function () {
    updateButton();
    getButton().addEventListener("click", toggleTheme);
  });

  // Accessing localStorage can throw when the browser blocks site data
  function readStoredTheme() {
    try {
      const theme = window.localStorage.getItem("theme");
      return theme === "dark" || theme === "light" ? theme : null;
    } catch {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem("theme", theme);
    } catch {
      // The theme still changes, it just won't be remembered
    }
  }

  function getButton() {
    return document.querySelector("#themeButton");
  }

  function isDark() {
    return root.classList.contains("dark");
  }

  // The reader's own choice wins over the system preference
  function applyTheme() {
    const dark = chosenTheme ? chosenTheme === "dark" : systemDark.matches;
    root.classList.toggle("dark", dark);
    updateButton();
  }

  function updateButton() {
    const button = getButton();
    if (button) {
      button.textContent = isDark() ? "Use light theme" : "Use dark theme";
    }
  }

  function toggleTheme() {
    chosenTheme = isDark() ? "light" : "dark";
    storeTheme(chosenTheme);
    applyTheme();
  }
})();
