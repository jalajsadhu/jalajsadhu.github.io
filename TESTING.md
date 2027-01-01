# Automation Testing Guide & Selector Reference

Every interactive element, landmark, modal, dynamic card, and assertion target includes a stable `data-testid` attribute following a consistent **kebab-case** naming convention (`<section>-<component>-<element|action>`).

Recommended locator priority: **ARIA role / accessible label → `data-testid` → avoid brittle CSS classes or XPath.**

## Selector Reference

### Header & Global
| Element | `data-testid` |
| :--- | :--- |
| Skip link | `skip-link` |
| Reading progress bar | `scroll-progress` |
| Header / Primary nav | `site-header`, `primary-nav`, `nav-links` |
| Brand link | `brand-link` |
| Nav links | `nav-link-expertise`, `nav-link-experience`, `nav-link-projects`, `nav-link-skills`, `nav-link-education`, `nav-link-contact` |
| Theme toggle | `theme-toggle` |
| Header Request CV | `header-request-cv` |
| Mobile menu toggle | `menu-toggle` |
| Toast banner | `toast` |

### Hero & Snapshot
| Element | `data-testid` |
| :--- | :--- |
| Hero section / Name / Role | `hero-section`, `hero-name`, `hero-role`, `hero-summary` |
| Actions | `hero-request-cv`, `hero-explore-projects`, `hero-print-profile` |
| Snapshot card | `profile-snapshot`, `profile-photo`, `snapshot-experience`, `snapshot-tools`, `snapshot-education`, `snapshot-international`, `snapshot-availability` |

### Experience (`#experience`)
| Element | `data-testid` |
| :--- | :--- |
| View switcher buttons | `exp-view-qa`, `exp-view-all` |
| Timeline container | `experience-list` (also sets `data-view-mode="qa" \| "all"`) |
| Dynamic role card | `role-card-<id>` (also sets `data-role-type="primary" \| "additional"`) |
| Role fields | `role-title-<id>`, `role-company-<id>`, `role-period-<id>`, `role-location-<id>` |

Role IDs: `einfochips`, `testronic`, `mcd-uk`, `costa-uk`, `mcd-pl`, `aegis`, `omicron`.

### Projects Explorer & Case-Study Modal (`#projects`)
| Element | `data-testid` |
| :--- | :--- |
| Filter buttons | `project-filter-all`, `project-filter-medical-embedded`, `project-filter-iot`, `project-filter-web-tv`, `project-filter-gaming` |
| Search input & clear | `project-search-input`, `project-search-clear` |
| Results count | `project-results-count` |
| Active skill pill & clear | `active-skill-pill`, `active-skill-label`, `active-skill-clear` |
| Grid container | `projects-grid` (also sets `data-visible-count="<N>"`) |
| Project card | `project-card-<id>` (also sets `data-category="<cat>"`) |
| Empty state / Reset | `projects-empty-state`, `projects-reset-filters` |
| Modal backdrop & dialog | `project-modal-backdrop` (sets `data-active-project="<id>"`), `project-modal` |
| Modal content | `project-modal-domain`, `project-modal-title`, `project-modal-context`, `project-modal-scope`, `project-modal-outcomes`, `project-modal-tags` |
| Modal close buttons | `project-modal-close`, `project-modal-done` |

Project IDs: `medical-imaging`, `som-devkit`, `iot-asset-tracking`, `live-tv`, `real-estate-web`, `ubisoft-skull-and-bones`, `machine-zone-mmo`.

### Interactive Skills Matrix (`#skills`)
| Element | `data-testid` |
| :--- | :--- |
| Skills grid | `skills-grid` |
| Group card | `skill-group-<slug>` |
| Clickable skill chip | `skill-chip-<slug>` |
| Count badge | `skill-count-<slug>` |
| Non-clickable skill | `skill-item-<slug>` |

### Education & Professional Training (`#education`)
| Element | `data-testid` |
| :--- | :--- |
| Heading | `education-heading` |
| Education item | `education-item-0`, `education-item-1` |
| Coursework toggle & panel | `coursework-toggle-0`, `coursework-panel-0`, `coursework-tag-0` |
| Certifications & awards | `cert-item-<index>`, `award-item-<index>` |
| Language items | `language-item-english`, `language-item-german`, `language-item-hindi`, `language-item-gujarati` |

### Contact & Privacy Notice Modal (`#contact`)
| Element | `data-testid` |
| :--- | :--- |
| Email display & actions | `contact-email-display`, `contact-reveal-email`, `contact-email-link`, `contact-copy-email` |
| LinkedIn actions | `contact-linkedin-link`, `contact-copy-linkedin`, `contact-open-linkedin` |
| HR Contact Form | `contact-form`, `contact-input-name`, `contact-input-company`, `contact-input-email`, `contact-input-subject`, `contact-input-message`, `contact-form-error`, `contact-form-submit`, `contact-form-copy`, `contact-form-status` |
| Google Form (shown when configured) | `contact-google-form-row`, `contact-google-form-link`, `contact-form-google-btn` |
| Privacy button & modal | `footer-privacy-btn`, `privacy-modal-backdrop`, `privacy-modal`, `privacy-modal-close`, `privacy-modal-done` |

## Example Playwright Smoke Test

```js
import { test, expect } from "@playwright/test";

test("core interactive flows work cleanly", async ({ page }) => {
  await page.goto("https://jalajsadhu.github.io/");

  // 1. Verify availability & heading
  await expect(page.getByTestId("snapshot-availability")).toHaveText("Full-Time · On-site, Hybrid & Remote");
  await expect(page.getByTestId("education-heading")).toHaveText("Education & Professional Training");

  // 2. Switch Experience view
  await page.getByTestId("exp-view-all").click();
  await expect(page.getByTestId("experience-list")).toHaveAttribute("data-view-mode", "all");
  await expect(page.locator("[data-role-type]")).toHaveCount(7);

  // 3. Filter & open Project Case-Study Modal
  await page.getByTestId("project-search-input").fill("DICOM");
  await expect(page.getByTestId("projects-grid")).toHaveAttribute("data-visible-count", "1");
  await page.getByTestId("project-card-medical-imaging").click();
  await expect(page.getByTestId("project-modal")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("project-modal-backdrop")).toBeHidden();

  // 4. Cross-link from Skills Matrix to Projects
  await page.getByTestId("skill-chip-jira").click();
  await expect(page.getByTestId("active-skill-pill")).toContainText("Jira");
  await page.getByTestId("active-skill-clear").click();

  // 5. Email reveal hides trigger button
  await page.getByTestId("contact-reveal-email").click();
  await expect(page.getByTestId("contact-reveal-email")).toBeHidden();
  await expect(page.getByTestId("contact-email-link")).toBeVisible();
});
```

### Footer Theme Switcher, Disclaimer & Interactive Controls
| Element | `data-testid` |
| :--- | :--- |
| Footer theme switcher | `footer-theme-control`, `theme-mode-system`, `theme-mode-light`, `theme-mode-dark` |
| Copyright & privacy disclaimer | `footer-copyright`, `footer-year`, `footer-privacy-disclaimer`, `footer-privacy-btn` |
| Quick Jump Command Palette | `command-trigger`, `command-modal-backdrop`, `command-modal`, `command-input`, `command-list`, `command-close`, `command-item-<id>`, `command-empty` |
| Interactive Hero Metrics Strip | `hero-stats`, `stat-experience`, `stat-projects`, `stat-skills`, `stat-countries` |
| Profile Photo Lightbox | `profile-photo-trigger`, `photo-modal-backdrop`, `photo-modal`, `photo-modal-close`, `photo-modal-done` |
| Project Modal Navigation | `project-modal-prev`, `project-modal-next`, `project-modal-copy` |
| Back-to-Top button | `back-to-top` |
