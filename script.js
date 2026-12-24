const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const yearLabel = document.querySelector("#current-year");
const themeButton = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");

const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  const isLight = theme === "light";

  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(isLight));
    themeButton.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);
  }

  if (themeLabel) {
    themeLabel.textContent = `${isLight ? "Dark" : "Light"} mode`;
  }

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute("content", isLight ? "#f3f1ec" : "#0c0e0d");
  }
};

if (themeButton) {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("portfolio-theme");
  } catch (error) {
    if (!(error instanceof DOMException)) {
      throw error;
    }
  }

  if (savedTheme === "light" || savedTheme === "dark") {
    setTheme(savedTheme);
  }

  themeButton.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);

    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
      if (!(error instanceof DOMException)) {
        throw error;
      }
    }
  });
}

if (yearLabel) {
  yearLabel.textContent = new Date().getFullYear();
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
