(() => {
  const root = document.documentElement;
  const appearanceSelect = document.querySelector("#wn-theme-select");
  const colorThemeSelect = document.querySelector("#wn-color-theme-select");
  const availableAppearances = new Set(["system", "light", "dark"]);
  const availableColorThemes = new Set(["default", "blue"]);

  if (appearanceSelect instanceof HTMLSelectElement) {
    const activeAppearance = root.dataset.wnTheme;
    appearanceSelect.value = availableAppearances.has(activeAppearance) ? activeAppearance : "system";

    appearanceSelect.addEventListener("change", () => {
      const selectedAppearance = appearanceSelect.value;
      if (!availableAppearances.has(selectedAppearance)) {
        return;
      }

      root.dataset.wnTheme = selectedAppearance;
      savePreference("wn-theme", selectedAppearance);
    });
  }

  if (colorThemeSelect instanceof HTMLSelectElement) {
    const activeColorTheme = root.dataset.wnColorTheme;
    colorThemeSelect.value = availableColorThemes.has(activeColorTheme) ? activeColorTheme : "default";

    colorThemeSelect.addEventListener("change", () => {
      const selectedColorTheme = colorThemeSelect.value;
      if (!availableColorThemes.has(selectedColorTheme)) {
        return;
      }

      root.dataset.wnColorTheme = selectedColorTheme;
      savePreference("wn-color-palette", selectedColorTheme);
    });
  }

  function savePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn(`WidgetNas could not save the ${key} preference.`, error);
    }
  }
})();
