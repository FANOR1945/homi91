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

    // Si el script tiene un src, copiamos el src y añadimos el evento de carga
    if (script.src) {
      newScript.src = script.src;
      newScript.onload = () => {
        console.log(`${script.src} cargado correctamente.`);
      };
      newScript.onerror = (e) => {
        console.error(`Error al cargar el script: ${script.src}`, e);
      };
    } else {
      // Si no tiene un src, copiamos el texto del script directamente
      newScript.text = script.textContent || script.innerHTML;
    }

    // Añadir el nuevo script al body o donde sea necesario
    document.body.appendChild(newScript);
  });
};
export const loadContent = async (url, addToHistory = false) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const contentType = response.headers.get('content-type');

    if (contentType.includes('application/json')) {
      const data = await response.json();
      console.log('data contentLoad', data);
      document.getElementById('content').innerHTML = data.content;
      document.title = data.title || url;
    } else {
      const text = await response.text();
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = text;
      document.getElementById('content').innerHTML =
        tempDiv.querySelector('#content').innerHTML;
      document.title = tempDiv.querySelector('title')?.innerText || url;
      executeScripts(tempDiv);
    }

    if (addToHistory) {
      history.pushState({ url: url }, '', url);
    }

    const hashIndex = url.indexOf('#');
    if (hashIndex !== -1) {
      const hash = url.substring(hashIndex);
      scrollToHash(hash);
    }
  } catch (error) {
    console.error('Error al cargar contenido:', error);
  }
};
