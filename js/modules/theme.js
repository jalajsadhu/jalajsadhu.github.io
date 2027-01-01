/**
 * Light / dark theme controller.
 * Respects saved preference in localStorage, falling back to OS prefers-color-scheme.
 * Zero network calls, zero cookies.
 */

const STORAGE_KEY = "profile-theme";

function applyTheme(theme, button, moonIcon, sunIcon) {
  const isDark = theme === "dark";
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  moonIcon.hidden = isDark;
  sunIcon.hidden = !isDark;
  button.setAttribute("aria-pressed", String(isDark));
  button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}

export function initTheme() {
  const button = document.getElementById("theme-toggle");
  const moonIcon = document.getElementById("theme-icon-moon");
  const sunIcon = document.getElementById("theme-icon-sun");
  if (!button || !moonIcon || !sunIcon) return;

  let stored = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    stored = null;
  }

  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = stored === "dark" || stored === "light" ? stored : prefersDark ? "dark" : "light";
  applyTheme(initialTheme, button, moonIcon, sunIcon);

  button.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next, button, moonIcon, sunIcon);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage may be disabled in strict privacy browsing modes.
    }
  });
}
