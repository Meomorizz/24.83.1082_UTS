const html = document.documentElement;

/* =========================
   THEME (LOAD + TOGGLE)
========================= */

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
}

// Toggle theme
document.addEventListener("click", (e) => {
  const btn = e.target.closest("#themeToggle");
  if (!btn) return;

  const current = html.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";

  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});


/* =========================
   ACTIVE NAV AUTO HIGHLIGHT
========================= */

function setActiveNav() {
  const links = document.querySelectorAll(".nav-link");
  const page = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    const href = link.getAttribute("href");

    if (href === page) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}


/* =========================
   HOME TABS (ONLY IF EXISTS)
========================= */

function initTabs() {
  const tabs = document.querySelectorAll(".car-tabs span");
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });
}


/* =========================
   TESTIMONI ANIMATION (FIXED + CLEAN)
========================= */

function revealTestimoni() {
  const cards = document.querySelectorAll(".testimonial-card");
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("show");
        }, index * 120); // smooth stagger
      }
    });
  }, {
    threshold: 0.2
  });

  cards.forEach(card => observer.observe(card));
}


/* =========================
   INIT
========================= */

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  initTabs();
  revealTestimoni();
});

function revealTestimoni() {
  const cards = document.querySelectorAll(".testimonial-card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {

        // delay stagger biar satu-satu
        setTimeout(() => {
          entry.target.classList.add("show");
        }, index * 150);

      }
    });
  }, {
    threshold: 0.2
  });

  cards.forEach(card => observer.observe(card));
}

document.addEventListener("DOMContentLoaded", () => {
  revealTestimoni();
});