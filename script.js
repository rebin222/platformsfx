document.addEventListener('DOMContentLoaded', () => {
    // Header scroll effect
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('mobile-open');
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Smooth scroll for anchor links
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

    // Hero Interactive Animation
    const heroInteractive = document.getElementById('hero-interactive');
    const heroOrb = document.querySelector('.hero-glow-orb');
    const heroUI = document.querySelector('.hero-ui-mockup');
    const floatCards = document.querySelectorAll('.floating-card');

    if (heroInteractive) {
        heroInteractive.addEventListener('mousemove', (e) => {
            const rect = heroInteractive.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Orb follows mouse with delay
            heroOrb.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;

            // UI tilts slightly
            heroUI.style.transform = `rotateY(${x * 0.02}deg) rotateX(${-y * 0.02}deg)`;

            // Cards parallax effect
            floatCards.forEach((card, index) => {
                const speed = (index + 1) * 0.05;
                card.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });

        heroInteractive.addEventListener('mouseleave', () => {
            heroOrb.style.transform = 'translate(0, 0)';
            heroUI.style.transform = 'rotateY(0) rotateX(0)';
            floatCards.forEach(card => {
                card.style.transform = 'translate(0, 0)';
            });
        });
    }

    // Animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections for animation
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
});
