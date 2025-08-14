import React, { useState } from 'react';
import Modal from './Modal';

export default function Table({ items, allowedKeys = [], isSelecting = false }) {
  const [modalData, setModalData] = useState(null);
  const [modalTitle, setModalTitle] = useState('');

  if (!items || items.length === 0) {
    return <p>Aún no hay datos disponibles.</p>;
  }

  const excludedKeys = ['__v', '_id', 'createdAt', 'updatedAt'];

  // Filtrar keys a mostrar
  const headers = Object.keys(items[0]).filter(
    (key) =>
      !excludedKeys.includes(key) &&
      (allowedKeys.length === 0 || allowedKeys.includes(key))
  );

  const openModalWithData = (title, data) => {
    setModalTitle(title);
    // Si es objeto, pasarlo como array con un elemento para renderizar tabla
    if (data && !Array.isArray(data) && typeof data === 'object') {
      setModalData([data]);
    } else {
      setModalData(data);
    }
  };

  return (
    <>
      <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            {isSelecting && <th><input type="checkbox" /></th>}
            <th>N°</th>
            {headers.map((header) => (
              <th key={header}>{header.charAt(0).toUpperCase() + header.slice(1)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              {isSelecting && <td><input type="checkbox" /></td>}
              <td>{i + 1}</td>
              {headers.map((header) => {
                const cellData = item[header];

                if (Array.isArray(cellData)) {
                  return (
                    <td key={header}>
                      {cellData.length > 0 ? (
                        <a href="#" onClick={e => { e.preventDefault(); openModalWithData(header, cellData); }}>
                          {cellData.length}
                        </a>
                      ) : (
                        '0'
                      )}
                    </td>
                  );
                } else if (cellData && typeof cellData === 'object') {
                  return (
                    <td key={header}>
                      <a href="#" onClick={e => { e.preventDefault(); openModalWithData(header, cellData); }}>
                        Ver detalles
                      </a>
                    </td>
                  );
                } else {
                  return <td key={header}>{cellData}</td>;
                }
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {modalData && (
        <Modal title={`Detalles de ${modalTitle}`} onClose={() => setModalData(null)}>
          <Table items={modalData} allowedKeys={allowedKeys} isSelecting={false} />
        </Modal>
      )}
    </>
  );
}
