// Select navbar element
const navbar = document.querySelector(".nav-bar");

// Listen for scroll event
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


var sidenav = document.querySelector(".side-navbar")


function showNavbar(){
    sidenav.style.left="0"
}

function closeNavbar(){
    sidenav.style.left="-60%"
}

