import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const especialidades = [
  { id: 1, nombre: 'Medicina Interna', servicioId: 1 },
  { id: 2, nombre: 'Pediatría Avanzada', servicioId: 2 },
  { id: 3, nombre: 'Dermatología Estética', servicioId: 3 },
];

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function SpecialtiesView() {
  const query = useQuery();
  const servicioId = Number(query.get('servicioId'));
  const navigate = useNavigate();

  const filtradas = especialidades.filter(e => e.servicioId === servicioId);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Especialidades</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtradas.map(e => (
          <li key={e.id} style={{ marginBottom: '1rem' }}>
            {e.nombre}
            <button
              style={{ marginLeft: '1rem' }}
              onClick={() => navigate(`/medicos?especialidadId=${e.id}`)}
            >
              Ver Médicos
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
