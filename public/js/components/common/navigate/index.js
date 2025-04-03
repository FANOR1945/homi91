import { store } from '../../../store/index.js';
import { applyHoverEffect } from '../../../utils/hoverEffect.js';
import { loadPageContent } from '../../../utils/storageUtils.js';

import { createIcon } from '../icon.js';
import { createDropdownLinkNavigate } from './dropdownLink.js'; // Importar el dropdown
import { toggleElement } from './utils/index.js';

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

  // Condición para mostrar el ícono del menú:
  // 1. En dispositivos móviles siempre se muestra.
  // 2. En dispositivos de escritorio, solo se muestra si el usuario está autenticado.
  if (isMobile) {
    menuIcon.style.display = 'block'; // Siempre mostrar el ícono de menú en móvil
  } else {
    if (isAuthenticated) {
      menuIcon.style.display = 'block'; // Mostrar el ícono de menú si está autenticado
    } else {
      menuIcon.style.display = 'none'; // Ocultar el ícono de menú si no está autenticado
    }
  }

  // Inicialmente ocultar el menú
  let isSidebarOpen = !isMobile && !isAuthenticated;

  function setIsSidebarOpen(status) {
    isSidebarOpen = status;
  }

  // 🟢 Abrir/Cerrar menú lateral usando toggleElement
  menuIcon.addEventListener('click', function () {
    toggleElement(menu, content, isMobile, isSidebarOpen, setIsSidebarOpen);
  });
  // 🔍 **Array de rutas permitidas si está autenticado**
  const allowedPaths = ['/configuration']; // Aquí puedes añadir más rutas luego
  const filteredRoutes = isAuthenticated
    ? routes.filter((route) => allowedPaths.includes(route.path)) // Filtra solo rutas permitidas
    : routes; // Si no está autenticado, usa todas las rutas

  // Agregar enlaces al menú
  addLinksToMenu(filteredRoutes, navbar, isMobile);

  console.log('✅ Navbar y menú configurados correctamente.');
}

function addLinksToMenu(routes, navbar, isMobile) {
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
    const iconContainer = createIcon(route.icon, 24); // Pasamos el tamaño y el ícono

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

    applyHoverEffect(link);

    // Si la ruta tiene subrutas, las agregamos como un dropdown
    if (route.subroutes && route.subroutes.length > 0) {
      const dropdown = createDropdownLinkNavigate(route);
      navbar.appendChild(dropdown);
    } else {
      // Si la ruta no tiene subrutas, solo añadimos el enlace
      navbar.appendChild(link);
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
