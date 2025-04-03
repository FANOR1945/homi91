// sidebarStyles.js

export function applySidebarStyles(
  side,
  content,
  navbar,
  footer,
  isSidebarOpen,
  isMobile,
  isAuthenticated
) {
  side.style.position = 'fixed'; // Sidebar siempre fijo en la pantalla
  side.style.left = '0'; // Sidebar alineado a la izquierda
  side.style.width = '250px'; // Ancho fijo
  side.style.top = `${navbar.offsetHeight}px`;

  // Ajustar la altura sin exceder la pantalla
  side.style.height = `calc(100vh - ${
    navbar.offsetHeight + footer.offsetHeight
  }px)`;

  side.style.zIndex = '1000';
  side.style.padding = '10px';
  side.style.border = '3px solid yellow';
  side.style.backgroundColor = '#130242';
  side.style.flexDirection = 'column';

  // Asegurar el desplazamiento correcto dentro del sidebar
  side.style.overflowY = 'auto'; // Habilita scroll si hay contenido extra
  side.style.overflowX = 'hidden'; // Evita desplazamiento horizontal

  // Aplicar transformación para ocultar o mostrar el sidebar
  side.style.transition = 'transform 0.3s ease'; // Animación suave

  // Mover el contenido en escritorio
  if (isMobile || !isSidebarOpen) {
    content.style.marginLeft = '0'; // El contenido no se moverá en móviles
  } else if (isAuthenticated) {
    content.style.marginLeft = '270px'; // Mover el contenido en escritorio
  } else {
    side.style.transform = 'translateX(-270px)'; // Sidebar oculto
    content.style.marginLeft = '0'; // El contenido no se moverá en escritorio
  }

  console.log(
    'applySidebarStyles: content.style.marginLeft',
    content.style.marginLeft
  );
}
