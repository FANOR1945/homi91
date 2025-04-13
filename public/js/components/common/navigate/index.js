import { createIcon } from '../icon.js';
import { addLinksToElement } from './dropdwnNavigate/addLinksToElement.js';
import {
  applyNavbarStyles,
  applyMenuVisibilityStyles,
} from '../../../styles/components/common/navbarStyles.js'; // Importamos las funciones de estilos

export function setupNavbar(routes) {
  const menu = document.getElementById('menu');
  const navbar = document.getElementById('navbar');
  const content = document.getElementById('content');
  const footer = document.getElementById('footer');
  const menuIcon = document.getElementById('menu-icon');
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (!menu || !navbar || !footer || !content || !menuIcon) {
    console.error('❌ Error: No se encontró un elemento necesario.');
    return;
  }

  // Aplicar estilos al navbar
  applyNavbarStyles(navbar, menu, menuIcon);

  // Ajustar visibilidad del menú según el tamaño de la pantalla y la autenticación
  applyMenuVisibilityStyles(menu, menuIcon, isAuthenticated);
  window.addEventListener('resize', () =>
    applyMenuVisibilityStyles(menu, menuIcon, isAuthenticated)
  );

  // 🔹 Agregar enlaces al menú
  const linksContainer = document.createElement('div');
  linksContainer.style.display = 'flex';
  linksContainer.style.flexDirection = 'row';
  linksContainer.style.backgroundColor = '#1A1A2E';
  linksContainer.style.borderRadius = '8px';
  linksContainer.style.marginRight = '15px';

  menu.appendChild(linksContainer);

  // Filtrar las rutas permitidas según autenticación
  const allowedPaths = ['/configuration']; // Aquí puedes añadir más rutas luego
  const filteredRoutes = isAuthenticated
    ? routes.filter((route) => allowedPaths.includes(route.path)) // Filtra solo rutas permitidas
    : routes; // Si no está autenticado, usa todas las rutas

  // Agregar los enlaces filtrados al menú
  addLinksToElement(filteredRoutes, linksContainer, false, 'navbar-link');

  // Crear el icono dinámicamente para el menú
  const iconHTML = '<i class="fas fa-bars"></i>'; // O cualquier ícono SVG o fontawesome que desees
  const iconColor = '#ffffff'; // Color del ícono
  const iconSize = 32; // Tamaño del ícono
  const iconShape = 'circle'; // Forma del ícono (puedes usar 'circle', 'square', o 'triangle')

  const iconElement = createIcon(iconHTML, iconSize, iconColor, iconShape); // Crear el ícono con la función

  // Limpia cualquier contenido anterior y coloca el ícono dentro de 'menu-icon'
  menuIcon.innerHTML = ''; // Limpia lo que había antes
  menuIcon.appendChild(iconElement); // Coloca el ícono dinámico

  console.log('✅ Navbar y menú configurados correctamente.');
}
