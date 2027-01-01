/**
 * Interactive Skills Matrix:
 * Clicking any skill that maps to project highlights filters the Projects Explorer
 * and scrolls directly to the matching systems tested.
 * All dynamic chips include stable kebab-case data-testid attributes.
 */

import { SKILL_GROUPS } from "../data/profile-data.js";
import { countProjectsForSkill } from "./projects.js";
import { showToast } from "./toast.js";

function toSlug(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function initSkills({ onSelectSkill } = {}) {
  const container = document.getElementById("skills-grid");
  if (!container) return { setSelectedSkill: () => {} };

  let activeSkill = "";
  const buttons = [];

  function syncSelection() {
    buttons.forEach((btn) => {
      const isSelected = btn.dataset.skill === activeSkill;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  }

  container.textContent = "";

  SKILL_GROUPS.forEach((group) => {
    const groupSlug = toSlug(group.title);
    const card = document.createElement("div");
    card.className = group.spanFull ? "skill-group span-full" : "skill-group";
    card.dataset.testid = `skill-group-${groupSlug}`;

    const h3 = document.createElement("h3");
    h3.textContent = group.title;

    const chipsWrap = document.createElement("div");
    chipsWrap.className = "skill-chips";

    group.skills.forEach((skill) => {
      const skillSlug = toSlug(skill.name);
      const count = countProjectsForSkill(skill.name);
      if (count > 0) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = skill.primary ? "chip chip-primary" : "chip";
        btn.dataset.skill = skill.name;
        btn.dataset.testid = `skill-chip-${skillSlug}`;
        btn.setAttribute("aria-pressed", "false");
        btn.title = `Filter projects using ${skill.name}`;

        const label = document.createElement("span");
        label.textContent = skill.name;
        const badge = document.createElement("span");
        badge.className = "chip-count";
        badge.dataset.testid = `skill-count-${skillSlug}`;
        badge.textContent = String(count);

        btn.append(label, badge);
        btn.addEventListener("click", () => {
          const next = activeSkill === skill.name ? "" : skill.name;
          activeSkill = next;
          syncSelection();
          if (typeof onSelectSkill === "function") onSelectSkill(next);
          if (next) {
            const projectsEl = document.getElementById("projects");
            if (projectsEl) projectsEl.scrollIntoView({ behavior: "smooth", block: "start" });
            showToast(`Filtered projects by "${next}"`);
          }
        });

        buttons.push(btn);
        chipsWrap.appendChild(btn);
      } else {
        const span = document.createElement("span");
        span.className = skill.primary ? "chip chip-primary" : "chip";
        span.dataset.testid = `skill-item-${skillSlug}`;
        span.textContent = skill.name;
        chipsWrap.appendChild(span);
      }
    });

    card.append(h3, chipsWrap);
    container.appendChild(card);
  });

  return {
    setSelectedSkill(skillName) {
      activeSkill = skillName || "";
      syncSelection();
    },
  };
}
