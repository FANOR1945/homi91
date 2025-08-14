import React, { 
  useState, 
  useEffect, 
  useMemo, 
  useCallback, 
  createContext, 
  useContext 
} from 'react';
import { createPortal } from 'react-dom';

import { createIcon } from '../../icons/Icon';
import { CustomButton } from '../../controls/Button';

// Contexto para manejar la pila de modales
const ModalContext = createContext();

export function ModalProvider({ children }) {
  const [modals, setModals] = useState([]);
  const [modalsStack, setModalsStack] = useState([]);

  const openModal = useCallback((config) => {
    const modalId = `MODAL-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const newModal = { ...config, id: modalId };
    
    setModals(prev => [...prev, newModal]);
    setModalsStack(prev => [...prev, modalId]);
    
    // Guardar en localStorage
    const modalsInStorage = JSON.parse(localStorage.getItem('modals')) || [];
    localStorage.setItem('modals', JSON.stringify([...modalsInStorage, modalId]));
    
    return modalId;
  }, []);

  const closeModal = useCallback((modalId) => {
    setModals(prev => prev.filter(modal => modal.id !== modalId));
    setModalsStack(prev => prev.filter(id => id !== modalId));
    
    // Actualizar localStorage
    const modalsInStorage = JSON.parse(localStorage.getItem('modals')) || [];
    localStorage.setItem('modals', JSON.stringify(modalsInStorage.filter(id => id !== modalId)));
  }, []);

  const closeAllModals = useCallback(() => {
    setModals([]);
    setModalsStack([]);
    localStorage.removeItem('modals');
  }, []);

  const value = useMemo(() => ({
    openModal,
    closeModal,
    closeAllModals
  }), [openModal, closeModal, closeAllModals]);

  return (
    <ModalContext.Provider value={value}>
      {children}
      {modals.map(modal => (
        <PlutoniumModal
          key={modal.id}
          id={modal.id}
          title={modal.title}
          content={modal.content}
          actions={modal.actions}
          size={modal.size}
          onClose={() => closeModal(modal.id)}
        />
      ))}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal debe usarse dentro de un ModalProvider');
  }
  return context;
}

// Componente principal del modal
function PlutoniumModal({ 
  id, 
  title, 
  content, 
  actions, 
  size = 'default', 
  onClose 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Aplicar estilos con useMemo para optimización
  const overlayStyle = useMemo(() => ({
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
    opacity: isVisible ? 1 : 0,
    transition: 'opacity 0.3s ease',
  }), [isVisible]);

  const modalContentStyle = useMemo(() => {
    const sizeMap = {
      small: { width: '30%', height: 'auto' },
      medium: { width: '50%', height: 'auto' },
      large: { width: '70%', height: 'auto' },
      fullscreen: { width: '100%', height: '100%' },
      'half-screen': { width: '50%', height: '50%' },
      'full-width': { width: '100%', height: 'auto' },
      'full-height': { width: 'auto', height: '100%' },
      xsmall: { width: '20%', height: 'auto' },
      xlarge: { width: '85%', height: 'auto' },
      custom: { width: '800px', height: '400px' },
      default: { width: '60%', height: 'auto' }
    };
    
    const sizeStyle = sizeMap[size] || sizeMap.default;
    
    return {
      backgroundColor: '#fff',
      borderRadius: '12px',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'scale(1)' : 'scale(0.9)',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
      zIndex: 3000,
      overflow: 'hidden',
      ...sizeStyle
    };
  }, [size, isVisible]);

  const headerStyle = useMemo(() => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#007bff',
    color: '#fff',
    borderBottom: '2px solid #0056b3',
  }), []);

  const titleStyle = useMemo(() => ({
    fontSize: '24px',
    fontWeight: '600',
    margin: 0,
  }), []);

  const bodyStyle = useMemo(() => ({
    padding: '20px',
    backgroundColor: '#f9f9f9',
    flexGrow: 1,
    overflowY: 'auto',
  }), []);

  const footerStyle = useMemo(() => ({
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '15px',
    padding: '15px 30px',
    borderTop: '1px solid #ddd',
    backgroundColor: '#f9f9f9',
  }), []);

  // Manejar apertura/cierre con animaciones
  useEffect(() => {
    if (id) {
      setIsOpen(true);
      setTimeout(() => setIsVisible(true), 10);
    }
  }, [id]);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => {
      setIsOpen(false);
      onClose();
    }, 300);
  }, [onClose]);

  // Cerrar al hacer clic fuera del modal
  const handleOverlayClick = useCallback((e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  }, [handleClose]);

  // Cerrar con la tecla ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  return createPortal(
    <div 
      className="modal-overlay" 
      style={overlayStyle}
      onClick={handleOverlayClick}
    >
      <div className="modal-content" style={modalContentStyle}>
        <div className="modal-header" style={headerStyle}>
          <h2 className="modal-title" style={titleStyle}>{title}</h2>
          <button 
            onClick={handleClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '24px',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '30px',
              height: '30px',
            }}
          >
            {createIcon('×')}
          </button>
        </div>
        <div className="modal-body" style={bodyStyle}>
          {typeof content === 'string' ? <p>{content}</p> : content}
        </div>
        <div className="modal-footer" style={footerStyle}>
          {actions?.map((action, index) => {
            const handleClick = (e) => {
              if (typeof action.onClick === 'function') {
                action.onClick(e);
              }
              
              if (action.closeOnClick) {
                if (action.closeAll) {
                  useModal().closeAllModals();
                } else {
                  handleClose();
                }
              }
            };
            
            return (
              <CustomButton
                key={index}
                label={action.label}
                style={action.style || {}}
                onClick={handleClick}
              />
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
}
export const usePlutoniumModal = () => {
  const { openModal, closeModal, closeAllModals } = useModal();
  
  return {
    openModal: (config) => {
      return openModal({
        title: config.title || '',
        content: config.content || '',
        actions: config.actions || [],
        size: config.size || 'default'
      });
    },
    closeModal,
    closeAllModals
  };
};