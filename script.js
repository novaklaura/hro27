const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const dropdowns = document.querySelectorAll(".nav-dropdown");

function closeDropdowns() {
  dropdowns.forEach((dropdown) => {
    dropdown.classList.remove("is-open");
    dropdown.querySelector(".dropdown-toggle").setAttribute("aria-expanded", "false");
  });
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("is-open", !isOpen);
  if (isOpen) closeDropdowns();
});

dropdowns.forEach((dropdown) => {
  const dropdownToggle = dropdown.querySelector(".dropdown-toggle");
  dropdownToggle.addEventListener("click", () => {
    const isOpen = dropdownToggle.getAttribute("aria-expanded") === "true";
    closeDropdowns();
    if (!isOpen) {
      dropdown.classList.add("is-open");
      dropdownToggle.setAttribute("aria-expanded", "true");
    }
  });
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    closeDropdowns();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const activeDropdown = document.activeElement.closest(".nav-dropdown");
    closeDropdowns();
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    if (activeDropdown) activeDropdown.querySelector(".dropdown-toggle").focus();
  }
});
