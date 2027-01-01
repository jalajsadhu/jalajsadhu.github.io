/**
 * Multi-theme & accent palette controller:
 * - 3 Surface Modes: light, sepia, dark
 * - 5 Accent Palettes: petrol, forest, cobalt, terracotta, slate
 * - Keeps #theme-toggle for quick 1-click Light <-> Dark switching (backward compatible)
 * - Popover menu for full surface + color customization (Esc & outside-click close)
 * - Local browser storage only (zero cookies, zero network calls)
 */

import { showToast } from "./toast.js";

const THEME_KEY = "profile-theme";
const ACCENT_KEY = "profile-accent";

export const SURFACE_MODES = [
  { id: "light", label: "Light" },
  { id: "sepia", label: "Sepia" },
  { id: "dark", label: "Dark" },
];

export const ACCENT_PALETTES = [
  { id: "petrol", label: "Nordic Petrol" },
  { id: "forest", label: "Forest Sage" },
  { id: "cobalt", label: "Steel Cobalt" },
  { id: "terracotta", label: "Terracotta" },
  { id: "slate", label: "Graphite Slate" },
];

const VALID_MODES = new Set(SURFACE_MODES.map((m) => m.id));
const VALID_ACCENTS = new Set(ACCENT_PALETTES.map((a) => a.id));

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage restrictions in strict privacy modes.
  }
}

export function initTheme() {
  const quickBtn = document.getElementById("theme-toggle");
  const moonIcon = document.getElementById("theme-icon-moon");
  const sunIcon = document.getElementById("theme-icon-sun");
  const appearanceBtn = document.getElementById("appearance-toggle");
  const popover = document.getElementById("appearance-popover");
  const accentCaption = document.getElementById("accent-caption");
  const modeButtons = document.querySelectorAll("[data-theme-choice]");
  const swatchButtons = document.querySelectorAll("[data-accent-choice]");

  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const savedMode = readStorage(THEME_KEY);
  const savedAccent = readStorage(ACCENT_KEY);

  let currentMode = VALID_MODES.has(savedMode) ? savedMode : prefersDark ? "dark" : "light";
  let currentAccent = VALID_ACCENTS.has(savedAccent) ? savedAccent : "petrol";

  function syncUI() {
    const root = document.documentElement;
    if (currentMode === "light") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", currentMode);
    }

    if (currentAccent === "petrol") {
      root.removeAttribute("data-accent");
    } else {
      root.setAttribute("data-accent", currentAccent);
    }

    const isDark = currentMode === "dark";
    if (moonIcon && sunIcon && quickBtn) {
      moonIcon.hidden = isDark;
      sunIcon.hidden = !isDark;
      quickBtn.setAttribute("aria-pressed", String(isDark));
      quickBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    }

    modeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeChoice === currentMode));
    });

    swatchButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.accentChoice === currentAccent));
    });

    if (accentCaption) {
      const palette = ACCENT_PALETTES.find((a) => a.id === currentAccent);
      const mode = SURFACE_MODES.find((m) => m.id === currentMode);
      accentCaption.textContent = `${mode ? mode.label : "Light"} · ${palette ? palette.label : "Nordic Petrol"}`;
    }
  }

  function setMode(mode, announce = false) {
    if (!VALID_MODES.has(mode)) return;
    currentMode = mode;
    writeStorage(THEME_KEY, mode);
    syncUI();
    if (announce) {
      const label = SURFACE_MODES.find((m) => m.id === mode)?.label || mode;
      showToast(`Theme switched to ${label}`);
    }
  }

  function setAccent(accent, announce = false) {
    if (!VALID_ACCENTS.has(accent)) return;
    currentAccent = accent;
    writeStorage(ACCENT_KEY, accent);
    syncUI();
    if (announce) {
      const label = ACCENT_PALETTES.find((a) => a.id === accent)?.label || accent;
      showToast(`Accent color set to ${label}`);
    }
  }

  function setPopoverOpen(open) {
    if (!popover || !appearanceBtn) return;
    popover.hidden = !open;
    appearanceBtn.setAttribute("aria-expanded", String(open));
  }

  syncUI();

  if (quickBtn) {
    quickBtn.addEventListener("click", () => {
      const next = currentMode === "dark" ? "light" : "dark";
      setMode(next, true);
    });
  }

  if (appearanceBtn && popover) {
    appearanceBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      setPopoverOpen(popover.hidden);
    });

    popover.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    document.addEventListener("click", () => {
      if (!popover.hidden) setPopoverOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !popover.hidden) {
        setPopoverOpen(false);
        appearanceBtn.focus();
      }
    });
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.themeChoice, true));
  });

  swatchButtons.forEach((btn) => {
    btn.addEventListener("click", () => setAccent(btn.dataset.accentChoice, true));
  });

  return {
    setMode,
    setAccent,
    getState: () => ({ mode: currentMode, accent: currentAccent }),
  };
}
