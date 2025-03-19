// addLinksToElement.js



import { createLinkContainer } from './linkContainer.js';
import { store } from '../../../../store/index.js';
import { loadPageContent } from '../../../../utils/storageUtils.js';
import { setActiveLink } from '../../../../utils/hoverEffect.js';
import { closeElement } from '../utils/index.js';
import { closeParentMenus } from './closeParenthSubMenus.js';
import { closeAllSubmenus } from './closeAllSubMenus.js';

/**
 * Agrega los enlaces a un contenedor de elementos.
 * @param {Array} routes - Las rutas que serán procesadas.
 * @param {HTMLElement} element - El elemento contenedor de enlaces.
 * @param {boolean} isMobile - Indica si es en un dispositivo móvil.
 * @param {function} setIsOpen - Función para manejar el estado de apertura.
 * @param {string} elementLink - Clase para el enlace.
 */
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
          console.log('Clic en la flecha');
          e.preventDefault();
          const isOpen = subroutesContainer.style.display === 'block';
          console.log('isOpen', isOpen);

          if (isOpen) {
            closeAllSubmenus(subroutesContainer);
            console.log('Submenú cerrado:', subroutesContainer);
          } else {
            console.log('Submenú abierto:', subroutesContainer);
          }

          subroutesContainer.style.display = isOpen ? 'none' : 'block';
          arrowIcon.style.transform = isOpen
            ? 'rotate(0deg)'
            : 'rotate(180deg)';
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
        console.log('Clic en enlace sin subrutas:', route.path);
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
