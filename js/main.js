/* =========================================================
   MAIN JAVASCRIPT
   Edit interactions and behavior here.
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initTheme();
  initMobileMenu();
  initTyping();
  initRevealAnimation();
  initSkillBars();
  initJourneyTabs();
  initProjects();
  initLocationMap();
  initBackToTop();
});

/* LOADER */
function initLoader() {
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loader")?.classList.add("hide");
    }, 900);
  });
}

/* NAVBAR */
function initNavbar() {
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });
}

/* THEME */
function initTheme() {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme") || "dark";

  setTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    setTheme(currentTheme === "dark" ? "light" : "dark");
  });

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);

    themeToggle.innerHTML =
      theme === "dark"
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';

    localStorage.setItem("theme", theme);
  }
}

/* MOBILE MENU */
function initMobileMenu() {
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuBackdrop = document.getElementById("menuBackdrop");

  function closeMenu() {
    mobileMenu.classList.remove("open");
    menuBackdrop.classList.remove("open");
  }

  burger.addEventListener("click", () => {
    mobileMenu.classList.add("open");
    menuBackdrop.classList.add("open");
  });

  menuBackdrop.addEventListener("click", closeMenu);

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* TYPING */
function initTyping() {
  const roles = [
    "Software Engineer",
    "Full Stack Developer",
    "Front-End Developer",
    "Android Developer",
    "Web Developer",
  ];

  const typedElement = document.getElementById("typedText");

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      typedElement.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        deleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      charIndex--;
      typedElement.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(typeLoop, deleting ? 40 : 80);
  }

  typeLoop();
}

/* REVEAL ANIMATION */
function initRevealAnimation() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });
}

/* SKILL BARS */
function initSkillBars() {
  const bars = document.querySelectorAll(".bar-fill");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const width = entry.target.getAttribute("data-width");
        entry.target.style.width = `${width}%`;
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 },
  );

  bars.forEach((bar) => observer.observe(bar));
}

/* JOURNEY TABS */
function initJourneyTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));

      button.classList.add("active");

      const targetPanel = document.getElementById(`tab-${button.dataset.tab}`);

      targetPanel.classList.add("active");

      targetPanel.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("in");
      });
    });
  });
}

/* PROJECTS */
function initProjects() {
  const grid = document.getElementById("projGrid");
  const modal = document.getElementById("projModal");
  const modalContent = document.getElementById("modalContent");

  projects.forEach((project, index) => {
    const row = document.createElement("div");

    row.className = "proj-row reveal";
    row.dataset.index = index;

    row.innerHTML = `
      <div class="pn">${String(index + 1).padStart(2, "0")}</div>
      <div>
        <h4>${project.name}</h4>
        <div class="pdesc">${project.short}</div>
      </div>
      <div class="ptags">
        ${project.stack.map((item) => `<span>${item}</span>`).join("")}
      </div>
      <div class="parrow">
        <i class="fa-solid fa-arrow-right"></i>
      </div>
    `;

    grid.appendChild(row);
  });

  initProjectReveal();

  grid.addEventListener("click", (event) => {
    const row = event.target.closest(".proj-row");

    if (!row) return;

    const project = projects[row.dataset.index];

    modalContent.innerHTML = `
      <button class="modal-close" id="modalClose" aria-label="Close modal">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <h3>${project.name}</h3>
      <div class="modal-sub">${project.stack.join(" · ")}</div>

      <p>${project.short}</p>

      <h5>Challenge</h5>
      <p>${project.challenge}</p>

      <h5>Solution</h5>
      <p>${project.solution}</p>

      <h5>Key Features</h5>
      <ul>
        ${project.features.map((feature) => `<li>${feature}</li>`).join("")}
      </ul>

      <h5>Tech Stack</h5>
      <div class="modal-tags">
        ${project.stack.map((stack) => `<span>${stack}</span>`).join("")}
      </div>

      <div class="modal-actions">
        <a href="${project.github}" target="_blank" rel="noopener" class="btn btn-line">
          View Code
        </a>

        <a href="${project.demo}" class="btn btn-fill">
          Live Demo
        </a>
      </div>
    `;

    modal.classList.add("open");

    document.getElementById("modalClose").addEventListener("click", closeModal);
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove("open");
  }

  function initProjectReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
          }
        });
      },
      { threshold: 0.12 },
    );

    grid.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });
  }
}

/* BACK TO TOP */
function initBackToTop() {
  const button = document.getElementById("toTop");

  window.addEventListener("scroll", () => {
    button.classList.toggle("show", window.scrollY > 500);
  });

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
/* LOCATION MAP */
function initLocationMap() {
  const locationTrigger = document.getElementById("locationTrigger");

  const locationModal = document.getElementById("locationModal");

  const locationClose = document.getElementById("locationClose");

  const locationBackdrop = document.querySelector(".location-backdrop");

  if (
    !locationTrigger ||
    !locationModal ||
    !locationClose ||
    !locationBackdrop
  ) {
    return;
  }

  function openLocation(event) {
    event.preventDefault();

    locationModal.classList.add("active");

    document.body.style.overflow = "hidden";
  }

  function closeLocation() {
    locationModal.classList.remove("active");

    document.body.style.overflow = "";
  }

  locationTrigger.addEventListener("click", openLocation);

  locationClose.addEventListener("click", closeLocation);

  locationBackdrop.addEventListener("click", closeLocation);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && locationModal.classList.contains("active")) {
      closeLocation();
    }
  });
}
