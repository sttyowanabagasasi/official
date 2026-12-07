// EDIT WEBSITE CONTENT HERE.
// Add real event cards and documentation photos as your organization collects them.
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

/*
HOW TO ADD GALLERY PHOTOS:
1. Put image files inside the "images" folder.
2. Replace the placeholder gallery HTML in index.html with:
   <figure class="gallery-photo">
     <img src="images/nama-foto.jpg" alt="Deskripsi kegiatan">
     <figcaption>Nama kegiatan · Tahun</figcaption>
   </figure>
3. Add this CSS if needed:
   .gallery-photo img { width:100%; height:260px; object-fit:cover; display:block; }
   .gallery-photo figcaption { padding:12px; color:#d5b77d; font-size:12px; }

HOW TO ADD EVENTS:
Edit the four activity cards in index.html, or duplicate an .activity-card block
and change its number, heading, icon, and description.
*/
