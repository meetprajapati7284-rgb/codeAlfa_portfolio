/* ============================================================
   Portfolio Interactive Logic
   CodeAlpha Frontend Development Internship (Task 3)
   ============================================================ */

(() => {
  "use strict";

  /* ----------------------------------------------------------
     CUSTOMIZE:
     1. Place your real resume PDF in this folder as "resume.pdf"
        and update RESUME_FILE_PATH to "resume.pdf".
     2. Add your real live demo or GitHub repo URLs inside
        PROJECTS_DATA if desired.
     ---------------------------------------------------------- */
  const RESUME_FILE_PATH = ""; // Example: "resume.pdf"

  const PROJECTS_DATA = {
    gallery: {
      type: "01 / Frontend UI",
      title: "Image Gallery",
      image: "assets/project-gallery.jpg",
      imageAlt: "Preview mockup of the Image Gallery web application",
      description:
        "A responsive photography and media gallery designed to display visual collections cleanly across mobile, tablet, and desktop screens with smooth filtering and hover feedback.",
      features: [
        "Responsive multi-column CSS Grid layout adapting smoothly to screen width",
        "Category filtering controls with clean active state transitions",
        "Interactive hover overlays and focused lightbox-style detail viewing",
        "Optimized spacing, semantic markup, and keyboard-accessible controls"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      hasCalculatorDemo: false
    },
    calculator: {
      type: "02 / Web App",
      title: "Calculator",
      image: "assets/project-calculator.jpg",
      imageAlt: "Preview mockup of the dark-mode Calculator web application",
      description:
        "A sleek dark-mode arithmetic calculator focused on clarity, fast input, and reliable edge-case handling. Click 'Try Live Calculator' below to test the working version built right into this portfolio.",
      features: [
        "Supports addition, subtraction, multiplication, division, percentage, and sign toggle",
        "Chained calculations with real-time expression preview and floating-point cleanup",
        "Full keyboard input support alongside tactile mouse and touch buttons",
        "Graceful handling for division by zero, repeated decimals, and backspace"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      hasCalculatorDemo: true
    },
    sms: {
      type: "03 / Full-Stack",
      title: "Student Management System",
      image: "assets/project-sms.jpg",
      imageAlt: "Preview mockup of the Student Management System interface",
      description:
        "A structured academic record-keeping web application designed around core CRUD (Create, Read, Update, Delete) operations, linking clean HTML/CSS forms with PHP server logic and a MySQL relational database.",
      features: [
        "Structured table layout to organize student records, IDs, programs, and statuses",
        "Server-side PHP form handling paired with relational MySQL queries",
        "Search and filtering workflow for quickly locating specific student entries",
        "Consistent dark interface engineered for scannability and low visual fatigue"
      ],
      tech: ["HTML", "CSS", "PHP", "MySQL"],
      hasCalculatorDemo: false
    }
  };

  /* -------------------- DOM REFERENCES -------------------- */
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const navToggle = document.getElementById("navToggle");
  const navLinksContainer = document.getElementById("navLinks");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const backToTopBtn = document.getElementById("backToTop");

  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  const projectModal = document.getElementById("projectModal");
  const projectModalImg = document.getElementById("projectModalImg");
  const projectModalType = document.getElementById("projectModalType");
  const projectModalTitle = document.getElementById("projectModalTitle");
  const projectModalDesc = document.getElementById("projectModalDesc");
  const projectModalFeatures = document.getElementById("projectModalFeatures");
  const projectModalTech = document.getElementById("projectModalTech");
  const modalCalcDemoBtn = document.getElementById("modalCalcDemoBtn");

  const resumeModal = document.getElementById("resumeModal");
  const downloadTemplateBtn = document.getElementById("downloadTemplateBtn");

  const calculatorModal = document.getElementById("calculatorModal");
  const calcExpressionEl = document.getElementById("calcExpression");
  const calcResultEl = document.getElementById("calcResult");
  const calcKeys = document.getElementById("calcKeys");

  const contactForm = document.getElementById("contactForm");
  const contactName = document.getElementById("contactName");
  const contactEmail = document.getElementById("contactEmail");
  const contactSubject = document.getElementById("contactSubject");
  const contactMessage = document.getElementById("contactMessage");
  const charCount = document.getElementById("charCount");
  const formSuccess = document.getElementById("formSuccess");
  const formSuccessText = document.getElementById("formSuccessText");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  let lastFocusedElement = null;

  /* -------------------- TOAST HELPER -------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  /* -------------------- HEADER & SCROLL PROGRESS -------------------- */
  function handleScroll() {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 24);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* -------------------- MOBILE NAVIGATION -------------------- */
  function closeMobileNav() {
    if (!navToggle || !navLinksContainer) return;
    navToggle.setAttribute("aria-expanded", "false");
    navLinksContainer.classList.remove("open");
  }

  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navLinksContainer.classList.toggle("open", !isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeMobileNav();
    });
  }

  /* -------------------- ACTIVE NAV SPY -------------------- */
  if ("IntersectionObserver" in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* -------------------- BACK TO TOP -------------------- */
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------- REVEAL & SKILL BARS -------------------- */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const level = entry.target.dataset.level || "0";
          const fill = entry.target.querySelector(".skill-fill");
          if (fill) {
            fill.style.width = `${level}%`;
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    skillCards.forEach((card) => skillObserver.observe(card));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    skillCards.forEach((card) => {
      const fill = card.querySelector(".skill-fill");
      if (fill) fill.style.width = `${card.dataset.level || 0}%`;
    });
  }

  /* -------------------- PROJECT FILTERING -------------------- */
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(/\s+/);
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* -------------------- MODAL MANAGEMENT -------------------- */
  function openModal(modal) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;

    const anyOpen = Array.from(document.querySelectorAll(".modal-backdrop")).some((m) => !m.hidden);
    if (!anyOpen) {
      document.body.classList.remove("modal-open");
    }

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalId = btn.getAttribute("data-close-modal");
      closeModal(document.getElementById(modalId));
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  /* -------------------- PROJECT DETAIL MODAL -------------------- */
  function openProjectDetail(projectKey) {
    const data = PROJECTS_DATA[projectKey];
    if (!data || !projectModal) return;

    projectModalImg.src = data.image;
    projectModalImg.alt = data.imageAlt;
    projectModalType.textContent = data.type;
    projectModalTitle.textContent = data.title;
    projectModalDesc.textContent = data.description;

    projectModalFeatures.innerHTML = "";
    data.features.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      projectModalFeatures.appendChild(li);
    });

    projectModalTech.innerHTML = "";
    data.tech.forEach((tag) => {
      const li = document.createElement("li");
      li.textContent = tag;
      projectModalTech.appendChild(li);
    });

    modalCalcDemoBtn.hidden = !data.hasCalculatorDemo;
    openModal(projectModal);
  }

  document.querySelectorAll(".js-open-project").forEach((btn) => {
    btn.addEventListener("click", () => openProjectDetail(btn.dataset.project));
  });

  document.querySelectorAll(".project-media[data-project]").forEach((media) => {
    media.addEventListener("click", () => openProjectDetail(media.dataset.project));
    media.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProjectDetail(media.dataset.project);
      }
    });
  });

  /* -------------------- RESUME DOWNLOAD -------------------- */
  function triggerResumeDownload() {
    closeMobileNav();

    if (RESUME_FILE_PATH.trim() !== "") {
      const link = document.createElement("a");
      link.href = RESUME_FILE_PATH;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast("Downloading resume...");
      return;
    }

    openModal(resumeModal);
  }

  document.querySelectorAll(".js-download-resume").forEach((btn) => {
    btn.addEventListener("click", triggerResumeDownload);
  });

  function downloadEditableTemplate() {
    const templateHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>[Your Name] — Resume Template</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #1a1a1a; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 4px; font-size: 28px; }
    .role { color: #555; margin: 0 0 8px; font-weight: 600; }
    .contact { font-size: 14px; color: #555; margin-bottom: 24px; }
    h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1.5px solid #222; padding-bottom: 4px; margin: 22px 0 10px; }
    ul { margin: 6px 0 0 18px; padding: 0; }
    li { margin-bottom: 5px; }
    .muted { color: #666; font-size: 14px; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>
  <h1>[Your Full Name]</h1>
  <p class="role">BCA Student &amp; Frontend Developer</p>
  <p class="contact">[City, State] &middot; [Your Email] &middot; [Phone Number] &middot; [GitHub URL] &middot; [LinkedIn URL]</p>

  <h2>Summary</h2>
  <p>[Write 2–3 sentences about your academic background, strengths in frontend development, and career goals.]</p>

  <h2>Education</h2>
  <p><strong>Bachelor of Computer Applications (BCA)</strong> &mdash; [College / University Name], [Year Range]</p>

  <h2>Technical Skills</h2>
  <p>HTML, CSS, JavaScript, PHP, MySQL, Basic Excel</p>

  <h2>Experience</h2>
  <p><strong>Frontend Development Intern</strong> &mdash; CodeAlpha</p>
  <ul>
    <li>[Add key tasks completed during the internship.]</li>
  </ul>

  <h2>Projects</h2>
  <ul>
    <li><strong>Image Gallery</strong> (HTML, CSS, JavaScript) &mdash; Responsive image gallery with filtering and interactive viewing.</li>
    <li><strong>Calculator</strong> (HTML, CSS, JavaScript) &mdash; Arithmetic calculator with keyboard support and input validation.</li>
    <li><strong>Student Management System</strong> (HTML, CSS, PHP, MySQL) &mdash; CRUD-based academic record management application.</li>
  </ul>
  <p class="muted" style="margin-top: 28px;">Tip: Replace bracketed placeholders with your real details, then press Ctrl+P / Cmd+P and choose "Save as PDF".</p>
</body>
</html>`;

    const blob = new Blob([templateHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "resume-template.html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    closeModal(resumeModal);
    showToast("Editable resume template downloaded.");
  }

  if (downloadTemplateBtn) {
    downloadTemplateBtn.addEventListener("click", downloadEditableTemplate);
  }

  /* -------------------- LIVE CALCULATOR DEMO -------------------- */
  const calcState = {
    current: "0",
    previous: null,
    operator: null,
    overwrite: false,
    error: false
  };

  const OP_SYMBOLS = {
    "+": "+",
    "-": "−",
    "*": "×",
    "/": "÷"
  };

  function formatNumber(num) {
    if (!Number.isFinite(num)) return "Error";
    const cleaned = parseFloat(num.toPrecision(12));
    return String(cleaned);
  }

  function updateCalcDisplay() {
    if (!calcResultEl || !calcExpressionEl) return;
    calcResultEl.textContent = calcState.current;

    if (calcState.previous !== null && calcState.operator) {
      calcExpressionEl.textContent = `${calcState.previous} ${OP_SYMBOLS[calcState.operator]}`;
    } else {
      calcExpressionEl.innerHTML = "&nbsp;";
    }
  }

  function calcClear() {
    calcState.current = "0";
    calcState.previous = null;
    calcState.operator = null;
    calcState.overwrite = false;
    calcState.error = false;
    updateCalcDisplay();
  }

  function calcCompute(a, b, op) {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b === 0 ? NaN : a / b;
      default:
        return b;
    }
  }

  function calcAppendDigit(val) {
    if (calcState.error) calcClear();

    if (calcState.overwrite) {
      calcState.current = val === "." ? "0." : val;
      calcState.overwrite = false;
      updateCalcDisplay();
      return;
    }

    if (val === ".") {
      if (!calcState.current.includes(".")) {
        calcState.current += ".";
      }
      updateCalcDisplay();
      return;
    }

    if (calcState.current === "0") {
      calcState.current = val;
    } else if (calcState.current.length < 16) {
      calcState.current += val;
    }

    updateCalcDisplay();
  }

  function calcChooseOperator(op) {
    if (calcState.error) calcClear();

    if (calcState.previous !== null && calcState.operator && !calcState.overwrite) {
      const result = calcCompute(
        parseFloat(calcState.previous),
        parseFloat(calcState.current),
        calcState.operator
      );
      if (!Number.isFinite(result)) {
        calcState.current = "Cannot divide by 0";
        calcState.previous = null;
        calcState.operator = null;
        calcState.error = true;
        updateCalcDisplay();
        return;
      }
      const formatted = formatNumber(result);
      calcState.current = formatted;
      calcState.previous = formatted;
    } else {
      calcState.previous = calcState.current;
    }

    calcState.operator = op;
    calcState.overwrite = true;
    updateCalcDisplay();
  }

  function calcEquals() {
    if (calcState.error || calcState.previous === null || !calcState.operator) return;

    const expr = `${calcState.previous} ${OP_SYMBOLS[calcState.operator]} ${calcState.current} =`;
    const result = calcCompute(
      parseFloat(calcState.previous),
      parseFloat(calcState.current),
      calcState.operator
    );

    if (!Number.isFinite(result)) {
      calcState.current = "Cannot divide by 0";
      calcState.error = true;
    } else {
      calcState.current = formatNumber(result);
    }

    calcState.previous = null;
    calcState.operator = null;
    calcState.overwrite = true;

    if (calcResultEl && calcExpressionEl) {
      calcExpressionEl.textContent = expr;
      calcResultEl.textContent = calcState.current;
    }
  }

  function calcBackspace() {
    if (calcState.error || calcState.overwrite) {
      calcClear();
      return;
    }
    if (calcState.current.length <= 1 || (calcState.current.length === 2 && calcState.current.startsWith("-"))) {
      calcState.current = "0";
    } else {
      calcState.current = calcState.current.slice(0, -1);
    }
    updateCalcDisplay();
  }

  function calcPercent() {
    if (calcState.error) return;
    const val = parseFloat(calcState.current);
    if (!Number.isNaN(val)) {
      calcState.current = formatNumber(val / 100);
      calcState.overwrite = true;
      updateCalcDisplay();
    }
  }

  function calcToggleSign() {
    if (calcState.error || calcState.current === "0") return;
    calcState.current = calcState.current.startsWith("-")
      ? calcState.current.slice(1)
      : `-${calcState.current}`;
    updateCalcDisplay();
  }

  if (calcKeys) {
    calcKeys.addEventListener("click", (event) => {
      const btn = event.target.closest("button");
      if (!btn) return;

      const value = btn.dataset.value;
      const action = btn.dataset.action;

      if (value) {
        if (["+", "-", "*", "/"].includes(value)) {
          calcChooseOperator(value);
        } else {
          calcAppendDigit(value);
        }
      } else if (action) {
        if (action === "clear") calcClear();
        else if (action === "backspace") calcBackspace();
        else if (action === "percent") calcPercent();
        else if (action === "sign") calcToggleSign();
        else if (action === "equals") calcEquals();
      }
    });
  }

  document.querySelectorAll(".js-open-calculator").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (projectModal && !projectModal.hidden) {
        closeModal(projectModal);
      }
      openModal(calculatorModal);
    });
  });

  /* -------------------- GLOBAL KEYBOARD HANDLING -------------------- */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (calculatorModal && !calculatorModal.hidden) closeModal(calculatorModal);
      else if (projectModal && !projectModal.hidden) closeModal(projectModal);
      else if (resumeModal && !resumeModal.hidden) closeModal(resumeModal);
      else closeMobileNav();
      return;
    }

    if (calculatorModal && !calculatorModal.hidden) {
      if (/^[0-9.]$/.test(event.key)) {
        event.preventDefault();
        calcAppendDigit(event.key);
      } else if (["+", "-", "*", "/"].includes(event.key)) {
        event.preventDefault();
        calcChooseOperator(event.key);
      } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calcEquals();
      } else if (event.key === "Backspace") {
        event.preventDefault();
        calcBackspace();
      } else if (event.key === "%") {
        event.preventDefault();
        calcPercent();
      } else if (event.key.toLowerCase() === "c") {
        event.preventDefault();
        calcClear();
      }
    }
  });

  /* -------------------- CONTACT FORM VALIDATION -------------------- */
  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
    return !message;
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  if (contactMessage && charCount) {
    contactMessage.addEventListener("input", () => {
      charCount.textContent = `${contactMessage.value.length} / 500`;
      if (contactMessage.value.trim().length >= 10) {
        setFieldError(contactMessage, "messageError", "");
      }
    });
  }

  if (contactForm) {
    [
      { input: contactName, errorId: "nameError", min: 2 },
      { input: contactSubject, errorId: "subjectError", min: 3 }
    ].forEach(({ input, errorId, min }) => {
      if (!input) return;
      input.addEventListener("input", () => {
        if (input.value.trim().length >= min) setFieldError(input, errorId, "");
      });
    });

    if (contactEmail) {
      contactEmail.addEventListener("input", () => {
        if (validateEmail(contactEmail.value.trim())) {
          setFieldError(contactEmail, "emailError", "");
        }
      });
    }

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formSuccess) formSuccess.hidden = true;

      const nameVal = contactName.value.trim();
      const emailVal = contactEmail.value.trim();
      const subjectVal = contactSubject.value.trim();
      const messageVal = contactMessage.value.trim();

      const isNameValid = setFieldError(
        contactName,
        "nameError",
        nameVal.length < 2 ? "Please enter your name (at least 2 characters)." : ""
      );

      const isEmailValid = setFieldError(
        contactEmail,
        "emailError",
        !validateEmail(emailVal) ? "Please enter a valid email address." : ""
      );

      const isSubjectValid = setFieldError(
        contactSubject,
        "subjectError",
        subjectVal.length < 3 ? "Please enter a short subject." : ""
      );

      const isMessageValid = setFieldError(
        contactMessage,
        "messageError",
        messageVal.length < 10 ? "Please write a message of at least 10 characters." : ""
      );

      if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
        const firstInvalid = contactForm.querySelector(".invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (formSuccess && formSuccessText) {
        formSuccessText.textContent = `Thanks, ${nameVal}! Your message passed validation. Connect a backend service (PHP, Formspree, or EmailJS) to receive real submissions.`;
        formSuccess.hidden = false;
      }

      contactForm.reset();
      if (charCount) charCount.textContent = "0 / 500";
      showToast("Message validated successfully.");
    });
  }
})();
