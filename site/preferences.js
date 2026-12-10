const root = document.documentElement;
const controls = document.querySelector(".header-controls");
const themeToggle = controls.querySelector(".theme-toggle");
const languageButtons = controls.querySelectorAll("[data-language]");
const themeColor = document.querySelector('meta[name="theme-color"]');

const translations = [
  ["data-en", "textContent"],
  ["data-en-label", "aria-label"],
  ["data-en-alt", "alt"],
  ["data-en-content", "content"],
].flatMap(([source, target]) =>
  [...document.querySelectorAll(`[${source}]`)].map((element) => ({
    element,
    target,
    en: element.getAttribute(source),
    ko: target === "textContent" ? element.textContent : element.getAttribute(target),
  })),
);

function readPreference(key) {
  try {
    return localStorage.getItem(`jinho-resume-${key}`);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(`jinho-resume-${key}`, value);
  } catch {
    // The toggles still work when the browser blocks storage.
  }
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeColor.content = getComputedStyle(root).getPropertyValue("--bg").trim();
}

function applyLanguage(language) {
  root.lang = language;
  for (const { element, target, en, ko } of translations) {
    const value = language === "en" ? en : ko;
    if (target === "textContent") {
      element.textContent = value;
    } else {
      element.setAttribute(target, value);
    }
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}

applyTheme(readPreference("theme") || "light");
applyLanguage(readPreference("language") === "en" ? "en" : "ko");

themeToggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  savePreference("theme", theme);
});

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    savePreference("language", button.dataset.language);
  });
}

controls.hidden = false;
