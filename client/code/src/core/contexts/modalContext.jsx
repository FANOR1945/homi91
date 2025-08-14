// ModalContext.jsx
import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
  const [modals, setModals] = useState([]);

  const openModal = (modalProps) => {
    const id = modalProps.id || Date.now().toString();
    setModals((prev) => [...prev, { ...modalProps, id }]);
    return id;
  };

  const closeModal = (id) => {
    setModals((prev) => prev.filter((m) => m.id !== id));
  };

  const closeTopModal = () => {
    setModals((prev) => prev.slice(0, -1));
  };

  return (
    <ModalContext.Provider value={{ modals, openModal, closeModal, closeTopModal }}>
      {children}
      {modals.map((modal, i) => {
        const ModalComp = modal.component;
        return (
          <ModalComp
            key={modal.id}
            {...modal}
            open={true}
            style={{ zIndex: 1000 + i }}
            onClose={() => closeModal(modal.id)}
          />
        );
      })}
    </ModalContext.Provider>
  );
};

export const useModal = () => useContext(ModalContext);
