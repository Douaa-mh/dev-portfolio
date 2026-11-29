// =========================
// 1. MENU MOBILE
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(isOpen) {
  navLinks.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
}

menuToggle.addEventListener("click", function () {
  setMenu(!navLinks.classList.contains("active"));
});

// Ferme le menu quand on clique sur un lien
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// =========================
// 2. CHANGEMENT DE LANGUE (FR par défaut)
// =========================

const languageToggle = document.getElementById("language-toggle");

const labels = {
  fr: {
    button: "EN",
    buttonLabel: "Switch to English",
    menuLabel: "Ouvrir le menu",
    navLabel: "Navigation principale",
    title: "Douaa Mahdhi | Portfolio développeuse Full-Stack",
  },
  en: {
    button: "FR",
    buttonLabel: "Passer en français",
    menuLabel: "Open menu",
    navLabel: "Main navigation",
    title: "Douaa Mahdhi | Full-Stack Developer Portfolio",
  },
};

let currentLanguage = "fr";

function changeLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document
    .querySelectorAll("[data-" + language + "]")
    .forEach(function (element) {
      element.textContent = element.getAttribute("data-" + language);
    });

  const text = labels[language];
  languageToggle.textContent = text.button;
  languageToggle.setAttribute("aria-label", text.buttonLabel);
  menuToggle.setAttribute("aria-label", text.menuLabel);
  document.querySelector(".navbar").setAttribute("aria-label", text.navLabel);
  document.title = text.title;

  try {
    localStorage.setItem("portfolio-language", language);
  } catch (error) {
    // Le stockage local peut être bloqué : on ignore.
  }
}

languageToggle.addEventListener("click", function () {
  changeLanguage(currentLanguage === "fr" ? "en" : "fr");
});

// Retrouve la langue choisie lors d'une visite précédente
try {
  const savedLanguage = localStorage.getItem("portfolio-language");
  if (savedLanguage === "en") {
    changeLanguage("en");
  }
} catch (error) {
  // Rien à faire : le site reste en français.
}

// =========================
// 3. ANNÉE ACTUELLE
// =========================

document.getElementById("year").textContent = new Date().getFullYear();

// =========================
// 4. ANIMATIONS AU DÉFILEMENT
// =========================

(function () {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Barre de progression de lecture
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.prepend(bar);

  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    bar.style.transform = "scaleX(" + ratio + ")";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Lien du menu actif selon la section visible
  const sections = document.querySelectorAll("main section[id]");
  const menuLinks = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            menuLinks.forEach(function (link) {
              link.classList.toggle(
                "current",
                link.getAttribute("href") === "#" + entry.target.id
              );
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  // Apparition progressive des éléments
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    ".section-title, .section-description, .about-text p, .about-info div, " +
      ".skill-group, .project, .internship-box, .education-item, .contact-box"
  );

  document.documentElement.classList.add("js");

  const reveal = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const element = entry.target;
          element.classList.add("visible");
          reveal.unobserve(element);

          // Une fois l'entrée terminée, on retire les classes pour que
          // les effets de survol (hover) répondent sans délai.
          setTimeout(function () {
            element.classList.remove("reveal", "visible");
            element.style.removeProperty("--delay");
          }, 1500);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach(function (element, index) {
    element.classList.add("reveal");
    // Petit décalage entre les éléments frères pour un effet en cascade
    const siblingIndex = Array.prototype.indexOf.call(
      element.parentElement.children,
      element
    );
    element.style.setProperty("--delay", Math.min(siblingIndex, 5) * 0.1 + "s");
    reveal.observe(element);
  });
})();
