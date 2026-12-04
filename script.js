
const menuToggle = document.querySelector('#menu-toggle');
const menuPrincipal = document.querySelector('#menu-principal');

if (menuToggle && menuPrincipal) {
  menuToggle.addEventListener('click', () => {
    const aberto = menuPrincipal.classList.toggle('is-open');
    menuPrincipal.classList.toggle('hidden', !aberto);
    menuToggle.setAttribute('aria-expanded', String(aberto));
    menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    menuToggle.innerHTML = aberto
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });

  menuPrincipal.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuPrincipal.classList.remove('is-open');
      menuPrincipal.classList.add('hidden');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
      menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  });
}


const ano = document.querySelector('#current-year');
if (ano) ano.textContent = new Date().getFullYear();


const elementos = document.querySelectorAll('.reveal');
const prefereMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefereMovimentoReduzido) {
  const observador = new IntersectionObserver((entradas, observer) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('is-visible');
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach((elemento) => observador.observe(elemento));
} else {
  elementos.forEach((elemento) => elemento.classList.add('is-visible'));
}
