// setupSidebar.js
import { store } from '../../../store/index.js';
import { loadPageContent } from '../../../utils/storageUtils.js';
import { createIcon } from '../icon.js';

export function setupSidebar(routes) {
  const side = document.getElementById('side'); // Sidebar
  const menuIcon = document.getElementById('menu-icon'); // Ícono del menú
  const content = document.getElementById('content'); // Contenido principal
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  let isSidebarOpen =
    window.innerWidth > 768 &&
    localStorage.getItem('isAuthenticated') === 'true'; // Abierto solo si está autenticado y en escritorio

  // Verificar si el usuario está autenticado
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  // Aplicar estilos iniciales
  function applySidebarStyles() {
    const isMobile = window.innerWidth <= 768;

    side.style.position = 'fixed'; // Sidebar siempre fijo en la pantalla
    side.style.left = '0'; // Sidebar alineado a la izquierda
    side.style.width = '250px'; // Ancho fijo
    side.style.top = `${navbar.offsetHeight}px`;
    side.style.height = `calc(100vh - ${
      navbar.offsetHeight + footer.offsetHeight
    }px)`;
    side.style.zIndex = '1000';
    side.style.backgroundColor = '#130242';
    side.style.flexDirection = 'column';
    side.style.transform = 'translateX(-250px)'; // Estar oculto por defecto

    // Si el usuario está autenticado y en escritorio, el sidebar se muestra
    if (isAuthenticated && window.innerWidth > 768) {
      side.style.transform = 'translateX(0)';
      content.style.marginLeft = '250px'; // Mover el contenido en escritorio
    } else {
      content.style.marginLeft = '0'; // El contenido no se moverá en móviles
    }

    console.log(
      'applySidebarStyles: content.style.marginLeft',
      content.style.marginLeft
    );
  }

  // Función para abrir el sidebar
  function openSidebar() {
    console.log('openSidebar: Abriendo el sidebar');
    side.style.transform = 'translateX(0)'; // Mostrar sidebar
    if (window.innerWidth > 768) {
      content.style.marginLeft = '250px'; // Mover el contenido hacia la derecha en escritorio
    } else {
      content.style.marginLeft = '0'; // No mover el contenido en móvil
    }
    // El contenido no se moverá en móvil
    isSidebarOpen = true;
    console.log(
      'openSidebar: content.style.marginLeft',
      content.style.marginLeft
    );
  }

  // Función para cerrar el sidebar
  function closeSidebar() {
    console.log('closeSidebar: Cerrando el sidebar');
    side.style.transform = 'translateX(-250px)'; // Ocultar sidebar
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

    const isMobile = window.innerWidth <= 768;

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

  // Agregar enlaces al sidebar
  function addLinksToSidebar(routes, sidebar) {
    sidebar.innerHTML = ''; // Limpiar contenido previo
    routes.forEach((route) => {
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

      // Efecto hover
      link.addEventListener('mouseover', () => {
        link.style.background = 'rgba(255, 255, 255, 0.2)';
      });
      link.addEventListener('mouseout', () => {
        link.style.background = 'transparent';
      });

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

        // Cerrar el sidebar después del clic en móviles
        if (window.innerWidth <= 768) {
          closeSidebar();
        }
      });

      // Agregar enlace al sidebar
      sidebar.appendChild(link);
    });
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
  applySidebarStyles();
  addLinksToSidebar(routes, side);
}
