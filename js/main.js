/**
 * Application entry point — initializes independent ES modules in clean order.
 */

import { initTheme } from "./modules/theme.js";
import { initNavigation } from "./modules/navigation.js";
import { initExperience } from "./modules/experience.js";
import { initProjects } from "./modules/projects.js";
import { initSkills } from "./modules/skills.js";
import { initEducation } from "./modules/education.js";
import { initContact } from "./modules/contact.js";
import { initCommandPalette } from "./modules/command-palette.js";

function bootstrap() {
  const themeApi = initTheme();
  initNavigation();
  const experienceApi = initExperience();

  // Wire bidirectional sync between interactive Skills Matrix and Projects Explorer.
  let skillsApi = { setSelectedSkill: () => {} };
  const projectsApi = initProjects({
    onSkillChange: (skill) => skillsApi.setSelectedSkill(skill),
  });
  skillsApi = initSkills({
    onSelectSkill: (skill) => projectsApi.applySkillFilter(skill),
  });

  initEducation();
  const contactApi = initContact();

  // Interactive Hero Metric Strip quick-jumps
  document.querySelectorAll("[data-stat-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.statAction;
      if (action === "experience") {
        experienceApi.setMode("qa");
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
      } else if (action === "projects") {
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      } else if (action === "skills") {
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      } else if (action === "countries") {
        experienceApi.setMode("all");
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  initCommandPalette({ themeApi, experienceApi, projectsApi, contactApi });

  // Print Profile button (zero inline onclick handler, strict CSP safe)
  const printBtn = document.getElementById("print-profile");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap);
} else {
  bootstrap();
}
