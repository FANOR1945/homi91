import React from 'react';
import { useNavigate } from 'react-router-dom';

const servicios = [
  { id: 1, nombre: 'Consulta general' },
  { id: 2, nombre: 'Pediatría' },
  { id: 3, nombre: 'Dermatología' },
];

export default function ServiciosView() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Servicios Disponibles</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {servicios.map(servicio => (
          <li key={servicio.id} style={{ marginBottom: '1rem' }}>
            <strong>{servicio.nombre}</strong>
            <button
              style={{ marginLeft: '1rem' }}
              onClick={() => navigate(`/especialidades?servicioId=${servicio.id}`)}
            >
              Ver Especialidades
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
