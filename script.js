const factBox = document.getElementById("factBox");
const themeBtn = document.getElementById("themeBtn");
const factButtons = document.querySelectorAll(".chip");
const scrollButtons = document.querySelectorAll("[data-scroll]");
const reveals = document.querySelectorAll(".reveal");

const facts = {
  1: "Дневник Анны Франк впервые издали в 1947 году. Его прочитали люди во всем мире.",
  2: "Книга переведена на десятки языков, чтобы историю Анны узнали в разных странах.",
  3: "Дом, где скрывалась семья Анны, сейчас стал музеем в Амстердаме."
};

factButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.fact;
    factBox.textContent = facts[key] || "Факт не найден.";
    factBox.style.background = "rgba(105, 219, 124, 0.45)";
    setTimeout(() => {
      factBox.style.background = "rgba(243, 240, 255, 1)";
    }, 350);
  });
});

const themes = ["", "theme-soft-blue", "theme-soft-lilac"];
let currentThemeIndex = 0;

themeBtn.addEventListener("click", () => {
  document.body.classList.remove(...themes.filter(Boolean));
  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  const nextTheme = themes[currentThemeIndex];
  if (nextTheme) {
    document.body.classList.add(nextTheme);
  }
});

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selector = button.dataset.scroll;
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((element) => observer.observe(element));
