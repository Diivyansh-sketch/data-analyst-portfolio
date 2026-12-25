
// =========================================
// PORTFOLIO INTERACTIONS
// =========================================

// Mobile navigation
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after selecting a link
nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    toggle?.setAttribute("aria-expanded", "false");

    if (toggle) {
      toggle.textContent = "☰";
    }
  });
});

// Close mobile menu with Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav?.classList.contains("open")) {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");

    if (toggle) {
      toggle.textContent = "☰";
      toggle.focus();
    }
  }
});

// Automatic footer year
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// =========================================
// SCROLL REVEAL ANIMATIONS
// =========================================

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const revealElements = document.querySelectorAll(`
    .hero-copy > *,
    .hero-visual,
    .two-col > *,
    .skills-grid .skill-card,
    .projects-grid .project-card,
    .timeline-item,
    .contact-inner > *
  `);

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    const delay = (index % 3) * 90;

    element.style.setProperty(
      "--reveal-delay",
      `${delay}ms`
    );
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

  document.documentElement.classList.add("js-ready");
}

// =========================================
// ACTIVE NAVIGATION SECTION
// =========================================

const sections = document.querySelectorAll(
  "main section[id]"
);

const navLinks = document.querySelectorAll(
  '.nav-links a[href^="#"]'
);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          const isCurrent =
            link.getAttribute("href") ===
            `#${entry.target.id}`;

          link.classList.toggle("is-active", isCurrent);

          if (isCurrent) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      rootMargin: "-25% 0px -65% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}
