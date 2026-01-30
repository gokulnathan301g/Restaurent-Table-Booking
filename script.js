// Initialize Lucide Icons
lucide.createIcons();

// Parallax Effect
const heroBg = document.querySelector('.parallax-bg');
window.addEventListener('scroll', () => {
    let scroll = window.scrollY;
    if (heroBg) {
        heroBg.style.transform = `translateY(${scroll * 0.5}px)`;
    }
});

// Navbar Scroll Effect
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Reveal Animation
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach(reveal => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger once

// Mobile Menu
const toggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle) {
    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Form logic
const form = document.querySelector('.booking-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Request received! We will confirm your table shortly.');
    });
}
