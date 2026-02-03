window.addEventListener('scroll', function() {
    let navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
})

// Mobile menu toggle
let burger = document.querySelector('.burger');
let navItems = document.querySelector('.navbar-items');

burger.addEventListener('click', function() {
    navItems.classList.toggle('active');
});

// Close menu when a link is clicked
let navLinks = document.querySelectorAll('.navbar-items a');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navItems.classList.remove('active');
    });
});




















