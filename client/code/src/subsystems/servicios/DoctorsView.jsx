import React from 'react';
import { useNavigate } from 'react-router-dom';

const doctores = [
  { id: 1, nombre: 'Dra. Ana López', especialidad: 'Medicina Interna' },
  { id: 2, nombre: 'Dr. Carlos Pérez', especialidad: 'Pediatría' },
  { id: 3, nombre: 'Dr. Luis Gómez', especialidad: 'Dermatología' },
  { id: 4, nombre: 'Dra. Marta Ruiz', especialidad: 'Neurología' },
  { id: 5, nombre: 'Dr. Andrés Silva', especialidad: 'Cardiología' },
  { id: 6, nombre: 'Dra. Laura Fernández', especialidad: 'Ginecología' },
  { id: 7, nombre: 'Dr. Diego Torres', especialidad: 'Traumatología' },
  { id: 8, nombre: 'Dra. Claudia Ríos', especialidad: 'Oncología' },
  { id: 9, nombre: 'Dr. Jorge Salazar', especialidad: 'Oftalmología' },
  { id: 10, nombre: 'Dra. Patricia Méndez', especialidad: 'Psicología' },
];

export default function DoctorsView() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Lista de Médicos</h2>
      <ul>
        {doctores.map((doctor) => (
          <li key={doctor.id} style={{ marginBottom: '1rem' }}>
            <strong>{doctor.nombre}</strong> — {doctor.especialidad}
            <br />
            <button onClick={() => navigate(`/doctor/${doctor.id}`)}>
              Ver Detalle y Agendar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
