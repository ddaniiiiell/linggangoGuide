// Apply the saved palette before the page is painted.
(() => {
  const key = "linggango.theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  const chromeColor = document.querySelector('meta[name="theme-color"]');
  let preference = "system";
  let select;

  function apply(value) {
    preference = value === "light" || value === "dark" ? value : "system";
    const systemTheme = system.matches ? "dark" : "light";
    root.dataset.theme = preference === "system" ? systemTheme : preference;
    chromeColor.content = getComputedStyle(root).getPropertyValue("--page").trim();
    if (select) select.value = preference;
  }

  function restore() {
    try {
      apply(localStorage.getItem(key));
    } catch {
      apply(preference);
    }
  }

  restore();
  system.addEventListener("change", () => {
    if (preference === "system") apply("system");
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) restore();
  });
  document.addEventListener("DOMContentLoaded", () => {
    select = document.getElementById("theme-select");
    select.value = preference;
    select.hidden = false;
    select.addEventListener("change", () => {
      apply(select.value);
      try {
        if (preference === "system") localStorage.removeItem(key);
        else localStorage.setItem(key, preference);
      } catch {
        // The selected theme still applies for this visit.
      }
    });
  });
})();
