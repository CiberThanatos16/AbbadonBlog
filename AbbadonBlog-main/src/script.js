//=======NAVBAR===========

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
  // Toggle de la clase 'active' para el menú
  navMenu.classList.toggle('active');
  // Toggle de la clase 'active' para el botón de hamburguesa
  menuToggle.classList.toggle('active');
});