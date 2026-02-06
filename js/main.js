document.addEventListener('DOMContentLoaded', () => {
    // Lazy loading images/videos
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    if ('loading' in HTMLImageElement.prototype) {
        lazyImages.forEach(img => {
            img.src = img.src;
        });
    }

    // Sticky Header Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(10, 25, 47, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
        } else {
            header.style.backgroundColor = 'rgba(10, 25, 47, 0.95)';
            header.style.boxShadow = 'none';
        }
    });

    // Mobile Menu (Simple placeholder logic)
    // In a real app, we'd toggle a class on the nav-links
});

console.log("SpotlightSolution Loaded");
