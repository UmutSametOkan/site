// Custom Cursor Follower (optional tweak for performance)
const cursor = document.querySelector('.cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Moves the glow element to follow cursor
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Scroll Reveal Animation
const observeElements = document.querySelectorAll('.reveal');

const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

observeElements.forEach(el => {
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
