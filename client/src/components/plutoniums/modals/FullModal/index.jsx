// FullModal/index.jsx
import React, { useState } from 'react';
import BaseModal from '../BaseModal';

const FullModal = ({ open, onClose, title, content, size, actions }) => {
  // Stack de modales abiertos, cada uno con { id, title, content, size, actions }
  const [modalStack, setModalStack] = useState([]);

  const openNestedModal = (modal) => {
    setModalStack(prev => [...prev, modal]);
  };

  const closeNestedModal = (id) => {
    setModalStack(prev => prev.filter(m => m.id !== id));
  };

  // Modal principal
  return (
    <>
      <BaseModal open={open} onClose={onClose} title={title} size={size} actions={[
        ...actions,
        <button key="openNested" onClick={() => openNestedModal({
          id: Date.now(),
          title: 'Modal Anidado',
          content: <p>Contenido dinámico del modal anidado</p>,
          size: 'sm',
          actions: [
            <button key="closeNested" onClick={() => closeNestedModal(Date.now())}>Cerrar Submodal</button>
          ],
        })}>Abrir Submodal</button>
      ]}>
        {content}
      </BaseModal>

      {/* Renderizar modales anidados */}
      {modalStack.map(({ id, title, content, size, actions }) => (
        <BaseModal
          key={id}
          open={true}
          onClose={() => closeNestedModal(id)}
          title={title}
          size={size}
          actions={actions}
        >
          {content}
        </BaseModal>
      ))}
    </>
  );
};

export default FullModal;
