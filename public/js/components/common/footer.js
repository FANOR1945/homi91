import { createModal } from '../custom/modal/index.js';

import { logoutFromAPI } from '../../api/itemsApi.js';
import { closeElement } from './navigate/utils/index.js';
import { store } from '../../store/index.js';
import { createIcon } from './icon.js';
import { applyFooterStyles } from '../../styles/components/common/footerStyles.js';
const state = store.getState().sidebar || {};
const isMobile = window.innerWidth <= 768;

function setIsSidebarOpen(status) {
  state.isSidebarOpen = status;
}

async function handleLogout(side, content) {
  await closeElement(side, content, isMobile, setIsSidebarOpen); // Luego cierra el elemento
  logoutFromAPI();
}
export function setupFooter() {
  const footer = document.getElementById('footer');
  const footerContainer = applyFooterStyles(footer);
  const content = document.getElementById('content');
  const side = document.getElementById('side');
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  const footerTextArray = isAuthenticated
    ? [
        {
          text: 'Descargar',
          icon: '⬇️',
          modalContent: 'Descarga nuestra app aquí.',
        },
        {
          text: 'Ver Estadísticas',
          icon: '📊',
          modalContent: 'Aquí puedes ver las estadísticas de tu cuenta.',
        },
        {
          text: 'Configuración de Privacidad',
          icon: '🔒',
          modalContent: 'Configura tu privacidad aquí.',
        },
        {
          text: 'Cerrar Sesión',
          icon: '🚪',
          modalContent: '¿Seguro que quieres cerrar sesión?',
          actions: [
            {
              label: 'Cerrar sesión',
              onClick: async () => {
                await handleLogout(side, content);
              },
            },
            { label: 'Cancelar' },
          ],
        },
      ]
    : [
        {
          text: 'Política de Privacidad',
          icon: '📄',
          modalContent: 'Aquí va la política de privacidad.',
        },
        {
          text: 'Términos del Servicio',
          icon: '📜',
          modalContent: 'Estos son los términos del servicio.',
        },
        {
          text: 'Contáctanos',
          icon: '✉️',
          modalContent: 'Puedes contactarnos en support@example.com',
        },
        {
          text: 'Sobre Nosotros',
          icon: '💡',
          modalContent: 'Somos una empresa innovadora en tecnología.',
        },
      ];

  footerTextArray.forEach(({ text, icon, modalContent, actions = null }) => {
    const column = document.createElement('div');
    column.style.padding = '10px';
    column.style.flex = '1 1 200px';
    column.style.display = 'flex';
    column.style.justifyContent = 'center';

    const link = document.createElement('a');
    link.href = '#';
    link.style.color = 'white';
    link.style.textDecoration = 'none';
    link.style.cursor = 'pointer';
    link.style.display = 'flex';
    link.style.flexDirection = 'row'; // Asegura que los íconos y el texto estén en fila horizontal
    link.style.alignItems = 'center';
    link.style.justifyContent = 'center';
    link.style.gap = '8px'; // Espaciado entre íconos y etiquetas
    link.title = text; // Agregar tooltip

    const iconElement = createIcon(icon, 30, '#ffffff', 'circle'); // Crear ícono

    const label = document.createElement('span');
    label.textContent = text;
    label.className = 'footer-label'; // Se controla con media query

    link.appendChild(iconElement);
    link.appendChild(label);

    link.addEventListener('click', (e) => {
      e.preventDefault();
      createModal(text, modalContent, actions, 'small');
    });

    column.appendChild(link);
    footerContainer.appendChild(column);
  });

  footer.appendChild(footerContainer);
  footer.style.position = 'relative';
  footer.style.width = '100%';
  footer.style.zIndex = '1000';

  // Función para ocultar los labels en mobile y mostrar solo los íconos en fila
  function applyResponsiveFooterLabels() {
    const labels = document.querySelectorAll('.footer-label');
    const icons = document.querySelectorAll('.footer-label + svg'); // Esto selecciona los íconos

    if (window.innerWidth <= 768) {
      // Mostrar solo íconos en mobile y ocultar texto
      labels.forEach((label) => {
        label.style.display = 'none';
      });
      footerContainer.style.flexWrap = 'nowrap'; // Elimina el wrap, los elementos estarán en fila horizontal
    } else {
      // Mostrar texto en desktop
      labels.forEach((label) => {
        label.style.display = 'inline';
      });
      footerContainer.style.flexWrap = 'nowrap'; // También no permitir el wrap en desktop
    }
  }

  // Aplicar la funcionalidad de responsive al cambiar tamaño de ventana
  window.addEventListener('resize', applyResponsiveFooterLabels);
  applyResponsiveFooterLabels(); // Llamar al inicio para aplicar el estilo adecuado
}
