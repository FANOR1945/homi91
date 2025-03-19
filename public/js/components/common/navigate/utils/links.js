import { store } from '../../../../store/index.js';
import { loadPageContent } from '../../../../utils/storageUtils.js';
import { createIcon } from '../../icon.js';

import {
  applyHoverEffect,
  setActiveLink,
} from '../../../../utils/hoverEffect.js';
import { closeElement } from './index.js';

/**
 * Crea un contenedor de enlace (linkContainer) con icono, texto y posible flecha para submenú.
 * @param {Object} route - Información de la ruta.
 * @param {string} elementLink - Clase que se añadirá al enlace.
 * @param {boolean} hasSubroutes - Indica si tiene subrutas.
 * @returns {HTMLElement} - El contenedor de enlace.
 */
export function createLinkContainer(route, elementLink, hasSubroutes = false) {


  const linkContainer = document.createElement('a');
  linkContainer.href = route.path;
  linkContainer.style.cssText = `
    color: white;
    border: 1px solid white;
    text-decoration: none;
    font-size: 18px;
    padding: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 5px;
    gap: 10px;
    transition: background 0.3s, color 0.3s;
    border-radius: 5px;
  `;
  linkContainer.classList.add(elementLink);

  const contentWrapper = document.createElement('div');
  contentWrapper.style.display = 'flex';
  contentWrapper.style.alignItems = 'center';
  contentWrapper.style.gap = '10px';

  const iconContainer = createIcon(route.icon, 24);
  contentWrapper.appendChild(iconContainer);

  const textContainer = document.createElement('span');
  textContainer.textContent = route.title;
  textContainer.style.color = 'white';
  contentWrapper.appendChild(textContainer);

  linkContainer.appendChild(contentWrapper);

  let arrowIcon = null;
  if (hasSubroutes) {
    arrowIcon = createIcon('🔺', 12, 'white', 'triangle');
    arrowIcon.style.transition = 'transform 0.3s ease';
    linkContainer.appendChild(arrowIcon);
    applyHoverEffect(arrowIcon);
  }

  applyHoverEffect(linkContainer);

 
  return { linkContainer, arrowIcon };
}

export function addLinksToElement(
  routes,
  element,
  isMobile,
  setIsOpen,
  elementLink
) {
 
  element.innerHTML = '';

  routes.forEach((route) => {
 

    const { linkContainer, arrowIcon } = createLinkContainer(
      route,
      elementLink,
      !!route.subroutes?.length
    );
    element.appendChild(linkContainer);

    if (route.subroutes?.length) {
    

      const subroutesContainer = document.createElement('div');
      subroutesContainer.style.cssText = `
        display: none;
        padding-left: 20px;
        margin-top: 5px;
      `;

      addLinksToElement(
        route.subroutes,
        subroutesContainer,
        isMobile,
        setIsOpen,
        elementLink
      );
      element.appendChild(subroutesContainer);

   linkContainer.addEventListener('click', (e) => {
   

     if (e.target === arrowIcon) {
       console.log('Clic en la flecha'); // Depuración cuando se hace clic en la flecha
       e.preventDefault();
       const isOpen = subroutesContainer.style.display === 'block';
       console.log('isOpen', isOpen)

       if (isOpen) {
         closeAllSubmenus(subroutesContainer);
         console.log('Submenú cerrado:', subroutesContainer); // Depuración al cerrar el submenú
       } else {
         console.log('Submenú abierto:', subroutesContainer); // Depuración al abrir el submenú
       }

       // Alterna la visibilidad y rotación de la flecha
       subroutesContainer.style.display = isOpen ? 'none' : 'block';
       arrowIcon.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
     } else {
       e.preventDefault();
       store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
       loadPageContent(route.path);
       setActiveLink(linkContainer, route.path, `.${elementLink}`);
       if (isMobile) closeElement(side, content, isMobile, setIsOpen);

       closeParentMenus(linkContainer);
     }
   });


    } else {
      linkContainer.addEventListener('click', (e) => {
        console.log('Clic en enlace sin subrutas:', route.path); // Depuración de clic sin subrutas
        e.preventDefault();
        store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
        loadPageContent(route.path);
        setActiveLink(linkContainer, route.path, `.${elementLink}`);
        if (isMobile) closeElement(side, content, isMobile, setIsOpen);

        closeParentMenus(linkContainer);
      });
    }
  });

  const activeRoute = localStorage.getItem('activeRoute');
  if (activeRoute) {
    const activeLink = document.querySelector(
      `.${elementLink}[href='${activeRoute}']`
    );
    if (activeLink) setActiveLink(activeLink, activeRoute, `.${elementLink}`);
  }

 
}


/**
 * Cierra todos los submenús dentro de un contenedor dado.
 * @param {HTMLElement} parentContainer - Contenedor principal que contiene submenús.
 */
function closeAllSubmenus(parentContainer) {
  console.log(
    'Cerrando todos los submenús dentro del contenedor:',
    parentContainer
  ); // Depuración al cerrar submenús

  const allSubmenus = parentContainer.querySelectorAll('div');
  allSubmenus.forEach((submenu) => {
    submenu.style.display = 'none';
   
  });

  const allArrows = parentContainer.querySelectorAll(
    'span[style*="rotate(180deg)"]'
  );
  allArrows.forEach((arrow) => {
    arrow.style.transform = 'rotate(0deg)';
    console.log('Flecha rotada a su posición inicial:', arrow); // Depuración de cada flecha rotada
  });
}


/**
 * 🔥 Cierra el submenú y propaga el cierre hasta el padre
 * @param {HTMLElement} element - Elemento hijo que activó el cierre.
 */
function closeParentMenus(element) {
  let parent = element.parentElement;


  while (parent) {
    if (
      parent.tagName.toLowerCase() === 'div' &&
      parent.style.display === 'block'
    ) {
      parent.style.display = 'none';

    }

    const arrowIcon = parent.querySelector('span[style*="rotate(180deg)"]');
    if (arrowIcon) {
      arrowIcon.style.transform = 'rotate(0deg)';

    }

    parent = parent.parentElement;
  }
}
