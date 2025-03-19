export function openElement(element, content, isMobile, setIsOpen) {
  if (!isMobile) {
    content.style.marginLeft = '270px'; // Solo en escritorio
  } else {
    content.style.marginLeft = '0'; // En móvil no necesita margen
  }
  element.style.transform = 'translateX(0)';

  setIsOpen(true);
}

export function closeElement(element, content, isMobile, setIsOpen) {
  element.style.transform = 'translateX(-270px)'; // Se cierra en ambos casos
  content.style.marginLeft = '0'; // Siempre se resetea el margen

  setIsOpen(false);
}

export function toggleElement(element, content, isMobile, isOpen, setIsOpen) {
  if (isOpen) {
    closeElement(element, content, isMobile, setIsOpen);
  } else {
    openElement(element, content, isMobile, setIsOpen);
  }
}
export function setupResize(element, content, isMobile, setIsSidebarOpen) {
  // 📌 Manejar cambio de tamaño de pantalla
  window.addEventListener('resize', () => {
    let newIsMobile = window.innerWidth <= 768;

    if (newIsMobile !== isMobile) {
      isMobile = newIsMobile; // Actualizamos isMobile

      if (isMobile) {
        closeElement(element, content, isMobile, setIsSidebarOpen);
      } else {
        openElement(element, content, isMobile, setIsSidebarOpen);
      }
    }
  });
}

export function toggleSubMenu(subMenu, arrow) {
  const isVisible = subMenu.style.display === 'block';
  subMenu.style.display = isVisible ? 'none' : 'block';
  arrow.textContent = isVisible ? ' ▶' : ' ▼';
  arrow.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(90deg)';
}