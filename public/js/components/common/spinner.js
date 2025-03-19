export function showSpinner() {
  // Obtener alturas de navbar, footer y sidebar
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  const side = document.getElementById('side'); // Sidebar

  const navbarHeight = navbar ? navbar.offsetHeight : 0;
  const footerHeight = footer ? footer.offsetHeight : 0;
  const sideWidth = side ? side.offsetWidth : 0; // Ancho del sidebar
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  // Calcular altura disponible
  const availableHeight = window.innerHeight - (navbarHeight + footerHeight);

  // Crear overlay (fondo semitransparente)
  const overlay = document.createElement('div');
  overlay.id = 'loading-overlay';
  Object.assign(overlay.style, {
    position: 'absolute', // Ahora es relativo al contenido y no cubre todo el viewport
    top: `${navbarHeight}px`, // Comienza después del navbar
    left: '0', // Empieza desde el lado izquierdo de la ventana
    width: '100%', // Ocupa todo el ancho si es móvil
    height: `${availableHeight}px`, // Ajustado dinámicamente
    backgroundColor: '#130242',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: '2000',
    transition: 'opacity 0.3s ease-in-out',
  });

  // Si el ancho de la ventana es mayor a 768px, restamos el ancho del sidebar
  if (window.innerWidth > 768 &&isAuthenticated) {
    overlay.style.left = `${sideWidth}px`; // Inicia después del sidebar
    overlay.style.width = `calc(100% - ${sideWidth}px)`; // Resta el ancho del sidebar
  }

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
    setTimeout(() => overlay.remove(), 2000); // Eliminar después de la animación
  }
}
