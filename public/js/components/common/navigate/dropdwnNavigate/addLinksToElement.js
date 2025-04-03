import { createLinkContainer } from './linkContainer.js';
import { store } from '../../../../store/index.js';
import { loadPageContent } from '../../../../utils/storageUtils.js';
import { setActiveLink } from '../../../../utils/hoverEffect.js';
import { closeElement } from '../utils/index.js';
import { closeParentMenus } from './closeParenthSubMenus.js';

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

    // Depuración: Verifica si arrowIcon fue creado correctamente
    console.log('arrowIcon creado:', arrowIcon);

    if (route.subroutes?.length) {
      const subroutesContainer = document.createElement('div');
      subroutesContainer.style.cssText = `
        display: none;
        flex-direction: column;
        gap: 5px;
        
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
        console.log('Elemento clickeado:', e.target);
        console.log('arrowIcon:', arrowIcon);

        if (e.target === arrowIcon) {
          console.log('Clic en la flecha detectado.');
          e.preventDefault();
          const isOpenSubmenu = subroutesContainer.style.display === 'none';
          console.log('isOpenSubmenu:', isOpenSubmenu);

          // Alterna la visibilidad y rotación de la flecha
          subroutesContainer.style.display = isOpenSubmenu ? 'flex' : 'none';
          arrowIcon.style.transform = isOpenSubmenu
            ? 'rotate(0deg)'
            : 'rotate(180deg)';

          console.log(
            'Estado final de subroutesContainer:',
            subroutesContainer.style.display
          );
          console.log(
            'Rotación final de arrowIcon:',
            arrowIcon.style.transform
          );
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

        // Cierra todos los submenús abiertos antes de cambiar la ruta
        closeParentMenus(linkContainer);

        store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
        loadPageContent(route.path);
        setActiveLink(linkContainer, route.path, `.${elementLink}`);

        if (isMobile) closeElement(side, content, isMobile, setIsOpen);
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
