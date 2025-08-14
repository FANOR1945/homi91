import React from 'react';

const horariosDisponibles = {
  'Cardiología': ['Lunes 10:00', 'Miércoles 14:00', 'Viernes 09:00'],
  'Dermatología': ['Martes 08:30', 'Jueves 13:00'],
  'Ginecología': ['Lunes 11:00', 'Viernes 16:00'],
  // Puedes agregar más especialidades aquí
};

export default function SlotSelector({ especialidad, onSelect }) {
  const horarios = horariosDisponibles[especialidad] || [];

  return (
    <div>
      <p>Seleccione un horario disponible para <strong>{especialidad}</strong>:</p>
      {horarios.length === 0 ? (
        <p style={{ color: 'red' }}>No hay horarios disponibles por ahora.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {horarios.map((hora, idx) => (
            <li key={idx} style={{ marginBottom: '0.5rem' }}>
              <button
                onClick={() => onSelect(hora)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: '#e0f7fa',
                  border: '1px solid #00796b',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {hora}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
