import { CreateButton } from '../../controls/button.js';
import { toggleModal } from './index.js';

export function createModalFooter(actions = [], modalId) {
  const modalFooter = document.createElement('div');
  modalFooter.style.display = 'flex';
  modalFooter.style.justifyContent = 'flex-end';
  modalFooter.style.gap = '15px';
  modalFooter.style.padding = '15px 30px';
  modalFooter.style.borderTop = '1px solid #ddd';
  modalFooter.style.backgroundColor = '#f9f9f9';
  modalFooter.style.borderRadius = '0 0 12px 12px';
  modalFooter.style.boxShadow = '0 -2px 10px rgba(0, 0, 0, 0.1)';

  // ✅ Verificar si actions está vacío
  if (!Array.isArray(actions) || actions.length === 0) {
    return modalFooter; // Si no hay acciones, retorna un footer vacío
  }

  actions.forEach(({ label, style = {}, onClick, closeOnClick = true }) => {
    const button = CreateButton(label, style, (event) => {
      const modal = document.getElementById(modalId);
      const modalBody = modal.querySelector('.modal-body');

      // ✅ Verificar que onClick es una función antes de ejecutarla
      if (typeof onClick === 'function') {
        onClick(event);
      }

      if (closeOnClick) {
        toggleModal(false, '', '', '', [], modalId);
      }
    });

    modalFooter.appendChild(button);
  });

  return modalFooter;
}
