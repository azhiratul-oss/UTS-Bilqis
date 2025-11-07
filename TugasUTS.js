const navbarNav = document.querySelector ('.navbar-nav');
document.querySelector ('#hamburger-menu').onclick =() => {
    navbarNav.classlist.toggle ('active');
};

function toggledarkmode() {
   document.body.classList.toggle("dark-mode");
 }