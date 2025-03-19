// import { applyHoverEffect, setActiveLink } from '../../../utils/hoverEffect.js';
// import { loadPageContent } from '../../../utils/storageUtils.js';
// import { createIcon } from '../icon.js';

// /**
//  * Crea un dropdown de navegación de forma recursiva.
//  * @param {Object} route - Ruta principal con subrutas.
//  * @param {boolean} isMouseEnterEnabled - Si es `true`, el submenú se muestra al pasar el mouse. Si es `false`, solo con clic.
//  * @param {boolean} isMouseLeaveEnabled - Si es `true`, el submenú se cierra cuando el mouse sale del contenedor.
//  * @param {number} level - Nivel de anidación del submenú, usado para asignar colores diferentes.
//  * @returns {HTMLElement} - Contenedor del dropdown.
//  */
// export function createDropdownLinkNavigate(
//   route,
//   isMouseEnterEnabled = false,
//   isMouseLeaveEnabled = false,
//   level = 0
// ) {
//   const dropdownContainer = document.createElement('div');
//   dropdownContainer.classList.add('dropdown-container');
//   dropdownContainer.style.position = 'relative';
//   dropdownContainer.style.display = 'flex';
//   dropdownContainer.style.alignItems = 'center';
//   dropdownContainer.style.border = '1px solid white';
//   dropdownContainer.style.marginBottom = '5px';
//   dropdownContainer.style.padding = '10px';
//   dropdownContainer.style.borderRadius = '5px';
//   dropdownContainer.style.cursor = 'pointer';

//   // Crear un contenedor para el icono, el enlace y la flecha
//   const linkContent = document.createElement('div');
//   linkContent.style.display = 'flex';
//   linkContent.style.alignItems = 'center';
//   linkContent.style.flexGrow = 1; // Esto asegura que ocupe el espacio disponible

//   // Crear el enlace principal
//   const link = document.createElement('a');
//   link.href = route.path;
//   link.textContent = route.title;
//   link.style.color = 'white';
//   link.style.textDecoration = 'none';
//   link.style.fontSize = '18px';
//   link.style.border = '1px solid white';
//   link.style.display = 'inline-block';

//   // Crear el ícono y envolverlo con el enlace
//   const iconContainer = createIcon(route.icon, 24); // Usar la función para crear el ícono
//   linkContent.appendChild(iconContainer); // Añadir el ícono
//   linkContent.appendChild(link); // Añadir el enlace
//   applyHoverEffect(link, false);
//   applyHoverEffect(dropdownContainer);

//   // Crear la flecha para el submenú, solo si la ruta tiene subrutas
//   const arrowContainer = document.createElement('div');
//   const arrow = document.createElement('span');
//   if (route.subroutes && route.subroutes.length > 0) {
//     arrow.textContent = ' ▶';
//     arrow.style.fontSize = '15px';
//     arrow.style.transform = 'rotate(0deg)';
//     arrow.style.transition = 'transform 0.3s ease';
//     arrow.style.transformOrigin = 'center';
//     arrow.style.cursor = 'pointer';
//     arrow.style.padding = '5px';
//     arrow.style.color = 'white';
//     applyHoverEffect(arrow, false);
//   }

//   // Submenú contenedor, solo si la ruta tiene subrutas
//   const subMenu = document.createElement('div');
//   if (route.subroutes && route.subroutes.length > 0) {
//     subMenu.classList.add('submenu');
//     subMenu.style.display = 'none';
//     subMenu.style.position = 'absolute';
//     subMenu.style.top = '100%';
//     subMenu.style.left = '0';
//     subMenu.style.padding = '5px 0px';
//     subMenu.style.borderRadius = '5px';
//     subMenu.style.zIndex = '1000';
//     subMenu.style.width = '100%';

//     // Colores de fondo
//     const backgroundColors = ['#222', '#333', '#444', '#555', '#666'];
//     subMenu.style.backgroundColor =
//       backgroundColors[level] || backgroundColors[backgroundColors.length - 1];

//     // Recursión para manejar subrutas y submenús
//     route.subroutes.forEach((subroute) => {
//       const nestedDropdown = createDropdownLinkNavigate(
//         subroute,
//         isMouseEnterEnabled,
//         isMouseLeaveEnabled,
//         level + 1
//       );
//       subMenu.appendChild(nestedDropdown);
//     });
//   }

//   // Función para abrir/cerrar el submenú
//   const toggleSubMenu = () => {
//     if (subMenu) {
//       const isVisible = subMenu.style.display === 'block';
//       subMenu.style.display = isVisible ? 'none' : 'block';
//       if (arrow) arrow.textContent = isVisible ? ' ▶' : ' ▼';
//       // Rotar la flecha
//       arrow.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(90deg)';
//     }
//   };

//   // Manejar el clic en el contenedor principal (solo redirige a la ruta)
//   link.addEventListener('click', (e) => {
//     e.preventDefault();
//     loadPageContent(route.path);
//     closeSubmenusUpwards(dropdownContainer);
//   });

//   // Manejar el clic en el ícono de flecha (abre/cierra el submenú)
//   if (arrow) {
//     arrow.addEventListener('click', (e) => {
//       e.stopPropagation(); // Evitar que el evento se propague
//       toggleSubMenu(); // Abrir/cerrar el submenú al hacer clic en el ícono de flecha
//     });
//   }

//   // Función para cerrar submenús superiores
//   function closeSubmenusUpwards(currentDropdown) {
//     const subMenu = currentDropdown.querySelector('.submenu');
//     if (subMenu) {
//       subMenu.style.display = 'none';
//     }

//     const parentDropdown = currentDropdown.parentElement.closest(
//       '.dropdown-container'
//     );
//     if (parentDropdown) {
//       closeSubmenusUpwards(parentDropdown);
//     }
//   }

//   // Añadir a contenedor principal
//   dropdownContainer.appendChild(linkContent);
//   if (arrow) arrowContainer.appendChild(arrow); // Solo añadir flecha si tiene subrutas
//   if (arrow) dropdownContainer.appendChild(arrowContainer); // Añadir el contenedor de la flecha
//   if (subMenu) dropdownContainer.appendChild(subMenu); // Solo añadir submenú si tiene subrutas

//   return dropdownContainer;
// }


// // import { store } from '../../../../store/index.js';
// // import { loadPageContent } from '../../../../utils/storageUtils.js';
// // import { createIcon } from '../../icon.js';
// // import { createDropdownLinkNavigate } from '../dropdownLink.js';
// // import {
// //   applyHoverEffect,
// //   setActiveLink,
// // } from '../../../../utils/hoverEffect.js';
// // import { closeElement } from './index.js';

// // export function addLinksToElement(
// //   routes,
// //   element,
// //   isMobile,
// //   setIsOpen,
// //   elementLink
// // ) {
// //   element.innerHTML = '';

// //   routes.forEach((route) => {
// //     const linkContainer = route.subroutes?.length
// //       ? createDropdownLinkNavigate(route)
// //       : document.createElement('a');

// //     if (!route.subroutes?.length) {
// //       linkContainer.href = route.path;
// //       linkContainer.style.cssText = ` 
// //         color: white;
// //         border: 1px solid white;
// //         text-decoration: none;
// //         font-size: 18px;
// //         padding:  10px;
// //         display: flex;
// //         margin-bottom: 5px;
// //         align-items: center;
// //         gap: 10px;
// //         transition: background 0.3s, color 0.3s;
// //         border-radius: 5px;
// //       `;
// //       linkContainer.classList.add(elementLink);
// //       applyHoverEffect(linkContainer);

// //       const iconContainer = createIcon(route.icon, 24);
// //       const textContainer = document.createElement('span');
// //       textContainer.textContent = route.title;
// //       textContainer.style.color = 'white';

// //       linkContainer.append(iconContainer, textContainer);

// //       linkContainer.addEventListener('click', (e) => {
// //         e.preventDefault();
// //         store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
// //         loadPageContent(route.path);
// //         setActiveLink(linkContainer, route.path, `.${elementLink}`); // ✅ Se asegura que el anterior se desactive
// //         if (isMobile) closeElement(side, content, isMobile, setIsOpen);
// //       });
// //     }

// //     element.appendChild(linkContainer);
// //   });

// //   // Restaurar el enlace activo tras recargar la página
// //   const activeRoute = localStorage.getItem('activeRoute');
// //   if (activeRoute) {
// //     const activeLink = document.querySelector(
// //       `.${elementLink}[href='${activeRoute}']`
// //     );
// //     if (activeLink) setActiveLink(activeLink, activeRoute, `.${elementLink}`);
// //   }
// // }
