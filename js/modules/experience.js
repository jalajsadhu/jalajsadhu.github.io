/**
 * Renders experience timeline with an interactive segmented view switcher
 * ("QA & Technical" vs. "Full Career History") and automation-friendly data-testid attributes.
 */

import { EXPERIENCE_PRIMARY, EXPERIENCE_ADDITIONAL } from "../data/profile-data.js";

function createRoleCard(role, isCompact = false) {
  const article = document.createElement("article");
  article.className = isCompact ? "role-card compact" : "role-card";
  article.dataset.testid = `role-card-${role.id}`;
  article.dataset.roleType = isCompact ? "additional" : "primary";

  const header = document.createElement("div");
  header.className = "role-header";

  const left = document.createElement("div");
  const title = document.createElement("h3");
  title.className = "role-title";
  title.dataset.testid = `role-title-${role.id}`;
  title.textContent = role.title;

  const company = document.createElement("p");
  company.className = "role-company";
  company.dataset.testid = `role-company-${role.id}`;
  company.textContent = role.company;
  left.append(title, company);

  const meta = document.createElement("div");
  meta.className = "role-meta";
  const period = document.createElement("div");
  period.dataset.testid = `role-period-${role.id}`;
  period.textContent = role.period;
  const location = document.createElement("div");
  location.dataset.testid = `role-location-${role.id}`;
  location.textContent = role.location;
  meta.append(period, location);

  header.append(left, meta);
  article.appendChild(header);

  if (isCompact) {
    if (role.bullets && role.bullets.length) {
      const ul = document.createElement("ul");
      ul.className = "role-bullets compact-role-bullets";
      ul.dataset.testid = `role-bullets-${role.id}`;
      role.bullets.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });
      article.appendChild(ul);
    } else if (role.summary) {
      const summary = document.createElement("p");
      summary.className = "role-summary";
      summary.dataset.testid = `role-summary-${role.id}`;
      summary.textContent = role.summary;
      article.appendChild(summary);
    }
  } else {
    const ul = document.createElement("ul");
    ul.className = "role-bullets";
    ul.dataset.testid = `role-bullets-${role.id}`;
    role.bullets.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      ul.appendChild(li);
    });
    article.appendChild(ul);

    if (role.tags && role.tags.length) {
      const tagRow = document.createElement("div");
      tagRow.className = "role-tags";
      role.tags.forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.dataset.testid = `role-tag-${role.id}`;
        span.textContent = t;
        tagRow.appendChild(span);
      });
      article.appendChild(tagRow);
    }
  }

  return article;
}

export function initExperience() {
  const container = document.getElementById("experience-list");
  const qaBtn = document.getElementById("exp-view-qa");
  const allBtn = document.getElementById("exp-view-all");
  if (!container || !qaBtn || !allBtn) return;

  function render(mode) {
    container.textContent = "";
    EXPERIENCE_PRIMARY.forEach((role) => {
      container.appendChild(createRoleCard(role, false));
    });
    if (mode === "all") {
      EXPERIENCE_ADDITIONAL.forEach((role) => {
        container.appendChild(createRoleCard(role, true));
      });
    }

    const showAll = mode === "all";
    qaBtn.setAttribute("aria-pressed", String(!showAll));
    allBtn.setAttribute("aria-pressed", String(showAll));
    container.dataset.viewMode = mode;
  }

  qaBtn.addEventListener("click", () => render("qa"));
  allBtn.addEventListener("click", () => render("all"));

  render("qa");

  return {
    setMode(mode) {
      render(mode === "all" ? "all" : "qa");
    },
  };
}
