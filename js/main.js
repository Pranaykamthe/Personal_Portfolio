document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initHeaderAndProgress();
  initMobileMenu();
  initRoleRotator();
  initAvatarFallback();
  initSpotlightCards();
  initScrollReveal();
  initProjectFilters();
  renderProjects("all");
  initProjectModal();
  initCopyEmail();
  initContactForm();
  updateFooterYear();
});

/* =========================================
   1. Helpers & Safe URL Validation
   ========================================= */
function isValidHttpUrl(url) {
  if (typeof url !== "string") return false;
  return /^https?:\/\//i.test(url.trim());
}

function createPlaceholderMedia(label, techSummary) {
  const box = document.createElement("div");
  box.className = "project-placeholder";

  const heading = document.createElement("div");
  heading.className = "ph-mono";
  heading.textContent = label || "<Project />";

  const sub = document.createElement("span");
  sub.textContent = techSummary || "HTML5 · CSS3 · JavaScript";

  box.append(heading, sub);
  return box;
}

function createExternalLink(label, url) {
  const link = document.createElement("a");
  link.href = url.trim();
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = `${label} ↗`;
  return link;
}

/* =========================================
   2. Theme Toggle (Dark Default + localStorage)
   ========================================= */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (!toggleBtn) return;

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  };

  let saved = null;
  try {
    saved = localStorage.getItem("portfolio-theme");
  } catch {
    saved = null;
  }

  applyTheme(saved === "light" || saved === "dark" ? saved : "dark");

  toggleBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore restricted storage errors
    }
  });
}

/* =========================================
   3. Header Scroll Shadow, Progress Bar & Scroll-Spy
   ========================================= */
function initHeaderAndProgress() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[data-nav]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 16);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    let activeId = "";
    const offset = scrollTop + 160;
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === activeId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* =========================================
   4. Mobile Navigation Menu
   ========================================= */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    menu.classList.toggle("open", isOpen);
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  };

  toggle.addEventListener("click", () => {
    setOpen(!menu.classList.contains("open"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (
      menu.classList.contains("open") &&
      !menu.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && menu.classList.contains("open")) {
      setOpen(false);
    }
  });
}

/* =========================================
   5. Hero Role Typewriter
   ========================================= */
function initRoleRotator() {
  const target = document.getElementById("typed-role");
  if (!target) return;

  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const roles = [
    "Full-Stack Web Developer",
    "MCA Data Science Graduate",
    "AI & Cloud Enthusiast",
    "Problem Solver & Builder"
  ];

  if (prefersReduced) {
    target.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  const tick = () => {
    const word = roles[roleIndex];

    if (deleting) {
      charIndex -= 1;
      target.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 42);
    } else {
      charIndex += 1;
      target.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 70);
    }
  };

  setTimeout(tick, 1800);
}

/* =========================================
   6. Avatar Fallback
   ========================================= */
function initAvatarFallback() {
  const img = document.getElementById("avatar-img");
  if (!img) return;
  const ring = img.closest(".avatar-ring");

  const showFallback = () => ring?.classList.add("img-error");

  img.addEventListener("error", showFallback);
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

/* =========================================
   7. Spotlight Mouse Glow on Cards
   ========================================= */
function initSpotlightCards() {
  document.addEventListener(
    "pointermove",
    (event) => {
      const card = event.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    },
    { passive: true }
  );
}

/* =========================================
   8. Scroll Reveal Animations
   ========================================= */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* =========================================
   9. Dynamic Project Cards & Filtering
   ========================================= */
function initProjectFilters() {
  const filterBar = document.getElementById("project-filters");
  if (!filterBar) return;

  const buttons = Array.from(filterBar.querySelectorAll(".filter-btn"));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof projects === "undefined" || !Array.isArray(projects)) return;

  grid.innerHTML = "";
  const list =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  if (list.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-subtitle";
    empty.textContent = "No projects in this category yet.";
    grid.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();

  list.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card glass-card spotlight-card";

    // Media wrapper with graceful fallback
    const media = document.createElement("div");
    media.className = "project-media";
    const techSummary = Array.isArray(project.tech)
      ? project.tech.slice(0, 3).join(" · ")
      : "";

    if (project.image && project.image.trim()) {
      const img = document.createElement("img");
      img.className = "project-card-img";
      img.src = project.image.trim();
      img.alt = `${project.title} screenshot`;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        media.innerHTML = "";
        media.appendChild(createPlaceholderMedia(project.placeholderTag || project.title, techSummary));
      });
      media.appendChild(img);
    } else {
      media.appendChild(createPlaceholderMedia(project.placeholderTag || project.title, techSummary));
    }
    card.appendChild(media);

    // Body
    const body = document.createElement("div");
    body.className = "project-card-body";

    if (project.categoryLabel) {
      const cat = document.createElement("span");
      cat.className = "card-category mono";
      cat.textContent = project.categoryLabel;
      body.appendChild(cat);
    }

    const title = document.createElement("h3");
    title.className = "project-card-title";
    title.textContent = project.title;
    body.appendChild(title);

    const desc = document.createElement("p");
    desc.className = "project-card-description";
    desc.textContent = project.description;
    body.appendChild(desc);

    if (Array.isArray(project.tech) && project.tech.length > 0) {
      const techList = document.createElement("ul");
      techList.className = "project-tech";
      project.tech.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        techList.appendChild(li);
      });
      body.appendChild(techList);
    }

    // Actions row
    const actions = document.createElement("div");
    actions.className = "project-actions";

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "details-btn";
    detailsBtn.textContent = "Details";
    detailsBtn.addEventListener("click", () => openProjectModal(project));
    actions.appendChild(detailsBtn);

    const links = document.createElement("div");
    links.className = "project-links";
    if (isValidHttpUrl(project.liveUrl)) {
      links.appendChild(createExternalLink("Live", project.liveUrl));
    }
    if (isValidHttpUrl(project.repoUrl)) {
      links.appendChild(createExternalLink("Code", project.repoUrl));
    }
    if (links.hasChildNodes()) {
      actions.appendChild(links);
    }

    body.appendChild(actions);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

/* =========================================
   10. Project Details Modal
   ========================================= */
let lastFocusedElement = null;

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const backdrop = document.getElementById("modal-backdrop");
  if (!modal) return;

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
  };

  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      close();
    }
  });
}

function openProjectModal(project) {
  const modal = document.getElementById("project-modal");
  const media = document.getElementById("modal-media");
  const cat = document.getElementById("modal-category");
  const title = document.getElementById("modal-title");
  const desc = document.getElementById("modal-description");
  const highlights = document.getElementById("modal-highlights");
  const tech = document.getElementById("modal-tech");
  const links = document.getElementById("modal-links");
  if (!modal) return;

  lastFocusedElement = document.activeElement;

  media.innerHTML = "";
  const techSummary = Array.isArray(project.tech)
    ? project.tech.slice(0, 3).join(" · ")
    : "";

  if (project.image && project.image.trim()) {
    const img = document.createElement("img");
    img.src = project.image.trim();
    img.alt = `${project.title} preview`;
    img.addEventListener("error", () => {
      media.innerHTML = "";
      media.appendChild(createPlaceholderMedia(project.placeholderTag || project.title, techSummary));
    });
    media.appendChild(img);
  } else {
    media.appendChild(createPlaceholderMedia(project.placeholderTag || project.title, techSummary));
  }

  cat.textContent = project.categoryLabel || "Project";
  title.textContent = project.title;
  desc.textContent = project.description;

  highlights.innerHTML = "";
  const items =
    Array.isArray(project.highlights) && project.highlights.length > 0
      ? project.highlights
      : [project.description];
  items.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    highlights.appendChild(li);
  });

  tech.innerHTML = "";
  if (Array.isArray(project.tech)) {
    project.tech.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      tech.appendChild(li);
    });
  }

  links.innerHTML = "";
  if (isValidHttpUrl(project.liveUrl)) {
    links.appendChild(createExternalLink("Live Demo", project.liveUrl));
  }
  if (isValidHttpUrl(project.repoUrl)) {
    links.appendChild(createExternalLink("Source Code", project.repoUrl));
  }
  links.style.display = links.hasChildNodes() ? "flex" : "none";

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close")?.focus();
}

/* =========================================
   11. Copy Email & Toast Notification
   ========================================= */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function initCopyEmail() {
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard!");
      } catch {
        const helper = document.createElement("textarea");
        helper.value = email;
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
        showToast("Email copied to clipboard!");
      }
    });
  });
}

/* =========================================
   12. Contact Form Validation & Submission
   ========================================= */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const nameInput = form.querySelector("#name");
  const emailInput = form.querySelector("#email");
  const messageInput = form.querySelector("#message");
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalLabel = submitBtn?.innerHTML || "Send Message";

  const setStatus = (msg, type = "") => {
    statusEl.className = "form-status";
    if (type) statusEl.classList.add(type);
    statusEl.textContent = msg;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const message = messageInput?.value.trim() || "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setStatus("Please enter your name.", "error");
      nameInput?.focus();
      return;
    }

    if (!email || !emailPattern.test(email)) {
      setStatus("Please enter a valid email address.", "error");
      emailInput?.focus();
      return;
    }

    if (!message) {
      setStatus("Please enter a message before sending.", "error");
      messageInput?.focus();
      return;
    }

    const endpoint = (form.getAttribute("action") || "").trim();

    if (!endpoint) {
      setStatus(
        "Validated (demo mode — attach a Formspree/Web3Forms action URL or email pranaykamthe512@gmail.com directly).",
        "success"
      );
      showToast("Message validated (demo mode)");
      form.reset();
      return;
    }

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      setStatus("Sending your message...");

      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      setStatus("Message sent successfully! Thanks for reaching out.", "success");
      showToast("Message sent!");
      form.reset();
    } catch {
      setStatus(
        "Could not send right now. Please email pranaykamthe512@gmail.com directly.",
        "error"
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalLabel;
      }
    }
  });
}

/* =========================================
   13. Footer Year
   ========================================= */
function updateFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}