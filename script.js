// Menu mobile
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav-links');
btn.addEventListener('click', () => {
  const aberto = nav.classList.toggle('aberto');
  btn.setAttribute('aria-expanded', aberto);
});
nav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => nav.classList.remove('aberto'))
);

// Animação de entrada ao rolar a página
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visivel');
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.revelar').forEach(el => observador.observe(el));

// Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
