import { hideSpinner, showSpinner } from '../components/common/spinner.js';
import { store } from '../store/index.js';

export function handleActiveLink(link, path) {
  const state = store.getState();
  if (state.currentPath === path) {
    link.classList.add('active');
    link.style.color = 'yellow';
  } else {
    link.classList.remove('active');
    link.style.color = 'white';
  }
}

// Función para manejar el comportamiento 'hover'
export function handleHoverEffect(link, path) {
  link.addEventListener('mouseover', () => {
    link.style.color = 'yellow'; // Cambia el color al pasar el mouse
    link.style.background = 'rgba(255, 255, 255, 0.2)';
  });

  link.addEventListener('mouseout', () => {
    const state = store.getState();
    if (state.currentPath === path) {
      link.style.color = 'yellow'; // Mantiene el color si es la ruta activa
    } else {
      link.style.color = 'white'; // Vuelve al color original si no es la ruta activa
    }
  });
}
// Función para desplazar la vista a un elemento con un hash
export const scrollToHash = (hash) => {
  const offset = 70; // Ajusta el offset según el header
  const targetElement = document.querySelector(hash);

  if (targetElement) {
    const elementPosition =
      targetElement.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
    console.log(`Scrolling to target element: ${hash}`);
  } else {
    console.warn('Elemento de destino no encontrado:', hash);
  }
};

export const executeScripts = (container) => {
  const scripts = container.querySelectorAll('script');
  scripts.forEach((script) => {
    const newScript = document.createElement('script');
    newScript.type = script.type || 'text/javascript';
    if (script.src) {
      newScript.src = script.src;
      newScript.onload = () => console.log(`${script.src} loaded.`);
    } else {
      newScript.text = script.textContent || script.innerHTML;
    }
    document.body.appendChild(newScript);
  });
};
export const loadPageContent = async (url, addToHistory = false) => {
  showSpinner(); // Mostrar el spinner antes de cargar el contenido

  const MIN_SPINNER_TIME = 1000; // Tiempo mínimo de visualización (1s)
  const startTime = Date.now();

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const text = await response.text();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = text;

    // Limpiar el contenido previo en el contenedor
    const contentContainer = document.getElementById('content');
    if (contentContainer) {
      contentContainer.innerHTML = ''; // Limpiar contenido previo
    }

    // Incluir el nuevo contenido
    contentContainer.innerHTML = tempDiv.querySelector('#content').innerHTML;

    // Actualizar el título de la página
    document.title = tempDiv.querySelector('title')?.innerText || url;

    // Ejecutar scripts
    executeScripts(tempDiv);

    // Agregar al historial de navegación si es necesario
    if (addToHistory) {
      history.pushState({ url: url }, '', url);
    }

    // Desplazarse a un hash si está presente en la URL
    const hashIndex = url.indexOf('#');
    if (hashIndex !== -1) {
      const hash = url.substring(hashIndex);
      scrollToHash(hash);
    }
  } catch (error) {
    console.error('Error al cargar contenido:', error);
  } finally {
    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, MIN_SPINNER_TIME - elapsedTime);

    setTimeout(() => {
      hideSpinner();
    }, remainingTime);
  }
};
