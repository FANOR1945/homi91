import {
  handleActiveLink,
  handleHoverEffect,
  loadPageContent, // Función que maneja la carga de contenido
} from '../../../utils/storageUtils.js';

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

  // Aplicar borde de color al contenedor según el nivel
  // const borderColors = ['#FF5733', '#FFC300', '#DAF7A6', '#33FF57', '#3357FF'];
  // dropdownContainer.style.border = `2px solid ${
  //   borderColors[level] || borderColors[borderColors.length - 1]
  // }`;

  const link = document.createElement('a');
  link.href = route.path;
  link.textContent = route.title;
  link.style.color = 'white';
  link.style.textDecoration = 'none';
  link.style.fontSize = '18px';
  link.style.display = 'inline-block';
  // link.style.border = '1px solid white'; // Borde blanco para mejorar visibilidad
  link.style.padding = '5px 10px';

  handleActiveLink(link, route.path);
  handleHoverEffect(link);

  link.addEventListener('click', (e) => {
    e.preventDefault();
    loadPageContent(route.path);
    closeSubmenusUpwards(dropdownContainer);
  });

  const arrow = document.createElement('span');
  arrow.textContent = ' ▶';
  arrow.style.fontSize = '15px';
  arrow.style.position = 'absolute';
  arrow.style.right = '0px'; // Separar el icono del link
  arrow.style.transform = 'rotate(0deg)';
  arrow.style.transition = 'transform 0.3s ease';
  arrow.style.transformOrigin = 'center';
  arrow.style.cursor = 'pointer';
  arrow.style.padding = '5px';
  arrow.style.color = 'white';
  // arrow.style.border = '1px solid white'; // Borde blanco para mejorar visibilidad
  handleHoverEffect(arrow);
  handleActiveLink(arrow, route.path);

  const subMenu = document.createElement('div');
  subMenu.classList.add('submenu');
  subMenu.style.display = 'none';
  subMenu.style.position = 'absolute';
  subMenu.style.top = '100%';
  subMenu.style.left = '0';
  subMenu.style.padding = '5px 0px';
  subMenu.style.borderRadius = '5px';
  subMenu.style.zIndex = '1000';
  subMenu.style.width = '100%';

  // Aplicamos color de fondo y borde según el nivel
  const backgroundColors = ['#222', '#333', '#444', '#555', '#666'];
  subMenu.style.backgroundColor =
    backgroundColors[level] || backgroundColors[backgroundColors.length - 1];

  // subMenu.style.border = `2px solid ${
  //   borderColors[level] || borderColors[borderColors.length - 1]
  // }`;

  if (route.subroutes && route.subroutes.length > 0) {
    route.subroutes.forEach((subroute) => {
      if (subroute.subroutes && subroute.subroutes.length > 0) {
        const nestedDropdown = createDropdownLinkNavigate(
          subroute,
          isMouseEnterEnabled,
          isMouseLeaveEnabled,
          level + 1
        );
        subMenu.appendChild(nestedDropdown);
      } else {
        const subLink = document.createElement('a');
        subLink.href = subroute.path;
        subLink.textContent = subroute.title;
        subLink.style.color = 'white';
        subLink.style.textDecoration = 'none';
        subLink.style.fontSize = '15px';
        subLink.style.display = 'block';
        subLink.style.padding = '8px 2px';

        handleActiveLink(subLink, subroute.path);
        handleHoverEffect(subLink);

        subLink.addEventListener('click', (e) => {
          e.preventDefault();
          loadPageContent(subroute.path);
          closeSubmenusUpwards(dropdownContainer);
        });

        subMenu.appendChild(subLink);
        // subLink.style.border = '1px solid white'; // Borde blanco
      }
    });
  }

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

  if (isMouseEnterEnabled) {
    dropdownContainer.addEventListener('mouseenter', () => {
      subMenu.style.display = 'block';
      arrow.textContent = ' ▼';
    });

    if (isMouseLeaveEnabled) {
      dropdownContainer.addEventListener('mouseleave', () => {
        closeSubmenusUpwards(dropdownContainer);
      });

      subMenu.addEventListener('mouseenter', () => {
        subMenu.style.display = 'block';
        arrow.textContent = ' ▼';
      });

      subMenu.addEventListener('mouseleave', () => {
        closeSubmenusUpwards(dropdownContainer);
      });
    }
  } else {
    arrow.addEventListener('click', (e) => {
      e.stopPropagation();
      subMenu.style.display =
        subMenu.style.display === 'block' ? 'none' : 'block';
      arrow.textContent = subMenu.style.display === 'block' ? ' ▼' : ' ▶';
    });
  }

  dropdownContainer.addEventListener('mouseleave', () => {
    if (isMouseEnterEnabled && isMouseLeaveEnabled) {
      closeSubmenusUpwards(dropdownContainer);
    }
  });

  dropdownContainer.appendChild(link);
  dropdownContainer.appendChild(arrow);
  dropdownContainer.appendChild(subMenu);

  return dropdownContainer;
}
