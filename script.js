// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed nav
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Scroll Reveal
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing after it's revealed
        }
    });
}, {
    threshold: 0.15 // Reveal when 15% of the element is visible
});

revealElements.forEach(element => {
    revealOnScroll.observe(element);
});

// Form Submission Handling
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerText = 'Invio in corso...';
        
        // Simulate an API call
        setTimeout(() => {
            alert('Messaggio inviato con successo! Ti ricontatteremo presto.');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerText = 'Invia Messaggio';
        }, 1500);
    });
}

// Navbar scroll background change
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '15px 5%';
        nav.style.background = 'rgba(12, 12, 12, 0.95)';
    } else {
        nav.style.padding = '20px 5%';
        nav.style.background = 'rgba(18, 18, 18, 0.8)';
    }
});
