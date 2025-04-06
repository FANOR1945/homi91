export function applySidebarStyles(
  side,
  content,
  navbar,
  footer,
  isSidebarOpen,
  isMobile,
  isAuthenticated
) {
  // Establecer la transición más rápida si no está autenticado
  const transitionSpeed = isAuthenticated ? '0.3s' : '0.1s'; // Más rápido si no autenticado
  // Lógica en escritorio (sidebar sticky)
  side.style.top = `${navbar.navbarHeight}px`; // Colocar el sidebar debajo del navbar
  // Estilos base del sidebar
  side.style.width = '250px';
  side.style.left = '0';
  side.style.padding = '8px';
  side.style.border = '3px solid yellow';
  side.style.backgroundColor = '#130242';
  side.style.flexDirection = 'column';
  side.style.borderRight = '2px solid yellow';
  side.style.overflow = 'auto';

  // Aplicar la transición
  side.style.transition = `transform ${transitionSpeed} ease`;
  content.style.transition = `margin-left ${transitionSpeed} ease`;

  // Control de visibilidad coy transición del sidebar
  if (isAuthenticated) {
    // Si está autenticado, controlar la visibilidad del sidebar
    side.style.transform = isSidebarOpen
      ? 'translateX(0)'
      : 'translateX(-100%)';
  } else {
    // Si no está autenticado, ocultar el sidebar rápidamente
    side.style.transform = 'translateX(-100%)'; // Sidebar fuera de la vista
    content.style.marginLeft = '0'; // El contenido no tiene margen
  }

  // Lógica en móvil
  if (isMobile) {
    side.style.position = 'fixed'; // El sidebar es fijo en móviles

    content.style.marginLeft = '0'; // El contenido no tiene margen en móviles
  } else {
    // side.style.position = 'absolute';

    // El sidebar es fijo en móviles
    content.style.marginLeft = isSidebarOpen ? `${sidebarWidth + 20}px` : '0'; // El contenido se ajusta al sidebar
  }
}
