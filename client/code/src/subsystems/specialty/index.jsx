import React from 'react';

const specialties = [
  'Cardiología',
  'Dermatología',
  'Ginecología',
  'Neurología',
  'Pediatría',
  'Psiquiatría',
  'Traumatología',
  'Oftalmología',
  'Urología',
  'Otorrinolaringología',
];

export default function SpecialtyList({ onSelect }) {
  return (
    <div>
      <h4 style={{ marginBottom: '1rem' }}>Seleccione una especialidad:</h4>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {specialties.map((spec) => (
          <li key={spec} style={{ marginBottom: '0.5rem' }}>
            <button
              onClick={() => onSelect(spec)}
              style={{
                width: '100%',
                padding: '0.75rem',
                textAlign: 'left',
                background: '#f0f0f0',
                border: '1px solid #ccc',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              {spec}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
