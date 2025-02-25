import { store } from '../../store/index.js';

import { adjustStyles } from '../../utils/ajust.js';
// Asegúrate de importar la función loadContent
import {
  handleActiveLink,
  handleHoverEffect,
  loadPageContent,
} from '../../utils/storageUtils.js';

// Función para agregar los enlaces al menú
// Función para agregar los enlaces al menú
function addLinksToMenu(routes, menu) {
  routes.forEach((route) => {
    const link = document.createElement('a');
    link.href = route.path;
    link.textContent = route.title;

    // Estilo inicial del enlace
    link.style.color = 'white';
    link.style.textDecoration = 'none';
    link.style.fontSize = '18px';

    // Llamada a la función para manejar la clase 'active'
    handleActiveLink(link, route.path);

    // Llamada a la función para manejar el comportamiento de hover
    handleHoverEffect(link);

    // Asegurarse de que el enlace se marque como activo al hacer click
    link.addEventListener('click', (e) => {
      e.preventDefault(); // Prevenir la navegación inmediata

      // Eliminar la clase 'active' de todos los enlaces
      const links = menu.querySelectorAll('a');
      links.forEach((l) => l.classList.remove('active'));

      // Agregar la clase 'active' al enlace clickeado
      link.classList.add('active');

      store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
      loadPageContent(route.path); // Carga el contenido dinámicamente
    });

    menu.appendChild(link); // Agregar el enlace al menú
  });
}

// Función principal para configurar el navbar
export function setupNavbar(routes) {
  const menuIcon = document.getElementById('menu-icon');
  const menu = document.getElementById('menu');
  const navbar = document.getElementById('navbar');

  if (!menu || !navbar) {
    console.error('❌ Error: No se encontró el menu o navbar.');
    return;
  }

  // Llamada para agregar los enlaces al menú
  addLinksToMenu(routes, menu);

  // Estilos del navbar
  navbar.style.position = 'sticky';

  navbar.style.width = '100%';
  navbar.style.backgroundColor = '#130242';
  navbar.style.textAlign = 'left';
  navbar.style.zIndex = '1000';

  // Comportamiento del menú (toggle display al hacer click en el ícono)
  menuIcon.addEventListener('click', function () {
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
  });

  // Cambio de color en el scroll
  window.addEventListener('scroll', function () {
    navbar.style.backgroundColor = window.scrollY > 50 ? '#222' : '#333';
  });

  console.log('✅ Rutas cargadas correctamente y navbar configurado.');
  adjustStyles(); // Llamar a adjustStyles después de agregar los enlaces al DOM
}
