/**
 * Renders Education & Professional Training, Certifications, Awards, and Languages
 * with expandable coursework and stable data-testid attributes.
 */

import { EDUCATION, CERTIFICATIONS, AWARDS, LANGUAGES } from "../data/profile-data.js";

function toSlug(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function initEducation() {
  const eduList = document.getElementById("education-list");
  const certList = document.getElementById("cert-list");
  const awardList = document.getElementById("award-list");
  const langGrid = document.getElementById("language-grid");

  if (eduList) {
    eduList.textContent = "";
    EDUCATION.forEach((edu, index) => {
      const li = document.createElement("li");
      li.className = "cred-item";
      li.dataset.testid = `education-item-${index}`;

      const title = document.createElement("strong");
      title.textContent = edu.title;
      const inst = document.createElement("span");
      inst.textContent = edu.institution;
      li.append(title, inst);

      if (edu.meta) {
        const meta = document.createElement("span");
        meta.className = "cred-date";
        meta.textContent = edu.meta;
        li.appendChild(meta);
      }

      if (edu.coursework && edu.coursework.length) {
        const panelId = `coursework-panel-${index}`;
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "coursework-toggle";
        toggle.dataset.testid = `coursework-toggle-${index}`;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", panelId);
        toggle.textContent = "Show key coursework +";

        const panel = document.createElement("div");
        panel.id = panelId;
        panel.className = "coursework-list";
        panel.dataset.testid = `coursework-panel-${index}`;
        panel.hidden = true;

        edu.coursework.forEach((course) => {
          const tag = document.createElement("span");
          tag.className = "tag";
          tag.dataset.testid = `coursework-tag-${index}`;
          tag.textContent = course;
          panel.appendChild(tag);
        });

        toggle.addEventListener("click", () => {
          const expanded = toggle.getAttribute("aria-expanded") === "true";
          toggle.setAttribute("aria-expanded", String(!expanded));
          panel.hidden = expanded;
          toggle.textContent = expanded ? "Show key coursework +" : "Hide key coursework −";
        });

        li.append(toggle, panel);
      }

      eduList.appendChild(li);
    });
  }

  if (certList) {
    certList.textContent = "";
    CERTIFICATIONS.forEach((cert, index) => {
      const li = document.createElement("li");
      li.className = "cred-item";
      li.dataset.testid = `cert-item-${index}`;
      const title = document.createElement("strong");
      title.textContent = cert.title;
      const detail = document.createElement("span");
      detail.textContent = cert.detail;
      li.append(title, detail);
      if (cert.meta) {
        const meta = document.createElement("span");
        meta.className = "cred-date";
        meta.textContent = cert.meta;
        li.appendChild(meta);
      }
      certList.appendChild(li);
    });
  }

  if (awardList) {
    awardList.textContent = "";
    AWARDS.forEach((award, index) => {
      const li = document.createElement("li");
      li.className = "cred-item";
      li.dataset.testid = `award-item-${index}`;
      const title = document.createElement("strong");
      title.textContent = award.title;
      const detail = document.createElement("span");
      detail.textContent = award.detail;
      li.append(title, detail);
      awardList.appendChild(li);
    });
  }

  if (langGrid) {
    langGrid.textContent = "";
    LANGUAGES.forEach((lang) => {
      const div = document.createElement("div");
      div.className = "lang-item";
      div.dataset.testid = `language-item-${toSlug(lang.name)}`;
      const name = document.createElement("strong");
      name.textContent = lang.name;
      const level = document.createElement("span");
      level.textContent = lang.level;
      div.append(name, level);
      langGrid.appendChild(div);
    });
  }
}
