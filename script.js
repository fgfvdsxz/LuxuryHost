document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const reveals = document.querySelectorAll('.reveal');

    // Sticky Navigation Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '5px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.padding = '0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
        
        // Reveal elements on scroll
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const revealTop = reveal.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    });

    // Initial check for elements in view
    window.dispatchEvent(new Event('scroll'));

    // Form Submission Simulation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const button = contactForm.querySelector('button');
            const originalText = button.innerText;
            
            button.innerText = 'Sending...';
            button.disabled = true;

            setTimeout(() => {
                alert('Thank you for your inquiry. Our concierge team will contact you shortly.');
                button.innerText = originalText;
                button.disabled = false;
                contactForm.reset();
            }, 1500);
        });
    }
});
