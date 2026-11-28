const menuButton = document.querySelector(".menu-toggle");
const menu = document.getElementById("site-nav");
function closeMenu(returnFocus = false) {
  menuButton?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("data-open", "false");
  if (returnFocus) menuButton?.focus();
}
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menu.setAttribute("data-open", String(open));
});
menu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton?.getAttribute("aria-expanded") === "true"
  )
    closeMenu(true);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".header-inner")) closeMenu();
});
const screens = {
  today: {
    file: "screen-today-v7.png",
    alt: "Today shows a walking habit, its two-minute alternative, and the button to mark it complete",
  },
  journey: {
    file: "screen-journey-0b1441eed9c7.png",
    alt: "Journey’s November calendar with several runs of completed days in green and a summary of the current streak",
  },
  coach: {
    file: "screen-coach-v7.png",
    alt: "Coach suggests drinking a glass of water and previews the days and two-minute version before you add it",
  },
  plan: {
    file: "screen-plan-v7.png",
    alt: "Plan review for reading one page after breakfast, with a two-minute alternative and options to start today or January 1",
  },
};
const screenStatus = document.getElementById("screen-status");
let selection = 0;
for (const button of document.querySelectorAll("[data-screen]"))
  button.addEventListener("click", async () => {
    const token = ++selection;
    const key = button.dataset.screen;
    const src = "/assets/website/" + screens[key].file;
    const img = new Image();
    img.src = src;
    try {
      await img.decode();
      if (token !== selection) return;
      document.getElementById("app-screen").src = src;
      document.getElementById("app-screen").alt = screens[key].alt;
      if (screenStatus) {
        screenStatus.textContent = "";
        screenStatus.hidden = true;
      }
      for (const other of document.querySelectorAll("[data-screen]"))
        other.setAttribute("aria-pressed", String(other === button));
    } catch {
      if (token === selection && screenStatus) {
        screenStatus.textContent =
          "This screen could not load. Please try again.";
        screenStatus.hidden = false;
      }
    }
  });
