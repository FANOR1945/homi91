export function applySidebarStyles(
  side,
  content,
  navbar,
  footer,
  isSidebarOpen,
  isMobile,
  isAuthenticated
) {
  const transitionSpeed = isAuthenticated ? '0.3s' : '0.1s';

  // Posición y dimensiones
  side.style.top = `${navbar.offsetHeight}px`;
  side.style.height = `calc(100vh - ${
    navbar.offsetHeight + footer.offsetHeight
  }px)`;
  side.style.position = 'absolute';
  side.style.zIndex = '1000';
  side.style.width = '260px';
  side.style.left = '0';

  // Estilos visuales pro
  side.style.backgroundColor = '#130242';
  side.style.color = '#fff';
  side.style.borderRadius = '12px 0 0 12px'; // Redondeo elegante al borde izquierdo
  side.style.boxShadow = '4px 0 15px rgba(0,0,0,0.2)'; // Sombra sutil de profundidad
  side.style.borderRight = '1px solid rgba(255, 255, 255, 0.1)'; // Línea ligera

  side.style.padding = '8px';
  side.style.overflowY = 'auto';
  side.style.overflowX = 'hidden';
  side.style.display = isSidebarOpen ? 'flex' : 'none';
  side.style.flexDirection = 'column';
  side.style.backdropFilter = 'blur(4px)'; // Efecto vidrio (opcional)

  // Transiciones suaves
  side.style.transition = `transform ${transitionSpeed} ease, box-shadow ${transitionSpeed}`;
  content.style.transition = `margin-left ${transitionSpeed} ease`;
}
