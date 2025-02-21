// contentAdjustments.js
export function adjustContentHeight() {
  const content = document.getElementById('content');

  if (window.innerHeight * 0.6 < content.scrollHeight) {
    content.style.overflowY = 'auto';
    content.style.maxHeight = '65vh'; // Máxima altura 65vh
  } else {
    content.style.overflowY = 'hidden'; // No mostrar barra de desplazamiento si no es necesario
    content.style.maxHeight = 'none'; // No limitar la altura
  }
}

export function setupContent() {
  const content = document.getElementById('content');
  content.style.padding = '10vh 0 0 0';
  content.style.textAlign = 'center';
  content.style.backgroundColor = 'yellowGreen';

  adjustContentHeight(); // Ajuste de altura y desplazamiento
}

// Esta función se puede llamar desde el archivo principal para actualizar las alturas
export function adjustStylesOnResize() {
  window.addEventListener('resize', () => {
    adjustContentHeight();
  });
}
