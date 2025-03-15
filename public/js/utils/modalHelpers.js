import { createModal, toggleModal } from '../components/custom/modal/index.js';
import { CreateText } from '../components/custom/controls/text.js';

export function createConfirmCancelButtons(onConfirm, onCancel) {
  return [
    {
      label: 'Confirmar',
      style: { backgroundColor: 'green' },
      onClick: onConfirm,
    },
    {
      label: 'Cancelar',
      style: { backgroundColor: 'gray' },
      onClick: onCancel,
    },
  ];
}
export function showConfirmationModal(
  title,
  message,
  onConfirm,
  size
) {
  createModal(
    title,
    CreateText({ variant: 'p', text: message }),
    createConfirmCancelButtons(onConfirm, () => toggleModal(false)),
    size
  );
}
