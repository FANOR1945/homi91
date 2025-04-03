import { createModal } from '../custom/modal/index.js';
import { applyFooterStyles } from '../../styles/components/common/footerStyles.js';
import { logoutFromAPI } from '../../api/itemsApi.js';

export function setupFooter() {
  const footer = document.getElementById('footer');
  const footerContainer = applyFooterStyles(footer);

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
              onClick: () => {
                logoutFromAPI();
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
