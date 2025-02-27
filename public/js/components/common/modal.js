export function toggleModal(isOpen, content = '') {
  let modal = document.getElementById('custom-modal');

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'custom-modal';
    modal.innerHTML = `
      <div class="modal-overlay"></div>
      <div class="modal-content">
        <span class="close-modal">&times;</span>
        <div class="modal-body"></div>
      </div>
    `;

    document.body.appendChild(modal);

    // Estilos básicos para el modal
    Object.assign(modal.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'none',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: '2000',
    });

    const modalContent = modal.querySelector('.modal-content');
    Object.assign(modalContent.style, {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '8px',
      minWidth: '300px',
      textAlign: 'center',
      position: 'relative',
    });

    // Evento para cerrar el modal al hacer clic en la "X" o fuera del contenido
    modal
      .querySelector('.close-modal')
      .addEventListener('click', () => toggleModal(false));
    modal
      .querySelector('.modal-overlay')
      .addEventListener('click', () => toggleModal(false));
  }

  modal.style.display = isOpen ? 'flex' : 'none';
  modal.querySelector('.modal-body').innerHTML = content;
}
