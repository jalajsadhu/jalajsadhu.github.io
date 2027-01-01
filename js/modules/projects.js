/**
 * Interactive Projects Explorer:
 * - Category filter pills with live counts
 * - Instant keyword search
 * - Cross-filtering triggered by clicking skills in the Skills Matrix
 * - Accessible Case-Study detail modal with keyboard & focus management
 * - Automation-friendly data-testid attributes on every dynamic element
 */

import { PROJECTS, PROJECT_CATEGORIES } from "../data/profile-data.js";

function normalize(str) {
  return String(str || "").toLowerCase().trim();
}

export function countProjectsForSkill(skillName) {
  const needle = normalize(skillName);
  return PROJECTS.filter((project) => {
    const haystack = [project.title, project.summary, project.context, ...project.scope, ...project.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  }).length;
}

export function initProjects({ onSkillChange } = {}) {
  const filterBar = document.getElementById("project-filters");
  const searchInput = document.getElementById("project-search");
  const searchClear = document.getElementById("project-search-clear");
  const resultsCount = document.getElementById("project-results-count");
  const activeSkillWrap = document.getElementById("active-skill-wrap");
  const activeSkillLabel = document.getElementById("active-skill-label");
  const activeSkillClear = document.getElementById("active-skill-clear");
  const grid = document.getElementById("projects-grid");

  // Modal elements
  const backdrop = document.getElementById("project-modal");
  const modalDomain = document.getElementById("modal-domain");
  const modalTitle = document.getElementById("modal-title");
  const modalContext = document.getElementById("modal-context");
  const modalScope = document.getElementById("modal-scope");
  const modalOutcomes = document.getElementById("modal-outcomes");
  const modalTags = document.getElementById("modal-tags");
  const modalClose = document.getElementById("modal-close");
  const modalDone = document.getElementById("modal-done");

  if (!filterBar || !grid) return { applySkillFilter: () => {} };

  const state = {
    category: "all",
    query: "",
    skill: "",
  };

  let lastFocused = null;

  function openModal(project, triggerEl) {
    if (!backdrop) return;
    lastFocused = triggerEl || document.activeElement;

    backdrop.dataset.activeProject = project.id;
    modalDomain.textContent = `${project.domain} · ${project.org}`;
    modalTitle.textContent = project.title;
    modalContext.textContent = project.context;

    modalScope.textContent = "";
    project.scope.forEach((item) => {
      const li = document.createElement("li");
      li.dataset.testid = "project-modal-scope-item";
      li.textContent = item;
      modalScope.appendChild(li);
    });

    modalOutcomes.textContent = "";
    project.outcomes.forEach((item) => {
      const li = document.createElement("li");
      li.dataset.testid = "project-modal-outcome-item";
      li.textContent = item;
      modalOutcomes.appendChild(li);
    });

    modalTags.textContent = "";
    project.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.dataset.testid = "project-modal-tag";
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  function closeModal() {
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    delete backdrop.dataset.activeProject;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (backdrop) {
    modalClose.addEventListener("click", closeModal);
    modalDone.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !backdrop.hidden) closeModal();
    });
  }

  function renderFilterButtons() {
    filterBar.textContent = "";
    PROJECT_CATEGORIES.forEach((cat) => {
      const count = cat.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${state.category === cat.id ? " active" : ""}`;
      btn.dataset.testid = `project-filter-${cat.id}`;
      btn.dataset.category = cat.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.textContent = `${cat.label} (${count})`;
      btn.addEventListener("click", () => {
        state.category = cat.id;
        renderFilterButtons();
        renderProjects();
      });
      filterBar.appendChild(btn);
    });
  }

  function getFilteredProjects() {
    const q = normalize(state.query);
    const sk = normalize(state.skill);
    return PROJECTS.filter((project) => {
      const matchesCat = state.category === "all" || project.category === state.category;
      const haystack = [
        project.title,
        project.domain,
        project.org,
        project.summary,
        project.context,
        ...project.scope,
        ...project.outcomes,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery = !q || haystack.includes(q);
      const matchesSkill = !sk || haystack.includes(sk);
      return matchesCat && matchesQuery && matchesSkill;
    });
  }

  function createProjectCard(project) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "project-card";
    card.dataset.testid = `project-card-${project.id}`;
    card.dataset.category = project.category;
    card.setAttribute("aria-label", `Open details for ${project.title}`);

    const top = document.createElement("div");
    top.className = "project-top";
    const domain = document.createElement("span");
    domain.className = "project-domain";
    domain.dataset.testid = `project-domain-${project.id}`;
    domain.textContent = project.domain;
    const org = document.createElement("span");
    org.className = "project-org";
    org.textContent = project.org;
    top.append(domain, org);

    const h3 = document.createElement("h3");
    h3.dataset.testid = `project-title-${project.id}`;
    h3.textContent = project.title;

    const p = document.createElement("p");
    p.textContent = project.summary;

    const footer = document.createElement("div");
    footer.className = "project-footer";

    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.tags.slice(0, 3).forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tags.appendChild(span);
    });
    if (project.tags.length > 3) {
      const more = document.createElement("span");
      more.className = "tag";
      more.textContent = `+${project.tags.length - 3}`;
      tags.appendChild(more);
    }

    const cta = document.createElement("span");
    cta.className = "project-cta";
    cta.textContent = "Case Study →";

    footer.append(tags, cta);
    card.append(top, h3, p, footer);
    card.addEventListener("click", () => openModal(project, card));
    return card;
  }

  function renderProjects() {
    const list = getFilteredProjects();
    grid.textContent = "";
    grid.dataset.visibleCount = String(list.length);

    if (resultsCount) {
      resultsCount.textContent = `Showing ${list.length} of ${PROJECTS.length} projects`;
    }

    if (activeSkillWrap && activeSkillLabel) {
      if (state.skill) {
        activeSkillWrap.hidden = false;
        activeSkillLabel.textContent = `Skill: ${state.skill}`;
      } else {
        activeSkillWrap.hidden = true;
      }
    }

    if (searchClear) {
      searchClear.hidden = !state.query;
    }

    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.dataset.testid = "projects-empty-state";
      const msg = document.createElement("p");
      msg.textContent = "No projects match the current filter combination.";
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "btn btn-secondary btn-sm";
      reset.dataset.testid = "projects-reset-filters";
      reset.textContent = "Reset Filters";
      reset.addEventListener("click", () => {
        state.category = "all";
        state.query = "";
        state.skill = "";
        if (searchInput) searchInput.value = "";
        if (typeof onSkillChange === "function") onSkillChange("");
        renderFilterButtons();
        renderProjects();
      });
      empty.append(msg, reset);
      grid.appendChild(empty);
      return;
    }

    list.forEach((project) => grid.appendChild(createProjectCard(project)));
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      state.query = event.target.value;
      renderProjects();
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener("click", () => {
      state.query = "";
      searchInput.value = "";
      searchInput.focus();
      renderProjects();
    });
  }

  if (activeSkillClear) {
    activeSkillClear.addEventListener("click", () => {
      state.skill = "";
      if (typeof onSkillChange === "function") onSkillChange("");
      renderProjects();
    });
  }

  renderFilterButtons();
  renderProjects();

  return {
    applySkillFilter(skillName) {
      state.category = "all";
      state.query = "";
      state.skill = skillName;
      if (searchInput) searchInput.value = "";
      renderFilterButtons();
      renderProjects();
    },
  };
}
