// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Product Slider
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const productsWrapper = document.querySelector('.products-wrapper');

if (prevBtn && nextBtn && productsWrapper) {
    let scrollAmount = 0;

    nextBtn.addEventListener('click', () => {
        productsWrapper.scrollBy({
            left: 300,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        productsWrapper.scrollBy({
            left: -300,
            behavior: 'smooth'
        });
    });
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const formSuccess = document.querySelector('.form-success');

        let isValid = true;

        // Clear previous error messages
        document.querySelectorAll('.error-message').forEach(msg => msg.textContent = '');

        // Validate full name
        if (fullName.value.trim() === '') {
            fullName.nextElementSibling.textContent = 'Please enter your name';
            isValid = false;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            email.nextElementSibling.textContent = 'Please enter a valid email';
            isValid = false;
        }

        // Validate message
        if (message.value.trim() === '') {
            message.nextElementSibling.textContent = 'Please enter a message';
            isValid = false;
        }

        if (isValid) {
            formSuccess.textContent = 'Thank you! Your message has been sent successfully.';
            contactForm.reset();

            setTimeout(() => {
                formSuccess.textContent = '';
            }, 5000);
        }
    });
}

// Smooth scroll for anchor links (if any remain)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
