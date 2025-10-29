const hamburgerMenuToggle = document.getElementById("hamburger-menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const cancelMenu = document.getElementById("cancel-menu-toggle");

hamburgerMenuToggle.addEventListener("click", () => {
  mobileMenu.classList.remove("hidden");
  mobileMenu.classList.add("duration-300");
  mobileMenu.classList.add("transition-all");
});

cancelMenu.addEventListener("click", () =>{
  mobileMenu.classList.add("hidden");
  mobileMenu.classList.add("duration-300");
  mobileMenu.classList.add("transition-all");
})