const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const header = document.querySelector(".site-header");
const sections = document.querySelectorAll("main section[id]");

function setMenuOpen(isOpen) {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  siteNav.classList.toggle("is-open", isOpen);
  navToggle.querySelector(".nav-toggle-label").textContent = isOpen
    ? "Close"
    : "Menu";
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});

function markCurrentSection() {
  const marker = header.offsetHeight + 24;
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  let currentId = "";

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= marker) {
      currentId = section.id;
    }
  });

  if (atBottom) {
    currentId = sections[sections.length - 1].id;
  }

  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${currentId}`;
    if (isCurrent) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  header.classList.toggle("is-stuck", window.scrollY > 8);
}

window.addEventListener("scroll", markCurrentSection, { passive: true });
markCurrentSection();
