const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-header .nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka menu");
    });
  });
}

if (menuButton && nav) {
  const closeMenu = () => { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded","false"); menuButton.setAttribute("aria-label","Buka menu"); };
  document.addEventListener("keydown", event => { if(event.key === "Escape" && nav.classList.contains("open")) { closeMenu(); menuButton.focus(); } });
  document.addEventListener("click", event => { if(!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  window.matchMedia("(max-width: 1000px)").addEventListener("change", closeMenu);
}
