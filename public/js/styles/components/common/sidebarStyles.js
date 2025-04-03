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
  side.style.height = `calc(100vh - ${
    navbar.offsetHeight + footer.offsetHeight
  }px)`;
  side.style.zIndex = '1000';
  //padding
  side.style.padding = ' 10px';
  side.style.border='1px solid white'

  side.style.backgroundColor = 'red';
  side.style.flexDirection = 'column';
  side.style.transform = isSidebarOpen ? 'translateX(0)' : 'translateX(-270px)'; // Mostrar si está abierto

  // Mover el contenido en escritorio
  if (isMobile || !isSidebarOpen) {
    content.style.marginLeft = '0'; // El contenido no se moverá en móviles
  } else if(isAuthenticated) {
    content.style.marginLeft = '270px'; // Mover el contenido en escritorio
  }else{
    side.style.transform = 
       'translateX(-270px)'; // Mostrar si está abierto
    content.style.marginLeft = '0'; // El contenido no se moverá en escritorio
  }

  console.log(
    'applySidebarStyles: content.style.marginLeft',
    content.style.marginLeft
  );
}
