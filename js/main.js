document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initAvatarFallback();
  initTypingEffect();
  initMobileMenu();
  initScrollEffects();
  initSpotlightCards();
  renderProjects("all");
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initRevealObserver();
  updateFooterYear();
});

let activeFilter = "all";
let lastFocusedEl = null;

/* =========================================
   1. Light / Dark Theme Toggle (Dark Default)
   ========================================= */
function readSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Ignore storage issues in restricted browsers
  }
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (!btn) return;

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", theme);
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  };

  const saved = readSavedTheme();
  applyTheme(saved === "light" || saved === "dark" ? saved : "dark");

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });
}

/* =========================================
   2. Avatar Fallback (PK Monogram if Missing)
   ========================================= */
function initAvatarFallback() {
  const wrap = document.querySelector(".avatar-wrap");
  const img = wrap?.querySelector(".avatar-img");
  if (!wrap || !img) return;

  const showFallback = () => wrap.classList.add("show-fallback");

  img.addEventListener("error", showFallback);
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

/* =========================================
   3. Rotating Role Typing Effect
   ========================================= */
function initTypingEffect() {
  const el = document.getElementById("typed-role");
  if (!el) return;

  const roles = [
    "Full-Stack Web Developer",
    "MCA Data Science Graduate",
    "Python & AI Builder",
    "Cloud-Certified Engineer"
  ];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = roles[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let isDeleting = false;

  const tick = () => {
    const current = roles[roleIdx];

    if (isDeleting) {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
    } else {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
    }

    let delay = isDeleting ? 38 : 72;

    if (!isDeleting && charIdx === current.length) {
      delay = 1900;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 360;
    }

    setTimeout(tick, delay);
  };

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2000);
}

/* =========================================
   4. Mobile Menu Toggle
   ========================================= */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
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
   5. Scroll Progress, Header Shadow & Scroll-Spy
   ========================================= */
function initScrollEffects() {
  const progress = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (progress && docHeight > 0) {
      progress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    if (header) {
      header.classList.toggle("scrolled", scrollTop > 24);
    }

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        currentId = sec.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.slice(1);
      link.classList.toggle("active", target === currentId);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* =========================================
   6. Cursor-Tracking Spotlight Glow
   ========================================= */
function initSpotlightCards() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
}

/* =========================================
   7. Dynamic Project Rendering & Filtering
   ========================================= */
function isValidHttpUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim());
}

function createArtPlaceholder(project) {
  const art = document.createElement("div");
  art.className = "project-art";

  const mono = document.createElement("span");
  mono.className = "project-art-mono";
  mono.textContent = project.categoryLabel || "Project";

  const title = document.createElement("span");
  title.className = "project-art-title";
  title.textContent = project.title;

  art.append(mono, title);
  return art;
}

function createProjectMedia(project, includeBadge = true) {
  const wrap = document.createElement("div");
  wrap.className = includeBadge ? "project-media" : "";

  if (project.image && project.image.trim()) {
    const img = document.createElement("img");
    img.className = includeBadge ? "project-card-img" : "";
    img.src = project.image.trim();
    img.alt = `${project.title} preview`;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.replaceWith(createArtPlaceholder(project));
    });
    wrap.appendChild(img);
  } else {
    wrap.appendChild(createArtPlaceholder(project));
  }

  if (includeBadge && project.categoryLabel) {
    const badge = document.createElement("span");
    badge.className = "project-category-badge";
    badge.textContent = project.categoryLabel;
    wrap.appendChild(badge);
  }

  return wrap;
}

function createExternalLink(label, url) {
  const a = document.createElement("a");
  a.href = url.trim();
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = `${label} ↗`;
  return a;
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid || typeof projects === "undefined" || !Array.isArray(projects)) return;

  grid.innerHTML = "";

  const list =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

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
    card.className = "project-card bento-card spotlight-card";

    card.appendChild(createProjectMedia(project, true));

    const body = document.createElement("div");
    body.className = "project-card-body";

    const title = document.createElement("h3");
    title.className = "project-card-title";
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.className = "project-card-description";
    desc.textContent = project.description;

    body.append(title, desc);

    if (Array.isArray(project.tech) && project.tech.length > 0) {
      const techUl = document.createElement("ul");
      techUl.className = "tech-pills";
      project.tech.slice(0, 5).forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        techUl.appendChild(li);
      });
      body.appendChild(techUl);
    }

    const links = document.createElement("div");
    links.className = "project-links";

    if (isValidHttpUrl(project.liveUrl)) {
      links.appendChild(createExternalLink("Live Demo", project.liveUrl));
    }
    if (isValidHttpUrl(project.repoUrl)) {
      links.appendChild(createExternalLink("Code", project.repoUrl));
    }

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "project-link-btn secondary-action";
    detailsBtn.textContent = "Details →";
    detailsBtn.addEventListener("click", () => openProjectModal(project, detailsBtn));
    links.appendChild(detailsBtn);

    body.appendChild(links);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      if (filter === activeFilter) return;
      activeFilter = filter;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects(filter);
    });
  });
}

/* =========================================
   8. Project Details Modal
   ========================================= */
function openProjectModal(project, triggerEl) {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  lastFocusedEl = triggerEl || document.activeElement;

  const media = document.getElementById("modal-media");
  const category = document.getElementById("modal-category");
  const title = document.getElementById("modal-title");
  const description = document.getElementById("modal-description");
  const highlights = document.getElementById("modal-highlights");
  const tech = document.getElementById("modal-tech");
  const links = document.getElementById("modal-links");

  media.innerHTML = "";
  const mediaNode = createProjectMedia(project, false);
  while (mediaNode.firstChild) {
    media.appendChild(mediaNode.firstChild);
  }

  category.textContent = project.categoryLabel || "Project";
  title.textContent = project.title;
  description.textContent = project.description;

  highlights.innerHTML = "";
  (project.highlights || []).forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    highlights.appendChild(li);
  });

  tech.innerHTML = "";
  (project.tech || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    tech.appendChild(li);
  });

  links.innerHTML = "";
  if (isValidHttpUrl(project.liveUrl)) {
    links.appendChild(createExternalLink("Live Demo", project.liveUrl));
  }
  if (isValidHttpUrl(project.repoUrl)) {
    links.appendChild(createExternalLink("Source Code", project.repoUrl));
  }

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close")?.focus();
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocusedEl?.focus();
}

function initProjectModal() {
  document.getElementById("modal-close")?.addEventListener("click", closeProjectModal);
  document.getElementById("modal-backdrop")?.addEventListener("click", closeProjectModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectModal();
  });
}

/* =========================================
   9. One-Click Email Copy + Toast
   ========================================= */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;
  const email = "pranaykamthe512@gmail.com";

  btn.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast("Email copied to clipboard!");
    } catch {
      showToast("Email: " + email);
    }
  });
}

/* =========================================
   10. Contact Form Validation & Submission
   ========================================= */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const nameInput = form.querySelector("#name");
  const emailInput = form.querySelector("#email");
  const messageInput = form.querySelector("#message");
  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultHtml = submitBtn ? submitBtn.innerHTML : "Send Message";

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
        "Validation passed! Add a Formspree/Web3Forms action URL or email pranaykamthe512@gmail.com directly.",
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

      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!res.ok) throw new Error(`Status ${res.status}`);

      setStatus("Message sent! Thanks for reaching out.", "success");
      showToast("Message sent successfully");
      form.reset();
    } catch {
      setStatus(
        "Could not send right now. Please try again or email pranaykamthe512@gmail.com.",
        "error"
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultHtml;
      }
    }
  });
}

/* =========================================
   11. Scroll Reveal & Dynamic Footer Year
   ========================================= */
function initRevealObserver() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

function updateFooterYear() {
  const el = document.getElementById("current-year");
  if (el) el.textContent = String(new Date().getFullYear());
}