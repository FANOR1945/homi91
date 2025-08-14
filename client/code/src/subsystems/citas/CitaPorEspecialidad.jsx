import React, { useState } from 'react';

const especialidades = [
  'Alergología', 'Cardiología', 'Dermatología', 'Gastroenterología',
  'Neurología', 'Pediatría', 'Oftalmología', 'Otorrinolaringología'
];

const horariosDisponibles = {
  'Alergología': ['Lunes 10:00', 'Miércoles 15:00', 'Viernes 09:00'],
  'Cardiología': ['Martes 08:30', 'Jueves 13:00'],
  // Puedes agregar más simulados
};

export default function CitaPorEspecialidad() {
  const [especialidadSeleccionada, setEspecialidadSeleccionada] = useState(null);

  const handleVolver = () => setEspecialidadSeleccionada(null);

  return (
    <div>
      {!especialidadSeleccionada ? (
        <>
          <h2>Dar una cita por especialidad</h2>
          <ul>
            {especialidades.map((esp) => (
              <li key={esp}>
                <button onClick={() => setEspecialidadSeleccionada(esp)}>
                  {esp}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h2>Horas disponibles para <strong>{especialidadSeleccionada}</strong></h2>
          <p>Aquí verá los meses con fechas disponibles en la especialidad que elija.</p>

          <ul>
            {(horariosDisponibles[especialidadSeleccionada] || ['Sin horarios disponibles']).map((hora, idx) => (
              <li key={idx}>{hora}</li>
            ))}
          </ul>

          <div style={{ marginTop: '1rem' }}>
            <button onClick={handleVolver}>Buscar otra especialidad</button>
            <button style={{ marginLeft: '1rem' }}>Agendar</button>
          </div>
        </>
      )}
    </div>
  );
}
