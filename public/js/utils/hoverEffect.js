// src/utils/hoverEffect.js

export function applyHoverEffect(element) {
  element.addEventListener('mouseover', () => {
    // Si no tiene la clase "active", aplicar hover
    if (!element.classList.contains('active')) {
      element.style.background = 'rgba(255, 255, 255, 0.2)';
    }
  });

  element.addEventListener('mouseout', () => {
    // Solo eliminar el fondo si no está activo
    if (!element.classList.contains('active')) {
      element.style.background = 'transparent';
    }
  });
}

// Función para manejar el estado activo
export function setActiveLink(link, routePath) {
  // Guardar la ruta activa en el localStorage
  localStorage.setItem('activeRoute', routePath);

  // Quitar la clase 'active' de todos los enlaces
  const links = document.querySelectorAll('.sidebar-link');
  links.forEach((item) => {
    item.classList.remove('active');
    item.style.background = 'transparent'; // Resetear fondo a transparente
  });

  // Agregar la clase 'active' al enlace clickeado
  link.classList.add('active');
  link.style.background = 'rgba(255, 255, 255, 0.2)'; // Fondo activo
}
