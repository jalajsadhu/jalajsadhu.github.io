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

function bootstrap() {
  initTheme();
  initNavigation();
  initExperience();

  // Wire bidirectional sync between interactive Skills Matrix and Projects Explorer.
  let skillsApi = { setSelectedSkill: () => {} };
  const projectsApi = initProjects({
    onSkillChange: (skill) => skillsApi.setSelectedSkill(skill),
  });
  skillsApi = initSkills({
    onSelectSkill: (skill) => projectsApi.applySkillFilter(skill),
  });

  initEducation();
  initContact();

  // Print Profile button (no inline onclick handler, compatible with strict CSP)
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
