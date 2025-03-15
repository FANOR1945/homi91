import { store } from '../../../store/index.js';
import { adjustContent, adjustStyles } from '../../../utils/ajust.js';
import {
  handleActiveLink,
  handleHoverEffect,
  loadPageContent,
} from '../../../utils/storageUtils.js';
import { createToggleIcon } from '../../custom/toogleIcon.js';
import { createIcon } from '../icon.js';
import { createDropdownLinkNavigate } from './dropdownLink.js'; // Importar el dropdown

export function setupNavbar(routes) {
  const menuIcon = document.getElementById('menu-icon');
  const menu = document.getElementById('menu');
  const navbar = document.getElementById('navbar');
  const content = document.getElementById('content');
  const footer = document.getElementById('footer');
  const isMobile = window.innerWidth <= 768;
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (!menu || !navbar || !footer || !content) {
    console.error(
      '❌ Error: No se encontró el menu, navbar, footer o content.'
    );
    return;
  }

  // Crear el icono de toggle usando la función importada
  createToggleIcon(navbar);

  // Configuración de la navbar
  navbar.style.display = 'flex';
  navbar.style.alignItems = 'center';
  navbar.style.justifyContent = 'space-between';
  navbar.style.padding = '10px';
  navbar.style.position = 'sticky';
  navbar.style.top = '0';
  navbar.style.width = '100%';
  navbar.style.backgroundColor = '#130242';
  navbar.style.zIndex = '1000';

  addLinksToMenu(routes, menu, isMobile);

  // Inicialmente ocultar el menú
  menu.style.display = 'none'; // El menú está oculto por defecto

  // 🟢 Abrir/Cerrar menú lateral
  menuIcon.addEventListener('click', function () {
    // Bloquear el clic en el menú si el usuario está autenticado y no es móvil
    if (!isMobile && isAuthenticated) {
      // Si está autenticado y en escritorio, no hacer nada al hacer clic en el ícono
      return;
    }

    const isMenuOpen = menu.style.display === 'flex';
    if (isAuthenticated) {
      // Si está autenticado, no permitir abrir el menú en escritorio
      menu.style.display = 'none'; // Asegurarse de que el menú esté cerrado en escritorio
    } else {
      // Alternar la visibilidad del menú si no está autenticado
      menu.style.display = isMenuOpen ? 'none' : 'flex';
    }
  });

  // 🟢 Cerrar menú y ajustar content al hacer clic en una ruta
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', function () {
      menu.style.display = 'none'; // Cerrar el menú al hacer clic en una ruta
    });
  });

  window.addEventListener('scroll', function () {
    navbar.style.backgroundColor = window.scrollY > 50 ? '#222' : '#333';
  });

  adjustStyles(navbar, menu, menuIcon, footer, isMobile, isAuthenticated);
  adjustContent();
  console.log('✅ Navbar y menú configurados correctamente.');
}

function addLinksToMenu(routes, menu, isMobile) {
  routes.forEach((route) => {
    const link = document.createElement('a');
    link.href = route.path;
    link.style.color = 'white';
    link.style.textDecoration = 'none';
    link.style.fontSize = '18px';
    link.style.padding = '5px';
    link.style.display = 'inline-block';
    link.style.position = 'relative';

    // Crear el contenedor 'row' solo una vez para el ícono y el texto
    const rowContainer = document.createElement('div');
    rowContainer.style.display = 'flex'; // Usar flexbox para alinear los elementos
    rowContainer.style.alignItems = 'center'; // Alinear verticalmente
    rowContainer.style.flexDirection = 'row'; // Alinear horizontalmente (predeterminado)

    // Crear el ícono usando la nueva función
    const iconContainer = createIcon(route.icon, 30); // Pasamos el tamaño y el ícono

    // Crear el texto del enlace
    const textContainer = document.createElement('span');
    textContainer.textContent = route.title;
    textContainer.style.fontSize = '18px'; // Tamaño del texto
    textContainer.style.color = 'white'; // Color del texto

    // Añadir el ícono y el texto al contenedor 'row'
    rowContainer.appendChild(iconContainer);
    rowContainer.appendChild(textContainer);

    // Añadir el contenedor 'row' al enlace
    link.appendChild(rowContainer);

    handleActiveLink(link, route.path);
    handleHoverEffect(link);

    // Si la ruta tiene subrutas, las agregamos como un dropdown
    if (route.subroutes && route.subroutes.length > 0) {
      const dropdown = createDropdownLinkNavigate(route);
      menu.appendChild(dropdown);
    } else {
      // Si la ruta no tiene subrutas, solo añadimos el enlace
      menu.appendChild(link);
    }

    // Cuando se hace clic en un enlace, se cierra el menú solo si es móvil o si el menú está en formato columna
    link.addEventListener('click', (e) => {
      e.preventDefault();
      store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
      loadPageContent(route.path);

      // Cerrar el menú si es móvil o si el menú está en formato columna
      if (isMobile) {
        menu.style.display = 'none'; // Ocultar el menú
        content.style.marginLeft = '0'; // Asegurarse de que el contenido ocupe el 100% del ancho
      }
    });
  });
}
