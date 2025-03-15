import { createModalHeader } from './modalHeader.js';
import { createModalBody } from './modalBody.js';
import { createModalFooter } from './modalFooter.js';
import { createOverlay } from './modalOverlay.js';
import { applyModalStyles } from '../../../styles/components/custom/modalStyles.js';

export function createModal(title, content, actions, sizeModal) {
  toggleModal(true, content, title, sizeModal, actions);

  // Actualizar el título del modal
  const modalTitle = document.querySelector('.modal-title');
  if (modalTitle) {
    modalTitle.textContent = title;
  }

  // Crear el pie del modal
  const modalFooter = createModalFooter(actions);
  const modalBody = document.querySelector('.modal-body');

  // Limpiar el footer antes de agregar uno nuevo
  const existingFooter = document.querySelector('.modal-footer');
  if (existingFooter) {
    existingFooter.innerHTML = ''; // Limpiar el contenido anterior
    existingFooter.appendChild(modalFooter); // Agregar los botones nuevos
  } else {
    modalBody.appendChild(modalFooter); // Si no existe un footer, agregamos el nuevo
  }
}

export function toggleModal(isOpen, content = '', title = '', sizeModal) {
  console.log('sizeModal', sizeModal); // Depuración

  let modal = document.getElementById('custom-modal');

  // Si el modal no existe, crearlo
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'custom-modal';

    const overlay = createOverlay(); // Crear la superposición
    const modalContent = document.createElement('div');
    modalContent.classList.add('modal-content');

    // Crear el encabezado
    const modalHeader = createModalHeader();
    modalContent.appendChild(modalHeader);

    // Crear el cuerpo del modal
    const modalBody = createModalBody(content);
    modalContent.appendChild(modalBody);

    // Crear el pie del modal
    const modalFooter = document.createElement('div');
    modalFooter.classList.add('modal-footer');
    modalContent.appendChild(modalFooter);

    modal.appendChild(overlay);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Aplicar los estilos con el tamaño dinámico
    applyModalStyles(modal, modalContent, overlay, sizeModal); // Aquí pasamos sizeModal correctamente

    // Añadir event listener para cerrar cuando se hace clic fuera del modal
    overlay.addEventListener('click', () => toggleModal(false)); // Cerrar al hacer clic en el overlay
  }

  // Mostrar/Ocultar el modal
  modal.style.display = isOpen ? 'flex' : 'none';
  const overlay = modal.querySelector('.modal-overlay');
  const modalContent = modal.querySelector('.modal-content');

  if (isOpen) {
    // Sincronizar animación de la superposición (overlay) y el contenido
    setTimeout(() => {
      overlay.style.opacity = '1'; // El overlay aparece suavemente
    }, 10);

    setTimeout(() => {
      modalContent.style.opacity = '1'; // El contenido aparece
      modalContent.style.transform = 'scale(1)'; // Se expande suavemente
    }, 10);
  } else {
    overlay.style.opacity = '0'; // El overlay desaparece
    modalContent.style.opacity = '0'; // El contenido desaparece
    modalContent.style.transform = 'scale(0)'; // Se contrae

    // Limpiar el modal completamente después de cerrarlo
    setTimeout(() => {
      modal.remove(); // Elimina el modal del DOM
    }, 500); // Esperar a que las animaciones terminen antes de eliminarlo
  }

  const modalBody = modal.querySelector('.modal-body');
  modalBody.innerHTML = ''; // Limpiar contenido previo

  // Asegurarse de que el contenido no sea una cadena, sino un nodo HTML
  if (content instanceof HTMLElement) {
    modalBody.appendChild(content);
  } else {
    const contentText = document.createElement('p');
    contentText.textContent = content;
    modalBody.appendChild(contentText);
  }
}
