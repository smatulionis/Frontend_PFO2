(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav__link");
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  const revealElements = document.querySelectorAll(".reveal");
  const statNumbers = document.querySelectorAll(".stat__number");
  const scrollThreshold = 60;

  /* ---- Mobile Nav Toggle ---- */
  function toggleNav() {
    const isOpen = navMenu.classList.toggle("nav--open");
    navToggle.classList.toggle("nav--open", isOpen);
    navToggle.classList.toggle("nav-toggle--open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  function closeNav() {
    navMenu.classList.remove("nav--open");
    navToggle.classList.remove("nav--open", "nav-toggle--open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú de navegación");
    document.body.style.overflow = "";
  }

  if (navToggle) {
    navToggle.addEventListener("click", toggleNav);
  }

  /* ---- Smooth Scroll ---- */
  function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (!element) return;

    const agentBarHeight = 36;
    const headerHeight = header ? header.offsetHeight : 72;
    const offset = agentBarHeight + headerHeight;
    const top = element.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      event.preventDefault();
      closeNav();
      smoothScrollTo(href);
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    if (anchor.classList.contains("nav__link")) return;

    anchor.addEventListener("click", function (event) {
      const href = anchor.getAttribute("href");
      if (href === "#" || !href) return;

      event.preventDefault();
      smoothScrollTo(href);
    });
  });

  /* ---- Header Scroll Effect ---- */
  function handleHeaderScroll() {
    if (!header) return;

    if (window.scrollY > scrollThreshold) {
      header.classList.add("header--scrolled");
    } else {
      header.classList.remove("header--scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ---- Active Nav Link on Scroll ---- */
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove("nav__link--active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("nav__link--active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });

  /* ---- Scroll Reveal Animations ---- */
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ---- Counter Animation ---- */
  let countersStarted = false;

  function animateCounter(element) {
    const target = parseInt(element.getAttribute("data-target"), 10);
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          statNumbers.forEach(animateCounter);
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector(".hero__stats");
  if (heroStats) {
    counterObserver.observe(heroStats);
  }

  /* ---- Form Validation ---- */
  const validators = {
    nombre: function (value) {
      if (!value.trim()) return "El nombre es obligatorio.";
      if (value.trim().length < 2) return "El nombre debe tener al menos 2 caracteres.";
      return "";
    },
    email: function (value) {
      if (!value.trim()) return "El correo electrónico es obligatorio.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Ingresá un correo electrónico válido.";
      return "";
    },
    asunto: function (value) {
      if (!value.trim()) return "El asunto es obligatorio.";
      if (value.trim().length < 3) return "El asunto debe tener al menos 3 caracteres.";
      return "";
    },
    mensaje: function (value) {
      if (!value.trim()) return "El mensaje es obligatorio.";
      if (value.trim().length < 10) return "El mensaje debe tener al menos 10 caracteres.";
      return "";
    }
  };

  function showFieldError(fieldName, message) {
    const input = document.getElementById(fieldName);
    const errorEl = document.getElementById("error-" + fieldName);

    if (input) {
      input.classList.toggle("error", Boolean(message));
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function validateField(fieldName) {
    const input = document.getElementById(fieldName);
    if (!input || !validators[fieldName]) return true;

    const message = validators[fieldName](input.value);
    showFieldError(fieldName, message);
    return !message;
  }

  function validateForm() {
    let isValid = true;

    Object.keys(validators).forEach(function (fieldName) {
      if (!validateField(fieldName)) {
        isValid = false;
      }
    });

    return isValid;
  }

  if (contactForm) {
    Object.keys(validators).forEach(function (fieldName) {
      const input = document.getElementById(fieldName);
      if (input) {
        input.addEventListener("blur", function () {
          validateField(fieldName);
        });

        input.addEventListener("input", function () {
          if (input.classList.contains("error")) {
            validateField(fieldName);
          }
        });
      }
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (formSuccess) {
        formSuccess.hidden = true;
      }

      if (!validateForm()) {
        const firstError = contactForm.querySelector(".error");
        if (firstError) {
          firstError.focus();
        }
        return;
      }

      if (formSuccess) {
        formSuccess.hidden = false;
      }

      contactForm.reset();
      Object.keys(validators).forEach(function (fieldName) {
        showFieldError(fieldName, "");
      });

      setTimeout(function () {
        if (formSuccess) {
          formSuccess.hidden = true;
        }
      }, 5000);
    });
  }

  /* ---- Close mobile nav on resize ---- */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeNav();
    }
  });
})();
