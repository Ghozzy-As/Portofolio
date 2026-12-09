/* =========================================
   GHOZY ASLAM — PORTFOLIO INTERACTIONS
========================================= */

const PROJECTS = [
  {
    id: 1,
    category: "Web",
    icon: "🥗",
    title: "Web Pencari Resep",
    desc: "Eksperimen kecil untuk mencari dan menyimpan inspirasi resep.",
    tech: ["HTML", "JavaScript", "API"],
    note: "Belajar mengambil data dari API, memahami JSON, dan menampilkan hasil secara dinamis."
  },
  {
    id: 2,
    category: "Python",
    icon: "♟",
    title: "Game Catur Sederhana",
    desc: "Latihan logika dan koordinat melalui permainan papan sederhana.",
    tech: ["Python", "Pygame"],
    note: "Mengenal koordinat grid, kondisi, perulangan, dan dasar game loop."
  },
  {
    id: 3,
    category: "Web",
    icon: "📒",
    title: "Catatan Uang Jajan",
    desc: "Konsep aplikasi sederhana untuk mencatat pemasukan dan pengeluaran.",
    tech: ["JavaScript", "CSS"],
    note: "Melatih pengolahan array, state sederhana, dan penyimpanan data lokal."
  }
];

const TYPING_PHRASES = [
  "belajar web development.",
  "mencoba hal baru.",
  "menyusun ide jadi karya.",
  "bertumbuh sedikit demi sedikit."
];

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileNav();
  initTypingEffect();
  initTiltCard();
  initScrollEffects();
  initRevealObserver();
  initProjects();
  initModal();
});

/* ---------- 1. THEME TOGGLE (COKLAT SUSU LIGHT / DARK) ---------- */
function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const themeMeta = document.getElementById("theme-meta");

  const savedTheme = localStorage.getItem("ghozy-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    localStorage.setItem("ghozy-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#18110c" : "#f7f0e6");
    }
  };

  applyTheme(initialTheme);

  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

/* ---------- 2. MOBILE NAVIGATION ---------- */
function initMobileNav() {
  const mobileBtn = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");

  const closeMenu = () => {
    mobileBtn.classList.remove("open");
    navLinks.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
  };

  mobileBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileBtn.classList.toggle("open", isOpen);
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/* ---------- 3. TYPING EFFECT ---------- */
function initTypingEffect() {
  const target = document.getElementById("typedText");
  if (!target) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const tick = () => {
    const current = TYPING_PHRASES[phraseIndex];
    charIndex += isDeleting ? -1 : 1;
    target.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? 36 : 75;

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1600;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % TYPING_PHRASES.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  };

  setTimeout(tick, 450);
}

/* ---------- 4. INTERACTIVE 3D TILT CARD ---------- */
function initTiltCard() {
  const card = document.getElementById("tiltCard");
  if (!card || window.matchMedia("(pointer: coarse)").matches) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = ((y / rect.height) - 0.5) * -14;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
  });
}

/* ---------- 5. SCROLL PROGRESS, NAVBAR & ACTIVE LINKS ---------- */
function initScrollEffects() {
  const progressBar = document.getElementById("scrollProgress");
  const topbar = document.getElementById("topbar");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
    }

    if (topbar) {
      topbar.classList.toggle("scrolled", scrollTop > 20);
    }

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- 6. SCROLL REVEAL OBSERVER ---------- */
function initRevealObserver() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- 7. PROJECTS RENDER & FILTER ---------- */
let openProjectModal = () => {};

function initProjects() {
  const grid = document.getElementById("projectGrid");
  const countLabel = document.getElementById("projectCount");
  const filterButtons = document.querySelectorAll(".filter");

  const renderProjects = (category) => {
    const filtered = category === "Semua"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

    countLabel.textContent = `MENAMPILKAN ${filtered.length} PROJEK`;
    grid.innerHTML = "";

    filtered.forEach((project, idx) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.style.animationDelay = `${idx * 0.08}s`;

      const techTags = project.tech.map((t) => `<span>${t}</span>`).join("");

      card.innerHTML = `
        <div class="project-visual">
          <span class="project-symbol">${project.icon}</span>
          <span class="project-number">PROJECT / 0${project.id}</span>
          <span class="visual-orbit" aria-hidden="true"></span>
        </div>
        <div class="project-content">
          <div class="project-category">${project.category} • Eksperimen</div>
          <h3>${project.title}</h3>
          <p>${project.desc}</p>
          <div class="tech-list">${techTags}</div>
          <button class="text-link" type="button">
            Lihat catatan <span>↗</span>
          </button>
        </div>
      `;

      card.querySelector(".text-link").addEventListener("click", () => {
        openProjectModal(project);
      });

      grid.appendChild(card);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects("Semua");
}

/* ---------- 8. PROJECT MODAL ---------- */
function initModal() {
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalClose");
  const modalIcon = document.getElementById("modalIcon");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalNote = document.getElementById("modalNote");
  const modalTech = document.getElementById("modalTech");

  const closeModal = () => {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  };

  openProjectModal = (project) => {
    modalIcon.textContent = project.icon;
    modalKicker.textContent = `CATATAN PROJEK / 0${project.id}`;
    modalTitle.textContent = project.title;
    modalNote.textContent = project.note;
    modalTech.innerHTML = project.tech.map((t) => `<span>${t}</span>`).join("");

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  };

  closeBtn.addEventListener("click", closeModal);

  backdrop.addEventListener("mousedown", (e) => {
    if (e.target === backdrop) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) {
      closeModal();
    }
  });
}
