# Jalaj Sadhu — Modular Portfolio Website

A standards-compliant, interactive, zero-dependency portfolio website built with **separated HTML, CSS, ES modules, and data** — ready for free GitHub Pages hosting with zero build tools or paid services.

## Project Structure

```text
portfolio/
├── index.html                  # Semantic HTML5 shell (strict CSP, WCAG 2.1 AA landmarks, zero inline JS/CSS)
├── css/
│   ├── tokens.css              # Design tokens (light/dark themes, radii, spacing, elevation, system fonts)
│   ├── base.css                # Reset, [hidden] guard, reduced-motion, typography, layout primitives
│   ├── components.css          # Header, progress bar, buttons, timeline, searchable projects, modal, skills
│   └── print.css               # Clean print / Save-as-PDF layout
├── js/
│   ├── data/
│   │   └── profile-data.js     # Single source of truth (edit content here without touching HTML!)
│   ├── modules/
│   │   ├── theme.js            # OS-aware dark/light theme switcher (localStorage only)
│   │   ├── navigation.js       # Mobile drawer (Esc/outside-click), scroll-spy, reading progress bar
│   │   ├── experience.js       # QA & Technical vs. Full History segmented switcher
│   │   ├── projects.js         # Category filters, keyword search, skill cross-filter, Case-Study modal
│   │   ├── skills.js           # Clickable skills matrix linked to matching projects
│   │   ├── education.js        # Education & Professional Training + expandable coursework
│   │   ├── contact.js          # Click-to-reveal email, clipboard helpers, GDPR Privacy Notice modal
│   │   └── toast.js            # Accessible aria-live toast notifications
│   └── main.js                 # ES module entry point
├── assets/
│   └── favicon.svg             # Local vector favicon (zero external requests)
├── .nojekyll                   # Disables Jekyll processing on GitHub Pages
└── robots.txt                  # Search engine indexing directive (aligned with meta robots)
```

> **Note on `drafts/`:** Keep `drafts/index_with_live_samples.html` **out** of your public `jalajsadhu.github.io` repository. Store it privately in a separate **Private** repo or locally until your live sample demos are ready.

## Interactive Features
- **System-aware Light / Dark Mode** with persistent local preference
- **Reading Progress Bar & Active Scroll-Spy Navigation**
- **Experience View Switcher** (`QA & Technical` vs. `Full History (7)`)
- **Searchable, Filterable Project Gallery** with **Case-Study Detail Modal** (`Esc` to close, focus restoration)
- **Cross-Linked Skills Matrix** (click any skill with a project count to filter matching projects automatically)
- **Expandable University Coursework** under *Education & Professional Training*
- **Privacy-First Contact** (click-to-reveal email, copy Email / LinkedIn, GDPR Privacy Notice modal)

## International Standards & Developer Practices
- **Zero third-party calls (EU/German GDPR friendly):** System fonts, local SVG favicon, no cookies, no trackers, no analytics.
- **Strict Content Security Policy (CSP):** Zero inline JS/CSS, `connect-src 'none'`, `referrer="no-referrer"`, safe DOM construction (`textContent`, no `innerHTML` injection).
- **Search & AI crawler directives:** `<meta name="robots" content="index, follow, noai, noimageai" />` with matching `robots.txt`.
- **Accessibility (WCAG 2.1 AA oriented):** Skip link, semantic landmarks, `aria-live`, `aria-expanded`, `aria-pressed`, `aria-selected`, keyboard `Esc` closing, focus restoration, and `prefers-reduced-motion`.
- **Maintainability:** Edit roles, projects, skills, or certifications in **one file**: `js/data/profile-data.js`.

## Local Preview (Required for ES Modules)
Because this uses standard ES modules (`<script type="module">`), preview it over HTTP rather than double-clicking `file://`:

```bash
python3 -m http.server 8000 --directory portfolio
```
Then open `http://localhost:8000`.

## Uploading Folders to GitHub Pages (`jalajsadhu.github.io`)
1. Open **`https://github.com/jalajsadhu/jalajsadhu.github.io`** (ensure branch is **`main`**).
2. Click **Add file → Upload files**.
3. Drag and drop **all of these items together** into the upload area (do **not** drag the `drafts/` folder!):
   - `index.html`
   - `css/` folder
   - `js/` folder
   - `assets/` folder
   - `.nojekyll`
   - `robots.txt`
4. Commit directly to `main` (message e.g. `Refactor to modular HTML/CSS/JS with interactive case studies`).
5. Wait **~1 minute**, then refresh **`https://jalajsadhu.github.io/`** with **Ctrl+Shift+R** (Windows) or **Cmd+Shift+R** (Mac).

*(Tip: GitHub's web uploader sometimes skips dotfiles like `.nojekyll` — that's okay! You can create it manually via **Add file → Create new file**, name it `.nojekyll`, leave content blank, and commit.)*
