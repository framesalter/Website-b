const header = document.querySelector(".site-header");
const menuToggle = document.querySelector("#menu-toggle");
const siteMenu = document.querySelector("#site-menu");
const menuLink = siteMenu.querySelector("a");

function updateHeaderVisibility() {
  const isAtTop = window.scrollY <= 12;
  const menuIsOpen = menuToggle.getAttribute("aria-expanded") === "true";
  const focusedElement = document.activeElement;
  const headerHasFocus = header.contains(focusedElement)
    && (!siteMenu.hidden || focusedElement !== menuLink);

  header.classList.toggle("is-hidden", !isAtTop && !menuIsOpen && !headerHasFocus);
}

function setMenuOpen(isOpen) {
  siteMenu.hidden = !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close guide menu" : "Open guide menu");
  updateHeaderVisibility();
}

menuToggle.addEventListener("click", () => {
  const isOpening = menuToggle.getAttribute("aria-expanded") !== "true";
  setMenuOpen(isOpening);
  if (isOpening) menuLink.focus();
});

siteMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (!siteMenu.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener("scroll", updateHeaderVisibility, { passive: true });
document.addEventListener("focusin", updateHeaderVisibility);
header.addEventListener("focusout", () => window.requestAnimationFrame(updateHeaderVisibility));
updateHeaderVisibility();
