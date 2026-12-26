/**
 * ============================================================================
 * KEVIN MAO — PORTFOLIO APPLICATION (PURE JAVASCRIPT)
 * ============================================================================
 * Reads all content from `window.PORTFOLIO_DATA` (defined in data/portfolio-data.js)
 * and renders the page cleanly without any frameworks or build tools.
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA not found. Ensure data/portfolio-data.js loads before js/app.js.");
    return;
  }

  // Application state
  let activeCategory = "all";
  let currentProjectIndex = 0;
  let currentPlateIndex = 0;
  let toastTimer = null;

  // DOM helpers
  const $ = (selector) => document.querySelector(selector);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // ==========================================================================
  // 1. RENDER PROFILE, HERO & NAVIGATION
  // ==========================================================================
  function renderProfile() {
    const { profile, contact, projects } = DATA;

    $("#brand-monogram").textContent = profile.monogram;
    $("#brand-name").textContent = profile.fullName;
    $("#hero-availability").textContent = profile.availability;
    $("#hero-headline").textContent = profile.heroHeadline;
    $("#hero-school").textContent = `${profile.role} · ${profile.school}`;
    $("#hero-intro").textContent = profile.heroIntro;
    $("#hero-location").textContent = profile.location;
    const countEl = $("#hero-project-count");
    if (countEl) {
      countEl.textContent = `${String(projects.length).padStart(2, "0")} Selected Works`;
    }

    const heroImg = $("#hero-image");
    heroImg.src = profile.studioPhoto;
    heroImg.alt = profile.studioPhotoCaption;
    $("#hero-image-caption").textContent = profile.studioPhotoCaption;

    const portrait = $("#about-portrait");
    portrait.src = profile.portraitPhoto;
    portrait.alt = `Portrait of ${profile.fullName}`;
    $("#about-name").textContent = profile.fullName;
    $("#about-languages").textContent = profile.languages.join(" · ");

    // PDF links
    const resumeLinks = ["#nav-resume-link", "#about-resume-pdf", "#contact-resume-pdf"];
    resumeLinks.forEach((id) => {
      const link = $(id);
      if (link) link.href = encodeURI(profile.resumePdf);
    });

    const portfolioLinks = ["#hero-portfolio-pdf", "#about-portfolio-pdf", "#contact-portfolio-pdf"];
    portfolioLinks.forEach((id) => {
      const link = $(id);
      if (link) link.href = encodeURI(profile.portfolioPdf);
    });

    // Bio paragraphs
    const bioContainer = $("#bio-paragraphs");
    bioContainer.innerHTML = "";
    profile.bio.forEach((paragraph) => {
      bioContainer.appendChild(el("p", "", paragraph));
    });

    // Contact details
    const emailLink = $("#contact-email-link");
    emailLink.textContent = contact.email;
    emailLink.href = `mailto:${contact.email}`;

    const phoneLink = $("#contact-phone-link");
    phoneLink.textContent = contact.phone;
    phoneLink.href = `tel:${contact.phone.replace(/[^+\d]/g, "")}`;

    $("#contact-address").textContent = contact.address;

    // Optional social links (auto-hidden if empty in portfolio-data.js)
    const socialEntries = [
      { label: "LinkedIn ↗", url: contact.linkedin },
      { label: "Instagram ↗", url: contact.instagram },
      { label: "GitHub ↗", url: contact.github }
    ].filter((item) => item.url && item.url.trim().length > 0);

    if (socialEntries.length > 0) {
      const socialRow = $("#social-links-row");
      const socialBox = $("#social-links");
      socialRow.hidden = false;
      socialBox.innerHTML = "";
      socialEntries.forEach((item) => {
        const a = el("a", "contact-link", item.label);
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        socialBox.appendChild(a);
      });
    }

    $("#footer-coords").textContent = profile.coordinates;
    $("#footer-year").textContent = String(new Date().getFullYear());
  }

  // ==========================================================================
  // 2. RENDER PROJECT FILTERS & SELECTED WORKS GRID
  // ==========================================================================
  function renderFilters() {
    const container = $("#project-filters");
    container.innerHTML = "";

    DATA.categories.forEach((cat) => {
      const count =
        cat.id === "all"
          ? DATA.projects.length
          : DATA.projects.filter((p) => p.category === cat.id).length;

      const btn = el("button", "filter-btn", `${cat.label} (${count})`);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(cat.id === activeCategory));
      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        renderFilters();
        renderProjects();
      });
      container.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.innerHTML = "";

    const filtered =
      activeCategory === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === activeCategory);

    filtered.forEach((project) => {
      const article = el("article", "project-card reveal-item");

      const trigger = el("button", "project-card-trigger");
      trigger.type = "button";
      trigger.setAttribute("aria-label", `Inspect project ${project.number}: ${project.title}`);
      trigger.addEventListener("click", () => openProjectById(project.id));

      const media = el("div", "project-media");
      const img = document.createElement("img");
      img.src = project.coverImage;
      img.alt = `${project.title} — ${project.subtitle}`;
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);
      media.appendChild(el("span", "project-plate-badge", `PLATE ${project.number}`));

      const info = el("div", "project-info");
      const metaRow = el("div", "project-meta-row");
      metaRow.appendChild(el("span", "mono-meta", project.categoryLabel));
      metaRow.appendChild(el("span", "mono-meta", project.year));

      const title = el("h3", "project-title", project.title);
      const subtitle = el("p", "project-subtitle", project.subtitle);

      const footerRow = el("div", "project-footer-row");
      footerRow.appendChild(el("span", "", `${project.plates.length} Plates · ${project.location}`));
      footerRow.appendChild(el("span", "project-cta", "View Project →"));

      info.append(metaRow, title, subtitle, footerRow);
      trigger.append(media, info);
      article.appendChild(trigger);
      grid.appendChild(article);
    });

    initScrollRevealFallback();
  }

  // ==========================================================================
  // 3. RENDER PROFESSIONAL EXPERIENCE, EDUCATION, HONORS & SKILLS
  // ==========================================================================
  function renderExperience() {
    const list = $("#experience-list");
    list.innerHTML = "";

    DATA.experience.forEach((item) => {
      const card = el("article", "experience-item reveal-item");

      const left = el("div", "exp-meta");
      left.appendChild(el("span", "mono-meta exp-period", item.period));
      left.appendChild(el("h3", "exp-firm", item.firm));
      left.appendChild(el("p", "exp-role", `${item.role} · ${item.location}`));

      const right = el("div", "exp-projects-grid");
      item.projects.forEach((proj) => {
        const projEl = el("div", "exp-project");
        projEl.appendChild(el("h4", "", proj.name));
        projEl.appendChild(el("span", "exp-city", proj.city));
        projEl.appendChild(el("p", "", proj.tasks));
        right.appendChild(projEl);
      });

      card.append(left, right);
      list.appendChild(card);
    });
  }

  function renderCV() {
    // Education
    const eduList = $("#education-list");
    eduList.innerHTML = "";
    DATA.education.forEach((edu) => {
      const entry = el("div", "cv-entry");
      entry.appendChild(el("span", "mono-meta", edu.period));
      entry.appendChild(el("h4", "", edu.degree));
      entry.appendChild(el("p", "", `${edu.institution} — ${edu.faculty}`));
      entry.appendChild(el("p", "", edu.details));
      eduList.appendChild(entry);
    });

    // Honors & Competitions
    const honorsList = $("#honors-list");
    honorsList.innerHTML = "";
    DATA.honors.forEach((honor) => {
      const entry = el("div", "cv-entry");
      entry.appendChild(el("span", "mono-meta", honor.year));
      entry.appendChild(el("h4", "", honor.title));
      entry.appendChild(el("p", "", honor.detail));
      honorsList.appendChild(entry);
    });

    // Skills
    const digitalList = $("#skills-digital");
    digitalList.innerHTML = "";
    DATA.skills.digital.forEach((skill) => digitalList.appendChild(el("li", "", skill)));

    const fabList = $("#skills-fabrication");
    fabList.innerHTML = "";
    DATA.skills.fabrication.forEach((skill) => fabList.appendChild(el("li", "", skill)));
  }

  // ==========================================================================
  // 4. PROJECT MONOGRAPH MODAL & FULLSCREEN PLATE LIGHTBOX
  // ==========================================================================
  const projectDialog = $("#project-dialog");
  const plateLightbox = $("#plate-lightbox");

  function openProjectById(projectId) {
    const index = DATA.projects.findIndex((p) => p.id === projectId);
    if (index === -1) return;
    currentProjectIndex = index;
    populateProjectDialog(DATA.projects[index]);

    if (!projectDialog.open) {
      projectDialog.showModal();
    }
    $("#dialog-body").scrollTop = 0;

    // Update URL hash so Kevin can share direct links to specific projects
    if (history.replaceState) {
      history.replaceState(null, "", `#project=${projectId}`);
    }
  }

  function populateProjectDialog(project) {
    $("#dialog-project-number").textContent = `${project.number} / ${String(DATA.projects.length).padStart(2, "0")}`;
    $("#dialog-project-category").textContent = project.categoryLabel;
    $("#dialog-project-title").textContent = project.title;
    $("#dialog-project-subtitle").textContent = project.subtitle;

    // Metadata grid
    const metaGrid = $("#dialog-meta-grid");
    metaGrid.innerHTML = "";
    const metaItems = [
      ["Term", project.year],
      ["Studio / Course", project.studio],
      ["Instructor", project.instructor],
      ["Duration", project.duration],
      ["Site / Location", project.location],
      ["Team", project.collaborators],
      ["Tools & Methods", project.tools]
    ];
    metaItems.forEach(([label, value]) => {
      if (!value) return;
      const box = document.createElement("div");
      box.appendChild(el("dt", "", label));
      box.appendChild(el("dd", "", value));
      metaGrid.appendChild(box);
    });

    // Narrative
    const narrative = $("#dialog-narrative");
    narrative.innerHTML = "";
    project.description.forEach((para) => {
      narrative.appendChild(el("p", "", para));
    });

    // Plates
    const platesBox = $("#dialog-plates");
    platesBox.innerHTML = "";
    project.plates.forEach((plate, plateIdx) => {
      const fig = el("figure", "plate-figure");
      const btn = el("button", "plate-trigger");
      btn.type = "button";
      btn.setAttribute("aria-label", `Inspect full size: ${plate.caption}`);
      btn.addEventListener("click", () => openPlateLightbox(plateIdx));

      const img = document.createElement("img");
      img.src = plate.image;
      img.alt = plate.caption;
      img.loading = plateIdx === 0 ? "eager" : "lazy";
      btn.appendChild(img);

      const caption = el("figcaption", "");
      caption.appendChild(el("span", "mono-meta", plate.caption));
      caption.appendChild(el("span", "mono-meta", `Fig. ${project.number}.${plateIdx + 1}`));

      fig.append(btn, caption);
      platesBox.appendChild(fig);
    });
  }

  function stepProject(delta) {
    const total = DATA.projects.length;
    currentProjectIndex = (currentProjectIndex + delta + total) % total;
    const nextProject = DATA.projects[currentProjectIndex];
    populateProjectDialog(nextProject);
    $("#dialog-body").scrollTop = 0;
    if (history.replaceState) {
      history.replaceState(null, "", `#project=${nextProject.id}`);
    }
  }

  function openPlateLightbox(plateIndex) {
    const project = DATA.projects[currentProjectIndex];
    if (!project || !project.plates[plateIndex]) return;
    currentPlateIndex = plateIndex;
    renderLightboxPlate();
    if (!plateLightbox.open) {
      plateLightbox.showModal();
    }
  }

  function renderLightboxPlate() {
    const project = DATA.projects[currentProjectIndex];
    const plate = project.plates[currentPlateIndex];
    const img = $("#lightbox-img");
    img.src = plate.image;
    img.alt = plate.caption;
    $("#lightbox-caption").textContent =
      `${project.number} · ${project.title} — ${plate.caption} (${currentPlateIndex + 1}/${project.plates.length})`;
  }

  function stepPlate(delta) {
    const project = DATA.projects[currentProjectIndex];
    const total = project.plates.length;
    currentPlateIndex = (currentPlateIndex + delta + total) % total;
    renderLightboxPlate();
  }

  // ==========================================================================
  // 5. INTERACTIONS, FALLBACKS & UTILITIES
  // ==========================================================================
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function setupInteractions() {
    // Dialog navigation buttons
    $("#dialog-prev-btn").addEventListener("click", () => stepProject(-1));
    $("#dialog-next-btn").addEventListener("click", () => stepProject(1));
    $("#lightbox-prev-btn").addEventListener("click", () => stepPlate(-1));
    $("#lightbox-next-btn").addEventListener("click", () => stepPlate(1));

    // Clear returnValue & URL hash when project dialog closes
    projectDialog.addEventListener("close", () => {
      projectDialog.returnValue = "";
      if (location.hash.startsWith("#project=") && history.replaceState) {
        history.replaceState(null, "", "#works");
      }
    });

    plateLightbox.addEventListener("close", () => {
      plateLightbox.returnValue = "";
    });

    // Keyboard arrow navigation inside open dialogs
    document.addEventListener("keydown", (e) => {
      if (plateLightbox.open) {
        if (e.key === "ArrowLeft") stepPlate(-1);
        if (e.key === "ArrowRight") stepPlate(1);
      } else if (projectDialog.open) {
        if (e.key === "ArrowLeft") stepProject(-1);
        if (e.key === "ArrowRight") stepProject(1);
      }
    });

    // Light-dismiss fallback for browsers without native <dialog closedby="any"> (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", (e) => {
          pressedOutside = isOutside(e, dialog);
        });
        dialog.addEventListener("pointerup", (e) => {
          if (pressedOutside && isOutside(e, dialog)) dialog.close();
        });
      });
    }

    // Copy email button
    $("#copy-email-btn").addEventListener("click", async () => {
      const email = DATA.contact.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    // Mobile navigation drawer toggle
    const menuToggle = $("#menu-toggle");
    const primaryNav = $("#primary-nav");
    menuToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Support direct links like index.html#project=the-berg
    if (location.hash.startsWith("#project=")) {
      const targetId = location.hash.replace("#project=", "");
      openProjectById(targetId);
    }
  }

  // Scroll-driven reveal fallback for browsers without CSS view() timelines
  function initScrollRevealFallback() {
    const supportsNative =
      window.CSS && CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

    if (supportsNative || !prefersMotion) return;

    const items = document.querySelectorAll(".reveal-item:not(.reveal-fallback)");
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((item) => {
      item.classList.add("reveal-fallback");
      observer.observe(item);
    });
  }

  // Initialize website
  renderProfile();
  renderFilters();
  renderProjects();
  renderExperience();
  renderCV();
  setupInteractions();
  initScrollRevealFallback();
})();
