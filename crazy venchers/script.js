document.addEventListener("DOMContentLoaded", () => {
    // 1. Sticky Navbar styling on scroll
    const navbar = document.querySelector('.navbar');
    
    // Function to handle scroll effects
    const handleScroll = () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    // Attach listener
    window.addEventListener('scroll', handleScroll);
    
    // Trigger on load in case of refresh midway
    handleScroll();

    // 2. Intersection Observer for Scroll Animations
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                // Stop observing once visible
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // 3. Highlight Current Page Link in Navbar
    const currentLocation = location.href;
    const menuItem = document.querySelectorAll('.nav-link');
    const menuLength = menuItem.length;
    for (let i = 0; i < menuLength; i++) {
        if (menuItem[i].href === currentLocation) {
            menuItem[i].classList.add("active");
        } else {
            menuItem[i].classList.remove("active");
        }
    }
});
