document.addEventListener('DOMContentLoaded', () => {

    const sectionsToFade = document.querySelectorAll('.fade-in');

    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Se o elemento está na tela, mostra.
            entry.target.classList.add('is-visible');
        } else {
            // Se o elemento NÃO está na tela, esconde.
            entry.target.classList.remove('is-visible');
        }
    });
}, observerOptions);
    sectionsToFade.forEach(section => {
        observer.observe(section);
    });

});