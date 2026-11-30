  function toggleParagraph(index) {
        const lista = document.getElementById('lista' + index);
        lista.style.display = (lista.style.display === 'none' || lista.style.display === '') ? 'block' : 'none';
    }

const Hamburguer = document.getElementById('Hamburguer');
const menu = document.getElementById('menu');

function Menuclick() {
    const aberto = menu.classList.toggle('is-open');
    Hamburguer.setAttribute('aria-expanded', String(aberto));
    Hamburguer.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
}

window.addEventListener('resize', function () {
    if (window.innerWidth > 600) {
        menu.classList.remove('is-open');
        Hamburguer.setAttribute('aria-expanded', 'false');
        Hamburguer.setAttribute('aria-label', 'Abrir menu');
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const elementos = document.querySelectorAll('body > section, body > main, body > footer');

    if (!('IntersectionObserver' in window)) {
        elementos.forEach(function (elemento) {
            elemento.classList.add('is-visible');
        });
        return;
    }

    const observador = new IntersectionObserver(function (entradas, observer) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('is-visible');
                observer.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach(function (elemento) {
        elemento.classList.add('reveal');
        observador.observe(elemento);
    });
});