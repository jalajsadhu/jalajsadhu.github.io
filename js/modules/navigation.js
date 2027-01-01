/**
 * Navigation UX:
 * - Mobile drawer (Esc / outside-click close)
 * - Active section scroll-spy
 * - Subtle top reading progress bar
 * - Back-to-top floating button
 * - Gentle scroll-reveal observer (honors prefers-reduced-motion)
 */

export function initNavigation() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const progressBar = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");

  function setMenuOpen(open) {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      setMenuOpen(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (navLinks.classList.contains("open") && !navLinks.contains(event.target) && event.target !== menuBtn) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar) {
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle("visible", scrollTop > 360);
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Active navigation highlight on scroll + color-matched progress bar
  const SECTION_COLOR_VARS = {
    top: "var(--petrol)",
    expertise: "var(--petrol)",
    experience: "var(--cobalt)",
    projects: "var(--forest)",
    skills: "var(--terracotta)",
    credentials: "var(--slate)",
    contact: "var(--petrol)",
  };
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-links a");
  if ("IntersectionObserver" in window && sections.length && navItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
            if (progressBar && SECTION_COLOR_VARS[id]) {
              progressBar.style.backgroundColor = SECTION_COLOR_VARS[id];
            }
          }
        });
      },
      { rootMargin: "-32% 0px -58% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Subtle scroll-reveal entrance (respects reduced-motion preference)
  const revealTargets = document.querySelectorAll("[data-reveal]");
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (revealTargets.length) {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("revealed"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealTargets.forEach((el) => revealObserver.observe(el));
    }
  }
}
