// Custom Cursor Follower (optional tweak for performance)
const cursor = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Moves the glow element to follow cursor
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Scroll Reveal Animation
const observeElements = document.querySelectorAll('.slide-up, .fade-in, h2, .skill-card, .project-card');

const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            entry.target.classList.remove('hidden'); // Ensure it stays waiting if we use 'hidden' class initially
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

observeElements.forEach(el => {
    el.classList.add('hidden'); // Add hidden class initially via JS to ensure graceful degradation
    observer.observe(el);
});

// Smooth Scroll for Anchors (Polyfill-like behavior if CSS smooth-scroll fails or for more control)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
