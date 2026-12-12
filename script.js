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
    category: "Mahir.dev",
    icon: "🎓",
    title: "Sertifikat Dasar Web Development",
    desc: "Sertifikasi penyelesaian kursus Dasar Web Development dari Mahir.dev Academy.",
    tech: ["Mahir.dev", "Web Development", "Certificate"],
    note: "Sertifikat resmi Mahir.dev Academy atas nama Ghozy Aslam untuk kompetensi Dasar Web Development.",
    certificate: "images/sertifikat.png"
  },
  {
    id: 3,
    category: "Web",
    icon: "📒",
    title: "Catatan Uang Jajan",
    desc: "Konsep aplikasi sederhana untuk mencatat pemasukan dan pengeluaran.",
    tech: ["JavaScript", "CSS"],
    note: "Melatih pengolahan array, state sederhana, dan penyimpanan data lokal."
  },
  {
    id: 4,
    category: "Bahasa Inggris",
    icon: "🎙️",
    title: "01. Introduction",
    desc: "Karya praktik berbicara bahasa Inggris yang bisa langsung diputar di halaman ini.",
    tech: ["Speaking", "English"],
    note: "Introduction.",
    media: {
      type: "drive",
      id: "https://drive.google.com/file/d/1rSJLGES0d4M4rdeRuZKGH2kvbJHNtFnO/view?usp=drive_link"
    }
  },
  {
    id: 5,
    category: "Bahasa Inggris",
    icon: "🕌",
    title: "02. Daily Activity in the Pesantren",
    desc: "Menceritakan rutinitas harian di pesantren menggunakan bahasa Inggris.",
    tech: ["Daily Routine", "Speaking", "English"],
    note: "Latihan mendeskripsikan jadwal dan aktivitas sehari-hari di pesantren secara runtut.",
    media: {
      type: "drive",
      id: ""
    }
  },
  {
    id: 6,
    category: "Bahasa Inggris",
    icon: "🎬",
    title: "03. Calling by WA",
    desc: "Dokumentasi karya video atau audio bahasa Inggris dari Google Drive.",
    tech: ["Conversation", "English"],
    note: "Latihan menyusun alur cerita dan mempresentasikannya dengan percaya diri.",
    media: {
      type: "drive",
      id: "https://drive.google.com/file/d/1bwktcVJzv4-AEYiLVa3MFE_RI07qxEYI/view?usp=drive_link"
    }
  },
  {
    id: 7,
    category: "Bahasa Inggris",
    icon: "🗣️",
    title: "04. Speaking English",
    desc: "Latihan pelafalan, kelancaran, dan ekspresi berbicara bahasa Inggris.",
    tech: ["Speaking", "Pronunciation", "English", "NOT FOUND"],
    note: "Kehilangan File.",
    media: {
      type: "drive",
      id: ""
    }
  },
  {
    id: 8,
    category: "Bahasa Inggris",
    icon: "📢",
    title: "05. Iklan (Group)",
    desc: "Projek iklan kelompok berbahasa Inggris dengan pesan promosi yang menarik.",
    tech: ["Group Project", "Advertising", "English"],
    note: "Kolaborasi tim untuk merancang naskah, konsep, dan penyampaian iklan dalam bahasa Inggris.",
    media: {
      type: "drive",
      id: "https://drive.google.com/file/d/1o6oqEpmsraAAMDyv-HnuTXST0H4Us2ko/view?usp=drive_link"
    }
  },
  {
    id: 9,
    category: "Bahasa Inggris",
    icon: "🖼️",
    title: "06. Poster",
    desc: "Karya desain poster berbahasa Inggris yang ringkas dan komunikatif.",
    tech: ["Poster", "Visual", "English"],
    note: "Latihan menyusun judul, poin informasi, dan tata letak visual yang jelas dalam bahasa Inggris.",
    media: {
      type: "drive",
      id: "https://drive.google.com/file/d/1JdFu7PndnvK7uh2Qw0uZG1Q-vNvp1NSf/view?usp=drive_link"
    }
  },
  {
    id: 10,
    category: "Bahasa Inggris",
    icon: "🎧",
    title: "07. Podcast",
    desc: "Sesi obrolan atau bahasan topik tertentu dalam format podcast bahasa Inggris.",
    tech: ["Podcast", "Audio", "English"],
    note: "Latihan berdiskusi, menjaga alur percakapan, dan menyampaikan gagasan secara santai.",
    media: {
      type: "drive",
      id: "https://drive.google.com/file/d/1GxCghn-XPfeo0NvUkSeigDpADUjobSSH/view?usp=drive_link"
    }
  },
  {
    id: 11,
    category: "Bahasa Inggris",
    icon: "🎭",
    title: "08. Role Play",
    desc: "Praktik bermain peran dalam situasi percakapan bahasa Inggris.",
    tech: ["Role Play", "Dialogue", "English"],
    note: "Latihan merespons dialog secara natural sesuai karakter dan konteks situasi.",
    media: {
      type: "drive",
      id: "https://drive.google.com/file/d/1Sdn_9zwDmrDk8_BGwe50CrATFGov8Q4-/view?usp=drive_link"
    }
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
  initPreloader();
  initFallingLeaves();
  initMobileNav();
  initTypingEffect();
  initTiltCard();
  initScrollEffects();
  initRevealObserver();
  initProjects();
  initModal();
});

/* ---------- 0. PRELOADER WITH LOGO.PNG (ZOOM TRANSITION) ---------- */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("loaderFill");
  const percentText = document.getElementById("loaderPercent");
  if (!preloader) return;

  document.body.classList.add("is-loading");

  let progress = 0;
  let pageLoaded = document.readyState === "complete";

  window.addEventListener("load", () => {
    pageLoaded = true;
  });

  const interval = setInterval(() => {
    if (!pageLoaded) {
      progress += Math.max(1, (88 - progress) * 0.12);
    } else {
      progress += 6;
    }

    const displayVal = Math.min(100, Math.round(progress));
    if (fill) fill.style.width = `${displayVal}%`;
    if (percentText) percentText.textContent = `${displayVal}%`;

    if (displayVal >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add("is-zooming");
        document.body.classList.remove("is-loading");
        setTimeout(() => {
          preloader.classList.add("is-hidden");
        }, 850);
      }, 240);
    }
  }, 35);
}

/* ---------- FALLING LEAVES EFFECT (COKLAT SUSU PALETTE) ---------- */
function initFallingLeaves() {
  const canvas = document.getElementById("fallingLeavesCanvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const LIGHT_PALETTE = [
    "rgba(139, 90, 54, 0.55)",
    "rgba(182, 134, 92, 0.60)",
    "rgba(210, 164, 120, 0.65)",
    "rgba(164, 113, 72, 0.52)",
    "rgba(198, 151, 108, 0.58)"
  ];

  const DARK_PALETTE = [
    "rgba(212, 163, 115, 0.42)",
    "rgba(230, 194, 159, 0.36)",
    "rgba(185, 133, 87, 0.45)",
    "rgba(156, 106, 66, 0.44)",
    "rgba(237, 210, 180, 0.32)"
  ];

  let width = 0;
  let height = 0;
  let leaves = [];
  let windTime = 0;

  const getPalette = () =>
    document.documentElement.dataset.theme === "dark" ? DARK_PALETTE : LIGHT_PALETTE;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const createLeaf = (randomY = false) => {
    const palette = getPalette();
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -24 - Math.random() * 60,
      size: 7 + Math.random() * 9,
      speedY: 0.45 + Math.random() * 0.75,
      swayAmp: 0.5 + Math.random() * 1.1,
      swaySpeed: 0.012 + Math.random() * 0.018,
      swayOffset: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.028,
      flipSpeed: 0.02 + Math.random() * 0.025,
      flipOffset: Math.random() * Math.PI * 2,
      colorIndex: Math.floor(Math.random() * palette.length)
    };
  };

  const setupLeaves = () => {
    const count = width < 680 ? 14 : 24;
    leaves = Array.from({ length: count }, () => createLeaf(true));
  };

  const drawLeafShape = (leaf, color) => {
    const scaleX = Math.cos(leaf.flipOffset);
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(leaf.rotation);
    ctx.scale(scaleX === 0 ? 0.05 : scaleX, 1);

    const s = leaf.size;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.75, -s * 0.45, s * 0.75, s * 0.45, 0, s);
    ctx.bezierCurveTo(-s * 0.75, s * 0.45, -s * 0.75, -s * 0.45, 0, -s);
    ctx.closePath();

    ctx.fillStyle = color;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -s * 0.75);
    ctx.lineTo(0, s * 0.85);
    ctx.strokeStyle = "rgba(255, 250, 243, 0.25)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
  };

  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    windTime += 0.008;
    const globalWind = Math.sin(windTime) * 0.28;
    const palette = getPalette();

    for (let i = 0; i < leaves.length; i++) {
      const leaf = leaves[i];
      leaf.y += leaf.speedY;
      leaf.swayOffset += leaf.swaySpeed;
      leaf.x += Math.sin(leaf.swayOffset) * leaf.swayAmp + globalWind;
      leaf.rotation += leaf.rotSpeed;
      leaf.flipOffset += leaf.flipSpeed;

      drawLeafShape(leaf, palette[leaf.colorIndex % palette.length]);

      if (leaf.y > height + 30 || leaf.x < -40 || leaf.x > width + 40) {
        leaves[i] = createLeaf(false);
      }
    }

    requestAnimationFrame(animate);
  };

  resize();
  setupLeaves();
  animate();

  window.addEventListener("resize", () => {
    resize();
    setupLeaves();
  });
}

/* ---------- HELPER: EXTRACT EMBED URL ---------- */
function getEmbedUrl(media) {
  if (!media || !media.id) return "";
  const raw = media.id.trim();

  if (media.type === "youtube") {
    let videoId = raw;
    const ytMatch = raw.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (ytMatch) videoId = ytMatch[1];
    return `https://www.youtube.com/embed/${videoId}?rel=0`;
  }

  if (media.type === "drive") {
    let fileId = raw;
    const driveMatch = raw.match(/(?:\/d\/|[?&]id=)([a-zA-Z0-9_-]+)/);
    if (driveMatch) fileId = driveMatch[1];
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }

  return "";
}

/* ---------- 1. THEME TOGGLE (COKLAT SUSU LIGHT / DARK + RADIAL SPREAD) ---------- */
function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const themeMeta = document.getElementById("theme-meta");
  const loaderLogo = document.getElementById("loaderLogoImg");

  const savedTheme = localStorage.getItem("ghozy-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  const syncLoaderLogo = (theme) => {
    if (!loaderLogo) return;
    const targetSrc = theme === "dark" ? "images/logo1.png" : "images/logo.png";
    const fallbackEl = loaderLogo.nextElementSibling;
    if (fallbackEl && fallbackEl.classList.contains("loader-logo-fallback")) {
      fallbackEl.style.display = "none";
    }
    loaderLogo.style.display = "block";
    if (loaderLogo.getAttribute("src") !== targetSrc) {
      loaderLogo.setAttribute("src", targetSrc);
    }
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    localStorage.setItem("ghozy-theme", theme);
    syncLoaderLogo(theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#18110c" : "#f7f0e6");
    }
  };

  applyTheme(initialTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", (event) => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    const rect = toggleBtn.getBoundingClientRect();

    const hasPointerCoords =
      typeof event.clientX === "number" &&
      typeof event.clientY === "number" &&
      (event.clientX !== 0 || event.clientY !== 0);

    const x = hasPointerCoords ? event.clientX : rect.left + rect.width / 2;
    const y = hasPointerCoords ? event.clientY : rect.top + rect.height / 2;

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-r", `${Math.ceil(maxRadius)}px`);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      applyTheme(nextTheme);
      return;
    }

    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => {
        applyTheme(nextTheme);
      });
      return;
    }

    // Fallback lingkaran menyebar untuk browser tanpa startViewTransition
    applyTheme(nextTheme);
    const overlay = document.createElement("div");
    overlay.className = "theme-spread-fallback";
    overlay.style.background = nextTheme === "dark" ? "#18110c" : "#f7f0e6";
    document.body.appendChild(overlay);

    overlay.addEventListener(
      "animationend",
      () => {
        overlay.remove();
      },
      { once: true }
    );
  });
}

/* ---------- 2. MOBILE NAVIGATION ---------- */
function initMobileNav() {
  const mobileBtn = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (!mobileBtn || !navLinks) return;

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
  if (!grid || !countLabel) return;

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
      const hasEmbedMedia = Boolean(getEmbedUrl(project.media));
      const actionText = hasEmbedMedia
        ? "Putar karya"
        : project.certificate
        ? "Lihat sertifikat"
        : "Lihat catatan";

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
            ${actionText} <span>↗</span>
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
  const modalCert = document.getElementById("modalCert");
  const modalPlayer = document.getElementById("modalPlayer");
  const modalNote = document.getElementById("modalNote");
  const modalTech = document.getElementById("modalTech");
  if (!backdrop || !closeBtn) return;

  const closeModal = () => {
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    if (modalCert) {
      modalCert.removeAttribute("src");
      modalCert.alt = "";
      modalCert.hidden = true;
    }
    if (modalPlayer) {
      modalPlayer.innerHTML = "";
      modalPlayer.hidden = true;
    }
  };

  openProjectModal = (project) => {
    modalIcon.textContent = project.icon;
    modalKicker.textContent = `CATATAN PROJEK / 0${project.id}`;
    modalTitle.textContent = project.title;
    modalNote.textContent = project.note;
    modalTech.innerHTML = project.tech.map((t) => `<span>${t}</span>`).join("");

    if (modalCert && project.certificate) {
      modalCert.src = project.certificate;
      modalCert.alt = `Sertifikat ${project.title}`;
      modalCert.hidden = false;
    } else if (modalCert) {
      modalCert.removeAttribute("src");
      modalCert.alt = "";
      modalCert.hidden = true;
    }

    const embedUrl = getEmbedUrl(project.media);
    if (modalPlayer && embedUrl) {
      modalPlayer.innerHTML = `
        <iframe
          src="${embedUrl}"
          title="${project.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy"
        ></iframe>
      `;
      modalPlayer.hidden = false;
    } else if (modalPlayer) {
      modalPlayer.innerHTML = "";
      modalPlayer.hidden = true;
    }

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
