const buttons = document.querySelectorAll("[data-theme-toggle]");
const root = document.documentElement;

function setTheme(theme) {
  root.dataset.theme = theme;
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", theme === "dark");
    button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  });
}

setTheme(root.dataset.theme);

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch (error) {}
    setTheme(next);
  });
});
