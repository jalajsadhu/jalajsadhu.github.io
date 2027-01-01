/**
 * Quick Jump Command Palette (Ctrl+K / Cmd+K or header search button).
 * Lets recruiters jump to sections, open any project case study, switch
 * themes/accent colors, or trigger common actions with full keyboard support.
 */

import { PROJECTS } from "../data/profile-data.js";
import { SURFACE_MODES, ACCENT_PALETTES } from "./theme.js";

function jumpTo(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function initCommandPalette({ themeApi, experienceApi, projectsApi, contactApi }) {
  const trigger = document.getElementById("command-trigger");
  const backdrop = document.getElementById("command-modal");
  const input = document.getElementById("command-input");
  const listEl = document.getElementById("command-list");
  const closeBtn = document.getElementById("command-close");
  if (!backdrop || !input || !listEl) return;

  const commands = [
    { id: "nav-expertise", group: "Navigate", label: "Go to Core Focus", keywords: "expertise focus summary", run: () => jumpTo("#expertise") },
    { id: "nav-experience", group: "Navigate", label: "Go to Professional Experience", keywords: "work career einfochips testronic", run: () => jumpTo("#experience") },
    { id: "nav-projects", group: "Navigate", label: "Go to Projects Explorer", keywords: "systems products portfolio", run: () => jumpTo("#projects") },
    { id: "nav-skills", group: "Navigate", label: "Go to Skills & Tooling", keywords: "tools stack c# flaui nunit playwright tosca", run: () => jumpTo("#skills") },
    { id: "nav-education", group: "Navigate", label: "Go to Education & Professional Training", keywords: "degree vistula certifications istqb aws edureka", run: () => jumpTo("#credentials") },
    { id: "nav-contact", group: "Navigate", label: "Go to Contact", keywords: "email linkedin hire connect", run: () => jumpTo("#contact") },

    {
      id: "action-full-history",
      group: "Action",
      label: "Show Full Career History (7 roles)",
      keywords: "mcdonald costa uk poland leadership additional",
      run: () => {
        experienceApi.setMode("all");
        jumpTo("#experience");
      },
    },
    {
      id: "action-reveal-email",
      group: "Action",
      label: "Reveal Contact Email",
      keywords: "email contact mail message",
      run: () => {
        jumpTo("#contact");
        contactApi.revealEmail();
      },
    },
    {
      id: "action-print",
      group: "Action",
      label: "Print / Save Profile as PDF",
      keywords: "print pdf export download cv",
      run: () => window.print(),
    },
    {
      id: "action-privacy",
      group: "Action",
      label: "Open Privacy Notice",
      keywords: "gdpr cookies security csp",
      run: () => contactApi.openPrivacy(),
    },

    ...PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      group: "Project",
      label: `Open Case Study: ${project.title}`,
      keywords: `${project.domain} ${project.org} ${project.tags.join(" ")}`,
      run: () => {
        jumpTo("#projects");
        projectsApi.openProjectById(project.id);
      },
    })),

    ...SURFACE_MODES.map((mode) => ({
      id: `theme-${mode.id}`,
      group: "Theme",
      label: `Switch Theme: ${mode.label}`,
      keywords: `surface mode appearance ${mode.id}`,
      run: () => themeApi.setMode(mode.id, true),
    })),

    ...ACCENT_PALETTES.map((palette) => ({
      id: `accent-${palette.id}`,
      group: "Color",
      label: `Accent Color: ${palette.label}`,
      keywords: `palette color theme swatch ${palette.id}`,
      run: () => themeApi.setAccent(palette.id, true),
    })),
  ];

  let filtered = commands.slice();
  let activeIndex = 0;
  let lastFocused = null;

  function openPalette() {
    lastFocused = document.activeElement;
    input.value = "";
    activeIndex = 0;
    filtered = commands.slice();
    render();
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    input.focus();
  }

  function closePalette() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function execute(cmd) {
    closePalette();
    if (cmd && typeof cmd.run === "function") {
      cmd.run();
    }
  }

  function render() {
    listEl.textContent = "";
    if (!filtered.length) {
      const empty = document.createElement("li");
      empty.className = "cmd-empty";
      empty.dataset.testid = "command-empty";
      empty.textContent = "No matching sections, projects, or themes found.";
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach((cmd, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = idx === activeIndex ? "cmd-item is-active" : "cmd-item";
      btn.dataset.testid = `command-item-${cmd.id}`;

      const label = document.createElement("span");
      label.textContent = cmd.label;
      const group = document.createElement("span");
      group.className = "cmd-item-group";
      group.textContent = cmd.group;

      btn.append(label, group);
      btn.addEventListener("mouseenter", () => {
        activeIndex = idx;
        updateActiveHighlight();
      });
      btn.addEventListener("click", () => execute(cmd));
      li.appendChild(btn);
      listEl.appendChild(li);
    });
  }

  function updateActiveHighlight() {
    const items = listEl.querySelectorAll(".cmd-item");
    items.forEach((el, idx) => {
      el.classList.toggle("is-active", idx === activeIndex);
      if (idx === activeIndex) {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    filtered = !q
      ? commands.slice()
      : commands.filter((c) => `${c.label} ${c.group} ${c.keywords}`.toLowerCase().includes(q));
    activeIndex = 0;
    render();
  });

  input.addEventListener("keydown", (event) => {
    if (!filtered.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      activeIndex = (activeIndex + 1) % filtered.length;
      updateActiveHighlight();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
      updateActiveHighlight();
    } else if (event.key === "Enter") {
      event.preventDefault();
      execute(filtered[activeIndex]);
    }
  });

  if (trigger) trigger.addEventListener("click", openPalette);
  if (closeBtn) closeBtn.addEventListener("click", closePalette);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closePalette();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (backdrop.hidden) openPalette();
      else closePalette();
    } else if (event.key === "Escape" && !backdrop.hidden) {
      closePalette();
    }
  });
}
