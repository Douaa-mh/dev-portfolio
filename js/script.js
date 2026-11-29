// =========================
// 1. MOBILE MENU
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu when clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// =========================
// 2. LANGUAGE SWITCH
// =========================

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = "en";

function changeLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-en]").forEach(function (element) {
    element.textContent = element.getAttribute("data-" + language);
  });

  languageToggle.textContent = language === "en" ? "FR" : "EN";
}

languageToggle.addEventListener("click", function () {
  const newLanguage = currentLanguage === "en" ? "fr" : "en";

  changeLanguage(newLanguage);
});

// =========================
// 3. CURRENT YEAR
// =========================

document.getElementById("year").textContent = new Date().getFullYear();

// =========================
// 4. WELCOME MESSAGE
// =========================

console.log("Welcome to Douaa's Developer Portfolio!");
