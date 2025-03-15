// modalFooter.js
import { CreateButton } from '../../controls/button.js';

export function createModalFooter(actions) {
  const modalFooter = document.createElement('div');
  modalFooter.style.display = 'flex';
  modalFooter.style.justifyContent = 'flex-end'; // Alineación de botones a la derecha
  modalFooter.style.gap = '15px'; // Espaciado entre los botones
  modalFooter.style.padding = '15px 30px';
  modalFooter.style.borderTop = '1px solid #ddd';
  modalFooter.style.backgroundColor = '#f9f9f9';
  modalFooter.style.borderRadius = '0 0 12px 12px';
  modalFooter.style.boxShadow = '0 -2px 10px rgba(0, 0, 0, 0.1)'; // Sombras sutiles

  actions.forEach(({ label, style, onClick }) => {
    const button = CreateButton(label, style, onClick);
    modalFooter.appendChild(button);
  });

  return modalFooter;
}
