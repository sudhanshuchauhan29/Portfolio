// Simple, descriptive variable names for readability
const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.querySelector('.menu-btn');
const navLinksContainer = document.querySelector('.nav-links');
const backToTopBtn = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');

// 1. Navbar scroll effect - Change background transparency
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }

    // Show/Hide Back to Top button
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// 2. Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    
    // Change icon between bars and X
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinksContainer.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// 3. Back to top functionality
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 4. Form submission (simulation)

contactForm.addEventListener('submit', () => {
    const submitBtn = contactForm.querySelector('button');
    submitBtn.textContent = 'Sending...';
});

// 5. Scroll Reveal Animation - Simple "Human-made" logic
const observerOptions = {
    threshold: 0.1
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            // Once revealed, no need to observe anymore
            scrollObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select all sections and cards to animate on scroll
const animateElements = document.querySelectorAll('.section-heading, .about-grid, .skill-card, .project-card, .contact-grid');

animateElements.forEach(element => {
    // Initial state before animation
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.8s ease-out';
    
    // Start observing
    scrollObserver.observe(element);
});
