const images = document.querySelectorAll('img[data-src]');

function loadImage(img) {
    img.src = img.dataset.src;
    img.onload = () => img.classList.add('loaded');
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            loadImage(entry.target);
            observer.unobserve(entry.target);
        }
    });
});

images.forEach(img => observer.observe(img));

document.getElementById('loadBtn').addEventListener('click', () => {
    images.forEach(img => {
        if (img.dataset.src) {
            loadImage(img);
            observer.unobserve(img);
        }
    });
});
