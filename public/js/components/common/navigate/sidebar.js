import { store } from '../../../store/index.js';
import { applySidebarStyles } from '../../../styles/components/common/sidebarStyles.js';
import { loadPageContent } from '../../../utils/storageUtils.js';
import { createIcon } from '../icon.js';
import { createDropdownLinkNavigate } from './dropdownLink.js';
import { applyHoverEffect, setActiveLink } from '../../../utils/hoverEffect.js'; // Importamos la nueva función

export function setupSidebar(routes) {
  const side = document.getElementById('side'); // Sidebar
  const menuIcon = document.getElementById('menu-icon'); // Ícono del menú
  const content = document.getElementById('content'); // Contenido principal
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  const isMobile = window.innerWidth <= 768; // Verificar si es móvil

  let isSidebarOpen =
    !isMobile && localStorage.getItem('isAuthenticated') === 'true'; // Abierto solo si está autenticado y no en móvil

  // Verificar si el usuario está autenticado
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  // Función para abrir el sidebar
  function openSidebar() {
    console.log('openSidebar: Abriendo el sidebar');
    side.style.transform = 'translateX(0)'; // Mostrar sidebar
    content.style.marginLeft = isMobile ? '0' : '270px'; // Mover el contenido en escritorio
    isSidebarOpen = true;
    console.log(
      'openSidebar: content.style.marginLeft',
      content.style.marginLeft
    );
  }

  // Función para cerrar el sidebar
  function closeSidebar() {
    console.log('closeSidebar: Cerrando el sidebar');
    side.style.transform = 'translateX(-270px)'; // Ocultar sidebar
    content.style.marginLeft = '0'; // El contenido vuelve a su lugar
    isSidebarOpen = false;
    console.log(
      'closeSidebar: content.style.marginLeft',
      content.style.marginLeft
    );
  }

  // Evento para el ícono del menú
  menuIcon.addEventListener('click', toggleSidebar);

  // Función para abrir/cerrar el sidebar
  function toggleSidebar() {
    console.log('toggleSidebar: isSidebarOpen before', isSidebarOpen);

    // Si no está autenticado en móvil, no se puede abrir el sidebar
    if (isMobile && !isAuthenticated) {
      console.log(
        'toggleSidebar: No se puede abrir en móvil sin autenticación'
      );
      return;
    }

    // Abrir o cerrar el sidebar según su estado
    if (isSidebarOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  // Agregar enlaces al sidebar con dropdown si hay subrutas
  function addLinksToSidebar(routes, sidebar) {
    sidebar.innerHTML = ''; // Limpiar contenido previo

    routes.forEach((route) => {
      // Si la ruta tiene subrutas, crear un dropdown
      if (route.subroutes && route.subroutes.length > 0) {
        const dropdownLink = createDropdownLinkNavigate(route);
        sidebar.appendChild(dropdownLink); // Agregar dropdown al sidebar
      } else {
        // Si no tiene subrutas, crear un enlace simple
        const link = document.createElement('a');
        link.href = route.path;
        link.style.color = 'white';
        link.style.textDecoration = 'none';
        link.style.fontSize = '18px';
        link.style.padding = '10px';
        link.style.display = 'flex';
        link.style.alignItems = 'center';
        link.style.gap = '10px';
        link.style.transition = 'background 0.3s';
        link.style.borderRadius = '5px';
        link.classList.add('sidebar-link'); // Agregamos la clase para poder seleccionar el enlace

        // Aplicar efecto hover desde la función externa
        applyHoverEffect(link);

        // Crear ícono
        const iconContainer = createIcon(route.icon, 24);

        // Crear texto del enlace
        const textContainer = document.createElement('span');
        textContainer.textContent = route.title;
        textContainer.style.fontSize = '18px';
        textContainer.style.color = 'white';

        // Agregar ícono y texto al enlace
        link.appendChild(iconContainer);
        link.appendChild(textContainer);

        // Agregar evento para manejar la navegación y cerrar el sidebar
        link.addEventListener('click', (e) => {
          e.preventDefault();
          store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
          loadPageContent(route.path);

          // Marcar este enlace como activo y guardar la ruta en localStorage
          setActiveLink(link, route.path);

          // Cerrar el sidebar después del clic en móviles
          if (isMobile) {
            closeSidebar();
          }
        });

        // Agregar enlace al sidebar
        sidebar.appendChild(link);
      }
    });

    // Recuperar el enlace activo después de recargar la página
    const activeRoute = localStorage.getItem('activeRoute');
    if (activeRoute) {
      const activeLink = document.querySelector(
        `.sidebar-link[href='${activeRoute}']`
      );
      if (activeLink) {
        setActiveLink(activeLink, activeRoute); // Establecer el enlace activo después de la recarga
      }
    }
  }

  // Evento de cambio de tamaño (resize)
  window.addEventListener('resize', () => {
    console.log('resize event triggered');
    const isMobile = window.innerWidth <= 768;

    // Si el tamaño es móvil, cerrar el sidebar si está abierto
    if (isMobile && isSidebarOpen) {
      closeSidebar(); // Cerrar el sidebar si está abierto en móviles
    }

    // Si no está autenticado, el sidebar permanecerá oculto
    if (!isAuthenticated) {
      content.style.marginLeft = '0'; // El contenido no se moverá
    } else {
      if (isMobile) {
        // En móvil, no mover el contenido y el sidebar permanecerá oculto
        content.style.marginLeft = '0';
      } else {
        side.style.transform = 'translateX(0)'; // En escritorio, el sidebar siempre visible
        content.style.marginLeft = '250px'; // Mover el contenido en escritorio
      }
    }

    console.log(
      'resize event: content.style.marginLeft',
      content.style.marginLeft
    );
  });

  // Inicialización
  applySidebarStyles(side, content, navbar, footer, isSidebarOpen, isMobile); // Llamamos a la función externa para aplicar estilos
  addLinksToSidebar(routes, side);
}
