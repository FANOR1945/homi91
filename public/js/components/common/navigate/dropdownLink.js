import {
  handleActiveLink,
  handleHoverEffect,
  loadPageContent, // Función que maneja la carga de contenido
} from '../../../utils/storageUtils.js';
import { createIcon } from '../icon.js';

/**
 * Crea un dropdown de navegación de forma recursiva.
 * @param {Object} route - Ruta principal con subrutas.
 * @param {boolean} isMouseEnterEnabled - Si es `true`, el submenú se muestra al pasar el mouse. Si es `false`, solo con clic.
 * @param {boolean} isMouseLeaveEnabled - Si es `true`, el submenú se cierra cuando el mouse sale del contenedor.
 * @param {number} level - Nivel de anidación del submenú, usado para asignar colores diferentes.
 * @returns {HTMLElement} - Contenedor del dropdown.
 */
export function createDropdownLinkNavigate(
  route,
  isMouseEnterEnabled = false,
  isMouseLeaveEnabled = false,
  level = 0
) {
  const dropdownContainer = document.createElement('div');
  dropdownContainer.classList.add('dropdown-container');
  dropdownContainer.style.position = 'relative';
  dropdownContainer.style.display = 'flex';
  dropdownContainer.style.alignItems = 'center';
  dropdownContainer.style.gap = '2px';
  dropdownContainer.style.padding = '8px 0px';
  dropdownContainer.style.borderRadius = '5px';

  // Crear un contenedor para el ícono y el enlace
  const linkContainer = document.createElement('div');
  linkContainer.style.display = 'flex';
  linkContainer.style.alignItems = 'center';
  linkContainer.style.gap = '10px'; // Espacio entre el ícono y el texto

  // Crear el enlace principal
  const link = document.createElement('a');
  link.href = route.path;
  link.textContent = route.title;
  link.style.color = 'white';
  link.style.textDecoration = 'none';
  link.style.fontSize = '18px';
  link.style.display = 'inline-block';
  link.style.padding = '5px 10px';

  // Crear el ícono y envolverlo con el enlace
  const iconContainer = createIcon(route.icon, 20); // Usar la función para crear el ícono
  linkContainer.appendChild(iconContainer); // Añadir el ícono
  linkContainer.appendChild(link); // Añadir el enlace

  // Aplicar las interacciones
  handleActiveLink(link, route.path);
  handleHoverEffect(link);

  link.addEventListener('click', (e) => {
    e.preventDefault();
    loadPageContent(route.path);
    closeSubmenusUpwards(dropdownContainer);
  });

  // Crear la flecha para el submenú, solo si la ruta tiene subrutas
  const arrow = document.createElement('span');
  if (route.subroutes && route.subroutes.length > 0) {
    arrow.textContent = ' ▶';
    arrow.style.fontSize = '15px';
    arrow.style.position = 'absolute';
    arrow.style.right = '0px';
    arrow.style.transform = 'rotate(0deg)';
    arrow.style.transition = 'transform 0.3s ease';
    arrow.style.transformOrigin = 'center';
    arrow.style.cursor = 'pointer';
    arrow.style.padding = '5px';
    arrow.style.color = 'white';
    handleHoverEffect(arrow);
    handleActiveLink(arrow, route.path);
  }

  // Submenú contenedor, solo si la ruta tiene subrutas
  const subMenu = document.createElement('div');
  if (route.subroutes && route.subroutes.length > 0) {
    subMenu.classList.add('submenu');
    subMenu.style.display = 'none';
    subMenu.style.position = 'absolute';
    subMenu.style.top = '100%';
    subMenu.style.left = '0';
    subMenu.style.padding = '5px 0px';
    subMenu.style.borderRadius = '5px';
    subMenu.style.zIndex = '1000';
    subMenu.style.width = '100%';

    // Colores de fondo
    const backgroundColors = ['#222', '#333', '#444', '#555', '#666'];
    subMenu.style.backgroundColor =
      backgroundColors[level] || backgroundColors[backgroundColors.length - 1];

    // Recursión para manejar subrutas y submenús
    route.subroutes.forEach((subroute) => {
      const nestedDropdown = createDropdownLinkNavigate(
        subroute,
        isMouseEnterEnabled,
        isMouseLeaveEnabled,
        level + 1
      );
      subMenu.appendChild(nestedDropdown);
    });
  }

  // Propagación de eventos de clic
  function closeSubmenusUpwards(currentDropdown) {
    const subMenu = currentDropdown.querySelector('.submenu');
    if (subMenu) {
      subMenu.style.display = 'none';
    }
    const arrow = currentDropdown.querySelector('span');
    if (arrow) {
      arrow.textContent = ' ▶';
    }

    const parentDropdown = currentDropdown.parentElement.closest(
      '.dropdown-container'
    );
    if (parentDropdown) {
      closeSubmenusUpwards(parentDropdown);
    }
  }

  // Habilitar la propagación en mouse enter / leave
  if (isMouseEnterEnabled) {
    dropdownContainer.addEventListener('mouseenter', () => {
      if (subMenu) subMenu.style.display = 'block';
      if (arrow) arrow.textContent = ' ▼';
    });

    if (isMouseLeaveEnabled) {
      dropdownContainer.addEventListener('mouseleave', () => {
        closeSubmenusUpwards(dropdownContainer);
      });

      if (subMenu) {
        subMenu.addEventListener('mouseenter', () => {
          subMenu.style.display = 'block';
          arrow.textContent = ' ▼';
        });

        subMenu.addEventListener('mouseleave', () => {
          closeSubmenusUpwards(dropdownContainer);
        });
      }
    }
  } else {
    if (arrow) {
      arrow.addEventListener('click', (e) => {
        e.stopPropagation();
        if (subMenu) {
          subMenu.style.display =
            subMenu.style.display === 'block' ? 'none' : 'block';
          arrow.textContent = subMenu.style.display === 'block' ? ' ▼' : ' ▶';
        }
      });
    }
  }

  // Manejo del mouse out
  dropdownContainer.addEventListener('mouseleave', () => {
    if (isMouseEnterEnabled && isMouseLeaveEnabled) {
      closeSubmenusUpwards(dropdownContainer);
    }
  });

  // Añadir a contenedor principal
  dropdownContainer.appendChild(linkContainer);
  if (arrow) dropdownContainer.appendChild(arrow); // Solo añadir flecha si tiene subrutas
  if (subMenu) dropdownContainer.appendChild(subMenu); // Solo añadir submenú si tiene subrutas

  return dropdownContainer;
}
