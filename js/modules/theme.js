/**
 * System-default Light / Dark theme controller (placed in the footer).
 * - Defaults to "system" and tracks OS prefers-color-scheme changes live.
 * - Explicit "light" or "dark" overrides are stored in localStorage only (zero cookies).
 * - No user-facing color/accent pickers; each section uses its own built-in palette.
 */

import { showToast } from "./toast.js";

const THEME_KEY = "profile-theme";
const VALID_MODES = new Set(["system", "light", "dark"]);

export const THEME_MODES = [
  { id: "system", label: "System" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage errors in strict privacy browsing modes.
  }
}

export function initTheme() {
  const buttons = document.querySelectorAll("[data-theme-choice]");
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  const saved = readStorage(THEME_KEY);
  let mode = VALID_MODES.has(saved) ? saved : "system";

  function applyEffectiveTheme() {
    const resolved = mode === "system" ? (media && media.matches ? "dark" : "light") : mode;
    if (resolved === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === mode));
    });
  }

  function setMode(nextMode, announce = false) {
    if (!VALID_MODES.has(nextMode)) return;
    mode = nextMode;
    // Removing storage on "system" keeps default behavior cleanly tied to the OS.
    writeStorage(THEME_KEY, nextMode === "system" ? null : nextMode);
    applyEffectiveTheme();

    if (announce) {
      const label = nextMode === "system" ? "System default" : nextMode === "dark" ? "Dark" : "Light";
      showToast(`Theme set to ${label}`);
    }
  }

  applyEffectiveTheme();

  if (media) {
    const onSystemChange = () => {
      if (mode === "system") applyEffectiveTheme();
    };
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", onSystemChange);
    } else if (typeof media.addListener === "function") {
      media.addListener(onSystemChange);
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.themeChoice, true));
  });

  return {
    setMode,
    getMode: () => mode,
  };
}
