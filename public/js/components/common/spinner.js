export function showSpinner() {
  // Obtener alturas de navbar y footer
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');

  const navbarHeight = navbar ? navbar.offsetHeight : 0;
  const footerHeight = footer ? footer.offsetHeight : 0;

  // Calcular altura disponible
  const availableHeight = window.innerHeight - (navbarHeight + footerHeight);

  // Crear overlay (fondo semitransparente)
  const overlay = document.createElement('div');
  overlay.id = 'loading-overlay';
  Object.assign(overlay.style, {
    position: 'absolute', // Ahora es relativo al contenido y no cubre todo el viewport
    top: `${navbarHeight}px`, // Comienza después del navbar
    left: '0',
    width: '100%',
    height: `${availableHeight}px`, // Ajustado dinámicamente
    backgroundColor: '#130242', // Fondo oscuro semitransparente
    display: 'flex',
    justifyContent: 'center',

    alignItems: 'center',
    zIndex: '2000',
    transition: 'opacity 0.3s ease-in-out',
  });

  // Crear spinner dentro del overlay
  const spinner = document.createElement('div');
  spinner.id = 'spinner';
  Object.assign(spinner.style, {
    border: '8px solid #f3f3f3',
    borderTop: '8px solid #3498db',
    borderRadius: '50%',
    width: '60px',
    height: '60px',
    animation: 'spin 1s linear infinite',
  });

  // Definir la animación del spinner
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(styleSheet);

  overlay.appendChild(spinner);
  document.body.appendChild(overlay);
}

export function hideSpinner() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.style.opacity = '0'; // Animación de salida
    setTimeout(() => overlay.remove(), 300); // Eliminar después de la animación
  }
}
