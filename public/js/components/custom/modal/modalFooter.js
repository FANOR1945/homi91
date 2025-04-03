import { CreateButton } from '../../controls/button.js';
import { toggleModal } from './index.js';

export function createModalFooter(actions, modalId) {
  const modalFooter = document.createElement('div');
  modalFooter.style.display = 'flex';
  modalFooter.style.justifyContent = 'flex-end'; // Alineación de botones a la derecha
  modalFooter.style.gap = '15px'; // Espaciado entre los botones
  modalFooter.style.padding = '15px 30px';
  modalFooter.style.borderTop = '1px solid #ddd';
  modalFooter.style.backgroundColor = '#f9f9f9';
  modalFooter.style.borderRadius = '0 0 12px 12px';
  modalFooter.style.boxShadow = '0 -2px 10px rgba(0, 0, 0, 0.1)'; // Sombras sutiles

  actions.forEach(({ label, style, onClick, closeOnClick = true }) => {
    const button = CreateButton(label, style, (event) => {
      const modal = document.getElementById(modalId);
      const modalBody = modal.querySelector('.modal-body');
      const modalFooter = modal.querySelector('.modal-footer');

      // Si la acción es de confirmar
      if (label.toLowerCase() === 'confirmar') {
        // Crear el mensaje de "Eliminando..."
        const loadingMessage = document.createElement('div');
        loadingMessage.textContent = 'Eliminando... Espera...';
        loadingMessage.style.fontSize = '16px';
        loadingMessage.style.fontWeight = 'bold';
        loadingMessage.style.color = '#f00';

        // Limpiar el contenido del modal antes de actualizarlo
        modalBody.innerHTML = '';
        modalBody.appendChild(loadingMessage);

        // **LIMPIAR EL PIE DEL MODAL**
        modalFooter.innerHTML = '';

        // Ejecutar la acción con un retraso de 2 segundos
        setTimeout(() => {
          if (onClick) onClick(event);

          // Si se requiere cerrar el modal, lo hacemos aquí
          if (closeOnClick) {
            toggleModal(false, '', '', '', [], modalId);
          }
        }, 2000);
      }

      // Si la acción es de cancelar
      if (label.toLowerCase() === 'cancelar') {
        // Crear el mensaje de "Cancelando..."
        const cancelMessage = document.createElement('div');
        cancelMessage.textContent = 'Cancelando... Espera...';
        cancelMessage.style.fontSize = '16px';
        cancelMessage.style.fontWeight = 'bold';
        cancelMessage.style.color = '#00f';

        // Limpiar el contenido del modal antes de actualizarlo
        modalBody.innerHTML = '';
        modalBody.appendChild(cancelMessage);

        // **LIMPIAR EL PIE DEL MODAL**
        modalFooter.innerHTML = '';

        // Ejecutar la acción con un retraso de 2 segundos
        setTimeout(() => {
          if (onClick) onClick(event);

          if (closeOnClick) {
            toggleModal(false, '', '', '', [], modalId);
          }
        }, 2000);
      }
    });

    modalFooter.appendChild(button);
  });

  return modalFooter;
}
