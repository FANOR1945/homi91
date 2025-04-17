import { createLinkContainer } from './linkContainer.js';
import { setActiveLink } from '../../../../utils/hoverEffect.js';
import { closeParentMenus } from './closeParenthSubMenus.js';
import {
  resetPageData,
  setCurrentPath,
} from '../../../../actions/dispatchActions.js';
import { loadContent } from '../../../../utils/configUtils.js';
import { store } from '../../../../store/index.js';

/**
 * Carga contenido y datos desde la API según la ruta seleccionada.
 * @param {string} routePath - La ruta a cargar.
 */
async function handleRouteClick(routePath) {
  store.dispatch(resetPageData()); // Limpiar el store antes de continuar
  setCurrentPath(routePath);
  await loadContent(routePath); // Carga el HTML

  let retries = 10;
  const expectedPath = routePath;

  const checkEndpointUpdate = () => {
    const { typeEndpoint, currentPath } = store.getState().pageData;
    console.log('🔄 currentPath', currentPath);
    return currentPath === expectedPath && typeEndpoint;
  };

  while (retries > 0) {
    const typeEndpoint = checkEndpointUpdate();
    if (typeEndpoint) {
      console.log('✅ Nuevo typeEndpoint detectado en store:', typeEndpoint);
      break; // ⛔ Ya no llamamos loadItems ni render aquí
    }

    await new Promise((resolve) => setTimeout(resolve, 100));
    retries--;
  }

  if (retries === 0) {
    console.error(
      '❌ No se pudo obtener typeEndpoint después de varios intentos.'
    );
  }
}

/**
 * Agrega enlaces al contenedor de navegación.
 */
export function addLinksToElement(
  routes,
  element,
  isMobile,
  setIsOpen,
  elementLink
) {
  routes.forEach((route) => {
    const { linkContainer, arrowIcon } = createLinkContainer(
      route,
      elementLink,
      !!route.subroutes?.length
    );
    element.appendChild(linkContainer);

    if (route.subroutes?.length) {
      const subroutesContainer = document.createElement('div');
      subroutesContainer.style.cssText = `display: none; flex-direction: column; gap: 5px; padding: 0px 5px; margin-top: 5px;`;

      addLinksToElement(
        route.subroutes,
        subroutesContainer,
        isMobile,
        setIsOpen,
        elementLink
      );
      element.appendChild(subroutesContainer);

      linkContainer.addEventListener('click', async (e) => {
        if (e.target === arrowIcon) {
          e.preventDefault();
          const isOpen = subroutesContainer.style.display === 'none';
          subroutesContainer.style.display = isOpen ? 'flex' : 'none';
          arrowIcon.style.transform = isOpen
            ? 'rotate(180deg)'
            : 'rotate(0deg)';
        } else {
          e.preventDefault();
          closeParentMenus(linkContainer);
          await handleRouteClick(route.path);
          setActiveLink(linkContainer, route.path, `.${elementLink}`);
        }
      });
    } else {
      linkContainer.addEventListener('click', async (e) => {
        console.log('Clic en enlace sin subrutas:', route.path); // Aquí está tu console
        e.preventDefault();
        closeParentMenus(linkContainer);
        await handleRouteClick(route.path);
        setActiveLink(linkContainer, route.path, `.${elementLink}`);
      });
    }
  });

  const activeRoute = localStorage.getItem('activeRoute');
  if (activeRoute) {
    const activeLink = document.querySelector(
      `.${elementLink}[href='${activeRoute}']`
    );
    if (activeLink) {
      setActiveLink(activeLink, activeRoute, `.${elementLink}`);
    }
  }
}
