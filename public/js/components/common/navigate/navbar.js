import { store } from '../../../store/index.js';
import { adjustStyles } from '../../../utils/ajust.js';
import {
  handleActiveLink,
  handleHoverEffect,
  loadPageContent,
} from '../../../utils/storageUtils.js';
import { createDropdownLinkNavigate } from './dropdownLink.js'; // Importar el dropdown

// Función para agregar enlaces al menú
function addLinksToMenu(routes, menu) {
  const isMobile = window.innerWidth <= 768; // Solo necesitamos saber si es móvil

  routes.forEach((route) => {
    if (route.subroutes && route.subroutes.length > 0) {
      // Si tiene subrutas, usa el dropdown
      const dropdown = createDropdownLinkNavigate(route);
      menu.appendChild(dropdown);
    } else {
      // Si no tiene subrutas, agregar un enlace normal
      const link = document.createElement('a');
      link.href = route.path;
      link.textContent = route.title;
      link.style.color = 'white';
      link.style.textDecoration = 'none';
      link.style.fontSize = '18px';
      link.style.padding = '5px';
      link.style.display = 'inline-block';

      handleActiveLink(link, route.path);
      handleHoverEffect(link);

      link.addEventListener('click', (e) => {
        e.preventDefault();
        store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
        loadPageContent(route.path);

        // Si es móvil, cerramos el menú siempre
        if (isMobile) {
          menu.style.display = 'none';
          adjustStyles();
        }
      });

      menu.appendChild(link);
    }
  });
}

export function setupNavbar(routes) {
  const menuIcon = document.getElementById('menu-icon');
  const menu = document.getElementById('menu');
  const navbar = document.getElementById('navbar');
  const content = document.getElementById('content');
  const isMobile = window.innerWidth <= 768;

  if (!menu || !navbar) {
    console.error('❌ Error: No se encontró el menu o navbar.');
    return;
  }

  navbar.style.display = 'flex';
  navbar.style.alignItems = 'center';
  navbar.style.justifyContent = 'space-between';
  navbar.style.padding = '5px';
  navbar.style.position = 'sticky';
  navbar.style.top = '0';
  navbar.style.width = '100%';
  navbar.style.backgroundColor = '#130242';
  navbar.style.zIndex = '1000';

  addLinksToMenu(routes, menu);

  menuIcon.addEventListener('click', function () {
    // En escritorio, simplemente ocultamos el menú
    menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
    if (isMobile) {
      // Cambiar la posición del menú (deslizarlo)
      menu.style.left = menu.style.left === '0px' ? '0' : '250px';
      content.style.marginLeft = menu.style.left === '-250px' ? '-250px' : '0'; // Ajustar el margen del contenido
    } else {
      // En escritorio, simplemente ocultamos el menú

      content.style.marginLeft = menu.style.display === 'none' ? '0' : '250px'; // Ajustar el contenido cuando el menú se cierra
    }
  });

  window.addEventListener('scroll', function () {
    navbar.style.backgroundColor = window.scrollY > 50 ? '#222' : '#333';
  });

  console.log('✅ Rutas cargadas correctamente y navbar configurado.');
  adjustStyles();
}
