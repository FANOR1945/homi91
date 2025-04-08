import { createModal } from '../custom/modal/index.js';
import { applyFooterStyles } from '../../styles/components/common/footerStyles.js';
import { logoutFromAPI } from '../../api/itemsApi.js';
import { closeElement } from './navigate/utils/index.js';
import { store } from '../../store/index.js';
const state = store.getState().sidebar || {};
const isMobile = window.innerWidth <= 768;
function setIsSidebarOpen(status) {
  state.isSidebarOpen = status;
} // Función para manejar el cierre de sesión
async function handleLogout(side, content) {
  await closeElement(side, content, isMobile, setIsSidebarOpen); // Luego cierra el elemento
  logoutFromAPI();
}

export function setupFooter() {
  const footer = document.getElementById('footer');
  const footerContainer = applyFooterStyles(footer);
  const content = document.getElementById('content');
  const side = document.getElementById('side');
  // Obtener el estado de autenticación desde localStorage
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  const footerTextArray = isAuthenticated
    ? [
        { text: 'Descargar', modalContent: 'Descarga nuestra app aquí.' },
        {
          text: 'Ver Estadísticas',
          modalContent: 'Aquí puedes ver las estadísticas de tu cuenta.',
        },
        {
          text: 'Configuración de Privacidad',
          modalContent: 'Configura tu privacidad aquí.',
        },
        {
          text: 'Cerrar Sesión',
          modalContent: '¿Seguro que quieres cerrar sesión?',
          actions: [
            {
              label: 'Cerrar sesión',
              onClick: async () => {
                await handleLogout(side, content);
              },
            },
            {
              label: 'Cancelar',
            },
          ],
        },
      ]
    : [
        {
          text: 'Política de Privacidad',
          modalContent: 'Aquí va la política de privacidad.',
        },
        {
          text: 'Términos del Servicio',
          modalContent: 'Estos son los términos del servicio.',
        },
        {
          text: 'Contáctanos',
          modalContent: 'Puedes contactarnos en support@example.com',
        },
        {
          text: 'Sobre Nosotros',
          modalContent: 'Somos una empresa innovadora en tecnología.',
        },
      ];

  footerTextArray.forEach(({ text, modalContent, actions = null }) => {
    const column = document.createElement('div');
    column.style.padding = '10px';
    column.style.flex = '1 1 200px';

    const link = document.createElement('a');
    link.href = '#';
    link.textContent = text;
    link.style.color = 'white';
    link.style.textDecoration = 'none';
    link.style.cursor = 'pointer';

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
}
